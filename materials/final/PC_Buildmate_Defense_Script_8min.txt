# PC Buildmate · EE5415 Final Defense Master Script (8-Minute Version)

> **配套 PPT**：[PC_Buildmate_Defense_8min_v2.pptx](./PC_Buildmate_Defense_8min_v2.pptx)（12 页精简版 · 16:9 · 严守 L06 p2 规范）  
> **总陈述时长**：**7 分 50 秒**（严格控制在 8 分钟内，预留 10 秒缓冲）+ **2 分钟现场 Q&A & 真机体验**  
> **真机演示包**：`v1.0.0-defense-rc4`（2026-12-06 签名，`arm64-v8a`，23.59 MB，`sha256: 6fbc2be1…65fe0c`，飞行模式完全离线）  
> **提交前提醒**：请将封面（Slide 1）和分工页（Slide 10）中的 `[Group XX]` 与 6 位同学的 `[SID]` 替换为 Canvas 正式学号（可在 `build-deck.mjs` 顶部一键修改重生成）。

---

## 1. 全组演讲总览表（Slide ↔ Speaker ↔ Clock）

| 页码 | PPT 标题（核心观点） | 演讲人 | 起止时间 | 时长 | 现场动作 / 演示焦点 |
|---|---|---|---|---|---|
| **Slide 1** | **PC Buildmate** — Offline Evidence-First Advisor | **杨壹硕**（主持人） | `0:00 – 0:15` | 15s | 站台正中开场，点明产品一句话定位 |
| **Slide 2** | Individually good parts still fail together across 8 categories. | **陈思言** | `0:15 – 0:55` | 40s | 指向右侧 337 vs 320 冲突与缺失 BIOS 案例 |
| **Slide 3** | Built for first-time builders and upgraders—mobile & offline. | **陈思言** | `0:55 – 1:25` | 30s | 强调首版聚焦两类人与商业/实用价值 |
| **Slide 4** | Existing tools stop at errors; PC Buildmate closes the fix loop. | **王嘉瑞** | `1:25 – 2:05` | 40s | 指向对比表最右列高亮差异（闭环修复） |
| **Slide 5** | Six closed-loop features guarded by three strict principles. | **王嘉瑞** | `2:05 – 2:45` | 40s | 串讲 F1–F6 与三条不可违背的设计原则 |
| **Slide 6 (上半)** | Live Demo: Plan, Check, Replace, Compare, and Persist offline. | **黄奕维** | `2:45 – 3:35` | 50s | 真机投屏演示 Steps 1–4（12k→11,414→13,269→67 分） |
| **Slide 6 (下半)** | Live Demo: Plan, Check, Replace, Compare, and Persist offline. | **刘喆** | `3:35 – 4:25` | 50s | 接手真机演示 Steps 5–9（−1,200→12,069→A/B 比较→杀进程恢复） |
| **Slide 7** | Room persistence & tri-state evidence keep verdicts honest. | **刘喆** | `4:25 – 5:00` | 35s | 解释 Room 三张表与三态证据传播模型 |
| **Slide 8** | 14 contract-first modules, MVI, and offline Compose 3D view. | **阮立坤** | `5:00 – 5:50` | 50s | 讲清冻结契约、MVI 单一状态、Compose 离线 3D 视图 |
| **Slide 9** | Verified 3 s latency, 23.59 MB offline APK, and four CI test gates. | **杨壹硕** | `5:50 – 6:40` | 50s | 报实测性能数字（3s/23.59MB）与四道 CI 验证门 |
| **Slide 10** | Six members own clear modules across code, data, and QA. | **杨壹硕** | `6:40 – 7:05` | 25s | L06 p2 强制分工页：按人点名对应模块与责任 |
| **Slide 11** | The weakest evidence decides the conclusion. | **杨壹硕** | `7:05 – 7:40` | 35s | 3 条收获 + 2 个诚实局限（先发制人）+ 1 个下一步 |
| **Slide 12** | Thank You — Questions & Live Device Testing Welcome | **杨壹硕 + 全员** | `7:40 – 7:50` | 10s | 总结金句，递出装好 `rc4` 的平板邀请 TA 体验 |

---

## 2. 六人交接速查卡（杜绝冷场 3 秒）

1. **杨壹硕 → 陈思言**（Slide 1 → 2）：*"Let's start with why this problem happens—Chen Siyan."*
2. **陈思言 → 王嘉瑞**（Slide 3 → 4）：*"Next, Wang Jiarui will show how we differ from existing tools and what rules govern our app."*
3. **王嘉瑞 → 黄奕维**（Slide 5 → 6a）：*"Let's see all three principles live on our tablet with Huang Yiwei."*
4. **黄奕维 → 刘喆**（Slide 6a → 6b，最关键交接）：*"Notice BIOS is still UNVERIFIED. Now Liu Zhe will walk through the replacement and persistence."*
5. **刘喆 → 阮立坤**（Slide 7 → 8）：*"That brings us to how the codebase enforces these guarantees—Ruan Likun."*
6. **阮立坤 → 杨壹硕**（Slide 8 → 9）：*"Finally, Yang Yishuo will cover measured performance, test evidence, and our team's contributions."*

---

## 3. 逐页完整演讲稿（12 页一一对应）

---

### Slide 1 · 封面（`0:00 – 0:15`，15 秒）
- **演讲人**：**杨壹硕（主持人）**
- **PPT 画面**：深海蓝封面、`PC Buildmate` 标题、6 位组员名单、`rc4` 真机诊断截图预览
- **核心观点**：用一句话交代 PC Buildmate 是什么——面向装机决策的**离线、证据优先** Android 工具。

**【英文口播稿 Spoken - EN】**
> "Good afternoon. We are **PC Buildmate**. Every part in a custom PC can look fine alone and still fail together. We built an offline Android advisor that checks compatibility, shows the evidence behind every claim, guides safe replacements, and compares builds before you spend. Let's start with why this problem happens—Chen Siyan."

**【中文对照稿 Reference - CN】**
> 下午好，我们是 **PC Buildmate**。DIY 装机时，每个零件单独看都很优秀，合在一起却可能装不进去或点不亮。我们开发了一款完全离线的 Android 装机决策应用：检查兼容性、展示每条结论背后的证据、引导安全替换，并在花钱前完成方案对比。下面请陈思言先介绍问题背景。

**【排练提示】**
- 保持微笑与节奏，15 秒干脆交棒给陈思言，不要逐个念封面上的组员姓名（留到 Slide 10 分工页再逐一介绍）。

---

### Slide 2 · 问题背景（`0:15 – 0:55`，40 秒）
- **演讲人**：**陈思言**
- **PPT 画面**：`Individually good parts still fail together across 8 categories.`（左侧 3 张痛点卡 + 右侧 8 类零件碰撞示意图）
- **核心观点**：装机不是单选零件，而是 8 类零件之间 6 组强约束关系，加上碎片化且缺失的数据导致用户不敢下手。

**【英文口播稿 Spoken - EN】**
> "Building a PC looks simple until parts interact. Even if every component is great on its own, **eight categories** are tied by **six physical and electrical constraints**—socket, memory generation, GPU clearance, cooler height, form factor, and power headroom. Today, buyers juggle **five to ten browser tabs** across spec sheets and forums, mostly on desktop. Worse, when a spec is missing, tools either guess or stay silent. For example, a **337-millimetre GPU** in a **320-millimetre case** won't physically fit, and an unchecked **BIOS generation** can prevent the system from booting."

**【中文对照稿 Reference - CN】**
> 选电脑看似简单，但零件之间高度耦合。即便每个零件单独都很好，8 大品类之间仍存在 6 组物理与电气约束——插槽、内存代数、显卡限长、散热限高、板型与电源余量。如今买家要在桌面端同时打开 5 到 10 个标签页去对规格、翻论坛。更糟的是，一旦某项规格缺失，现有工具要么瞎猜、要么沉默。比如 337 mm 的显卡装不进 320 mm 的机箱，而没查清的 BIOS 版本甚至可能导致整机无法点亮。

**【排练提示】**
- 说到 *"337-millimetre GPU in a 320-millimetre case"* 时手势指向右侧红色卡片；说到 *"BIOS generation"* 时指向黄色卡片，为后面 Demo 埋下伏笔。

---

### Slide 3 · 目标用户与价值（`0:55 – 1:25`，30 秒）
- **演讲人**：**陈思言**
- **PPT 画面**：`Built for first-time builders and upgraders—mobile & offline.`（2×2 卡片：2 类主用户 + 刻意范围边界 + 产品与商业价值）
- **核心观点**：首版专注首次装机者与预算升级者两类人群，离线移动决策带来明确的用户价值与可持续扩展路径。

**【英文口播稿 Spoken - EN】**
> "Our first release focuses squarely on two primary users: **first-time builders** turning a budget into a safe parts list, and **budget upgraders** checking whether a new GPU or RAM kit fits their existing rig while standing in a store. We deliberately leave enthusiast overclocking and shop inventory out of scope so every offline check stays reliable. The value is clear: fewer expensive return mistakes today, with a clean monetizable path toward neutral retail referral later. Next, Wang Jiarui will show how we differ from existing tools and what rules govern our app."

**【中文对照稿 Reference - CN】**
> 我们的首版明确聚焦两类核心用户：一类是想把预算变成可靠配置单的首次装机者，另一类是在店里或升级时想确认新显卡、内存能否兼容旧机器的预算敏感用户。我们刻意将发烧级超频与门店库存管理排除在首版之外，以保证离线检查的可靠性。它的价值非常直接：帮用户减少高昂的退换货试错成本，同时中立的推荐机制也能自然延伸至比价导流等商业化路径。下面请王嘉瑞介绍竞品对比与核心设计原则。

**【排练提示】**
- 语速平稳，最后一句清晰把话筒交给 **王嘉瑞**。

---

### Slide 4 · 竞品分析（`1:25 – 2:05`，40 秒）
- **演讲人**：**王嘉瑞**
- **PPT 画面**：`Existing tools stop at errors; PC Buildmate closes the fix loop.`（4 列竞品对比表，最右列 PC Buildmate 高亮）
- **核心观点**：现有工具（PCPartPicker / BuildCores / 电商工具）都在报错后停止，唯有 PC Buildmate 在移动端离线跑通“检查→替换→重检”闭环。

**【英文口播稿 Spoken - EN】**
> "Existing platforms each cover only part of the journey. **PCPartPicker** has a large catalogue, and **BuildCores** adds 3D previews, but both are web-first, US-priced, and stop the moment a check fails—leaving the user to guess what to buy instead. **Retailer configurators** bias recommendations toward their own warehouse stock. **PC Buildmate** closes the full loop on Android, **completely offline**: every claim carries a tri-state evidence tag, failed checks produce **ranked replacements with price deltas**, and every fix re-runs all rules before applying."

**【中文对照稿 Reference - CN】**
> 现有平台各自只解决了流程的一段。PCPartPicker 目录虽全，BuildCores 也有 3D 展示，但两者都是网页优先、偏向美国市场，而且一到检查报错就戛然而止——让用户自己去猜该换什么。电商自带装机工具则倾向推自家库存。唯有 PC Buildmate 在 Android 上离线跑通了完整闭环：每条结论都附带三态证据，报错后会给出带差价的排序替换方案，并在应用前全量重检所有规则。

**【排练提示】**
- **绝对不要逐格念表格**！用 3 句话概括前三列竞品的缺口，把重音砸在最右一列和底部绿色总结条上。

---

### Slide 5 · 核心功能与三条原则（`2:05 – 2:45`，40 秒）
- **演讲人**：**王嘉瑞**
- **PPT 画面**：`Six closed-loop features guarded by three strict principles.`（左侧 F1–F6 + 3 条设计原则；右侧 `rc4` 主工作区真机截图）
- **核心观点**：F1–F6 六个功能由三条不可动摇的工程原则串联，确保 App 永远“说真话”。

**【英文口播稿 Spoken - EN】**
> "These six features—**F1 through F6**—form one continuous loop from budget planning to side-by-side comparison, all governed by **three strict principles**. First, **evidence before conclusion**: every field is Verified, Reported, or Empty, and a missing field never produces a Pass. Second, **a diagnosis belongs to a revision**: editing any part immediately invalidates stale verdicts. Third, **replace then recheck**: candidates are previewed safely and all **15 rules** re-run before applying. Let's see all three principles live on our tablet with Huang Yiwei."

**【中文对照稿 Reference - CN】**
> F1 到 F6 这六个功能构成了从预算规划到方案对比的完整链路，并由三条严格原则守护。第一，**证据优先**：每个字段标明“已验证 / 来源报道 / 缺失”，缺字段永远不算通过。第二，**诊断绑定版本（Revision）**：配置一经修改，旧诊断立刻失效，绝不张冠李戴。第三，**先预览再全量重检**：替换候选先安全预览，应用时强制重跑全部 15 条规则，防止修了一个冲突又引入新冲突。下面请黄奕维用真机带大家看现场演示。

**【排练提示】**
- 讲完最后一句，**黄奕维**立刻接过真机/投屏开始 Demo，保持无缝衔接。

---

### Slide 6（上半）· 现场真机演示 Steps 1–4（`2:45 – 3:35`，50 秒）
- **演讲人**：**黄奕维**
- **PPT 画面**：`Live Demo: Plan, Check, Replace, Compare, and Persist offline.`（上方 Part A 锚点条 + 下方 3 张大屏实机截图：`Score 67` / `−¥1,200` / `A vs B`）
- **核心观点**：用真机离线跑通“预算推荐 → 载入固定锚点 → 保存 A → 检查”，用实际界面证明 `UNVERIFIED ≠ PASS`。

**【英文口播稿 Spoken - EN】**
> "Watch our signed **rc4** build running offline in **Airplane Mode** on our tablet. **Step 1**: I enter **12,000 yuan** for Gaming—the recommender returns an eight-category build at **11,414 yuan** with visible category weights. Next, I load our fixed demo anchor at **13,269 yuan**, save it as **Build A**, and tap **Check Compatibility**. We get **Score 67** with High Risk: one **BLOCKER**—our **337-millimetre GPU** exceeds the **320-millimetre case**—and one critical yellow card: **BIOS generation is UNVERIFIED** because the catalogue field is empty. Notice BIOS is still **UNVERIFIED**. Now Liu Zhe will walk through the replacement and persistence."

**【中文对照稿 Reference - CN】**
> 请看我们在平板**飞行模式**下离线运行的签名包 `rc4`。第一步，输入预算 12,000 元、用途游戏，系统在 8 个品类中推荐出总价 **¥11,414** 的方案，并展示各品类权重。接着我载入固定演示配置 **¥13,269**，保存为方案 A 并点击检查兼容性。界面显示风险高、**67 分**：1 个 **BLOCKER**（337 mm 显卡超出 320 mm 机箱限长），以及最关键的一张黄色卡片——**BIOS 版本“未验证”**，因为目录里缺少 `biosGeneration` 字段。请注意“未验证”不是通过。接下来请刘喆继续演示替换与持久化。

**【真机操作 & 备用预案】**
- 边讲边在平板操作（或指向大屏 Slide 6 上半部分）。若投影延迟或触控失误，**立刻无缝切换指着 Slide 6 真实截图继续讲**，口播节奏完全不受影响。

---

### Slide 6（下半）· 现场真机演示 Steps 5–9（`3:35 – 4:25`，50 秒）
- **演讲人**：**刘喆**
- **PPT 画面**：`Live Demo: Plan, Check, Replace, Compare, and Persist offline.`（上方 Part B 锚点条 + 下方 3 张大屏实机截图：`Score 67` / `−¥1,200` / `A vs B`）
- **核心观点**：展示替换过滤、非破坏性预览、全量重检、A/B 对比，以及强杀进程后的 Room 持久化恢复。

**【英文口播稿 Spoken - EN】**
> "Tapping the blocker filters out any part that leaves a conflict alive and ranks safe fixes by price delta. **Rank 1** is a **300-millimetre GPU** saving **1,200 yuan**. **Preview** shows **12,069 yuan** without mutating Revision 1. Tapping **Apply & Recheck** creates **Revision 2**—the length blocker is gone, yet **BIOS stays UNVERIFIED**, proving that fixing one issue never fakes a full pass. Next, we save **Build B**, compare **A (13,269)** against **B (12,069)** side by side, force-stop the app, and tap **'Continue Last Build'** to restore cleanly from Room."

**【中文对照稿 Reference - CN】**
> 点击这个冲突项，系统先用硬约束过滤掉仍会引发冲突的候选件，再按差价排序。排名第一的 300 mm 显卡立省 **¥1,200**。点击**预览**显示新总价 **¥12,069**，同时原配置 Revision #1 完全未被修改。点击**应用并全量重检**生成 Revision #2：显卡长度冲突消失了，但 **BIOS 依然保持“未验证”**——修好一个问题绝不会伪装成全部通过。最后保存方案 B，并排对比 A（¥13,269）与 B（¥12,069），强杀进程再重开，点击“继续上次配置”即可从 Room 数据库完整恢复。

**【排练提示】**
- 讲完“from Room”后，顺势翻到下一页 Slide 7，无缝继续讲解数据层设计。

---

### Slide 7 · 数据与存储（`4:25 – 5:00`，35 秒）
- **演讲人**：**刘喆**
- **PPT 画面**：`Room persistence & tri-state evidence keep verdicts honest.`（左侧 Room 3 表结构 + 端口理由；右侧三态证据传播模型）
- **核心观点**：解释为什么选 Room（`builds / revisions / drafts` 级联架构 + 端口解耦），以及三态证据如何保证结论诚实。

**【英文口播稿 Spoken - EN】**
> "Behind this demo is an offline **Room database** with three tables: `builds`, cascade-linked `revisions`, and `drafts`. We placed Room behind clean repository ports for compile-time SQL safety and atomic revision persistence—and crucially, restoring a draft brings back the parts list **without** caching stale diagnoses. Our static catalogue holds **31 records** and **176 fields** snapshotted on **4 November 2026**. Every field carries a **Verified, Reported, or Empty** state, and our rule engine propagates the weakest state upward so missing fields always yield **Unverified**. Ruan Likun will now show how our architecture enforces this."

**【中文对照稿 Reference - CN】**
> 演示背后是一个包含三张表的离线 Room 数据库：`builds`、`revisions`（通过外键级联删除绑定）以及 `drafts`。我们在端口接口背后选用 Room，既能保证编译期 SQL 校验与版本原子持久化，也能确保重启恢复草稿时**不会**错误复用旧诊断。静态目录包含 **31 条记录、176 个字段**（2026-11-04 价格快照）。每个字段都带 `VERIFIED / REPORTED / EMPTY` 状态，规则引擎按“最弱证据向上传播”，缺字段必定得出 `UNVERIFIED`。下面请阮立坤介绍系统架构与 3D 视图。

**【排练提示】**
- 语速清晰稳定，把 `builds / revisions / drafts` 三个表名点准，交接给 **阮立坤**。

---

### Slide 8 · 系统架构与 3D 间隙视图（`5:00 – 5:50`，50 秒）
- **演讲人**：**阮立坤**
- **PPT 画面**：`14 contract-first modules, MVI, and offline Compose 3D view.`（左侧 4 层架构 + 冻结契约 + MVI 理由；右侧 `3d-preview.png` 真机截图）
- **核心观点**：14 个模块不是堆数量，而是通过冻结契约 + CI 边界检查让“证据优先”成为代码结构属性；3D 是零依赖离线间隙示意，而非外观建模。

**【英文口播稿 Spoken - EN】**
> "The real challenge is keeping 15 rules trustworthy as the codebase changes. We structured **14 Gradle modules** around a **frozen `:contracts` layer**. Six domain modules are **pure JVM**—zero Android, database, or clock dependencies—so rules execute deterministically in milliseconds. The UI sees only contracts, never feature internals, and a **CI boundary check** rejects illegal imports automatically. We chose **MVI over MVVM** because swapping one GPU changes price, PSU load, clearance, and revision simultaneously—a single immutable `BuildUiState` prevents split-state bugs. On the right, our read-only **Compose Canvas 3D clearance view** needs **no OpenGL**, works offline, and visualizes the 337-versus-320 conflict while explicitly labelling estimated heights. Yang Yishuo will now cover performance and verification."

**【中文对照稿 Reference - CN】**
> 真正难的不是写出 15 条规则，而是在代码不断演进时让它们始终可信。我们围绕冻结的 `:contracts` 契约层划分了 **14 个 Gradle 模块**。6 个领域模块全部是纯 JVM 代码——不依赖 Android、数据库或系统时钟——能在毫秒级完成确定性单测。UI 层只见契约不见业务实现，CI 依赖矩阵脚本会自动拦截越界导包。我们选择 **MVI 而非 MVVM**，是因为换一块显卡会同时牵动总价、电源余量、物理间隙和版本号，单一不可变状态能彻底杜绝状态撕裂。右侧只读的 **Compose Canvas 3D 间隙视图**无需 OpenGL，离线即可把 337 vs 320 的冲突直观画出来，并明确标注估算尺寸。下面请杨壹硕汇报性能评估与测试证据。

**【排练提示】**
- 重点讲清 **为什么选 MVI** 和 **为什么 3D 只做间隙示意不做装配**，这两个是 Q&A 高频必考题。最后自然交棒给 **杨壹硕**。

---

### Slide 9 · 性能评估与四道测试门（`5:50 – 6:40`，50 秒）
- **演讲人**：**杨壹硕**
- **PPT 画面**：`Verified 3 s latency, 23.59 MB offline APK, and four CI test gates.`（顶部 4 张实测 KPI 卡片 + 下方四道 CI 门 + 右下 `perf-12000-3s` 实测证据图）
- **核心观点**：用真实可复现的数字说话（推荐延迟 20s→3s 消除 ANR、23.59 MB 零网权 APK、60/76/18 矩阵、12/12 变异、独立 Oracle、drift/E2E 守卫；Room 8/8、7 次真机为辅助证据）。

**【英文口播稿 Spoken - EN】**
> "Now let's look at measured performance and verification—no invented metrics. On our HUAWEI tablet, optimizing the 8-category search cut recommendation latency from **about 20 seconds with ANR risk down to 3 seconds**. Our signed arm64 APK is **23.59 megabytes** with **zero network permissions**. To ensure green ticks aren't rubber stamps, CI enforces **four gates**: real JUnit output verifies **60 rule cells, 76 state transitions, and 18 invariants**; **12 of 12 injected bugs** are killed by mutation tests; an **independent contracts-only oracle** agrees on every fixture—and turns red if we invert its weakest rule; and a **drift/E2E guard** fails on untested modules and pins **13,269 → 12,069**. Also: **8 of 8 Room tests**, **7 device runs**."

**【中文对照稿 Reference - CN】**
> 接下来汇报实测性能与测试证据——绝不编造未测指标。在华为平板真机上，优化 8 品类搜索后，12,000 元档推荐实测耗时从**约 20 秒（存在 ANR 风险）降到约 3 秒**。签名 `arm64` 安装包仅 **23.59 MB**，零网络权限。CI 有四道硬门禁：真实 JUnit 输出生成 **60 条规则矩阵、76 格状态机与 18 条不变量**；**12/12 关键变异**全部被杀死；仅依赖契约层的**独立参考模型（`:test-oracle`）**在所有用例上结果一致，写反其最弱证据规则会立刻变红；第四道 **drift/E2E** 检查未接 CI 的模块并钉住 **13,269 → 12,069**。另附辅助证据：**Room 8/8、7 次真机九步**。

**【排练提示】**
- 这页是**最容易拉分/丢分**的核心页（L01/L06 重点），报数字时语速略稳、吐字清晰：**3 seconds / 23.59 MB / 60-76-18 / 12 of 12 / 8 of 8**。

---

### Slide 10 · 团队分工页（L06 p2 强制）（`6:40 – 7:05`，25 秒）
- **演讲人**：**杨壹硕**
- **PPT 画面**：`Six members own clear modules across code, data, and QA.`（2×3 六人卡片，含中英文姓名、角色、负责模块与演讲部分）
- **核心观点**：每位成员在数据、规则、架构、存储、UI/发布、QA 上都有清晰不可替代的交付物。

**【英文口播稿 Spoken - EN】**
> "Every member owned clear deliverables across code, data, and verification: **Chen Siyan** built our 31-record hardware catalogue and 3D slot references; **Wang Jiarui** implemented the 15-rule engine and replacement ranking; **Huang Yiwei** led the 14-module architecture and MVI orchestration; **Liu Zhe** delivered Room persistence and the market-price audit; **Ruan Likun** built the Compose UI, 3D clearance view, and signed release APK; and **I** owned the four CI gates, independent oracle, device QA, and defense integration."

**【中文对照稿 Reference - CN】**
> 团队六位成员在代码、数据与质量保障上各有明确分工：陈思言负责 31 条硬件目录、来源核对与 3D 槽位参考值；王嘉瑞负责 15 条兼容规则与替换排序算法；黄奕维担任架构与 MVI 编排主程；刘喆负责 Room 数据库持久化与市场价审计（#204）；阮立坤负责 Jetpack Compose 界面、Canvas 3D 视图与签名发包；我负责四道 CI 门禁、独立参考模型、真机 QA 与答辩材料整合。

**【排练提示】**
- 25 秒内紧凑点名完 6 个人即可，不要拖沓。

---

### Slide 11 · 结论、局限与下一步（`7:05 – 7:40`，35 秒）
- **演讲人**：**杨壹硕**
- **PPT 画面**：`The weakest evidence decides the conclusion.`（3 列：3 条收获 / 2 个诚实局限 / 1 个下一步）
- **核心观点**：先由自己坦诚披露 2 个局限（0/176 字段级来源 URL、标准参考 3D 坐标与手动真机步），再提出务实演进方向。

**【英文口播稿 Spoken - EN】**
> "To conclude, **three takeaways**: tri-state evidence and revision locks prevent false compatibility claims; contract-first modularity keeps domain logic deterministic and fast; and our four CI gates plus independent oracle make green builds falsifiable. We are equally honest about **two limits**: while all 31 records carry source URLs, field-level URLs are **0 of 176** with static November prices; and our motherboard x16 coordinates are standard-layout references checked through manual device runs. Next, we will add official store adapters on top of our frozen **rc4** release."

**【中文对照稿 Reference - CN】**
> 总结三点收获：第一，三态证据与版本锁彻底杜绝了“虚假兼容”；第二，契约先行的 14 模块设计让领域逻辑确定、快速可测；第三，四道 CI 门禁加独立参考模型让每次绿灯都经得起证伪。同时我们坦诚两点局限：31 条记录均附带记录级来源 URL，但字段级溯源为 0/176，价格为 11 月静态快照；6 块主板的 x16 槽位是标准布局参考值（非厂商 CAD 实测），真机九步为人工操作。下一步将在冻结的 `rc4` 基础上接入官方渠道价格与规格适配器。

**【排练提示】**
- 主动把“0/176 字段级来源”和“标准布局参考值”说在评委发问之前，会极大提升专业可信度。

---

### Slide 12 · 收尾与 Q&A（`7:40 – 7:50`，10 秒）
- **演讲人**：**杨壹硕 + 全员**
- **PPT 画面**：深色收尾页 + 金句 *"The weakest evidence decides the conclusion."* + `v1.0.0-defense-rc4` & GitHub & 真机体验提示
- **核心观点**：强化核心记忆点，邀请评委与 TA 提问并现场体验平板真机。

**【英文口播稿 Spoken - EN】**
> "If you remember one sentence from today: **the weakest evidence decides the conclusion**. Our Android tablet running the signed **rc4** build is ready right here for hands-on testing. Thank you—we welcome your questions."

**【中文对照稿 Reference - CN】**
> 如果今天只记住一句话：**最弱的证据决定最终结论**。我们装好签名版 `rc4` 安装包的 Android 平板就在现场，随时欢迎老师和 TA 上手体验。谢谢大家，欢迎提问！

**【现场动作】**
- 全员微鞠躬，组长/演示同学将已开启且停留于 Entry 页的平板准备好，准备 2 分钟 Q&A。

---

## 4. 2 分钟 Q&A 高频必背速查（12 题 · 严格依据仓库实情）

> **回答铁律**：谁负责的模块谁优先接话；被问到未实现的功能，**直接按事实承认边界**，绝不编造数字或效果。

### Q1. Why MVI instead of MVVM or MVP?（为什么选 MVI 而不是 MVVM？）— 阮立坤 / 黄奕维
- **EN (15s)**: *"Replacing one GPU simultaneously changes total price, PSU load, physical clearance, and diagnosis validity. MVVM with separate LiveData streams risks split-state bugs where the GPU updates before the total does. MVI enforces one immutable `BuildUiState` per revision."*
- **CN 要点**：换一块显卡同时牵动价格、功耗、间隙和诊断有效性；多条 LiveData 容易出现部分更新撕裂；MVI 用单一不可变 `BuildUiState` 从根本上消除了这类 bug。

### Q2. Why 14 Gradle modules? Isn't that over-engineered for a course app?（14 个模块是不是太重了？）— 阮立坤 / 杨壹硕
- **EN (15s)**: *"Twelve of them are tiny pure-JVM domain or test boundaries around one frozen `:contracts` seam. That let six team members work in parallel without merge conflicts, while CI's `check-boundaries.mjs` prevented UI or data code from leaking into business rules."*
- **CN 要点**：多数是极轻量的纯 JVM 模块，围绕唯一的 `:contracts` 接缝拆分；让 6 人并行开发互不踩脚，且 CI 自动禁止越界导包。

### Q3. Why does BIOS stay "UNVERIFIED" even after replacing the GPU?（换了显卡为什么 BIOS 还是未验证？）— 王嘉瑞 / 黄奕维
- **EN (15s)**: *"Because our catalogue has an empty `biosGeneration` field for that motherboard. Under Axiom A1, weakest evidence propagates upward—fixing an unrelated GPU length conflict never hides an unchecked boot risk."*
- **CN 要点**：目录里该主板缺 `biosGeneration` 字段；按公理 A1“最弱证据向上传播”，修好显卡长度绝不掩盖未确认的开机风险。

### Q4. How do you know your unit tests aren't just copying your own implementation?（怎么证明测试不是照抄实现？）— 杨壹硕
- **EN (20s)**: *"We built `:test-oracle`—an independent reference model that can only import `:contracts` (CI blocks it from importing `:domain`). It agrees on all 60+7 fixtures and 76 FSM cells, and when we intentionally inverted its weakest-evidence rule, cross-checks failed immediately. We also kill 12/12 mutations in CI."*
- **CN 要点**：`:test-oracle` 仅能依赖 `:contracts`（CI 禁止 import `:domain`），独立重写规则与状态机并全格一致；故意写反最弱证据逻辑时交叉测试立刻变红；且 CI 杀死 12/12 变异。

### Q5. Why use Room with 3 tables (`builds`, `revisions`, `drafts`)? What happens on screen rotation or process kill?（Room 怎么设计的？旋转屏幕或杀进程会怎样？）— 刘喆
- **EN (15s)**: *"`builds` holds metadata, `revisions` stores immutable snapshots with foreign-key CASCADE, and `drafts` saves in-progress edits. ViewModel survives rotation, while `drafts` survives process kill—yet restores only the parts list, forcing a fresh diagnosis."*
- **CN 要点**：`builds` 存配置元信息，`revisions` 级联存不可变历史快照，`drafts` 存未保存草稿；旋转靠 ViewModel 保活，杀进程靠 Room 恢复配置单并强制重检。

### Q6. Why didn't you report FPS, benchmark scores, or cold-start milliseconds?（为什么不展示 FPS 帧率或跑分预测？）— 杨壹硕 / 陈思言
- **EN (15s)**: *"FPS and benchmark predictions depend on driver versions, thermals, and game patches—we have zero verified evidence for them offline, so ADR-0002 explicitly removed performance bands. For app latency, we measured what actually mattered on the tablet: cutting the 8-part recommendation from ~20 s (ANR risk) to ~3 s."*
- **CN 要点**：游戏 FPS/跑分缺离线实测依据，ADR-0002 主动裁掉；应用性能只汇报真机实测并解决痛点的关键指标：8 品类推荐从 ~20s（ANR 风险）降到 ~3s。

### Q7. Where do your prices and specs come from? Can users trace every field?（价格和规格哪来的？每个字段都能溯源吗？）— 陈思言 / 刘喆
- **EN (15s)**: *"Prices are a static snapshot dated 2026-11-04 across 31 records and 176 fields. All 31 records have record-level source URLs in `SOURCES.md`, while field-level source URLs are currently 0 of 176—which we state openly as our main data limit."*
- **CN 要点**：2026-11-04 静态价格快照，31 条记录在 `SOURCES.md` 中 100% 有记录级 URL，但字段级 URL 目前是 0/176，答辩中已主动坦诚说明。

### Q8. How accurate is the 3D clearance view, and why not use OpenGL / AR?（3D 视图准不准？为什么不用 OpenGL 或 AR？）— 阮立坤
- **EN (15s)**: *"It is a read-only Compose Canvas clearance schematic, not an appearance or AR tool—zero GL dependencies and works offline. GPU length and thickness come from catalogue fields; missing component heights use documented reference constants and are labelled on screen. All 6 boards use REPORTED standard-layout x16 slot positions."*
- **CN 要点**：Compose Canvas 2D 投影实现只读间隙示意，无 GL 依赖且纯离线；长度/厚度读目录字段，缺高度用 `docs/18 §18.8` 估算常量并标注，主板 x16 槽位为标准参考值（`REPORTED`）。

### Q9. What happens if the user has no internet at all?（完全断网能用吗？）— 刘喆 / 杨壹硕
- **EN (10s)**: *"100% functional. The signed `rc4` APK requests zero `INTERNET`, `CAMERA`, or `LOCATION` permissions—all 7 recorded 9-step device runs, including rc4, were verified in Airplane Mode."*
- **CN 要点**：完全可用；`rc4` 安装包无任何网络/相机/定位权限，全部 7 次真机九步验证（含 rc4）均在飞行模式下完成。

### Q10. Why did the 12,000 CNY recommendation return 11,414 CNY while the demo anchor is 13,269 CNY?（为什么 12k 推荐是 11,414 而演示配置是 13,269？）— 黄奕维 / 王嘉瑞
- **EN (15s)**: *"11,414 is computed dynamically by `DefaultBudgetRecommender` for 12,000 CNY gaming—notice 8,000 CNY became infeasible (min 8,895) after our #204 real-price audit. 13,269 CNY is a fixed demo anchor deliberately chosen to trigger the 337 vs 320 length conflict and showcase replacement."*
- **CN 要点**：11,414 是 12,000 档动态推荐真实计算结果（#204 真实市场价审计后 8000 档最低 8895 已不可行）；13,269 是特意构造的固定演示锚点，用于稳定复现 337>320 冲突及 −¥1,200 替换闭环。

### Q11. What was the biggest technical bug you hit and fixed?（开发过程中遇到的最大技术坑是什么？）— 黄奕维 / 阮立坤
- **EN (15s)**: *"Two real bugs: first, expanding recommendation search to 8 categories caused a ~20 s main-thread stall (ANR risk), which we solved down to ~3 s (#226). Second, `case-demo-320` had a wrong slot-thickness value creating a false MAJOR conflict (score 52), which we audited and corrected to 142 mm / 7 slots (#254), bringing the demo to score 67."*
- **CN 要点**：一是 8 品类搜索导致 ~20s 卡顿（ANR 风险），优化至 ~3s（#226）；二是 `case-demo-320` 限厚/槽数数据误填导致假冲突（52 分），按官方规格修正为 7 槽/142 mm 后消除假冲突（#254，变为 67 分）。

### Q12. If you redid the project, what would you change?（如果重做一次会改进什么？）— 杨壹硕
- **EN (12s)**: *"We would capture field-level source URLs from day one inside the JSON schema instead of only record-level links, and automate UI gesture tests on a real tablet earlier alongside our JVM Robolectric semantics tests."*
- **CN 要点**：从第一天就在 JSON Schema 强制录入字段级来源 URL，并在 Robolectric JVM UI 测试之外更早接入真机自动化手势测试。
