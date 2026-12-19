---
course: geo
unit: 5
stage: lesson-plans
status: approved         # draft → approved (Gate P) → review signed off (Gate Q)
approved_by: owner
approved_on: 2026-12-18
approval_note: "approve the Geometry Unit 5 plans, final as sixth night"
written_on: 2026-12-18
plans: private-content/lesson-plans/geo/u5-transformations.mjs   # git-ignored
checks: private-content/lesson-plans/geo/checks/u5.mjs           # git-ignored
---

# Geometry Unit 5: Transformations, lesson plans

> No answers in this file. The repository is public, and the answers live only in the private plans.

There are five format 2 plans, one per topic (`curriculum/lesson-plans/framework.md`). Each is a 50-minute class lesson. Afterwards, students do that topic's lesson of **Halfturn** (`learning-lab/halfturn/`, a fictional disc-brake rotor design studio) as homework. All five are `status: 'review'`.

**These are new plans.** Unit 5 had no plans before, so the drafts went straight into `geo/` (no `parked/` step and nothing retired). Unit 5 sits in quarter 3, so drafts in review don't trip check-site's current-quarter rule. This unit is where the first school pilot starts.

## 1. The unit at a glance

| Topic | Class lesson (50 min) in one line | Homework: lab lesson | Homework minutes |
|---|---|---|---|
| 5.1 Translations | "Same Move, Every Point": slides as vectors and rules, the vector between two points and its length, moves in a row and the way back, a set distance along a direction, and how far a growing circle's edge moves; a tracing-paper slide activity | Halfturn Lesson 1, Move the Caliper | about 30 |
| 5.2 Reflections | "Mirror Image": the four axis and diagonal mirror rules and mirrors y = b and x = a, the mirror as perpendicular bisector, what a mirror reverses (lean, turning direction), and two mirrors through a point making a turn of twice their angle; a fold-then-fold-again activity | Halfturn Lesson 2, The Other Side | about 30 |
| 5.3 Rotations | "Quarter Turns": the 90°, 180° and 270° rules, a turn against a mirror, points at 60° and 30° from the 30-60-90 triangle, and the turns that carry an evenly spaced pattern onto itself; a pin-and-turn tracing activity | Halfturn Lesson 3, Six Bolts Round | about 30 |
| 5.4 Dilations | "Same Shape, New Size": dilating from the origin, k from two lengths and the factor back, lengths × k and areas × k², what stays, other centres, lines through the centre, and why a design with a part held fixed isn't an exact dilation; a stretch-from-a-point activity | Halfturn Lesson 4, One Design, Three Sizes | about 30 |
| 5.5 Symmetry | "Fold It, Turn It": lines of symmetry by the fold test, the order of rotational symmetry, two lined-up patterns (greatest common factor), and why a design with no line of symmetry needs an arrow; a design card sort and a design brief | Halfturn Lesson 5, Which Way It Turns | about 30 |

The homework minutes come from the spec (A1: about 30 minutes per lesson). Each night is the lesson, its knowledge check and its independent practice, up to the badge. The lab's final (about 20 minutes) and its design sheet (about 10) are set as a sixth night in 5.5's follow-up (owner, Gate P, 2026-12-18): the unit's end-of-unit check.

## 2. Each topic

Every plan has the same frame (stage minutes 5 / 3 / 8 / 7 / 7 / 7 / 8 / 5 = 50):
- a 5-minute warm-up of four retrieval items (Units 1–4, Algebra 1 and the previous topic), with 2 minutes for the last night's two lab review questions
- a 3-minute launch with a prediction
- three short teach steps, each ending in a whole-class whiteboard check with an "if many miss it" move that names a question to ask, not the answer
- guided practice that fades: model → together → try (MTB) → try (find the mistake)
- an 8-minute class activity with tracing paper, folds or cards, and investigate questions
- an exit ticket of three questions and the homework launch (the lab on the board, the "Words in the lab" and "How the lab works" lines)

Principles: P1 retrieval (warm-up and lab review), P2 worked examples fading to independence (foundation examples, guided phases), P3 checks for understanding (three per plan), P4 misconceptions named and taught (each teach step names the slips the lab's mistake codes trap), P5 concrete before abstract (tracing paper, folding, pinning, stretching from a point), P6 lab as homework with a next-day review.

Class numbers were chosen to avoid the lab's own items: different points, vectors, mirror pairs, pattern counts and scale factors from every lesson, knowledge check, practice sheet and the final (the private plans file lists what was avoided).

### 5.1 Translations (`geo.translations`)

- **The arc:** warm-up (adding negatives, distance, slope, a parallelogram's fourth corner) → launch (move a jump on a park plan) → teach slides and rules, then vectors from two points, then a distance along a direction and growing circles (checks after each) → guided: find a vector from a corner and its image, two moves in a row, moving a jump along a direction (MTB), a stretching rule passed off as a slide (mistake) → slide-and-check activity → exit.
- **What the lab lesson asks:** caliper and slot moves as vectors, translation rules and tick-alls on what a slide keeps, vectors between points and their lengths, the way back and moves in a row, a set distance along a direction (scaling a unit-length direction), and half the change in rotor diameter.
- **What class teaches so the homework works:** each `homework.before` item maps to a teach step, check part, guided example or practice question, including the answer-box rules and the lab's words (caliper, post mount, spacer, and so on).
- **Principles used:** P1–P6 as above; P5 in the tracing-paper slide.

### 5.2 Reflections (`geo.reflections`)

- **The arc:** warm-up (a translation, perpendicular slope, midpoint, a vector's length) → launch (flip a sheet with a turning arrow and an F) → teach the mirror rules, then what a mirror reverses, then two mirrors make a turn (checks after each) → guided: a mirror y = b, naming a mirror line from a point and its image, a mirror-image berm (MTB), a mix-up of the two diagonal rules (mistake) → fold-then-fold-again activity → exit.
- **What the lab lesson asks:** the four mirror rules on a slot's corners, the rotor seen from its other side, a slanted edge's slope reversing, two mirrors in either order as a turn, and naming the mirror line.
- **What class teaches so the homework works:** the rules said in words, the perpendicular-bisector test, mirrors y = b, the lean and turning direction reversing, the doubling formula with order mattering, and the angles of the four standard lines.
- **Principles used:** P1–P6; P5 in the paper folds.

### 5.3 Rotations (`geo.rotations`)

- **The arc:** warm-up (a mirror, a central angle, a 30-60-90 triangle, the opposite vector) → launch (where does a wheel's valve go after a quarter turn?) → teach the turn rules, then a turn against a mirror and points at 60°, then turns that carry a pattern onto itself (checks after each) → guided: a 270° turn of a quadrilateral, a turn past 360°, a wheel turned several times (MTB), a swap passed off as a quarter turn (mistake) → pin-and-turn activity with pattern cards → exit.
- **What the lab lesson asks:** the bolt pattern turned by the three rules, turns past 360°, clockwise as counterclockwise, the exact position of a bolt at 60°, the smallest turn of a pattern and its multiples (tick-all), and the star tightening pattern as every other bolt.
- **What class teaches so the homework works:** the rules in words, taking off whole turns, telling a turn from a mirror, the short-leg-across rule at 60°, 360 ÷ n and its multiples, and "every other" as two steps.
- **Principles used:** P1–P6; the warm-up's 30-60-90 item feeds Teach 2.

### 5.4 Dilations (`geo.dilations`)

- **The arc:** warm-up (a turn, a mirror, a similarity ratio, a root to simplify) → launch (how much more paper does a doubled print need?) → teach dilations and k, then what grows and by how much, then other centres, lines and fixed parts (checks after each) → guided: a fractional k with a side and an area, two enlargements in a row, a map printed bigger (MTB), the wrong centre (mistake) → stretch-from-a-point activity → exit.
- **What the lab lesson asks:** dilating design points from the hub, k from two radii (a rotor's size is its diameter), the factor back, lengths and areas, what a dilation keeps, a half-size print, and why the bigger rotor with its bolt circle held fixed isn't an exact dilation.
- **What class teaches so the homework works:** k = new ÷ old (not a difference), lengths × k, areas × k², angles kept, lines through the centre staying put, the step-multiply-add method for another centre, and a design with a fixed part not being a dilation.
- **Principles used:** P1–P6; P5 in the drawn rays and the launch's grid squares.

### 5.5 Symmetry (`geo.symmetry`)

- **The arc:** warm-up (a dilation, a smallest turn, a greatest common factor, the two-mirror turn) → launch (does each design look the same flipped, and turned?) → teach lines of symmetry, then the order, then two patterns and the arrow (checks after each) → guided: a wheel with spokes and bolts, choosing counts for a wanted order, a lockring with no turn symmetry (MTB), lines and order mixed up (mistake) → design card sort and design brief → exit, including a one-sentence written explanation.
- **What the lab lesson asks:** lines and order for rotor designs and badge shapes, the order of two lined-up patterns, counts that keep the order (tick-all), which designs need the direction arrow, and a short written note to the studio's marketing team.
- **What class teaches so the homework works:** the fold test counting each line once, lines through and between features, order counting 360°, lines against order, the greatest common factor for lined-up patterns, and the arrow reason in words (practised in the exit ticket before the written lab answer).
- **Principles used:** P1–P6; the warm-up's two-mirror item links lines to turns.

## 3. Checks

The math check (`private-content/lesson-plans/geo/checks/u5.mjs`) recomputes every point, vector, length, angle, scale factor, area, order and line count with the kit's engines (`transforms.js`, `triangles.js`, `polygons.js`, `line.js`, `frac.js`), counts lines of symmetry and orders by brute force from the features' angles, tests the plans' figures (true shape, angle marks, the octagon's mirrors, the pinwheel having no fold), works out every numeric statement in the math markup, and checks every worked and guided example's answer line against its steps. Output:

```
128 numeric statements in the math markup worked out
32 worked and guided examples: answer lines checked against their steps (3 labelled parts)
514 passed, 0 failed
```

Overlap with the lab (`node scripts/lesson-plan-overlap.mjs … halfturn`): no calculations shared with the lab. The first run found three (three smallest-turn calculations in 5.3 whose pattern counts the lab also uses); those counts were changed. One decimal is flagged in 5.2: it is a midpoint coordinate in the find-the-mistake example, not one of the lab's scale factors, so it stays. A second decimal (in a 5.4 challenge) was changed anyway.

Scan (`node scripts/lesson-plan-scan.mjs … halfturn --kept`): FAIL 0. READ 3, all judged harmless: they are general method lines in the foundation (the formula for a point at 60° or 30°, and a worked example's scale factor) that share a token with an answer elsewhere, not answers given away. Two wording READs (a hint that named a value) and two kept notes that hinted at an activity's result were reworded. All kept text (what an unverified teacher sees) was read.

`node scripts/build-teacher-curriculum.mjs`:

```
wrote 90 files and private-content/build/teacher-lessons.json (84 lessons). Upload with: node scripts/admin.mjs lessons-upload
```

`node scripts/check-site.mjs`:

```
946/946 checks passed.
```

Render (`node scripts/lesson-plan-render.mjs`, from disk): 10 of 10 renders clean (five plans, desktop and phone, no overflow, no raw markup, no wide math). All seven figures were looked at at both widths, and one whole plan per width (5.2 desktop, 5.5 phone). Three figure labels were moved off lines. On a phone, the four-column table in 5.5's foundation is narrow and its last column scrolls.

## 4. Lab problems found

None found in Halfturn. The lab's numbers used to avoid overlap were read from its code and practice-sheet generator, not changed.

## 5. Open questions for the owner

1. **Report name.** The request named this file `geometry-u5-plans.md`; the skill and the Unit 4 report use `geo-u5-plans.md`, so that name was used.
2. **The lab's final.** Halfturn's final (about 20 minutes) and design sheet (about 10) are offered in 5.5's follow-up as optional unit-review homework. Should they instead be a set sixth night? **Decided at Gate P (2026-12-18): a set sixth night.** 5.5's follow-up now sets the final and design sheet as night 6, the unit's end-of-unit check, to compare with the pilot's unit pre-check.
3. **Badge shapes in 5.5.** The lab's symmetry lesson asks about badge shapes from Unit 4 (quadrilaterals and regular polygons). The class lesson uses other shapes on purpose, so those exact shapes are first met at home; the fold test and the "a long shape's diagonal isn't a mirror" slip are taught in class. Is that enough for the pilot class?
4. **Standards.** 5.5 cites HSG-CO.A.3 for rotational order as well as lines of symmetry (the standard names the rotations and reflections that carry a shape onto itself), plus 4.G.A.3 as background.

## 6. Approval (Gate P)

<!-- approved_on, approval_note: the owner's words -->
