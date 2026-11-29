package pcbuildmate.domain.recommend

import pcbuildmate.contracts.BuildItem
import pcbuildmate.contracts.BuildRevision
import pcbuildmate.contracts.BudgetRecommenderPort
import pcbuildmate.contracts.CataloguePort
import pcbuildmate.contracts.CatalogueRecord
import pcbuildmate.contracts.Category
import pcbuildmate.contracts.CompatibilityEvaluator
import pcbuildmate.contracts.RecommendationRequest
import pcbuildmate.contracts.RecommendationResult
import pcbuildmate.contracts.RuleOutcome
import pcbuildmate.contracts.Severity
import pcbuildmate.contracts.UseCase
import kotlin.math.abs

/**
 * D4 预算推荐：权重可见、先过硬约束、预算不可行必须报告。
 *
 * 范围：CPU / 主板 / 内存 / 显卡（可选）/ 电源 / 硬盘，外加散热 + 机箱。
 * 前 6 类按权重分预算；散热/机箱不占权重，选「最便宜且通过硬约束」的，
 * 保证生成配置是「装得进去」的完整方案（显卡会受机箱限长约束）。
 *
 * 无 GPU 时必须选有核显的 CPU；否则不会生成一台点不亮的机器。
 */
class DefaultBudgetRecommender(
    private val catalogue: CataloguePort,
    private val evaluator: CompatibilityEvaluator,
) : BudgetRecommenderPort {

    override fun recommend(request: RecommendationRequest): RecommendationResult {
        val weights = weightsFor(request.useCase)
        val needsGpu = (weights[Category.GPU] ?: 0.0) > 0.0

        if (request.budgetCny <= 0) {
            return RecommendationResult(
                feasible = false,
                build = null,
                shortfallCny = request.budgetCny.coerceAtLeast(1),
                relaxedPreferences = emptyList(),
                weightsVisible = weights,
            )
        }

        val categories = buildList {
            add(Category.CPU)
            add(Category.MOTHERBOARD)
            add(Category.MEMORY)
            if (needsGpu) add(Category.GPU)
            add(Category.PSU)
            add(Category.STORAGE)
        }

        val optionsByCategory = categories.associateWith { category ->
            options(category, request.budgetCny, weights[category] ?: 0.0, needsGpu)
        }
        if (optionsByCategory.values.any { it.isEmpty() }) {
            return RecommendationResult(
                feasible = false,
                build = null,
                shortfallCny = request.budgetCny,
                relaxedPreferences = emptyList(),
                weightsVisible = weights,
            )
        }

        // 机箱/散热不参与全排列：六类确定后追加「最便宜兼容件」（#226 性能修复）。
        // 兼容判定与 rules-v1.json 冻结的 6 条规则一致（COOLER_CPU_SOCKET / MB_CASE_FORM_FACTOR /
        // GPU_CASE_LENGTH / GPU_CASE_THICKNESS / GPU_CASE_SLOT_WIDTH / COOLER_CASE_HEIGHT）；
        // 字段缺失按「不构成 BLOCKER」处理，与规则引擎的三态语义对齐。
        val coolers = catalogue.listByCategory(Category.COOLER).sortedBy { it.priceCny }
        val cases = catalogue.listByCategory(Category.CASE).sortedBy { it.priceCny }

        var bestFeasible: Combo? = null
        var bestOverBudget: Combo? = null

        fun walk(index: Int, chosen: MutableList<CatalogueRecord>, total: Long) {
            if (index == categories.size) {
                val revision6 = revisionOf(chosen, request.budgetCny, needsGpu)
                if (hasBlocker(revision6)) return

                val cpu = chosen.first { it.category == Category.CPU }
                val mb = chosen.first { it.category == Category.MOTHERBOARD }
                val gpu = chosen.firstOrNull { it.category == Category.GPU }
                val cooler = coolers.firstOrNull { coolerSupportsCpu(it, cpu) } ?: return
                val case = cases.firstOrNull { caseFits(it, mb, gpu, cooler) } ?: return

                val full = chosen + listOf(cooler, case)
                val revision = revisionOf(full, request.budgetCny, needsGpu)
                val deviation = chosen.sumOf { record ->
                    val target = request.budgetCny * (weights[record.category] ?: 0.0)
                    abs(record.priceCny - target)
                }.toDouble()
                val fullTotal = total + cooler.priceCny + case.priceCny

                val combo = Combo(full, revision, fullTotal, deviation)
                if (fullTotal <= request.budgetCny) {
                    if (bestFeasible == null || combo.betterThan(bestFeasible!!)) bestFeasible = combo
                } else if (bestOverBudget == null || combo.overBudgetBetterThan(bestOverBudget!!)) {
                    bestOverBudget = combo
                }
                return
            }

            val category = categories[index]
            for (record in optionsByCategory.getValue(category)) {
                chosen += record
                walk(index + 1, chosen, total + record.priceCny)
                chosen.removeAt(chosen.lastIndex)
            }
        }

        walk(0, mutableListOf(), 0L)

        val feasible = bestFeasible
        if (feasible != null) {
            return RecommendationResult(
                feasible = true,
                build = feasible.revision,
                shortfallCny = 0,
                relaxedPreferences = emptyList(),
                weightsVisible = weights,
            )
        }

        val closest = bestOverBudget
        return if (closest != null) {
            RecommendationResult(
                feasible = false,
                build = closest.revision,
                shortfallCny = closest.total - request.budgetCny,
                relaxedPreferences = emptyList(),
                weightsVisible = weights,
            )
        } else {
            RecommendationResult(
                feasible = false,
                build = null,
                shortfallCny = request.budgetCny,
                relaxedPreferences = emptyList(),
                weightsVisible = weights,
            )
        }
    }

    private fun options(
        category: Category,
        budget: Long,
        weight: Double,
        needsGpu: Boolean,
    ): List<CatalogueRecord> {
        val target = budget * weight
        // 权重 0 的类目（散热/机箱）不参与「按预算分配」：它们的取舍只看兼容性，
        // 若也按价格截断 6 条，最便宜的一批装不下就会把本来可行的请求判成不可行。
        val limit = if (weight == 0.0) Int.MAX_VALUE else 6
        return catalogue.listByCategory(category)
            .asSequence()
            .filter { record ->
                if (category == Category.CPU && !needsGpu) {
                    record.attributes["integratedGraphics"]?.value == "YES"
                } else {
                    true
                }
            }
            .sortedWith(
                compareBy<CatalogueRecord> { abs(it.priceCny - target) }
                    .thenBy { it.priceCny }
                    .thenBy { it.componentId },
            )
            .take(limit)
            .toList()
    }

    private fun revisionOf(
        records: List<CatalogueRecord>,
        budget: Long,
        needsGpu: Boolean,
    ): BuildRevision {
        val items = records.map {
            BuildItem(
                componentId = it.componentId,
                category = it.category,
                quantity = 1,
                unitPriceCny = it.priceCny,
            )
        }
        return BuildRevision(
            id = 1,
            buildId = "recommend-${if (needsGpu) "gpu" else "igpu"}",
            items = items,
            totalCny = BuildRevision.computeTotal(items),
            catalogueVersion = catalogue.catalogueVersion(),
            priceDate = catalogue.priceDate(),
            userModified = false,
        )
    }

    private fun hasBlocker(revision: BuildRevision): Boolean =
        evaluator.evaluate(revision).any {
            it is RuleOutcome.Conflict && it.severity == Severity.BLOCKER
        }

    /** COOLER_CPU_SOCKET：散热扣具含 CPU 插槽。字段缺失按 UNVERIFIED 放行（不构成 BLOCKER）。 */
    private fun coolerSupportsCpu(cooler: CatalogueRecord, cpu: CatalogueRecord): Boolean {
        val socket = cpu.attributes["socket"]?.value ?: return true
        val mounts = cooler.attributes["socketMounts"]?.value?.split(",")?.map { it.trim() }.orEmpty()
        return socket in mounts
    }

    /** 机箱是否装得下：只对齐 BLOCKER 级规则（MB_CASE_FORM_FACTOR / GPU_CASE_LENGTH / COOLER_CASE_HEIGHT）。
     *  GPU_CASE_THICKNESS 与 GPU_CASE_SLOT_WIDTH 是 MAJOR（“影响面”不是“装不上”），不在这里硬过滤。 */
    private fun caseFits(
        case: CatalogueRecord,
        mb: CatalogueRecord,
        gpu: CatalogueRecord?,
        cooler: CatalogueRecord,
    ): Boolean {
        val mbForm = mb.attributes["formFactor"]?.value
        if (mbForm != null) {
            val factors = case.attributes["supportedFormFactors"]?.value?.split(",")?.map { it.trim() }.orEmpty()
            if (mbForm !in factors) return false
        }
        if (gpu != null) {
            val g = gpu.attributes["lengthMm"]?.numeric ?: return true
            val c = case.attributes["maxGpuLengthMm"]?.numeric ?: return true
            if (g > c) return false
        }
        val coolerH = cooler.attributes["heightMm"]?.numeric ?: return true
        val caseMaxH = case.attributes["maxCoolerHeightMm"]?.numeric ?: return true
        return coolerH <= caseMaxH
    }

    private fun weightsFor(useCase: UseCase): Map<Category, Double> = when (useCase) {
        UseCase.GAMING -> mapOf(
            Category.CPU to 0.20,
            Category.MOTHERBOARD to 0.12,
            Category.MEMORY to 0.08,
            Category.GPU to 0.40,
            Category.PSU to 0.08,
            Category.STORAGE to 0.12,
        )

        UseCase.STUDY_OFFICE -> mapOf(
            Category.CPU to 0.32,
            Category.MOTHERBOARD to 0.18,
            Category.MEMORY to 0.16,
            Category.PSU to 0.12,
            Category.STORAGE to 0.22,
        )

        UseCase.CONTENT_CREATION -> mapOf(
            Category.CPU to 0.28,
            Category.MOTHERBOARD to 0.12,
            Category.MEMORY to 0.14,
            Category.GPU to 0.28,
            Category.PSU to 0.08,
            Category.STORAGE to 0.10,
        )

        UseCase.LOCAL_AI -> mapOf(
            Category.CPU to 0.22,
            Category.MOTHERBOARD to 0.10,
            Category.MEMORY to 0.20,
            Category.GPU to 0.32,
            Category.PSU to 0.08,
            Category.STORAGE to 0.08,
        )
    }

    private data class Combo(
        val records: List<CatalogueRecord>,
        val revision: BuildRevision,
        val total: Long,
        val deviation: Double,
    ) {
        fun betterThan(other: Combo): Boolean =
            deviation < other.deviation ||
                (deviation == other.deviation && total > other.total) ||
                (deviation == other.deviation && total == other.total &&
                    revision.buildId < other.revision.buildId)

        fun overBudgetBetterThan(other: Combo): Boolean =
            total < other.total || (total == other.total && deviation < other.deviation)
    }
}
