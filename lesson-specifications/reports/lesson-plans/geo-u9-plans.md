---
course: geo
unit: 9
stage: lesson-plans
status: approved         # draft → approved (Gate P) → review signed off (Gate Q)
approved_by: owner
approved_on: 2026-12-19
approval_note: "approve the Geometry Unit 6, 7, 8 and 9 plans"
written_on: 2026-12-19
plans: private-content/lesson-plans/geo/u9-coordinate-geometry.mjs   # git-ignored
checks: private-content/lesson-plans/geo/checks/u9.mjs               # git-ignored
---

# Geometry Unit 9: Coordinate Geometry, lesson plans

> No answers in this file. The repository is public, and the answers live only in the private plans.

There are five format 2 plans, one per topic (`curriculum/lesson-plans/framework.md`). Each is a 50-minute class lesson. Afterwards, students do that topic's lesson of **the Coordinate Geometry lab** (`learning-lab/lap-map/`, set on a fictional race organiser's cross-country venue map) as homework. All five are `status: 'review'`.

**These are new plans.** Unit 9 had no plans before, so the drafts went straight into `geo/`. No `parked/` step, and no old plan to retire. Unit 9 sits in quarter 4, so drafts in review don't trip check-site's current-quarter rule. It is the last unit of the Geometry course.

**Plain names** (owner, 2026-12-18): the plans call the lab "the Coordinate Geometry lab", its lessons by their topic names ("Lesson 1 (Distance Formula)" and so on), its final "the Unit 9 Final" and its one-page sheet "the Unit 9 Report", matching the lab's current text. Lesson titles are the topic names. The Algebra 1 slope lab is called "the Algebra 1 Linear Relationships lab", as the Coordinate Geometry lab itself calls it. The lab's story (the race organiser and its two crew members) appears only in the homework's "Words in the lab" line and the MTB note, where students need it.

## 1. The unit at a glance

| Topic | Class lesson (50 min) in one line | Homework: lab lesson | Homework minutes |
|---|---|---|---|
| 9.1 Distance Formula | The distance formula as Pythagoras on the grid; negative changes squared in brackets and roots simplified; perimeter on a grid, and the map distance against the distance ridden; a "grid walk" activity | Coordinate Geometry, Lesson 1: Distance Formula | about 30 |
| 9.2 Midpoint Formula | The midpoint as the average of the ends; the other end from a midpoint and one end; centres, diagonals that bisect each other, and why the halfway rule fails where a path bends; a "diagonal test" card activity | Coordinate Geometry, Lesson 2: Midpoint Formula | about 30 |
| 9.3 Slope Review | Slope from two points, including zero and undefined; parallel and perpendicular slopes; classifying quadrilaterals and right triangles by slope; a map slope as a direction, not a steepness; a "shape detective" problem | Coordinate Geometry, Lesson 3: Slope Review | about 30 |
| 9.4 Equations of Lines | Slope-intercept and point-slope forms, level and vertical lines; parallel and perpendicular lines through a point; the perpendicular bisector as every point equally far from two points; an "equally far" problem | Coordinate Geometry, Lesson 4: Equations of Lines | about 30 |
| 9.5 Coordinate Proofs | Placing a figure with a corner at the origin; proving a rectangle with slopes and lengths, and checking its size; classifying triangles and quadrilaterals by the most exact name; a "proof relay" with a reasons list | Coordinate Geometry, Lesson 5: Coordinate Proofs | about 30 |

The homework minutes come from the spec (A1: about 30 minutes per lesson). Each night is the lesson, its knowledge check and its independent practice, up to the lesson's badge. As in Units 5 and 8, 9.5's follow-up suggests day 6 as the unit review and sets the lab's Unit 9 Final (15 questions, about 20 minutes) and its Unit 9 Report (about 10 minutes) as a sixth night, with the report collected on day 7 (open question 1).

## 2. Each topic

Every plan has the same frame (stage minutes 5 / 3 / 7 / 7 / 7 / 8 / 8 / 5 = 50):
- a 5-minute warm-up of four retrieval items from earlier Geometry units, Algebra 1 and earlier Unit 9 topics, each recording where it comes from, with 2 minutes for the last night's two lab review questions (P1, P2)
- a 3-minute launch with a whole-class prediction that a later stage settles (P6, P7)
- three short teach steps (one idea, one worked example, one check each), each check answered by every student on whiteboards, with an "if many miss it" move that names a question to ask, not the answer (P3, P5, P6)
- 8 minutes of guided practice that fades: model → together → try (MTB) → try (find the mistake) (P4, P9)
- an 8-minute class activity with investigate questions (P7, P8)
- an exit ticket of three questions and the homework launch: the lab on the board, the "How the lab works" and "Words in the lab" lines, and the answer-box rules said aloud (points in two boxes, exact or decimal numbers, lines typed as equations) (P10, P11)
- the next day's two review questions quoting the lab (P12)

Each plan names the lab's trap codes for that lesson as misconceptions with a response (nine to eleven per plan), and builds at least one into a find-the-mistake example (P9). Practice runs concept → standard → MTB → challenge, 11–12 items with two MTB items each (P8). Each lab lesson ends with one written answer; the class rehearses the reasoning it needs (a why-question, an activity question or an exit item) without writing the lab's own answer.

Class numbers avoid the lab's own, from its code, its five practice sheets and every round of its final: no class point is a lab point (the course waypoints, junctions, arrows, stakes, crossings, pads, the start box and finish zone, the practice and final points), and no class slope, line or distance is one the lab asks for. The check script tests this mechanically. The private plans file lists what was avoided.

### 9.1 Distance Formula (`geo.distance-formula`)

- **The arc:** warm-up (a hypotenuse, a root to simplify, squaring a negative, a translation) → launch (which of two riders is closer to a first-aid hut?) → teach distance as Pythagoras, then negative changes and roots, then perimeter and map against ride (checks after each) → guided: a long pair of orienteering coordinates (model), an answer left as a root (together), a bike-park distance (MTB), a negative change squared as a negative (mistake) → grid walk activity → exit.
- **What the lab lesson asks:** the legs of a course section's right triangle and its length, a section with both changes negative, a level section, the lap's perimeter and a short-track loop's, the start box's perimeter, a straight-line walk given as an exact root, a real-grid distance in eastings and northings, and a written answer on why the distance formula is Pythagoras.
- **What class teaches so the homework works:** the right triangle under two points, changes with their signs, squares in brackets, roots simplified or given as decimals, perimeter as every side added once, and a map distance being the straight-line distance on flat paper, not the distance ridden.
- **Principles used:** P7 in the drawn triangle beside the formula and the walked grid; P9 in the squared-negative mistake.
- **Standards:** HSG-GPE.B.7, 8.G.B.8.

### 9.2 Midpoint Formula (`geo.midpoint-formula`)

- **The arc:** warm-up (averaging two numbers, a distance, which quadrilaterals' diagonals bisect each other, a vector between two points) → launch (where does a water station halfway between two points go?) → teach the midpoint, then the other end, then centres, diagonals and bends (checks after each) → guided: halving to an endpoint (model), a parallelogram's fourth corner from its diagonals (together), a hose or lift point halfway (MTB), adding the midpoint and the known end (mistake) → diagonal test with four cards and a turning path → exit.
- **What the lab lesson asks:** a junction as the midpoint of its two arrows, a feed zone halfway along a straight, a box's diagonals and their shared midpoint, the other end from a midpoint (three times, the last advanced), an announcer's spot halfway between two lines' points, and a written answer on why a junction is its arrows' midpoint.
- **What class teaches so the homework works:** averaging (not halving the difference), the other end as twice the midpoint minus the known end, x's with x's, a shape's centre as its diagonals' midpoint, diagonals that bisect each other meaning a parallelogram (not more), and the halfway rule holding only on a straight.
- **Principles used:** P6 in "does every quadrilateral's diagonals bisect each other?"; P7 in the diagonal cards.
- **Standards:** HSG-GPE.B.6, HSG-CO.C.11.

### 9.3 Slope Review (`geo.slope-review`)

- **The arc:** warm-up (a fraction to simplify, a midpoint, a distance, trapezoids and parallelograms by their parallel sides) → launch (is a section with a big map slope steep?) → teach slope from two points with zero and undefined, then parallel and perpendicular, then classifying (checks after each) → guided: classifying a parallelogram by slopes (model), a right triangle (together), two parallel trails (MTB), run over rise (mistake) → shape detective problem → exit.
- **What the lab lesson asks:** each section's slope on the map, a level section and the due-south cut-through, what a map slope means compared with a grade, parallel and perpendicular sections, a crossing's slope, and a written answer on map slope against grade.
- **What class teaches so the homework works:** change in y over change in x with signs, zero against undefined, the negative reciprocal (flip and change sign), product −1, classifying from slopes (and why slopes alone can't make a square), and a map slope as a direction seen from above.
- **Principles used:** P7 in the map view against the side view; P6 in "why can't slopes alone prove a square?".
- **Standards:** HSG-GPE.B.5, HSG-GPE.B.4.

### 9.4 Equations of Lines (`geo.equations-of-lines`)

- **The arc:** warm-up (whether a point is on a line from Algebra 1, a perpendicular slope, a midpoint, solving for b) → launch (where can a cone stand that is equally far from two posts?) → teach the two forms and level and vertical lines, then parallel and perpendicular through a point, then the perpendicular bisector (checks after each) → guided: point-slope to slope-intercept (model), parallel and perpendicular from two points (together), a fence line (MTB), sign slips in point-slope form (mistake) → equally far problem → exit.
- **What the lab lesson asks:** equations of course sections in both forms, a level straight and a due-south line, a parallel line through a waypoint, crossings perpendicular to sections, a point on a crossing, the perpendicular bisector of two points for a tower and a marshal post, and a written answer on why every point on a crossing is equally far from two points.
- **What class teaches so the homework works:** b as y where x is 0, y − y₁ and x − x₁ keeping their minus signs, y = a number for level and x = a number for vertical, the given line's slope for parallel and its negative reciprocal for perpendicular, the bisector through the midpoint, any correct form counting unless a form is asked, and typing a line in the answer box.
- **Principles used:** P7 in the cone launch (a line of points, then its equation); P9 in the point-slope sign mistake.
- **Standards:** HSG-GPE.B.5, HSG-CO.C.9, 8.EE.B.6.

### 9.5 Coordinate Proofs (`geo.coordinate-proofs`)

- **The arc:** warm-up (a translation, a triangle classified by its angles from its sides, the most exact quadrilateral name, a perpendicular line through the origin) → launch (a pad "looks square": how would you prove it?) → teach placing a figure at the origin, then proving a rectangle and checking its size, then classifying on the grid (checks after each) → guided: a midsegment (model), a rectangle's equal diagonals (together), a pad built to an "at least" rule (MTB), a square claimed from slopes alone (mistake) → proof relay with a reasons list → exit.
- **What the lab lesson asks:** sliding the start box so one stake is at the origin, the slopes of two sides and their product, side lengths against the race rule, a two-column proof with a reason chosen for each row, the diagonals' lengths, a midsegment's length, classifying four corners and a triangle, and a written proof in the student's own words.
- **What class teaches so the homework works:** subtracting the corner from every point (a slide keeps the shape), a rectangle from perpendicular adjacent sides and parallel opposite sides, size checks against an "at least" rule, the most exact name, triangles by sides and by the longest side squared against the other two, the midsegment as half the third side, and choosing reasons from a list.
- **Principles used:** P6 in "is 'a parallelogram' enough?"; P10 in an exit ticket that places, classifies and measures a midsegment.
- **Standards:** HSG-GPE.B.4, HSG-CO.C.10, HSG-CO.C.11, HSG-GPE.B.7.

## 3. Checks

The math check (`private-content/lesson-plans/geo/checks/u9.mjs`) recomputes every distance, midpoint, endpoint, slope, line, perpendicular bisector, placement and classification with the kit's `coords.js`, `polygons.js`, `line.js`, `triangles.js` and `frac.js`. It also tests each figure's aspect, checks the lab review answers against the lab's own model, checks that no class point is a lab point, works out every numeric statement in the math markup, checks every worked and guided example's answer line against its steps, and checks that no worked example's point or line is also a check, practice or exit answer. Output:

```
241 numeric statements in the math markup worked out
35 worked and guided examples: answer lines checked against their steps (2 labelled parts)
627 passed, 0 failed
```

The first run had 8 failures, all in the script, not the plans: points written in math markup with an ASCII minus weren't found, an undefined slope was compared as text, and some of the lab's slope pairs were read as points. All three were fixed in the script.

Schema check (`checkLesson` from `content/teacher-curriculum/schema.mjs`, run on each plan in a scratch script with the topic's labs from `content/classes/activities.mjs`): all five plans pass, homework lab `lap-map`. An earlier draft used `\left(` and `\right)` in four formulas (9.2 and 9.3), which the plan math checker rejects; they now use plain parentheses.

Overlap with the lab (`node scripts/lesson-plan-overlap.mjs … lap-map`): **no calculations shared with the lab** in any plan. One decimal is flagged, 1.5 in 9.2: it is a coordinate of two class midpoints, not a lab value used the same way, so it stays.

Scan (`node scripts/lesson-plan-scan.mjs … lap-map <this report> --kept`): 5 plans, 226 answer strings, 12,506 lab strings. **FAIL: 0. READ: 0.** All kept text (what a teacher without answer access sees) was read in full: it describes methods and never names an answer. One kept note in 9.2 that pointed at an activity card's result was reworded.

`node scripts/build-teacher-curriculum.mjs`, `node scripts/check-site.mjs`: **not run by this helper** (the main session builds once for every unit).

Render (`scripts/lesson-plan-render.mjs`, from disk, screenshots outside the repository): the first run had 8 of 10 clean, with both 9.1 and 9.2 too wide on a phone because of long chains of equals signs in their math lines. Those chains (in worked steps, check answers, practice and lab review answers) were split into shorter steps with the same numbers. Because the render draws the last build, which this helper doesn't run, the rerun used a scratch copy of the render script that draws the current plans file in place of the built content: 10 of 10 renders clean (five plans, desktop and phone, no overflow, no raw markup, no wide math). The main session's build and render should confirm it.

## 4. Lab problems found

No errors in the lab's math, and its student-facing text matches the plain names. Three notes for the lab workflow (nothing changed here):

1. **Old names in code comments.** The lab's source comments still say "Lap Map", "Venue Map Sheet" and "Venue Mapper" (for example `lap-map.js`, `main.js`, `components/sheet.js`, `logic/questions.js`, `styles/lap-map.css`). Students don't see them; worth tidying next time the lab is touched.
2. **Spec topic id.** The spec's prerequisites table (A3) cites `geo.classifying-triangles`; the course's id is `geo.triangle-classification`.
3. **Course-map hook for Slope Review.** `content/classes/curriculum.mjs` (and so `curriculum/course-map/geometry.md`) gives the topic's MTB hook as "Trail grade is slope: rise over run", but the lab teaches that a slope on the map is a direction, not a grade. The plans follow the lab. The hook could say something like "On a map, slope is a direction; on a trail's side view, it's the grade."

## 5. Open questions for the owner

1. **The final as night 6.** As in Units 5 and 8, 9.5's follow-up treats day 6 as the unit review, sets the Unit 9 Final and the Unit 9 Report as a sixth night, and collects the report on day 7. Keep that, or make it optional? This is the course's last unit, so a course review could also follow.
2. **Standards.** 9.1 cites 8.G.B.8 and 9.4 cites 8.EE.B.6 as background alongside the high-school standards; 9.5 cites HSG-GPE.B.7 for the perimeter and size checks in its proofs.
3. **The 1.5 decimal in 9.2.** Kept as a coincidence (see §3). Change it if you'd rather have no flagged decimals at all.

## 6. Approval (Gate P)

<!-- approved_on, approval_note: the owner's words -->
