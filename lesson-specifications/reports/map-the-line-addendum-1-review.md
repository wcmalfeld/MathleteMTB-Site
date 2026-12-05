---
slug: map-the-line-addendum-1
stage: review
verdict: pass (after fixes; originally needs-revision)
previous: lesson-specifications/reports/map-the-line-addendum-1-implementation.md
reviewed_on: 2026-12-05
---

# Review: Map the Line, addendum 1

**Spec:** `lesson-specifications/approved/algebra-1/map-the-line-addendum-1.md` · **Lab:** `learning-lab/slope-lab/` · **Rubric:** `curriculum/review-rubric.md`

**Independence.** The same assistant wrote this addendum, built it and is now reviewing it. To make up for that, the review:
- recomputes every value with scripts separate from the lab's tests
- compares every A7 field (level, prompt, hints, solution, option text, code and feedback) with the spec by script, which the build only did for the prompts
- adds browser probes for things the build's run didn't cover: reload persistence, hints and solutions, the plotter's feedback on the new plotting questions, partly finished old stages, the tutor panel, tutor settings, the final by keyboard, reduced motion, and a NaN/null scan of every page

The owner may want a second pair of eyes on the student-facing wording.

## Summary

| # | Category | Rating | Key evidence |
|---|---|---|---|
| 1 | Mathematical accuracy | PASS | A10 recomputed (`addendum-keys.mjs` 84/0): (200, −30), −1.5, 8%, 60, rates 3, 3, 3, 165, ratios 90, 95, 90, 230t, both practice sets' patterns and kinds, and `fd-graph` in all four rounds (the right line through every table point; each distractor misses one). Every question in every round re-checked (`mt-review.mjs` 1161/0). Prediction reveals are computed: 15 ÷ 300 = 0.05 (5%); run 10 → 1, 1 → 10, 0.1 → 100; +160, +220, +150, +260; 340 and 290. |
| 2 | Answer keys and checking | PASS | The A7 probe passed 273 checks: every listed form accepted (−3/2, −9/6, 8%, 230·t, −1 typed as "−1"), every trap rejected with its code (−0.67 → run-over-rise, 0.0167, 0.006, 1150t → k-value, …), random wrong values rejected, and exactly one right option per choice. In the browser, `kc-pl-2` with (300, 824) gave "right distance but the wrong elevation: read the vertical axis's own scale", and `kc-pl-1` with B swapped gave the swapped-coordinate message. Some hints and solutions differ in wording from A7 (N1). |
| 3 | Instructional quality | NEEDS REVISION | Every stage now runs objectives → activities (with a prediction) → knowledge check → practice → badge, with one question per objective. But Stage 2's new prediction can be answered by looking just below it, where the existing map-and-profile view already shows the finished profile (R1). |
| 4 | Sport authenticity and honesty | PASS | No new real-world claims. New scenarios are labelled "fictional" in their prompts, and the board's data and grade notes still show. One time-and-distance table isn't labelled (N2). |
| 5 | Curriculum alignment | PASS | 25 new kinds (135 → 160), all tracked to real skills, with ideas exactly as B4. Each stage's knowledge check covers every skill of its topic: 3/3, 3/3, 4/4, 3/3, 3/3, 3/3. `kc-tr-3` and `tx-kind` map to undefined slope. `curriculum.sql` has 160 kinds. Standards unchanged. |
| 6 | Functionality | PASS | Tests 78/78, check-site 540/540, slope-lab 161/161, all 29 offline suites pass. Browser: build run 38/0, this review's probes 23/0, no page errors. Reload keeps predictions, answers and the practice sheet. The final certifies at 13 of 16 on the first try, not at 12. No NaN, null or stray "undefined" on any page. |
| 7 | Accessibility | PASS | The objectives aside is labelled "Learning objectives". Choice questions, including `fd-graph`, work by arrow keys, Space and Enter. Plot questions take typed points. Each of `fd-graph`'s graphs has a text description ("Graph D: a straight line from (0, 900) to (400, 920)"), and the descriptions don't reveal the answer. The new parts add no animation. At 390 px there's no sideways scroll and every target is at least 44 px. |
| 8 | Student experience | PASS | The cards look like the rest of the lab: "Question n of N", an encouraging opening line, the "New table" and "New line" buttons. The badge note mentions the knowledge check. Returning students keep their badges and can still try the new questions. One nit on the practice grid (N3). |

**Overall verdict: NEEDS REVISION** (category 3, finding R1). One small, contained fix; everything else passes.

## Findings (most severe first)

| # | Severity | Category | Where | What's wrong | Concrete failing case | Suggested fix |
|---|---|---|---|---|---|---|
| R1 | important | Instructional quality | `map-the-line.js` `plotPage`, Activity 2 | The Stage 2 prediction asks whether the climb will *look* steep on axes of 100 m across and 5 m up. Directly below it, the existing "The same route, two views: map and profile" view shows the whole profile already drawn, before the student commits or plots. Before the addendum this view sat below `pl-profile`; now it sits below the prediction, so the predict-first step (framework §3 step 3) can be answered by scrolling down. | New student at `#plot`, 390 px: the prediction box, then the drawn profile with "(300, 1215)" marked, both visible before "Lock in my prediction" (screenshot `mtr-pred-390.png`). | Move the two-views sim (and the sections list above it) into the prediction's reveal, after `pl-profile`. The order stays as before for anyone who has predicted, and a tutor who turns predictions off sees it as now. Add a check that the sim isn't rendered before the prediction. |
| N1 | nit | Answer keys / instructional | `logic/questions.js` `kc-gr-2`, `kc-tr-1`, `kc-ld-2`, `kc-pf-2` | Four questions' hints or solutions differ in wording from A7. `kc-gr-2` and `kc-tr-1` were built with the lab's shared slope and classify helpers, so they got those helpers' generic hints. None is wrong. | `kc-gr-2` hint 3 and solution read "4 − −2" (spec: "4 − (−2)"). `kc-tr-1` hint 2 is the generic "Rising: positive. Falling: negative…" (spec: "The elevation stays at 640."), and its solution lacks "A flat, horizontal line." `kc-ld-2` "3, 3, 3" vs "3, 3 and 3". `kc-pf-2` "90/1, 190/2, 270/3 = 90, 95, 90" vs "90/1 = 90, 190/2 = 95, 270/3 = 90". | Pass the spec's hints and solutions to the helpers (they take `hint` / `solution` options), and add an A7 wording check to the suite. |
| N2 | nit | Sport authenticity | `kc-pf-2` | B6 says every new table is labelled "fictional", but `kc-pf-2`'s time-and-distance table isn't. The spec's own prompt omits the word too, so this isn't a build deviation. (`kc-ld-2` is a bare x and y table, so it needs no label.) | Prompt: "Time (min) and distance (m): (0, 0), (1, 90), …" | "A fictional rider's time (min) and distance (m): …" |
| N3 | nit | Student experience | the map grid (`MAP`) in `ox-plot` and `kc-pl-1` | The map grid's faint, unlabelled feature dots and contours stay behind abstract tables. In "More tables" a student could take a dot for a plotted point. The spec chose the map grid, and the art predates the addendum. | Stage 2 practice, Table 1: faint dots near (−5, 4.5), (−4, 3.5) and (0.5, 4.5), none of them in the table (screenshot `mtr-p6-390.png`). | Optionally, an opt-in setting on the grid that hides the feature dots (like `noLabels`) for `ox-plot`. Or leave it. |
| P1 | pre-existing | Student experience | `lesson-kit/missions.js` line 299 (shared by every lab) | The final's score line says "right first try with no hints", but the kit's first-try rule and this lab's hook both allow hints. The build report flagged it. | The final's score line: "11 right first try with no hints · pass mark 13 of 16 right on the first try". | Kit wording, for every lab: "right on the first try". Out of scope for this addendum. |

## Spec vs build

| Spec section | Built | Deviation |
|---|---|---|
| A2 objectives | All 19, word for word, after the hook and before Activity 1 | none |
| A6 predictions | All five, in the stated places, with the spec's prompts, options and computed reveals. Stored as `pred:` data, not answers. | R1: Stage 2's answer is visible below it |
| A6 order and card text | objectives → activities → `mt-<stage>-kc` → practice; "Knowledge check · Check your understanding" with the spec's line; "Question n of N" | none |
| A7 knowledge checks | All 19 prompts, levels, answers, forms, traps and codes as specified | N1 (wording of four hints or solutions) |
| A7 new practice | Six sheets each, computed answers, "New table" and "New line" | `ox-plot`'s prompt lists the points (recorded in the build report) |
| A7 final | `fd-graph` and `fd-mean` with the spec's prompts, distractors, codes and first two hints; rotated by round | none |
| A9 | 16 questions, pass at 13 on the first attempt | none |
| B2 reuse | `predict()`, `plotPoints`, `ask()`, the `four`-style figure; `labPractice` stands in for the kit's box, as B2 allows. No kit change. | none |
| B4 | 160 kinds; ideas as listed; regex extended; `rewards.sql` row, `update` and the narrowed difficulty rule | none |
| B5 | Text descriptions, keyboard use, 390 px | none (the four graphs are one per row on phones, an addition) |
| B6 | Board notes still shown; new prompts say "fictional" | N2 (spec's own omission) |
| B7 / option (a) | `LAB.migrate` + `kept`; returning, new and partly finished students covered by tests and browser runs | none |

## Evidence log

```
node scripts/test-map-the-line.mjs → 78/78 checks passed.
node scripts/check-site.mjs        → 540/540 checks passed.
  PASS  Map the Line question kinds are registered in supabase/curriculum.sql (160)  (lab: 160 | sql: 160)
  PASS  Every Map the Line stage opens with its objectives and has a knowledge check before its independent practice (spec addendum 1)
  PASS  Each Unit 3 topic page opens Map the Line at its own stage
node scripts/test-slope-lab.mjs    → 161/161 passed
Offline suites (all 29, live-Supabase suites not run) → none failed
addendum-keys.mjs (A10)            → 84 passed, 0 failed
mt-review.mjs (every question, every set and round) → 1161 passed, 0 failed
a7-probe.mjs (A7 field by field)   → 273 passed, 15 differences: 7 are N1's wording;
  4 are the probe's own matching (curly vs straight quotes, shortened option text in the spec, trap order);
  2 are N2 (kc-pf-2 unlabelled; kc-ld-2 exempt); 2 are coincidental numbers (450 and 190 in unrelated questions)
Skill coverage per stage → scout 3/3, plot 3/3, grade 4/4, terrain 3/3, data 3/3, flow 3/3; 25 new kinds, all tracked

Browser, reviewer probes (e2e/mta-review.mjs) → 23 ok, 0 failed, no page errors:
  Stage 2 reveal: "…the slope is 15 ÷ 300 = 0.05 (5%). How steep a line looks depends on the scales…"
  prediction stored as data pred:scale-look, not as an answer; after a reload it stays locked and pl-profile is there
  kc-pl-2 (300, 824) → "A point is at the right distance but the wrong elevation: read the vertical axis's own scale. 3 of 4 placed correctly."
  kc-pl-1 B as (1, 4) → "At least one point has x and y swapped…"
  kc-ld-1: hints 1–3 in order, "Show the solution" offered, 120 → "120 m is over 2 minutes: ÷ 2.", solution "120 ÷ 2 = 60 m per minute…";
    record: 1 attempt, 3 hints, revealed, code constant-rate
  Stage 4 "New line" → Line 2, kept after a reload; tx-kind shows its line (svg)
  partly finished: scout list without its practice → not kept; plot and terrain → kept; finishing scout's old practice later doesn't change the record
  tutor panel (board): six "Knowledge check" links plus "More tables" and "More lines"; the Stage 4 link lands on the card
  tutor turns predictions off → pl-profile available at once
  final: fd-graph by arrow keys, Space, Enter → Right; four descriptions, none revealing the answer
  reduced motion: no animation on the new elements; 390 px Stage 2: no sideways scroll, targets ≥ 44 px
Page scan (e2e/mtr-scan.mjs), new student and everything finished: no NaN, null or [object Object]; "undefined" only as the math word
Build's run re-checked: mt-addendum.mjs 38 ok, 0 failed (run during the build, code unchanged since)
```

Screenshots looked at: the Stage 2 prediction at 390 px (R1), the Stage 2 practice at 390 px (N3), the `kc-pl` plots. From the build: `fd-graph` at desktop and 390 px, the Stage 3 knowledge check at 390 px, and Stage 1's objectives.

## Not verified

- **Signed-in progress:** the live-Supabase suites weren't run. The badge-keeping record is per device, as in Units 1 and 2.
- **SQL:** `rewards.sql`'s new `update` was read and its text checked by the suite, but not run against a database.
- **Real devices:** no real phone or screen reader was used.

## Changes made during review

None.

## Fixes applied after review (2026-12-05)

The owner approved all four in chat: "I approve all." P1, the shared kit's score line, was outside the addendum and wasn't changed.

| # | What changed | Where |
|---|---|---|
| R1 | The "same route, two views" map and profile, and the sections list above it, moved inside the Stage 2 prediction's reveal, after `pl-profile`. Before predicting, a student sees neither the profile question nor the drawn profile. If a tutor turns predictions off, the reveal shows straight away, as before. | `map-the-line.js` `plotPage` |
| N1 | `kc-gr-2` and `kc-tr-1` take the spec's hints and solutions, with the numbers computed ("Run: 4 − (−2).", "m = (−2 − 7) ÷ (4 − (−2)) = −9 ÷ 6 = −1.5."; "The elevation stays at 640.", "…A flat, horizontal line."). The `kc-ld-2` solution reads "Rates 3, 3 and 3", and the `kc-pf-2` solution reads "90/1 = 90, 190/2 = 95, 270/3 = 90". | `logic/questions.js` |
| N2 | `kc-pf-2` now reads "A fictional rider's time (min) and distance (m): …" | `logic/questions.js` |
| N3 | `ox-plot` uses `grid.plain`, a new opt-in setting in the shared `plotPoints` that keeps the grid but leaves out the map art. `kc-pl-1`, which is about signposts on the map, keeps the map. Frame the Line and Uplift are unchanged. | `components/labs.js`, `logic/questions.js` |
| | Four checks added to the suite (R1 order in the source, N1 wording, N2 label, N3 plain grid), and `main.js?v=7` | `scripts/test-map-the-line.mjs`, `index.html` |

### Checks after the fixes

```
node scripts/test-map-the-line.mjs → 82/82 checks passed.
node scripts/check-site.mjs        → 540/540 checks passed.
node scripts/build-classes.mjs     → curriculum.sql unchanged by these fixes (still +100 lines from the build)
Offline suites (all 29)            → none failed (frame-the-line 59/59, uplift 54/54, which share plotPoints)
addendum-keys.mjs                  → 84 passed, 0 failed
mt-review.mjs                      → 1161 passed, 0 failed
a7-probe.mjs                       → 279 passed, 9 differences, all expected; the N1 differences are gone.
  5 are the probe's own matching: kc-tr-2's three options, which the spec quotes shortened; kc-tr-3's quote style; kc-gr-2's trap order.
  1 is kc-pf-2's prompt, which now begins "A fictional rider's…" (approved N2).
  1 is kc-ld-2, a bare x and y table that needs no label.
  2 are coincidental numbers (450 and 190 in unrelated questions).
Browser:
  mta-review.mjs (with new R1 and N3 probes) → 26 ok, 0 failed
    R1: before predicting, Activity 2 has no route views and no profile question;
        after, pl-profile and then the two views appear inside the reveal
    N3: the More tables grid has no map art (fewer SVG elements than kc-pl-1's map); screenshot shows a plain grid
  mt-addendum.mjs → 38 ok, 0 failed
  mt-fixes.mjs    → 24 ok, 0 failed
  mt-review.mjs   → 19 ok, 1 "failed" (the original M1 bug probe, which no longer reproduces, as before)
  mtr-scan.mjs    → no NaN, null or stray "undefined" on any page; 0 page errors
```

With R1 fixed, every category now meets its criteria. On re-check, category 3 (Instructional quality) is **PASS**, so the overall verdict is **PASS**.

## Gate C

**Signed off by the owner on 2026-12-05** ("yes, i sign off"), in answer to "Will you sign off Map the Line addendum 1?". This covers addendum 1 and its review fixes (R1, N1–N3).

**Still open:**
- **Gate C for Map the Line as a whole**, from `map-the-line-review.md`: not yet confirmed by the owner.
- **The SQL re-runs:** `supabase/curriculum.sql` (25 new questions) and `supabase/rewards.sql` (the final's 16 questions).
- **P1:** the kit's "with no hints" score line.
