---
slug: geometry-u5-transformations
sport: mtb
stage: spec
status: approved
approved_by: owner
approved_on: 2026-12-04
approval_note: "Approved in chat: “Spec approved: geometry-u5-transformations” (authoring decisions kept as drafted: lesson-kit/transforms.js proposed; counterclockwise rotations by default as a drawing convention; points typed as x and y; topic hooks left as they are; one-page print and focus checks in B7)"
previous: curriculum/mtb-research/geometry-u5-transformations.md
---

# Lesson specification: Halfturn: Design the H6 Rotor

**Mathlete MTB · Geometry · Unit 5: Transformations**

> Built from the approved research brief (`previous` above). Gate A was approved 2026-12-04 with "I approve the concept and will go with your recommendation". That covers:
> - the disc brake rotor and caliper mount concept
> - the "Halfturn Components" working name
> - 160, 180 and 203 mm rotors
> - Center Lock as a one-sentence side note
> - the spacer move as a labelled 10 mm translation
>
> **Rules:**
> - Follow `curriculum/mathlete-philosophy.md` and `curriculum/teaching-framework.md`.
> - Every number is computed and checked (§A10).
> - Real-world claims come only from the brief's verified facts, cited by ID (F1, F2…).
>
> **Part A is the educational content and Part B is the software requirements.** Educators review Part A; the implementer builds both.
>
> **Authoring decisions** (the owner can overrule any at Gate B):
> - **Rotations are counterclockwise unless a prompt says otherwise**, as in most U.S. texts.
>   - The drawings are set up so a forward-rolling wheel turns counterclockwise. That's a drawing convention (the drawing's "forward" is to the left), not a claim about real bikes.
> - **Point answers are typed as two numbers (x and y),** not placed on a grid. Several answers are decimals (111.5, 81.2), and the drawing's coordinates reach 111.5 mm, too large for the kit's placement grid.
> - **The 60° bolt positions are exact,** from Unit 3's 30-60-90 triangle: (11, 11√3). Students rotate by 60° only in words and angles, never with a coordinate rule. The coordinate rules stay at 90°, 180° and 270°, as the course map's skill says.
> - **The final has 10 items, two per lesson,** and covers all 15 skills (A9).
> - **A new kit module is proposed,** `lesson-kit/transforms.js` (B2). It needs the owner's sign-off in the implementation report.

---

# PART A: EDUCATIONAL CONTENT

## A1. Metadata

| Field | Value |
|---|---|
| Sport | Mathlete MTB (`mtb`) |
| Course | Geometry (`geo`) |
| Unit | 5: Transformations |
| Lessons | 1. Translations (`geo.translations`) · 2. Reflections (`geo.reflections`) · 3. Rotations (`geo.rotations`) · 4. Dilations (`geo.dilations`) · 5. Symmetry (`geo.symmetry`) |
| Module name | **Halfturn: Design the H6 Rotor** (short name **Halfturn**). Lab id `halfturn`. No lab, lesson or file in `curriculum/lesson-library/`, `content/`, `learning-lab/` or `scripts/` uses the name (checked 2026-12-04). The brief's web search found no bike company called Halfturn. |
| Student role | Junior designer in the design studio of Halfturn Components (fictional), drawing the brand's H6 six-bolt rotor family and its fit sheet |
| Estimated time | 30 minutes per lesson (5 lessons), 20 minutes for the final, 10 for the design sheet: about 3 hours |
| Levels | Beginner · Intermediate · Advanced (the neutral labels the Geometry labs use) |

## A2. Standards and learning objectives

Standards were confirmed on the official Common Core site (thecorestandards.org) on 2026-12-04, on the HSG-CO, HSG-SRT, 8.G, 4.G and HSN-VM pages.
- **Vectors:** the vector standards (HSN-VM.A.1, A.2) are "(+)" standards, beyond the core, so they're marked "related".
- **Rotational order:** no standard names the order of rotational symmetry, so the nearest (HSG-CO.A.3) is marked "related".

| Lesson | Skill id | Objective (student-facing) | Standard |
|---|---|---|---|
| 1 | `geo.translations.translate` | I can slide a point or a shape on the design grid by a given amount. | [8.G.A.3](https://www.thecorestandards.org/Math/Content/8/G/) (effect of translations using coordinates); [HSG-CO.A.5](https://www.thecorestandards.org/Math/Content/HSG/CO/) (draw the transformed figure) |
| 1 | `geo.translations.translation-rules` | I can write a translation as a rule (x, y) → (x + a, y + b), and tell which rules are translations. | [8.G.A.3](https://www.thecorestandards.org/Math/Content/8/G/); [HSG-CO.A.2](https://www.thecorestandards.org/Math/Content/HSG/CO/) (transformations as functions; which preserve distance and angle) |
| 1 | `geo.translations.vector-notation` | I can describe a move with a vector ⟨a, b⟩, find it from two points, and find its length. | [HSG-CO.A.4](https://www.thecorestandards.org/Math/Content/HSG/CO/) (definitions of translations); related: [HSN-VM.A.1, A.2](https://www.thecorestandards.org/Math/Content/HSN/VM/) (+) |
| 2 | `geo.reflections.reflect` | I can reflect a point or a shape over a line, including what the rotor looks like from its other side. | [HSG-CO.A.5](https://www.thecorestandards.org/Math/Content/HSG/CO/); [8.G.A.1](https://www.thecorestandards.org/Math/Content/8/G/) (properties of reflections) |
| 2 | `geo.reflections.reflection-rules` | I can use the rules for reflecting over the x-axis, the y-axis, y = x and y = −x. | [8.G.A.3](https://www.thecorestandards.org/Math/Content/8/G/) |
| 2 | `geo.reflections.compose-reflections` | I can show that two reflections over lines through the hub make a rotation of twice the angle between the lines. | [HSG-CO.A.5](https://www.thecorestandards.org/Math/Content/HSG/CO/) (a sequence of transformations); [HSG-CO.B.6](https://www.thecorestandards.org/Math/Content/HSG/CO/) (predict the effect of rigid motions) |
| 3 | `geo.rotations.rotate` | I can rotate a point or a shape about the hub (the origin), and find where a bolt ends up after the wheel turns. | [HSG-CO.A.4](https://www.thecorestandards.org/Math/Content/HSG/CO/) (rotations defined with angles and circles); [HSG-CO.A.5](https://www.thecorestandards.org/Math/Content/HSG/CO/) |
| 3 | `geo.rotations.rotation-rules` | I can use the rules for 90°, 180° and 270° counterclockwise rotations. | [8.G.A.3](https://www.thecorestandards.org/Math/Content/8/G/) |
| 3 | `geo.rotations.rotational-symmetry` | I can find the turns that carry the bolt pattern or a cutout pattern onto itself. | [HSG-CO.A.3](https://www.thecorestandards.org/Math/Content/HSG/CO/) (rotations and reflections that carry a regular polygon onto itself) |
| 4 | `geo.dilations.dilate` | I can dilate a point or a shape from the hub (or another center) by a scale factor. | [8.G.A.3](https://www.thecorestandards.org/Math/Content/8/G/) (effect of dilations using coordinates); [HSG-SRT.A.1](https://www.thecorestandards.org/Math/Content/HSG/SRT/) |
| 4 | `geo.dilations.scale-factor` | I can find the scale factor between two rotor sizes, enlarging or reducing. | [HSG-SRT.A.1.b](https://www.thecorestandards.org/Math/Content/HSG/SRT/) (a segment's length changes by the scale factor) |
| 4 | `geo.dilations.dilation-properties` | I can explain what a dilation keeps (angles, shape, parallel edges, lines through the center) and what it changes (lengths by k, areas by k²). | [HSG-SRT.A.1.a, A.1.b](https://www.thecorestandards.org/Math/Content/HSG/SRT/); [HSG-CO.A.2](https://www.thecorestandards.org/Math/Content/HSG/CO/) |
| 5 | `geo.symmetry.line-symmetry` | I can find every line of symmetry of a rotor pattern or a badge shape. | [4.G.A.3](https://www.thecorestandards.org/Math/Content/4/G/) (lines of symmetry); [HSG-CO.A.3](https://www.thecorestandards.org/Math/Content/HSG/CO/) |
| 5 | `geo.symmetry.rotational-order` | I can find the order of rotational symmetry, including for a rotor whose slots and bolts repeat different numbers of times. | Related: [HSG-CO.A.3](https://www.thecorestandards.org/Math/Content/HSG/CO/) |
| 5 | `geo.symmetry.symmetry-in-design` | I can use symmetry to make a design choice, and explain why a rotor with no mirror line needs a direction arrow. | [HSG-CO.A.3](https://www.thecorestandards.org/Math/Content/HSG/CO/); related: [HSG-CO.A.2](https://www.thecorestandards.org/Math/Content/HSG/CO/) |

All 15 skills of the unit appear.

## A3. Prerequisite knowledge

| Needed | Taught in | How Halfturn helps a student who lacks it |
|---|---|---|
| Plotting and reading points in all four quadrants | Algebra 1 Unit 3 (Map the Line; Lift Line for Ski) | The design grid shows the quadrant signs. The first items in each lesson use one point only. |
| Angles, a full turn of 360°, angles around a point | Geometry Unit 1: Foundations (`geo.segments-and-angles`, `geo.angle-relationships`; Drawing Board) | Lesson 3's Math Workbench recaps "a full turn is 360°" and "equal parts of a turn". |
| Slope as rise ÷ run | Algebra 1 Unit 3; Geometry Unit 4 (Wayfinder, Lesson 2) | Lesson 2's slope item shows the rise and run of the slot's edge before and after the reflection. |
| The Pythagorean theorem and the 30-60-90 triangle | Geometry Unit 3: Triangles (`geo.pythagorean-theorem`, `geo.special-right-triangles`; Panel Point) | The vector length uses a 6-8-10 triangle. The bolt at 60° recaps "long leg = short leg × √3", with a link to Panel Point. |
| Central angles of a regular polygon (360° ÷ n); quadrilateral names | Geometry Unit 4 (`geo.regular-polygons`, `geo.properties-of-quadrilaterals`; Wayfinder) | Lesson 3's symmetry angle is the same 360 ÷ n. The badge-shape items in the final name the shapes in words. |
| Fractions and decimals | Earlier grades | Scale factors accept the fraction or its decimal (to the nearest hundredth). |

## A4. Real-world sport context

**The scenario.** Halfturn Components (fictional) is designing the H6, a six-bolt disc rotor family in three sizes, in two looks:
- the **Classic**, with six symmetric cutouts
- the **Sweep**, with twelve slanted slots

The student is a junior designer in the studio. They:
- slide the caliper out for bigger rotors
- check what the rotor looks like from its other side
- turn the bolt pattern
- scale the design up to each size, while keeping the hub fit
- decide which design needs a direction arrow

They finish with the **H6 design sheet**.

**What's real (from the brief):**
- **Six bolts or Center Lock.** A six-bolt rotor is fastened with 6 bolts; a Center Lock rotor uses a lockring with notches or splines (F5). On a six-bolt rotor, the six bolts are "laid out in a circle around the axle" (F9).
- **Rotor sizes.** Park Tool names 140, 160, 180 and 203 mm as the main sizes (F8). SRAM's and Shimano's current charts run from 140 to 220 mm (F3, F4). Mountain bike brakes often come with 180 to 220 mm rotors (F10). Bigger rotors generally brake better, because they absorb more heat before overheating (F10).
- **Caliper mounts.** A post mount has its two bolt holes 74 mm apart, centre to centre; an IS mount 51 mm; a flat-mount fork 70 mm (F1).
- **Mounts and rotor sizes.** A bigger rotor may need new brake-mount spacers (F11). On a 160 post mount, SRAM lists a "10 S" spacer for a 170 mm rotor and a "20 S" spacer for a 180 mm rotor (F2). Shimano's chart lists adapters from a 160 mm direct mount for 180, 200 and 203 mm rotors (F4).
- **The arrow.** "Most rotor designs feature an arrow, which should match the rotation of the wheel." (F6)
- **The star pattern.** Rotor bolts are tightened "in a star pattern, tightening every other bolt" (F7). This is quoted as a pattern only, with no procedure or torque (disclaimer 2).
- **Careers** (brief §8):
  - bicycle repairers "Repair and service bicycles", and "Install and adjust brakes and brake pads" (O*NET 49-3091.00, F12)
  - industrial designers "develop the concepts for manufactured products", including "new bicycles", and use 2D CADD software "to sketch ideas" (BLS, F13)

**Modeling assumptions (from the brief):**
- **A1.** The rotor is drawn on a coordinate grid in millimetres, with the hub axle at the origin, flat in the drawing's plane.
- **A2.** A rotor's size is its outer diameter, so its edge is a circle of radius 80 (160), 90 (180) or 101.5 mm (203).
- **A3.** A rotor 20 mm bigger moves its edge 10 mm out, so the caliper is translated 10 mm outward along the line from the hub. SRAM's "20 S" is read as the 20 mm rotor step, not the distance moved. **This move is a model; no source states it.**
- **A4.** The six bolts are equally spaced (60° apart) on a classroom bolt circle of radius 22 mm. **This is the lesson's own number**: the brief couldn't verify the real bolt circle (brief §11).
- **A5.** A bigger rotor of the same design is drawn as a dilation from the hub, **except the bolt circle**, which stays the same so the rotor still fits the same hub.
- **A6.** The Classic's cutouts repeat 6 times and have mirror lines. The Sweep's slots repeat 12 times and have none.
- **A7.** Seen from its other side, the rotor is its mirror image: a reflection over the vertical line through the hub (the y-axis).

**Fictional elements:**
- Halfturn Components, its studio and the H6 family
- the Classic and Sweep designs, every cutout and slot coordinate, and the "H" badge
- the caliper mount positions on the drawing: (90, ±37) on the test fork, and the rear pad centre (64, −48)
- the design sheet
- every shape in the final

Real organizations (SRAM, Shimano, Park Tool, BikeRadar, O*NET, BLS) are named only as sources.

**Disclaimers (word for word, from the brief §10):**
1. "Halfturn Components, its rotors and its drawings are fictional, a classroom example. The mount spacing and rotor sizes follow published manufacturer documents; the rotor designs and the bolt circle are the lesson's own."
2. "This isn't brake setup advice. Choosing a rotor size, adapters, bolts or torque for a real bike follows the brake and frame makers' instructions, and brake work belongs with a qualified mechanic."
3. "The drawing is geometry only: no braking force, heat or strength is calculated, and the caliper's move is modelled as a simple translation."
4. "Real companies are mentioned as context only. Mathlete isn't affiliated with them."

## A5. The central model

**The design grid** (1 unit = 1 mm; the hub axle at O(0, 0); A1). **The drawing conventions:**
- the drawings show the rotor from its own side
- the drawing's "forward" is to the left, so a forward-rolling wheel turns counterclockwise
- rotations are counterclockwise unless a prompt says otherwise

**The H6 sizes** (A2):

| Rotor | Radius | Scale factor from the 160 | From the 180 |
|---|---|---|---|
| H6-160 | 80 mm | 1 | 8/9 ≈ 0.89 |
| H6-180 | 90 mm | 9/8 = 1.125 | 1 |
| H6-203 | 101.5 mm | 203/160 ≈ 1.27 | 203/180 ≈ 1.13 |

**The bolt pattern** (A4; the same on every size, A5):
- six holes on a radius-22 circle, at 0°, 60°, 120°, 180°, 240° and 300°, numbered 1 to 6 counterclockwise:
  - B1(22, 0), B2(11, 11√3), B3(−11, 11√3), B4(−22, 0), B5(−11, −11√3), B6(11, −11√3)
  - 11√3 ≈ 19.05 (a 30-60-90 triangle with hypotenuse 22)
- the turns that carry the pattern onto itself: 60°, 120°, 180°, 240°, 300° (and 360°), so its order is 6
- it has 6 mirror lines: through opposite bolts (0°, 60°, 120°) and halfway between them (30°, 90°, 150°)
- the star pattern "every other bolt" (F7) goes 1 → 3 → 5, then 2 → 4 → 6: each step is a 120° turn

**The Classic** (A6): six cutouts, centred at 30°, 90°, 150°, 210°, 270° and 330°, between the bolts.
- **The cutout at 90°** is a kite: K1(0, 40), K2(8, 48), K3(0, 64), K4(−8, 48).
  - It's symmetric about the y-axis.
  - Its sides are 8√2 and 8√5 ≈ 17.89, and its diagonals are 24 and 16, so its area is 192 mm².
- **Symmetry:** order 6, with 6 mirror lines (the same lines as the bolt pattern).

**The Sweep** (A6): twelve slanted slots at 0°, 30°, … 330°.
- **The slot at 0°** is a parallelogram: S1(30, 4), S2(50, 12), S3(52, 18), S4(32, 10).
  - The long edges have slope 2/5.
  - It's slanted, so no reflection carries it onto itself.
- **Symmetry:**
  - the slots alone have order 12 and no mirror line
  - with the bolts, the whole rotor has order 6 (6 = the greatest common factor of 12 and 6) and no mirror line
  - so it needs a direction arrow (F6)

**The caliper** (A3; the mount spacing is F1):
- **Front (test fork):** post-mount bolts U(90, 37) and L(90, −37), 74 mm apart, on the radius along the positive x-axis.
  - The moves are translations along ⟨1, 0⟩: 160 → 180: ⟨10, 0⟩; 180 → 203: ⟨11.5, 0⟩; 160 → 203: ⟨21.5, 0⟩; 180 → 160: ⟨−10, 0⟩.
  - Each move is half the change in diameter.
- **Rear (frame):** the pad centre R(64, −48) sits on the 80 mm edge of the H6-160 (6-8-10 × 8). Its direction from the hub is (4/5, −3/5).
  - 160 → 180: ⟨8, −6⟩ (length 10), to (72, −54)
  - 160 → 203: ⟨17.2, −12.9⟩ (length 21.5), to (81.2, −60.9)
  - **The link to Lesson 4:** a translation along the line through the hub lands where the dilation from the hub does. (72, −54) = 9/8 × (64, −48), and (81.2, −60.9) = 203/160 × (64, −48).

**The scaled Classic** (A5):
- **At 180 (k = 9/8):**
  - the cutout is (0, 45), (9, 54), (0, 72), (−9, 54)
  - its sides are 9√2 and 9√5 ≈ 20.12, and its area is 192 × 81/64 = 243 mm²
- **At 203 (k = 203/160):** the area is 192 × (203/160)² ≈ 309.07 mm².
- **The bolt circle is not scaled:** a full dilation would put B1 at (24.75, 0), off the hub's pattern.
- **Half-size drawing (k = 1/2):** the spec sheet draws the H6-160 with a 40 mm radius.

**The "H" badge:** a block letter H with 2 mirror lines and order 2. It's drawn by the studio at 2× about its corner (10, 10), so (14, 13) → (18, 16).

**What's physically meaningful:**
- All lengths are positive millimetres.
- The cutouts sit inside the rotor (the largest radius used is 72 mm at 180 and 81.2 mm at 203, both inside the edge).
- The caliper moves are the model of A3, not the real hardware (disclaimer 3).
- Nothing in the lab chooses a rotor size for a bike (disclaimer 2).

## A6. Lessons: progressive teaching sequence

### Lesson 1: Move the Caliper (`geo.translations`)

1. **Hook:** "The H6 comes in three sizes, but the fork's caliper mount stays put. Bigger rotor, bigger circle: the caliper has to slide out to meet it. How far, and which way?"
2. **Objectives:** `translate`, `translation-rules`, `vector-notation`.
3. **Concepts and explanations:**
   - **A translation slides every point the same distance in the same direction.**
     - *Simple:* add the same amounts to every point: (x, y) → (x + a, y + b).
     - *Advanced:* a translation keeps lengths, angles, the slant of every edge, and the way the shape faces. Only its position changes. It's a rigid motion.
     - *Common errors:* subtracting instead of adding a negative; moving along the wrong axis.
   - **Vectors.**
     - *Simple:* the vector ⟨a, b⟩ says "a across, b up". From P to P′ it's ⟨x′ − x, y′ − y⟩: end minus start.
     - *Advanced:*
       - its length is √(a² + b²), by the Pythagorean theorem
       - two moves in a row add their vectors
       - going back is the opposite vector ⟨−a, −b⟩
     - *Common errors:* start minus end (the vector reversed); adding the parts for the length.
   - **The caliper model (A3).**
     - *Simple:* a rotor 20 mm bigger across is 10 mm bigger from the hub to the edge, so the caliper slides out 10 mm.
     - *Advanced:* the move is half the diameter change, along the line from the hub through the caliper. SRAM calls its spacer "20 S" for the 160 → 180 step (F2), naming the rotor step, not the distance.
     - *Common error:* sliding the full diameter change.
4. **Predict first:** "The rotor grows from 160 to 180 mm. How far does the caliper need to slide out?" (20 mm / 10 mm / 180 mm / It doesn't move.) It's revealed in the interactive.
5. **Worked example:** the front caliper, 160 → 180.
   - **The rotor:** the radius goes from 80 to 90, so the edge moves 10 mm out along the x-axis. The vector is ⟨10, 0⟩.
   - **The bolts:** U(90, 37) → (100, 37) and L(90, −37) → (100, −37). The rule is (x, y) → (x + 10, y).
   - **The check:** the bolts are still 74 mm apart, because a translation keeps lengths, so the caliper still fits the 74 mm post mount (F1).
   - **In context:** this is the job a spacer does (F2, F11), modelled as a translation (A3).
6. **Interactive activity: the caliper slide and the slot mover.**
   - **The caliper slide.** The student picks 160, 180 or 203. The rotor redraws, and the caliper slides along its line. Readouts: the vector, the rule, and both bolts' coordinates. A rear view shows the rear caliper sliding along ⟨8, −6⟩ per 10 mm.
   - **The slot mover.** The student moves the Sweep slot around the sheet with arrow keys. Live readouts: the vector so far, the rule, and the four corners. A "compare" overlay shows the slot's edges keeping their slope.
   - **Discovery:** the caliper's move is always half the size change, and a translation never stretches or turns the shape.
7. **Guided practice:** `tr-slide-point`, `tr-same-length`, `tr-rule`, `tr-vector-read`, `tr-203`, `tr-chain`, `tr-back`, `tr-rear`, `tr-rear-length`, `tr-rear-203`, `tr-slot-move`, `tr-rule-write`, `tr-what-changes` (A7).
8. **Knowledge check:** `kc-tr-1`, `kc-tr-2`, `kc-tr-3`.
9. **Independent practice: "New caliper moves".**
   - a point with whole coordinates from −40 to 40 and a vector with whole parts from −20 to 20 (not both 0), asking for the image
   - two such points, asking for the vector from the first to the second
10. **Completion:** badge **Caliper Mover**.

### Lesson 2: The Other Side (`geo.reflections`)

1. **Hook:** "A mechanic looks at the H6 through the spokes, from the bike's other side. The Sweep's slots seem to lean the wrong way. Is it the same rotor?"
2. **Objectives:** `reflect`, `reflection-rules`, `compose-reflections`.
3. **Concepts and explanations:**
   - **A reflection flips every point across a mirror line,** to the same distance on the other side.
     - *Simple:*
       - over the x-axis: (x, y) → (x, −y)
       - over the y-axis: (x, y) → (−x, y)
       - over y = x: (x, y) → (y, x)
       - over y = −x: (x, y) → (−y, −x)
     - *Advanced:* a reflection keeps lengths and angles but reverses orientation. A slanted edge's slope changes sign over an axis, and a counterclockwise turn becomes clockwise. Over a line y = b: (x, y) → (x, 2b − y).
     - *Common errors:* using the other axis's rule; confusing y = x with a 90° rotation.
   - **The other side (A7).**
     - *Simple:* seen from its other side, the rotor is reflected over the vertical line through the hub (the y-axis).
     - *Advanced:* so the Sweep's slots lean the other way and its turning direction reverses. That's why the arrow is read from the rotor's own side (F6).
   - **Two reflections.**
     - *Simple:* reflect, then reflect again over a second line through the hub, and the result is a rotation.
     - *Advanced:*
       - the angle is twice the angle from the first line to the second, counterclockwise
       - the x-axis then the y-axis (90° apart) gives 180°
       - the x-axis then y = x (45°) gives 90°
       - the Classic's neighbouring mirror lines (30°) give 60°, exactly one bolt step
       - swapping the order reverses the direction
     - *Common errors:* using the angle between the lines without doubling; ignoring the order.
4. **Predict first:** "Reflect the slot over the x-axis, then over the y-axis. What single move does the same thing?" (A reflection / A translation / A rotation / Nothing: it's back where it started.) It's revealed in the interactive.
5. **Worked example:** the Sweep slot's corner S1(30, 4).
   - **The x-axis:** (30, 4) → (30, −4).
   - **Then the y-axis:** (30, −4) → (−30, −4).
   - **Compare with a 180° rotation of S1:** (−30, −4). It's the same point, and it works for every corner, so the two reflections are a 180° turn about the hub.
   - **In context:** the Classic's mirror lines are 30° apart, so two of its reflections make a 60° turn, the step from one bolt to the next.
6. **Interactive activity: the mirror bench.**
   - The student picks a mirror line (x-axis, y-axis, y = x, y = −x) and sees the slot's image with the corner coordinates.
   - A second mirror can be added: the bench shows the combined result and names it ("rotation by 90° counterclockwise").
   - A "flip the rotor" toggle shows the whole Sweep from its other side, with its arrow reversing.
   - Presets: the x-axis, y = x, and the Classic's 0° and 30° lines.
   - **Discovery:** two mirrors through the hub make a turn of twice their angle.
7. **Guided practice:** `rf-seen-other-side`, `rf-x-axis`, `rf-rule-x`, `rf-rule-yx`, `rf-rule-ynx`, `rf-slope-flip`, `rf-direction`, `rf-compose-180`, `rf-compose-name`, `rf-compose-90`, `rf-classic-lines`, `rf-order-matters`, `rf-line-other` (A7).
8. **Knowledge check:** `kc-rf-1`, `kc-rf-2`, `kc-rf-3`.
9. **Independent practice: "New mirror checks".**
   - **Reflect a point:** whole coordinates from −40 to 40 (not 0, and with |x| ≠ |y|) over one of the four lines.
   - **Name the turn:** two different lines from {x-axis, y = x, y-axis, y = −x} in order. The answer is the counterclockwise rotation 2(β − α), reduced to 0–359°.
10. **Completion:** badge **Mirror Checker**.

### Lesson 3: Six Bolts Round (`geo.rotations`)

1. **Hook:** "Six bolts hold the H6 to the hub, laid out in a circle around the axle (F9). Turn the wheel: where does each bolt go, and when does the rotor look exactly the same again?"
2. **Objectives:** `rotate`, `rotation-rules`, `rotational-symmetry`.
3. **Concepts and explanations:**
   - **A rotation turns every point about a center by the same angle.**
     - *Simple:* about the hub (the origin), counterclockwise:
       - 90°: (x, y) → (−y, x)
       - 180°: (x, y) → (−x, −y)
       - 270°: (x, y) → (y, −x)
     - *Advanced:*
       - a rotation keeps distances from the center, lengths and angles
       - a clockwise 90° turn is the same as a counterclockwise 270° turn
       - whole turns (360°) change nothing, so 540° is the same as 180°
     - *Common errors:* turning the wrong way; using the reflection rule (y, x) for a 90° turn; swapping without the sign change.
   - **Rotational symmetry.**
     - *Simple:* a pattern of n equal parts evenly around the hub looks the same after a turn of 360° ÷ n, and its multiples.
     - *Advanced:* the six bolts repeat every 60°, so a quarter turn (90°) does *not* carry the pattern onto itself. Bolt 1 at (22, 0) lands at (0, 22), where there's no bolt.
     - *Common errors:* giving n instead of 360 ÷ n; assuming every "nice" angle works.
   - **The bolt at 60°.**
     - *Simple:* B2 is 22 mm from the hub at 60°, so it's the corner of a 30-60-90 triangle.
     - *Advanced:* the short leg is 22 ÷ 2 = 11 (across), and the long leg is 11√3 ≈ 19.05 (up).
     - *Common error:* swapping the legs.
   - **The star pattern.** Park Tool describes tightening "every other bolt" (F7): 1 → 3 → 5, then 2 → 4 → 6. Each step is a 120° turn. It's quoted for the geometry only (disclaimer 2).
   - **Center Lock.** Some hubs use Center Lock instead: a lockring with notches or splines, not six bolts (F5).
4. **Predict first:** "The wheel makes a quarter turn. Does the bolt pattern look the same?" (Yes / No / Only from the other side.) It's revealed in the interactive.
5. **Worked example:** the Sweep slot's corner S1(30, 4), turned 90°.
   - **The rule:** (x, y) → (−y, x), so (30, 4) → (−4, 30).
   - **The check:** both points are √(30² + 4²) = √916 from the hub, so the distance is kept, and the new point is a quarter turn counterclockwise.
   - **In context:** after a quarter turn of the wheel, that slot corner is up near the top of the rotor.
6. **Interactive activity: the turntable.**
   - The student turns the rotor in 30° steps (arrow keys). Each bolt, cutout and slot that lands on a matching one lights up with a ✓ and words.
   - A readout lists the angles so far that carry the pattern onto itself.
   - A design switch shows the Classic, the Sweep, or the bolts alone.
   - A "star pattern" button steps bolt 1 → 3 → 5 → 2 → 4 → 6, showing the 120° turn each time.
   - **Discovery:** the bolts repeat every 60°, the Sweep's slots every 30°, and 90° matches neither.
7. **Guided practice:** `ro-bolt-angle`, `ro-b4`, `ro-quarter`, `ro-quarter-bolt`, `ro-b2`, `ro-rule-90`, `ro-rule-180`, `ro-rule-270`, `ro-classic`, `ro-star`, `ro-maps-onto`, `ro-sym-angle`, `ro-sweep-angle`, `ro-turns` (A7).
8. **Knowledge check:** `kc-ro-1`, `kc-ro-2`, `kc-ro-3`.
9. **Independent practice: "New quarter turns".**
   - a point with whole coordinates from −40 to 40 (not 0, with |x| ≠ |y|) turned 90°, 180° or 270°
   - a pattern of n identical cutouts, with n from {3, 4, 5, 6, 8, 9, 10, 12, 15, 18, 20, 24}, asking for the smallest turn
10. **Completion:** badge **Bolt Circle**.

### Lesson 4: One Design, Three Sizes (`geo.dilations`)

1. **Hook:** "Marketing wants the Classic in all three sizes, looking exactly the same. Scale the drawing up from the hub, but the six bolts still have to fit the same hub."
2. **Objectives:** `dilate`, `scale-factor`, `dilation-properties`.
3. **Concepts and explanations:**
   - **A dilation from a center multiplies every distance from the center by the scale factor k.**
     - *Simple:* from the hub (the origin), (x, y) → (kx, ky). If k > 1 it enlarges, and if 0 < k < 1 it reduces.
     - *Advanced:* from another center C: P′ = C + k(P − C).
     - *Common errors:* scaling only one coordinate; scaling about the wrong center.
   - **Scale factor.**
     - *Simple:* k = new length ÷ old length, so 160 → 180 is 90 ÷ 80 = 9/8.
     - *Advanced:*
       - going back is the reciprocal (8/9)
       - 160 → 203 is 101.5 ÷ 80 = 203/160 ≈ 1.27
       - a difference (10 mm) is not a scale factor
     - *Common errors:* subtracting the sizes; flipping the fraction.
   - **What a dilation keeps.**
     - *Simple:* the shape and its angles stay the same, and lengths are multiplied by k.
     - *Advanced:*
       - areas are multiplied by k²
       - every edge keeps its slant (parallel lines stay parallel)
       - a line through the center stays the same line (HSG-SRT.A.1.a)
       - the center itself doesn't move
     - *Common errors:* multiplying the area by k; scaling the angles.
   - **Halfturn's real limit (A5).**
     - *Simple:* the bolts must fit the hub, so the bolt circle stays at radius 22 on every size. Everything else is dilated.
     - *Advanced:* so the H6-180 as a whole is *not* an exact dilation of the H6-160. It's a dilation of the design, with the hub fit held fixed.
4. **Predict first:** "Scale the Classic cutout from the 160 to the 180. Its area goes up by…" (1.125 times / about 1.27 times / 10 mm² / It stays the same.) It's revealed in the interactive.
5. **Worked example:** the Classic cutout, 160 → 180.
   - **The scale factor:** k = 90 ÷ 80 = 9/8.
   - **The corners:** K2(8, 48) → (9, 54) and K3(0, 64) → (0, 72).
   - **The lengths:** the side K2K3 is 8√5 ≈ 17.89, and it becomes 9√5 ≈ 20.12 (× 9/8).
   - **The area:** 192 → 192 × (9/8)² = 243 mm².
   - **In context:** the 180's cutouts are 81/64 ≈ 1.27 times the area, not 1.125 times.
6. **Interactive activity: the size bench.**
   - The student picks 160, 180 or 203 and sees the Classic redrawn from the hub, with the scale factor and the cutout's corners, side and area.
   - A switch compares "dilate everything", which moves the bolts off the hub's pattern (✗, in words), with "Halfturn's way: bolt circle fixed" (✓).
   - A "half-size print" button draws the 160 at k = 1/2.
   - **Discovery:** lengths go up by k, area by k², the angles never change, and the hub fit is the one thing a real size change keeps fixed.
7. **Guided practice:** `di-k-180`, `di-k-203`, `di-k-back`, `di-cutout`, `di-side`, `di-angle`, `di-area`, `di-bolt`, `di-bolt-fit`, `di-half`, `di-props`, `di-line`, `di-centre-other`, `di-pad-link` (A7).
8. **Knowledge check:** `kc-di-1`, `kc-di-2`, `kc-di-3`.
9. **Independent practice: "New sizes".**
   - **Dilate a point:** whole coordinates, multiples of 8 from −64 to 64 (not 0), with k from {9/8, 5/4, 3/2, 1/2, 3/4}. Every answer lands on a multiple of 1/8.
   - **Scale an area:** a cutout area from 64 to 400 mm² in steps of 16, with a radius pair from {60→90, 80→100, 90→60, 60→80, 100→120, 80→120}. The answer is the area × k².
10. **Completion:** badge **Size Shifter**.

### Lesson 5: Which Way It Turns (`geo.symmetry`)

1. **Hook:** "Marketing loves the Sweep and hates the arrow printed on it. Can Halfturn drop the arrow? Use symmetry to decide."
2. **Objectives:** `line-symmetry`, `rotational-order`, `symmetry-in-design`.
3. **Concepts and explanations:**
   - **Line symmetry.**
     - *Simple:* a line of symmetry folds the design onto itself. The Classic has 6; the Sweep has none.
     - *Advanced:*
       - the bolt pattern's 6 lines pass through opposite bolts and halfway between them
       - a slanted slot has no mirror line, so neither does a ring of them
     - *Common errors:* counting only the lines through bolts; counting the diagonals of a rectangle.
   - **Order of rotational symmetry.**
     - *Simple:* how many times the design matches itself in one full turn. The Classic has order 6, and the Sweep's slots alone have order 12.
     - *Advanced:* with the bolts, a turn must match the slots *and* the bolts. 12 slots and 6 bolts (lined up at 0°) give order 6, the greatest common factor. 8 slots with 6 bolts give only order 2.
     - *Common errors:* ignoring the bolts; giving the angle instead of the order.
   - **Symmetry in design.**
     - *Simple:* a design with a mirror line looks the same either way round. A design without one doesn't.
     - *Advanced:*
       - the Sweep with no mirror line, fitted the other way round, is its mirror image, with the slots leaning the other way (Lesson 2)
       - that's what the arrow guards against: it "should match the rotation of the wheel" (F6)
       - to keep the whole rotor at order 6 with six bolts, use a slot count that's a multiple of 6
4. **Predict first:** "Which design could Halfturn sell without an arrow?" (The Classic / The Sweep / Both / Neither.) It's revealed in the interactive.
5. **Worked example:** the Sweep's symmetry.
   - **Lines:** a slot leans one way, and its reflection leans the other, so no line folds the ring onto itself: 0 lines.
   - **Order:** the slots repeat every 30° (order 12), and the bolts every 60°. A turn that matches both must be a multiple of 60°, so the whole rotor has order 6.
   - **In context:** the Sweep has rotational symmetry but no mirror line, so mounted the other way round it's a different-looking rotor. It keeps its arrow (F6).
6. **Interactive activity: the pattern designer.**
   - The student sets the slot count (3 to 24), the slot style (symmetric or slanted), and the bolts on or off.
   - Live readouts: the lines of symmetry (drawn and counted), the order, the smallest turn, and "arrow needed?" (yes when there's no mirror line).
   - Presets: the Classic, the Sweep, and 8 slots with 6 bolts.
   - **Discovery:** order = the greatest common factor of the slot and bolt counts (when they're lined up), and any slanted pattern needs an arrow.
7. **Guided practice:** `sy-classic-lines`, `sy-classic-order`, `sy-sweep-lines`, `sy-sweep-order-slots`, `sy-sweep-order-rotor`, `sy-why-arrow`, `sy-badge`, `sy-design-tick`, `sy-design-8`, `sy-bolts-lines`, `sy-which`, `sy-write` (A7).
8. **Knowledge check:** `kc-sy-1`, `kc-sy-2`, `kc-sy-3`.
9. **Independent practice: "New patterns".**
   - a slot count m from 4 to 24 with 6 bolts, lined up, asking for the order
   - a badge shape from the list (square 4, rectangle 2, rhombus 2, kite 1, isosceles trapezoid 1, parallelogram 0, equilateral triangle 3, regular pentagon 5, regular hexagon 6), asking for its lines of symmetry
10. **Completion:** badge **Symmetry Setter**.

## A7. Question bank (every question)

**Formats:**
- Types follow `teaching-framework.md` §4.
- "Choice" lists the right option first in this table only. In the lab, options are shuffled (B7).
- Points are answered as two numbers, x and y ("point" below).
- Lengths are in millimetres.
- Root answers accept the exact form or the decimal to the nearest hundredth (± 0.01). Fractions accept the fraction or the decimal to the nearest hundredth.

**Skills** use the short ids of A2.

### Lesson 1: Move the Caliper

| ID | Skill | Level | Type | Prompt | Answer | Accepted forms | Hints (1 → 3) | Solution | Traps (value → code → feedback) |
|---|---|---|---|---|---|---|---|---|---|
| `tr-slide-point` | translate | Beginner | point | The fork's upper mount bolt is at U(90, 37). For the 180 rotor the caliper slides ⟨10, 0⟩. Where does U go? | (100, 37) | — | 1. ⟨10, 0⟩ means 10 right, 0 up. 2. Add 10 to x. 3. y doesn't change. | (90 + 10, 37 + 0) = (100, 37). | (90, 47) → `translate-wrong-axis` → "The 10 goes on x: ⟨10, 0⟩ is across, not up." · (80, 37) → `translate-sign` → "+10 moves right: add it." |
| `tr-same-length` | translate | Beginner | number | After the slide, how far apart are the two mount bolts (they started 74 mm apart, F1)? | 74 | 74 | 1. Did the slide stretch anything? 2. Both bolts moved the same way. 3. A translation keeps lengths. | Both bolts move by ⟨10, 0⟩, so their distance is still 74 mm, and the caliper still fits the post mount. | 84 → `translate-stretches` → "A slide moves both bolts the same amount; the gap doesn't change." |
| `tr-rule` | translation-rules | Beginner | choice | Which rule slides the caliper for the 180 rotor? Options: (x, y) → (x + 10, y); (x, y) → (x + 10, y + 10); (x, y) → (10x, y); (x, y) → (x, y + 10). | (x, y) → (x + 10, y) | — | 1. The vector is ⟨10, 0⟩. 2. Add 10 to x, 0 to y. 3. No multiplying in a translation. | ⟨10, 0⟩ adds 10 to every x and leaves every y. | (x + 10, y + 10) / (x, y + 10) → `translate-wrong-axis` → "⟨10, 0⟩ has no up part." · (10x, y) → `rule-not-translation` → "Multiplying stretches: that's not a slide." |
| `tr-vector-read` | vector-notation | Beginner | fields (a, b) | U moved from (90, 37) to (100, 37). Write the move as a vector ⟨a, b⟩. | ⟨10, 0⟩ | 10; 0 | 1. Vector = end − start. 2. 100 − 90 across. 3. 37 − 37 up. | ⟨100 − 90, 37 − 37⟩ = ⟨10, 0⟩. | ⟨−10, 0⟩ → `vector-reversed` → "End minus start: (100, 37) − (90, 37)." |
| `tr-203` | translate | Intermediate | point | For the 203 rotor, the edge moves out (203 − 160) ÷ 2 mm from the 160. Where does U(90, 37) go? | (111.5, 37) | 111.5; 37 | 1. The radius changes by half the diameter change. 2. 43 ÷ 2 = 21.5. 3. Add 21.5 to x. | 203 − 160 = 43 across, so 21.5 out (A3): (90 + 21.5, 37) = (111.5, 37). | (133, 37) → `diameter-not-radius` → "The edge moves half the change in diameter: 21.5, not 43." |
| `tr-chain` | vector-notation | Intermediate | fields (a, b) | 160 → 180 is ⟨10, 0⟩ and 180 → 203 is ⟨11.5, 0⟩. Which single vector does both? | ⟨21.5, 0⟩ | 21.5; 0 | 1. Two slides in a row add up. 2. Add the across parts. 3. 10 + 11.5. | ⟨10 + 11.5, 0 + 0⟩ = ⟨21.5, 0⟩, the same as 160 → 203 directly. | ⟨1.5, 0⟩ → `compose-subtract` → "Moves in a row add; they don't subtract." |
| `tr-back` | vector-notation | Intermediate | fields (a, b) | The test rider wants the 160 back on. Which vector moves the caliper from the 180 spot back to the 160 spot? | ⟨−10, 0⟩ | −10; 0 | 1. Going back undoes the move. 2. The opposite of ⟨10, 0⟩. 3. Change both signs. | The opposite vector: ⟨−10, 0⟩. | ⟨10, 0⟩ → `translate-sign` → "That moves it further out. Back is the opposite direction." |
| `tr-rear` | translate | Intermediate | point | The rear caliper's pad centre is at R(64, −48). For the 180 rotor it slides ⟨8, −6⟩. Where does R go? | (72, −54) | — | 1. Add 8 to x. 2. Add −6 to y. 3. −48 + (−6). | (64 + 8, −48 − 6) = (72, −54). | (56, −42) → `translate-sign` → "Add the vector's parts as they are: +8 and −6." |
| `tr-rear-length` | vector-notation | Advanced | number | How long is the vector ⟨8, −6⟩? | 10 | 10 | 1. The vector is the hypotenuse of a right triangle. 2. Legs 8 and 6. 3. √(64 + 36). | √(8² + 6²) = √100 = 10 mm, the same 10 mm move as the front (A3). | 14 → `vector-add-parts` → "Lengths don't add like that: use √(a² + b²)." · 2 → `vector-add-parts` → "Square, add, then take the root." |
| `tr-rear-203` | vector-notation, translate | Advanced | point | For the 203, the rear caliper moves 21.5 mm in the same direction as ⟨8, −6⟩ (which is 10 mm long). Where does R(64, −48) go? | (81.2, −60.9) | 81.2; −60.9 | 1. 21.5 mm is 2.15 times the 10 mm vector. 2. 2.15 × ⟨8, −6⟩ = ⟨17.2, −12.9⟩. 3. Add it to R. | ⟨8, −6⟩ × 2.15 = ⟨17.2, −12.9⟩; (64 + 17.2, −48 − 12.9) = (81.2, −60.9). | (85.5, −69.5) → `vector-not-scaled` → "21.5 is the vector's length, not each part: scale ⟨8, −6⟩ by 2.15." |
| `tr-slot-move` | translate | Beginner | fields (4) | Move the Sweep slot by ⟨−12, 5⟩. Find S1′ (from S1(30, 4)) and S3′ (from S3(52, 18)). | S1′(18, 9), S3′(40, 23) | 18; 9; 40; 23 | 1. Subtract 12 from each x. 2. Add 5 to each y. 3. Do it for both corners. | S1′ = (30 − 12, 4 + 5) = (18, 9); S3′ = (52 − 12, 18 + 5) = (40, 23). | S1′ (42, −1) → `translate-sign` → "−12 moves left: subtract 12." |
| `tr-rule-write` | translation-rules | Intermediate | choice | Which rule is the move ⟨−12, 5⟩? Options: (x, y) → (x − 12, y + 5); (x, y) → (x + 12, y − 5); (x, y) → (x + 5, y − 12); (x, y) → (−12x, 5y). | (x − 12, y + 5) | — | 1. a goes with x, b with y. 2. a = −12. 3. b = +5. | ⟨−12, 5⟩ subtracts 12 from x and adds 5 to y. | (x + 12, y − 5) → `vector-reversed` → "That's the move back." · (x + 5, y − 12) → `translate-wrong-axis` → "a goes with x." · (−12x, 5y) → `rule-not-translation` → "A slide adds; it doesn't multiply." |
| `tr-what-changes` | translation-rules | Intermediate | tick all | After sliding the slot, which stay the same? Options: its edge lengths; its angles; the slope of each edge; the way it faces; the coordinates of its corners. | lengths, angles, slopes, the way it faces | exact set | 1. A slide doesn't turn or stretch. 2. What does change? 3. Only where it is. | A translation keeps lengths, angles, slopes and orientation. Only the position (the coordinates) changes. | + coordinates → `translate-coords-same` → "The corners move: that's the point of a slide." · missing one → `missed-one` → "One more stays the same." |
| `kc-tr-1` | translate | Beginner | point | Slide (−20, 15) by ⟨6, −9⟩. | (−14, 6) | — | 1. Add 6 to x. 2. Add −9 to y. 3. −20 + 6 and 15 − 9. | (−20 + 6, 15 − 9) = (−14, 6). | (−26, 24) → `translate-sign` → "Add the parts as they are." |
| `kc-tr-2` | vector-notation | Beginner | fields (a, b) | The vector from (5, 8) to (−3, 8)? | ⟨−8, 0⟩ | −8; 0 | 1. End minus start. 2. −3 − 5. 3. 8 − 8. | ⟨−3 − 5, 8 − 8⟩ = ⟨−8, 0⟩. | ⟨8, 0⟩ → `vector-reversed` → "End minus start, not start minus end." |
| `kc-tr-3` | translation-rules | Intermediate | choice | Which rule is a translation? Options: (x, y) → (x − 4, y + 7); (x, y) → (−x, y); (x, y) → (2x, 2y); (x, y) → (y, x). | (x − 4, y + 7) | — | 1. A translation adds fixed amounts. 2. Which one only adds? 3. The first. | Only (x − 4, y + 7) adds the same amounts to every point. | (−x, y) / (y, x) → `rule-not-translation` → "That's a reflection." · (2x, 2y) → `rule-not-translation` → "That's a dilation." |

### Lesson 2: The Other Side

| ID | Skill | Level | Type | Prompt | Answer | Accepted forms | Hints (1 → 3) | Solution | Traps (value → code → feedback) |
|---|---|---|---|---|---|---|---|---|---|
| `rf-seen-other-side` | reflect | Beginner | point | From the rotor's other side, the drawing is reflected over the y-axis (A7). Where does slot corner S2(50, 12) appear? | (−50, 12) | — | 1. Over the y-axis, x changes sign. 2. y stays. 3. (−50, 12). | (x, y) → (−x, y): (50, 12) → (−50, 12). | (50, −12) → `reflect-wrong-axis` → "That's over the x-axis. The other side flips left and right." |
| `rf-x-axis` | reflect | Beginner | choice | The mount bolts are U(90, 37) and L(90, −37). L is the reflection of U over which line? Options: the x-axis; the y-axis; y = x; the line x = 90. | the x-axis | — | 1. What changed? 2. Only the sign of y. 3. That's the x-axis rule. | (90, 37) → (90, −37): the x-axis rule (x, y) → (x, −y). | the y-axis / y = x → `reflect-wrong-axis` → "Only y changed sign." · x = 90 → `reflect-wrong-axis` → "Both bolts lie on x = 90; reflecting over it wouldn't move them." |
| `rf-rule-x` | reflection-rules | Beginner | point | Reflect S3(52, 18) over the x-axis. | (52, −18) | — | 1. Over the x-axis, y changes sign. 2. x stays. 3. (52, −18). | (x, y) → (x, −y). | (−52, 18) → `reflect-wrong-axis` → "Over the x-axis, x stays put." |
| `rf-rule-yx` | reflection-rules | Intermediate | point | Reflect S1(30, 4) over the line y = x. | (4, 30) | — | 1. Over y = x, the coordinates swap. 2. No sign changes. 3. (4, 30). | (x, y) → (y, x): (4, 30). | (−4, 30) → `reflect-as-rotate` → "That's a 90° turn. A reflection over y = x just swaps." |
| `rf-rule-ynx` | reflection-rules | Intermediate | point | Reflect S2(50, 12) over the line y = −x. | (−12, −50) | — | 1. Over y = −x, swap and change both signs. 2. (y, x) then negate. 3. (−12, −50). | (x, y) → (−y, −x): (−12, −50). | (12, 50) → `reflect-wrong-axis` → "That's over y = x. For y = −x, change both signs too." |
| `rf-slope-flip` | reflect | Intermediate | number | S1(30, 4) to S2(50, 12) has slope 2/5. After reflecting the slot over the y-axis, what's that edge's slope? | −2/5 | −0.4, −2/5 | 1. Reflect both ends: (−30, 4) and (−50, 12). 2. Rise 8, run −20. 3. 8 ÷ (−20). | The rise stays 8 and the run becomes −20, so the slope is −2/5: the slot leans the other way. | 2/5 → `reflect-keeps-slant` → "A mirror reverses the lean: the run changes sign." |
| `rf-direction` | reflect | Beginner | choice | In the drawing, the wheel turns counterclockwise. Seen from the rotor's other side, it turns… Options: clockwise; counterclockwise; it doesn't turn. | clockwise | — | 1. A reflection reverses orientation. 2. Picture a clock in a mirror. 3. Counterclockwise becomes clockwise. | A reflection reverses the direction of a turn. | counterclockwise → `reflect-keeps-turn` → "A mirror reverses turning direction." |
| `rf-compose-180` | compose-reflections | Intermediate | point | Reflect S1(30, 4) over the x-axis, then reflect the result over the y-axis. Where does it end up? | (−30, −4) | — | 1. First: (30, −4). 2. Then change the sign of x. 3. (−30, −4). | (30, 4) → (30, −4) → (−30, −4). | (30, −4) → `compose-step` → "That's after the first mirror only. Now reflect over the y-axis." |
| `rf-compose-name` | compose-reflections | Intermediate | choice | The x-axis then the y-axis together are the same as… Options: a 180° rotation about the hub; a reflection over y = x; a translation; a 90° rotation. | a 180° rotation | — | 1. Compare (−30, −4) with (30, 4). 2. Both signs changed. 3. That's the 180° rule. | (x, y) → (−x, −y) is a 180° rotation: twice the 90° between the lines. | y = x → `reflect-wrong-axis` → "y = x would swap, not negate." · translation → `rule-not-translation` → "Nothing was added: the points turned about the hub." · 90° → `compose-not-double` → "The lines are 90° apart; the turn is twice that." |
| `rf-compose-90` | compose-reflections | Advanced | number | Reflect over the x-axis, then over y = x (45° apart). The result is a counterclockwise rotation of how many degrees? | 90 | 90 | 1. Try S1(30, 4): (30, −4), then (−4, 30). 2. Compare with the 90° rule. 3. Twice 45°. | (30, 4) → (−4, 30), the 90° rule. The turn is 2 × 45° = 90°. | 45 → `compose-not-double` → "The turn is twice the angle between the mirrors." |
| `rf-classic-lines` | compose-reflections | Advanced | number | Two of the Classic's mirror lines next to each other are 30° apart. Reflecting over one, then the next (counterclockwise), is a rotation of how many degrees? | 60 | 60 | 1. Two mirrors through a point make a rotation. 2. It's twice the angle. 3. 2 × 30. | 2 × 30° = 60°: one bolt to the next. | 30 → `compose-not-double` → "Double the angle between the mirrors." |
| `rf-order-matters` | compose-reflections | Advanced | choice | The x-axis then y = x gave 90° counterclockwise. What about y = x first, then the x-axis? Options: 90° clockwise (270° counterclockwise); 90° counterclockwise; 180°; no rotation. | 90° clockwise | — | 1. Try S1(30, 4): over y = x is (4, 30). 2. Then over the x-axis: (4, −30). 3. That's the 270° rule. | (30, 4) → (4, 30) → (4, −30) = (y, −x): 270° counterclockwise, which is 90° clockwise. The order reverses the turn. | 90° counterclockwise → `compose-order` → "Swapping the mirrors reverses the turn." · 180° / none → `compose-not-double` → "Twice 45° is 90°; the order sets the direction." |
| `rf-line-other` | reflect | Advanced | point | The drawing has a guide line y = 50. Reflect U(90, 37) over it. | (90, 63) | — | 1. U is 13 below the line. 2. Its image is 13 above. 3. 50 + 13. | 50 − 37 = 13, so the image is at y = 50 + 13 = 63: (90, 63). In general (x, 2b − y). | (90, −37) → `reflect-wrong-axis` → "That's over the x-axis; the mirror here is y = 50." |
| `kc-rf-1` | reflection-rules | Beginner | point | Reflect (−7, 18) over the x-axis. | (−7, −18) | — | 1. y changes sign. 2. x stays. 3. (−7, −18). | (x, −y). | (7, 18) → `reflect-wrong-axis` → "Over the x-axis, x stays." |
| `kc-rf-2` | reflection-rules | Beginner | point | Reflect (12, −5) over y = x. | (−5, 12) | — | 1. Swap. 2. Keep the signs. 3. (−5, 12). | (y, x). | (5, −12) → `reflect-wrong-axis` → "That's y = −x. For y = x, just swap." |
| `kc-rf-3` | compose-reflections | Intermediate | number | Two mirror lines through the hub are 45° apart. Reflecting over one then the other is a rotation of how many degrees? | 90 | 90 | 1. Twice the angle. 2. 2 × 45. 3. 90. | 2 × 45° = 90°. | 45 → `compose-not-double` (as above) |

### Lesson 3: Six Bolts Round

| ID | Skill | Level | Type | Prompt | Answer | Accepted forms | Hints (1 → 3) | Solution | Traps (value → code → feedback) |
|---|---|---|---|---|---|---|---|---|---|
| `ro-bolt-angle` | rotational-symmetry | Beginner | number | Six bolts are evenly spaced around the hub. What's the angle from one bolt to the next? | 60 | 60 | 1. A full turn is 360°. 2. Six equal parts. 3. 360 ÷ 6. | 360 ÷ 6 = 60°. | 6 → `order-vs-angle` → "6 is how many bolts; the angle is 360 ÷ 6." |
| `ro-b4` | rotation-rules | Beginner | point | Bolt 1 is at (22, 0). Where is it after a 180° turn? | (−22, 0) | — | 1. 180°: (x, y) → (−x, −y). 2. −22 and −0. 3. (−22, 0). | (−22, 0): bolt 4's place. | (0, −22) → `rotate-wrong-angle` → "That's 270°. Half a turn changes both signs." |
| `ro-quarter` | rotation-rules | Beginner | point | Bolt 1 (22, 0) after a 90° counterclockwise turn? | (0, 22) | — | 1. 90°: (x, y) → (−y, x). 2. −0 and 22. 3. (0, 22). | (−0, 22) = (0, 22). | (0, −22) → `rotate-direction` → "That's clockwise. Counterclockwise from (22, 0) goes up." |
| `ro-quarter-bolt` | rotational-symmetry | Intermediate | choice | Is (0, 22) one of the six bolt holes? Options: no; yes. | no | — | 1. The holes are at 0°, 60°, 120°… 2. (0, 22) is at 90°. 3. 90 isn't a multiple of 60. | No: the bolts are every 60°, and 90° isn't a multiple of 60, so a quarter turn doesn't carry the pattern onto itself. | yes → `rot-sym-90` → "The holes are at multiples of 60°; 90° isn't one." |
| `ro-b2` | rotate | Intermediate | fields (x, y) | Bolt 2 is bolt 1 (22, 0) turned 60°. Find its coordinates (a 30-60-90 triangle with hypotenuse 22). | (11, 11√3) | 11; 11√3 or 19.05 | 1. The short leg is half the hypotenuse. 2. The short leg is across (x). 3. The long leg is the short leg × √3. | x = 22 ÷ 2 = 11; y = 11√3 ≈ 19.05. | (11√3, 11) → `special-swap` → "At 60° from the x-axis, the point is higher than it is far across: y is the long leg." |
| `ro-rule-90` | rotation-rules | Beginner | point | Turn slot corner S1(30, 4) by 90° counterclockwise. | (−4, 30) | — | 1. (x, y) → (−y, x). 2. −y = −4. 3. x = 30. | (−4, 30). | (4, −30) → `rotate-direction` → "That's clockwise." · (4, 30) → `rotate-as-reflect` → "Swapping alone is the y = x reflection; a turn also changes a sign." |
| `ro-rule-180` | rotation-rules | Beginner | point | Turn S2(50, 12) by 180°. | (−50, −12) | — | 1. Both signs change. 2. −50. 3. −12. | (−x, −y) = (−50, −12). | (−50, 12) → `rotate-as-reflect` → "Changing one sign is a reflection. A half turn changes both." |
| `ro-rule-270` | rotation-rules | Intermediate | point | Turn S3(52, 18) by 270° counterclockwise. | (18, −52) | — | 1. 270°: (x, y) → (y, −x). 2. It's the same as 90° clockwise. 3. (18, −52). | (y, −x) = (18, −52). | (−18, 52) → `rotate-direction` → "That's 90° counterclockwise; 270° is three quarter turns." |
| `ro-classic` | rotate | Intermediate | point | The Classic's cutout corner K2(8, 48) after a quarter turn counterclockwise? | (−48, 8) | — | 1. Use the 90° rule. 2. (−y, x). 3. (−48, 8). | (−48, 8). | (48, −8) → `rotate-direction` → "That's clockwise." |
| `ro-star` | rotate | Intermediate | number | In the star pattern (F7), the next bolt after bolt 1 is bolt 3: "every other bolt". What turn takes bolt 1's place to bolt 3's? | 120 | 120 | 1. Neighbouring bolts are 60° apart. 2. Bolt 3 is two steps on. 3. 2 × 60. | 2 × 60° = 120°. | 60 → `star-every-bolt` → "Every *other* bolt skips one: two steps of 60°." |
| `ro-maps-onto` | rotational-symmetry | Intermediate | tick all | Which turns carry the bolt pattern onto itself? Options: 60°; 90°; 120°; 180°; 240°; 270°. | 60°, 120°, 180°, 240° | exact set | 1. The bolts are every 60°. 2. Which options are multiples of 60? 3. 90 and 270 aren't. | Multiples of 60°: 60, 120, 180, 240. | 90° / 270° → `rot-sym-90` → "A quarter turn puts a bolt at 90°, where there's no hole." · missing → `missed-one` → "Every multiple of 60° works." |
| `ro-sym-angle` | rotational-symmetry | Beginner | number | The Classic has six identical cutouts. Smallest turn that carries the Classic onto itself? | 60 | 60 | 1. Six equal parts of 360°. 2. Its bolts also repeat every 60°. 3. 360 ÷ 6. | 60°. | 6 → `order-vs-angle` → "That's the count; the angle is 360 ÷ 6." |
| `ro-sweep-angle` | rotational-symmetry | Intermediate | number | The Sweep's twelve slots alone (without the bolts): smallest turn that carries them onto themselves? | 30 | 30 | 1. Twelve equal parts. 2. 360 ÷ 12. 3. 30. | 30°. | 12 → `order-vs-angle` → "That's the count, not the angle." |
| `ro-turns` | rotate | Advanced | point | The wheel rolls forward one and a half turns (540° counterclockwise). Where is bolt 1, which started at (22, 0)? | (−22, 0) | — | 1. A full turn changes nothing. 2. 540 − 360 = 180. 3. Use the 180° rule. | 540° = 360° + 180°: the same as 180°, so (−22, 0). | (22, 0) → `rot-full-turns` → "Take off the full turn, but keep the extra half." |
| `kc-ro-1` | rotation-rules | Beginner | point | Turn (9, −14) by 90° counterclockwise. | (14, 9) | — | 1. (−y, x). 2. −(−14) = 14. 3. (14, 9). | (14, 9). | (−14, −9) → `rotate-direction` → "That's clockwise." |
| `kc-ro-2` | rotation-rules | Beginner | point | Turn (−6, 25) by 180°. | (6, −25) | — | 1. Both signs change. 2. 6. 3. −25. | (6, −25). | (−6, −25) → `rotate-as-reflect` → "One sign is a reflection; a half turn changes both." |
| `kc-ro-3` | rotational-symmetry | Intermediate | number | A rotor has 9 identical cutouts, evenly spaced. Smallest turn that carries them onto themselves? | 40 | 40 | 1. 360 ÷ n. 2. n = 9. 3. 40. | 360 ÷ 9 = 40°. | 9 → `order-vs-angle` (as above) |

### Lesson 4: One Design, Three Sizes

| ID | Skill | Level | Type | Prompt | Answer | Accepted forms | Hints (1 → 3) | Solution | Traps (value → code → feedback) |
|---|---|---|---|---|---|---|---|---|---|
| `di-k-180` | scale-factor | Beginner | number | The H6-160 has radius 80 mm and the H6-180 has 90 mm. Scale factor from 160 to 180? | 9/8 | 1.125, 9/8 | 1. k = new ÷ old. 2. 90 ÷ 80. 3. Simplify. | 90 ÷ 80 = 9/8 = 1.125. | 10 → `scale-difference` → "A scale factor divides; 10 mm is the difference." · 8/9 → `scale-inverted` → "New over old: 90 ÷ 80." |
| `di-k-203` | scale-factor | Intermediate | number | Scale factor from the H6-160 (80 mm) to the H6-203 (101.5 mm)? | 203/160 ≈ 1.27 | 1.27, 203/160, 1.26875 | 1. New ÷ old. 2. 101.5 ÷ 80. 3. About 1.27. | 101.5 ÷ 80 = 203/160 ≈ 1.27. | 21.5 / 43 → `scale-difference` → "That's a difference; divide instead." |
| `di-k-back` | scale-factor | Intermediate | number | Scale factor from the H6-180 back down to the H6-160? | 8/9 ≈ 0.89 | 0.89, 8/9 | 1. New ÷ old again. 2. 80 ÷ 90. 3. Less than 1: it reduces. | 80 ÷ 90 = 8/9 ≈ 0.89. | 9/8 → `scale-inverted` → "Going down, the new radius is 80: 80 ÷ 90." |
| `di-cutout` | dilate | Beginner | fields (4) | Dilate the Classic cutout from the hub by 9/8. Find K2′ (from K2(8, 48)) and K3′ (from K3(0, 64)). | K2′(9, 54), K3′(0, 72) | 9; 54; 0; 72 | 1. Multiply both coordinates by 9/8. 2. 8 × 9/8 = 9. 3. 48 × 9/8 = 54. | K2′ = (9, 54); K3′ = (0, 72). | K2′ (9, 48) → `dilate-one-coord` → "Multiply y by 9/8 too." |
| `di-side` | dilation-properties | Intermediate | number | The cutout's side K2K3 is 8√5 ≈ 17.89 mm. How long is it on the H6-180 (k = 9/8)? | 9√5 ≈ 20.12 | 20.12, 9√5 | 1. Lengths scale by k. 2. 8√5 × 9/8. 3. 9√5. | 8√5 × 9/8 = 9√5 ≈ 20.12 mm. | 8√5 → `dilate-length-same` → "A dilation changes lengths by k." |
| `di-angle` | dilation-properties | Beginner | choice | What happens to the cutout's angles from 160 to 180? Options: they stay the same; they're multiplied by 9/8; they're multiplied by 81/64. | they stay the same | — | 1. A dilation keeps the shape. 2. The same shape means the same angles. 3. Only sizes change. | Angles are kept; the cutout is the same shape, just larger. | × 9/8 / × 81/64 → `dilate-angle-scaled` → "Angles don't scale: the shape is the same." |
| `di-area` | dilation-properties | Intermediate | number | The H6-160's cutout has area 192 mm². Its area on the H6-180 (k = 9/8)? | 243 | 243 | 1. Area scales by k². 2. (9/8)² = 81/64. 3. 192 × 81/64. | 192 × 81/64 = 243 mm². | 216 → `area-k-not-k2` → "Area grows in two directions: multiply by k twice." |
| `di-bolt` | dilate | Intermediate | point | If bolt 1 (22, 0) were dilated by 9/8 with the rest, where would it go? | (24.75, 0) | 24.75; 0 | 1. Multiply by 9/8. 2. 22 × 9/8. 3. 24.75. | (24.75, 0). | (22, 0) → `dilate-everything` → "A dilation moves every point except the center." |
| `di-bolt-fit` | dilation-properties | Advanced | choice | Would that bolt still fit the same hub? Options: no, so Halfturn keeps the bolt circle and dilates the rest; yes, a dilation keeps the shape. | no | — | 1. The hub's bolt circle has radius 22. 2. The dilated bolt is at 24.75. 3. That's off the hub's pattern. | No: the hub's bolts sit on radius 22. Halfturn dilates the design but holds the hub fit fixed (A5), so the 180 isn't an exact dilation of the 160. | yes → `dilate-everything` → "Same shape, but a bigger bolt circle: it wouldn't fit the hub." |
| `di-half` | dilate | Beginner | number | The spec sheet prints the H6-160 at half size (k = 1/2). Drawn radius? | 40 | 40 | 1. Multiply by k. 2. 80 × 1/2. 3. 40. | 80 × 1/2 = 40 mm. | 160 → `scale-inverted` → "Half size multiplies by 1/2; it doesn't double." |
| `di-props` | dilation-properties | Intermediate | tick all | A dilation from the hub. What does it keep? Options: every angle; the slant of every edge; the shape; the hub's position; every length; each point's distance from the hub. | angle, slant, shape, hub | exact set | 1. What changes by k? 2. Lengths and distances from the center. 3. The rest are kept. | Angles, slopes (parallel edges stay parallel), shape, and the center are kept. Lengths and distances from the center are multiplied by k. | lengths / distance → `dilate-length-same` → "Those are multiplied by k." · missing → `missed-one` → "One more is kept." |
| `di-line` | dilation-properties | Advanced | choice | The Classic cutout's centre line is the y-axis, through the hub. After the dilation it's… Options: the same line; a parallel line further out; a tilted line. | the same line | — | 1. Points on the y-axis stay on it. 2. (0, 40) → (0, 45). 3. The line through the center doesn't move. | A line through the center maps onto itself (HSG-SRT.A.1.a); its points slide along it. | parallel → `dilate-line-moves` → "Lines through the center stay put. Lines not through it move to parallel lines." · tilted → `dilate-angle-scaled` → "Dilations never tilt." |
| `di-centre-other` | dilate | Advanced | point | The studio enlarges the H badge drawing by 2 about its corner C(10, 10). Where does (14, 13) go? | (18, 16) | — | 1. Find the step from C: ⟨4, 3⟩. 2. Double it: ⟨8, 6⟩. 3. Add to C. | C + 2 × ⟨4, 3⟩ = (10 + 8, 10 + 6) = (18, 16). | (28, 26) → `dilate-wrong-centre` → "That's from the origin. Measure from C(10, 10)." |
| `di-pad-link` | scale-factor | Advanced | number | In Lesson 1 the rear pad centre moved from (64, −48) to (72, −54). That's also a dilation from the hub. Scale factor? | 9/8 | 1.125, 9/8 | 1. Divide matching coordinates. 2. 72 ÷ 64. 3. Check: −54 ÷ −48. | 72 ÷ 64 = 9/8, and −54 ÷ −48 = 9/8: sliding along the line through the hub is a dilation from the hub. | 10 → `scale-difference` → "The move was 10 mm; the factor is a ratio." |
| `kc-di-1` | dilate | Beginner | point | Dilate (12, −20) from the hub by 3/2. | (18, −30) | — | 1. Multiply both. 2. 12 × 1.5. 3. −20 × 1.5. | (18, −30). | (18, −20) → `dilate-one-coord` → "Multiply y too." |
| `kc-di-2` | scale-factor | Beginner | number | A drawing's radius goes from 60 to 75. Scale factor? | 5/4 | 1.25, 5/4 | 1. New ÷ old. 2. 75 ÷ 60. 3. 1.25. | 75 ÷ 60 = 5/4. | 15 → `scale-difference` · 4/5 → `scale-inverted` (as above) |
| `kc-di-3` | dilation-properties | Intermediate | number | A cutout of area 100 mm² is dilated by 3. Its new area? | 900 | 900 | 1. Area scales by k². 2. 3² = 9. 3. 100 × 9. | 900 mm². | 300 → `area-k-not-k2` (as above) |

### Lesson 5: Which Way It Turns

| ID | Skill | Level | Type | Prompt | Answer | Accepted forms | Hints (1 → 3) | Solution | Traps (value → code → feedback) |
|---|---|---|---|---|---|---|---|---|---|
| `sy-classic-lines` | line-symmetry | Beginner | number | How many lines of symmetry does the Classic (six bolts, six symmetric cutouts between them) have? | 6 | 6 | 1. Try a line through two opposite bolts. 2. Try a line through two opposite cutouts. 3. Three of each. | 3 lines through opposite bolts + 3 through opposite cutouts = 6. | 12 → `lines-double` → "A line through a bolt also passes through the opposite bolt: count each line once." |
| `sy-classic-order` | rotational-order | Beginner | number | The Classic's order of rotational symmetry? | 6 | 6 | 1. Count the matching turns in one full turn. 2. Every 60°. 3. 360 ÷ 60. | It matches itself at 60°, 120°, … 360°: order 6. | 12 → `lines-double` → "Count the turns, not lines and turns together." |
| `sy-sweep-lines` | line-symmetry | Intermediate | number | How many lines of symmetry does the Sweep (twelve slanted slots) have? | 0 | 0 | 1. Reflect one slot. 2. It leans the other way. 3. No line folds it onto itself. | A slanted slot's mirror image leans the other way, so no line works: 0. | 12 → `lines-vs-order` → "It turns onto itself 12 ways, but it doesn't fold onto itself at all." |
| `sy-sweep-order-slots` | rotational-order | Intermediate | number | The Sweep's slots alone: order of rotational symmetry? | 12 | 12 | 1. Every 30°. 2. 360 ÷ 30. 3. 12. | 12 slots every 30°: order 12. | 6 → `order-bolts-only` → "That's the bolts' order. The slots alone repeat 12 times." |
| `sy-sweep-order-rotor` | rotational-order | Advanced | number | The whole Sweep: twelve slots plus the six bolts (slot 1 lined up with bolt 1). Order of rotational symmetry? | 6 | 6 | 1. A turn has to match the slots and the bolts. 2. Slots: every 30°; bolts: every 60°. 3. Both: every 60°. | Only multiples of 60° match both, so the order is 6 (the greatest common factor of 12 and 6). | 12 → `order-ignores-bolts` → "A 30° turn matches the slots but moves the bolts off their holes." |
| `sy-why-arrow` | symmetry-in-design | Intermediate | choice | Why does the Sweep need an arrow (F6)? Options: it has no mirror line, so fitted the other way round it's the mirror image, with the slots leaning the other way; arrows are decoration; it has rotational symmetry; it has 12 slots. | no mirror line | — | 1. What changes if it's fitted the other way round? 2. You'd see its mirror image. 3. Does the mirror image match? | With no line of symmetry, the flipped rotor isn't the same design, so the arrow says which way round it goes (F6). | the others → `arrow-reason` → "The arrow is about being flipped: it matters only without a mirror line." |
| `sy-badge` | line-symmetry | Beginner | fields (lines, order) | The Halfturn "H" badge (a block letter H): lines of symmetry, and order of rotational symmetry? | 2 lines, order 2 | 2; 2 | 1. A vertical line? 2. A horizontal line? 3. Does a half turn match? | Vertical and horizontal lines (2), and it matches after 180° (order 2). | lines 4 → `extra-lines` → "The diagonals don't fold an H onto itself." |
| `sy-design-tick` | symmetry-in-design | Advanced | tick all | With six bolts (slot 1 lined up with bolt 1), which slot counts keep the whole rotor at order 6? Options: 6; 8; 12; 14; 18; 20. | 6, 12, 18 | exact set | 1. Order = the greatest common factor with 6. 2. It must be 6. 3. Multiples of 6. | 6, 12 and 18 (multiples of 6). 8 and 20 give order 2; 14 gives 2. | 8 / 14 / 20 → `order-not-multiple` → "Its greatest common factor with 6 is 2, so the order drops to 2." · missing → `missed-one` → "Every multiple of 6 works." |
| `sy-design-8` | rotational-order | Advanced | number | An 8-slot design with the six bolts (lined up). Order of rotational symmetry? | 2 | 2 | 1. Slots every 45°, bolts every 60°. 2. Which turns match both? 3. 180° and 360°. | Only 180° and 360° are multiples of both 45° and 60°: order 2. | 8 → `order-ignores-bolts` → "A 45° turn moves the bolts off their holes." |
| `sy-bolts-lines` | line-symmetry | Intermediate | number | The bolt pattern alone (six holes): lines of symmetry? | 6 | 6 | 1. Lines through opposite bolts. 2. Lines halfway between them. 3. 3 + 3. | 3 through opposite holes, and 3 halfway between: 6. | 3 → `lines-through-only` → "Lines between the holes fold it too." |
| `sy-which` | symmetry-in-design | Beginner | choice | Which H6 design has both line symmetry and rotational symmetry? Options: the Classic; the Sweep; neither. | the Classic | — | 1. Does it have mirror lines? 2. Does it turn onto itself? 3. The Classic has both. | The Classic: 6 lines and order 6. The Sweep has order 6 but no lines. | the Sweep → `lines-vs-order` → "The Sweep turns onto itself but has no mirror line." |
| `sy-write` | symmetry-in-design | Advanced | written | Marketing wants the Sweep sold without its arrow. Use symmetry to explain to them what could go wrong. | (written; saved to the design sheet) | — | 1. What does the Sweep look like the other way round? 2. Is that the same design? 3. What does the arrow tell the mechanic (F6)? | Model answer: the Sweep has rotational symmetry but no line of symmetry. Fitted the other way round, it's its own mirror image, with the slots leaning the other way, so it isn't the design we drew. The arrow shows which way it should turn with the wheel (F6). | — |
| `kc-sy-1` | line-symmetry | Beginner | number | A pattern of 5 identical symmetric cutouts, evenly spaced: lines of symmetry? | 5 | 5 | 1. One through each cutout. 2. With an odd count, each line also passes between two cutouts. 3. 5. | 5 lines, each through a cutout and the gap opposite. | 10 → `lines-double` → "Each line is counted once." |
| `kc-sy-2` | rotational-order | Intermediate | number | A pattern of 10 identical slanted slots (no bolts): order of rotational symmetry? | 10 | 10 | 1. Every 36°. 2. 360 ÷ 36. 3. 10. | Order 10. | 20 → `lines-double` → "Count each matching turn once." |
| `kc-sy-3` | line-symmetry | Beginner | choice | A design has a line of symmetry when… Options: folding along the line makes the halves match; turning it makes it match; it has an even number of cutouts. | folding matches | — | 1. Lines are about folding. 2. Turning is rotational symmetry. 3. Counts don't decide it. | A line of symmetry folds the design onto itself (4.G.A.3). | turning → `lines-vs-order` → "That's rotational symmetry." · even → `arrow-reason` → "The Sweep has 12 slots and no line." |

### Final certification (10 items; four rounds, the same items with new numbers; A10 has every round's values)

| ID | Lesson | Skills | Level | Type | Prompt (round values in braces) | Answer | Traps |
|---|---|---|---|---|---|---|---|
| `f-translate` | 1 | `translate`, `translation-rules` | Beginner | point | Apply the rule (x, y) → (x + {a}, y + {b}) to {P}. | {P + ⟨a, b⟩} | P − ⟨a, b⟩ → `translate-sign` |
| `f-vector` | 1 | `vector-notation` | Beginner | fields (a, b) | The vector from {P} to {Q}? | {Q − P} | P − Q → `vector-reversed` |
| `f-reflect` | 2 | `reflect`, `reflection-rules` | Beginner | point | Reflect {P} over {line}. | {the rule} | another line's rule → `reflect-wrong-axis` |
| `f-compose` | 2 | `compose-reflections` | Intermediate | number | Two mirror lines through the hub are {θ}° apart. Reflecting over the first, then the second (counterclockwise from it), is a rotation of how many degrees? | {2θ} | θ → `compose-not-double` |
| `f-rotate` | 3 | `rotate`, `rotation-rules` | Beginner | point | Rotate {P} by {90, 180 or 270}° counterclockwise about the hub. | {the rule} | the clockwise image (or, at 180°, the y-axis reflection) → `rotate-direction` / `rotate-as-reflect` |
| `f-rot-sym` | 3 | `rotational-symmetry` | Intermediate | number | A Halfturn concept rotor has {n} identical cutouts, evenly spaced (no bolts drawn). Smallest turn that carries it onto itself? | {360 ÷ n} | n → `order-vs-angle` |
| `f-dilate` | 4 | `dilate` | Beginner | point | Dilate {P} from the hub by {k}. | {kP} | only x scaled → `dilate-one-coord` |
| `f-scale` | 4 | `scale-factor`, `dilation-properties` | Advanced | number | A cutout has area {A} mm² on a rotor of radius {r₁}. The same design dilated to radius {r₂}: its area? | {A × (r₂/r₁)²} | A × r₂/r₁ → `area-k-not-k2` |
| `f-line-sym` | 5 | `line-symmetry` | Intermediate | number | Halfturn's logo badge comes in a {shape}. How many lines of symmetry? | {count} | the count with the extra diagonal or midline lines → `extra-lines` |
| `f-order` | 5 | `rotational-order`, `symmetry-in-design` | Advanced | number | A design with {m} identical slanted slots and the six bolts (slot 1 lined up with bolt 1). Order of rotational symmetry? | {gcd(m, 6)} | m → `order-ignores-bolts` |

## A8. Misconceptions

| Code | Misconception | Where it shows up | Feedback that fixes it |
|---|---|---|---|
| `translate-sign` | Subtracts where it should add (or the reverse) | L1, final | "Add the vector's parts as they are; a negative part moves left or down." |
| `translate-wrong-axis` | Puts a part on the wrong coordinate | L1 | "The first part goes with x, the second with y." |
| `translate-stretches` | Thinks a slide changes lengths | L1 | "A translation keeps every length." |
| `translate-coords-same` | Thinks a slide keeps the coordinates | L1 | "The position is what a slide changes." |
| `rule-not-translation` | Takes a multiplying or swapping rule for a slide | L1, L2 | "A translation only adds fixed amounts." |
| `vector-reversed` | Takes start minus end | L1, final | "A vector is end minus start." |
| `vector-add-parts` | Adds or subtracts the parts for the length | L1 | "Length = √(a² + b²)." |
| `vector-not-scaled` | Adds a distance to each part | L1 | "Scale the direction vector to the new length." |
| `diameter-not-radius` | Moves by the whole diameter change | L1 | "The edge moves half the change in diameter." |
| `compose-subtract` | Subtracts vectors of moves in a row | L1 | "Moves in a row add." |
| `missed-one` | Leaves out a right option in a tick-all | L1, L3, L4, L5 | "One more option is right." |
| `reflect-wrong-axis` | Uses another line's rule | L2, final | "Check which coordinate the line keeps." |
| `reflect-as-rotate` | Gives the 90° turn for the y = x reflection | L2 | "A reflection over y = x only swaps." |
| `reflect-keeps-slant` | Thinks a reflection keeps an edge's lean | L2 | "A mirror reverses the lean." |
| `reflect-keeps-turn` | Thinks a reflection keeps the turning direction | L2 | "A mirror reverses clockwise and counterclockwise." |
| `compose-step` | Stops after the first reflection | L2 | "Do the second reflection too." |
| `compose-not-double` | Uses the angle between the mirrors as the turn | L2, final | "The turn is twice the angle between the mirrors." |
| `compose-order` | Thinks the order of two reflections doesn't matter | L2 | "Swapping them reverses the turn." |
| `order-vs-angle` | Gives the count for the angle (or the reverse) | L3, final | "Angle = 360 ÷ count." |
| `rotate-wrong-angle` | Uses another angle's rule | L3 | "Match the rule to the angle." |
| `rotate-direction` | Turns clockwise instead of counterclockwise | L3, final | "Counterclockwise: 90° takes (x, y) to (−y, x)." |
| `rotate-as-reflect` | Swaps or changes one sign, as in a reflection | L3, final | "A turn swaps *and* changes a sign (90°), or changes both signs (180°)." |
| `special-swap` | Swaps the legs of the 30-60-90 triangle | L3 | "At 60°, the long leg is the height." |
| `star-every-bolt` | Takes "every other bolt" as the next bolt | L3 | "Every other bolt skips one." |
| `rot-sym-90` | Thinks a quarter turn carries the six bolts onto themselves | L3 | "The bolts repeat every 60°." |
| `rot-full-turns` | Drops the part of a turn beyond whole turns | L3 | "Take off whole turns; keep the rest." |
| `scale-difference` | Gives a difference as a scale factor | L4 | "A scale factor is new ÷ old." |
| `scale-inverted` | Flips the scale factor | L4 | "New over old." |
| `dilate-one-coord` | Scales only one coordinate | L4, final | "Multiply both coordinates by k." |
| `dilate-length-same` | Thinks a dilation keeps lengths | L4 | "Lengths are multiplied by k." |
| `dilate-angle-scaled` | Scales the angles | L4 | "Angles stay the same." |
| `area-k-not-k2` | Multiplies area by k | L4, final | "Area is multiplied by k²." |
| `dilate-everything` | Forgets that the center stays and the hub fit is held fixed | L4 | "The center doesn't move, and Halfturn keeps the bolt circle." |
| `dilate-line-moves` | Thinks a line through the center moves | L4 | "A line through the center maps onto itself." |
| `dilate-wrong-centre` | Dilates from the origin when the center is elsewhere | L4 | "Measure from the given center." |
| `lines-double` | Counts each line or turn twice | L5 | "Count each line once." |
| `lines-vs-order` | Mixes up lines of symmetry and rotational order | L5 | "Lines fold; order counts turns." |
| `lines-through-only` | Counts only lines through the features | L5 | "Lines between the features fold it too." |
| `extra-lines` | Counts lines that don't fold the shape onto itself | L5, final | "Fold along it: if the halves don't match, it isn't a line of symmetry." |
| `order-ignores-bolts` | Ignores the bolts when finding the whole rotor's order | L5, final | "A turn has to match the slots and the bolts." |
| `order-bolts-only` | Gives the bolts' order for the slots | L5 | "Count the slots' own repeats." |
| `order-not-multiple` | Thinks any slot count keeps order 6 | L5 | "Only multiples of 6 keep order 6 with six bolts." |
| `arrow-reason` | Gives a reason for the arrow that isn't about mirror symmetry | L5 | "The arrow matters because the design has no mirror line." |

## A9. Assessment and mastery

- **Final certification:** 10 questions, 2 per lesson, as listed in A7.
  - There are four rounds, A to D, each with new numbers. A student who fails a round gets the next.
  - **Pass: 8 of 10** right on the first try, without the solution shown.
  - No final value repeats a lesson item of the same kind (checked in A10.1).
- **Skills in the final:** all 15. The A7 final table maps each item to its skills.
- **Mastery:**
  - a lesson is complete when every guided, check and practice question in it is answered (badge)
  - the unit is complete when all five badges are earned and the final is passed (**H6 Design Certified**)
  - like every Mathlete lab, it shows practice, first tries, hints and slips, and makes no mastery claim
- **The artifact: the H6 design sheet.** One printable Letter page built from the student's saved work, with no recalculation:
  - **the drawing:** the H6-160 Classic and Sweep, with the bolt circle
  - **the sizes and the caliper moves:**
    - the sizes with the student's scale factors (`di-k-180`, `di-k-203`) and the cutout's area at 180 (`di-area`)
    - the caliper moves with the student's vectors and new positions (`tr-vector-read`, `tr-203`, `tr-rear`)
  - **the bolt pattern:** the student's bolt angle and bolt 2 (`ro-bolt-angle`, `ro-b2`)
  - **the Sweep:** its view from the other side (`rf-seen-other-side`), its lines and order (`sy-sweep-lines`, `sy-sweep-order-rotor`), and the student's written answer to `sy-write`
  
  It carries disclaimers 1 to 4.

## A10. Answer keys (verified)

Every value below was computed by the script in A10.1, run on 2026-12-04, using:
- the lesson kit's exact fractions (`learning-lab/lesson-kit/frac.js`)
- exact roots and the 30-60-90 triangle (`sqrtExact`, `surdText` and `special3060` from `learning-lab/lesson-kit/triangles.js`)
- the transformation rules written out independently in the script, with the composition rule checked against the coordinate rules for every ordered pair of the four mirror lines

```
node halfturn-keys.mjs "$PWD"      # run from the repository root; exit 0
Checks: all 45307 passed.
```

The script checks:
- the model (radii, scale factors, bolt 2, the cutout and the slot, the caliper moves)
- that the rear translation along the radius equals the dilation from the hub
- every lesson answer and trap, and that no trap equals its answer
- every final round
- that no final value repeats a lesson item of the same kind
- 45,125 practice combinations

**The model:**
- **Radii and scale factors:**
  - radii 80, 90 and 101.5
  - 160 → 180: 9/8; 160 → 203: 203/160 ≈ 1.27; 180 → 203: 203/180 ≈ 1.13; 180 → 160: 8/9 ≈ 0.89
- **Bolts:** B2 = (11, 11√3 ≈ 19.05), the 30-60-90 triangle with hypotenuse 22.
- **The Classic cutout:**
  - sides 8√2 and 8√5 ≈ 17.89
  - area 192, by the shoelace formula and by ½ × 24 × 16
  - at 180: area 243 and side 9√5 ≈ 20.12
  - at 203: area 192 × (203/160)² ≈ 309.07
- **The Sweep slot:** a parallelogram (opposite edges are equal vectors) with area 104 (not asked).
- **Caliper moves:**
  - 10, 21.5 and 11.5 mm (half the diameter changes)
  - the front bolts 74 apart
  - the rear pad (72, −54) at 180 and (81.2, −60.9) at 203, each equal to the dilation of (64, −48) by 9/8 and 203/160

**Lesson answers and traps:** printed by the script (A10.2). The A7 tables match it item for item.
- Items without a number (choices and tick-alls) are checked by their stated condition. For example:
  - the turns that are multiples of 60° for `ro-maps-onto`
  - the slot counts with order 6 for `sy-design-tick`
- The symmetry counts are computed from the angle positions of the bolts, cutouts and slots, and checked against the greatest common factor for every slot count from 4 to 24.

**The final, rounds A–D:**

| Item | A | B | C | D |
|---|---|---|---|---|
| `f-translate` | (−12, 25) by (x + 15, y − 8) → (3, 17) (trap (−27, 33)) | (40, −18) by (x − 25, y + 30) → (15, 12) (trap (65, −48)) | (−30, −14) by (x + 18, y + 9) → (−12, −5) (trap (−48, −23)) | (7, 33) by (x − 20, y − 41) → (−13, −8) (trap (27, 74)) |
| `f-vector` | (12, 5) to (30, −7) → ⟨18, −12⟩ (trap ⟨−18, 12⟩) | (−20, 14) to (4, 14) → ⟨24, 0⟩ (trap ⟨−24, 0⟩) | (35, −10) to (19, 2) → ⟨−16, 12⟩ (trap ⟨16, −12⟩) | (−8, −30) to (−8, −9) → ⟨0, 21⟩ (trap ⟨0, −21⟩) |
| `f-reflect` | (24, −9) over the y-axis → (−24, −9) (trap (24, 9)) | (−15, 32) over y = x → (32, −15) (trap (−32, 15)) | (18, 27) over the x-axis → (18, −27) (trap (−18, 27)) | (−21, 6) over y = −x → (−6, 21) (trap (6, −21)) |
| `f-compose` | 15° → 30 (trap 15) | 40° → 80 (trap 40) | 50° → 100 (trap 50) | 75° → 150 (trap 75) |
| `f-rotate` | (14, −5), 90° → (5, 14) (trap (−5, −14)) | (−9, 26), 180° → (9, −26) (trap (9, 26)) | (31, 8), 270° → (8, −31) (trap (−8, 31)) | (−16, −22), 90° → (22, −16) (trap (−22, 16)) |
| `f-rot-sym` | 8 → 45 (trap 8) | 5 → 72 (trap 5) | 10 → 36 (trap 10) | 20 → 18 (trap 20) |
| `f-dilate` | (16, 40) × 9/8 → (18, 45) (trap (18, 40)) | (24, −56) × 9/8 → (27, −63) (trap (27, −56)) | (−30, 45) × 4/5 → (−24, 36) (trap (−24, 45)) | (−40, 64) × 5/4 → (−50, 80) (trap (−50, 64)) |
| `f-scale` | 128 mm², r 80 → 90 (k 9/8) → 162 (trap 144) | 150, r 60 → 90 (k 3/2) → 337.5 (trap 225) | 160, r 80 → 100 (k 5/4) → 250 (trap 200) | 324, r 90 → 60 (k 2/3) → 144 (trap 216) |
| `f-line-sym` | rectangle (not a square) → 2 (trap 4) | rhombus (not a square) → 2 (trap 4) | kite → 1 (trap 2) | parallelogram (no right angles) → 0 (trap 2) |
| `f-order` | 24 slots → 6 (trap 24) | 9 → 3 (trap 9) | 10 → 2 (trap 10) | 15 → 3 (trap 15) |

**Practice ranges** (A6 item 9), each checked over every combination:
- **Reflections and rotations:** every point with whole coordinates from −40 to 40 (not 0, |x| ≠ |y|), over each of the four lines and through 90°, 180° and 270°. No reflection leaves the point fixed, and the rotation trap (clockwise, or the y-axis reflection at 180°) never equals the answer.
- **Dilations:** points on multiples of 8 from −64 to 64 (not 0) with k from {9/8, 5/4, 3/2, 1/2, 3/4}. Every image lands on a multiple of 1/8.
- **Area scaling:** areas 64–400 in steps of 16 with the six radius pairs. The k² answer never equals the k trap.
- **Rotational symmetry:** n from {3, 4, 5, 6, 8, 9, 10, 12, 15, 18, 20, 24}. 360 ÷ n is whole and never equals n.
- **Order with six bolts:** slot counts 4 to 24, matching the greatest common factor.
- **Translations and vectors:** any whole values are clean. The trap (the subtracted vector) differs whenever the vector isn't ⟨0, 0⟩, which the generator excludes.

**Corrections to the research numbers:** none. The brief's verified facts and its proposed classroom numbers are used as given:
- rotors 160, 180 and 203 (radii 80, 90 and 101.5)
- scale factors 9/8 and 203/160
- bolt circle radius 22, with bolts at (11, 11√3)
- the 10 mm move per 20 mm step (and 21.5 mm for 160 → 203)
- the 74 mm post mount
- orders 6 and 12

The brief left the cutout and slot shapes, the caliper positions and the badge to authoring. They're chosen here so every 90°, 180° and 270° answer is whole, and every 9/8 dilation of the Classic lands on whole numbers.

### A10.1 The script

`halfturn-keys.mjs`, run from the repository root with `node halfturn-keys.mjs "$PWD"`:

```js
// Answer keys for the Halfturn spec (geometry-u5-transformations).
// Run from the repository root: node halfturn-keys.mjs "$PWD"
// Every number in spec A5, A7, A9 and A10 is computed here with the kit's exact fractions and roots.
const root = process.argv[2] || process.cwd();
const { Frac } = await import(root + '/learning-lab/lesson-kit/frac.js');
const { sqrtExact, surdText, special3060 } = await import(root + '/learning-lab/lesson-kit/triangles.js');
const F = (n, d) => (d !== undefined ? new Frac(n, d) : n instanceof Frac ? n : Frac.of(n));
let fails = 0, checks = 0;
const ok = (c, m) => { checks++; if (!c) { fails++; console.log('FAIL', m); } };
const S = v => (v instanceof Frac ? (v.d === 1 ? String(v.n) : `${v} (${(v.n / v.d).toFixed(4).replace(/0+$/, '')})`) : String(v));
const P = p => `(${p.map(S).join(', ')})`;
const eqP = (a, b) => a.length === b.length && a.every((v, i) => F(v).eq(F(b[i])));
const out = (k, v) => console.log(k.padEnd(28), v);

// ---- The transformations, written out independently (exact, Frac) ----
const tr = (p, v) => [F(p[0]).add(F(v[0])), F(p[1]).add(F(v[1]))];
const vec = (a, b) => [F(b[0]).sub(F(a[0])), F(b[1]).sub(F(a[1]))];
const REF = { 'x-axis': ([x, y]) => [F(x), F(y).neg()], 'y-axis': ([x, y]) => [F(x).neg(), F(y)], 'y=x': ([x, y]) => [F(y), F(x)], 'y=-x': ([x, y]) => [F(y).neg(), F(x).neg()] };
const refY = (p, b) => [F(p[0]), F(b).mul(2).sub(F(p[1]))];          // over y = b
const rot = (p, deg) => { let [x, y] = p.map(v => F(v)); for (let i = 0; i < ((deg / 90) % 4 + 4) % 4; i++) [x, y] = [y.neg(), x]; return [x, y]; };   // counterclockwise
const dil = (p, k, c = [0, 0]) => [F(c[0]).add(F(p[0]).sub(F(c[0])).mul(F(k))), F(c[1]).add(F(p[1]).sub(F(c[1])).mul(F(k)))];
const lineAngle = { 'x-axis': 0, 'y=x': 45, 'y-axis': 90, 'y=-x': 135 };
const compose = (a, b) => (((2 * (b - a)) % 360) + 360) % 360;      // reflect over the line at a°, then at b°: a rotation by 2(b − a) counterclockwise
const gcd = (a, b) => (b ? gcd(b, a % b) : a);
const len = (a, b) => { const v = vec(a, b); return sqrtExact(v[0].mul(v[0]).add(v[1].mul(v[1]))); };
const area4 = Q => { let s = F(0); for (let i = 0; i < Q.length; i++) { const [x1, y1] = Q[i], [x2, y2] = Q[(i + 1) % Q.length]; s = s.add(F(x1).mul(F(y2)).sub(F(x2).mul(F(y1)))); } return s.n < 0 ? s.neg().div(2) : s.div(2); };

// composition check against the coordinate rules, for every ordered pair of the four lines
for (const a of Object.keys(REF)) for (const b of Object.keys(REF)) if (a !== b) {
  const p = [F(30), F(4)], q = REF[b](REF[a](p)), r = rot(p, compose(lineAngle[a], lineAngle[b]));
  ok(eqP(q, r), `compose ${a} then ${b}`);
}

// ---- A5 the model ----
const R = { 160: F(80), 180: F(90), 203: F(203, 2) };
out('radii', Object.entries(R).map(([k, v]) => `${k}: ${S(v)}`).join('; '));
const k180 = R[180].div(R[160]), k203 = R[203].div(R[160]), k203from180 = R[203].div(R[180]), kBack = R[160].div(R[180]);
out('k 160→180, 160→203, 180→203, 180→160', [k180, k203, k203from180, kBack].map(S).join('; '));
ok(k180.eq(F(9, 8)) && k203.eq(F(203, 160)) && kBack.eq(F(8, 9)), 'scale factors');
// bolts: radius 22 at 0°, 60°, …, 300° (30-60-90 for 60°: short leg 11, long leg 11√3)
const t = special3060(11);
ok(t.hyp.eq(F(22)) && surdText(t.long) === '11√3', 'bolt B2 by 30-60-90');
out('bolt B2', `(11, ${surdText(t.long)} ≈ ${t.long.value.toFixed(2)})`);
const BOLT1 = [F(22), F(0)];
// classic cutout (kite), sweep slot (parallelogram)
const CL = [[0, 40], [8, 48], [0, 64], [-8, 48]], SW = [[30, 4], [50, 12], [52, 18], [32, 10]];
ok(eqP(vec(SW[0], SW[1]), vec(SW[3], SW[2])) && eqP(vec(SW[0], SW[3]), vec(SW[1], SW[2])), 'sweep slot is a parallelogram');
const clSide1 = len(CL[0], CL[1]), clSide2 = len(CL[1], CL[2]);
out('classic sides', `${surdText(clSide1)} and ${surdText(clSide2)} ≈ ${clSide2.value.toFixed(2)}`);
const clArea = area4(CL); out('classic area', S(clArea)); ok(clArea.eq(F(192)), 'classic area 192');
ok(F(24).mul(F(16)).div(2).eq(clArea), 'classic area by diagonals 24 × 16 / 2');
const swArea = area4(SW); out('sweep area', S(swArea));
// caliper (A3): front mount bolts (90, ±37), 74 apart (F1)
const FU = [90, 37], FL = [90, -37];
ok(len(FU, FL).value === 74, 'front bolts 74 apart');
const move = (d1, d2) => F(d2 - d1).div(2);
out('moves 160→180, 160→203, 180→203', [move(160, 180), move(160, 203), move(180, 203)].map(S).join('; '));
const U = [F(4, 5), F(-3, 5)];                                           // rear direction, a 3-4-5 unit vector
const RP = [F(64), F(-48)]; ok(len([0, 0], RP).value === 80, 'rear pad centre on radius 80');
const rearV = d => [U[0].mul(d), U[1].mul(d)];
const RP180 = tr(RP, rearV(move(160, 180))), RP203 = tr(RP, rearV(move(160, 203)));
out('rear pad 180, 203', `${P(RP180)}  ${P(RP203)}`);
ok(eqP(RP180, dil(RP, k180)) && eqP(RP203, dil(RP, k203)), 'rear translation along the radius = dilation from the hub');

// ---- Lesson items ----
const items = [];
const item = (id, ans, traps = []) => { items.push([id, ans, traps]); traps.forEach(tp => ok(String(tp) !== String(ans), `${id}: trap ${tp} equals answer`)); console.log(id.padEnd(24), String(ans).padEnd(34), traps.length ? 'traps ' + traps.join(' | ') : ''); };
console.log('\nLesson items');
// L1 translations
item('tr-slide-point', P(tr(FU, [10, 0])), [P([90, 47]), P([80, 37])]);
item('tr-same-length', S(F(len(tr(FU, [10, 0]), tr(FL, [10, 0])).value)), ['84']);
item('tr-vector-read', P(vec(FU, tr(FU, [10, 0]))), [P(vec(tr(FU, [10, 0]), FU))]);
item('tr-203', P(tr(FU, [move(160, 203), 0])), [P(tr(FU, [43, 0]))]);
item('tr-chain', P([move(160, 180).add(move(180, 203)), 0]), [P([move(180, 203).sub(move(160, 180)), 0])]);
ok(move(160, 180).add(move(180, 203)).eq(move(160, 203)), 'chain = direct');
item('tr-back', P([move(180, 160), 0]), [P([move(160, 180), 0])]);
item('tr-rear', P(RP180), [P(tr(RP, [-8, 6]))]);
item('tr-rear-length', S(F(len([0, 0], rearV(move(160, 180))).value)), ['14', '2']);
item('tr-rear-203', P(RP203), [P(tr(RP, [F(43, 2), F(-43, 2)]))]);
const slotV = [-12, 5];
item('tr-slot-move', `S1' ${P(tr(SW[0], slotV))}, S3' ${P(tr(SW[2], slotV))}`, [P(tr(SW[0], [12, -5]))]);
item('tr-rule-write', '(x, y) → (x − 12, y + 5)', ['(x + 12, y − 5)']);
item('kc-tr-1', P(tr([-20, 15], [6, -9])), [P(tr([-20, 15], [-6, 9]))]);
item('kc-tr-2', P(vec([5, 8], [-3, 8])), [P(vec([-3, 8], [5, 8]))]);
// L2 reflections
item('rf-seen-other-side', P(REF['y-axis'](SW[1])), [P(REF['x-axis'](SW[1]))]);
item('rf-rule-x', P(REF['x-axis'](SW[2])), [P(REF['y-axis'](SW[2]))]);
item('rf-rule-yx', P(REF['y=x'](SW[0])), [P(rot(SW[0], 90))]);
item('rf-rule-ynx', P(REF['y=-x'](SW[1])), [P(REF['y=x'](SW[1]))]);
const sl = v => F(v[1]).div(F(v[0]));
const s12 = sl(vec(SW[0], SW[1])), s12r = sl(vec(REF['y-axis'](SW[0]), REF['y-axis'](SW[1])));
item('rf-slope-flip', S(s12r), [S(s12)]);
const c180 = REF['y-axis'](REF['x-axis'](SW[0]));
item('rf-compose-180', P(c180), [P(REF['x-axis'](SW[0]))]); ok(eqP(c180, rot(SW[0], 180)), 'x then y = 180');
item('rf-compose-90', String(compose(0, 45)), ['45']); ok(eqP(REF['y=x'](REF['x-axis'](SW[0])), rot(SW[0], 90)), 'x then y=x = 90 ccw');
item('rf-classic-lines', String(compose(0, 30)), ['30']);
ok(eqP(REF['x-axis'](REF['y=x'](SW[0])), rot(SW[0], 270)), 'y=x then x = 270 ccw (90 cw)');
item('rf-order-matters', '90° clockwise (270° counterclockwise)', ['90° counterclockwise']);
item('rf-line-other', P(refY(FU, 50)), [P(REF['x-axis'](FU))]);
item('kc-rf-1', P(REF['x-axis']([-7, 18])), [P(REF['y-axis']([-7, 18]))]);
item('kc-rf-2', P(REF['y=x']([12, -5])), [P(REF['y=-x']([12, -5]))]);
item('kc-rf-3', String(compose(0, 45)), ['45']);
// L3 rotations
item('ro-bolt-angle', S(F(360).div(6)), ['6']);
item('ro-b4', P(rot(BOLT1, 180)), [P(rot(BOLT1, 270))]);
item('ro-quarter', P(rot(BOLT1, 90)), [P(rot(BOLT1, 270))]);
const boltAngles = [0, 60, 120, 180, 240, 300];
ok(!boltAngles.includes(90), 'a quarter turn is not a bolt position');
item('ro-b2', `x 11, y ${surdText(t.long)} ≈ ${t.long.value.toFixed(2)}`, [`x ${surdText(t.long)}, y 11`]);
item('ro-rule-90', P(rot(SW[0], 90)), [P(rot(SW[0], 270)), P(REF['y=x'](SW[0]))]);
item('ro-rule-180', P(rot(SW[1], 180)), [P(REF['y-axis'](SW[1]))]);
item('ro-rule-270', P(rot(SW[2], 270)), [P(rot(SW[2], 90))]);
item('ro-classic', P(rot(CL[1], 90)), [P(rot(CL[1], 270))]);
item('ro-star', S(F(360).div(6).mul(2)), ['60']);
const maps = [60, 90, 120, 180, 240, 270].filter(a => a % 60 === 0);
item('ro-maps-onto', maps.join(', '), ['90', '270']);
item('ro-sym-angle', S(F(360).div(6)), ['6']);
item('ro-sweep-angle', S(F(360).div(12)), ['12']);
item('ro-turns', P(rot(BOLT1, 540 % 360)), [P(BOLT1)]);
item('ro-quarter-bolt', 'no', ['yes']);
item('kc-ro-1', P(rot([9, -14], 90)), [P(rot([9, -14], 270))]);
item('kc-ro-2', P(rot([-6, 25], 180)), [P(REF['x-axis']([-6, 25]))]);
item('kc-ro-3', S(F(360).div(9)), ['9']);
// L4 dilations
item('di-k-180', S(k180), ['10', S(kBack)]);
item('di-k-203', S(k203), ['21.5', '43']);
item('di-k-back', S(kBack), [S(k180)]);
item('di-cutout', `${P(dil(CL[1], k180))} and ${P(dil(CL[2], k180))}`, [P([F(CL[1][0]).mul(k180), F(CL[1][1])])]);
const side2 = len(dil(CL[1], k180), dil(CL[2], k180));
item('di-side', `${surdText(side2)} ≈ ${side2.value.toFixed(2)}`, [`${surdText(clSide2)} ≈ ${clSide2.value.toFixed(2)}`]);
ok(Math.abs(side2.value / clSide2.value - 9 / 8) < 1e-12, 'side scales by k');
item('di-angle', 'the same', ['×9/8']);
const a180 = area4(CL.map(p => dil(p, k180)));
item('di-area', S(a180), [S(clArea.mul(k180))]); ok(a180.eq(clArea.mul(k180).mul(k180)), 'area by k²');
item('di-bolt', P(dil(BOLT1, k180)), [P(BOLT1)]);
item('di-bolt-fit', 'no', ['yes']);
item('di-half', S(R[160].mul(F(1, 2))), ['160']);
item('di-props', 'angles; slant of every edge; shape; the hub stays put', ['lengths', 'distance from the hub']);
item('di-line', 'the same line', ['a parallel line']);
item('di-centre-other', P(dil([14, 13], 2, [10, 10])), [P(dil([14, 13], 2))]);
item('di-pad-link', S(dil(RP, k180)[0].div(RP[0])), ['10']);
item('kc-di-1', P(dil([12, -20], F(3, 2))), [P([F(12).mul(F(3, 2)), F(-20)])]);
item('kc-di-2', S(F(75).div(60)), ['15', S(F(60).div(75))]);
item('kc-di-3', S(F(100).mul(9)), ['300']);
// L5 symmetry (bolts at 0°, 60°, …; classic cutouts at 30°, 90°, … each symmetric about its own centre line)
const linesOf = (feat) => { const L = []; for (let a2 = 0; a2 < 360; a2 += 1) { const a = a2 / 2; if (feat.every(f => f.set.every(x => f.set.includes(((2 * a - x) % 360 + 360) % 360)))) L.push(a); } return L; };
// Each feature set is a list of angle positions. A symmetric cutout reflects onto the cutout at the mirrored angle, so only positions matter;
// a slanted (directional) slot never maps onto itself by a reflection, so a directional design has no mirror line.
const positions = (n, start = 0) => Array.from({ length: n }, (_, i) => (start + (360 * i) / n) % 360);
const mirrorLines = (sets, directional) => (directional ? [] : linesOf(sets.map(s => ({ set: s }))));
const order = sets => { let o = 0; for (let a = 1; a <= 360; a++) if (sets.every(s => s.every(x => s.some(y => Math.abs(((x + a) % 360) - y) < 1e-9)))) o++; return o; };
const bolts = positions(6), classic = positions(6, 30);
item('sy-classic-lines', String(mirrorLines([bolts, classic]).length), ['12']);
item('sy-classic-order', String(order([bolts, classic])), ['12']);
item('sy-sweep-lines', String(mirrorLines([bolts, positions(12)], true).length), ['12']);
item('sy-sweep-order-slots', String(order([positions(12)])), ['6']);
item('sy-sweep-order-rotor', String(order([bolts, positions(12)])), ['12']);
ok(order([bolts, positions(12)]) === gcd(12, 6), 'order = gcd');
item('sy-why-arrow', 'no mirror line, so flipped it is the mirror image', ['decoration']);
item('sy-badge', 'lines 2, order 2', ['lines 4']);
const tick = [6, 8, 12, 14, 18, 20].filter(m => order([bolts, positions(m)]) === 6);
item('sy-design-tick', tick.join(', '), ['14']);
item('sy-design-8', String(order([bolts, positions(8)])), ['8']);
item('sy-bolts-lines', String(mirrorLines([bolts]).length), ['3']);
item('sy-which', 'classic', ['sweep']);
item('kc-sy-1', String(mirrorLines([positions(5)]).length), ['10']);
item('kc-sy-2', String(order([positions(10)])), ['20']);
for (const m of [6, 8, 9, 10, 12, 14, 15, 18, 20, 24]) ok(order([bolts, positions(m)]) === gcd(m, 6), `order gcd ${m}`);

// ---- Final rounds ----
console.log('\nFinal rounds');
const FR = {
  'f-translate': [[[-12, 25], [15, -8]], [[40, -18], [-25, 30]], [[-30, -14], [18, 9]], [[7, 33], [-20, -41]]],
  'f-vector': [[[12, 5], [30, -7]], [[-20, 14], [4, 14]], [[35, -10], [19, 2]], [[-8, -30], [-8, -9]]],
  'f-reflect': [[[24, -9], 'y-axis', 'x-axis'], [[-15, 32], 'y=x', 'y=-x'], [[18, 27], 'x-axis', 'y-axis'], [[-21, 6], 'y=-x', 'y=x']],
  'f-compose': [15, 40, 50, 75],
  'f-rotate': [[[14, -5], 90], [[-9, 26], 180], [[31, 8], 270], [[-16, -22], 90]],
  'f-rot-sym': [8, 5, 10, 20],
  'f-dilate': [[[16, 40], F(9, 8)], [[24, -56], F(9, 8)], [[-30, 45], F(4, 5)], [[-40, 64], F(5, 4)]],
  'f-scale': [[128, 80, 90], [150, 60, 90], [160, 80, 100], [324, 90, 60]],
  'f-line-sym': [['rectangle (not a square)', 2, 4], ['rhombus (not a square)', 2, 4], ['kite', 1, 2], ['parallelogram (no right angles)', 0, 2]],
  'f-order': [24, 9, 10, 15],
};
const rows = {};
const row = (id, i, ans, trap) => { (rows[id] = rows[id] || [])[i] = `${ans} (trap ${trap})`; ok(String(ans) !== String(trap), `${id} ${i} trap`); };
FR['f-translate'].forEach(([p, v], i) => row('f-translate', i, `${P(p)} by ⟨${v}⟩ → ${P(tr(p, v))}`, P(tr(p, v.map(x => -x)))));
FR['f-vector'].forEach(([a, b], i) => row('f-vector', i, `${P(a)} to ${P(b)} → ⟨${vec(a, b).map(S)}⟩`, `⟨${vec(b, a).map(S)}⟩`));
FR['f-reflect'].forEach(([p, l, tl], i) => row('f-reflect', i, `${P(p)} over ${l} → ${P(REF[l](p))}`, P(REF[tl](p))));
FR['f-compose'].forEach((th, i) => row('f-compose', i, `lines ${th}° apart → ${compose(0, th)}`, th));
FR['f-rotate'].forEach(([p, a], i) => row('f-rotate', i, `${P(p)} ${a}° → ${P(rot(p, a))}`, P(a === 180 ? REF['y-axis'](p) : rot(p, 360 - a))));
FR['f-rot-sym'].forEach((n, i) => { ok(360 % n === 0, 'rot-sym whole'); row('f-rot-sym', i, `${n} cutouts → ${360 / n}`, n); });
FR['f-dilate'].forEach(([p, k], i) => row('f-dilate', i, `${P(p)} × ${S(k)} → ${P(dil(p, k))}`, P([F(p[0]).mul(k), F(p[1])])));
FR['f-scale'].forEach(([a, r1, r2], i) => { const k = F(r2).div(F(r1)); row('f-scale', i, `area ${a}, r ${r1} → ${r2} (k ${S(k)}) → ${S(F(a).mul(k).mul(k))}`, S(F(a).mul(k))); });
FR['f-line-sym'].forEach(([s, n, tp], i) => row('f-line-sym', i, `${s} → ${n}`, tp));
FR['f-order'].forEach((m, i) => { const o = order([bolts, positions(m)]); row('f-order', i, `${m} slots + 6 bolts → ${o}`, m); });
for (const [id, r] of Object.entries(rows)) console.log(id.padEnd(14), r.map((x, i) => 'ABCD'[i] + ': ' + x).join('  |  '));
// no final value repeats a lesson item: compare answer strings for points and numbers
const lessonAnswers = new Set(items.map(([, a]) => a));
const finalAnswers = [...FR['f-translate'].map(([p, v]) => P(tr(p, v))), ...FR['f-reflect'].map(([p, l]) => P(REF[l](p))), ...FR['f-rotate'].map(([p, a]) => P(rot(p, a))), ...FR['f-dilate'].map(([p, k]) => P(dil(p, k)))];
finalAnswers.forEach(a => ok(!lessonAnswers.has(a), 'final repeats a lesson answer ' + a));
ok(new Set(FR['f-compose'].map(th => compose(0, th))).size === 4 && FR['f-compose'].every(th => ![30, 45].includes(th)), 'compose rounds differ from the lesson (30°, 45°)');
ok(FR['f-rot-sym'].every(n => ![6, 9, 12].includes(n)), 'rot-sym rounds differ from the lesson (6, 9, 12)');
ok(FR['f-order'].every(m => ![8, 12].includes(m)), 'order rounds differ from the lesson (8, 12)');

// ---- Practice ranges ----
let combos = 0;
for (let x = -40; x <= 40; x += 1) for (let y = -40; y <= 40; y += 1) {
  if (!x || !y || Math.abs(x) === Math.abs(y)) continue;
  for (const l of Object.keys(REF)) { const im = REF[l]([x, y]); ok(!eqP(im, [x, y]), 'reflection moves the point'); combos++; }
  for (const a of [90, 180, 270]) { const im = rot([x, y], a), wrong = a === 180 ? REF['y-axis']([x, y]) : rot([x, y], 360 - a); ok(!eqP(im, wrong), `rotate trap differs ${x},${y},${a}`); combos++; }
}
for (const k of [F(9, 8), F(5, 4), F(3, 2), F(1, 2), F(3, 4)]) for (let x = -64; x <= 64; x += 8) for (let y = -64; y <= 64; y += 8) {
  if (!x || !y) continue; const im = dil([x, y], k); ok(im.every(v => F(v).mul(8).d === 1), 'dilation lands on eighths'); combos++;
}
const pairs = [[60, 90], [80, 100], [90, 60], [60, 80], [100, 120], [80, 120]];
for (const [r1, r2] of pairs) for (let a = 64; a <= 400; a += 16) { const k = F(r2).div(F(r1)), A2 = F(a).mul(k).mul(k); ok(!A2.eq(F(a).mul(k)), 'area trap differs'); combos++; }
for (const n of [3, 4, 5, 6, 8, 9, 10, 12, 15, 18, 20, 24]) { ok(360 % n === 0 && 360 / n !== n, 'cutout angle whole and differs from n'); combos++; }
for (let m = 4; m <= 24; m++) { ok(order([bolts, positions(m)]) === gcd(m, 6), 'practice order'); combos++; }
console.log(`\nPractice combinations checked: ${combos}`);
console.log(fails ? `${fails} of ${checks} checks FAILED` : `Checks: all ${checks} passed.`);
process.exit(fails ? 1 : 0);
```

### A10.2 The script's output

```
radii                        160: 80; 180: 90; 203: 203/2 (101.5)
k 160→180, 160→203, 180→203, 180→160 9/8 (1.125); 203/160 (1.2688); 203/180 (1.1278); 8/9 (0.8889)
bolt B2                      (11, 11√3 ≈ 19.05)
classic sides                8√2 and 8√5 ≈ 17.89
classic area                 192
sweep area                   104
moves 160→180, 160→203, 180→203 10; 43/2 (21.5); 23/2 (11.5)
rear pad 180, 203            (72, -54)  (406/5 (81.2), −609/10 (-60.9))

Lesson items
tr-slide-point           (100, 37)                          traps (90, 47) | (80, 37)
tr-same-length           74                                 traps 84
tr-vector-read           (10, 0)                            traps (-10, 0)
tr-203                   (223/2 (111.5), 37)                traps (133, 37)
tr-chain                 (43/2 (21.5), 0)                   traps (3/2 (1.5), 0)
tr-back                  (-10, 0)                           traps (10, 0)
tr-rear                  (72, -54)                          traps (56, -42)
tr-rear-length           10                                 traps 14 | 2
tr-rear-203              (406/5 (81.2), −609/10 (-60.9))    traps (171/2 (85.5), −139/2 (-69.5))
tr-slot-move             S1' (18, 9), S3' (40, 23)          traps (42, -1)
tr-rule-write            (x, y) → (x − 12, y + 5)           traps (x + 12, y − 5)
kc-tr-1                  (-14, 6)                           traps (-26, 24)
kc-tr-2                  (-8, 0)                            traps (8, 0)
rf-seen-other-side       (-50, 12)                          traps (50, -12)
rf-rule-x                (52, -18)                          traps (-52, 18)
rf-rule-yx               (4, 30)                            traps (-4, 30)
rf-rule-ynx              (-12, -50)                         traps (12, 50)
rf-slope-flip            −2/5 (-0.4)                        traps 2/5 (0.4)
rf-compose-180           (-30, -4)                          traps (30, -4)
rf-compose-90            90                                 traps 45
rf-classic-lines         60                                 traps 30
rf-order-matters         90° clockwise (270° counterclockwise) traps 90° counterclockwise
rf-line-other            (90, 63)                           traps (90, -37)
kc-rf-1                  (-7, -18)                          traps (7, 18)
kc-rf-2                  (-5, 12)                           traps (5, -12)
kc-rf-3                  90                                 traps 45
ro-bolt-angle            60                                 traps 6
ro-b4                    (-22, 0)                           traps (0, -22)
ro-quarter               (0, 22)                            traps (0, -22)
ro-b2                    x 11, y 11√3 ≈ 19.05               traps x 11√3, y 11
ro-rule-90               (-4, 30)                           traps (4, -30) | (4, 30)
ro-rule-180              (-50, -12)                         traps (-50, 12)
ro-rule-270              (18, -52)                          traps (-18, 52)
ro-classic               (-48, 8)                           traps (48, -8)
ro-star                  120                                traps 60
ro-maps-onto             60, 120, 180, 240                  traps 90 | 270
ro-sym-angle             60                                 traps 6
ro-sweep-angle           30                                 traps 12
ro-turns                 (-22, 0)                           traps (22, 0)
ro-quarter-bolt          no                                 traps yes
kc-ro-1                  (14, 9)                            traps (-14, -9)
kc-ro-2                  (6, -25)                           traps (-6, -25)
kc-ro-3                  40                                 traps 9
di-k-180                 9/8 (1.125)                        traps 10 | 8/9 (0.8889)
di-k-203                 203/160 (1.2688)                   traps 21.5 | 43
di-k-back                8/9 (0.8889)                       traps 9/8 (1.125)
di-cutout                (9, 54) and (0, 72)                traps (9, 48)
di-side                  9√5 ≈ 20.12                        traps 8√5 ≈ 17.89
di-angle                 the same                           traps ×9/8
di-area                  243                                traps 216
di-bolt                  (99/4 (24.75), 0)                  traps (22, 0)
di-bolt-fit              no                                 traps yes
di-half                  40                                 traps 160
di-props                 angles; slant of every edge; shape; the hub stays put traps lengths | distance from the hub
di-line                  the same line                      traps a parallel line
di-centre-other          (18, 16)                           traps (28, 26)
di-pad-link              9/8 (1.125)                        traps 10
kc-di-1                  (18, -30)                          traps (18, -20)
kc-di-2                  5/4 (1.25)                         traps 15 | 4/5 (0.8)
kc-di-3                  900                                traps 300
sy-classic-lines         6                                  traps 12
sy-classic-order         6                                  traps 12
sy-sweep-lines           0                                  traps 12
sy-sweep-order-slots     12                                 traps 6
sy-sweep-order-rotor     6                                  traps 12
sy-why-arrow             no mirror line, so flipped it is the mirror image traps decoration
sy-badge                 lines 2, order 2                   traps lines 4
sy-design-tick           6, 12, 18                          traps 14
sy-design-8              2                                  traps 8
sy-bolts-lines           6                                  traps 3
sy-which                 classic                            traps sweep
kc-sy-1                  5                                  traps 10
kc-sy-2                  10                                 traps 20

Final rounds
f-translate    A: (-12, 25) by ⟨15,-8⟩ → (3, 17) (trap (-27, 33))  |  B: (40, -18) by ⟨-25,30⟩ → (15, 12) (trap (65, -48))  |  C: (-30, -14) by ⟨18,9⟩ → (-12, -5) (trap (-48, -23))  |  D: (7, 33) by ⟨-20,-41⟩ → (-13, -8) (trap (27, 74))
f-vector       A: (12, 5) to (30, -7) → ⟨18,-12⟩ (trap ⟨-18,12⟩)  |  B: (-20, 14) to (4, 14) → ⟨24,0⟩ (trap ⟨-24,0⟩)  |  C: (35, -10) to (19, 2) → ⟨-16,12⟩ (trap ⟨16,-12⟩)  |  D: (-8, -30) to (-8, -9) → ⟨0,21⟩ (trap ⟨0,-21⟩)
f-reflect      A: (24, -9) over y-axis → (-24, -9) (trap (24, 9))  |  B: (-15, 32) over y=x → (32, -15) (trap (-32, 15))  |  C: (18, 27) over x-axis → (18, -27) (trap (-18, 27))  |  D: (-21, 6) over y=-x → (-6, 21) (trap (6, -21))
f-compose      A: lines 15° apart → 30 (trap 15)  |  B: lines 40° apart → 80 (trap 40)  |  C: lines 50° apart → 100 (trap 50)  |  D: lines 75° apart → 150 (trap 75)
f-rotate       A: (14, -5) 90° → (5, 14) (trap (-5, -14))  |  B: (-9, 26) 180° → (9, -26) (trap (9, 26))  |  C: (31, 8) 270° → (8, -31) (trap (-8, 31))  |  D: (-16, -22) 90° → (22, -16) (trap (-22, 16))
f-rot-sym      A: 8 cutouts → 45 (trap 8)  |  B: 5 cutouts → 72 (trap 5)  |  C: 10 cutouts → 36 (trap 10)  |  D: 20 cutouts → 18 (trap 20)
f-dilate       A: (16, 40) × 9/8 (1.125) → (18, 45) (trap (18, 40))  |  B: (24, -56) × 9/8 (1.125) → (27, -63) (trap (27, -56))  |  C: (-30, 45) × 4/5 (0.8) → (-24, 36) (trap (-24, 45))  |  D: (-40, 64) × 5/4 (1.25) → (-50, 80) (trap (-50, 64))
f-scale        A: area 128, r 80 → 90 (k 9/8 (1.125)) → 162 (trap 144)  |  B: area 150, r 60 → 90 (k 3/2 (1.5)) → 675/2 (337.5) (trap 225)  |  C: area 160, r 80 → 100 (k 5/4 (1.25)) → 250 (trap 200)  |  D: area 324, r 90 → 60 (k 2/3 (0.6667)) → 144 (trap 216)
f-line-sym     A: rectangle (not a square) → 2 (trap 4)  |  B: rhombus (not a square) → 2 (trap 4)  |  C: kite → 1 (trap 2)  |  D: parallelogram (no right angles) → 0 (trap 2)
f-order        A: 24 slots + 6 bolts → 6 (trap 24)  |  B: 9 slots + 6 bolts → 3 (trap 9)  |  C: 10 slots + 6 bolts → 2 (trap 10)  |  D: 15 slots + 6 bolts → 3 (trap 15)

Practice combinations checked: 45125
Checks: all 45307 passed.
```

## A11. Sources

From the approved brief (`curriculum/mtb-research/geometry-u5-transformations.md`):
- **F1, F2, F3:** *MTB & Road Disc Brake Caliper Mounting Specifications* (Rev V, 2025), SRAM, https://www.sram.com/globalassets/document-hierarchy/frame-fit-specifications/aftermarket/disc-brake-caliper-mounting-specifications-for-road-and-mtb.pdf
- **F4:** *Disc brake mount adapter C-193*, Shimano, https://productinfo.shimano.com/en/compatibility/C-193
- **F5, F6, F7, F8:** *Disc Brake Rotor Removal & Installation*, Park Tool, https://www.parktool.com/en-us/blog/repair-help/disc-brake-rotor-removal-installation
- **F9, F10, F11:** *Disc brake rotors explained*, BikeRadar, https://www.bikeradar.com/advice/buyers-guides/disc-brake-rotors
- **F12:** O*NET 49-3091.00 Bicycle Repairers, https://www.onetonline.org/link/summary/49-3091.00
- **F13:** BLS Occupational Outlook Handbook, Industrial Designers, https://www.bls.gov/ooh/arts-and-design/industrial-designers.htm

**Standards:** the Common Core pages linked in A2 (HSG/CO, HSG/SRT, 8/G, 4/G, HSN/VM), confirmed 2026-12-04.

**Not used:**
- the runner-up's facts (R1–R4, the tire treads)
- SRAM's rider-weight rotor chart and Park Tool's torque figure (brief §10)

---

# PART B: IMPLEMENTATION REQUIREMENTS

## B1. Placement

- **Lab id and route:** `halfturn`, at `learning-lab/halfturn/`.
- **Activity:** in `content/classes/activities.mjs`, with:
  - `sport: 'mtb'` (or omitted: MTB is the default)
  - `type: 'lab'`
  - home topic `geo.translations`
  - skills: all 15 in A2
  - `tracking.gameId: 'halfturn'`
- **Mission routes:**

  | Topic | Route |
  |---|---|
  | `geo.translations` | `#translate` |
  | `geo.reflections` | `#reflect` |
  | `geo.rotations` | `#rotate` |
  | `geo.dilations` | `#dilate` |
  | `geo.symmetry` | `#symmetry` |

  Each goes in the activity's `stages`.
- **Where it's listed:** first on the five Geometry Unit 5 topic pages. The Ski Geometry topic pages list it under "Also in Mountain biking".
- **Replaces nothing.** Geometry has no lab for this unit.
- **Back link:** `main.js` accepts `?from=` for `classes/…`, `ski/classes/…` and `teacher-curriculum/…`, as the other math labs do. With no `from`, Exit goes to `classes/geometry/translations/`.
- **The topic hooks** in `content/classes/curriculum.mjs` are left as they are. Rotations already has the MTB hook "A wheel turning, a crank arm sweeping round"; the other four have none for MTB. Adding rotor hooks is the owner's call (an open question at Gate B).

## B2. Reuse

- **The shell:** `lesson-kit/missions.js` (`mountMissions`), with:
  - five missions
  - the final with rounds A–D (the `final.firstTry` pass rule, 8 of 10)
  - the extension (the design sheet)
  - the report
- **Questions:**
  - `ask.js` types `choice`, `multi` (with exact-set traps), `number` and `fields`. Points are `fields` with x and y, labelled "x" and "y".
  - The written answer is saved as the other labs save it.
  - Options use a deterministic shuffle.
  - No final item's right answer sits in the same option position in all four rounds (B7).
- **Exact math:**
  - `frac.js` for every answer, trap and scale factor
  - `sqrtExact`, `surdText` and `special3060` (`triangles.js`) for the bolt at 60° and the cutout's sides
  - `polygons.js` (`midpoint`, `dist2`) where useful
- **New in the kit (needs the owner's sign-off in the implementation report): `lesson-kit/transforms.js`.** It must be pure, exact (on `frac.js`) and free of lab names:
  - `translate(P, v)`, `vectorBetween(P, Q)`
  - `reflect(P, line)` for `'x-axis'`, `'y-axis'`, `'y=x'` and `'y=-x'`, plus `reflectX(P, a)` / `reflectY(P, b)` for the lines x = a and y = b
  - `rotate(P, deg)` for multiples of 90° (counterclockwise; negative = clockwise); anything else throws
  - `dilate(P, k, C = [0, 0])`
  - `composeReflections(a, b)` (two lines through the origin at a° and b° → the counterclockwise rotation 2(b − a), reduced to 0–359°)
  - `rotationalOrder(...counts)` (the greatest common factor of the repeat counts, for patterns lined up at 0°) and `smallestTurn(n)` (360 ÷ n as a Frac)
  
  Later labs (Ski Geometry Unit 5, Unit 6 similarity, Unit 9 coordinate geometry) will need the same rules. If the implementer prefers to keep them in the lab for this first use, the report says why.
- **Shared components:**
  - the Math Workbench, predict, tutor and report components
  - `controls.js` for the steppers, sliders and the `segs` size and design pickers
- **Drawing:**
  - The rotor, bolts, cutouts, slots and calipers are drawn with floating-point geometry **for rendering only**. The 60° copies of the cutouts and slots are drawn with sine and cosine.
  - No graded answer reads a drawn position, and no graded answer uses a 60° coordinate rule.
- **Look:**
  - The MTB lab palette, with the lab's CSS scoped under one root class (`.half`).
  - The rotor is drawn as a plain outline in the lab's palette. Nothing copies a real rotor's design, logo or product name (B8).
  - The page font needs the symbol fallback for √, ⟨ ⟩ and → (as Drawing Board added for √ and ∠), checked in a zoomed screenshot.

## B3. Interactive activity requirements

| Interactive | Controls (keyboard alternative) | Updates live | Computed from the model | Presets | Graded? | Reduced motion |
|---|---|---|---|---|---|---|
| L1 caliper slide | size picker 160 / 180 / 203 (`segs`, arrow keys); front / rear view | the rotor, the caliper's new bolts or pad centre, the vector, the rule | A3 moves; `translate`; the rear direction (4/5, −3/5) | 160, 180, 203 | no | the caliper jumps, no slide animation |
| L1 slot mover | arrow keys move the slot 1 mm (Shift: 5 mm); drag optional | the vector so far, the rule, the four corners; the edges' slopes (unchanged) | `translate`, `vectorBetween` | start, ⟨−12, 5⟩ | no | none |
| L2 mirror bench | mirror picker (x-axis, y-axis, y = x, y = −x, the Classic's 0° and 30° lines); "add a second mirror"; "flip the rotor" toggle | the image's corners; the named result of two mirrors; the arrow's direction | `reflect`, `composeReflections` | x-axis; x-axis then y-axis; x-axis then y = x; 0° then 30° | no | images appear without animation |
| L3 turntable | turn stepper in 30° steps (arrow keys); design picker (Classic, Sweep, bolts only); "star pattern" stepper | the angle turned; ✓ marks and words on every feature that lands on a match; the list of matching angles | `rotationalOrder`, `smallestTurn`; 90°-multiple coordinates by `rotate` | Classic, Sweep, bolts | no | the turn redraws in steps |
| L4 size bench | size picker 160 / 180 / 203; "dilate everything" vs "bolt circle fixed" switch; "half-size print" button | k, the cutout's corners, side and area, the bolt circle's radius with a ✓ or ✗ "fits the hub" | `dilate`; Frac k; area × k² | 160, 180, 203, half size | no | none |
| L5 pattern designer | slot-count stepper 3–24; style picker (symmetric / slanted); bolts on/off | lines of symmetry (drawn and counted), order, smallest turn, "arrow needed?" | `rotationalOrder`, `smallestTurn`; lines = 0 if slanted, else from the counts | Classic, Sweep, 8 slots + bolts | no | none |

The drawing never decides a result: every graded answer is checked against the model's numbers, not pixels.

## B4. Progress, XP and reporting

- **Question kinds:** `halfturn:<id>` for every A7 id, including the final's `f-*` items, all lowercase. Each lesson item is mapped to the skills in its A7 Skill column, and each final item to the skills in its A7 row.
- **Practice:**
  - two generated kinds per lesson: `p-tr-image`, `p-tr-vector`, `p-rf-image`, `p-rf-compose`, `p-ro-image`, `p-ro-angle`, `p-di-image`, `p-di-area`, `p-sy-order`, `p-sy-lines`
  - each sheet gets a question key, so it counts as new questions
  - 81 lesson items, 10 final items and 10 practice kinds make 101 question kinds
- **The final:** `halfturn.final` in `supabase/rewards.sql`, with a `reward_activities` row `halfturn` (type lab, course `geo`, session).
- **SQL to re-run:** `supabase/curriculum.sql`, `supabase/catalog.sql` and `supabase/rewards.sql`.
- **The report:**
  - accuracy by lesson
  - slips by the A8 groups:
    - slides and vectors
    - mirrors and their rules
    - two mirrors
    - turns and their rules
    - symmetry angles and order
    - scale factors
    - what a dilation keeps
    - lines of symmetry and design
  - the written answer (`sy-write`)
  - buttons to revisit each mission

## B5. Visual and accessibility requirements

- **Art:** original SVG only:
  - the rotors as outlines (edge circle, bolt circle and holes, cutouts or slots, the hub)
  - the caliper as a simple block with its two mount bolts
  - the design grid
  - the mirror lines
  - the H badge
  
  No photos are needed. If the owner adds photos of real rotors or calipers, record their licensing and keep brand names and logos out of frame. No real rotor design may be presented as Halfturn's.
- **Notation:**
  - Vectors are written ⟨a, b⟩ and rules (x, y) → (x + a, y + b).
  - Prompts, hints, feedback and solutions use ask.js's `q.speak` with the kit's `speakNotation`. If `speakNotation` doesn't yet voice ⟨ ⟩ and →, the implementer adds generic words ("the vector", "goes to") in the kit and reports it.
  - The lab's own page text gets the same words: worked examples, the workbench, readouts, tables, the sheet and drawing labels.
- **Marks:**
  - mirror lines drawn dashed and labelled
  - turn arcs with their angle in words
  - matched features marked with ✓ and a word, never colour alone
- **The framework's checklist** (§5) applies in full. Each drawing has a text description and a table of its points. The rotor's features are listed by angle and coordinate.

## B6. Disclaimers to enforce

`scripts/check-site.mjs` must check that the lab's source contains these exact strings:
1. `Halfturn Components, its rotors and its drawings are fictional, a classroom example. The mount spacing and rotor sizes follow published manufacturer documents; the rotor designs and the bolt circle are the lesson's own.`
2. `This isn't brake setup advice. Choosing a rotor size, adapters, bolts or torque for a real bike follows the brake and frame makers' instructions, and brake work belongs with a qualified mechanic.`
3. `The drawing is geometry only: no braking force, heat or strength is calculated, and the caliper's move is modelled as a simple translation.`
4. `Real companies are mentioned as context only. Mathlete isn't affiliated with them.`

All four appear on the opening screen and on the design sheet. Also:
- **Strings 2 and 3** appear in Lesson 1 beside the caliper slide.
- **String 2** appears in Lesson 3 beside the star pattern.
- **String 1** appears in Lesson 4 beside the size bench.

## B7. Acceptance criteria

1. **The tests, `scripts/test-halfturn.mjs`,** recompute every A10 value independently with the kit. They also check every question of every practice sheet (a large seeded sample) and every final round:
   - each question is well-formed and accepts its own answer (decimal and exact, where both are allowed)
   - no trap equals its answer
   - every multiple-choice item has exactly one right option, and every tick-all set is exact
   - every rotation and reflection answer equals the kit's `rotate` and `reflect`
   - every symmetry count equals the count from the feature positions
   - no final item's right option sits in the same position in all four rounds
   - no final value repeats a lesson item of the same kind
   - every misconception code is named in A8
2. Every one of the 15 skills is practised: `questionKinds()` covers each, and the activity's `tracking` maps them.
3. The five Geometry Unit 5 topic pages list Halfturn first and open the right mission. The course map no longer shows Unit 5 as "nothing yet" for MTB.
4. The Ski Geometry topic pages list it under "Also in Mountain biking".
5. Every interactive computes from the model; nothing is typed in. No graded answer reads a drawn position.
6. The disclaimers in B6 are present, and check-site enforces them.
7. Everything works by keyboard, including the slot mover, the turntable and the pattern designer.
8. Feedback is announced; each drawing has a text description and a table.
9. Reduced motion is respected.
10. At 390 px there's no sideways scroll, and touch targets are ≥ 44 px.
11. `node scripts/check-site.mjs` and every offline suite pass.
12. The design sheet prints on one Letter page in black, both blank and with a long written answer (the Wayfinder review's finding 4).
13. A browser run-through is done as a student, or recorded as not run. It covers:
    - every mission, with wrong and right answers
    - a reload
    - the final at 8 of 10
    - the design sheet and its print
    - a focus check that no button loses keyboard focus after it's pressed (the Wayfinder review's finding 2)
    - a zoomed screenshot of √, ⟨ ⟩ and →

## B8. Non-goals

- **No setup advice:** not brake setup, rotor-size, adapter, torque or maintenance guidance, and no rotor size recommended for any rider or bike (disclaimer 2; the MTB limits).
- **No physics:** no braking force, heat, friction or strength (disclaimer 3).
- **No real products:** no real rotor design, brand, logo or part number is drawn or named as Halfturn's. SRAM, Shimano and Park Tool are named only as sources.
- **No 44 mm bolt circle:** it isn't stated as a fact (brief §11). The 22 mm radius is the lesson's own number.
- **No 60° coordinate rule** and no trigonometry in any graded item.
- **No Center Lock math:** Center Lock gets one sentence (F5), with no spline count or symmetry questions.
- **Nothing from the runner-up:** no tire tread content.
- No new XP system, no AI grading and no mastery claims.
