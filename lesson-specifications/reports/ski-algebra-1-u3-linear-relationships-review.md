---
slug: ski-algebra-1-u3-linear-relationships
sport: ski
stage: review
verdict: pass (after approved fixes, 2026-12-03)
previous: lesson-specifications/reports/ski-algebra-1-u3-linear-relationships-implementation.md
reviewed_on: 2026-12-02
status: approved
approved_by: owner
approved_on: 2026-12-03
approval_note: "Gate C signed off in chat: “I sign off on Lift line”"
---

# Review: Lift Line: Plan the Summit Express

**Spec:** `lesson-specifications/approved/algebra-1/ski-algebra-1-u3-linear-relationships.md` · **Lab:** `learning-lab/lift-line/` · **Rubric:** `curriculum/review-rubric.md`

An independent audit. I didn't take the implementation report's word for anything: every number was recomputed, and every checker was run, by my own scripts in the scratchpad. The student walkthrough was also my own, not the build's.

## Summary

| # | Category | Rating | Key evidence |
|---|---|---|---|
| 1 | Mathematical accuracy | PASS | My script compared the model, all 60 lesson answers and all four final rounds against the spec's A10 values. 108 of 108 checks pass; no value differs. |
| 2 | Answer keys and checking | PASS | Every lesson question, all 48 final items and 1,000+ generated practice questions (60 seeds per lesson) go through the kit's own checkers. Each accepts its answer and gives its own feedback code for each trap. Each rejects a wrong value. Every choice question has exactly one right option. The spec's accepted forms (5/12, 0.417, 125/3, −1/3, 2,650 m, 25%) are all accepted. Two nits below. |
| 3 | Instructional quality | PASS | All six lessons have objectives, workbench cards, predict-first, a worked example, an interactive, guided questions, a knowledge check, a practice sheet and a badge. Lessons 4 and 6 reuse the earlier predictions, as A6 says. The final covers all six topics; its pass mark is stated on screen ("pass mark 10 of 12 right on the first try"). |
| 4 | Sport authenticity and honesty | PASS | The real-lift figures in `logic/model.js` match brief F1–F5 exactly, and Jordan 8's 270 s matches F7. The careers text matches F9/F10. The five B6 disclaimers are word for word where the spec places them. Nothing gives terrain, snow-safety, speed or equipment advice. `ski-research/used-concepts.md` has the Lift Line row. |
| 5 | Curriculum alignment | PASS | All 19 unit skills are in the activity's skills and tracked by at least one question kind. Per skill, 3 to 14 question kinds track it. All 92 question kinds are mapped and registered in `curriculum.sql`. The six stage routes match B1. |
| 6 | Functionality | PASS | `test-lift-line` 54/54; `check-site` 475/475 (15 Lift Line checks); all 25 offline suites pass. My headless-Chrome walkthrough passes 42/42: every question answered through the page, progress kept across a reload, the pass mark at its boundary, and the proposal and report render. |
| 7 | Accessibility | NEEDS REVISION | Everything works by keyboard (I plotted points by keyboard). Every image and graph is labelled, focus styles exist, and the run-of-trip kinds use ↗ ↘ → ↑ and words. No sideways scroll at 500 px; reduced motion leaves no animation running. **But the range sliders are 28 px tall**, under the rubric's 44 px (finding 1). |
| 8 | Student experience | PASS | The story holds together, from the brief to the proposal; the tone is encouraging; there are no dead ends in the lessons. One nit on the proposal (finding 2). |

**Overall verdict: NEEDS REVISION.** Category 7 needs revision; nothing fails. The one blocking item is a small CSS fix in the shared kit.

## Findings (most severe first)

| # | Severity | Category | Where | What's wrong | Concrete failing case | Suggested fix |
|---|---|---|---|---|---|---|
| 1 | important | 7 Accessibility | `learning-lab/lesson-kit` `.ls-range` (used by Lift Line's map scale, ride time and capacity sliders) | The range sliders are 28 px tall, under the 44 px touch-target minimum. | At 500 px wide, `#map`, `#speed` and `#capacity` each have one slider of 28 px (measured with `getBoundingClientRect`). | Give `.ls-range` a 44 px minimum height in the kit's CSS. This is a shared-kit change, so it also helps every other lab that uses sliders. It needs your approval. |
| 2 | nit | 8 Student experience | `components/proposal.js`, section 2 | The proposal's "Every part of the trip, as you classified it" reads only the Lesson 4 sorting board, an ungraded interactive. A student who certifies without using the board gets "not sorted yet" five times, with no way back. | After certifying through the graded questions alone, the proposal lists all five segments as "not sorted yet". | Link "not sorted yet" to `#signs`, or fill it from the graded answers (`sg-up`, `sg-ramp`, `sg-tower`, `sg-run`, `sg-sort`). |
| 3 | nit | 2 Answer keys | `lesson-kit/validate.js` `checkNumber` (pre-existing, kit-wide) | A wrong number within 1.5% of a trap gets that trap's feedback even when it isn't that mistake. On elevations of about 2,000 m, that's a 30–40 m window. | `map-scale`: typing 2870 (not the trap, 2900) gets "100 m is the across scale. Up is 50 m per line." It's still marked wrong. | Optional: let a trap give an absolute tolerance, or use a tighter one for whole-number answers. This affects every lab, so it's not a Lift Line fix. |
| 4 | nit | 2 Answer keys | `tow-plot`, `tow-table`, `kc-tow-1`, `f-plot` | The swapped-point traps, such as (2425, 60), can't fire: those points lie off the grid. The grid prevents the mistake rather than catching it. | No input can reach them. | None needed. The implementation report already notes it. |

## Spec vs build

- **Part A (content):** built as specified. Every A7 question, the A8 codes, A9's four rounds and pass mark, A10's values, and the A6 sequence including the reused predictions all match. Levels are Beginner, Intermediate and Advanced, as approved at Gate B.
- **Deviations the implementer made within the spec's latitude (implementation report §3).** You were asked to confirm these at review:
  - `lesson-kit/points.js` (the `points` question type) and `lesson-kit/line.js`. B2 proposed both; they need your sign-off as kit additions. **Reviewed: sound.** Both are exact, have no eval, and name no lab (check-site).
  - Exact-set traps in `checkMulti`. Needed for A7's `sg-sort` and `pr-which` feedback; the old behaviour is unchanged. **Sound.**
  - `final.firstTry` in `missions.js`. Implements A9's "right on the first try". **Verified at the boundary:** 9/12 doesn't certify and 10/12 does.
  - `brand` in `missions.js` ("Mathlete.Ski" in the top bar) and an optional workbench `contextLabel`. Cosmetic, with the defaults unchanged. **Sound.**
  - Lesson 1 practice sheets: five landmarks instead of four, a reading of an ambiguous A6 line. **Acceptable.**
  - Lesson 4: the written explanation is saved separately as `sg-why-text`. **Acceptable**; it feeds the proposal.
- **Part B:** B1 placement, B3 interactives, B4 tracking and rewards rows, B5 visuals (original SVG, no photos) and B6 disclaimers all match. B7's acceptance criteria are met except the 44 px touch targets (finding 1) and the items under Not verified.

## Evidence log

- **Independent maths and checking:** `scratchpad/review/lift-review.mjs` (spec A10 literals vs the lab's computed questions; kit checkers on every question, practice sheet and final round). Result: **108 ok, 0 failed.** One run reported 31 failures, caused by my script calling final rounds from 0; it was corrected to number them from 1, as `missions.js` does.
- **Accepted forms:** `gr-slope` accepts 5/12, 250/600, 0.417, 0.4167 and .417. `gr-grade` accepts 41.7, 41.67, 125/3 and 41.7%. `sg-run` accepts −1/3, -250/750 and −0.333. `ln-real` accepts 28.3 ± 0.2. `map-scale` accepts 2,650 and 2650 m. All are accepted.
- **Hints:** an automated scan of hints 1–2 for the answer value found one match, R4 `f-pattern` "(11/60) × 60". That's a calculation step, not the answer.
- **Lab tests and checks:** `node scripts/test-lift-line.mjs` → 54/54. `node scripts/check-site.mjs` → 475 PASS, 0 FAIL. All 25 offline suites pass.
- **Student walkthrough:** `scratchpad/e2e/lift-e2e.mjs` (puppeteer-core with the local Chrome, site served locally) → **42 ok, 0 failed**. It covers:
  - the opening disclaimers
  - trap feedback ("That's 6 squares. Each square is 100 m.") followed by the right answer
  - all six lessons answered through the page (predictions locked in first, grid points plotted by keyboard), with nothing left unanswered and no NaN or [object Object] text
  - the board at 6/6, kept after a reload
  - final round 1 at 9/12 first try: not certified (saved state `certified: null`)
  - round 2 at 10/12: certified (`{round: 2, firstTry: 10, total: 12}`, and the page says "Lift Planner Certified")
  - the proposal and the report
  - no sideways scroll at 500 px on 9 pages
  - reduced motion
  - no console errors except a 404 for `js/supabase-config.js`, which is git-ignored and served only on the live site

  Earlier runs failed for harness reasons I fixed in the script, not in the lab: predictions not locked in, a grid cursor that persists, and a too-broad text check (in this lab "undefined" is a correct answer).
- **Screenshots looked at:** the proposal at 1280 px and 500 px (it renders the plotted towers, both equations, the real-lift comparison and disclaimers 1–3); the lesson pages.
- **Accessibility measurements:** `scratchpad/e2e/a11y.mjs` at 500 px. Every target is at least 44 px except the three sliders (28 px). Every `svg[role=img]` is labelled. Table alternatives on `#grade`, `#speed` and `#capacity`. Focus-visible styles present.

## Not verified

- **Screen readers:** no VoiceOver or NVDA pass.
- **A true 390 px phone:** headless Chrome won't lay out narrower than 500 px, so the phone-width checks ran at 500 px. No real device.
- **Signed-in progress recording:** not checked, since that needs the live Supabase suites (not run, by rule). The 92 kinds are registered in `curriculum.sql`.
- **Printing:** the proposal's print layout wasn't printed or saved to PDF.
- **Reduced motion:** checked on the ride animation (`#speed`) only.
- **Solutions held back until two tries:** this is the kit's `ask.js` behaviour shared by every lab. It wasn't exercised in this walkthrough.

## Changes made during review

None during the review itself. The owner then approved fixes 1 and 2 on 2026-12-03 ("approved two fixes for lift line"); see below.

## Approved fixes (2026-12-03)

1. **Finding 1 (range sliders):** `learning-lab/lesson-kit/lesson-kit.css`, `.lsn .ls-range` height 28 px → 44 px. Kit-wide, so every lab with kit sliders gets it. The stylesheet link was bumped from `lesson-kit.css?v=1` to `?v=2` in all 20 pages that load it, so browsers fetch the new file.
2. **Finding 2 (proposal "not sorted yet"):** `learning-lab/lift-line/components/proposal.js`, section 2. A segment's kind comes from the sorting board if the student used it; otherwise from their graded answer once it's right (`sg-up`, `sg-run`, `sg-ramp`, `sg-tower`; the snowcat road from `sg-sort`), marked "(from your answer in Mission 4)". With neither, the line reads "not sorted yet: sort it in Mission 4" and links to `#signs`. The kinds shown are the model's, never recomputed from the student's text.

**Checks re-run after the fixes:**
- `node scripts/test-lift-line.mjs` → 54/54.
- `node scripts/check-site.mjs` → 475/475.
- All offline suites pass (the live-Supabase suites weren't run, by rule).
- `scratchpad/e2e/a11y.mjs` at 500 px: 0 targets under 44 px on all six missions (before: the three sliders at 28 px).
- `scratchpad/e2e/lift-e2e.mjs` → 42 ok, 0 failed. The walkthrough certifies without using the sorting board; the proposal screenshot shows all five segments filled from the graded answers (↗ positive, ↘ negative, → zero, ↑ undefined, ↘ negative), with no "not sorted yet".

Findings 3 and 4 remain nits with no change, as recommended.

**Revised verdict: PASS** in all eight categories (category 7 is now PASS: every target is at least 44 px).

**Gate C: signed off by the owner on 2026-12-03** (“I sign off on Lift line”). Lift Line is complete.
