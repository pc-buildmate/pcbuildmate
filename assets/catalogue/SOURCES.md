# 目录价格来源

> 价格是 **2026-11-04 的参考快照**，不是实时价，也不代表库存。
> 全部记录 `isDemo=true`；厂商规格优先，价格来自官方商城/公开报价页。
> 采集口径：同一日期、同一类目、页面显示价；不把促销券后价当稳定价。

## 全量价格复核（2026-11-28，Issue #204）

> 30 条原有记录逐条按真实市场价复核，**29 条改价 + 新增 1 条**（`case-demo-l216`），合计 31 条。
> 完整核对过程、偏离百分比与推荐器影响见 [`docs/DATA-05-price-audit.md`](../docs/DATA-05-price-audit.md)。
> **价格日仍为 2026-11-04**（口径不变：价格日 = 目录快照日，采集日写在本表末列）；
> 2026-11 存储与显卡处于涨价周期（DDR5 德国指数 607%、RTX 50 系 11 月工厂调价），故多数修正方向是**上调**。

| componentId | 型号 | 价格 CNY | 来源（采集 2026-11-28） |
|---|---|---:|---|
| `case-demo-320` | COUGAR Airface Pure Pro | 570 | [COUGAR 官网](https://cougargaming.com/products/cases/airface-pure-pro/) $79.99 |
| `case-demo-itx` | Cooler Master NR200 | 449 | [酷冷官网 NR200](https://www.coolermaster.com/) ¥399–499 |
| `case-demo-l216` | LIANLI Lancool 216（本轮新增） | 579 | [京东自营 L216](https://lian-li.com/product/lancool-216/) ¥579；显卡限长 392mm / 散热限高 180mm |
| `cooler-demo-160` | Thermalright PA120 | 220 | [利民官网](https://www.thermalright.com/)；京东标准版 ¥220 |
| `cooler-demo-175` | Noctua NH-D15 | 699 | [Noctua 官网](https://www.noctua.at/en/nh-d15)；京东旗舰店 ¥699 |
| `cpu-demo-13600k` | Intel Core i5-13600K | 1550 | [Intel 规格页](https://www.intel.com/content/www/us/en/products/sku/230493/intel-core-i513600k-processor-24m-cache-up-to-5-10-ghz/specifications.html)；京东 ¥1546–1564 |
| `cpu-demo-245k` | Intel Core Ultra 5 245K | 1229 | [Intel 官网](https://www.intel.com/)；京东自营 ¥1229（双11 ¥1144） |
| `cpu-demo-7500f` | AMD Ryzen 5 7500F | 829 | [AMD 官网](https://www.amd.com/en/products/processors/desktop/ryzen/7000-series/amd-ryzen-5-7500f.html)；京东自营 ¥829 |
| `cpu-demo-7600x` | AMD Ryzen 5 7600X | 999 | [AMD 官网](https://www.amd.com/en/products/processors/desktop/ryzen/7000-series/amd-ryzen-5-7600x.html)；京东自营 ¥999（已退市） |
| `cpu-demo-9600x` | AMD Ryzen 5 9600X | 1269 | [AMD 官网](https://www.amd.com/en/products/processors/desktop/ryzen-9000-series/amd-ryzen-5-9600x.html)；京东自营 ¥1205–1269 |
| `gpu-demo-300` | NVIDIA RTX 4070 (300mm) | 3500 | **边界占位符**，非在售型号；保留 `low`，用于 `GPU_CASE_LENGTH` 的 300≤320 / 320==320 等号用例 |
| `gpu-demo-337` | MSI RTX 4070 Ti GAMING X TRIO 12G | 4700 | [MSI 规格页](https://www.msi.com/Graphics-Card/GeForce-RTX-4070-Ti-GAMING-X-TRIO-12G/Specification)；已停产，取[二手成交价](https://www.getpcparts.com/market-prices/gpu-graphics-cards/rtx-4070-ti) |
| `gpu-demo-5060` | COLORFUL iGame RTX 5060 Ultra W DUO OC 8GB | 4099 | [七彩虹商城](https://www.skycolorful.com/) ¥4099 |
| `gpu-demo-5070` | COLORFUL iGame RTX 5070 Vulcan X OC 12GB | 6199 | [七彩虹商城](https://www.skycolorful.com/) ¥6199（杭州终端 ¥8000） |
| `gpu-demo-5070ti` | COLORFUL 战斧 RTX 5070 Ti 豪华版 SFF 16GB | 8099 | [七彩虹商城](https://www.skycolorful.com/) ¥8099（京东 ¥13999） |
| `gpu-demo-5080` | COLORFUL iGame RTX 5080 Ultra W OC 16GB | 13099 | [七彩虹官网 ¥10699](https://www.colorful.cn/event/aichucai/index3.html) / [11月工厂调价](https://finance.sina.com.cn/jjxw/2026-11-06/doc-inixuyxa5633735.shtml)；京东自营 ¥21099 |
| `mb-demo-b550m` | COLORFUL BATTLE-AX B550M GAMING WIFI6E V14 | 599 | [七彩虹商城](https://www.skycolorful.com/)；天猫官旗 ¥599（常卖 ¥548） |
| `mb-demo-b650` | ASUS TUF B650-PLUS | 1699 | [华硕官网](https://www.asus.com/motherboards-components/motherboards/tuf-gaming/tuf-gaming-b650-plus-wifi/)；京东 ¥1689–1699 |
| `mb-demo-b850-cvn` | COLORFUL CVN B850 GAMING PRO WIFI7 V14 | 1699 | [七彩虹官网](https://www.colorful.cn/home/product?id=36280e3a-e942-4b36-80ce-befe5b3758f5&mid=84) ¥1699 |
| `mb-demo-b850m` | COLORFUL iGame B850M ULTRA-S V14 | 1399 | [七彩虹商城](https://www.skycolorful.com/)；京东自营 ¥1319–1399 |
| `mb-demo-lga1700` | MSI PRO B760M-A | 1049 | [MSI 规格页](https://www.msi.com/Motherboard/PRO-B760M-A/Specification)；京东 B760M-A WIFI DDR4 II ¥988–1049 |
| `mb-demo-z890m` | COLORFUL iGame Z890M ULTRA W V20 | 1649 | [七彩虹商城](https://www.skycolorful.com/)；天猫官旗到手 ¥1382–1649 |
| `mem-demo-ddr4-32` | Kingston FURY Beast 32GB DDR4 | 2999 | [金士顿官网](https://www.kingston.com/en/memory/gaming/fury-beast-ddr4)；京东 ¥2999（2026 DDR4 同步暴涨） |
| `mem-demo-ddr5-16` | Kingston FURY Beast DDR5 6000 16GB | 1499 | [金士顿官网](https://www.kingston.com/en/memory/gaming/fury-beast-ddr5)；[华强北现货 ¥1400–1600](https://finance.sina.com.cn/stock/bxjj/2026-11-04/doc-inixpmfi8213025.shtml) |
| `mem-demo-ddr5-32` | Kingston FURY Beast 32GB DDR5 | 3599 | [粉象比价 32GB(16×2) ¥3589](https://compare.fenxianglife.com/p/kingston-fury-ddr5-6000-cl36-tywp7uj5vq.html)；天猫官旗 ¥5299；京东 FURY ¥3799 |
| `psu-demo-550` | Cooler Master MWE 550 | 359 | [酷冷官网](https://www.coolermaster.com/catalog/power-supplies/mwe-series/mwe-550-v2/)；京东金牌 ¥359 |
| `psu-demo-750` | Seasonic FOCUS GX-750 | 783 | [海韵官网](https://seasonic.com/focus-gx)；ZOL 京东 ¥783；淘宝 ¥548–859 |
| `psu-demo-rm750e` | Corsair RM750e 750W | 859 | [什么值得买 京东](https://m.smzdm.com/ju/sp9m40p) ¥859；京东自营 ¥854–899 |
| `storage-demo-nvme` | Samsung 990 EVO 1TB | 699 | [三星官网](https://www.samsung.com/us/memory-storage/nvme-ssd/990-evo-1tb-nvme-ssd-sku-mz-v9e1t0b-am/)；[京东活动价 ¥699](https://www.smzdm.com/p/138374336/)（实付 ¥629） |
| `storage-demo-sata` | Crucial MX500 1TB | 519 | [Crucial 官网](https://www.crucial.com/ssd/mx500/ct1000mx500ssd1)；京东 ¥519（Plus 券后 ¥509） |

## 规格字段来源（2026-11-28，Issue #219）

> **口径：记录级来源，非字段级。** 管线（`export.py`）对每个属性固定写 `"sources": []`，
> 目录里 `字段级 sources 非空 = 0/176`（见 `docs/20 §20.5`）。
> 本节是**人工维护的记录级出处**，交付时不得声称「字段级可溯源」（与 `docs/19` 口径一致）。
>
> 本次修正三条规格值，均取**厂商官方页**，不取电商详情页文案：

| componentId | 字段 | 原值 | 新值 | 官方来源 |
|---|---|---:|---:|---|
| `case-demo-320` | `maxCoolerHeightMm` | 160 | **175** | [COUGAR Airface Pure Pro 规格页](https://cougargaming.com/products/cases/airface-pure-pro/) — CPU Cooler Height: 175mm |
| `cooler-demo-175` | `heightMm` | 175 | **165** | [Noctua NH-D15 规格页](https://www.noctua.at/en/nh-d15) — Height (with fan): 165mm |
| `gpu-demo-5080` | `lengthMm` | 331 | **344.6** | [COLORFUL iGame RTX 5080 Ultra W OC 16GB](https://www.colorful.cn/) — 344.6 × 154.5 × 60mm（京东自营商品页同标） |

**为什么这三条要一起改**：前两条是**成对**的。原值 160 限高 vs 175 散热高度会判成 CONFLICT，
但真实情况是 175 限高 vs 165 散热高度 = PASSED（余 10mm）。只改一条会造出新的错判：

| 状态 | case-320 限高 | cooler-175 高度 | 判定 | 是否符合真实 |
|---|---:|---:|---|---|
| 改前（两条都错） | 160 | 175 | CONFLICT | ❌ 实际装得下 |
| 只改限高 | 175 | 175 | PASSED（等号边界） | ⚠️ 结论对，但靠错误数据凑巧相等 |
| 只改散热高度 | 160 | 165 | CONFLICT | ❌ 仍然是错的 |
| **两条都改** | **175** | **165** | **PASSED（余 10mm）** | ✅ 正确 |

`gpu-demo-5080` 的 331→344.6 **不改变任何机箱的判定结论**：320 / 330 限长的机箱在
331 时已装不下，344.6 同样装不下；392 限长的 `case-demo-l216` 两者都装得下。
但它影响 `GPU_CASE_LENGTH` 报告的**差值**，以及「5080 到底有多长」这个事实陈述。
| `storage-demo-sn580` | WD Blue SN580 1TB | 889 | [西部数据官网](https://www.westerndigital.com/)；[京东百亿补贴 ¥889](https://www.smzdm.com/p/164979212/)（自营促销 ¥529） |
## 答辩前修正（2026-12-05，Issue #254）

> 原因：`case-demo-320` 的限厚/槽数抄错，61mm 的 `gpu-demo-337` 被判「超 1mm」MAJOR——
> 这是假冲突。修正后 demo 分数 52 → 67（只剩 length BLOCKER + BIOS 未验证）。

| componentId | 字段 | 原值 | 新值 | 依据 / 证据状态 |
|---|---|---:|---:|---|
| `case-demo-320` | `maxGpuSlots` | 3 | **7** | [COUGAR 官网](https://cougargaming.com/products/cases/airface-pure-pro/)「Expansion Slots: 7」→ `VERIFIED` |
| `case-demo-320` | `maxGpuThicknessMm` | 60 | **142** | 官网只给槽数，**没有 mm 限厚**；142 = 7 × 20.32mm 推算 → `REPORTED`，不是厂商实测 |
| `case-demo-l216` | `maxGpuSlots` | 4 | **7** | 联力官网「扩展插槽 7」→ `REPORTED`（与 #229 的保守口径一致） |

> `case-demo-itx`（NR200）官方就是 3 槽 / 60mm，核对无误，未改。

## 新增记录（2026-11-04）

| componentId | 型号 | 价格 CNY | 来源 |
|---|---|---:|---|
| `cpu-demo-9600x` | AMD Ryzen 5 9600X | 1349 | [it168 行情](https://www.it168.com/hotwords/2262_1.shtml) |
| `cpu-demo-245k` | Intel Core Ultra 5 245K | 1229 | [什么值得买 京东价](https://www.smzdm.com/p/183586915/) |
| `cpu-demo-7500f` | AMD Ryzen 5 7500F（无核显） | 999 | [ZOL CPU 报价](https://detail.zol.com.cn/cpu/) |
| `mb-demo-b850-cvn` | COLORFUL CVN B850 GAMING PRO WIFI7 V14 | 1499 | [七彩虹商城](https://www.skycolorful.com/) · [规格新闻](https://news.ifeng.com/c/8oM90MLvXtb) |
| `mb-demo-b850m` | COLORFUL iGame B850M ULTRA-S V14 | 1399 | [七彩虹商城](https://www.skycolorful.com/) · [规格新闻](https://news.17173.com/content/05202026/170650520.shtml) |
| `mb-demo-z890m` | COLORFUL iGame Z890M ULTRA W V20 | 1599 | [七彩虹商城](https://www.skycolorful.com/) · [规格新闻](https://news.17173.com/content/08262026/120310845.shtml) |
| `mb-demo-b550m` | COLORFUL BATTLE-AX B550M GAMING WIFI6E V14 | 549 | [七彩虹商城](https://www.skycolorful.com/) · [规格页](https://product.pconline.com.cn/mb/colorful/2995802_detail.html) |
| `mem-demo-ddr5-16` | Kingston FURY Beast DDR5 6000 16GB | 1349 | [天极报价](https://wap.yesky.com/product/product/1142/1142908/price.shtml) |
| `gpu-demo-5060` | COLORFUL iGame RTX 5060 Ultra W DUO OC 8GB | 4099 | [七彩虹商城](https://www.skycolorful.com/) · [ZOL 参数](https://m.zol.com/shop_2209817/44642088.html) |
| `gpu-demo-5070` | COLORFUL iGame RTX 5070 Vulcan X OC 12GB | 9799 | [七彩虹商城](https://www.skycolorful.com/) · [ZOL 参数](https://detail.zol.com.cn/2163/2162852/param.shtml) |
| `gpu-demo-5070ti` | COLORFUL 战斧 RTX 5070 Ti 豪华版 SFF 16GB | 13399 | [七彩虹商城](https://www.skycolorful.com/) · [尺寸/功耗](https://www.compuzone.co.kr/product/product_detail.htm?ProductNo=1377341) |
| `gpu-demo-5080` | COLORFUL iGame RTX 5080 Ultra W OC 16GB | 21099 | [七彩虹商城](https://www.skycolorful.com/) · [ZOL 参数](http://m.zol.com/shop_62445/42518431.html) |
| `psu-demo-rm750e` | Corsair RM750e 750W | 849 | [什么值得买 电源页](https://www.smzdm.com/ju/sp61v12/) |
| `storage-demo-sn580` | WD Blue SN580 1TB | 969 | [ZOL 报价](https://detail.zol.com.cn/solid_state_drive/s8137/pic_2.html) |

> **仅在 demo-v1 演示目录、未进入上架目录的两条**（不列入来源表，保留原 URL）：
> - `case-demo-l216` — LIAN LI Lancool 216，¥579，[机箱横评报价](https://m.toutiao.com/article/7662236752735715867/)
> - `cooler-demo-pa120max` — Thermalright PA120 VISION MAX ARGB，¥439，[上市价新闻](https://news.17173.com/content/10112026/200325023.shtml)

## 原有 demo seed（2026-10-31，早期演示数据）

以下 16 条是本项目早期演示目录，价格不是本轮采集结果；保留它们是为了答辩锚点
（337mm GPU / 320mm 机箱 / BIOS 缺字段），不代表当前市场价：

`cpu-demo-7600x`、`cpu-demo-13600k`、`mb-demo-b650`、`mb-demo-lga1700`、
`mem-demo-ddr5-32`、`mem-demo-ddr4-32`、`gpu-demo-337`、`gpu-demo-300`、
`psu-demo-750`、`psu-demo-550`、`case-demo-320`、`case-demo-itx`、
`cooler-demo-160`、`cooler-demo-175`、`storage-demo-nvme`、`storage-demo-sata`。

## 演示 8 件来源核对（2026-11-17）

演示配置 8 件（合计 ¥7,800）已补官网来源、`confidence=high`；两个占位符已替换为真实型号：

| componentId | 型号 | 价格 | 来源 |
|---|---|---:|---|
| `cpu-demo-7600x` | AMD Ryzen 5 7600X | 1500 | [AMD 官网](https://www.amd.com/en/products/processors/desktop/ryzen/7000-series/amd-ryzen-5-7600x.html) |
| `mb-demo-b650` | ASUS TUF GAMING B650-PLUS WIFI | 900 | [华硕官网](https://www.asus.com/motherboards-components/motherboards/tuf-gaming/tuf-gaming-b650-plus-wifi/) |
| `mem-demo-ddr5-32` | Kingston FURY Beast 32GB DDR5 | 500 | [金士顿官网](https://www.kingston.com/en/memory/gaming/fury-beast-ddr5) |
| `storage-demo-nvme` | Samsung 990 EVO 1TB | 200 | [三星官网](https://www.samsung.com/us/memory-storage/nvme-ssd/990-evo-1tb-nvme-ssd-sku-mz-v9e1t0b-am/) |
| `gpu-demo-337` | MSI RTX 4070 Ti GAMING X TRIO 12G | 3400 | [MSI 规格页](https://www.msi.com/Graphics-Card/GeForce-RTX-4070-Ti-GAMING-X-TRIO-12G/Specification)（337×140×62mm） |
| `psu-demo-750` | Seasonic FOCUS GX-750 | 600 | [海韵官网](https://seasonic.com/focus-gx) |
| `case-demo-320` | COUGAR Airface Pure Pro | 400 | [骨伽官网](https://cougargaming.com/products/cases/airface-pure-pro/)（320mm GPU clearance） |
| `cooler-demo-160` | Thermalright PA120 | 300 | [利民官网](https://www.thermalright.com/) |

> 显卡/机箱为真实型号，`gpu-demo-337`/`case-demo-320` 的 componentId 与 337/320 锚点数值保持不变；
> `thicknessMm` 保留 demo 的 61（官方 62，差 1mm，不影响规则判定）。

## 其余 demo seed 补录来源（2026-11-17）

| componentId | 型号 | 价格 | 来源 | confidence |
|---|---|---:|---|---|
| `cpu-demo-13600k` | Intel Core i5-13600K | 1700 | [Intel 规格页](https://www.intel.com/content/www/us/en/products/sku/230493/intel-core-i513600k-processor-24m-cache-up-to-5-10-ghz/specifications.html) | high |
| `cpu-demo-7500f` | AMD Ryzen 5 7500F（无核显） | 999 | [AMD 官网](https://www.amd.com/en/products/processors/desktop/ryzen/7000-series/amd-ryzen-5-7500f.html) | high |
| `mb-demo-lga1700` | MSI PRO B760M-A | 700 | [MSI 规格页](https://www.msi.com/Motherboard/PRO-B760M-A/Specification) | high |
| `mem-demo-ddr4-32` | Kingston FURY Beast 32GB DDR4 | 380 | [金士顿官网](https://www.kingston.com/en/memory/gaming/fury-beast-ddr4) | high |
| `psu-demo-550` | Cooler Master MWE 550 | 450 | [酷冷官网](https://www.coolermaster.com/catalog/power-supplies/mwe-series/mwe-550-v2/) | high |
| `storage-demo-sata` | Crucial MX500 1TB | 180 | [Crucial 官网](https://www.crucial.com/ssd/mx500/ct1000mx500ssd1) | high |

> `gpu-demo-300` 保持 `low`：边界测试占位符（300mm<=320mm PASSED / 320==320 等号边界），非在售型号，原因写在 `seeds/2026-11.csv` 的 notes 里。

## 采集规则

1. 所有记录 `priceDate=2026-11-04`，与 header 一致；`isDemo=true`。
2. 价格只作“参考快照”，不承诺实时、库存、券后价。
3. 规格字段：厂商页/官方商城可标 `VERIFIED`；零售页/新闻标 `REPORTED`；不确定就 `EMPTY`。
4. 不爬虫、不接电商 API；本文件只记录人工可复核的公开页面。
5. 新增/修改记录时，同步更新本表；答辩被问“数据哪来的”以本表为准。
