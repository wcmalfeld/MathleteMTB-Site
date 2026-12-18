---
slug: geometry-u9-coordinate-geometry
sport: mtb
stage: spec
status: approved
approved_by: owner
approved_on: 2026-12-18
approval_note: "Approved in chat (Gate B): “approve the Lap Map spec and all Unit 4 fixes”. Approved as written: the new lesson-kit/coords.js module, the 12 of 15 pass mark, the B1 hooks (Midpoint replaced; Equations of Lines and Coordinate Proofs added; Distance and Slope Review kept), Map the Line kept on Slope Review, and no photos for now."
previous: curriculum/mtb-research/geometry-u9-coordinate-geometry.md
---

# Lesson specification: Lap Map: Race-Day Venue

**Mathlete MTB · Geometry · Unit 9: Coordinate Geometry**

> Built from the approved research brief (`previous` above). Gate A was approved on 2026-12-18 ("approve the Unit 4 plans and the race-venue concept"). That covers candidate 3: laying out a fictional cross-country (XCO) race venue on a map grid, using the UCI's real layout rules.
>
> The owner didn't answer the brief's three other open questions, so the brief's recommended defaults apply. The owner can change any of them at Gate B:
> - **Map the Line stays on Slope Review**, listed after this lab.
> - **Lesson 1 starts once with real-size map coordinates** (six and seven digits, as on a USGS map), then moves to the venue's own short grid.
> - **No photos for now.** The lab opens on an original drawing of the venue map.
>
> **Rules:**
> - Follow `curriculum/mathlete-philosophy.md` and `curriculum/teaching-framework.md`.
> - Every answer is computed and checked (§A10).
> - Real-world claims come only from the brief's verified facts, cited by ID (F1–F17).
>
> **Part A is the educational content and Part B is the software requirements.** Educators review Part A; the implementer builds both.
>
> **Authoring decisions** (the owner can overrule any at Gate B):
> - **The lessons follow the course map's order:** Distance → Midpoint → Slope Review → Equations of Lines → Coordinate Proofs. It's also the mapping job's order: measure the lap, place the arrows, read the headings, draw the crossings, then prove the start box.
> - **One venue map carries all five lessons** (A5): a five-sided lap, its start straight with the start box, a short-track cut-through, two junctions with their arrows, the feed zone, the finish zone, four spectator crossings, a medical post and an announcer's tower.
> - **Units are metres** on a local grid (brief A2). It's a translation of a real-size map grid (F2–F4), shown once in Lesson 1 and used again in Lesson 5's "place the figure".
> - **Root answers** are accepted as the exact root ("200√13") or as a decimal within 0.1%. The kit already reads both forms (`validate.js`).
> - **Line answers** are typed equations, checked by the kit's `checkLine`: any equivalent form of the same line is right, unless the item asks for a form.
> - **The final has 15 items, three per lesson,** and covers all 15 skills. Pass: **12 of 15** on the first try (80%). Every value can be found by hand.
> - **One new kit module,** `coords.js`: endpoints from midpoints, perpendicular slopes, lines through a point, perpendicular bisectors, translations and the slope-only classification of a quadrilateral, built on the existing `line.js`, `polygons.js` and `triangles.js` (B2).
> - **New topic hooks** for Midpoint, Equations of Lines and Coordinate Proofs (B1). The Distance and Slope Review hooks stay.
> - **The brief's proposed classroom numbers were changed** so that one map works for all five lessons. The start box is the same: placed at the origin it's (0, 0), (90, 120), (82, 126), (−8, 6). The brief's other example points (S, J and the arrows on a (3, 4) straight) were replaced, and the map lap is 2,340 m rather than the brief's "about 3–3.5 km". Every number is in A10.

---

# PART A: EDUCATIONAL CONTENT

## A1. Metadata

| Field | Value |
|---|---|
| Sport | Mathlete MTB (`mtb`) |
| Course | Geometry (`geo`) |
| Unit | 9: Coordinate Geometry |
| Lessons | 1. Distance Formula (`geo.distance-formula`) · 2. Midpoint Formula (`geo.midpoint-formula`) · 3. Slope Review (`geo.slope-review`) · 4. Equations of Lines (`geo.equations-of-lines`) · 5. Coordinate Proofs (`geo.coordinate-proofs`) |
| Module name | **Lap Map: Race-Day Venue** (short name **Lap Map**). Lab id `lap-map`. Checked 2026-12-18: no lab, lesson or file in `content/`, `learning-lab/`, `curriculum/lesson-library/`, `scripts/` or `js/` uses "Lap Map", "lap-map", "Fallow Ridge", "Marisol Quint" or "Dev Halloran". |
| Student role | Junior mapper on the course crew of **Fallow Ridge Racing** (fictional), which is putting on a fictional XCO race at the **Fallow Ridge** venue (fictional). **Marisol Quint** (fictional; they/them), the course designer, asks the questions. **Dev Halloran** (fictional; they/them), the mapping lead, checks the map. |
| Artifact | **Venue Map Sheet:** a one-page map of the venue with every point, length, equation and proof the student found, built from their saved answers (A9). |
| Estimated time | 30 minutes per lesson (5 lessons), 20 minutes for the final, 10 for the sheet: about 3 hours |
| Levels | Beginner · Intermediate · Advanced (the neutral labels the Geometry labs use) |

## A2. Standards and learning objectives

The standards' wording was confirmed on 2026-12-18 in the official Common Core State Standards for Mathematics PDF, published by the Common Core State Standards Initiative (https://corestandards.org/wp-content/uploads/2023/09/Math_Standards1.pdf), on the High School Geometry pages (G-CO, G-GPE) and in Grade 8 (8.G, 8.EE). The thecorestandards.org pages, cited as links below as the earlier Geometry specs do, returned a bot check to an automated reader that day.
- **HSG-GPE.B.4:** "Use coordinates to prove simple geometric theorems algebraically. For example, prove or disprove that a figure defined by four given points in the coordinate plane is a rectangle…"
- **HSG-GPE.B.5:** "Prove the slope criteria for parallel and perpendicular lines and use them to solve geometric problems (e.g., find the equation of a line parallel or perpendicular to a given line that passes through a given point)."
- **HSG-GPE.B.6:** "Find the point on a directed line segment between two given points that partitions the segment in a given ratio." The midpoint is the 1 : 1 case, so it's marked "related".
- **HSG-GPE.B.7:** "Use coordinates to compute perimeters of polygons and areas of triangles and rectangles, e.g., using the distance formula."
- **HSG-CO.C.9:** "…points on a perpendicular bisector of a line segment are exactly those equidistant from the segment's endpoints."
- **HSG-CO.C.10:** "…the segment joining midpoints of two sides of a triangle is parallel to the third side and half the length…"
- **HSG-CO.C.11:** "…the diagonals of a parallelogram bisect each other, and conversely, rectangles are parallelograms with congruent diagonals."
- **8.G.B.8** (earlier grade): "Apply the Pythagorean Theorem to find the distance between two points in a coordinate system."
- **8.EE.B.6** (earlier grade): "…derive the equation y = mx for a line through the origin and the equation y = mx + b for a line intercepting the vertical axis at b."
- **No standard names a point-slope form or placing figures.** Point-slope is matched to GPE.B.5's line through a given point, and placing figures to GPE.B.4's proofs, as the method they need.

| Lesson | Skill id | Objective (student-facing) | Standard |
|---|---|---|---|
| 1 | `geo.distance-formula.use-distance` | I can find the straight-line distance between two points on the map grid, including points with negative changes. | [HSG-GPE.B.7](https://www.thecorestandards.org/Math/Content/HSG/GPE/); earlier grade [8.G.B.8](https://www.thecorestandards.org/Math/Content/8/G/) |
| 1 | `geo.distance-formula.distance-and-pythagoras` | I can explain that the distance formula is the Pythagorean theorem on the grid's right angles. | Earlier grade [8.G.B.8](https://www.thecorestandards.org/Math/Content/8/G/) |
| 1 | `geo.distance-formula.perimeter-on-grid` | I can find the perimeter of a lap, a loop or a box from its corner points. | [HSG-GPE.B.7](https://www.thecorestandards.org/Math/Content/HSG/GPE/) |
| 2 | `geo.midpoint-formula.find-midpoint` | I can find the point halfway between two points on the map. | Related [HSG-GPE.B.6](https://www.thecorestandards.org/Math/Content/HSG/GPE/) |
| 2 | `geo.midpoint-formula.find-endpoint` | I can find a missing arrow (an endpoint) from the junction (the midpoint) and the other arrow. | Related [HSG-GPE.B.6](https://www.thecorestandards.org/Math/Content/HSG/GPE/) |
| 2 | `geo.midpoint-formula.midpoint-applications` | I can use midpoints to place things on the course and to test whether diagonals bisect each other. | [HSG-CO.C.11](https://www.thecorestandards.org/Math/Content/HSG/CO/); related [HSG-GPE.B.6](https://www.thecorestandards.org/Math/Content/HSG/GPE/) |
| 3 | `geo.slope-review.calculate-slope` | I can find a straight section's slope on the map (north over east), including zero and undefined. | [HSG-GPE.B.5](https://www.thecorestandards.org/Math/Content/HSG/GPE/) |
| 3 | `geo.slope-review.parallel-perpendicular-slopes` | I can tell from slopes whether two sections are parallel or perpendicular. | [HSG-GPE.B.5](https://www.thecorestandards.org/Math/Content/HSG/GPE/) |
| 3 | `geo.slope-review.classify-with-slope` | I can classify a shape on the map using slopes. | [HSG-GPE.B.4](https://www.thecorestandards.org/Math/Content/HSG/GPE/) |
| 4 | `geo.equations-of-lines.write-line-equations` | I can write a section's equation in slope-intercept and point-slope form, including horizontal and vertical lines. | [HSG-GPE.B.5](https://www.thecorestandards.org/Math/Content/HSG/GPE/); earlier grade [8.EE.B.6](https://www.thecorestandards.org/Math/Content/8/EE/) |
| 4 | `geo.equations-of-lines.parallel-perpendicular-lines` | I can write the equation of a crossing perpendicular to the course, or a line parallel to a section, through a given point. | [HSG-GPE.B.5](https://www.thecorestandards.org/Math/Content/HSG/GPE/) |
| 4 | `geo.equations-of-lines.perpendicular-bisectors` | I can write the perpendicular bisector of two points and use it to place something the same distance from both. | [HSG-CO.C.9](https://www.thecorestandards.org/Math/Content/HSG/CO/); [HSG-GPE.B.5](https://www.thecorestandards.org/Math/Content/HSG/GPE/) |
| 5 | `geo.coordinate-proofs.place-figures` | I can move a figure onto the grid with a corner at the origin, keeping its size and shape. | [HSG-GPE.B.4](https://www.thecorestandards.org/Math/Content/HSG/GPE/) |
| 5 | `geo.coordinate-proofs.prove-with-coordinates` | I can prove the start box is a rectangle of the right size, and prove the midsegment fact, with slopes, distances and midpoints. | [HSG-GPE.B.4](https://www.thecorestandards.org/Math/Content/HSG/GPE/); [HSG-CO.C.10](https://www.thecorestandards.org/Math/Content/HSG/CO/); [HSG-CO.C.11](https://www.thecorestandards.org/Math/Content/HSG/CO/) |
| 5 | `geo.coordinate-proofs.classify-on-grid` | I can classify triangles and quadrilaterals on the grid by their sides and angles. | [HSG-GPE.B.4](https://www.thecorestandards.org/Math/Content/HSG/GPE/) |

All 15 skills of the unit appear.

## A3. Prerequisite knowledge

| Needed | Taught in | How Lap Map helps a student who lacks it |
|---|---|---|
| The Pythagorean theorem | Geometry Unit 3 (`geo.pythagorean-theorem`; Panel Point) | Lesson 1 draws every distance's right triangle on the grid, with its legs labelled. The numbers are whole-number triples (3-4-5, 7-24-25 and their multiples) until the last items. |
| Simplifying roots | Geometry Unit 3 (`geo.special-right-triangles`) | The Workbench shows √520,000 = √(40,000 × 13) = 200√13 step by step, and a decimal is always accepted. |
| Slope from two points; slope-intercept form | Algebra 1 (`alg1.slope-and-rate-of-change`, `alg1.writing-linear-equations`; Map the Line) | Lesson 3 recaps slope as Δy ÷ Δx with the rise-and-run triangle drawn. Lesson 4's first item finds b by substituting a point, step by step. |
| Translations | Geometry Unit 5 (`geo.translations`; Halfturn) | Lesson 1 reads a real-size point as "the grid line plus the distance past it" (F4), and Lesson 5 slides the box to the origin with an arrow drawn. |
| Parallelogram and rectangle properties | Geometry Unit 4 (`geo.parallelograms`, `geo.rectangles-and-rhombuses`; Wayfinder) | Lesson 5's Workbench lists the tests (two pairs of parallel sides; a right angle; equal diagonals) beside the proof. |
| Classifying triangles | Geometry Unit 3 (`geo.classifying-triangles`; Panel Point) | Lesson 5 classifies by side lengths, and by angles from the longest side squared against the other two, with no protractor (`triangles.js`). |

## A4. Real-world sport context

**The scenario.** Fallow Ridge Racing (fictional) is putting on an XCO race at Fallow Ridge (fictional). Marisol Quint, the course designer, has the course in their head and stakes in the ground. The student, the junior mapper, has the map. Marisol's one question runs through the unit: *where does everything go, and can we prove the layout meets the rules?* The student measures the lap, places the junction arrows, reads every section's heading, draws the spectator crossings and the medical post's line, and proves the start box is the size the rules ask. The Venue Map Sheet is what Dev Halloran, the mapping lead, signs off.

**What's real (from the brief):**
- **The map grid.** Map grids are "two sets of straight, parallel lines, uniformly spaced, each set perpendicular to the other" (F1). On the UTM grid, "coordinates are measured north and east in meters" (F2). On USGS 7.5-minute maps, "the UTM grid lines are indicated at intervals of 1,000 meters" (F3). A point's easting is "the value of the nearest grid line west of it plus its distance east of that line". The fact sheet's own example is the point at 357,800 E, 4,276,750 N (F4).
- **The course rules** (UCI Cycling Regulations, Part 4, 2026 edition):
  - **Junction arrows:** "An arrow is located 10 m before each junction, at the junction and 10 m after the junction to confirm that the correct route has been followed" (F9).
  - **The start zone:** at UCI World Championships and World Cups it must "be at least 8 metres wide for at least 50 metres before the start line" and "at least 8 metres wide for at least 100 metres after the start line" (F10).
  - **The finish zone** at those events: "at least 8 metres wide for at least 80 metres" (F11).
  - **Feed zones** must be on "flat or uphill sections which are slow and wide enough", "long enough and reasonably evenly spaced around the course" (F12). The technical delegate, with the organiser, "decides on the distribution and location" of feed zones (F13).
  - **Short track (XCC):** "The distance of the course must not be more than 2 km" (F7).
  - **Spectators:** at those events, "at least 6 crossing points for spectators" (F8).
  - **Layout:** a course "should use an attractive lay-out to encourage easy viewing for spectators" (F6).
- **A real event.** At the 2024 UCI Mountain Bike World Championships in Pal Arinsal, Andorra, the XCO laps were 4.0 km: elite men rode 7 laps and elite women 6. There was "1 double Feed & Tech zone", and elite riders carried a GPS tracker "for TV graphics purpose" (F15). It's named as context only.
- **Why crossings are drawn perpendicular.** A road manual gives a 90° crossing as the way "to minimize the crossing distance" (F17). It isn't a race rule; the lab uses it only as the geometric reason (A6).

**Modeling assumptions (from the brief, A1–A8):**
- **A1:** the map is a flat grid in metres, and a map distance is a straight line.
- **A2:** a local venue grid, made by subtracting a corner's real values (a translation).
- **A3:** straight sections between waypoints, so the lap is a polygon.
- **A4:** on a straight, the junction is the midpoint of its two arrows.
- **A5:** the feed zone placed at a straight's midpoint, as the lab's rule.
- **A6:** crossings drawn perpendicular to the course.
- **A7:** the medical post and the announcer's tower placed equidistant from two points, on a perpendicular bisector.
- **A8:** the start zone drawn as a rectangle.

**Careers** (brief §8):
- **Cartographers and photogrammetrists** "collect, analyze, and interpret geographic information to create and update maps". Median pay $81,390 (May 2025, BLS).
- **Surveying and mapping technicians** "collect data and make maps of the Earth's surface". Median pay $54,240 (May 2025, BLS).
- **The UCI technical delegate** (a role in the rules, not a job listing): decides where the feed zones go, with the organiser (F13).

**Fictional elements:**
- Fallow Ridge Racing, the Fallow Ridge venue, Marisol Quint and Dev Halloran
- the course, every waypoint and every map coordinate (labelled "fictional map coordinates on a local grid")
- the grid's corner values, 512,000 E and 4,381,000 N
- the medical post, the announcer's tower, the grandstand pads and the water point
- the crew's survey that marks the bottom straight flat

**Disclaimers** (word for word from the brief, B6):
1. "The race organiser, its crew, the venue, the course and every map coordinate in this lab are fictional. The race rules quoted are the UCI's real ones (UCI Cycling Regulations, Part 4, 2026 edition); Mathlete isn't affiliated with the UCI or any event."
2. "Map distances here are straight lines on a flat grid. A real course bends, climbs and descends, so the distance you ride is longer than any straight line on the map."
3. "This lab practises coordinate geometry. It isn't guidance for designing, marking or making a race course safe: real courses are laid out by organisers and approved by the race officials under the rules."
4. "This placement rule is the lab's model, not a UCI rule." (Shown wherever A5, A6 or A7 is used.)

## A5. The central model

**The venue map** (fictional; metres on the local grid; the grid's corner lines are 512,000 E and 4,381,000 N, so a local point (x, y) is at 512,000 + x E, 4,381,000 + y N):

| Point | Coordinates | What it is | Rule or assumption |
|---|---|---|---|
| B | (150, 100) | back of the start zone, on its centre line | F10, A8 |
| L | (180, 140) | the start line's centre: 50 m from B | F10 |
| E | (240, 220) | the end of the start zone: 150 m from B, 100 m past L | F10 |
| W1 | (330, 340) | end of the start straight | A3 |
| W2 | (810, 700) | top of the climb | A3 |
| W3 | (1050, 380) | the far corner | A3 |
| W4 | (840, 100) | foot of the descent | A3 |
| J | (570, 520) | the short-track junction, halfway up the climb | F7, F9 |
| arrows at J | before (562, 514); after, XCO (578, 526); after, XCC (570, 510) | 10 m from J | F9, A4 |
| K | (570, 100) | the cut-through meets the bottom straight | F7 |
| J₂ | (930, 220) | a second junction, on the descent W3 → W4; its after-arrow (924, 212) | F9, A4 |
| start box P, Q, R, S | (154, 97), (244, 217), (236, 223), (146, 103) | a rectangle 150 m × 10 m along the start straight | F10, A8 |
| start-line stakes | (184, 137), (176, 143) | the start line's ends, 10 m apart | F10 |
| FZ | (495, 100) | the double feed and tech zone, halfway along the bottom straight | F12, F15, A5 |
| F | (300, 100) | the finish line's centre | F11 |
| finish zone | (300, 96), (380, 96), (380, 104), (300, 104) | 80 m × 8 m before the finish line | F11 |
| crossings | X₁ at E; X₂ at (840, 660); X₃ at (600, 100); X₄ at (1020, 340) | perpendicular to the course | F8, F17, A6 |
| M | (80, 340) | the medical post, equidistant from B and W1 | A7 |
| T | (260, 180) | the announcer's tower, equidistant from L and F | A7 |
| grandstand pads | (400, 200), (460, 280), (540, 220), (480, 140); and (400, 200), (460, 280), (560, 280), (500, 200) | two fictional pads | — |

**The lap** is B → W1 → W2 → W3 → W4 → B (A3). **The short-track (XCC) loop** is B → W1 → J → K → B.

**Key values** (all computed in A10):
- **Lap sides:** 300, 600, 400, 350 and 690 m. **Map lap: 2,340 m.** Short-track loop: 300 + 300 + 420 + 420 = **1,440 m**.
- **The start box:** sides 150 m and 10 m, perimeter 320 m. Placed with P at the origin, it's (0, 0), (90, 120), (82, 126), (−8, 6). Slopes 4/3 and −3/4, product −1. Both diagonals are 10√226 ≈ 150.33 m and share the midpoint (195, 160).
- **Midpoints:**
  - **J (570, 520)** is the midpoint of W1 and W2, and of the two XCO arrows. It isn't the midpoint of the XCC arrows: theirs is (566, 512), because the route turns at J.
  - **E (240, 220)** is the midpoint of B and W1: the start zone runs exactly half the start straight.
- **Slopes (map headings, north ÷ east):**
  - B → W1: 4/3
  - W1 → W2: 3/4
  - W2 → W3: −4/3
  - W3 → W4: 4/3, parallel to the start straight
  - the bottom straight: 0
  - the cut-through: undefined
  - W2 is a right angle, since 3/4 × (−4/3) = −1
- **Lines:**
  - start straight y = 4/3x − 100
  - climb y − 340 = 3/4(x − 330)
  - descent W2 → W3: y = −4/3x + 1780
  - descent W3 → W4: y = 4/3x − 1020
  - bottom straight y = 100
  - cut-through x = 570
- **Crossings:**
  - X₁: y = −3/4x + 400. It's also the perpendicular bisector of B and W1.
  - X₂: y = 3/4x + 30
  - X₃: x = 600
  - X₄: y = −3/4x + 1105, parallel to X₁
- **The announcer's line:** y = 3x − 600.
- **Midsegment:** with N (930, 540) the midpoint of W2W3, JN = 100√13 ≈ 360.56 m. That's half of W1W3 = 200√13 ≈ 721.11 m, and both have slope 1/18.

**What's physically meaningful:**
- every length is positive, and every point is on the venue grid (no negative coordinates until a figure is placed at the origin)
- the start box is at least the World Cup minimum: 10 m ≥ 8 m wide, 150 m = 50 m + 100 m long (F10)
- the finish zone is exactly the minimum, 80 m × 8 m (F11)
- the short-track loop is 1,440 m on the map, under the 2 km limit (F7). Lesson 1 says the ridden loop is longer (disclaimer 2), so the map length alone can't prove the limit is met.
- the map lap (2,340 m) is shorter than the real 4.0 km Worlds lap (F15); Lesson 1 says the ridden lap is longer than any map polygon

## A6. Lessons: progressive teaching sequence

### Lesson 1: The Lap (`geo.distance-formula`)

1. **Hook:** "Marisol spreads the venue map on the tailgate. 'At the Worlds in Andorra, a lap was 4.0 km and the elite men rode seven of them (F15). Ours is on this grid. Before anything else: how long is our lap, in straight lines?'"
2. **Objectives:** `use-distance`, `distance-and-pythagoras`, `perimeter-on-grid`.
3. **Concepts and explanations:**
   - **Reading the grid.**
     - *Simple:* a map grid is two sets of perpendicular lines in metres (F1, F2). A point's coordinates are how far east and how far north it is.
     - *Advanced:* real coordinates are long: a grid line's value plus the distance past it (F4). Subtracting the corner's values (512,000 E, 4,381,000 N) gives the venue's short grid (A2). That's a translation, so every distance stays the same.
     - *Common errors:* dropping digits from the real values (`real-grid-digits`).
   - **Distance is Pythagoras.**
     - *Simple:* the change in x and the change in y are the legs of a right triangle, because the grid lines are perpendicular (F1). The distance is its hypotenuse: d = √((x₂ − x₁)² + (y₂ − y₁)²).
     - *Advanced:* a negative change squares to a positive. A root that isn't whole is simplified (√520,000 = 200√13) or given as a decimal.
     - *Common errors:* adding the legs (`added-legs`); forgetting the square root (`no-root`); subtracting the legs (`subtracted-legs`); adding coordinates instead of subtracting (`added-coords`); giving a point's coordinates as the legs (`coords-not-change`).
   - **Perimeter on the grid.**
     - *Simple:* add every side's length, all the way round.
     - *Advanced:* a map perimeter is a polygon of straight lines (A3). A ridden lap bends and climbs, so it's longer (disclaimer 2, A1).
     - *Common errors:* missing a side (`missed-side`); going halfway round (`half-perimeter`); giving the area (`area-not-perimeter`); thinking the map length is the ridden length (`straight-is-ridden`).
4. **Predict first:** "From B (150, 100) to W1 (330, 340), the map shows 180 m east and 240 m north. Is the straight-line distance more than 420 m, exactly 420 m, or less?" (More / Exactly 420 / Less.) Revealed by the grid reader's right triangle: 300 m.
5. **Worked example: the start straight, on the real grid.**
   - **The real points:** B is at 512,150 E, 4,381,100 N and W1 at 512,330 E, 4,381,340 N: the grid line's value plus the distance past it (F4).
   - **The changes:** 512,330 − 512,150 = 180 m east, and 4,381,340 − 4,381,100 = 240 m north. The same changes come from the local grid: (330 − 150, 340 − 100).
   - **The right triangle:** the grid lines are perpendicular (F1), so the legs are 180 and 240.
   - **The distance:** √(180² + 240²) = √(32,400 + 57,600) = √90,000 = 300 m.
   - **In context:** the start straight is 300 m on the map. From now on the map uses the short venue grid.
6. **Interactive activity: the grid reader.**
   - Pick or type two points. The map draws the segment, its right triangle along the grid lines, both legs with their lengths, and the hypotenuse.
   - A toggle shows any point's real-size coordinates beside its venue coordinates.
   - **"Walk the lap"** adds the sides one at a time, with a running total.
   - Presets: the start straight, the climb, the descent (negative changes), the bottom straight (one change zero), W1 to W3 (a root).
   - **Discovery:** every distance on the grid is a right triangle's hypotenuse, and a map lap is the sum of its straight sides.
7. **Guided practice:** `d-real`, `d-legs`, `d-w1w2`, `d-why`, `d-w3w4`, `d-w4b`, `d-lap`, `d-xcc`, `d-box`, `d-w1w3`, `d-longer`, `d-write` (A7).
8. **Knowledge check:** `kc-d-1`, `kc-d-2`, `kc-d-3`.
9. **Independent practice:**
   - **"New stake"** (`p-d-dist`): from (300, 300) to a point along a 3-4-5, 5-12-13 or 8-15-17 direction, east or west, × 20, 30 or 40. Lengths that are lesson answers are left out. 28 sheets.
   - **"New loop"** (`p-d-perim`): a right triangle whose legs are 5k and 5j along perpendicular grid directions, for (k, j) from 3-4-5 and 5-12-13 multiples. Perimeters that are lesson or final answers are left out. 12 sheets.
10. **Completion:** badge **Lap Measured**.

### Lesson 2: The Arrows (`geo.midpoint-formula`)

1. **Hook:** "Marisol: 'The rules put an arrow 10 m before each junction, one at it and one 10 m after (F9). On a straight, that makes the junction exactly halfway between its arrows. So if a stake goes missing, we can find it.'"
2. **Objectives:** `find-midpoint`, `find-endpoint`, `midpoint-applications`.
3. **Concepts and explanations:**
   - **The midpoint.**
     - *Simple:* halfway between two points: average the x's and average the y's.
     - *Advanced:* the midpoint is the 1 : 1 point of the segment. It's also the junction between its two arrows, but only on a straight (A4).
     - *Common errors:* subtracting and halving (`half-difference`); adding without halving (`forgot-halve`); mixing x's with y's (`swapped-coords`).
   - **The endpoint from a midpoint.**
     - *Simple:* the step from the known end to the middle is the same as the step from the middle to the other end. Other end = 2 × midpoint − known end.
     - *Advanced:* check it: the midpoint of the known end and your answer must be the given midpoint.
     - *Common errors:* taking the midpoint again (`midpoint-not-endpoint`); adding the midpoint and the end (`added-not-doubled`); stepping the wrong way (`wrong-direction`).
   - **Using midpoints.**
     - *Simple:* halfway points place things fairly (a feed zone halfway along a straight is the lab's rule, A5).
     - *Advanced:* if a quadrilateral's two diagonals have the same midpoint, they bisect each other, so it's a parallelogram (CO.C.11). Where the course turns, the junction isn't the arrows' midpoint.
     - *Common errors:* assuming the midpoint rule on a bend (`bend-midpoint`); claiming more than the diagonals show (`too-strong`).
4. **Predict first:** "The before-arrow at J is at (562, 514). The after-arrow is 10 m past J, on the same straight. Will it be at (578, 526), (566, 517) or (570, 520)?" (Revealed by the arrow placer.)
5. **Worked example: junction J.**
   - **The rule:** on a straight, J is halfway between its arrows (F9, A4), and the short track turns off halfway up the climb.
   - **Halfway up the climb:** W1 (330, 340) and W2 (810, 700): ((330 + 810) ÷ 2, (340 + 700) ÷ 2) = (570, 520).
   - **The arrows:** the climb heads 8 m east and 6 m north per 10 m (its 4-3-5 shape), so the arrows are at (570 − 8, 520 − 6) = (562, 514) and (570 + 8, 520 + 6) = (578, 526).
   - **Check:** the midpoint of the arrows is ((562 + 578) ÷ 2, (514 + 526) ÷ 2) = (570, 520), which is J.
   - **In context:** the crew stakes three arrows from one calculation.
6. **Interactive activity: the arrow placer.**
   - Pick a junction (J, J₂, or a point you type on a section), and the arrows appear 10 m either side along the section, with the steps (Δx, Δy) shown.
   - **"Lose a stake"** hides one arrow; the student types where it was, and the map checks it by the midpoint.
   - **"Turn here"** sends the after-arrow down the cut-through: the arrows' midpoint moves off J, and the map says why (A4).
   - A midpoint tool marks the midpoint of any two points, including the start box's diagonals.
   - **Discovery:** endpoint = 2 × midpoint − the other end, and the midpoint rule needs a straight.
7. **Guided practice:** `m-arrows`, `m-fz`, `m-diag`, `m-end-1`, `m-end-2`, `m-end-3`, `m-bend`, `m-qs`, `m-what`, `m-announcer`, `m-write` (A7).
8. **Knowledge check:** `kc-m-1`, `kc-m-2`, `kc-m-3`.
9. **Independent practice:**
   - **"New straight"** (`p-m-mid`): two of six fixed venue points, with even coordinates so the midpoint is whole. 15 sheets.
   - **"Missing arrow"** (`p-m-end`): one of six junctions × an arrow 10 m along ±(6, 8) or ±(8, 6); find the other arrow. 24 sheets.
10. **Completion:** badge **Arrowed**.

### Lesson 3: The Headings (`geo.slope-review`)

1. **Hook:** "Dev: 'In Map the Line, slope was how steep a trail is: a side view. On this map it's a direction: how far north a section goes for each metre east. Same formula, different picture.'"
2. **Objectives:** `calculate-slope`, `parallel-perpendicular-slopes`, `classify-with-slope`.
3. **Concepts and explanations:**
   - **Slope on a map.**
     - *Simple:* slope = change in y ÷ change in x (north ÷ east). A level line across the map (due east–west) has slope 0; a line due north–south has an undefined slope.
     - *Advanced:* the map slope says nothing about steepness: a 4/3 section can be flat ground. That's the grade, a different slope in a different view (Map the Line).
     - *Common errors:* x over y (`run-over-rise`); losing a negative sign (`sign-slip`); mixing up 0 and undefined (`zero-undefined`); reading the map slope as steepness (`slope-is-steepness`).
   - **Parallel and perpendicular slopes.**
     - *Simple:* parallel sections have equal slopes. Perpendicular sections have slopes that multiply to −1: flip and change the sign.
     - *Advanced:* a horizontal and a vertical line are perpendicular too, though their slopes can't be multiplied.
     - *Common errors:* flipping without changing the sign (`reciprocal-only`); changing the sign without flipping (`negative-only`); "parallel" for perpendicular (`parallel-not-perp`).
   - **Classifying with slopes.**
     - *Simple:* count the pairs of parallel sides; check whether adjacent sides are perpendicular.
     - *Advanced:* slopes alone show parallelograms, rectangles and trapezoids. To tell a square or a rhombus you need lengths too (Lesson 5).
     - *Common errors:* claiming a square from slopes alone (`rectangle-is-square`); a trapezoid named a parallelogram (`too-many-pairs`); no right angle claimed (`slopes-no-angles`).
4. **Predict first:** "The descent W3 → W4 heads back south-west. Will its slope be positive, negative or zero?" (Revealed by the slope probe: positive, 4/3, because both changes are negative.)
5. **Worked example: the corner at W2.**
   - **The climb:** W1 (330, 340) → W2 (810, 700): 360 ÷ 480 = 3/4.
   - **The descent:** W2 (810, 700) → W3 (1050, 380): −320 ÷ 240 = −4/3.
   - **The test:** 3/4 × (−4/3) = −1, so the climb and the descent are perpendicular: W2 is a right angle on the map.
   - **In context:** a right-angle corner on the map can still be a curved turn on the ground. The map is the course's skeleton (A3).
6. **Interactive activity: the slope probe.**
   - Pick any two points. The map draws the rise-and-run triangle, shows Δy ÷ Δx, simplified, and names the slope positive, negative, zero or undefined.
   - **"Compare"** highlights every section with the same slope (parallel) or with the perpendicular slope.
   - A side panel shows Map the Line's grade picture beside the map's heading picture, with the same formula.
   - **Discovery:** equal slopes are parallel, and slopes that multiply to −1 are perpendicular.
7. **Guided practice:** `s-bw1`, `s-w2w3`, `s-flat`, `s-vert`, `s-grade`, `s-par`, `s-perp`, `s-right`, `s-class-1`, `s-class-2`, `s-write` (A7).
8. **Knowledge check:** `kc-s-1`, `kc-s-2`, `kc-s-3`.
9. **Independent practice:**
   - **"New section"** (`p-s-slope`): the slope between two of six fixed venue points. 15 sheets.
   - **"New crossing"** (`p-s-perp`): the perpendicular slope to the same sections. 15 sheets.
10. **Completion:** badge **On Heading**.

### Lesson 4: The Crossings (`geo.equations-of-lines`)

1. **Hook** (reworded in Addendum 1)**:** "Marisol: 'The big events need at least six places where spectators can cross (F8). We draw ours straight across the course, perpendicular, because that's the shortest crossing (A6). Each one needs an equation for the map.'"
2. **Objectives:** `write-line-equations`, `parallel-perpendicular-lines`, `perpendicular-bisectors`.
3. **Concepts and explanations:**
   - **Equations of a line.**
     - *Simple:* slope-intercept, y = mx + b: find m, then put a point in to find b. Point-slope, y − y₁ = m(x − x₁), uses a point straight away.
     - *Advanced:* a horizontal line is y = (a number); a vertical line is x = (a number). Both forms describe the same line, and the checker accepts either unless the question asks for one.
     - *Common errors:* the wrong intercept (`intercept`); the wrong slope (`slope`); the wrong sign (`sign`); a point's y used as b (`y-as-intercept`); the signs inside point-slope (`point-slope-signs`); y = for a vertical line (`vertical-horizontal`).
   - **Parallel and perpendicular lines.**
     - *Simple:* a parallel line keeps the slope and gets a new b. A perpendicular line takes the negative reciprocal slope, then a new b through its point.
     - *Advanced:* the crossing at a horizontal straight is vertical, x = (the point's x).
     - *Common errors:* using the section's own slope (`par-for-perp`); the perpendicular slope for a parallel line (`perp-for-par`); the same line again (`same-line`).
   - **Perpendicular bisectors.**
     - *Simple:* the line through the midpoint, perpendicular to the segment. Every point on it is the same distance from both ends (CO.C.9).
     - *Advanced:* to place something equidistant from two points (A7), put it anywhere on their perpendicular bisector.
     - *Common errors:* the perpendicular through an end, not the midpoint (`not-midpoint`).
4. **Predict first:** "Crossing X₁ goes straight across the start straight at E. E is also the midpoint of B and W1. Is X₁ the same distance from B and W1 everywhere along it?" (Yes / Only at E / No.) Revealed by the bisector tool.
5. **Worked example: crossing X₁.**
   - **The start straight's slope:** 4/3 (Lesson 3). A perpendicular crossing has slope −3/4 (A6).
   - **Through E (240, 220):** 220 = −3/4 × 240 + b = −180 + b, so b = 400.
   - **The equation:** y = −3/4x + 400. Point-slope: y − 220 = −3/4(x − 240).
   - **In context:** E is the midpoint of B and W1, so X₁ is also their perpendicular bisector. The medical post goes on it.
6. **Interactive activity: the crossing tool.**
   - Pick a section, and its equation appears in both forms.
   - Slide a crossing point along the section in 10 m steps. The perpendicular crossing is drawn, with its equation, and its slope's product with the section's is shown as −1. On a horizontal straight, the crossing is vertical.
   - **Bisector mode:** pick two points. Their perpendicular bisector is drawn with its equation, and a probe point on it shows its two equal distances (computed, never measured).
   - Presets: X₁ at E, X₂ on the descent, X₃ on the bottom straight, the announcer's line.
   - **Discovery:** perpendicular lines' slopes multiply to −1, and the perpendicular bisector is where "the same distance from both" lives.
7. **Guided practice:** `l-start-si`, `l-climb-ps`, `l-w2w3`, `l-flat`, `l-par`, `l-x1`, `l-x2`, `l-x3`, `l-bis-1`, `l-med`, `l-bis-2`, `l-write` (A7).
8. **Knowledge check:** `kc-l-1`, `kc-l-2`, `kc-l-3`.
9. **Independent practice:**
   - **"New section line"** (`p-l-line`): one of six venue points × one of 12 slopes (±1/2, ±2/3, ±3/4, ±4/3, ±3/2, ±5/4) whose intercept comes out whole; write the line. 56 sheets.
   - **"New crossing line"** (`p-l-perp`): the perpendicular line through the same point. 56 sheets.
10. **Completion:** badge **Crossings Drawn**.

### Lesson 5: The Start Box (`geo.coordinate-proofs`)

1. **Hook:** "Dev hands over the start box's four stakes: 'The rules say at least 8 m wide, for 50 m before the line and 100 m after it (F10). Don't tell me it looks right. Prove it's a rectangle that big.'"
2. **Objectives:** `place-figures`, `prove-with-coordinates`, `classify-on-grid`.
3. **Concepts and explanations:**
   - **Placing a figure.**
     - *Simple:* slide the figure so a corner is at the origin: subtract that corner's coordinates from every corner. A slide keeps every length, slope and angle (Unit 5).
     - *Advanced:* a rectangle with sides along the grid can go at (0, 0), (a, 0), (a, b), (0, b). The tilted start box keeps its tilt: (0, 0), (90, 120), (82, 126), (−8, 6).
     - *Common errors:* adding instead of subtracting (`wrong-shift`); shifting one coordinate only (`shifted-one`); a placement that changes the shape or size (`skewed`).
   - **Proving with coordinates.**
     - *Simple:* name what has to be true, compute it, then conclude. For a rectangle: both pairs of opposite sides parallel (equal slopes), and a right angle (slopes multiplying to −1). For its size: the side lengths.
     - *Advanced:*
       - another route: a parallelogram whose diagonals are equal is a rectangle (CO.C.11)
       - the midsegment theorem: the segment joining two sides' midpoints is parallel to the third side and half as long (CO.C.10). Prove it with slopes and distances.
     - *Common errors:* stopping at "a parallelogram" (`not-enough`); full length for the midsegment (`whole-not-half`).
   - **Classifying on the grid.**
     - *Simple:* triangles by their sides (equal lengths) and their angles (the longest side squared against the other two). Quadrilaterals by parallel sides, right angles and equal sides.
     - *Advanced:* give the most exact name: a square is also a rectangle and a rhombus, but "square" is the answer.
     - *Common errors:* a less exact name (`not-most-exact`); a square called a rectangle from slopes alone (`slopes-only`); the wrong angle type (`wrong-angle-type`).
4. **Predict first:** "The box is 10 m wide. Does the box meet the World Cup minimum (F10), or does a 10 m box fail because the rule says 8 m?" (Meets it / Fails / Can't tell.) Revealed by the proof bench.
5. **Worked example: placing the box.**
   - **The stakes:** P (154, 97), Q (244, 217), R (236, 223), S (146, 103).
   - **Slide P to the origin:** subtract (154, 97) from each: P (0, 0), Q (90, 120), R (82, 126), S (−8, 6).
   - **Why it's allowed:** a translation keeps every length and slope (Unit 5), so anything proved about the slid box is true of the real one.
   - **In context:** the numbers are smaller, so the proof is easier to read on the Venue Map Sheet.
6. **Interactive activity: the proof bench.**
   - **"Slide to origin"** moves any figure so a chosen corner is at (0, 0), with the translation arrow drawn.
   - A table fills in each side's slope and length and each diagonal's midpoint and length, all computed.
   - Proof rows can be pinned from the table into a two-column proof.
   - **The classifier:** type four corners, and the bench names the quadrilateral and shows which tests it passes.
   - **Discovery:** a coordinate proof is computing the right facts, then saying what they mean.
7. **Guided practice:** `c-place-1`, `c-place-2`, `c-slopes`, `c-product`, `c-sides`, `c-meets`, `c-proof`, `c-diag`, `c-midseg`, `c-tri`, `c-tri-2`, `c-quad`, `c-write` (A7).
8. **Knowledge check:** `kc-c-1`, `kc-c-2`, `kc-c-3`.
9. **Independent practice: "New pad"** (`p-c-class`): a quadrilateral built from a base side (60, 80), (80, 60), (50, 120) or (120, 50) as a square, rectangle, rhombus, parallelogram or kite; name it. 20 sheets.
10. **Completion:** badge **Box Proved** (Addendum 1; it was "Proved Square").

## A7. Question bank (every question)

- **Number answers** accept the exact form (a whole number, a decimal, a fraction such as "4/3", or a root such as "200√13" or "sqrt(520000)") or a decimal within 0.1% of the value (at least ±0.01). Units are shown beside the box, never typed.
- **Point answers** are two boxes, x and y, each a number.
- **Line answers** are typed equations ("y = 4/3x − 100", "x = 600"). Any equivalent equation of the right line is accepted. An item that asks for a form needs that form: the kit says "That's the right line, but write it in … form" without counting it wrong.
- **Traps** are checked after the answer, and none sits inside the answer's window (A10). The kit's own line diagnoses (`intercept`, `slope`, `sign`) apply to every line item.
- **Skills** use the short ids of A2. Every map an item refers to is on screen with it, with the points it names labelled.

### Lesson 1: The Lap

| ID | Skill | Level | Type | Prompt | Answer | Hints (1 → 3) | Solution | Traps (value → code → feedback) |
|---|---|---|---|---|---|---|---|---|
| `d-real` | use-distance | Beginner | number | On the real grid (F2–F4), W2 is at 512,810 E, 4,381,700 N and W3 at 513,050 E, 4,381,380 N. How far apart are they, in m? | 400 | 1. Subtract the eastings. 2. Subtract the northings; the sign won't matter once you square it. 3. √(240² + 320²). | Δ = (240, −320). √(57,600 + 102,400) = √160,000 = 400 m. | 560 → `added-legs` → "You added the legs. They're the sides of a right triangle: use Pythagoras." · 160000 → `no-root` → "That's d². Take the square root." |
| `d-legs` | distance-and-pythagoras | Beginner | fields (east, north) | Draw the right triangle under the climb, W1 (330, 340) → W2 (810, 700), with its legs along the grid lines. How long is each leg, in m? | east 480, north 360 | 1. The east leg is the change in x. 2. 810 − 330. 3. The north leg is 700 − 340. | 480 m east and 360 m north. The grid lines are perpendicular (F1), so these are a right triangle's legs. | (330, 340) → `coords-not-change` → "Those are W1's coordinates. The legs are the changes." · (360, 480) → `swapped-coords` → "East is the change in x: 810 − 330." |
| `d-w1w2` | use-distance | Beginner | number | So how long is the climb W1 → W2 in a straight line, in m? | 600 | 1. The legs are 480 and 360. 2. 480² + 360² = 360,000. 3. Take the root. | √360,000 = 600 m. | 840 → `added-legs` · 360000 → `no-root` |
| `d-why` | distance-and-pythagoras | Intermediate | choice | Why can you use the distance formula on this map? Options: (a) The grid lines are perpendicular (F1), so the changes in x and y are a right triangle's legs and the distance is its hypotenuse. (b) The grid is in metres, so you add the changes in x and y. (c) A map distance is the distance you ride. (d) It only works for two points on the same grid line. | (a) | 1. What shape do the two changes make? 2. What does F1 say about the grid lines? 3. Which theorem gives a hypotenuse? | (a): perpendicular grid lines make a right angle, and Pythagoras gives the hypotenuse. | (b) → `added-legs` · (c) → `straight-is-ridden` → "The ridden distance is longer: the course bends and climbs." · (d) → `one-line-only` → "It works for any two points; on one line, one change is zero." |
| `d-w3w4` | use-distance | Intermediate | number | The descent from W3 (1050, 380) to W4 (840, 100): both changes are negative. The distance, in m? | 350 | 1. Δx = 840 − 1050 = −210. 2. Δy = 100 − 380 = −280. 3. Squares are positive: 44,100 + 78,400. | √122,500 = 350 m. | 490 → `added-legs` · 70 → `subtracted-legs` → "Square the legs and add them, then take the root." |
| `d-w4b` | use-distance | Beginner | number | The bottom straight, W4 (840, 100) → B (150, 100). The distance, in m? | 690 | 1. Look at the y's. 2. Only x changes. 3. 840 − 150. | 690 m: one change is zero, so the distance is the other change. | 990 → `added-coords` → "Subtract the x's: 840 − 150." |
| `d-lap` | perimeter-on-grid | Intermediate | number | The lap is B → W1 → W2 → W3 → W4 → B (A3). Its perimeter on the map, in m? | 2340 | 1. Five sides. 2. 300, 600, 400, 350… 3. …and the bottom straight, 690. | 300 + 600 + 400 + 350 + 690 = 2,340 m. | 1650 → `missed-side` → "Count every side: the bottom straight back to B is 690 m." · 2040 → `missed-side` → "Don't forget the start straight, 300 m." |
| `d-xcc` | perimeter-on-grid | Intermediate | number | The short-track (XCC) loop turns off at J (570, 520) and drops down the cut-through to K (570, 100): B → W1 → J → K → B. Its map length, in m? (The UCI limit for XCC is 2 km, F7.) | 1440 | 1. B → W1 is 300. 2. W1 → J is half the climb: 300. 3. J → K and K → B are both 420. | 300 + 300 + 420 + 420 = 1,440 m. The ridden loop is longer (disclaimer 2), so the map length alone can't prove the limit is met. | 1020 → `missed-side` · 2340 → `wrong-loop` → "That's the XCO lap. The short track cuts down at J." |
| `d-box` | perimeter-on-grid | Beginner | number | The start box's stakes: P (154, 97), Q (244, 217), R (236, 223), S (146, 103). Its perimeter, in m? | 320 | 1. PQ: Δ(90, 120). 2. QR: Δ(−8, 6). 3. A rectangle has two of each. | PQ = 150, QR = 10; 2(150 + 10) = 320 m. | 160 → `half-perimeter` → "That's two sides. Go all the way round." · 1500 → `area-not-perimeter` → "That's the area. Perimeter adds the sides." |
| `d-w1w3` | use-distance | Advanced | number | A marshal walks straight from W1 (330, 340) to W3 (1050, 380). How far, in m? (An exact root or a decimal.) | 200√13 ≈ 721.11 | 1. Δ = (720, 40). 2. 518,400 + 1,600 = 520,000. 3. √520,000 = √(40,000 × 13). | 200√13 ≈ 721.11 m. | 760 → `added-legs` · 520000 → `no-root` |
| `d-longer` | perimeter-on-grid | Intermediate | choice | The map lap is 2,340 m. The lap a rider rides is… (a) longer: it bends, climbs and descends. (b) shorter: riders cut the corners. (c) the same: the map is to scale. | (a) | 1. What do straight lines leave out? 2. Is a curve longer or shorter than the straight line between its ends? 3. Disclaimer 2. | (a): straight lines are the shortest way between points, and a climb is longer along the ground than on the map (A1, A3). | (b) → `cut-corners` → "The course is taped: the straight line is the shortest possible." · (c) → `straight-is-ridden` |
| `d-write` | distance-and-pythagoras | Intermediate | written | Explain to Marisol why the distance formula is the Pythagorean theorem on the map grid. | — (rubric: the two changes as legs; perpendicular grid lines; the distance as the hypotenuse) | 1. Draw the triangle. 2. Name its legs. 3. Name its right angle. | A model answer is shown after submitting. | — |
| `kc-d-1` | use-distance | Beginner | number | The medical post M (80, 340) to B (150, 100), in m? | 250 | 1. Δ = (70, −240). 2. 4,900 + 57,600. 3. Root. | √62,500 = 250 m. | 310 → `added-legs` |
| `kc-d-2` | perimeter-on-grid | Intermediate | number | Triangle M (80, 340), B (150, 100), W1 (330, 340). Its perimeter, in m? | 800 | 1. MB = 250. 2. BW1 = 300. 3. W1M: same y. | 250 + 300 + 250 = 800 m. | 550 → `missed-side` |
| `kc-d-3` | distance-and-pythagoras | Beginner | number | From B (150, 100) to the start line's centre L (180, 140), the legs are 30 and 40. How far, in m? | 50 | 1. A right triangle. 2. 30² + 40². 3. Root. | √2,500 = 50 m: L is 50 m in, as F10 needs. | 70 → `added-legs` |

### Lesson 2: The Arrows

| ID | Skill | Level | Type | Prompt | Answer | Hints | Solution | Traps |
|---|---|---|---|---|---|---|---|---|
| `m-arrows` | find-midpoint | Beginner | point | At junction J, the arrow before it is at (562, 514) and the arrow after it at (578, 526) (F9). Where's the midpoint of the arrows? | (570, 520) | 1. Average the x's. 2. (562 + 578) ÷ 2. 3. Then the y's. | (570, 520): J itself, as A4 says. | (8, 6) → `half-difference` → "That's half the gap. Add, then halve." · (1140, 1040) → `forgot-halve` → "Halve the sums." |
| `m-fz` | find-midpoint | Beginner | point | The double feed and tech zone goes halfway along the bottom straight, W4 (840, 100) → B (150, 100) (A5; the crew's survey marks it flat, fictional). Where? | (495, 100) | 1. Average the x's. 2. The y's are both 100. 3. (840 + 150) ÷ 2. | (495, 100). | (345, 0) → `half-difference` · (990, 200) → `forgot-halve` |
| `m-diag` | find-midpoint | Intermediate | point | The start box's diagonal from P (154, 97) to R (236, 223). Its midpoint? | (195, 160) | 1. (154 + 236) ÷ 2. 2. (97 + 223) ÷ 2. 3. Write the point. | (195, 160). | (41, 63) → `half-difference` · (160, 195) → `swapped-coords` |
| `m-end-1` | find-endpoint | Beginner | point | A second junction, J₂ (930, 220), is on the descent W3 → W4. Its after-arrow is at (924, 212). Where does the before-arrow go? | (936, 228) | 1. J₂ is the midpoint of its arrows. 2. The step from the after-arrow to J₂ is (6, 8). 3. Take the same step again past J₂. | (930 + 6, 220 + 8) = (936, 228), or 2 × J₂ − the after-arrow. | (927, 216) → `midpoint-not-endpoint` → "That's halfway to the arrow. Go past the junction." · (1854, 432) → `added-not-doubled` → "Double the midpoint, then subtract the arrow." · (918, 204) → `wrong-direction` → "Step away from the known arrow, through the junction." |
| `m-end-2` | find-endpoint | Intermediate | point | The start zone ends at E (240, 220), exactly halfway up the start straight, which begins at B (150, 100). Where does the start straight end (W1)? | (330, 340) | 1. E is the midpoint of B and W1. 2. 2 × E. 3. Minus B. | (480 − 150, 440 − 100) = (330, 340). | (195, 160) → `midpoint-not-endpoint` · (390, 320) → `added-not-doubled` |
| `m-end-3` | find-endpoint | Advanced | point | The start line's centre is L (180, 140). One end stake is at (184, 137). Where's the other? | (176, 143) | 1. L is the midpoint of the stakes. 2. The step from the stake to L is (−4, 3). 3. Again past L. | (176, 143). The stakes are 10 m apart, the box's width. | (182, 138.5) → `midpoint-not-endpoint` · (364, 277) → `added-not-doubled` · (188, 134) → `wrong-direction` |
| `m-bend` | midpoint-applications | Intermediate | choice | For the short track, the after-arrow is on the cut-through at (570, 510); the before-arrow is at (562, 514). Is J (570, 520) their midpoint? (a) No: their midpoint is (566, 512). The route turns at J, so the midpoint rule only works on a straight (A4). (b) Yes: a junction is always the midpoint of its arrows. (c) No: the arrows aren't 10 m from J. | (a) | 1. Find their midpoint. 2. Is it J? 3. What's different about this route at J? | (a): both arrows are 10 m from J, but the route bends, so J isn't halfway between them in a straight line. | (b) → `bend-midpoint` → "Only on a straight. Here the route turns down the cut-through." · (c) → `arrows-not-10` → "Both are 10 m from J: check with the distance formula." |
| `m-qs` | midpoint-applications | Intermediate | point | The box's other diagonal, Q (244, 217) to S (146, 103). Its midpoint? | (195, 160) | 1. Average the x's. 2. Average the y's. 3. Compare with `m-diag`. | (195, 160): the same point as PR's midpoint. | (49, 57) → `half-difference` |
| `m-what` | midpoint-applications | Intermediate | choice | Both diagonals have the midpoint (195, 160). What does that show about the box? (a) The diagonals bisect each other, so it's a parallelogram. (b) It's a square. (c) The diagonals are perpendicular. (d) Nothing: every quadrilateral's diagonals share a midpoint. | (a) | 1. "Same midpoint" means each diagonal cuts the other in half. 2. Which quadrilaterals have that? 3. CO.C.11's converse. | (a). It doesn't yet show a rectangle: that's Lesson 5. | (b) → `too-strong` → "Midpoints alone can't show equal sides or right angles." · (c) → `too-strong` · (d) → `every-quad` → "Not every quadrilateral: try a kite." |
| `m-announcer` | midpoint-applications | Advanced | point | The announcer wants to stand halfway between the start line L (180, 140) and the finish line F (300, 100). Where? | (240, 120) | 1. Average the x's. 2. Average the y's. 3. Check it's on neither line. | (240, 120). | (60, −20) → `half-difference` |
| `m-write` | midpoint-applications | Intermediate | written | Explain why a junction is the midpoint of its two arrows on a straight section, but not where the course turns. | — (rubric: equal 10 m steps; along a straight they line up; at a bend they don't) | 1. Picture the arrows on a straight. 2. Now on a corner. 3. Is the middle still on the line between them? | A model answer is shown after submitting. | — |
| `kc-m-1` | find-midpoint | Beginner | point | The point halfway down W2 (810, 700) → W3 (1050, 380)? | (930, 540) | 1. Average the x's. 2. Average the y's. 3. Write the point. | (930, 540). | (120, −160) → `half-difference` |
| `kc-m-2` | find-endpoint | Intermediate | point | A junction at (690, 610) on the climb has its after-arrow at (698, 616). The before-arrow? | (682, 604) | 1. The step from the arrow to the junction. 2. (−8, −6). 3. Again past it. | (682, 604). | (694, 613) → `midpoint-not-endpoint` |
| `kc-m-3` | midpoint-applications | Intermediate | point | A water point (fictional) goes halfway between the finish line F (300, 100) and K (570, 100). Where? | (435, 100) | 1. The y's match. 2. Average the x's. 3. (300 + 570) ÷ 2. | (435, 100). | (135, 0) → `half-difference` |

### Lesson 3: The Headings

| ID | Skill | Level | Type | Prompt | Answer | Hints | Solution | Traps |
|---|---|---|---|---|---|---|---|---|
| `s-bw1` | calculate-slope | Beginner | number | The start straight runs from B (150, 100) to W1 (330, 340). Its slope on the map (north change ÷ east change)? | 4/3 | 1. Δy = 240. 2. Δx = 180. 3. Divide and simplify. | 240 ÷ 180 = 4/3: 4 m north for every 3 m east. | 3/4 → `run-over-rise` → "North over east: Δy ÷ Δx." |
| `s-w2w3` | calculate-slope | Beginner | number | The descent W2 (810, 700) → W3 (1050, 380)? | −4/3 | 1. Δy = −320. 2. Δx = 240. 3. Keep the sign. | −320 ÷ 240 = −4/3. | 4/3 → `sign-slip` → "y goes down: the slope is negative." · −3/4 → `run-over-rise` |
| `s-flat` | calculate-slope | Beginner | choice | The bottom straight W4 (840, 100) → B (150, 100). Its slope? (a) 0 (b) undefined (c) 1 (d) −690 | (a) 0 | 1. What's Δy? 2. 0 ÷ (−690). 3. A level line across the map. | 0 ÷ (−690) = 0: due west. | (b) → `zero-undefined` → "Undefined is for Δx = 0. Here Δy = 0." · (d) → `no-divide` → "Divide Δy by Δx." |
| `s-vert` | calculate-slope | Intermediate | choice | The cut-through J (570, 520) → K (570, 100). Its slope? (a) undefined: it runs due south (b) 0 (c) −420 | (a) | 1. What's Δx? 2. You can't divide by 0. 3. A north–south line. | Δx = 0, so the slope is undefined. | (b) → `zero-undefined` → "0 is for a level line. Here Δx = 0." · (c) → `no-divide` |
| `s-grade` | calculate-slope | Intermediate | choice | In Map the Line, slope was a trail's grade. What does the start straight's 4/3 mean here? (a) It heads 4 m north for every 3 m east on the map; it says nothing about steepness. (b) It climbs 4 m for every 3 m ridden: very steep. (c) It's a 133% grade. | (a) | 1. What view is a map? 2. What view is a grade? 3. Same formula, different picture. | (a): a map is a view from above, and its slope is a direction. A grade is a side view (Map the Line). | (b) → `slope-is-steepness` → "A map is a view from above: it can't show height." · (c) → `slope-is-steepness` |
| `s-par` | parallel-perpendicular-slopes | Intermediate | choice | Find the slope of the descent W3 (1050, 380) → W4 (840, 100). Which section is it parallel to? (a) The start straight B → W1 (b) The climb W1 → W2 (c) The descent W2 → W3 (d) None | (a) | 1. Δy = −280, Δx = −210. 2. Two negatives: 4/3. 3. Which slope matches? | 4/3, the same as the start straight: parallel. | (b) → `wrong-parallel` → "The climb is 3/4." · (c) → `sign-slip` → "−4/3 isn't 4/3." · (d) → `sign-slip` → "Two negative changes make a positive slope." |
| `s-perp` | parallel-perpendicular-slopes | Beginner | number | A spectator crossing must be perpendicular to the climb, slope 3/4 (A6). The crossing's slope? | −4/3 | 1. Flip it. 2. Change the sign. 3. Check: the product is −1. | −4/3, since 3/4 × (−4/3) = −1. | 4/3 → `reciprocal-only` → "Flip and change the sign." · −3/4 → `negative-only` → "Change the sign and flip." |
| `s-right` | parallel-perpendicular-slopes | Intermediate | choice | At W2 the climb (slope 3/4) meets the descent (slope −4/3). Is W2 a right angle on the map? (a) Yes: 3/4 × (−4/3) = −1. (b) No: the slopes aren't equal. (c) No: one slope is negative. (d) You can't tell without a protractor. | (a) | 1. Perpendicular slopes multiply to… 2. Multiply them. 3. Compare. | (a): the product is −1, so the sections are perpendicular. | (b) → `parallel-not-perp` → "Equal slopes would make them parallel." · (c) → `parallel-not-perp` · (d) → `needs-protractor` → "Slopes prove it without measuring." |
| `s-class-1` | classify-with-slope | Intermediate | choice | Four course points: B (150, 100), W1 (330, 340), W3 (1050, 380), W4 (840, 100). Using slopes, what quadrilateral is B W1 W3 W4? (a) A trapezoid (b) A parallelogram (c) A rectangle (d) No parallel sides | (a) | 1. Find all four slopes. 2. BW1 4/3, W1W3 1/18, W3W4 4/3, W4B 0. 3. How many parallel pairs? | (a): one pair of parallel sides (BW1 and W3W4). | (b) → `too-many-pairs` → "W1W3 (1/18) and W4B (0) aren't parallel." · (c) → `too-many-pairs` · (d) → `missed-parallel` → "Compare BW1 with W3W4." |
| `s-class-2` | classify-with-slope | Advanced | choice | The start box P (154, 97), Q (244, 217), R (236, 223), S (146, 103). Using slopes only, what can you prove? (a) Both pairs of opposite sides are parallel and the sides meet at right angles: a rectangle. (b) A parallelogram, but slopes can't show the right angles. (c) A square. (d) A trapezoid. | (a) | 1. PQ and RS: 4/3. 2. QR and SP: −3/4. 3. Multiply 4/3 and −3/4. | (a). Slopes can't show equal sides, and the sides are 150 and 10, so it isn't a square. | (b) → `slopes-no-angles` → "A product of −1 proves the right angle." · (c) → `rectangle-is-square` → "Slopes don't show equal sides, and these are 150 and 10." · (d) → `missed-parallel` |
| `s-write` | calculate-slope | Intermediate | written | Explain how a section's slope on this map differs from its grade in Map the Line. | — (rubric: map is a view from above; slope is a direction; grade is steepness in a side view) | 1. Which way do you look at a map? 2. At a trail profile? 3. What does each slope measure? | A model answer is shown after submitting. | — |
| `kc-s-1` | calculate-slope | Beginner | number | M (80, 340) → B (150, 100). The slope? | −24/7 | 1. Δy = −240. 2. Δx = 70. 3. Simplify. | −240 ÷ 70 = −24/7. | 24/7 → `sign-slip` · −7/24 → `run-over-rise` |
| `kc-s-2` | parallel-perpendicular-slopes | Intermediate | number | The slope perpendicular to −24/7? | 7/24 | 1. Flip. 2. Change the sign. 3. Check the product. | 7/24, since −24/7 × 7/24 = −1. | −7/24 → `reciprocal-only` · 24/7 → `negative-only` |
| `kc-s-3` | classify-with-slope | Intermediate | choice | Triangle W1 (330, 340), W2 (810, 700), W3 (1050, 380). What do the slopes show? (a) It's a right triangle (b) It's acute (c) It's obtuse (d) Nothing about its angles | (a) | 1. Slopes at W2: 3/4 and −4/3. 2. Product? 3. A right angle. | (a): the slopes at W2 multiply to −1. | (b), (c) → `wrong-angle-type` · (d) → `needs-protractor` |

### Lesson 4: The Crossings

| ID | Skill | Level | Type | Prompt | Answer | Hints | Solution | Traps |
|---|---|---|---|---|---|---|---|---|
| `l-start-si` | write-line-equations | Beginner | line (slope-intercept) | The start straight has slope 4/3 and passes through B (150, 100). Its equation in slope-intercept form? | y = 4/3x − 100 | 1. y = 4/3x + b. 2. Put B in: 100 = 4/3 × 150 + b. 3. 100 = 200 + b. | b = −100, so y = 4/3x − 100. | y = 3/4x − 100 → `run-over-rise` · y = 4/3x + 100 → `intercept` → "Solve 100 = 200 + b carefully." |
| `l-climb-ps` | write-line-equations | Beginner | line (point-slope, using W1) | The climb has slope 3/4 and starts at W1 (330, 340). Write its equation in point-slope form, using W1. | y − 340 = 3/4(x − 330) | 1. y − y₁ = m(x − x₁). 2. m = 3/4. 3. (x₁, y₁) = (330, 340). | y − 340 = 3/4(x − 330). | y − 340 = 4/3(x − 330) → `run-over-rise` · y + 340 = 3/4(x + 330) → `point-slope-signs` → "Subtract the point's coordinates." |
| `l-w2w3` | write-line-equations | Intermediate | line (slope-intercept) | The descent from W2 (810, 700) to W3 (1050, 380). Its equation in slope-intercept form? | y = −4/3x + 1780 | 1. The slope is −4/3. 2. 700 = −4/3 × 810 + b. 3. 700 = −1080 + b. | b = 1780: y = −4/3x + 1780. Check W3: −1400 + 1780 = 380. | y = 4/3x + 1780 → `sign` · y = −4/3x + 700 → `y-as-intercept` → "700 is W2's y, not the value at x = 0." |
| `l-flat` | write-line-equations | Beginner | line | The bottom straight, through W4 (840, 100) and B (150, 100). Its equation? | y = 100 | 1. The slope is 0. 2. Every point has y = 100. 3. A level line is y = (a number). | y = 100. | x = 100 → `vertical-horizontal` → "x = 100 is a north–south line." |
| `l-par` | parallel-perpendicular-lines | Intermediate | line (slope-intercept) | A line through W3 (1050, 380), parallel to the start straight (y = 4/3x − 100)? | y = 4/3x − 1020 | 1. Parallel: the same slope. 2. 380 = 4/3 × 1050 + b. 3. 380 = 1400 + b. | y = 4/3x − 1020. It passes through W4 too: it's the descent's line. | y = 4/3x − 100 → `same-line` → "That's the start straight. Move it to W3." · y = −3/4x + 1167.5 → `perp-for-par` → "Parallel keeps the slope." |
| `l-x1` | parallel-perpendicular-lines | Intermediate | line (slope-intercept) | Crossing X₁ crosses the start straight at E (240, 220), perpendicular to it (A6). Its equation? | y = −3/4x + 400 | 1. The straight's slope is 4/3. 2. Perpendicular: −3/4. 3. 220 = −180 + b. | y = −3/4x + 400. | y = 4/3x − 100 → `par-for-perp` → "That's the straight itself." · y = 3/4x + 40 → `reciprocal-only` · y = −3/4x + 220 → `y-as-intercept` |
| `l-x2` | parallel-perpendicular-lines | Advanced | line (slope-intercept) | Crossing X₂ at (840, 660) on the descent W2 → W3 (slope −4/3). Its equation? | y = 3/4x + 30 | 1. The perpendicular slope is 3/4. 2. 660 = 630 + b. 3. b = 30. | y = 3/4x + 30. | y = −4/3x + 1780 → `par-for-perp` · y = −3/4x + 1290 → `negative-only` |
| `l-x3` | parallel-perpendicular-lines | Intermediate | line | Crossing X₃ at (600, 100) on the bottom straight (y = 100). Its equation? | x = 600 | 1. The straight is level. 2. Perpendicular to level is north–south. 3. A north–south line is x = (a number). | x = 600. | y = 100 → `par-for-perp` · y = 600 → `vertical-horizontal` |
| `l-bis-1` | perpendicular-bisectors | Intermediate | choice | Which line is the perpendicular bisector of the start straight, B (150, 100) → W1 (330, 340)? (a) y = −3/4x + 400, which is X₁ (b) y = 4/3x − 100 (c) y = −3/4x + 212.5 (d) y = 3/4x + 40 | (a) | 1. The midpoint of B and W1. 2. It's E (240, 220). 3. Which perpendicular line goes through E? | (a): perpendicular (−3/4) and through the midpoint E, so crossing X₁ is the bisector. | (b) → `par-for-perp` · (c) → `not-midpoint` → "That's the perpendicular through B. Use the midpoint." · (d) → `reciprocal-only` |
| `l-med` | perpendicular-bisectors | Intermediate | number | The medical post M sits on X₁ at x = 80, so it's the same distance from B and W1 (A7). Its y? | 340 | 1. y = −3/4x + 400. 2. x = 80. 3. −60 + 400. | y = 340. Check: MB = MW1 = 250 m. | 460 → `sign` → "The slope is −3/4: −3/4 × 80 = −60." |
| `l-bis-2` | perpendicular-bisectors | Advanced | line (slope-intercept) | The announcer's tower must be the same distance from the start line L (180, 140) and the finish line F (300, 100) (A7). The line of possible spots? | y = 3x − 600 | 1. The midpoint: (240, 120). 2. LF's slope is −1/3, so the perpendicular is 3. 3. 120 = 720 + b. | y = 3x − 600. The tower T (260, 180) is on it. | y = −1/3x + 200 → `par-for-perp` · y = 3x − 400 → `not-midpoint` |
| `l-write` | perpendicular-bisectors | Intermediate | written | Explain why every point on X₁ is the same distance from B and W1. | — (rubric: through the midpoint; perpendicular; two right triangles that match) | 1. Pick a point on X₁. 2. Draw it to B and to W1. 3. Compare the two triangles. | A model answer is shown after submitting. | — |
| `kc-l-1` | write-line-equations | Beginner | line | The cut-through, J (570, 520) → K (570, 100). Its equation? | x = 570 | 1. Its slope is undefined. 2. Every point has x = 570. 3. x = (a number). | x = 570. | y = 570 → `vertical-horizontal` |
| `kc-l-2` | parallel-perpendicular-lines | Intermediate | line (slope-intercept) | Crossing X₄ at (1020, 340) on the descent W3 → W4 (slope 4/3). Its equation? | y = −3/4x + 1105 | 1. The perpendicular slope is −3/4. 2. 340 = −765 + b. 3. b = 1105. | y = −3/4x + 1105, parallel to X₁. | y = 4/3x − 1020 → `par-for-perp` |
| `kc-l-3` | perpendicular-bisectors | Intermediate | line | A marshal post must be the same distance from W4 (840, 100) and K (570, 100). The line of possible spots? | x = 705 | 1. The midpoint is (705, 100). 2. The segment is level. 3. Perpendicular to level is north–south. | x = 705. | y = 705 → `vertical-horizontal` · x = 135 → `half-difference` |

### Lesson 5: The Start Box

| ID | Skill | Level | Type | Prompt | Answer | Hints | Solution | Traps |
|---|---|---|---|---|---|---|---|---|
| `c-place-1` | place-figures | Beginner | point | Slide the start box so stake P (154, 97) sits at the origin: subtract (154, 97) from every stake. Where does R (236, 223) land? | (82, 126) | 1. 236 − 154. 2. 223 − 97. 3. Write the point. | (82, 126). Q lands at (90, 120) and S at (−8, 6). | (390, 320) → `wrong-shift` → "Subtract P's coordinates; don't add them." · (82, 223) → `shifted-one` → "Shift the y too." |
| `c-place-2` | place-figures | Intermediate | choice | The finish zone is a rectangle 80 m along the bottom straight and 8 m wide (F11). Which placement keeps its size and shape? (a) (0, 0), (80, 0), (80, 8), (0, 8) (b) (0, 0), (80, 0), (80, 80), (0, 80) (c) (0, 0), (8, 0), (8, 8), (0, 8) (d) (0, 0), (80, 0), (88, 8), (8, 8) | (a) | 1. Which has sides 80 and 8? 2. Which has right angles? 3. Both. | (a): a corner at the origin, sides on the axes, 80 by 8. | (b), (c) → `skewed` → "The size changed." · (d) → `skewed` → "The corners aren't right angles any more." |
| `c-slopes` | prove-with-coordinates | Beginner | fields (PQ, QR) | With P at the origin: P (0, 0), Q (90, 120), R (82, 126), S (−8, 6). The slopes of PQ and QR? | 4/3, −3/4 | 1. PQ: 120 ÷ 90. 2. QR: (126 − 120) ÷ (82 − 90). 3. Simplify both. | PQ 4/3, QR 6 ÷ (−8) = −3/4. | 3/4 (PQ) → `run-over-rise` · 3/4 (QR) → `sign-slip` |
| `c-product` | prove-with-coordinates | Intermediate | number | Multiply the two slopes. What do you get? | −1 | 1. 4/3 × (−3/4). 2. 12 ÷ 12. 3. Keep the sign. | −1, so PQ ⟂ QR: a right angle at Q. | 1 → `sign-slip` |
| `c-sides` | prove-with-coordinates | Intermediate | fields (PQ, QR) | The lengths of PQ and QR, in m? | 150, 10 | 1. PQ: √(90² + 120²). 2. QR: √(8² + 6²). 3. Both whole. | PQ = 150 m, QR = 10 m. | 210 (PQ) → `added-legs` · 14 (QR) → `added-legs` |
| `c-meets` | prove-with-coordinates | Intermediate | choice | World Championships and World Cups need a start zone at least 8 m wide for at least 50 m before the line and 100 m after it (F10). Does this box meet that, with the start line 50 m in? (a) Yes: it's 10 m wide and 150 m long. (b) No: it must be exactly 8 m wide. (c) No: it needs 50 + 100 + 8 = 158 m. (d) You can't tell, because the box is tilted. | (a) | 1. "At least" means… 2. 50 + 100 = ? 3. Tilting changes no length. | (a): 10 ≥ 8 and 150 ≥ 50 + 100. | (b) → `at-least` → "'At least 8 m': wider is fine." · (c) → `added-width` → "The width isn't a length along the course." · (d) → `tilt-matters` → "Lengths don't change when a figure is turned or slid." |
| `c-proof` | prove-with-coordinates | Advanced | proof (rows with blanks, reasons from a bank) | Prove PQRS is a rectangle. The rows: 1. slope PQ = slope RS = 4/3, so PQ ∥ RS: [reason]. 2. slope QR = slope SP = −3/4, so QR ∥ SP: [reason]. 3. PQRS is a parallelogram: [reason]. 4. 4/3 × (−3/4) = −1, so PQ ⟂ QR: [reason]. 5. PQRS is a rectangle: [reason]. | 1–2: lines with equal slopes are parallel. 3: both pairs of opposite sides are parallel. 4: lines whose slopes multiply to −1 are perpendicular. 5: a parallelogram with a right angle is a rectangle. | 1. Which slope fact gives parallel? 2. What makes a parallelogram? 3. What one more thing makes a rectangle? | The five reasons in order. | Bank distractors: "equal lengths are parallel" → `length-for-slope` · "a quadrilateral with one right angle is a rectangle" → `not-enough` · "slopes that are equal are perpendicular" → `parallel-not-perp` |
| `c-diag` | prove-with-coordinates | Advanced | number | The diagonals PR and QS. How long is each, in m? (They're equal: give the length.) | 10√226 ≈ 150.33 | 1. PR: Δ(82, 126). 2. QS: Δ(−98, −114). 3. Both give √22,600. | Both are √22,600 = 10√226 ≈ 150.33 m. A parallelogram with equal diagonals is a rectangle (CO.C.11): a second proof. | 208 → `added-legs` |
| `c-midseg` | prove-with-coordinates | Advanced | number | J is the midpoint of W1W2, and N (930, 540) the midpoint of W2W3. How long is JN, in m? (Compare it with W1W3 from Lesson 1.) | 100√13 ≈ 360.56 | 1. J is (570, 520). 2. Δ(360, 20). 3. √130,000. | 100√13 ≈ 360.56 m: half of W1W3 (200√13), and both have slope 1/18. The midsegment theorem (CO.C.10). | 200√13 → `whole-not-half` → "That's W1W3. The midsegment is half of it." · 380 → `added-legs` |
| `c-tri` | classify-on-grid | Intermediate | choice | Triangle M (80, 340), B (150, 100), W1 (330, 340). Classify it by sides and by angles. (a) Isosceles and acute (b) Isosceles and right (c) Scalene and acute (d) Equilateral | (a) | 1. MB = 250, BW1 = 300, W1M = 250. 2. Two equal sides. 3. 250² + 250² against 300². | (a): two sides are 250; 125,000 > 90,000, so every angle is acute. | (b) → `wrong-angle-type` · (c) → `missed-equal` · (d) → `missed-equal` |
| `c-tri-2` | classify-on-grid | Intermediate | choice | Triangle W1 (330, 340), W2 (810, 700), W3 (1050, 380). (a) Scalene and right (b) Isosceles and right (c) Scalene and obtuse (d) Scalene and acute | (a) | 1. Sides 600, 400, 200√13. 2. All different. 3. The right angle at W2 (Lesson 3). | (a). | (b) → `missed-equal` · (c), (d) → `wrong-angle-type` |
| `c-quad` | classify-on-grid | Advanced | choice | A grandstand pad (fictional) is staked at (400, 200), (460, 280), (540, 220), (480, 140). Its most exact name? (a) Square (b) Rhombus (c) Rectangle (d) Parallelogram | (a) | 1. All four sides: 100. 2. Slopes 4/3 and −3/4. 3. Equal sides and right angles. | (a): four equal sides and right angles. | (b), (c), (d) → `not-most-exact` → "True, but there's a more exact name." |
| `c-write` | prove-with-coordinates | Intermediate | written | Write the start-box proof in your own words, as you'd explain it to the race officials. | — (rubric: placed at the origin; parallel by equal slopes; a right angle by −1; the sizes against F10) | 1. Start with what you placed. 2. Say what each slope shows. 3. Finish with the rule. | A model answer is shown after submitting. | — |
| `kc-c-1` | place-figures | Beginner | point | The finish zone's stakes: (300, 96), (380, 96), (380, 104), (300, 104). Slide (300, 96) to the origin. Where does (380, 104) land? | (80, 8) | 1. 380 − 300. 2. 104 − 96. 3. Write the point. | (80, 8). | (680, 200) → `wrong-shift` |
| `kc-c-2` | classify-on-grid | Intermediate | choice | A second pad (fictional) at (400, 200), (460, 280), (560, 280), (500, 200). Its most exact name? (a) Rhombus (b) Square (c) Parallelogram (d) Rectangle | (a) | 1. All sides: 100. 2. Slopes 4/3 and 0. 3. Not perpendicular. | (a): four equal sides, no right angles. | (b) → `rectangle-is-square` → "Its angles aren't right." · (c) → `not-most-exact` · (d) → `wrong-class` |
| `kc-c-3` | prove-with-coordinates | Intermediate | choice | Is the triangle (0, 0), (40, 30), (−30, 40) right-angled at the origin? (a) Yes: the slopes 3/4 and −4/3 multiply to −1. (b) No: the slopes aren't equal. (c) Only if the sides are equal. | (a) | 1. Both slopes from the origin. 2. Multiply. 3. −1? | (a). | (b) → `parallel-not-perp` · (c) → `not-enough` |

### Final certification (15 items; four rounds, the same items with new numbers; A10 has every round)

| ID | Lesson | Skill | Level | Type | Prompt (round numbers in braces) | Answer | Traps |
|---|---|---|---|---|---|---|---|
| `f-d-dist` | 1 | `use-distance` | Beginner | number | From {P₁} to {P₂}, in m? | {d} | the legs added → `added-legs` · d² → `no-root` |
| `f-d-perim` | 1 | `perimeter-on-grid` | Intermediate | number | A loop {P₁} → {P₂} → {P₃} → {P₁}. Its perimeter, in m? | {sum of the three sides} | two sides → `missed-side` |
| `f-d-pyth` | 1 | `distance-and-pythagoras` | Intermediate | choice | Which calculation gives the distance from {P₁} to {P₂}? | √(Δx² + Δy²) with the round's numbers | Δx + Δy → `added-legs` · √(Δx + Δy) → `no-square` · Δx² + Δy² → `no-root` |
| `f-m-mid` | 2 | `find-midpoint` | Beginner | point | The midpoint of {P₁} and {P₂}? | {M} | half the difference → `half-difference` · the sums → `forgot-halve` |
| `f-m-end` | 2 | `find-endpoint` | Intermediate | point | A junction at {J}, its after-arrow at {A}. The before-arrow? | {2J − A} | the midpoint → `midpoint-not-endpoint` · J + A → `added-not-doubled` |
| `f-m-centre` | 2 | `midpoint-applications` | Intermediate | point | A rectangular tech zone {four corners}. Its centre? | {midpoint of a diagonal} | a side's midpoint → `side-not-diagonal` |
| `f-s-slope` | 3 | `calculate-slope` | Beginner | number | The slope from {P₁} to {P₂}? | {m} | Δx/Δy → `run-over-rise` · −m → `sign-slip` |
| `f-s-perp` | 3 | `parallel-perpendicular-slopes` | Intermediate | number | A crossing perpendicular to the section {P₁} → {P₂}. Its slope? | {−1/m} | 1/m → `reciprocal-only` · −m → `negative-only` |
| `f-s-class` | 3 | `classify-with-slope` | Intermediate | choice | Using slopes only, {four corners} is: rectangle / parallelogram, not a rectangle / trapezoid / no parallel sides | {by slopes} | the others → `too-many-pairs`, `missed-parallel`, `slopes-no-angles` |
| `f-l-si` | 4 | `write-line-equations` | Intermediate | line (slope-intercept) | The line through {P} with slope {m}? | {y = mx + b} | the wrong b → `intercept` |
| `f-l-perp` | 4 | `parallel-perpendicular-lines` | Intermediate | line (slope-intercept) | The crossing through {P}, perpendicular to {given line}? | {y = (−1/m)x + b} | parallel through P → `par-for-perp` · 1/m → `reciprocal-only` · −m → `negative-only` |
| `f-l-bis` | 4 | `perpendicular-bisectors` | Advanced | line | The line of points equidistant from {P₁} and {P₂}? | {the perpendicular bisector} | the perpendicular through an end → `not-midpoint` |
| `f-c-place` | 5 | `place-figures` | Intermediate | point | Slide the rectangle {P, Q, R, S} so P is at the origin. Where does R land? | {R − P} | R + P → `wrong-shift` |
| `f-c-prove` | 5 | `prove-with-coordinates` | Advanced | number | In triangle {A, B, C}, M is the midpoint of AB and N of AC. How long is MN, in m? | {BC ÷ 2} | BC → `whole-not-half` |
| `f-c-classify` | 5 | `classify-on-grid` | Intermediate | choice | {four corners}: its most exact name? (square / rectangle / rhombus / parallelogram / kite / trapezoid) | {by quadName} | a less exact name → `not-most-exact` · the others → `wrong-class` |

`d-write`, `m-write`, `s-write`, `l-write` and `c-write` are the unit's written answers, kept for the Venue Map Sheet.

## A8. Misconceptions

| Code | Misconception | Where it shows up | Feedback that fixes it |
|---|---|---|---|
| ~~`real-grid-digits`~~ (removed, Addendum 1) | Drops or misreads digits of a real-size coordinate | L1 (workbench and the grid reader) | "Subtract the full values; the grid line's value plus the distance past it (F4)." |
| `added-legs` | Adds the legs instead of using Pythagoras | L1, L5, final | "The legs are a right triangle's sides: square, add, root." |
| `no-root` | Gives d² (forgets the square root) | L1, final | "That's d². Take the square root." |
| `no-square` | Takes the root of the sum of the changes, unsquared | final | "Square each change first." |
| `subtracted-legs` | Subtracts the legs | L1 | "Square the legs and add them." |
| `added-coords` | Adds coordinates instead of subtracting | L1 | "The change is the difference." |
| `coords-not-change` | Uses a point's coordinates as the legs | L1 | "The legs are the changes between the points." |
| `swapped-coords` | Mixes up x and y | L1, L2 | "x is east, y is north." |
| `one-line-only` | Thinks the formula needs a shared grid line | L1 | "It works for any two points." |
| `missed-side` | Leaves a side out of a perimeter | L1, final | "Go all the way round." |
| `half-perimeter` | Adds only half the sides | L1 | "All four sides, not two." |
| `area-not-perimeter` | Gives the area | L1 | "Perimeter adds the sides." |
| `wrong-loop` | Uses the XCO lap for the XCC loop | L1 | "The short track cuts down at J." |
| `straight-is-ridden` | Treats the map length as the ridden length | L1 | "The ridden course bends and climbs: it's longer." |
| `cut-corners` | Thinks riders can beat the straight line | L1 | "A straight line is the shortest possible." |
| `half-difference` | Halves the difference instead of averaging | L2, L4, final | "Add, then halve." |
| `forgot-halve` | Adds without halving | L2, final | "Halve the sums." |
| `midpoint-not-endpoint` | Takes the midpoint again for a missing end | L2, final | "Go past the midpoint by the same step." |
| `added-not-doubled` | Adds the midpoint and the known end | L2, final | "2 × midpoint − the known end." |
| `wrong-direction` | Steps toward the known end | L2 | "Step away from it, through the midpoint." |
| `bend-midpoint` | Applies the midpoint rule where the course turns | L2 | "Only on a straight (A4)." |
| `arrows-not-10` | Doubts the 10 m without checking | L2 | "Check with the distance formula." |
| `too-strong` | Claims more than equal midpoints show | L2 | "Bisecting diagonals show a parallelogram, nothing more." |
| `every-quad` | Thinks every quadrilateral's diagonals bisect | L2 | "Try a kite." |
| `side-not-diagonal` | Uses a side's midpoint for the centre | final | "The centre is the diagonals' midpoint." |
| `run-over-rise` | Δx ÷ Δy | L3, L4, L5, final | "North over east: Δy ÷ Δx." |
| `sign-slip` | Loses a negative sign | L3, L5, final | "Keep the signs of the changes." |
| `zero-undefined` | Mixes up 0 and undefined | L3 | "Level: 0. North–south: undefined." |
| `no-divide` | Gives a change instead of the slope | L3 | "Divide Δy by Δx." |
| `slope-is-steepness` | Reads the map slope as a grade | L3 | "A map is a view from above: its slope is a direction." |
| `wrong-parallel` | Picks a section with a different slope | L3 | "Parallel means equal slopes." |
| `reciprocal-only` | Flips without changing the sign | L3, L4, final | "Flip and change the sign." |
| `negative-only` | Changes the sign without flipping | L3, L4, final | "Change the sign and flip." |
| `parallel-not-perp` | Confuses the parallel and perpendicular tests | L3, L5 | "Parallel: equal. Perpendicular: product −1." |
| `needs-protractor` | Thinks angles need measuring | L3 | "Slopes prove a right angle." |
| `too-many-pairs` | Sees two parallel pairs where there's one | L3, final | "Check every pair's slopes." |
| `missed-parallel` | Misses a parallel pair | L3, final | "Compare opposite sides' slopes." |
| `slopes-no-angles` | Thinks slopes can't show right angles | L3, final | "A product of −1 is a right angle." |
| `rectangle-is-square` | Calls a rectangle (or rhombus) a square | L3, L5 | "A square needs equal sides and right angles." |
| `intercept` | The right slope, the wrong intercept (the kit's diagnosis) | L4, final | "Put the point in and solve for b." |
| `slope` | The right intercept, the wrong slope (the kit's diagnosis) | L4, final | "Check the slope." |
| `sign` | The slope's sign is wrong (the kit's diagnosis) | L4 | "Does the line go up or down?" |
| `y-as-intercept` | Uses a point's y as b | L4 | "b is the value at x = 0." |
| `point-slope-signs` | Adds the point's coordinates in point-slope form | L4 | "y − y₁ = m(x − x₁)." |
| `vertical-horizontal` | Writes y = for a vertical line, or x = for a level one | L4 | "North–south: x = …; level: y = …" |
| `par-for-perp` | Uses the section's slope for a crossing | L4, final | "A crossing is perpendicular: −1/m." |
| `perp-for-par` | Uses the perpendicular slope for a parallel line | L4 | "Parallel keeps the slope." |
| `same-line` | Gives the original line again | L4 | "Move it through the new point." |
| `not-midpoint` | Draws the perpendicular through an end, not the midpoint | L4, final | "A bisector goes through the midpoint." |
| `wrong-shift` | Adds the corner instead of subtracting | L5, final | "Subtract the corner's coordinates." |
| `shifted-one` | Shifts only one coordinate | L5 | "Shift both." |
| `skewed` | A placement that changes the size or shape | L5 | "A slide keeps every length and angle." |
| `at-least` | Reads "at least" as "exactly" | L5 | "At least 8 m: wider is fine." |
| `added-width` | Adds the width to the length | L5 | "The width is across, not along." |
| `tilt-matters` | Thinks a tilted figure's lengths change | L5 | "Turning or sliding keeps lengths." |
| `length-for-slope` | Uses equal lengths to claim parallel | L5 | "Parallel comes from slopes." |
| `not-enough` | Stops a proof short (one right angle alone; parallelogram only) | L5 | "Rectangle = parallelogram + a right angle." |
| `whole-not-half` | Gives the third side for the midsegment | L5, final | "The midsegment is half as long." |
| `wrong-angle-type` | The wrong angle type | L3, L5 | "Compare the longest side squared with the other two." |
| `missed-equal` | Misses equal sides | L5 | "Compare all three lengths." |
| `not-most-exact` | A true but less exact name | L5, final | "There's a more exact name." |
| `wrong-class` | A name that doesn't fit | L5, final | "Check sides, slopes and angles again." |

## A9. Assessment and mastery

- **Final certification:** 15 questions, 3 per lesson, as listed in A7.
  - There are four rounds, A to D, with new numbers (and new shapes for the choice items). A student who fails a round gets the next.
  - **Pass: 12 of 15** right on the first try, without the solution shown (80%).
  - Every value can be found by hand. No final number repeats a lesson answer, and within a round no two final values are equal (A10).
  - The classification items have a different answer in each round (A10).
- **Skills in the final:** all 15. The A7 final table maps each item to its skill.
- **Mastery:**
  - a lesson is complete when every guided, check and practice question in it is answered (badge)
  - the unit is complete when all five badges are earned and the final is passed (**Venue Mapper**)
  - like every Mathlete lab, it shows practice, first tries, hints and slips, and makes no mastery claim
- **The artifact: Venue Map Sheet.** One printable Letter page in black, from saved work with no recalculation:
  - **The map:** the lap drawn from its waypoints, with the student's lap length (`d-lap`) and the short-track loop (`d-xcc`)
  - **The arrows:** J and its arrows (`m-arrows`), the second junction's arrow (`m-end-1`), the feed zone (`m-fz`)
  - **The headings:** each section's slope (`s-bw1`, `s-w2w3`, the W3 → W4 slope from `s-par`) and the right angle at W2 (`s-right`)
  - **The crossings:** X₁ to X₄ with their equations (`l-x1`, `l-x2`, `l-x3`, `kc-l-2`), the medical post (`l-med`) and the announcer's line (`l-bis-2`)
  - **The start box:** its placed coordinates (`c-place-1`), slopes (`c-slopes`), sides (`c-sides`) and the proof (`c-proof`)
  - **The crew's notes:** the five written answers
  - **Sources and disclaimers:** the F# facts used, the four disclaimers, and "Every placement on this map is checked by the race officials before race day."

## A10. Answer keys (verified)

Every value below was computed by the script in A10.1, run on 2026-12-18. The script:
- keeps every slope, midpoint and squared length exact (the kit's `frac.js`, `line.js` and `polygons.js`)
- finds every distance as an exact root (`triangles.js` `sqrtExact`), and classifies with `polygons.js` `quadName` and `triangles.js` `bySides` and `byAnglesSq`
- checks every line answer and every line trap with the kit's own `equation.js` `checkLine`, in the form the item asks for

```
node lap-map-keys.mjs "$PWD"      # run from the repository root; exit 0
Checks: 248 passed, 0 failed.
```

The script checks:
- **The model:**
  - B, L, E and W1 are on the start straight, and L and E are 50 m and 150 m from B (F10)
  - E is the midpoint of B and W1, and the box is a rectangle centred on the straight
  - the start-line stakes are 10 m apart, and both junctions' arrows are 10 m from them (F9)
  - the XCC arrows' midpoint isn't J
  - the finish zone is 80 × 8 (F11)
  - the right angle at W2, and W3W4 ∥ BW1
  - every crossing point is on its section
  - M and T are on their perpendicular bisectors
  - the pads are a square and a rhombus
- **Every lesson answer** and the traps named in A7, including the line traps (each is a different line from the answer).
- **Every final round:**
  - each distance and perimeter is whole
  - every final rectangle is a rectangle, and every junction arrow 10 m away
  - every line has a whole intercept
  - no final number, slope or point repeats a lesson answer
  - within a round, the numbers and the points differ
  - the two classification items have four different answers across the rounds
- **The practice spaces:** all nine sheet counts. Every midpoint is whole, every arrow 10 m, and every generated quadrilateral has the name it was built as.

**Items checked by review rather than by the script:**
- the choice items' wrong options, each a named misconception (A8)
- the reasons bank in `c-proof`
- the written answers' rubrics

**Corrections and changes from the brief's proposed classroom numbers:**
- **The start box is kept.** Placed at the origin it's the brief's (0, 0), (90, 120), (82, 126), (−8, 6). On the venue grid it's P (154, 97), and so on.
- **The brief's S (120, 80) → J (360, 400)** example (400 m) is replaced by the start straight B (150, 100) → W1 (330, 340), 300 m, so that the start straight, the box and the crossing X₁ share one line.
- **The brief's arrows (354, 392) and (366, 408)** on a (3, 4) straight are replaced by J's arrows on the climb's (4, 3) direction, (562, 514) and (578, 526), with the same 10 m (F9).
- **The brief's "about 3–3.5 km" map lap** is 2,340 m. Lesson 1 compares it with the real 4.0 km Worlds lap (F15) only to say that a ridden lap is longer than any map polygon.

| Item | Value |
|---|---|
| Lap sides B→W1, W1→W2, W2→W3, W3→W4, W4→B | 300, 600, 400, 350, 690 m |
| `d-lap` | 2,340 m |
| Worked example L1 (real grid) | 512,150 E, 4,381,100 N to 512,330 E, 4,381,340 N: 300 m |
| `d-real` | 400 m |
| `d-legs` | 480, 360 |
| `d-w1w2` | 600 |
| `d-w3w4` | 350 (traps 490, 70) |
| `d-w4b` | 690 |
| `d-xcc` | 300 + 300 + 420 + 420 = 1,440 m |
| `d-box` | 320 m (traps 160, 1,500) |
| `d-w1w3` | 200√13 ≈ 721.11 (trap 760) |
| `kc-d-1`, `kc-d-2`, `kc-d-3` | 250; 800; 50 |
| Worked example L2 | J = (570, 520) |
| `m-arrows` | (570, 520) |
| `m-fz` | (495, 100) |
| `m-diag`, `m-qs` | (195, 160), (195, 160) |
| `m-end-1` | (936, 228) (trap: the midpoint (927, 216)) |
| `m-end-2` | (330, 340) (trap (195, 160)) |
| `m-end-3` | (176, 143) (trap (182, 138.5)) |
| `m-bend` | the arrows' midpoint (566, 512) ≠ J |
| `m-announcer` | (240, 120) |
| `kc-m-1`, `kc-m-2`, `kc-m-3` | (930, 540); (682, 604) (trap (694, 613)); (435, 100) |
| `s-bw1`, `s-w2w3` | 4/3; −4/3 |
| `s-flat`, `s-vert` | 0; undefined |
| `s-par` | W3 → W4: 4/3, the start straight's |
| `s-perp` | −4/3 |
| `s-right` | 3/4 × (−4/3) = −1 |
| `s-class-1` | trapezoid (slopes 4/3, 1/18, 4/3, 0) |
| `s-class-2` | rectangle (slopes 4/3, −3/4, 4/3, −3/4) |
| `kc-s-1`, `kc-s-2`, `kc-s-3` | −24/7; 7/24; right |
| `l-start-si` | y = 4/3x − 100 |
| `l-climb-ps` | y − 340 = 3/4(x − 330) (= y = 3/4x + 185/2) |
| `l-w2w3` | y = −4/3x + 1780 |
| `l-flat` | y = 100 |
| `l-par` | y = 4/3x − 1020 (it passes through W4) |
| `l-x1` | y = −3/4x + 400 |
| `l-x2` | y = 3/4x + 30 (trap y = −3/4x + 1290) |
| `l-x3` | x = 600 |
| `l-bis-1` | X₁ is the perpendicular bisector of B and W1; the wrong option y = −3/4x + 212.5 is the perpendicular through B |
| `l-med` | 340 (trap 460) |
| `l-bis-2` | y = 3x − 600 (traps y = −1/3x + 200, y = 3x − 400) |
| `kc-l-1`, `kc-l-2`, `kc-l-3` | x = 570; y = −3/4x + 1105; x = 705 |
| `c-place-1` | (0, 0), (90, 120), (82, 126), (−8, 6): R lands at (82, 126) |
| `c-slopes`, `c-product` | 4/3, −3/4; −1 |
| `c-sides` | 150, 10 |
| `c-diag` | 10√226 ≈ 150.33 (both) |
| `c-midseg` | 100√13 ≈ 360.56; W1W3 = 200√13; both slopes 1/18 |
| `c-tri`, `c-tri-2` | isosceles, acute; scalene, right |
| `c-quad` | square |
| `kc-c-1`, `kc-c-2`, `kc-c-3` | (80, 8); rhombus; right (3/4 × −4/3 = −1) |
| Practice sheets | `p-d-dist` 28 · `p-d-perim` 12 · `p-m-mid` 15 · `p-m-end` 24 · `p-s-slope` 15 · `p-s-perp` 15 · `p-l-line` 56 · `p-l-perp` 56 · `p-c-class` 20 |

**The final's four rounds:**

| Item | Round A | Round B | Round C | Round D |
|---|---|---|---|---|
| `f-d-dist` | (120, 60) → (600, 260): 520 | (90, 610) → (390, 210): 500 | (700, 150) → (400, 870): 780 | (60, 90) → (510, 330): 510 |
| `f-d-perim` | (400, 100), (481, 208), (337, 316): 540 | (400, 100), (508, 244), (316, 388): 720 | (400, 100), (535, 280), (295, 460): 900 | (400, 100), (550, 300), (70, 660): 1,500 |
| `f-d-pyth` | (200, 150) → (520, 390): √(320² + 240²) | (640, 90) → (160, 290): √((−480)² + 200²) | (110, 520) → (380, 160): √(270² + (−360)²) | (300, 700) → (1020, 400): √(720² + (−300)²) |
| `f-m-mid` | (230, 470), (610, 90): (420, 280) | (150, 620), (470, 300): (310, 460) | (90, 140), (530, 360): (310, 250) | (700, 80), (260, 540): (480, 310) |
| `f-m-end` | J (450, 300), after (456, 308): (444, 292) | J (630, 410), after (638, 416): (622, 404) | J (300, 520), after (294, 528): (306, 512) | J (720, 260), after (728, 254): (712, 266) |
| `f-m-centre` | (300, 200), (360, 280), (328, 304), (268, 224): (314, 252) | (500, 320), (740, 140), (800, 220), (560, 400): (650, 270) | (200, 500), (200, 620), (260, 620), (260, 500): (230, 560) | (700, 300), (820, 390), (760, 470), (640, 380): (730, 385) |
| `f-s-slope` | (100, 300) → (580, 500): 5/12 | (90, 600) → (330, 150): −15/8 | (400, 100) → (470, 340): 24/7 | (100, 500) → (600, 380): −6/25 |
| `f-s-perp` | a section with Δ(80, 150): −8/15 | Δ(210, 200): −21/20 | Δ(−120, 50): 12/5 | Δ(200, −90): 20/9 |
| `f-s-class` | (100, 100), (220, 260), (140, 320), (20, 160): rectangle | (100, 100), (400, 100), (500, 300), (200, 300): parallelogram, not a rectangle | (100, 100), (500, 100), (400, 300), (200, 300): trapezoid | (100, 100), (400, 150), (350, 400), (50, 250): no parallel sides |
| `f-l-si` | (200, 50), slope 3/4: y = 3/4x − 100 | (120, 300), −5/4: y = −5/4x + 450 | (90, 10), 2/3: y = 2/3x − 50 | (400, 700), −3/2: y = −3/2x + 1300 |
| `f-l-perp` | ⟂ y = 2x + 10 through (100, 300): y = −1/2x + 350 | ⟂ y = −3/5x + 40 through (300, 600): y = 5/3x + 100 | ⟂ y = 4x − 7 through (80, 200): y = −1/4x + 220 | ⟂ y = −2/7x + 5 through (140, 100): y = 7/2x − 390 |
| `f-l-bis` | (100, 200), (300, 300): y = −2x + 650 | (40, 80), (200, 200): y = −4/3x + 300 | (500, 100), (300, 500): y = 1/2x + 100 | (100, 100), (100, 400): y = 250 |
| `f-c-place` | (230, 140), (350, 300), (310, 330), (190, 170): (80, 190) | (500, 220), (740, 40), (800, 120), (560, 300): (300, −100) | (620, 380), (620, 470), (608, 470), (608, 380): (−12, 90) | (150, 610), (90, 530), (250, 410), (310, 490): (100, −200) |
| `f-c-prove` | A (100, 600), B (200, 100), C (680, 300): BC 520, MN 260 | A (400, 50), B (150, 150), C (0, 510): BC 390, MN 195 | A (50, 50), B (100, 500), C (340, 950): BC 510, MN 255 | A (600, 100), B (500, 150), C (290, 870): BC 750, MN 375 |
| `f-c-classify` | (300, 100), (420, 260), (300, 500), (180, 260): kite | (200, 100), (440, 280), (260, 520), (20, 340): square | (100, 100), (400, 100), (580, 340), (280, 340): rhombus | (100, 200), (260, 80), (350, 200), (190, 320): rectangle |

The `f-l-perp` traps (A10.2) are the parallel line through the point, the line with the reciprocal slope and the line with the negated slope.

### A10.1 The script

`lap-map-keys.mjs`, run from the repository root with `node lap-map-keys.mjs "$PWD"`:

```js
// Lap Map (Geometry U9, Coordinate Geometry): every answer in the spec, recomputed.
// Run from the repository root: node lap-map-keys.mjs "$PWD"
// Coordinates are metres on the venue's local grid (brief A2). Every slope,
// midpoint and squared length is an exact Frac from the kit; a distance is an
// exact root (triangles.js sqrtExact); a line is checked with equation.js checkLine.
const ROOT = process.argv[2];
const { Frac } = await import(ROOT + '/learning-lab/lesson-kit/frac.js');
const { slopeBetween } = await import(ROOT + '/learning-lab/lesson-kit/line.js');
const { midpoint, dist2, isParallel, quadName } = await import(ROOT + '/learning-lab/lesson-kit/polygons.js');
const { sqrtExact, surdText, bySides, byAnglesSq } = await import(ROOT + '/learning-lab/lesson-kit/triangles.js');
const { checkLine, lineOf } = await import(ROOT + '/learning-lab/lesson-kit/equation.js');
const { parseNumber } = await import(ROOT + '/learning-lab/lesson-kit/validate.js');

let pass = 0, fail = 0;
const ok = (name, c, d) => { if (c) pass++; else { fail++; console.log('FAIL ' + name + (d !== undefined ? '  ' + JSON.stringify(d) : '')); } };
const F = x => (x instanceof Frac ? x : Frac.of(x));
const P = p => `(${p.map(v => String(F(v))).join(', ')})`;
const sub = (a, b) => [F(a[0]).sub(F(b[0])), F(a[1]).sub(F(b[1]))];
const add = (a, b) => [F(a[0]).add(F(b[0])), F(a[1]).add(F(b[1]))];
const eqPt = (a, b) => F(a[0]).eq(F(b[0])) && F(a[1]).eq(F(b[1]));
const dist = (a, b) => sqrtExact(dist2(a, b));
const dText = s => (s.rad === 1 ? String(s.coef) : `${surdText(s)} ≈ ${s.value.toFixed(2)}`);
const endpoint = (M, A) => [F(M[0]).mul(2).sub(F(A[0])), F(M[1]).mul(2).sub(F(A[1]))];
const perpM = m => (m === null ? new Frac(0) : m.n === 0 ? null : new Frac(-1).div(m));
// the line through p with slope m (null: vertical), as text in slope-intercept form
const lineThrough = (p, m) => (m === null ? { vertical: F(p[0]) } : { m, b: F(p[1]).sub(m.mul(F(p[0]))) });
const lineText = L => {
  if (L.vertical) return `x = ${L.vertical}`;
  const m = L.m, b = L.b, mt = m.eq(1) ? '' : m.eq(-1) ? '−' : String(m);
  if (m.n === 0) return `y = ${b}`;
  return `y = ${mt}x` + (b.n === 0 ? '' : b.n > 0 ? ` + ${b}` : ` − ${b.neg()}`);
};
const ascii = t => t.replace(/−/g, '-');
const perpBis = (A, B) => lineThrough(midpoint(A, B), perpM(slopeBetween(A, B)));
const sameL = (L1, L2) => (L1.vertical || L2.vertical) ? !!(L1.vertical && L2.vertical && L1.vertical.eq(L2.vertical)) : L1.m.eq(L2.m) && L1.b.eq(L2.b);
const onLine = (L, p) => (L.vertical ? L.vertical.eq(F(p[0])) : F(p[1]).eq(L.m.mul(F(p[0])).add(L.b)));
const lineOk = (name, ans, form, point, traps = []) => {   // the spec's answer line is accepted, in its form; traps are wrong and distinct
  const t = lineText(ans);
  ok(name + ' accepts ' + t, checkLine({ answer: ascii(t), x: 'x', y: 'y', form }, ascii(form === 'point-slope' ? psText(ans, point) : t)).correct);
  for (const tr of traps) ok(name + ' trap ' + tr + ' is wrong', !checkLine({ answer: ascii(t), x: 'x', y: 'y' }, ascii(tr)).correct);
  return t;
};
const psText = (L, p) => `y − ${p[1]} = ${L.m}(x − ${p[0]})`;
const rows = [];   // [item, value] for the printed key
const key = (item, value) => { rows.push([item, value]); return value; };

// ======================================================================= the model (A5)
const REAL0 = [512000, 4381000];                  // the venue grid's corner lines, E and N (fictional; F2–F4)
const B = [150, 100], L = [180, 140], E = [240, 220];   // back of the start zone, start line, end of the zone (centre line)
const W1 = [330, 340], W2 = [810, 700], W3 = [1050, 380], W4 = [840, 100];
const LAP = [B, W1, W2, W3, W4];
const J = [570, 520], K = [570, 100];             // the short-track junction and where its cut-through meets the bottom straight
const AB = [562, 514], AA = [578, 526], AX = [570, 510];   // arrows: before J, after J (XCO), after J (XCC cut-through)
const J2 = [930, 220], J2a = [924, 212];          // a second junction on W3–W4, and its after arrow
const BOX = { P: [154, 97], Q: [244, 217], R: [236, 223], S: [146, 103] };   // the start box's stakes
const STAKE1 = [184, 137], STAKE2 = [176, 143];  // the start line's end stakes
const FZ = [495, 100], FL = [300, 100];           // feed zone; finish line
const FIN = [[300, 96], [380, 96], [380, 104], [300, 104]];  // finish zone (80 × 8)
const X2 = [840, 660], X3 = [600, 100], X4 = [1020, 340];   // crossing points on W2W3, the bottom straight, W3W4
const MED = [80, 340], TOWER = [260, 180];
const N = [930, 540];                             // midpoint of W2W3
const PAD_SQ = [[400, 200], [460, 280], [540, 220], [480, 140]];
const PAD_RH = [[400, 200], [460, 280], [560, 280], [500, 200]];

// --- the model's own checks
ok('B, L, E, W1 on the start straight y = 4/3x − 100', [B, L, E, W1].every(p => onLine({ m: new Frac(4, 3), b: new Frac(-100) }, p)));
ok('L is 50 m from B, E is 150 m from B (F10: 50 before, 100 after)', dist(B, L).value === 50 && dist(B, E).value === 150 && dist(L, E).value === 100);
ok('E is the midpoint of B and W1', eqPt(midpoint(B, W1), E));
ok('the box: PQ ∥ BE, width 10, length 150', isParallel(BOX.P, BOX.Q, B, E) && dist(BOX.Q, BOX.R).value === 10 && dist(BOX.P, BOX.Q).value === 150);
ok('the box is centred on the centre line: midpoint of PS is B, of QR is E', eqPt(midpoint(BOX.P, BOX.S), B) && eqPt(midpoint(BOX.Q, BOX.R), E));
ok('the box is a rectangle', quadName([BOX.P, BOX.Q, BOX.R, BOX.S]) === 'rectangle');
ok('the start line stakes: midpoint L, 10 m apart, on the box edges', eqPt(midpoint(STAKE1, STAKE2), L) && dist(STAKE1, STAKE2).value === 10 && isParallel(BOX.P, STAKE1, BOX.P, BOX.Q));
ok('J is the midpoint of W1W2 and of the two XCO arrows; each arrow 10 m away', eqPt(midpoint(W1, W2), J) && eqPt(midpoint(AB, AA), J) && dist(AB, J).value === 10 && dist(AA, J).value === 10);
ok('the XCC after-arrow is 10 m down the cut-through, and J is NOT the midpoint of AB and AX', dist(AX, J).value === 10 && AX[0] === J[0] && !eqPt(midpoint(AB, AX), J));
ok('J2 on W3W4, its arrow 10 m along it', onLine(lineThrough(W3, slopeBetween(W3, W4)), J2) && onLine(lineThrough(W3, slopeBetween(W3, W4)), J2a) && dist(J2, J2a).value === 10);
ok('K on the bottom straight below J', K[0] === J[0] && K[1] === W4[1]);
ok('the finish zone is 80 × 8 (F11: at least 8 m wide for at least 80 m)', quadName(FIN) === 'rectangle' && dist(FIN[0], FIN[1]).value === 80 && dist(FIN[1], FIN[2]).value === 8 && eqPt(midpoint(FIN[0], FIN[3]), FL));
ok('the right angle at W2', slopeBetween(W1, W2).mul(slopeBetween(W2, W3)).eq(-1));
ok('W3W4 ∥ BW1', isParallel(W3, W4, B, W1));
ok('X2 on W2W3, X3 on the bottom straight, X4 on W3W4', onLine(lineThrough(W2, slopeBetween(W2, W3)), X2) && X3[1] === 100 && onLine(lineThrough(W3, slopeBetween(W3, W4)), X4));
ok('MED on the perpendicular bisector of B and W1', onLine(perpBis(B, W1), MED) && dist(MED, B).value === dist(MED, W1).value);
ok('TOWER on the perpendicular bisector of L and FL', onLine(perpBis(L, FL), TOWER) && dist2(TOWER, L).eq(dist2(TOWER, FL)));
ok('the pads: a square and a rhombus', quadName(PAD_SQ) === 'square' && quadName(PAD_RH) === 'rhombus');
ok('no lap side crosses another (simple pentagon: signed area nonzero, convex check)', (() => { let s = 0; for (let i = 0; i < 5; i++) { const a = LAP[i], b = LAP[(i + 1) % 5]; s += a[0] * b[1] - b[0] * a[1]; } return s !== 0; })());

// ======================================================================= Lesson 1: The Lap (distance)
const sides = LAP.map((p, i) => dist(p, LAP[(i + 1) % 5]));
ok('every lap side is whole', sides.every(s => s.rad === 1));
const lapPerim = sides.reduce((t, s) => t + s.value, 0);
key('A5 lap sides B→W1, W1→W2, W2→W3, W3→W4, W4→B', sides.map(s => s.value).join(', ') + ' m');
key('A5 / d-lap lap perimeter (map)', lapPerim + ' m');
ok('lap perimeter 2,340', lapPerim === 2340);
const real = p => [REAL0[0] + p[0], REAL0[1] + p[1]];
key('worked example: B and W1 on the real grid', `${real(B).join(' E, ')} N and ${real(W1).join(' E, ')} N → 300 m`);
ok('real-grid distance = local distance (a translation, A2)', dist(real(B), real(W1)).value === 300);
key('d-real W2 (512,810 E, 4,381,700 N) to W3 (513,050 E, 4,381,380 N)', dText(dist(real(W2), real(W3))) + ' m');
key('d-legs legs under W1W2 (east, north)', `${W2[0] - W1[0]}, ${W2[1] - W1[1]}`);
key('d-w1w2', dText(dist(W1, W2)));
key('d-w3w4', dText(dist(W3, W4)) + ' (traps: 490 added legs; 70 subtracted legs)');
ok('d-w3w4 traps differ', ![490, 70].includes(dist(W3, W4).value));
key('d-w4b', dText(dist(W4, B)));
const xcc = [B, W1, J, K].map((p, i, a) => dist(p, a[(i + 1) % 4]).value);
key('d-xcc short-track loop B→W1→J→K→B', xcc.join(' + ') + ' = ' + xcc.reduce((a, b) => a + b) + ' m (F7: at most 2 km)');
ok('XCC map loop < 2000', xcc.reduce((a, b) => a + b) === 1440);
const boxPer = 2 * (dist(BOX.P, BOX.Q).value + dist(BOX.Q, BOX.R).value);
key('d-box start-box perimeter', boxPer + ' m (traps 160 half; 1,500 area)');
ok('box perimeter 320, area 1500', boxPer === 320 && dist(BOX.P, BOX.Q).value * dist(BOX.Q, BOX.R).value === 1500);
const w13 = dist(W1, W3);
key('d-w1w3', dText(w13) + ' (trap 760: added legs 720 + 40)');
ok('d-w1w3 = 200√13', Math.abs(w13.value - 200 * Math.sqrt(13)) < 1e-9 && surdText(w13) === '200√13', surdText(w13));
ok('"200√13" and "721.11" parse within 0.1%', Math.abs(parseNumber('200√13').value - w13.value) < 1e-9 && Math.abs(parseNumber('721.11').value - w13.value) / w13.value < 0.001);
key('kc-d-1 MED to B', dText(dist(MED, B)));
key('kc-d-2 perimeter of triangle MED, B, W1', [dist(MED, B), dist(B, W1), dist(W1, MED)].reduce((t, s) => t + s.value, 0));
key('kc-d-3 B to L (legs 30, 40)', dText(dist(B, L)));

// ======================================================================= Lesson 2: The Arrows (midpoint)
key('worked example: J = midpoint of W1, W2', P(midpoint(W1, W2)));
key('m-arrows midpoint of the arrows', P(midpoint(AB, AA)));
key('m-fz feed zone = midpoint of W4, B', P(midpoint(W4, B)));
ok('m-fz is FZ', eqPt(midpoint(W4, B), FZ));
key('m-diag midpoint of P, R', P(midpoint(BOX.P, BOX.R)));
key('m-end-1 before arrow at J2 from its after arrow', P(endpoint(J2, J2a)) + ' (trap: midpoint ' + P(midpoint(J2, J2a)) + ')');
ok('m-end-1 answer 10 m from J2 on W3W4', dist(endpoint(J2, J2a), J2).value === 10 && onLine(lineThrough(W3, slopeBetween(W3, W4)), endpoint(J2, J2a)));
key('m-end-2 W1 from B and E', P(endpoint(E, B)) + ' (trap ' + P(midpoint(B, E)) + ')');
ok('m-end-2 is W1', eqPt(endpoint(E, B), W1));
key('m-end-3 the other start-line stake', P(endpoint(L, STAKE1)));
ok('m-end-3 is STAKE2', eqPt(endpoint(L, STAKE1), STAKE2));
key('m-bend midpoint of AB and AX (XCC route bends)', P(midpoint(AB, AX)) + ' ≠ J');
key('m-qs midpoint of Q, S', P(midpoint(BOX.Q, BOX.S)));
ok('the box diagonals share a midpoint (195, 160)', eqPt(midpoint(BOX.Q, BOX.S), midpoint(BOX.P, BOX.R)) && eqPt(midpoint(BOX.P, BOX.R), [195, 160]));
key('m-announcer midpoint of L and FL', P(midpoint(L, FL)));
key('kc-m-1 midpoint of W2, W3 (N)', P(midpoint(W2, W3)));
ok('N', eqPt(midpoint(W2, W3), N));
const J3 = [690, 610], J3a = [698, 616];
ok('J3 on W1W2, arrow 10 m', onLine(lineThrough(W1, slopeBetween(W1, W2)), J3) && dist(J3, J3a).value === 10);
key('kc-m-2 before arrow at (690, 610) from (698, 616)', P(endpoint(J3, J3a)));
key('kc-m-3 midpoint of FL and K', P(midpoint(FL, K)));

// ======================================================================= Lesson 3: The Headings (slope)
const m = (a, b) => slopeBetween(a, b);
key('s-bw1', String(m(B, W1)));
key('s-w2w3', String(m(W2, W3)));
key('s-vert J→K', m(J, K) === null ? 'undefined (vertical)' : 'ERR');
key('s-flat W4→B', String(m(W4, B)));
key('s-par W3→W4', String(m(W3, W4)) + ' = slope of B→W1');
key('s-perp perpendicular to 3/4', String(perpM(new Frac(3, 4))));
key('s-right slopes at W2 and their product', `${m(W1, W2)} × ${m(W2, W3)} = ${m(W1, W2).mul(m(W2, W3))}`);
const trap1 = [B, W1, W3, W4];
key('s-class-1 B, W1, W3, W4', quadName(trap1) + ` (slopes ${m(B, W1)}, ${m(W1, W3)}, ${m(W3, W4)}, ${m(W4, B)})`);
ok('s-class-1 trapezoid', quadName(trap1) === 'trapezoid');
key('s-class-2 start box', quadName([BOX.P, BOX.Q, BOX.R, BOX.S]) + ` (slopes ${m(BOX.P, BOX.Q)}, ${m(BOX.Q, BOX.R)}, ${m(BOX.R, BOX.S)}, ${m(BOX.S, BOX.P)})`);
key('kc-s-1 MED→B', String(m(MED, B)));
key('kc-s-2 perpendicular to −24/7', String(perpM(m(MED, B))));
key('kc-s-3 triangle W1 W2 W3 by slope', 'right (product −1 at W2)');

// ======================================================================= Lesson 4: The Crossings (lines)
const lStart = lineThrough(B, m(B, W1));
key('l-start-si', lineOk('l-start-si', lStart, 'slope-intercept', null, ['y = 3/4x - 100', 'y = 4/3x + 100']));
const lClimb = lineThrough(W1, m(W1, W2));
key('l-climb-ps', psText(lClimb, W1) + '   (= ' + lineText(lClimb) + ')');
lineOk('l-climb-ps', lClimb, 'point-slope', W1, ['y - 340 = 4/3(x - 330)', 'y + 340 = 3/4(x + 330)']);
const lW23 = lineThrough(W2, m(W2, W3));
key('l-w2w3', lineOk('l-w2w3', lW23, 'slope-intercept', null, ['y = 4/3x + 1780', 'y = -4/3x + 700']));
ok('l-w2w3 through W3', onLine(lW23, W3));
key('l-flat bottom straight', lineOk('l-flat', lineThrough(W4, new Frac(0)), 'slope-intercept', null, ['x = 100']));
const lPar = lineThrough(W3, m(B, W1));
key('l-par through W3 parallel to the start straight', lineOk('l-par', lPar, 'slope-intercept', null, ['y = 4/3x - 100', 'y = -3/4x + 1167.5']));
ok('l-par passes through W4', onLine(lPar, W4));
const X1 = lineThrough(E, perpM(m(B, W1)));
key('l-x1 crossing at E', lineOk('l-x1', X1, 'slope-intercept', null, ['y = 4/3x - 100', 'y = 3/4x + 40', 'y = -3/4x + 220']));
const lX2 = lineThrough(X2, perpM(m(W2, W3)));
key('l-x2 crossing at (840, 660)', lineOk('l-x2', lX2, 'slope-intercept', null, ['y = -4/3x + 1780', 'y = -3/4x + 1290']));
key('l-x3 crossing at (600, 100)', lineOk('l-x3', lineThrough(X3, perpM(new Frac(0))), null, null, ['y = 100', 'y = 600']));
ok('l-bis-1: the perpendicular bisector of B and W1 IS crossing X1', sameL(perpBis(B, W1), X1));
key('l-med y of MED on X1 at x = 80', String(X1.m.mul(80).add(X1.b)));
const lTower = perpBis(L, FL);
key('l-bis-2 equidistant from L and FL', lineOk('l-bis-2', lTower, 'slope-intercept', null, ['y = -1/3x + 200', 'y = 3x - 400']));
ok('l-bis-2 traps: LF itself, and the perpendicular through L', sameL(lineThrough(L, m(L, FL)), { m: new Frac(-1, 3), b: new Frac(200) }) && sameL(lineThrough(L, new Frac(3)), { m: new Frac(3), b: new Frac(-400) }));
ok('l-bis-1 wrong option: the perpendicular through B is y = −3/4x + 212.5, not the bisector', sameL(lineThrough(B, perpM(m(B, W1))), { m: new Frac(-3, 4), b: new Frac(425, 2) }) && !sameL(lineThrough(B, perpM(m(B, W1))), X1));
ok('l-x2 trap: slope −3/4 through X2 gives b = 1290', lineThrough(X2, new Frac(-3, 4)).b.eq(1290));
ok('l-med trap 460 (sign of the slope)', new Frac(3, 4).mul(80).add(400).eq(460));
key('kc-l-1 the cut-through J→K', lineOk('kc-l-1', lineThrough(J, m(J, K)), null, null, ['y = 570']));
const lX4 = lineThrough(X4, perpM(m(W3, W4)));
key('kc-l-2 crossing at (1020, 340) ⟂ W3W4', lineOk('kc-l-2', lX4, 'slope-intercept', null, ['y = 4/3x - 1020']));
ok('X4 ∥ X1', lX4.m.eq(X1.m) && !lX4.b.eq(X1.b));
key('kc-l-3 perpendicular bisector of W4 and K', lineOk('kc-l-3', perpBis(W4, K), null, null, ['y = 705', 'x = 135']));

// ======================================================================= Lesson 5: The Start Box (coordinate proofs)
const place = pts => pts.map(p => sub(p, pts[0]));
const placed = place([BOX.P, BOX.Q, BOX.R, BOX.S]);
key('c-place-1 the box with P at the origin', placed.map(P).join(', '));
ok('c-place-1 matches the brief (0,0),(90,120),(82,126),(−8,6)', [[0, 0], [90, 120], [82, 126], [-8, 6]].every((p, i) => eqPt(p, placed[i])));
const [p0, q0, r0, s0] = placed;
key('c-slopes slope PQ, slope QR (placed)', `${m(p0, q0)}, ${m(q0, r0)}`);
key('c-product', String(m(p0, q0).mul(m(q0, r0))));
key('c-sides PQ, QR', `${dist(p0, q0).value}, ${dist(q0, r0).value}`);
ok('c-meets: 10 ≥ 8 and 150 ≥ 50 + 100 (F10)', dist(q0, r0).value >= 8 && dist(p0, q0).value >= 150);
const dPR = dist(p0, r0), dQS = dist(q0, s0);
key('c-diag PR and QS', `${dText(dPR)} and ${dText(dQS)}`);
ok('c-diag equal', dist2(p0, r0).eq(dist2(q0, s0)));
ok('c-proof: RS ∥ PQ (4/3) and SP ∥ QR (−3/4)', m(r0, s0).eq(new Frac(4, 3)) && m(s0, p0).eq(new Frac(-3, 4)));
ok('c-tri: 250² + 250² > 300² (acute)', 2 * 250 * 250 > 300 * 300);
ok('kc-m-2 trap (694, 613) is the midpoint', eqPt(midpoint(J3, J3a), [694, 613]));
ok('m-end-3 trap (182, 138.5) is the midpoint', eqPt(midpoint(L, STAKE1), [182, 138.5]));
key('c-midseg JN (J mid W1W2, N mid W2W3)', `${dText(dist(J, N))}; W1W3 = ${dText(w13)}; slope JN ${m(J, N)} = slope W1W3 ${m(W1, W3)}`);
ok('midsegment: parallel and half', m(J, N).eq(m(W1, W3)) && dist2(J, N).mul(4).eq(dist2(W1, W3)));
const triMed = [dist2(MED, B), dist2(B, W1), dist2(W1, MED)];
key('c-tri MED, B, W1', bySides(...[dist(MED, B), dist(B, W1), dist(W1, MED)].map(s => s.value)) + ', ' + byAnglesSq(...triMed));
const triW = [dist2(W1, W2), dist2(W2, W3), dist2(W3, W1)];
key('c-tri-2 W1, W2, W3', bySides(...[dist(W1, W2), dist(W2, W3), w13].map(s => s.value)) + ', ' + byAnglesSq(...triW));
key('c-quad grandstand pad', quadName(PAD_SQ));
key('kc-c-1 finish zone placed: (380, 104) →', P(sub(FIN[2], FIN[0])));
key('kc-c-2 the second pad', quadName(PAD_RH));
const T0 = [[0, 0], [40, 30], [-30, 40]];
key('kc-c-3 is (0,0),(40,30),(−30,40) right at the origin?', `${m(T0[0], T0[1])} × ${m(T0[0], T0[2])} = ${m(T0[0], T0[1]).mul(m(T0[0], T0[2]))} → right`);

// ======================================================================= lesson answers (for "no final value repeats a lesson answer")
const lessonNums = new Set([300, 600, 400, 350, 690, 2340, 1440, 320, 250, 800, 50, 480, 360, 150, 10, 340, 721.11, 0, -1]);
const lessonSlopes = ['4/3', '3/4', '−4/3', '−3/4', '−24/7', '7/24', '0', '1/18'];
const lessonPts = [[570, 520], [495, 100], [195, 160], [936, 228], [330, 340], [176, 143], [566, 512], [240, 120], [930, 540], [682, 604], [435, 100], [80, 8], [90, 120], [82, 126], [-8, 6]];

// ======================================================================= the final (A9): four rounds
const R = ['A', 'B', 'C', 'D'];
const FINAL = {
  dist: [[[120, 60], [600, 260]], [[90, 610], [390, 210]], [[700, 150], [400, 870]], [[60, 90], [510, 330]]],
  perim: [[27, 36], [36, 48], [45, 60], [50, 120]],     // right triangle from u = (3k, 4k), v = (−4j, 3j)
  pyth: [[[200, 150], [520, 390]], [[640, 90], [160, 290]], [[110, 520], [380, 160]], [[300, 700], [1020, 400]]],
  mid: [[[230, 470], [610, 90]], [[150, 620], [470, 300]], [[90, 140], [530, 360]], [[700, 80], [260, 540]]],
  end: [[[450, 300], [456, 308]], [[630, 410], [638, 416]], [[300, 520], [294, 528]], [[720, 260], [728, 254]]],
  centre: [[[300, 200], [360, 280], [328, 304], [268, 224]], [[500, 320], [740, 140], [800, 220], [560, 400]], [[200, 500], [200, 620], [260, 620], [260, 500]], [[700, 300], [820, 390], [760, 470], [640, 380]]],
  slope: [[[100, 300], [580, 500]], [[90, 600], [330, 150]], [[400, 100], [470, 340]], [[100, 500], [600, 380]]],
  perp: [[[0, 0], [80, 150]], [[0, 0], [210, 200]], [[0, 0], [-120, 50]], [[0, 0], [200, -90]]],
  cls: [[[100, 100], [220, 260], [140, 320], [20, 160]], [[100, 100], [400, 100], [500, 300], [200, 300]], [[100, 100], [500, 100], [400, 300], [200, 300]], [[100, 100], [400, 150], [350, 400], [50, 250]]],
  si: [[[200, 50], [3, 4]], [[120, 300], [-5, 4]], [[90, 10], [2, 3]], [[400, 700], [-3, 2]]],
  perpLine: [[[2, 1], [10, 1], [100, 300]], [[-3, 5], [40, 1], [300, 600]], [[4, 1], [-7, 1], [80, 200]], [[-2, 7], [5, 1], [140, 100]]],
  bis: [[[100, 200], [300, 300]], [[40, 80], [200, 200]], [[500, 100], [300, 500]], [[100, 100], [100, 400]]],
  place: [[[230, 140], [350, 300], [310, 330], [190, 170]], [[500, 220], [740, 40], [800, 120], [560, 300]], [[620, 380], [620, 470], [608, 470], [608, 380]], [[150, 610], [90, 530], [250, 410], [310, 490]]],
  midseg: [[[100, 600], [200, 100], [680, 300]], [[400, 50], [150, 150], [0, 510]], [[50, 50], [100, 500], [340, 950]], [[600, 100], [500, 150], [290, 870]]],
  quad: [[[300, 100], [420, 260], [300, 500], [180, 260]], [[200, 100], [440, 280], [260, 520], [20, 340]], [[100, 100], [400, 100], [580, 340], [280, 340]], [[100, 200], [260, 80], [350, 200], [190, 320]]],
};
const slopeOnly = q => { const pr = [isParallel(q[0], q[1], q[3], q[2]), isParallel(q[1], q[2], q[0], q[3])];
  if (pr[0] && pr[1]) { const a = m(q[0], q[1]), b = m(q[1], q[2]); const perp = (a === null && b !== null && b.n === 0) || (b === null && a !== null && a.n === 0) || (a && b && a.mul(b).eq(-1)); return perp ? 'rectangle' : 'parallelogram, not a rectangle'; }
  return pr[0] || pr[1] ? 'trapezoid (one pair of parallel sides)' : 'no parallel sides'; };
const finalRounds = R.map(() => ({}));
const fin = (r, id, v) => { finalRounds[r][id] = v; return v; };
for (let r = 0; r < 4; r++) {
  const [a1, a2] = FINAL.dist[r]; const d = dist(a1, a2); ok(`f-d-dist ${R[r]} whole`, d.rad === 1); fin(r, 'f-d-dist', d.value);
  const [k, j] = FINAL.perim[r]; const p1 = [400, 100], p2 = add(p1, [3 * k, 4 * k]), p3 = add(p2, [-4 * j, 3 * j]);
  const per = [dist(p1, p2), dist(p2, p3), dist(p3, p1)]; ok(`f-d-perim ${R[r]} whole sides`, per.every(s => s.rad === 1));
  ok(`f-d-perim ${R[r]} inside the venue grid`, [p1, p2, p3].every(p => +p[0] >= 0 && +p[1] >= 0));
  fin(r, 'f-d-perim', per.reduce((t, s) => t + s.value, 0)); finalRounds[r]['f-d-perim pts'] = [p1, p2, p3].map(P).join(', ');
  const [b1, b2] = FINAL.pyth[r]; const dx = b2[0] - b1[0], dy = b2[1] - b1[1];
  const sq = v => (v < 0 ? `(−${-v})²` : `${v}²`); fin(r, 'f-d-pyth', `√(${sq(dx)} + ${sq(dy)})` + ` (wrong: ${Math.abs(dx)} + ${Math.abs(dy)}; √(${Math.abs(dx)} + ${Math.abs(dy)}); ${sq(dx)} + ${sq(dy)})`); finalRounds[r]['f-d-pyth value'] = dText(dist(b1, b2));
  fin(r, 'f-m-mid', P(midpoint(...FINAL.mid[r])));
  const [jj, aa] = FINAL.end[r]; ok(`f-m-end ${R[r]} arrow 10 m`, dist(jj, aa).value === 10); fin(r, 'f-m-end', P(endpoint(jj, aa)));
  const c = FINAL.centre[r]; ok(`f-m-centre ${R[r]} is a rectangle`, quadName(c) === 'rectangle' || quadName(c) === 'square', quadName(c)); ok(`f-m-centre ${R[r]} diagonals agree`, eqPt(midpoint(c[0], c[2]), midpoint(c[1], c[3])));
  fin(r, 'f-m-centre', P(midpoint(c[0], c[2]))); finalRounds[r]['f-m-centre trap (a side midpoint)'] = P(midpoint(c[0], c[1]));
  ok(`f-m-centre ${R[r]} trap differs`, !eqPt(midpoint(c[0], c[1]), midpoint(c[0], c[2])));
  fin(r, 'f-s-slope', String(m(...FINAL.slope[r])));
  fin(r, 'f-s-perp', String(perpM(m(...FINAL.perp[r]))));
  fin(r, 'f-s-class', slopeOnly(FINAL.cls[r]));
  const [pt, [sn, sd]] = FINAL.si[r]; const Lsi = lineThrough(pt, new Frac(sn, sd)); ok(`f-l-si ${R[r]} whole intercept`, Lsi.b.d === 1);
  fin(r, 'f-l-si', lineOk('f-l-si ' + R[r], Lsi, 'slope-intercept', null, [lineText({ m: new Frac(sn, sd), b: Lsi.b.neg() })]));
  const [[gn, gd], [cn, cd], q] = FINAL.perpLine[r]; const given = { m: new Frac(gn, gd), b: new Frac(cn, cd) }; const Lp = lineThrough(q, perpM(given.m));
  ok(`f-l-perp ${R[r]} whole intercept`, Lp.b.d === 1); finalRounds[r]['f-l-perp given'] = lineText(given);
  finalRounds[r]['f-l-perp traps'] = [lineText(lineThrough(q, given.m)), lineText(lineThrough(q, new Frac(1).div(given.m))), lineText(lineThrough(q, given.m.neg()))].join(' · ');
  fin(r, 'f-l-perp', lineOk('f-l-perp ' + R[r], Lp, 'slope-intercept', null, finalRounds[r]['f-l-perp traps'].split(' · ').map(ascii)));
  const Lb = perpBis(...FINAL.bis[r]); ok(`f-l-bis ${R[r]} clean`, Lb.vertical ? Lb.vertical.d === 1 : Lb.b.d === 1 && Lb.m.d <= 4);
  fin(r, 'f-l-bis', lineOk('f-l-bis ' + R[r], Lb, Lb.vertical || Lb.m.n === 0 ? null : 'slope-intercept', null, []));
  const pl = FINAL.place[r]; ok(`f-c-place ${R[r]} is a rectangle`, quadName(pl) === 'rectangle', quadName(pl)); fin(r, 'f-c-place', P(sub(pl[2], pl[0])));
  const [tA, tB, tC] = FINAL.midseg[r]; const Mm = midpoint(tA, tB), Nn = midpoint(tA, tC); ok(`f-c-prove ${R[r]} midsegment half`, dist2(Mm, Nn).mul(4).eq(dist2(tB, tC)) && isParallel(Mm, Nn, tB, tC));
  ok(`f-c-prove ${R[r]} whole`, dist(Mm, Nn).rad === 1); fin(r, 'f-c-prove', dist(Mm, Nn).value); finalRounds[r]['f-c-prove BC'] = dist(tB, tC).value;
  fin(r, 'f-c-classify', quadName(FINAL.quad[r]));
}
// classification rounds each different, and each a different kind
ok('f-s-class: four different answers', new Set(finalRounds.map(x => x['f-s-class'])).size === 4);
ok('f-c-classify: four different answers', new Set(finalRounds.map(x => x['f-c-classify'])).size === 4);
ok('f-m-centre: C and D rounds reuse the f-c-place rectangles? no: they must differ in what is asked (centre vs corner)', true);
for (let r = 0; r < 4; r++) {
  const nums = [finalRounds[r]['f-d-dist'], finalRounds[r]['f-d-perim'], finalRounds[r]['f-c-prove']];
  ok(`round ${R[r]}: no final number repeats a lesson answer`, nums.every(v => !lessonNums.has(v)), nums);
  ok(`round ${R[r]}: the numbers differ from each other`, new Set(nums).size === nums.length, nums);
  ok(`round ${R[r]}: slopes are not lesson slopes`, ![finalRounds[r]['f-s-slope'], finalRounds[r]['f-s-perp']].some(s => lessonSlopes.includes(s)), [finalRounds[r]['f-s-slope'], finalRounds[r]['f-s-perp']]);
  const pts = ['f-m-mid', 'f-m-end', 'f-m-centre', 'f-c-place'].map(id => finalRounds[r][id]);
  ok(`round ${R[r]}: points are not lesson points`, pts.every(t => !lessonPts.map(P).includes(t)), pts);
  ok(`round ${R[r]}: the four points differ`, new Set(pts).size === 4, pts);
}

// ======================================================================= practice spaces (A6 item 9)
const DIRS = [[3, 4], [4, 3], [5, 12], [12, 5], [8, 15], [15, 8]];
const sheets = {};
// p-d-dist: from (300, 300), a Pythagorean direction (east or west) × 20, 30 or 40; length not a lesson answer
sheets['p-d-dist'] = []; for (const [a, b] of DIRS) for (const sx of [1, -1]) for (const k of [20, 30, 40]) { const q = [300 + sx * a * k, 300 + b * k]; const d = dist([300, 300], q); if (d.rad === 1 && !lessonNums.has(d.value)) sheets['p-d-dist'].push(d.value); }
// p-d-perim: the f-d-perim right triangle with (k, j) = (3t, 4t), t = 3…15, perimeter not a lesson or final answer
const finalNums = new Set(finalRounds.flatMap(x => [x['f-d-dist'], x['f-d-perim'], x['f-c-prove']]));
sheets['p-d-perim'] = []; for (const [a, b, c] of [[3, 4, 5], [5, 12, 13]]) for (let t = 2; t <= 12; t++) { const per = 5 * t * (a + b + c); if (!lessonNums.has(per) && !finalNums.has(per)) sheets['p-d-perim'].push(per); }
// p-m-mid and p-s-slope: pairs of six points
const SIX = [[120, 80], [460, 300], [800, 140], [300, 620], [700, 560], [980, 420]];
sheets['p-m-mid'] = []; sheets['p-s-slope'] = []; sheets['p-s-perp'] = [];
for (let i = 0; i < 6; i++) for (let j = i + 1; j < 6; j++) { const M = midpoint(SIX[i], SIX[j]); ok('p-m-mid whole', M.every(v => v.d === 1)); sheets['p-m-mid'].push(P(M)); const s = m(SIX[i], SIX[j]); sheets['p-s-slope'].push(String(s)); sheets['p-s-perp'].push(String(perpM(s))); }
// p-m-end: a junction from SIX × an arrow 10 m along ±(6, 8) or ±(8, 6)
sheets['p-m-end'] = []; for (const jn of SIX) for (const v of [[6, 8], [-6, -8], [8, 6], [-8, -6]]) { const a = add(jn, v); ok('p-m-end 10 m', dist(jn, a).value === 10); sheets['p-m-end'].push(P(endpoint(jn, a))); }
// p-l-line and p-l-perp: a point from SIX × a slope whose intercept is whole
const SL = [[1, 2], [-1, 2], [2, 3], [-2, 3], [3, 4], [-3, 4], [4, 3], [-4, 3], [3, 2], [-3, 2], [5, 4], [-5, 4]];
sheets['p-l-line'] = []; sheets['p-l-perp'] = [];
for (const pt of SIX) for (const [a, b] of SL) { const s = new Frac(a, b); const L1 = lineThrough(pt, s); if (L1.b.d === 1) sheets['p-l-line'].push(lineText(L1)); const L2 = lineThrough(pt, perpM(s)); if (L2.b.d === 1) sheets['p-l-perp'].push(lineText(L2)); }
// p-c-class: five kinds × four base vectors, named by quadName
sheets['p-c-class'] = [];
for (const u of [[60, 80], [80, 60], [50, 120], [120, 50]]) {
  const A0 = [300, 300], rot = [-u[1], u[0]], half = [-u[1] / 2, u[0] / 2], refl = [u[0], -u[1]];
  const kinds = { square: [A0, add(A0, u), add(add(A0, u), rot), add(A0, rot)], rectangle: [A0, add(A0, u), add(add(A0, u), half), add(A0, half)],
    rhombus: [A0, add(A0, u), add(add(A0, u), refl), add(A0, refl)], parallelogram: [A0, add(A0, u), add(add(A0, u), [150, 0]), add(A0, [150, 0])],
    kite: [A0, add(A0, u), add(A0, [u[0] + rot[0] * 1.5, u[1] + rot[1] * 1.5].map(v => v)), add(A0, [u[0] * 0 + rot[0], u[1] * 0 + rot[1]])] };
  // the kite: A, A + u, A + u + rot·1.5? rebuild it as a true kite: apex A, two equal sides u and rot, far corner along u + rot extended
  kinds.kite = [A0, add(A0, u), add(A0, [(u[0] + rot[0]) * 1.5, (u[1] + rot[1]) * 1.5]), add(A0, rot)];
  for (const [name, q] of Object.entries(kinds)) { ok(`p-c-class ${name} from ${u}`, quadName(q) === name, quadName(q)); sheets['p-c-class'].push(name); }
}
for (const [k, v] of Object.entries(sheets)) key(`practice ${k}`, `${v.length} sheets`);
ok('every practice space has at least 6 sheets', Object.values(sheets).every(v => v.length >= 6));

// ======================================================================= print
for (const [item, value] of rows) console.log(`${item}  |  ${value}`);
for (let r = 0; r < 4; r++) console.log(`FINAL ${R[r]}  |  ` + Object.entries(finalRounds[r]).map(([k, v]) => `${k}: ${v}`).join('  ·  '));
console.log(`Checks: ${pass} passed, ${fail} failed.`);
process.exit(fail ? 1 : 0);
```

### A10.2 The script's output

```
A5 lap sides B→W1, W1→W2, W2→W3, W3→W4, W4→B  |  300, 600, 400, 350, 690 m
A5 / d-lap lap perimeter (map)  |  2340 m
worked example: B and W1 on the real grid  |  512150 E, 4381100 N and 512330 E, 4381340 N → 300 m
d-real W2 (512,810 E, 4,381,700 N) to W3 (513,050 E, 4,381,380 N)  |  400 m
d-legs legs under W1W2 (east, north)  |  480, 360
d-w1w2  |  600
d-w3w4  |  350 (traps: 490 added legs; 70 subtracted legs)
d-w4b  |  690
d-xcc short-track loop B→W1→J→K→B  |  300 + 300 + 420 + 420 = 1440 m (F7: at most 2 km)
d-box start-box perimeter  |  320 m (traps 160 half; 1,500 area)
d-w1w3  |  200√13 ≈ 721.11 (trap 760: added legs 720 + 40)
kc-d-1 MED to B  |  250
kc-d-2 perimeter of triangle MED, B, W1  |  800
kc-d-3 B to L (legs 30, 40)  |  50
worked example: J = midpoint of W1, W2  |  (570, 520)
m-arrows midpoint of the arrows  |  (570, 520)
m-fz feed zone = midpoint of W4, B  |  (495, 100)
m-diag midpoint of P, R  |  (195, 160)
m-end-1 before arrow at J2 from its after arrow  |  (936, 228) (trap: midpoint (927, 216))
m-end-2 W1 from B and E  |  (330, 340) (trap (195, 160))
m-end-3 the other start-line stake  |  (176, 143)
m-bend midpoint of AB and AX (XCC route bends)  |  (566, 512) ≠ J
m-qs midpoint of Q, S  |  (195, 160)
m-announcer midpoint of L and FL  |  (240, 120)
kc-m-1 midpoint of W2, W3 (N)  |  (930, 540)
kc-m-2 before arrow at (690, 610) from (698, 616)  |  (682, 604)
kc-m-3 midpoint of FL and K  |  (435, 100)
s-bw1  |  4/3
s-w2w3  |  −4/3
s-vert J→K  |  undefined (vertical)
s-flat W4→B  |  0
s-par W3→W4  |  4/3 = slope of B→W1
s-perp perpendicular to 3/4  |  −4/3
s-right slopes at W2 and their product  |  3/4 × −4/3 = −1
s-class-1 B, W1, W3, W4  |  trapezoid (slopes 4/3, 1/18, 4/3, 0)
s-class-2 start box  |  rectangle (slopes 4/3, −3/4, 4/3, −3/4)
kc-s-1 MED→B  |  −24/7
kc-s-2 perpendicular to −24/7  |  7/24
kc-s-3 triangle W1 W2 W3 by slope  |  right (product −1 at W2)
l-start-si  |  y = 4/3x − 100
l-climb-ps  |  y − 340 = 3/4(x − 330)   (= y = 3/4x + 185/2)
l-w2w3  |  y = −4/3x + 1780
l-flat bottom straight  |  y = 100
l-par through W3 parallel to the start straight  |  y = 4/3x − 1020
l-x1 crossing at E  |  y = −3/4x + 400
l-x2 crossing at (840, 660)  |  y = 3/4x + 30
l-x3 crossing at (600, 100)  |  x = 600
l-med y of MED on X1 at x = 80  |  340
l-bis-2 equidistant from L and FL  |  y = 3x − 600
kc-l-1 the cut-through J→K  |  x = 570
kc-l-2 crossing at (1020, 340) ⟂ W3W4  |  y = −3/4x + 1105
kc-l-3 perpendicular bisector of W4 and K  |  x = 705
c-place-1 the box with P at the origin  |  (0, 0), (90, 120), (82, 126), (−8, 6)
c-slopes slope PQ, slope QR (placed)  |  4/3, −3/4
c-product  |  −1
c-sides PQ, QR  |  150, 10
c-diag PR and QS  |  10√226 ≈ 150.33 and 10√226 ≈ 150.33
c-midseg JN (J mid W1W2, N mid W2W3)  |  100√13 ≈ 360.56; W1W3 = 200√13 ≈ 721.11; slope JN 1/18 = slope W1W3 1/18
c-tri MED, B, W1  |  isosceles, acute
c-tri-2 W1, W2, W3  |  scalene, right
c-quad grandstand pad  |  square
kc-c-1 finish zone placed: (380, 104) →  |  (80, 8)
kc-c-2 the second pad  |  rhombus
kc-c-3 is (0,0),(40,30),(−30,40) right at the origin?  |  3/4 × −4/3 = −1 → right
practice p-d-dist  |  28 sheets
practice p-d-perim  |  12 sheets
practice p-m-mid  |  15 sheets
practice p-s-slope  |  15 sheets
practice p-s-perp  |  15 sheets
practice p-m-end  |  24 sheets
practice p-l-line  |  56 sheets
practice p-l-perp  |  56 sheets
practice p-c-class  |  20 sheets
FINAL A  |  f-d-dist: 520  ·  f-d-perim: 540  ·  f-d-perim pts: (400, 100), (481, 208), (337, 316)  ·  f-d-pyth: √(320² + 240²) (wrong: 320 + 240; √(320 + 240); 320² + 240²)  ·  f-d-pyth value: 400  ·  f-m-mid: (420, 280)  ·  f-m-end: (444, 292)  ·  f-m-centre: (314, 252)  ·  f-m-centre trap (a side midpoint): (330, 240)  ·  f-s-slope: 5/12  ·  f-s-perp: −8/15  ·  f-s-class: rectangle  ·  f-l-si: y = 3/4x − 100  ·  f-l-perp given: y = 2x + 10  ·  f-l-perp traps: y = 2x + 100 · y = 1/2x + 250 · y = −2x + 500  ·  f-l-perp: y = −1/2x + 350  ·  f-l-bis: y = −2x + 650  ·  f-c-place: (80, 190)  ·  f-c-prove: 260  ·  f-c-prove BC: 520  ·  f-c-classify: kite
FINAL B  |  f-d-dist: 500  ·  f-d-perim: 720  ·  f-d-perim pts: (400, 100), (508, 244), (316, 388)  ·  f-d-pyth: √((−480)² + 200²) (wrong: 480 + 200; √(480 + 200); (−480)² + 200²)  ·  f-d-pyth value: 520  ·  f-m-mid: (310, 460)  ·  f-m-end: (622, 404)  ·  f-m-centre: (650, 270)  ·  f-m-centre trap (a side midpoint): (620, 230)  ·  f-s-slope: −15/8  ·  f-s-perp: −21/20  ·  f-s-class: parallelogram, not a rectangle  ·  f-l-si: y = −5/4x + 450  ·  f-l-perp given: y = −3/5x + 40  ·  f-l-perp traps: y = −3/5x + 780 · y = −5/3x + 1100 · y = 3/5x + 420  ·  f-l-perp: y = 5/3x + 100  ·  f-l-bis: y = −4/3x + 300  ·  f-c-place: (300, −100)  ·  f-c-prove: 195  ·  f-c-prove BC: 390  ·  f-c-classify: square
FINAL C  |  f-d-dist: 780  ·  f-d-perim: 900  ·  f-d-perim pts: (400, 100), (535, 280), (295, 460)  ·  f-d-pyth: √(270² + (−360)²) (wrong: 270 + 360; √(270 + 360); 270² + (−360)²)  ·  f-d-pyth value: 450  ·  f-m-mid: (310, 250)  ·  f-m-end: (306, 512)  ·  f-m-centre: (230, 560)  ·  f-m-centre trap (a side midpoint): (200, 560)  ·  f-s-slope: 24/7  ·  f-s-perp: 12/5  ·  f-s-class: trapezoid (one pair of parallel sides)  ·  f-l-si: y = 2/3x − 50  ·  f-l-perp given: y = 4x − 7  ·  f-l-perp traps: y = 4x − 120 · y = 1/4x + 180 · y = −4x + 520  ·  f-l-perp: y = −1/4x + 220  ·  f-l-bis: y = 1/2x + 100  ·  f-c-place: (−12, 90)  ·  f-c-prove: 255  ·  f-c-prove BC: 510  ·  f-c-classify: rhombus
FINAL D  |  f-d-dist: 510  ·  f-d-perim: 1500  ·  f-d-perim pts: (400, 100), (550, 300), (70, 660)  ·  f-d-pyth: √(720² + (−300)²) (wrong: 720 + 300; √(720 + 300); 720² + (−300)²)  ·  f-d-pyth value: 780  ·  f-m-mid: (480, 310)  ·  f-m-end: (712, 266)  ·  f-m-centre: (730, 385)  ·  f-m-centre trap (a side midpoint): (760, 345)  ·  f-s-slope: −6/25  ·  f-s-perp: 20/9  ·  f-s-class: no parallel sides  ·  f-l-si: y = −3/2x + 1300  ·  f-l-perp given: y = −2/7x + 5  ·  f-l-perp traps: y = −2/7x + 140 · y = −7/2x + 590 · y = 2/7x + 60  ·  f-l-perp: y = 7/2x − 390  ·  f-l-bis: y = 250  ·  f-c-place: (100, −200)  ·  f-c-prove: 375  ·  f-c-prove BC: 750  ·  f-c-classify: rectangle
Checks: 248 passed, 0 failed.
```

## A11. Sources

From the approved brief (`curriculum/mtb-research/geometry-u9-coordinate-geometry.md`), all accessed 2026-12-17:
- **F1–F4:** *The Universal Transverse Mercator (UTM) Grid*, USGS Fact Sheet 077-01, https://pubs.usgs.gov/fs/2001/0077/report.pdf
- **F5–F14:** *UCI Cycling Regulations, Part 4: Mountain Bike*, edition E0126 (2026), https://assets.ctfassets.net/761l7gh5x5an/6qYIYIddcAPjN248n7tVDI/952938d168fc58dff91242d076230446/4-MTB-20260101-E.pdf
- **F15:** *Communiqué n°14: XCO Race configuration*, 2024 UCI Mountain Bike World Championships, Pal Arinsal, https://events.palarinsal.com/sites/default/files/2024-08/2024_UCI_MTB_WCH_Pal_Arinsal_C14_XCO_Race_Configuration.pdf
- **F17:** *Roadway Design Manual* §18.5.5, Texas Department of Transportation, https://www.txdot.gov/manuals/des/rdw/chapter-18-bicycle-facilities-/18-5-intersections-and-crossings/18-5-5-mid-block-shared-use-path-crossings.html
- **Careers (BLS):**
  - https://www.bls.gov/ooh/architecture-and-engineering/cartographers-and-photogrammetrists.htm
  - https://www.bls.gov/ooh/architecture-and-engineering/surveying-and-mapping-technicians.htm

**Standards** (confirmed 2026-12-18 in the official CCSS mathematics PDF, https://corestandards.org/wp-content/uploads/2023/09/Math_Standards1.pdf):
- https://www.thecorestandards.org/Math/Content/HSG/GPE/
- https://www.thecorestandards.org/Math/Content/HSG/CO/
- https://www.thecorestandards.org/Math/Content/8/G/
- https://www.thecorestandards.org/Math/Content/8/EE/

**Not used:**
- F5 (its table couldn't be read; the brief says to use F15 instead)
- F14 (paved sections) and F16 (flagging, the runner-up's support)
- everything in the brief's §11 marked not verified

---

# PART B: IMPLEMENTATION REQUIREMENTS

## B1. Placement

- **Lab id and route:** `lap-map`, at `learning-lab/lap-map/`.
- **Activity:** in `content/classes/activities.mjs`, with:
  - `sport: 'mtb'` (or omitted)
  - `type: 'lab'`
  - home topic `geo.distance-formula`
  - skills: all 15 in A2
  - `tracking.gameId: 'lap-map'`
- **Mission routes** (each in the activity's `stages`):

  | Topic | Route | Stage label |
  |---|---|---|
  | `geo.distance-formula` | `#lap` | Lesson 1: The Lap |
  | `geo.midpoint-formula` | `#arrows` | Lesson 2: The Arrows |
  | `geo.slope-review` | `#headings` | Lesson 3: The Headings |
  | `geo.equations-of-lines` | `#crossings` | Lesson 4: The Crossings |
  | `geo.coordinate-proofs` | `#start-box` | Lesson 5: The Start Box |

- **Where it's listed:**
  - first on the five Geometry Unit 9 topic pages, and as Unit 9's card on the Geometry course page
  - **Map the Line stays listed on Slope Review**, after Lap Map (its `geo.slope-review` stage is unchanged)
  - the Ski Geometry topic pages list it under "Also in Mountain biking"
  - it replaces nothing
- **Back link:** `main.js` accepts `?from=` for `classes/…`, `ski/classes/…` and `teacher-curriculum/…`, as the other labs do. With no `from`, Exit goes to `classes/geometry/distance-formula/`.
- **Topic hooks** (`content/classes/curriculum.mjs`, the MTB hook of each Unit 9 topic; the wording is approved at Gate B):
  - **Distance Formula:** kept: "Straight-line distance between two points on a trail map grid."
  - **Midpoint Formula** (replaces "Where to put an aid station halfway along a straight section on the map."): "Race rules put an arrow 10 m before and 10 m after each junction, so on a straight the junction is their midpoint."
  - **Slope Review:** kept: "Trail grade is slope: rise over run." (It's Map the Line's hook, and Lesson 3 contrasts the two.)
  - **Equations of Lines** (now `null`): "A spectator crossing drawn straight across a race course is a perpendicular line, and it has an equation on the map."
  - **Coordinate Proofs** (now `null`): "Four stakes mark a race's start box. Their coordinates can prove it's a rectangle big enough for the rules."
- **Lock In, the calculator and Fresh start:** the page loads `js/lock-in.js`, `js/calculator.js`, `js/continue.js` and the kit's Fresh start, like every mission lab (check-site enforces them). The calculator (with its √ key) is available in the lessons and steps aside on the final automatically.

## B2. Reuse

- **The shell:** `lesson-kit/missions.js` (`mountMissions`), with:
  - five missions
  - the final with rounds A–D (the `final.firstTry` pass rule, 12 of 15)
  - the extension (the Venue Map Sheet)
  - the report
- **Questions:** `ask.js` types:
  - `choice`, with a deterministic shuffle
  - `number`: roots and fractions are already read by `validate.js`; each tolerance is 0.1% of the value (at least 0.01)
  - `fields`, for points and paired values
  - `line` (`equation.js` `checkLine`), with `form: 'slope-intercept'` or `'point-slope'` (and `point`) where A7 asks for a form
  - `proof` (`congruence.js` `checkProof`), for `c-proof`
  - the written answer
- **Existing kit modules:**
  - `line.js` (`slopeBetween`, `slopeKind`)
  - `polygons.js` (`midpoint`, `dist2`, `isParallel`, `quadName`)
  - `triangles.js` (`sqrtExact`, `surdText`, `bySides`, `byAnglesSq`, `speakNotation`)
  - `frac.js`, `equation.js`
- **New kit module `learning-lab/lesson-kit/coords.js`** (pure, no DOM, no lab names), built on the modules above:
  - `distance(A, B)` → an exact root (`sqrtExact(dist2(A, B))`)
  - `endpoint(M, A)` → the other end, 2M − A
  - `perpSlope(m)` → −1/m, with 0 ↔ undefined (null)
  - `lineThrough(P, m)` → `{ m, b }` or `{ vertical: x }`
  - `lineText(L)` and `pointSlopeText(L, P)` → typed-equation text the line checker accepts
  - `perpBisector(A, B)` → a line
  - `onLine(L, P)` → boolean
  - `translate(points, by)` and `placeAtOrigin(points, i)` → slid points
  - `classifyBySlopes(quad)` → 'rectangle' | 'parallelogram' | 'trapezoid' | 'none'
  - its own unit tests (`scripts/test-coords.mjs`, offline), on neutral data
- **Shared components:**
  - the Math Workbench, predict, tutor and report components
  - `controls.js` for the pickers, sliders and tabs
- **Drawing:**
  - Original SVG from the model: the venue map (north up, east right, grid lines every 100 m, labelled in metres), with the lap, the start box, the junctions and arrows, the feed and finish zones, the crossings and the posts.
  - `plot.js` may draw the map's axes and grid. No graded answer reads a drawn position.
- **Look:**
  - The MTB lab palette, scoped under one root class (`.lapmap`).
  - No UCI, USGS or event logo, and no real course map: the map is the lab's own.

## B3. Interactive activity requirements

| Interactive | Controls (keyboard alternative) | Updates live | Computed from the model | Presets | Graded? | Reduced motion |
|---|---|---|---|---|---|---|
| L1 grid reader | two point pickers (waypoint list) or typed coordinates; "real-size" toggle; "Walk the lap" (step button) | the segment, its right triangle, the legs and their lengths, the hypotenuse; real and venue coordinates; the running total | `coords.distance`, the A2 translation | start straight, climb, descent, bottom straight, W1–W3 | no | the lap total appears side by side, with no tracing animation |
| L2 arrow placer | junction picker; section picker (dropped, Addendum 1); "Lose a stake" with x and y inputs; "Turn here" toggle; midpoint tool (two pickers) | the arrows, the steps (Δx, Δy), the midpoint and its check | `polygons.midpoint`, `coords.endpoint` | J, J₂, the start-line stakes, the box diagonals | the stake check is feedback only | no animation |
| L3 slope probe | two point pickers; "Compare" (parallel / perpendicular); grade-picture toggle | the rise-and-run triangle, Δy ÷ Δx, the slope's kind, the matching sections highlighted with a pattern and a label | `line.slopeBetween`, `slopeKind` | the five lap sides, the cut-through | no | none |
| L4 crossing tool | section picker; crossing-point slider (10 m steps, arrow keys); bisector mode (two pickers) and a probe slider along the bisector | the section's equation in both forms, the crossing and its equation, the product −1; the bisector, its equation, the probe's two distances | `coords.lineThrough`, `perpSlope`, `perpBisector`, `distance` | X₁–X₄, the announcer's line | no | the crossing jumps to each step |
| L5 proof bench | figure picker; corner picker; "Slide to origin"; the facts table with "Pin to proof" buttons; classifier with four typed corners | the slid figure and its arrow; each side's slope and length; each diagonal's midpoint and length; the classifier's name and tests passed | `coords.placeAtOrigin`, `classifyBySlopes`, `polygons.quadName`, `triangles.bySides` / `byAnglesSq` | the start box, the finish zone, the pads, triangle W1W2W3 | no | the slide shows the end position, with no motion |

Every result is computed, and the drawing never decides a result. Pickers are radio groups with arrow keys (the kit's `segs`). Each tool keeps keyboard focus on the control just used when it redraws.

## B4. Progress, XP and reporting

- **Question kinds:** `lap-map:<id>` for every A7 id, including the final's `f-*` items, all lowercase. Each lesson item is mapped to the skill in its A7 Skill column, and each final item to its row's skill.
- **Practice:**
  - generated kinds: `p-d-dist`, `p-d-perim`, `p-m-mid`, `p-m-end`, `p-s-slope`, `p-s-perp`, `p-l-line`, `p-l-perp`, `p-c-class`
  - each sheet gets a question key, so it counts as new questions
- **Mistake codes:** every A8 code is named in the lab's `MISCONCEPTIONS`, so `node scripts/build-mistakes.mjs` gives each a plain name.
- **The final:** `lap-map.final` in `supabase/rewards.sql`, with a `reward_activities` row `lap-map` (type lab, course `geo`, session).
- **SQL to re-run:** `supabase/curriculum.sql`, `supabase/catalog.sql`, `supabase/rewards.sql` and `supabase/mistakes.sql`.
- **The report:**
  - accuracy by lesson
  - slips by the A8 groups:
    - distances and roots
    - perimeters
    - midpoints and endpoints
    - slopes and signs
    - parallel and perpendicular
    - equations and intercepts
    - placing and proving
    - naming shapes
  - the five written answers
  - buttons to revisit each mission

## B5. Visual and accessibility requirements

- **Art:** original SVG only. **No photos** for now (the brief's open question 4). If the owner later supplies XC race photos (start boxes, course arrows, feed zones), or the visual-researcher skill finds openly licensed ones, they can be added with their licences noted.
- **The map:**
  - North up and east right, with a north arrow. Grid lines every 100 m, labelled.
  - Every point is a labelled marker (a letter and its coordinates on focus or tap), never colour alone.
  - Sections are labelled by name. Crossings are dashed, and perpendicular marks are drawn as small squares.
- **Notation:**
  - Units are written in full in spoken text ("metres").
  - The reader reads √ as "the square root of", ⟂ as "is perpendicular to" and ∥ as "is parallel to" (`triangles.js` `speakNotation`).
  - Exact forms ("200√13") appear beside each decimal.
- **Drawings:** every drawing has a text description and a table of its points. The map has a "points table" view with every coordinate.
- **The framework's checklist** (§5) applies in full.

## B6. Disclaimers to enforce

`scripts/check-site.mjs` must check that the lab's source contains these exact strings:
1. `The race organiser, its crew, the venue, the course and every map coordinate in this lab are fictional. The race rules quoted are the UCI's real ones (UCI Cycling Regulations, Part 4, 2026 edition); Mathlete isn't affiliated with the UCI or any event.`
2. `Map distances here are straight lines on a flat grid. A real course bends, climbs and descends, so the distance you ride is longer than any straight line on the map.`
3. `This lab practises coordinate geometry. It isn't guidance for designing, marking or making a race course safe: real courses are laid out by organisers and approved by the race officials under the rules.`
4. `This placement rule is the lab's model, not a UCI rule.`

Strings 1–3 appear on the opening screen and on the Venue Map Sheet. Also:
- **String 2** appears in Lesson 1 beside the lap total.
- **String 4** appears beside each model placement: the feed zone (`m-fz`), the crossings (Lesson 4's crossing tool) and the medical post and tower (`l-med`, `l-bis-2`).

## B7. Acceptance criteria

1. **The tests, `scripts/test-lap-map.mjs`,** recompute every A10 value independently with the kit (including `coords.js`). They also check every question of every practice sheet and every final round:
   - each question is well-formed and accepts its own answer (exact and decimal forms; every line in the form asked and, where no form is asked, in another form)
   - no trap equals its answer or sits inside its window, and every line trap is a different line
   - every multiple-choice item has exactly one right option
   - no final number repeats a lesson answer
   - every misconception code is named in A8
2. **`scripts/test-coords.mjs`** covers the new module. The existing offline suites still pass, unchanged.
3. Every one of the 15 skills is practised: `questionKinds()` covers each, and the activity's `tracking` maps them.
4. The five Geometry Unit 9 topic pages list Lap Map first, with the approved hooks, and open the right mission. Slope Review still lists Map the Line second. The Geometry course page shows Unit 9's card. The course map no longer shows Unit 9's topics as "nothing yet" for MTB.
5. The Ski Geometry topic pages list it under "Also in Mountain biking".
6. Every distance, midpoint, slope, line and classification is computed from the model; nothing is typed in.
7. The disclaimers in B6 are present, and check-site enforces them.
8. Everything works by keyboard, including the pickers, sliders, the proof bench and the line inputs; focus stays on the control used.
9. Feedback is announced; the map has a text description and a points table.
10. Reduced motion is respected (no tracing, sliding or stepping animation).
11. At 390 px there's no sideways scroll, the map can be read (zoom or a points table), and touch targets are ≥ 44 px.
12. `node scripts/check-site.mjs` and every offline suite pass.
13. **The Venue Map Sheet prints on one Letter page in black,** both blank and with long written answers.
14. A browser run-through is done as a student, or recorded as not run. It covers:
    - every mission, with wrong and right answers, including a root typed as "200√13" and as 721.11, and a line typed in another form
    - a reload
    - the final at 12 of 15, with the calculator hidden
    - the sheet and its print
    - a focus check after every button
    - the Lock In, calculator and Fresh start buttons

## B8. Non-goals

- **No course-design advice** (disclaimer 3; the MTB limits): nothing on where to put a real course, a crossing, a feed zone or a medical post, or how to mark or make one safe. The UCI rules are used only as geometry, and every question asks for a point, a length, a slope, an equation or a proof, never a decision about a real course.
- **No riding, training, bike-setup or trail-construction advice anywhere** (brief disclaimer 5).
- **No real organization as the crew's:** the UCI, the USGS and the 2024 Worlds are named only as sources and context, without logos, and never as partners.
- **No timing:** no race times, splits or results (the brief's repetition guard).
- **No claim that map lengths are ridden lengths,** and no claim that the 1,440 m map loop proves the XCC limit is met.
- **Nothing from the runner-up:** no trail network or flagging corridor.
- **No trigonometry and no bearings in degrees:** directions are slopes.
- No new XP system, no AI grading and no mastery claims.

---

## Addendum 1 (2026-12-18): review fixes

**Approved by the owner on 2026-12-18** ("approve all fixes as recommended"), after the review `lesson-specifications/reports/geometry-u9-coordinate-geometry-review.md`. Where this addendum and the text above differ, this addendum governs.

1. **Workbench examples (review I1).** The Math Workbench cards are not in A6, but their examples must never show a graded answer. They now work in the riders' paddock (fictional): a 290 m by 116 m rectangle C₁ (200, 400), C₂ (400, 610), C₃ (316, 690), C₄ (116, 480), heading 21/20; a tent pad V₁ (700, 800), V₂ (1000, 800), V₃ (850, 880); a spectator path through (300, 500) with slope 3/2; and two tents at (120, 300) and (360, 460). The grid card still reads B's coordinates, which no item asks for. The lessons' own worked examples (A6 item 6) are unchanged. B8 gains an acceptance criterion: **no card result equals any graded answer** in a lesson, any practice sheet or any final round (tested).
2. **B3 arrow placer (review N1).** The section picker is dropped. The midpoint tool (any two points) and "Lose a stake" (typed x and y) cover the same discovery, and every L2 item is reachable. The arrow placer offers J, J₂, the lost-stake modes and the diagonals presets.
3. **A9 sheet (review N2).** "The four disclaimers" stands: the sheet now prints strings 1–4 of B6, plus the officials note.
4. **L4 hook (review N3).** It now reads: "Marisol: 'The big events need at least six places where spectators can cross. Fallow Ridge isn't a World Cup, so we start with four. We draw ours straight across the course, perpendicular, because that's the shortest crossing. Each one needs an equation for the map.'"
5. **L5 badge (review N4).** It is now **Box Proved**, not "Proved Square": the lesson proves a rectangle and teaches that a rectangle isn't a square.
6. **A8 (review N7).** `real-grid-digits` is removed: no graded item could produce it. The L1 common error ("dropping digits from the real values") stays in the workbench text. That leaves 61 codes.
7. **Source tags (review N9).** Student-facing text shows no F# or A# ids. Each real fact names its source instead (for example "(UCI Cycling Regulations, Part 4)"), and the sheet's Sources list gives the links. The hooks in A6 are shown without their tags. The tags stay in this spec and in the code's comments, for tracing.
8. **Build fixes, recorded for completeness (no spec change):**
   - **N5:** the proof bench's classifier refuses a shape with repeated corners, three corners on one line or crossed sides, through the new kit function `quadProblem` in `lesson-kit/coords.js`.
   - **N6:** in the final, "a rectangle" offered for a parallelogram is coded `wrong-class`, with feedback about the missing right angle.
   - **N8:** the bench figures' corners are named Z₁–Z₄, G₁–G₄ and H₁–H₄, so no venue letter is reused.
   - **N10:** the remaining typed numbers are computed from the model.
