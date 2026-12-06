---
slug: geometry-u7-circles
sport: mtb
stage: spec
status: approved
approved_by: owner
approved_on: 2026-12-06
approval_note: "Approved in chat: “I approve the True Round spec, go with your recommendations” (authoring decisions kept as drafted: the names True Round, Kettle Gap Cycles and Ari Lindqvist; lessons in story order, Circumference → Arc Length → Central and Inscribed Angles → Area of Circles → Tangents and Secants; pass 12 of 15 with a calculator-free final; the 58 mm tire correction; the new kit module circles.js and π answers in validate.js; topic hooks left as they are)"
previous: curriculum/mtb-research/geometry-u7-circles.md
---

# Lesson specification: True Round: The Wheel Bench

> **Renamed 2026-12-06 (owner, at Gate C):** this lab was specified, built and reviewed as **True Round**. It's now **Wheel Bench: Measure Every Circle**, id `wheel-bench`, at `learning-lab/wheel-bench/` (tests `scripts/test-wheel-bench.mjs`, write-up `docs/WHEEL-BENCH.md`). Lesson 5's badge is now **Ledge Line**. The text below keeps the original name; file paths are updated.

**Mathlete MTB · Geometry · Unit 7: Circles**

> Built from the approved research brief (`previous` above). Gate A was approved 2026-12-06 with "I approve the wheel bench concept, go with your recommendations". That covers:
> - the concept: a bike shop's wheel bench, where "29 inches" is a label and the wheel's real circles are rebuilt from the rim standard
> - a **bike shop** setting, with the student as the bench technician (brief F5), not a wheel maker's studio
> - **millimetres** throughout (centimetres for areas), with inches only in tire labels such as "29 × 2.3"
>
> **Rules:**
> - Follow `curriculum/mathlete-philosophy.md` and `curriculum/teaching-framework.md`.
> - Every number is computed and checked (§A10).
> - Real-world claims come only from the brief's verified facts, cited by ID (F1–F6).
>
> **Part A is the educational content and Part B is the software requirements.** Educators review Part A; the implementer builds both.
>
> **Authoring decisions** (the owner can overrule any at Gate B):
> - **The lessons run Circumference → Arc Length → Central and Inscribed Angles → Area of Circles → Tangents and Secants.** The course map lists Area second. This order follows the bench: the whole rim, then part of it, then the angles between spoke holes, then the sidewall band, and the ledge last. Each topic page still opens its own lesson directly.
> - **One model runs through all five lessons:** the same two fictional wheels, a 29er and a 27.5, each with 32 spoke holes (A5).
> - **The tire height is 58 mm,** which is 2.3 in (58.42 mm) to the nearest millimetre. The brief's classroom note rounded it to 59 mm (a 740 mm wheel); A10 records the correction.
> - **The final has 15 items, three per lesson,** and covers all 15 skills. Pass: **12 of 15** on the first try (80%).
> - **The final can be done by hand.** The floating calculator steps aside on mission-shell finals (the owner's decision, 2026-12-06), so every final number is either whole or has a whole coefficient of π. Circle answers are accepted **in terms of π** ("650π") or as a decimal to the stated place. In the lessons, where the calculator is available, prompts ask for decimals and still accept π forms.
> - **One new kit module, `circles.js`,** plus π answers in `validate.js` (B2). No kit engine has π or circle relationships yet.

---

# PART A: EDUCATIONAL CONTENT

## A1. Metadata

| Field | Value |
|---|---|
| Sport | Mathlete MTB (`mtb`) |
| Course | Geometry (`geo`) |
| Unit | 7: Circles |
| Lessons | 1. Circumference (`geo.circumference`) · 2. Arc Length (`geo.arc-length`) · 3. Central and Inscribed Angles (`geo.central-and-inscribed-angles`) · 4. Area of Circles (`geo.area-of-circles`) · 5. Tangents and Secants (`geo.tangents-and-secants`) |
| Module name | **True Round: The Wheel Bench** (short name **True Round**). Lab id `true-round`. Checked 2026-12-06: no lab, lesson or file in `curriculum/lesson-library/`, `content/`, `learning-lab/` or `scripts/` uses "True Round", "Kettle Gap" or "Ari Lindqvist". A wheel that runs straight and round is called "true"; a mechanic "trues" it. |
| Student role | Bench technician at **Kettle Gap Cycles** (fictional), a bike shop. **Ari Lindqvist** (fictional; they/them), the shop's head mechanic, hands over the jobs. |
| Artifact | **Know Your Wheel:** a one-page card for each of the two wheels, built from the student's answers, with the wheel drawn to scale (A9). |
| Estimated time | 30 minutes per lesson (5 lessons), 20 minutes for the final, 10 for the cards: about 3 hours |
| Levels | Beginner · Intermediate · Advanced (the neutral labels the Geometry labs use) |

## A2. Standards and learning objectives

Standards were confirmed on the Common Core site (thecorestandards.org) on 2026-12-06, on the HSG-C, HSG-GMD, 7.G, HSG-MG and HSN-Q pages.
- **HSG-C.A.2** names "relationships among inscribed angles, radii, and chords", and its note includes central and inscribed angles, inscribed angles on a diameter, and the radius perpendicular to the tangent.
- **HSG-C.A.4** (constructing a tangent from an outside point) is a (+) standard, so it's marked "related".
- **Segment relationships** for chords and secants (a·b = c·d, tangent² = outside × whole) aren't named by a Common Core standard. They're marked "related: HSG-C.A.2".

| Lesson | Skill id | Objective (student-facing) | Standard |
|---|---|---|---|
| 1 | `geo.circumference.find-circumference` | I can find a circumference from a diameter or a radius, as a decimal or in terms of π. | [7.G.B.4](https://www.thecorestandards.org/Math/Content/7/G/) (formulas for circumference and area); [HSG-GMD.A.1](https://www.thecorestandards.org/Math/Content/HSG/GMD/) (informal argument for the circumference formula) |
| 1 | `geo.circumference.find-radius` | I can work back from a measured circumference (a rollout) to the diameter and radius. | [7.G.B.4](https://www.thecorestandards.org/Math/Content/7/G/); [HSN-Q.A.1](https://www.thecorestandards.org/Math/Content/HSN/Q/) (units guide the solution) |
| 1 | `geo.circumference.rolling-distance` | I can use "one turn rolls one circumference" to find distances and numbers of turns. | [7.G.B.4](https://www.thecorestandards.org/Math/Content/7/G/); [HSG-MG.A.1](https://www.thecorestandards.org/Math/Content/HSG/MG/) (model objects with shapes) |
| 2 | `geo.arc-length.arc-length-degrees` | I can find an arc's length from its central angle in degrees: (angle ÷ 360) × circumference. | [HSG-C.B.5](https://www.thecorestandards.org/Math/Content/HSG/C/) (arc length proportional to the radius) |
| 2 | `geo.arc-length.arc-measure` | I can find arc measures in degrees, minor and major, from equal divisions of a circle. | [HSG-C.A.2](https://www.thecorestandards.org/Math/Content/HSG/C/) (central angles and arcs) |
| 2 | `geo.arc-length.arc-applications` | I can solve wheel problems with arcs: how far the bike rolls in part of a turn, and how far the wheel turns for a distance. | [HSG-C.B.5](https://www.thecorestandards.org/Math/Content/HSG/C/); [HSG-MG.A.1](https://www.thecorestandards.org/Math/Content/HSG/MG/) |
| 3 | `geo.central-and-inscribed-angles.central-angles` | I can find central angles between spoke holes and match them to arcs. | [HSG-C.A.2](https://www.thecorestandards.org/Math/Content/HSG/C/) |
| 3 | `geo.central-and-inscribed-angles.inscribed-angles` | I can use the inscribed angle theorem: an inscribed angle is half its arc, and an angle on a diameter is 90°. | [HSG-C.A.2](https://www.thecorestandards.org/Math/Content/HSG/C/) |
| 3 | `geo.central-and-inscribed-angles.inscribed-polygons` | I can find angles of triangles and quadrilaterals inscribed in the rim, and use "opposite angles add to 180°". | [HSG-C.A.3](https://www.thecorestandards.org/Math/Content/HSG/C/) (angles of a quadrilateral inscribed in a circle) |
| 4 | `geo.area-of-circles.circle-area` | I can find the area of a circle from its radius, and compare two wheels' areas. | [7.G.B.4](https://www.thecorestandards.org/Math/Content/7/G/); [HSG-GMD.A.1](https://www.thecorestandards.org/Math/Content/HSG/GMD/) |
| 4 | `geo.area-of-circles.sector-area` | I can find a sector's area, and the angle of a sector from its area. | [HSG-C.B.5](https://www.thecorestandards.org/Math/Content/HSG/C/) (derive the formula for the area of a sector) |
| 4 | `geo.area-of-circles.composite-circles` | I can find the area of a band between two circles (an annulus) and of part of it. | [7.G.B.4](https://www.thecorestandards.org/Math/Content/7/G/); [HSG-MG.A.3](https://www.thecorestandards.org/Math/Content/HSG/MG/) (design problems) |
| 5 | `geo.tangents-and-secants.tangent-properties` | I can use the fact that a tangent is perpendicular to the radius at the point of contact. | [HSG-C.A.2](https://www.thecorestandards.org/Math/Content/HSG/C/) (the radius perpendicular to the tangent) |
| 5 | `geo.tangents-and-secants.tangent-segments` | I can use equal tangent segments from an outside point, and find a tangent's length with the Pythagorean theorem. | Related: [HSG-C.A.4](https://www.thecorestandards.org/Math/Content/HSG/C/) (+); [HSG-C.A.2](https://www.thecorestandards.org/Math/Content/HSG/C/) |
| 5 | `geo.tangents-and-secants.secant-angles-segments` | I can use the segment rules for crossing chords and for a secant and a tangent, and the angle rules for chords and secants. | Related: [HSG-C.A.2](https://www.thecorestandards.org/Math/Content/HSG/C/) |

All 15 skills of the unit appear.

## A3. Prerequisite knowledge

| Needed | Taught in | How True Round helps a student who lacks it |
|---|---|---|
| π, and C = πd, A = πr² at the grade 7 level | Grade 7 (7.G.B.4) | Lesson 1 opens by rolling a wheel one turn along a ruler; Lesson 4's workbench shows the circle cut into thin sectors and laid out as a near-rectangle (½C × r). |
| Angles at a point add to 360°; supplementary angles | Geometry Unit 1 (`geo.angle-relationships`; Drawing Board) | Lesson 2's first item divides 360° among 32 gaps; Lesson 3 recaps "opposite angles add to 180°". |
| The central angle of a regular polygon (360° ÷ n) and its interior angle | Geometry Unit 4 (`geo.regular-polygons`; Wayfinder) | The 32 spoke holes are a regular 32-gon; Lesson 3's octagon item links back to Wayfinder. |
| Rotations by equal angles | Geometry Unit 5 (`geo.rotations`; Halfturn) | Turning the wheel one gap is a rotation by 11.25°. |
| The Pythagorean theorem and triples | Geometry Unit 3 (`geo.pythagorean-theorem`; Panel Point) | Lesson 5's tangent lengths use 12-35-37 and other triples, with a recap. |
| Every circle is a scaled copy of every other | Geometry Unit 6 (Quad Sheet) | Lesson 2's advanced note: arc length is proportional to the radius, so one rule works on every wheel. |

## A4. Real-world sport context

**The scenario.** Kettle Gap Cycles (fictional) runs a wheel bench. A customer asks a simple question: "My bike says 29 inches. How big is the wheel, really?" Ari Lindqvist (fictional), the head mechanic, gives the student the bench's jobs:
- **Circumference:** rebuild each wheel's size from its rim standard and tire, and check it against a speed-sensor chart and a rollout.
- **Arc Length:** use the spoke holes and part turns of the wheel.
- **Central and Inscribed Angles:** read the angles between spoke holes.
- **Area of Circles:** size the tire's sidewall band for a sidewall graphic.
- **Tangents and Secants:** the wheel on the ground, against the shop wall, and meeting a square ledge.

They finish with a **Know Your Wheel** card for each wheel.

**What's real (from the brief):**
- **Rim sizes.** "A 700c road tire and a 29-inch mountain bike tire share the same 622mm bead seat diameter." In an ETRTO size such as 23-622, the three-digit number "relates to the rim's seat diameter", and "29 inches is the overall diameter including the tire." (F1)
- **The inch label is a code.** "The inch size does not refer to the bead seat diameter or measurement." It is "simply a code of the vaguely approximate outside tire diameter". "The larger number is always the bead seat diameter", and the size table lists 27.5″ or 650B as 584 and 700c as 622. (F2)
- **Speed sensors.** "Your speed sensor automatically detects your wheel size. If necessary, you can manually enter your wheel circumference in the speed sensor settings." "You can also measure the circumference of your wheel." One maker's chart lists 29 × 2.1 = 2,288 mm, 29 × 2.2 = 2,298 mm and 29 × 2.3 = 2,326 mm. (F3)
- **Bigger wheels and obstacles.** "29in wheels provide more stability because they can roll over obstacles easier." "The main reason that bigger hoops roll more evenly is the angle of curve." (F4)
- **Careers** (brief §8):
  - Bicycle Repairers "Repair and service bicycles"; reported job titles include Bicycle Mechanic, Bicycle Service Technician and Bike Mechanic (O*NET 49-3091.00, F5).
  - Mechanical Engineers "Perform engineering duties in planning and designing tools, engines, machines, and other mechanically functioning equipment" (O*NET 17-2141.00, F6).

**Modeling assumptions (from the brief):**
- **A1.** The tire is a perfect circle whose height equals its labelled width. A 2.3 in tire stands 58.42 mm above the bead seat, rounded here to **58 mm**.
- **A2.** One turn rolls exactly one circumference, with no slip and no tire squash.
- **A3.** The 27.5's circumference is computed the same way: no chart value is quoted for it.
- **A4.** Each fictional wheel has **32 spoke holes**, evenly spaced: a teaching value, not a verified count.
- **A5.** The spoke holes lie on the rim's bead seat circle (622 mm on the 29er), which simplifies the real rim.
- **A6.** The ledge is a perfect square step, and the wheel touches its top edge at one point: a geometry case, not a riding situation.
- **A7.** The sidewall graphic is a sector of the flat band between the rim circle and the tire's outer circle, as seen from the side.

**Fictional elements:**
- Kettle Gap Cycles and Ari Lindqvist
- the two wheels, their tires and their 32 holes, numbered 0 to 31 clockwise from the top
- the customer's rollout (2,262 mm) and the sensor's turn counts
- the 4.8 km loop, the 100 mm ledge, the shop wall and the work-stand point P
- the sidewall graphic
- every number in the final

Real organizations (Michelin, Park Tool, Garmin, BikeRadar and O*NET) are named only as sources.

**Disclaimers (word for word, from the brief §10):**
1. "The bike shop, its wheels, the loop and the ledge are fictional. The rim sizes (622 mm and 584 mm) and the speed-sensor chart value come from published tire and device guides, named on the Sources card."
2. "Real tires vary in size by model, rim and pressure, so a chart value is approximate. A rollout measures your own wheel."
3. "This lab is about circles, not riding: it gives no advice on wheel size, tire choice or pressure, or on how to ride over obstacles."
4. "The ledge is a geometry case, a perfect square step, not a trail feature."
5. "Real organizations and products are named as context only; none is affiliated with Mathlete."

## A5. The central model

**The two wheels** (side view; lengths in mm, areas in cm²):

| | The 29er | The 27.5 |
|---|---|---|
| Rim bead seat diameter (F1, F2) | 622 | 584 |
| Tire height (A1) | 58 | 58 |
| Outer diameter d = rim + 2 × tire | **738** | **700** |
| Radius r | 369 | 350 |
| Circumference πd | 738π ≈ **2,318.5** | 700π ≈ **2,199.1** |
| Rim circle circumference | 622π ≈ 1,954.1 | 584π ≈ 1,834.7 |
| Radius in cm (outer / rim) | 36.9 / 31.1 | 35 / 29.2 |
| Disc area πr² | 1,361.61π ≈ 4,277.6 cm² | 1,225π ≈ 3,848.5 cm² |
| Sidewall band π(R² − r²) | 394.4π ≈ **1,239.0 cm²** | 372.36π ≈ **1,169.8 cm²** |

- **The chart check (F3):** the chart lists 29 × 2.3 as 2,326 mm, and the model gives 2,318.5 mm. That's 7.5 mm, or 0.3%, apart. Real tires vary (disclaimer 2), and the model rounds the tire to 58 mm.
- **"29 inches":** 2,326 ÷ π ≈ 740 mm ≈ 29.1 in. The label is close to the overall diameter (F1), and it isn't the rim's size (F2).
- **The customer's rollout** (fictional) is 2,262 mm, so d = 2,262 ÷ π ≈ 720 mm, r ≈ 360 mm, and the tire is (720 − 622) ÷ 2 = 49 mm high.
- **Rolling:**
  - a fictional 4.8 km loop is 4,800,000 ÷ 2,318.5 ≈ 2,070 turns of the 29er and ≈ 2,180 of the 27.5
  - 1,500 turns of the 29er is ≈ 3.48 km
  - a sensor set to the 27.5's 2,199 mm shows 1,500 × 2,199 mm ≈ 3.3 km for the same ride

**The spoke holes** (A4, A5): 32 holes on the 622 mm circle, numbered 0–31 clockwise from the top.
- Each gap is a central angle of 360 ÷ 32 = **11.25°**, and an arc of 622π ÷ 32 ≈ **61.1 mm**.
- The arc from hole i clockwise to hole j measures 11.25 × (j − i)°.
- An angle with its vertex at a hole and its sides through two other holes is inscribed: half the arc between those two holes that doesn't contain the vertex.
- **Key figures:**
  - **triangle 0-8-20:** 67.5°, 67.5°, 45°
  - **quadrilateral 0-6-14-24:** 101.25° at hole 6 and 78.75° at hole 24 (opposite angles add to 180°)
  - **every 4th hole:** a regular octagon, with central angles of 45° and interior angles of 135°
  - **chords 0–12 and 4–20** cross inside the circle at ½(45° + 90°) = 67.5°

**Tangents:**
- **The ground** is tangent to the tire at the contact point C, so the radius OC is perpendicular to the ground, and the hub is r above the floor (369 mm on the 29er).
- **The shop wall:** the 27.5 rests against the wall, touching the floor and the wall. With two right angles at the contact points and a right angle at the corner, the radii and the tangent segments make a square, so both tangent segments are 350 mm.
- **Two tangents from a point:** the angle between the tangents and the central angle between the contact points add to 180°.
- **Point P** (a work-stand foot on the floor line, fictional) is 370 mm from the 27.5's hub:
  - the tangent from P is √(370² − 350²) = **120 mm** (12-35-37 × 10)
  - the secant through the hub has PA = 20 and PB = 720, and 20 × 720 = 14,400 = 120²

**The ledge** (A6): a square step h = 100 mm high. The wheel touches the ground at C and the ledge's top edge E.
- E lies on the circle. The horizontal chord through E is cut in half by the vertical diameter through C, and that diameter is cut into h and 2r − h. By the crossing-chords rule, x × x = h(2r − h), where x is the horizontal distance from C to the edge.
- **29er:** x² = 100 × 638 = 63,800, so x ≈ **252.6 mm (253)**.
- **27.5:** x² = 100 × 600 = 60,000, so x ≈ **244.9 mm (245)**.
- The bigger wheel meets the edge farther ahead of its contact point, so its path up the edge is less steep: F4's "angle of curve", measured without trigonometry.

**Units used:** 1 km = 1,000,000 mm; 1 m = 1,000 mm; 1 cm = 10 mm; 2.3 in = 58.42 mm (25.4 mm per inch).

## A6. Lessons: progressive teaching sequence

### Lesson 1: What "29" Means (`geo.circumference`)

1. **Hook:** "A customer at the counter: 'My bike says 29 inches. How big is the wheel, really, and why does my speed sensor want a number in millimetres?' Ari slides a tire across the bench: 'Read the sidewall. Then roll it.'"
2. **Objectives:** `find-circumference`, `find-radius`, `rolling-distance`.
3. **Concepts and explanations:**
   - **Circumference.**
     - *Simple:* C = πd, or C = 2πr. One turn of the wheel rolls it forward one circumference.
     - *Advanced:*
       - π is the same ratio C ÷ d for every circle, because every circle is a scaled copy of every other (Quad Sheet).
       - "In terms of π" (738π mm) is exact. A decimal (2,318.5 mm) is rounded. Use the π key, not 3.14: at wheel sizes, 3.14 is off by more than a millimetre.
     - *Common errors:* using πr; using 2πd; rounding π to 3.14.
   - **The size label isn't a measurement.**
     - *Simple:* the rim's real size is its bead seat diameter: 622 mm for a 29er (F1), 584 mm for a 27.5 (F2). The tire adds its height on both sides.
     - *Advanced:* the inch size is "a code of the vaguely approximate outside tire diameter" (F2). With a 58 mm tire, the 29er is 738 mm across, about 29.1 in. A chart lists 2,326 mm for a 29 × 2.3 (F3), and the model gives 2,318.5 mm. They're 0.3% apart, and real tires vary (disclaimer 2).
     - *Common errors:* adding the tire height once; using the rim's circumference.
   - **Working back from a rollout.**
     - *Simple:* roll the wheel one turn and measure it (F3). Then d = C ÷ π and r = C ÷ 2π.
     - *Common errors:* multiplying by π; giving r when d is asked for.
4. **Predict first:** "The 29er's outer diameter is 738 mm. One full turn rolls the bike about how far?" (About 740 mm / About 1,160 mm / About 2,320 mm / About 4,640 mm.) It's revealed in the interactive.
5. **Worked example:** the 29er.
   - **The diameter:** 622 + 2 × 58 = 738 mm.
   - **The circumference:** 738π ≈ 2,318.5 mm.
   - **The check:** the chart's 2,326 mm (F3) is 7.5 mm more, about 0.3%.
   - **In context:** one turn rolls the bike about 2.32 m. For the speed sensor, a rollout of your own wheel is the real number (disclaimer 2).
6. **Interactive activity: the rollout bench.**
   - **The wheel:** a wheel stands on a ruler along the floor. A rim picker (622 / 584) and a tire stepper (40–65 mm) set it, and readouts show d, r and C, in terms of π and as decimals.
   - **"Roll one turn"** rolls it: the valve traces the path, and the ruler marks the distance. "Roll n turns" counts turns over a stretch.
   - **A chart card** shows F3's three 29-inch rows beside the model's value.
   - **Discovery:** one turn rolls one circumference, and the "29" is only close to the real diameter.
7. **Guided practice:** `cf-rim-c`, `cf-outer-d`, `cf-29`, `cf-chart`, `cf-why-label`, `cf-27-d`, `cf-27`, `cf-diff`, `cf-rollout-d`, `cf-rollout-r`, `cf-rollout-tire`, `cf-turns`, `cf-turns-27`, `cf-sensor`, `cf-wrong-setting` (A7).
8. **Knowledge check:** `kc-cf-1`, `kc-cf-2`, `kc-cf-3`.
9. **Independent practice: "Wheels on the bench".**
   - `p-cf-circ`: a diameter from 500 to 800 mm in tens, asking for the circumference to the nearest mm (27 sheets; those within 0.05 of a rounding boundary are left out)
   - `p-cf-radius`: a rollout from 1,700 to 2,450 mm in steps of 25, asking for the radius to the nearest mm (26 sheets)
10. **Completion:** badge **Rollout**.

### Lesson 2: Part of a Turn (`geo.arc-length`)

1. **Hook:** "Ari: 'This rim has 32 spoke holes. How far apart are they along the rim? And when the wheel turns a quarter, how far has the bike gone?'"
2. **Objectives:** `arc-length-degrees`, `arc-measure`, `arc-applications`.
3. **Concepts and explanations:**
   - **Arc measure** is the central angle, in degrees.
     - *Simple:* 32 equal gaps share 360°, so each is 11.25°. 8 gaps make a 90° arc.
     - *Advanced:* a minor arc is less than 180° and its major arc is the rest of the circle (360° minus it). A semicircle is 180°.
     - *Common errors:* counting gaps instead of degrees; giving the minor arc when the major is asked for.
   - **Arc length** is a fraction of the circumference.
     - *Simple:* arc length = (angle ÷ 360) × πd.
     - *Advanced:* the same angle cuts a longer arc on a bigger circle: arc length is proportional to the radius (HSG-C.B.5). Working backwards, angle = 360 × arc ÷ circumference.
     - *Common errors:* dividing by 180 instead of 360; using r where d belongs.
   - **Rolling part of a turn.**
     - *Simple:* the tire's arc that touches the ground is the distance rolled.
     - *Common error:* using the straight line across the wheel (the diameter) for the valve's trip from top to bottom.
4. **Predict first:** "The valve starts at the top. The 29er rolls until the valve touches the ground. How far has the bike moved?" (About 738 mm, the diameter / About 1,159 mm, half a turn / About 2,318 mm, a whole turn / About 580 mm, a quarter turn.) It's revealed in the interactive.
5. **Worked example:** one gap.
   - **The angle:** 360 ÷ 32 = 11.25°.
   - **The fraction:** 11.25 ÷ 360 = 1/32 of the circle.
   - **The arc:** 622π ÷ 32 ≈ 61.1 mm along the rim circle.
   - **In context:** that's the spacing of the holes along the bead seat circle in this model (A5); real holes sit on a slightly smaller circle.
6. **Interactive activity: the turning wheel.**
   - **An angle dial** turns the wheel in steps of one gap (11.25°), by drag or arrow keys.
   - **Readouts:** the angle, the arc measure (minor and major), the arc length on the tire and on the rim circle, and the distance the bike has rolled.
   - **A "same angle, other wheel" toggle** switches to the 27.5.
   - **Discovery:** the same angle gives a shorter arc on the smaller wheel, and arc length is (angle ÷ 360) × C.
7. **Guided practice:** `al-gap-angle`, `al-arc-8`, `al-major`, `al-holes-for-arc`, `al-gap-len`, `al-quarter`, `al-valve`, `al-arc-deg`, `al-angle-from-arc`, `al-decal` (A7).
8. **Knowledge check:** `kc-al-1`, `kc-al-2`, `kc-al-3`.
9. **Independent practice: "Turn and roll".**
   - `p-al-arc`: a diameter from {600, 622, 700, 740} mm and an angle from {30, 45, 60, 90, 120, 135, 150, 270}°, asking for the arc length to the nearest mm (29 sheets)
   - `p-al-gap`: a rim with {24, 32, 36} holes and an arc of 1–8 gaps, asking for its measure in degrees (24 sheets)
10. **Completion:** badge **Arc Reader**.

### Lesson 3: Angles in the Rim (`geo.central-and-inscribed-angles`)

1. **Hook:** "Ari pins a paper template of the rim to the bench: 32 holes, numbered 0 to 31 clockwise from the top. 'Lines from the hub are easy. What about lines from one hole to two others?'"
2. **Objectives:** `central-angles`, `inscribed-angles`, `inscribed-polygons`.
3. **Concepts and explanations:**
   - **Central angles.**
     - *Simple:* an angle at the hub between two holes equals the arc between them: 4 gaps = 45°.
     - *Common error:* giving the number of gaps.
   - **Inscribed angles.**
     - *Simple:* an angle with its vertex on the circle is half its arc. From hole 16, the arc from hole 0 to hole 8 (90°) looks like 45°.
     - *Advanced:*
       - every inscribed angle on the same arc is the same size
       - an angle on a diameter is 90°
       - the arc to use is the one that doesn't contain the vertex
     - *Common errors:* using the whole arc; doubling instead of halving; using the arc that contains the vertex.
   - **Inscribed polygons.**
     - *Simple:* a triangle's angles are halves of the three arcs, which add to 360°, so the angles add to 180°.
     - *Advanced:*
       - in an inscribed quadrilateral, opposite angles intercept arcs that make the whole circle, so they add to 180°
       - a quadrilateral whose opposite angles don't add to 180° can't be inscribed
       - every 4th hole makes a regular octagon (Wayfinder's regular polygons)
     - *Common errors:* thinking opposite angles are equal; confusing the central angle (45°) with the interior angle (135°).
4. **Predict first:** "From hole 16, sight along lines to holes 0 and 8. The hub sees that arc as 90°. What angle do you see?" (45° / 90° / 180° / It depends on the wheel size.) It's revealed in the interactive.
5. **Worked example:** triangle 0-8-20.
   - **The arcs:** 0→8 is 8 gaps = 90°; 8→20 is 12 gaps = 135°; 20→0 (back round to 32) is 12 gaps = 135°.
   - **The angles:** each is half the arc opposite it: at hole 0, ½ × 135 = 67.5°; at hole 8, 67.5°; at hole 20, ½ × 90 = 45°.
   - **The check:** 67.5 + 67.5 + 45 = 180 ✓.
6. **Interactive activity: the rim template.**
   - **The template:** the student picks a vertex and two (or three) other holes by keyboard or tap. The lines draw, and the readouts give each arc in gaps and degrees and the angle at the vertex (or at the hub, for central angles).
   - **"Slide the vertex"** moves the vertex around the arc it doesn't intercept: the angle stays the same.
   - **A quadrilateral mode** shows four angles with the opposite sums.
   - **Discovery:** inscribed = half the arc, wherever the vertex sits, and opposite angles of an inscribed quadrilateral add to 180°.
7. **Guided practice:** `ca-central`, `ca-central-12`, `ca-inscribed`, `ca-same-arc`, `ca-diameter`, `ca-gaps-ins`, `ca-arc-from-ins`, `ca-tri-h0`, `ca-tri-h20`, `ca-quad`, `ca-quad-test`, `ca-octagon` (A7).
8. **Knowledge check:** `kc-ca-1`, `kc-ca-2`, `kc-ca-3`, `kc-ca-quad`.
9. **Independent practice: "Template drills".**
   - `p-ca-ins`: an arc from 30° to 300° in tens, asking for the inscribed angle (28 sheets)
   - `p-ca-quad`: one angle of an inscribed quadrilateral, from 58° to 124° in twos (not 90°), asking for the opposite angle (33 sheets)
10. **Completion:** badge **Template Reader**.

### Lesson 4: The Sidewall Band (`geo.area-of-circles`)

1. **Hook:** "Ari: 'The shop wants a graphic printed on the tire's sidewall: the flat ring you see from the side, between the rim and the tread. How much room is there, on each wheel?'"
2. **Objectives:** `circle-area`, `sector-area`, `composite-circles`.
3. **Concepts and explanations:**
   - **Area of a circle.**
     - *Simple:* A = πr². With the 29er's radius of 36.9 cm, that's 1,361.61π ≈ 4,277.6 cm².
     - *Advanced:* cut a circle into thin sectors and lay them head to tail: they make a near-rectangle ½C long and r tall, so A = ½ × 2πr × r = πr² (HSG-GMD.A.1).
     - *Common errors:* squaring the diameter; using 2πr (the circumference).
   - **The band (an annulus)** is the big circle minus the small one.
     - *Simple:* π(R² − r²) = π(36.9² − 31.1²) = 394.4π ≈ 1,239.0 cm².
     - *Common error:* π(R − r)², squaring the difference first.
   - **Sectors** are a fraction of the area.
     - *Simple:* sector = (angle ÷ 360) × area. A quarter of the band is ≈ 309.8 cm².
     - *Advanced:* working backwards, angle = 360 × sector ÷ area. Area ratios of two circles are (r₁ ÷ r₂)², because every circle is similar to every other.
     - *Common errors:* dividing by 180; using the length ratio for areas.
4. **Predict first:** "The 29er's radius is about 5% more than the 27.5's. Its side area is about how much more?" (About 5% / About 11% / About 25% / The same.) It's revealed in the interactive.
5. **Worked example:** the 29er's band.
   - **The circles:** R = 36.9 cm (the tire), r = 31.1 cm (the rim).
   - **The areas:** 36.9² = 1,361.61 and 31.1² = 967.21.
   - **The band:** π(1,361.61 − 967.21) = 394.4π ≈ 1,239.0 cm².
   - **In context:** that's the flat room on one side of the tire. A quarter of it, ≈ 309.8 cm², is the space for the graphic.
6. **Interactive activity: the graphic planner.**
   - **The side view:** a wheel picker shows the side view with the band shaded. An angle dial (15° steps, arrow keys) sweeps a sector of the band for the graphic.
   - **Readouts:** R, r, the disc, the rim and the band area in terms of π and as decimals, and the sector's area and fraction.
   - **A "sector strips" view** unrolls the disc into its near-rectangle.
   - **Discovery:** the band is a difference of two circles; a sector is (angle ÷ 360) of its whole.
7. **Guided practice:** `ar-wheel`, `ar-rim`, `ar-band`, `ar-band-27`, `ar-ratio`, `ar-sector-disc`, `ar-sector-q`, `ar-sector-45`, `ar-graphic-angle` (A7).
8. **Knowledge check:** `kc-ar-1`, `kc-ar-2`, `kc-ar-3`.
9. **Independent practice: "Area drills".**
   - `p-ar-circle`: a radius from 5 to 40 cm, asking for the area to the nearest cm² (28 sheets)
   - `p-ar-sector`: a radius from {10, 12, 15, 20, 24, 30} cm and an angle from {30, 45, 60, 90, 120, 135}°, asking for the sector's area to the nearest 0.1 cm² (34 sheets)
10. **Completion:** badge **Band Width**.

### Lesson 5: Ground, Wall and Ledge (`geo.tangents-and-secants`)

1. **Hook:** "Ari: 'People say a 29er rolls over things more easily (F4). Circles can tell us what that means. Start with the floor, then the wall, then a square step.'"
2. **Objectives:** `tangent-properties`, `tangent-segments`, `secant-angles-segments`.
3. **Concepts and explanations:**
   - **A tangent meets the circle once,** and it's perpendicular to the radius there.
     - *Simple:* the floor is tangent to the tire, so the hub is straight above the contact point, r high.
     - *Common error:* the hub height as the diameter.
   - **Tangent segments.**
     - *Simple:* two tangent segments from the same outside point are equal. A wheel against the wall touches the floor and the wall at equal distances from the corner.
     - *Advanced:*
       - the radius, the tangent and the line to the centre make a right triangle, so the tangent = √(d² − r²)
       - the angle between two tangents and the central angle between the contact points add to 180°
     - *Common errors:* subtracting d − r; using the tangents' angle as the central angle.
   - **Chords and secants.**
     - *Simple:* when two chords cross inside a circle, the products of their pieces are equal: a × b = c × d.
     - *Advanced:*
       - **The ledge:** the edge lies on the circle, so x² = h(2r − h). The bigger wheel reaches the edge farther ahead, so its path up is less steep (F4's "angle of curve").
       - **A secant and a tangent from the same point:** tangent² = outside piece × whole secant.
       - **The angle between two crossing chords** is half the sum of their arcs; **between two secants from outside**, half the difference.
     - *Common errors:* forgetting the square root; using 2r instead of 2r − h; adding where you should halve.
     - The ledge is a geometry case only (disclaimer 4), and nothing here is riding advice (disclaimer 3).
4. **Predict first:** "Both wheels meet a 100 mm square step. Which one touches the edge farther ahead of where it touches the ground?" (The 29er / The 27.5 / The same.) It's revealed in the interactive.
5. **Worked example:** the 29er at the ledge.
   - **The chords:** the vertical diameter through the contact point is 738 mm; the edge is 100 mm up, so it's cut into 100 and 638.
   - **The rule:** x × x = 100 × 638 = 63,800.
   - **The root:** x = √63,800 ≈ 252.6 mm.
   - **Compare:** the 27.5 gives √(100 × 600) ≈ 244.9 mm. The 29er meets the edge about 8 mm farther ahead.
6. **Interactive activity: ground, wall and ledge.**
   - **Three scenes,** each switched by tabs:
     - **ground:** the radius and the tangent, with the right-angle mark
     - **wall:** the square of tangent segments and radii
     - **ledge:** a ledge-height stepper (20–200 mm in 10s), a wheel picker, and the crossing chords drawn
   - **Readouts:** r, h, 2r − h, h(2r − h), x, and both wheels' x side by side.
   - **Discovery:** x grows with r, which turns the "angle of curve" claim into numbers.
7. **Guided practice:** `ts-perp`, `ts-hub-height`, `ts-wall`, `ts-tangent-angle`, `ts-tangent-len`, `ts-equal`, `ts-secant-tangent`, `ts-ledge-x`, `ts-ledge-27`, `ts-ledge-compare`, `ts-chords-angle`, `ts-secant-out`, `ts-write` (A7).
8. **Knowledge check:** `kc-ts-1`, `kc-ts-2`, `kc-ts-3`.
9. **Independent practice: "Tangent and chord drills".**
   - `p-ts-tangent`: a radius and a distance from a scaled Pythagorean triple (3-4-5, 5-12-13, 8-15-17, 7-24-25 × {10, 15, 20, 30}), asking for the tangent length (32 sheets)
   - `p-ts-chord`: one chord cut into a and b, the other's known piece c, asking for its other piece (whole answers up to 24; 114 sheets)
10. **Completion:** badge **True Round**.

## A7. Question bank (every question)

**Formats:**
- Types follow `teaching-framework.md` §4. "Choice" lists the right option first in this table only. In the lab, options are shuffled (B7).
- **Rounding:** lengths to the nearest mm (± 0.5) unless the prompt says otherwise; areas to the nearest cm² (± 0.5); "nearest 0.1" means ± 0.05.
- **π forms:** every π answer is also accepted in terms of π, as "738π", "738pi" or "738 π". This is checked as its value, so it's always right.
- **Commas** are accepted (2,318.5).
- **`pi-rounded`:** every π item carries this trap, the answer computed with 3.14. It's offered only when it falls outside the item's tolerance. Feedback: "That's π as 3.14. Use the π key and round at the end."
- **Skills** use the short ids of A2.

### Lesson 1: What "29" Means

| ID | Skill | Level | Type | Prompt | Answer | Accepted forms | Hints (1 → 3) | Solution | Traps (value → code → feedback) |
|---|---|---|---|---|---|---|---|---|---|
| `cf-rim-c` | find-circumference | Beginner | number | The 29er's rim has a bead seat diameter of 622 mm (F1). What's the circumference of that circle, to the nearest mm? | 1,954 | 1954; 622π | 1. C = πd. 2. d = 622. 3. 622 × π. | 622π ≈ 1,954.1 → 1,954 mm. | 977 → `half-circumference` → "That's πr. With the diameter, C = πd." · 3,908 → `c-2pi-d` → "2π goes with the radius; with d it's just π." · 1,866 → `pi-rounded` → "That's 3 × 622. Use the π key." |
| `cf-outer-d` | find-circumference | Beginner | number | The tire stands 58 mm above the rim's bead seat (A1). How big is the whole wheel across, in mm? | 738 | 738 | 1. The tire is on both sides. 2. Top and bottom. 3. 622 + 58 + 58. | 622 + 2 × 58 = 738 mm. | 680 → `one-side-only` → "Across the wheel you pass through the tire twice." · 854 → `tire-four-times` → "Twice is enough: once at the top, once at the bottom." |
| `cf-29` | find-circumference | Beginner | number | So what's the 29er's circumference, to the nearest 0.1 mm? | 2,318.5 | 2318.5; 738π | 1. C = πd. 2. d = 738. 3. 738 × π. | 738π ≈ 2,318.5 mm. | 1,159.2 → `half-circumference` → "That's πr." · 4,637.0 → `c-2pi-d` → "With d, C = πd." · 1,954.1 → `rim-not-tire` → "That's the rim's circle. Use the whole wheel." |
| `cf-chart` | find-circumference | Intermediate | number | A speed-sensor chart lists 2,326 mm for a 29 × 2.3 (F3). How many mm more than your 2,318.5 is that, to the nearest 0.1? | 7.5 | 7.5 | 1. Subtract. 2. 2,326 − 2,318.5. 3. mm. | 2,326 − 738π ≈ 7.5 mm, about 0.3%. Real tires vary (disclaimer 2). | 371.9 → `rim-not-tire` → "Compare with the whole wheel, 2,318.5." |
| `cf-why-label` | find-circumference | Intermediate | choice | Why isn't "29 inches" a measurement of the rim? Options: the inch size is only a code for the approximate outside diameter; it's the rim's radius; it's the circumference; it's the rim's bead seat in inches. | the inch size is only a code… | — | 1. What does Park Tool say? 2. 622 mm is about 24.5 in. 3. "Vaguely approximate outside tire diameter". | The inch size is "a code of the vaguely approximate outside tire diameter" (F2); the rim is 622 mm (F1). | any other → `label-is-measure` → "622 mm is about 24.5 in, and a 29-inch circumference would be under a metre. The label is a code (F2)." |
| `cf-27-d` | find-circumference | Beginner | number | The 27.5 has a 584 mm bead seat (F2) and the same 58 mm tire. Outer diameter, in mm? | 700 | 700 | 1. Same method. 2. Both sides. 3. 584 + 116. | 584 + 2 × 58 = 700 mm. | 642 → `one-side-only` → "The tire is on both sides." |
| `cf-27` | find-circumference | Intermediate | number | The 27.5's circumference, to the nearest mm? | 2,199 | 2199; 700π | 1. C = πd. 2. d = 700. 3. 700π. | 700π ≈ 2,199.1 → 2,199 mm. | 1,100 → `half-circumference` → "That's πr." · 4,398 → `c-2pi-d` → "With d, C = πd." · 2,198 → `pi-rounded` → "Use the π key." |
| `cf-diff` | rolling-distance | Intermediate | number | How much farther does the 29er roll than the 27.5 in one turn, to the nearest mm? | 119 | 119; 38π | 1. Each turn rolls one circumference. 2. 738π − 700π. 3. 38π. | 38π ≈ 119.4 → 119 mm. | 38 → `diff-no-pi` → "That's the difference in diameters. Each turn rolls a circumference: multiply by π." · 60 → `half-circumference` → "Use the diameters with π." |
| `cf-rollout-d` | find-radius | Intermediate | number | A customer's 29er rolls 2,262 mm in one turn (a rollout, F3). What's its diameter, to the nearest mm? | 720 | 720 | 1. C = πd. 2. d = C ÷ π. 3. 2,262 ÷ π. | 2,262 ÷ π ≈ 720.0 → 720 mm. | 360 → `d-vs-r` → "That's the radius. The diameter is C ÷ π." · 7,106 → `multiply-not-divide` → "Working back from C, divide by π." |
| `cf-rollout-r` | find-radius | Beginner | number | And its radius? | 360 | 360 | 1. r = d ÷ 2. 2. Or C ÷ 2π. 3. 720 ÷ 2. | 2,262 ÷ 2π ≈ 360 mm. | 720 → `d-vs-r` → "That's the diameter: halve it." |
| `cf-rollout-tire` | find-radius | Advanced | number | The rim is 622 mm. How high does this customer's tire stand, in mm? | 49 | 49 | 1. d = rim + 2 × tire. 2. 720 − 622 = 98. 3. Half of it. | (720 − 622) ÷ 2 = 49 mm. | 98 → `one-side-only` → "98 mm is both sides together. Halve it." |
| `cf-turns` | rolling-distance | Intermediate | number | A fictional loop is 4.8 km. About how many turns does the 29er make, to the nearest 10? (1 km = 1,000,000 mm) | 2,070 | 2070 | 1. Distance ÷ circumference. 2. Same units: 4,800,000 mm. 3. ÷ 2,318.5. | 4,800,000 ÷ 738π ≈ 2,070 turns. | 4,140 → `half-circumference` → "One turn is πd, not πr." · 2 → `turns-units` → "Change 4.8 km to mm first." |
| `cf-turns-27` | rolling-distance | Intermediate | number | And the 27.5, to the nearest 10? | 2,180 | 2180 | 1. Same distance. 2. ÷ 2,199.1. 3. Smaller wheel, more turns. | 4,800,000 ÷ 700π ≈ 2,183 → 2,180 turns. | 4,365 → `half-circumference` → "Use πd." |
| `cf-sensor` | rolling-distance | Advanced | number | A sensor counts 1,500 turns of the 29er. How far did it go, in km to the nearest 0.1? | 3.5 | 3.5 | 1. Turns × circumference. 2. 1,500 × 2,318.5 mm. 3. ÷ 1,000,000. | 1,500 × 738π ≈ 3,477,743 mm ≈ 3.5 km. | 1.7 → `half-circumference` → "One turn is πd." · 1.1 → `diff-no-pi` → "Each turn rolls the circumference, not the diameter." |
| `cf-wrong-setting` | rolling-distance | Advanced | number | The sensor was set to 2,199 mm, the 27.5's circumference, but it's on the 29er. What does it show for those 1,500 turns, in km to the nearest 0.1? | 3.3 | 3.3 | 1. The sensor multiplies turns by its setting. 2. 1,500 × 2,199. 3. ÷ 1,000,000. | 1,500 × 2,199 = 3,298,500 mm ≈ 3.3 km. It reads short: the bike really went 3.5 km. | 3.5 → `setting-ignored` → "That's the true distance. The sensor uses the number it's set to." |
| `kc-cf-1` | find-circumference | Beginner | number | A wheel is 640 mm across. Circumference, to the nearest mm? | 2,011 | 2011; 640π | 1. πd. 2. 640π. 3. Round. | 640π ≈ 2,010.6 → 2,011 mm. | 1,005 → `half-circumference` → "With d, C = πd." · 4,021 → `c-2pi-d` → "With d, C = πd." |
| `kc-cf-2` | find-radius | Beginner | number | A rollout measures 1,885 mm. Diameter, to the nearest mm? | 600 | 600 | 1. d = C ÷ π. 2. 1,885 ÷ π. 3. Round. | 1,885 ÷ π ≈ 600.0 → 600 mm. | 300 → `d-vs-r` → "That's the radius." |
| `kc-cf-3` | rolling-distance | Intermediate | number | The 29er rolls 2,318 mm per turn. How far is 400 turns, in metres to the nearest metre? | 927 | 927 | 1. 400 × 2,318 mm. 2. 927,200 mm. 3. ÷ 1,000. | 400 × 2,318 = 927,200 mm ≈ 927 m. | 464 → `half-circumference` → "One turn is the whole circumference." · 927,200 → `turns-units` → "That's mm. ÷ 1,000 for metres." |

### Lesson 2: Part of a Turn

| ID | Skill | Level | Type | Prompt | Answer | Accepted forms | Hints (1 → 3) | Solution | Traps (value → code → feedback) |
|---|---|---|---|---|---|---|---|---|---|
| `al-gap-angle` | arc-measure | Beginner | number | 32 spoke holes are evenly spaced round the rim (A4). What's the central angle of one gap, in degrees? | 11.25 | 11.25; 45/4 | 1. A full turn is 360°. 2. 32 equal gaps. 3. 360 ÷ 32. | 360 ÷ 32 = 11.25°. | 5.625 → `semicircle-180` → "A whole circle is 360°, not 180°." · 0.0889 → `gap-inverted` → "Degrees ÷ gaps: 360 ÷ 32." |
| `al-arc-8` | arc-measure | Beginner | number | What's the measure of the arc from hole 0 clockwise to hole 8, in degrees? | 90 | 90 | 1. 8 gaps. 2. 11.25° each. 3. 8 × 11.25. | 8 × 11.25 = 90°. | 8 → `count-not-degrees` → "8 is the number of gaps. Each is 11.25°." · 270 → `minor-major` → "Clockwise from 0 to 8 is the short way." |
| `al-major` | arc-measure | Intermediate | number | And the major arc from hole 0 to hole 8 (the long way round)? | 270 | 270 | 1. The whole circle is 360°. 2. Minus the minor arc. 3. 360 − 90. | 360 − 90 = 270°. | 90 → `minor-major` → "That's the minor arc. The major arc is the rest." |
| `al-holes-for-arc` | arc-measure | Intermediate | number | An arc measures 56.25°. How many gaps does it span? | 5 | 5 | 1. Each gap is 11.25°. 2. 56.25 ÷ 11.25. 3. Gaps. | 56.25 ÷ 11.25 = 5 gaps. | 1.76 → `gap-inverted` → "Divide by the gap's angle, 11.25°." |
| `al-gap-len` | arc-length-degrees | Intermediate | number | How long is one gap along the 622 mm rim circle, to the nearest 0.1 mm? | 61.1 | 61.1; 19.4375π | 1. 1/32 of the circumference. 2. 622π ÷ 32. 3. Or (11.25 ÷ 360) × 622π. | 622π ÷ 32 ≈ 61.06 → 61.1 mm. | 30.5 → `half-circumference` → "Use the diameter with π." · 122.1 → `c-2pi-d` → "With d, C = πd." |
| `al-quarter` | arc-applications | Beginner | number | The 29er turns a quarter of a turn. How far does the bike roll, to the nearest mm? | 580 | 580; 184.5π | 1. A quarter of the circumference. 2. 738π ÷ 4. 3. Round. | 738π ÷ 4 ≈ 579.6 → 580 mm. | 2,318 → `whole-not-part` → "That's a whole turn." · 290 → `half-circumference` → "Use πd." |
| `al-valve` | arc-applications | Intermediate | number | The valve starts at the top. The 29er rolls until the valve touches the ground. How far has the bike rolled, to the nearest mm? | 1,159 | 1159; 369π | 1. Top to bottom is half a turn. 2. Half of 738π. 3. 369π. | 738π ÷ 2 ≈ 1,159.2 → 1,159 mm. | 738 → `straight-not-arc` → "That's the straight line through the hub. The tire rolls along its arc." · 2,318 → `whole-not-part` → "Top to bottom is half a turn." |
| `al-arc-deg` | arc-length-degrees | Intermediate | number | The 29er turns 120°. How far does it roll, to the nearest mm? | 773 | 773; 246π | 1. (120 ÷ 360) × C. 2. ⅓ × 738π. 3. 246π. | 738π ÷ 3 = 246π ≈ 772.8 → 773 mm. | 1,546 → `semicircle-180` → "A full turn is 360°: 120 ÷ 360 = ⅓." · 386 → `half-circumference` → "Use the diameter with π." |
| `al-angle-from-arc` | arc-applications | Advanced | number | The 29er rolls exactly 1 m. Through what angle does the wheel turn, to the nearest degree? | 155 | 155 | 1. 1,000 mm out of 2,318.5 mm per turn. 2. That fraction of 360°. 3. 360 × 1,000 ÷ 2,318.5. | 360 × 1,000 ÷ 738π ≈ 155.3 → 155°. | 78 → `semicircle-180` → "A full turn is 360°." · 0.43 → `turns-not-degrees` → "That's the fraction of a turn. × 360 for degrees." |
| `al-decal` | arc-length-degrees | Advanced | number | A 100 mm logo runs along the 622 mm rim circle. What central angle does it cover, to the nearest 0.1°? | 18.4 | 18.4 | 1. 100 mm of 622π. 2. × 360. 3. 360 × 100 ÷ 622π. | 360 × 100 ÷ 622π ≈ 18.42 → 18.4°. | 36.8 → `half-circumference` → "The rim circle's length is 622π, not 311π." |
| `kc-al-1` | arc-measure | Beginner | number | An arc spans 4 gaps of the 32-hole rim. Its measure, in degrees? | 45 | 45 | 1. 11.25° per gap. 2. × 4. 3. Degrees. | 4 × 11.25 = 45°. | 4 → `count-not-degrees` → "Each gap is 11.25°." |
| `kc-al-2` | arc-length-degrees | Intermediate | number | A circle is 600 mm across. How long is a 60° arc, to the nearest mm? | 314 | 314; 100π | 1. (60 ÷ 360) × 600π. 2. ⅙ × 600π. 3. 100π. | 600π ÷ 6 = 100π ≈ 314.2 → 314 mm. | 628 → `semicircle-180` → "Divide by 360, not 180." · 157 → `half-circumference` → "Use the diameter with π." |
| `kc-al-3` | arc-applications | Intermediate | number | How far does the 27.5 roll in a quarter turn, to the nearest mm? | 550 | 550; 175π | 1. ¼ of 700π. 2. 175π. 3. Round. | 700π ÷ 4 ≈ 549.8 → 550 mm. | 275 → `half-circumference` → "Use πd." |

### Lesson 3: Angles in the Rim

Holes are numbered 0–31 clockwise from the top. "The angle at hole v to holes a and b" has its vertex at hole v and its sides through holes a and b.

| ID | Skill | Level | Type | Prompt | Answer | Accepted forms | Hints (1 → 3) | Solution | Traps (value → code → feedback) |
|---|---|---|---|---|---|---|---|---|---|
| `ca-central` | central-angles | Beginner | number | What's the central angle at the hub between hole 0 and hole 4, in degrees? | 45 | 45 | 1. A central angle equals its arc. 2. 4 gaps. 3. 4 × 11.25. | 4 × 11.25 = 45°. | 4 → `count-not-degrees` → "Each gap is 11.25°." |
| `ca-central-12` | central-angles | Beginner | number | And between hole 0 and hole 12 (the short way)? | 135 | 135 | 1. 12 gaps. 2. 12 × 11.25. 3. Less than 180°. | 12 × 11.25 = 135°. | 12 → `count-not-degrees` → "Gaps × 11.25°." · 225 → `minor-major` → "The short way is 135°." |
| `ca-inscribed` | inscribed-angles | Intermediate | number | What's the angle at hole 16 to holes 0 and 8? | 45 | 45 | 1. The vertex is on the circle. 2. The arc 0→8 is 90°. 3. Half of it. | Inscribed angle = ½ × 90 = 45°. | 90 → `inscribed-equals-arc` → "That's the central angle. An inscribed angle is half its arc." · 180 → `inscribed-double` → "Halve the arc, don't double it." |
| `ca-same-arc` | inscribed-angles | Intermediate | choice | Now move the vertex to hole 20, still to holes 0 and 8. The angle is… Options: the same, 45°; bigger; smaller. | the same | — | 1. Which arc does it intercept? 2. Still 0→8. 3. Same arc, same angle. | Inscribed angles on the same arc are equal: 45°. | bigger / smaller → `vertex-position` → "Any vertex on the far side of the arc sees the same arc, so the same angle." |
| `ca-diameter` | inscribed-angles | Intermediate | number | Holes 0 and 16 are opposite each other. What's the angle at hole 5 to holes 0 and 16? | 90 | 90 | 1. 0 to 16 is a diameter. 2. Its arc is 180°. 3. Half. | ½ × 180 = 90°: an angle on a diameter is a right angle. | 180 → `inscribed-equals-arc` → "Halve the arc." · 45 → `diameter-angle` → "The arc is a semicircle, 180°: half is 90°." |
| `ca-gaps-ins` | inscribed-angles | Advanced | number | What's the angle at hole 0 to holes 10 and 14? | 22.5 | 22.5; 45/2 | 1. The arc 10→14 doesn't contain hole 0. 2. 4 gaps = 45°. 3. Half. | ½ × 45 = 22.5°. | 45 → `inscribed-equals-arc` → "Half the arc." · 11.25 → `count-not-degrees` → "The arc is 4 gaps: 45°." |
| `ca-arc-from-ins` | inscribed-angles | Advanced | number | An inscribed angle measures 33.75°. What's the measure of its arc, in degrees? | 67.5 | 67.5; 135/2 | 1. Inscribed = ½ arc. 2. Arc = 2 × angle. 3. 2 × 33.75. | 2 × 33.75 = 67.5° (6 gaps). | 16.875 → `inscribed-double` → "Going from the angle to the arc, double it." · 33.75 → `inscribed-equals-arc` → "The arc is twice the inscribed angle." |
| `ca-tri-h0` | inscribed-polygons | Intermediate | number | Triangle 0-8-20 is inscribed in the rim. What's its angle at hole 0? | 67.5 | 67.5; 135/2 | 1. The arc opposite hole 0 is 8→20. 2. 12 gaps = 135°. 3. Half. | ½ × 135 = 67.5°. | 135 → `inscribed-equals-arc` → "Half the arc." |
| `ca-tri-h20` | inscribed-polygons | Intermediate | number | And its angle at hole 20? | 45 | 45 | 1. The arc opposite is 0→8. 2. 90°. 3. Half. | ½ × 90 = 45°. Check: 67.5 + 67.5 + 45 = 180 ✓. | 90 → `inscribed-equals-arc` → "Half the arc." |
| `ca-quad` | inscribed-polygons | Advanced | number | Quadrilateral 0-6-14-24 is inscribed. Its angle at hole 6 is 101.25°. What's its angle at hole 24? | 78.75 | 78.75 | 1. Holes 6 and 24 are opposite corners. 2. Opposite angles add to 180°. 3. 180 − 101.25. | 180 − 101.25 = 78.75° (half the 157.5° arc 0→14). | 101.25 → `opposite-equal` → "Opposite angles of an inscribed quadrilateral add to 180°; they aren't equal." · 258.75 → `opposite-360` → "They add to 180°, not 360°." |
| `ca-quad-test` | inscribed-polygons | Advanced | choice | A quadrilateral's angles, in order round it, are 100°, 75°, 80° and 105°. Can it be inscribed in a circle? Options: yes; no. | yes | — | 1. Check opposite pairs. 2. 100 + 80. 3. 75 + 105. | Both opposite pairs add to 180°, so it can be inscribed. | no → `opposite-pairs` → "Add the opposite angles: 100 + 80 = 180 and 75 + 105 = 180." |
| `ca-octagon` | inscribed-polygons | Intermediate | number | Join every 4th hole: 0, 4, 8, … 28. It's a regular octagon. What's each interior angle? | 135 | 135 | 1. Each side spans a 45° arc. 2. The interior angle intercepts the rest: 360 − 90 = 270°. 3. Half. | ½ × 270 = 135° (or (8 − 2) × 180 ÷ 8). | 45 → `interior-vs-central` → "45° is the central angle. The interior angle is 135°." · 1,080 → `angle-sum-polygon` → "That's all eight angles together." |
| `kc-ca-1` | inscribed-angles | Beginner | number | An inscribed angle intercepts a 100° arc. Its measure? | 50 | 50 | 1. Half the arc. 2. 100 ÷ 2. 3. Degrees. | 50°. | 100 → `inscribed-equals-arc` → "Half the arc." · 200 → `inscribed-double` → "Halve, don't double." |
| `kc-ca-2` | inscribed-angles | Beginner | number | An inscribed angle stands on a diameter. Its measure? | 90 | 90 | 1. A diameter's arc is 180°. 2. Half. 3. A right angle. | ½ × 180 = 90°. | 180 → `inscribed-equals-arc` → "Half the arc." |
| `kc-ca-3` | inscribed-polygons | Intermediate | number | An inscribed quadrilateral has a 112° angle. What's the angle opposite it? | 68 | 68 | 1. Opposite angles add to 180°. 2. 180 − 112. 3. Degrees. | 68°. | 112 → `opposite-equal` → "They add to 180°." · 248 → `opposite-360` → "180°, not 360°." |
| `kc-ca-quad` | inscribed-polygons | Intermediate | choice | Angles in order 95°, 80°, 90°, 95°. Can it be inscribed? Options: no; yes. | no | — | 1. Opposite pairs. 2. 95 + 90 = 185. 3. 80 + 95 = 175. | The opposite pairs add to 185° and 175°, not 180°: it can't be inscribed. | yes → `opposite-pairs` → "Opposite angles must add to exactly 180°." |

### Lesson 4: The Sidewall Band

Areas are in cm², and the radii are in cm: 29er 36.9 (tire) and 31.1 (rim); 27.5 35 (tire) and 29.2 (rim).

| ID | Skill | Level | Type | Prompt | Answer | Accepted forms | Hints (1 → 3) | Solution | Traps (value → code → feedback) |
|---|---|---|---|---|---|---|---|---|---|
| `ar-wheel` | circle-area | Beginner | number | The 29er's side view is a circle of radius 36.9 cm. Its area, to the nearest cm²? | 4,278 | 4278; 1361.61π | 1. A = πr². 2. 36.9² = 1,361.61. 3. × π. | 1,361.61π ≈ 4,277.6 → 4,278 cm². | 232 → `c-for-area` → "That's the circumference, 2πr. Area is πr²." · 17,110 → `d-for-r-area` → "Square the radius, not the diameter." · 116 → `half-circumference` → "Square the radius." |
| `ar-rim` | circle-area | Beginner | number | The rim circle has radius 31.1 cm. Its area, to the nearest cm²? | 3,039 | 3039; 967.21π | 1. πr². 2. 31.1² = 967.21. 3. × π. | 967.21π ≈ 3,038.6 → 3,039 cm². | 12,154 → `d-for-r-area` → "Use the radius, 31.1." · 195 → `c-for-area` → "That's 2πr." |
| `ar-band` | composite-circles | Intermediate | number | The sidewall band is the 29er's disc minus the rim circle. Its area, to the nearest cm²? | 1,239 | 1239; 394.4π | 1. Big circle − small circle. 2. π(36.9² − 31.1²). 3. 394.4π. | π(1,361.61 − 967.21) = 394.4π ≈ 1,239.0 cm². | 106 → `annulus-difference-first` → "Square each radius first, then subtract: (36.9 − 31.1)² isn't 36.9² − 31.1²." · 4,278 → `whole-not-part` → "Take away the rim circle." |
| `ar-band-27` | composite-circles | Intermediate | number | The 27.5's band (radii 35 and 29.2 cm), to the nearest cm²? | 1,170 | 1170; 372.36π | 1. π(R² − r²). 2. 1,225 − 852.64. 3. 372.36π. | 372.36π ≈ 1,169.8 → 1,170 cm². | 106 → `annulus-difference-first` → "Square each radius first." |
| `ar-ratio` | circle-area | Advanced | number | How many times the 27.5's side area is the 29er's, to the nearest 0.01? (Radii 36.9 and 35 cm.) | 1.11 | 1.11 | 1. Areas of similar figures scale by k². 2. k = 36.9 ÷ 35. 3. Square it. | (36.9 ÷ 35)² ≈ 1.1115 → 1.11, about 11% more. | 1.05 → `area-ratio-not-squared` → "That's the radius ratio. Areas use its square." |
| `ar-sector-disc` | sector-area | Intermediate | number | A 45° sector of the 29er's whole disc, to the nearest cm²? | 535 | 535; 170.20125π | 1. 45 ÷ 360 = ⅛. 2. ⅛ × 4,277.6. 3. Round. | 1,361.61π ÷ 8 ≈ 534.7 → 535 cm². | 1,069 → `semicircle-180` → "Divide by 360: 45° is ⅛ of a turn." |
| `ar-sector-q` | sector-area | Intermediate | number | The graphic fills a 90° sector of the 29er's band. Its area, to the nearest cm²? | 310 | 310; 98.6π | 1. ¼ of the band. 2. 394.4π ÷ 4. 3. 98.6π. | 98.6π ≈ 309.8 → 310 cm². | 1,239 → `whole-not-part` → "Only a quarter of the band." · 620 → `semicircle-180` → "90 ÷ 360 = ¼." |
| `ar-sector-45` | sector-area | Intermediate | number | A smaller graphic fills a 45° sector of the band. Area, to the nearest cm²? | 155 | 155; 49.3π | 1. ⅛ of the band. 2. 394.4π ÷ 8. 3. Round. | 49.3π ≈ 154.9 → 155 cm². | 310 → `semicircle-180` → "45 ÷ 360 = ⅛." |
| `ar-graphic-angle` | sector-area | Advanced | number | A graphic covers 103.3 cm² of the 29er's band. What angle does its sector span, to the nearest degree? | 30 | 30 | 1. Fraction of the band. 2. 103.3 ÷ 1,239.0. 3. × 360. | 360 × 103.3 ÷ 394.4π ≈ 30.0°. | 15 → `semicircle-180` → "Multiply the fraction by 360." |
| `kc-ar-1` | circle-area | Beginner | number | A circle has radius 10 cm. Area, to the nearest cm²? | 314 | 314; 100π | 1. πr². 2. 100π. 3. Round. | 100π ≈ 314.2 → 314 cm². | 63 → `c-for-area` → "That's 2πr." · 1,257 → `d-for-r-area` → "Square the radius." |
| `kc-ar-2` | composite-circles | Intermediate | number | A band between circles of radius 10 and 6 cm. Area, to the nearest cm²? | 201 | 201; 64π | 1. π(R² − r²). 2. 100 − 36. 3. 64π. | 64π ≈ 201.1 → 201 cm². | 50 → `annulus-difference-first` → "Square first: 100 − 36." |
| `kc-ar-3` | sector-area | Intermediate | number | A 90° sector of a circle of radius 12 cm. Area, to the nearest cm²? | 113 | 113; 36π | 1. ¼ of πr². 2. 144π ÷ 4. 3. 36π. | 36π ≈ 113.1 → 113 cm². | 226 → `semicircle-180` → "90 ÷ 360 = ¼." |

### Lesson 5: Ground, Wall and Ledge

| ID | Skill | Level | Type | Prompt | Answer | Accepted forms | Hints (1 → 3) | Solution | Traps (value → code → feedback) |
|---|---|---|---|---|---|---|---|---|---|
| `ts-perp` | tangent-properties | Beginner | number | The floor is tangent to the tire at C. What's the angle between the radius OC and the floor, in degrees? | 90 | 90 | 1. A tangent and the radius at its point. 2. Perpendicular. 3. Degrees. | A tangent is perpendicular to the radius at the point of contact: 90°. | 180 → `tangent-not-perpendicular` → "The radius meets the tangent at a right angle." · 45 → `tangent-not-perpendicular` → "It's a right angle." |
| `ts-hub-height` | tangent-properties | Beginner | number | So how high above a flat floor is the 29er's hub, in mm? | 369 | 369 | 1. Straight up from C. 2. That's a radius. 3. 738 ÷ 2. | The radius: 369 mm. | 738 → `d-vs-r` → "The hub is the centre: one radius up." |
| `ts-wall` | tangent-segments | Intermediate | number | The 27.5 (r = 350 mm) leans against the shop wall, touching the floor and the wall. How far from the corner is the point where it touches the floor? | 350 | 350 | 1. Both radii are perpendicular to their tangents. 2. Four right angles: a square. 3. Side = r. | The radii and the two tangent segments make a square, so 350 mm. Both tangent segments from the corner are equal. | 700 → `d-vs-r` → "The square's side is the radius." |
| `ts-tangent-angle` | tangent-properties | Intermediate | number | Two tangents from a point meet at 70°. What's the central angle between their contact points? | 110 | 110 | 1. The shape has two right angles. 2. Its angles add to 360°. 3. 360 − 90 − 90 − 70. | 180 − 70 = 110°. | 70 → `tangent-angle-same` → "The angles at the point and at the centre add to 180°." · 20 → `tangent-angle-complement` → "They're supplementary, not complementary." |
| `ts-tangent-len` | tangent-segments | Advanced | number | A work-stand foot P is 370 mm from the 27.5's hub. How long is the tangent from P to the tire? | 120 | 120 | 1. The radius meets the tangent at 90°. 2. A right triangle: hypotenuse 370, leg 350. 3. √(370² − 350²). | √(136,900 − 122,500) = √14,400 = 120 mm. | 20 → `no-right-angle` → "Use the right triangle: 370² − 350²." · 720 → `added-lengths` → "The tangent is a leg of a right triangle." |
| `ts-equal` | tangent-segments | Intermediate | choice | From P, a second tangent touches the other side of the tire. How long is it? Options: 120 mm, the same; longer; shorter; you can't tell. | 120 mm, the same | — | 1. Two tangents from one point. 2. Same right triangle, mirrored. 3. Equal. | Tangent segments from the same point are equal: 120 mm. | any other → `tangents-unequal` → "Both tangents from P are the same length." |
| `ts-secant-tangent` | secant-angles-segments | Advanced | number | From P, a line through the hub crosses the tire at A (20 mm from P) and B (720 mm from P). Use tangent² = PA × PB to find the tangent, in mm. | 120 | 120 | 1. PA × PB. 2. 20 × 720 = 14,400. 3. √. | √(20 × 720) = 120 mm, the same as before ✓. | 370 → `secant-average` → "Multiply the pieces, then take the root." · 700 → `secant-difference` → "Multiply PA × PB." |
| `ts-ledge-x` | secant-angles-segments | Advanced | number | The 29er (diameter 738 mm) touches the ground and the top edge of a 100 mm square ledge (A6). How far ahead of the contact point is the edge, to the nearest mm? Use x² = h(2r − h). | 253 | 253 | 1. Two chords cross: x × x = 100 × (738 − 100). 2. 63,800. 3. √. | x = √(100 × 638) = √63,800 ≈ 252.6 → 253 mm. | 63,800 → `no-root` → "That's x². Take the square root." · 272 → `chord-whole-diameter` → "The other piece is 2r − h = 638, not 738." · 192 → `chord-radius-only` → "Use 2r − h, from the whole diameter." |
| `ts-ledge-27` | secant-angles-segments | Advanced | number | And the 27.5 (diameter 700 mm)? | 245 | 245 | 1. x² = 100 × 600. 2. 60,000. 3. √. | √60,000 ≈ 244.9 → 245 mm. | 60,000 → `no-root` → "Take the square root." · 265 → `chord-whole-diameter` → "Use 2r − h = 600." |
| `ts-ledge-compare` | secant-angles-segments | Intermediate | choice | Which wheel meets the edge farther ahead, so its path up the edge is less steep? Options: the 29er; the 27.5; the same. | the 29er | — | 1. Compare 253 and 245. 2. Farther ahead. 3. Less steep. | 253 > 245: the 29er, about 8 mm farther. That's F4's "angle of curve", in numbers. | the 27.5 / the same → `ledge-compare` → "The bigger radius gives the bigger x." |
| `ts-chords-angle` | secant-angles-segments | Intermediate | number | On the rim template, chords 0–12 and 4–20 cross inside the circle. What angle do they make, facing the arc from hole 0 to hole 4? | 67.5 | 67.5; 135/2 | 1. Half the sum of the two arcs. 2. Arc 0→4 = 45°, arc 12→20 = 90°. 3. ½(45 + 90). | ½(45 + 90) = 67.5°. | 135 → `chord-angle-not-halved` → "Halve the sum." · 22.5 → `outside-rule-inside` → "Inside the circle, add the arcs; the difference is for outside." |
| `ts-secant-out` | secant-angles-segments | Advanced | number | Two secants from an outside point cut arcs of 135° (far) and 45° (near). The angle between them? | 45 | 45 | 1. Outside: half the difference. 2. 135 − 45 = 90. 3. Half. | ½(135 − 45) = 45°. | 90 → `inside-rule-outside` → "Outside the circle, halve the difference: ½ × 90." · 180 → `inside-rule-outside` → "Outside, subtract the arcs." |
| `ts-write` | secant-angles-segments | Advanced | written | Write two or three sentences for the customer: what does x² = h(2r − h) show about a bigger wheel and a square step? | (saved, not graded) | — | 1. Which wheel had the bigger x? 2. What does a bigger x do to the path up the edge? 3. Keep it to geometry. | A model answer: "For the same step, a bigger radius gives a bigger x, so the bigger wheel meets the edge farther ahead and its path up is less steep. That's what 'angle of curve' means in numbers. It's geometry only, not riding advice." | — |
| `kc-ts-1` | tangent-segments | Beginner | number | A circle has radius 5. A tangent from P is 12 long. How far is P from the centre? | 13 | 13 | 1. Right angle at the contact point. 2. 5² + 12². 3. √169. | √(25 + 144) = 13. | 17 → `added-lengths` → "Use the Pythagorean theorem." · 7 → `no-right-angle` → "Use the Pythagorean theorem." |
| `kc-ts-2` | tangent-segments | Beginner | choice | Two tangents from P: one is 15 long. The other? Options: 15; 30. | 15 | — | 1. Tangents from one point. 2. Equal. 3. 15. | Equal tangent segments: 15. | 30 → `tangents-unequal` → "They're equal, not doubled." |
| `kc-ts-3` | secant-angles-segments | Intermediate | number | Two chords cross. One is cut into 4 and 9. The other has a piece of 6. Its other piece? | 6 | 6 | 1. a × b = c × d. 2. 4 × 9 = 36. 3. 36 ÷ 6. | 4 × 9 = 6 × d, so d = 6. | 13.5 → `chord-segments-swapped` → "Multiply the first chord's two pieces: 4 × 9." · 7 → `chord-add` → "Multiply, don't add." |

### Final certification (15 items; four rounds, the same items with new numbers; A10 has every round's values)

The floating calculator steps aside on the final, so every value can be found by hand. π answers are accepted in terms of π (the "π form" column in A10) or as a decimal to the nearest whole unit.

| ID | Lesson | Skills | Level | Type | Prompt (round values in braces) | Answer | Traps |
|---|---|---|---|---|---|---|---|
| `f-cf-c` | 1 | `find-circumference` | Beginner | number | A wheel is {d} mm across. Its circumference, in terms of π or to the nearest mm? | {dπ} | ½dπ → `half-circumference` · 2dπ → `c-2pi-d` |
| `f-cf-r` | 1 | `find-radius` | Intermediate | number | A wheel's circumference is {k}π mm. Its radius, in mm? | {k ÷ 2} | k → `d-vs-r` · kπ ÷ 2 → `kept-pi` |
| `f-cf-roll` | 1 | `rolling-distance` | Intermediate | number | A wheel rolls {C} mm per turn. How far does it go in {n} turns, in metres? | {C × n ÷ 1,000} | half of it → `half-circumference` · C × n (mm) → `turns-units` |
| `f-al-len` | 2 | `arc-length-degrees` | Intermediate | number | On a circle {d} mm across, how long is a {θ}° arc, in terms of π or to the nearest mm? | {(θ ÷ 360) × dπ} | θ ÷ 180 → `semicircle-180` · with r → `half-circumference` |
| `f-al-measure` | 2 | `arc-measure` | Beginner | number | A rim has {n} evenly spaced holes. What's the measure of an arc spanning {k} gaps, in degrees? | {360k ÷ n} | 180k ÷ n → `semicircle-180` · k → `count-not-degrees` |
| `f-al-app` | 2 | `arc-applications` | Intermediate | number | A wheel rolls {C} mm per turn. It rolls {s} mm. Through what angle does it turn, in degrees? | {360s ÷ C} | 180s ÷ C → `semicircle-180` · s ÷ C → `turns-not-degrees` |
| `f-ca-central` | 3 | `central-angles` | Beginner | number | A rim has {n} evenly spaced holes. What's the central angle between hole 0 and hole {j} (clockwise)? | {360j ÷ n} | j → `count-not-degrees` · 360 − it → `minor-major` |
| `f-ca-ins` | 3 | `inscribed-angles` | Intermediate | number | An inscribed angle intercepts a {a}° arc. Its measure? | {a ÷ 2} | a → `inscribed-equals-arc` · 2a → `inscribed-double` |
| `f-ca-quad` | 3 | `inscribed-polygons` | Intermediate | number | An inscribed quadrilateral has a {q}° angle. The angle opposite it? | {180 − q} | q → `opposite-equal` · 360 − q → `opposite-360` |
| `f-ar-circle` | 4 | `circle-area` | Beginner | number | A circle has radius {r} cm. Its area, in terms of π or to the nearest cm²? | {r²π} | 2rπ → `c-for-area` · 4r²π → `d-for-r-area` |
| `f-ar-sector` | 4 | `sector-area` | Intermediate | number | A {θ}° sector of a circle of radius {r} cm. Its area, in terms of π or to the nearest cm²? | {(θ ÷ 360)r²π} | θ ÷ 180 → `semicircle-180` · (θ ÷ 360) × 2rπ → `c-for-area` |
| `f-ar-annulus` | 4 | `composite-circles` | Intermediate | number | A band between circles of radius {R} and {r} cm. Its area, in terms of π or to the nearest cm²? | {(R² − r²)π} | (R − r)²π → `annulus-difference-first` · R²π → `whole-not-part` |
| `f-ts-tangent` | 5 | `tangent-segments`, `tangent-properties` | Intermediate | number | A circle has radius {r} mm. P is {d} mm from its centre. How long is the tangent from P? | {√(d² − r²)} | d − r → `no-right-angle` · d + r → `added-lengths` |
| `f-ts-angle` | 5 | `tangent-properties` | Intermediate | number | Two tangents from a point meet at {t}°. The central angle between the contact points? | {180 − t} | t → `tangent-angle-same` · 90 − t → `tangent-angle-complement` |
| `f-ts-chord` | 5 | `secant-angles-segments` | Intermediate | number | Two chords cross. One is cut into {a} and {b}. The other has a piece of {c}. Its other piece? | {ab ÷ c} | bc ÷ a → `chord-segments-swapped` · a + b − c → `chord-add` |

## A8. Misconceptions

| Code | Misconception | Where it shows up | Feedback that fixes it |
|---|---|---|---|
| `half-circumference` | Uses πr for a circumference (or r where d belongs in an arc) | L1, L2, final | "With the diameter, C = πd; with the radius, C = 2πr." |
| `c-2pi-d` | Uses 2πd | L1, L2, final | "2π goes with the radius only." |
| `pi-rounded` | Uses 3.14 (or 3) for π and gets a rounded-off answer | every π item | "Use the π key and round at the end." |
| `one-side-only` | Adds the tire height once (or forgets to halve both sides) | L1 | "Across the wheel you pass through the tire twice." |
| `tire-four-times` | Adds the tire height four times | L1 | "Once at the top, once at the bottom." |
| `rim-not-tire` | Uses the rim's circle for the whole wheel | L1 | "The wheel's outside is the tire." |
| `label-is-measure` | Treats "29 inches" as a measurement | L1 | "The inch size is a code for the approximate outside diameter (F2)." |
| `diff-no-pi` | Subtracts diameters when the distance per turn is asked for | L1 | "Each turn rolls a circumference: × π." |
| `d-vs-r` | Gives the diameter for the radius or the reverse | L1, L5, final | "r = d ÷ 2; the hub is one radius up." |
| `multiply-not-divide` | Multiplies by π going from C to d | L1 | "d = C ÷ π." |
| `turns-units` | Mixes km, m and mm | L1, final | "Put both lengths in the same unit first." |
| `setting-ignored` | Gives the true distance when the sensor's setting is asked for | L1 | "The sensor multiplies turns by the number it's set to." |
| `kept-pi` | Leaves π in when the answer has none (C = kπ → r = k ÷ 2) | final | "kπ = 2πr, so the π cancels: r = k ÷ 2." |
| `semicircle-180` | Divides by 180 instead of 360 | L2, L4, final | "A full turn is 360°." |
| `gap-inverted` | Divides gaps by degrees | L2 | "Degrees ÷ gaps." |
| `count-not-degrees` | Gives the number of gaps as the angle | L2, L3, final | "Gaps × the angle per gap." |
| `minor-major` | Mixes the minor and major arcs | L2, L3, final | "Minor: the short way; major: 360° minus it." |
| `whole-not-part` | Gives the whole circle when a part is asked for | L2, L4, final | "Take the fraction: angle ÷ 360, or subtract the inside circle." |
| `straight-not-arc` | Uses the straight line instead of the arc rolled | L2 | "The tire rolls along its arc." |
| `turns-not-degrees` | Gives the fraction of a turn as the angle | L2, final | "× 360 for degrees." |
| `inscribed-equals-arc` | Takes an inscribed angle as equal to its arc | L3, L5, final | "An inscribed angle is half its arc." |
| `inscribed-double` | Doubles instead of halving (or halves going from angle to arc) | L3, final | "Angle → arc: double. Arc → angle: halve." |
| `vertex-position` | Thinks moving the vertex along the circle changes the angle | L3 | "Same arc, same inscribed angle." |
| `diameter-angle` | Doesn't see that an angle on a diameter is 90° | L3 | "A semicircle is 180°: half is 90°." |
| `opposite-equal` | Thinks opposite angles of an inscribed quadrilateral are equal | L3, final | "They add to 180°." |
| `opposite-360` | Thinks they add to 360° | L3, final | "Opposite angles add to 180°." |
| `opposite-pairs` | Checks adjacent angles instead of opposite ones | L3 | "Add the angles across from each other." |
| `interior-vs-central` | Confuses a polygon's central angle with its interior angle | L3 | "Central: 360 ÷ n. Interior: 180 − that." |
| `angle-sum-polygon` | Gives the sum of the angles instead of one | L3 | "Divide the sum by the number of angles." |
| `c-for-area` | Uses the circumference for an area | L4, final | "Area is πr²." |
| `d-for-r-area` | Squares the diameter | L4, final | "Square the radius." |
| `annulus-difference-first` | Computes π(R − r)² | L4, final | "Square each radius, then subtract." |
| `area-ratio-not-squared` | Uses the radius ratio for areas | L4 | "Areas scale by the square of the ratio." |
| `tangent-not-perpendicular` | Thinks the radius meets the tangent at another angle | L5 | "Radius ⊥ tangent at the point of contact." |
| `tangent-angle-same` | Takes the tangents' angle as the central angle | L5, final | "They add to 180°." |
| `tangent-angle-complement` | Uses 90° instead of 180° | L5, final | "Supplementary, not complementary." |
| `no-right-angle` | Subtracts d − r for the tangent | L5, final | "Right triangle: √(d² − r²)." |
| `added-lengths` | Adds lengths instead of using the Pythagorean theorem | L5, final | "Use a² + b² = c²." |
| `tangents-unequal` | Thinks two tangents from one point differ | L5 | "Tangent segments from one point are equal." |
| `secant-average` | Averages the secant's pieces | L5 | "tangent² = PA × PB." |
| `secant-difference` | Subtracts the secant's pieces | L5 | "Multiply them." |
| `no-root` | Stops at x² | L5 | "Take the square root." |
| `chord-whole-diameter` | Uses 2r instead of 2r − h | L5 | "The diameter is cut into h and 2r − h." |
| `chord-radius-only` | Uses r instead of 2r − h | L5 | "The other piece runs to the far side of the circle: 2r − h." |
| `ledge-compare` | Thinks the smaller wheel reaches the edge farther ahead | L5 | "A bigger radius gives a bigger x." |
| `chord-angle-not-halved` | Adds the arcs without halving | L5 | "Half the sum." |
| `outside-rule-inside` | Uses the difference for chords crossing inside | L5 | "Inside: half the sum." |
| `inside-rule-outside` | Uses the sum (or no halving) for secants from outside | L5 | "Outside: half the difference." |
| `chord-segments-swapped` | Multiplies the wrong pieces | L5, final | "The two pieces of one chord multiply." |
| `chord-add` | Adds or subtracts pieces | L5, final | "a × b = c × d." |

## A9. Assessment and mastery

- **Final certification:** 15 questions, 3 per lesson, as listed in A7.
  - There are four rounds, A to D, each with new numbers. A student who fails a round gets the next.
  - **Pass: 12 of 15** right on the first try, without the solution shown.
  - **Calculator-free:** every value is whole, or a whole multiple of π, or a Pythagorean triple (A10).
  - No computed final value repeats any lesson answer (checked in A10.1).
- **Skills in the final:** all 15. The A7 final table maps each item to its skills.
- **Mastery:**
  - a lesson is complete when every guided, check and practice question in it is answered (badge)
  - the unit is complete when all five badges are earned and the final is passed (**Wheel Bench Technician**)
  - like every Mathlete lab, it shows practice, first tries, hints and slips, and makes no mastery claim
- **The artifact: Know Your Wheel.** One printable Letter page built from the student's saved work, with no recalculation:
  - **Two cards side by side,** one per wheel, each with the wheel drawn to scale: the tire, the rim circle, the 32 holes and the shaded graphic sector.
  - **On each card:**
    - **Size:** the rim and the outer diameter (`cf-outer-d`, `cf-27-d`).
    - **Circumference:** the value (`cf-29`, `cf-27`), and the 29er's chart check (`cf-chart`).
    - **Spoke holes:** the gap angle and arc (`al-gap-angle`, `al-gap-len`).
    - **The band:** its area (`ar-band`, `ar-band-27`), and the graphic's area (`ar-sector-q`).
    - **The ledge:** x for a 100 mm step (`ts-ledge-x`, `ts-ledge-27`).
  - **Below the cards:** the student's `ts-write` answer and the Sources card (F1–F4).
  - **Disclaimers:** all five.

## A10. Answer keys (verified)

Every value below was computed by the script in A10.1, run on 2026-12-06, using:
- the lesson kit's exact fractions (`learning-lab/lesson-kit/frac.js`) for every π coefficient, arc fraction and angle
- `polygons.js` (`regularExterior`, `regularInterior`) for the 32 holes and the octagon
- `triangles.js` (`sqrtExact`, `hypotenuse`) for every tangent and ledge length

π is used in floating point only for the final rounding.

```
node true-round-keys.mjs "$PWD"      # run from the repository root; exit 0
Checks: 459 passed, 0 failed.
```

The script checks:
- **The model:** the diameters, circumferences, chart difference, gap, bands, ledge reach and the tangent from P, plus a coordinate check of the ledge.
- **Every lesson number answer:**
  - it matches the A7 table
  - its exact value is accepted by the A7 tolerance
  - it isn't within 0.05 of a rounding boundary
  - every trap is more than the kit's 1.5% from it and outside its tolerance
- **Every computable choice item:** each option's truth is computed, and exactly one is right.
- **Every practice space, sheet by sheet:** no trap equals its answer, and there are at least 24 sheets.
- **Every final round:**
  - every value is exact or safely rounded
  - every trap is more than 1.5% from its answer
  - no final value repeats a lesson answer
  - every π item has a whole π coefficient
  - every tangent round is a Pythagorean triple

`cf-why-label` and `ts-write` have no computable answer and are checked by review. Each `cf-why-label` option except the right one is a named misconception.

**The model:** as A5. Key values:
- diameters 738 and 700 mm; circumferences 738π ≈ 2,318.5 and 700π ≈ 2,199.1 mm
- the chart check: 2,326 − 2,318.5 ≈ 7.5 mm (0.3%)
- the gap: 11.25° and 61.1 mm on the 622 mm circle
- the bands: 394.4π ≈ 1,239.0 and 372.36π ≈ 1,169.8 cm²
- the ledge reach (h = 100): 252.6 and 244.9 mm
- the tangent from P: 120 mm (PA × PB = 20 × 720)

**The final, rounds A–D** (answer, π form where there is one, and traps):

| Item | A | B | C | D |
|---|---|---|---|---|
| `f-cf-c` | d 650 → 2,042 (650π; traps 1,021, 4,084) | 680 → 2,136 (680π; 1,068, 4,273) | 720 → 2,262 (720π; 1,131, 4,524) | 760 → 2,388 (760π; 1,194, 4,775) |
| `f-cf-r` | 684π → 342 (684; 1,074.4) | 652π → 326 (652; 1,024.2) | 748π → 374 (748; 1,175.0) | 604π → 302 (604; 948.8) |
| `f-cf-roll` | 2,100 mm × 1,000 → 2,100 m (1,050; 2,100,000) | 2,250 × 800 → 1,800 (900; 1,800,000) | 2,000 × 1,200 → 2,400 (1,200; 2,400,000) | 2,300 × 600 → 1,380 (690; 1,380,000) |
| `f-al-len` | d 640, 135° → 754 (240π; 1,508, 377) | 648, 150° → 848 (270π; 1,696.5, 424.1) | 600, 270° → 1,414 (450π; 2,827.4, 706.9) | 720, 75° → 471 (150π; 942.5, 235.6) |
| `f-al-measure` | 36 holes, 7 gaps → 70 (35; 7) | 24, 5 → 75 (37.5; 5) | 32, 9 → 101.25 (50.63; 9) | 24, 7 → 105 (52.5; 7) |
| `f-al-app` | C 2,400, s 1,000 → 150 (75; 0.42) | 2,000, 1,100 → 198 (99; 0.55) | 1,800, 300 → 60 (30; 0.17) | 2,250, 1,500 → 240 (120; 0.67) |
| `f-ca-central` | 32 holes, hole 10 → 112.5 (10; 247.5) | 24, 10 → 150 (10; 210) | 36, 7 → 70 (7; 290) | 32, 14 → 157.5 (14; 202.5) |
| `f-ca-ins` | 132° → 66 (132; 264) | 154° → 77 (154; 308) | 94° → 47 (94; 188) | 172° → 86 (172; 344) |
| `f-ca-quad` | 103° → 77 (103; 257) | 77° → 103 (77; 283) | 121° → 59 (121; 239) | 69° → 111 (69; 291) |
| `f-ar-circle` | r 23 → 1,662 (529π; 144.5, 6,647.6) | 29 → 2,642 (841π; 182.2, 10,568.3) | 33 → 3,421 (1,089π; 207.3, 13,684.8) | 17 → 908 (289π; 106.8, 3,631.7) |
| `f-ar-sector` | r 18, 60° → 170 (54π; 339.3, 18.8) | 24, 45° → 226 (72π; 452.4, 18.8) | 12, 140° → 176 (56π; 351.9, 29.3) | 30, 30° → 236 (75π; 471.2, 15.7) |
| `f-ar-annulus` | 25 and 19 → 829 (264π; 113.1, 1,963.5) | 30 and 22 → 1,307 (416π; 201.1, 2,827.4) | 33 and 28 → 958 (305π; 78.5, 3,421.2) | 28 and 23 → 801 (255π; 78.5, 2,463.0) |
| `f-ts-tangent` | r 210, d 350 → 280 (140; 560) | 360, 390 → 150 (30; 750) | 240, 510 → 450 (270; 750) | 280, 350 → 210 (70; 630) |
| `f-ts-angle` | 64° → 116 (64; 26) | 52° → 128 (52; 38) | 48° → 132 (48; 42) | 38° → 142 (38; 52) |
| `f-ts-chord` | 6, 10, 4 → 15 (6.67; 12) | 8, 9, 6 → 12 (6.75; 11) | 4, 15, 6 → 10 (22.5; 13) | 7, 12, 4 → 21 (6.86; 15) |

**Practice spaces** (A6 item 9), each checked sheet by sheet:

| Kind | Sheets | Range | Traps |
|---|---|---|---|
| `p-cf-circ` | 27 | d 500–800 mm in tens, safe rounding only | dπ ÷ 2; 2dπ |
| `p-cf-radius` | 26 | C 1,700–2,450 mm in 25s, safe rounding only | C ÷ π; C ÷ 4π |
| `p-al-arc` | 29 | d {600, 622, 700, 740} × θ {30, 45, 60, 90, 120, 135, 150, 270}, safe rounding only | θ ÷ 180; with r |
| `p-al-gap` | 24 | {24, 32, 36} holes × 1–8 gaps | 180k ÷ n; k |
| `p-ca-ins` | 28 | arcs 30–300° in tens | the arc; twice the arc |
| `p-ca-quad` | 33 | 58–124° in twos, not 90° | the same angle; 360 − it |
| `p-ar-circle` | 28 | r 5–40 cm, safe rounding only | 2rπ; 4r²π |
| `p-ar-sector` | 34 | r {10, 12, 15, 20, 24, 30} × θ {30, 45, 60, 90, 120, 135}, to 0.1 | θ ÷ 180; with 2r |
| `p-ts-tangent` | 32 | 3-4-5, 5-12-13, 8-15-17, 7-24-25 × {10, 15, 20, 30}, either leg as the radius | d − r; d + r |
| `p-ts-chord` | 114 | a, b, c from 2–12 with ab ÷ c whole and ≤ 24, traps clear of the answer | bc ÷ a; a + b − c |

**Corrections to the research numbers.** The brief's verified facts (F1–F6) are used as given. Its proposed classroom numbers were adjusted:
- **The tire height:** the brief rounded the 2.3 in tire's 58.42 mm to 59 mm "for clean numbers" (a 740 mm diameter). To the nearest millimetre it's **58 mm**, so the spec uses **738 mm and 700 mm**. The chart check becomes 7.5 mm (0.3%) instead of 1 mm.
- **Following from that:**
  - the 27.5 is 700π ≈ 2,199.1 mm (the brief had about 2,202)
  - the radii in cm are 36.9 and 35
  - the 29er's band is 394.4π ≈ 1,239.0 cm² (the brief had about 1,249), and its quarter ≈ 309.8 cm²
  - the ledge reach is 252.6 and 244.9 mm (the brief had 253 and 245, rounded the same)
- **The loop:** 4.8 km instead of 4.65 km, so neither wheel's turn count sits near a rounding boundary: 2,070 and 2,180.
- **New fictional numbers:** the customer's rollout (2,262 mm), the work-stand point P (370 mm from the hub) and the secant pieces (20 and 720 mm).
- **Unchanged:** 622 and 584 mm (F1, F2), 2,326 mm (F3), 32 holes and 11.25°, the 61.1 mm gap, the 100 mm ledge and x² = h(2r − h).

### A10.1 The script

`true-round-keys.mjs`, run from the repository root with `node true-round-keys.mjs "$PWD"`:

```js
// True Round (Geometry U7, Circles): every number in the spec, recomputed.
// Run from the repository root: node true-round-keys.mjs "$PWD"
// π-multiples are kept exact as Frac coefficients (value = coef × π); only the final
// rounding to the prompt's place uses floating point.
const ROOT = process.argv[2];
const { Frac } = await import(ROOT + '/learning-lab/lesson-kit/frac.js');
const PG = await import(ROOT + '/learning-lab/lesson-kit/polygons.js');
const TR = await import(ROOT + '/learning-lab/lesson-kit/triangles.js');
const F = x => (x instanceof Frac ? x : Frac.of(x));
const N = x => Number(F(x));
const PI = Math.PI;
let pass = 0, fail = 0;
const ok = (name, cond, detail) => { cond ? pass++ : fail++; if (!cond) console.log('FAIL', name, detail === undefined ? '' : JSON.stringify(detail)); };
const near = (a, b, t = 1e-9) => Math.abs(a - b) <= t;
const TT = v => Math.max(0.01, Math.abs(v) * 0.015);            // the kit's trap tolerance (1.5%)
const apart = (a, b) => Math.abs(a - b) > TT(b) && Math.abs(a - b) > TT(a);
const r = (x, d = 0) => Math.round(x * 10 ** d) / 10 ** d;
// A rounded answer must not sit within 0.1 of a place's half-way point (so 2,324.78 → 2,325 is safe, x.49 isn't).
const safe = (x, d = 0) => { const s = x * 10 ** d; return Math.abs(s - Math.floor(s) - 0.5) > 0.05; };
const piv = c => N(c) * PI;                                        // coef·π → number

// ---------------------------------------------------------------- the model (A5)
const RIM29 = 622, RIM27 = 584;                // ISO bead seat diameters, mm (F1, F2)
const TIRE = 58;                               // a 2.3 in tire: 58.42 mm, rounded to 58 mm (A1)
ok('2.3 in = 58.42 mm → 58 mm (nearest mm)', near(2.3 * 25.4, 58.42, 1e-9) && r(2.3 * 25.4) === TIRE);
const D29 = RIM29 + 2 * TIRE, D27 = RIM27 + 2 * TIRE;               // 738, 700
ok('Outer diameters: 29er 738 mm, 27.5 700 mm', D29 === 738 && D27 === 700);
const R29 = D29 / 2, R27 = D27 / 2;                                 // 369, 350
const C29 = piv(D29), C27 = piv(D27);                               // 738π, 700π
ok('29er circumference 738π ≈ 2,318.50 mm; chart (F3) 2,326 mm; difference ≈ 7.5 mm (0.3%)', near(C29, 2318.495, 1e-3) && r(2326 - C29, 1) === 7.5 && r((2326 - C29) / 2326 * 100, 1) === 0.3);
ok('27.5 circumference 700π ≈ 2,199.11 mm', near(C27, 2199.115, 1e-3));
const HOLES = 32, GAP = PG.regularExterior(HOLES);                  // 11.25° (A4)
ok('32 spoke holes: 360 ÷ 32 = 11.25° per gap (the central angle of a regular 32-gon)', GAP.eq(F(45).div(4)));
const arcDeg = (i, j) => N(GAP.mul(((j - i) % HOLES + HOLES) % HOLES));   // the arc from hole i clockwise to hole j
const ins = (v, a, b) => {                                          // inscribed angle at hole v with sides to holes a and b: half the arc a→b that doesn't contain v
  const ab = arcDeg(a, b), contains = arcDeg(a, v) < ab && arcDeg(a, v) > 0;
  return (contains ? 360 - ab : ab) / 2;
};
// cm for areas (A5): 29er r 36.9, rim r 31.1; 27.5 r 35, rim r 29.2
const A = { r29: F(36.9), rim29: F(31.1), r27: F(35), rim27: F(29.2) };
const sq = x => F(x).mul(F(x));
const band29 = sq(A.r29).sub(sq(A.rim29)), band27 = sq(A.r27).sub(sq(A.rim27));   // coefs of π
ok('Sidewall bands: 29er 394.4π cm², 27.5 372.36π cm²', band29.eq(F(394.4)) && band27.eq(F(372.36)));
// tangents and the ledge
const LEDGE = 100;
const reach = (rr, h) => TR.sqrtExact(F(h).mul(F(2 * rr - h)));      // x² = h(2r − h): intersecting chords
const x29 = reach(R29, LEDGE), x27 = reach(R27, LEDGE);
ok('Ledge reach: 29er √63800 ≈ 252.59 mm, 27.5 √60000 ≈ 244.95 mm', near(x29.value, Math.sqrt(63800)) && near(x27.value, Math.sqrt(60000)));
ok('Coordinates agree: a circle of radius r on the ground through (x, h)', near(x29.value ** 2 + (LEDGE - R29) ** 2, R29 ** 2, 1e-6));
const tangentLen = (d, rr) => TR.sqrtExact(F(d).mul(F(d)).sub(F(rr).mul(F(rr))));
ok('27.5 tangent from P: PO 370, r 350 → 120 (12-35-37 × 10)', tangentLen(370, R27).coef.eq(120) && tangentLen(370, R27).rad === 1);
ok('Secant through the centre from P: PA 20, PB 720, PA·PB = 120²', (370 - 350) * (370 + 350) === 120 * 120);

// ---------------------------------------------------------------- lesson number items
// [id, exact value, place (decimals; null = exact), [traps]]
const NUM = [
  // Lesson 1: Circumference
  ['cf-rim-c', piv(RIM29), 0, [piv(RIM29 / 2), piv(2 * RIM29), 3 * RIM29]],
  ['cf-outer-d', D29, null, [RIM29 + TIRE, RIM29 + 4 * TIRE]],
  ['cf-29', C29, 1, [piv(R29), piv(2 * D29)]],
  ['cf-chart', 2326 - C29, 1, [2326 - piv(RIM29)]],
  ['cf-27-d', D27, null, [RIM27 + TIRE]],
  ['cf-27', C27, 0, [piv(R27), piv(2 * D27)]],
  ['cf-diff', piv(D29 - D27), 0, [D29 - D27, piv((D29 - D27) / 2)]],
  ['cf-rollout-d', 2262 / PI, 0, [2262 / (2 * PI), 2262 * PI]],
  ['cf-rollout-r', 2262 / (2 * PI), 0, [2262 / PI]],
  ['cf-rollout-tire', (2262 / PI - RIM29) / 2, 0, [2262 / PI - RIM29]],
  ['cf-turns', 4800000 / C29, -1, [4800000 / piv(R29), 4800 / C29]],
  ['cf-turns-27', 4800000 / C27, -1, [4800000 / piv(R27)]],
  ['cf-sensor', 1500 * C29 / 1e6, 1, [1500 * piv(R29) / 1e6, 1500 * D29 / 1e6]],
  ['cf-wrong-setting', 1500 * 2199 / 1e6, 1, [1500 * 2318 / 1e6]],
  ['kc-cf-1', piv(640), 0, [piv(320), piv(1280)]],
  ['kc-cf-2', 1885 / PI, 0, [1885 / (2 * PI)]],
  ['kc-cf-3', 400 * 2318 / 1000, 0, [400 * 2318 / 2000, 400 * 2318]],
  // Lesson 2: Arc Length
  ['al-gap-angle', N(GAP), null, [180 / 32, 32 / 360]],
  ['al-arc-8', arcDeg(0, 8), null, [8, 270]],
  ['al-major', 360 - arcDeg(0, 8), null, [90]],
  ['al-gap-len', piv(F(RIM29).div(32)), 1, [piv(F(RIM29 / 2).div(32)), piv(F(2 * RIM29).div(32))]],
  ['al-quarter', piv(F(D29).div(4)), 0, [C29, piv(F(R29).div(4))]],
  ['al-valve', piv(R29), 0, [D29, C29]],
  ['al-arc-deg', piv(F(D29).mul(120).div(360)), 0, [piv(F(D29).mul(120).div(180)), piv(F(R29).mul(120).div(360))]],
  ['al-angle-from-arc', 360 * 1000 / C29, 0, [180 * 1000 / C29, 1000 / C29]],
  ['al-decal', 360 * 100 / piv(RIM29), 1, [360 * 100 / piv(RIM29 / 2)]],
  ['al-holes-for-arc', 56.25 / N(GAP), null, [56.25 / 32]],
  ['kc-al-1', arcDeg(0, 4), null, [4]],
  ['kc-al-2', piv(F(600).div(6)), 0, [piv(F(600).div(3)), piv(F(300).div(6))]],
  ['kc-al-3', piv(F(D27).div(4)), 0, [piv(F(R27).div(4))]],
  // Lesson 3: Central and Inscribed Angles
  ['ca-central', arcDeg(0, 4), null, [4]],
  ['ca-central-12', arcDeg(0, 12), null, [12, 225]],
  ['ca-inscribed', ins(16, 0, 8), null, [90, 180]],
  ['ca-diameter', ins(5, 0, 16), null, [180, 45]],
  ['ca-gaps-ins', ins(0, 10, 14), null, [45, 11.25]],
  ['ca-arc-from-ins', 2 * 33.75, null, [33.75 / 2, 33.75]],
  ['ca-tri-h0', ins(0, 8, 20), null, [135]],
  ['ca-tri-h20', ins(20, 0, 8), null, [90]],
  ['ca-quad', 180 - ins(6, 14, 0), null, [ins(6, 14, 0), 360 - ins(6, 14, 0)]],
  ['ca-octagon', N(PG.regularInterior(8)), null, [45, 1080]],
  ['kc-ca-1', 100 / 2, null, [100, 200]],
  ['kc-ca-2', 90, null, [180]],
  ['kc-ca-3', 180 - 112, null, [112, 248]],
  // Lesson 4: Area of Circles (cm²)
  ['ar-wheel', piv(sq(A.r29)), 0, [piv(A.r29.mul(2)), piv(sq(73.8)), piv(A.r29)]],
  ['ar-rim', piv(sq(A.rim29)), 0, [piv(sq(62.2)), piv(A.rim29.mul(2))]],
  ['ar-band', piv(band29), 0, [piv(sq(A.r29.sub(A.rim29))), piv(sq(A.r29))]],
  ['ar-band-27', piv(band27), 0, [piv(sq(A.r27.sub(A.rim27)))]],
  ['ar-sector-q', piv(band29.div(4)), 0, [piv(band29), piv(band29.div(2))]],
  ['ar-sector-45', piv(band29.div(8)), 0, [piv(band29.div(4))]],
  ['ar-sector-disc', piv(sq(A.r29).div(8)), 0, [piv(sq(A.r29).div(4))]],
  ['ar-ratio', N(sq(A.r29).div(sq(A.r27))), 2, [N(A.r29.div(A.r27))]],
  ['ar-graphic-angle', 103.3 / piv(band29) * 360, 0, [103.3 / piv(band29) * 180]],
  ['kc-ar-1', piv(100), 0, [piv(20), piv(400)]],
  ['kc-ar-2', piv(100 - 36), 0, [piv(16)]],
  ['kc-ar-3', piv(F(144).div(4)), 0, [piv(F(144).div(2))]],
  // Lesson 5: Tangents and Secants
  ['ts-perp', 90, null, [180, 45]],
  ['ts-hub-height', R29, null, [D29]],
  ['ts-wall', R27, null, [D27]],
  ['ts-tangent-angle', 180 - 70, null, [70, 20]],
  ['ts-tangent-len', tangentLen(370, R27).value, null, [370 - R27, 370 + R27]],
  ['ts-ledge-x', x29.value, 0, [LEDGE * (2 * R29 - LEDGE), Math.sqrt(LEDGE * 2 * R29), Math.sqrt(LEDGE * R29)]],
  ['ts-ledge-27', x27.value, 0, [LEDGE * (2 * R27 - LEDGE), Math.sqrt(LEDGE * 2 * R27)]],
  ['ts-chords-angle', (arcDeg(0, 4) + arcDeg(12, 20)) / 2, null, [arcDeg(0, 4) + arcDeg(12, 20), (arcDeg(12, 20) - arcDeg(0, 4)) / 2]],
  ['ts-secant-tangent', Math.sqrt(20 * 720), null, [(20 + 720) / 2, 720 - 20]],
  ['ts-secant-out', (135 - 45) / 2, null, [(135 + 45) / 2, 135 - 45]],
  ['kc-ts-1', TR.hypotenuse(5, 12).coef.valueOf() * 1, null, [17, 7]],
  ['kc-ts-3', 4 * 9 / 6, null, [9 * 6 / 4, 4 + 9 - 6]],
];
const KEY = {
  'cf-rim-c': 1954, 'cf-outer-d': 738, 'cf-29': 2318.5, 'cf-chart': 7.5, 'cf-27-d': 700, 'cf-27': 2199, 'cf-diff': 119, 'cf-rollout-d': 720,
  'cf-rollout-r': 360, 'cf-rollout-tire': 49, 'cf-turns': 2070, 'cf-turns-27': 2180, 'cf-sensor': 3.5, 'cf-wrong-setting': 3.3, 'kc-cf-1': 2011, 'kc-cf-2': 600,
  'kc-cf-3': 927, 'al-gap-angle': 11.25, 'al-arc-8': 90, 'al-major': 270, 'al-gap-len': 61.1, 'al-quarter': 580, 'al-valve': 1159, 'al-arc-deg': 773,
  'al-angle-from-arc': 155, 'al-decal': 18.4, 'al-holes-for-arc': 5, 'kc-al-1': 45, 'kc-al-2': 314, 'kc-al-3': 550, 'ca-central': 45, 'ca-central-12': 135,
  'ca-inscribed': 45, 'ca-diameter': 90, 'ca-gaps-ins': 22.5, 'ca-arc-from-ins': 67.5, 'ca-tri-h0': 67.5, 'ca-tri-h20': 45, 'ca-quad': 78.75, 'ca-octagon': 135,
  'kc-ca-1': 50, 'kc-ca-2': 90, 'kc-ca-3': 68, 'ar-wheel': 4278, 'ar-rim': 3039, 'ar-band': 1239, 'ar-band-27': 1170, 'ar-sector-q': 310,
  'ar-sector-45': 155, 'ar-sector-disc': 535, 'ar-ratio': 1.11, 'ar-graphic-angle': 30, 'kc-ar-1': 314, 'kc-ar-2': 201, 'kc-ar-3': 113, 'ts-perp': 90,
  'ts-hub-height': 369, 'ts-wall': 350, 'ts-tangent-angle': 110, 'ts-tangent-len': 120, 'ts-ledge-x': 253, 'ts-ledge-27': 245, 'ts-chords-angle': 67.5, 'ts-secant-tangent': 120,
  'ts-secant-out': 45, 'kc-ts-1': 13, 'kc-ts-3': 6,
};
const TOL = d => (d === null ? 1e-9 : d === -1 ? 5 : 0.5 * 10 ** -d);     // the A7 tolerance for each place
const out = {};
for (const [id, v, d, traps] of NUM) {
  const shown = d === null ? v : r(v, d === -1 ? -1 : d);
  out[id] = { v, shown, traps };
  ok(`${id} = ${KEY[id]} (the A7 answer)`, near(shown, KEY[id], 1e-9) || (d === -1 && Math.abs(v - KEY[id]) <= 5), { v, shown });
  ok(`${id}: the exact value is accepted by the A7 tolerance`, Math.abs(v - KEY[id]) <= TOL(d) + 1e-9, { v, tol: TOL(d) });
  if (d !== null && d !== -1) ok(`${id}: not near a rounding boundary`, safe(v, d), v);
  ok(`${id}: every trap is more than 1.5% from the answer and outside its tolerance`, traps.every(t => apart(t, v) && Math.abs(t - v) > TOL(d)), { v, traps });
}
ok('cf-chart: our 738π against the chart 2,326 (F3) differs by about 7.5 mm (0.3%)', r((2326 - C29) / 2326 * 100, 1) === 0.3);
ok('cf-rollout-tire: (720 − 622) ÷ 2 = 49 mm', (720 - 622) / 2 === 49);
ok('kc-cf-3 uses the rounded 2,318 mm per turn: 400 × 2,318 mm = 927.2 m', 400 * 2318 === 927200);
ok('al-holes-for-arc: 56.25° ÷ 11.25° = 5 gaps', F(56.25).div(GAP).eq(5));
ok('ca-same-arc: the angles at hole 16 and hole 20 on the arc 0→8 are equal (45°)', ins(16, 0, 8) === ins(20, 0, 8) && ins(20, 0, 8) === 45);
ok('ca-tri: triangle 0-8-20: 67.5 + 67.5 + 45 = 180', ins(0, 8, 20) + ins(8, 0, 20) + ins(20, 0, 8) === 180 && ins(8, 0, 20) === 67.5);
ok('ca-quad: quadrilateral 0-6-14-24: angle at 6 = 101.25°, at 24 = 78.75°, opposite angles sum to 180', ins(6, 14, 0) === 101.25 && ins(24, 0, 14) === 78.75 && ins(0, 6, 24) + ins(14, 6, 24) === 180);
ok('ts-chords-angle: chords 0–12 and 4–20 cross (4 lies between 0 and 12; 20 doesn\'t)', arcDeg(0, 4) < arcDeg(0, 12) && arcDeg(0, 20) > arcDeg(0, 12));
ok('ts-wall: the floor, the wall and two radii make a square: both tangent segments = r', R27 === 350);
ok('ts-tangent-angle: angle at the corner + angle at the hub = 180 (two right angles in the kite)', 70 + 110 + 90 + 90 === 360);
ok('ar-graphic-angle: a 30° sector of the 29er band is 103.25 cm²', r(piv(band29.div(12)), 2) === 103.25);
ok('ar-ratio: (36.9 ÷ 35)² = 1.1115', r(N(sq(A.r29).div(sq(A.r27))), 4) === 1.1115);
ok('kc-ts-1: radius 5, tangent 12 → 13 from the centre', TR.hypotenuse(5, 12).coef.eq(13));

// choice items: each option's truth is computed; exactly one is right
const CHOICE = {
  'cf-why-label': [true, false, false, false],   // a code for the approximate outside diameter (F2) / the rim / the radius / the circumference — review item, F2's words
  'ca-same-arc': [ins(20, 0, 8) === ins(16, 0, 8), ins(20, 0, 8) > ins(16, 0, 8), ins(20, 0, 8) < ins(16, 0, 8)],             // the same / bigger / smaller
  'ca-quad-test': [100 + 80 === 180 && 75 + 105 === 180, !(100 + 80 === 180 && 75 + 105 === 180)],                          // yes / no (angles 100, 75, 80, 105 in order)
  'kc-ca-quad': [95 + 90 === 180 && 80 + 95 === 180, !(95 + 90 === 180 && 80 + 95 === 180)].reverse(),                     // no / yes (angles 95, 80, 90, 95)
  'ts-equal': [true, false, false],              // equal (468) / longer / can't tell: congruent tangent segments
  'ts-ledge-compare': [x29.value > x27.value, x27.value > x29.value, x29.value === x27.value],                              // the 29er / the 27.5 / the same
  'kc-ts-2': [15 === 15, false],                 // 15 / 30
};
const RIGHT = { 'cf-why-label': 0, 'ca-same-arc': 0, 'ca-quad-test': 0, 'kc-ca-quad': 0, 'ts-equal': 0, 'ts-ledge-compare': 0, 'kc-ts-2': 0 };
for (const [id, t] of Object.entries(CHOICE)) ok(`${id}: exactly one right option, option ${RIGHT[id] + 1}`, t.filter(Boolean).length === 1 && t[RIGHT[id]] === true, t);

// ---------------------------------------------------------------- practice spaces
const sp = {};
sp.cfCirc = []; for (let d = 500; d <= 800; d += 10) { const v = piv(d); if (safe(v)) sp.cfCirc.push({ d, a: v, traps: [piv(d / 2), piv(2 * d)] }); }
sp.cfRadius = []; for (let C = 1700; C <= 2450; C += 25) { const v = C / (2 * PI); if (safe(v)) sp.cfRadius.push({ C, a: v, traps: [C / PI, C / PI / 4] }); }
sp.alArc = []; for (const d of [600, 622, 700, 740]) for (const t of [30, 45, 60, 90, 120, 135, 150, 270]) { const v = piv(F(d).mul(t).div(360)); if (safe(v)) sp.alArc.push({ d, t, a: v, traps: [piv(F(d).mul(t).div(180)), piv(F(d / 2).mul(t).div(360))] }); }
sp.alGap = []; for (const n of [24, 32, 36]) for (let k = 1; k <= 8; k++) { const v = N(F(360).div(n).mul(k)); sp.alGap.push({ n, k, a: v, traps: [N(F(180).div(n).mul(k)), k] }); }
sp.caIns = []; for (let arc = 30; arc <= 300; arc += 10) sp.caIns.push({ arc, a: arc / 2, traps: [arc, 2 * arc] });
sp.caQuad = []; for (let a = 58; a <= 124; a += 2) if (a !== 90) sp.caQuad.push({ given: a, ans: 180 - a, traps: [a, 360 - a] });
sp.arCircle = []; for (let rr = 5; rr <= 40; rr++) { const v = piv(rr * rr); if (safe(v)) sp.arCircle.push({ r: rr, a: v, traps: [piv(2 * rr), piv(4 * rr * rr)] }); }
sp.arSector = []; for (const rr of [10, 12, 15, 20, 24, 30]) for (const t of [30, 45, 60, 90, 120, 135]) { const v = piv(F(rr * rr).mul(t).div(360)); if (safe(v, 1)) sp.arSector.push({ r: rr, t, a: v, traps: [piv(F(rr * rr).mul(t).div(180)), piv(F(2 * rr).mul(t).div(360))] }); }
const TRIPLES = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25]];
sp.tsTangent = []; for (const [a, b, c] of TRIPLES) for (const k of [10, 15, 20, 30]) for (const swap of [false, true]) { const rr = (swap ? b : a) * k, t = (swap ? a : b) * k, d = c * k; sp.tsTangent.push({ r: rr, d, a: t, traps: [d - rr, d + rr] }); }
sp.tsChord = []; for (let a = 2; a <= 12; a++) for (let b = a; b <= 12; b++) for (let c = 2; c <= 12; c++) { if (c === a || c === b) continue; const x = F(a * b).div(c); if (x.d !== 1 || x.n > 24) continue; const tr = [N(F(b * c).div(a)), a + b - c]; if (tr.every(t => apart(t, x.n))) sp.tsChord.push({ s1: a, s2: b, s3: c, ans: x.n, traps: tr }); }
const sizes = Object.fromEntries(Object.entries(sp).map(([k, v]) => [k, v.length]));
console.log('Practice spaces:', JSON.stringify(sizes));
for (const [name, list] of Object.entries(sp)) {
  const bad = list.filter(x => { const a = x.ans ?? x.a; return x.traps.some(t => near(t, a, 1e-9)); });
  ok(`${name}: no trap equals its answer (${list.length} sheets)`, bad.length === 0, bad.slice(0, 3));
}
ok('Every practice space has at least 24 sheets', Object.values(sizes).every(s => s >= 24), sizes);

// ---------------------------------------------------------------- the final, rounds A–D (15 items)
const ROUNDS = [
  { id: 'A', d: 650, C: 684, roll: [2100, 1000], arc: [640, 135], gap: [36, 7], turn: [2400, 1000], cen: [32, 0, 10], insArc: 132, quad: 103, circ: 23, sec: [18, 60], ann: [25, 19], tan: [210, 350], tanAng: 64, chord: [6, 10, 4] },
  { id: 'B', d: 680, C: 652, roll: [2250, 800], arc: [648, 150], gap: [24, 5], turn: [2000, 1100], cen: [24, 0, 10], insArc: 154, quad: 77, circ: 29, sec: [24, 45], ann: [30, 22], tan: [360, 390], tanAng: 52, chord: [8, 9, 6] },
  { id: 'C', d: 720, C: 748, roll: [2000, 1200], arc: [600, 270], gap: [32, 9], turn: [1800, 300], cen: [36, 0, 7], insArc: 94, quad: 121, circ: 33, sec: [12, 140], ann: [33, 28], tan: [240, 510], tanAng: 48, chord: [4, 15, 6] },
  { id: 'D', d: 760, C: 604, roll: [2300, 600], arc: [720, 75], gap: [24, 7], turn: [2250, 1500], cen: [32, 0, 14], insArc: 172, quad: 69, circ: 17, sec: [30, 30], ann: [28, 23], tan: [280, 350], tanAng: 38, chord: [7, 12, 4] },
];
const LESSON = new Set(Object.values(KEY));
const insFrom = arc => arc / 2;
for (const X of ROUNDS) {
  const [tr, td] = X.tan;                                  // radius, distance to the centre → tangent = √(d² − r²)
  const v = {
    'f-cf-c':       [piv(X.d), 0, [piv(X.d / 2), piv(2 * X.d)]],
    'f-cf-r':       [X.C / 2, null, [X.C, X.C * PI / 2]],                  // C given as X.C·π: r = X.C ÷ 2
    'f-cf-roll':    [X.roll[0] * X.roll[1] / 1000, 0, [X.roll[0] * X.roll[1] / 2000, X.roll[0] * X.roll[1]]],
    'f-al-len':     [piv(F(X.arc[0]).mul(X.arc[1]).div(360)), 0, [piv(F(X.arc[0]).mul(X.arc[1]).div(180)), piv(F(X.arc[0] / 2).mul(X.arc[1]).div(360))]],
    'f-al-measure': [N(F(360).div(X.gap[0]).mul(X.gap[1])), null, [N(F(180).div(X.gap[0]).mul(X.gap[1])), X.gap[1]]],
    'f-al-app':     [360 * X.turn[1] / X.turn[0], null, [180 * X.turn[1] / X.turn[0], X.turn[1] / X.turn[0]]],
    'f-ca-central': [N(F(360).div(X.cen[0]).mul(X.cen[2] - X.cen[1])), null, [X.cen[2] - X.cen[1], 360 - N(F(360).div(X.cen[0]).mul(X.cen[2] - X.cen[1]))]],
    'f-ca-ins':     [insFrom(X.insArc), null, [X.insArc, 2 * X.insArc]],
    'f-ca-quad':    [180 - X.quad, null, [X.quad, 360 - X.quad]],
    'f-ar-circle':  [piv(X.circ * X.circ), 0, [piv(2 * X.circ), piv(4 * X.circ * X.circ)]],
    'f-ar-sector':  [piv(F(X.sec[0] ** 2).mul(X.sec[1]).div(360)), 0, [piv(F(X.sec[0] ** 2).mul(X.sec[1]).div(180)), piv(F(2 * X.sec[0]).mul(X.sec[1]).div(360))]],
    'f-ar-annulus': [piv(X.ann[0] ** 2 - X.ann[1] ** 2), 0, [piv((X.ann[0] - X.ann[1]) ** 2), piv(X.ann[0] ** 2)]],
    'f-ts-tangent': [Math.sqrt(td * td - tr * tr), null, [td - tr, td + tr]],
    'f-ts-angle':   [180 - X.tanAng, null, [X.tanAng, 90 - X.tanAng]],
    'f-ts-chord':   [X.chord[0] * X.chord[1] / X.chord[2], null, [X.chord[1] * X.chord[2] / X.chord[0], X.chord[0] + X.chord[1] - X.chord[2]]],
  };
  const shown = {};
  for (const [k, [val, d, traps]] of Object.entries(v)) {
    const s = d === null ? val : r(val, d); shown[k] = s;
    if (d !== null) ok(`Round ${X.id} ${k}: not near a rounding boundary`, safe(val, d), val);
    else ok(`Round ${X.id} ${k}: exact`, near(val, r(val, 4), 1e-9), val);
    ok(`Round ${X.id} ${k}: every trap is more than 1.5% from the answer`, traps.every(t => apart(t, val) && Math.abs(t - val) > TOL(d)), { val, traps });
    ok(`Round ${X.id} ${k}: doesn't repeat a lesson answer`, !LESSON.has(s), s);
  }
  console.log(`Round ${X.id}:`, JSON.stringify(shown));
  console.log(`  traps ${X.id}:`, JSON.stringify(Object.fromEntries(Object.entries(v).map(([k, [, d, t]]) => [k, t.map(x => r(x, d === null ? 2 : Math.max(d, 1)))]))));
}
ok('Final π items have whole π-coefficients (answerable by hand in terms of π)', ROUNDS.every(X => [F(X.arc[0]).mul(X.arc[1]).div(360), F(X.sec[0] ** 2).mul(X.sec[1]).div(360)].every(c => c.d === 1)));
console.log('π forms:', JSON.stringify(ROUNDS.map(X => ({ id: X.id, c: X.d, arc: N(F(X.arc[0]).mul(X.arc[1]).div(360)), circle: X.circ ** 2, sector: N(F(X.sec[0] ** 2).mul(X.sec[1]).div(360)), annulus: X.ann[0] ** 2 - X.ann[1] ** 2 }))));
ok('Tangent rounds use Pythagorean triples (exact distances)', ROUNDS.every(X => Number.isInteger(Math.sqrt(X.tan[1] ** 2 - X.tan[0] ** 2))));
console.log(`\nChecks: ${pass} passed, ${fail} failed.`);
process.exit(fail ? 1 : 0);
```

### A10.2 The script's output

```
Practice spaces: {"cfCirc":27,"cfRadius":26,"alArc":29,"alGap":24,"caIns":28,"caQuad":33,"arCircle":28,"arSector":34,"tsTangent":32,"tsChord":114}
Round A: {"f-cf-c":2042,"f-cf-r":342,"f-cf-roll":2100,"f-al-len":754,"f-al-measure":70,"f-al-app":150,"f-ca-central":112.5,"f-ca-ins":66,"f-ca-quad":77,"f-ar-circle":1662,"f-ar-sector":170,"f-ar-annulus":829,"f-ts-tangent":280,"f-ts-angle":116,"f-ts-chord":15}
  traps A: {"f-cf-c":[1021,4084.1],"f-cf-r":[684,1074.42],"f-cf-roll":[1050,2100000],"f-al-len":[1508,377],"f-al-measure":[35,7],"f-al-app":[75,0.42],"f-ca-central":[10,247.5],"f-ca-ins":[132,264],"f-ca-quad":[103,257],"f-ar-circle":[144.5,6647.6],"f-ar-sector":[339.3,18.8],"f-ar-annulus":[113.1,1963.5],"f-ts-tangent":[140,560],"f-ts-angle":[64,26],"f-ts-chord":[6.67,12]}
Round B: {"f-cf-c":2136,"f-cf-r":326,"f-cf-roll":1800,"f-al-len":848,"f-al-measure":75,"f-al-app":198,"f-ca-central":150,"f-ca-ins":77,"f-ca-quad":103,"f-ar-circle":2642,"f-ar-sector":226,"f-ar-annulus":1307,"f-ts-tangent":150,"f-ts-angle":128,"f-ts-chord":12}
  traps B: {"f-cf-c":[1068.1,4272.6],"f-cf-r":[652,1024.16],"f-cf-roll":[900,1800000],"f-al-len":[1696.5,424.1],"f-al-measure":[37.5,5],"f-al-app":[99,0.55],"f-ca-central":[10,210],"f-ca-ins":[154,308],"f-ca-quad":[77,283],"f-ar-circle":[182.2,10568.3],"f-ar-sector":[452.4,18.8],"f-ar-annulus":[201.1,2827.4],"f-ts-tangent":[30,750],"f-ts-angle":[52,38],"f-ts-chord":[6.75,11]}
Round C: {"f-cf-c":2262,"f-cf-r":374,"f-cf-roll":2400,"f-al-len":1414,"f-al-measure":101.25,"f-al-app":60,"f-ca-central":70,"f-ca-ins":47,"f-ca-quad":59,"f-ar-circle":3421,"f-ar-sector":176,"f-ar-annulus":958,"f-ts-tangent":450,"f-ts-angle":132,"f-ts-chord":10}
  traps C: {"f-cf-c":[1131,4523.9],"f-cf-r":[748,1174.96],"f-cf-roll":[1200,2400000],"f-al-len":[2827.4,706.9],"f-al-measure":[50.63,9],"f-al-app":[30,0.17],"f-ca-central":[7,290],"f-ca-ins":[94,188],"f-ca-quad":[121,239],"f-ar-circle":[207.3,13684.8],"f-ar-sector":[351.9,29.3],"f-ar-annulus":[78.5,3421.2],"f-ts-tangent":[270,750],"f-ts-angle":[48,42],"f-ts-chord":[22.5,13]}
Round D: {"f-cf-c":2388,"f-cf-r":302,"f-cf-roll":1380,"f-al-len":471,"f-al-measure":105,"f-al-app":240,"f-ca-central":157.5,"f-ca-ins":86,"f-ca-quad":111,"f-ar-circle":908,"f-ar-sector":236,"f-ar-annulus":801,"f-ts-tangent":210,"f-ts-angle":142,"f-ts-chord":21}
  traps D: {"f-cf-c":[1193.8,4775.2],"f-cf-r":[604,948.76],"f-cf-roll":[690,1380000],"f-al-len":[942.5,235.6],"f-al-measure":[52.5,7],"f-al-app":[120,0.67],"f-ca-central":[14,202.5],"f-ca-ins":[172,344],"f-ca-quad":[69,291],"f-ar-circle":[106.8,3631.7],"f-ar-sector":[471.2,15.7],"f-ar-annulus":[78.5,2463],"f-ts-tangent":[70,630],"f-ts-angle":[38,52],"f-ts-chord":[6.86,15]}
π forms: [{"id":"A","c":650,"arc":240,"circle":529,"sector":54,"annulus":264},{"id":"B","c":680,"arc":270,"circle":841,"sector":72,"annulus":416},{"id":"C","c":720,"arc":450,"circle":1089,"sector":56,"annulus":305},{"id":"D","c":760,"arc":150,"circle":289,"sector":75,"annulus":255}]

Checks: 459 passed, 0 failed.
```

## A11. Sources

From the approved brief (`curriculum/mtb-research/geometry-u7-circles.md`):
- **F1:** "Bike Tire Sizes explained: our complete guide", Michelin, https://www.michelinman.com/bicycle/bicycle-tips-and-advice/bike-tire-basics/bike-tire-sizes
- **F2:** "Tire, Wheel and Inner Tube Fit Standards", Park Tool, https://www.parktool.com/en-us/blog/repair-help/tire-wheel-and-inner-tube-fit-standards
- **F3:** "Wheel Size and Circumference", Edge 830 Owner's Manual, Garmin, https://www8.garmin.com/manuals/webhelp/edge830/EN-US/GUID-DB0BC20A-DADF-41EB-A61C-14BEC158B43C.html
- **F4:** "What are 29in mountain bike wheels? Our guide to 29er mountain bikes", BikeRadar, https://www.bikeradar.com/advice/buyers-guides/what-is-a-29er
- **F5:** O*NET 49-3091.00 Bicycle Repairers, https://www.onetonline.org/link/summary/49-3091.00
- **F6:** O*NET 17-2141.00 Mechanical Engineers, https://www.onetonline.org/link/summary/17-2141.00

**Standards:** the Common Core pages linked in A2 (HSG/C, HSG/GMD, 7/G, HSG/MG, HSN/Q), confirmed 2026-12-06.

**Not used:**
- the runner-up's facts (chain and sprockets)
- everything in the brief's §11 marked not verified (spoke counts, Wahoo's chart, REI's "attack angle", Schwalbe's page)
- the Forest Service turn radii (candidate 3)

---

# PART B: IMPLEMENTATION REQUIREMENTS

## B1. Placement

- **Lab id and route:** `true-round`, at `learning-lab/wheel-bench/`.
- **Activity:** in `content/classes/activities.mjs`, with:
  - `sport: 'mtb'` (or omitted: MTB is the default)
  - `type: 'lab'`
  - home topic `geo.circumference`
  - skills: all 15 in A2
  - `tracking.gameId: 'true-round'`
- **Mission routes:**

  | Topic | Route |
  |---|---|
  | `geo.circumference` | `#circumference` |
  | `geo.arc-length` | `#arcs` |
  | `geo.central-and-inscribed-angles` | `#angles` |
  | `geo.area-of-circles` | `#area` |
  | `geo.tangents-and-secants` | `#tangents` |

  Each goes in the activity's `stages`. The missions run in this order (the authoring decision above), whatever the course map's topic order.
- **Where it's listed:** first on the five Geometry Unit 7 topic pages. The Ski Geometry topic pages list it under "Also in Mountain biking".
- **Gear Ratio Lab** also maps one question (`geo-circumference`) to a physics skill, and stays as it is. True Round replaces nothing.
- **Back link:** `main.js` accepts `?from=` for `classes/…`, `ski/classes/…` and `teacher-curriculum/…`, as the other math labs do. With no `from`, Exit goes to `classes/geometry/circumference/`.
- **The topic hooks** in `content/classes/curriculum.mjs` are left as they are. Circumference already has "One turn of a 29-inch wheel rolls the bike about π × 29 inches forward". That hook says "about" and stays true (A5: ≈ 29.1 in). Changing hooks is the owner's call (Gate B).
- **Lock In and the calculator:** the page loads `js/lock-in.js` and `js/calculator.js` like every lab page (check-site enforces both). The calculator steps aside on the final automatically.

## B2. Reuse

- **The shell:** `lesson-kit/missions.js` (`mountMissions`), with:
  - five missions
  - the final with rounds A–D (the `final.firstTry` pass rule, 12 of 15)
  - the extension (the Know Your Wheel cards)
  - the report
- **Questions:**
  - `ask.js` types `choice`, `number` and the written answer, saved as the other labs save it.
  - Number answers accept commas and the π forms in A7, and use the A7 tolerances.
  - Options use a deterministic shuffle. No final choice item exists; lesson choice items are shuffled.
- **New kit module `learning-lab/lesson-kit/circles.js`** (pure, no DOM, no lab names). Exact where possible: π-multiples are `{ coef: Frac, value }` like `triangles.js`'s surds.
  - **π multiples:**
    - `circumference(d)` gives coef d
    - `arcLength(d, deg)` gives coef d·deg/360
    - `circleArea(r)` gives coef r²
    - `sectorArea(r, deg)` gives coef r²·deg/360
    - `annulusArea(R, r)` gives coef R² − r²
    - `piText(P)`: "738π"
  - **Angles:**
    - `arcBetween(n, i, j)`: the clockwise arc from hole i to hole j of n
    - `inscribedAt(n, v, a, b)`: half the arc a–b not containing v
    - `oppositeInscribed(a)`: 180 − a
    - `chordsAngle(arc1, arc2)`: ½(sum)
    - `secantsAngle(far, near)`: ½(difference)
    - `tangentsCentral(t)`: 180 − t
  - **Lengths:**
    - `tangentLength(d, r)`: `sqrtExact(d² − r²)`
    - `chordPiece(a, b, c)`: ab ÷ c
    - `secantTangent(outer, whole)`: √(outer × whole)
    - `edgeReach(r, h)`: `sqrtExact(h(2r − h))`
  - It reuses `frac.js`, `triangles.js` (`sqrtExact`) and `polygons.js` (`regularExterior`, `regularInterior`).
  - It has its own unit tests (`scripts/test-circles.mjs`, offline), and it's added to check-site's kit-independence list.
- **`validate.js` `parseNumber`** accepts π forms: `kπ`, `k pi`, `k*π`, `π` alone, `kπ/m`, with commas and decimals. It's checked as its value, so every existing lab is unaffected. Its tests are added to the kit's tests.
- **`speakNotation`** voices π as "pi" and ° as "degrees" if it doesn't already. If the implementer adds words, they're generic and reported.
- **Shared components:**
  - the Math Workbench, predict, tutor and report components
  - `controls.js` for the steppers, dials, pickers and tabs
- **Drawing:**
  - Original SVG from the model: the wheel side view, the 32 holes and their numbers, the ruler, the band and sector, the template's chords, and the floor, wall and ledge scenes.
  - No graded answer reads a drawn position.
- **Look:**
  - The MTB lab palette, with the lab's CSS scoped under one root class (`.tr`).
  - Generic wheel art: no real rim, tire, brand, logo or sidewall text. The sidewall graphic is an abstract shape.

## B3. Interactive activity requirements

| Interactive | Controls (keyboard alternative) | Updates live | Computed from the model | Presets | Graded? | Reduced motion |
|---|---|---|---|---|---|---|
| L1 rollout bench | rim picker 622 / 584; tire stepper 40–65 mm; "roll one turn"; "roll n turns" stepper (arrow keys) | d, r, C (π form and decimal); the ruler mark; the turn count; the chart card's difference | `circumference`, Frac | the 29er; the 27.5; the customer's rollout | no | the wheel jumps to its end position, with the trace drawn at once |
| L2 turning wheel | angle dial in 11.25° steps (arrow keys); wheel toggle | angle, minor and major arc measure, arc length on the tire and the rim circle, distance rolled | `arcLength`, `arcBetween` | quarter turn; half turn (valve to ground); 120° | no | the wheel turns without animation |
| L3 rim template | vertex picker and two or three hole pickers (arrow keys, numbers); "slide the vertex"; triangle / quadrilateral mode | the lines; each arc in gaps and degrees; each angle; the opposite sums | `inscribedAt`, `oppositeInscribed` | 16 to 0, 8; triangle 0-8-20; quad 0-6-14-24; octagon | no | none |
| L4 graphic planner | wheel picker; sector dial in 15° steps (arrow keys); "sector strips" toggle | R, r, disc, rim, band and sector areas (π form and decimal), fraction | `circleArea`, `annulusArea`, `sectorArea` | 90° on the 29er; 45° | no | the strips view appears without animation |
| L5 ground, wall, ledge | scene tabs; ledge-height stepper 20–200 mm in 10s; wheel picker | the right-angle mark; the square; r, h, 2r − h, h(2r − h), x; both wheels' x | `edgeReach`, `tangentLength` | h = 100; P at 370 mm | no | none |

The drawing never decides a result: every graded answer is checked against the model's numbers.

## B4. Progress, XP and reporting

- **Question kinds:** `true-round:<id>` for every A7 id, including the final's `f-*` items, all lowercase. Each lesson item is mapped to the skills in its A7 Skill column, and each final item to the skills in its A7 row.
- **Practice:**
  - two generated kinds per lesson: `p-cf-circ`, `p-cf-radius`, `p-al-arc`, `p-al-gap`, `p-ca-ins`, `p-ca-quad`, `p-ar-circle`, `p-ar-sector`, `p-ts-tangent`, `p-ts-chord`
  - each sheet gets a question key, so it counts as new questions
  - 75 lesson items, 15 final items and 10 practice kinds make **100 question kinds**
- **The final:** `true-round.final` in `supabase/rewards.sql`, with a `reward_activities` row `true-round` (type lab, course `geo`, session).
- **SQL to re-run:** `supabase/curriculum.sql`, `supabase/catalog.sql` and `supabase/rewards.sql`.
- **The report:**
  - accuracy by lesson
  - slips by the A8 groups:
    - π and circumference
    - units and rolling
    - arcs and degrees
    - inscribed angles and polygons
    - areas and bands
    - tangents
    - chords and secants
  - the written answer (`ts-write`)
  - buttons to revisit each mission

## B5. Visual and accessibility requirements

- **Art:** original SVG only. No photos are needed. If the owner adds photos of real wheels, record their licensing, and no real product is presented as the shop's.
- **Notation:**
  - π answers are shown as "738π" and decimals with a thousands comma.
  - Holes are "hole 0" … "hole 31"; arcs are written "the arc from hole 0 to hole 8", never with an arc symbol.
  - Prompts, hints, feedback and solutions use ask.js's `q.speak` with `speakNotation`, so π is read "pi", ° "degrees", √ "the square root of" and ⊥ "is perpendicular to".
- **Marks:** the right-angle mark is a square plus the words "90°"; arcs are told apart by label and line style, never colour alone; ✓ and ✗ always come with words.
- **The framework's checklist** (§5) applies in full. Each drawing has a text description and a table of its values.

## B6. Disclaimers to enforce

`scripts/check-site.mjs` must check that the lab's source contains these exact strings:
1. `The bike shop, its wheels, the loop and the ledge are fictional. The rim sizes (622 mm and 584 mm) and the speed-sensor chart value come from published tire and device guides, named on the Sources card.`
2. `Real tires vary in size by model, rim and pressure, so a chart value is approximate. A rollout measures your own wheel.`
3. `This lab is about circles, not riding: it gives no advice on wheel size, tire choice or pressure, or on how to ride over obstacles.`
4. `The ledge is a geometry case, a perfect square step, not a trail feature.`
5. `Real organizations and products are named as context only; none is affiliated with Mathlete.`

All five appear on the opening screen and on the Know Your Wheel page. Also:
- **String 2** appears in Lesson 1 beside the chart card.
- **Strings 3 and 4** appear in Lesson 5 beside the ledge scene.

## B7. Acceptance criteria

1. **The tests, `scripts/test-wheel-bench.mjs`,** recompute every A10 value independently with the kit (including `circles.js`). They also check every question of every practice sheet and every final round:
   - each question is well-formed and accepts its own answer, its π form and its comma form where A7 allows them
   - no trap equals its answer
   - every multiple-choice item has exactly one right option
   - no final value repeats a lesson answer, and every final π item has a whole coefficient
   - every misconception code is named in A8
2. **`scripts/test-circles.mjs`** covers `circles.js` and the π forms in `parseNumber`. The existing offline suites still pass, unchanged.
3. Every one of the 15 skills is practised: `questionKinds()` covers each, and the activity's `tracking` maps them.
4. The five Geometry Unit 7 topic pages list True Round first and open the right mission. The course map no longer shows Unit 7 as "nothing yet" for MTB.
5. The Ski Geometry topic pages list it under "Also in Mountain biking".
6. Every interactive computes from the model; nothing is typed in. No graded answer reads a drawn position.
7. The disclaimers in B6 are present, and check-site enforces them.
8. Everything works by keyboard, including the dials, the hole pickers and the scene tabs.
9. Feedback is announced; each drawing has a text description and a table.
10. Reduced motion is respected: no rolling animation.
11. At 390 px there's no sideways scroll, and touch targets are ≥ 44 px.
12. `node scripts/check-site.mjs` and every offline suite pass.
13. **The Know Your Wheel page prints on one Letter page in black,** both blank and with a long written answer.
14. A browser run-through is done as a student, or recorded as not run. It covers:
    - every mission, with wrong and right answers, including a π-form answer and a 3.14 answer (the `pi-rounded` feedback)
    - a reload
    - the final at 12 of 15, with the calculator hidden
    - the cards and their print
    - a focus check that no button loses keyboard focus after it's pressed
    - a zoomed screenshot of π, √, ⊥ and °
    - the Lock In and calculator buttons

## B8. Non-goals

- **No riding or setup advice:** no advice on wheel size, tire choice, tire pressure, sensor setup or riding over obstacles (disclaimer 3; the MTB limits). The sensor items are arithmetic about a fictional setting.
- **No real products:** the wheels, tires, sensor and graphic are fictional. Michelin, Park Tool, Garmin and BikeRadar are named only as sources.
- **No obstacle-size claims:** the ledge is a geometry case (disclaimer 4). Nothing says a wheel can or can't clear a height.
- **No trigonometry or radians:** angles are in degrees, and the "angle of curve" is shown with x, not with an angle.
- **No spoke-count claims:** 32 is the fictional wheel's count (A4), not a typical value.
- **Nothing from the runner-up:** no chain, sprocket or gearing content.
- No new XP system, no AI grading and no mastery claims.
