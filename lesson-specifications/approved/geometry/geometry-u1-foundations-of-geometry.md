---
slug: geometry-u1-foundations-of-geometry
sport: mtb
stage: spec
status: approved
approved_by: owner
approved_on: 2026-12-03
approval_note: "Approved in chat: “Spec approved: geometry-u1-foundations-of-geometry” (authoring decisions kept as drafted: one bike, Prototype P1; working studio name; no stack value; lesson-kit/angles.js proposed)"
previous: curriculum/mtb-research/geometry-u1-foundations-of-geometry.md
---

# Lesson specification: Drawing Board: Draft a Trail Bike

**Mathlete MTB · Geometry · Unit 1: Foundations of Geometry**

> Built from the approved research brief (`previous` above; Gate A: "Approved: frame geometry studio", 2026-12-02). Follow `curriculum/mathlete-philosophy.md` and `curriculum/teaching-framework.md`. Every number is computed and checked (§A10). Real-world claims come only from the brief's verified facts, cited by ID (F1, F2…).
>
> **Part A is the educational content and Part B is the software requirements.** Educators review Part A; the implementer builds both.
>
> **Authoring decisions on the brief's open questions** (the owner can overrule any at Gate B):
> - **One bike, not a comparison** (brief §11 Q3). The lessons use one fictional bike, Prototype P1. "Slacker" is made concrete by a head-angle slider (63–66°, F2's range) in Lesson 3, and the final's four rounds are four other fictional drafts.
> - **The studio's name stays a working name**, "Contour Frame Studio", until the owner confirms it (brief §11 Q2, **not verified** against real brands). It appears in one place in the lab, so it's easy to change.
> - **Stack has no value in millimetres.** The brief has no sourced range for it, and no skill needs one. Stack is drawn and named, and used only as a perpendicular.

---

# PART A: EDUCATIONAL CONTENT

## A1. Metadata

| Field | Value |
|---|---|
| Sport | Mathlete MTB (`mtb`) |
| Course | Geometry (`geo`) |
| Unit | 1: Foundations of Geometry |
| Lessons | 1. Points, Lines, and Planes (`geo.points-lines-and-planes`) · 2. Segments and Angles (`geo.segments-and-angles`) · 3. Angle Relationships (`geo.angle-relationships`) · 4. Parallel and Perpendicular Lines (`geo.parallel-and-perpendicular-lines`) |
| Module name | **Drawing Board** (unique: no lab, lesson or file in `curriculum/lesson-library/`, `content/` or `learning-lab/` uses it). It's the first Geometry lab. |
| Student role | Design intern at Contour Frame Studio (fictional, working name), drafting the side-view geometry drawing and geometry chart for a new fictional trail bike, **Prototype P1** |
| Estimated time | 30 minutes per lesson (4 lessons), 20 minutes for the final, 10 for the geometry chart sheet: about 2½ hours |
| Levels | Beginner · Intermediate · Advanced (the neutral labels Lift Line uses) |

## A2. Standards and learning objectives

Standards confirmed on the official Common Core site (thecorestandards.org) on 2026-12-02. Where no standard names a skill exactly, the nearest is marked "related".

| Lesson | Skill id | Objective (student-facing) | Standard |
|---|---|---|---|
| 1 | `geo.points-lines-and-planes.name-figures` | I can name the points, lines, rays, segments and planes in the bike drawing, using the right notation. | [HSG-CO.A.1](https://www.thecorestandards.org/Math/Content/HSG/CO/) (definitions based on point, line, distance along a line); [4.G.A.1](https://www.thecorestandards.org/Math/Content/4/G/) (identify points, lines, segments, rays) |
| 1 | `geo.points-lines-and-planes.intersections` | I can describe where lines and planes in the drawing meet: in a point, a line, or not at all. | Related: [HSG-CO.A.1](https://www.thecorestandards.org/Math/Content/HSG/CO/) (no Common Core standard names the intersections of planes) |
| 1 | `geo.points-lines-and-planes.postulates` | I can use the basic postulates: two points make exactly one line, three points not on one line make exactly one plane, and a line through two points of a plane lies in it. | Related: [HSG-CO.A.1](https://www.thecorestandards.org/Math/Content/HSG/CO/) (undefined notions of point and line) |
| 2 | `geo.segments-and-angles.segment-addition` | I can find wheelbase and ground trail by adding segments, and find a missing part. | Related: [HSG-CO.A.1](https://www.thecorestandards.org/Math/Content/HSG/CO/) ("distance along a line"; no standard names the segment addition postulate) |
| 2 | `geo.segments-and-angles.measure-angles` | I can measure the frame's angles with a protractor and classify them as acute, right, obtuse or straight. | [4.MD.C.5](https://www.thecorestandards.org/Math/Content/4/MD/), [4.MD.C.6](https://www.thecorestandards.org/Math/Content/4/MD/), [4.G.A.1](https://www.thecorestandards.org/Math/Content/4/G/) |
| 2 | `geo.segments-and-angles.angle-addition` | I can add and subtract the angles at the bottom bracket. | [4.MD.C.7](https://www.thecorestandards.org/Math/Content/4/MD/) (angle measure is additive) |
| 3 | `geo.angle-relationships.complementary-supplementary` | I can use complementary and supplementary angles to find the angles around the steering axis and seat tube. | [7.G.B.5](https://www.thecorestandards.org/Math/Content/7/G/) |
| 3 | `geo.angle-relationships.vertical-angles` | I can find vertical angles where the steering axis crosses the ground line. | [7.G.B.5](https://www.thecorestandards.org/Math/Content/7/G/), [HSG-CO.C.9](https://www.thecorestandards.org/Math/Content/HSG/CO/) (vertical angles are congruent) |
| 3 | `geo.angle-relationships.solve-angle-equations` | I can write and solve an equation when angles are given as expressions. | [7.G.B.5](https://www.thecorestandards.org/Math/Content/7/G/) (write and solve simple equations for an unknown angle) |
| 4 | `geo.parallel-and-perpendicular-lines.transversal-angles` | I can name the angle pairs the steering axis makes with the parallel ground and reach lines, and find their measures. | [8.G.A.5](https://www.thecorestandards.org/Math/Content/8/G/), [HSG-CO.C.9](https://www.thecorestandards.org/Math/Content/HSG/CO/) |
| 4 | `geo.parallel-and-perpendicular-lines.prove-parallel` | I can use angle pairs to show the reach line is (or isn't) parallel to the ground. | Related: [HSG-CO.C.9](https://www.thecorestandards.org/Math/Content/HSG/CO/) (it lists the theorem; this skill uses its converse) |
| 4 | `geo.parallel-and-perpendicular-lines.perpendicular` | I can use perpendicular lines: stack meets reach at a right angle, and a line perpendicular to one of two parallel lines is perpendicular to the other. | [HSG-CO.A.1](https://www.thecorestandards.org/Math/Content/HSG/CO/) (definition of perpendicular line), [4.G.A.1](https://www.thecorestandards.org/Math/Content/4/G/) |

All 12 skills of the unit appear.

## A3. Prerequisite knowledge

| Needed | Taught in | How Drawing Board helps a student who lacks it |
|---|---|---|
| Solving one- and two-step linear equations | Algebra 1 Unit 2: Multi-Step Equations (`alg1.multi-step-equations`) | Every angle and segment equation is Intermediate or Advanced, and its hints walk through combining like terms and the two steps. The Math Workbench has a "solve ax + b = c" card. |
| Percent of a whole | Earlier grades | Only `sa-percent` (Advanced) needs it; its hints give the division and the × 100. |
| Reading a protractor | Grade 4 (4.MD.C.6) | Lesson 2's interactive protractor shows both scales and highlights the one that starts at 0 on the measured ray. |
| Units: millimetres and degrees | Earlier grades | Every length is in millimetres, every angle in degrees, labelled on every answer box. |

No earlier Geometry unit is needed: this is Unit 1.

## A4. Real-world sport context

**The scenario.** Contour Frame Studio, a fictional frame-design studio, is drafting **Prototype P1**, a fictional trail bike. The student is a design intern. The lead designer (fictional, unnamed) asks for the bike's side-view geometry drawing and its geometry chart: the table of numbers every bike maker publishes. The intern names every figure in the drawing, measures the angles, works out the lengths that aren't given, uses angle relationships to find hidden angles, and checks that the reference lines are really parallel. They finish with a printable **P1 geometry chart sheet**.

**What's real (from the brief):**
- **Head angle** is the angle of the steering axis (the head tube and fork) measured from horizontal: "the angle between the ground and the head tube (and therefore the fork)" (F1, F2). Trail bikes typically run 64–66°, enduro bikes around 63° and downhill bikes "in the low 60s" (F2, as of 2020).
- **Seat angle** is measured from horizontal too. The effective seat angle uses the line from the bottom bracket to the top of the seatpost at pedalling height (F4). MBR: "An angle in the low 70s is good. Mid-70s is better." (F4 scope note).
- **Reach** is "the horizontal distance from the bottom bracket to the centre of the top of the head tube"; **stack** is "the vertical distance from the centre of the bottom bracket to the centre-top of the head tube" (F3, with Canyon agreeing). So stack and reach are perpendicular by definition.
- **Wheelbase** is the horizontal distance between the axles, made up of the rear-centre plus the front-centre. The rear-centre is "about 35 per cent" of the wheelbase on a typical mountain bike (F5). On 29ers, 430–450 mm chainstays are "the norm", 780 mm+ is a long front centre, and a wheelbase "approaching 1,300mm" is long for a size large (F6).
- **Ground trail** is "the horizontal distance between the front tyre's contact patch and the point at which the steering axis meets the ground". One worked example changes it "from 92mm to 106mm" (F7).
- **Careers:** industrial designers develop concepts for products "such as new bicycles" (F8); mechanical engineers design and test devices (brief §8); bicycle repairers adjust bikes for fit and help customers choose one (F9).

**Modeling assumptions (from the brief):**
- **A1.** The drawing is one plane, the frame plane. Tubes are segments along their centrelines; the ground is a straight line (level ground).
- **A2.** Front-centre is horizontal, so the rear axle R, the bottom bracket B and the front axle F are collinear and wheelbase RF = RB + BF exactly.
- **A3.** Both axles are the same height, so the axle line is parallel to the ground line, and each tyre's contact point is directly below its axle (so PQ = RF).
- **A4.** The steering axis is one straight line. The head angle is the same where it meets the ground and where it meets the reach line. Fork bend and offset are ignored.
- **A5.** The bike is static, unweighted and on level ground: no rider, no sag, no suspension movement.

**Fictional elements.** Contour Frame Studio (working name), Prototype P1 and every number about it, the drafts P2–P5 in the final, the lead designer, and the drawing's letters. The down-tube angle (45°) is a drawing value only, not a chart number. No real brand's geometry is reproduced. Real organizations (BikeRadar, MBR, Canyon, the U.S. Bureau of Labor Statistics, O*NET) are named only as the sources of definitions and careers.

**Disclaimers (word for word, from the brief §10):**
1. "The studio, the bike and its numbers are fictional. The measurements are simplified, but they sit within the ranges real trail bikes use."
2. "This isn't advice on choosing, sizing or setting up a bike. Fit depends on the rider, so talk to a qualified bike shop or fitter."
3. "The drawing is a model: tubes are drawn as straight lines, the ground is flat and the bike is standing still, with no rider and no suspension movement."
4. "Real bike brands and magazines are mentioned as context only. Mathlete isn't affiliated with them."

Disclaimer 1's "within the ranges" covers the chart numbers listed in A5, each set inside a sourced range. Stack has no value (see the authoring decisions above), and the down-tube angle is labelled a drawing value.

## A5. The central model

**Prototype P1** (fictional; numbers inside the brief's sourced ranges):

| Chart number | Value | Source of the range |
|---|---|---|
| Head angle | 65° | F2: trail bikes 64–66° |
| Seat angle (effective) | 76° | F4: "mid-70s" |
| Rear-centre RB | 440 mm | F6: 430–450 mm on 29ers |
| Front-centre BF | 800 mm | F6: "780mm+ is long" |
| Wheelbase RF | 1240 mm (= 440 + 800) | F6: under the long 1,300 mm |
| Reach | 480 mm | F6: "480mm upwards is a decent size" |
| Ground trail QS | 100 mm | F7: the 92–106 mm example |
| Stack | drawn, no value | no sourced range |
| Down-tube angle (drawing only) | 45° | fictional drawing value |

Rear-centre ÷ wheelbase = 440 ÷ 1240 = 1100/31 % ≈ **35.5%** (F5: "about 35 per cent").

**The figures in the drawing** (all in the frame plane unless stated):

| Name | What it is |
|---|---|
| Points R, B, F | rear axle, bottom bracket, front axle (collinear, A2) |
| Points P, Q | rear and front tyre contact points on the ground, directly below R and F (A3) |
| Point S | where the steering axis meets the ground line; G is a point on the ground line ahead of S |
| Points H, K | top and bottom of the head tube, on the steering axis; U is a point on the steering axis extended below the ground |
| Point T | top of the seatpost at pedalling height (the effective seat line BT) |
| Point V | the corner where the vertical through B meets the reach line; BV is the stack, VH the reach |
| Point Z | where the seat line meets the reach line; N is a point on the reach line ahead of H |
| Line ℓ (↔RF) | the axle line |
| Line g (↔PQ) | the ground line, through P, Q, S, G |
| Line r (↔VH) | the reach line: horizontal, through V, Z, H, N |
| Line s (↔HS) | the steering axis, through H, K, S, U |
| Segment BK | the down tube (drawing only) |
| Plane 𝒫 | the frame plane (named by R, B, H) |
| Plane 𝒢 | the ground plane; 𝒫 ∩ 𝒢 = line g |
| The rear axle | a line perpendicular to 𝒫, meeting it at the single point R |

**Parallels and perpendiculars:** r ∥ ℓ ∥ g (all horizontal, A3). Stack BV ⊥ r, and so BV ⊥ ℓ and BV ⊥ g.

**Segments on lines:**
- Axle line: RB + BF = RF: 440 + 800 = 1240 mm.
- Ground line: PQ = RF = 1240 mm (A3); QS = 100 mm (trail); PS = PQ + QS = 1340 mm.

**Angles at the bottom bracket B** (they fill the straight angle ∠RBF = 180°):
- ∠RBT = 76° (seat angle, measured from the axle line toward the rear)
- ∠TBK = 59° (between the seat line and the down tube)
- ∠KBF = 45° (down tube, drawing value)
- So ∠TBF = 59 + 45 = 104°, ∠RBK = 76 + 59 = 135°, and 76 + 59 + 45 = 180.
- The seat line makes 90 − 76 = 14° with the stack line (vertical).

**The eight angles of the transversal** (the steering axis s crossing the reach line r at H and the ground line g at S). "Rear" is toward the back wheel:

| At H (on r) | Measure | At S (on g) | Measure |
|---|---|---|---|
| ∠1 above r, rear side | 65° | ∠5 above g, rear side (= ∠PSH, the head angle) | 65° |
| ∠2 above r, front side | 115° | ∠6 above g, front side (= ∠HSG) | 115° |
| ∠3 below r, rear side | 115° | ∠7 below g, rear side | 115° |
| ∠4 below r, front side | 65° | ∠8 below g, front side (= ∠GSU) | 65° |

Pairs: corresponding (1, 5), (2, 6), (3, 7), (4, 8); alternate interior (3, 6), (4, 5); alternate exterior (1, 8), (2, 7); same-side interior (3, 5), (4, 6), each summing to 180°; vertical (1, 4), (2, 3), (5, 8), (6, 7). The steering axis makes 90 − 65 = 25° with the vertical.

**The seat line as a second transversal** (crossing ℓ at B and r at Z): ∠RBT = 76° and the angle at Z between the reach line (toward the front) and the seat line (down toward B) are alternate interior angles, so both are 76°.

**What's physically meaningful:** lengths are positive millimetres; head angles 63–66° and seat angles 74–77° are the ranges used anywhere in the lab (F2, F4). The angle-equation expressions such as (3x + 5)° are invented puzzles whose solutions land on the model's angles, not real design rules.

## A6. Lessons: progressive teaching sequence

### Lesson 1: The Drawing Board (`geo.points-lines-and-planes`)

1. **Hook:** "The lead designer slides a blank drawing across the desk: 'Before any numbers, label everything. Every point, line and plane gets a name.'"
2. **Objectives:** `name-figures`, `intersections`, `postulates`.
3. **Concepts and explanations:**
   - *Undefined terms.* Simple: a point is an exact location (the centre of the bottom bracket), a line goes on forever both ways, a plane is a flat surface that goes on forever (the side view of the bike). Advanced: point, line and plane are undefined terms; everything else is defined from them. Common error: thinking a drawn tube *is* a line (it's a segment of one).
   - *Naming and notation.* Simple: line ↔RF, segment RF (with a bar), ray →BR (starts at B, goes through R). Advanced: a line can be named by any two of its points (↔PQ = ↔QS); a ray's endpoint always comes first, so →BR and →RB are different rays; a plane is named by three points not on one line, or by a script letter. Common errors: naming a ray from the wrong end; calling a segment a line.
   - *Collinear and coplanar.* Simple: points on one line are collinear (R, B, F). Advanced: every point of the drawing is coplanar (in 𝒫); points R, B, F are collinear, so they don't fix a plane.
   - *Intersections.* Simple: two lines meet in a point (the steering axis meets the ground at S). Advanced: two planes meet in a line (𝒫 ∩ 𝒢 = g); a line not in a plane meets it in one point (the rear axle meets 𝒫 at R); parallel lines never meet. Common error: saying two planes meet in a point.
   - *Postulates.* Simple: through two points there's exactly one line. Advanced: through three non-collinear points there's exactly one plane; if two points lie in a plane, the line through them lies in that plane; if two planes meet, they meet in a line.
4. **Predict first:** "The rear axle sticks out of the drawing, toward you. Where does it meet the frame plane?" (In one point / Along a line / It doesn't.) Revealed in the interactive.
5. **Worked example:** naming the axle line. R, B and F are on it. Any two name it: ↔RF, ↔RB or ↔BF. The part from R to B, with both ends, is segment RB: the rear-centre. Starting at B and going forever through R is ray →BR. In context: the chart's "rear-centre" is a segment, but the axle line it lies on is a line.
6. **Interactive activity:** the drawing explorer. The student selects any figure in the P1 drawing (tap, or Tab and arrows) and sees its name, notation and kind (point, line, segment, ray, plane). A "3-D view" shows the frame plane and the ground plane meeting in line g, with the rear axle passing through 𝒫 at R. Discovery: the side view is a plane; the ground is another; their meeting place is a line.
7. **Guided practice:** `pl-line-name`, `pl-segment`, `pl-ray`, `pl-collinear`, `pl-plane`, `pl-intersect-lines`, `pl-intersect-planes`, `pl-axle-plane`, `pl-two-points`, `pl-line-in-plane` (A7).
8. **Knowledge check:** `kc-pl-1`, `kc-pl-2`, `kc-pl-3`.
9. **Independent practice:** a "New drawing sheet": the same drawing with its points relettered at random (every letter unique), asking for one line name, one segment name, one ray name, one collinear set and one intersection.
10. **Completion:** every question answered → badge **Plane Reader**.

### Lesson 2: The Geometry Chart (`geo.segments-and-angles`)

1. **Hook:** "The chart has blanks. Wheelbase and ground trail aren't measured directly: you work them out from the parts. Then measure the angles."
2. **Objectives:** `segment-addition`, `measure-angles`, `angle-addition`.
3. **Concepts and explanations:**
   - *Segment addition.* Simple: if B is between R and F on a line, RB + BF = RF. Advanced: it works backwards too: BF = RF − RB. With expressions, set the parts' sum equal to the whole and solve. Common errors: subtracting when you should add; giving a part when the whole is asked.
   - *Wheelbase and trail.* Simple: wheelbase = rear-centre + front-centre (F5, A2). Ground trail is the part of the ground line from the front contact Q to S (F7). Advanced: PS = PQ + QS, and PQ = wheelbase because the contacts sit directly below the axles (A3).
   - *Measuring angles.* Simple: put the protractor's centre on the vertex and its 0 line on one ray, then read where the other ray crosses. Advanced: protractors have two scales; use the one that starts at 0 on your first ray. Common error: reading the wrong scale (115 instead of 65).
   - *Classifying.* Acute < 90°, right = 90°, obtuse between 90° and 180°, straight = 180°.
   - *Angle addition.* Simple: if ray BT is inside ∠RBK, then ∠RBT + ∠TBK = ∠RBK. Advanced: the three angles at B fill the straight angle: 76 + 59 + 45 = 180.
4. **Predict first:** "About what fraction of the wheelbase is the rear-centre?" (About a third / About half / About two-thirds.) F5 says about 35%; P1's is 35.5%.
5. **Worked example:** wheelbase. R, B and F are collinear with B between, so RF = RB + BF = 440 + 800 = 1240 mm. In context: the chart's wheelbase is 1240 mm, and the rear-centre is 440 ÷ 1240 ≈ 35.5% of it, close to the "about 35 per cent" BikeRadar describes (F5).
6. **Interactive activity:** a protractor and a ruler on the drawing. The protractor (drag, or arrow keys to rotate and move between vertices) measures any angle of the drawing, readout computed from the model; the ruler shows the length of any segment on the axle or ground line. Discovery: the chart's angles are measured from horizontal, and the parts of a line add up to the whole.
7. **Guided practice:** `sa-wheelbase`, `sa-front-centre`, `sa-trail`, `sa-algebra`, `sa-percent`, `sa-measure-head`, `sa-classify`, `sa-classify-2`, `sa-angle-add`, `sa-angle-missing`, `sa-angle-algebra`.
8. **Knowledge check:** `kc-sa-1`, `kc-sa-2`, `kc-sa-3`.
9. **Independent practice:** a "New chart sheet": a new fictional bike with rear-centre 430–450 mm and front-centre 780–820 mm (steps of 5), trail 92–106 mm, seat angle 74–77° and down-tube angle 40–50°. Asks for the wheelbase (or a missing part), PS (or trail), one classification, and ∠TBK by angle addition. All 7,920 combinations give whole-number answers (A10).
10. **Completion:** badge **Chart Measurer**.

### Lesson 3: Slacker by Degrees (`geo.angle-relationships`)

1. **Hook:** "The lead designer wants the P1 a little slacker. What happens to every other angle around the steering axis?"
2. **Objectives:** `complementary-supplementary`, `vertical-angles`, `solve-angle-equations`.
3. **Concepts and explanations:**
   - *Linear pairs and supplementary angles.* Simple: two angles side by side on a straight line add to 180°. The head angle ∠PSH = 65° and ∠HSG beside it make 180°, so ∠HSG = 115°. Advanced: supplementary means the measures sum to 180°, whether or not the angles touch; a linear pair is the special case that shares a ray. Common error: subtracting from 90.
   - *Complementary angles.* Simple: two angles that make a right angle add to 90°. The steering axis is 90 − 65 = 25° from vertical. Common error: subtracting from 180.
   - *Vertical angles.* Simple: where two lines cross, the opposite angles are equal. Extend the steering axis below the ground to U: ∠GSU = ∠PSH = 65°. Advanced: why: ∠PSH + ∠HSG = 180 and ∠HSG + ∠GSU = 180, so ∠PSH = ∠GSU (HSG-CO.C.9). Common error: thinking vertical angles are supplementary.
   - *Angle equations.* Simple: use the relationship to write an equation: a linear pair → sum = 180; complementary → sum = 90; vertical → equal. Then solve for x and substitute back. Common errors: using the wrong relationship; giving x instead of the angle.
   - *Slacker.* A slacker head angle is a *smaller* head angle (F1's examples 63° and 70°; F2's ranges): 65° → 63.5° makes ∠HSG grow from 115° to 116.5°.
4. **Predict first:** "If the head angle gets slacker (smaller), the angle on the other side of the steering axis will get: bigger / smaller / stay the same."
5. **Worked example:** "∠PSH = (3x + 5)° and ∠HSG = (5x + 15)°. Find x and the head angle." They're a linear pair: (3x + 5) + (5x + 15) = 180 → 8x + 20 = 180 → 8x = 160 → x = 20. Head angle = 3(20) + 5 = 65°; check: 5(20) + 15 = 115, and 65 + 115 = 180. In context: the expressions are a puzzle, but the answer is P1's real head angle.
6. **Interactive activity:** the head-angle slider (63–66° in 0.5° steps, F2's range). As the student slackens or steepens P1, the drawing rotates the steering axis and ∠5 (head angle), ∠6, ∠8 and the angle from vertical update live, with "∠5 + ∠6 = 180" and "angle from vertical + ∠5 = 90" shown each time. Discovery: the head angle and its vertical angle move together; its supplement moves the opposite way.
7. **Guided practice:** `ar-supp`, `ar-comp`, `ar-vertical`, `ar-identify`, `ar-seat-comp`, `ar-linear-eq`, `ar-comp-eq`, `ar-vert-eq`, `ar-slacken`, `ar-why` (written).
8. **Knowledge check:** `kc-ar-1`, `kc-ar-2`, `kc-ar-3`.
9. **Independent practice:** a "New angle sheet": a head angle from 63° to 66° and a seat angle from 74° to 77° (whole degrees), asking for the supplement, the complement, the vertical angle, and an x from a linear-pair equation built as (3x + c₁) and (5x + c₂) with a whole-number x (as the final rounds are, A10).
10. **Completion:** badge **Angle Finder**.

### Lesson 4: Parallel Lines, One Steering Axis (`geo.parallel-and-perpendicular-lines`)

1. **Hook:** "The drawing software draws the reach line 'horizontal'. Is it really parallel to the ground? Prove it with angles."
2. **Objectives:** `transversal-angles`, `prove-parallel`, `perpendicular`.
3. **Concepts and explanations:**
   - *Transversals and angle pairs.* Simple: the steering axis crosses two lines, making eight angles. Corresponding angles sit in the same position at each crossing; alternate interior angles are between the lines on opposite sides of the transversal; same-side interior angles are between the lines on the same side. Advanced: when the lines are parallel, corresponding, alternate interior and alternate exterior angles are congruent, and same-side interior angles are supplementary (HSG-CO.C.9). Common error: thinking same-side interior angles are equal.
   - *Proving lines parallel.* Simple: the converse: if corresponding (or alternate interior) angles are equal, the lines are parallel. Advanced: if they differ even by 1°, the lines aren't parallel and will meet somewhere. Common error: "close enough" counts as parallel.
   - *Perpendicular lines.* Simple: perpendicular lines meet at 90°. Stack is vertical and reach is horizontal, so they're perpendicular (F3). Advanced: if a line is perpendicular to one of two parallel lines, it's perpendicular to the other, so the stack is perpendicular to the axle line and the ground too; and the distance between two parallel lines is measured along a perpendicular (the stack is the distance between the axle line and the reach line). Common error: "perpendicular to one, parallel to the other".
4. **Predict first:** "∠4 (at the top of the head tube) and ∠5 (the head angle at the ground): equal, adding to 180, or no relationship?"
5. **Worked example:** "∠5 = 65°. Find ∠4 and say why r ∥ g." ∠4 and ∠5 are alternate interior angles. The software measures ∠4 = 65° = ∠5, so the reach line is parallel to the ground by the converse of the alternate interior angles theorem. In context: the chart measures the head angle at the ground or at the head tube, and gets the same number, because the reference lines are parallel (A4).
6. **Interactive activity:** the transversal explorer. The eight angles are numbered on the drawing; selecting any two shows their pair name and relationship (from the model). An "intern's draft" toggle tilts the reach line by 1°: corresponding angles become 65° and 64°, and the lines visibly meet off the page. A second transversal, the seat line, shows the same pairs with 76° and 104°. A right-angle marker sits at V.
7. **Guided practice:** `pp-name-pair`, `pp-corresponding`, `pp-alt-int`, `pp-same-side`, `pp-congruent`, `pp-seat-alt`, `pp-prove`, `pp-not-parallel`, `pp-converse-eq`, `pp-perp`, `pp-perp-transfer`, `pp-perp-distance`.
8. **Knowledge check:** `kc-pp-1`, `kc-pp-2`, `kc-pp-3`.
9. **Independent practice:** a "New transversal sheet": a head angle from 63° to 66°; one random angle from ∠1–∠8 to find with its pair name, one same-side interior expression (kx + c) with a whole-number x that makes r ∥ g, and the seat line's complement with the stack.
10. **Completion:** badge **Parallel Prover**.

## A7. Question bank (every question)

Types follow `teaching-framework.md` §4. "Choice" lists the right option first here; the lab shuffles options. "Fields" means several numbers. Angles are in degrees and lengths in millimetres; answer boxes say so. Every numeric answer accepts the exact fraction where one is shown.

### Lesson 1: The Drawing Board

| ID | Level | Type | Prompt | Answer | Accepted forms | Hints (1 → 3) | Solution | Traps (value → code → feedback) |
|---|---|---|---|---|---|---|---|---|
| `pl-line-name` | Beginner | choice | R, B and F lie on the axle line, which goes on forever both ways. Which name is the line? Options: ↔RF; segment RF (RF with a bar); ray →RF. | ↔RF | — | 1. Does it have ends? 2. A line goes on forever both ways. 3. Arrows on both ends: ↔RF. | A line has no endpoints, so it gets the two-headed arrow: ↔RF. | segment RF → `segment-line` → "A segment has two endpoints. The axle line goes on forever." · ray →RF → `ray-line` → "A ray goes on forever one way only." |
| `pl-segment` | Beginner | choice | The rear-centre runs from R to B and stops at both. Which figure is it? Options: segment RB; line ↔RB; ray →RB. | segment RB | — | 1. Does it stop? 2. At both ends. 3. Two endpoints: a segment. | It has two endpoints, so it's segment RB, the part of ↔RF the chart measures. | line → `segment-line` → "A line has no ends, but the rear-centre stops at R and B." · ray → `ray-line` → "A ray has only one endpoint." |
| `pl-ray` | Intermediate | choice | A direction starts at the bottom bracket B and goes forever through R. Name it. Options: →BR; →RB; segment BR. | →BR | — | 1. Where does it start? 2. At B. 3. The endpoint comes first: →BR. | A ray is named endpoint first: →BR. | →RB → `ray-order` → "→RB starts at R. Name a ray from its endpoint." · segment → `ray-line` → "It doesn't stop at R: it goes on forever." |
| `pl-collinear` | Intermediate | tick all | Which sets of points are collinear? Options: R, B, F; P, Q, S; H, K, S; R, B, H. | R, B, F · P, Q, S · H, K, S | the exact set | 1. Collinear means on one line. 2. Find the axle line, the ground line and the steering axis. 3. Is H on the axle line? | R, B, F are on ℓ; P, Q, S on g; H, K, S on s. H isn't on ℓ, so R, B, H aren't collinear. | includes R, B, H → `collinear-plane` → "H is the top of the head tube, above the axle line." · missing a set → `missed-one` → "Check every option against the three lines." |
| `pl-plane` | Intermediate | choice | Which three points name the frame plane? Options: R, B, H; R, B, F; P, Q, S. | R, B, H | — | 1. A plane needs three points not on one line. 2. Are R, B, F on one line? 3. Use a point off the axle line. | R, B and H aren't collinear, so exactly one plane contains them: the frame plane 𝒫. | R, B, F → `collinear-plane` → "R, B and F are on one line, and many planes contain a line." · P, Q, S → `collinear-plane` → "Those are all on the ground line." |
| `pl-intersect-lines` | Beginner | choice | Where do the steering axis and the ground line meet? Options: in one point, S; in a line; they don't meet. | one point, S | — | 1. They're two lines. 2. They cross. 3. Two crossing lines share one point. | Two different lines that cross meet in exactly one point: S. | a line → `intersection-dim` → "Two different lines can share at most one point." · don't meet → `intersection-dim` → "The steering axis reaches the ground at S." |
| `pl-intersect-planes` | Intermediate | choice | The frame plane 𝒫 stands upright on the ground plane 𝒢. Where do they meet? Options: in a line, g; in a point; they don't meet. | a line, g | — | 1. Picture the bike standing on the floor. 2. The bottom edge of the side view lies along the floor. 3. That's a line. | Two planes that meet, meet in a line: 𝒫 ∩ 𝒢 = g. | a point → `intersection-dim` → "Planes are flat and endless; where they cross is a whole line." · don't meet → `intersection-dim` → "The ground line is in both planes." |
| `pl-axle-plane` | Advanced | choice | The rear axle is a line sticking straight out of the frame plane. Where does it meet the plane? Options: in one point, R; along a line; it doesn't. | one point, R | — | 1. Is the axle in the side view? 2. It pokes through it. 3. Like a pencil through paper. | A line not in a plane that crosses it meets it in exactly one point: R. | along a line → `intersection-dim` → "Only a line lying in the plane meets it along a line." · doesn't → `intersection-dim` → "The rear axle passes through R." |
| `pl-two-points` | Intermediate | choice | The designer marks R and F. How many lines go through both? Options: exactly one; two; infinitely many. | exactly one | — | 1. Try drawing two different straight lines through two dots. 2. You can't. 3. It's a postulate. | Through any two points there is exactly one line. | two / infinitely many → `postulate-count` → "Only one straight line passes through two points." |
| `pl-line-in-plane` | Advanced | choice | H and B are both in the frame plane. What can you say about line ↔HB? Options: it lies in the frame plane; it crosses the plane at one point; it may leave the plane. | lies in the plane | — | 1. Both points are in 𝒫. 2. A plane is flat. 3. The postulate: the whole line lies in it. | If two points lie in a plane, the line through them lies in that plane. | one point / may leave → `line-in-plane` → "A flat plane containing two points contains the whole line through them." |
| `kc-pl-1` | Beginner | tick all | Which are names for the ground line? Options: ↔PQ; ↔QS; ↔PS; segment PQ; ↔RF. | ↔PQ · ↔QS · ↔PS | the exact set | 1. Which points are on the ground line? 2. P, Q, S. 3. Any two of them name it. | Any two points of a line name it. Segment PQ is only part of it, and ↔RF is the axle line. | includes segment PQ → `segment-line` → "That's the part from P to Q." · includes ↔RF → `collinear-plane` → "R and F are on the axle line." · missing one → `missed-one` → "Any two of P, Q, S work." |
| `kc-pl-2` | Advanced | choice | How many planes contain R, B and F? Options: infinitely many; exactly one; none. | infinitely many | — | 1. Are they collinear? 2. Yes, on the axle line. 3. A plane can turn around a line like a page around its spine. | R, B and F are collinear, so infinitely many planes contain them. It takes three non-collinear points to fix one plane. | exactly one → `collinear-plane` → "Only three points *not* on one line fix a plane." · none → `collinear-plane` → "The frame plane is one of them." |
| `kc-pl-3` | Intermediate | choice | The seat line and the axle line are in the frame plane and aren't parallel. Where do they meet? Options: in exactly one point; in no point; in a line. | exactly one point | — | 1. Two lines in one plane. 2. Not parallel. 3. They cross once. | Two non-parallel lines in a plane meet in exactly one point (here B). | no point → `intersection-dim` → "Only parallel lines in a plane never meet." · a line → `intersection-dim` → "Different lines share at most one point." |

### Lesson 2: The Geometry Chart

| ID | Level | Type | Prompt | Answer | Accepted forms | Hints (1 → 3) | Solution | Traps |
|---|---|---|---|---|---|---|---|---|
| `sa-wheelbase` | Beginner | number (mm) | R, B, F are collinear, B between. RB = 440 mm, BF = 800 mm. What's the wheelbase RF? | 1240 | 1240 mm | 1. B is between R and F. 2. The parts add to the whole. 3. 440 + 800. | RF = RB + BF = 440 + 800 = 1240 mm. | 360 → `segment-subtract` → "B is between R and F, so add the parts." · 440 → `segment-part` → "That's RB. The wheelbase is the whole RF." |
| `sa-front-centre` | Beginner | number (mm) | RF = 1240 mm and RB = 440 mm. Find the front-centre BF. | 800 | 800 mm | 1. RB + BF = RF. 2. BF = RF − RB. 3. 1240 − 440. | BF = 1240 − 440 = 800 mm. | 1680 → `segment-add-wrong` → "You know the whole; subtract the part." |
| `sa-trail` | Intermediate | number (mm) | The contacts P and Q are directly below the axles, so PQ = 1240 mm. The steering axis meets the ground at S, ahead of Q, with PS = 1340 mm. Find the ground trail QS. | 100 | 100 mm | 1. P, Q, S are on the ground line, Q between. 2. PQ + QS = PS. 3. 1340 − 1240. | QS = PS − PQ = 1340 − 1240 = 100 mm. | 2580 → `segment-add-wrong` → "PS is the whole; subtract PQ." · 1340 → `segment-part` → "That's PS. Trail is the part from Q to S." |
| `sa-algebra` | Advanced | fields: x, RB | On a draft, RB = (x + 240) mm and BF = 4x mm, and RF = 1240 mm. Find x and RB. | x = 200, RB = 440 | — | 1. RB + BF = RF. 2. (x + 240) + 4x = 1240. 3. 5x = 1000. | 5x + 240 = 1240, 5x = 1000, x = 200; RB = 200 + 240 = 440 mm (and BF = 800). | x = 248 → `const-dropped` → "Don't forget the + 240." · x = 296 → `sign-error` → "Subtract 240 from both sides." · RB = 200 → `x-not-length` → "x is 200; RB is x + 240." |
| `sa-percent` | Advanced | number (%) | What percent of the wheelbase (1240 mm) is the rear-centre (440 mm)? Nearest tenth. | 35.5 | 35.48, 1100/31 | 1. Part ÷ whole. 2. 440 ÷ 1240. 3. × 100. | 440 ÷ 1240 × 100 ≈ 35.5%. BikeRadar says about 35% is typical (F5). | 55 → `wrong-whole` → "Divide by the wheelbase, 1240, not the front-centre." |
| `sa-measure-head` | Beginner | number (°) | Use the protractor to measure the head angle ∠PSH. | 65 | 64 to 66 (a measurement) | 1. Centre on S. 2. 0 along ray SP. 3. Read where ray SH crosses. | ∠PSH = 65°. | 115 → `protractor-scale` → "That's the other scale. Use the one starting at 0 on ray SP." |
| `sa-classify` | Beginner | choice | Classify ∠PSH (65°). Options: acute; right; obtuse. | acute | — | 1. Compare with 90°. 2. 65 < 90. 3. Less than 90 is acute. | 65° is less than 90°: acute. | right / obtuse → `classify-wrong` → "Acute < 90°, right = 90°, obtuse between 90° and 180°." |
| `sa-classify-2` | Intermediate | choice | Classify ∠RBF, from the rear axle through the bottom bracket to the front axle. Options: straight; obtuse; right. | straight | — | 1. Are R, B, F collinear? 2. Yes, with B between. 3. Opposite rays make 180°. | →BR and →BF are opposite rays, so ∠RBF = 180°: straight. | obtuse → `straight-obtuse` → "Obtuse is less than 180°. Opposite rays make exactly 180°." · right → `classify-wrong` → "Right is 90°." |
| `sa-angle-add` | Intermediate | number (°) | ∠RBT = 76° (seat angle) and ∠TBK = 59°. Ray BT is inside ∠RBK. Find ∠RBK. | 135 | 135° | 1. BT is between BR and BK. 2. The parts add up. 3. 76 + 59. | ∠RBK = 76 + 59 = 135°. | 17 → `angle-subtract` → "BT is inside the angle, so add the parts." |
| `sa-angle-missing` | Intermediate | number (°) | ∠TBF = 104° and the down tube makes ∠KBF = 45°. Ray BK is inside ∠TBF. Find ∠TBK. | 59 | 59° | 1. ∠TBK + ∠KBF = ∠TBF. 2. ∠TBK = 104 − 45. 3. 59. | ∠TBK = 104 − 45 = 59°. | 149 → `angle-add-wrong` → "104° is the whole; subtract the part." |
| `sa-angle-algebra` | Advanced | fields: x, ∠TBK | ∠TBK = (4x + 7)°, ∠KBF = (3x + 6)° and ∠TBF = 104°. Find x and ∠TBK. | x = 13, ∠TBK = 59 | — | 1. The two parts add to 104. 2. 7x + 13 = 104. 3. 7x = 91. | 7x + 13 = 104, x = 13; ∠TBK = 4(13) + 7 = 59° (and ∠KBF = 45°). | x = 104/7 ≈ 14.9 → `const-dropped` → "Combine the constants: 7 + 6 = 13." · x = 117/7 ≈ 16.7 → `sign-error` → "Subtract 13 from both sides." · ∠TBK = 13 → `x-not-angle` → "x is 13; the angle is 4x + 7." |
| `kc-sa-1` | Beginner | choice | Classify ∠TBF (104°). Options: obtuse; acute; straight. | obtuse | — | 1. More or less than 90°? 2. More. 3. Less than 180° too. | 90 < 104 < 180: obtuse. | acute / straight → `classify-wrong` → "Obtuse is between 90° and 180°." |
| `kc-sa-2` | Intermediate | number (mm) | Another draft: RF = 1225 mm, RB = 435 mm. Find BF. | 790 | 790 mm | 1. RB + BF = RF. 2. Subtract. 3. 1225 − 435. | BF = 1225 − 435 = 790 mm. | 1660 → `segment-add-wrong` → "Subtract the part from the whole." |
| `kc-sa-3` | Intermediate | number (°) | ∠KBF = 45° and ∠TBK = 59°. Find ∠TBF. | 104 | 104° | 1. BK is inside ∠TBF. 2. Add. 3. 45 + 59. | ∠TBF = 45 + 59 = 104°. | 14 → `angle-subtract` → "Add the two parts." |

### Lesson 3: Slacker by Degrees

| ID | Level | Type | Prompt | Answer | Accepted forms | Hints (1 → 3) | Solution | Traps |
|---|---|---|---|---|---|---|---|---|
| `ar-supp` | Beginner | number (°) | The head angle ∠PSH is 65°. Find ∠HSG, on the other side of the steering axis along the ground. | 115 | 115° | 1. P, S, G are on one line. 2. ∠PSH and ∠HSG are a linear pair. 3. 180 − 65. | They're a linear pair: 180 − 65 = 115°. | 25 → `complement-for-supplement` → "A linear pair adds to 180°, not 90°." · 65 → `same-angle` → "These two aren't equal: together they make a straight line." |
| `ar-comp` | Beginner | number (°) | How many degrees is the steering axis from vertical? (Vertical is 90° from the ground.) | 25 | 25° | 1. Vertical and horizontal make 90°. 2. The head angle is 65° of it. 3. 90 − 65. | The two angles make a right angle: 90 − 65 = 25°. | 115 → `supplement-for-complement` → "Complementary angles add to 90°, not 180°." |
| `ar-vertical` | Beginner | number (°) | Extend the steering axis below the ground to U. Find ∠GSU. | 65 | 65° | 1. ∠GSU is opposite ∠PSH. 2. Where two lines cross, opposite angles are equal. 3. 65°. | ∠GSU and ∠PSH are vertical angles: 65°. | 115 → `vertical-supp` → "That's the angle beside it. The opposite angle is equal." |
| `ar-identify` | Intermediate | choice | ∠PSH and ∠GSU are: vertical angles; a linear pair; complementary. | vertical angles | — | 1. Do they share a ray? 2. No, they're opposite. 3. Opposite angles at a crossing are vertical. | They're opposite angles formed by two crossing lines: vertical angles. | linear pair → `vertical-for-linear` → "A linear pair shares a ray. These are opposite." · complementary → `complement-for-supplement` → "65 + 65 isn't 90." |
| `ar-seat-comp` | Intermediate | number (°) | The seat angle is 76° from horizontal. How many degrees is the seat line from the vertical stack line? | 14 | 14° | 1. Horizontal and vertical make 90°. 2. Complementary. 3. 90 − 76. | 90 − 76 = 14°. | 104 → `supplement-for-complement` → "From vertical, use 90°." |
| `ar-linear-eq` | Intermediate | fields: x, ∠PSH | ∠PSH = (3x + 5)° and ∠HSG = (5x + 15)°. Find x and ∠PSH. | x = 20, ∠PSH = 65 | — | 1. A linear pair adds to 180. 2. 8x + 20 = 180. 3. x = 20. | 8x + 20 = 180, x = 20, ∠PSH = 65° (∠HSG = 115°). | x = −5 → `vertical-for-linear` → "These aren't equal: they add to 180." · x = 8.75 → `complement-for-supplement` → "A linear pair adds to 180, not 90." · ∠PSH = 20 → `x-not-angle` → "Substitute: 3(20) + 5." |
| `ar-comp-eq` | Intermediate | fields: x, angle | The steering axis is (x + 5)° from vertical and the head angle is (3x + 5)°. They're complementary. Find x and the angle from vertical. | x = 20, 25 | — | 1. They add to 90. 2. 4x + 10 = 90. 3. x = 20. | 4x + 10 = 90, x = 20, angle = 25°. | x = 42.5 → `supplement-for-complement` → "Complementary adds to 90." · 20 → `x-not-angle` → "x + 5 = 25." |
| `ar-vert-eq` | Advanced | fields: x, ∠PSH | ∠PSH = (4x − 15)° and ∠GSU = (2x + 25)°. Find x and ∠PSH. | x = 20, ∠PSH = 65 | — | 1. Vertical angles are equal. 2. 4x − 15 = 2x + 25. 3. 2x = 40. | x = 20; ∠PSH = 4(20) − 15 = 65°. | x ≈ 28.3 → `linear-for-vertical` → "Vertical angles are equal; don't add to 180." · 20 → `x-not-angle` → "4(20) − 15." |
| `ar-slacken` | Advanced | number (°) | The designer slackens the head angle by 1.5°. What's the new ∠HSG? | 116.5 | 233/2 | 1. Slacker is a smaller head angle. 2. New head angle: 65 − 1.5 = 63.5. 3. 180 − 63.5. | New head angle 63.5°; ∠HSG = 180 − 63.5 = 116.5°. | 113.5 → `direction-slack` → "Slacker means a *smaller* head angle, so its supplement gets bigger." |
| `ar-why` | Intermediate | written (saved for the tutor) | Explain why making the head angle slacker makes ∠HSG bigger. | — | Sample: "∠PSH and ∠HSG are a linear pair, so they always add to 180°. If the head angle goes down, the other has to go up by the same amount." | 1. What do the two angles add to? 2. Does the total change? 3. If one goes down… | (sample answer) | — |
| `kc-ar-1` | Beginner | number (°) | A downhill draft's head angle is 64°. Find its supplement. | 116 | 116° | 1. Supplementary adds to 180. 2. 180 − 64. 3. 116. | 180 − 64 = 116°. | 26 → `complement-for-supplement` → "Supplementary is 180°." |
| `kc-ar-2` | Intermediate | choice | Which pair are vertical angles? Options: ∠5 and ∠8; ∠5 and ∠6; ∠5 and ∠1. | ∠5 and ∠8 | — | 1. Vertical angles are opposite at one crossing. 2. ∠5 and ∠8 are both at S. 3. Opposite corners. | ∠5 and ∠8 are opposite at S. | ∠5, ∠6 → `vertical-for-linear` → "Those share a ray: a linear pair." · ∠5, ∠1 → `pair-name` → "Those are at different crossings: corresponding." |
| `kc-ar-3` | Advanced | fields: x, seat angle | The seat line is (x − 1)° from vertical and the seat angle is (4x + 1)°. Find x and the seat angle. | x = 18, 73 | — | 1. Complementary. 2. 5x = 90. 3. x = 18. | 5x = 90, x = 18, seat angle = 73° (and 17° from vertical). | x = 36 → `supplement-for-complement` → "Complementary adds to 90." |

### Lesson 4: Parallel Lines, One Steering Axis

| ID | Level | Type | Prompt | Answer | Accepted forms | Hints (1 → 3) | Solution | Traps |
|---|---|---|---|---|---|---|---|---|
| `pp-name-pair` | Beginner | choice | ∠4 and ∠5: what kind of pair? Options: alternate interior; corresponding; same-side interior. | alternate interior | — | 1. Are they between the lines? 2. Yes, both. 3. On opposite sides of the steering axis. | Between r and g, opposite sides of s: alternate interior. | corresponding → `pair-name` → "Corresponding angles are in the same position at each crossing." · same-side → `pair-name` → "They're on opposite sides of the transversal." |
| `pp-corresponding` | Beginner | number (°) | r ∥ g and ∠5 = 65°. Find ∠1. | 65 | 65° | 1. ∠1 and ∠5 are in the same position. 2. Corresponding. 3. Parallel lines: equal. | Corresponding angles with parallel lines are equal: 65°. | 115 → `pair-supp-wrong` → "Corresponding angles are equal, not supplementary." |
| `pp-alt-int` | Intermediate | number (°) | r ∥ g and ∠5 = 65°. Find ∠4. | 65 | 65° | 1. Name the pair. 2. Alternate interior. 3. Equal. | Alternate interior angles are equal: 65°. | 115 → `pair-supp-wrong` → "Alternate interior angles are equal." |
| `pp-same-side` | Intermediate | number (°) | r ∥ g and ∠5 = 65°. Find ∠3. | 115 | 115° | 1. ∠3 and ∠5 are same-side interior. 2. They add to 180. 3. 180 − 65. | Same-side interior angles are supplementary: 115°. | 65 → `same-side-congruent` → "Same-side interior angles add to 180°; they aren't equal." |
| `pp-congruent` | Intermediate | tick all | r ∥ g. Which pairs are equal? Options: ∠1 and ∠5; ∠4 and ∠5; ∠3 and ∠6; ∠2 and ∠7; ∠3 and ∠5. | (1, 5) · (4, 5) · (3, 6) · (2, 7) | the exact set | 1. Name each pair. 2. Corresponding, alternate interior and alternate exterior are equal. 3. Same-side interior aren't. | All but (3, 5), which is same-side interior (65 + 115 = 180). | includes (3, 5) → `same-side-congruent` → "∠3 is 115° and ∠5 is 65°." · missing one → `missed-one` → "Check every pair." |
| `pp-seat-alt` | Intermediate | number (°) | The seat line crosses the axle line at B and the reach line at Z. ∠RBT = 76°. Find the angle at Z between the reach line (toward the front) and the seat line (down toward B). | 76 | 76° | 1. The seat line is a transversal of ℓ and r. 2. The two angles are alternate interior. 3. Equal. | Alternate interior angles with ℓ ∥ r: 76°. | 104 → `pair-supp-wrong` → "Alternate interior angles are equal." |
| `pp-prove` | Intermediate | choice | The software measures ∠4 = 65° and ∠5 = 65°. Which reason shows r ∥ g? Options: alternate interior angles are equal, so the lines are parallel; vertical angles are equal; same-side interior angles are equal, so the lines are parallel. | alternate interior | — | 1. Name the pair ∠4, ∠5. 2. Alternate interior. 3. The converse: equal alternate interior angles → parallel. | ∠4 and ∠5 are alternate interior and equal, so r ∥ g. | vertical → `reason-wrong` → "∠4 and ∠5 are at different crossings." · same-side → `same-side-congruent` → "Same-side interior angles would need to add to 180°." |
| `pp-not-parallel` | Advanced | choice | An intern's draft shows ∠1 = 65° and ∠5 = 64°. Is the draft's reach line parallel to the ground? Options: no; yes, close enough; can't tell. | no | — | 1. ∠1 and ∠5 are corresponding. 2. For parallel lines they're equal. 3. Are they? | Corresponding angles differ (65 ≠ 64), so the lines aren't parallel: they meet somewhere. | close enough → `close-enough` → "Parallel needs exactly equal angles. 1° off, the lines meet." · can't tell → `reason-wrong` → "Corresponding angles decide it." |
| `pp-converse-eq` | Advanced | number | ∠5 = 65° and ∠3 = (3x + 25)°. What x makes r ∥ g? | 30 | — | 1. ∠3 and ∠5 are same-side interior. 2. Parallel needs them to add to 180. 3. 3x + 90 = 180. | 3x + 25 + 65 = 180, 3x = 90, x = 30 (∠3 = 115°). | 40/3 ≈ 13.3 → `same-side-congruent` → "Same-side interior angles add to 180°; don't set them equal." |
| `pp-perp` | Beginner | number (°) | Stack is vertical; reach is horizontal (F3). Find ∠BVH. | 90 | 90° | 1. Vertical meets horizontal. 2. Perpendicular. 3. A right angle. | Perpendicular lines meet at 90°. | 65 → `perp-guess` → "That's the head angle. Stack and reach are perpendicular." |
| `pp-perp-transfer` | Intermediate | choice | Stack ⊥ reach line r, and r ∥ axle line ℓ. So the stack line and ℓ: are perpendicular; are parallel; meet at 76°. | perpendicular | — | 1. r and ℓ are parallel. 2. The stack line is a transversal. 3. Corresponding angles: 90° too. | A line perpendicular to one of two parallel lines is perpendicular to the other. | parallel → `perp-parallel-swap` → "It crosses ℓ; it can't be parallel to it." · 76° → `perp-guess` → "76° is the seat angle." |
| `pp-perp-distance` | Advanced | choice | The distance between two parallel lines is measured along a perpendicular. Which segment is the distance between the axle line and the reach line? Options: BV (the stack); BH; BK (the down tube). | BV | — | 1. Which one is perpendicular to both? 2. The vertical one. 3. The stack. | BV ⊥ ℓ and BV ⊥ r, so its length is the distance between them. | BH → `perp-shortest` → "BH is slanted, so it's longer than the distance." · BK → `perp-shortest` → "The down tube is slanted." |
| `kc-pp-1` | Beginner | number (°) | r ∥ g and ∠1 = 65°. Find ∠8. | 65 | 65° | 1. ∠1 and ∠8 are outside the lines, opposite sides. 2. Alternate exterior. 3. Equal. | Alternate exterior angles are equal: 65°. | 115 → `pair-supp-wrong` → "Alternate exterior angles are equal." |
| `kc-pp-2` | Intermediate | choice | Which fact lets the chart measure the head angle at the ground *or* at the top of the head tube? Options: corresponding angles are equal when lines are parallel; same-side interior angles are equal; vertical angles are equal. | corresponding | — | 1. The two places are on different parallel lines. 2. Same position at each crossing. 3. Corresponding. | ∠1 = ∠5 because r ∥ g and they're corresponding. | same-side → `same-side-congruent` → "Same-side interior angles add to 180°." · vertical → `reason-wrong` → "Vertical angles are at one crossing." |
| `kc-pp-3` | Intermediate | number (°) | On a draft with head angle 64° (∠5 = 64°) and r ∥ g, find ∠3. | 116 | 116° | 1. Same-side interior. 2. Add to 180. 3. 180 − 64. | 116°. | 64 → `same-side-congruent` → "Same-side interior angles add to 180°." |

### Final certification (12 items; four rounds, same items with new numbers; A10 has every round's values)

| ID | Topic | Skill | Level | Type | Prompt (round values in braces) | Answer | Traps |
|---|---|---|---|---|---|---|---|
| `f-name` | 1 | `name-figures` | Beginner | choice | Name the figure: {a part that stops at both ends / the axle line / a direction from B through F / the ground line through Q and S}. | {segment / line / ray / line} | the other two kinds → `segment-line`, `ray-line` |
| `f-intersect` | 1 | `intersections` | Intermediate | choice | Where do {the frame and ground planes / the steering axis and ground line / the rear axle and the frame plane / the axle line and ground line} meet? | {a line / one point / one point / no point} | the other options → `intersection-dim` |
| `f-postulate` | 1 | `postulates` | Intermediate | choice | {Through R and F, how many lines? / Through R, B, H, how many planes? / Through collinear R, B, F, how many planes? / H and B are in 𝒫: what about ↔HB?} | {exactly one line / exactly one plane / infinitely many planes / the whole line lies in 𝒫} | the others → `postulate-count`, `collinear-plane`, `line-in-plane` |
| `f-segment` | 2 | `segment-addition` | Intermediate | number | {RB + BF = ? / RF − RB = ? / PS − PQ = ? / RF − BF = ?} with the round's lengths. | {RF / BF / trail / RB} | add ↔ subtract → `segment-subtract` / `segment-add-wrong`; the whole → `segment-part` |
| `f-classify` | 2 | `measure-angles` | Beginner | choice | Classify {∠HSG / ∠BVH / ∠PSH / ∠RBF}. | {obtuse / right / acute / straight} | the other kinds → `classify-wrong` |
| `f-angle-add` | 2 | `angle-addition` | Intermediate | number | ∠TBF = {180 − seat}°, ∠KBF = {down}°. Find ∠TBK. | {180 − seat − down} | the sum → `angle-add-wrong` |
| `f-supp` | 3 | `complementary-supplementary` | Beginner | number | Head angle {h}°. Find ∠HSG. | {180 − h} | 90 − h → `complement-for-supplement` |
| `f-vertical` | 3 | `vertical-angles` | Beginner | number | Head angle {h}°. Find ∠GSU. | {h} | 180 − h → `vertical-supp` |
| `f-eq` | 3 | `solve-angle-equations` | Intermediate | number | ∠PSH = ({p}x + {c₁})°, ∠HSG = ({q}x + {c₂})°. Find x. | {x} | set equal → `vertical-for-linear` |
| `f-transversal` | 4 | `transversal-angles` | Intermediate | number | r ∥ g, ∠5 = {h}°. Find ∠{n}. | {h or 180 − h} | the other → `pair-supp-wrong` |
| `f-parallel` | 4 | `prove-parallel` | Advanced | number | ∠5 = {h}°, ∠3 = ({k}x + {c})°. What x makes r ∥ g? | {x} | set equal → `same-side-congruent` |
| `f-perp` | 4 | `perpendicular` | Intermediate | number | Seat angle {s}°. The stack is perpendicular to the axle line. Angle between the seat line and the stack? | {90 − s} | 180 − s → `supplement-for-complement` |

Each final item has three hints and a solution built the same way as its lesson counterpart, with the round's numbers.

## A8. Misconceptions

| Code | Misconception | Where it shows up | Feedback that fixes it |
|---|---|---|---|
| `segment-line` | Confuses a segment (two ends) with a line (none) | L1, final | "A segment stops at both ends; a line goes on forever both ways." |
| `ray-line` | Confuses a ray with a line or segment | L1, final | "A ray has one endpoint and goes on forever one way." |
| `ray-order` | Names a ray from the wrong end | L1 | "Name a ray from its endpoint first." |
| `collinear-plane` | Thinks collinear points fix a plane, or misjudges which points are collinear | L1, final | "Three points fix one plane only if they're not on one line." |
| `intersection-dim` | Gets the kind of intersection wrong (point, line, none) | L1, final | "Two lines meet in a point; two planes in a line; parallel lines never meet." |
| `postulate-count` | Thinks more than one line passes through two points | L1, final | "Exactly one line passes through two points." |
| `line-in-plane` | Thinks a line through two points of a plane can leave it | L1, final | "If two points are in a plane, the whole line through them is too." |
| `missed-one` | Ticks some but not all correct options | L1, L4 | "Check every option." |
| `segment-subtract` | Subtracts when the parts should be added | L2, final | "The point is between: add the parts." |
| `segment-add-wrong` | Adds the whole and a part to find the other part | L2, final | "You know the whole: subtract the part." |
| `segment-part` | Gives a part (or the whole) instead of what was asked | L2, final | "Check which segment the question asks for." |
| `const-dropped` | Leaves out a constant when combining | L2 | "Collect every constant term." |
| `sign-error` | Adds instead of subtracting when isolating x | L2 | "Undo + 240 by subtracting 240." |
| `x-not-length` | Gives x instead of the length | L2 | "Substitute x back into the expression." |
| `x-not-angle` | Gives x instead of the angle | L2, L3 | "Substitute x back into the expression." |
| `wrong-whole` | Divides by the wrong whole for a percent | L2 | "Percent of the wheelbase: divide by the wheelbase." |
| `protractor-scale` | Reads the protractor's other scale | L2 | "Use the scale that starts at 0 on your first ray." |
| `classify-wrong` | Misclassifies an angle | L2, final | "Acute < 90°, right = 90°, obtuse between, straight = 180°." |
| `straight-obtuse` | Calls a straight angle obtuse | L2 | "Opposite rays make exactly 180°: straight." |
| `angle-subtract` | Subtracts when the parts should be added | L2 | "The ray is inside the angle: add." |
| `angle-add-wrong` | Adds the whole and a part | L2, final | "You know the whole: subtract the part." |
| `complement-for-supplement` | Uses 90 for a linear pair or supplement | L3, final | "Supplementary angles add to 180°." |
| `supplement-for-complement` | Uses 180 for complementary angles | L3, final | "Complementary angles add to 90°." |
| `same-angle` | Thinks a linear pair is equal | L3 | "A linear pair makes a straight line: 180° together." |
| `vertical-supp` | Thinks vertical angles add to 180 | L3, final | "Vertical angles are equal." |
| `vertical-for-linear` | Sets a linear pair equal (or calls it vertical) | L3, final | "A linear pair shares a ray and adds to 180°." |
| `linear-for-vertical` | Adds vertical angles to 180 | L3 | "Vertical angles are equal: set them equal." |
| `direction-slack` | Thinks slacker means a bigger head angle | L3 | "Slacker is a smaller head angle." |
| `pair-name` | Names a transversal pair wrongly | L3, L4 | "Same position at each crossing: corresponding. Between the lines, opposite sides: alternate interior." |
| `pair-supp-wrong` | Gives the supplement when the pair is equal | L4, final | "Corresponding and alternate angles are equal when the lines are parallel." |
| `same-side-congruent` | Thinks same-side interior angles are equal | L4, final | "Same-side interior angles add to 180°." |
| `reason-wrong` | Picks a reason that doesn't apply | L4 | "Name the pair first, then pick the theorem." |
| `close-enough` | Treats nearly equal angles as parallel | L4 | "Parallel needs exactly equal angles." |
| `perp-guess` | Uses another angle of the drawing for a right angle | L4 | "Perpendicular means exactly 90°." |
| `perp-parallel-swap` | Thinks perpendicular to one parallel line means parallel to the other | L4 | "Perpendicular to one, perpendicular to both." |
| `perp-shortest` | Picks a slanted segment as the distance | L4 | "The distance is along the perpendicular: the shortest path." |

## A9. Assessment and mastery

- **Final certification:** 12 questions, 3 per lesson (topic), one per skill, as listed in A7. Four rounds, A to D, each a different fictional draft (P2–P5) with new head and seat angles, segment lengths, a different figure to name and intersection and postulate, a different angle to classify, new equation coefficients and a different transversal angle. A student who fails a round gets the next. **Pass: 10 of 12** right on the first try without the solution shown. Every round's chart numbers stay inside the brief's ranges: head 63–66° (F2), seat 74–77° (F4), rear-centre 430–450 mm, front-centre 780–820 mm, wheelbase under 1,300 mm (F6), trail 92–106 mm (F7).
- **Mastery:**
  - a lesson is complete when every guided, check and practice question in it is answered (badge)
  - the unit is complete when all four badges are earned and the final is passed (**Frame Drafter Certified**)
  - like every Mathlete lab, it shows practice, first tries, hints and slips, and makes no mastery claim
- **The artifact: the P1 geometry chart sheet.** One printable page built from the student's saved work, with no recalculation:
  - the side-view drawing with the figures they named
  - the chart: head angle, seat angle, rear-centre, front-centre, the wheelbase and trail they computed, reach, and stack (drawn, no value)
  - the angles they found around the steering axis (∠1–∠8) and at the bottom bracket
  - their parallel-lines reason from `pp-prove`
  - their written explanation from `ar-why`
  
  It carries disclaimers 1 to 4.

## A10. Answer keys (verified)

Every value below was computed with the lesson kit's exact fractions (`learning-lab/lesson-kit/frac.js`) by the script in A10.1, run on 2026-12-02:

```
node drawing-board-keys.mjs "$PWD"      # run from the repository root; exit 0
Checks: all passed (every transversal pair and linear pair; the angles at B sum to 180;
every equation lands on the model's angles with a whole-number x; no trap equals its answer;
every choice item has exactly one right option; the tick-all sets; every final round inside
the brief's ranges; 7,920 practice combinations clean)
```

**The model (P1):** RF = 1240, PS = 1340, RB ÷ RF = 1100/31 % ≈ 35.48% → 35.5; ∠1–∠8 = 65, 115, 115, 65, 65, 115, 115, 65; ∠HSG = 115; from vertical 25; ∠TBF = 104; ∠TBK = 59; ∠RBK = 135; seat from vertical 14.

**Lesson answers and traps:**

| Item | Answer | Traps (value) |
|---|---|---|
| `sa-wheelbase` | 1240 | 360, 440 |
| `sa-front-centre` | 800 | 1680 |
| `sa-trail` | 100 | 2580, 1340 |
| `sa-algebra` | x = 200, RB = 440 | x: 248, 296; RB: 200 |
| `sa-percent` | 35.5 (1100/31 ≈ 35.48) | 55 |
| `sa-measure-head` | 65 | 115 |
| `sa-angle-add` | 135 | 17 |
| `sa-angle-missing` | 59 | 149 |
| `sa-angle-algebra` | x = 13, ∠TBK = 59 | x: 104/7 ≈ 14.86, 117/7 ≈ 16.71; ∠: 13 |
| `kc-sa-2` / `kc-sa-3` | 790 / 104 | 1660 / 14 |
| `ar-supp` | 115 | 25, 65 |
| `ar-comp` | 25 | 115 |
| `ar-vertical` | 65 | 115 |
| `ar-seat-comp` | 14 | 104 |
| `ar-linear-eq` | x = 20, 65 | x: −5, 35/4 = 8.75; ∠: 20 |
| `ar-comp-eq` | x = 20, 25 | x: 85/2 = 42.5; ∠: 20 |
| `ar-vert-eq` | x = 20, 65 | x: 85/3 ≈ 28.33; ∠: 20 |
| `ar-slacken` | 233/2 = 116.5 | 227/2 = 113.5 |
| `kc-ar-1` | 116 | 26 |
| `kc-ar-3` | x = 18, 73 (and 17) | x: 36 |
| `pp-corresponding` / `pp-alt-int` | 65 / 65 | 115 / 115 |
| `pp-same-side` | 115 | 65 |
| `pp-seat-alt` | 76 | 104 |
| `pp-perp` | 90 | 65 |
| `pp-converse-eq` | 30 | 40/3 ≈ 13.33 |
| `kc-pp-1` / `kc-pp-3` | 65 / 116 | 115 / 64 |
| `pl-collinear` | {R,B,F}, {P,Q,S}, {H,K,S} | — |
| `kc-pl-1` | ↔PQ, ↔QS, ↔PS | — |
| `pp-congruent` | (1,5), (4,5), (3,6), (2,7) | — |

**Final rounds** (12 items each; pass 10 of 12 first try):

| Item | A (P2) | B (P3) | C (P4) | D (P5) |
|---|---|---|---|---|
| Chart | head 66, seat 77, RB 435, BF 795, RF 1230, trail 95, PS 1325, down 44 | head 63, seat 77, RB 445, BF 820, RF 1265, trail 104, PS 1369, down 46 | head 64, seat 75, RB 430, BF 790, RF 1220, trail 98, PS 1318, down 45 | head 65, seat 74, RB 450, BF 810, RF 1260, trail 92, PS 1352, down 47 |
| `f-name` | segment | line | ray | line |
| `f-intersect` | a line (planes) | one point (axis, ground) | one point (rear axle, 𝒫) | no point (ℓ, g) |
| `f-postulate` | exactly one line | exactly one plane | infinitely many planes | the whole line lies in 𝒫 |
| `f-segment` | RF = 1230 (trap 360) | BF = 820 (trap 1710) | trail = 98 (trap 1318) | RB = 450 (trap 2070) |
| `f-classify` | ∠HSG 114°: obtuse | ∠BVH 90°: right | ∠PSH 64°: acute | ∠RBF 180°: straight |
| `f-angle-add` | 59 (trap 147) | 57 (trap 149) | 60 (trap 150) | 59 (trap 153) |
| `f-supp` | 114 (trap 24) | 117 (trap 27) | 116 (trap 26) | 115 (trap 25) |
| `f-vertical` | 66 (trap 114) | 63 (trap 117) | 64 (trap 116) | 65 (trap 115) |
| `f-eq` | (3x + 6), (5x + 14): x = 20 (trap −4) | (3x + 6), (5x + 22): x = 19 (trap −8) | (3x + 10), (5x + 26): x = 18 (trap −8) | (3x + 2), (5x + 10): x = 21 (trap −4) |
| `f-transversal` | ∠1 = 66 (trap 114) | ∠3 = 117 (trap 63) | ∠4 = 64 (trap 116) | ∠2 = 115 (trap 65) |
| `f-parallel` | ∠3 = 3x + 24: x = 30 (trap 14) | 4x + 17: x = 25 (trap 11.5) | 2x + 36: x = 40 (trap 14) | 5x − 10: x = 25 (trap 15) |
| `f-perp` | 13 (trap 103) | 13 (trap 103) | 15 (trap 105) | 16 (trap 106) |

**Corrections to the research numbers:** none. The brief's proposed numbers (head 65°, seat 76°, rear-centre 440 mm, front-centre 800 mm, wheelbase 1240 mm, reach 480 mm, trail 100 mm, 35.5%) are used as given. The brief's example equations, (3x + 5)° and (2x + 15)° as a linear pair, gave x = 32 and angles 101° and 79°, which aren't the model's angles; they were replaced by (3x + 5)° and (5x + 15)°, which give x = 20 and 65° and 115°.

### A10.1 The script

`drawing-board-keys.mjs`, run from the repository root with `node drawing-board-keys.mjs "$PWD"`:

```js
// Answer keys for the Drawing Board spec (geometry-u1-foundations-of-geometry).
// Run from the repository root: node drawing-board-keys.mjs "$PWD"
// Every number in spec A5, A7, A9 and A10 is computed here with the kit's exact fractions.
const root = process.argv[2] || process.cwd();
const { Frac } = await import(root + '/learning-lab/lesson-kit/frac.js');
const q = x => Frac.of(x);
let fails = 0;
const ok = (c, m) => { if (!c) { fails++; console.log('FAIL', m); } };
const show = v => (v instanceof Frac ? v.toString() : String(v));

// ---- The model: Prototype P1 (fictional) ------------------------------------
const P1 = { head: 65, seat: 76, rc: 440, fc: 800, trail: 100, down: 45, reach: 480 };
function derive(b) {
  const wb = b.rc + b.fc;
  const a = {
    wheelbase: wb,                       // RF = RB + BF (segment addition, A2)
    groundPS: wb + b.trail,              // PS = PQ + QS, PQ = RF (A3)
    rcPercent: q(b.rc).div(wb).mul(100), // rear-centre as % of wheelbase
    headSupp: 180 - b.head,              // ∠HSG, linear pair with ∠PSH
    headComp: 90 - b.head,               // steering axis from vertical
    seatFront: 180 - b.seat,             // ∠TBF
    seatComp: 90 - b.seat,               // seat tube from vertical (stack line)
    seatDown: 180 - b.seat - b.down,     // ∠TBK (angle addition)
    rbk: b.seat + (180 - b.seat - b.down), // ∠RBK = ∠RBT + ∠TBK
  };
  // Eight angles where the steering axis crosses the reach line r (at H: 1-4) and the ground g (at S: 5-8).
  // 1 above-rear, 2 above-front, 3 below-rear, 4 below-front; same at S. Head angle = ∠5.
  const h = b.head, H = 180 - h;
  a.ang = { 1: h, 2: H, 3: H, 4: h, 5: h, 6: H, 7: H, 8: h };
  return a;
}
const M = derive(P1);
console.log('P1', P1, { wb: M.wheelbase, PS: M.groundPS, pct: M.rcPercent.toString(), pctDec: (+M.rcPercent).toFixed(2) });
console.log('P1 angles', M.ang, 'supp', M.headSupp, 'comp', M.headComp, 'TBF', M.seatFront, 'TBK', M.seatDown, 'RBK', M.rbk, 'seat from vertical', M.seatComp);

// Angle pair names and the "congruent if parallel" rule
const PAIRS = {
  corresponding: [[1, 5], [2, 6], [3, 7], [4, 8]],
  'alternate interior': [[3, 6], [4, 5]],
  'alternate exterior': [[1, 8], [2, 7]],
  'same-side interior': [[3, 5], [4, 6]],
  vertical: [[1, 4], [2, 3], [5, 8], [6, 7]],
};
for (const [name, list] of Object.entries(PAIRS))
  for (const [i, j] of list) {
    const s = M.ang[i] + M.ang[j], eq = M.ang[i] === M.ang[j];
    if (name === 'same-side interior') ok(s === 180 && !eq, `${name} ${i},${j} supplementary`);
    else ok(eq, `${name} ${i},${j} congruent`);
  }
// Linear pairs along each line sum to 180
for (const [i, j] of [[1, 2], [3, 4], [1, 3], [2, 4], [5, 6], [7, 8], [5, 7], [6, 8]]) ok(M.ang[i] + M.ang[j] === 180, `linear pair ${i},${j}`);
// Seat tube as a transversal of the axle line and reach line: ∠RBT and the angle at Z (alternate interior)
ok(P1.seat === 76, 'seat alt interior at Z = 76');
// Angle addition at B: ∠RBT + ∠TBK + ∠KBF = 180
ok(P1.seat + M.seatDown + P1.down === 180, 'angles at B sum to 180');

// ---- Linear equation solver (exact) ------------------------------------------
// solve a*x + b = c*x + d  → x
const solve = (a, b, c, d) => q(d - b).div(a - c);
const at = (a, b, x) => q(a).mul(x).add(b);

// ---- Lesson questions (numeric) ------------------------------------------------
const Q = [];
const num = (id, ans, traps = {}) => Q.push({ id, ans: q(ans), traps: Object.fromEntries(Object.entries(traps).map(([k, v]) => [k, q(v)])) });
// Lesson 2
num('sa-wheelbase', M.wheelbase, { 'segment-subtract': P1.fc - P1.rc, 'segment-part': P1.rc });
num('sa-front-centre', M.wheelbase - P1.rc, { 'segment-add-wrong': M.wheelbase + P1.rc });
num('sa-trail', M.groundPS - M.wheelbase, { 'segment-add-wrong': M.groundPS + M.wheelbase, 'segment-part': M.groundPS });
{ const x = solve(5, 240, 0, 1240); num('sa-algebra-x', x, { 'const-dropped': q(1240).div(5), 'sign-error': q(1240 + 240).div(5) }); num('sa-algebra-rb', at(1, 240, x), { 'x-not-length': x }); ok(at(1, 240, x).eq(P1.rc) && at(4, 0, x).eq(P1.fc), 'sa-algebra gives 440 and 800'); }
num('sa-percent', q(Math.round(+M.rcPercent * 10)).div(10), { 'wrong-whole': q(Math.round(P1.rc / P1.fc * 1000)).div(10) });
num('sa-measure-head', P1.head, { 'protractor-scale': 180 - P1.head });
num('sa-angle-add', M.rbk, { 'angle-subtract': M.seatDown - P1.seat < 0 ? P1.seat - M.seatDown : M.seatDown - P1.seat });
num('sa-angle-missing', M.seatFront - P1.down, { 'angle-add-wrong': M.seatFront + P1.down });
{ const x = solve(7, 13, 0, 104); num('sa-angle-algebra-x', x, { 'const-dropped': q(104).div(7), 'sign-error': q(117).div(7) }); num('sa-angle-algebra-tbk', at(4, 7, x), { 'x-not-angle': x }); ok(at(4, 7, x).eq(M.seatDown) && at(3, 6, x).eq(P1.down), 'angle algebra gives 59 and 45'); }
num('kc-sa-2', 1225 - 435, { 'segment-add-wrong': 1225 + 435 });
num('kc-sa-3', P1.down + M.seatDown, { 'angle-subtract': M.seatDown - P1.down });
// Lesson 3
num('ar-supp', M.headSupp, { 'complement-for-supplement': M.headComp, 'same-angle': P1.head });
num('ar-comp', M.headComp, { 'supplement-for-complement': M.headSupp });
num('ar-vertical', P1.head, { 'vertical-supp': M.headSupp });
{ const x = solve(8, 20, 0, 180); num('ar-linear-eq-x', x, { 'vertical-for-linear': solve(3, 5, 5, 15), 'complement-for-supplement': q(70).div(8) }); num('ar-linear-eq-angle', at(3, 5, x), { 'x-not-angle': x }); ok(at(3, 5, x).eq(65) && at(5, 15, x).eq(115), 'linear pair eq 65/115'); }
{ const x = solve(4, 10, 0, 90); num('ar-comp-eq-x', x, { 'supplement-for-complement': q(170).div(4) }); num('ar-comp-eq-angle', at(1, 5, x), { 'x-not-angle': x }); ok(at(1, 5, x).eq(25) && at(3, 5, x).eq(65), 'comp eq 25/65'); }
{ const x = solve(4, -15, 2, 25); num('ar-vert-eq-x', x, { 'linear-for-vertical': q(170).div(6) }); num('ar-vert-eq-angle', at(4, -15, x), { 'x-not-angle': x }); ok(at(2, 25, x).eq(65), 'vertical eq 65'); }
num('ar-slacken', 180 - (P1.head - 1.5), { 'direction-slack': 180 - (P1.head + 1.5) });
num('ar-seat-comp', M.seatComp, { 'supplement-for-complement': M.seatFront });
num('kc-ar-1', 180 - 64, { 'complement-for-supplement': 90 - 64 });
{ const x = solve(5, 0, 0, 90); num('kc-ar-3-x', x, { 'supplement-for-complement': 36 }); ok(at(1, -1, x).eq(17) && at(4, 1, x).eq(73), 'kc-ar-3 17/73'); }
// Lesson 4
num('pp-corresponding', M.ang[1], { 'pair-supp-wrong': M.ang[2] });
num('pp-alt-int', M.ang[4], { 'pair-supp-wrong': M.ang[3] });
num('pp-same-side', M.ang[3], { 'same-side-congruent': M.ang[5] });
num('pp-seat-alt', P1.seat, { 'pair-supp-wrong': 180 - P1.seat });
num('pp-perp', 90, { 'perp-guess': P1.head });
{ const x = solve(3, 25 + 65, 0, 180); num('pp-converse-eq', x, { 'same-side-congruent': q(65 - 25).div(3) }); ok(at(3, 25, x).add(65).eq(180), 'pp-converse 3x+25 + 65 = 180'); }
num('kc-pp-1', M.ang[8], { 'pair-supp-wrong': M.ang[7] });
num('kc-pp-3', 180 - 64, { 'same-side-congruent': 64 });
for (const it of Q) for (const [code, v] of Object.entries(it.traps)) ok(!v.eq(it.ans), `${it.id}: trap ${code} equals the answer`);
console.log('\nLesson answers:'); for (const it of Q) console.log(' ', it.id.padEnd(22), show(it.ans).padEnd(8), Object.entries(it.traps).map(([k, v]) => `${k}=${show(v)}${v.int ? '' : ` (≈${(+v).toFixed(2)})`}`).join('  '));

// ---- Choice / multi items: exactly one right option (or the right set) ---------
const CH = {
  'pl-line-name': ['↔RF', ['RF segment', 'ray RF']],
  'pl-segment': ['segment RB', ['line RB', 'ray RB']],
  'pl-ray': ['ray BR', ['ray RB', 'segment BR']],
  'pl-plane': ['R, B, H', ['R, B, F', 'P, Q, S']],
  'pl-intersect-planes': ['a line', ['a point', 'they do not meet']],
  'pl-intersect-lines': ['one point', ['a line', 'no point']],
  'pl-axle-plane': ['one point', ['a line', 'no point']],
  'pl-two-points': ['exactly one', ['two', 'infinitely many']],
  'pl-line-in-plane': ['lies in the plane', ['crosses at one point', 'may leave the plane']],
  'kc-pl-2': ['infinitely many', ['exactly one', 'none']],
  'kc-pl-3': ['exactly one point', ['no point', 'a line']],
  'sa-classify': ['acute', ['right', 'obtuse']],
  'sa-classify-2': ['straight', ['obtuse', 'right']],
  'kc-sa-1': ['obtuse', ['acute', 'straight']],
  'ar-identify': ['vertical angles', ['a linear pair', 'complementary']],
  'kc-ar-2': ['∠5 and ∠8', ['∠5 and ∠6', '∠5 and ∠1']],
  'pp-name-pair': ['alternate interior', ['corresponding', 'same-side interior']],
  'pp-prove': ['alternate interior congruent', ['vertical congruent', 'same-side interior congruent']],
  'pp-not-parallel': ['no', ['yes, close enough', "can't tell"]],
  'pp-perp-transfer': ['perpendicular', ['parallel', 'meet at 76°']],
  'pp-perp-distance': ['BV', ['BH', 'BK']],
  'kc-pp-2': ['corresponding congruent', ['same-side congruent', 'vertical congruent']],
};
for (const [id, [right, wrong]] of Object.entries(CH)) ok(!wrong.includes(right) && new Set(wrong).size === wrong.length, `${id} one right option`);
// Multi: collinear sets (R, B, F on the axle line; P, Q, S on the ground; H, K, S on the steering axis)
const LINES = { axle: ['R', 'B', 'F'], ground: ['P', 'Q', 'S', 'G'], steer: ['H', 'K', 'S', 'U'], seat: ['B', 'T', 'Z'], stack: ['B', 'V'], reach: ['V', 'H', 'Z', 'N'] };
const collinear = set => Object.values(LINES).some(L => set.every(p => L.includes(p)));
const opts = [['R', 'B', 'F'], ['P', 'Q', 'S'], ['R', 'B', 'H'], ['H', 'K', 'S']];
const right = opts.filter(collinear).map(s => s.join(''));
console.log('\npl-collinear right set:', right);
ok(right.join() === 'RBF,PQS,HKS', 'pl-collinear set');
// kc-pl-1: names of the ground line (any two of its points)
const names = [['P', 'Q', 'line'], ['Q', 'S', 'line'], ['P', 'S', 'line'], ['P', 'Q', 'segment'], ['R', 'F', 'line']];
const kc1 = names.filter(([a, b, t]) => t === 'line' && LINES.ground.includes(a) && LINES.ground.includes(b)).map(x => x.slice(0, 2).join(''));
console.log('kc-pl-1 right set:', kc1); ok(kc1.join() === 'PQ,QS,PS', 'kc-pl-1 set');
// pp-congruent multi: which pairs are congruent?
const cand = [[1, 5], [4, 5], [3, 6], [3, 5], [2, 7]];
const cong = cand.filter(([i, j]) => M.ang[i] === M.ang[j]).map(p => p.join('&'));
console.log('pp-congruent right set:', cong); ok(cong.join() === '1&5,4&5,3&6,2&7', 'pp-congruent set');
// pp-not-parallel: corresponding 65 vs 64 → not parallel
ok(65 !== 64, 'pp-not-parallel');

// ---- Final rounds -------------------------------------------------------------
const ROUNDS = {
  A: { bike: 'P2', head: 66, seat: 77, rc: 435, fc: 795, trail: 95, down: 44, eq: [3, 6, 5, 14], par: [3, 24], ask: 'sum', name: 'segment', inter: 'planes', post: 'two-points', cls: 'HSG', trans: 1 },
  B: { bike: 'P3', head: 63, seat: 77, rc: 445, fc: 820, trail: 104, down: 46, eq: [3, 6, 5, 22], par: [4, 17], ask: 'part-fc', name: 'line', inter: 'axis-ground', post: 'three-points', cls: 'BVH', trans: 3 },
  C: { bike: 'P4', head: 64, seat: 75, rc: 430, fc: 790, trail: 98, down: 45, eq: [3, 10, 5, 26], par: [2, 36], ask: 'trail', name: 'ray', inter: 'axle-plane', post: 'collinear', cls: 'PSH', trans: 4 },
  D: { bike: 'P5', head: 65, seat: 74, rc: 450, fc: 810, trail: 92, down: 47, eq: [3, 2, 5, 10], par: [5, -10], ask: 'part-rc', name: 'line', inter: 'parallel-lines', post: 'line-in-plane', cls: 'RBF', trans: 2 },
};
const RANGE = { head: [63, 66], seat: [74, 77], rc: [430, 450], fc: [780, 820], wb: [1200, 1299], trail: [92, 106] };
const CLS = { HSG: b => 180 - b.head, BVH: () => 90, PSH: b => b.head, RBF: () => 180 };
const kind = a => a < 90 ? 'acute' : a === 90 ? 'right' : a < 180 ? 'obtuse' : 'straight';
const INTER = { planes: 'a line', 'axis-ground': 'one point', 'axle-plane': 'one point', 'parallel-lines': 'no point' };
const POST = { 'two-points': 'exactly one line', 'three-points': 'exactly one plane', collinear: 'infinitely many planes', 'line-in-plane': 'the whole line lies in the plane' };
console.log('\nFinal rounds (12 items each; pass 10 of 12 first try):');
for (const [r, b] of Object.entries(ROUNDS)) {
  const d = derive(b);
  const inR = (k, v) => ok(v >= RANGE[k][0] && v <= RANGE[k][1], `round ${r} ${k}=${v} outside ${RANGE[k]}`);
  inR('head', b.head); inR('seat', b.seat); inR('rc', b.rc); inR('fc', b.fc); inR('wb', d.wheelbase); inR('trail', b.trail);
  const seg = { sum: [d.wheelbase, { 'segment-subtract': b.fc - b.rc }], 'part-fc': [b.fc, { 'segment-add-wrong': d.wheelbase + b.rc }], trail: [b.trail, { 'segment-part': d.groundPS }], 'part-rc': [b.rc, { 'segment-add-wrong': d.wheelbase + b.fc }] }[b.ask];
  const cls = CLS[b.cls](b);
  const [p, c1, s, c2] = b.eq;
  const x = solve(p + s, c1 + c2, 0, 180);
  ok(x.int && at(p, c1, x).eq(b.head) && at(s, c2, x).eq(180 - b.head), `round ${r} f-eq clean`);
  const tbk = d.seatDown;
  const transAns = d.ang[b.trans];
  const [k, c] = b.par;
  const xp = solve(k, c + b.head, 0, 180);
  ok(xp.int && at(k, c, xp).add(b.head).eq(180), `round ${r} f-parallel clean`);
  const items = {
    'f-name': [b.name], 'f-intersect': [INTER[b.inter]], 'f-postulate': [POST[b.post]],
    'f-segment': [seg[0], seg[1]], 'f-classify': [kind(cls) + ` (${cls}°)`], 'f-angle-add': [tbk, { 'angle-add-wrong': d.seatFront + b.down }],
    'f-supp': [d.headSupp, { 'complement-for-supplement': d.headComp }], 'f-vertical': [b.head, { 'vertical-supp': d.headSupp }], 'f-eq': [x, { 'vertical-for-linear': solve(p, c1, s, c2) }],
    'f-transversal': [transAns, { 'pair-supp-wrong': 180 - transAns }], 'f-parallel': [xp, { 'same-side-congruent': q(b.head - c).div(k) }], 'f-perp': [d.seatComp, { 'supplement-for-complement': d.seatFront }],
  };
  for (const [id, [a, t]] of Object.entries(items)) if (t) for (const [code, v] of Object.entries(t)) ok(!q(v).eq(q(a)), `round ${r} ${id} trap ${code}`);
  ok(Object.keys(items).length === 12, 'twelve items');
  console.log(`Round ${r} (${b.bike}): head ${b.head}, seat ${b.seat}, RB ${b.rc}, BF ${b.fc}, RF ${d.wheelbase}, trail ${b.trail}, PS ${d.groundPS}, down ${b.down}`);
  for (const [id, [a, t]] of Object.entries(items)) console.log('   ', id.padEnd(14), show(a).padEnd(26), t ? Object.entries(t).map(([kk, v]) => `${kk}=${show(q(v))}${q(v).int ? '' : ` (≈${(+q(v)).toFixed(2)})`}`).join('  ') : '');
  console.log('    f-eq angles:', `${p}x+${c1}`, `${s}x+${c2}`, 'f-parallel: ∠3 =', `${k}x${c < 0 ? '' : '+'}${c}`, '∠' + b.trans);
}
// Practice-sheet ranges: every combination stays clean (whole-number answers)
let combos = 0;
for (let h = 63; h <= 66; h++) for (let s = 74; s <= 77; s++) for (let rc = 430; rc <= 450; rc += 5) for (let fc = 780; fc <= 820; fc += 5) for (let dn = 40; dn <= 50; dn++) {
  const d = derive({ head: h, seat: s, rc, fc, trail: 100, down: dn }); combos++;
  ok(d.wheelbase < 1300 && d.seatDown > 0 && Number.isInteger(d.seatDown), `practice combo ${h},${s},${rc},${fc},${dn}`);
}
console.log(`\nPractice combinations checked: ${combos}`);
console.log(fails ? `\n${fails} FAILED` : '\nChecks: all passed');
process.exit(fails ? 1 : 0);
```

## A11. Sources

From the approved brief (`curriculum/mtb-research/geometry-u1-foundations-of-geometry.md`):
- **F1, F3, F4, F5, F7:** Seb Stott, "The ultimate guide to bike geometry and handling", BikeRadar, https://www.bikeradar.com/mtb/gear/article/the-ultimate-guide-to-bike-geometry-and-handling-52778/
- **F2, F6:** Jamie Darlow, "Mountain bike geometry explained in 9 measurements", MBR, https://www.mbr.co.uk/how-to-2/tech-advice/mountain-bike-geometry-326498
- **F3 (second source):** Canyon, mountain bike geometry guide, https://www.canyon.com/en-us/blog-content/mountain-bike-news/mountain-bike-geometry/b11012023.html
- **F8:** U.S. Bureau of Labor Statistics, Occupational Outlook Handbook: Industrial Designers, https://www.bls.gov/ooh/arts-and-design/industrial-designers.htm
- **Mechanical engineers (brief §8):** U.S. Bureau of Labor Statistics, https://www.bls.gov/ooh/architecture-and-engineering/mechanical-engineers.htm
- **F9:** O*NET OnLine, Bicycle Repairers 49-3091.00, https://www.onetonline.org/link/summary/49-3091.00

Standards: the Common Core pages linked in A2 (HSG/CO, 4/G, 4/MD, 7/G, 8/G), confirmed 2026-12-02. Open textbook: OpenStax Contemporary Mathematics, "Points, Lines, and Planes", https://openstax.org/books/contemporary-mathematics/pages/10-1-points-lines-and-planes (link checked 2026-12-02; used for no fact).

The runner-up's facts (F10–F12, water bars) aren't used.

---

# PART B: IMPLEMENTATION REQUIREMENTS

## B1. Placement

- **Lab id and route:** `drawing-board`, at `learning-lab/drawing-board/`.
- **Activity:** in `content/classes/activities.mjs`, with:
  - `sport: 'mtb'` (or omitted: MTB is the default)
  - `type: 'lab'`
  - home topic `geo.segments-and-angles` (where the existing hook about geometry charts lives)
  - skills: all 12 in A2
  - `tracking.gameId: 'drawing-board'`
- **Mission routes:**

  | Topic | Route |
  |---|---|
  | `geo.points-lines-and-planes` | `#plane` |
  | `geo.segments-and-angles` | `#chart` |
  | `geo.angle-relationships` | `#angles` |
  | `geo.parallel-and-perpendicular-lines` | `#parallel` |

  Each goes in the activity's `stages`.
- **Where it's listed:** first on the four Geometry Unit 1 topic pages (`classes/geometry/<topic>/`). Mathlete Ski also offers Geometry, so the four Ski topic pages list it under "Also in Mountain biking", as every other sport's activity is listed.
- **Replaces nothing.** Geometry has no lab for this unit.
- **Back link:** `main.js` accepts `?from=` for `classes/…`, `ski/classes/…` and `teacher-curriculum/…`, the same rule as the other math labs. With no `from`, Exit goes to `classes/geometry/segments-and-angles/`.
- **Geometry's course cover** (if it's missing) isn't part of this lab.

## B2. Reuse

- **The shell:** `lesson-kit/missions.js` (`mountMissions`), four missions, the final with rounds A–D (`final.firstTry` pass rule, as Lift Line added), the extension (the chart sheet) and the report.
- **Questions:** `ask.js` types `choice`, `multi` (with exact-set traps), `number` and `fields`; written answers as the other labs save them.
- **Exact math:** `frac.js` for every answer, trap and equation solution.
- **Shared components:** `controls.js` for the slider, and the shared Math Workbench, predict, tutor and report components.
- **New in the kit (needs the owner's sign-off in the implementation report):** **`lesson-kit/angles.js`**, pure and exact, with no lab names:
  - `angleKind(deg)`: acute, right, obtuse, straight (or reflex)
  - `transversalAngles(theta)`: the eight angles ∠1–∠8 for a transversal at θ to two parallels, in the A5 numbering
  - `pairName(i, j)`: corresponding, alternate interior, alternate exterior, same-side interior, vertical, linear pair, or none
  - `supplement(a)`, `complement(a)`
  
  Later Geometry labs (and the Ski Geometry units) will need the same helpers, which is why they belong in the kit. If the implementer prefers to keep them in the lab for this first use, the report says why.
- **Drawing:** the side view is computed from the model with floating-point trigonometry **for rendering only**; no graded answer reads a drawn position. Stack and the head tube's length are drawing values and aren't shown in millimetres.
- **Look:** the MTB lab palette; the lab's CSS is scoped under `.board`.

## B3. Interactive activity requirements

| Interactive | Controls (keyboard alternative) | Updates live | Computed from the model | Presets | Graded? | Reduced motion |
|---|---|---|---|---|---|---|
| L1 drawing explorer | tap a figure, or Tab into the drawing and arrow between figures; a "3-D view" toggle | name, notation, kind; highlight | the A5 figure table | each figure | no | no animation |
| L2 protractor and ruler | drag/rotate, or arrow keys to step between vertices and rays; ruler on ℓ or g | angle readout, both scales; segment lengths | angles and lengths from A5 | the head angle, ∠RBT, ∠TBK, ∠BVH | `sa-measure-head` (typed number) | no animation |
| L3 head-angle slider | slider 63–66° in 0.5° steps (arrow keys) | the steering axis, ∠5, ∠6, ∠8, angle from vertical, the two sums | `supplement`, `complement` | 63, 64, 65, 66 | no | the axis redraws without transition |
| L4 transversal explorer | select two angles (radio groups or tap); an "intern's draft" toggle; seat-line toggle | pair name, relationship, the two measures | `transversalAngles`, `pairName` | (4, 5), (1, 5), (3, 5) | no | none |

The drawing never decides a result: every graded answer is checked against the model's numbers, not pixels.

## B4. Progress, XP and reporting

- **Question kinds:** `drawing-board:<id>` for every A7 id, including the final's `f-*` items. Each is mapped to its lesson's A2 skills; each final item maps to the one skill in its A7 row.
- **Practice:** generated sheets get a question key so they count as new questions (the shell's practice).
- **The final:** `drawing-board.final` in `supabase/rewards.sql`, with a `reward_activities` row `drawing-board` (type lab, course `geo`, session).
- **SQL to re-run:** `supabase/curriculum.sql` (question kinds → skills), `supabase/catalog.sql` and `supabase/rewards.sql`.
- **The report:**
  - accuracy by lesson
  - slips by the A8 groups (naming, intersections and postulates; segments; angle measure; angle relationships; transversals; perpendiculars)
  - written work (`ar-why`)
  - buttons to revisit each mission

## B5. Visual and accessibility requirements

- **Art:** original SVG only: the P1 side view (wheels as circles, tubes as centreline segments, the ground, reach and stack lines dashed), and a simple oblique sketch of the two planes. No photos are needed. If the owner adds photos, record their licensing, and none may show a real brand's bike as P1.
- **Notation:** ↔, →, segment bars and 𝒫/𝒢 are rendered as text with an accessible name ("line R F", "ray B R", "segment R B", "plane P"), never as images alone.
- **The framework's checklist** (§5) applies in full. Angle numbers ∠1–∠8 are labelled in the drawing and listed in a table. Parallel and perpendicular marks use the standard arrowheads and the right-angle square, plus words, never colour alone.

## B6. Disclaimers to enforce

`scripts/check-site.mjs` must check that the lab's source contains these exact strings:
1. `The studio, the bike and its numbers are fictional. The measurements are simplified, but they sit within the ranges real trail bikes use.`
2. `This isn't advice on choosing, sizing or setting up a bike. Fit depends on the rider, so talk to a qualified bike shop or fitter.`
3. `The drawing is a model: tubes are drawn as straight lines, the ground is flat and the bike is standing still, with no rider and no suspension movement.`
4. `Real bike brands and magazines are mentioned as context only. Mathlete isn't affiliated with them.`

All four appear on the opening screen and the chart sheet. String 2 also appears in Lesson 3 beside the head-angle slider; string 3 in Lessons 1 and 2.

## B7. Acceptance criteria

1. **The tests, `scripts/test-drawing-board.mjs`,** recompute every A10 value independently with the kit. They also check every question of every practice sheet (a large seeded sample) and every final round:
   - each question is well-formed and accepts its own answer
   - no trap equals its answer
   - every multiple-choice item has exactly one right option, and every tick-all set is exact
   - every misconception code is named in A8
   - every round stays inside the brief's ranges (A9)
2. Every one of the 12 skills is practised: `questionKinds()` covers each, and the activity's `tracking` maps them.
3. The four Geometry Unit 1 topic pages list Drawing Board first and open the right mission. The course map no longer shows Unit 1 as "nothing yet" for MTB.
4. The Ski Geometry topic pages list it under "Also in Mountain biking".
5. Every interactive computes from the model; nothing is typed in. No graded answer reads a drawn position.
6. The disclaimers in B6 are present, and check-site enforces them.
7. Everything works by keyboard, including the protractor and the figure explorer.
8. Feedback is announced; the drawing has a text description and the angle table.
9. Reduced motion is respected.
10. At 390 px there's no sideways scroll, and touch targets (including the slider) are ≥ 44 px.
11. `node scripts/check-site.mjs` and every offline suite pass.
12. A browser run-through is done as a student, or recorded as not run: every mission, wrong and right answers, a reload, the final at 10 of 12 and the chart sheet.

## B8. Non-goals

- Not bike-fit, sizing or setup advice, and not a bike design tool.
- No claim about any real bike's geometry; no real brand's chart is reproduced.
- No trigonometry: no length is computed from an angle (the drawing uses trig only to render).
- No stack value, no suspension, sag or rider.
- No water-bar (runner-up) content.
- No new XP system, no AI grading and no mastery claims.
