---
course: geo
unit: 7
stage: lesson-plans
status: approved         # draft → approved (Gate P) → review signed off (Gate Q)
approved_by: owner
approved_on: 2026-12-19
approval_note: "approve the Geometry Unit 6, 7, 8 and 9 plans"
written_on: 2026-12-19
plans: private-content/lesson-plans/geo/u7-circles.mjs   # git-ignored
checks: private-content/lesson-plans/geo/checks/u7.mjs   # git-ignored
---

# Geometry Unit 7: Circles, lesson plans

> No answers in this file. The repository is public, and the answers live only in the private plans.

There are five format 2 plans, one per topic (`curriculum/lesson-plans/framework.md`). Each is a 50-minute class lesson. Afterwards, students do that topic's lesson of the **Circles lab** (`learning-lab/wheel-bench/`, a fictional bike shop's wheel bench) as homework. All five are `status: 'review'`.

**These are new plans.** Unit 7 had no plans before, so the drafts went straight into `geo/` and nothing is retired. Unit 7 sits in quarter 3, so drafts in review don't trip check-site's current-quarter rule.

**The plans follow the course's topic order, which isn't the lab's lesson order.** The course runs circumference, area, arc length, angles, tangents; the lab numbers them Lessons 1, 4, 2, 3, 5. The lab doesn't lock its lessons (only the final waits for all five), so the nights go Lesson 1, 4, 2, 3, 5. Each homework line names the lesson by number and topic, and the three out-of-order nights tell students to follow the lesson name.

## 1. The unit at a glance

| Topic | Class lesson (50 min) in one line | Homework: lab lesson | Homework minutes |
|---|---|---|---|
| 7.1 Circumference | C = πd = 2πr, exact then rounded; the outer diameter of a circle with a band round it; working back from a measured circumference to the diameter and radius; one turn rolls one circumference, for distances, numbers of turns and a counter set to the wrong size; a roll-and-measure activity | Lesson 1, Circumference | about 30 |
| 7.2 Area of Circles | A = πr² from sectors laid into a near-rectangle; the band between two circles; comparing two circles with the square of the radius ratio; sectors as a fraction of a circle or band, and back to the angle; a slice-and-rearrange activity | Lesson 4, Area of Circles | about 30 |
| 7.3 Arc Length | arc measures from equal divisions (minor and major); arc length as (angle ÷ 360) × πd and why it grows with the radius; the distance rolled is the arc; working back to an angle or a number of gaps; a string-the-arc activity | Lesson 2, Arc Length | about 30 |
| 7.4 Central and Inscribed Angles | central angles by counting gaps; the inscribed angle as half its arc, the same from anywhere on the far side, 90° on a diameter; inscribed triangles and quadrilaterals (opposite angles, and the test for whether a quadrilateral fits a circle); a regular polygon's central and interior angles; a measure-the-theorem activity | Lesson 3, Central and Inscribed Angles | about 30 |
| 7.5 Tangents and Secants | the tangent–radius right angle (a circle on a line and in a corner, two tangents from a point); tangent lengths by Pythagoras and by tangent² = outside × whole; crossing chords and the half-chord at a height; angles between crossing chords and between secants; a measure-the-half-chord activity | Lesson 5, Tangents and Secants (with its written note) | about 30 |

The homework minutes come from the spec (about 30 minutes per lesson). Each night is the lesson, its knowledge check and its independent practice, up to the badge; Lesson 5 adds its short written note. Following the Unit 5 decision at Gate P, the lab's Unit 7 Final (calculator-free, answers in terms of π) and its Unit 7 Report are set as a sixth night in 7.5's follow-up, the unit's end-of-unit check, after a day-6 unit review. See open question 1.

## 2. Each topic

Every plan has the same frame (stage minutes 5 / 3 / 7 / 7 / 7 / 8 / 8 / 5 = 50):
- a 5-minute warm-up of four retrieval items (earlier Geometry units, earlier Unit 7 topics, and prior skills such as unit changes, rounding and squaring decimals), with 2 minutes for the last night's two lab review questions
- a 3-minute launch with a prediction voted on whiteboards
- three short teach steps, each ending in a whole-class whiteboard check with an "if many miss it" move that names a question to ask, not the answer
- guided practice that fades: model → together → try (MTB) → try (find the mistake)
- an 8-minute class activity with real objects, paper circles, string, protractors or compasses, and investigate questions
- an exit ticket of three questions and the homework launch (the lab on the board, the "How the lab works" and "Words in the lab" lines)

Principles (numbered as in `curriculum/lesson-plans/framework.md`): P1 retrieval (warm-up), P2 spacing (earlier topics in every warm-up, the lab review the next day), P3 small steps (three teach steps), P4 worked examples that fade (foundation examples, then model → together → try), P5 checks for understanding (three per plan), P6 why-questions (why C ÷ d is constant, why A = πr², why the inscribed angle is half, why a bigger wheel reaches farther), P7 several representations (figures, rolled objects, cut sectors, string, the formulas), P8 aiming at about 80% success (numbers chosen to keep the arithmetic light), P9 misconceptions named and taught (each teach step names the slips the lab's mistake codes trap), P10 the exit ticket sorted for the next day, P11 the lab as homework, P12 next-day feedback (the review questions and follow-up moves).

Class numbers were chosen to avoid the lab's own items: different diameters, radii, hole counts, angles, arcs and step heights from every lesson, knowledge check, practice sheet and both final rounds (the private plans file lists what was avoided). Every example says it is fictional where it is MTB.

### 7.1 Circumference (`geo.circumference`)

- **The arc:** warm-up (unit changes, a midpoint, a scale factor, rounding) → launch (how far does a hoop roll in one turn?) → teach C = πd exact then rounded, then bands and working back, then rolling, turns and counters (checks after each) → guided: a band round a pond, working back from a measurement, turns on a loop (MTB), find the mistake → roll-and-measure activity (C ÷ d for real objects) → exit.
- **What the lab lesson asks:** a wheel's real size from its rim and tire, circumferences exact and rounded, working back from a rollout, distances and turns on a ride, and what a sensor set to the wrong circumference reads.
- **What class teaches so the homework works:** each `homework.before` item maps to a teach step, check part, guided example or practice question, including the band counted twice, d = C ÷ π, matching units before dividing, the counter multiplying by its setting, the answer boxes (π answers, rounding words, no units) and the lab's words.
- **Principles used:** P1–P12 as above; P7 in the rolled objects.

### 7.2 Area of Circles (`geo.area-of-circles`)

- **The arc:** warm-up (a circumference, a dilation's area, two squares and their difference, a fraction of a turn) → launch (sectors laid head to tail) → teach A = πr², then bands and comparing circles, then sectors and back to an angle (checks after each) → guided: a circle with a hole, a sector then its angle, part of a band (MTB), find the mistake (the band's radii subtracted before squaring) → slice-and-rearrange activity → exit.
- **What the lab lesson asks:** each wheel's side area, the sidewall band, a sector of the band for a printed graphic, and working back to a graphic's angle.
- **What class teaches so the homework works:** squaring the radius not the diameter, area against circumference, each radius squared before subtracting, the radius ratio squared, a sector as a fraction of a whole circle or band, and the angle from an area.
- **Principles used:** P1–P12; P6 and P7 in the near-rectangle.

### 7.3 Arc Length (`geo.arc-length`)

- **The arc:** warm-up (a circumference in terms of π, a sector, angles at a point, a smallest turn) → launch (the minute hand from 12:00 to 12:20) → teach arc measure, then arc length, then rolling and working backwards (checks after each) → guided: gaps, degrees and length; the major arc; part of a turn both ways (MTB); find the mistake → string-the-arc activity on two circles sharing a centre → exit.
- **What the lab lesson asks:** arcs between a rim's spoke holes in degrees and mm, the same angle on the other wheel, how far the bike rolls in part of a turn, and working back to angles.
- **What class teaches so the homework works:** 360 ÷ n per gap and counting gaps the short way, major arcs, dividing by 360 not 180, arc length proportional to the radius, top to bottom being half a turn, and the angle from a distance.
- **Principles used:** P1–P12; P7 in the string and the clock.

### 7.4 Central and Inscribed Angles (`geo.central-and-inscribed-angles`)

- **The arc:** warm-up (gaps on a marked circle, an isosceles triangle, a regular polygon's interior angle, supplementary angles) → launch (two points seen from the centre and from the edge) → teach central and inscribed angles, then triangles in the circle, then quadrilaterals and regular polygons (checks after each) → guided: every angle of a quadrilateral, an angle on a diameter, a chainring drawing (MTB), find the mistake → measure-the-theorem activity on a 20-point circle → exit.
- **What the lab lesson asks:** central and inscribed angles between a rim template's holes, the vertex slid round the far side, triangles and quadrilaterals through the holes, and whether a quadrilateral can be inscribed.
- **What class teaches so the homework works:** the arc away from the vertex, halving and doubling, 90° on a diameter, the three arcs of a triangle checked to 180°, opposite angles adding to 180° (not equal, not 360°), the angles given in order round the shape, central against interior angles, and angles that aren't whole numbers.
- **Principles used:** P1–P12; P6 in the one-picture "why half" argument.

### 7.5 Tangents and Secants (`geo.tangents-and-secants`)

- **The arc:** warm-up (a Pythagorean leg, an inscribed angle, a quadrilateral's fourth angle, a product equation) → launch (a ruler against a can: what angle with the radius?) → teach tangents and the right angle, then tangent lengths, then crossing chords and their angles (checks after each) → guided: from a tangent to a radius, two tangents and their angle, a roller on the ground (MTB), find the mistake → measure-the-half-chord activity with compasses → exit.
- **What the lab lesson asks:** a wheel on the floor and in the shop's corner, a line from a work-stand through the hub, the half-chord at a square step, angles between chords and secants on the rim template, and a short written note explaining what the half-chord formula shows about a bigger wheel.
- **What class teaches so the homework works:** the centre one radius above a tangent line, the square in a corner, tangents and central angle adding to 180°, √(d² − r²) not d − r, tangent² = outside × whole, crossing chords multiplied, 2r − h, inside angles as half the sum and outside as half the difference, and the bigger-wheel reason in a full sentence (practised in the activity before the written lab answer).
- **Principles used:** P1–P12; P6 in the written-explanation practice.

## 3. Checks

The math check (`private-content/lesson-plans/geo/checks/u7.mjs`) checks the plans' structure (topic order, titles equal to topic names, stage minutes, the lab, no themed names, each homework naming its lesson), recomputes every circumference, area, band, sector, arc, angle, tangent length and chord piece with the kit's engines (`circles.js`, `triangles.js`, `polygons.js`, `frac.js`), tests the three figures (true shape, angle marks, right-angle marks, tangent lengths), works out every numeric statement in the math markup, checks every worked and guided example's answer line against its steps, and checks that no worked or guided example's result is also a check, practice or exit answer in the same plan (three coincidences in 7.4 are allowed by name: a fact used twice and two working steps). Output:

```
214 numeric statements in the math markup worked out
35 worked and guided examples: answer lines checked against their steps (6 labelled parts)
497 passed, 0 failed
```

The first run had 34 failures: most were the check script's own (fractions printed instead of decimals, and division by a multiple of π read in the wrong order), and the rest were real: one guided answer whose rounded value wasn't in its steps, and in 7.4 a check, an exit question and a practice challenge whose answers repeated worked-example results. Those plan numbers were changed.

Schema (`checkLesson` from `content/teacher-curriculum/schema.mjs`, run from a scratch script, not the build): all five plans pass.

Overlap with the lab (`node scripts/lesson-plan-overlap.mjs … wheel-bench`): no calculations shared with the lab. The first run found one (a quadrilateral-angle subtraction that starts the same way as a lab hint); the warm-up and a foundation line were reworded. Decimals flagged for context: the π approximation the plans warn against, a rounding precision, and an activity's paper-circle radius and its square, which the lab also happens to contain as an arc measure. They are givens or rounding words, not lab answers, so they stay.

Scan (`node scripts/lesson-plan-scan.mjs … wheel-bench --kept`): FAIL 0. READ 17, all judged harmless after reading each in context: one is a unit conversion the lab also uses; the rest are givens, rounding precisions and foundation facts on the class's own 20-point circle (one gap's angle and worked-example arcs) that share a token with an answer elsewhere. Earlier runs had more READs; these were fixed: an activity's material list that named a check answer, a homework line that quoted a guided answer, a note that quoted a lab measurement, a worked example and a check that shared a ratio, a guided example whose answer repeated a worked example's, an exit answer that reused the activity's radius, and one wording flag. All kept text (what an unverified teacher sees) was read.

`node scripts/build-teacher-curriculum.mjs` and `node scripts/check-site.mjs`: not run by this helper (the main session runs them for all units at once).

Render (`node scripts/lesson-plan-render.mjs`, from disk): the first render (from the main session's build) was 8 of 10 clean: five math lines in 7.2 and 7.5 were too wide at phone width. Each was split into two shorter statements with the same numbers. Re-rendered from the current plans file: 10 of 10 renders clean (five plans, desktop and phone, no overflow, no raw markup, no wide math).

## 4. Lab problems found

None found in the Circles lab. Its numbers were read from its code, questions and practice-sheet generator to avoid overlap, and nothing in the lab was changed. Two things a teacher should know, both handled in the plans rather than lab problems:
- The lab's lesson numbers don't follow the course's topic order (see above).
- The written note in Lesson 5 says it is saved for a "tutor"; the homework line tells students that means their teacher.

## 5. Open questions for the owner

1. **The lab's final as a sixth night.** Following the Unit 5 decision, 7.5's follow-up sets the Unit 7 Final and the Unit 7 Report as night 6, after a day-6 unit review. The final is calculator-free and wants answers in terms of π, which every plan practises. Keep it as a set sixth night?
2. **Night order.** The nights go Lesson 1, 4, 2, 3, 5 to follow the course's topic order. The alternative is to reorder the class lessons to match the lab (circumference, arc length, angles, area, tangents), which would put area after the angle work. Keep the course order?
3. **Report name.** The skill's naming (`geo-u7-plans.md`) was used.

## 6. Approval (Gate P)

<!-- approved_on, approval_note: the owner's words -->
