---
course: geo
unit: 7
stage: lesson-plans-review
status: review            # review → signed-off (Gate Q)
verdict: needs revision (no blockers)
reviewed_on: 2026-12-19
plans: private-content/lesson-plans/geo/u7-circles.mjs   # git-ignored; new plans, no parked/ step
planning_report: lesson-specifications/reports/lesson-plans/geo-u7-plans.md
lab: learning-lab/wheel-bench/ (the Circles lab: Lessons 1–5, the Unit 7 Final and the Unit 7 Report)
gate_p: approved 2026-12-19 ("approve the Geometry Unit 6, 7, 8 and 9 plans")
---

# Geometry Unit 7: Circles, lesson plans review

> No answers in this file. The repository is public, and the answers live only in the private plans.

**Verdict: NEEDS REVISION, by the rubric's rule.** No category fails and there are no blockers. Three categories need revision, all for small, fixable reasons:

- **I1 (lab fit).** In 7.1, one "teach this first" line says a skill is covered by a why-question that isn't in the plan, and nothing else in the 50 minutes covers it. The lab's Lesson 1 asks for it once.
- **I2 (timing).** 7.5 holds five objectives in one lesson. Its Teach 1 and Teach 3, and 7.4's Teach 3, each hold more than their 7 minutes.
- **I3, I4 (how the plans draw).** All three figures are drawn on numbered axes they don't need, which makes labels collide and, in 7.4, puts two different sets of numbers on one picture. In 7.5, half of the tangent-lengths formula is cut off at both widths.
- **I5 (privacy).** One kept line in 7.2 states the verdict of a warm-up answer that is stripped elsewhere.

Everything else is nits. The math is right everywhere: my own script recomputes 457 values and checks with the kit's engines and the lab's model, and none fails. Every next-day review question matches the lab's own values in code. No class calculation is one of the lab's. Both open points (the night order, and the final as night 6) are sound; see section 3.

**How the review was done:**
- The reviewer was independent. It wrote its own scripts in the scratchpad (`review-geo-u7/`) and ran the planner's `checks/u7.mjs` only to compare.
- It read:
  - all five plans in full, and the planning report
  - the rubric, the framework and `docs/TEACHER-CURRICULUM.md`
  - the approved spec's A1–A3 and its Lesson 4 section, and addendum 1
  - the lab in code: `logic/model.js` (the wheels, the practice spaces, the final's four rounds), every graded item, knowledge check, one practice sheet per lesson and one round of the final from `logic/questions.js` (dumped by script with prompts, rounding places, trap codes and solutions), the five lesson pages and the final's settings in `wheel-bench.js`, and the lock rules in the kit's `missions.js`
  - the course map's Unit 7 skills, and the course's topic list in `content/classes/curriculum.mjs`
- **The reviewer's scripts:**
  - `check.mjs`: every numeric answer recomputed from its givens and looked for in the plan field that holds it (warm-ups, checks, worked and guided examples, practice, exit tickets, challenges, activity answers, homework review). It uses `circles.js` (circumference, arc length, circle, sector and band areas, working back to a diameter, radius or angle, gap and arc measures, inscribed angles from point numbers, opposite angles, chord and secant angles, tangent lengths, chord pieces, the secant–tangent rule, the half-chord), `triangles.js`, `polygons.js`, and the lab's `model.js` for the review questions. It also checks the topic order, titles, stage totals, check counts, warm-up sources, exit and review counts, guided phases, the MTB share, the themed-name ban, each homework's lesson number, and the three figures' geometry (true radii, true angle labels, true right angles and tangent length).
  - `dump-lab.mjs`: every lab item's prompt, type, level, rounding and traps, by lesson, plus a practice sheet and a final round.
- Every kept `expect`, `ifWrong`, investigate, follow-up, note and extension line was read by hand, as a teacher without answer access would see it.
- All three figures were looked at, at desktop and phone width, and parts of two whole plans.

## 1. Ratings

| # | Category | Rating | Key evidence |
|---|---|---|---|
| 1 | Math | **PASS** | `check.mjs`: 457 passed, 0 failed. That covers circumferences exact and rounded, bands, working back, turns and counters; circle, band and sector areas, sector angles and area ratios; arc measures, arc lengths, rolling and working back to angles; central and inscribed angles from point numbers, inscribed triangles and quadrilaterals (each angle at its own vertex), the inscribable test and regular polygons; tangent lengths both ways, chord pieces, the half-chord, and the inside and outside angle rules. Every worked and guided example was also read by hand against its steps. The planner's script agrees (497 passed). |
| 2 | Evidence alignment | **PASS** (see I2, N3) | Each plan has a 4-item warm-up from real earlier topics, never today's content, with answers straight after and 2 minutes for the last night's lab questions. Each has a prediction launch voted by every student, and three whiteboard checks with thinking time and an "if many miss it" line that names a question to ask. Guided practice runs model → together → try (MTB) → try (find the mistake). There are why-questions in every teach stage. Ideas are linked across rolled objects, cut sectors, string, protractor and compass work, figures, formulas and words. Each plan names 7–11 misconceptions, matched to the lab's trap codes, and builds one into a check and a guided example. Each has a 3-question exit ticket sorted for the next day. |
| 3 | Lab fit (homework) | **NEEDS REVISION** (I1; nits N4, N5) | Each homework is the topic's own lab lesson, named by number and topic, and the page links it. Overlap script: no calculations shared with the lab. Every lab item (15 + 10 + 12 + 9 + 12 graded, the knowledge checks, the practice sheets and the written note) was matched to a teach step, check, guided example or homework line; the lab's words and answer-box rules are in each assignment. All ten review questions match the lab's values in code. One "before" line in 7.1 points to class coverage that doesn't exist (I1). |
| 4 | Timing and pacing | **NEEDS REVISION** (I2) | Every plan's stages are 5/3/7/7/7/8/8/5 = 50. Practice climbs concept → standard → MTB → challenge. Most stages fit. Three teach stages don't: 7.5 Teach 1 and Teach 3, and 7.4 Teach 3. Homework is about 30 minutes a night, the spec's figure. |
| 5 | Curriculum and standards | **PASS** (nit N6) | Objectives cover all 15 of the unit's skills in the course map. The standards are the ones the approved spec confirmed for each skill (7.G.B.4, HSG-GMD.A.1, HSN-Q.A.1, HSG-C.A.2, HSG-C.A.3, HSG-C.B.5, HSG-MG.A.1, HSG-MG.A.3; HSG-C.A.4 is "related" in the spec). Every warm-up `from` is a real earlier topic (Units 1, 3, 4, 5, 6 and earlier Unit 7 topics) and matches what that topic taught. The plans follow the course's topic order. |
| 6 | Sport authenticity and honesty | **PASS** (nit N7) | The only real-world claims are the ones in the lab and its approved brief: the rim sizes (Michelin, Park Tool), the sensor chart (Garmin), and the BikeRadar quotation, which is word for word the lab's. Every MTB number is labelled fictional; each plan carries the "geometry only, no riding advice" line; the step is called a geometry case. Two of twelve (or thirteen) practice items are MTB, well under 60%. No brand is presented as a fictional one. |
| 7 | Access and differentiation | **PASS** | Support, extension and language support are concrete for each topic (cards, a unit ladder, a fraction wheel, printed numbered circles, sentence frames, pre-taught words with a gesture). Vocabulary is defined before use, and the lab's words are glossed in each assignment. Each figure has a full caption. The figure legibility points are under category 8 (I3). |
| 8 | Technical and privacy | **NEEDS REVISION** (I3, I4, I5) | Build and check-site pass (949/949). The public `lessons.json` and pages hold no answers (only counts, the assignment, the "why" and the activity's objective and materials). `lesson_without_answers()` strips every answer field the plans use. Scan: FAIL 0, READ 17, judged in section 4. The render tool reports 10 of 10 clean, but looking at the pictures finds label collisions in the figures (I3) and a formula cut off (I4), and reading the kept text finds one line that gives a stripped verdict (I5). The unit report has no answers. No themed names: the plans say "the Circles lab", "Unit 7 Final" and "Unit 7 Report" throughout. |

## 2. Findings

### Important

**I1. 7.1 `homework.before`: the band's thickness worked backwards isn't taught.**
- **Where:** `geo.circumference`, `homework.before` (the line about a band's thickness from two diameters), against Teach 2.
- **The case:** the line says this is covered by "the mirror run backwards" in Teach 2's why-question. Teach 2's two why-questions are about why the frame counts twice and why dividing undoes multiplying; neither runs the mirror backwards, and no check, guided example, practice or exit item does either. The lab's Lesson 1 has one advanced item that needs it (the customer's tire height from the rollout diameter and the rim).
- **Fix:** add the backwards case in one place: a third why-question in Teach 2 ("the whole mirror and the glass are both measured: how wide is the frame?"), or a part (d) on the Teach 2 check. Then point the "before" line at it.

**I2. Three teach stages hold more than 7 minutes; 7.5 is the densest lesson of the unit.**
- **Where:** `geo.tangents-and-secants` Teach 1 and Teach 3; `geo.central-and-inscribed-angles` Teach 3.
- **The case:**
  - 7.5 Teach 1 has the reason for the right angle, the corner worked example, the two-tangents rule and its 180° argument, three named slips, two why-questions and a four-part check.
  - 7.5 Teach 3 has the crossing-chords rule, the level-chord worked example, both angle rules (new, with no worked example and no figure before the check), five named slips and a four-part check. The two angle rules get about two minutes between them.
  - 7.4 Teach 3 has the quadrilateral worked example, the test for an inscribed quadrilateral, regular polygons from every kth point with two kinds of angle, four named slips and a three-part check.
  - Each is nearer 9–10 minutes as written. 7.5's activity (two compass circles, four ruled lines, four measurements and four formula values in about 6 minutes) is also tight.
- **Fix (one of):**
  - Trim inside the lesson: in 7.5, cut the Teach 1 check to two parts (the 180° rule and one other; the rest are in the exit ticket and the guided examples), hand out the 10 cm circle ready-drawn for the activity, and move the two angle rules out of Teach 3 into Guided example 2 (which already uses the outside rule), with one check part instead of two. In 7.4, move the regular-polygon part of Teach 3 to the warm-up's interior-angle item plus one check part.
  - Or the owner decides to give 7.5 two days (the framework allows a split only by the owner's decision). Day 6 is already a review day with no plan, so the unit would run to eight days.
- Either way, add a small figure or a numbered-circle case for the inside-angle rule (see N4).

**I3. The three figures are drawn on numbered axes, and labels collide.**
- **Where:** the figures in 7.2, 7.4 and 7.5 (`foundation`, the `graph` blocks). None of them is a coordinate figure.
- **The case:**
  - 7.5 (the main session's nit, confirmed, plus one more): the label P sits on top of an axis tick number, and the radius label runs into the vertical axis and its tick number.
  - 7.4: the point label at the top sits beside an axis tick number, so the two read as one two-digit number; and axis tick numbers appear a short distance from point labels with the same digits. This figure is projected for the launch and all of Teach 1, where students count point numbers.
  - 7.2: the centre label touches the inner-radius segment (minor).
- **Fix:** set `axes: false` on all three figures (the Unit 1 figures already do). That removes every collision. Then nudge the centre label in 7.2.

**I4. Half of the tangent-lengths formula is cut off.**
- **Where:** `geo.tangents-and-secants`, `foundation`, the "Tangent lengths" formula block.
- **The case:** the block holds two formulas side by side. At desktop width the second is cut off part-way through its last words; at phone width it is off the screen entirely. The block scrolls sideways, which is why the render tool (which exempts formula blocks) reports it clean, but on a projector or a printout the secant rule isn't visible.
- **Fix:** split it into two formula blocks, one per rule. When doing so, look at the other long word formulas at phone width (7.3's two and 7.4's one); they weren't each inspected.

**I5. One kept line gives the verdict of a stripped warm-up answer.**
- **Where:** `geo.area-of-circles`, `stages[3].expect` (Teach 2's look-for).
- **The case:** warm-up item 3 ends with a yes-or-no question, and its answer is stripped for unverified teachers. The look-for line in Teach 2 restates that comparison as a plain statement, which gives the verdict. The scan flagged the numbers; the sentence is what gives it away. It is low-stakes (a prior-knowledge warm-up), but it is the same pattern Unit 5's review fixed.
- **Fix:** reword to point at the item without stating its result ("Point to warm-up item 3 and ask what it showed").

### Nits

- **N1. 7.5 worked example wording.** The corner example asks how far the centre is "above the floor plan's wall lines", which is hard to parse. "How far is the centre from each wall" says it.
- **N2. 7.1 extension pre-empts 7.2's challenge.** The second extension task in 7.1 is the same problem as a 7.2 practice challenge, asked for the diameter instead of the radius. Change one of them.
- **N3. 7.3 non-whole gap angles appear only in the practice bank.** Every class check and example uses a whole-number gap; the lab's rim has a gap with two decimal places. One check part with a 16- or 32-part circle would cover it. (7.4's notes already warn that the lab's gap differs.)
- **N4. 7.5 inside-angle rule from point numbers.** Class gives the two arcs directly; the lab's item names two chords by hole numbers and asks for the angle facing one arc, so students must find the opposite arc themselves. One numbered-circle case in class (or the figure suggested in I2) would cover it. The lab's lesson and hints teach it too.
- **N5. 7.5 distance to the centre from a tangent and a radius.** One lab knowledge-check item runs the tangent triangle the other way (the hypotenuse is asked). Class only meets it inside Guided example 1's check step. It is plain Pythagoras, so a sentence in Teach 2 is enough.
- **N6. HSG-C.A.4 on 7.5.** It is a (+) construction standard that the spec marks "related"; the plan lists it without that note and never constructs a tangent. Mark it related, or drop it.
- **N7. The pump-track rollers are far bigger than real ones.** The guided example and the practice item in 7.5 use rollers several metres high. They are labelled fictional, but a rider would notice. Scale them down (the same circle rule works with a roller under a metre high and a radius of a few metres).
- **N8. 7.5 follow-up could say how the final passes.** The night-6 line gives the length and the no-calculator rule, but not that the lab counts first tries only, has a pass mark, and offers new rounds for a retry. A teacher setting it as the end-of-unit check will want that. (See also open point 2.)
- **N9. "Join every kth point of n" (7.4 foundation).** True when k divides n. Say so, or a student will try a pair of numbers where it doesn't.

## 3. The open points

**1. Night order (lab Lessons 1, 4, 2, 3, 5). Sound.**
- The lab doesn't lock lessons: no lesson has a `requires` rule, and only the final waits for all five.
- Lesson 4 (night 2) uses only the two wheels from Lesson 1. Its prompts give both radii in cm, its sectors are given in degrees, and its page and questions make no reference to Lessons 2 or 3. The class lesson teaches the sector fraction itself.
- Lesson 2 (night 3) uses the wheels' circumferences from Lesson 1. Lesson 3 (night 4) uses the gap angle from Lesson 2, done the night before. Lesson 5 (night 5) uses the rim template and arcs from Lessons 2 and 3, both done. So no lab lesson assumes one that hasn't been done.
- The order also helps: the sector fraction (night 2) is retrieved in 7.3's warm-up as the model for arc length.
- The one practical risk is a student opening the next number along on night 2. The plans handle it three ways: the assignment names the lesson by number and topic and says to follow the name, the teacher opens the right lesson on the board, and the topic page links straight to it. 7.1's notes also give the whole order. I'd keep the course order.

**2. Night 6: the final and the report after a review day. Sound, and consistent with Unit 5.**
- The follow-up's description matches the lab in code: fifteen questions, three from each lesson, no calculator (the site's calculator steps aside on a final), answers in terms of π accepted, then the one-page report.
- Every item type in the final is taught in class and practised in the lab's lessons; the plans practise exact answers in terms of π in every lesson, and the follow-up reminds the class about scaled Pythagorean triples for the tangent item.
- Two small additions would help (N8): say how the final passes, and put a few no-calculator items into the day-6 review, because every class check allows a calculator and the final needs two-digit squares and a non-whole gap angle by hand.
- As in Unit 5, there is no Mathlete plan for day 6; the follow-up says so and gives the review its opening and its source (the exit tickets sorted "not yet").

## 4. The checks, as run

- **This review's check:** `457 passed, 0 failed`.
- **The planner's check** (`checks/u7.mjs`): `214 numeric statements in the math markup worked out`, `35 worked and guided examples: answer lines checked against their steps (6 labelled parts)`, `497 passed, 0 failed`.
- **Overlap** (`lesson-plan-overlap.mjs … wheel-bench`): `No calculations shared with the lab.` Decimals flagged for context: the π approximation the plans warn against, two rounding precisions, and the activity's paper-circle radius squared. All are givens or rounding words.
- **Scan** (`lesson-plan-scan.mjs … wheel-bench geo-u7-plans.md --kept`): `5 plans, 223 answer strings, 11004 lab strings, 1 report(s)`, `FAIL: 0`, `READ … 17`.
  - One is a unit conversion the lab also uses: harmless.
  - Thirteen are givens, rounding words or general facts that share a token with an answer: harmless.
  - Two point at 7.2's Teach 2 look-for line: the numbers are givens, but the sentence gives a verdict (I5).
  - One (7.4) is worth knowing but harmless: the activity's expected central angle and its half are the same values as an arc and an angle in a public worked example on the same 20-point circle. It is a measuring activity, not an assessed answer, and any teacher can work it out from the theorem.
  - All kept text for the five plans was read in full. Besides I5, the "if many miss it" lines ask questions and don't state results.
- **Build** (`build-teacher-curriculum.mjs`): `wrote 109 files and private-content/build/teacher-lessons.json (103 lessons).` No change to the working tree's file count.
- **check-site:** `949/949 checks passed.`
- **Public files:** the five Unit 7 entries in `content/teacher-curriculum/lessons.json` hold the overview, the warm-up count, and the homework's lab, minutes, assignment and "why" only. No answer field, and no lab answer in the generated pages.
- **SQL:** `lesson_without_answers()` strips practice answers, exit answers and reasons, guided steps and answers, activity answers, warm-up answers, check answers, homework review answers and challenge answers: every answer field these plans use.
- **Render** (`lesson-plan-render.mjs`, from disk, never served): `10 of 10 renders clean` (no overflow, no raw markup, no wide math outside formula blocks). Looking at the pictures: the three figures at both widths (I3), the 7.5 foundation at both widths (I4), and parts of 7.1 at desktop width and 7.5 at phone width read well otherwise: tables fit, checks and look-fors are distinct, and the homework block is complete.

## 5. What wasn't verified

- The lab wasn't done in a browser as a student. Lab fit was checked against the spec and the code: every prompt, rounding place, trap code, one practice sheet per lesson and one round of the final. The other three final rounds were read as data in `model.js`, not as prompts.
- The whole-page screenshots are over 19,000 pixels tall and show capture seams lower down, so not every section of every plan was inspected as a picture. All figures were; the long word formulas in 7.3 and 7.4 at phone width were not (see I4).
- Print and worksheet modes weren't rendered.
- The standards weren't re-fetched from thecorestandards.org. They were checked against the spec's 2026-12-06 confirmation.
- The research brief was checked for the quoted facts by search, not re-read in full; the plans' real-world claims were compared with the lab's own fact cards, which come from it.
- Whether 30 minutes a night holds for a real class wasn't measured. It is the spec's estimate; Lesson 1 has the most items.
- Whether the Unit 7 Report opens before the final is passed wasn't checked (7.5's notes say it unlocks with the final).
- No live database, upload or SQL was run. Nothing was committed or staged, and nothing but this file was changed.

## 6. Fixes

None made. The findings above wait for the owner's approval.

## 7. Sign-off (Gate Q)

<!-- signed_off_on, sign_off_note: the owner's words -->
