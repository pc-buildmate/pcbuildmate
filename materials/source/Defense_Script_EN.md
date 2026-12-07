# Defense · Speaker script (single file, 13:00 + 2:00 Q&A)

> Six speakers, one script. Each block starts with **who / slides / clock**; the quoted text is what that
> person says, the bracketed Chinese lines are rehearsal notes (not spoken). Numbers follow
> `Defense_Numbers_To_Confirm.md`; times follow the deck's ⏱ notes and `Defense_Run_Sheet_CN.md`.
> Course format: 13 minutes presentation + 2 minutes Q&A.

## 时间与讲者

| 段 | 页码 | 时间 | 讲者 |
|---|---|---|---|
| 1 | 3–6 | 0:00–2:20 | 陈思言 |
| 2 | 7–9 | 2:20–4:10 | 王嘉瑞 |
| 3a | 10–12 | 4:10–6:25 | 黄奕维 |
| 3b | 13–16 | 6:25–9:50 | 刘喆 |
| 4 | 17–19 | 9:50–11:10 | 阮立坤 |
| 5 | 20–23 | 11:10–12:35 | 杨壹硕 |
| 6 | 24–25 | 12:35–13:00 | 杨壹硕 |
| Q&A | — | 13:00–15:00 | 全员 |

---

# Section 1 · 陈思言 — 问题与动机 (0:00–2:20)

**S1 · Title (20 s)**
> "Good morning. We are PC Buildmate. We help someone planning a custom PC check whether the parts
> actually fit together, understand what to change when they do not, and compare two builds before
> spending money."

**S2 · Agenda (10 s)**
> "Five parts: the problem, our three principles, a live demo, the architecture behind it, and the
> evidence that it works — including what it does not prove."

**S3 · Cover (5 s)** — "Let us start with the decision a builder faces."

**S4 · Choosing good parts is not enough (50 s)**
> "Every part here can be individually good and still not work together. The processor needs a
> matching socket. Memory must match the board's generation. A graphics card has to physically fit
> the case, and the power supply has to cover the load. That is six relationships across eight
> component categories. One mismatch means a replacement part, a delayed build, or a build that does
> not start."

**S5 · Evidence is scattered (35 s)**
> "The harder problem is that the information itself is unreliable. Specs, prices and community
> reports come from different places and disagree — and often a field is simply missing. A user
> cannot tell 'it fits' from 'nobody checked'. So the app does not just answer yes or no; it shows
> the evidence behind each answer."

**S6 · Who this is for (35 s)**
> "Our primary users are first-time builders and people upgrading on a fixed budget. Enthusiasts and
> small shops may benefit later, but the first version is not designed for overclocking or for shop
> inventory. That focus is deliberate."

（中文提示：语速放慢，最后一句 "deliberate" 停一下，把重点交给下一位。）

**交接 → 王嘉瑞**："…and that is why the app promises something narrower than it first seems."

---

# Section 2 · 王嘉瑞 — 三条原则 (2:20–4:10)

**S7 · Cover (5 s)** — "So what does the app promise?"

**S8 · Three principles (70 s)**
> "Three principles, and each one shows up in the demo you are about to see."
> "First, evidence before conclusion. Every field carries a state: verified, reported, or empty. If a
> field is missing, the rule involving it cannot pass — it becomes 'unverified'. Unverified is not a
> pass."
> "Second, a diagnosis belongs to a revision. If you edit the build, the old verdict is no longer
> about what is on screen, so the app stops showing it and asks you to recheck."
> "Third, replace and recheck. A suggested part is not applied directly: you preview it, then the
> app re-runs every rule, and only then is it applied."

**S9 · What we refuse to do (35 s)**
> "We also decided what not to build: no FPS or benchmark prediction, no claim of an optimal build,
> no live prices, no account or cloud. Choosing a narrow scope is what makes the remaining claims
> trustworthy."

（中文提示：三条原则要各给一句"为什么"，不要只念名字。）

**交接 → 黄奕维**："Let me show you what that looks like on a device."

---

# Section 3a · 黄奕维 — 功能与 demo 第 1–4 步 (4:10–6:25)

**S10 · Cover (5 s)** — "Let me show you what that looks like on a device."

**S11 · Steps 1–2 (60 s)**
> "Budget 12,000, use case gaming. The recommendation gives eight categories with the weights shown —
> case and cooler included — and stays within the budget. I will use our fixed demo build instead,
> so the numbers are the same every time: 13,269. Notice the graphics card is 337 millimetres and the
> case allows 320. Both are on screen, and nothing is red yet — because nobody has checked."

**S12 · Steps 3–4 (75 s)**
> "Save this as A, our baseline. Now check. Score 67, one blocker, and one unverified.
> The blocker is the length: 337 against 320. The unverified one is BIOS support — the catalogue has
> no BIOS generation for this board, so the app refuses to guess. That line is the most important on
> the screen: a missing field is not a pass."

（中文提示：这一步只讲"推荐 → 载入 → 保存 → 检查"，把候选与替换留给下一位。）

**交接 → 刘喆**："Liu Zhe will take you through the replacement and the data behind it."

---

# Section 3b · 刘喆 — demo 第 5–9 步与数据 (6:25–9:50)

**S13 · Steps 5–7 (90 s)**
> "I click the blocker. Candidates are filtered first: anything that leaves this conflict alive, or
> introduces a new blocker, is removed. What remains is ranked by price difference, then by how many
> other rules it affects. Rank one: a 300-millimetre card, minus 1,200."
> "Preview shows 12,069 — and the current build has not changed. Apply runs every rule again. That is
> the point of the third principle: fixing one conflict does not mean the build is compatible."

**S14 · Step 8 (50 s)**
> "Save this as B and compare. A is 13,269 with a conflict; B is 12,069 with one unverified item. Only
> fields the rules can decide are compared — we do not show a performance prediction next to them."

**S15 · Step 8.5 — 3D clearance (optional, 40 s)**
> "If time allows: the same 337-millimetre card inside the 320-millimetre space, drawn as boxes. This
> is a size visualisation, not a product model — it answers 'does it fit', not 'how do I build it'.
> Where a dimension is missing we estimate it and say so."

**S16 · Step 9 (30 s)**
> "Close the app, reopen it: 'continue last build' brings the build back. The diagnosis is not
> restored, because it belonged to an earlier revision — the build has to be checked again."

（中文提示：演示时把"未验证"那一行指出来，它是全场最关键的证据点；候选价格与目录来源由你补一句。）

**交接 → 阮立坤**："…which raises the question of how it is built."

---

# Section 4 · 阮立坤 — 架构 / UI / 3D (9:50–11:10)

**S17 · Cover (5 s)** — "Which raises the question: how is this built?"

**S18 · 14 modules, contract-first (45 s)**
> "The hard part of this app is not writing fifteen checks — it is keeping them trustworthy as the
> build changes. So the architecture enforces that. Fourteen Gradle modules, but the seam that matters
> is a frozen contract layer. The domain — rules, replacement, comparison — is pure JVM: no Android,
> no database, no clock, so every rule is unit-tested in milliseconds and cannot silently reach into
> the UI. The UI sees only the contracts, never the feature layer. A CI script enforces the dependency
> direction, so a wrong import fails the build instead of being caught in review. That is how
> 'evidence before conclusion' becomes a property of the code, not a promise on a slide."

**S19 · Why a clearance view, not 3D assembly (30 s)**
> "The 3D view is deliberately not an assembly tool. It is read-only — you cannot drag parts or route
> cables — and the camera is a fixed orbit. It runs on Compose Canvas, no GL, no external model, so it
> works offline and stays small. Its single job is to make the one rule that blocks this build — a
> 337-millimetre card in a 320-millimetre case — obvious at a glance."

（中文提示：S18 别念成"14 个模块"清单——重音落在"冻结契约让可信成为代码属性"。被问"14 个模块是不是太多"，答"每个模块单一职责，契约层是接缝，不是堆数量"。S19 被问"3D 尺寸准吗"，诚实答"长/厚读目录字段，高度缺字段按估算并标注"，别假装全精确。）

**交接 → 杨壹硕**："All of that is only useful if you can trust it."

---

# Section 5 · 杨壹硕 — 四道门与边界 (11:10–12:35)

**S20 · Cover (5 s)**
> "So, can you trust a green build? That is the question this section answers."

**S21 · Three questions, four gates (45 s)**
> "Anyone can show a green tick. A green tick is only meaningful if it would turn red when the code is
> wrong — and if the tests themselves are right."
> "First: is every cell really executed? Our rule matrix, the state-machine matrix and the eighteen
> invariants are generated from real JUnit output. Sixty, seventy-six and eighteen — and the checker
> fails if a single cell is missing."
> "Second: would breaking the code turn tests red? Twelve key mutations, each a realistic bug. Every
> one is killed, and this runs in CI on every pull request."
> "Third: are the tests just restating the implementation? We wrote an independent reference model in
> a module forbidden from importing our domain code. It agrees on all sixty rule cases and all
> seventy-six transitions. And to prove it is not a rubber stamp, we inverted its weakest-evidence
> rule — the cross-check went red immediately."
> "The fourth gate is drift: a module with tests but missing from the CI task list fails the build."

（中文提示：四个门按顺序讲完；第三个门是重点，要说"故意写反会变红"这句。）

**S22 · What this does not prove (20 s)**
> "It does not prove that our rule parameters match real hardware — the fixtures encode our
> understanding; if that understanding is wrong, both sides are wrong together. It does not prove
> prices are accurate. It does not prove the 3D slot values are vendor-verified. It does not prove
> accessibility, or that Room persistence works on every pull request."
> "We say this first, because a claim that cannot be falsified is not evidence."

**S23 · Known limits (20 s)**
> "Three limits: the catalogue is static with dated reference prices and no network permission; the
> x16 slot position is recorded for all six boards as standard-layout references, not vendor-verified
> values; and the nine-step demo is run by hand, seven recorded runs. The recommendation takes about
> three seconds on the tablet — we measure latency, not FPS."

（中文提示：每项都给"为什么"；性能只讲延迟，不承诺帧数。）

---

# Section 6 · 杨壹硕 — 下一步与收尾 (12:35–13:00)

**S24 · Next steps (10 s)**
> "The signed build is published as v1.0.0-defense-rc4 on 6 December with a verified checksum, so what
> we demonstrate is what you can install. The nine-step run passes on the signed build: 13,269 to 12,069.
> Next: more component data from official store pages. Features froze on 28 November."

（中文提示：不承诺实时价格或更多功能。）

**S25 · Closing (15 s)**
> "One sentence to take away: the weakest evidence decides the conclusion. A build is not 'compatible'
> because a check passed — it is compatible to the extent that the evidence behind every field allows.
> Thank you. We are happy to take questions."

（中文提示：收尾句与演示中"BIOS 仍是未验证"呼应。）

---

# Handover lines (one per speaker)

- 陈思言 → 王嘉瑞: "…and that is why the app promises something narrower than it first seems."
- 王嘉瑞 → 黄奕维: "Let me show you what that looks like on a device."
- 黄奕维 → 刘喆: "Liu Zhe will take you through the replacement and the data behind it."
- 刘喆 → 阮立坤: "…which raises the question of how it is built."
- 阮立坤 → 杨壹硕: "All of that is only useful if you can trust it."
- 杨壹硕 → Q&A: "Thank you — questions welcome."
