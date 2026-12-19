---
course: geo
unit: 5
stage: lesson-plans-review
status: signed-off
verdict: needs revision (no blockers; fixes applied)
reviewed_on: 2026-12-18
plans: private-content/lesson-plans/geo/u5-transformations.mjs   # git-ignored; new plans, no parked/ step
planning_report: lesson-specifications/reports/lesson-plans/geo-u5-plans.md
lab: learning-lab/halfturn/ (Lessons 1–5, the final "H6 Design Certified" and the design sheet)
gate_p: approved 2026-12-18 ("approve the Geometry Unit 5 plans, final as sixth night")
fixes_approved: 2026-12-18 ("yes, make I1, I2, I3, N4 and N6")
fixes_applied: 2026-12-18
signed_off_by: owner
signed_off_on: 2026-12-18
sign_off_note: "Geometry Unit 5 plans signed off"
---

# Geometry Unit 5: Transformations, lesson plans review

> No answers in this file. The repository is public, and the answers live only in the private plans.

**Verdict: NEEDS REVISION, by the rubric's rule.** No category fails. Three categories need revision (lab fit, timing, technical and privacy), all for fixable reasons:
- **I1.** 5.5 doesn't prepare students for the lab's badge-shape items (the Unit 4 quadrilaterals and regular polygons). Those shapes come up on every Lesson 5 practice sheet and in one item of the final, which is now the unit's set end-of-unit check. The plan says they are covered, but nothing in the 50 minutes touches them.
- **I2.** Two stages hold more than their minutes: 5.2 Teach 1, and 5.5's card-sort activity.
- **I3.** Two kept `expect` lines in 5.5 point to answers that are stripped elsewhere.

Everything else is nits. The math is right everywhere: my own script recomputes 463 values and checks with the kit's engines, and none fails. Every next-day review question matches the lab's own values in code. No class calculation is one of the lab's. The plans are well built for a first pilot: every check is answered by every student, each check names a question to ask rather than the answer, and the homework launch tells students exactly how the answer boxes work.

**How the review was done:**
- The reviewer was independent. It wrote its own scripts in the scratchpad (`geo-u5-review/`). It ran the planner's `checks/u5.mjs` only to compare.
- It read:
  - all five plans in full, and the planning report
  - the approved spec's A1–A9
  - the lab in code: `logic/questions.js` (every graded item, knowledge check, practice-sheet generator and the final's four rounds), `logic/model.js` (the shapes, the rounds, the sheet ranges), the lesson pages in `halfturn.js`, and the tool names in `components/labs.js`
  - the Unit 4 plans, for what 5.5 can assume
- **The reviewer's scripts:**
  - `check.mjs`: every numeric answer, recomputed from its givens, compared against the text of the plan field that holds it. It uses `transforms.js` (`translate`, `vectorBetween`, `vectorLength2`, `reflect`, `reflectX`, `reflectY`, `rotate`, `dilate`, `composeReflections`, `rotationalOrder`, `smallestTurn`, `gcd`), `triangles.js` (`sqrtExact`, `surdText`, `special3060`), `polygons.js` (`midpoint`, `dist2`, `fourthVertex`) and `frac.js`. Lines of symmetry and orders are counted by brute force on an exact grid of turns and mirror lines, for every ring, two-pattern design, card and figure. It also checks the pinwheel figure has no mirror line, stage totals, check counts, exit and review counts, the MTB share, warm-up sources, and the homework review values against the lab's `model.js`.
  - `dump-lab.mjs`: every lab item's prompt, type and level, by lesson.
  - `strip.mjs`: the answer fields the plans use; a simulation of `lesson_without_answers()`; and a search of the public `lessons.json`.
- Every kept `expect` and `ifWrong` line was read by hand, as a teacher without answer access would see it.

## 1. Ratings

| # | Category | Rating | Key evidence |
|---|---|---|---|
| 1 | Math | **PASS** | `check.mjs`: 463 passed, 0 failed. That covers translations, vectors and lengths, distances along a direction, the six mirror rules (including y = b and x = a), the two-mirror turns, the 90°/180°/270° rules and turns past 360°, the 60° and 30° points, smallest turns and multiples, dilations from O and from other centres, scale factors and their reciprocals, lengths × k (roots included), areas × k², and every line count and order. Every worked and guided example's answer line agrees with its own steps (also read by hand). The planner's script agrees (514 passed). |
| 2 | Evidence alignment | **PASS** (nit N6) | Each plan has a 4-item warm-up from real earlier topics, never today's content, with the answers given straight after. Each has a prediction launch and three all-student whiteboard checks with thinking time and an `ifWrong` that names a question to ask. Guided practice runs model → together → try (MTB) → try (find the mistake). There are why-questions in every teach stage. Ideas are linked across tracing paper, folds, pins, rays, figures, tables, rules and words. Each plan names 9–11 misconceptions, builds one into a find-the-mistake example, and has a 3-item exit ticket and 2 lab review questions. |
| 3 | Lab fit | **NEEDS REVISION** (I1; nits N1, N2) | `homework.lab` is `halfturn` in all five, one lesson a night at 30 minutes (spec A1, and the lab's `MISSIONS`). The lab's trap codes in each lesson are named and taught in the matching plan (§3). All ten `homework.review` answers match the lab's code. The tool names in each assignment exist in the lab (slot mover with Shift for 5 mm, mirror bench, Flip the rotor, turntable in 30° steps, star-pattern stepping, size bench with its two switch labels and half-size print, pattern designer for 3–24 slots). One real gap: the badge shapes (I1). |
| 4 | Timing | **NEEDS REVISION** (I2; nits N3, N4) | All five plans total 50 (5/3/8/7/7/7/8/5). Practice climbs concept → standard → MTB → challenge. But 5.2 Teach 1 and 5.5's activity can't be done in their minutes (I2). |
| 5 | Curriculum | **PASS** (nit N5) | All 15 course-map skills (`translate`, `translation-rules`, `vector-notation`, `reflect`, `reflection-rules`, `compose-reflections`, `rotate`, `rotation-rules`, `rotational-symmetry`, `dilate`, `scale-factor`, `dilation-properties`, `line-symmetry`, `rotational-order`, `symmetry-in-design`) are objectives and are taught. The standards (8.G.A.1, 8.G.A.3, 8.G.A.4, HSG-CO.A.2–A.5, HSG-CO.B.6, HSG-SRT.A.1, 4.G.A.3) all exist and fit. They match the spec's confirmation on thecorestandards.org (2026-12-04); this review didn't re-fetch them. HSG-CO.A.3 for rotational order is "related", as the spec and the planning report say. Warm-up `from` ids are real earlier topics: `geo.pythagorean-theorem`, `geo.special-right-triangles`, `geo.similar-triangles`, `geo.parallelograms`, `geo.parallel-and-perpendicular-lines`, `geo.regular-polygons`, `alg1.slope-and-rate-of-change`, earlier Unit 5 topics, and `prior`. The midpoint item (5.2) is fair, because the Unit 4 parallelograms plan teaches midpoints on a grid. |
| 6 | Sport honesty | **PASS** | Every real-world claim is in the spec's A4, from the brief: the Park Tool rotor sizes (F8), BikeRadar on spacers (F11) and "laid out in a circle around the axle" (F9), Park Tool's star pattern (F7) and arrow (F6). The caliper move is labelled as the lab's model. Every plan carries the fictional-studio and not-brake-advice note. Every bike-park plan, wheel, map, lockring and chainring is labelled fictional. MTB practice is 2 items per plan (15–18%), plus one MTB guided example each. No real brand appears as a fictional one. |
| 7 | Access | **PASS** (nit N7) | Support, extension and ELL notes are concrete for each topic: a vector card, rule cards in words, a protractor template, a 30-60-90 card, a three-row k / k² card, a centre-step template, a fold/turn two-column card, a two-pattern list template, and sentence frames. Vocabulary is defined before use. All seven figures have captions that work as text alternatives, and the figures match their captions (checked in the renders and, for the pinwheel, in `check.mjs`). |
| 8 | Technical and privacy | **NEEDS REVISION** (I3; nits N8, N9) | Build: 90 files, 84 lessons. check-site: 946/946. Renders: 10 of 10 clean (no overflow, no raw markup, no wide math). The public `lessons.json` has the warm-up as a count only and no answer field, and the public pages hold none of the answers sampled. The SQL strips every answer field the plans use (`warmup.a`, `stages.check.a`, `guided.steps/answer`, `practice.a`, `exit.a/why`, `activity.answers`, `homework.review.a`, `resources.challenge.a`). The worked examples are kept by design. The scan has FAIL 0. The unit report has no answers. But two kept lines hint at stripped answers (I3). |

## 2. Findings

### Blockers

None.

### Important

- **I1. 5.5 leaves the lab's badge shapes untaught, and they are in the end-of-unit check.**
  - **What the lab asks.** Every Lesson 5 practice sheet ("New patterns") asks for the lines of symmetry of a badge in one of nine shapes: square, rectangle, rhombus, kite, isosceles trapezoid, parallelogram, equilateral triangle, regular pentagon and regular hexagon. The final's `f-line-sym` item, now the set night-6 check, asks the same for a rectangle, a rhombus, a kite or a parallelogram, depending on the round.
  - **What the class does.** The class deliberately uses other shapes: a regular octagon and decagon, a stretched hexagon, the letters E, N, S, X, Z and A, an isosceles triangle, a 12-gon and a plus sign. Unit 4 folded a kite, a parallelogram and two trapezoids, but for the diagonals, not to count lines. The `homework.before` item says the badge shapes are covered by "Teach 1, check (c)–(d), activity", but none of those uses a quadrilateral.
  - **Why it matters.** The quadrilaterals hold the classic symmetry slips, and they pull in opposite directions. For a rectangle, students take the diagonals as mirrors. For a rhombus, the diagonals are mirrors and the midlines aren't. A general parallelogram has no mirror at all, though it looks balanced. "A long shape's diagonal isn't a mirror" (the stretched hexagon) helps with the rectangle only. A student who followed the lesson meets the other cases first at home, and then in the scored final. The planning report raised this as open question 3.
  - **Fix (owner's choice):**
    - (a) Add one warm-up item to 5.5, retrieved from `geo.properties-of-quadrilaterals` or `geo.rectangles-and-rhombuses`: "Which of these has a diagonal as a line of symmetry: a rectangle (not a square), a rhombus (not a square), a parallelogram with no right angles?" Its 3-minute budget holds four short items, so swap out the GCF item, which Teach 3 re-teaches anyway.
    - (b) Or add two quadrilateral cards to the card sort (a non-square rhombus and a non-rectangular parallelogram), replacing two of the cards I2 suggests cutting.

    Either way, correct the `homework.before` line to name where the shapes are met. This is shape knowledge, not the lab's numbers, so it doesn't pre-empt the lab.
- **I2. Two stages hold more than their minutes** (P3). Estimated from what each holds:
  - **5.2 Teach 1 (8 min):**
    - two paper folds with a pin-prick (the x-axis and the y-axis)
    - the y = x worked example with its midpoint and perpendicular-slope check
    - the y = −x rule
    - the y = b and x = a rules from the distance to the line
    - the "a mirror can't swap two points that both lie on it" point
    - two named slips and two why-questions
    - students copying a six-row rule table
    - a four-part check with thinking time

    About 11–12 minutes. Teach 2 and Teach 3 are 7 each and full too, so there's no slack to borrow.
  - **5.5 activity, "Design card sort" (8 min, "about 5 minutes in all" of pair work):**
    - eight cards, each folded to count its lines and turned on tracing paper to find its order. Card A (a 12-gon) and card E (13 cut-outs) can't really be counted by folding.
    - then a design brief, drawn on a blank circle

    At about 40 seconds a card, the sort alone takes 5–6 minutes before any design.
  - **Fix (owner's choice):**
    - (a) **Move work out.**
      - 5.2: hand out the rule table as a printed card, so students annotate it instead of copying it. Fold only the x-axis (the y-axis follows by the same reasoning, aloud). Move y = b and x = a to Guided example 1, which already models y = b.
      - 5.5: give each pair 5 cards (B, C, D, F, G are the ones that teach the lines-versus-order point). Make A, E and H a "predict, don't fold" row on the board. Keep the design brief as the extension, or make it the last investigate question, answered aloud.
    - (b) **Rebalance minutes.** In 5.2, take a minute each from the launch (3 → 2) and the activity (8 → 7) and give them to Teach 1. The total stays 50. This alone isn't enough without (a).
- **I3. 5.5: two kept `expect` lines point to answers that are stripped elsewhere.** `lesson_without_answers()` keeps every stage's `expect`, so a self-signed-up teacher without answer access can read these.
  - Guided practice `expect` tells the teacher to ask what a particular order means before students answer Example 3. That signals Example 3's stripped answer.
  - Activity `expect` names a wrong line count for card B and says to "fold it". Read with the card's description, it gives away card B's row in the stripped `activity.answers`.
  - **Fix:** "In Example 3, ask students to test each turn against both patterns before they answer." and "Some count one line per blade on card B. Ask them to fold it and check that the halves match."

### Nits

- **N1. 5.1 and 5.4: two `homework.before` items rest only on practice questions that the 50 minutes doesn't schedule.** No stage sets the practice list, so it is a bank for early finishers or a later day.
  - 5.1: "moving a set distance … including by a decimal". The lab's rear-caliper item scales by a non-whole number. In class, every scale is whole (worked example, check, guided). Only practice question 8 is not.
  - 5.4: "a point that slides along a line through the centre has been dilated: k from the coordinates". The lab's `di-pad-link` asks exactly this. Teach 3 says it in words, but only practice question 9 works it.
  - **Fix:** in 5.1, change Teach 3's check (a) to a distance that isn't a whole multiple of the direction's length. In 5.4, add a one-line part (d) to Teach 3's check. Separately, say in each plan where the practice set goes (early finishers, or homework only if the lab is done), and cite only stages in `before`.
- **N2. 5.1's assignment carries the roots rule (`ROOTS`), which Lesson 1 doesn't need.** Lesson 1 has no root answer (its only length is whole). It's harmless, but it is one more line in a long assignment. Drop it from 5.1 (5.3 and 5.4 need it).
- **N3. Three more stages are full, though not over.** 5.1 Teach 1 has the worked example, measuring AB and A′B′ and their slopes, three "not a slide" rules each tried on two points, and a four-part check. 5.3 Teach 1 has the leg-swap demonstration, the worked example, 180° and 270°, whole turns, and a four-part check. 5.5 Teach 1 folds a paper octagon along all eight lines. If a pilot teacher reports running over, print the rule tables (as in I2), and fold four octagon lines, not eight.
- **N4. Materials outside the activity aren't listed anywhere a teacher would gather them.** Examples: 5.5 Teach 1's paper regular octagon and stretched hexagon, and the paper capital N in Teach 2's `ifWrong`; 5.2's transparency with the arrow and the F; 5.3's paper circle pinned at the projected origin; 5.4's small printed map. **Fix:** a one-line "Before class, prepare: …" in `resources.notes` for each plan.
- **N5. 5.5 warm-up item 2 repeats 5.3's worked example** (the same count and the same turn). Retrieval works better with a new number. Use a different count. As with every warm-up count, avoid the lab's practice-sheet counts.
- **N6. Day 6 and night 6 need one clear line for the pilot teacher.**
  - 5.5's follow-up puts its review questions at the start of "the unit review". It also sets night 6 (the final and the design sheet) and asks for the printed design sheet the next day. No unit-review plan exists, which is the same convention as Unit 4.
  - A teacher piloting from this unit needs to know two things. What is day 6's class (review, or the next unit's first lesson)? And can a student without a printer hand the design sheet in on screen, or as a PDF?
  - **Fix:** one sentence in 5.5's follow-up answering both.
- **N7. Phone layout of the rule tables.** The planning report says 5.5's four-column table has a scrolling last column. In this review's render (390 px) it doesn't scroll, but it wraps narrowly. The table that reads worst on a phone is 5.2's six-row rule table: each rule wraps over three or four lines, splitting "(x, y) → (−x, y)" and the coordinates mid-pair. 5.3's three-row table does the same, less badly. Teachers will mostly use desktop or print, so this is a nit. **Fix:** drop the "In words" column on narrow screens if the kit allows; otherwise split each table into two (rule + in words; example).
- **N8. 5.3 60° figure labels.** The short-leg label "9" sits below the x-axis among the tick numbers, and "18" floats well off the hypotenuse. Move "9" up into the triangle just above the leg, and "18" closer to the midpoint of OP.
- **N9. Planning report corrections.**
  - §2 lists "Principles: P1 retrieval, P2 worked examples, P3 checks, P4 misconceptions, P5 concrete before abstract, P6 lab as homework". These numbers don't match `framework.md`, where worked examples are P4, checks P5, misconceptions P9, representations P7 and homework P11. Renumber the line, or drop the numbers.
  - §3's phone note names 5.5's table. It is 5.2's (and 5.3's) that wraps badly (N7).

**The planner's open questions, as this review sees them.**
- **Report name** (Q1): `geo-u5-plans.md` is the skill's convention. Kept.
- **The final as night 6** (Q2): this is the owner's Gate P decision, and it's in 5.5's follow-up. It works, with N6's clarification and I1's fix, since the final's badge item is otherwise untaught.
- **Badge shapes** (Q3): not enough as it stands. See I1.
- **Standards** (Q4): fine as "related" (row 5).

## 3. Lab fit, lesson by lesson

| Lab lesson (route), spec minutes | Graded items, then the sheet | Trap codes (lesson, knowledge check, sheets, final) | Taught in class | Gaps |
|---|---|---|---|---|
| 1 Move the Caliper (#translate), 30 | 13 (one tick-all, two choices) + 3 KC; 2 per "New caliper moves" sheet | translate-sign, translate-wrong-axis, translate-stretches, translate-coords-same, rule-not-translation, vector-reversed, vector-add-parts, vector-not-scaled, diameter-not-radius, compose-subtract, missed-one | All 11, each named in the plan's misconceptions and practised: rules tried on two points, end minus start, the length as a root, scaling a direction, half the change in diameter, moves in a row, the way back, tick-all. Words: caliper, post mount, U and L, pad centre, Sweep slot, spacer. | N1 (decimal scale) |
| 2 The Other Side (#reflect), 30 | 13 (three choices) + 3 KC; 2 per "New mirror checks" sheet | reflect-wrong-axis, reflect-as-rotate, reflect-keeps-slant, reflect-keeps-turn, compose-step, compose-not-double, compose-order, rule-not-translation | All 8. The four rules said in words, a guide line y = b, the slope reversing over an axis, a reversed turning direction, a line that both points lie on can't be the mirror, two mirrors through the origin with order and reduction to 0–359°. | none |
| 3 Six Bolts Round (#rotate), 30 | 14 (one tick-all, one choice) + 3 KC; 2 per "New quarter turns" sheet | order-vs-angle, rotate-wrong-angle, rotate-direction, rotate-as-reflect, special-swap, star-every-bolt, rot-sym-90, rot-full-turns, missed-one | All 9. Swap and change a sign, 270° as 90° clockwise, whole turns taken off, the 60° point's legs, 360 ÷ n and multiples, "every other" as two steps, tick-all. The bolt numbering and the star pattern are described in the assignment's words. | none |
| 4 One Design, Three Sizes (#dilate), 30 | 14 (one tick-all, three choices) + 3 KC; 2 per "New sizes" sheet | scale-difference, scale-inverted, dilate-one-coord, dilate-length-same, dilate-angle-scaled, area-k-not-k2, dilate-everything, dilate-line-moves, dilate-wrong-centre, missed-one | All 10. k as new ÷ old and its reciprocal, the radius as half the size, a root length × k, area × k², the line through the centre, another centre, a part held fixed (the bolt circle idea on a sticker). | N1 (k from a sliding point) |
| 5 Which Way It Turns (#symmetry), 30 | 12 graded (two choices, one tick-all, one two-box) + a written note + 3 KC; 2 per "New patterns" sheet (slots with six bolts; a badge shape) | lines-double, lines-vs-order, lines-through-only, extra-lines, order-ignores-bolts, order-bolts-only, order-not-multiple, arrow-reason, missed-one | Lines counted once through and between features, lines versus order, the GCF of two lined-up counts, counts that keep an order (tick-all), the arrow reason in a written sentence (exit question 3, before the lab's written note). | **I1** (badge quadrilaterals) |
| Final, H6 Design Certified, 20 + design sheet 10 (set night 6) | 10 items, 2 per lesson, four rounds; pass 8 of 10 on the first try | as above | Every item type is taught, except `f-line-sym`'s quadrilateral badges (I1). | I1 |

## 4. Checks run

`check.mjs` (reviewer's own; per-plan structure lines, then the total):

```
geo.translations: stages 5/3/8/7/7/7/8/5 = 50; checks 3; practice 12 (MTB 2, 17%); guided MTB 1/4
geo.reflections: stages 5/3/8/7/7/7/8/5 = 50; checks 3; practice 11 (MTB 2, 18%); guided MTB 1/4
geo.rotations: stages 5/3/8/7/7/7/8/5 = 50; checks 3; practice 11 (MTB 2, 18%); guided MTB 1/4
geo.dilations: stages 5/3/8/7/7/7/8/5 = 50; checks 3; practice 13 (MTB 2, 15%); guided MTB 1/4
geo.symmetry: stages 5/3/8/7/7/7/8/5 = 50; checks 3; practice 12 (MTB 2, 17%); guided MTB 1/4
463 passed, 0 failed
```

The planner's `checks/u5.mjs` (run to compare):

```
128 numeric statements in the math markup worked out
32 worked and guided examples: answer lines checked against their steps (3 labelled parts)
514 passed, 0 failed
```

`node scripts/lesson-plan-overlap.mjs private-content/lesson-plans/geo/u5-transformations.mjs halfturn`:
- no calculations shared with the lab in any plan
- one decimal flagged in 5.2: a midpoint coordinate in the find-the-mistake example, not one of the lab's values: it matches only as part of a longer lab number. Harmless.

`node scripts/lesson-plan-scan.mjs … halfturn geo-u5-plans.md geo-u5-plans-review.md --kept`:
- 5 plans, 226 answer strings, 9089 lab strings, 2 reports
- **FAIL: 0**
- **READ: 3**, all "answer in kept text", all judged harmless. Each is a general method in a foundation formula or a worked example (the point at 60° or 30°, and a worked example's scale factor). It shares a token with a stripped answer elsewhere; it doesn't give that answer away. This is the same three the planner judged.
- All kept text was read in full. The scan finds numbers only; reading it found the two sentence-level hints in I3.

`node scripts/build-teacher-curriculum.mjs`:

```
wrote 90 files and private-content/build/teacher-lessons.json (84 lessons). Upload with: node scripts/admin.mjs lessons-upload
```

`node scripts/check-site.mjs`:

```
946/946 checks passed.
```

`node scripts/lesson-plan-render.mjs …` (from disk, never served): 10 of 10 renders clean, desktop and phone (no overflow, no raw markup, no wide math). All seven figures were looked at: the translation arrows, the y = x reflection with AA′, the quarter turn with its right angle at O, the 60° triangle (N8), the dilation rays, the octagon's eight lines in two colours, and the pinwheel. The 5.2 and 5.5 tables were looked at on the phone render (N7).

## 5. What wasn't verified

- The lab wasn't done in a browser as a student. Lab fit was checked against the spec and the code: every prompt, trap code, practice-sheet generator and final round.
- The standards weren't re-fetched from thecorestandards.org. They were checked against the spec's 2026-12-04 confirmation and the standards' known wording.
- Whether 30 minutes a night holds for a real Grade 9–10 class wasn't measured. It is the spec's estimate, and the item counts (13–14 plus 3 and a sheet) are in line with Unit 4's 30-minute nights.
- The pilot's "unit pre-check", named in 5.5's follow-up, isn't in the repository, so the comparison it suggests wasn't checked.
- No live database, upload or SQL was run.

## 6. Fixes applied (2026-12-18)

The owner approved: "yes, make I1, I2, I3, N4 and N6". All were made in the private plans only; no answer changed.

- **I1 (badge shapes).** 5.5's warm-up item 3 is now a retrieval item from `geo.rectangles-and-rhombuses` on which quadrilaterals fold along a diagonal. It replaces the greatest-common-factor item, which Teach 3 re-teaches. In the card sort, the block capital S card is now a parallelogram with no right angles: the same idea (it turns onto itself but has no line of symmetry), on the shape students most often expect to fold. The `homework.before` line now names the warm-up item, Teach 1's checks, the activity cards and the predict row.
- **I2 (time).**
  - 5.2: the rule table is handed out as a printed rule card that students annotate instead of copying. Only the x-axis is folded; the y-axis rule is given aloud. The y = b and x = a rows move to Guided example 1. The minutes are now launch 2, Teach 1 10 and activity 7, so the total stays 50.
  - 5.5: pairs fold and turn five cards (about 4 minutes), then predict three more on the board without folding (1 minute). The design brief is for pairs who finish early. The cards are relettered A–E (fold) and F–H (predict), and the answers, investigate questions and print note follow.
- **I3 (kept hints).** Both `expect` lines are reworded as this review suggested. A new print note about card B was also reworded during the fix, because its first wording hinted at the card's answer.
- **N4.** Each plan's resources now begin with a "Before class, prepare:" line listing everything outside the activity (5.2's rule card, transparency and grid paper; 5.3's paper circle; 5.4's printed map; 5.5's paper shapes and the predict row).
- **N6.** 5.5's follow-up now says that there is no Mathlete plan for day 6 and suggests using it as the unit review. The final and the design sheet are set on night 6, and the sheet is collected on day 7: printed, or saved as a PDF from the sheet's print window when a student has no printer.

**Checks re-run after the fixes:**

- This review's check script, updated for the new cards: "470 passed, 0 failed". It adds a brute-force check that card B's parallelogram has no line of symmetry and order 2, and that the warm-up's four quadrilaterals fold along a diagonal as the answer says.
  - 5.2's stages now read 5/2/10/7/7/7/7/5 = 50.
- The planner's check: "514 passed, 0 failed".
- Overlap: "No calculations shared with the lab."
- Scan (both reports, `--kept`): FAIL 0, READ 3, the same three general-method lines judged harmless above. The changed kept text was read in full.
- Build: "wrote 90 files and private-content/build/teacher-lessons.json (84 lessons)". The public change is only 5.5's activity objective and materials, with no answers.
- check-site: "946/946 checks passed."
- Render (from disk): "10 of 10 renders clean".

Not done (not approved): N1, N2, N3, N5, N7, N8, N9.

## 7. Sign-off (Gate Q)

Signed off by the owner on 2026-12-18: "Geometry Unit 5 plans signed off". The five plans were set to `published`, the Teacher Curriculum rebuilt and check-site run (results below). The owner uploads them with `node scripts/admin.mjs lessons-upload`.
