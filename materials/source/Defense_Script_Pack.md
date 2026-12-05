# 答辩材料包（发群用索引）

> 依据课程 `2025_EE5415_L01_Intro_final.pdf` p65/p68：**陈述 13 分钟 + Q&A 2 分钟**，内容含背景、功能、性能评估、demo、结论；另需 ≤1 分钟演示视频。
> 当前版本对应 main `44d65ae` 之后；所有数字以 `Defense_Numbers_To_Confirm.md` 为准。

## 1. 发这几个文件就够

| 文件 | 给谁看 | 说明 |
|---|---|---|
| `Defense_Deck.pptx` | 全员 | 30 页；陈述 **13:00**，Q&A 另 2 分钟；备注里有英文口播 + 中文提示 + ⏱ |
| `Defense_Run_Sheet_CN.md` | 全员（现场卡） | 一页中文操作 + 英文口播，建议打印 |
| `Defense_Script_Sections_1-4_EN.md` | 陈思言 / 王嘉瑞 / 黄奕维 / 阮立坤 | 第 1–4 节逐字稿（草稿，owner 可改写） |
| `Defense_Script_TestEvidence_EN.md` | 杨壹硕 | 第 5–6 节逐字稿（四道门 + 边界 + 收尾） |
| `Defense_QA_EN.md` + `Defense_QA_Followups_EN.md` | 全员 | 18 问 + 12 追问，含中文要点 |
| `Demo_60s.mp4` | 全员 | **56.6 秒**真机录屏（课程要求 ≤1 分钟） |
| `Defense_Numbers_To_Confirm.md` | 全员 | 每个数字的 owner / 来源 / 状态 |

## 2. 谁讲哪段（13:00 版）

| 段 | 页码 | 时间 | 讲者 | 讲稿位置 |
|---|---|---|---|---|
| 1 问题与动机 | 3–6 | 0:00–2:20 | 陈思言 | Sections 1 |
| 2 愿景与原则 | 7–9 | 2:20–4:10 | 王嘉瑞 | Sections 2 |
| 3a 功能 + demo 1–4 | 10–13 | 4:10–6:25 | 黄奕维 | Sections 3a |
| 3b demo 5–9 + 数据 | 13–16 | 6:25–9:50 | 刘喆 | Sections 3b |
| 4 架构 / UI / 3D | 17–19 | 9:50–11:10 | 阮立坤 | Sections 4 |
| 5 测试证据与边界 | 20–22 | 11:10–12:35 | 杨壹硕 | TestEvidence |
| 6 边界 / 下一步 / 收尾 | 23–25 | 12:35–13:00 | 杨壹硕 | TestEvidence |
| Q&A | — | 13:00–15:00 | 全员 | Q&A 两份 |

## 3. 已废弃，不要发

- `PC_Buildmate_15min_Speaker_Script.md`：15 分钟参考版，**已被 13:00 版取代**（顶部已标注）；如有人还拿着它，请以本索引为准。
- `PC_Buildmate_QA_Preparation.md`：旧的中文 Q&A 草稿；正式口径用 `Defense_QA_EN.md`（含中文要点）。

## 4. 数字口径（被问就按这个）

```
Step 1  预算 12000 / 游戏 → 推荐 11414，剩 586
演示    载入演示配置 13269（预算显示 15000，剩 1731）
冲突    52 = 100 − 30（337>320 BLOCKER）− 15（61>60 MAJOR）− 3（BIOS 未验证）
替换    −1200 → 预览 12069
证据    60/76/18 · 12/12 变异 · Room 8/8 · 四道门
数据    31 条 / 176 字段，记录级来源 31/31
```

> 改文案的规则见 `materials/README.md`：只改 outline / 讲稿 md，deck 由维护者统一重生成，不要另存多份 `.pptx`。
