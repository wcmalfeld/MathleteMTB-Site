---
course: geo
unit: 1
stage: lesson-plans-review
status: signed-off
verdict: needs revision (fixes applied)
reviewed_on: 2026-12-15
plans: private-content/lesson-plans/geo/u1-foundations-of-geometry.mjs   # git-ignored
planning_report: lesson-specifications/reports/lesson-plans/geo-u1-plans.md
lab: learning-lab/drawing-board/ (routes #plane, #chart, #angles, #parallel)
gate_p: approved 2026-12-15 ("approve the Unit 1 plans")
fixes_approved: 2026-12-15 ("approve all fixes, I2 option a, I4 option a"; N7–N9 included)
fixes_applied: 2026-12-15
signed_off_by: owner
signed_off_on: 2026-12-15
sign_off_note: "approve Trailhead Count and Geometry Unit 1 plans signed off"
---

# Geometry Unit 1: Foundations of Geometry, lesson plans review

> No answers in this file. The repository is public, and the answers live only in the private plans.

**Verdict: NEEDS REVISION, by the rubric's rule.** No category fails, and there are no blockers. Every numeric answer, pair name and angle set in the four plans was recomputed with the kit's `angles.js` and `frac.js` and is correct. Four categories need revision, because of four important findings:
- **I1.** Kept text (resources notes and extensions, `investigate`, stage `expect`, `followup` and two `ifWrong` hints) gives a teacher without answer access several answers and verdicts.
- **I2.** Three checks and two exit items are answered by text projected or spoken minutes before, or repeat a check.
- **I3.** The lab's Lesson 3 already uses the ∠1–∠8 numbering (the head-angle slider, a knowledge-check item and its `pair-name` trap), but 1.3 doesn't teach it, and 1.3's class activity numbers the four angles a different way.
- **I4.** Two teaching stages hold more than their 7 minutes.

**How the review was done:**
- The reviewer was independent. It wrote its own scripts in the scratchpad (`review-geo-u1/`) and didn't use `checks/u1.mjs` as its math check; it ran that script only to compare.
- It read the whole Drawing Board lab in code: `logic/questions.js` (the four lessons, their knowledge checks, the four practice generators for sheets 0–23, the final's four rounds), `logic/model.js`, `logic/workbench.js`, `drawing-board.js` (each lesson page's worked examples, predict-first steps, written response and badge rule) and `components/labs.js` (the slider, protractor, explorer and transversal explorer). It read the approved spec's A1, A2, A3, A6, A7 and the research brief named by its `previous:` line.
- **The reviewer's scripts:**
  - `math.mjs`: every numeric answer, every pair name through `pairName`, every set of eight angles through `transversalAngles`, every classification through `angleKind`, every equation through `linearPairX`/`equalX`; the line m figure, the box's corners (in 3-D), the transversal figure's label positions against the stated numbering; stage totals, counts and MTB share
  - `overlap.mjs`: every string the lab can show (10,692) against every class string (1,230, homework review excluded): angle expressions, equation coefficient pairs, lab-specific numbers, six-word phrases and scenario words
  - `angles-scan.mjs`: every class angle against the lab's head and seat angles and their partners, and every class number against the chart-length ranges
  - `traps.mjs`: the trap codes each lab lesson, its practice sheets and the final actually use
  - `strip.mjs`: a simulation of `lesson_without_answers()`, a piece search of every answer in what it keeps, and a scan of the public output
  - `render.mjs`: renders from the build bundle on disk at 1280 and 390 px; requests to `/private` refused
- Everything kept by the SQL was also read by hand as a teacher without answer access would see it.

## 1. Ratings

| # | Category | Rating | Key evidence |
|---|---|---|---|
| 1 | Math | **PASS** (nits N1, N11) | `math.mjs`: 285 assertions; the one failure is the script's own string match (a LaTeX `$` between the number and the word), checked by hand as correct. That covers every warm-up, check, guided step, practice, exit, activity answer, homework review and challenge, the foundation captions and worked examples, all six activity cards in 1.4 (pair name and verdict), and the transversal figure (t at 58.00°, every number label in its stated region). The 3-D box has no three collinear corners, and the named edge pairs and the edge parallel to the floor are as the plan states. Wording answers (naming, intersections, postulates, proofs) were checked by hand. The planner's script also passes (356). |
| 2 | Evidence alignment | **NEEDS REVISION** (I2) | Every plan has a 4-item warm-up from real earlier topics, three all-student whiteboard checks with thinking time and an `ifWrong`, model → together → try → try with a find-the-mistake, why-questions in each teach stage, linked representations (words, symbols, figures, the room, a class data table), 8–9 named misconceptions and a 3-item exit. But some checks are read off a projected table or repeat what was just said, and two exit items repeat checks (I2). |
| 3 | Lab fit | **NEEDS REVISION** (I3; nits N3, N7) | `homework.lab` is `drawing-board` in every plan, and the buttons link to `#plane`, `#chart`, `#angles`, `#parallel`. 35 of the lab's 36 trap codes are taught in the matching plan; `pair-name`, used in Lesson 3's knowledge check, is taught only in 1.4 (I3). The typed notation (↔AC, →CA, the bar), vertex-in-the-middle names, half degrees, tick-all and the lab's words are taught or glossed. No class item reuses a lab number, angle, expression, equation or story (§3, §4). Each lab lesson is about 17–19 graded items plus a 4–5 item sheet; "about 30 minutes" matches the spec's A1. |
| 4 | Timing | **NEEDS REVISION** (I4; nit N8) | All four total 50 (5/3/8/7/7/7/8/5). Practice climbs concept → standard → MTB → challenge and starts at the guided level. But 1.4 Teach 2 and 1.1 Teach 3 can't be done in 7 minutes (I4), and the 2-minute homework launches are tight (N8). |
| 5 | Curriculum | **PASS** | Every course-map skill is an objective and is taught (1.1 `name-figures`, `intersections`, `postulates`; 1.2 `segment-addition`, `measure-angles`, `angle-addition`; 1.3 `complementary-supplementary`, `vertical-angles`, `solve-angle-equations`; 1.4 `transversal-angles`, `prove-parallel`, `perpendicular`). Standards re-read on thecorestandards.org: HSG-CO.A.1, HSG-CO.C.9, 4.G.A.1, 4.MD.C.5–7, 7.G.B.5 and 8.G.A.5 exist and fit; they match the spec's A2. Warm-up `from` ids are real: `alg1.coordinate-plane`, `alg1.graphing-ordered-pairs`, `alg1.multi-step-equations`, `alg1.variables-on-both-sides`, `prior`, and the earlier geo U1 topics; no item uses its own lesson's content. |
| 6 | Sport honesty | **PASS** (nit N6) | MTB practice is 17–18% in every plan; every trail and bike item says "fictional", and each `mtb.assumptions` says the numbers are fictional and simplified. No brand appears. The definitions used (head angle, reach, stack, wheelbase, rear-center, ground trail) match brief F1–F7. Two statements go a little beyond the brief (N6). |
| 7 | Access | **PASS** (nits N2, N4, N5, N9) | Support, extension and ELL notes are concrete: a naming card, printed figures, a part–whole card, highlighted protractor scales, a relationship card, pre-drawn crossings, a transversal reference card and colored pencils, with sentence frames. Vocabulary is defined before use. Every figure has a caption that works as a text alternative. US spelling throughout; "centre" and "tyre" appear only in quotes as the lab's words. |
| 8 | Technical and privacy | **NEEDS REVISION** (I1; nit N10) | Build passes; check-site 837/837. Renders: 8 of 8 with 0 errors, no page overflow, no raw markup. The public `lessons.json` and the four topic pages hold no answer (0 of 190 answer strings; no answer piece in the four public entries). The SQL strips every answer field the plans use. But kept text gives answers away (I1). |

## 2. Findings

### Blockers

None.

### Important

- **I1. Kept text gives away answers and verdicts.** `lesson_without_answers()` keeps `resources.notes`, `resources.extend`, `activity.investigate`, every stage's `expect`, `homework.followup` and each check's `ifWrong`. A teacher without answer access can read off:
  - **1.1 `resources.notes[2]`** named and defined the kind of lines in the activity's second question; **`resources.extend[1]`** described the same kind of lines. Together they answer `activity.investigate[1]` and `resources.challenge[1]`.
  - **1.4 `activity.investigate[1]`** named the cards that fail, so it told the class which cards fail, which answers `investigate[0]` by elimination and gives half the sort. The **1.4 activity stage `expect`** then stated one card's verdict and its reason.
  - **Find-the-mistake answers named in `followup` and `expect`:** 1.2 `followup[1]`, 1.3 `followup[1]` and 1.4 `followup[1]` each name the mistake in that plan's Guided example 4, which is that example's answer; the guided stage `expect` in 1.3 and 1.4 (and, less directly, 1.1) points to the same diagnosis.
  - **1.2 Teach 1 and Teach 3 `ifWrong`** each name the value of x in check (c).
  - **1.4 Teach 1 `expect`** names the slip on exactly the pair check (c) asks about, with the question that resolves it.
  
  The planning report (§3) says no kept field works a check, exit or guided "try" item and every `ifWrong` is worded by the working; that claim needs correcting (N10).
  - **Fix:** word each by the working, not the result. For example:
    - 1.1: notes: "The activity's second question meets lines that never meet; let students decide whether they are parallel before naming them." Extend: "Find two classroom edges that never meet. Are they parallel?"
    - 1.4: investigate[1]: "Pick one card you put under 'not parallel' or 'can't tell' and explain what's missing." Activity `expect`: "Groups often judge a card by 'the angles are equal' alone. Ask them to name the pair first."
    - Followups: "If many slipped on Guided example 4, redo it with new numbers and ask students to name the relationship first." Guided `expect`: "Some accept the student's answer because the arithmetic is right. Ask them to check the relationship, not the sums."
    - 1.2 `ifWrong`: "… then ask whether x is the length asked for" / "… whether x is the angle".
    - 1.4 Teach 1 `expect`: "Some mix up alternate and same-side pairs. Ask: same side of t, or opposite sides?" without naming the check's pair.
- **I2. Checks and exit items answered by what was just projected or said** (P5, P10):
  - **1.1 Teach 2 check (a) and (d)** are the floor-and-wall and floor-and-ceiling pairs the teacher demonstrates in Teach 2's `teach` and that sit in the projected intersections table ("In the classroom" column); (c) is a row of the same table. The check then tests reading, not understanding.
  - **1.4 Teach 1 check:** all five pairs are listed by name in the foundation table the teacher has just shown (and in the vocabulary). **1.4 `exit[0]`** then repeats two of the check's five pairs.
  - **1.1 `exit[2]`** asks the general form of Teach 3 check (b)–(c), which the card-on-a-pencil demonstration and the door example also work.
  - **Fix (owner's choice):**
    - (a) **New contexts:** 1.1 check (a) and (d) use other pairs (a book's cover and a page; two opposite faces of a shoebox), and the teacher hides the table before the check; 1.4 Teach 1 check is done with the table covered, and `exit[0]` uses three pairs the check didn't ask; 1.1 `exit[2]` asks a transfer question (four points on a tabletop, one of them off the line through the other three: how many planes contain three of them?).
    - (b) **Keep the items, change the timing:** move the table and vocabulary display after the check in 1.1 and 1.4, and give 1.1's exit item a new context only.
- **I3. The lab's Lesson 3 uses the ∠1–∠8 numbering, and 1.3 teaches a conflicting one.**
  - In the lab, Lesson 3's head-angle slider labels the angles at S as ∠5 to ∠8 (spec A6, Lesson 3 item 6), and knowledge check `kc-ar-2` asks which pair are vertical angles among ∠5–∠8 and ∠1, on the numbered figure. Its wrong options carry `vertical-for-linear` and `pair-name` (feedback: "corresponding"). The 1.3 plan never shows this numbering; it arrives in 1.4. The 1.3 trap list in the unit report also leaves out `pair-name`.
  - The 1.3 class activity numbers the four angles "1 to 4 going clockwise", The next day, 1.4 (and the lab) number upper-left, upper-right, lower-left, lower-right, and the two numberings pair the angles differently. A student carrying the activity's numbering into the lab or 1.4 is set up for exactly the `vertical-for-linear` slip.
  - **Fix:** in 1.3, number the activity's angles the lab's way (upper left 1, upper right 2, lower left 3, lower right 4), with the investigate answer following. In the 1.3 homework launch, add one line: "The lab numbers the angles where the steering axis crosses the ground ∠5 to ∠8: upper left, upper right, lower left, lower right. Opposite corners are vertical angles." Add `pair-name` to the 1.3 traps (only the "different crossings" idea is needed tonight).
- **I4. Two teaching stages don't fit their 7 minutes** (P3):
  - **1.4 Teach 2:** the measures with parallel lines, the two-measures rule from ∠1 = 122°, chaining through a third angle, all four converses, the worked example (an equation and a near miss), four named slips, students filling all eight angles, two why-questions and a 3-part check with thinking time.
  - **1.1 Teach 3:** five postulates, three hands-on demonstrations and a partner try with the card, the door example (three parts), the desk demonstration, three slips, two why-questions and a 4-part check.
  - **Fix (owner's choice):**
    - (a) **Move work out:** in 1.4, take the worked example's equation into Guided example 2 (already an equation from a pair) and keep only its near miss in Teach 2; drop the students' eight-angle fill-in, which Guided example 1 repeats. In 1.1, drop the desk demonstration (check (d) and its `ifWrong` already use it) and the partner card try.
    - (b) **Rebalance minutes:** take 1 minute from 1.4 Teach 1 (naming only) and from 1.1 Teach 2, and give them to Teach 2 and Teach 3 respectively (stages still total 50).

### Nits

- **N1. 1.4 `practice[3]` gives ∠6 an obtuse measure,** but in the plan's reference figure (t leaning right) ∠6 is acute. The math is right for a left-leaning transversal, but a student using the projected figure will see a contradiction. **Fix:** change the given angle to an acute value, or say "in a figure where t leans left".
- **N2. 1.1 `practice[6]` reuses A, C, D, E** and says "no three are collinear", in the same lesson whose line m figure makes A, C and D collinear. **Fix:** use other letters.
- **N3. Lab words not glossed.** Lesson 1's practice sheets name the stack, the reach, the front-centre, the ground trail, the reach line and the seat line; Lesson 3 asks for the angle from "the vertical stack line". None is needed for the math, but a non-rider may stall. **Fix:** one line in the 1.1 `assign`: "Some sheets name other parts of the bike (stack, reach, seat line); you only need to read them as points, lines and segments", and gloss "stack line (vertical)" in 1.3's launch.
- **N4. Percents to the nearest tenth with no calculator.** 1.2's worked example, Teach 1 check (d), Guided example 3 and `practice[8]` need divisions such as a two-digit part over a three-digit whole. **Fix:** add calculators to 1.2's materials or support, or say "calculators allowed for percents".
- **N5. 1.2's activity sheet is described only in the stripped answers.** `activity.materials` (public and kept) says "the figures listed in the first answer below", which a teacher without answer access can't see. **Fix:** move the figure list into `activity.teacher` as a drawing brief (a segment with a point between, an acute, a right, a straight and an obtuse angle split by a ray), leaving the measured values in the answers.
- **N6. Two statements go beyond the brief.**
  - 1.1's homework launch says "the axle line runs through both wheel centers and the bottom bracket" as a general fact. On real bikes the bottom bracket usually sits below the axle line; the brief's A2 makes it a simplification. **Fix:** "in the lab's drawing, the axle line runs through …".
  - 1.3 `mtb.text[0]`: "Riders and reviewers call a smaller head angle 'slacker'." The brief's F1/F2 give the definition and ranges but don't quote the word. **Fix:** "A smaller head angle is called 'slacker'", or cite F1 as the lab does.
- **N7. Small echoes of the lab** (no shared item):
  - 1.4 `warmup[1]` is a vertical-angle equation with the same coefficients (4x and 2x) as the lab's `ar-vert-eq`, which students did the night before.
  - 1.3 Guided example 1 and `practice[9]` ask for "the angle on the other side of the …, along the …", the lab's `ar-supp` wording.
  - A combined expression in 1.2 Teach 1 check (c)'s working and 1.4's worked example coincides with an angle expression in the final's round D.
  - **Optional:** change the warm-up's coefficients and reword "on the other side".
- **N8. The 2-minute homework launches are tight.** Each holds a scripted hook, four to six glosses and the read-out of `LAUNCH_BOX`. **Optional:** move the glosses into `assign` with the "How the lab works" line and keep only the hook and the answer-box rule aloud (the Unit 9 fix).
- **N9. The parallel sign may not render clearly.** In the 1280 px render of 1.4's transversal caption, "m ∥ n" shows the sign as a single thin stroke at normal size. Not checked at higher zoom. **Fix:** check the glyph in Arimo, or write "m is parallel to n" in the caption.
- **N10. Unit report corrections, after the fixes:**
  - §3 "no spoilers" and "every `ifWrong` … never naming": not true of the cases in I1
  - §2 1.3 traps: add `pair-name`; §2 1.3 "what class teaches": add the ∠5–∠8 numbering (I3)
  - §1: the numbering is first needed in Lesson 3, not 1.4
- **N11. 1.4 Guided example 3 is ambiguous.** "At the first rail, the brace makes a 41° angle" doesn't say which of the four angles, and part (b) asks for "the alternate interior angle", which only exists if the 41° angle is interior. **Fix:** "makes a 41° interior angle with the first rail, on the left of the brace".

## 3. Lab fit, lesson by lesson

| Lab lesson (route), spec minutes | Graded items, then the sheet | Trap codes (lesson + sheets 0–23) | Taught in class | Gaps |
|---|---|---|---|---|
| 1 The Drawing Board (#plane), 30 | 13 (including 2 tick-all), a predict-first, the drawing explorer with 3-D view; 5 per relettered sheet | segment-line, ray-line, ray-order, collinear-plane, intersection-dim, postulate-count, line-in-plane, missed-one | All 8 (1.1 stages, foundation note, misconceptions). Typed ↔/→/bar forms, endpoint first, plane by three non-collinear points or a script letter, a line through a plane, parallel lines not meeting, tick-all. | N3 |
| 2 The Geometry Chart (#chart), 30 | 14 (two with two fields), a predict-first, the protractor and ruler; 4 per chart sheet | segment-subtract, segment-add-wrong, segment-part, const-dropped, sign-error, x-not-length, x-not-angle, wrong-whole, protractor-scale, classify-wrong, straight-obtuse, angle-subtract, angle-add-wrong | All 13. Two protractor scales, the straight angle, percent of the whole to the nearest tenth, mm. | N4 |
| 3 Slacker by Degrees (#angles), 30 | 13 (three with two fields), a predict-first, the slider, a written explanation; 4 per angle sheet | complement-for-supplement, supplement-for-complement, same-angle, vertical-supp, vertical-for-linear, linear-for-vertical, direction-slack, x-not-angle, **pair-name** | All but `pair-name`, and the ∠5–∠8 numbering the slider and `kc-ar-2` use. | I3, N3 |
| 4 Parallel Lines, One Steering Axis (#parallel), 30 | 15 (one tick-all), a predict-first, the transversal explorer (draft and second transversal); 4 per transversal sheet | pair-name, pair-supp-wrong, same-side-congruent, reason-wrong, close-enough, perp-guess, perp-parallel-swap, perp-shortest, plus same-angle, vertical-supp, supplement-for-complement, missed-one | All (the last four retrieved from 1.1 and 1.3). Positions not sizes, the lean the other way, chaining (needed for the final's ∠2/∠5 round), the converses, a 1° miss, a second transversal, the stack as a distance. | none |

**Final.** The Frame Drafter Certification (12 items, pass mark 10, first try) uses codes all taught across the four plans; no plan sets it, as the planner's open question 2 says.

**No lab item in class.** Class stories are a classroom box, a door, stools, trail-crew stakes and rails, a trail map, a sign post, a carpenter's tape, a wall rack, ladders, rafters, a kickstand, a ramp, scissors, a parking lot and a bike rack. No class figure uses the lab's bike, letters as its figure, head or seat angles (or their partners), chart lengths, bottom-bracket angles or equations. The `homework.review` questions quote the lab by design.

## 4. Check outputs (pasted; answer values omitted)

```
$ export PATH=~/.nvm/versions/node/v20.20.2/bin:$PATH

$ node scripts/build-teacher-curriculum.mjs
wrote 81 files and private-content/build/teacher-lessons.json (75 lessons). Upload with: node scripts/admin.mjs lessons-upload
(lessons.json md5 identical before and after; git status identical before and after)

$ node scripts/check-site.mjs
…
PASS  js/supabase-config.js is generated, not committed
PASS  No private tool sources in the repository
PASS  .gitignore covers .env, generated config and private-tools/

837/837 checks passed.

$ node scripts/lesson-plan-overlap.mjs private-content/lesson-plans/geo/u1-foundations-of-geometry.mjs drawing-board
geo.points-lines-and-planes        calculations also in the lab: none   decimals also in the lab: none
geo.segments-and-angles            calculations also in the lab: none   decimals also in the lab: none
geo.angle-relationships            calculations also in the lab: none   decimals also in the lab: none
geo.parallel-and-perpendicular-lines  calculations also in the lab: none   decimals also in the lab: none
No calculations shared with the lab.

$ node review-geo-u1/math.mjs                   (reviewer's own; kit angles.js, frac.js)
FAIL 1.1 practice[9] contains "…"               (string match only: a "$" sits between number and word; value checked correct)
t angle deg 58.00 …                             (every ∠1–∠8 label inside its stated region: 8 assertions pass)
NOTE 1.4 practice[3]: the given ∠6 is obtuse; in the drawn figure ∠6 is acute   (N1)
284 passed, 1 failed

$ node review-geo-u1/overlap.mjs                (10,692 lab strings: lessons, 4 × 24 sheets, 4 final rounds, workbench, page text)
expressions shared: 1 (a combined sum, not an angle expression in class; N7)
equation coefficient pairs like a lab pair: 4x/2x in 1.4 warm-up (vertical, as ar-vert-eq) and in 1.2 G1 / 1.3 G4 (other relationships); 5x/5x and 1x/3x in combined working
six-word phrases shared: standard definitions and postulates, the trap names, the 1.4 launch quoting the lab's hook,
  and "the angle on the other side of the …" (N7)
lab scenario words outside the launch, homework, mtb and vocab: none

$ node review-geo-u1/angles-scan.mjs            (class angles vs head/seat angles and partners; numbers vs chart-length ranges)
(no output: no hits)

$ node review-geo-u1/traps.mjs
plane    collinear-plane intersection-dim line-in-plane missed-one postulate-count ray-line ray-order segment-line
chart    angle-add-wrong angle-subtract classify-wrong const-dropped protractor-scale segment-add-wrong segment-part
         segment-subtract sign-error straight-obtuse wrong-whole x-not-angle x-not-length
angles   complement-for-supplement direction-slack linear-for-vertical pair-name same-angle supplement-for-complement
         vertical-for-linear vertical-supp x-not-angle
parallel close-enough missed-one pair-name pair-supp-wrong perp-guess perp-parallel-swap perp-shortest reason-wrong
         same-angle same-side-congruent supplement-for-complement vertical-supp
MISCONCEPTIONS 36

$ node review-geo-u1/strip.mjs
answer-like fields used: warmup[].a, stages[].check.a, guided[].steps, guided[].answer, practice[].a, exit[].a,
  exit[].why, activity.answers, homework.review[].a, resources.challenge[].a (+ foundation example steps/answer, teaching by design)
answer strings 190
whole answers in public lessons.json or the 4 pages: 0
answer pieces in the four public entries: 0
kept-field piece hits: common values (90°, 180°, 2°) and substrings (e.g. "28°" inside "128°"); read by hand: I1's cases

$ node review-geo-u1/render.mjs                 (bundle on disk; /private refused)
4 plans × 1280 and 390 px: 0 page errors, page overflow 0, no raw $ or \ markup, figures 2/2/1/2 each
homework links: #plane, #chart, #angles, #parallel
at 390 px the 1.3 relationship table scrolls inside its frame
figure screenshots (line m, box, ∠LEW, segment, crossing lines, transversal, perpendicular) checked against captions
requests to /private refused: 0 (none made)

$ node private-content/lesson-plans/geo/checks/u1.mjs   (planner's, comparison only)
356 passed, 0 failed

stage totals and counts (reviewer's count)
1.1–1.4 stages 5/3/8/7/7/7/8/5 = 50 | checks 3 | practice 11/12/12/11, MTB 18/17/17/18% | exit 3 | review 2 |
guided model > together > try > try, one MTB | homework 30 each (spec A1: 30)
```

| Check | Result |
|---|---|
| SQL `lesson_without_answers()` | Strips every answer field the plans use: `warmup.a`, `stages[].check.a`, `guided.steps` and `guided.answer`, `practice.a`, `exit.a` and `exit.why`, `activity.answers`, `homework.review.a`, `resources.challenge.a`. No `work` field is used. It keeps `teach`, `expect`, `ask`, `ifWrong`, `investigate`, `foundation`, `homework.before`, `followup` and the rest of `resources`; I1's leaks are there. |
| Standards | Re-read on thecorestandards.org (HSG/CO, 4/G, 4/MD, 7/G, 8/G pages), 2026-12-15. |
| Figures | Line m: A, C, D collinear, E off, C between. Box: E above A etc. as captioned, dashed hidden edges correct. ∠LEW: rays at 50° and 128°, labels in their arcs. Crossing lines: rays at 0° and 52°, each label in its angle. Transversal: numbering positions match the text. Perpendicular: DE square-marked, JL slanted. |
| Unit report | No answers found (read by hand). Its §4 lab spelling list is consistent with the code. Corrections listed in N10. |
| This review | Read by hand for answers: none. Numbers here are counts, minutes, percentages, coordinates of drawing aids, standards codes and the lab's own public values. |
| Git | `private-content/` is ignored. Nothing was staged, and nothing was changed apart from this file. |

## 5. What wasn't verified

- **The lab as a student:** not played in a browser. Every item, sheet and final round was generated in Node and the lesson pages were read in code; the night loads were estimated from item counts and the spec's minutes.
- **Timing:** judged from the content, not from a lesson taught in class.
- **The ∥ glyph (N9):** seen only in a normal-size screenshot.
- **Phone renders:** checked by measurement (overflow, clipping, raw markup) and figure screenshots, not by reading each full-page phone screenshot.
- **Algebra 1 warm-up sources:** the topic ids exist; whether `alg1.graphing-ordered-pairs` teaches horizontal distance wasn't checked in its plan (the item is easy either way).

## 6. Proposed fixes (approved 2026-12-15, applied: see §7)

1. **I1, I3:** as written in §2.
2. **I2:** choose option (a) or (b).
3. **I4:** choose option (a) or (b).
4. **Nits N1–N11** as written; N7, N8 and N9 are optional.

All fixes go in the private plans, apart from the unit report notes (N10). After the fixes:
- rebuild and re-run check-site
- re-run the reviewer's math, overlap, strip and render scripts
- append the results here

Then sign-off (Gate Q). The planner's open questions in the unit report §5 still stand: one night per lesson, the certification as a set assignment, the notation (I3 bears on it), and the skew-lines question in 1.1 (I1 bears on it).

## 7. Fixes applied (2026-12-15)

The owner approved: "approve all fixes, I2 option a, I4 option a". The question that asked for approval included N7–N9, so all of N1–N11 were applied. Every change is in the private plans, apart from N10 (the unit report). No lab was changed. No answer is quoted here.

| Finding | What changed |
|---|---|
| I1 | Kept text reworded by the method, not the result: 1.1 resource note and extension (the "never meet" lines are left for students to decide); 1.4 `investigate[1]` (each group explains one card of its own choosing; its answer lists every card's reason) and the activity's `expect`; the three follow-ups ("If many slipped on Guided example 4, redo it with new numbers, and ask students to name the whole / relationship / pair first"); the four Guided-examples `expect` lines; 1.2's two `ifWrong` hints ("ask whether x is the length/angle the question asks for"); 1.4 Teach 1 `expect` (no longer names a check pair). |
| I2 (a) | 1.1 Teach 2: the intersections table is covered before the check, and the check uses four pairs that are not in the table or the demonstration (a book's cover and a page, a pencil through paper, two crossed pencils, two opposite faces of a shoebox). 1.4 Teach 1: the pair table and the vocabulary are covered before the check, and `exit[0]` was changed so that it shares no pair with the check (the check itself is unchanged). 1.1 `exit[2]` is now a transfer item: four points on a tabletop, three of them collinear; which three-point sets name the plane, and why. |
| I3 | 1.3 uses the lab's numbering: Teach 2 introduces it (upper left 1, upper right 2, lower left 3, lower right 4), the "Crossing lines" activity has students number that way (its teacher text, student prompt and answer were corrected to match), the homework's "Words in the lab" line names ∠5–∠8 where the steering axis crosses the ground, and a `pair-name` misconception row and a `homework.before` item were added. |
| I4 (a) | 1.4 Teach 2 keeps only the worked example's near miss; the example's equation is finished at the start of Guided example 2. Students' task is now saying "equal" or "adds to 180°" for each pair, with a matching `expect`. 1.1 Teach 3 drops the desk demonstration and the partner card try: students watch each demonstration and restate the postulate. |
| N1 | 1.4 `practice[3]` gives an acute ∠6, as in the drawn figure. The worked example was also made to match the figure (∠4 obtuse, ∠6 acute), with a new equation; both drawings were reordered to match. |
| N2 | 1.1 `practice[6]` uses new letters (J, L, W, Y). |
| N3 | 1.1's "Words in the lab" line: other bike parts on the sheets (stack, reach, seat line, ground trail) are read as points, lines and segments. 1.3's line glosses the stack line as vertical. |
| N4 | 1.2 resource note and homework assignment: calculators are fine for percents (every lab page has one). |
| N5 | 1.2 `activity.materials` no longer points to the answers; the teacher notes describe the sheet to draw (the figures, not their measures). |
| N6 | 1.1's gloss says "in the lab's drawing, the axle line runs through…". 1.3 `mtb.text[0]`: "A smaller head angle is called 'slacker'." (no claim about who says it). |
| N7 | 1.4 warm-up 2 has new expressions (no longer the lab's 4x/2x pair). "The angle on the other side" is reworded in 1.3 Guided example 1, Guided example 3 and practice[9]. 1.2 Teach 1 check (c) has new numbers, so the combined sum no longer matches the lab. |
| N8 | Each launch's glosses moved into `homework.assign` as a "Words in the lab" line. Each launch now points to that line and keeps its hook and the answer-box rule. The `homework.before` "Words" items now cite the homework assignment. |
| N9 | 1.4 caption says "m parallel to n". |
| N10 | Unit report corrected: §1 (the numbering is first needed in Lesson 3; glosses are in the written assignment; the no-spoilers claim now records the I1 rewording), §2 (1.1 Teach 2 and 3, 1.3 Teach 2, the activity and a numbering row, `pair-name` added to 1.3's traps, 1.4 Teach 1 and 2, the "Lab words" rows), §3 (the check count). |
| N11 | 1.4 Guided example 3: "makes a 41° interior angle (between the rails), on the left of the brace". |

### Checks after the fixes

```
$ node private-content/lesson-plans/geo/checks/u1.mjs      (planner's; updated for every changed number and pair)
359 passed, 0 failed

$ node scripts/build-teacher-curriculum.mjs
wrote 81 files and private-content/build/teacher-lessons.json (75 lessons). Upload with: node scripts/admin.mjs lessons-upload

$ node scripts/check-site.mjs
837/837 checks passed.

$ node scripts/lesson-plan-overlap.mjs <plans> drawing-board
No calculations shared with the lab.   (every topic: calculations none, decimals none)

$ node review-geo-u1/math.mjs                   (reviewer's, unchanged)
FAIL 1.1 practice[9] contains "…"               (the same string-match false positive as before)
FAIL T1c contains "…"                           (the script hard-codes the old 1.2 check (c) numbers, changed by N7; the new values pass in the planner's check)
NOTE 1.4 practice[3] …                          (a fixed print line; the new ∠6 is acute, asserted in the planner's check)
283 passed, 2 failed

$ node review-geo-u1/overlap.mjs                (reviewer's; compared with its output before the fixes)
removed: the shared combined sum (N7), the 4x/2x pair in the 1.4 warm-up (N7), every "the angle on the other side" phrase (N7)
new: phrases in 1.3 and 1.4 homework.assign / homework.before only (the "Words in the lab" glosses, moved from the launches, N8)
left as before: the 4x/2x pair in 1.3 Guided example 4 and the 1x/3x pair in a 1.4 challenge (other relationships, as the review judged)

$ node review-geo-u1/strip.mjs                  (reviewer's; compared with the backup's run)
whole answers in public lessons.json or the 4 pages: 0
kept-text hits: unchanged apart from the general "180°" rule in 1.4 Teach 2's new students line, and fewer
given-value hits in 1.4 practice[3]

$ node review-geo-u1/render.mjs                 (from disk, nothing served from private-content/)
8 of 8 renders (4 plans × desk, phone): errors 0, no page overflow, no raw markup; requests to /private refused: 0

$ node review-geo-u1/traps.mjs
MISCONCEPTIONS 36 (pair-name now also taught in 1.3)
```

The planner's scratch scans were re-run as well: public answer leak 0 of 178, strip 0, partial-answer and decimal leak none, the generated-lab scan (no shared expressions; phrase changes limited to the moved glosses), the lab signature-number scan none, and the unit report answer scan 0 of 161. Renders were viewed: 1.3's homework panel shows the new "Words in the lab" line, and every figure is unchanged.

**Status:** fixes applied; independent re-check next, then sign-off (Gate Q).

## 8. Independent re-check (2026-12-15)

> No answers in this section.

A second, independent checker re-checked §7 against the plans themselves. It didn't rely on the planner's account or on `checks/u1.mjs`. Its own scripts are in the scratchpad (`recheck-geo-u1/`):
- `diff.mjs`: a field-by-field diff of the plans before the fixes and after them (74 changed fields)
- `math.mjs`: every changed number, recomputed with the kit's `angles.js` (`transversalAngles`, `pairName`, `linearPairX`, `equalX`, `supplement`, `complement`)
- `strip.mjs`: a simulation of `lesson_without_answers()`, plus a scan of the kept fields for answer tokens
- `kept.mjs`: every kept `expect`, `ifWrong`, `ask`, `investigate`, `followup`, note and extension, printed and read by hand
- `labdump.mjs`: 12,125 lab strings, from the lessons, the 4 × 24 practice sheets, the final's four rounds, the workbench and the page code, searched for every new expression and number
- `public.mjs`: a scan of the public output
- `mdscan.mjs`: a scan of this file and the unit report
- `schema.mjs`: `checkLesson` run on each plan

### Findings → status

| Finding | Status | Evidence |
|---|---|---|
| I1 | **Verified** | Every case listed in §2 was reworded by the method: 1.1 note and extension; 1.4 `investigate[1]` (with its answer marked "any of these") and the activity `expect`; the three follow-ups; the guided `expect` in all four plans; 1.2's two `ifWrong`; 1.4 Teach 1 `expect`. A token scan of all kept fields found only the general values (right angle, straight angle) and the activity's own card data. A hand read found no answer or verdict in the new text. One older hint is borderline (nit R7). |
| I2 (a) | **Verified** (with a wording slip in §7, R5) | 1.1 Teach 2: the table is covered before the check, and none of the four check pairs is in the table or the demonstration. 1.4 Teach 1: the pair table and the vocabulary are covered before the check. `exit[0]` shares no pair with the check (`math.mjs`). But it was `exit[0]` that changed; the check's pairs are as before. 1.1 `exit[2]` is a transfer item. |
| I3 | **Verified** | The kit's `place()`/`pairName()` number the angles upper left, upper right, lower left, lower right, and the lab's `kc-ar-2` matches. 1.3 Teach 2, the activity's teacher text, the student steps and its answer all use that numbering. No "clockwise" is left anywhere in the plans. The activity now starts from "a line across the page", so the numbering is well defined. The homework assignment's "Words in the lab" gives ∠5 to ∠8. There is a `pair-name` misconceptions row (and the foundation note), a `homework.before` item, and `pair-name` is in the unit report's 1.3 traps. |
| I4 (a) | **Verified** | 1.4 Teach 2 keeps only the near miss and hands the equation to the guided stage. Its students line is now "equal / adds to 180°". 1.1 Teach 3 dropped the desk demonstration and the partner try: its check (d) `ifWrong` still uses the desk, as the fix intended. Estimated time per stage: about 7 minutes each. Both stages remain full. The 1.4 guided stage (7 minutes) gained one short step. |
| N1 | **Verified** | `practice[3]`'s given angle is acute, as in the drawn figure. All three answers and reasons were recomputed. The worked example's two angles match the figure (obtuse / acute). Its x and both angles were recomputed, the near miss still misses by 1°, and the second drawing is reordered to match. |
| N2 | **Verified** | `practice[6]` uses new letters. (The new `exit[2]` reuses two of line m's letters: R4.) |
| N3 | **Verified** | The 1.1 assignment says other bike parts are read as points, lines and segments. The 1.3 assignment glosses the stack line as vertical. |
| N4 | **Verified** | The 1.2 resource note and the assignment allow calculators for percents. |
| N5 | **Verified** | `activity.materials` no longer points to the answers. `activity.teacher[0]` describes the sheet with no measures. |
| N6 | **Verified** | "In the lab's drawing, the axle line…" (1.1 assignment). 1.3 `mtb.text[0]` makes no claim about who uses the word. |
| N7 | **Verified, but one new echo** (R2) | The 1.4 warm-up no longer uses the lab's vertical-angle coefficients. No "other side" wording is left. The old combined sum is gone from 1.2 and 1.4, and no round of the final uses the new 1.4 expressions. But the new 1.2 Teach 1 check (c) reduces to the same equation and solution as the lab's Lesson 3 knowledge check `kc-ar-3`. |
| N8 | **Verified** | All four launches keep the hook, a pointer to "Words in the lab" and the answer-box rule. The glosses are in each `homework.assign`, and the `before` items cite the assignment. |
| N9 | **Verified** | The 1.4 caption says "m parallel to n". |
| N10 | **Mostly verified** (R6) | §1 says the numbering is first needed in Lesson 3. §1 records the I1 rewording. §2 has the 1.3 numbering row and `pair-name` in 1.3's traps, and the Teach 2/3, 1.3 Teach 2 and 1.4 Teach 1/2 lines are updated. One row is stale, and one example in §3 quotes a value (R6). |
| N11 | **Verified** | 1.4 Guided example 3 makes the given angle interior, on one side of the brace. Both the corresponding and the alternate interior angle are then defined (`pairName`), and the answer is unchanged. |

### New issues

**Important**

- **R1. This review's §2 quotes the pre-fix kept text verbatim, so the public file now carries what I1 removed.**
  - The quotes:
    - §2 I1 first bullet, quoting the old 1.1 `resources.notes[2]`: the definition of the kind of lines in the activity's second question.
    - §2 I1 second bullet, quoting the old 1.4 `investigate[1]`: the names of the cards that don't prove the lines parallel.
    - §2 I3 second bullet: which numbered angles are vertical and which a linear pair under the lab's numbering. That is now the 1.3 activity's answer, though it is also a general fact the lab teaches.
  - Together, the first two give the 1.1 activity's second answer and half of the 1.4 card sort, which is a public answer.
  - **Fix:** paraphrase the three quotes, for example:
    - "a note that defined the lines in the activity's second question"
    - "an investigate question that named the cards that fail"
    - "the two numberings pair the angles differently, so a student carrying the activity's numbering into the lab would misname the pairs"

**Nits**

- **R2. New lab echo from the N7 change (1.2 Teach 1 check (c)).** The new parts' constants cancel. That leaves the same equation, and the same x, as the lab's Lesson 3 knowledge check `kc-ar-3`, which students meet two nights later. `lesson-plan-overlap.mjs` doesn't catch it, because the lab computes that value. **Fix:** change the constants so they don't cancel and x comes out different. Re-run the lab-string search.
- **R3 (optional). 1.4 `exit[0]`.** It no longer shares a pair with the check. But two of its three pairs are ones students named in the activity's cards (and one is in the worked example) minutes earlier. **Fix:** swap one of them for a pair not named anywhere in the class.
- **R4. 1.1 `exit[2]` reuses two of line m's letters.** In the line m figure, one of them is on m and the other is off it. The exit makes both collinear with a third point. That is the same mismatch N2 fixed in `practice[6]`. **Fix:** use letters that aren't in the line m figure.
- **R5. §7's I2 row** says "the check's pairs changed". The check is unchanged; `exit[0]` changed. **Fix:** correct the wording.
- **R6. Unit report.**
  - The 1.3 table row "How angles change together; slacker means smaller" still cites the homework *launch*. The slacker gloss moved to the homework assignment (N8).
  - §3 "Privacy scans", last bullet: the example of a substring match quotes an "x =" value that is the answer to three items in this unit (1.2, 1.3 and 1.4). **Fix:** use a neutral example.
- **R7 (optional, older text). 1.4 Teach 2 `ifWrong`.**
  - For (b), it names the pair the question asks about.
  - For (c), "whether 1° matters there" points to the verdict.
  - Neither is a stated answer, but both are close to I1. **Fix:** "(b) ask the student to name the pair, then which converse fits it" and "(c) ask what the converse needs, exactly".

The unit report's slip names for the find-the-mistake examples (Sam, Jo, Lee, Ana) follow the convention of the signed-off Algebra 1 reports, so they aren't raised here.

### Commands and key output

```
$ export PATH=~/.nvm/versions/node/v20.20.2/bin:$PATH

$ node recheck-geo-u1/diff.mjs                  74 changed fields; every one traced to I1–I4, N1–N11 (none unexplained)
$ node recheck-geo-u1/math.mjs
geo.points-lines-and-planes 5/3/8/7/7/7/8/5 = 50   (same for all four plans)
45 passed, 0 failed                             (changed numbers, pair names, figure acute/obtuse, exit[0] vs check)
$ node recheck-geo-u1/schema.mjs                checkLesson: [] for all four plans
$ node recheck-geo-u1/strip.mjs                 kept-field token hits: right/straight-angle values and the activity's own card data only
$ node recheck-geo-u1/labdump.mjs + searches    12,125 lab strings; new expressions/numbers: no shared expression;
                                                one shared equation and solution (R2); other hits are substrings or other contexts
$ node recheck-geo-u1/public.mjs                answers 190; whole answers in lessons.json + the 5 geometry pages: 0; changed-item answer pieces: 0
$ node recheck-geo-u1/mdscan.mjs                unit report: one answer-valued token (R6); review: figure/given values only, besides R1 (by hand)

$ node scripts/lesson-plan-overlap.mjs private-content/lesson-plans/geo/u1-foundations-of-geometry.mjs drawing-board
No calculations shared with the lab.            (all four topics: calculations none, decimals none)

$ node private-content/lesson-plans/geo/checks/u1.mjs
359 passed, 0 failed

$ node scripts/build-teacher-curriculum.mjs
wrote 81 files and private-content/build/teacher-lessons.json (75 lessons). Upload with: node scripts/admin.mjs lessons-upload
(lessons.json md5 identical before and after; git status identical before and after)

$ node scripts/check-site.mjs
837/837 checks passed.
```

**What wasn't re-checked:**
- The renders: there was no figure geometry change apart from the 1.4 caption text and 1.3's instructions.
- The live SQL: no live-Supabase suite was run.

Nothing was staged or committed. Apart from this section, no file in the repository was changed.

**Verdict: fixes needed (small).**
- **R1 must be fixed before sign-off.** It is a redaction in this file's §2.
- **R2 and R6 are recommended.**
- **R3, R4, R5 and R7 are optional.**

The plans themselves are ready for Gate Q once R2 is decided.

### Re-check follow-up (2026-12-15)

Report-only fixes applied by the planner (no plan changed):
- **R1:** §2 I1 and I3 no longer quote the removed kept text or the activity's pairs; they are paraphrased.
- **R5:** §7's I2 row now says `exit[0]` changed and the Teach 1 check did not.
- **R6:** the unit report's 1.3 row cites the homework launch and assignment, and the privacy-scan example no longer uses a class answer.

R2, R3, R4 and R7 change the plans, so they wait for the owner's approval.

### Re-check fixes applied to the plans (2026-12-15)

The owner approved: "approve all re-check fixes". R2, R3, R4 and R7 are now in the private plans. No lab was changed.

- **R2:** 1.2 Teach 1 check (c) has new numbers. They were chosen by a search that rejects any expression, solving step or length used by the lab, and any value already in the lesson.
- **R3:** 1.4 `exit[0]` now asks a corresponding pair, a pair at one crossing, and a same-side pair. The alternate interior pair is still tested by `exit[2]`. One pair also appears in practice, which is ordinary retrieval.
- **R4:** 1.1 `exit[2]` uses letters that aren't in the line m figure.
- **R7:** 1.4 Teach 2's two `ifWrong` hints ask for the method.
- **Also corrected:** the planner's check script was testing the wrong angle pairs for 1.4's Teach 1 check and `exit[0]`. The plans were right; the script now tests the pairs they ask, and their wording.

```
$ node private-content/lesson-plans/geo/checks/u1.mjs
361 passed, 0 failed
$ node scripts/check-site.mjs
837/837 checks passed.
$ node scripts/lesson-plan-overlap.mjs <plans> drawing-board
No calculations shared with the lab.
$ node scripts/lesson-plan-scan.mjs <plans> drawing-board <both reports>      (new)
FAIL: 0     READ: 5, all judged fine (given values repeated in their own item, or general facts)
$ node scripts/lesson-plan-render.mjs <plans> <folder outside the repository>  (new)
8 of 8 renders clean.
```

**Status:** all findings and re-check items are closed.

## 9. Sign-off (Gate Q)

The owner signed off on 2026-12-15: "Geometry Unit 1 plans signed off". The four plans are now `published`; the build and site checks pass (361/0 math, 839/839 site). The owner uploads them with `node scripts/admin.mjs lessons-upload`.
