# Defense · Rehearsal plan (12/05 → 12/08)

> One page, per speaker, with pass criteria — not a schedule of meetings.
> Materials: `Defense_Deck.pptx` (30 slides: 25 timed + 5 appendix), `Defense_Script_EN.md` (the only
> script), `Defense_Run_Sheet_CN.md`, `Defense_QA_EN.md`, `Defense_QA_Followups_EN.md`.

## Everyone, before the first run-through

- [ ] Read your own slides' **speaker notes**: English paragraph + one line of 中文提示.
- [ ] Say your numbers from `Defense_Numbers_To_Confirm.md`, not from memory.
- [ ] Know the handover line into and out of your section (they are listed at the end of
      `Defense_Script_EN.md`).

## By speaker

| Speaker | Section (clock) | Rehearse until | Pass criteria |
|---|---|---|---|
| 陈思言 | 0:00–2:20 problem | tell the "good parts, bad fit" story in 60 s without slides | no rule list read aloud; ends on the handover line |
| 王嘉瑞 | 2:20–4:10 principles | three principles, each with a "why" | "unverified is not a pass" said once, clearly |
| 黄奕维 | 4:10–6:25 demo steps 1–4 | steps 1–4 twice on the tablet, once with the recording | anchors said: 12000 budget, 13269, 67; hand over to 刘喆 at step 5 |
| 刘喆 | 6:25–9:50 demo steps 5–9 + data | steps 5–9 twice; candidate and data questions in one sentence each | anchors said: -1200, 12069, A/B; BIOS line: "unverified is not a pass" |
| 阮立坤 | 9:50–11:10 architecture | module story in 90 s + 3D boundary in 30 s | no dependency diagram reading; answers "why not assembly" in one sentence |
| 杨壹硕 | 11:10–13:00 evidence + close | four gates + "what none of this proves" in 90 s | the inversion sentence ("turned the cross-check red") is said; close on "the weakest evidence decides" |

## Three run-throughs (not more)

1. **Split run (12/06)** — each section alone, timed. Nobody watches. Goal: your section fits its slot.
2. **Full run (12/07)** — all six in order, one timer, one person noting where numbers disagree with
   the deck and the script. Goal: handoffs clean and total ≤ 13:00 (plus 2 min Q&A).
3. **Dress rehearsal (12/07 evening or 12/08 before the slot)** — on the tablet that will be used,
   screen mirrored, recording ready. Goal: nine steps ×1 clean, and the fallback `Demo_60s.mp4` played
   once to prove it works.

## Pass criteria for the whole defence

- Total ends in 12:35–13:00 with no section over its slot by more than 30 s.
- Every number spoken matches `Defense_Numbers_To_Confirm.md` (confirmed rows only).
- The nine steps run once without a manual fix; if they fail, the recording is switched within 10 s.
- Nobody says a forbidden line: guarantee, optimal, real-time price, AI/ML, accuracy %, FPS.

## Known dependencies (do not block rehearsal on them)

- Final signed APK: `v1.0.0-defense-rc4` (12-06). Install it on the tablet once, then rehearse on that
  build; keep `Demo_60s.mp4` as the fallback.
- Number rows are closed; if a row changes after 12/05, update the deck, script, Q&A and this page in
  the same PR.
- Slide wording edits by owners: send them and they will be applied to the deck notes in one pass —
  do not fork the deck.
