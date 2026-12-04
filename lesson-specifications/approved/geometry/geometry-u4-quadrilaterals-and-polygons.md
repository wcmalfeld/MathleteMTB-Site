---
slug: geometry-u4-quadrilaterals-and-polygons
sport: mtb
stage: spec
status: approved
approved_by: owner
approved_on: 2026-12-04
approval_note: "Approved in chat: “Spec approved: geometry-u4-quadrilaterals-and-polygons” (authoring decisions kept as drafted: exclusive trapezoid definition; lesson-kit/polygons.js proposed; square-properties lesson-only in the final; topic hooks left as they are; apothems given except the octagon and hexagon; MUTCD Revision 1 re-check before building)"
previous: curriculum/mtb-research/geometry-u4-quadrilaterals-and-polygons.md
revised_on: 2026-12-04
revision_note: "Review fixes approved in chat: “I approve all the fixes” (reports/geometry-u4-quadrilaterals-and-polygons-review.md F1 A4 placement keeps F6's over-the-path scope; F6 A4 notes F10 is off-highway vehicle trails)"
---

# Lesson specification: Wayfinder: Sign the Basin Loop

**Mathlete MTB · Geometry · Unit 4: Quadrilaterals and Polygons**

> Built from the approved research brief (`previous` above). Gate A was approved 2026-12-04 with "I approve the concept and will go with your recommendation": trail signs and wayfinding, the "Basin Loop" name, fictional kite and parallelogram markers, and inches for signs with feet for posts.
>
> - Follow `curriculum/mathlete-philosophy.md` and `curriculum/teaching-framework.md`.
> - Every number is computed and checked (§A10).
> - Real-world claims come only from the brief's verified facts, cited by ID (F1, F2…).
>
> **Part A is the educational content and Part B is the software requirements.** Educators review Part A; the implementer builds both.
>
> **Authoring decisions** (the owner can overrule any at Gate B):
> - **"Trapezoid" means exactly one pair of parallel sides** (the exclusive definition most U.S. high-school texts use).
>   - So a parallelogram is not a trapezoid, and the family tree has two branches under "quadrilateral": the parallelograms, and the trapezoids (plus kites on their own).
>   - Lesson 1 says that some books use the inclusive definition (at least one pair), and that the lab uses the exclusive one.
> - **No trigonometry.**
>   - The STOP octagon's side and apothem come from its 18 in width and a 45-45-90 corner (a Unit 3 recap). The hexagon's apothem comes from a 30-60-90 triangle.
>   - For any other regular polygon, the apothem is given as a measurement to the hundredth, never computed by the student. The script checks each given apothem with trigonometry (§A10), but the lab never asks for it.
> - **The trapezoid sign's numbers differ from the brief's suggestion.** The brief suggested bases 24 and 18 in with a 12 in height. This spec uses bases 30 and 18 in with a 6 in height, so the base angles are 45° and the legs are 6√2.
>   - The brief's numbers would give legs of 3√17 and base angles that need trigonometry.
>   - These are classroom numbers either way (A3).
> - **The final has 10 items, two per lesson.** It covers 14 of the 15 skills. `square-properties` is practised and tracked in Lesson 3 only (A9).
> - **"Parallel" and "perpendicular" are written as words** in prompts, hints and feedback, not with the symbols ∥ and ⊥, so the kit's `speakNotation` needs no change (B5).

---

# PART A: EDUCATIONAL CONTENT

## A1. Metadata

| Field | Value |
|---|---|
| Sport | Mathlete MTB (`mtb`) |
| Course | Geometry (`geo`) |
| Unit | 4: Quadrilaterals and Polygons |
| Lessons | 1. Properties of Quadrilaterals (`geo.properties-of-quadrilaterals`) · 2. Parallelograms (`geo.parallelograms`) · 3. Rectangles and Rhombuses (`geo.rectangles-and-rhombuses`) · 4. Regular Polygons (`geo.regular-polygons`) · 5. Interior and Exterior Angles (`geo.interior-and-exterior-angles`) |
| Module name | **Wayfinder**: wayfinding is the brief's area (signs that let a rider find their way). Lab id `wayfinder`. No lab, lesson or file in `curriculum/lesson-library/`, `content/` or `learning-lab/` uses either name (checked 2026-12-04). |
| Student role | Wayfinding designer for the Basin Loop trail network (fictional), drawing up the network's sign schedule for the trail association's review |
| Estimated time | 30 minutes per lesson (5 lessons), 20 minutes for the final, 10 for the sign schedule: about 3 hours |
| Levels | Beginner · Intermediate · Advanced (the neutral labels Drawing Board and Panel Point use) |

## A2. Standards and learning objectives

Standards were confirmed on the official Common Core site (thecorestandards.org) on 2026-12-04, on the HSG-CO, HSG-GPE, HSG-SRT, HSG-MG, 3.G, 5.G, 7.G and 8.G pages.

- **Where no standard names a skill exactly,** the nearest one is marked "related".
- **No Common Core standard states the polygon angle-sum theorems.** The nearest are the triangle sum (HSG-CO.C.10) and angle facts in multi-step problems (7.G.B.5), marked "related".
- **HSG-GPE.B.7's coordinate areas** cover only triangles and rectangles, so it isn't cited for the parallelogram's area.

| Lesson | Skill id | Objective (student-facing) | Standard |
|---|---|---|---|
| 1 | `geo.properties-of-quadrilaterals.classify-quadrilaterals` | I can give each sign shape its most exact name: square, rectangle, rhombus, parallelogram, trapezoid, isosceles trapezoid or kite. | [3.G.A.1](https://www.thecorestandards.org/Math/Content/3/G/) (shapes in different categories share attributes; rhombuses, rectangles and squares as quadrilaterals); related: [HSG-MG.A.1](https://www.thecorestandards.org/Math/Content/HSG/MG/) (describe objects with geometric shapes) |
| 1 | `geo.properties-of-quadrilaterals.quadrilateral-hierarchy` | I can explain how the types are related: every square is a rectangle and a rhombus, and every rectangle and rhombus is a parallelogram. | [5.G.B.3](https://www.thecorestandards.org/Math/Content/5/G/) (attributes of a category belong to its subcategories), [5.G.B.4](https://www.thecorestandards.org/Math/Content/5/G/) (classify in a hierarchy) |
| 1 | `geo.properties-of-quadrilaterals.trapezoids-kites` | I can use a trapezoid's midsegment, base angles and diagonals, and a kite's diagonals. | Related: [HSG-SRT.B.5](https://www.thecorestandards.org/Math/Content/HSG/SRT/) (congruence to prove relationships in figures), [HSG-MG.A.1](https://www.thecorestandards.org/Math/Content/HSG/MG/) |
| 2 | `geo.parallelograms.parallelogram-properties` | I can use a parallelogram's equal opposite sides and angles, its supplementary consecutive angles, and its diagonals that bisect each other. | [HSG-CO.C.11](https://www.thecorestandards.org/Math/Content/HSG/CO/) (opposite sides and angles congruent, diagonals bisect each other) |
| 2 | `geo.parallelograms.prove-parallelogram` | I can choose the facts that prove a marker is a parallelogram, and spot the ones that don't. | [HSG-CO.C.11](https://www.thecorestandards.org/Math/Content/HSG/CO/) (prove theorems about parallelograms, and conversely), [HSG-SRT.B.5](https://www.thecorestandards.org/Math/Content/HSG/SRT/) |
| 2 | `geo.parallelograms.coordinate-parallelograms` | I can check a parallelogram on the design grid with slopes and midpoints, and find a missing corner. | [HSG-GPE.B.4](https://www.thecorestandards.org/Math/Content/HSG/GPE/) (prove simple theorems with coordinates), [HSG-GPE.B.5](https://www.thecorestandards.org/Math/Content/HSG/GPE/) (slopes of parallel lines) |
| 3 | `geo.rectangles-and-rhombuses.rectangle-properties` | I can use a rectangle's equal diagonals that bisect each other, and test whether a cut blank is a true rectangle. | [HSG-CO.C.11](https://www.thecorestandards.org/Math/Content/HSG/CO/) ("rectangles are parallelograms with congruent diagonals"), [8.G.B.7](https://www.thecorestandards.org/Math/Content/8/G/) (the Pythagorean theorem in context) |
| 3 | `geo.rectangles-and-rhombuses.rhombus-properties` | I can use a rhombus's perpendicular diagonals to find its side, angles and area. | Related: [HSG-CO.C.11](https://www.thecorestandards.org/Math/Content/HSG/CO/); [7.G.B.6](https://www.thecorestandards.org/Math/Content/7/G/) (area of quadrilaterals) |
| 3 | `geo.rectangles-and-rhombuses.square-properties` | I can show a shape is a square and use its equal, perpendicular diagonals, as on the warning diamond. | Related: [HSG-CO.C.11](https://www.thecorestandards.org/Math/Content/HSG/CO/), [5.G.B.3](https://www.thecorestandards.org/Math/Content/5/G/) |
| 4 | `geo.regular-polygons.name-polygons` | I can name a polygon by its number of sides and tell whether a sign shape is regular. | Related: [HSG-MG.A.1](https://www.thecorestandards.org/Math/Content/HSG/MG/) |
| 4 | `geo.regular-polygons.regular-angle-measures` | I can find the interior, exterior and central angles of a regular polygon. | Related: [7.G.B.5](https://www.thecorestandards.org/Math/Content/7/G/), [HSG-CO.D.13](https://www.thecorestandards.org/Math/Content/HSG/CO/) (regular hexagon inscribed in a circle) |
| 4 | `geo.regular-polygons.regular-area` | I can find a regular polygon's area from its perimeter and apothem, and check it another way. | [7.G.B.6](https://www.thecorestandards.org/Math/Content/7/G/) (area of polygons composed of triangles and quadrilaterals); related: [HSG-MG.A.1](https://www.thecorestandards.org/Math/Content/HSG/MG/) |
| 5 | `geo.interior-and-exterior-angles.interior-sum` | I can use (n − 2) × 180° to find a missing angle of the loop. | Related: [HSG-CO.C.10](https://www.thecorestandards.org/Math/Content/HSG/CO/) (triangle angle sum), [7.G.B.5](https://www.thecorestandards.org/Math/Content/7/G/) |
| 5 | `geo.interior-and-exterior-angles.exterior-sum` | I can use the fact that a loop's turns add to 360°. | Related: [7.G.B.5](https://www.thecorestandards.org/Math/Content/7/G/) |
| 5 | `geo.interior-and-exterior-angles.find-n` | I can find how many sides a regular polygon has from one angle, or say that no such polygon exists. | Related: [7.G.B.5](https://www.thecorestandards.org/Math/Content/7/G/) |

All 15 skills of the unit appear.

## A3. Prerequisite knowledge

| Needed | Taught in | How Wayfinder helps a student who lacks it |
|---|---|---|
| Parallel lines, supplementary angles, same-side interior angles | Geometry Unit 1: Foundations (`geo.angle-relationships`, `geo.parallel-and-perpendicular-lines`; Drawing Board) | Lesson 1's trapezoid angles and Lesson 2's consecutive angles start from "same-side interior angles add to 180°". The Math Workbench recaps it with a link to Drawing Board. |
| Slope, midpoint and distance on a grid | Algebra 1 Unit 3 (slope), Geometry Unit 1 | Lesson 2's grid shows the rise and run of each side. The Workbench has "slope = rise ÷ run" and "midpoint = the averages" cards. |
| Triangle angle sum; the Pythagorean theorem; 45-45-90 and 30-60-90 triangles; congruent triangles | Geometry Unit 3: Triangles (Panel Point) | Lesson 5 splits a polygon into triangles from one corner. Lessons 3 and 4 recap "hypotenuse = leg × √2" and "long leg = short leg × √3", with a link to Panel Point's Lesson 6. |
| Solving linear equations | Algebra 1 Unit 2 (`alg1.multi-step-equations`) | Every equation item is Advanced, and its hints walk the steps. |
| Square roots and simplifying √n | Algebra 1 Unit 1, Exponents | Root answers accept the decimal to the nearest hundredth as well as the exact form. |
| Inches and feet (12 in = 1 ft) | Earlier grades | Lesson 3's mounting question shows the conversion, and the answer boxes are labelled. |

## A4. Real-world sport context

**The scenario.** The Basin Loop trail association (fictional) is signing its trail network for the first time. The student is the network's wayfinding designer. They sort the sign shapes into the quadrilateral family and design the network's arrow and slash markers on a grid. They check the cut sign blanks, size the STOP sign where the trail meets the road, and close the loop route on the trailhead map. They finish with the **Basin Loop sign schedule** for the association's review.

**What's real (from the brief):**
- **Sign shapes are reserved.** The U.S. sign manual (the MUTCD) reserves:
  - the octagon for STOP
  - the downward-pointing equilateral triangle for YIELD
  - the diamond for warning signs
  - the rectangle (including the square) for regulatory, guide and warning signs
  - the trapezoid for recreational and cultural interest area guide signs, "isosceles or right-angled" (F1)
- **Bicycle signs follow the same shape rules** (F2). For bicycle facilities "Off Roadway", the minimum sizes are (F3):
  - STOP, 18 × 18 in
  - YIELD, 18 × 18 × 18 in
  - the bicycle and trail-crossing warnings, 18 × 18 in
  - the trail-crossing plaque, 18 × 12 in
- **On roads the STOP sign is larger,** a minimum of 30 × 30 in (F5). The Basin Loop's sign faces trail users, so it uses the off-road size.
- **A warning diamond is a square with one diagonal vertical** (F4; quoted from the 2009 edition, see A11).
- **Placement on shared-use paths:**
  - no part of a sign less than 2 ft from the path edge, and a sign over the path at least 8 ft above it across the path's whole width (F6)
  - the bottom of a post-mounted sign at least 4 ft up (F7)
- **Difficulty symbols:**
  - IMBA's Trail Difficulty Rating System rates technical difficulty, and was adapted from the trail marking used at ski areas (F8).
  - Its symbols include the green circle, blue square and black diamond. Trail length should be posted with the symbol. Trails are rated relative to others in the region, and rating "is not 100 percent objective" (F9).
  - A public land agency uses the same three symbols on its off-highway vehicle trails (F10).
- **Careers** (brief §8):
  - traffic technicians "study factors affecting traffic conditions, such as lighting or sign and marking visibility" (O*NET 53-6041.00)
  - graphic designers "design layouts" (BLS; layout in general, not signs)
  - civil engineers plan infrastructure (BLS)

**Modeling assumptions (from the brief):**
- **A1.** The STOP sign is a regular octagon 18 in across the flats (F3), with sharp corners.
- **A2.** The warning diamonds are 18 in squares with one diagonal vertical (F3, F4).
- **A3.** The trapezoid guide signs (isosceles and right-angled, F1) and the trailhead map board are classroom dimensions, labelled "classroom numbers, not MUTCD sizes".
- **A4.** The difficulty symbols are the lesson's own drawings: a circle, a square, and the same square turned 45° (the diamond) (F9, F10).
- **A5.** The arrow (kite) and slash (parallelogram) markers are the network's own fictional designs on a coordinate grid.
- **A6.** The loop route on the trailhead map is a polygon with straight legs, and its turns are its exterior angles.
- **A7.** Posts follow F6 and F7: 2 ft from the path edge, and the sign's lowest point 4 ft up.

**Fictional elements:**
- the Basin Loop network, its trail association, its trailhead map and kiosk
- the loop route and all its angles
- the arrow and slash markers, and the rhombus marker
- the trapezoid and map-board dimensions
- the sign schedule
- every shape in the final

Real organizations (FHWA, IMBA, the Minnesota DNR, BLS and O*NET) are named only as sources.

**Disclaimers (word for word, from the brief §10):**
1. "The Basin Loop network, its signs and its map are fictional, a classroom example. Sign shapes and sizes follow the U.S. sign manual (MUTCD); the network's own arrow and slash markers, the map and the trapezoid dimensions are the lesson's designs, not standard signs."
2. "This isn't sign-design or trail-management guidance. Real trail signs are chosen and placed by the land manager under the MUTCD and their agency's own standards."
3. "Difficulty ratings are relative: IMBA says trails are rated against other trails in the region, and rating is not 100 percent objective. A symbol tells you how a trail compares locally, not whether it's right for you."
4. "Mathlete isn't affiliated with FHWA, IMBA or any land agency."

## A5. The central model

**The Basin Loop sign set** (sizes in inches unless stated; the shapes are F1, the sizes F3, the simplifications A1–A7):

| Sign | Shape | Numbers | Source of the value |
|---|---|---|---|
| STOP (where the trail meets the road) | regular octagon | 18 in across the flats | F1, F3, A1 |
| YIELD | equilateral triangle, point down | 18 in sides | F1, F3 |
| Trail Crossing warning | square, one diagonal vertical (the "diamond") | 18 × 18 in | F3, F4, A2 |
| Trail Crossing plaque | rectangle | 18 × 12 in | F3 |
| Recreation guide sign, isosceles | isosceles trapezoid | bases 30 and 18, height 6 | F1, A3 (classroom) |
| Recreation guide sign, right-angled | right trapezoid | bases 30 and 24, height 6 | F1, A3 (classroom) |
| Trailhead map board | rectangle | 48 × 36 in | A3 (classroom) |
| Difficulty symbols | circle, square, the square turned 45° | the lesson's drawings | F9, F10, A4 |
| Arrow marker | kite | on the grid, below | A5 (fictional) |
| Slash marker | parallelogram | on the grid, below | A5 (fictional) |
| Rhombus marker | rhombus | diagonals 16 and 12 | A5 (fictional) |
| Kiosk roof (plan view) | regular hexagon | 6 ft sides | fictional |

**The STOP octagon** (18 in across the flats):
- **As a cut square.** Cut four equal right-isosceles corners from an 18 in square. With legs x, each cut edge is x√2, the octagon's side, so 2x + x√2 = 18.
  - the corner: x = 18 / (2 + √2) = 18 − 9√2 ≈ 5.27 in
  - the side: s = x√2 = 18√2 − 18 ≈ 7.46 in
  - the perimeter: 8s ≈ 59.65 in
- **The apothem** (centre to the middle of a side) is half the width, 9 in.
- **The area:**
  - ½ × perimeter × apothem = ½ × 8s × 9 = 648√2 − 648 ≈ 268.41 in²
  - as a check, 324 − 4 × ½x² gives the same, 648√2 − 648
- **The angles:** interior 135°, exterior 45°, central 45°; interior sum (8 − 2) × 180 = 1080°.

**The other signs:**
- **YIELD:** height 9√3 ≈ 15.59 in; area 81√3 ≈ 140.30 in².
- **The warning diamond (an 18 in square):**
  - its diagonals are 18√2 ≈ 25.46 in: equal, perpendicular, and bisecting each other and the corner angles
  - area 324 in²
  - mounted on its point with the lowest point 4 ft up (F7), its top is 4 + 18√2/12 = 4 + 1.5√2 ≈ 6.12 ft
- **The plaque:** diagonal √(18² + 12²) = 6√13 ≈ 21.63 in.
- **The isosceles trapezoid** (bottom 30, top 18, height 6):
  - each overhang is (30 − 18)/2 = 6, so the legs are 6√2 ≈ 8.49 (45-45-90)
  - base angles 45°, top angles 135°
  - midsegment (30 + 18)/2 = 24
  - area 24 × 6 = 144 in²
  - the diagonals are equal, √(24² + 6²) = 6√17 ≈ 24.74
- **The right trapezoid** (30, 24, height 6): two right angles; area 27 × 6 = 162 in².
- **The map board:** diagonal 60 in (a 3-4-5 triangle times 12); the diagonals cross 30 in from each corner.

**The markers on the design grid** (1 unit = 1 in):
- **The arrow (kite):** T(0, 9), R(3, 5), B(0, 0), L(−3, 5).
  - Sides: TR = TL = 5 and RB = LB = √34.
  - Diagonals: TB = 9 and LR = 6, which cross at M(0, 5) at right angles.
  - TB cuts LR in half (LM = MR = 3), but LR does not cut TB in half: TM = 4 and MB = 5.
  - Area ½ × 9 × 6 = 27 in².
- **The slash (parallelogram):** P(0, 0), Q(6, 0), R(10, 4), S(4, 4).
  - PQ and SR both have slope 0; QR and PS both have slope 1.
  - Sides: PQ = RS = 6 and QR = SP = 4√2 ≈ 5.66.
  - Angles: ∠P = ∠R = 45° and ∠Q = ∠S = 135°.
  - Diagonals: PR = 2√29 ≈ 10.77 and QS = 2√5 ≈ 4.47, both with midpoint (5, 2). So PM = √29 ≈ 5.39 and QM = √5 ≈ 2.24.
  - Area: base 6 × height 4 = 24 in².
  - A draft with S at (4, 5) fails: the slope of PS is 5/4, not 1, and the midpoint of QS is (5, 2.5), not (5, 2).
- **The rhombus marker:** diagonals 16 and 12, so half-diagonals 8 and 6, side 10 and area 96 in².
  - A second design with a 120° corner: its diagonal bisects that corner, giving 60°.

**The loop route** (trailhead map; a pentagon, A6):
- interior angles 100°, 120°, 95°, 110° and 115° (sum 540° = (5 − 2) × 180)
- the turns (exterior angles): 80°, 60°, 85°, 70° and 65°, which add to 360°

**The kiosk roof** (a regular hexagon, 6 ft sides):
- six equilateral triangles from the centre
- the apothem is 3√3 ft (30-60-90)
- area ½ × 36 × 3√3 = 54√3 ≈ 93.53 ft²

**What's physically meaningful:**
- Lengths are positive inches or feet, and angles are between 0° and 180° (every polygon here is convex).
- Every off-road sign size is F3's minimum or the brief's classroom number.
- The loop's legs are straight only on the map (A6).
- No sign placement in the lab claims to be a real requirement beyond F6 and F7.

## A6. Lessons: progressive teaching sequence

### Lesson 1: Sorting the Sign Shapes (`geo.properties-of-quadrilaterals`)

1. **Hook:** "A rider reads a sign's shape before its words. Your first job: sort every Basin Loop sign into the quadrilateral family, and find out why the blue square and the black diamond are really the same shape."
2. **Objectives:** `classify-quadrilaterals`, `quadrilateral-hierarchy`, `trapezoids-kites`.
3. **Concepts and explanations:**
   - **The family tree.**
     - *Simple:*
       - a parallelogram has two pairs of parallel sides
       - a rectangle is a parallelogram with four right angles
       - a rhombus is a parallelogram with four equal sides
       - a square is both a rectangle and a rhombus
       - a trapezoid has exactly one pair of parallel sides, and an isosceles trapezoid has equal legs
       - a kite has two pairs of equal adjacent sides
     - *Advanced:* a shape inherits every property of the families above it. Some books define a trapezoid as having "at least one" pair of parallel sides, which would make a parallelogram a trapezoid. This lab uses "exactly one".
     - *Common errors:* "every rectangle is a square"; calling the diamond "not a square because it's tilted".
   - **Trapezoids.**
     - *Simple:* the parallel sides are the bases and the other two are the legs. The midsegment joins the legs' midpoints and is the average of the bases.
     - *Advanced:*
       - the angles along each leg add to 180° (same-side interior angles)
       - an isosceles trapezoid has equal base angles and equal diagonals
     - *Common errors:* adding the bases without halving; making the top angles equal to the base angles.
   - **Kites.**
     - *Simple:* the diagonals are perpendicular, and the long one (the line of symmetry) cuts the other in half.
     - *Advanced:*
       - only one diagonal is bisected
       - the area is half the product of the diagonals
     - *Common error:* assuming both diagonals are cut in half.
4. **Predict first:** "The blue square and the black diamond: same shape, or different?" (Same / Different / Depends on the size.) It's revealed in the interactive.
5. **Worked example:** the isosceles guide sign.
   - Its bases are 30 and 18 in, and its height is 6 in. Each overhang is (30 − 18)/2 = 6, so each leg is the hypotenuse of a 6-6 right triangle: 6√2 ≈ 8.49 in.
   - The base angles are 45° (a 45-45-90 triangle), and the top angles are 180 − 45 = 135°.
   - The midsegment is (30 + 18)/2 = 24 in, and the area is 24 × 6 = 144 in².
   - In context: the sign's lettering line, halfway up, is 24 in long.
6. **Interactive activity: the shape sorter and the trapezoid stretcher.**
   - **The sorter.** The student places each sign and symbol (the diamond, plaque, both trapezoids, the arrow marker, the blue square and the black diamond) on the family tree. A shape can sit in a family only if it has every property listed there. A wrong placement names the property that fails.
   - **The stretcher.** The trapezoid stretcher changes the top base from 6 to 30 in, in steps of 2. The midsegment, legs and angles update. At 30 the shape becomes a rectangle and leaves the trapezoid branch.
   - **Discovery:** the diamond and the square are the same square turned 45°, and the midsegment is always the average of the bases.
7. **Guided practice:** `qp-diamond-name`, `qp-plaque-name`, `qp-trap-name`, `qp-kite-name`, `qp-hierarchy-tf`, `qp-hierarchy-props`, `qp-trap-midsegment`, `qp-trap-angles`, `qp-trap-diagonal`, `qp-kite-diagonals`, `qp-kite-area`, `qp-algebra-iso`, `qp-why` (A7).
8. **Knowledge check:** `kc-qp-1`, `kc-qp-2`, `kc-qp-3`.
9. **Independent practice: "New sign blanks".**
   - one shape from a list of 12 coordinate quadrilaterals (A10), to name exactly
   - a trapezoid with even bases from 10 to 40 in (the top 6 in or more, and shorter than the bottom), asking for the midsegment
   - a trapezoid with a base angle from 40° to 85° in steps of 5, asking for the angle along the same leg
10. **Completion:** badge **Shape Sorter**.

### Lesson 2: The Slash Marker (`geo.parallelograms`)

1. **Hook:** "The network's slash marker leans like a fast line through a corner. Prove it's a true parallelogram before the sign shop cuts 200 of them."
2. **Objectives:** `parallelogram-properties`, `prove-parallelogram`, `coordinate-parallelograms`.
3. **Concepts and explanations:**
   - **Properties.**
     - *Simple:* in a parallelogram the opposite sides are equal, the opposite angles are equal, the consecutive angles add to 180°, and the diagonals cut each other in half.
     - *Advanced:* each property follows from congruent triangles: a diagonal splits the parallelogram into two congruent triangles by ASA (a Unit 3 recap).
     - *Common errors:* setting consecutive angles equal; giving a whole diagonal when half is asked.
   - **Proving.**
     - *Simple:* any one of these proves a quadrilateral is a parallelogram:
       - both pairs of opposite sides are parallel
       - both pairs of opposite sides are equal
       - both pairs of opposite angles are equal
       - the diagonals bisect each other
       - one pair of opposite sides is both parallel and equal
     - *Advanced:* some conditions are not enough. One pair parallel with the other pair equal can be an isosceles trapezoid, and perpendicular diagonals can be a kite.
     - *Common error:* accepting "one pair parallel, the other pair equal".
   - **On the grid.**
     - *Simple:* equal slopes mean parallel sides, and equal diagonal midpoints mean the diagonals bisect each other.
     - *Advanced:* the fourth corner opposite Q in PQRS is S = P + R − Q.
     - *Common errors:* taking rise without run; adding the wrong corners.
4. **Predict first:** "The draft slash marker has S at (4, 5). Parallelogram or not?" (Yes / No / Can't tell from a grid.) It's revealed in the interactive.
5. **Worked example:** the slash marker P(0, 0), Q(6, 0), R(10, 4), S(4, 4).
   - **Slopes:** PQ and SR are both 0, and QR and PS are both 4/4 = 1. Both pairs are parallel, so PQRS is a parallelogram.
   - **Check with the diagonals:** the midpoint of PR is (5, 2), and the midpoint of QS is (5, 2), so the diagonals bisect each other.
   - **Sides and area:** PQ = 6 and PS = √(16 + 16) = 4√2. The height is 4, so the area is 24 in².
6. **Interactive activity: the grid builder.**
   - The student moves the four corners on an integer grid with arrow keys, or drags them.
   - Live readouts: each side's slope and length, both diagonals' midpoints, and the shape's most exact name.
   - A "proof" panel ticks each condition that holds.
   - Presets: the slash marker, the draft (S at (4, 5)), the arrow kite, an isosceles trapezoid, and a rectangle.
   - **Discovery:** the diagonal midpoints match exactly when the shape is a parallelogram.
7. **Guided practice:** `pg-props-sides`, `pg-props-angles`, `pg-diagonals`, `pg-algebra-angles`, `pg-algebra-sides`, `pg-prove-choice`, `pg-prove-tick`, `pg-coord-slope`, `pg-coord-midpoint`, `pg-coord-fourth`, `pg-coord-check`, `pg-area` (A7).
8. **Knowledge check:** `kc-pg-1`, `kc-pg-2`, `kc-pg-3`.
9. **Independent practice: "New marker drafts".**
   - three corners P(p, 0), Q(q, 0) and R(q + 3, r), with p from 0 to 4, q from 5 to 9 and r from 2 to 6, asking for S
   - a parallelogram angle from 30° to 150° in steps of 5 (not 90°), asking for a consecutive angle and an opposite angle
10. **Completion:** badge **Slash Prover**.

### Lesson 3: Square and True (`geo.rectangles-and-rhombuses`)

1. **Hook:** "The sign shop sent the first blanks. A plaque blank that's slightly out of square is a wasted blank. Check every blank with a tape, and work out why the warning diamond is a square."
2. **Objectives:** `rectangle-properties`, `rhombus-properties`, `square-properties`.
3. **Concepts and explanations:**
   - **Rectangles.**
     - *Simple:* a rectangle's diagonals are equal and bisect each other.
     - *Advanced:* a parallelogram with equal diagonals is a rectangle (HSG-CO.C.11's converse), and that's how a shop checks a blank: equal opposite sides and equal diagonals.
     - *Common errors:* adding the sides instead of using Pythagoras; trusting a blank that "looks square".
   - **Rhombuses.**
     - *Simple:* the diagonals are perpendicular and bisect each other, so they cut the rhombus into four congruent right triangles.
     - *Advanced:*
       - each diagonal bisects two corner angles
       - the area is half the product of the diagonals
     - *Common errors:* using whole diagonals as the legs; forgetting the half in the area.
   - **Squares.**
     - *Simple:* a square has all the properties of both: equal and perpendicular diagonals, each bisecting the other and the corner angles.
     - *Advanced:* the diagonal of a square is the side times √2 (45-45-90). A shape with equal, perpendicular diagonals that bisect each other is a square.
     - *Common error:* calling a turned square a rhombus only.
4. **Predict first:** "Hung on its point, the 18 in diamond: taller than 18 in, exactly 18 in, or shorter?" It's revealed in the interactive.
5. **Worked example: the Trail Crossing plaque** (18 × 12 in).
   - Its diagonal is √(18² + 12²) = √468 = 6√13 ≈ 21.63 in.
   - A true blank has both diagonals at 21.63 in. If one is 21.5 and the other 21.8, the corners aren't square, even if the opposite sides measure 18 and 12.
   - In context: one tape, two measurements.
6. **Interactive activity: the diagonal tester.**
   - **The blank.** The student skews a sign blank with a corner stepper (arrow keys), keeping the opposite sides equal. Both diagonals show to the hundredth, and the readout says "true rectangle" only when they're equal.
   - **The diamond.** A second view turns the 18 in square in steps of 15°, from flat to on its point. The shape name stays "square", and the height above the post's 4 ft line updates.
   - **The rhombus.** A third view changes a rhombus's diagonals, showing the four right triangles.
   - Presets: the plaque, the 48 × 36 map board, the diamond and the rhombus marker.
7. **Guided practice:** `rr-plaque-diag`, `rr-board-diag`, `rr-rect-half`, `rr-blank-check`, `rr-rect-algebra`, `rr-diamond-diag`, `rr-diamond-height`, `rr-diamond-props`, `rr-rhombus-side`, `rr-rhombus-area`, `rr-rhombus-angle`, `rr-square-check` (A7).
8. **Knowledge check:** `kc-rr-1`, `kc-rr-2`, `kc-rr-3`.
9. **Independent practice: "New blanks".**
   - a rectangle from the triples 3-4-5, 5-12-13, 8-15-17 and 7-24-25, times 1 to 3, asking for the diagonal
   - a rhombus whose half-diagonals are the same triples' legs, asking for the side and the area
10. **Completion:** badge **Square and True**.

### Lesson 4: The STOP Octagon (`geo.regular-polygons`)

1. **Hook:** "Where the Basin Loop meets the road, riders need a STOP sign, and only an octagon will do. Cut one from an 18 in square and find its area."
2. **Objectives:** `name-polygons`, `regular-angle-measures`, `regular-area`.
3. **Concepts and explanations:**
   - **Names.**
     - *Simple:* a polygon is named for its number of sides: triangle 3, quadrilateral 4, pentagon 5, hexagon 6, heptagon 7, octagon 8, nonagon 9, decagon 10, dodecagon 12 (an n-gon in general).
     - *Advanced:* "regular" means all sides equal and all angles equal. A rectangle has equal angles but not equal sides, so it isn't regular.
     - *Common error:* calling any shape with equal sides regular (a rhombus isn't).
   - **Angles.**
     - *Simple:* each interior angle of a regular n-gon is (n − 2) × 180 ÷ n; each exterior angle is 360 ÷ n; the central angle is 360 ÷ n too.
     - *Advanced:* the interior and exterior angles at a corner add to 180°.
     - *Common errors:* giving the sum instead of one angle; giving the exterior for the interior.
   - **Area.**
     - *Simple:* area = ½ × perimeter × apothem. The apothem is the distance from the centre to the middle of a side.
     - *Advanced:*
       - the polygon is n triangles from the centre, each with base s and height a
       - for the octagon and the hexagon, special right triangles give the apothem
       - other apothems are given as measurements
     - *Common errors:* forgetting the half; using the width as the apothem.
4. **Predict first:** "To make an octagon from an 18 in square, do you cut 6 in corners (thirds)?" (Yes / Less than 6 / More than 6.) It's revealed in the interactive.
5. **Worked example: the STOP octagon.**
   - Cut corners with legs x, so each cut edge is x√2, and 2x + x√2 = 18. That gives x = 18 − 9√2 ≈ 5.27 in and the side s ≈ 7.46 in. Thirds (6 in) would leave a 6 in flat and an 8.49 in cut, so the sides wouldn't be equal.
   - The apothem is 9 in, and the area is ½ × 59.65 × 9 ≈ 268.41 in².
   - Check: 324 − 4 × ½ × 5.27² ≈ 268.41.
   - Each interior angle is 6 × 180 ÷ 8 = 135°.
6. **Interactive activity: the corner cutter and the polygon fan.**
   - **The corner cutter.** The student sets the corner size from 0 to 9 in, in steps of 0.01 (arrow keys; Page Up and Page Down by 0.5). The flat and cut edges show side by side, and the readout says "regular octagon" only when they're equal, at x ≈ 5.27. The area shows both ways.
   - **The polygon fan.** n from 3 to 12 (arrow keys) shows the regular n-gon split into n central triangles. It labels the central, interior and exterior angles.
   - Presets: the STOP octagon, the YIELD triangle, the kiosk hexagon.
7. **Guided practice:** `rp-name`, `rp-regular`, `rp-interior`, `rp-central`, `rp-corner`, `rp-side`, `rp-apothem`, `rp-area`, `rp-area-check`, `rp-yield-area`, `rp-hex-area` (A7).
8. **Knowledge check:** `kc-rp-1`, `kc-rp-2`, `kc-rp-3`.
9. **Independent practice: "New sign faces".**
   - a regular n-gon with n of 5, 6, 8, 9, 10 or 12, asking for its name and its interior and exterior angles
   - one row of the apothem table (A10), asking for the area
10. **Completion:** badge **Octagon Expert**.

### Lesson 5: Closing the Loop (`geo.interior-and-exterior-angles`)

1. **Hook:** "The trailhead map shows the Basin Loop as five straight legs. Ride it on the map: every turn is to the right, and you end up facing the way you started."
2. **Objectives:** `interior-sum`, `exterior-sum`, `find-n`.
3. **Concepts and explanations:**
   - **Interior sum.**
     - *Simple:* the diagonals from one corner split an n-gon into n − 2 triangles, so the interior angles add to (n − 2) × 180°.
     - *Advanced:* this holds for every convex polygon, regular or not, so a missing angle is the sum minus the others.
     - *Common errors:* using n × 180; miscounting the sides.
   - **Exterior sum.**
     - *Simple:* a rider who goes once around a loop turns through one full turn: the exterior angles add to 360°, whatever the number of sides.
     - *Advanced:* at each corner, the turn is 180° minus the interior angle.
     - *Common errors:* giving the interior angle for the turn; thinking more sides means more total turning.
   - **Find n.**
     - *Simple:* for a regular polygon, n = 360 ÷ (the exterior angle). From an interior angle, find the exterior first: 180 minus the interior.
     - *Advanced:* if 360 ÷ (the exterior angle) isn't a whole number, no regular polygon has that angle.
     - *Common errors:* dividing 180 by the angle; dividing 360 by the interior angle.
4. **Predict first:** "A loop with 9 corners: do its turns add to more than 360°, exactly 360°, or less?" It's revealed in the interactive.
5. **Worked example: the loop.**
   - A pentagon's interior angles add to (5 − 2) × 180 = 540°. Four corners read 100°, 120°, 95° and 110°, so the fifth is 540 − 425 = 115°.
   - The turns are 80°, 60°, 85°, 70° and 65°, which add to 360°.
6. **Interactive activity: the loop walker.**
   - The student walks a rider marker around the loop one leg at a time (a "next corner" button, or the arrow keys). At each corner the turn shows and adds to a running total, which closes at 360°.
   - A corner stepper (4 to 9) redraws a loop with that many corners, keeping the total at 360°, and shows the interior sum by fanning triangles from one corner.
   - Presets: the Basin Loop pentagon, a square loop, and the kiosk hexagon.
7. **Guided practice:** `ie-sum-pent`, `ie-sum-hex`, `ie-missing`, `ie-turns`, `ie-turn-from-int`, `ie-regular-ext`, `ie-find-n-ext`, `ie-find-n-int`, `ie-impossible`, `ie-algebra`, `ie-sum-n` (A7).
8. **Knowledge check:** `kc-ie-1`, `kc-ie-2`, `kc-ie-3`.
9. **Independent practice: "New loops".**
   - a loop with 4 to 9 corners and all but one angle given, asking for the missing one
   - an exterior angle of 24°, 30°, 36°, 40°, 45°, 60° or 72°, asking for n
10. **Completion:** badge **Loop Closer**.

## A7. Question bank (every question)

Types follow `teaching-framework.md` §4. In this table only, "choice" lists the right option first. In the lab:
- **Classification options** come in a fixed natural order: parallelogram, rectangle, rhombus, square, trapezoid, isosceles trapezoid, kite. So the right answer sits in its natural place.
- **Other options** are shuffled (B7).

Lengths are in inches unless marked, and answer boxes say so. Root answers accept the decimal to the nearest hundredth (± 0.01) as well as the exact form shown. Points are typed as (x, y).

### Lesson 1: Sorting the Sign Shapes

| ID | Level | Type | Prompt | Answer | Accepted forms | Hints (1 → 3) | Solution | Traps (value → code → feedback) |
|---|---|---|---|---|---|---|---|---|
| `qp-diamond-name` | Beginner | choice | The Trail Crossing warning is an 18 in square hung with one diagonal vertical. Its most exact name? Options: square; rhombus; rectangle; kite. | square | — | 1. Turning a shape doesn't change it. 2. Four equal sides and four right angles. 3. That's a square. | It has four equal sides and four right angles, so it's a square (also a rhombus and a rectangle, but "square" is most exact). | rhombus / rectangle → `name-general` → "True, but not the most exact name: it has equal sides *and* right angles." · kite → `name-wrong` → "A kite's opposite sides aren't equal; these are." |
| `qp-plaque-name` | Beginner | choice | The plaque is 18 × 12 in with four right angles. Its most exact name? Options: rectangle; square; parallelogram; rhombus. | rectangle | — | 1. Are all four sides equal? 2. No: 18 and 12. 3. Right angles, unequal sides: rectangle. | Four right angles, sides not all equal: a rectangle. | square / rhombus → `name-wrong` → "Its sides are 18 and 12, not all equal." · parallelogram → `name-general` → "True, but it also has right angles." |
| `qp-trap-name` | Beginner | choice | The guide sign has bases 30 and 18 in (parallel) and two 6√2 in legs. Most exact name? Options: isosceles trapezoid; trapezoid; parallelogram; kite. | isosceles trapezoid | — | 1. How many pairs of parallel sides? 2. One pair. 3. And the legs are equal. | Exactly one pair of parallel sides with equal legs: an isosceles trapezoid. | trapezoid → `name-general` → "True, but its legs are equal: there's a more exact name." · parallelogram → `trap-inclusive` → "The legs aren't parallel: only one pair is." · kite → `name-wrong` → "A kite has no parallel sides required, and its equal sides are next to each other." |
| `qp-kite-name` | Beginner | choice | The arrow marker T(0, 9), R(3, 5), B(0, 0), L(−3, 5) has TR = TL = 5 and RB = LB = √34. Most exact name? Options: kite; rhombus; parallelogram; trapezoid. | kite | — | 1. Which sides are equal? 2. Two pairs, each pair next to each other. 3. That's a kite. | Two pairs of equal adjacent sides and no parallel sides: a kite. | rhombus → `name-wrong` → "A rhombus has four equal sides; 5 and √34 differ." · parallelogram / trapezoid → `name-wrong` → "Check the slopes: no two sides are parallel." |
| `qp-hierarchy-tf` | Intermediate | tick all | Tick every true statement. A. Every square is a rectangle. B. Every rectangle is a square. C. Every rhombus is a parallelogram. D. Every square is a rhombus. E. Every kite is a rhombus. | A, C, D | exact set | 1. A statement is true if the first shape always has the second's properties. 2. A square has four right angles; a rectangle need not have equal sides. 3. A, C and D. | A square has right angles (a rectangle) and equal sides (a rhombus); a rhombus has two pairs of parallel sides. A rectangle with sides 18 and 12 isn't a square; a kite need not have four equal sides. | B → `hierarchy-reversed` → "The plaque is a rectangle but not a square." · E → `hierarchy-reversed` → "The arrow marker is a kite with sides 5 and √34." · missing one → `missed-one` → "One more statement is true." |
| `qp-hierarchy-props` | Intermediate | tick all | Which shapes *always* have diagonals that bisect each other? Options: parallelogram; rectangle; rhombus; square; isosceles trapezoid; kite. | parallelogram, rectangle, rhombus, square | exact set | 1. Bisecting diagonals is a parallelogram property. 2. Which shapes are parallelograms? 3. The four in that branch. | It's a parallelogram property, so every shape below parallelogram inherits it. A trapezoid's or kite's diagonals aren't both bisected. | isosceles trapezoid → `trap-inclusive` → "Its diagonals are equal but don't bisect each other." · kite → `kite-diag-split` → "Only one kite diagonal is cut in half." · missing → `missed-one` → "Every shape below parallelogram inherits it." |
| `qp-trap-midsegment` | Beginner | number | The guide sign's bases are 30 and 18 in. How long is its midsegment? | 24 | 24 | 1. The midsegment is the average of the bases. 2. (30 + 18) ÷ 2. 3. 48 ÷ 2. | (30 + 18)/2 = 24 in. | 48 → `midseg-sum` → "Add, then halve: it's the average." · 15 → `midseg-one-base` → "Average both bases, not half of one." |
| `qp-trap-angles` | Intermediate | fields | Its base angles are 45°. Find the two top angles. | 135, 135 | each 135 | 1. The angles along a leg are same-side interior angles. 2. They add to 180°. 3. 180 − 45. | Each leg crosses two parallel bases, so 45 + top = 180: both top angles are 135°. | 45 → `trap-angle-equal` → "Along a leg the angles add to 180°, they aren't equal." |
| `qp-trap-diagonal` | Advanced | number | Bottom 30, top 18, height 6. How long is each diagonal? | 6√17 ≈ 24.74 | 24.74, 6√17, √612 | 1. A diagonal runs from a bottom corner to the far top corner. 2. Its run is 6 + 18 = 24, its rise 6. 3. √(24² + 6²). | Run 24, rise 6: √(576 + 36) = √612 = 6√17 ≈ 24.74 in. Both diagonals are equal (isosceles). | 6√26 ≈ 30.59 → `diag-wrong-run` → "The top corner is 24 in across, not 30: the overhang is only 6." |
| `qp-kite-diagonals` | Intermediate | fields | The arrow's diagonals cross at M(0, 5). Find LM and TM. | LM = 3, TM = 4 | 3; 4 | 1. Read the grid: L is at (−3, 5). 2. T is at (0, 9). 3. Count the units. | LM = 3 (and MR = 3: LR is bisected). TM = 9 − 5 = 4, but MB = 5: TB is not bisected. | TM 4.5 → `kite-diag-split` → "Only the short diagonal is cut in half; TM is 4 and MB is 5." |
| `qp-kite-area` | Intermediate | number | The arrow's diagonals are 9 and 6 in. Its area? | 27 | 27 | 1. The kite is four right triangles. 2. Area = ½ × d₁ × d₂. 3. ½ × 9 × 6. | ½ × 9 × 6 = 27 in². | 54 → `area-no-half` → "The rectangle around it is 54; the kite is half." |
| `qp-algebra-iso` | Advanced | fields | An isosceles guide sign's base angles are (3x + 9)° and (5x − 27)°. Find x and the base angle. | x = 18, 63° | 18; 63 | 1. In an isosceles trapezoid the base angles are equal. 2. 3x + 9 = 5x − 27. 3. 36 = 2x. | 3x + 9 = 5x − 27 → x = 18; the base angle is 63°. | x = 24.75 → `base-angles-supplementary` → "Base angles of an isosceles trapezoid are equal, not supplementary." |
| `qp-why` | Advanced | written | The blue square and the black diamond: are they the same shape? Use the family tree to explain. | (written; saved to the sign schedule) | — | 1. Turn one 45°. 2. Check sides and angles. 3. Where do both sit on the tree? | Model answer: yes, both are squares, so both are also rhombuses, rectangles and parallelograms; the diamond is a square turned 45° (F4). | — |
| `kc-qp-1` | Beginner | choice | A shape has exactly one pair of parallel sides. Options: trapezoid; parallelogram; kite; rhombus. | trapezoid | — | 1. Count the parallel pairs. 2. One pair. 3. That's this lab's definition of a trapezoid. | Exactly one pair of parallel sides: a trapezoid. | parallelogram / rhombus → `trap-inclusive` → "Those have two pairs." · kite → `name-wrong` → "A kite is defined by its equal adjacent sides." |
| `kc-qp-2` | Intermediate | choice | In this lab, is every parallelogram a trapezoid? Options: no; yes. | no | — | 1. How many parallel pairs does a trapezoid have here? 2. Exactly one. 3. A parallelogram has two. | No: under "exactly one pair", a parallelogram (two pairs) isn't a trapezoid. | yes → `trap-inclusive` → "Some books say yes, but this lab uses 'exactly one pair'." |
| `kc-qp-3` | Beginner | number | A smaller guide sign has bases 20 and 12 in. Its midsegment? | 16 | 16 | 1. Average the bases. 2. 32 ÷ 2. 3. 16. | (20 + 12)/2 = 16 in. | 32 → `midseg-sum` · 10 → `midseg-one-base` (feedback as above) |

### Lesson 2: The Slash Marker

| ID | Level | Type | Prompt | Answer | Accepted forms | Hints (1 → 3) | Solution | Traps (value → code → feedback) |
|---|---|---|---|---|---|---|---|---|
| `pg-props-sides` | Beginner | fields | Slash marker P(0, 0), Q(6, 0), R(10, 4), S(4, 4). PQ = 6 and QR = 4√2. Find RS and SP. | RS = 6, SP = 4√2 ≈ 5.66 | 6; 5.66, 4√2, √32 | 1. Opposite sides of a parallelogram are equal. 2. RS is opposite PQ. 3. SP is opposite QR. | RS = PQ = 6; SP = QR = 4√2 ≈ 5.66 in. | RS = 4√2 → `opposite-consecutive` → "RS is opposite PQ, not next to it." |
| `pg-props-angles` | Beginner | fields | ∠P = 45°. Find ∠Q and ∠R. | ∠Q = 135, ∠R = 45 | 135; 45 | 1. Consecutive angles add to 180°. 2. Opposite angles are equal. 3. Q is next to P; R is opposite. | ∠Q = 180 − 45 = 135°; ∠R = ∠P = 45°. | ∠Q = 45 → `consecutive-equal` → "Q is next to P: they add to 180°." · ∠R = 135 → `opposite-consecutive` → "R is opposite P: they're equal." |
| `pg-diagonals` | Intermediate | fields | The diagonals PR = 2√29 and QS = 2√5 cross at M. Find PM and QM. | PM = √29 ≈ 5.39, QM = √5 ≈ 2.24 | 5.39, √29; 2.24, √5 | 1. The diagonals bisect each other. 2. Each half is half the diagonal. 3. Halve each. | PM = √29 ≈ 5.39 in, QM = √5 ≈ 2.24 in. | 10.77 / 4.47 → `diag-full-half` → "M is the midpoint: give half." |
| `pg-algebra-angles` | Advanced | fields | A marker's consecutive angles are (3x + 15)° and (2x + 5)°. Find x and both angles. | x = 32, 111° and 69° | 32; 111; 69 | 1. Consecutive angles add to 180°. 2. 5x + 20 = 180. 3. x = 32. | 5x + 20 = 180 → x = 32: 111° and 69°. | x = 68 (5x + 20 = 360) → `sum-360` → "Two consecutive angles make 180°; all four make 360°." |
| `pg-algebra-sides` | Advanced | fields | Opposite sides are (2x + 3) and (5x − 9) in. Find x and the side. | x = 4, 11 | 4; 11 | 1. Opposite sides are equal. 2. 2x + 3 = 5x − 9. 3. 12 = 3x. | x = 4, so each side is 11 in. | — |
| `pg-prove-choice` | Intermediate | choice | Which single fact proves PQRS is a parallelogram? Options: PQ and SR are parallel and equal; PQ = QR; PQ and SR are parallel; the diagonals are equal. | PQ and SR are parallel and equal | — | 1. One pair of opposite sides can be enough, if it's both. 2. Parallel alone fits a trapezoid. 3. Parallel *and* equal. | One pair of opposite sides both parallel and equal proves it. | parallel only → `prove-insufficient` → "A trapezoid has one parallel pair too." · PQ = QR → `prove-insufficient` → "Those are next to each other: a kite has that." · equal diagonals → `prove-insufficient` → "An isosceles trapezoid has equal diagonals." |
| `pg-prove-tick` | Advanced | tick all | Tick each fact that, on its own, proves a quadrilateral is a parallelogram. Options: both pairs of opposite sides parallel; both pairs of opposite sides equal; the diagonals bisect each other; both pairs of opposite angles equal; one pair parallel and the other pair equal; the diagonals are perpendicular; the diagonals are equal. | the first four | exact set | 1. Each true one is a converse of a property. 2. Test the others against a trapezoid and a kite. 3. Four of them work. | The four converses prove it. One pair parallel with the other equal can be an isosceles trapezoid; perpendicular diagonals can be a kite; equal diagonals can be an isosceles trapezoid. | any of the last three → `prove-insufficient` → (the counterexample shape, named) · missing → `missed-one` → "Each converse of a parallelogram property works." |
| `pg-coord-slope` | Beginner | number | Slope of QR, from Q(6, 0) to R(10, 4)? | 1 | 1, 4/4 | 1. Slope = rise ÷ run. 2. Rise 4, run 4. 3. 4 ÷ 4. | (4 − 0)/(10 − 6) = 1. PS also has slope 1, so QR and PS are parallel. | 4 → `slope-rise-only` → "Divide the rise by the run." |
| `pg-coord-midpoint` | Intermediate | point | Midpoint of diagonal PR, from P(0, 0) to R(10, 4)? | (5, 2) | (5, 2) | 1. Average the x's, then the y's. 2. (0 + 10)/2, (0 + 4)/2. 3. (5, 2). | (5, 2), which is also the midpoint of QS: the diagonals bisect each other. | (10, 4) → `midpoint-sum` → "Halve the sums." |
| `pg-coord-fourth` | Intermediate | point | P(0, 0), Q(6, 0), R(10, 4). Find S so PQRS is a parallelogram. | (4, 4) | (4, 4) | 1. S is opposite Q. 2. S = P + R − Q. 3. (0 + 10 − 6, 0 + 4 − 0). | S = (4, 4): PS then has the same slope as QR. | (16, 4) → `vertex-order` → "That's opposite P. S sits opposite Q: P + R − Q." |
| `pg-coord-check` | Intermediate | choice | The draft has S at (4, 5). Is PQRS a parallelogram? Options: no; yes. | no | — | 1. Find PS's slope. 2. 5/4. 3. Compare with QR's slope, 1. | PS has slope 5/4 but QR has 1: not parallel. (The midpoints of PR and QS, (5, 2) and (5, 2.5), differ too.) | yes → `prove-insufficient` → "Check the slopes: 5/4 isn't 1." |
| `pg-area` | Intermediate | number | The slash marker has base PQ = 6 and height 4. Area? | 24 | 24 | 1. Parallelogram area = base × height. 2. Height is straight up, not along the slant. 3. 6 × 4. | 6 × 4 = 24 in². | 33.94 → `slant-height` → "Use the height (4), not the slanted side (4√2)." |
| `kc-pg-1` | Beginner | number | A parallelogram has a 70° angle. Find a consecutive angle. | 110 | 110 | 1. Consecutive angles add to 180°. 2. 180 − 70. 3. 110. | 110°. | 70 → `consecutive-equal` |
| `kc-pg-2` | Intermediate | point | A(1, 1), B(5, 1), C(7, 4). Find D so ABCD is a parallelogram. | (3, 4) | (3, 4) | 1. D is opposite B. 2. D = A + C − B. 3. (1 + 7 − 5, 1 + 4 − 1). | D = (3, 4). | (11, 4) → `vertex-order` |
| `kc-pg-3` | Intermediate | choice | A quadrilateral's diagonals bisect each other. Is it a parallelogram? Options: yes; no; only if they're equal. | yes | — | 1. Is this a converse of a property? 2. It is. 3. Yes. | Yes: diagonals that bisect each other prove a parallelogram. | only if equal → `prove-insufficient` → "Equal diagonals make it a rectangle; bisecting is enough for a parallelogram." |

### Lesson 3: Square and True

| ID | Level | Type | Prompt | Answer | Accepted forms | Hints (1 → 3) | Solution | Traps (value → code → feedback) |
|---|---|---|---|---|---|---|---|---|
| `rr-plaque-diag` | Beginner | number | The plaque is 18 × 12 in. How long is a diagonal? | 6√13 ≈ 21.63 | 21.63, 6√13, √468 | 1. The diagonal is a hypotenuse. 2. √(18² + 12²). 3. √468. | √468 = 6√13 ≈ 21.63 in. | 30 → `add-legs` → "Use the Pythagorean theorem, not the sum." |
| `rr-board-diag` | Beginner | number | The map board is 48 × 36 in. Diagonal? | 60 | 60 | 1. √(48² + 36²). 2. It's 3-4-5 times 12. 3. 60. | √(2304 + 1296) = √3600 = 60 in. | 84 → `add-legs` |
| `rr-rect-half` | Intermediate | number | The board's diagonals cross at its centre. How far is the centre from a corner? | 30 | 30 | 1. Diagonals of a rectangle bisect each other. 2. Half of 60. 3. 30. | 60 ÷ 2 = 30 in. | 60 → `half-diagonal` → "The centre is halfway along the diagonal." |
| `rr-blank-check` | Intermediate | choice | A cut plaque blank has opposite sides 18 and 12 in, but its diagonals measure 21.5 and 21.8 in. Is it a true rectangle? Options: no; yes. | no | — | 1. Equal opposite sides make it a parallelogram. 2. A rectangle also needs equal diagonals. 3. 21.5 ≠ 21.8. | No: it's a parallelogram whose corners aren't square. | yes → `rect-eyeball` → "Equal sides aren't enough; the diagonals must match." |
| `rr-rect-algebra` | Advanced | fields | A rectangular blank's diagonals are (2x + 4) and (3x − 5) in. Find x and the diagonal. | x = 9, 22 | 9; 22 | 1. A rectangle's diagonals are equal. 2. 2x + 4 = 3x − 5. 3. x = 9. | x = 9, so each diagonal is 22 in. | — |
| `rr-diamond-diag` | Intermediate | number | The warning diamond is an 18 in square. Its diagonal? | 18√2 ≈ 25.46 | 25.46, 18√2 | 1. 45-45-90. 2. Hypotenuse = leg × √2. 3. 18√2. | 18√2 ≈ 25.46 in. | 36 → `square-diag-double` → "The diagonal is the side × √2, not × 2." |
| `rr-diamond-height` | Advanced | number | Hung on its point, the diamond's lowest point is 4 ft up (F7). How high is its top, in feet? | 4 + 1.5√2 ≈ 6.12 | 6.12 | 1. On its point, its height is the diagonal. 2. 18√2 in = 1.5√2 ft ≈ 2.12 ft. 3. 4 + 2.12. | 4 + 1.5√2 ≈ 6.12 ft. | 5.5 → `side-for-diagonal` → "On its point, the diamond stands a diagonal tall, not a side." |
| `rr-diamond-props` | Intermediate | tick all | Tick every property of the warning diamond. Options: all sides equal; all angles 90°; diagonals equal; diagonals perpendicular; diagonals bisect each other; diagonals as long as the sides. | the first five | exact set | 1. It's a square. 2. A square is a rectangle and a rhombus. 3. Every property of both. | A square has every rectangle property (equal diagonals) and every rhombus property (perpendicular diagonals). Its diagonals are longer than its sides. | diagonals as long as sides → `square-diag-double` → "The diagonal is side × √2." · missing → `rhombus-not-square` → "It's a rectangle too." |
| `rr-rhombus-side` | Intermediate | number | The rhombus marker's diagonals are 16 and 12 in. Its side? | 10 | 10 | 1. The diagonals bisect each other at right angles. 2. Legs 8 and 6. 3. √(64 + 36). | √(8² + 6²) = 10 in. | 20 → `full-diagonals` → "Use half of each diagonal." |
| `rr-rhombus-area` | Intermediate | number | Its area? | 96 | 96 | 1. Area = ½ × d₁ × d₂. 2. ½ × 16 × 12. 3. 96. | 96 in². | 192 → `area-no-half` |
| `rr-rhombus-angle` | Intermediate | number | A rhombus design has a 120° corner. The diagonal from that corner makes what angle with each side? | 60 | 60 | 1. A rhombus's diagonals bisect its corners. 2. Half of 120. 3. 60. | 120 ÷ 2 = 60°. | 120 → `bisect-forgot` → "The diagonal splits the corner in half." |
| `rr-square-check` | Advanced | choice | A marker's diagonals are equal, perpendicular and bisect each other. Most exact name? Options: square; rectangle; rhombus; kite. | square | — | 1. Equal diagonals in a parallelogram: rectangle. 2. Perpendicular: rhombus. 3. Both. | Both a rectangle and a rhombus: a square. | rectangle / rhombus → `rhombus-not-square` → "It has both properties." · kite → `name-wrong` |
| `kc-rr-1` | Beginner | number | A 9 × 12 in rectangle. Diagonal? | 15 | 15 | 1. Pythagoras. 2. √(81 + 144). 3. 15. | 15 in. | 21 → `add-legs` |
| `kc-rr-2` | Intermediate | number | A rhombus has diagonals 10 and 24 in. Side? | 13 | 13 | 1. Halves: 5 and 12. 2. √(25 + 144). 3. 13. | 13 in. | 26 → `full-diagonals` |
| `kc-rr-3` | Intermediate | choice | A parallelogram's diagonals are equal. Most exact name you can be sure of? Options: rectangle; square; rhombus; kite. | rectangle | — | 1. Equal diagonals in a parallelogram. 2. Nothing about the sides. 3. Rectangle. | A parallelogram with equal diagonals is a rectangle. Nothing says its sides are equal. | square → `rhombus-not-square` → "Equal sides aren't known." · rhombus / kite → `name-wrong` |

### Lesson 4: The STOP Octagon

| ID | Level | Type | Prompt | Answer | Accepted forms | Hints (1 → 3) | Solution | Traps (value → code → feedback) |
|---|---|---|---|---|---|---|---|---|
| `rp-name` | Beginner | choice | The STOP sign has 8 sides. Name the polygon. Options: octagon; hexagon; decagon; nonagon. | octagon | — | 1. "Octo" means eight. 2. Count the sides. 3. Octagon. | 8 sides: an octagon. | others → `name-wrong` → (the number of sides of the chosen name) |
| `rp-regular` | Intermediate | tick all | Which signs are regular polygons? Options: STOP octagon; YIELD triangle; warning diamond; plaque; guide trapezoid; arrow marker. | STOP, YIELD, diamond | exact set | 1. Regular: all sides equal and all angles equal. 2. The plaque's sides differ. 3. The diamond is a square. | The octagon, the equilateral triangle and the square are regular. The rectangle, trapezoid and kite aren't. | plaque → `regular-equal-angles` → "Equal angles aren't enough; sides 18 and 12 differ." · missing diamond → `rhombus-not-square` → "It's a square: equal sides and angles." |
| `rp-interior` | Beginner | number | Each interior angle of the regular octagon? | 135 | 135 | 1. Sum = (8 − 2) × 180. 2. 1080. 3. ÷ 8. | 1080 ÷ 8 = 135°. | 1080 → `sum-not-each` → "That's all eight; divide by 8." · 45 → `exterior-for-interior` → "45° is the turn at each corner." |
| `rp-central` | Intermediate | number | The central angle (between lines from the centre to two neighbouring corners)? | 45 | 45 | 1. A full turn round the centre. 2. 360 ÷ 8. 3. 45. | 360 ÷ 8 = 45°. | 135 → `exterior-for-interior` → "That's the corner angle, not the angle at the centre." |
| `rp-corner` | Advanced | number | Cut the octagon from an 18 in square: the cut corners are right isosceles triangles with legs x, and the cut edge equals the flat side. Find x. | 18 − 9√2 ≈ 5.27 | 5.27 | 1. The cut edge is x√2. 2. 2x + x√2 = 18. 3. x = 18 ÷ (2 + √2). | x = 18/(2 + √2) = 18 − 9√2 ≈ 5.27 in. | 6 → `thirds` → "Thirds leave a 6 in flat and an 8.49 in cut: not equal." |
| `rp-side` | Advanced | number | The octagon's side? | 18√2 − 18 ≈ 7.46 | 7.46 | 1. Side = x√2. 2. Or 18 − 2x. 3. 18 − 10.54. | 18 − 2(5.27) ≈ 7.46 in. | 6 → `thirds` |
| `rp-apothem` | Beginner | number | The apothem (centre to the middle of a side)? | 9 | 9 | 1. Flat to flat is 18 in. 2. The centre is halfway. 3. 9. | 18 ÷ 2 = 9 in. | 18 → `apothem-width` → "The apothem is half the width." |
| `rp-area` | Advanced | number | Area = ½ × perimeter × apothem. | 648√2 − 648 ≈ 268.41 | 268.41 (± 0.05) | 1. Perimeter = 8 × 7.46 ≈ 59.65. 2. × 9. 3. ÷ 2. | ½ × 59.65 × 9 ≈ 268.41 in². | 536.82 → `area-no-half` · 324 → `square-area` → "That's the whole square before the corners are cut." |
| `rp-area-check` | Advanced | number | Check: the square's area minus the four corner triangles. | ≈ 268.41 | 268.41 (± 0.05) | 1. 324 minus four triangles. 2. Each is ½ × 5.27². 3. 324 − 2 × 5.27². | 324 − 4 × ½ × 5.27² ≈ 268.41 in²: the same. | 212.82 → `area-no-half` → "Each corner is a triangle: half of x²." |
| `rp-yield-area` | Intermediate | number | The YIELD triangle has 18 in sides and height 9√3. Area? | 81√3 ≈ 140.30 | 140.30, 81√3 | 1. ½ × base × height. 2. ½ × 18 × 9√3. 3. 81√3. | 81√3 ≈ 140.30 in². | 162 → `slant-height` → "Use the height 9√3, not the side 18." |
| `rp-hex-area` | Advanced | number | The kiosk roof is a regular hexagon with 6 ft sides and apothem 3√3 ft. Area? | 54√3 ≈ 93.53 | 93.53, 54√3 | 1. Perimeter 36. 2. ½ × 36 × 3√3. 3. 54√3. | 54√3 ≈ 93.53 ft². | 187.06 → `area-no-half` |
| `kc-rp-1` | Beginner | number | Each interior angle of a regular hexagon? | 120 | 120 | 1. Sum 720. 2. ÷ 6. 3. 120. | 120°. | 60 → `exterior-for-interior` |
| `kc-rp-2` | Intermediate | number | Each interior angle of a regular 20-gon? | 162 | 162 | 1. Sum = 18 × 180. 2. 3240. 3. ÷ 20. | 3240 ÷ 20 = 162°. | 18 → `exterior-for-interior` |
| `kc-rp-3` | Advanced | number | A regular hexagon with 10 ft sides has apothem 5√3. Area? | 150√3 ≈ 259.81 | 259.81, 150√3 | 1. Perimeter 60. 2. ½ × 60 × 5√3. 3. 150√3. | 150√3 ≈ 259.81 ft². | 519.62 → `area-no-half` |

### Lesson 5: Closing the Loop

| ID | Level | Type | Prompt | Answer | Accepted forms | Hints (1 → 3) | Solution | Traps (value → code → feedback) |
|---|---|---|---|---|---|---|---|---|
| `ie-sum-pent` | Beginner | number | The loop is a pentagon. Sum of its interior angles? | 540 | 540 | 1. Split it into triangles from one corner. 2. 5 − 2 = 3 triangles. 3. 3 × 180. | 540°. | 900 → `n-not-minus-2` → "From one corner you get n − 2 triangles." · 360 → `sum-360` → "360° is the turns' total, not the corners'." |
| `ie-sum-hex` | Beginner | number | Sum of a hexagon's interior angles? | 720 | 720 | 1. (n − 2) × 180. 2. 4 × 180. 3. 720. | 720°. | 1080 → `n-not-minus-2` |
| `ie-missing` | Intermediate | number | Four of the loop's corners are 100°, 120°, 95° and 110°. The fifth? | 115 | 115 | 1. They add to 540. 2. 100 + 120 + 95 + 110 = 425. 3. 540 − 425. | 115°. | 295 → `n-count-wrong` → "It's a pentagon: 540°, not 720°." |
| `ie-turns` | Intermediate | number | Four of the loop's turns are 80°, 60°, 85° and 70°. The fifth turn? | 65 | 65 | 1. Turns add to 360. 2. 80 + 60 + 85 + 70 = 295. 3. 360 − 295. | 65°. | 115 → `interior-for-exterior` → "That's the corner; the turn is 180 − 115." |
| `ie-turn-from-int` | Beginner | number | A corner of the loop is 95°. The turn there? | 85 | 85 | 1. Turn + corner = 180. 2. 180 − 95. 3. 85. | 85°. | 95 → `interior-for-exterior` |
| `ie-regular-ext` | Beginner | number | The STOP octagon's exterior angle? | 45 | 45 | 1. 360 ÷ n. 2. 360 ÷ 8. 3. 45. | 45°. | 135 → `exterior-for-interior` |
| `ie-find-n-ext` | Intermediate | number | A regular polygon's exterior angle is 24°. How many sides? | 15 | 15 | 1. n = 360 ÷ exterior. 2. 360 ÷ 24. 3. 15. | 15 sides. | 7.5 → `find-n-180` → "The turns make 360°, not 180°." |
| `ie-find-n-int` | Advanced | number | A regular polygon's interior angle is 140°. How many sides? | 9 | 9 | 1. Exterior = 180 − 140. 2. 40. 3. 360 ÷ 40. | 9 sides. | 2.57 → `find-n-interior` → "Find the exterior angle first: 180 − 140." |
| `ie-impossible` | Advanced | choice | Can a regular polygon have 130° interior angles? Options: no; yes. | no | — | 1. Exterior = 50. 2. 360 ÷ 50 = 7.2. 3. Sides come in whole numbers. | No: 7.2 sides is impossible. | yes → `not-whole-n` → "n must be a whole number." |
| `ie-algebra` | Advanced | fields | A six-corner loop's angles are x, x, x + 20, x + 20, x + 40 and x + 40 degrees. Find x and the largest angle. | x = 100, 140 | 100; 140 | 1. Hexagon: 720°. 2. 6x + 120 = 720. 3. x = 100. | 6x + 120 = 720 → x = 100; the largest is 140°. | x = 70 → `n-count-wrong` → "Six corners: use 720°, not 540°." |
| `ie-sum-n` | Advanced | number | A loop's interior angles add to 1440°. How many corners? | 10 | 10 | 1. (n − 2) × 180 = 1440. 2. n − 2 = 8. 3. n = 10. | 10. | 8 → `n-not-minus-2` → "1440 ÷ 180 = 8 is n − 2." |
| `kc-ie-1` | Beginner | number | Sum of a heptagon's interior angles? | 900 | 900 | 1. (7 − 2) × 180. 2. 5 × 180. 3. 900. | 900°. | 1260 → `n-not-minus-2` |
| `kc-ie-2` | Beginner | number | A regular dodecagon's exterior angle? | 30 | 30 | 1. Exterior = 360 ÷ n. 2. A dodecagon has 12 sides. 3. 360 ÷ 12. | 30°. | 150 → `exterior-for-interior` |
| `kc-ie-3` | Intermediate | number | Exterior angle 36°. How many sides? | 10 | 10 | 1. n = 360 ÷ exterior. 2. 360 ÷ 36. 3. 10. | 10. | 5 → `find-n-180` |

### Final certification (10 items; four rounds, same items with new numbers; A10 has every round's values)

| ID | Lesson | Skills | Level | Type | Prompt (round values in braces) | Answer | Traps |
|---|---|---|---|---|---|---|---|
| `f-classify` | 1 | `classify-quadrilaterals`, `quadrilateral-hierarchy` | Intermediate | choice (natural order) | A marker with corners {the round's four points}. Its most exact name? | {square / isosceles trapezoid / kite / rhombus} | a family above it → `name-general`; others → `name-wrong` |
| `f-trapezoid` | 1 | `trapezoids-kites` | Beginner | number | A guide sign's bases are {b₁} and {b₂} in. Midsegment? | {(b₁ + b₂)/2} | b₁ + b₂ → `midseg-sum` |
| `f-parallelogram` | 2 | `parallelogram-properties` | Beginner | number | A parallelogram has a {θ}° angle. A consecutive angle? | {180 − θ} | θ → `consecutive-equal` |
| `f-coordinate` | 2 | `coordinate-parallelograms`, `prove-parallelogram` | Intermediate | point | {A, B, C}. Find D so ABCD is a parallelogram (its diagonals then bisect each other). | {A + C − B} | B + C − A → `vertex-order` |
| `f-rectangle` | 3 | `rectangle-properties` | Beginner | number | A {w} × {h} in blank. Diagonal? | {√(w² + h²)} | w + h → `add-legs` |
| `f-rhombus` | 3 | `rhombus-properties` | Intermediate | number | A rhombus with diagonals {d₁} and {d₂}. Side? | {√((d₁/2)² + (d₂/2)²)} | √(d₁² + d₂²) → `full-diagonals` |
| `f-regular-angle` | 4 | `name-polygons`, `regular-angle-measures` | Intermediate | number | Each interior angle of a regular {name}? | {(n − 2) × 180 ÷ n} | 360 ÷ n → `exterior-for-interior` |
| `f-regular-area` | 4 | `regular-area` | Advanced | number | A regular {n}-gon, side {s}, apothem {a} (measured). Area? | {½ × n × s × a} | n × s × a → `area-no-half` |
| `f-interior-sum` | 5 | `interior-sum` | Intermediate | number | A {n}-corner loop with the other angles {list}. The missing angle? | {(n − 2) × 180 − sum} | n × 180 − sum → `n-not-minus-2` |
| `f-find-n` | 5 | `find-n`, `exterior-sum` | Intermediate | number | A regular polygon's exterior angle is {e}°. How many sides? | {360 ÷ e} | 180 ÷ e → `find-n-180` |

## A8. Misconceptions

| Code | Misconception | Where it shows up | Feedback that fixes it |
|---|---|---|---|
| `name-general` | Gives a true but less exact name | L1, final | "True, but there's a more exact name: check its sides and angles." |
| `name-wrong` | Names a family the shape doesn't belong to | L1, L3, L4, final | "Check the property that family needs: it fails here." |
| `trap-inclusive` | Treats a parallelogram as a trapezoid, or the reverse | L1 | "In this lab a trapezoid has exactly one pair of parallel sides." |
| `hierarchy-reversed` | Reverses the family tree ("every rectangle is a square") | L1 | "A shape inherits its parents' properties, not its children's." |
| `missed-one` | Leaves out a right option in a tick-all | L1, L2, L3 | "One more option is true." |
| `midseg-sum` | Adds the bases without halving | L1, final | "The midsegment is the average of the bases." |
| `midseg-one-base` | Halves only one base | L1 | "Average both bases." |
| `trap-angle-equal` | Makes angles along a leg equal | L1 | "Along a leg the angles add to 180°." |
| `diag-wrong-run` | Uses the whole base as a diagonal's run | L1 | "The far top corner is the overhang plus the top base across." |
| `kite-diag-split` | Assumes both kite diagonals are bisected | L1 | "Only the short diagonal is cut in half." |
| `area-no-half` | Forgets the ½ in a kite, rhombus, triangle or regular-polygon area | L1, L3, L4, final | "The shape is half the rectangle (or the triangles) you multiplied." |
| `base-angles-supplementary` | Sets an isosceles trapezoid's base angles supplementary | L1 | "Base angles are equal; angles along a leg are supplementary." |
| `opposite-consecutive` | Mixes up opposite and consecutive sides or angles | L2 | "Opposite: across the shape, equal. Consecutive: next to each other." |
| `consecutive-equal` | Sets consecutive angles equal | L2, final | "Consecutive angles of a parallelogram add to 180°." |
| `diag-full-half` | Gives a whole diagonal when half is asked | L2 | "The diagonals cross at their midpoints." |
| `prove-insufficient` | Accepts a condition that doesn't prove a parallelogram | L2 | (names the counterexample: isosceles trapezoid or kite) |
| `slope-rise-only` | Takes the rise as the slope | L2 | "Slope = rise ÷ run." |
| `midpoint-sum` | Adds coordinates without halving | L2 | "Average each coordinate." |
| `vertex-order` | Finds the wrong fourth corner (opposite the wrong vertex) | L2, final | "The new corner is opposite the middle one: first + third − middle." |
| `slant-height` | Uses a slanted side as the height | L2, L4 | "Height is measured at right angles to the base." |
| `add-legs` | Adds the sides instead of using Pythagoras | L3, final | "A diagonal is a hypotenuse: √(a² + b²)." |
| `half-diagonal` | Confuses a diagonal with half of it | L3 | "The diagonals bisect each other: the centre is halfway." |
| `rect-eyeball` | Trusts equal sides without checking the diagonals | L3 | "Equal opposite sides make a parallelogram; equal diagonals make it a rectangle." |
| `square-diag-double` | Thinks a square's diagonal is twice the side, or equal to it | L3 | "Diagonal = side × √2." |
| `side-for-diagonal` | Uses the side as the height of a square on its point | L3 | "On its point, a square stands one diagonal tall." |
| `full-diagonals` | Uses whole diagonals as the legs | L3, final | "Use half of each diagonal." |
| `bisect-forgot` | Forgets that a rhombus's diagonals bisect its corners | L3 | "The diagonal cuts the corner in half." |
| `rhombus-not-square` | Names a square only a rhombus or only a rectangle | L3, L4 | "A square is both." |
| `regular-equal-angles` | Calls a polygon regular with equal angles but unequal sides | L4 | "Regular needs equal sides *and* equal angles." |
| `sum-not-each` | Gives the angle sum for one angle | L4 | "Divide the sum by n." |
| `exterior-for-interior` | Gives the exterior (or central) angle for the interior one | L4, L5, final | "The corner angle is 180 minus the turn." |
| `interior-for-exterior` | Gives the interior angle for the turn | L5 | "The turn is 180 minus the corner." |
| `thirds` | Cuts the octagon's corners at thirds | L4 | "Thirds make unequal sides: the cut edge is x√2." |
| `apothem-width` | Uses the width as the apothem | L4 | "The apothem is from the centre: half the width." |
| `square-area` | Gives the uncut square's area | L4 | "Subtract the four corners." |
| `n-not-minus-2` | Uses n × 180 for the interior sum | L5, final | "From one corner you get n − 2 triangles." |
| `sum-360` | Uses 360° where 180° belongs, or the reverse | L2, L5 | "360° is the turns, not the corners." |
| `n-count-wrong` | Uses another polygon's sum | L5 | "Count the corners first." |
| `find-n-180` | Divides 180 by the exterior angle | L5, final | "A full trip turns 360°." |
| `find-n-interior` | Divides 360 by the interior angle | L5 | "Find the exterior angle first." |
| `not-whole-n` | Accepts a non-whole number of sides | L5 | "Sides come in whole numbers." |

## A9. Assessment and mastery

- **Final certification:** 10 questions, 2 per lesson, as listed in A7.
  - There are four rounds, A to D, each a different fictional set of signs with new numbers. A student who fails a round gets the next.
  - **Pass: 8 of 10** right on the first try, without the solution shown.
  - No final value repeats a lesson item of the same kind (checked in A10.1).
- **Skills in the final:** 14 of the 15. `square-properties` is practised and tracked in Lesson 3 only. Every square item in the bank is either the warning diamond itself or a "most exact name" item, which `f-classify` already covers.
- **Mastery:**
  - a lesson is complete when every guided, check and practice question in it is answered (badge)
  - the unit is complete when all five badges are earned and the final is passed (**Wayfinding Certified**)
  - like every Mathlete lab, it shows practice, first tries, hints and slips, and makes no mastery claim
- **The artifact: the Basin Loop sign schedule.** One printable page built from the student's saved work, with no recalculation:
  - a table of the signs: shape, most exact name, size, and the student's key measurement for each:
    - the octagon's side and area (`rp-side`, `rp-area`)
    - the diamond's diagonal and top height (`rr-diamond-diag`, `rr-diamond-height`)
    - the plaque's diagonal (`rr-plaque-diag`)
    - the trapezoid's midsegment (`qp-trap-midsegment`)
  - the slash marker's corners with the student's proof (`pg-coord-slope`, `pg-coord-midpoint`, `pg-coord-fourth`)
  - the loop's corners and turns, summing to 540° and 360°
  - the student's written answer to `qp-why`
  
  It carries disclaimers 1 to 4.

## A10. Answer keys (verified)

Every value below was computed by the script in A10.1, run on 2026-12-04, using:
- the lesson kit's exact fractions (`learning-lab/lesson-kit/frac.js`)
- exact roots (`sqrtExact` and `surdText` from `learning-lab/lesson-kit/triangles.js`)
- the polygon facts written out independently in the script

```
node wayfinder-keys.mjs "$PWD"      # run from the repository root; exit 0
Checks: all passed. The script checks:
- the model
- the octagon's area both ways
- every quadrilateral named exactly from its coordinates
- every equation lands on a whole-number x
- no trap equals its answer
- every final round's values are whole or clean
- each given apothem is right to the hundredth
- no final value repeats a lesson item of the same kind
- 352 practice combinations clean
```

**The model:**
- **Octagon:** x = 18 − 9√2 ≈ 5.27; s = 18√2 − 18 ≈ 7.46; P ≈ 59.65; apothem 9; area 648√2 − 648 ≈ 268.41 (by ½Pa and by 324 − 2x²); angles 135 and 45; sum 1080.
- **YIELD:** height 9√3 ≈ 15.59; area 81√3 ≈ 140.30.
- **Diamond:** diagonal 18√2 ≈ 25.46; area 324; top 4 + 1.5√2 ≈ 6.12 ft.
- **Plaque:** 6√13 ≈ 21.63.
- **Isosceles trapezoid:** legs 6√2 ≈ 8.49; diagonals 6√17 ≈ 24.74; midsegment 24; area 144. The right trapezoid's area is 162.
- **Map board:** diagonal 60.
- **Kite:** sides 5 and √34; LM 3, TM 4, MB 5; area 27.
- **Slash:** sides 6 and 4√2; diagonals 2√29 ≈ 10.77 and 2√5 ≈ 4.47, both with midpoint (5, 2); area 24.
- **Rhombus:** side 10; area 96.
- **Loop:** corners 540; turns 360.
- **Hexagon:** 54√3 ≈ 93.53 ft².

**Lesson answers and traps:** printed by the script ("Lesson items", below). The A7 tables match it item for item. Items without a number (the names, tick-alls and yes/no choices) are checked in the script by `quadName` from coordinates, or by the stated condition: for example, 360/50 isn't whole for `ie-impossible`.

**The final, rounds A–D:**

| Item | A | B | C | D |
|---|---|---|---|---|
| `f-classify` | (0,0), (4,0), (4,4), (0,4): square | (0,0), (10,0), (7,4), (3,4): isosceles trapezoid | (0,6), (2,4), (0,0), (−2,4): kite | (0,0), (10,0), (16,8), (6,8): rhombus |
| `f-trapezoid` | 32, 20 → 26 (trap 52) | 22, 14 → 18 (trap 36) | 36, 24 → 30 (trap 60) | 26, 14 → 20 (trap 40) |
| `f-parallelogram` | 65 → 115 (trap 65) | 80 → 100 (trap 80) | 58 → 122 (trap 58) | 104 → 76 (trap 104) |
| `f-coordinate` | (0,0), (5,0), (8,3) → (3, 3) (trap (13, 3)) | (2,1), (6,1), (9,5) → (5, 5) (trap (13, 5)) | (−2,1), (3,1), (5,5) → (0, 5) (trap (10, 5)) | (0,0), (4,−1), (6,3) → (2, 4) (trap (10, 2)) |
| `f-rectangle` | 24 × 32 → 40 (trap 56) | 16 × 30 → 34 (trap 46) | 12 × 35 → 37 (trap 47) | 20 × 21 → 29 (trap 41) |
| `f-rhombus` | 18, 80 → 41 (trap 82) | 30, 72 → 39 (trap 78) | 30, 16 → 17 (trap 34) | 14, 48 → 25 (trap 50) |
| `f-regular-angle` | nonagon → 140 (trap 40) | pentagon → 108 (trap 72) | decagon → 144 (trap 36) | dodecagon → 150 (trap 30) |
| `f-regular-area` | n 5, s 10, a 6.88 → 172 (trap 344) | n 6, s 8, a 6.93 → 166.32 (trap 332.64) | n 8, s 5, a 6.04 → 120.8 (trap 241.6) | n 10, s 4, a 6.16 → 123.2 (trap 246.4) |
| `f-interior-sum` | 5 corners: 105, 115, 90, 120 → 110 (trap 470) | 6: 120, 130, 110, 125, 115 → 120 (trap 480) | 4: 85, 95, 100 → 80 (trap 440) | 7: 130, 125, 140, 120, 135, 128 → 122 (trap 482) |
| `f-find-n` | 72 → 5 (trap 2.5) | 18 → 20 (trap 10) | 60 → 6 (trap 3) | 20 → 18 (trap 9) |

**f-classify's right answer** sits at different positions in the natural order across the four rounds (square 4th, isosceles trapezoid 6th, kite 7th, rhombus 3rd).

**Practice ranges** (A6 item 9), each checked over every combination:
- **Trapezoid midsegments:** bottom bases 10–40 even, tops from 6 up to 2 less than the bottom, even. The midsegment is always whole.
- **Trapezoid and parallelogram angles:** trapezoid base angles 40–85; parallelogram angles 30–150 in steps of 5, without 90. The consecutive angle is never equal to the given one.
- **Parallelograms on the grid:** 125 corner sets, P(0–4, 0), Q(5–9, 0), R(q + 3, 2–6). Each is a parallelogram, and the wrong-order corner always differs.
- **Rectangles and rhombuses:** the triples 3-4-5, 5-12-13, 8-15-17 and 7-24-25, times 1 to 3.
- **Regular polygons:** n of 5, 6, 8, 9, 10 and 12 give whole interior angles.
- **The apothem table** (n, side, given apothem): (5, 10, 6.88), (6, 8, 6.93), (8, 5, 6.04), (10, 4, 6.16), (6, 6, 5.20), (8, 10, 12.07), (12, 4, 7.46), (5, 6, 4.13), (9, 6, 8.24), (6, 10, 8.66). Each apothem equals s ÷ (2 tan(180°/n)) to within 0.005; this check is in the script only, never in the lab.
- **Exterior angles:** 24, 30, 36, 40, 45, 60 and 72 give whole n.
- **Loops:** 4 to 9 corners.
- **The classification list** (12 coordinate quadrilaterals for Lesson 1's practice) is the implementer's to choose. It must include at least one of each name, each checked by the kit's `quadName` in the tests (B7).

**Corrections to the research numbers:** none of the brief's verified facts changed. Three of its *suggested classroom numbers* were changed, and A1 and A3 allow both:
- **The isosceles trapezoid:** bases 30 and 18 with a 6 in height, not 24 and 18 with 12. This gives 45° base angles and 6√2 legs, where the brief's numbers would need trigonometry.
- **The right trapezoid:** 30 and 24 with a 6 in height (the brief gave no numbers).
- **The hexagon:** it's used for area (the kiosk roof), not for find-n. Find-n uses exterior angles instead.

All other proposed numbers are used as given:
- the octagon at 18 in across the flats, side 7.46, apothem 9, area 268.4
- the 18 in diamond (18√2 diagonal, 324 area)
- the 18 × 12 plaque (6√13)
- the 48 × 36 board (60)
- the pentagon loop (540)
- the posts (2 ft from the path, 4 ft up)

### A10.1 The script

`wayfinder-keys.mjs`, run from the repository root with `node wayfinder-keys.mjs "$PWD"`:

```js
// Answer keys for the Wayfinder spec (geometry-u4-quadrilaterals-and-polygons).
// Run from the repository root: node wayfinder-keys.mjs "$PWD"
// Every number in spec A5, A7, A9 and A10 is computed here with the kit's exact fractions and roots.
const root = process.argv[2] || process.cwd();
const { Frac } = await import(root + '/learning-lab/lesson-kit/frac.js');
const { sqrtExact, surdText } = await import(root + '/learning-lab/lesson-kit/triangles.js');
const q = (x, d) => (d !== undefined ? new Frac(x, d) : x instanceof Frac ? x : Frac.of(x));
let fails = 0, checks = 0;
const ok = (c, m) => { checks++; if (!c) { fails++; console.log('FAIL', m); } };
const r2 = v => Math.round(Number(v) * 100) / 100;
const sq = x => q(x).mul(q(x));
const hyp = (a, b) => sqrtExact(sq(a).add(sq(b)));
const rows = [];
const item = (id, answer, traps = {}) => {
  const a = typeof answer === 'object' && answer && 'rad' in answer ? answer.value : Number(answer);
  for (const [code, t] of Object.entries(traps)) {
    const tv = typeof t === 'object' && t && 'rad' in t ? t.value : Number(t);
    ok(!Number.isFinite(a) || !Number.isFinite(tv) || Math.abs(a - tv) > 0.02, `${id}: trap ${code} (${tv}) equals the answer (${a})`);
  }
  const show = v => (typeof v === 'object' && v && 'rad' in v ? `${surdText(v)} ≈ ${r2(v.value)}` : v instanceof Frac ? (v.d === 1 ? String(v.n) : `${v} = ${r2(v)}`) : String(v));
  rows.push([id, show(answer), Object.entries(traps).map(([c, t]) => `${c}=${show(t)}`).join(', ')]);
};

// ---- polygon facts (the proposed kit module, written out here independently) ----
const interiorSum = n => (n - 2) * 180;
const regInterior = n => q(interiorSum(n)).div(n);
const regExterior = n => q(360).div(n);
const nFromExterior = e => { const n = q(360).div(q(e)); return n.d === 1 && n.n >= 3 ? n.n : null; };
const mid = (A, B) => [q(A[0]).add(q(B[0])).div(2), q(A[1]).add(q(B[1])).div(2)];
const slope = (A, B) => { const run = q(B[0]).sub(q(A[0])); return run.zero ? null : q(B[1]).sub(q(A[1])).div(run); };
const d2 = (A, B) => sq(q(B[0]).sub(q(A[0]))).add(sq(q(B[1]).sub(q(A[1]))));
const same = (a, b) => (a === null || b === null ? a === b : a.eq(b));
const eqPt = (A, B) => q(A[0]).eq(q(B[0])) && q(A[1]).eq(q(B[1]));
// Quadrilateral ABCD (in order) from its vertices, exactly: the most specific name (trapezoid = exactly one pair of parallel sides).
function quadName(P) {
  const [A, B, C, D] = P, s = [d2(A, B), d2(B, C), d2(C, D), d2(D, A)];
  const par1 = same(slope(A, B), slope(D, C)), par2 = same(slope(B, C), slope(A, D));
  const right = (X, Y, Z) => q(X[0]).sub(q(Y[0])).mul(q(Z[0]).sub(q(Y[0]))).add(q(X[1]).sub(q(Y[1])).mul(q(Z[1]).sub(q(Y[1])))).zero;
  if (par1 && par2) {
    const allEq = s.every(v => v.eq(s[0])), rt = right(D, A, B);
    return allEq && rt ? 'square' : allEq ? 'rhombus' : rt ? 'rectangle' : 'parallelogram';
  }
  if (par1 || par2) { const legsEq = par1 ? s[1].eq(s[3]) : s[0].eq(s[2]); return legsEq ? 'isosceles trapezoid' : 'trapezoid'; }
  if ((s[0].eq(s[1]) && s[2].eq(s[3])) || (s[1].eq(s[2]) && s[3].eq(s[0]))) return 'kite';
  return 'quadrilateral';
}
const fourth = (P, Q, R) => [q(P[0]).add(q(R[0])).sub(q(Q[0])), q(P[1]).add(q(R[1])).sub(q(Q[1]))];   // S opposite Q in PQRS

// ============================================================ THE MODEL (A5)
// STOP octagon: regular, 18 in across the flats (A1, F3). Cut an 18 in square's corners: legs x, hypotenuse s = x√2, 2x + s = 18.
const W = 18;
const x = 9 * (2 - Math.SQRT2), s = 18 * (Math.SQRT2 - 1);             // exact: x = 18 − 9√2, s = 18√2 − 18
ok(Math.abs(2 * x + s - W) < 1e-12 && Math.abs(x * Math.SQRT2 - s) < 1e-12, 'octagon: 2x + s = 18 and s = x√2');
const octP = 8 * s, octA = 0.5 * octP * (W / 2), octSub = W * W - 4 * 0.5 * x * x;
ok(Math.abs(octA - octSub) < 1e-9 && Math.abs(octA - (648 * Math.SQRT2 - 648)) < 1e-9, 'octagon area: ½Pa = square − 4 corners = 648√2 − 648');
ok(regInterior(8).eq(135) && regExterior(8).eq(45) && interiorSum(8) === 1080, 'octagon angles 135, 45, sum 1080');
// YIELD: equilateral, 18 in (F3)
const yH = sqrtExact(q(243)), yA = sqrtExact(q(81 * 81 * 3));            // 9√3, 81√3
ok(yH.coef.eq(9) && yH.rad === 3 && yA.coef.eq(81) && yA.rad === 3, 'yield height 9√3, area 81√3');
// Warning diamond: an 18 in square (F3, F4)
const dDiag = hyp(18, 18);
ok(dDiag.coef.eq(18) && dDiag.rad === 2, 'diamond diagonal 18√2');
ok(sq(18).eq(324) && Math.abs(dDiag.value ** 2 / 2 - 324) < 1e-9, 'diamond area 324 = d²/2');
const diamondTop = 4 + dDiag.value / 12;                                  // sign bottom 4 ft (F7), on its point
// Trail Crossing plaque 18 × 12 (F3)
const pDiag = hyp(18, 12);
ok(pDiag.coef.eq(6) && pDiag.rad === 13, 'plaque diagonal 6√13');
// Recreation trapezoids (A3, classroom): isosceles 30/18, height 6; right-angled 30/24, height 6
const isoLeg = hyp(6, 6), isoDiag = hyp(24, 6);
ok(isoLeg.coef.eq(6) && isoLeg.rad === 2 && isoDiag.coef.eq(6) && isoDiag.rad === 17, 'isosceles trapezoid legs 6√2, diagonals 6√17');
ok(quadName([[0, 0], [30, 0], [24, 6], [6, 6]]) === 'isosceles trapezoid' && quadName([[0, 0], [30, 0], [24, 6], [0, 6]]) === 'trapezoid', 'trapezoids classify');
ok(hyp(6, 6).rad === 2, 'right trapezoid slanted leg 6√2');
// Map board 48 × 36
ok(hyp(48, 36).coef.eq(60) && hyp(48, 36).rad === 1, 'board diagonal 60');
// Arrow marker: kite T(0,9) R(3,5) B(0,0) L(−3,5)
const K = { T: [0, 9], R: [3, 5], B: [0, 0], L: [-3, 5] };
ok(quadName([K.T, K.R, K.B, K.L]) === 'kite' && d2(K.T, K.R).eq(25) && d2(K.R, K.B).eq(34), 'kite sides 5, 5, √34, √34');
ok(eqPt(mid(K.L, K.R), [0, 5]) && !eqPt(mid(K.T, K.B), [0, 5]), 'TB bisects LR at M(0,5); LR does not bisect TB');
// Slash marker: parallelogram P(0,0) Q(6,0) R(10,4) S(4,4)
const S = { P: [0, 0], Q: [6, 0], R: [10, 4], S: [4, 4] };
ok(quadName([S.P, S.Q, S.R, S.S]) === 'parallelogram', 'slash is a parallelogram (not a rectangle or rhombus)');
ok(eqPt(fourth(S.P, S.Q, S.R), S.S), 'S = P + R − Q');
ok(eqPt(mid(S.P, S.R), [5, 2]) && eqPt(mid(S.Q, S.S), [5, 2]), 'diagonals bisect each other at (5, 2)');
ok(slope(S.Q, S.R).eq(1) && slope(S.P, S.S).eq(1) && slope(S.P, S.Q).eq(0), 'slopes 1, 1, 0');
const prD = sqrtExact(d2(S.P, S.R)), qsD = sqrtExact(d2(S.Q, S.S));
ok(prD.coef.eq(2) && prD.rad === 29 && qsD.coef.eq(2) && qsD.rad === 5, 'diagonals 2√29 and 2√5');
// the draft with S at (4, 5): not a parallelogram
ok(quadName([S.P, S.Q, S.R, [4, 5]]) !== 'parallelogram' && !same(slope(S.Q, S.R), slope(S.P, [4, 5])), 'draft S(4,5) fails');
// Rhombus marker: diagonals 16 and 12
const rhSide = hyp(8, 6);
ok(rhSide.coef.eq(10) && quadName([[0, 8], [6, 0], [0, -8], [-6, 0]]) === 'rhombus', 'rhombus marker side 10');
// Loop route (pentagon) and kiosk (regular hexagon, side 6 ft)
const loop = [100, 120, 95, 110, 115], turns = loop.map(a => 180 - a);
ok(loop.reduce((s, v) => s + v) === 540 && turns.reduce((s, v) => s + v) === 360 && turns.join() === '80,60,85,70,65', 'loop: interior 540, turns 360');
const hexA = sqrtExact(q(54 * 54 * 3));                                    // 54√3
ok(hexA.coef.eq(54) && hexA.rad === 3 && regInterior(6).eq(120), 'kiosk hexagon: area 54√3, interior 120');

// ============================================================ LESSON ANSWERS (A7)
// L1
item('qp-diamond-name', 'square'); item('qp-plaque-name', 'rectangle'); item('qp-trap-name', 'isosceles trapezoid'); item('qp-kite-name', 'kite');
ok(quadName([[0, 9], [9, 18], [18, 9], [9, 0]]) === 'square', 'the diamond (one diagonal vertical) is a square');
ok(quadName([[0, 0], [18, 0], [18, 12], [0, 12]]) === 'rectangle', 'the plaque is a rectangle');
item('qp-trap-midsegment', q(30 + 18).div(2), { 'midseg-sum': 48, 'midseg-one-base': 15 });
item('qp-trap-angles', '135, 135', {}); ok(180 - 45 === 135, 'top angles 135');
item('qp-trap-diagonal', isoDiag, { 'diag-wrong-run': hyp(30, 6) });
item('qp-kite-diagonals', 'LM = 3, TM = 4', {}); ok(d2(K.L, [0, 5]).eq(9) && d2(K.T, [0, 5]).eq(16), 'LM 3, TM 4');
item('qp-kite-area', q(9 * 6).div(2), { 'area-no-half': 54 });
{ const xx = (27 + 9) / 2; item('qp-algebra-iso', `x = ${xx}, base angle ${3 * xx + 9}`, {}); ok(3 * xx + 9 === 5 * xx - 27 && xx === 18, 'iso trapezoid x = 18, 63°'); ok((180 + 27 - 9) / 8 !== xx, 'trap x 24.75 differs'); }
item('kc-qp-3', q(20 + 12).div(2), { 'midseg-sum': 32, 'midseg-one-base': 10 });
// L2
item('pg-props-sides', '6, 4√2 ≈ 5.66'); ok(d2(S.R, S.S).eq(36) && d2(S.S, S.P).eq(32), 'RS 6, SP √32 = 4√2');
item('pg-props-angles', '135, 45');
item('pg-diagonals', `PM = √29 ≈ ${r2(Math.sqrt(29))}, QM = √5 ≈ ${r2(Math.sqrt(5))}`);
{ ok((360 - 20) / 5 === 68 && 68 !== 32, 'pg-algebra-angles trap x 68 (sum 360) differs'); } { const xx = (180 - 20) / 5; item('pg-algebra-angles', `x = ${xx}, angles ${3 * xx + 15} and ${2 * xx + 5}`, {}); ok(xx === 32 && 3 * xx + 15 === 111 && 2 * xx + 5 === 69, 'x 32: 111, 69'); }
{ const xx = 4; item('pg-algebra-sides', `x = ${xx}, side ${2 * xx + 3}`); ok(2 * xx + 3 === 5 * xx - 9, '2x + 3 = 5x − 9 at 4'); }
item('pg-coord-slope', slope(S.Q, S.R), { 'slope-rise-only': 4 });
item('pg-coord-midpoint', '(5, 2)');
item('pg-coord-fourth', '(4, 4)', {}); ok(!eqPt(fourth(S.Q, S.P, S.R), S.S), 'trap Q + R − P = (16, 4) differs');
item('pg-coord-check', 'no');
item('pg-area', 6 * 4, { 'slant-height': 6 * 4 * Math.SQRT2 });
item('kc-pg-1', 180 - 70, { 'consecutive-equal': 70 });
item('kc-pg-2', '(3, 4)'); ok(eqPt(fourth([1, 1], [5, 1], [7, 4]), [3, 4]) && !eqPt(fourth([5, 1], [1, 1], [7, 4]), [3, 4]), 'kc-pg-2 D (3, 4), trap (11, 4)');
// L3
item('rr-plaque-diag', pDiag, { 'add-legs': 30 });
item('rr-board-diag', 60, { 'add-legs': 84 });
item('rr-rect-half', 30, { 'half-diagonal': 60 });
{ const xx = 9; item('rr-rect-algebra', `x = ${xx}, diagonal ${2 * xx + 4}`); ok(2 * xx + 4 === 3 * xx - 5, 'rect diagonals x 9 → 22'); }
item('rr-diamond-diag', dDiag, { 'square-diag-double': 36 });
item('rr-diamond-height', diamondTop, { 'side-for-diagonal': 4 + 18 / 12 });
item('rr-rhombus-side', rhSide, { 'full-diagonals': hyp(16, 12) });
item('rr-rhombus-area', q(16 * 12).div(2), { 'area-no-half': 192 });
item('rr-rhombus-angle', 120 / 2, { 'bisect-forgot': 120 });
item('kc-rr-1', hyp(9, 12), { 'add-legs': 21 }); item('kc-rr-2', hyp(5, 12), { 'full-diagonals': hyp(10, 24) });
// L4
item('rp-interior', regInterior(8), { 'sum-not-each': 1080, 'exterior-for-interior': 45 });
item('rp-central', q(360).div(8), { 'exterior-for-interior': 135 });
item('rp-corner', x, { thirds: 6 }); item('rp-side', s, { thirds: 6 });
item('rp-apothem', 9, { 'apothem-width': 18 });
item('rp-area', octA, { 'area-no-half': 2 * octA, 'square-area': 324 });
item('rp-area-check', octSub, { 'area-no-half': W * W - 4 * x * x });
item('rp-yield-area', yA, { 'slant-height': 162 });
item('rp-hex-area', hexA, { 'area-no-half': 2 * hexA.value });
item('kc-rp-1', regInterior(6), { 'exterior-for-interior': 60 }); item('kc-rp-2', regInterior(20), { 'exterior-for-interior': 18 });
item('kc-rp-3', sqrtExact(q(150 * 150 * 3)), { 'area-no-half': 2 * 150 * Math.sqrt(3) });
ok(Math.abs(0.5 * 6 * 10 * 5 * Math.sqrt(3) - 150 * Math.sqrt(3)) < 1e-9, 'hexagon side 10, apothem 5√3 → 150√3');
// L5
item('ie-sum-pent', interiorSum(5), { 'n-not-minus-2': 900, 'sum-360': 360 });
item('ie-sum-hex', interiorSum(6), { 'n-not-minus-2': 1080 });
item('ie-missing', 540 - (100 + 120 + 95 + 110), { 'n-count-wrong': 720 - 425 });
item('ie-turns', 360 - (80 + 60 + 85 + 70), { 'interior-for-exterior': 115 });
item('ie-turn-from-int', 180 - 95, { 'interior-for-exterior': 95 });
item('ie-regular-ext', regExterior(8), { 'exterior-for-interior': 135 });
item('ie-find-n-ext', nFromExterior(24), { 'find-n-180': 180 / 24 });
item('ie-find-n-int', nFromExterior(180 - 140), { 'find-n-interior': r2(360 / 140) });
item('ie-impossible', 'no'); ok(nFromExterior(50) === null, '130° interior: 360/50 = 7.2, not whole');
{ const xx = (720 - 120) / 6; item('ie-algebra', `x = ${xx}, largest ${xx + 40}`, {}); ok(xx === 100 && 6 * xx + 120 === 720, 'hexagon loop x = 100'); ok((540 - 120) / 6 === 70, 'trap x 70 (pentagon sum)'); }
item('ie-sum-n', 1440 / 180 + 2, { 'n-not-minus-2': 1440 / 180 });
item('kc-ie-1', interiorSum(7), { 'n-not-minus-2': 1260 }); item('kc-ie-2', regExterior(12), { 'exterior-for-interior': 150 }); item('kc-ie-3', nFromExterior(36), { 'find-n-180': 5 });

// ============================================================ THE FINAL (A9): rounds A–D
const ROUNDS = {
  A: { cls: 'square', trap: [32, 20], par: 65, quad: [[0, 0], [5, 0], [8, 3]], rect: [24, 32], rh: [18, 80], reg: ['nonagon', 9], area: [5, 10, 6.88], loop: [5, [105, 115, 90, 120]], ext: 72 },
  B: { cls: 'isosceles trapezoid', trap: [22, 14], par: 80, quad: [[2, 1], [6, 1], [9, 5]], rect: [16, 30], rh: [30, 72], reg: ['pentagon', 5], area: [6, 8, 6.93], loop: [6, [120, 130, 110, 125, 115]], ext: 18 },
  C: { cls: 'kite', trap: [36, 24], par: 58, quad: [[-2, 1], [3, 1], [5, 5]], rect: [12, 35], rh: [30, 16], reg: ['decagon', 10], area: [8, 5, 6.04], loop: [4, [85, 95, 100]], ext: 60 },
  D: { cls: 'rhombus', trap: [26, 14], par: 104, quad: [[0, 0], [4, -1], [6, 3]], rect: [20, 21], rh: [14, 48], reg: ['dodecagon', 12], area: [10, 4, 6.16], loop: [7, [130, 125, 140, 120, 135, 128]], ext: 20 }
};
const CLS_SHAPES = { square: [[0, 0], [4, 0], [4, 4], [0, 4]], 'isosceles trapezoid': [[0, 0], [10, 0], [7, 4], [3, 4]], kite: [[0, 6], [2, 4], [0, 0], [-2, 4]], rhombus: [[0, 0], [10, 0], [16, 8], [6, 8]] };
const finalRows = [];
for (const [id, R] of Object.entries(ROUNDS)) {
  ok(quadName(CLS_SHAPES[R.cls]) === R.cls, `round ${id}: f-classify example is a ${R.cls}`);
  const mids = q(R.trap[0] + R.trap[1]).div(2);
  const cons = 180 - R.par;
  const D = fourth(R.quad[0], R.quad[1], R.quad[2]), Dt = fourth(R.quad[1], R.quad[0], R.quad[2]);
  ok(quadName([R.quad[0], R.quad[1], R.quad[2], D]) !== 'quadrilateral' && !eqPt(D, Dt), `round ${id}: fourth vertex`);
  const rd = hyp(...R.rect), rs = hyp(R.rh[0] / 2, R.rh[1] / 2), rsT = hyp(...R.rh);
  ok(rd.rad === 1 && rs.rad === 1, `round ${id}: whole diagonals and sides`);
  const ri = regInterior(R.reg[1]), re = regExterior(R.reg[1]);
  ok(ri.d === 1, `round ${id}: whole interior angle`);
  const [an, as, aa] = R.area, ar = q(an).mul(q(as)).mul(q(aa)).div(2);
  // the apothem is a given measurement, correct to the hundredth: s / (2 tan(180/n))
  ok(Math.abs(as / (2 * Math.tan(Math.PI / an)) - aa) < 0.005, `round ${id}: apothem ${aa} is right to 2 dp`);
  const [ln, la] = R.loop, missing = interiorSum(ln) - la.reduce((s, v) => s + v);
  ok(missing > 0 && missing < 180, `round ${id}: missing angle ${missing} is a convex angle`);
  const n = nFromExterior(R.ext);
  ok(n !== null, `round ${id}: n whole`);
  const traps = { 'midseg-sum': R.trap[0] + R.trap[1], 'consecutive-equal': R.par, 'add-legs': R.rect[0] + R.rect[1], 'full-diagonals': rsT.value, 'exterior-for-interior': Number(re), 'area-no-half': Number(ar) * 2, 'n-not-minus-2': ln * 180 - la.reduce((s, v) => s + v), 'find-n-180': 180 / R.ext };
  const ans = { 'midseg-sum': Number(mids), 'consecutive-equal': cons, 'add-legs': rd.value, 'full-diagonals': rs.value, 'exterior-for-interior': Number(ri), 'area-no-half': Number(ar), 'n-not-minus-2': missing, 'find-n-180': n };
  for (const k of Object.keys(traps)) ok(Math.abs(traps[k] - ans[k]) > 0.02, `round ${id}: trap ${k} equals answer`);
  ok(R.par !== 90 && R.trap[0] > R.trap[1], `round ${id}: angle not 90, bottom base longer`);
  finalRows.push([id, R.cls, `${R.trap.join(', ')} → ${mids} (trap ${traps['midseg-sum']})`, `${R.par} → ${cons} (trap ${R.par})`, `D = (${D.map(String).join(', ')}) (trap (${Dt.map(String).join(', ')}))`,
    `${R.rect.join(' × ')} → ${surdText(rd)} (trap ${traps['add-legs']})`, `${R.rh.join(', ')} → ${surdText(rs)} (trap ${surdText(rsT)})`, `${R.reg[0]} → ${ri} (trap ${re})`, `n ${an}, s ${as}, a ${aa} → ${ar} (trap ${Number(ar) * 2})`,
    `n ${ln}: ${la.join(', ')} → ${missing} (trap ${traps['n-not-minus-2']})`, `ext ${R.ext} → ${n} (trap ${r2(traps['find-n-180'])})`]);
}
// no final value repeats a lesson item of the same kind (lesson values from A7)
const LESSON = { trap: [24, 16], par: [45, 135, 69, 111, 110], fourth: ["4,4", "3,4"], rect: [60, 15, 22, 30], rh: [10, 13], reg: [135, 120, 162], loopMissing: [115], n: [15, 9, 10, 8] };
for (const [id, R] of Object.entries(ROUNDS)) {
  const D = fourth(R.quad[0], R.quad[1], R.quad[2]).map(String).join(",");
  ok(!LESSON.trap.includes(Number(q(R.trap[0] + R.trap[1]).div(2))), `round ${id}: midsegment repeats a lesson`);
  ok(!LESSON.par.includes(180 - R.par), `round ${id}: consecutive angle repeats a lesson`);
  ok(!LESSON.fourth.includes(D), `round ${id}: fourth vertex repeats a lesson`);
  ok(!LESSON.rect.includes(hyp(...R.rect).value), `round ${id}: rectangle diagonal repeats a lesson`);
  ok(!LESSON.rh.includes(hyp(R.rh[0] / 2, R.rh[1] / 2).value), `round ${id}: rhombus side repeats a lesson`);
  ok(!LESSON.reg.includes(Number(regInterior(R.reg[1]))), `round ${id}: regular angle repeats a lesson`);
  ok(!LESSON.n.includes(nFromExterior(R.ext)), `round ${id}: n repeats a lesson`);
}
// final choice items: the right answer's position varies (natural order of the classification list)
const NATURAL = ['parallelogram', 'rectangle', 'rhombus', 'square', 'trapezoid', 'isosceles trapezoid', 'kite'];
ok(new Set(Object.values(ROUNDS).map(R => NATURAL.indexOf(R.cls))).size > 1, 'f-classify right answer moves between rounds');

// ============================================================ PRACTICE GENERATOR RANGES (A6 item 9)
let combos = 0;
for (let b = 10; b <= 40; b += 2) for (let t = 6; t < b; t += 2) { combos++; ok(q(b + t).div(2).d === 1 && b + t !== (b + t) / 2, 'trapezoid midsegment whole'); }
for (let a = 30; a <= 150; a += 5) { if (a === 90) continue; combos++; ok(180 - a !== a, 'consecutive trap differs'); }
for (let ang = 40; ang <= 85; ang += 5) { combos++; ok(180 - ang !== ang, 'trapezoid top angle trap differs'); }
for (let px = 0; px <= 4; px++) for (let qx = 5; qx <= 9; qx++) for (let ry = 2; ry <= 6; ry++) { combos++; const P = [px, 0], Q = [qx, 0], R = [qx + 3, ry]; const D = fourth(P, Q, R); ok(quadName([P, Q, R, D]) !== 'quadrilateral' && !eqPt(D, fourth(Q, P, R)), 'random parallelogram'); }
const TRIPLES = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25]];
for (const [a, b, c] of TRIPLES) for (let k = 1; k <= 3; k++) { combos++; ok(hyp(a * k, b * k).coef.eq(c * k) && a * k + b * k !== c * k, `rect ${a}-${b}-${c} × ${k}`); ok(hyp(a * k, b * k).value !== hyp(2 * a * k, 2 * b * k).value, 'rhombus trap differs'); }
for (const n of [5, 6, 8, 9, 10, 12]) { combos++; ok(regInterior(n).d === 1 && !regInterior(n).eq(regExterior(n)), `regular ${n}`); }
const APOTHEMS = [[5, 10, 6.88], [6, 8, 6.93], [8, 5, 6.04], [10, 4, 6.16], [6, 6, 5.2], [8, 10, 12.07], [12, 4, 7.46], [5, 6, 4.13], [9, 6, 8.24], [6, 10, 8.66]];
for (const [n, s2, a] of APOTHEMS) { combos++; ok(Math.abs(s2 / (2 * Math.tan(Math.PI / n)) - a) < 0.005, `apothem table ${n}, ${s2}: ${a}`); }
for (const e of [24, 30, 36, 40, 45, 60, 72]) { combos++; ok(nFromExterior(e) !== null && nFromExterior(e) !== 180 / e, `exterior ${e}`); }
for (let n = 4; n <= 9; n++) { combos++; ok(interiorSum(n) !== n * 180 && interiorSum(n) !== 360 || n === 4, `loop n ${n}`); }

// ============================================================ OUTPUT
console.log('Model:');
console.log(`  octagon: x = 18 − 9√2 ≈ ${r2(x)}, s = 18√2 − 18 ≈ ${r2(s)}, P ≈ ${r2(octP)}, apothem 9, area = 648√2 − 648 ≈ ${r2(octA)} in²; 135/45, sum 1080`);
console.log(`  yield: height 9√3 ≈ ${r2(yH.value)}, area 81√3 ≈ ${r2(yA.value)} in²`);
console.log(`  diamond: diagonal 18√2 ≈ ${r2(dDiag.value)} in, area 324, top on a 4 ft mount ≈ ${r2(diamondTop)} ft`);
console.log(`  plaque: diagonal 6√13 ≈ ${r2(pDiag.value)}; trapezoid legs 6√2 ≈ ${r2(isoLeg.value)}, diagonals 6√17 ≈ ${r2(isoDiag.value)}, midsegment 24, area 144; right version area 162`);
console.log(`  slash: diagonals 2√29 ≈ ${r2(prD.value)}, 2√5 ≈ ${r2(qsD.value)}; kite area 27; rhombus side 10, area 96; hexagon 54√3 ≈ ${r2(hexA.value)} ft²`);
console.log('\nLesson items:'); for (const [id, a, t] of rows) console.log(`  ${id.padEnd(20)} ${a.padEnd(34)} ${t}`);
console.log('\nFinal rounds:'); for (const r of finalRows) console.log('  ' + r.join(' | '));
console.log(`\nPractice combinations checked: ${combos}; checks: ${checks}`);
console.log(fails ? `\n${fails} FAILED` : '\nChecks: all passed');
process.exit(fails ? 1 : 0);
```

Its output (2026-12-04):

```
Model:
  octagon: x = 18 − 9√2 ≈ 5.27, s = 18√2 − 18 ≈ 7.46, P ≈ 59.65, apothem 9, area = 648√2 − 648 ≈ 268.41 in²; 135/45, sum 1080
  yield: height 9√3 ≈ 15.59, area 81√3 ≈ 140.3 in²
  diamond: diagonal 18√2 ≈ 25.46 in, area 324, top on a 4 ft mount ≈ 6.12 ft
  plaque: diagonal 6√13 ≈ 21.63; trapezoid legs 6√2 ≈ 8.49, diagonals 6√17 ≈ 24.74, midsegment 24, area 144; right version area 162
  slash: diagonals 2√29 ≈ 10.77, 2√5 ≈ 4.47; kite area 27; rhombus side 10, area 96; hexagon 54√3 ≈ 93.53 ft²

Lesson items:
  qp-diamond-name      square                             
  qp-plaque-name       rectangle                          
  qp-trap-name         isosceles trapezoid                
  qp-kite-name         kite                               
  qp-trap-midsegment   24                                 midseg-sum=48, midseg-one-base=15
  qp-trap-angles       135, 135                           
  qp-trap-diagonal     6√17 ≈ 24.74                       diag-wrong-run=6√26 ≈ 30.59
  qp-kite-diagonals    LM = 3, TM = 4                     
  qp-kite-area         27                                 area-no-half=54
  qp-algebra-iso       x = 18, base angle 63              
  kc-qp-3              16                                 midseg-sum=32, midseg-one-base=10
  pg-props-sides       6, 4√2 ≈ 5.66                      
  pg-props-angles      135, 45                            
  pg-diagonals         PM = √29 ≈ 5.39, QM = √5 ≈ 2.24    
  pg-algebra-angles    x = 32, angles 111 and 69          
  pg-algebra-sides     x = 4, side 11                     
  pg-coord-slope       1                                  slope-rise-only=4
  pg-coord-midpoint    (5, 2)                             
  pg-coord-fourth      (4, 4)                             
  pg-coord-check       no                                 
  pg-area              24                                 slant-height=33.941125496954285
  kc-pg-1              110                                consecutive-equal=70
  kc-pg-2              (3, 4)                             
  rr-plaque-diag       6√13 ≈ 21.63                       add-legs=30
  rr-board-diag        60                                 add-legs=84
  rr-rect-half         30                                 half-diagonal=60
  rr-rect-algebra      x = 9, diagonal 22                 
  rr-diamond-diag      18√2 ≈ 25.46                       square-diag-double=36
  rr-diamond-height    6.121320343559642                  side-for-diagonal=5.5
  rr-rhombus-side      10 ≈ 10                            full-diagonals=20 ≈ 20
  rr-rhombus-area      96                                 area-no-half=192
  rr-rhombus-angle     60                                 bisect-forgot=120
  kc-rr-1              15 ≈ 15                            add-legs=21
  kc-rr-2              13 ≈ 13                            full-diagonals=26 ≈ 26
  rp-interior          135                                sum-not-each=1080, exterior-for-interior=45
  rp-central           45                                 exterior-for-interior=135
  rp-corner            5.272077938642144                  thirds=6
  rp-side              7.455844122715712                  thirds=6
  rp-apothem           9                                  apothem-width=18
  rp-area              268.41038841776566                 area-no-half=536.8207768355313, square-area=324
  rp-area-check        268.4103884177656                  area-no-half=212.8207768355312
  rp-yield-area        81√3 ≈ 140.3                       slant-height=162
  rp-hex-area          54√3 ≈ 93.53                       area-no-half=187.06148721743875
  kc-rp-1              120                                exterior-for-interior=60
  kc-rp-2              162                                exterior-for-interior=18
  kc-rp-3              150√3 ≈ 259.81                     area-no-half=519.6152422706632
  ie-sum-pent          540                                n-not-minus-2=900, sum-360=360
  ie-sum-hex           720                                n-not-minus-2=1080
  ie-missing           115                                n-count-wrong=295
  ie-turns             65                                 interior-for-exterior=115
  ie-turn-from-int     85                                 interior-for-exterior=95
  ie-regular-ext       45                                 exterior-for-interior=135
  ie-find-n-ext        15                                 find-n-180=7.5
  ie-find-n-int        9                                  find-n-interior=2.57
  ie-impossible        no                                 
  ie-algebra           x = 100, largest 140               
  ie-sum-n             10                                 n-not-minus-2=8
  kc-ie-1              900                                n-not-minus-2=1260
  kc-ie-2              30                                 exterior-for-interior=150
  kc-ie-3              10                                 find-n-180=5

Final rounds:
  A | square | 32, 20 → 26 (trap 52) | 65 → 115 (trap 65) | D = (3, 3) (trap (13, 3)) | 24 × 32 → 40 (trap 56) | 18, 80 → 41 (trap 82) | nonagon → 140 (trap 40) | n 5, s 10, a 6.88 → 172 (trap 344) | n 5: 105, 115, 90, 120 → 110 (trap 470) | ext 72 → 5 (trap 2.5)
  B | isosceles trapezoid | 22, 14 → 18 (trap 36) | 80 → 100 (trap 80) | D = (5, 5) (trap (13, 5)) | 16 × 30 → 34 (trap 46) | 30, 72 → 39 (trap 78) | pentagon → 108 (trap 72) | n 6, s 8, a 6.93 → 4158/25 (trap 332.64) | n 6: 120, 130, 110, 125, 115 → 120 (trap 480) | ext 18 → 20 (trap 10)
  C | kite | 36, 24 → 30 (trap 60) | 58 → 122 (trap 58) | D = (0, 5) (trap (10, 5)) | 12 × 35 → 37 (trap 47) | 30, 16 → 17 (trap 34) | decagon → 144 (trap 36) | n 8, s 5, a 6.04 → 604/5 (trap 241.6) | n 4: 85, 95, 100 → 80 (trap 440) | ext 60 → 6 (trap 3)
  D | rhombus | 26, 14 → 20 (trap 40) | 104 → 76 (trap 104) | D = (2, 4) (trap (10, 2)) | 20 × 21 → 29 (trap 41) | 14, 48 → 25 (trap 50) | dodecagon → 150 (trap 30) | n 10, s 4, a 6.16 → 616/5 (trap 246.4) | n 7: 130, 125, 140, 120, 135, 128 → 122 (trap 482) | ext 20 → 18 (trap 9)

Practice combinations checked: 352; checks: 542

Checks: all passed
```

## A11. Sources

From the approved brief (`curriculum/mtb-research/geometry-u4-quadrilaterals-and-polygons.md`):
- **F1:** MUTCD 11th Edition, Chapter 2A, Table 2A-1, FHWA, https://mutcd.fhwa.dot.gov/pdfs/11th_Edition/Chapter2a.pdf
- **F2, F3, F6, F7:** MUTCD 11th Edition, Part 9 (Section 9A.02; Table 9A-1; Chapter 9A placement guidance), FHWA, https://mutcd.fhwa.dot.gov/pdfs/11th_Edition/part9.pdf
- **F4:** MUTCD 2009 Edition, Section 2C.03, FHWA, https://mutcd.fhwa.dot.gov/htm/2009/part2/part2c.htm. This is the superseded edition, quoted because the 11th Edition's sentence couldn't be extracted. Re-check it before building (B8).
- **F5:** MUTCD 11th Edition, Chapter 2B, Table 2B-1, FHWA, https://mutcd.fhwa.dot.gov/pdfs/11th_Edition/Chapter2b.pdf
- **F8:** IMBA Canada, *Trail Difficulty Rating System*, https://imbacanada.com/trail-difficulty-rating-system/
- **F9:** IMBA Canada, *Trail Rating Guidelines*, https://imbacanada.com/trail-rating-guidelines/
- **F10:** Minnesota DNR, *Skill level and trail difficulty*, https://dnr.state.mn.us/ohv/difficulty.html
- **Careers:**
  - O*NET 53-6041.00 Traffic Technicians, https://www.onetonline.org/link/summary/53-6041.00
  - BLS OOH, Graphic Designers, https://www.bls.gov/ooh/arts-and-design/graphic-designers.htm
  - BLS OOH, Civil Engineers, https://www.bls.gov/ooh/architecture-and-engineering/civil-engineers.htm

Standards: the Common Core pages linked in A2 (HSG/CO, HSG/GPE, HSG/SRT, HSG/MG, 3/G, 5/G, 7/G, 8/G), confirmed 2026-12-04.

The runner-up's facts (F11 and F12, the four-bar linkage) aren't used.

---

# PART B: IMPLEMENTATION REQUIREMENTS

## B1. Placement

- **Lab id and route:** `wayfinder`, at `learning-lab/wayfinder/`.
- **Activity:** in `content/classes/activities.mjs`, with:
  - `sport: 'mtb'` (or omitted: MTB is the default)
  - `type: 'lab'`
  - home topic `geo.properties-of-quadrilaterals`
  - skills: all 15 in A2
  - `tracking.gameId: 'wayfinder'`
- **Mission routes:**

  | Topic | Route |
  |---|---|
  | `geo.properties-of-quadrilaterals` | `#quads` |
  | `geo.parallelograms` | `#parallelograms` |
  | `geo.rectangles-and-rhombuses` | `#rectangles` |
  | `geo.regular-polygons` | `#regular` |
  | `geo.interior-and-exterior-angles` | `#angles` |

  Each goes in the activity's `stages`.
- **Where it's listed:** first on the five Geometry Unit 4 topic pages. The Ski Geometry topic pages list it under "Also in Mountain biking".
- **Replaces nothing.** Geometry has no lab for this unit.
- **Back link:** `main.js` accepts `?from=` for `classes/…`, `ski/classes/…` and `teacher-curriculum/…`, as the other math labs do. With no `from`, Exit goes to `classes/geometry/properties-of-quadrilaterals/`.
- **The topic hooks** in `content/classes/curriculum.mjs` are left as they are: Parallelograms has the four-bar linkage and Regular Polygons the chainring. Changing them to sign hooks is the owner's call (an open question at Gate B).

## B2. Reuse

- **The shell:** `lesson-kit/missions.js` (`mountMissions`), with five missions, the final with rounds A–D (the `final.firstTry` pass rule, 8 of 10), the extension (the sign schedule) and the report.
- **Questions:**
  - `ask.js` types `choice`, `multi` (with exact-set traps), `number`, `fields` and `points` (from `points.js`, for the corner and midpoint answers), plus the written answer as the other labs save it.
  - Classification options use the fixed natural order (A7). Other options use a deterministic shuffle.
  - The right answer must not sit in one position in every final round (B7).
- **Exact math:**
  - `frac.js` for every answer, trap and equation solution
  - `sqrtExact` and `surdText` (`triangles.js`) for roots
  - `slopeBetween` (`line.js`) for slopes
- **New in the kit (needs the owner's sign-off in the implementation report): `lesson-kit/polygons.js`.** It must be pure, exact and free of lab names:
  - `interiorSum(n)`, `regularInterior(n)`, `regularExterior(n)` (also the central angle)
  - `sidesFromExterior(e)` and `sidesFromInterior(a)`: a whole n ≥ 3, or `null` when none exists
  - `sidesFromSum(S)`
  - `midpoint(A, B)`, `dist2(A, B)` (squared distance, as a Frac)
  - `quadName(P)`, the most exact name from four corners in order. It uses exact slopes and squared lengths, and "trapezoid" means exactly one pair of parallel sides.
  - `fourthVertex(P, Q, R)` (the corner opposite Q)
  - `regularArea(n, s, a)` (½ · n · s · a)

  Later labs (Ski Geometry Unit 4, and the coordinate-geometry units) will need the same helpers. If the implementer prefers to keep them in the lab for this first use, the report says why.
- **Shared components:**
  - the Math Workbench, predict, tutor and report components
  - `controls.js` for the steppers and sliders
- **Drawing:**
  - Signs, markers, the loop and the polygon fan are drawn with floating-point geometry **for rendering only**.
  - The octagon corner cutter's "regular" readout comes from the exact comparison of the flat (18 − 2x) and the cut edge (x√2), within the stepper's 0.01 resolution.
  - No graded answer reads a drawn position.
- **Look:**
  - The MTB lab palette, with the lab's CSS scoped under `.wayf`.
  - Signs are drawn in plain outline with the lab's palette, not MUTCD colours or legends, so no drawing could be mistaken for a real sign face (B8).
  - The page font needs the symbol fallback for √ and ∠ that Drawing Board added, checked in a zoomed screenshot.

## B3. Interactive activity requirements

| Interactive | Controls (keyboard alternative) | Updates live | Computed from the model | Presets | Graded? | Reduced motion |
|---|---|---|---|---|---|---|
| L1 shape sorter | pick a shape, then a family box (Tab and Enter; drag optional) | accepted, or the property that fails | `quadName` and the family's properties | the seven signs and symbols | no | no animation |
| L1 trapezoid stretcher | top-base stepper 6–30 in, step 2 (arrow keys) | midsegment, legs, angles, area; the name changes to rectangle at 30 | A5 formulas, exact | 18 (the guide sign) | no | none |
| L2 grid builder | select a corner, move it on the integer grid (arrow keys; drag optional) | slopes, lengths, diagonal midpoints, name, the proof panel | `slopeBetween`, `midpoint`, `quadName` | slash, draft, kite, isosceles trapezoid, rectangle | no | none |
| L3 diagonal tester | skew stepper (arrow keys); turn the square in 15° steps; rhombus diagonal steppers | both diagonals, "true rectangle?", height on the post, the four right triangles | exact squared lengths | plaque, board, diamond, rhombus | no | the turn redraws in steps |
| L4 corner cutter | corner stepper 0–9 in, step 0.01 (arrows; Page Up and Page Down by 0.5) | flat vs cut edge, "regular octagon", area both ways | A5 | x = 5.27 (STOP), x = 6 (thirds) | no | none |
| L4 polygon fan | n stepper 3–12 | central, interior, exterior angles; n triangles | `regularInterior`, `regularExterior` | 3, 6, 8 | no | none |
| L5 loop walker | "next corner" button (arrow keys); corner-count stepper 4–9 | the turn at each corner and the running total; the interior sum by triangles | `interiorSum`, A5 loop | the Basin Loop, a square loop, the hexagon | no | the marker moves corner to corner without animation |

The drawing never decides a result: every graded answer is checked against the model's numbers, not pixels.

## B4. Progress, XP and reporting

- **Question kinds:** `wayfinder:<id>` for every A7 id, including the final's `f-*` items, all lowercase. Each is mapped to its lesson's A2 skills, and each final item to the skills in its A7 row.
- **Practice:** generated sheets get a question key, so they count as new questions.
- **The final:** `wayfinder.final` in `supabase/rewards.sql`, with a `reward_activities` row `wayfinder` (type lab, course `geo`, session).
- **SQL to re-run:** `supabase/curriculum.sql`, `supabase/catalog.sql` and `supabase/rewards.sql`.
- **The report:**
  - accuracy by lesson
  - slips by the A8 groups:
    - naming and the family tree
    - trapezoids and kites
    - parallelogram properties and proofs
    - coordinates
    - rectangles, rhombuses and squares
    - regular polygons and area
    - angle sums and find-n
  - the written answer (`qp-why`)
  - buttons to revisit each mission

## B5. Visual and accessibility requirements

- **Art:** original SVG only:
  - the signs as outlines
  - the difficulty symbols as plain shapes
  - the markers on the grid
  - the trapezoid, the octagon cut from its square, the polygon fan
  - the loop on a simple fictional map
  
  No photos are needed. If the owner adds photos of real signs, record their licensing. No real sign, trail or map may be presented as the Basin Loop's.
- **Notation:**
  - "Parallel" and "perpendicular" are written as words in all prompts, hints and feedback; there is no ∥ or ⊥.
  - Prompts, hints, feedback and solutions use ask.js's `q.speak` with the kit's `speakNotation` for √, ∠, ² and the like. Options can use ask.js's `said`.
  - The lab's own page text gets the same words: worked examples, the workbench, readouts, tables, the sheet and drawing labels.
- **Marks:**
  - equal-side ticks
  - right-angle squares
  - parallel arrows
  - the bisected-diagonal ticks
  
  Each comes with words in the caption, never colour alone.
- **The framework's checklist** (§5) applies in full. Each drawing has a text description and a table of its lengths and angles. Grid corners are listed as coordinates.

## B6. Disclaimers to enforce

`scripts/check-site.mjs` must check that the lab's source contains these exact strings:
1. `The Basin Loop network, its signs and its map are fictional, a classroom example. Sign shapes and sizes follow the U.S. sign manual (MUTCD); the network's own arrow and slash markers, the map and the trapezoid dimensions are the lesson's designs, not standard signs.`
2. `This isn't sign-design or trail-management guidance. Real trail signs are chosen and placed by the land manager under the MUTCD and their agency's own standards.`
3. `Difficulty ratings are relative: IMBA says trails are rated against other trails in the region, and rating is not 100 percent objective. A symbol tells you how a trail compares locally, not whether it's right for you.`
4. `Mathlete isn't affiliated with FHWA, IMBA or any land agency.`

All four appear on the opening screen and on the sign schedule. Also:
- **String 3** appears in Lesson 1 beside the shape sorter (where the difficulty symbols are), and in Lesson 3 beside the diamond.
- **String 2** appears in Lesson 3 beside the mounting-height question.
- **String 1** appears in Lesson 2 beside the grid builder.

## B7. Acceptance criteria

1. **The tests, `scripts/test-wayfinder.mjs`,** recompute every A10 value independently with the kit. They also check every question of every practice sheet (a large seeded sample) and every final round:
   - each question is well-formed and accepts its own answer, decimal and exact
   - no trap equals its answer
   - every multiple-choice item has exactly one right option, and every tick-all set is exact
   - every classification answer equals `quadName` of its corners
   - `f-classify`'s right answer isn't in the same position in all four rounds
   - no final value repeats a lesson item of the same kind
   - every misconception code is named in A8
   - every polygon is convex, and every angle is between 0° and 180°
2. Every one of the 15 skills is practised: `questionKinds()` covers each, and the activity's `tracking` maps them.
3. The five Geometry Unit 4 topic pages list Wayfinder first and open the right mission. The course map no longer shows Unit 4 as "nothing yet" for MTB.
4. The Ski Geometry topic pages list it under "Also in Mountain biking".
5. Every interactive computes from the model; nothing is typed in. No graded answer reads a drawn position.
6. The disclaimers in B6 are present, and check-site enforces them.
7. Everything works by keyboard, including the shape sorter and the grid builder.
8. Feedback is announced; each drawing has a text description and a table.
9. Reduced motion is respected.
10. At 390 px there's no sideways scroll, and touch targets are ≥ 44 px.
11. `node scripts/check-site.mjs` and every offline suite pass.
12. A browser run-through is done as a student, or recorded as not run. It covers every mission, wrong and right answers, a reload, the final at 8 of 10, the sign schedule, and a zoomed screenshot of √ and ∠.

## B8. Non-goals

- Not sign design, sign placement or trail-management guidance, and no advice on which trail to ride (disclaimers 2 and 3; the MTB limits in the brief).
- No MUTCD sign faces: no legends, colours or sign codes on the drawn signs beyond the shape names and sizes the brief verifies.
- No trigonometry: no apothem, side or angle is computed with sine, cosine or tangent. Apothems other than the octagon's and hexagon's are given measurements.
- No real trail network, sign or map is reproduced or named as the Basin Loop's.
- No four-bar linkage (runner-up) or chainring content.
- No white-circle or double-black-diamond symbols (not verified, brief §11).
- **Before building:** re-check MUTCD Tables 2A-1, 2B-1 and 9A-1 and the warning-sign definition (F4) in the 11th Edition with Revision 1 (December 2025). If a shape or size changed, the spec goes back to the owner.
- No new XP system, no AI grading and no mastery claims.
