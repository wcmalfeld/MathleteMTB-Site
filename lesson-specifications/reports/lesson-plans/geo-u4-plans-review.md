---
course: geo
unit: 4
stage: lesson-plans-review
status: signed-off
verdict: fail (one blocker, a one-line fix; fixes applied)
reviewed_on: 2026-12-18
plans: private-content/lesson-plans/geo/u4-quadrilaterals-and-polygons.mjs   # git-ignored; moved up from parked/ at Gate Q
replaces: private-content/lesson-plans/geo/quadrilaterals-and-polygons.mjs (five format 1 plans; retired at Gate Q as quadrilaterals-and-polygons.mjs.retired)
planning_report: lesson-specifications/reports/lesson-plans/geo-u4-plans.md
lab: learning-lab/wayfinder/ (routes #quads, #parallelograms, #rectangles, #regular, #angles)
gate_p: approved 2026-12-18 ("approve the Unit 4 plans and the race-venue concept")
fixes_approved: 2026-12-18 ("approve the Lap Map spec and all Unit 4 fixes")
fixes_applied: 2026-12-18
signed_off_by: owner
signed_off_on: 2026-12-18
sign_off_note: "Unit 4 plans signed off, and run the four SQL files"
published: 2026-12-18 (moved up from parked/, status published; built)
---

# Geometry Unit 4: Quadrilaterals and Polygons, lesson plans review

> No answers in this file. The repository is public, and the answers live only in the private plans.

**Verdict: FAIL, by the rubric's rule.** One category fails, because of one wrong answer. It is a one-line fix, and the plans are otherwise strong.
- **B1.** In 4.5, the worked example "finding n" has an answer line whose part (a) disagrees with the step worked just above it. The step is right; the summary line is wrong. Worked examples are kept for every teacher and are likely projected, so students would see it.
- **Important:** a check's answers are named in its kept `ifWrong` text (I1); two teaching stages hold more than their minutes (I2); 4.4's inscribed-polygon activity can't reliably show what it is meant to show (I3); and two sentences in 4.3's MTB text aren't in the research brief (I4).

Everything else is nits. The plans fit the lab closely. Every trap code that Wayfinder's Lessons 1–5 use (with their practice sheets) is named and taught in the matching plan. Every next-day review question matches what the lab really asks. No class item reuses a lab number set or scenario.

**How the review was done:**
- The reviewer was independent. It wrote its own scripts in the scratchpad (`geo-u4-review/`). It didn't use `checks/u4.mjs` as its math check; it ran that only to compare.
- It read:
  - all five plans in full, and the planning report
  - the whole Wayfinder lab in code: `logic/questions.js` (every graded item, knowledge check, practice-sheet generator and the final), the lesson pages and worked examples in `wayfinder.js`, the tool names and text in `components/labs.js`, and the polygon-name list in `logic/model.js`
  - the approved spec's A1–A4, A6 and A7, and the research brief's facts (F1–F11) and modelling section
- **The reviewer's scripts:**
  - `check.mjs`: every numeric answer (warm-up, checks, worked examples, guided steps, practice, exit, activity, homework review, challenge and extension), recomputed from its givens. It uses `polygons.js` (`interiorSum`, `regularInterior`, `regularExterior`, `sidesFromExterior`, `sidesFromInterior`, `sidesFromSum`, `midpoint`, `fourthVertex`, `quadName`, `dist2`, `regularArea`), `triangles.js` (`hypotenuse`, `special3060`, `surdText`), `line.js` (`slopeBetween`) and plain arithmetic for the octagon cut and the inscribed polygon. It also checks every grid shape's name with `quadName`, the heptagon figure's drawn exterior angle, the convexity of the 4.5 figures, stage totals, check counts and the MTB share. It compares each worked example's answer line with its own steps.
  - `lab.mjs`: every lab item's prompt, type, level and trap codes, by lesson, with the practice sheets and the knowledge checks
  - `strip.mjs`: the answer fields the plans use; a simulation of `lesson_without_answers()`; a search of the kept text for answer values (each hit read by hand); and a search of the public `lessons.json` from the draft build
- Everything the SQL keeps (`expect`, `ifWrong`, `ask`, `investigate`, `followup`, notes, extensions, the worked examples) was also read by hand, as a teacher without answer access would see it.

## 1. Ratings

| # | Category | Rating | Key evidence |
|---|---|---|---|
| 1 | Math | **FAIL** (B1) | `check.mjs`: 342 assertions pass and 1 fails. The failure is B1, a worked-example answer line that disagrees with its own step. Everything else is right: the trapezoid, kite, parallelogram, rectangle, rhombus and square values, the grid names and fourth corners, the octagon cut (exact and to the hundredth), the apothem areas, the angle measures, every find-n (including the "no polygon" cases), and the inscribed 16-gon's side, apothem and area. The planner's script passes (350), but it only checks math markup, and B1 sits in plain text. |
| 2 | Evidence alignment | **PASS** (nits N2, N3) | Every plan has a 4-item warm-up from real earlier topics, with no item on its own lesson's new content. Each has three all-student whiteboard checks with thinking time and an `ifWrong`, and three covering their reference (tree, table, names). Guided practice runs model → together → try (MTB) → try (find the mistake). Each teach stage has why-questions. The representations are linked: folds, a jointed frame, floor tape, inscribed polygons, a walked loop, figures, tables and words. Each plan names 9–12 misconceptions, and each has a 3-item exit ticket. Two checks have small wording problems (N2, N3). |
| 3 | Lab fit | **PASS** (nits N1, N6) | `homework.lab` is `wayfinder` in all five plans, one lesson a night, 30 minutes (spec A1: 30 per lesson; 11–12 graded items, a 3-item knowledge check and a 2–3 item practice sheet). All of the lab's trap codes are taught in the matching plan (§3). So are the lab's "exactly one pair" trapezoid, its kite with no equal opposite sides, tick-all, placing points on the design grid, roots typed exact or to the hundredth, a height in feet from inches, the two-box and yes/no items, and the written answer. Every `homework.review` item matches the lab's own values (checked in code). One tool name in 4.5 doesn't exist in the lab (N1). |
| 4 | Timing | **NEEDS REVISION** (I2, I3; nits N10, N11) | All five total 50 (4.1, 4.2: 5/3/8/7/7/7/8/5; 4.3: 5/3/8/7/7/7/8/5; 4.4: 5/3/7/8/7/7/8/5; 4.5: 5/3/8/8/7/6/8/5). Practice climbs concept → standard → MTB → challenge and starts at the guided level. But 4.2 Teach 2 and 4.4 Teach 2 can't be done in their minutes (I2), and 4.4's activity doesn't fit its 6 working minutes (I3). |
| 5 | Curriculum | **PASS** (nit N9) | All 15 course-map skills are objectives and are taught. The standards were re-read on thecorestandards.org on 2026-12-18 for HSG-CO (C.10, C.11, D.13), HSG-GPE (B.4, B.5) and 7.G (B.5, B.6). 5.G.B.3, 5.G.B.4, 8.G.B.7 and HSG-MG.A.1 were checked against the spec's 2026-12-04 confirmation. All exist and fit; HSG-CO.D.13 in 4.4 is "related" at most (N9). Warm-up `from` ids are real earlier topics (`geo.parallel-and-perpendicular-lines`, `geo.triangle-angle-relationships`, `geo.triangle-congruence`, `geo.pythagorean-theorem`, `geo.special-right-triangles`, `alg1.slope-and-rate-of-change`, `alg1.variables-on-both-sides`, `alg1.multi-step-equations`, earlier Unit 4 topics, `prior`). The midpoint formula (course Unit 9) is taught as new in 4.2, and its note says so. |
| 6 | Sport honesty | **NEEDS REVISION** (I4; nit N8) | MTB practice is 2 items per plan (14–17%), plus one MTB guided example each. Every jump, pad, frame, flag, medal, track and fence says "fictional". The MUTCD shape claims (4.1, 4.3, 4.4) match brief F1, F2 and F4, and the difficulty symbols match F9 and F10. No brand appears. But two sentences in 4.3 state workshop practice that isn't in the brief (I4). |
| 7 | Access | **PASS** | Support, extension and ELL notes are concrete for each topic: a family-tree card, grid paper, a number line for the midsegment, a proof-list card, an arrow for the fourth corner, the diagonal table, shading one right triangle, a conversion strip, a names card, a fold-the-corner square, a corners/turns card, and sentence frames. Vocabulary is defined before use. All 13 figures have captions that work as text alternatives, and the figures match them (kite pieces, trapezoid, the heptagon's three angles, the octagon cut, the turns). |
| 8 | Technical and privacy | **NEEDS REVISION** (I1; nits N4, N5) | Build: 85 files, 79 lessons, no schema errors. check-site: 929/930 with the drafts in (the expected Gate Q artefact), and 930/930 after the swap back. Renders: 10 of 10 clean. The public `lessons.json` has no answer field and 0 whole answers. The SQL strips every answer field the plans use. The unit report has no answers. But one check's answers are in kept text (I1). |

**The check-site FAIL (drafts in).** "Every topic in the current quarter has a published lesson plan" fails for the five Unit 4 topics. That is only because, for this one build, the old published plans were set aside and the drafts are still `review`. It goes away at Gate Q. In the normal state, check-site passes 930/930 (confirmed after the swap back).

## 2. Findings

### Blockers

- **B1. 4.5, `foundation`, worked example "finding n": the answer line contradicts the steps.**
  - Step (a) divides correctly and gets the right number of sides. The summary `answer` line then gives a different number for (a).
  - Parts (b)–(d) are right.
  - A teacher reading the summary, or a class seeing it projected, gets two different answers to the same question, minutes before Teach 3's check asks the same kind of question. Worked examples are kept for every teacher (by design), so the error isn't limited to verified teachers.
  - **Fix:** make the answer line's (a) match step (a) (recomputed in `check.mjs`). Also add a test to `checks/u4.mjs` that compares each worked example's `answer` with the numbers its `steps` end on: the planner's script checks math markup only, so it missed this plain-text line.

### Important

- **I1. 4.4 Teach 2 check: the kept `ifWrong` names the answers to parts (a) and (c).**
  - The `ifWrong` tells the teacher what to do if a student's (b) equals a particular value, naming two values. Those values are the answers to (a) and (c).
  - `ifWrong` is kept by `lesson_without_answers()`, so a self-signed-up teacher without answer access can read them.
  - **Fix:** say it without numbers: "If (b) is the same as your (a), ask whether one corner can be more than 180°. If (b) is the same as your (c), point to a corner and ask whether it is the turn or the corner."
- **I2. Two teaching stages hold more than their minutes** (P3). Estimated from what each holds:
  - **4.2 Teach 2 (7 min):**
    - the idea of a converse
    - an eight-row table, each row with a reason
    - two counterexamples drawn
    - students copying the five proofs and sketching both counterexamples
    - two why-questions
    - a four-part check with thinking time

    About 9–10 minutes.
  - **4.4 Teach 2 (8 min):**
    - the angle sum introduced from warm-up item 1 (the owner's default: brief here, proved in 4.5)
    - the heptagon figure with all three kinds of angle
    - why the exterior and central angles are equal
    - the 18-gon worked example in four steps
    - students copying three formulas and marking a sketch
    - two why-questions
    - a three-part check

    About 9–10 minutes.
  - **Fix (owner's choice):**
    - (a) **Move work out.** In 4.2, give the table as a printed card, so students sketch only the two counterexamples, and take the "why" for each row aloud only for the three rows the lab uses. In 4.4, put the angle-sum line on the warm-up answer slide and do the 18-gon example's sum and interior angle only, leaving the exterior and central check to Teach 2's check.
    - (b) **Rebalance minutes.** Take a minute from each plan's activity (8 → 7) and give it to that Teach 2. The stages still total 50.
- **I3. 4.4's activity ("Polygons in a circle") can't reliably show its conclusion, and doesn't fit its time.**
  - Students step a protractor round 16 times at an angle that is not a whole degree, join the points, measure a side and the apothem to the millimetre, and work out an area, all in about 6 minutes.
  - The investigate question then asks how the 16-gon's area compares with the circle's. The true gap is under 3% of the area. Rounding the side alone to the nearest millimetre moves the computed area by more than that. So many pairs will find their 16-gon bigger than its circle, or equal to it: the opposite of the point.
  - **Fix:** use a regular 12-gon, with whole 30° steps, in a circle of radius 8–10 cm. The gap from the circle is then clearly larger than the measuring error, and the fractional steps are gone. Hand out the circle with its centre marked. Keep the 100-gon "what if" question. Recompute the activity answers.
- **I4. 4.3 `mtb.text[0]`: two sentences aren't in the research brief.**
  - "a blank that is slightly out of square is wasted" is a claim about sign shops.
  - "Trail builders square up a frame the same way carpenters do, by measuring both diagonals" is a claim about trail crews.
  - Neither is among the brief's facts (F1–F11). The brief has only the modelling line that a blank is a true rectangle when both diagonals measure the same.
  - **Fix:** "A sign blank should be a true rectangle. Measuring both diagonals is a quick test: if they match, the corners are right angles." Drop the trail-builder sentence, or label it as the lesson's suggestion, not a fact.

### Nits

- **N1. 4.5 homework assignment: "the corner stepper" isn't in the lab.** The loop walker has a slider labelled "Corners" that redraws a regular loop. No tool is called a corner stepper. **Fix:** "the Corners slider in the loop walker redraws a regular loop with more or fewer corners".
- **N2. 4.5 Teach 3 check (b) begins "Its corners…".** Read after (a), "its" means the same polygon. But that polygon's corners can't be the value given, so a careful student is stuck. **Fix:** "(b) Another regular polygon's corners are…".
- **N3. 4.3 Teach 3 check (c)** asks for the most exact name from the diagonals while the diagonal table from Teach 1 is still on the board. **Fix:** add "Cover the diagonal table" to the check, as 4.1 and 4.2 do with theirs.
- **N4. Two kept `ifWrong` lines in 4.5 name an intermediate value.** Teach 1 check (c) and Teach 3 check (d) each say which quotient a student who forgot to add 2 will write. It isn't the final answer, but it is one step from it, for teachers without answer access. **Fix:** "If the answer is the sum ÷ 180, ask what that counts."
- **N5 (optional). 4.3 `resources.notes[1]`** gives the diagonal for the half-scale version of the activity, while the activity's own answers are stripped. It is a teacher note, not a student question. Leave it, or move the value into `activity.answers`.
- **N6. 4.4 misconceptions** name "giving the exterior angle for the interior one" but not the reverse. The lab's Lesson 4 practice sheets (interior and exterior in two boxes) trap the reverse too. Teach 2's `ifWrong` covers it only implicitly. **Fix:** add the row "Giving the interior angle when the turn is asked for" (4.5 already has it).
- **N7. 4.4 Teach 2 `expect`:** "a 18-gon" → "an 18-gon".
- **N8. 4.5 `mtb.text[0]`** says the turns of any loop ridden one way add to one full turn. That holds when every turn goes the same way; the plan's own note limits it to convex loops. **Fix:** add "…when every turn goes the same way".
- **N9. 4.4 cites HSG-CO.D.13** (construct an equilateral triangle, a square and a regular hexagon inscribed in a circle). The lesson inscribes polygons with a protractor, not a construction. The spec marks it "related". **Fix:** say "related" in the unit report, or drop it from 4.4.
- **N10. 4.5's timing is tight in two places.**
  - The activity has each student measure every corner and every turn of a 5- to 8-sided polygon, up to 16 protractor readings, in about 6 minutes. The owner's default keeps the activity; capping it at 5 or 6 sides, or splitting corners and turns between partners, keeps it to time.
  - Guided practice has 6 minutes for four examples.
- **N11. 4.1 Teach 1 (8 min) is full.** It builds a seven-family tree with "must have" lists that students copy, settles the vote, gives the definitions and names four slips, then runs a four-part check. A printed tree for students to annotate would save copying time.
- **N12. Unit report corrections.**
  - §3 says two shared calculations remain. The overlap tool reports three: the angle-sum formula in both 4.4 and 4.5, and one division in 4.4 that is a substring of a different division in the lab. The explanation is right; the count isn't.
  - §3 describes the planner's math check without saying that it doesn't read plain-text answer lines (B1).

**Kept planning-report decisions.**
- **The trapezoid definition:** the 4.1 teacher note works. It is accurate, it matches the lab's knowledge check, which asks exactly this, and it tells teachers to follow their school's book.
- **The angle sum in 4.4:** the lab's Lesson 4 does use the sum before Lesson 5 proves it (confirmed in the hints of its interior-angle item). The brief introduction works, apart from the time it takes (I2).
- **4.5's drawing activity:** it works with N10's trim.

## 3. Lab fit, lesson by lesson

| Lab lesson (route), spec minutes | Graded items, then the sheet | Trap codes (lesson, knowledge check and sheets) | Taught in class | Gaps |
|---|---|---|---|---|
| 1 Sorting the Sign Shapes (#quads), 30 | 12 (two tick-all, three two-box), the shape sorter, the trapezoid stretcher, a written answer; 3 per sign sheet | name-general, name-wrong, trap-inclusive, hierarchy-reversed, missed-one, midseg-sum, midseg-one-base, trap-angle-equal, diag-wrong-run, kite-diag-split, area-no-half, base-angles-supplementary | All 12. Most exact name, turned square, "exactly one pair", kite pieces read off a grid, a leg given as a root, a diagonal from the overhang and height, an equation from equal base angles, the written answer (followed up next day). | none |
| 2 The Slash Marker (#parallelograms), 30 | 12 (four multi-box, one tick-all, two point placements, one yes/no); 2 per marker sheet | opposite-consecutive, consecutive-equal, diag-full-half, sum-360, prove-insufficient, missed-one, slope-rise-only, midpoint-sum, vertex-order, slant-height | All 10. Half of a root diagonal, placing a point, the draft's two tests, base × height. | none |
| 3 Square and True (#rectangles), 30 | 12 (one tick-all, one two-box, two choices), the diagonal tester; 2 per blank sheet | add-legs, half-diagonal, rect-eyeball, square-diag-double, side-for-diagonal, rhombus-not-square, full-diagonals, area-no-half, bisect-forgot, name-wrong | All 10. A height in feet from inches, source tags, diagonals "as long as the sides" in the tick-all. | none |
| 4 The STOP Octagon (#regular), 30 | 11 (one tick-all), the polygon fan, the corner cutter; 3 per face sheet (one with two boxes) | name-wrong, regular-equal-angles, rhombus-not-square, missed-one, sum-not-each, exterior-for-interior, interior-for-exterior (sheets), thirds, apothem-width, area-no-half, square-area, slant-height | All, the reverse angle slip only implicitly (N6). Square counted as regular, the cut corner's equation, the apothem three ways, a given height and a given apothem. | N6 |
| 5 Closing the Loop (#angles), 30 | 11 (one two-box, one yes/no), the loop walker; 2 per loop sheet | n-not-minus-2, sum-360, n-count-wrong, interior-for-exterior, exterior-for-interior, find-n-180, find-n-interior, not-whole-n | All 8. The fifth corner and fifth turn, n from a sum, the equation with the largest angle. | N1 |

**No lab item in class.** The class contexts are paper shapes, a tabletop's side view, flags, a jointed frame, a bike-wash stand, a ramp panel, bridge railings, floor tape, a landing pad, a poster, a start deck, a jump box, an octagon from 50 cm, 30 cm, 20 cm and 12 in squares, hexagonal pads, medals, a pavilion, pump-track laps and a fenced skills park. None uses the lab's sign set, arrow kite, slash marker, draft, rhombus marker, Basin Loop, kiosk or final rounds. The class's polygon side counts avoid the lab's.
- The overlap tool's three shared calculations are explained in N12. Its bare decimals are coordinates, halves and givens in unrelated items.
- The `homework.review` questions quote the lab by design. All ten were checked against `questions.js` and `model.js`, and match.
- Teach 1 check (a) in 4.4 asks polygon names that the lab's naming sheets also ask. That is vocabulary, with only a dozen names to choose from, so it is fine.

**The planner's lab problems (unit report §4), checked in code.** Nothing in the lab was changed.
- **"The angle sum comes before its proof":** confirmed. Lesson 4's interior-angle item uses the sum in its hints.
- **"No errors found in Wayfinder Lessons 1–5":** no math errors were found either, and `test-wayfinder.mjs` passes 66/66. One thing for the lab workflow, which the planning report doesn't mention: the worked examples in Lessons 3, 4 and 5 work out the very values that the next graded items ask:
  - Lesson 3: the plaque's diagonal
  - Lesson 4: the octagon's corner and side
  - Lesson 5: the loop's fifth corner

  This is the same pattern Unit 3's review found in Panel Point. It doesn't affect the plans.

## 4. Check outputs (pasted; answer values omitted)

```
$ export PATH=~/.nvm/versions/node/v20.20.2/bin:$PATH
$ git status --short            (before)
?? curriculum/mtb-research/geometry-u9-coordinate-geometry.md
?? lesson-specifications/reports/lesson-plans/geo-u4-plans.md

# Swap: geo/quadrilaterals-and-polygons.mjs renamed aside (.aside, skipped by the build);
# parked/u4-quadrilaterals-and-polygons.mjs moved up to geo/. md5 of both recorded first.
$ node scripts/build-teacher-curriculum.mjs
wrote 85 files and private-content/build/teacher-lessons.json (79 lessons). Upload with: node scripts/admin.mjs lessons-upload

$ node scripts/check-site.mjs
NOTE  Frame the Line: 5 of 5 photo credits are still blank (logic/film.js)
FAIL  Every topic in the current quarter (2) has a published lesson plan  (5 missing: geo.properties-of-quadrilaterals,
      geo.parallelograms, geo.rectangles-and-rhombuses, geo.regular-polygons, geo.interior-and-exterior-angles)
929/930 checks passed.      (expected while the drafts are unpublished; clears at Gate Q)

$ PUPPETEER_DIR=<scratchpad> node scripts/lesson-plan-render.mjs <drafts> <scratchpad>/geo-u4-review/render
ok   properties-of-quadrilaterals desktop/phone   sections 12, figures 3, overflow false, rawMarkup [], wideMath []
ok   parallelograms desktop/phone                 sections 12, figures 3, overflow false
ok   rectangles-and-rhombuses desktop/phone       sections 12, figures 3, overflow false
ok   regular-polygons desktop/phone               sections 12, figures 3, overflow false
ok   interior-and-exterior-angles desktop/phone   sections 12, figures 2, overflow false
10 of 10 renders clean.

# Restore: both files moved back; md5 identical to before.
$ node scripts/build-teacher-curriculum.mjs
wrote 85 files and private-content/build/teacher-lessons.json (79 lessons). …
$ node scripts/check-site.mjs
930/930 checks passed.
$ git status --short            (after: identical to before, apart from this file)

$ node scripts/lesson-plan-overlap.mjs <drafts> wayfinder
geo.properties-of-quadrilaterals   calculations also in the lab: none   decimals (check context): one
geo.parallelograms                 calculations also in the lab: none   decimals (check context): one
geo.rectangles-and-rhombuses       calculations also in the lab: none   decimals (check context): one
geo.regular-polygons               calculations also in the lab: the angle-sum formula; one division (a substring of a different lab division)
geo.interior-and-exterior-angles   calculations also in the lab: the angle-sum formula
3 calculation(s) also in the lab      (all read: N12)

$ node scripts/lesson-plan-scan.mjs <drafts> wayfinder lesson-specifications/reports/lesson-plans/geo-u4-plans.md --kept
5 plans, 232 answer strings, 10772 lab strings, 1 report(s)
FAIL: 0
READ: 5   (answer in kept text: 5; all read: activity and frame givens in 4.2 and 4.3, the half-scale note (N5),
           and two 4.5 formulas restated as method. The scan doesn't see I1: the values there are written
           as plain numbers that its parser didn't pair with the check's answer)

$ node private-content/lesson-plans/geo/checks/u4.mjs        (planner's, comparison only)
176 numeric statements in the math markup worked out
29 equations in x checked at the solution given
350 passed, 0 failed

$ node <scratchpad>/geo-u4-review/check.mjs                  (reviewer's own)
MISMATCH 4.5 worked example "finding n": answer line (a) disagrees with the recomputed value      (B1)
342 passed, 1 mismatched

$ node scripts/test-wayfinder.mjs
66 passed, 0 failed.

$ node <scratchpad>/geo-u4-review/strip.mjs
answer fields: warmup[].a, stages[].check.a, guided[].steps, guided[].answer, practice[].a, exit[].a, exit[].why,
  activity.answers, homework.review[].a, resources.challenge[].a     SQL strips each: yes (10 of 10); no `work` field
kept-text hits: 73 number matches, read by hand: givens of other items and coincidences, except
  4.4 stages[3].check → two answer values in its ifWrong                                     (I1)
  4.5 stages[2].check and stages[4].check → an intermediate quotient in the ifWrong           (N4)
public lessons.json (draft build), U4 entries: 5; keys id, title, hook, minutes, grade, status, summary, standards,
  image, objectives, question, mtb, activity (no answers), counts, format, warmup (a count), homework (lab, minutes,
  assign, why); answer keys present: none; whole answers: 0
```

| Check | Result |
|---|---|
| SQL `lesson_without_answers()` | Strips every answer field the plans use (above). It keeps `foundation` (worked examples, by design), `teach`, `expect`, `ask`, `ifWrong`, `investigate`, `homework.before`/`assign`/`followup` and the rest of `resources`. I1 and N4 are in `ifWrong`, and B1 is in a worked example. |
| Public `lessons.json` | No answer field and no whole answer in the U4 entries. The homework assignment's root-typing example isn't an answer in any class or lab item. |
| Standards | Re-read 2026-12-18: [HSG/CO](https://www.thecorestandards.org/Math/Content/HSG/CO/), [HSG/GPE](https://www.thecorestandards.org/Math/Content/HSG/GPE/), [7/G](https://www.thecorestandards.org/Math/Content/7/G/). |
| Figures | Looked at on desktop: the family tree, the kite (pieces and right angle as captioned), the heptagon (its exterior angle measured in `check.mjs`), the octagon cut from a square, and the four turns. The rest were checked by the render's measurements. |
| Unit report | Read by hand: no answers. Two small corrections (N12). |
| This review | Read by hand for answers: none. Its numbers are counts, minutes, percentages, standards codes, item ids and trap codes. |
| Git | `private-content/` is ignored. Nothing was staged or committed. The only change in the repository is this file. |

## 5. What wasn't verified

- **The lab as a student:** not played in a browser. The items, sheets and knowledge checks were generated in Node, and the lesson pages were read in code. The night's load was judged from item counts and the spec's 30 minutes.
- **Phone renders:** checked by the render's measurements (overflow, raw markup, wide math), not by reading each full-page phone screenshot.
- **Timing:** judged from content, not from a lesson taught in class.
- **Some standards:** 5.G.B.3, 5.G.B.4, 8.G.B.7 and HSG-MG.A.1 weren't re-fetched; they rest on the spec's 2026-12-04 check.
- **The I3 measurement claim** is a calculation (the sensitivity of the area to a 1 mm reading), not a classroom trial.

## 6. Fixes applied (2026-12-18)

The owner approved every finding on 2026-12-18 ("approve the Lap Map spec and all Unit 4 fixes"): B1, I1–I4 and N1–N12. The fixes were made in the private plans (`geo/parked/u4-quadrilaterals-and-polygons.mjs`), their check script (`geo/checks/u4.mjs`) and the unit report. The plans stay `status: 'review'` and stay in `parked/`. The old published file is untouched until Gate Q.

| # | What changed |
|---|---|
| **B1** | 4.5's "finding n" worked example: the answer line's part (a) now matches step (a). `checks/u4.mjs` gained a test that compares every worked and guided example's plain-text answer line with its own steps: every number in the answer must come from the steps or the question, and a labelled part, such as (a), must use only numbers from the step with the same label. It checks 31 examples, with 4 labelled parts. With the old line put back for a moment, the test failed on exactly that part (2 failures); with the fix, it passes. |
| **I1** | 4.4 Teach 2 check: the kept `ifWrong` now uses no numbers. It says, if (b) is the same as the student's (a), ask whether one corner can be more than 180°; if (b) is the same as their (c), ask whether the angle pointed at is the turn or the corner. |
| **I2** | **Option (a), chosen by default:** the owner approved the fix without picking between the review's two options, so the first one was used. The activities keep their minutes. **4.2 Teach 2:** the proof table is handed out as a printed card, one per student. Students stick it in and sketch only the two counterexamples. The "why" is said aloud only for three rows: both pairs parallel (the slope test), diagonals bisecting each other (the midpoint test), and one pair both parallel and equal. The check now says to cover the table and turn the card over, and a teacher note says to print the card. **4.4 Teach 2:** the angle-sum line goes on the warm-up answer slide, under item 1. The 18-gon worked example is trimmed to the sum and one interior angle, so the exterior and central angles are first met in the check. |
| **I3** | 4.4's activity is now a regular 12-gon in a printed circle of radius 8 cm with its centre marked. Its central-angle steps are whole degrees, and the circle is handed out. The answers were recomputed. The gap between the polygon's area and the circle's is more than twice the worst case of a 1 mm misreading of both the side and the apothem; both check scripts test this. The first investigate question now asks why every side is equal (congruent triangles from the centre), not for an angle, and the 100-gon question is kept. The stage text, the outcomes and the teacher note were updated to match. |
| **I4** | 4.3 `mtb.text[0]` now uses the review's wording: a sign blank should be a true rectangle, and matching diagonals are a quick test. The sign-shop waste claim and the trail-builder sentence are gone. The MUTCD diamond sentence (brief F4) stays. |
| **N1** | 4.5 homework: "the Corners slider in the loop walker redraws a regular loop with more or fewer corners" (the slider is labelled "Corners" in `components/labs.js`). The "Words" line and the unit report now use the same name. |
| **N2** | 4.5 Teach 3 check (b) now starts "Another regular polygon's corners are…". |
| **N3** | 4.3 Teach 3 check now opens with "Cover the diagonal table." |
| **N4** | 4.5 Teach 1 check (c) and Teach 3 check (d): the `ifWrong` now says "if the answer is the sum ÷ 180, ask what that counts". No quotient is named. |
| **N5** | 4.3 `resources.notes[1]` now gives only the half-scale size. The half-scale diagonal moved into the first activity answer, which is stripped. |
| **N6** | 4.4: a misconception row for giving the interior angle when the turn is asked for. The "Watch for this" note and Teach 2's named slips now include the reverse too. |
| **N7** | "an 18-gon". |
| **N8** | 4.5 `mtb.text[0]`: the turns add to one full turn "when every turn goes the same way". |
| **N9** | Kept in the plan. The unit report now says HSG-CO.D.13 is only *related* to 4.4 (a protractor, not a construction), as the spec marks it. |
| **N10** | 4.5's activity is capped at 5 or 6 sides, and goes from 8 to 7 minutes. Guided practice goes from 6 to 7 minutes. The stages still total 50 (5/3/8/8/7/7/7/5). |
| **N11** | 4.1 Teach 1: students annotate a printed copy of the family tree instead of copying it. A teacher note says to print one per student. |
| **N12** | Unit report §3 now gives the overlap count as three (the angle-sum formula is counted once in each of 4.4 and 4.5, plus the substring division). It also says the math check's numeric walk reads only math markup, not plain-text answer lines, and describes the new answer-line test. The math-check output after the fixes is added. The unit report's 4.4 activity line and open question 3 were updated to match I3 and N10. |

**Reviewer's script.** `check.mjs` was updated where a fix changed what it checks. The 16-gon activity lines were replaced by the 12-gon: the step, side, apothem, area, area from the rounded measurements, the circle, and the gap against measuring error. A new line confirms that the 18-gon example is trimmed (I2). The 18-gon exterior-angle line was dropped, because the example no longer states that value.

**For the owner (not a defect, but worth knowing).** The 12-gon that I3 asked for is one of the side counts the lab's Lesson 4 practice sheets use: one sheet asks a regular dodecagon's interior and exterior angles. The activity's step angle is given in the instructions, and no investigate question asks for an angle, so students don't do that calculation in class. But a student who notices that the step is also the dodecagon's turn will have one value from that sheet. The other inscribed polygons with whole-degree steps don't avoid this. A 15-gon's step is the value in the lab's own find-n item, and an 18-gon is the worked example. A 20-gon, and anything with more sides, comes too close to the circle to beat measuring error. So the 12-gon was kept, as the review recommended.

### Re-run outputs (2026-12-18; answer values omitted)

```
$ export PATH=~/.nvm/versions/node/v20.20.2/bin:$PATH

$ node private-content/lesson-plans/geo/checks/u4.mjs
176 numeric statements in the math markup worked out
29 equations in x checked at the solution given
31 worked and guided examples: answer lines checked against their steps (4 labelled parts)
440 passed, 0 failed
  (with the old B1 answer line put back for a moment: 2 failures, both on that line's part (a); then restored)

$ node <scratchpad>/geo-u4-review/check.mjs                  (reviewer's, updated for I2 and I3)
346 passed, 0 mismatched

$ node scripts/lesson-plan-overlap.mjs <plans> wayfinder
geo.properties-of-quadrilaterals   calculations also in the lab: none   decimals (check context): one
geo.parallelograms                 calculations also in the lab: none   decimals (check context): one
geo.rectangles-and-rhombuses       calculations also in the lab: none   decimals (check context): one
geo.regular-polygons               calculations also in the lab: the angle-sum formula; one division (substring)   decimals: two
geo.interior-and-exterior-angles   calculations also in the lab: the angle-sum formula   decimals: one
3 calculation(s) also in the lab      (unchanged from the review; explained in N12 and the unit report)

$ node scripts/lesson-plan-scan.mjs <plans> wayfinder geo-u4-plans.md geo-u4-plans-review.md --kept
5 plans, 232 answer strings, 10772 lab strings, 2 report(s)
FAIL: 0
READ: 6   (all answer-in-kept-text, each read in context:
           4.2 a midpoint coordinate in one item that is a given elsewhere (unchanged);
           4.3 the activity's taped sizes (givens, unchanged);
           4.3 the half-scale size, now named in the activity answers (N5) and given in the note: a given;
           4.4 the new activity's step angle, given in the student instructions (I3): a given;
           4.5 two formulas restated as method in kept teaching text (unchanged).
           The earlier half-scale-diagonal line is gone. The I1 and N4 lines no longer name any value.)
Kept text read in full for all five plans: no answer can be worked out from it.

# Swap: geo/quadrilaterals-and-polygons.mjs → .aside; parked/u4-…mjs moved up to geo/ (md5 of both recorded first)
$ node scripts/build-teacher-curriculum.mjs
wrote 85 files and private-content/build/teacher-lessons.json (79 lessons). Upload with: node scripts/admin.mjs lessons-upload
$ PUPPETEER_DIR=<scratchpad> node scripts/lesson-plan-render.mjs <drafts> <scratchpad>/geo-u4-fixes-render
ok   properties-of-quadrilaterals desktop/phone   sections 12, figures 3, overflow false, rawMarkup [], wideMath []
ok   parallelograms desktop/phone                 sections 12, figures 3, overflow false, rawMarkup [], wideMath []
ok   rectangles-and-rhombuses desktop/phone       sections 12, figures 3, overflow false, rawMarkup [], wideMath []
ok   regular-polygons desktop/phone               sections 12, figures 3, overflow false, rawMarkup [], wideMath []
ok   interior-and-exterior-angles desktop/phone   sections 12, figures 2, overflow false, rawMarkup [], wideMath []
10 of 10 renders clean.        (no figure was changed by these fixes)

# Restore: both files moved back; md5 of both identical to before the swap.
$ node scripts/build-teacher-curriculum.mjs
wrote 85 files and private-content/build/teacher-lessons.json (79 lessons). …
$ node scripts/check-site.mjs
NOTE  Frame the Line: 5 of 5 photo credits are still blank (logic/film.js)
930/930 checks passed.
$ git status --short            (after: identical to before; no generated file changed)
```

**What's left.** Nothing from this review is open. Next is the owner's Gate Q sign-off. At Gate Q, the old `geo/quadrilaterals-and-polygons.mjs` is retired (renamed), the drafts move up from `parked/` and are set to `published`, the site is rebuilt, and the lessons are uploaded.
