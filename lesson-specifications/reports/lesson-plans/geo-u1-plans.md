---
course: geo
unit: 1
stage: lesson-plans
status: approved         # draft → approved (Gate P) → review signed off (Gate Q)
approved_on: 2026-12-15
approval_note: "approve the Unit 1 plans"
written_on: 2026-12-15
plans: private-content/lesson-plans/geo/u1-foundations-of-geometry.mjs   # git-ignored
checks: private-content/lesson-plans/geo/checks/u1.mjs                   # git-ignored
replaces: nothing (Geometry Unit 1 had no plans)
---

# Geometry Unit 1: Foundations of Geometry, lesson plans

> No answers in this file. The repository is public, and the answers live only in the private plans.

There are four format-2 plans, one per topic (`curriculum/lesson-plans/framework.md`). Each is a 50-minute class lesson. Afterwards, students do that topic's lesson of **Drawing Board** (`learning-lab/drawing-board/`) as homework.

**These are new plans.** Geometry Unit 1 had no plans before. The two older Geometry files (`triangles.mjs`, `quadrilaterals-and-polygons.mjs`, format 1) cover other topics and weren't touched.

The lessons from the Algebra 1 reviews were applied in the first draft:
- **Lab items read from the code.** Every Drawing Board item was read from `logic/questions.js`, `logic/model.js`, `logic/workbench.js` and the lesson pages in `drawing-board.js`. That includes the four lessons and their knowledge checks, the four practice-sheet generators (24 sheets each), the final's four rounds, and the workbench cards.
- **Taught in class.** Everything the lab assumes is taught or retrieved inside the 50 minutes, including the lab's notation: lines typed as ↔AC, rays as →CA with the endpoint first, segments with a bar, angles with the vertex in the middle, and the lab's numbering at a crossing (upper left, upper right, lower left, lower right), first needed in Lesson 3 (∠5 to ∠8 where the steering axis crosses the ground) and then ∠1 to ∠8 on a transversal in Lesson 4.
- **Traps.** Every one of the lab's 36 misconception codes is taught in the plan for its topic (§2), in a stage, the foundation's "Watch for this" note and the misconceptions table.
- **No lab items in any form.** A new scan compares every class string with every question the lab can show: numbers, angle expressions and six-word phrases (§3). The lab's figure letters (R, B, F, P, Q, S, G, H, K, U, Z, V, N, T), head and seat angles and their partners, chart lengths and equation patterns are kept out of class items.
- **No spoilers:**
  - No teaching stage or foundation works a check, exit or guided "try" item. A scan of angle and "x =" tokens found five places where an example's number equaled a class answer elsewhere in the same plan; all were changed (§3).
  - Every `ifWrong` hint is worded by the student's working, never by naming a wrong answer.
  - Activity notes give only the card data; the activity verdicts are in the answers.
  - The kept teacher text (stage "expect" lines, follow-ups, resource notes and extensions, activity prompts) is worded by the method, not the result. The first draft broke this in several places (review finding I1); all were reworded after the review.
- **Lab words.** Every lab-specific word is glossed in the written homework assignment, as a "Words in the lab" line, so students have it at home: axle line, bottom bracket, steering axis, frame plane, rear-center and front-center, wheelbase, ground trail, head angle, seat angle, slacker, reach line, reach, stack.
- **Spelling and phone width.** The spelling is US; the lab's "centre" and "tyre" appear only in quotation marks, as the words students will meet. Every plan renders at 390 px with no page overflow.

## 1. The unit at a glance

| Topic | Class lesson (50 min) | Homework: lab lesson | Homework |
|---|---|---|---|
| 1.1 Points, Lines, and Planes | **"Name Everything First":** the undefined terms; naming points, lines, segments, rays (endpoint first) and planes, in board notation and the lab's typed notation; collinear and coplanar; what two lines, two planes, or a line and a plane can share; the five basic postulates. Activity: "The classroom box". | Lesson 1, The Drawing Board (`#plane`) | 1 night, about 30 min |
| 1.2 Segments and Angles | **"Parts and Wholes":** segment addition both ways and with x; a part as a percent of the whole; measuring with a protractor on the right scale; classifying angles; angle addition both ways and with x. Activity: "Measure and check". | Lesson 2, The Geometry Chart (`#chart`) | 1 night, about 30 min |
| 1.3 Angle Relationships | **"Pairs That Move Together":** complements and supplements; from horizontal and from vertical; linear pairs and vertical angles, with the proof that vertical angles are equal; how the other angles change when one changes; angle equations. Activity: "Crossing lines". | Lesson 3, Slacker by Degrees (`#angles`) | 1 night, about 30 min |
| 1.4 Parallel and Perpendicular Lines | **"Eight Angles, Two Measures":** the lab's ∠1 to ∠8 numbering; naming the transversal pairs; the measures when the lines are parallel, and chaining through a third angle; the converses, and why a 1° miss isn't parallel; perpendicular lines, a perpendicular to two parallels, and the distance between them. Activity: "Parallel or not?". | Lesson 4, Parallel Lines, One Steering Axis (`#parallel`) | 1 night, about 30 min |

**Every plan has:**
- a 4-question retrieval warm-up from earlier topics and Algebra 1, with the last lesson's two review questions timed into its 5 minutes (1.1 is the course's first lesson, so its last 2 minutes ask where students have met points and lines before)
- three checks for understanding
- four guided examples that fade (model → together → try → try), one MTB and three non-MTB, including a find-the-mistake example
- 11 or 12 practice problems from concept to challenge (2 concept, 5 or 6 standard, 2 MTB, 2 challenge)
- a 3-question exit ticket
- a homework section with 2 next-day review questions drawn from the lab

Every plan's stages total 50 minutes (5/3/8/7/7/7/8/5), the timing the Unit 9 review settled on. The tour of the lab's tools and answer boxes is in the written homework, as a "How the lab works" line, and the launch says the answer-box rule aloud.

**One night per lesson.** The spec gives each lab lesson as 30 minutes, within P11's 15–35 minutes; each night is the lesson, its knowledge check and its independent practice, up to the badge.

**The final.** 1.4's notes mention the Frame Drafter Certification (12 questions, pass mark 10) as a possible unit assessment; no plan sets it (§5).

## 2. Each topic

### 1.1 Points, Lines, and Planes (`geo.points-lines-and-planes`)

**The arc:**
- **Warm-up:** points on one horizontal line (coordinate plane, Algebra 1); a distance along it (graphing ordered pairs, Algebra 1); a two-step equation (multi-step equations, Algebra 1); the halfway number (prior knowledge).
- **Launch:** pairs sit back to back; one describes a figure in words, the other draws it. The mismatch shows why names and symbols matter.
- **Teach 1:** the undefined terms; the naming table with board and typed forms; any two points name a line; opposite rays; the endpoint-first rule; collinear and coplanar. Check: naming from the line m figure.
- **Teach 2:** intersections, using the room: two lines, a line and a plane, two planes; the table is covered before the check. Check: four everyday pairs not shown in the table.
- **Teach 3:** the postulates, each with a quick demonstration (a ruler through two dots, a card on three fingertips and on a pencil) that students watch and restate; the door-and-hinge example. Check: lines through two points, planes through collinear and non-collinear points, a line through two points of a plane.
- **Then:**
  - guided examples: naming from a description; counting the lines and planes of four points (a triangular pyramid); a fictional trail crew's string line; Sam's "three collinear points name a plane"
  - "The classroom box": naming the planes, edges and corners of a box-shaped room and finding where they meet, ending with a pair of lines that never meet but aren't parallel
  - the exit ticket

**What the lab lesson asks:** naming the axle line, the rear-center segment and a ray from the bottom bracket; tick-all collinear sets; naming the frame plane; where the steering axis meets the ground, where the frame plane meets the ground plane, and where the rear axle meets the frame plane (with a 3-D view); the two-points and line-in-plane postulates; how many planes contain three collinear points; relettered practice sheets.

**What class teaches so the homework works (`homework.before`):**

| Lab need | Where it's taught |
|---|---|
| Figures, symbols and the lab's typed forms | Teach 1, foundation table |
| Naming lines and rays; opposite rays | Teach 1 and its check, Guided example 1 |
| Collinear, coplanar; naming a plane | Teach 1, vocabulary |
| Intersections, including a line crossing a plane at one point | Teach 2, foundation table, door example |
| The postulates; why collinear points don't determine one plane | Teach 3, Guided example 4 |
| Tick-all questions | homework assignment, activity |
| Answer boxes | "How the lab works" |
| Lab words | homework assignment |

**Traps taught:** segment-line, ray-line, ray-order, collinear-plane, intersection-dim, postulate-count, line-in-plane, missed-one.

**Principles used:**
- P1 and P2: the warm-up, from Algebra 1 and prior knowledge
- P3: three teaching chunks, each with a check
- P4: model, together, try, with a correct-vs-incorrect example
- P5: three whiteboard checks
- P6: "why" questions in each teaching stage
- P7: words, symbols, figures and the room
- P9: named slips and the misconceptions table
- P10: the exit ticket
- P11: the lab lesson as homework
- P12: the review questions the next lesson opens with

### 1.2 Segments and Angles (`geo.segments-and-angles`)

**The arc:**
- **Warm-up:** naming a ray, and the intersection of two planes (1.1); a two-part equation (multi-step equations, Algebra 1); a percent (prior knowledge).
- **Launch:** a carpenter's tape is too short; two walls, one where the parts give the whole and one where the whole and a part give the rest.
- **Teach 1:** segment addition both ways; parts written with x, substituting back; a part as a percent of the whole, dividing by the whole. Check: a whole, a part, an x problem and a percent to the nearest tenth.
- **Teach 2:** measuring with a protractor (the center on the vertex, 0 on one ray, the scale that starts at 0); reading both scales; classifying; naming an angle with its vertex in the middle. Check: choosing a reading, classifying, and the straight angle.
- **Teach 3:** angle addition both ways, and a whole with x. Check: a whole, a part, and an x problem.
- **Then:**
  - guided examples: a missing part with x; which scale; a fictional trail's lengths and percent; Jo's "whole plus part"
  - "Measure and check": measuring a sheet the teacher drew, classifying, and seeing that parts add up to wholes within a millimeter or a degree
  - the exit ticket

**What the lab lesson asks:** the wheelbase and the front-center by segment addition; ground trail as a missing part; a segment with x; the rear-center as a percent of the wheelbase, to the nearest tenth; measuring the head angle with an on-screen protractor that has two scales; classifying four angles; adding and subtracting angles at the bottom bracket, and an angle with x.

**What class teaches so the homework works:**

| Lab need | Where it's taught |
|---|---|
| Segment addition both ways | Teach 1, foundation, Guided example 3 |
| Parts with x, substituting back | Teach 1, worked example, Guided example 1 |
| A percent of the whole, to the nearest tenth | Teach 1, Guided example 3 |
| The protractor's two scales | Teach 2, foundation, Guided example 2 |
| Classifying, including the straight angle | Teach 2 |
| Angle addition, both ways and with x | Teach 3, foundation, Guided example 4 |
| Answer boxes, rounding | "How the lab works" |
| Lab words and spellings | homework assignment |

**Traps taught:** segment-subtract, segment-add-wrong, segment-part, const-dropped, sign-error, x-not-length, wrong-whole, protractor-scale, classify-wrong, straight-obtuse, angle-subtract, angle-add-wrong.

**Principles used:** as in 1.1, plus P7 through the segment and angle figures alongside the equations, and P8 through practice that climbs from one-step parts to expressions.

### 1.3 Angle Relationships (`geo.angle-relationships`)

**The arc:**
- **Warm-up:** a missing part by angle addition, and classifying (1.2); naming opposite rays (1.1); variables on both sides (Algebra 1).
- **Launch:** a pair of scissors opening slowly: what happens to each of the four angles?
- **Teach 1:** complements and supplements; the linear pair; from horizontal and from vertical (a ladder); when an angle shrinks, its supplement and complement grow by the same amount. Check: a complement and a supplement, a ramp from vertical, and a linear pair that changes.
- **Teach 2:** the lab's numbering at a crossing; vertical angles and linear pairs; the two-line proof that vertical angles are equal; vertical angles move together, linear-pair partners move opposite. Check: four angles from one, and how they change.
- **Teach 3:** angle equations: name the relationship, solve, substitute back. Check: one complementary, one vertical and one linear-pair equation.
- **Then:**
  - guided examples: a roof rafter from vertical; a vertical-angle equation; a fictional bike's kickstand; Lee's linear pair set equal
  - "Crossing lines": every student draws and measures a crossing, numbered the lab's way, the class table shows the rules hold every time, then a tilted line shows how the angles move
  - the exit ticket

**What the lab lesson asks:** the supplement of the head angle; its complement (the angle from vertical) and the seat angle's; a predict-first on the slider; how ∠HSG changes when the head angle slackens; a written explanation; vertical angles where the steering axis crosses the ground; telling a linear pair from vertical angles; three angle equations (linear pair, complementary, vertical); angles in half degrees.

**What class teaches so the homework works:**

| Lab need | Where it's taught |
|---|---|
| Complement and supplement; linear pair; half degrees | Teach 1, foundation, practice |
| From horizontal and from vertical | Teach 1, Guided example 1 |
| How angles change together; slacker means smaller | Teach 1, Teach 2, Guided example 3, homework launch and assignment |
| Vertical angles and why | Teach 2, foundation, activity |
| The numbering at a crossing; ∠5 to ∠8 at the ground | Teach 2, activity, homework assignment |
| Angle equations | Teach 3, Guided examples 2 and 4 |
| A written reason | Teach 1, activity, homework launch |
| Answer boxes | "How the lab works" |
| Lab words | vocabulary, homework assignment |

**Traps taught:** pair-name, complement-for-supplement, supplement-for-complement, same-angle, vertical-supp, vertical-for-linear, linear-for-vertical, direction-slack, x-not-angle.

**Principles used:** as in 1.1, plus P6 through the "why are vertical angles equal" proof and the change rule, and P7 through the scissors, the figure and the class table.

### 1.4 Parallel and Perpendicular Lines (`geo.parallel-and-perpendicular-lines`)

**The arc:**
- **Warm-up:** four angles from one, and a vertical-angle equation (1.3); a complementary split of a right angle (1.2); the intersection of parallel lines (1.1).
- **Launch:** two lines that look parallel but are drawn about 2° apart; a third line's angles show the difference.
- **Teach 1:** the lab's numbering (positions, not sizes, and the lab's transversal leans the other way); the pair names, with the table covered before the check. Check: naming five pairs.
- **Teach 2:** the measures when the lines are parallel; the two-measures rule; chaining through a third angle; the converses; why a 1° miss isn't parallel; the worked example's near miss (its equation is finished in Guided example 2). Check: two angles from one, and two "parallel?" decisions.
- **Teach 3:** perpendicular lines; a perpendicular to one of two parallels; the distance along the perpendicular; a second transversal. Check: a perpendicular line, and the distance.
- **Then:**
  - guided examples: all eight angles from one; an equation from a pair; a fictional trail crew's bridge rails; Ana's equal same-side interior angles
  - "Parallel or not?": six cards, each with two angle measures, sorted into parallel, not parallel and can't tell, with the reason
  - the exit ticket

**What the lab lesson asks:** naming pairs on its numbered figure; their measures with r ∥ g; proving r ∥ g with alternate interior angles; a draft 1° off; a same-side interior equation; the transversal explorer, the intern's draft and the seat line as a second transversal; stack perpendicular to reach; a perpendicular to two parallels; the perpendicular distance.

**What class teaches so the homework works:**

| Lab need | Where it's taught |
|---|---|
| The numbering ∠1 to ∠8 | Teach 1, foundation figure, homework launch |
| Naming the pairs | Teach 1, foundation table |
| Measures with parallel lines; chaining | Teach 2, Guided example 1, challenge |
| The converses; "close enough"; vertical angles prove nothing | Teach 2, worked example, Guided example 4, activity |
| Angle equations from a pair | Guided example 2, practice |
| Perpendicular lines and the distance | Teach 3, foundation |
| A second transversal | Teach 3 |
| Answer boxes | "How the lab works" |
| Lab words | vocabulary, homework assignment |

**Traps taught:** pair-name, pair-supp-wrong, same-side-congruent, reason-wrong, close-enough, perp-guess, perp-parallel-swap, perp-shortest.

**Principles used:** as in 1.1, plus P6 through "how can you prove lines parallel without following them forever?", and P9 through the activity's cards, each built on one trap.

## 3. Checks

**Math check** (`node private-content/lesson-plans/geo/checks/u1.mjs`), with the kit's `angles.js` (the lab's own engine for supplements, complements, the eight transversal angles, pair names and angle equations) and `frac.js`:
- every sum, difference, complement and supplement
- every equation's x and both parts, solved exactly with `linearPairX` and `equalX`
- every transversal pair named by `pairName`, with the lab's numbering, and every set of eight angles from `transversalAngles`
- every classification, with `angleKind`
- the figures: the points of line m, the box's corners (no three collinear, the skew pair, the edge parallel to the floor), and the coordinates of the drawn angles
- each key answer found in the plan as written
- stage totals (50), draft status, the homework lab, the MTB share of practice, and that every warm-up item comes from an earlier topic

```
359 passed, 0 failed
```

**Checked by hand:** the wording answers (naming figures, intersections, postulate explanations, the skew-lines and stool questions, and the proofs in the 1.4 challenges).

**Build** (`node scripts/build-teacher-curriculum.mjs`):
```
wrote 81 files and private-content/build/teacher-lessons.json (75 lessons). Upload with: node scripts/admin.mjs lessons-upload
```

**Site checks** (`node scripts/check-site.mjs`):
```
837/837 checks passed.
```

**Lab overlap** (`node scripts/lesson-plan-overlap.mjs <plans> drawing-board`):
```
No calculations shared with the lab.
```

**Lab scan.** The overlap script reads the lab's source, but Drawing Board computes its numbers from its model. So a scratchpad scan generated every question the lab can show: the four lessons, the 96 practice sheets, the final's four rounds and the workbench cards. It compared them with every class string, by angle expressions, numbers and six-word phrases.
- **Expressions:** the first draft shared seven angle expressions with the lab (some as combined sums, one as a guided example's angle). All were changed; none are shared now.
- **Lab-specific numbers:** a second scan looked for the lab's head and seat angles, their complements and supplements, its bottom-bracket angles and its chart lengths in any class angle or length. One acute angle in a 1.2 guided example was the complement of a lab head angle, and the launch's first length was a lab angle; both were changed. None remain outside the review questions, which quote the lab on purpose.
- **Phrases:** three phrases that echoed the lab's own explanations were reworded (a plane turning about a line, "every point of the drawing", "the lines meet somewhere"). The phrases still shared are the standard definitions and postulates both teach (for example "through any two points there is exactly one line"), the trap names, and the review questions, which name the lab's points.
- **What is left:** small numbers shared by coincidence in other contexts (such as 90, 180 and angles in other stories), none in the same kind of item.

**Privacy scans:**
- No answer string (178 checked) appears in the public `lessons.json` or the generated topic pages.
- After stripping the answer fields, as `lesson_without_answers()` does, no answer remains in the kept fields.
- No equation or decimal from an answer appears in the kept text.
- An angle and "x =" token scan: five places where a teaching example, the foundation or an activity card used the same number as a check, practice, guided "try" or challenge answer in the same plan were changed. What is left is a given value repeated in its own question, or a substring match (a short value found inside a longer number).

**Render.** Each plan was rendered from disk with puppeteer at 1280 px and 390 px. Nothing was served from `private-content/`.
- 8 of 8 renders: no errors, no page overflow, nothing clipped, no formula block scrolls.
- Each homework button links to its lab lesson (`#plane`, `#chart`, `#angles`, `#parallel`).
- The figures were checked one by one. In the first render, the angle arcs at each crossing merged into circles and some point labels sat on lines; the angles are now labeled by text inside each angle, and every point label is clear of its lines.

## 4. Lab problems found

For the lab workflow, not fixed here:

1. **UK spelling in the lab.** These conflict with the site's US spelling. Students see the first three; the rest are in code comments or the spec:
   - "centre" (rear-centre, front-centre, the protractor's "centre", "centred", "centrelines"): `logic/questions.js` (14), `logic/model.js` (7), `logic/workbench.js` (7), `drawing-board.js` (8), `components/sheet.js` (3), `components/labs.js` (6)
   - "tyre": `logic/model.js` (2, the contact points' descriptions), `components/labs.js` (1)
   - "pedalling": `logic/model.js` (the seat point's description)
   - "millimetres": `logic/model.js` and `components/labs.js` (code comments)
   - "labelled": `drawing-board.js` (a code comment) and the approved spec (3)
   - "colour": `styles/drawing-board.css`, and "centre" there (comments)

   The plans gloss "centre" and "tyre" for students, so the homework still works.

2. **The written explanation in Lesson 3** is "saved for your tutor and printed on your chart sheet". A class teacher sees it only if students print or show the chart sheet; the 1.3 follow-up asks two students to read theirs aloud instead.

No other lab problem was found. Each lab lesson fits one night.

## 5. Open questions for the owner

1. **One night per lesson.** Each lab lesson, with its knowledge check and independent practice, is one night of about 30 minutes, near the top of P11's 15–35 minutes. Is that right, or should the independent practice be optional?
2. **The final.** The Frame Drafter Certification isn't set in any plan; 1.4 mentions it as a possible unit assessment. Should it be a set assignment, perhaps the unit's review night?
3. **Notation.** The plans teach both the board notation (arrows over the letters) and the lab's typed forms (↔AC, →CA), and accept ∠JEW = 40° as well as m∠JEW = 40°. Is that the notation your course uses?
4. **Skew lines.** The 1.1 activity ends with a pair of lines that never meet but aren't parallel, as a reason for "in one plane" in the definition of parallel lines. The lab doesn't use skew lines. Keep it, or move it to the extension?

## 6. Approval (Gate P)

Approved by the owner on 2026-12-15: "approve the Unit 1 plans". The plans stay in review until the review's sign-off (Gate Q).
