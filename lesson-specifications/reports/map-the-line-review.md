---
slug: map-the-line
stage: review
verdict: pass (after fixes and addendum 1; originally needs-revision)
previous: none (built before the current workflow; no implementation report)
reviewed_on: 2026-12-05
---

# Review: Map the Line

**Spec:** `lesson-specifications/approved/algebra-1/linearRelationships.md` · **Lab:** `learning-lab/slope-lab/` (id `slope-lab`) · **Rubric:** `curriculum/review-rubric.md`

**Built before the current workflow.** Map the Line has no implementation report and no research brief. This review checks it against:
- its original spec
- `docs/MAP-THE-LINE.md`
- today's rubric and teaching framework

This is the same approach the owner agreed for The Dream Line Goes Pro under the Algebra 1 improvement plan.

**Independence.** The reviewer is the same assistant that has maintained the site, so the review isn't fully independent. To make up for that, every value was recomputed by a separate script (`mt/mt-review.mjs`, scratchpad) and every check was re-run, rather than taken from the docs.

## Summary

| # | Category | Rating | Key evidence |
|---|---|---|---|
| 1 | Mathematical accuracy | PASS | All of spec §30 was recomputed by plain arithmetic, along with every stage answer, all 24 practice sheets (4 sets × 6) and all 4 final rounds: 960 checks, 0 failures. Slopes stay exact fractions, so a vertical line is "undefined", never Infinity. No spec corrections were needed. |
| 2 | Answer keys and checking | NEEDS REVISION | Every question accepts its answer and the equivalent forms (`1/20`, `5%`, `0.05x + 1200`, `240*t`, `−3/40`), and every trap returns its own code. But 5 of the final's 14 answers are identical in all 4 rounds, in the same option position (M2). About 15 answers are typed-in numbers rather than read from the lab's data (M8), and 10 number or expression questions have no traps (M9). |
| 3 | Instructional quality | NEEDS REVISION | No stage opens with objectives, and none has a knowledge check. Stages 2 and 4 have no independent practice. Only Stage 3 has a predict-first step (framework §3) (M3). |
| 4 | Sport authenticity and honesty | PASS | The fictional-data, illustrative-coordinates and classroom-grade notes are where students see them (Stage 1 Activity 1, Stage 2 Activity 2, Stage 3 Activity 6, Stage 4 Activity 4, Stage 6 Activity 6, the board and the Ride Data Report), and check-site enforces them. The only real-world statements are definitions (grade as rise over horizontal run; 5% ≈ 2.9°), and they're correct. Undefined slope is never presented as a rideable trail. |
| 5 | Curriculum alignment | PASS | All 135 question kinds map to skills, with none unmapped. Every one of the unit's 19 skills is tracked. Each of the 6 topic pages opens its own stage (`#scout`, `#plot`, `#grade`, `#terrain`, `#data`, `#flow`). The original 32-question bank keeps its finer mapping into Units 3 and 4. |
| 6 | Functionality | NEEDS REVISION | Tests 44/44 (plus the original bank's 161/161), check-site 539/539, all offline suites pass, and the browser run had no page errors. But the final certifies a student who got every answer right only on a retry: "14 of 14 answered · 0 right first try" sits under **Certified ride analyst** (M1). |
| 7 | Accessibility | NEEDS REVISION | In every plotting question, "Check my points" and "Get a hint" drop keyboard focus to the top of the page (M4). Stage 6 and the Ride Data Report scroll sideways at 390 px (M5). Some buttons are 34–36 px high (M6), and profile labels overlap at phone width (M7). Typing is a full keyboard alternative to clicking the grid, and reduced motion is respected. |
| 8 | Student experience | PASS | The ride-analyst story holds from map to report. Feedback names the mistake ("At least one point has x and y swapped…", "A point is at the right distance but the wrong elevation: read the vertical axis's own scale."). The Ride Data Report fills in from the student's round, and the tone is encouraging. |

**Overall verdict: NEEDS REVISION.** Four categories need revision, and none fail.

## Findings (most severe first)

| # | Severity | Category | Where | What's wrong | Concrete failing case | Suggested fix |
|---|---|---|---|---|---|---|
| M1 | important | Functionality / assessment | `map-the-line.js:246` (`LAB.final`), `logic/questions.js:380` | The final counts answers that are right only after retries. Combined with M2, the choice questions can be guessed through. The spec (§16) asks for "first-attempt accuracy" and says "independent problem-solving should be rewarded". | A student answers all 14 wrong, then right: certified. The page shows "14 / 14 · 0 right first try with no hints" under **Certified ride analyst**. | Set `firstTry: true`, as Dream Line Project F1 and Goes Pro G1 did. Update `notYet`, the `PASS_MARK` comment, the hook and the docs. |
| M2 | important | Answer keys | `logic/questions.js:361–411` (`FINAL_SETS`, `fd-lin`, `clsQ`, `fc-und`) | Five final answers are the same in every round, in the same position (the options keep their order): `fd-lin` is always "Not linear" (2/2); `fe-speed`, `fe-grade` and `fe-pump` are always proportional, linear and not linear, in options 1, 2 and 3; `fc-und` is always "Undefined" (4/4). A student who fails round 1 can learn the positions. | Rounds 1–4: `fd-lin` option 2 of 2 every time, and `fe-*` options 1, 2 and 3 every time. | Vary the data across rounds, so that `fd-lin` is linear in two rounds and the three datasets come in a different order each round (for example, label them Dataset A, B and C and shuffle). Shuffle the options by round. Keep `fc-und` but mix it with a non-vertical case in some rounds (for example, "What kind of slope?" for a flat or vertical line). |
| M3 | important | Instructional quality | every stage page (`map-the-line.js` page functions) | Framework §3 asks every mission to open with its objectives, include a predict-first step, and have a 3–5 question knowledge check before independent practice with new numbers. Map the Line predates the framework. No stage has objectives or a knowledge check; Stage 2 (Plot Your Line) and Stage 4 (Read the Terrain) have no independent practice; only Stage 3 has a prediction. | Every stage: no "In this stage you will", and no knowledge-check card. `#plot` and `#terrain`: no "New …" practice sheet. | A spec addendum, as for both Dream Line labs. It would add objectives and a knowledge check to all six stages, generated practice for Stages 2 and 4, and a prediction in the stages without one. It also needs the owner's decision on badges students have already earned (both Dream Line labs chose option (a): keep them, through `migrate`/`kept`). |
| M4 | important | Accessibility | `components/labs.js:22–75` (`plotPoints`: `draw()` rebuilds the action buttons) | Pressing "Check my points" or "Get a hint" by keyboard rebuilds the buttons, and focus drops to `<body>`. A keyboard user has to tab back from the top of the page every time. This affects 5 plotting questions, including 2 in the final. | `pl-route`: focus "Check my points", press Enter → `document.activeElement` is BODY. Same after "Get a hint" on `pl-profile`. | Restore focus after `draw()`: to the same button if it still exists, otherwise to the feedback. Goes Pro's `keepFocus` helper (G4) does exactly this. |
| M5 | important | Accessibility | `styles/map-the-line.css:58` (`.mt-two`); `components/labs.js:214` (`propCompare`); `map-the-line.js:183` (report) | At 390 px the single-column `.mt-two` grid sizes to its SVGs, which are wider than the screen, so the page scrolls sideways. | `#flow` scrolls 6 px sideways (the "Linear vs proportional" graphs); `#extension` scrolls 7 px (the park map, where the "Finish" label sits beyond the edge). | Give `.mt-two` `grid-template-columns: minmax(0, 1fr)` at every width, and let the map's edge labels anchor inward. |
| M6 | nit | Accessibility | `styles/map-the-line.css:76` (`.mt-btn-sm`); kit `segs` (workbench Simple/Advanced, original-bank level tabs) | Feature buttons are 34 px high and the toggles are 36 px. That passes WCAG 2.2 AA (24 px) but is below the 44 px the site uses elsewhere (Unit 1 F6, Unit 2 G7). | Stage 1 at 390 px: "Main trailhead" 34 px; "Simple" and "Advanced" 36 px; "Foundations (8)" 36 px. | Extend the F6/G7 rule to `.mtl` (`.ls-seg` and `.mt-btn-sm`, min 44 × 44 px). |
| M7 | nit | Student experience | `components/figures.js` (profile point labels) | At 390 px the point labels on the plotted elevation profile overlap and clip. | `pl-profile` when finished at 390 px: "Highest point" and "Flat section end" print over each other ("HighesFlatiend"), "Finish" shows as "F", and the y-axis "1200" is clipped. | Hide the point names below a width, or stagger and abbreviate them. The table and list beside the graph already give the values. |
| M8 | nit | Answer keys | `logic/questions.js` (`pl-r200`, `pl-flat`, `pl-desc`, `pl-finish`, `gr-rr`, `ld-plus`, `pf-180-vals`, `pf-table-k`, `pf-speeds`, and the expression answers `240t`, `150t`, `180t`, `210t`, `1200 + 0.05x`) | About 15 answers are typed in rather than read from `data.js` or `linear.js` (CLAUDE.md: "Answers are computed, never typed in"). All are correct today (recomputed), but editing a dataset wouldn't update them. | Changing `PROFILE[2]` to (200, 1211) would leave `pl-r200` marking 1210 right. | Derive them from the data (for example `PROFILE.find(p => p[0] === 200)[1]`, `RIDERS.A`, `lineOf(PATTERN_A)`), and have the tests compare them with the data. |
| M9 | nit | Answer keys | `pl-desc`, `tr-zero-m`, `pf-180`, `pf-table-eq`; practice `lx-rate` and `px-k`; final `fb-high`, `fc-zero`, `fd-rate` and `fd-eq` | These have no traps, so a wrong answer gets only the generic message and no misconception is recorded. The spec's §31 "pixel distances" misconception is listed (`pixel-distance`) but no question can detect it. | `lx-rate` on dataset 1 (0 → 50, 1 → 80): answering 80 (reading y instead of the change) → generic "not quite". `fd-eq` round 1: `0.05x` (dropping the start) → no `linear-proportional` code, although `ld-eq` has that trap. | Add computed traps: swapped x and y, run over rise, Δy without dividing, and a dropped intercept on `fd-eq`, as `ld-eq` already has. Either remove `pixel-distance` from the list or note that snapping to the grid makes it impossible. |
| M10 | nit | Spec | spec §13 Task 4 | The spec asks the final to "match tables to graphs" and "explain the meaning of slope and intercept". The final has no table-to-graph question, and the slope and intercept meaning is written into the Ride Data Report automatically rather than by the student. Stage 5 (`ld-g2t`, `ld-e2w`) covers both. | Final rounds 1–4: Task 4 is `fd-lin`, `fd-rate` and `fd-eq` only. | Either add a short choice question to Task 4 (which graph matches the climb's table, or what the 900 in y = 900 + 0.05x means), or record the deviation in the spec with owner approval. If it goes into the addendum (M3), keep the pass mark at about 80%. |

## Spec vs build

| Spec section | Built | Deviation |
|---|---|---|
| §2 Extend the Slope Lab | Same address, id `slope-lab`, original 32 questions and checker kept (optional bank in Stage 3, transfer challenge in Stage 5), upper-case answers migrated | none |
| §4–6 Opening, three visual environments | Opening screen; mountain map, trail profile (linked map and profile view), ride data dashboard | none |
| Stage 1 (Activities 1–5) | Map explorer, quadrants, axis points, GPS finder, 20 m/5 m scales, placement challenge, practice | none |
| Stage 2 (Activities 1–5) | GPS plotting, elevation profile on different scales, linked views, reading the graph, patterns, missing waypoint | No independent practice (M3) |
| Stage 3 (Activities 1–6) | Rise and run, slope, grade, downhill, rise-over-run visualizer with a prediction, slope from four representations, connector, run vs along-trail distance, practice, original bank | Prediction asked as "run doubles from 200 to 400 m" (a clarification recorded in the docs) |
| Stage 4 (Activities 1–6) | Positive, negative, zero, undefined; classify; negative slope ≠ negative elevation; written explanation with sample | No independent practice (M3) |
| Stage 5 (Activities 1–5) | Constant rate, first differences, four tables plus an unequally spaced one, words/tables/graphs/equations both ways, profile designer, practice, transfer challenge | none |
| Stage 6 (Activities 1–6) | Dashboard, d = 240t, k and units, origin check, linear vs proportional, d = 180t, k from a table, riders A, B and C, practice | none |
| §13 Final (Tasks 1–5) and Ride Data Report | 14 questions over 5 tasks, 4 rounds, pass 11; report with map, table, profile, slopes, linear relationships, k and the student's interpretation | Retries count (M1); constant answers (M2); Task 4 lacks table-to-graph and the student's own slope/intercept explanation (M10) |
| §14 Guided learning sequence | Situation, workbench, worked examples, interactives, guided questions, practice, feedback | Practice missing in Stages 2 and 4 (M3) |
| §16 Challenge mode: first-attempt accuracy | The report shows first-try and independent counts | The final doesn't use them (M1) |
| §17–19 Workbench, hints, Tutor Mode | Shared Algebra 1 workbench (simple/advanced), three progressive hints everywhere, shared tutor panel | none |
| §20 Session summary | Accuracy by topic, independent vs helped, misconceptions, badges, original-bank count | none |
| §30–31 Numerical and misconception tests | All §30 values tested (and recomputed here) | `pixel-distance` never detectable (M9) |
| §34 Course integration | All six topic pages open their own stage | none |
| §36 Non-goals | No location data; fictional, labelled data; grade note; undefined ≠ rideable | none |
| Framework §3 (newer than the spec) | — | No objectives, no knowledge check, prediction only in Stage 3 (M3) |

## Evidence log

```
node scripts/test-map-the-line.mjs → 44/44 checks passed.
node scripts/test-slope-lab.mjs    → 161/161 passed
node scripts/check-site.mjs        → 539/539 checks passed.
Offline suites: berm-lab 67/67 · bike-park-blueprint-lab 66/66 · carve-lab 83/83 · drawing-board 51/51 ·
  dream-line-goes-pro 86/86 · dream-line-project 90/90 · enduro-route-lab 71/71 · frame-the-line 59/59 ·
  halfturn 59/0 · intro-to-physics 80/80 · jump-lab 42/42 · lift-line 54/54 · map-the-line 44/44 ·
  newtons-laws 92/92 · panel-point 64/64 · project-evolve 46/46 · pump-track-architect 36/36 ·
  pump-track-lab 48/48 · race-day-workshop 92/92 · race-intelligence-lab 54/54 · ride-systems-lab 70/70 ·
  slope-lab 161/161 · split-report 42/42 · sports 53/0 · suspension-systems-lab 48/48 ·
  trail-dynamics-lab 49/49 · uplift 54/54 · wayfinder 66/0 · wrap-lab 43/43
  (the live-Supabase suites weren't run)

Reviewer's recompute and checker probe (scratchpad mt/mt-review.mjs) → 960 passed, 0 failed
  §30: quadrants I, II, III, IV, origin; (60, 10); profile (0, 1200) … (600, 1205); ±0.05 / ±5%; flat 0; vertical undefined;
       1200…1215 linear, 1200/1205/1211/1215 nonlinear, 0…960 linear and proportional, pump track nonlinear;
       d = 240t (k 240, through the origin); e = 1200 + 0.05x (m 0.05, b 1200, not proportional)
  stage values by hand: 1210, 300, 400, 1205, 1192, 2, 0.05, 3/4, 5%, 5%, 10%, ±0.05, 0, 5, 0.05, 240, 210; √(240² + 12²) ≈ 240.3
  slope practice 2, −2, 0.05, 0, 2/3, −0.15 · linear practice lin 30 | lin −0.05 | not | lin 0.08 | not | lin 180 ·
  proportional practice prop, linear, prop, not, prop, linear
  final r1–r4: m+ 0.05/0.06/0.06/0.08, m− −0.075/−0.12/−0.08/−0.12, rate 0.05/0.06/0.06/0.08, high 920/1512/630/2016
  every choice question has one right option and coded distractors; every number, field and expression trap returns its code
  equivalent forms accepted: 1/20, 5%, 3/4, −0.05 (Unicode minus), −3/40, 0.05x + 1200, 1200 + x/20, 240*t
  final answer positions r1–r4: fd-lin 2/2 ×4 · fe-speed 1/3 ×4 · fe-grade 2/3 ×4 · fe-pump 3/3 ×4 · fc-und 4/4 ×4 (M2)
  no traps: pl-desc, tr-zero-m, pf-180, pf-table-eq, lx-rate, px-k, fb-high, fc-zero, fd-rate, fd-eq (M9)
Curriculum: 135 kinds, none unmapped; all 19 Unit 3 skills tracked; six topic pages → #scout #plot #grade #terrain #data #flow
Links: OpenStax 200. Common Core pages return 511 to automated requests (bot protection); the codes 5.G.A, 7.RP.A.2,
  8.EE.B and HSF-IF.B.6 are the standard ones for these topics.

Browser (headless Chrome, scratchpad e2e/mt-review.mjs and mt-overflow.mjs), no page errors or failed requests:
  structure: no stage has objectives or a knowledge check; a prediction only in #grade; no practice sheet in #plot or #terrain
  sc-jump "Quadrant II" → "Quadrant II has x negative and y positive."; then right, recorded 2 attempts [quadrant-signs]; reload → "You've already got this one."
  sc-wash "Quadrant IV" → "A point on an axis isn't in any quadrant."  sc-scale 3, 2 → "3 is the number of intervals. Each is 20 m: 3 × 20."
  pl-route with (3, 2) for (2, 3) → "At least one point has x and y swapped…", "4 of 5 placed correctly", code swap-xy; corrected → right
  focus after "Check my points" by keyboard: BODY; after "Get a hint": BODY (M4)
  pl-profile with (600, 1200) → "A point is at the right distance but the wrong elevation: read the vertical axis's own scale."
  gr-m 20 → run-over-rise message; 5 → grade-for-slope message; 1/20 → "Right."
  final: 14 wrong then right → "Round 1 · 14 of 14 answered · 0 right first try with no hints" and CERTIFIED RIDE ANALYST (M1)
  Ride Data Report: climb m = 0.05 (5%), descent −0.075 (−7.5%), flat 0, vertical undefined, y = 900 + 0.05x, k = 220; no NaN or null
  session report: by-topic table, "14 of 14, 0 independent", badges, original-bank count
  390 px: no sideways scroll on scout, plot, grade, terrain, data or final; flow +6 px, extension +7 px (M5);
    buttons 34–36 px (M6); profile labels overlap (M7)
  prefers-reduced-motion: no running animations
```

Screenshots looked at: the opening, the board, all six stages (desktop), the final after retries, the Ride Data Report, and the elevation profile at 390 px. They're in the scratchpad, `shots/mt/`.

## Not verified

- **Signed-in progress:** the live-Supabase suites weren't run, so signed-in progress and server-side answer history weren't checked.
- **Real devices:** no real phone or screen reader was used.
- **Tutor mode:** not walked through in this review. It's the shared Algebra 1 panel, which was exercised in the Goes Pro reviews.
- **Migration from the old Slope Lab:** the upper-case-to-lower-case migration wasn't re-run in the browser. The lab's tests cover it.
- **Common Core links:** the pages refuse automated requests, so they weren't opened.

## Changes made during review

None.

## Fixes applied after review (2026-12-05)

The owner approved all findings in chat: "I approve M1–M10 and write the M3 addendum with option (a)". M3 and M10 change what the lab teaches and assesses, so they go through a spec addendum: `lesson-specifications/drafts/map-the-line-addendum-1.md`, which is waiting for Gate B. The other eight are build fixes, applied as follows:

| # | What changed | Where |
|---|---|---|
| M1 | The final counts only answers right on the first attempt (hints are fine): `firstTry: true`. The hook and the "not yet" message say so. | `map-the-line.js` (`LAB.final`), `logic/questions.js` (`PASS_MARK` comment) |
| M2 | Task 4's ride table is linear in rounds 2 and 4, with a computed solution. Task 5's datasets are labelled only by letter and axes, in a different order each round, with options rotated by round. Task 3 asks which of a vertical and a horizontal line (P and Q, alternating) is undefined. Right-answer positions over rounds 1–4: `fd-lin` 2, 1, 2, 1; `fe-speed` 3, 2, 1, 3; `fe-grade` 1, 3, 2, 1; `fe-pump` 2, 1, 3, 2; `fc-und` 1, 2, 1, 2. | `logic/questions.js` (`FINAL_SETS`, `TASK5_ORDER`, `finalSet`, `finalQuestions`), `map-the-line.js` (Task 5 order) |
| M4 | `plotPoints` keeps focus across redraws (the Goes Pro `keepFocus` pattern): on the same button, or on the feedback when the button goes away. | `components/labs.js` |
| M5 | Figures lose the browser's 40 px side margins (the real cause of the sideways scroll), `.mt-two` is one shrinkable column on phones, and map labels near the right edge read leftward. | `styles/map-the-line.css`, `components/figures.js` |
| M6 | `.mt-btn-sm` and `.ls-seg` are at least 44 × 44 px. | `styles/map-the-line.css` |
| M7 | The two plotted elevation profiles don't print point names on the graph (opt-in `grid.noLabels`, so Frame the Line and Uplift are unchanged), and the y-axis numbers sit further from the axis. | `components/labs.js`, `components/figures.js`, `logic/questions.js` |
| M8 | The remaining typed-in answers are read from the data or computed: the profile readings, rise and run, the first difference, every `d = kt` and `y = b + mx` answer, k from the table, riders' speeds, and d = 180t's values. | `logic/questions.js` |
| M9 | Traps on every typed-number and expression question (practice rates, `fb-high`, `fc-zero`, `fd-rate`, `fd-eq`, `pl-desc`, `tr-zero-m`, `pf-180`, `pf-table-eq`). The unused `pixel-distance` code is removed, with a note on why. | `logic/questions.js` |

`index.html` loads `map-the-line.css?v=2` and `main.js?v=5`. `docs/MAP-THE-LINE.md` has a "Review fixes" section. The lab's tests gained 13 checks, one per fix, for 57 in all.

### Checks after the fixes

```
node scripts/test-map-the-line.mjs → 57/57 checks passed.
node scripts/test-slope-lab.mjs    → 161/161 passed
node scripts/check-site.mjs        → 539/539 checks passed.
node scripts/build-classes.mjs     → no change to classes/ or supabase/ (no new question kinds), so no SQL to re-run for these fixes
Offline suites: berm-lab 67/67 · bike-park-blueprint-lab 66/66 · carve-lab 83/83 · drawing-board 51/51 ·
  dream-line-goes-pro 86/86 · dream-line-project 90/90 · enduro-route-lab 71/71 · frame-the-line 59/59 ·
  halfturn 59/0 · intro-to-physics 80/80 · jump-lab 42/42 · lift-line 54/54 · map-the-line 57/57 ·
  newtons-laws 92/92 · panel-point 64/64 · project-evolve 46/46 · pump-track-architect 36/36 ·
  pump-track-lab 48/48 · race-day-workshop 92/92 · race-intelligence-lab 54/54 · ride-systems-lab 70/70 ·
  slope-lab 161/161 · split-report 42/42 · sports 53/0 · suspension-systems-lab 48/48 ·
  trail-dynamics-lab 49/49 · uplift 54/54 · wayfinder 66/0 · wrap-lab 43/43
Reviewer's probe (mt/mt-review.mjs, updated for the new Task 3 and 4) → 1034 passed, 0 failed; no number or expression question without traps

Browser (e2e/mt-fixes.mjs) → 24 ok, 0 failed, no page errors:
  M4: "Check my points" (wrong) keeps focus; "Get a hint" → focus on "Next hint (2 left)"; "Remove" → focus on the next Remove;
      a right check → focus on the feedback
  M7: the plotted profile has no point labels; the GPS map keeps its 5 feature names
  M1: 14 right only on a retry → "0 of 14 right on the first try this round (the pass mark is 11)…", not certified;
      11 of 14 right first time in round 2 → CERTIFIED RIDE ANALYST
  M2: round 2 Task 5 shows pump, speed, grade as "Task 5, dataset A", "Dataset B", "Dataset C";
      fc-und options Line P, Line Q, Both, Neither
  M5/M6 at 390 px: board, all six stages, final, Ride Data Report and session report: no sideways scroll, no feature button or toggle under 44 px
  Frame the Line gr-plot and Uplift sh-plot: accept their points, keep their labels, focus to the feedback
Screenshots looked at: the plotted profile at 390 px (clean, no overlapping labels), the Ride Data Report at 390 px (map inside the screen)
```

**Still open:** M3 and M10, in addendum 1 (Gate B, then `/implement-mathlete-lesson map-the-line-addendum-1`). After that, Gate C for the lab as a whole.

## Gate C

Signed off by the owner on 2026-12-05 ("I approve, and I sign off on gate C"), after addendum 1 had been built, reviewed (`map-the-line-addendum-1-review.md`) and signed off. M1–M10 are all closed. Still open, outside this review: committing the changes, and P1 (the kit's "with no hints" score line).
