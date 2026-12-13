# Data Appendix · 数字溯源

> INFO-03 交付物。每个出现在答辩材料里的数字，在这里指回它的**单一真相源**。
> 规则：数字以「文件里的值」为准，不以「口头约定」为准；改动数字必须同时改这里和引用它的材料。
> 与 `materials/source/Defense_Numbers_To_Confirm.md` 互补：那张表是「答辩数字 owner + 确认状态」，本附录是「数字 → 真相源」映射。

---

## 1. 演示配置总价：¥13,269 → ¥12,069

| 数字 | 含义 | 真相源 |
|---|---|---|
| **13269** | 演示配置 8 件合计 | `assets/fixtures/fixtures-anchor-v1.json` → `fx_suggestion_300_plus_100.expectedBefore.totalCny`；`assets/catalogue/catalogue-app.json` 8 件求和 |
| **12069** | 换 300mm 显卡后合计（-1200） | 同上 → `expectedAfter.totalCny` |

8 件构成（`catalogue-app.json`）：

| componentId | 价格 | 说明 |
|---|---:|---|
| `cpu-demo-7600x` | 999 | AMD Ryzen 5 7600X |
| `mb-demo-b650` | 1699 | ASUS TUF GAMING B650-PLUS WIFI |
| `mem-demo-ddr5-32` | 3599 | Kingston FURY Beast 32GB DDR5 |
| `storage-demo-nvme` | 699 | Samsung 990 EVO 1TB |
| `gpu-demo-337` | 4700 | MSI RTX 4070 Ti GAMING X TRIO 12G（337mm） |
| `psu-demo-750` | 783 | Seasonic FOCUS GX-750 |
| `case-demo-320` | 570 | COUGAR Airface Pure Pro（320mm） |
| `cooler-demo-160` | 220 | Thermalright PA120 |
| **合计** | **13269** | |

---

## 2. 推荐示例：¥11,414（8 类，12000 档）/ 真机记录 ¥7,869（6 类，rc2）

| 数字 | 含义 | 真相源 |
|---|---|---|
| **11414** | 预算 12000 / 游戏 → **8 类**（含机箱+散热）推荐总价，剩 ¥586（答辩构建 rc4 2026-12-06 实测；正式包仍是旧价目录，同档 10,115） | `DefaultBudgetRecommender` + 真实 31 条目录 / 15 条规则；`DemoJourneyEndToEndTest` 断言 `13269 / 12069 / 67 / −1200` 四个具体值 |
| 7869 | 同上，但 rc2 上的 **6 类**旧值 | `docs/21-device-evidence.md §21.2` 三轮真机记录（2026-11-17） |

> **注意**：**11414** 是推荐算法输出（12000 档），**12069** 是替换预览总价（13,269 − 1,200）；两者都随目录价变化，答辩时以 App 实测为准，不要当常量。
> 11-27 正式包是旧价目录（12000 档同档 10,115，见 `docs/21 §21.2`）；答辩构建 rc4（12-06）用当前目录，12000 档为 11,414。九步锚点 13,269 → 12,069 在 12-06 的 rc4 平板上录屏（`Demo_60s.mp4`，59.3 s）。
> 答辩包身份：`v1.0.0-defense-rc4`，23,590,360 B，sha256 `6fbc2be1…65fe0c`，目录 31 条 / 176 字段（rc4；main 在 #265 后为 31 条 / 182 字段，`docs/21 §21.3`）。

---

## 3. 尺寸锚点：337 mm / 320 mm

| 数字 | 含义 | 真相源 |
|---|---|---|
| **337** | MSI RTX 4070 Ti GAMING X TRIO 12G 长度（mm） | `catalogue-app.json` → `gpu-demo-337.lengthMm`；MSI 官方规格 337×140×62mm |
| **320** | COUGAR Airface Pure Pro 显卡限长（mm） | `catalogue-app.json` → `case-demo-320.maxGpuLengthMm`；COUGAR 官方 320mm GPU clearance |
| **BLOCKER** | `GPU_CASE_LENGTH`：337 > 320 | `assets/rules/rules-v1.json` → `GPU_CASE_LENGTH`；fixture `fx_gpu_len_conflict_337_320` |

---

## 4. PSU 负载公式

```
requiredW = ceil( (cpu.tdpW + gpu.tdpW + 100) × 1.2 )
```

| 项 | 含义 | 真相源 |
|---|---|---|
| 公式 | 见左 | `docs/03-rules.md §3.7`（冻结） |
| 示例 | (105 + 285 + 100) × 1.2 = 588 → 750W 通过，550W 冲突 | `docs/03 §3.7`；fixture `fx_psu_power_conflict` |
| `+100` / `×1.2` | 固定余量 / 20% 余量 | 常量，改它走契约变更 |

---

## 5. 目录日期与规模

| 数字 | 含义 | 真相源 |
|---|---|---|
| **2026-11-04** | 价格快照日期（`priceDate`） | `catalogue-app.json` header；`assets/catalogue/SOURCES.md` |
| **2026.11** | 目录版本（`catalogueVersion`） | 同上 |
| **31** | 目录记录数（26 active + 5 overlay） | `catalogue-app.json`；`docs/20-catalogue-audit.md` |

---

## 6. 数字 × 材料交叉引用

| 数字 | 出现在 | owner | 真相源类型 |
|---|---|---|---|
| 15 / 60 / 76 / 18 / 12 | 规则 / 矩阵 / 状态机 / 不变量 / 变异 | 王嘉瑞 / 杨壹硕 | `assets/rules`、`tools/check-matrix.mjs` |
| 31 | 目录记录数 | 刘喆 / 陈思言 | `catalogue-app.json` |
| 13269 / 12069 | 演示锚点 | 王嘉瑞 | fixture `fx_suggestion_300_plus_100` |
| 11414 | 推荐示例（8 类，12000 档） | 黄奕维 / 陈思言 | 答辩构建 rc4（12-06）平板实测；九步 9/9、67 分 |
| 337 / 320 | 3D + 冲突锚点 | 阮立坤 / 陈思言 | `catalogue-app.json` + fixture |
| 588 / 750 / 550 | 电源规则 | 王嘉瑞 | `docs/03 §3.7` + fixture |
| 2026-11-04 / 2026.11 | 价格快照 | 陈思言 | `catalogue-app.json` + `SOURCES.md` |
