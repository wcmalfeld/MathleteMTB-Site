---
slug: map-the-line-addendum-1
stage: implementation
status: complete
previous: lesson-specifications/approved/algebra-1/map-the-line-addendum-1.md
---

# Implementation report: Map the Line, addendum 1

**Algebra 1 · Unit 3: Linear Relationships** · lab `learning-lab/slope-lab/` (id `slope-lab`, unchanged) · built 2026-12-05

This addendum covers two findings from the Map the Line review:
- **M3:** adds what the teaching framework requires and the lab was missing: objectives, predictions, knowledge checks, and independent practice in Stages 2 and 4.
- **M10:** adds two questions to the final's Task 4: which graph shows the table, and what b and m mean.

Students who finished stages before the change keep their badges (the owner's option (a)).

## 1. Gate check

- **The spec is approved:** it's at `lesson-specifications/approved/algebra-1/map-the-line-addendum-1.md`, with `status: approved`, approved by the owner on 2026-12-05. Its approval note is "I approve the map the line addendum".
- **Read in full:** yes.
- **Not already built:** there was no `reports/map-the-line-addendum-1-implementation.md`.

## 2. Spec verification (before coding)

A10 was recomputed with the lab's engine (`logic/linear.js`, exact fractions) and the kit's checkers (`validate.js`, `expr.js`), using `addendum-keys.mjs` in the scratchpad.

| Spec item | Spec value | Recomputed | OK? |
|---|---|---|---|
| kc-sc-1 (0, 4) | on the y-axis, no quadrant | `quadrant` → y-axis | ✓ |
| kc-sc-2 | (−1, 5), Quadrant II; traps swap-xy, quadrant-signs | as stated | ✓ |
| kc-sc-3 | 4 × 50 = 200, −3 × 10 = −30; traps scale-count, same-scale, quadrant-signs | as stated | ✓ |
| kc-pl-1 | A (−2, 3) II, B (4, 1) I, C (1, −4) IV | as stated | ✓ |
| kc-pl-2 | 800 → 818 by +6 per 100 m, every point on the 100 m × 6 m grid from 794 | as stated | ✓ |
| kc-pl-3 | falls 8 m every 100 m | first differences −8, −8, −8 | ✓ |
| kc-gr-1 / kc-gr-4 | 0.08 m per m (8%); 36 ÷ 450 = 8%; traps 0.08, 12.5, 1250 | as stated | ✓ |
| kc-gr-2 | (−2, 7) → (4, −2): −9/6 = −1.5; traps −0.667, 1.5, −150 | as stated | ✓ |
| kc-tr-1 / kc-tr-3 | (150, 640) → (350, 640) zero; (3, 1) → (3, 6): run 0, rise 5, undefined | as stated | ✓ |
| kc-ld-1 / kc-ld-2 / kc-ld-3 | rate 60 (traps 120, 1/60, 30); rates 3, 3, 3, linear despite uneven steps; d = 400 + 150t linear, not proportional | as stated | ✓ |
| kc-pf-1 / kc-pf-2 / kc-pf-3 | k = 165; ratios 90, 95, 90, not proportional; d = 230t (traps 1150t, t + 230, t/230) | as stated | ✓ |
| Stage 2 practice | six tables on the map grid; patterns up, down, varies, same, up, varies; equal x-steps | as stated | ✓ |
| Stage 4 practice | zero, undefined, positive (2), negative (−0.5), undefined, positive (3) | as stated | ✓ |
| fd-graph, rounds 1–4 | the right line goes through every table point; each distractor misses at least one | as stated (round 4: y = 2000 + 0.08x) | ✓ |
| fd-mean | b = the first elevation, m = Δy ÷ Δx | as stated | ✓ |
| Pass mark | 13 of 16 = 81% | 0.8125 | ✓ |

`addendum-keys.mjs` → `84 passed, 0 failed`, before the build and after it. Corrections found: none.

## 3. What was built

- **Objectives (A2):**
  - An aside, "In this stage you will:", heads each stage, labelled "Learning objectives" for screen readers.
  - It has one item per skill, 19 in all (`STAGE_OBJECTIVES`), and comes before Activity 1.
  - It reuses Unit 1's `dl-objectives` note style. That style's list rules are scoped to Unit 1's root, so `map-the-line.css` has its own copy under `.mtl`, plus a gap before Activity 1.
- **Predictions:** five new ones, through the shared `predict()`. Each reveal is computed from the engine:
  - **Stage 1:** a point with negative x and positive y. The reveal is the quadrant-signs table, which moved inside the reveal as the spec says.
  - **Stage 2:** does 15 m over 300 m look steep on these axes? The reveal is the slope ⅟₂₀ (5%). The profile plotting question (`pl-profile`) comes after it, so the student predicts before plotting.
  - **Stage 4:** the slope as the run shrinks: run 10 → slope 1, 1 → 10, 0.1 → 100. Undefined at a run of 0.
  - **Stage 5:** is the pump track linear? The changes are +160, +220, +150, +260.
  - **Stage 6:** is d = 100 + 240t proportional? The ratios are 340 and 290, and the two-relationships comparison follows the reveal.
- **Knowledge checks (A7):**
  - Each stage has a card `mt-<stage>-kc`, "Knowledge check · Check your understanding", with "A few questions on this stage's objectives. Hints are there if you need them."
  - It sits after the last activity and before the practice. In Stages 3 and 5 that means before the existing "More sections" and "More ride data".
  - The 19 questions are labelled "Question n of 3", or "of 4" in Stage 3. They join each stage's `graded` list (20, 13, 17, 17, 16, 17).
  - Plotting questions use the lab's `plotPoints`, and the rest use the kit's `ask()`.
- **New independent practice:**
  - **Stage 2, "More tables":** `ox-plot` and `ox-pat`, six tables, with a "New table" button. The kit's practice box can only draw `ask()` questions, so `labPractice()` in `map-the-line.js` draws the plotting one. It stores progress the same way as the kit (`variant:plot`, keys `v<n>`), so the kit counts the stage's completion unchanged. No kit change.
  - **Stage 4, "More lines":** `tx-kind` and `tx-dir`, six lines, with a "New line" button. It uses the kit's practice box.
- **The final (M10):**
  - **Two new questions in Task 4:**
    - `fd-graph` shows four small graphs over the table's distances (a new `fourLines` figure in `components/figures.js`): the right line, one through the origin, one ten times as steep and one going down. The right letter changes every round (D, C, B, A).
    - `fd-mean` asks what the two numbers in y = b + mx mean. The right option is in a different position every round.
  - **Pass mark:** 16 questions, passing at 13. Only first-attempt answers count (hints are fine), as in review fix M1.
- **Option (a):**
  - `keepEarlierBadges` (`LAB.migrate`) runs once. It records in `kept-before-addendum-1` the stages that were complete under `LEGACY_STAGES`: the old question lists, plus the practice set for the four stages that had one.
  - Each mission's `kept` counts those stages as complete, for the badge, the board and the final's unlock.
  - The mount's existing rename of the old lab's saved answers is unchanged.
- **Tutor jump links and badge note:** each stage's `SECTIONS` gains "Knowledge check", and Stages 2 and 4 also gain their practice. The badge note now says "including the knowledge check and the independent challenge".
- **Tracking (B4):**
  - `kc-tr-3` and `tx-kind` map to the undefined-slope skill.
  - Question kinds: 135 → 160.
  - Each stage's knowledge check reaches every skill of its topic. Some also reach a neighbouring topic's skill through shared ideas, for example `slope-sign` in Stages 3 and 4.
- **Phones:** the four-graph figure is one graph per row below 600 px. In a 2×2 grid the graphs were too small to read in the first 390 px screenshot. The older `four` figure (`pf-origin`) shares that class and gets the same layout.

**Deviation:** `ox-plot`'s prompt lists its table's points ("Plot the four points in the table: (−4, −3), …"). The spec's prompt is "Plot the four points in the table." The plotting card has no table of its own, so the points sit in the prompt, as in `kc-pl-1`. Every other new prompt and all 19 objectives match the spec word for word (checked by script).

## 4. Every file created or modified

| File | New / modified | Why |
|---|---|---|
| `learning-lab/slope-lab/logic/questions.js` | modified | `STAGE_OBJECTIVES`, KC1–KC6, `KNOWLEDGE_CHECKS`, the table and line practice, `LEGACY_STAGES`, the graded lists, `QUESTIONS`, `fd-graph` / `fd-mean`, `FINAL_IDS`, `PASS_MARK` 13, `questionKinds` |
| `learning-lab/slope-lab/map-the-line.js` | modified | objectives, predictions and knowledge checks on all six stages; `labPractice` and the two new practice sets; `SECTIONS`; badge note; `keepEarlierBadges` / `migrate` / `kept`; Task 4 |
| `learning-lab/slope-lab/components/figures.js` | modified | the `fourLines` figure (four graphs, each with its own y range) |
| `learning-lab/slope-lab/styles/map-the-line.css` | modified | objectives list styles under `.mtl`; four graphs one per row on phones |
| `learning-lab/slope-lab/index.html` | modified | `main.js?v=6`, `map-the-line.css?v=3`, so returning browsers load the new code |
| `content/classes/activities.mjs` | modified | `kc-tr-3` and `tx-kind` → the undefined-slope skill |
| `supabase/rewards.sql` | modified | the final row has 16 ids; an `update` for existing rows; difficulty rule `^slope-lab:f[0-9]+$` |
| `supabase/curriculum.sql` | regenerated | +25 question rows (100 lines) |
| `scripts/test-map-the-line.mjs` | modified | addendum section (21 checks): A10 values, traps, practice from the engine, `fd-graph` / `fd-mean` across rounds, skill coverage, option (a) for returning and new students, `rewards.sql`. The final check is now 16 / 13, and the practice loops include the new sets. Total 57 → 78. |
| `scripts/check-site.mjs` | modified | new check: on every stage, objectives come before the knowledge check, which comes before the practice; `migrate` and `kept` are set |
| `docs/MAP-THE-LINE.md` | modified | "Addendum 1" section; final now 16 / 13; test count |
| `lesson-specifications/approved/algebra-1/map-the-line-addendum-1.md` | moved from `drafts/` (Gate B) | approval |
| `lesson-specifications/reports/map-the-line-addendum-1-implementation.md` | new | this report |

**Not changed:** the lesson kit, `catalog.sql` (rebuilt, unchanged), the topic pages, the Teacher Curriculum (rebuilt, unchanged) and the knowledge base (rebuilt, unchanged).

## 5. Checks run (actual output)

```
node scripts/test-map-the-line.mjs → 78/78 checks passed.
node scripts/check-site.mjs        → 540/540 checks passed.
  PASS  Every Map the Line stage opens with its objectives and has a knowledge check before its independent practice (spec addendum 1)
  PASS  Map the Line question kinds are registered in supabase/curriculum.sql (160)
  (before the rebuild, as expected: FAIL … (lab: 160 | sql: 135) and FAIL Classes pages … up to date)
addendum-keys.mjs (spec A10, after the build) → 84 passed, 0 failed
mt-review.mjs (every question in every stage, practice set and round; 160 kinds) → 1161 passed, 0 failed
Wording probe → all 19 objectives, 19 knowledge-check prompts, ox-pat, tx-kind, tx-dir and fd-graph match the spec
node scripts/build-classes.mjs     → wrote 383 files (classes/, supabase/curriculum.sql, …)
node scripts/build-catalog.mjs     → ran (catalog.sql unchanged)
node scripts/build-teacher-curriculum.mjs → wrote 47 files (no changes)
node scripts/build-knowledge-base.mjs     → 5 course maps, 28 activities in the library, 151 references indexed (no changes)
git diff --stat supabase/curriculum.sql   → 100 insertions
```

The first run of the new tests had one failure, in the test itself: it expected the word "undefined" in `kc-tr-3`'s right option, which actually reads "Its run is 3 − 3 = 0, and you can't divide by 0". The check now looks for that text.

**Every offline suite** (the live-Supabase suites weren't run):

```
berm-lab 67 · bike-park-blueprint-lab 66/66 · carve-lab 83 · drawing-board 51/51 · dream-line-goes-pro 86/86 ·
dream-line-project 90/90 · enduro-route-lab 71/71 · frame-the-line 59/59 · halfturn 59/0 · intro-to-physics 80 ·
jump-lab 42 · lift-line 54/54 · map-the-line 78/78 · newtons-laws 92 · panel-point 64/64 · project-evolve 46/46 ·
pump-track-architect 36/36 · pump-track-lab 48/48 · race-day-workshop 92/92 · race-intelligence-lab 54/54 ·
ride-systems-lab 70/70 · slope-lab 161 · split-report 42/42 · sports 53/0 · suspension-systems-lab 48/48 ·
trail-dynamics-lab 49/49 · uplift 54/54 · wayfinder 66/0 · wrap-lab 43/43
```

No suite reported a failure.

**Browser** (headless Chrome, puppeteer-core in the scratchpad, local server):

```
mt-addendum.mjs → 38 ok, 0 failed
  every stage: objectives (3, or 4 in Stage 3) → Activity 1 → knowledge check ("Question n of 3/4") → independent practice
  predictions: Up and to the left → Quadrant II table; Steep → 1/20 (5%), then pl-profile appears (not before);
    run 10 → 1, run 1 → 10, run 0.1 → 100; +160, +220, +150, +260; ratios 340 and 290, "linear, not proportional"
  kc-gr-2 by keyboard: 1.5 → "Check the order: subtract the y-values in the same order…"; −3/2 → Right;
    record: 2 attempts, codes [reversed-numerator]
  kc-sc-1 by keyboard (arrow keys, Space, Enter): on the y-axis → "Right, first try."
  Stage 2 practice: ox-plot accepts the four points; ox-pat accepted; "New table" → Table 2
  Stage 4 practice: tx-kind and tx-dir with "New line"
  everything finished → six badges, final open; returning student (old lists + old practice) → six badges kept,
    record has six stages, knowledge check still there to try, final open; new student → record [], no badge
  final: fd-graph shows four graphs; 12 of 16 first try → not certified; 13 of 16 (round 3) → certified
  390 px: no sideways scroll on any stage or the final; no knowledge-check button under 44 px; no page errors or failed requests
Regression: mt-fixes 24 ok, 0 failed (includes Frame the Line's and Uplift's plotting questions)
            mt-review walkthrough 19 ok, 1 "failed": the 1 is the original review's probe for the M1 bug
            (a final passed only on retries certifying); it now correctly doesn't certify (0 of 16 first try)
```

The two regression scripts needed changes to the scripts only:
- They now lock the Stage 2 prediction before using `pl-profile`.
- `mt-fixes` seeds 13 of 16 for the pass, instead of 11 of 14.

**Screenshots looked at:**
- **Stage 1's objectives above Activity 1** (desktop): the gap between the two was added after this.
- **`fd-graph`** at desktop and at 390 px: the 2×2 grid was unreadable at 390 px, which led to the one-per-row fix. The re-take is readable.
- **Stage 2's practice plot**
- **Stage 3's knowledge check** at 390 px

## 6. Incomplete or not verified

- **Signed-in students:** the badge-keeping record is per device (local storage), as in Units 1 and 2. Signed-in progress and the live-Supabase suites weren't exercised.
- **Real devices:** no real phone or screen reader was used; headless Chrome only.
- **For the reviewer, not this build's scope:** the kit's final score line (`lesson-kit/missions.js`, shared by every lab) says "right first try with no hints". The kit's first-try rule, and this lab's hook, allow hints. The wording predates this addendum.

## 7. Owner actions

1. **SQL:** re-run these in the Supabase SQL Editor:
   - `supabase/curriculum.sql`, for the 25 new questions. This also covers the 16 Goes Pro rows still pending.
   - `supabase/rewards.sql`, for the final's 16 questions and the narrower difficulty rule.

   `catalog.sql` is unchanged.
2. **Next step:** run `review-mathlete-lesson map-the-line-addendum-1`, then Gate C. Gate C for Map the Line as a whole is also still open from the original review.

Nothing has been committed or staged.
