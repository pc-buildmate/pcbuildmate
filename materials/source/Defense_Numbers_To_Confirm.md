# Defense · Numbers to confirm (owner sheet)

> Every number that appears in the slides or the Q&A, who owns it, where the truth lives, and its status.
> Rule: no number goes on a slide until its owner confirms it here. `[x]` = confirmed, `[ ]` = pending.
> Checkpoint: 11/22 slides + script + Q&A numbers consistent.

## Product and data

| # | Number / fact | Used in | Owner | Where the truth lives | Status |
|---|---|---|---|---|---|
| N1 | Rule count: **15** | S21, Q15 | 王嘉瑞 | `assets/rules/rules-v1.json` | [x] verified by matrix 60/60 |
| N2 | Rule matrix: **60 / 60** | S21, Q15 | 杨壹硕 | `node tools/check-matrix.mjs` | [x] |
| N3 | State machine: **76 / 76** | S21, Q15 | 杨壹硕 | same command | [x] |
| N4 | Invariants: **18 / 18** | S21, Q15 | 杨壹硕 | same command | [x] |
| N5 | Mutations: **12 / 12 killed** | S21, Q15 | 杨壹硕 | `run-mutations.mjs` + CI `mutations` job | [x] |
| N6 | Catalogue size: **31 records** | S18/S23 maybe | 刘喆 / 陈思言 | `assets/catalogue/catalogue-app.json`（31 条 = 原 30 条 + `case-demo-l216`，见 #204 审计报告） | [x] 2026-11-28 核对（#204 加 L216） |
| N7 | Price snapshot: **2026-11-04**（catalogueVersion 2026.11） | S12, Q4 | 陈思言 | `assets/catalogue/catalogue-app.json` + `SOURCES.md` | [x] 文件值 + 真机截图显示 `价格快照 2026-11-04 · 2026.11` |
| N8 | Demo anchors **¥13,269 → ¥12,069**, -¥1200 | S11–S16, Q&As | 王嘉瑞 | fixture `fx_suggestion_300_plus_100` | [x] fixture-frozen |
| N9 | **Entry 填 12000 → 11,414**（8 类，含机箱+散热，剩 586） | S11 | 黄奕维 / 陈思言 | 答辩构建（main 2026-12-05）平板实测 + `DemoJourneyEndToEndTest`（断言 13269 / 12069 / 67 / −1200） | [x] 2026-12-05：答辩构建 12000 档实测 ¥11,414；11-27 正式包是旧价目录（同档 10,115）。#204 后 8000/游戏不可行（最低 ¥8,895）。**N8 的替换闭环 13269→12069/−1200 不受影响**（`startDemo()` 读目录当前价） |
| N10 | Conflict score **67** | S12, step 4 | 王嘉瑞 | rc2 APK 实测（三次一致） | [x] 2026-11-17 真机；**#254 后 52→67**（case-demo-320 限厚 60→142mm 消掉 thickness 假冲突，只剩 length BLOCKER + BIOS 未验证） |
| N11 | Module count **14** | S18 | 黄奕维 | `settings.gradle.kts` | [x] |
| N12 | 3D constants: GPU 宽 110 mm、第一槽 I/O 下缘 −7.52 mm、槽距 20.32 mm；x16 槽位按目录字段（ATX 137.5 / mATX 76.5，参考值） | S15, S19, Q&A 3D | 陈思言 | `docs/18 §18.3/§18.8`；`ui/.../Scene3d.kt` | [x] 2026-11-27：#173 起 3D 读 `pcieX16SlotMm`/`pcieSlotCount`（显卡放首个 x16 槽）；#196 补齐了最后一块 lga1700，**6/6 主板都有字段**；字段值是**标准布局参考**（`REPORTED`），不是厂商图实测；缺字段时的常量回退仍保留 |
| N13 | APK identity（答辩用）: `v1.0.0-defense-rc3`（2026-12-05 重签，`versionName=1.0.0-defense`），arm64-only, **23,589,968 B**, sha256 `c764c1b2…939e3db`；11-27 正式包是旧价目录（23,548,984 B, `5e6db504…`） | S24, Q&A release | 杨壹硕 | Release 附件 + `docs/21 §21.3` | [x] 2026-12-05：sha256/签名/权限/ABI/包名/版本全过，目录 31 条 / 176 字段；rc3 真机九步 9/9 通过（13269→12069，`rc3-*.png`） |
| N14 | Device demo runs: **6 次**——rc2 ×3（2026-11-17，旧锚点 7,800→7,900）、11-27 正式包 ×1（2026-11-28，旧锚点）、12-05 debug ×1（13,269→12,069，已录屏）、**rc3 签名包 ×1**（2026-12-05，九步 9/9，`rc3-*.png`） | S24, Q15 | 杨壹硕 | `docs/21 §21.2/§21.3` + `qa/screenshots/` | [x] 2026-12-05 rc3 真机通过 |

## How to close a row

1. Owner writes the confirmed value and the source in the PR/issue comment (or here, if they own the file).
2. 杨壹硕 updates the slide/script/Q&A to that exact wording.
3. If a number changes after 11/22, everything that cites it changes in the same PR — no partial updates.

## Numbers we must NOT use

- accuracy percentages, user counts, completion percentages;
- FPS, benchmark scores, performance bands;
- "latest" or "real-time" price claims;
- any claim that the recommendation is optimal.
