# 原始材料（只读）

> **最终提交版（8 分钟答辩）在 [`final/`](final/)**：
> - `final/PC_Buildmate_Defense_8min.pptx` — 实际使用的 12 页 / 7:50 版 PPT；
> - `final/PC_Buildmate_Defense_Script_8min.md` / `.txt` — 对应讲稿。
>
> `source/Defense_Deck.pptx` 是 30 页 / 13:00 的历史版，仅作参考，**不再作为提交版**；
> `materials/tools/check-deck.mjs` 也仍然只校验这份历史 deck。

这里保存答辩相关的历史材料，**不作规格使用**。规格以仓库根目录的 `docs/` 与 `contracts/` 为准。

## 最终提交（8 分钟答辩版，2026-12-13）

| 文件 | 内容 |
|---|---|
| [`final/PC_Buildmate_Defense_8min.pptx`](final/PC_Buildmate_Defense_8min.pptx) | 实际使用的 12 页 / 7:50 版 PPT（六人分工、67 分 rc4 演示、四道 CI 门） |
| [`final/PC_Buildmate_Defense_Script_8min.md`](final/PC_Buildmate_Defense_Script_8min.md) | 对应讲稿（Markdown） |
| [`final/PC_Buildmate_Defense_Script_8min.txt`](final/PC_Buildmate_Defense_Script_8min.txt) | 对应讲稿（纯文本，便于手机/打印） |
| [`source/Demo_60s.mp4`](source/Demo_60s.mp4) | 课程要求的 ≤1 分钟演示视频；rc4 真机录屏 59.3 s |

> 提交 slides 用 `final/`；`source/Defense_Deck.pptx` 与 `source/Defense_Script_EN.md` 是 13:00 历史版，不再提交。

## 来源与转换

| 文件 | 原始格式 | 来源 | 转换方式 | 备注 |
|---|---|---|---|---|
| `BuildMate_EE5415_Original_Format.md` | `.docx` | `BuildMate_EE5415_Original_Format.docx`（微信接收，2026-10-12） | `pandoc -t gfm --extract-media` | 提案原文；图片在 `source/media/` |
| `PC_Buildmate_15min_Speaker_Script.md` | `.pdf` | `PC_Buildmate_15min_Speaker_Script.pdf`（桌面，2026-10-13） | `pypdf` 逐页提取 | 7 页；英文讲稿 + 中文排练提示 |
| `PC_Buildmate_QA_Preparation.md` | `.pdf` | `PC_Buildmate_QA_Preparation.pdf`（微信接收，2026-10-13） | `pypdf` 逐页提取 | 7 页；18 题 Q&A |

> PDF 为文本层提取，版式/分栏可能丢失；以原始 PDF 为准。
> Docx 转换保留了表格与图片，但标题层级被压平成段落；阅读时按加粗行分段。

## 答辩交付物（2026-11 新增，随仓库维护）

原始材料保持不变；下面这些是**按现状重写**的答辩材料，以它们的口径为准。

| 文件 | 内容 | 状态 |
|---|---|---|
| [source/Defense_Deck.pptx](source/Defense_Deck.pptx) | 30 页英文 PPT（陈述 **13:00** + 2 分钟 Q&A；25 计时 + 5 附录），备注含英文口播 + 中文排练提示 | **历史 13:00 版**；提交版见 `final/`，`check-deck` 仍校验这份 |
| [source/Demo_60s.mp4](source/Demo_60s.mp4) | **1 分钟演示视频**（课程要求）：真机录屏（scrcpy），九步 **59.3 s**、1080 长边，录制时不在桌面停留 | 可用 |
| [source/Defense_PPT_Outline.md](source/Defense_PPT_Outline.md) | 逐页大纲、时间与讲者、附录触发问题 | 与 PPT 同步 |
| [source/Defense_Script_EN.md](source/Defense_Script_EN.md) | **唯一讲稿**：六个人、13:00，每段标「谁 / 页码 / 时间」，含交接台词 | 已定稿；owners 可改自己段落 |
| [source/Defense_QA_EN.md](source/Defense_QA_EN.md) | 18 题英文答案 + 中文要点 | 已按现状重写 |
| [source/Defense_QA_Followups_EN.md](source/Defense_QA_Followups_EN.md) | 12 个追问答案 + 中文要点 | 已定稿 |
| [source/Defense_Run_Sheet.md](source/Defense_Run_Sheet.md) | 一页英文 run sheet | 可用 |
| [source/Defense_Run_Sheet_CN.md](source/Defense_Run_Sheet_CN.md) | 中文操作 + 英文口播的现场卡 | 建议打印 |
| [source/Defense_Repo_Walkthrough_EN.md](source/Defense_Repo_Walkthrough_EN.md) | "打开给我看"时的 10 条主张 → 文件 | 可用 |
| [source/Defense_Rehearsal_Plan.md](source/Defense_Rehearsal_Plan.md) | 三次合练与过关标准 | 可用 |
| [source/Defense_Open_Issues_EN.md](source/Defense_Open_Issues_EN.md) | open issue 与已关闭项（附 PR 号）的“会不会被看到、被问怎么答” | 可用（随 issue 变化更新） |
| [source/Defense_Numbers_To_Confirm.md](source/Defense_Numbers_To_Confirm.md) | 所有数字的 owner 与确认状态 | 持续更新 |

### 怎么改文案（避免出现多份 deck）

- **备注里的口播**：把你的英文段落发到 PR/issue，或直接改 `Defense_PPT_Outline.md` 对应页；
  需要重新生成 PPT 时统一由维护者执行一次，避免各自另存一份 `.pptx`。
- **幻灯片标题/要点**：改 `Defense_PPT_Outline.md`，PPT 的要点与备注与它一一对应。
- **数字**：先改 `Defense_Numbers_To_Confirm.md` 的状态，再改文案；不要只改一处。
- **截图**：只用 `qa/screenshots/` 里的图（同一批真机证据），不要混入自制示意图。
- **改完 deck 先跑一次自检**：`node materials/tools/check-deck.mjs`
  （30 页、页脚「N / 30」、备注里的 ⏱ 时间轴不重叠且收在 13:00（另有 2 分钟 Q&A）、附录 D 的
  「N records / M fields」与 `assets/catalogue` 实际一致；插删页后最容易漏的就是这几处）。
  失败会点名是哪一页、哪一项，改 PPT 即可，不用手改脚本。


## 与本仓库的口径差异（答辩前必须处理）

| # | 原始材料 | 本仓库 | 处理 |
|---|---|---|---|
| C1 | 提案 D6 含 “indicative performance band” | 已裁掉（`docs/11-adr/0002`，范围外） | 讲稿/PPT 删掉该词，或改成「可比较的字段」 |
| C2 | 提案 “Why Android” 列举相机/AR/推送 | 范围外（`docs/09 §9.1`） | 讲成「平台可能性」，明确首版不做 |
| C3 | 提案 “duplicate a build” | 首版无独立 Intent（TBD-3） | 统一说「另存为一份配置」 |
| C4 | 讲稿 Slide 16：13269 → 12069、BIOS 未验证 | 与 fixture `fx_suggestion_300_plus_100` 一致 | 保持，这是最佳演示锚点 |
| C5 | Q&A Q16：「界面是概念原型」 | 与 `isDemo` 隔离一致 | 保持；演示前确认屏幕有「演示数据」标识 |

## 其他差异

- 提案写「compatibility score, risk level」（Diagnostics）；`site/` 原型有分数/风险面板，但 `docs/06` 的 D3 只输出逐条 `RuleOutcome`。**分数只能是派生展示，不得成为新的判定语义**；若答辩要讲，说明它是严重度汇总，不是性能预测。
- 提案写 Room；当前设计只要求 `BuildStorePort` / `DraftStorePort`，实现可用 Room，也可先用内存/文件。**端口不变**。
- 提案写「one-tap apply」；设计要求「预览 → 全量重检 → 应用」（`docs/04`）。答辩按设计讲。
