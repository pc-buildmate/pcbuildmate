#!/usr/bin/env node
/**
 * 关键变异 MUT-01..12：直接改一处源码 -> 跑目标测试 -> 恢复源码。
 * 不用 PIT：课程项目只有 12 条关键变异，手工补丁更可解释。
 *
 * 用法：GRADLE_BIN=/path/to/gradle node tools/run-mutations.mjs [--only MUT-01,MUT-05]
 * 产物：build/reports/key-mutations.json（供 check-matrix --mutations）
 * CI：.github/workflows/ci.yml 的 mutations job；本地 Windows 检出为 CRLF 也能跑。
 */
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { join, dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const GRADLE = process.env.GRADLE_BIN || join(ROOT, process.platform === "win32" ? "gradlew.bat" : "gradlew");
const OUT = join(ROOT, "build/reports/key-mutations.json");
const ONLY = (() => {
  const i = process.argv.indexOf("--only");
  return i > -1 ? new Set(process.argv[i + 1].split(",")) : null;
})();

/**
 * 跨平台跑 Gradle：Windows 上 .bat 不能直接 execFileSync（EINVAL），要走 cmd.exe。
 * GRADLE_USER_HOME 默认放仓库内，CI 里由环境变量覆盖以便复用缓存。
 */
function runGradle(args, opts = {}) {
  const env = { ...process.env, GRADLE_USER_HOME: process.env.GRADLE_USER_HOME || join(ROOT, ".gradle-home") };
  const options = { cwd: ROOT, stdio: "pipe", encoding: "utf8", env, ...opts };
  if (process.platform === "win32" && /\.(bat|cmd)$/i.test(GRADLE)) {
    return execFileSync("cmd.exe", ["/c", GRADLE, ...args], options);
  }
  return execFileSync(GRADLE, args, options);
}

export const mutations = [
  {
    id: "MUT-01", desc: "EMPTY/missing -> PASSED",
    file: "domain/rules/src/main/kotlin/pcbuildmate/domain/rules/DefaultRuleEngine.kt",
    find: "private fun missingPart(rule: RuleDef): RuleOutcome.Unverified =\n        RuleOutcome.Unverified(\n            ruleId = rule.ruleId,\n            weakest = VerificationState.VERIFIED,\n            missingField = null,\n            reason = UnverifiedReason.MISSING_FIELD,\n        )",
    replace: "private fun missingPart(rule: RuleDef): RuleOutcome =\n        RuleOutcome.Passed(\n            ruleId = rule.ruleId,\n            weakest = VerificationState.VERIFIED,\n        )",
    test: ":domain:rules:test", killer: "FixtureTest",
  },
  {
    id: "MUT-02", desc: "source conflict ignored",
    file: "domain/rules/src/main/kotlin/pcbuildmate/domain/rules/DefaultRuleEngine.kt",
    find: "private fun firstConflict(left: Side, right: Side): ConflictHit? {\n        val field = when {",
    replace: "private fun firstConflict(left: Side, right: Side): ConflictHit? {\n        if (true) return null\n        val field = when {",
    test: ":domain:rules:test", killer: "FixtureTest anchor",
  },
  {
    id: "MUT-03", desc: "<= becomes <",
    file: "domain/rules/src/main/kotlin/pcbuildmate/domain/rules/DefaultRuleEngine.kt",
    find: "RuleKind.NUMERIC_LE -> number(left) <= number(right)",
    replace: "RuleKind.NUMERIC_LE -> number(left) < number(right)",
    test: ":domain:rules:test", killer: "FixtureTest",
  },
  {
    id: "MUT-04", desc: "weakest picks strongest",
    file: "domain/rules/src/main/kotlin/pcbuildmate/domain/rules/DefaultRuleEngine.kt",
    find: "if (a.ordinal >= b.ordinal) a else b",
    replace: "if (a.ordinal <= b.ordinal) a else b",
    test: ":domain:rules:test", killer: "FixtureTest",
  },
  {
    id: "MUT-05", desc: "stale diagnosis shown",
    file: "domain/compare/src/main/kotlin/pcbuildmate/domain/compare/DefaultBuildComparator.kt",
    find: "if (d != null && d.revisionId != rev.id) {",
    replace: "if (false) {",
    test: ":domain:compare:test", killer: "DefaultBuildComparatorTest.stale",
  },
  {
    id: "MUT-06", desc: "Apply skips Rechecking",
    file: "domain/state/src/main/kotlin/pcbuildmate/domain/state/ReplacementMachine.kt",
    find: "state = ReplacementState.Rechecking(\n                        ctx = state.ctx,\n                        previewRevisionId = previewRevisionId,\n                    ),",
    replace: "state = ReplacementState.Applied(previewRevisionId),",
    test: ":domain:state:test", killer: "ReplacementMachineTest",
  },
  {
    id: "MUT-07", desc: "replacement keeps new blockers",
    file: "domain/replacement/src/main/kotlin/pcbuildmate/domain/replacement/DefaultReplacementAdvisor.kt",
    find: "if (newBlockers.isNotEmpty()) return null",
    replace: "if (false) return null",
    test: ":domain:replacement:test", killer: "filters a candidate",
  },
  {
    id: "MUT-08", desc: "no candidate is hidden",
    file: "domain/replacement/src/main/kotlin/pcbuildmate/domain/replacement/DefaultReplacementAdvisor.kt",
    find: "noCandidate = if (candidates.isEmpty()) {\n                NoCandidateReason(",
    replace: "noCandidate = if (false) {\n                NoCandidateReason(",
    test: ":domain:replacement:test", killer: "structured no-candidate",
  },
  {
    id: "MUT-09", desc: "Undo reuses revision id",
    file: "feature/src/main/kotlin/pcbuildmate/feature/workspace/WorkspaceViewModel.kt",
    find: "id = ++revisionSeq,\n            buildId = current.buildId,",
    replace: "id = current.id,\n            buildId = current.buildId,",
    test: ":feature:testDebugUnitTest", killer: "WorkspaceRevisionTest",
  },
  {
    id: "MUT-10", desc: "over-budget build reported feasible",
    file: "domain/recommend/src/main/kotlin/pcbuildmate/domain/recommend/DefaultBudgetRecommender.kt",
    find: "if (fullTotal <= request.budgetCny) {",
    replace: "if (true) {",
    test: ":app:testDebugUnitTest", killer: "RecommendationIntegrationTest",
  },
  {
    id: "MUT-11", desc: "demo catalogue becomes production",
    file: "data/src/main/kotlin/pcbuildmate/data/catalogue/CatalogueParser.kt",
    find: "isDemo = dto.isDemo,",
    replace: "isDemo = false,",
    test: ":data:testDebugUnitTest", killer: "CatalogueParserTest",
  },
  {
    id: "MUT-12", desc: "stale diagnosis accessor leaks",
    file: "contracts/src/main/kotlin/pcbuildmate/contracts/Workspace.kt",
    find: "get() = diagnosis?.takeIf { it.revisionId == revision?.id }",
    replace: "get() = diagnosis",
    test: ":feature:testDebugUnitTest", killer: "WorkspaceUiStateTest",
  },
];

function main() {
const originals = new Map(); // file -> 原始内容，结束时统一核对
const results = [];
for (const m of mutations) {
  if (ONLY && !ONLY.has(m.id)) continue;
  const path = join(ROOT, m.file);
  const original = readFileSync(path, "utf8");
  if (!originals.has(path)) originals.set(path, original);
  // Windows 检出可能是 CRLF，补丁串是 LF：比较和替换都在规范化副本上做，
  // 结束后把原始内容整块写回，不改变仓库文件的换行风格。
  const normalized = original.replace(/\r\n/g, "\n");
  if (!normalized.includes(m.find)) {
    results.push({ ...m, status: "BROKEN", note: "patch not found" });
    console.log(`${m.id} BROKEN  ${m.desc}`);
    continue;
  }
  writeFileSync(path, normalized.replace(m.find, m.replace));
  let status = "SURVIVED";
  let note = "";
  try {
    runGradle([m.test, "--no-daemon", "--console=plain", "-Pkotlin.compiler.execution.strategy=in-process"]);
  } catch (e) {
    const out = `${e.stdout || ""}\n${e.stderr || ""}`;
    if (e.code === "ENOENT" || e.code === "EINVAL" || e.code === "ENOEXEC") {
      // Gradle 根本没启动：绝不能算"变异被杀"，否则整张表都是假绿。
      status = "BROKEN";
      note = `gradle launch failed: ${e.code} (${GRADLE})`;
    } else {
      note = out.split("\n").filter((l) => l.includes("FAILED") || l.includes("e: ")).slice(0, 3).join(" | ");
      status = /e: file:|Compilation error/.test(out) ? "BROKEN" : "KILLED";
    }
  } finally {
    writeFileSync(path, original);
  }
  results.push({ ...m, status, note });
  console.log(`${m.id} ${status}  ${m.desc}`);
}

// 先核对所有被改过的文件都已还原：进程被杀时留下的半成品会污染后面的矩阵。
let restored = true;
for (const [path, original] of originals) {
  if (readFileSync(path, "utf8") !== original) {
    restored = false;
    console.error(`[mutations] 源码未还原：${path}`);
  }
}
if (!restored) {
  console.error("[mutations] 有源码停在变异状态，后面的矩阵不可信");
  process.exitCode = 1;
} else {
  console.log(`[mutations] 源码已还原（${originals.size} 个文件）`);
}

// 恢复源码后重跑一遍干净测试，避免失败 XML 留在 test-results 里污染矩阵。
try {
  runGradle([
    ":data:testDebugUnitTest", ":feature:testDebugUnitTest", ":app:testDebugUnitTest", ":ui:testDebugUnitTest",
    ":domain:rules:test", ":domain:revision:test", ":domain:recommend:test",
    ":domain:replacement:test", ":domain:state:test", ":domain:compare:test",
    "--rerun-tasks", "--no-daemon", "--console=plain",
    "-Pkotlin.compiler.execution.strategy=in-process",
  ]);
  console.log("[mutations] clean test suite passed");
} catch (e) {
  console.error("[mutations] clean test suite failed — matrix will contain holes");
  const out = `${e.stdout || ""}\n${e.stderr || ""}`.trim();
  if (out) console.error(out.split("\n").slice(-12).join("\n"));
  if (e.code) console.error(`[mutations] launcher=${GRADLE} code=${e.code}`);
  process.exitCode = 1;
}

mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, JSON.stringify({ mutations: results }, null, 2) + "\n");
console.log(`[mutations] -> ${OUT}`);
}

// 只有直接运行才执行变异；被 import 时只导出表，供静态自检使用。
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main();
}
