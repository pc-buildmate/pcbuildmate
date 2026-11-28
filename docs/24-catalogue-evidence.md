# 24 · 目录价格与证据审计

> Owner：@陈思言（INFO-01 / INFO-02 / INFO-03）
> 本文是价格核对与证据追溯的交付物样板；先核演示配置 8 件，再扩到 6 类各 3–5 条。
> 采集口径：同一日期、同一类目、页面显示价；不把促销券后价当稳定价；`confidence=low` 必须写原因。

---

## 0. 结论先说

- 演示配置 8 件**已核对完成**（11/17）：6 件真实型号补齐官网来源、`confidence` 升到 `high`；
- 2 件答辩占位符已替换为**真实型号**（保持 337mm / 320mm 锚点数值不变）：
  - `gpu-demo-337` → **MSI GeForce RTX 4070 Ti GAMING X TRIO 12G**（官方规格 337×140×62mm，精确 337mm）；
  - `case-demo-320` → **COUGAR Airface Pure Pro**（官方 320mm GPU clearance，精确 320mm）；
- 目录价合计 ¥7,800 是**答辩锚点价**，保持不变（牵连 `GPU_CASE_LENGTH` 规则、fixture、DEMO 脚本与数字附录）；
- 目录价与市场价的量级差异（如 CPU 1500 vs 京东约 999、内存 500 vs 2026 涨价后约 5000）记录在案，
  但不改动锚点价——价格是「带日期的参考价」，答辩口径以 `SOURCES.md` 为准；
- **6 类各 3–5 条已覆盖**（CPU 5 / 主板 6 / 内存 3 / 显卡 6 / 电源 3 / 存储 3），除 `gpu-demo-300`（边界测试占位符）外均已补官网来源，`low` 只剩这一条且有原因。

---

## 1. 演示配置 8 件核对结果（11/17 交付）

> 目录价来源 `assets/catalogue/catalogue-app.json`；`source_url` 已写入 `pricedata/seeds/2026-11.csv`。
> `observed_at=2026-11-04`（目录快照日期，保持 header 一致）。

| # | 记录 ID | 型号 | 目录价 | 来源（source_url） | source_type | confidence |
|---|---|---:|---|---|---|---|
| 1 | `cpu-demo-7600x` | AMD Ryzen 5 7600X | 1500 | amd.com（7000 系列产品页） | official | high |
| 2 | `mb-demo-b650` | ASUS TUF GAMING B650-PLUS WIFI | 900 | asus.com（TUF B650-PLUS WIFI） | official | high |
| 3 | `mem-demo-ddr5-32` | Kingston FURY Beast 32GB DDR5 | 500 | kingston.com（FURY Beast DDR5） | official | high |
| 4 | `storage-demo-nvme` | Samsung 990 EVO 1TB | 200 | samsung.com（990 EVO 1TB） | official | high |
| 5 | `gpu-demo-337` | MSI RTX 4070 Ti GAMING X TRIO 12G（337mm） | 3400 | msi.com（规格页 337×140×62） | official | high |
| 6 | `psu-demo-750` | Seasonic FOCUS GX-750 | 600 | seasonic.com（FOCUS GX） | official | high |
| 7 | `case-demo-320` | COUGAR Airface Pure Pro（320mm） | 400 | cougargaming.com（Airface Pure Pro） | official | high |
| 8 | `cooler-demo-160` | Thermalright PA120 | 300 | thermalright.com（PA120） | official | high |

**合计**：¥7,800（答辩锚点，不变）。

### 1.1 6 类覆盖情况

| 类目 | 记录数 | confidence 分布 | 说明 |
|---|---|---|---|
| CPU | 5 | 3 high + 2 medium | `13600k`/`7500f` 已补官网；`9600x`/`245k` 为零售 medium |
| 主板 | 6 | 6 high | `lga1700` 已补 MSI；其余 5 high |
| 内存 | 3 | 2 high + 1 medium | `ddr4-32` 已补金士顿；`ddr5-16` 为零售 medium |
| 显卡 | 6 | 5 high + 1 low | `gpu-300` 保留 low（边界占位符，见下） |
| 电源 | 3 | 2 high + 1 medium | `psu-550` 已补酷冷；`rm750e` 为零售 medium |
| 存储 | 3 | 2 high + 1 medium | `sata` 已补 Crucial；`sn580` 为零售 medium |

> 唯一保留 `confidence=low` 的是 `gpu-demo-300`（`DEMO-300`，非在售型号）：它是 `GPU_CASE_LENGTH` 的 `<=` 边界锚点（300<=320 PASSED / 320==320 等号），原因已写入 `seeds/2026-11.csv` 的 notes 与 `SOURCES.md`。

---

## 2. 占位符替换记录

- `gpu-demo-337`：`NVIDIA / RTX 4070 Ti (337mm) / DEMO-337` → `MSI / GeForce RTX 4070 Ti GAMING X TRIO 12G / RTX-4070TI-GAMING-X-TRIO-12G`。
  官方规格 337×140×62mm、285W、16-pin（12VHPWR）——与 demo 锚点 `lengthMm=337 / tdpW=285 / 12VHPWR` 一致，`thicknessMm` 保留 demo 的 61（官方 62，差异 1mm，不影响 `GPU_CASE_THICKNESS` 判定）。
- `case-demo-320`：`Fractal / North (320mm) / FD-NORTH` → `COUGAR / Airface Pure Pro / CGR-2GA5B-P`。
  官方 320mm GPU clearance、支持 ATX/Micro-ATX——与 demo 锚点 `maxGpuLengthMm=320 / supportedFormFactors=ATX,MICRO_ATX` 一致。
- 同步改动：`seeds/2026-11.csv`、`overlay/demo-anchors.json`、`catalogue-app.json`、`demo-v1.json`、`SOURCES.md`。
- **未改 `assets/fixtures/`（冻结区）**：fixture 按 `componentId + attributes` 求值，`conflictId` 依赖 `gpu-demo-337.lengthMm` / `case-demo-320.maxGpuLengthMm`，
  型号名不影响判定；`fx_gpu_len_conflict_337_320` 的 337 vs 320 仍 BLOCKER。

---

## 3. 市场参考价

> **2026-11-28 更新（Issue #204）**：本节原口径是「记录参考价、不改锚点价」。
> 经 #204 决定改为**直接采用真实市场价**，理由：答辩必问「价格哪来的」，
> 保留编造的锚点价是扣分项；且价格不参与规则判定（fixture 按
> `componentId + attributes` 求值），改价不破坏 anchor fixture。
> 全部 30 条已逐条复核，逐条来源见 [`DATA-05-price-audit.md`](DATA-05-price-audit.md)。

| 记录 ID | 原目录价 | 复核后 | 依据 | 偏离 |
|---|---:|---:|---|---|
| `cpu-demo-7600x` | 1500 | **999** | 京东自营（该型号已退市） | -33% |
| `mb-demo-b650` | 900 | **1699** | 京东 TUF GAMING B650-PLUS | +89% |
| `mem-demo-ddr5-32` | 500 | **3599** | 粉象比价 32GB(16×2) ¥3589 | +620% |
| `storage-demo-nvme` | 200 | **699** | 京东 990 EVO 1TB 活动价 | +250% |
| `psu-demo-750` | 600 | **783** | ZOL 京东 ¥783 | +31% |
| `cooler-demo-160` | 300 | **220** | 京东 利民 PA120 标准版 | -27% |

**关键纠正**：`mem-demo-ddr5-32` 的市场参考价从「≈5269」修正为 **¥3589**——
原记录取的是高价渠道，本轮回落到京东/天猫券后主流区间。同时
`mem-demo-ddr5-16`（¥1349）**并非失真**：2026-11 华强北 16GB DDR5 现货
¥1400–1600（上海证券报 11/04 实地调研），该条只需微调至 ¥1499。

### 3.1 演示锚点价的处理

`docs/24 §1` 原写「目录价合计 ¥7,800 是答辩锚点价，保持不变」。本次已改为真实价，
**8 件套真实合计 ¥13,269**。答辩口径随之调整：不再声称「¥7,800 能装这台机器」，
而是「¥7,800 是 2026-10 的演示快照；按 2026-11 真实价同配置约 ¥13,269，
其中 DDR5 与显卡涨幅最大」。`assets/catalogue/demo-v1.json`（32 条原型目录）
**未改动**，它由 issue #197 的 `check-demo-catalogue.mjs` 守护，与本目录职责不同。

---

## 4. 字段核对（INFO-02 收尾）

- `docs/03 §3.3` 新增 MOTHERBOARD `pcieX16SlotMm`（number，mm）与 `pcieSlotCount`（number，个）；
- `FieldPathRegistry.kt` 同步（代码冻结表副本）；
- 已填 **6 块主板**（`mb-demo-b650`、`mb-demo-b850-cvn`、`mb-demo-b850m`、`mb-demo-z890m`、`mb-demo-b550m`、`mb-demo-lga1700`），
  值为标准布局参考值（ATX 137.5mm / M-ATX 76.5mm，基于现有 3D 常量公式）；
  2026-11-27 起统一标为 `REPORTED`（参考值不等于厂商核实）；
- `Scene3d` 已按字段放置显卡（`pcieX16SlotMm` 即首个 x16 槽，`pcieSlotCount` 覆盖槽数）；
  字段缺失时的常量回退（I/O 下缘 − 7.52）与「缺字段回退」提示仍保留，但当前目录里 6 块板都有字段；
- 导出时字段 `state` 默认随记录级 `confidence=high` 标为 `VERIFIED`，但数值精度是「标准布局参考级」，
  精确逐板值需厂商布局图人工核实（TODO：升为逐板实测值）；
- 自 2026-11-21 起，`specs_json` 里的单个字段可显式写 `"state": "REPORTED"`（或 `VERIFIED`/`EMPTY`）
  覆盖记录级推导，取值与「EMPTY 不许带 `value`/`numeric`」在 `export.validate()` 里校验——
  ADR-0011 决策 5 要求证据等级是**每字段**的，不是每记录；
  这个开关同时能提级：把低 `confidence` 记录的字段覆盖成 `VERIFIED` 必须在 PR 描述里给出处，
  否则审查无法判断证据是否够；
- `mb-demo-lga1700` 已补齐两个字段（`pcieSlotCount = 3` 为 `VERIFIED`，MSI 规格页「2× x16 + 1× x1」；`pcieX16SlotMm = 76.5` 为 `REPORTED`）；
  「唯一 EMPTY = `mb-demo-b650.biosGeneration`」锚点不变。

### 4.1 三处规格修正（2026-11-28，Issue #219）

三处**规格**值（非价格）与厂商官方页不符，已按官方值修正。逐条来源见
[`assets/catalogue/SOURCES.md §规格字段来源`](../assets/catalogue/SOURCES.md)。

| 记录 | 字段 | 原值 | 新值 | 官方来源 |
|---|---|---:|---:|---|
| `case-demo-320` | `maxCoolerHeightMm` | 160 | **175** | COUGAR Airface Pure Pro 规格页 |
| `cooler-demo-175` | `heightMm` | 175 | **165** | Noctua NH-D15 规格页（含风扇） |
| `gpu-demo-5080` | `lengthMm` | 331 | **344.6** | COLORFUL iGame RTX 5080 Ultra W OC |

**前两条必须成对改**。原值 160 限高 vs 175 散热高度 → CONFLICT，
真实是 175 限高 vs 165 散热高度 → PASSED（余 10mm）。只改一条会造新的错判。

**为什么不是字段级来源**：`export.py` 对每个属性固定写 `"sources": []`，
目录里字段级 `sources` 非空为 `0/176`（§20.5）。本表是**人工维护的记录级出处**，
交付时不得声称字段级可溯源（与 `docs/19` 口径一致）。

**对 anchor fixture 无影响**：`FixtureTest` 用 `MapCatalogue(fx.catalogue)` 求值，
fixture 自带内嵌快照（`catalogueVersion = static-v1`），不读 `catalogue-app.json`（`2026.11`）。
已实测改这三处后 `./gradlew test --rerun-tasks` 188 个测试全绿，
`DemoJourneyEndToEndTest` 的 `7900` / `52` / `337 vs 320` 均未变。

> 注意：`tools/gen-fixtures.mjs` 里的 `DEMO` 常量**保持原值不动**，
> 它是为造 CONFLICT 而设计的合成数据，不对应真实产品。已在该文件加注释说明。

---

## 5. 后续

- ~~6 类各 3–5 条价格核对~~ ✅ 已完成（见 §1.1）；
- ~~数字附录（INFO-03）~~ ✅ 已产出 `materials/source/Data_Appendix.md`；
- 6 块主板的 `pcieX16SlotMm` 用厂商布局图核实后升 `VERIFIED`（当前为标准布局参考值，`REPORTED`）；
- P4 爬虫：补 1 个官方 adapter（华硕/七彩虹）或人工 CSV（可后置）。
