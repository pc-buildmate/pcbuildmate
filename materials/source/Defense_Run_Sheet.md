# Defense · Run sheet (one page, print this)

> Day plan for the 13-minute defence. Numbers are the confirmed ones in
> [Defense_Numbers_To_Confirm.md](Defense_Numbers_To_Confirm.md).
> Demo steps: `docs/defense/DEMO.md`. The nine steps have five recorded device runs
> (`docs/21 §21.2`); the defence build is `v1.0.0-defense-rc3` (12-05).

## Before going on stage (T-10 min)

- [ ] Tablet charged, **airplane mode ON**, rotation locked, brightness fixed
- [ ] App data cleared, then load the demo build once so "继续上次配置" is not empty
  (or deliberately clear it — decide now, not on stage)
- [ ] Screen mirroring connected; test one tap and check the projector
- [ ] Recording of the full nine steps open in a second window (**fallback**)
- [ ] Slides at page 1; clicker works; timer visible

## Timeline

| Clock | Who | What | Handoff line into next |
|---|---|---|---|
| 0:00–2:20 | 陈思言 | Problem: parts are individually fine, together they are not; evidence is scattered | "…and that is why the app promises something narrower than it first seems." |
| 2:20–4:10 | 王嘉瑞 | Three principles: evidence before conclusion, diagnosis belongs to a revision, replace then recheck | "Let me show you what that looks like on a device." |
| 4:10–6:25 | 黄奕维 | **Live demo, steps 1–4** (below) | "Liu Zhe will take you through the replacement and the data behind it." |
| 6:25–9:50 | 刘喆 | **Demo steps 5–9 + candidate data** (below) | "…which raises the question of how it is built." |
| 9:50–11:10 | 阮立坤 | 14 modules, frozen contracts, why a clearance view and not 3D assembly | "All of that is only useful if you can trust it." |
| 11:10–12:35 | 杨壹硕 | Four gates, then what none of it proves | "So what do we still not have?" |
| 12:35–13:00 | 杨壹硕 | Limits, next steps, closing line | "Thank you — questions welcome." |

## Demo cue card (nine steps, say the bold part)

> Defence build: **`v1.0.0-defense-rc3` (12-05)** — 8 categories, **¥13,269 → ¥12,069**.
> If you see 6 categories / ¥7,869, the tablet still has the old rc2 package — replace it before going on stage.

1. Entry · 12000 / 游戏 → **"eight categories, case and cooler included, within the 12,000 budget"** → load demo **"anchor build: 13,269"**
2. Workspace · **"337 mm card, 320 mm case, on one screen"**
3. Save A · **"A is the baseline"**
4. Check · **"score 52 — one blocker (length), one major (thickness), one unverified (BIOS); unverified is not a pass"**
5. Candidates · **"rank one, 300 mm, minus 1200"**
6. Preview · **"12,069, and the current revision has not changed"**
7. Apply · **"full recheck — one fixed conflict does not mean the build is compatible"**
8. Save B + compare · **"A 13,269 and B 12,069, only decidable fields compared"**
9. Continue last build · **"persistence; and the diagnosis must be re-run because it belongs to a revision"**

If anything freezes: stop talking, say "let me use the recording", switch, keep the same narration.

## Numbers you may say / must not say

Say: 15 rules · 60/76/18 cells · 12/12 mutations · 8 Room contracts · 13,269 → 12,069 · 52 · arm64-only, no network permission.

Never say: guaranteed compatible · real-time or lowest price · optimal build · AI/ML · accuracy %, user counts · FPS/benchmarks.

## Q&A first three (most likely)

- **"Why is BIOS unverified?"** The catalogue has no `biosGeneration`; we do not guess.
- **"Are the tests just restating the implementation?"** Independent oracle, contracts-only, forbidden to import domain code; inverting it turns the cross-check red; 12 mutations killed in CI.
- **"3D assembly?"** Deliberately out: read-only clearance view, fixed camera, no GL, no external model.
- **"Can I trace each spec to a source?"** Record level: all 31 records are in `SOURCES.md`, each with a URL.
  Field level is 0 of 176 today — say that plainly rather than implying per-field citations.

Fallbacks: "We have not measured that — here is what we can show instead." / "That is deliberately outside this version."
