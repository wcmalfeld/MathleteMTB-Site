---
slug: algebra-2-u8-sequences-and-series
stage: implementation
status: complete
previous: lesson-specifications/approved/algebra-2/algebra-2-u8-sequences-and-series.md
---

# Implementation report: Cycle Count: The Kestrel Ridge Battery Log

Built 2026-12-05. The write-up is in `docs/CYCLE-COUNT.md`.

## 1. Gate check

- The spec is at `lesson-specifications/approved/algebra-2/algebra-2-u8-sequences-and-series.md`, `status: approved`, approved on 2026-12-05 (note: "Approved in chat: “I approve.” (with the drafted choices: Bosch named as context; the training-plan MTB topic hooks replaced with the battery hooks in B1)").
- No earlier implementation report existed.
- The spec was read in full: yes.

## 2. Spec verification (before coding)

The spec's A10.1 script was run against the kit before coding (`node cycle-count-keys.mjs <repo>`): **"Checks: 2093 passed, 0 failed."** It was run again after the build, with the same result.

| Spec item | Spec value | Recomputed | Command / method | OK? |
|---|---|---|---|---|
| a₁, a₁₀, laps before the 150 Wh reserve | 705, 300, 13 | 705, 300, 13 (a₁₃ = 165, a₁₄ = 120) | A10.1 script; test-cycle-count §1 | yes |
| Guide b₁, b₁₀ | 585, 225 | 585, 225 | same | yes |
| Working blocks: geometric, linear | 12, 10 | 12 (C₁₂ = 600.55, C₁₃ = 588.54), 10 (C₁₁ = 600) | BigInt rationals | yes |
| After 1,000 cycles | 612.8 Wh, 81.7% | 612.8, 81.7 | BigInt rationals | yes |
| Tonight's recharge | 1,620 Wh | 45 × 36 = 1,620 | term by term | yes |
| Lifetime: linear, geometric | 682.5 kWh, 807.3 kWh | 682,500 Wh; 807,312… Wh (formula = term-by-term sum, exact) | BigInt rationals | yes |
| Ceiling, share | 3,750 kWh, 21.5% | 75,000 ÷ 0.02 = 3,750,000 Wh; 21.5% | exact | yes |
| All 63 lesson answers and their traps | A7, A10 | every one matches | A10.1 script; test §2–3 | yes |
| Practice spaces | 681, 72, 168, 120, 81, 192, 320, 65 | same; all 1,939 combinations checked | test §4 | yes |
| Final rounds A–D (12 items each) | A10 "Final rounds" table | every value matches | test §5 | yes |

**Corrections found:** none. No question, answer or number was changed.

## 3. What was built

**The lab**, at `learning-lab/cycle-count/`, runs on the kit's mission shell. It has four lessons, one per topic:

| Route | Lesson | Tool |
|---|---|---|
| `#laps` | Lap by Lap | lap planner |
| `#fade` | Hundreds of Charges | fade bench |
| `#lifetime` | Lifetime Energy | recharge tally and lifetime meter |
| `#sigma` | The Fleet Log | sigma builder |

- **Each lesson** has its workbench cards, a locked prediction, a worked example, guided questions, a knowledge check, 24 practice sheets and a badge.
- **The final,** Fleet Battery Certified, has 12 items and four rounds, and passes at 10 of 12 on the first attempt.
- **The artifact** is a printable Battery Life Card.
- **It reuses** the shared Algebra workbench, prediction, written response, tutor panel and report.
- **No kit changes.**

**Decisions within the spec** (details in `docs/CYCLE-COUNT.md`):
1. **Units** (Wh, kWh, %, laps) sit beside the inputs, so students type numbers only. The kit doesn't parse "Wh".
2. **The F# citation tags** are left out of student text.
3. **The ag-\* items** share one line of instructions; their prompts are word for word.
4. **`kc-ge-3`'s prompt** names its log, so it reads on its own.
5. **Short derived solutions** fill the A7 rows marked "—".
6. **`p-ge-term`'s linear trap** is offered only when it's more than 1.5% from both the answer and the index-shift trap: 8 of 168 sheets, not 40. Otherwise a typed linear value would be named as an index shift.
7. **`sg-infinite`'s options** write "Σ (k = 1 to ∞)", because Unicode has no superscript ∞.
8. **Listing order:** the activity sits before the Suspension & Systems Lab, so Cycle Count lists first on the four Unit 8 pages.
9. **Topic hooks:** the B1 battery hooks replace the training-plan hooks, as approved at Gate B.

**Build fixes made during testing** (none changes the spec's content):
- **`arrange()`** treated the final round's metadata as a question and overwrote its round letter, so briefs read "Round round". It now skips it.
- **The fade bench and lifetime meter** mounted `plot()`'s result object instead of its `.node`, so the Lesson 2 and Lesson 3 reveals threw an error. Both are fixed, and a test guards it.
- **The sigma builder's properties line** now shows only its nonzero parts. It read "Σ0 + 45Σk" before.
- **The lifetime chart's labels** collided at 390 px. The y-range now gives the ceiling line room, and the end-of-life label is shorter.

## 4. Every file created or modified

| File | New / modified | Why |
|---|---|---|
| `learning-lab/cycle-count/index.html` | new | the lab's page |
| `learning-lab/cycle-count/main.js` | new | site connection (progress, back links) |
| `learning-lab/cycle-count/cycle-count.js` | new | the LAB config and the four lesson pages |
| `learning-lab/cycle-count/logic/model.js` | new | the model, practice spaces, final rounds, disclaimers, facts and sources |
| `learning-lab/cycle-count/logic/questions.js` | new | question bank, practice builders, final, misconceptions |
| `learning-lab/cycle-count/logic/workbench.js` | new | 13 workbench cards |
| `learning-lab/cycle-count/components/labs.js` | new | the five tools, Σ figure, gauge, charts |
| `learning-lab/cycle-count/components/card.js` | new | opening art and the Battery Life Card |
| `learning-lab/cycle-count/styles/cycle-count.css` | new | styles scoped under `.cyc`, symbol font, print |
| `content/classes/activities.mjs` | modified | the activity, stages and tracking |
| `content/classes/curriculum.mjs` | modified | the four Unit 8 MTB hooks (B1) |
| `supabase/rewards.sql` | modified | the `cycle-count` lab row and `cycle-count.final` |
| `scripts/check-site.mjs` | modified | LABS entry, B6 checks, topic links, Ski "Also in", hooks, kit-coupling names |
| `scripts/test-cycle-count.mjs` | new | the lab's 50 unit checks |
| `curriculum/mtb-research/used-concepts.md` | modified | the e-bike battery row (removed from "not yet used") |
| `docs/CYCLE-COUNT.md` | new | the write-up |
| `lesson-specifications/reports/algebra-2-u8-sequences-and-series-implementation.md` | new | this report |

**Generated** (by `build-classes`, `build-catalog`, `build-teacher-curriculum`, `build-knowledge-base`):
- `classes/algebra-2/` (index and the four Unit 8 topics), `classes/index.html`, `index.html`
- `ski/classes/algebra-2/` (index and the four Unit 8 topics)
- `supabase/curriculum.sql`, `supabase/catalog.sql`
- `teacher-curriculum/algebra-2/index.html`
- `curriculum/course-map/algebra-2.md`, `curriculum/lesson-library/index.md`, `curriculum/mtb-research/sources.md`, `curriculum/standards/index.md`

`build-teacher-curriculum` also rewrote `private-content/build/teacher-lessons.json`, which is git-ignored.

## 5. Checks run (actual output)

| Check | Command | Result (pasted) |
|---|---|---|
| Spec's A10 script | `node cycle-count-keys.mjs <repo>` | `Checks: 2093 passed, 0 failed.` |
| Lab unit tests | `node scripts/test-cycle-count.mjs` | `50 passed, 0 failed.` |
| Site checks | `node scripts/check-site.mjs` | `555/555 checks passed.` |
| Offline unit suites | the 29 others in `scripts/test-*.mjs`, excluding the 7 live-Supabase suites | all exit 0: berm-lab 67/67, bike-park-blueprint-lab 66/66, carve-lab 83/83, drawing-board 51/51, dream-line-goes-pro 86/86, dream-line-project 90/90, enduro-route-lab 71/71, frame-the-line 96/96, halfturn 59/0, intro-to-physics 80/80, jump-lab 42/42, lift-line 54/54, map-the-line 82/82, newtons-laws 92/92, panel-point 64/64, project-evolve 46/46, pump-track-architect 36/36, pump-track-lab 48/48, race-day-workshop 92/92, race-intelligence-lab 54/54, ride-systems-lab 70/70, slope-lab 161/161, split-report 42/42, sports 53/0, suspension-systems-lab 48/48, trail-dynamics-lab 49/49, uplift 54/54, wayfinder 66/0, wrap-lab 43/43 |
| Browser run-through | puppeteer-core + local Chrome, against `http://127.0.0.1:8765` (scratchpad script, not in the repo) | `52 ok, 0 failed` |
| Screenshots reviewed | opening, board, each lesson, final, card (screen and print), report, zoomed Σ, 390 px laps and lifetime | looked at; see below |

**What the browser run covered:**
- the opening's five disclaimers
- each lesson's prediction hiding its items until locked (laps 14 → 18, fade 14 → 19, lifetime 8 → 17, sigma 12 → 17)
- each lesson's objectives, knowledge check, workbench, tool and practice, with no NaN, null or undefined text
- wrong answers named by their traps, then right answers:
  - index-shift on `ar-explicit` and `ge-rule`
  - round-up-laps on `ar-reserve`
  - linear-for-geometric on `ge-1000`
  - first-term-only on `se-infinite`
  - sigma-index-ignored on `sg-write-term`
- results and predictions kept after a reload
- the lap planner (14 laps → 120 Wh, below the reserve) and a stepper used from the keyboard (3 px focus outline)
- the final certifying at **10 of 12 right on the first try**
- the Battery Life Card printing on **one Letter page**, in black, also with a ≈ 700-character written answer
- the report
- reduced motion (0 animated elements)
- no sideways scroll at 390 px on all eight screens
- the four topic pages opening their lessons first
- Exit returning to the topic, and no page errors

**From the screenshots:**
- The zoomed Σ renders with stacked limits in the symbol font.
- At 390 px, the lifetime chart's ceiling and end-of-life labels sit apart (after the fix).

## 6. Incomplete or not verified

- **Rewritten exponential forms are marked wrong.** The spec says "any equivalent" for `ge-rule`, `kc-ge-2`, `sg-write-geo` and `f-sg-write`, but the kit compares exact fractions at sample k values, and at k = 11 the powers of 0.98 lose exactness. The standard forms are accepted: 750(0.98)^(k − 1), 750·0.98^(k−1) and 750*0.98^(k-1). A rewritten form such as 735(0.98)^(k − 2) is not. Fixing it needs a kit change, which wasn't made.
- **Typed units:** "612.8 Wh" isn't read as a number (the kit strips % and mm but not Wh/kWh). The units are shown beside the inputs, so students type numbers only.
- **Not checked:**
  - with a real screen reader (the spoken text was checked as text)
  - on a physical phone (390 px was emulated)
  - against the live Supabase database (the SQL is untested until it's re-run)
  - the source links (the brief's sources weren't re-opened in this stage)
- **Hooks shown twice:** each mission's hook appears both in the shell header and in the lesson's first card. Halfturn and Wayfinder do the same; left as is.

## 7. Owner actions

1. **Re-run in the Supabase SQL Editor:** `supabase/curriculum.sql`, `supabase/catalog.sql` and `supabase/rewards.sql`.
2. **Decide (optional, at review):**
   - whether to accept the nine decisions in §3
   - whether a kit change should accept rewritten exponential forms, and units typed after numbers
3. **Next stage:** `/review-mathlete-lesson algebra-2-u8-sequences-and-series`.
4. **Commit** when you're ready. Nothing is staged or committed. Commit `learning-lab/cycle-count/`, `docs/CYCLE-COUNT.md` and `scripts/test-cycle-count.mjs` with the modified files; `private-content/` stays out.
