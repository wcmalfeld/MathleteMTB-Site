---
slug: algebra-2-u8-sequences-and-series
stage: review
verdict: needs-revision
previous: lesson-specifications/reports/algebra-2-u8-sequences-and-series-implementation.md
reviewed_on: 2026-12-05
---

# Review: Cycle Count: The Kestrel Ridge Battery Log

**Spec:** `lesson-specifications/approved/algebra-2/algebra-2-u8-sequences-and-series.md` · **Lab:** `learning-lab/cycle-count/` · **Rubric:** `curriculum/review-rubric.md`

## Summary

| # | Category | Rating | Key evidence |
|---|---|---|---|
| 1 | Mathematical accuracy | PASS | The spec's A10 script gives 2093/0. An independent A7 comparison matched all 64 rows. All 32 number items in final rounds A–D match. All 24 practice sheets × 4 lessons were recomputed from their prompt text, with 0 problems. |
| 2 | Answer keys and checking | NEEDS REVISION | Correct rewritten exponential forms are marked wrong (R1). One spec trap isn't built as written (R2). Everything else holds: one right option each, no trap equals an answer, 49/50 is accepted, no hint leaks, and solutions appear only after two tries. |
| 3 | Instructional quality | PASS | All four lessons follow the framework's sequence. Difficulty rises, and procedures are practised. Traps name their misconceptions. The final covers all four topics and passes at 10/12. Two nits (N2, N3). |
| 4 | Sport authenticity and honesty | PASS | The lab's facts match brief F1–F7, and the sources re-opened confirm them. All five disclaimers are visible. There is no riding, battery-care or setup advice. The e-bike battery scenario is new in used-concepts. |
| 5 | Curriculum alignment | PASS | All 13 Unit 8 skills are practised and tracked (83 kinds, each mapped to a skill). The course map lists Cycle Count against every skill. The standards are real and linked. |
| 6 | Functionality | PASS | Tests 50/0, check-site 555/555, and the 29 offline suites all exit 0. In the browser: each topic opens its own route, progress survives a reload, the final certifies at 10/12, and the card prints on one page. No page errors. |
| 7 | Accessibility | PASS | Everything works by keyboard: predictions, choices, the slider, the model switch and steppers. Every control is labelled, and focus shows a 3 px outline. Cues aren't colour-only (✓ plus words, dashes). Charts have descriptions and tables. Reduced motion and 390 px both hold. One nit (N4). |
| 8 | Student experience | PASS | The story is coherent (Jo's briefs, then the Battery Life Card), the instructions are clear, and the tone is encouraging ("Not quite. Have another go, or take a hint."). Nothing is a dead end. |

**Overall verdict: NEEDS REVISION.** The rubric's rule: no category fails, and one (answer keys) needs revision.

## Findings (most severe first)

| # | Severity | Category | Where | What's wrong | Concrete failing case | Suggested fix |
|---|---|---|---|---|---|---|
| R1 | important | 2 | `ge-rule`, `kc-ge-2`, `sg-write-geo`, `f-sg-write` (checked by `lesson-kit/expr.js` `equivalent`) | The spec says "any equivalent form", and the rubric requires equivalent forms to be accepted. The kit compares exact fractions at sample k values, and powers of 0.98 overflow its fractions by k = 11, so a correct rewritten form fails. | `ge-rule`: typing `735(0.98)^(k − 2)` (equal to 750(0.98)^(k − 1)) → marked wrong. `765.306122449(0.98)^k` → wrong (that one is a rounded constant, so wrong is defensible). | **Kit change, needs approval.** In `expr.js`, when exact evaluation overflows, fall back to a floating-point comparison with a relative tolerance of about 1e-9 at the same sample points. Or sample at small k (0–4) for these items. Add a kit test, and re-run every lab's suite, since all expression items share this checker. |
| R2 | important | 2 (spec) | spec A7 line 346 and A10 line 694; lab `logic/questions.js:153` | **Unrecorded deviation.** The spec's trap for `ar-two-terms-a1` is "624 → `diff-sign` → 'Going back to lap 1 adds energy.'" But 624 is a₂ (one step back, not two), so that feedback doesn't fit it. The lab instead uses 576 + 2(−48) = 480 for `diff-sign`, which does fit. The implementation report doesn't mention the change. | Typing **624** gets the generic "Not quite." Typing **480** gets "Going back to lap 1 adds energy." | **Owner decision.** Keep 480 → `diff-sign` (the right misconception) and add 624 with a step-count message, e.g. `two-term-gap`: "Lap 3 to lap 1 is two steps back, not one." Record it as a spec correction, either in an addendum or as a note in the approved spec. |
| N1 | nit | 2 | number inputs with units | "612.8 Wh" isn't read as a number, because the kit strips % and mm but not Wh/kWh. Units are shown beside every input, so students rarely type them. | `ge-1000`: "612.8 Wh" → not read. | Optional kit change: strip Wh, kWh and W from `parseNumber`. It could go with R1. |
| N2 | nit | 3 | Lesson 4 (`#sigma`) | **Unrecorded deviation.** A6 lists `sg-constant` 4th in guided practice; the lab places it in the prediction reveal with the property items. The order still rises in difficulty. | — | Accept and record it, or move it back to after `sg-count`. |
| N3 | nit | 3 / 8 | every lesson | Each mission's hook appears twice: in the shell header and in the first card. Halfturn and Wayfinder do the same. Already noted by the implementer. | — | Leave as is, or drop the first card's copy in a later kit-wide pass. |
| N4 | nit | 7 | the "Math Workbench" and "Worked example" disclosures (the shared `dream-line-project` styles, `.dl-wb summary`) | These disclosures have 32 px touch targets, under 44 px. This comes from the shared component, so it isn't new in this lab. The board's links are inline text (19 px), which WCAG 2.5.8 exempts. | At 390 px, `#lifetime` has 6 disclosures at 32 px. | A one-line change in the shared CSS (`min-height: 44px`), applied to every lab at once. It's a shared-component change, so it needs owner approval. |
| N5 | nit | 1 (spec) | spec A9 line 495 | A9 says no final number repeats a lesson answer. But round B's `f-ge-ratio` = 0.98 (= `ge-ratio`), and round A's 0.97 matches `ge-recursive-write`. The spec's own A10 check (line 836) leaves `f-ge-ratio` out, so this is a wording slip, not a bug. | — | Reword A9 to "no computed final value repeats a lesson answer (ratios excepted)". |

## Spec vs build

- **A1–A5 (metadata, objectives, prerequisites, context, model):** as specified. The model values (750 Wh, 45 Wh per lap, 150 Wh reserve, r = 0.98, the 600 Wh end of life, the linear 15 Wh/block comparison) are computed in `logic/model.js`.
- **A6 (four lessons):** each has a hook, objectives, workbench cards (simple and advanced), a locked prediction, a worked example, its tool, guided practice, a knowledge check, 24 practice sheets and a badge. Deviations:
  - N2: the position of `sg-constant`, unrecorded
  - the prediction reveals hide their dependent items until the student locks a prediction (recorded decision; it fits the framework)
- **A7 (question bank):** all 64 rows are present (63 marked, plus the unmarked `se-explain`). Levels, skills, prompts and answers match. Deviations:
  - R2: the `ar-two-terms-a1` trap, unrecorded
  - R1: equivalent exponential forms, recorded as a kit limit
  - the recorded decisions 3–7 (shared instructions for ag-\*, `kc-ge-3`'s prompt, derived short solutions, `p-ge-term`'s linear trap on 8 of 168 sheets, the "Σ (k = 1 to ∞)" wording)
- **A8 (misconceptions):** all 50 codes are present and named in feedback.
- **A9 (final and artifact):** 12 items, 3 per lesson, rounds A–D, pass at 10/12 first try. The Battery Life Card holds all five disclaimers and prints on one Letter page. (N5 is a spec wording slip.)
- **A10:** every value reproduced (below).
- **B1 (placement, hooks):** Cycle Count lists first on the four Unit 8 MTB topic pages, and under "practice the same skills" on the four Ski pages. The battery hooks replace the training-plan hooks (approved at Gate B).
- **B6 (disclaimers):** all five strings, word for word, on the opening and the card. Strings 1, 2 and 4 also sit beside their tools. check-site enforces this.
- **Recorded decisions 1–9** (implementation report §3): all checked, and each stays within the spec. I recommend accepting them.

## Evidence log

| Check | Command / method | Result |
|---|---|---|
| Spec A10 script | `node cc/cycle-count-keys.mjs <repo>` (scratchpad) | `Checks: 2093 passed, 0 failed.` |
| Independent A7 comparison | `node cc/review-a7.mjs <repo>`: parses the spec's A7 table and runs the kit's own checkers | 64 rows; missing 0, extra 0; level, skill and answer mismatches 0 (formatting only); trap mismatch: `ar-two-terms-a1` 624 → generic (R2); hint leaks 0; wrong values accepted 0; `49/50` accepted on `ge-ratio` and `kc-ge-1`; `81.7%` and `1,620` accepted, `612.8 Wh` not read (N1); rewritten exponential forms rejected (R1); `750*0.98^(k-1)`, `750(49/50)^(k - 1)`, `75000*0.98^(k-1)`, `k*45` and `40*k` handled as expected |
| Final rounds A–D | recomputed from the round table, compared with `finalRound()` | all 32 number items match the spec's answers and traps; wrong values rejected |
| Practice | 24 sheets × 4 lessons, recomputed from each prompt's text | 0 problems |
| Lab unit tests | `node scripts/test-cycle-count.mjs` | `50 passed, 0 failed.` |
| Site checks | `node scripts/check-site.mjs` | `555/555 checks passed.` |
| Offline suites | the 29 other `scripts/test-*.mjs`, excluding the 7 live-Supabase ones | all exit 0 |
| Implementer's browser run, re-run | `e2e/cc-build.mjs` (scratchpad) | `52 ok, 0 failed` |
| Reviewer's browser probe | `e2e/cc-review.mjs` (scratchpad) | `12 ok, 0 failed` (details below) |
| Sources | web fetch | all HTTP 200: Bosch PowerTube page (quote and footnotes 3/4), Bosch batteries list (250–800 Wh), O*NET 49-3091.00 ("Repair and service bicycles"; Bicycle Mechanic, Bicycle Service Technician), Common Core HSF-BF.A.2 and HSA-SSE.B.4 (verbatim) |

**What the reviewer's browser probe showed:**
- **Prediction, keyboard only:** reached by arrow keys, one Tab to "Lock in my prediction", then Enter. The reveal opens.
- **`ar-recursive` by keyboard:** "Right, first try." The options are spoken in words ("a sub n minus 1").
- **`ar-a10`:** "Get a hint", then "Hint 1: Use your rule with n = 10." There's no solution button after one wrong try, and "Show the solution" appears after the second.
- **Labels and tab order:** every visible input, button and radio has a name on all four lessons, and no control is removed from the tab order.
- **Charts:** `role=img`, with labels that state the values (e.g. "…linear model, after 10 blocks: 682.5 kWh. End of life after block 10.").
- **Fade slider by keyboard:** aria-valuetext reads "10 blocks, 1,000 cycles", and the tile shows 612.8 Wh.
- **Model switch by keyboard:** Enter or Space switches Geometric/Linear, and the chart label updates.
- **Reserve mark:** "✓ At or above the 150 Wh reserve.", a symbol plus words.
- **Focus:** a 3 px solid outline on keyboard focus (`.lsn :focus-visible`).
- **Under 44 px at 390 px:** only the shared disclosures (32 px, N4) and the inline links on the board. The checkbox's label is 44 px.
- **Ski Algebra 2 topic pages:** they link to `learning-lab/cycle-count/?from=ski%2F…#laps` and `#sigma`.
- **Board:** lists the Bosch, NREL, O*NET and Common Core references, each marked "opens in a new tab".
- **Screenshots looked at:** opening, board, each lesson, final, card (screen and print), report, zoomed Σ, 390 px laps and lifetime.

## Not verified

- **With a real screen reader:** the spoken text was checked as text only.
- **On a physical phone:** 390 px was emulated.
- **Live Supabase:** curriculum.sql, catalog.sql and rewards.sql haven't been re-run, and the live suites weren't run, per CLAUDE.md.
- **Bosch PDFs (F3–F5) and the NREL PDF (F6):** not re-read in this review. The Bosch site blocks curl (403), and the OSTI PDF returned 200 but wasn't read in full. The values match the brief's quotes.
- **Bosch and corestandards via curl:** bot blocks (403, 511). Both were confirmed via web fetch instead.

## Changes made during review

None.

## Fixes applied after review (2026-12-05)

The owner approved all four proposed fixes ("I approve all of them.").

| Finding | Fix | Files |
|---|---|---|
| R1 | **Kit change.** `equivalent()` now evaluates exactly but stops when a numerator or denominator would pass 2⁵³. That sample is then compared in floating point, to a relative 1e-9. The exact samples (k = 2, −5) still decide, so a rounded constant is still wrong. | `learning-lab/lesson-kit/expr.js` |
| R2 | 480 → `diff-sign` kept. 624 → `two-term-gap` ("Lap 3 to lap 1 is two steps back, not one.") added. Recorded in the spec's A7 row, its A10.1 script and a new A10.3 table. | `learning-lab/cycle-count/logic/questions.js`; the approved spec |
| N1 | **Kit change.** `parseNumber` strips "Wh" and "kWh", as it already does "%" and "mm". | `learning-lab/lesson-kit/validate.js` |
| N2 | `sg-constant`'s place is accepted as built, and recorded in the spec's A10.3. | the approved spec |
| N3 | The hook shown twice is left as is, matching Halfturn and Wayfinder (accepted). | — |
| N4 | **Shared-style change.** The disclosure headings (Math Workbench, For tutors, Worked example, Describe the chart) are now at least 44 px tall in every lab that uses them. | `learning-lab/dream-line-project/styles/dream-line.css` (`.dl-wb`, `.dl-tutor`); `learning-lab/lesson-kit/missions.css` (`.ms-explain`) |
| N5 | A9 now reads "No computed final value repeats a lesson answer", with ratios excepted. Recorded in A10.3. | the approved spec |
| — | The nine decisions within the spec (implementation report §3) are accepted. | — |

**New tests in `scripts/test-cycle-count.mjs`:**
- **R1, accepted:** `735(0.98)^(k − 2)`, `(750/0.98)(0.98)^k`, `784(0.98)^(k − 2)` and `73500·0.98^(k−2)`, plus the rewritten form of `f-sg-write` in all four rounds.
- **R1, still rejected:** `765.306122449(0.98)^k` (wrong); `735(0.98)^(k − 1)` (named as `index-shift`); `750(0.97)^(k − 1)` (wrong).
- **R2:** 480 → `diff-sign`; 624 → `two-term-gap`.
- **N1:** "612.8 Wh", "1,620 Wh" and "807.3 kWh" are read as numbers.

**Checks re-run after the fixes:**

| Check | Result |
|---|---|
| `node scripts/test-cycle-count.mjs` | `53 passed, 0 failed.` |
| The spec's A10.1 script (re-extracted from the corrected spec) | `Checks: 2095 passed, 0 failed.` |
| `node scripts/check-site.mjs` | `555/555 checks passed.` |
| All 29 other offline suites (the kit changed, so every lab was re-run) | all exit 0, same counts as before: berm 67/67, bike-park 66/66, carve 83/83, drawing-board 51/51, dream-line-goes-pro 86/86, dream-line-project 90/90, enduro-route 71/71, frame-the-line 96/96, halfturn 59/0, intro-to-physics 80/80, jump-lab 42/42, lift-line 54/54, map-the-line 82/82, newtons-laws 92/92, panel-point 64/64, project-evolve 46/46, pump-track-architect 36/36, pump-track-lab 48/48, race-day-workshop 92/92, race-intelligence 54/54, ride-systems 70/70, slope-lab 161/161, split-report 42/42, sports 53/0, suspension-systems 48/48, trail-dynamics 49/49, uplift 54/54, wayfinder 66/0, wrap-lab 43/43 |
| Browser walkthrough (`e2e/cc-build.mjs`) | `52 ok, 0 failed` |
| Reviewer's probe (`e2e/cc-review.mjs`) | `12 ok, 0 failed` |

**What the reviewer's probe showed after the fixes:**
- **In the browser:** 624 → "Lap 3 to lap 1 is two steps back, not one."; 480 → "Going back to lap 1 adds energy."
- **At 390 px:** no disclosure is under 44 px on any lesson. What remains under 44 px:
  - the "Ask my tutor" checkbox, whose label is the 44 px target
  - the board's inline text links, which WCAG 2.5.8 exempts

**Status after the fixes:** every finding is resolved or accepted. On re-rating, category 2 is PASS, so all eight categories are PASS. Gate C is the owner's sign-off.

## Gate C

**Signed off 2026-12-05** by the owner, in chat: "i sign off".
- **The fixes and kit changes:** approved earlier ("I approve all of them."). That covers the `expr.js` floating-point fallback, "Wh"/"kWh" in `validate.js`, and the 44 px disclosure headings.
- **The spec corrections in A10.3:** approved.
- **Cycle Count itself (Gate C):** signed off.

**Still to do:**
- Re-run `supabase/curriculum.sql`, `catalog.sql` and `rewards.sql` in the Supabase SQL Editor.
- Commit (nothing is staged or committed yet).
