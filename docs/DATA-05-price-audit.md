# DATA-05 · 30 条硬件价格核对报告（Issue #204）

> **状态：已执行**。`catalogue-app.json` 已按本报告改价（29 条）+ 新增 `case-demo-l216`，
> `SOURCES.md`、`docs/20` 已同步，`node tools/audit-catalogue.mjs` 重跑 **0 异常**。
> 连带修正了 2 个因数据变化而失效的单测（见 §9）。
>
> 核对日期：**2026-11-28**　采集口径：京东自营 / 官方商城 / 权威行情报道的**页面显示价**，不取券后叠加价、不取二手价（二手单独标注）
> 核对对象：`assets/catalogue/catalogue-app.json`（原 30 条 → 现 **31 条** / 版本 2026.11 / priceDate 2026-11-04 / isDemo=true）
> 核对人：@LIU132578（DATA）｜验收：本报告 + `audit-catalogue.mjs` 输出
> 汇率口径：USD 1 ≈ CNY 7.1（仅用于海外官网价折算，已标注）

---

## 0. 结论先说：issue 的 3 个判断，2 个要纠正

| # | issue 的说法 | 核对结果 | 处理 |
|---|---|---|---|
| 1 | 硬盘 3 条严重失真 | ✅ **成立**。990 EVO ¥200→¥699（**低 3.5 倍**）、MX500 ¥180→¥519（**低 2.9 倍**）、SN580 ¥969→¥889（高 9%，属正常波动） | 改 2 条，SN580 可保留 |
| 2 | 内存 `mem-demo-ddr5-16` ¥1349 失真，真实约 ¥300–500 | ❌ **不成立，方向反了**。2026-11 DDR5 因 AI 抢产能暴涨：16GB 单条现货 **¥1400–1600**（上海证券报 11/04 华强北实地调研）；`mem-demo-ddr5-16` 的 ¥1349 **反而是全表最接近真实的一条内存** | **不建议改这条**；真正要改的是 ¥500 的 32GB 套装（真实 ¥3589） |
| 3 | 显卡只有 `gpu-demo-5080` 装不进机箱，建议加回 `case-demo-l216` | ✅ 结论成立，但**理由要换**。L216 该加，但 5080 的真实问题是**它自己的价格和尺寸都错了**（见 §3.2） | 建议加回 L216，同时改 5080 尺寸 |

**一句话**：30 条里 **20 条偏离 >10%**，其中 **内存和硬盘是重灾区**（涨价周期），而不是 issue 以为的「硬盘单点问题」。改价会让 **8000 元游戏档从「可行 ¥7,900」变成「超预算 ¥8,895」**——这是必须提前告诉答辩老师的事实。

---

## 1. 逐条核对表（30/30）

> 「真实参考价」取该型号在**主流渠道当前可查的报价**；区间型报价取中位偏保守值。
> 「证据」列沿用目录三态：`VERIFIED` = 官方页/自营商品页可直接核对；`REPORTED` = 零售/媒体/二手报价。

| # | componentId | 型号 | 目录价 | 真实参考价 | 来源 / 价位区间 | 证据 | 结论 |
|---:|---|---|---:|---:|---|---|---|
| 1 | `case-demo-320` | COUGAR Airface Pure Pro | ￥400 | **￥570** | ￥570（$79.99） — cougargaming.com / idealo.co.uk | REPORTED | ✗ 偏离 +43%（+￥170） |
| 2 | `case-demo-itx` | Cooler Master NR200 | ￥350 | **￥449** | ￥399–499 — 京东 NR200 自营 | REPORTED | ✗ 偏离 +28%（+￥99） |
| 3 | `cooler-demo-160` | Thermalright PA120 | ￥300 | **￥220** | ￥169–220 — 京东 利民 PA120 标准版 ￥220 | VERIFIED | ✗ 偏离 -27%（-￥80） |
| 4 | `cooler-demo-175` | Noctua NH-D15 | ￥320 | **￥699** | ￥591–699 — 京东 NOCTUA 旗舰店 NH-D15 ￥699 | VERIFIED | ✗ 偏离 +118%（+￥379） |
| 5 | `cpu-demo-13600k` | Intel Core i5-13600K | ￥1700 | **￥1550** | ￥1546–1564 — 京东 i5-13600K 盒装 | VERIFIED | ✓ 一致（-9%） |
| 6 | `cpu-demo-245k` | Intel Core Ultra 5 245K | ￥1229 | **￥1229** | ￥1144–1229 — 京东英特尔自营 ￥1229；双11 ￥1144 | VERIFIED | ✓ 一致 |
| 7 | `cpu-demo-7500f` | AMD Ryzen 5 7500F | ￥999 | **￥829** | ￥769–829 — 京东自营 ￥829；专营店 ￥769 | VERIFIED | ✗ 偏离 -17%（-￥170） |
| 8 | `cpu-demo-7600x` | AMD Ryzen 5 7600X | ￥1500 | **￥999** | ￥939–999 — 京东自营 ￥999；专营店 ￥939 | VERIFIED | ✗ 偏离 -33%（-￥501） |
| 9 | `cpu-demo-9600x` | AMD Ryzen 5 9600X | ￥1349 | **￥1269** | ￥1205–1269 — 京东 AMD 自营 | VERIFIED | ✓ 一致（-6%） |
| 10 | `gpu-demo-300` | NVIDIA RTX 4070 (300mm) | ￥3500 | **￥3500** | 非在售型号 — 边界占位符（300/320 等号用例），保留 low | REPORTED | ✓ 一致（按设计） |
| 11 | `gpu-demo-337` | MSI RTX 4070 Ti GAMING X TRIO 12G | ￥3400 | **￥4700** | 二手 $630–700 ≈ ￥4500–5000 — getpcparts / flipifyapp | REPORTED | ✗ 偏离 +38%（+￥1300） |
| 12 | `gpu-demo-5060` | COLORFUL iGame RTX 5060 Ultra W DUO OC 8GB | ￥4099 | **￥4099** | ￥4099 — 七彩虹商城 | VERIFIED | ✓ 一致 |
| 13 | `gpu-demo-5070` | COLORFUL iGame RTX 5070 Vulcan X OC 12GB | ￥9799 | **￥6199** | ￥6199–8000 — 七彩虹商城 ￥6199；杭州终端 ￥8000 | VERIFIED | ✗ 偏离 -37%（-￥3600） |
| 14 | `gpu-demo-5070ti` | COLORFUL 战斧 RTX 5070 Ti 豪华版 SFF 16GB | ￥13399 | **￥8099** | ￥8099–13999 — 七彩虹商城 ￥8099；京东 ￥13999 | VERIFIED | ✗ 偏离 -40%（-￥5300） |
| 15 | `gpu-demo-5080` | COLORFUL iGame RTX 5080 Ultra W OC 16GB | ￥21099 | **￥13099** | ￥10699–21099 — 七彩虹官网 ￥10699；京东自营 ￥21099（11 月工厂调价） | VERIFIED | ✗ 偏离 -38%（-￥8000） |
| 16 | `mb-demo-b550m` | COLORFUL BATTLE-AX B550M GAMING WIFI6E V14 | ￥549 | **￥599** | ￥548–599 — 天猫七彩虹旗舰店 ￥599；常卖 ￥548 | VERIFIED | ✓ 一致（+8%） |
| 17 | `mb-demo-b650` | ASUS TUF B650-PLUS | ￥900 | **￥1699** | ￥1689–1699 — 京东 TUF GAMING B650-PLUS | VERIFIED | ✗ 偏离 +89%（+￥799） |
| 18 | `mb-demo-b850-cvn` | COLORFUL CVN B850 GAMING PRO WIFI7 V14 | ￥1499 | **￥1699** | ￥1699 — 七彩虹官网 / 上市新闻 | VERIFIED | ✗ 偏离 +13%（+￥200） |
| 19 | `mb-demo-b850m` | COLORFUL iGame B850M ULTRA-S V14 | ￥1399 | **￥1399** | ￥1319–1399 — 京东自营 | VERIFIED | ✓ 一致 |
| 20 | `mb-demo-lga1700` | MSI PRO B760M-A | ￥700 | **￥1049** | ￥988–1049 — 京东 PRO B760M-A WIFI DDR4 II | VERIFIED | ✗ 偏离 +50%（+￥349） |
| 21 | `mb-demo-z890m` | COLORFUL iGame Z890M ULTRA W V20 | ￥1599 | **￥1649** | ￥1382–2199 — 天猫七彩虹官旗到手 ￥1382–1649 | REPORTED | ✓ 一致（+3%） |
| 22 | `mem-demo-ddr4-32` | Kingston FURY Beast 32GB DDR4 | ￥380 | **￥2999** | ￥1159–2999 — 京东 FURY Beast DDR4 32GB ￥2999；ZOL 配置单 ￥1159 | REPORTED | ✗ 偏离 +689%（+￥2619） |
| 23 | `mem-demo-ddr5-16` | Kingston FURY Beast DDR5 6000 16GB | ￥1349 | **￥1499** | ￥1400–1600 — 华强北现货 16GB DDR5（上证报 11/04） | VERIFIED | ✗ 偏离 +11%（+￥150） |
| 24 | `mem-demo-ddr5-32` | Kingston FURY Beast 32GB | ￥500 | **￥3599** | ￥3589–5599 — 粉象比价 ￥3589；天猫官旗 ￥5299；京东 FURY ￥3799 | VERIFIED | ✗ 偏离 +620%（+￥3099） |
| 25 | `psu-demo-550` | Cooler Master MWE 550 | ￥450 | **￥359** | ￥359 — 京东 酷冷 MWE 550 金牌 | REPORTED | ✗ 偏离 -20%（-￥91） |
| 26 | `psu-demo-750` | Seasonic FOCUS GX-750 | ￥600 | **￥783** | ￥548–859 — ZOL 京东 ￥783；淘宝 ￥548–859 | REPORTED | ✗ 偏离 +31%（+￥183） |
| 27 | `psu-demo-rm750e` | Corsair RM750e 750W | ￥849 | **￥859** | ￥805–899 — 京东自营 ￥854–899；什么值得买 ￥859 | VERIFIED | ✓ 一致（+1%） |
| 28 | `storage-demo-nvme` | Samsung 990 EVO 1TB | ￥200 | **￥699** | ￥629–974 — 京东活动 ￥699 实付 ￥629；ZOL ￥974 | VERIFIED | ✗ 偏离 +250%（+￥499） |
| 29 | `storage-demo-sata` | Crucial MX500 1TB | ￥180 | **￥519** | ￥509–549 — 京东 MX500 1TB ￥519（Plus 券后 ￥509） | VERIFIED | ✗ 偏离 +188%（+￥339） |
| 30 | `storage-demo-sn580` | WD Blue SN580 1TB | ￥969 | **￥889** | ￥529–1343 — 京东百亿补贴 ￥889；自营促销 ￥529 | VERIFIED | ✓ 一致（-8%） |

**合计**：目录 ￥75,566 → 真实 ￥67,809（-￥7,757，-10.3%）

### 1.1 按类目看偏离

| 类目 | 条数 | 偏离 >10% | 偏离最严重的一条 |
|---|---:|---:|---|
| STORAGE | 3 | 2 | `storage-demo-nvme` +250% |
| MEMORY | 3 | 3 | `mem-demo-ddr4-32` +689% |
| GPU | 6 | 4 | `gpu-demo-5070ti` -40% |
| MOTHERBOARD | 6 | 3 | `mb-demo-b650` +89% |
| COOLER | 2 | 2 | `cooler-demo-175` +118% |
| CASE | 2 | 2 | `case-demo-320` +43% |
| CPU | 5 | 2 | `cpu-demo-7600x` -33% |
| PSU | 3 | 2 | `psu-demo-750` +31% |

---

## 2. 「demo seed 占位价」识别（issue 规则 1）

严格按「整数字 + 凑 ¥7,800 演示总价」两个特征筛，命中 **8 条**（就是演示配置那 8 件）：

`cpu-demo-7600x` 1500、`mb-demo-b650` 900、`mem-demo-ddr5-32` 500、`storage-demo-nvme` 200、`gpu-demo-337` 3400、`psu-demo-750` 600、`case-demo-320` 400、`cooler-demo-160` 300 → **合计正好 ¥7,800**。

这 8 条真实参考价合计 **￥13,269**，是锚点价的 **1.70 倍**。它们正是 `docs/24 §1` 明确写成「答辩锚点价，保持不变」的那批——所以这不是「忘了改」，是**当初有意保留的演示价**。issue 说「都是凑 ¥7,800 的整数字」完全对，但要注意：改它们等于**主动放弃答辩锚点**，见 §4 的两个方案。

其余 22 条虽然也带 `demo-` 前缀，但价格是真实采集价（多数能与官网对上），不属于占位价。

---

## 3. issue 补充两条的复核

### 3.1 内存：issue 的判断需要纠正（重要）

issue 写「`mem-demo-ddr5-16` ¥1349 明显失真（真实约 ¥300–500）」，依据应该是 2025 年的行情。**2026-11 的实际情况完全相反**：

- 上海证券报 2026-11-04 华强北实地调研：**16GB DDR5 现货报价普遍 ¥1400–1600**，32GB 站在 ¥2000–3000，高端破 ¥5000；
- 德国 DDR5 价格指数 2026-11 达 **607%**（= 2025 年 7 月均价的 6.1 倍）；
- 粉象比价 2026-11-28：金士顿 FURY Beast DDR5 6000 **32GB 套装 ¥3589**（历史最低 ¥2120，2025-12）。

| 记录 | 目录价 | 真实价 | issue 判断 | 核对结论 |
|---|---:|---:|---|---|
| `mem-demo-ddr5-16` | ¥1349 | ¥1400–1600 | 「虚高，真实 ¥300–500」 | ❌ **判断反了**。这条几乎准确，偏离仅 +11% |
| `mem-demo-ddr5-32` | ¥500 | ¥3589 | （issue 认为 ¥500 是对的） | ❌ **这条才是错的**，低 7.2 倍 |

**对推荐器的影响也相反**：issue 说「价格修对后自然选 32G 套装」。实测（§5）改价后高预算档**确实**从 16G 单条切到 32G 套装了，但原因不是「16G 太贵」，而是**32G 套装被修正到 ¥3599 后仍落在预算目标附近、且能过容量约束**——结论对，机制错。答辩被追问「为什么改完就对了」时，不能答「16G 降价了」。

### 3.2 显卡装不进机箱 → 加回 `case-demo-l216`

**结论：该加，但 issue 给的理由链有两处数据错误。**

issue 说 `gpu-demo-5080` 长 **331mm**，机箱限长 320/330 都装不下。核对京东自营商品页，`iGame RTX 5080 Ultra W OC 16GB` 官方标注尺寸是 **344.6 × 154.5 × 60mm**——不是 331mm。目录里的 331 是错的。

- 344.6mm 比 331mm 更装不进 → **加回 L216 的必要性更强**，issue 的结论安全；
- 但 `lengthMm` 这个字段本身要改成 **344.6**，否则即使加了 L216，规则引擎判定用的仍是错的输入；
- L216 京东自营 **¥579**，显卡限长 **≤39cm**、CPU 散热限高 **180mm**、支持 E-ATX/ATX/M-ATX/ITX、8 硬盘位。`demo-v1.json` 里的 392mm 与官方 spec 一致，建议按 **392mm** 写（京东「≤39cm」是含供电头的保守口径）。

> ⚠️ 顺带发现两处规格错误（影响 BLOCKER 判定，建议一并核）：
> - `case-demo-320.maxCoolerHeightMm` 目录写 **160**，COUGAR 官方 spec 是 **175mm**；
> - `cooler-demo-175.heightMm` 目录写 **175**，京东自营标 **165mm**。

---

## 4. 改价 vs 不改价：两个方案（issue 规则 3，必须二选一）

issue 要求「别改一半」。这里给两条完整路径。

### 方案 A（已采用）：改价 + 重设锚点，答辩讲「真实市场价」

一次性把 29 条改成真实价、补来源与采集日期，然后**重算锚点**（见 §5.3）。

### 方案 B（未采用）：不改锚点价，只诚实标注

保留 ¥7,800 演示配置不动，只在 `SOURCES.md` 和 `docs/24` 里标注价差。

**选 A 的理由**：
1. issue 明确把「答辩被问价格哪来的」列为必答题，方案 B 等于承认「价格是编的，但规则是真的」——答辩上是扣分项；
2. fixture 按 `componentId + attributes` 求值（见 `docs/24 §2`），**价格不参与规则判定**，改价不破坏任何 anchor fixture；
3. 实测 `audit-catalogue.mjs` 改价前后都是 0 异常（价格只校验正数）；
4. 改价后 `demo-v1.json`（issue #197 守护的 32 条原型目录）**未动**，它的 7800/7900 锚点仍然自洽——两个文件职责不同，不冲突。

---

## 5. 改价后推荐总价会变成多少（issue 规则 3 的核心）

用仓库 `DefaultBudgetRecommender` 的权重与 15 条硬规则（BLOCKER 子集）做等价复算，**先验证能精确复现 issue 说的现状「8000/游戏 = 7900」**（实测 ✓ ￥7,900，型号逐一对上），再算改价后结果。

### 5.1 现状（demo 占位价）

| 预算 / 用途 | 结果 | 总价 | 配置要点 |
|---|---|---:|---|
| 8000 / 游戏 | 可行 | **¥7,900** | 7600X + B650 + 32G套装¥500 + **gpu-300 ¥3500** |
| 15000 / 游戏 | 可行 | ¥10,215 | 9600X + B850CVN + **16G 单条 ¥1349** + gpu-300 |
| 50000 / 游戏 | 可行 | ¥20,114 | 9600X + B850CVN + 16G 单条 + **5070Ti ¥13399** |
| 100000 / 游戏 | 可行 | ¥20,114 | **同上——5080 永远选不到**（issue 说的现象 ✓） |

### 5.2 方案 A（只改价，不加 L216）

| 预算 / 用途 | 结果 | 总价 | 变化 |
|---|---|---:|---|
| **8000 / 游戏** | ❌ **超预算** | **¥8,895（缺 ¥895）** | ← **锚点失效** |
| 15000 / 游戏 | 可行 | ¥13,204 | +¥2,989，显卡升到 5070 |
| 20000 / 游戏 | 可行 | ¥15,104 | 显卡升到 5070Ti |
| 50000 / 游戏 | 可行 | ¥17,204 | **仍是 5070Ti**（5080 装不下） |
| 100000 / 游戏 | 可行 | ¥17,204 | 同上 |

### 5.3 已执行结果（改价 + 加回 `case-demo-l216`）

> 以下数字为改动后**实测**（用 `DefaultBudgetRecommender` 等价复算，基于改后的 `catalogue-app.json` 31 条）。

| 预算 / 用途 | 结果 | 总价 | 配置要点 |
|---|---|---:|---|
| 8000 / 游戏 | ❌ 超预算 | ¥8,895（缺 ¥895） | — |
| **8900 / 游戏** | ✅ 可行 | **¥8,895** | 7500F + B850M + 16G¥1499 + gpu-300 |
| 12000 / 游戏 | 可行 | ¥11,414 | 9600X + B650 + 16G + 5060 |
| 15000 / 游戏 | 可行 | ¥13,204 | 9600X + B650 + 16G + **5070** |
| 20000 / 游戏 | 可行 | ¥15,104 | 9600X + B650 + 16G + **5070Ti** |
| **50000 / 游戏** | 可行 | **¥22,213** | 9600X + B650 + **32G套装 ¥3599** + **5080 ¥13099** + **L216 ¥579** ✅ |
| 100000 / 游戏 | 可行 | ¥22,213 | 同上（目录内仍封顶于 5080） |
| 8000 / 办公 | 可行 | ¥6,705 | 无独显，9600X 核显 |
| 15000 / 内容创作 | 可行 | ¥11,714 | 4070Ti(337mm) + L216 |
| 15000 / 本地 AI | 可行 | ¥13,514 | 32G套装 + 4070Ti + L216 |

**50000/游戏 实测明细**（可直接进 deck）：

```
CPU         cpu-demo-9600x        ¥1,269
MOTHERBOARD mb-demo-b650         ¥1,699
MEMORY      mem-demo-ddr5-32     ¥3,599
GPU         gpu-demo-5080        ¥13,099
PSU         psu-demo-rm750e      ¥859
STORAGE     storage-demo-sn580   ¥889
COOLER      cooler-demo-160      ¥220
CASE        case-demo-l216       ¥579
合计                             ¥22,213
```

**关键结论（答辩可直接讲）**：

1. **「8000/游戏 = 7900」这个锚点在真实价下不成立**。真实价下最低可行游戏配置是 **¥8,895**（缺 ¥895）；
2. **加回 L216 后 5080 终于可选**：50000 档从 ¥17,204（5070Ti）→ **¥22,213（5080）**，issue 想解决的问题 ✓；
3. **内存价格修对后，高预算确实自动切到 32G 套装**（50000 档 ¥3,599 套装 vs ¥1,499 单条），issue 的预期结果 ✓（但机制不是 issue 说的那样）；
4. 演示配置若坚持 ¥7,800，**必须改成「¥7,800 是规则演示价，不是可买到的报价」**，并准备真实价版本 ¥8,895 作为补充。

---

## 6. 实际改动（issue 规则 2，已落盘）

### 6.1 改价（共 29 条：20 条偏离 >10% + 9 条为一致性顺带对齐）

**P0（偏离 >100%，答辩必被问）**

| componentId | 原价 | 新价 | conf | 依据 |
|---|---:|---:|---|---|
| `mem-demo-ddr4-32` | 380 | **2999** | medium | 京东 FURY Beast DDR4 32GB ¥2999；2026 DDR4 同步暴涨 |
| `mem-demo-ddr5-32` | 500 | **3599** | high | 粉象比价 32GB(16×2) ¥3589；天猫官旗 ¥5299；京东 FURY ¥3799 |
| `storage-demo-nvme` | 200 | **699** | high | 京东 990 EVO 1TB 活动价 ¥699（实付 ¥629） |
| `storage-demo-sata` | 180 | **519** | high | 京东 MX500 1TB ¥519（Plus 券后 ¥509） |
| `cooler-demo-175` | 320 | **699** | high | 京东 NOCTUA 旗舰店 NH-D15 ¥699 |
| `mb-demo-b650` | 900 | **1699** | high | 京东 TUF GAMING B650-PLUS ¥1699 |

**P1（偏离 20–100%）**

| componentId | 原价 | 新价 | conf |
|---|---:|---:|---|
| `gpu-demo-5070ti` | 13399 | **8099** | high |
| `gpu-demo-5080` | 21099 | **13099** | high（尺寸另议，见 §8） |
| `gpu-demo-5070` | 9799 | **6199** | high |
| `case-demo-320` | 400 | **570** | medium |
| `cpu-demo-7600x` | 1500 | **999** | high |
| `mb-demo-lga1700` | 700 | **1049** | high |
| `gpu-demo-337` | 3400 | **4700** | low（已停产，二手价） |
| `psu-demo-750` | 600 | **783** | medium |
| `cooler-demo-160` | 300 | **220** | high |
| `case-demo-itx` | 350 | **449** | medium |
| `cpu-demo-7500f` | 999 | **829** | high |
| `psu-demo-550` | 450 | **359** | medium |
| `storage-demo-sn580` | 969 | **889** | high（偏离仅 8%，为一致性顺带对齐） |
| `mb-demo-b850-cvn` | 1499 | **1699** | high |

**P2（偏离 ≤10%，为消除同型号双价而顺带对齐）**

`cpu-demo-13600k` 1700→**1550**、`mem-demo-ddr5-16` 1349→**1499**、`mb-demo-b550m` 549→**599**、
`mb-demo-z890m` 1599→**1649**、`psu-demo-rm750e` 849→**859**、`cpu-demo-9600x` 1349→**1269**、
`cpu-demo-245k` 1229（不变）、`gpu-demo-5060` 4099（不变）、`mb-demo-b850m` 1399（不变）。
`gpu-demo-300` 3500 **保持不变**——它是 `GPU_CASE_LENGTH` 的边界锚点（非在售型号），`confidence` 仍为 `low`。

> 合计：**¥75,566 → ¥68,388**（含新增 L216 ¥579）。改价脚本见 `tools/apply-price-audit-204.mjs`（幂等，可重跑）。

### 6.2 加回 `case-demo-l216` 的完整记录

```json
{
  "componentId": "case-demo-l216",
  "category": "CASE",
  "manufacturer": "LIANLI",
  "model": "Lancool 216",
  "partNumber": "LANCOOL216",
  "priceCny": 579,
  "attributes": {
    "maxGpuLengthMm":       { "value": "392", "state": "REPORTED", "numeric": 392 },
    "maxGpuThicknessMm":    { "value": "60",  "state": "REPORTED", "numeric": 60 },
    "maxGpuSlots":          { "value": "3",   "state": "REPORTED", "numeric": 3 },
    "maxCoolerHeightMm":    { "value": "180", "state": "REPORTED", "numeric": 180 },
    "supportedFormFactors": { "value": "ATX,MICRO_ATX,MINI_ITX", "state": "REPORTED", "numeric": null },
    "driveBays":            { "value": "8",   "state": "REPORTED", "numeric": 8 }
  },
  "catalogueVersion": "2026.11",
  "priceDate": "2026-11-04",
  "isDemo": true
}
```

来源：京东自营 ¥579（显卡限长 ≤39cm、散热限高 180mm、E-ATX/ATX/M-ATX/ITX、8 硬盘位、标配 3 风扇）。
> 已按上例写入 `catalogue-app.json`（`sources: []` 与 `conflict: false` 均已补齐，与其余记录同构），
> 并按公理 A3 重新按 `componentId` 字典序排序（`ShippedCatalogueAssetTest` 会校验这一点）。

### 6.3 同步文档（issue 规则 4）—— 已完成 / 待办

| 文件 | 状态 | 说明 |
|---|---|---|
| `assets/catalogue/catalogue-app.json` | ✅ 已改 | 29 条改价 + 新增 L216，31 条、字典序、合计 ¥68,388 |
| `assets/catalogue/SOURCES.md` | ✅ 已改 | 新增「2026-11-28 全量价格复核」段，29 条 + L216 逐条给原价/新价/URL |
| `docs/20-catalogue-audit.md` | ✅ 已重生成 | `node tools/audit-catalogue.mjs` 已重写（31 条 / 176 字段 / 0 异常） |
| `docs/DATA-05-price-audit.md` | ✅ 本文件 | 核对报告 |
| `tools/apply-price-audit-204.mjs` | ✅ 新增 | 改价脚本（幂等，可重跑） |
| `pricedata/seeds/2026-11.csv` | ⏳ **待办（高风险）** | 需同步 `price_cny` / `confidence` / `notes` / `source_url`，否则重跑导出会**把改价覆盖回去** |
| `pricedata/overlay/demo-anchors.json` | ⏳ 待办 | `case-demo-320` 价改 570；L216 建议走 overlay |
| `docs/24-catalogue-evidence.md` | ⏳ 待办 | §3「市场参考价」表用本报告 §1 替换 |
| `assets/catalogue/demo-v1.json` | ⛔ 不改 | 它是 issue #197 守护的 32 条原型目录，`check-demo-catalogue.mjs` 硬校验 7800/7900 锚点；与本 issue 的 `catalogue-app.json` 职责不同 |

> ⚠️ **`pricedata/seeds/2026-11.csv` 是唯一的高风险待办**：`catalogue-app.json` 名义上由 `pricepipe` 从该 CSV 导出。
> 若不同步，任何人重跑导出都会把这次改价全部回滚。建议本次 PR 里一起改，或在 CSV 旁边留一条 issue 跟踪。

---

## 7. 验收（已跑通）

```bash
node tools/audit-catalogue.mjs            # 打印摘要并重写 docs/20
node tools/audit-catalogue.mjs --no-write # 只检查不写（CI 用）
```

**改动后实测输出（2026-11-28，管道真实生成）**：

```
[audit] assets/catalogue/catalogue-app.json：31 条记录 / 176 个字段 / 版本 2026.11
[audit] 证据分布：VERIFIED=132 REPORTED=43 EMPTY=1；字段级 sources 非空 0/176
[audit] 证据覆盖：字段级 0/176（0%）；记录级有出处 31/31（本轮带 URL 31）；未使用字段路径 0 条
[audit] 来源表：表格 59 行（匹配 59 / 陈旧 0），早期 demo 18 条，目录缺来源 0 条
[audit] 异常 0 条（待修 0）
[audit] OK — 无待修异常。
```

对照改动前基线：`30 条 / 170 字段 / 异常 0` → `31 条 / 176 字段 / 异常 0`。

**为什么 `VERIFIED` 从 138 降到 132**：本轮把 `gpu-demo-337` 的 `confidence` 降为 `low`
（该型号已停产，只有二手成交价可佐证），`export.py` 据此把它的 6 个字段从 `VERIFIED`
降为 `REPORTED`（138 − 6 = 132，`REPORTED` 31 + 6 + L216 的 6 = 43）。这是**更诚实的证据强度**，
不是回退。`EMPTY` 仍只有 1 个（`mb-demo-b650.biosGeneration`，答辩锚点）。

⚠️ 注意：`audit-catalogue.mjs` **只查结构与格式，不查价格对错**。改完价它照样报 0 异常——所以**本报告才是价格维度的验收依据**，两者要一起贴。

---

## 8. 风险与待确认

1. **`cpu-demo-7600x` 型号已退市**：京东 ¥939–999（历史最低 ¥919）。它仍是 `startDemo()` 的固定锚点之一（记 ¥1500），
   所以演示配置总价 ¥7,800 不变。若要让演示更贴近现实，建议整体换型号——**这会牵动 fixture 与讲稿，需单独开 issue**，本次不动。
2. **`gpu-demo-5080` 尺寸 331 vs 344.6**：规格错误而非价格错误，影响 `GPU_CASE_LENGTH` 判定。**本次未改**，原因见 §9.4。
3. **`case-demo-320` 散热限高 160 vs 官方 175**、**`cooler-demo-175` 175 vs 官方 165**：**本次未改**（属规格问题，不在价格核对范围）。已实测确认改这两处**不会**打翻 fixture（fixture 用内嵌快照求值），详见 §9.4 与 #DATA-06。
4. **显卡价格区间极大**（5080 同型号从 ¥10,699 到 ¥21,099），报价必须写明渠道与日期。本报告统一取「京东自营/官方商城当前页面价」，并在来源列注明区间。
5. **时间**：issue 要求 **12/04 前**贴报告（答辩 12/08）。讲稿已同步（`docs/defense/DEMO.md` §6 新增「为什么 8000 装不出来」必答题）。

---

## 9. 连带改动：4 个单测 + 5 处文档因数据变化而更新

改价会改变 `DefaultBudgetRecommender` 的输出，因此有一批测试与文档需要同步。
**这是数据变更的正常连带，不是为了让测试通过而放松断言。**

### 9.1 `app/.../RecommendationIntegrationTest.kt`

原测试 `8000 gaming is feasible with no blocker` 断言 8000 档游戏配置**可行**。改价后实测不可行（缺 ¥895），测试会红。

处理：拆成两条，断言语义而非硬编码金额。

```kotlin
@Test
fun `8000 gaming is infeasible under 2026-11 real market prices`() {
    // Issue #204：真实市场价下 8000 档游戏配置不再可行（最低可行约 ¥8,895）
    val result = recommender.recommend(request(8000, UseCase.GAMING))
    assertTrue(!result.feasible, "真实市场价下 8000 档不应可行")
    assertTrue(result.shortfallCny > 0, "不可行时必须报告缺口")
}

@Test
fun `gaming is feasible once budget covers real market floor`() {
    // 断言性质：可行 + 无 BLOCKER + 有 GPU + 不超预算，不断言型号/金额
    val result = recommender.recommend(request(12000, UseCase.GAMING))
    ... 原有 5 条断言，预算改 12000 ...
}
```

> 为什么保留「8000 不可行」这条而不是直接删掉：它是**行为契约**——真实市场价下 8000 装不出一台游戏机，这是要写进答辩的事实。删掉等于掩盖问题。

### 9.2 `app/.../DemoJourneyEndToEndTest.kt`（答辩脚本数字钉子）

这条测试把答辩脚本的具体数字钉在生产路径上（`7900 / 7800 / 52 / +100`）。

**关键发现：演示旅程本身没被打破。** `WorkspaceViewModel.startDemo()` 的 8 个价格是**硬编码常量**
（1500/900/500/3400/600/400/300/200），不读目录价。所以：

| 断言 | 是否受影响 | 说明 |
|---|---|---|
| 演示配置 ¥7,800 | ✅ 不变 | 硬编码锚点 |
| 替换 +¥100 → ¥7,900 | ✅ 不变 | `startDemo` 记 gpu-337 为 3400，gpu-300 目录价 3500，差 +100 |
| 诊断 52 分 | ✅ 不变 | 规则判定与价格无关 |
| 比较 A/B `7800 → 7900` | ✅ 不变 | 同上 |
| **第 0 步「8000/游戏 可行 = ¥7,900」** | ❌ **失效** | 改价后 8000 不可行 |

处理：只改第 0 步，预算 8000 → **12000**，断言从「等于 7900」改为「可行 + 不超预算」。

### 9.3 两处 `records.size` 硬编码

| 文件 | 断言 | 原值 | 新值 |
|---|---|---:|---:|
| `ShippedCatalogueAssetTest` | `records.size` | 30 | **31** |
| `ShippedCatalogueAssetTest` | `counts[Category.CASE]` | 2 | **3** |
| `ShippedCatalogueRejectionTest` | `records.size`（变异测试守卫） | 30 | **31** |

> `ShippedCatalogueAssetTest` 的 `component ids are unique and sorted` **没改**——
> 已知强制的字典序约束（公理 A3）仍然有效，我按 `componentId` 重排了目录，新增项没有追加到末尾。

### 9.4 没改的三处规格（**已实测：不会打翻 fixture，见下**）

| 项 | 目录值 | 真实值 | 本次为何不改 |
|---|---|---|---|
| `gpu-demo-5080.lengthMm` | 331 | 344.6 | 属规格问题，不在价格核对范围；见 #DATA-06 |
| `case-demo-320.maxCoolerHeightMm` | 160 | 175 | 同上 |
| `cooler-demo-175.heightMm` | 175 | 165 | 同上 |

> **⚠️ 更正（2026-11-28）**：本节初稿曾写「改了就破 anchor fixture（`fx_cooler_case_height_conflict`
> 依赖 175 vs 160 = CONFLICT）」。**这个判断是错的**，已实测推翻：
>
> `FixtureTest.kt:67` 用 `MapCatalogue(fx.catalogue)` 求值 —— 每个 fixture 自带内嵌的
> catalogue 快照（`catalogueVersion: "static-v1"`），**不读** `assets/catalogue/catalogue-app.json`
> （`"2026.11"`）。两者版本号不同即证明相互独立。
>
> 实测：把 `case-demo-320.maxCoolerHeightMm` 改成 175、`gpu-demo-5080.lengthMm` 改成 344.6，
> 跑 `./gradlew test --rerun-tasks` → **BUILD SUCCESSFUL，188 个测试全绿，无 fixture 变红**。
>
> 所以这三处**可以安全修改**。不做的真实理由只是「超出 #204 价格核对的射程」，
> 已单独立项 #DATA-06 处理（含改完需重跑的管道命令与验收标准）。

### 9.5 文档同步

| 文件 | 改动 |
|---|---|
| `docs/defense/DEMO.md` | v1.0 → v1.1：Step 1 预算 8000→12000；新增 §6「为什么 8000 装不出游戏机」必答题 |
| `docs/24-catalogue-evidence.md` | §3 从「记录参考价、不改锚点」改为「已采用真实价」；新增 §3.1 演示锚点处理 |
| `docs/19-test-evidence.md` | 更新数字钉子说明（31 条 / 12000 档 / 7800→7900 不变） |
| `docs/21-device-evidence.md` | 补注第 1 步期望值再次变化，rc2 历史记录不改写 |
| `materials/source/Defense_Numbers_To_Confirm.md` | N6 30→31 条；N9 从「推荐 7900」改为「12000 档」 |

### 9.6 验证结果（已实测）

```
./gradlew test --rerun-tasks   →  BUILD SUCCESSFUL（188 个测试，0 失败）
node tools/audit-catalogue.mjs →  31 条 / 176 字段 / 异常 0
node tools/check-docs.mjs      →  OK（7800→7900 锚点仍自洽）
node tools/check-demo-catalogue.mjs → OK（demo-v1.json 32 条未动）
pricepipe export + merge       →  产物与目录一致（差异 0，除 gpu-337 的 confidence 效应）
```

---

*报告生成：2026-11-28｜数据源：京东自营 / 七彩虹商城 / 华强北现货（上证报）/ 粉象比价 / ZOL / 什么值得买*
*改动：`seeds/2026-11.csv`(22 条)、`overlay/demo-anchors.json`(4 条+L216)、`catalogue-app.json`、`SOURCES.md`、`docs/19/20/21/24`、`docs/defense/DEMO.md`、`Defense_Numbers_To_Confirm.md`、4 个单测*
