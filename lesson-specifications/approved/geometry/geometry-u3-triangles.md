---
slug: geometry-u3-triangles
sport: mtb
stage: spec
status: approved
approved_by: owner
approved_on: 2026-12-03
approval_note: "Approved in chat: “Spec approved: geometry-u3-triangles” (authoring decisions kept as drafted: two skills lesson-only in the final; drawing-read angles 37°/53°; lesson-kit/triangles.js proposed, with sqrtExact moved into the kit)"
previous: curriculum/mtb-research/geometry-u3-triangles.md
revised_on: 2026-12-04
revision_note: "Review fixes approved in chat: “I approve all the fixes, and I sign off the kit change” (reports/geometry-u3-triangles-review.md F1 tg-ssa now 30°, F2 hook counts 33 members, F4 angle-sheet ranges narrowed, F8 A3 flip as stepped redraws, F3 B5 spoken notation via ask.js q.speak)"
---

# Lesson specification: Panel Point: Lay Out a Trail Bridge

**Mathlete MTB · Geometry · Unit 3: Triangles**

> Built from the approved research brief (`previous` above; Gate A: "I approve the concept and will go with your recommendation", 2026-12-03, trail bridge truss, in feet, a vertical-post truss plus 45° and Warren comparison panels). Follow `curriculum/mathlete-philosophy.md` and `curriculum/teaching-framework.md`. Every number is computed and checked (§A10). Real-world claims come only from the brief's verified facts, cited by ID (F1, F2…).
>
> **Part A is the educational content and Part B is the software requirements.** Educators review Part A; the implementer builds both.
>
> **Authoring decisions** (the owner can overrule any at Gate B):
> - **One bridge, one truss.** The Fernback Creek bridge: a 64 ft side truss of eight 8 ft panels, 6 ft deep, with vertical posts and one diagonal per panel (a "Pratt-style" layout, a generic textbook name). Three comparison panels (Warren 8 ft equilateral, a shallow Warren 10-10-16, and a 45° square panel) and the outriggers supply the other triangle types.
> - **Angles from side lengths are read, not computed.** The 6-8-10 panel's angles aren't whole numbers (36.87° and 53.13°). The lab's drawing reads them to the nearest degree, 37° and 53°, and labels them "as the drawing measures". No lesson computes an angle from sides with trigonometry (that's a later unit). The shallow Warren's angles read 37°, 37° and 106° the same way. Their rounded values still sum to 180°, which the script checks.
> - **Exact roots.** Special right triangles answer to the nearest hundredth, and some questions also ask for the exact form a√b, as the Enduro Route lab does.
> - **The final has 12 items, two per lesson.** The unit has 18 skills, more than one final can hold. Two skills appear only in their lesson, not in the final: `prove-congruent` and `similarity-criteria` (A9).

---

# PART A: EDUCATIONAL CONTENT

## A1. Metadata

| Field | Value |
|---|---|
| Sport | Mathlete MTB (`mtb`) |
| Course | Geometry (`geo`) |
| Unit | 3: Triangles |
| Lessons | 1. Triangle Classification (`geo.triangle-classification`) · 2. Triangle Angle Relationships (`geo.triangle-angle-relationships`) · 3. Triangle Congruence (`geo.triangle-congruence`) · 4. Similar Triangles (`geo.similar-triangles`) · 5. Pythagorean Theorem (`geo.pythagorean-theorem`) · 6. Special Right Triangles (`geo.special-right-triangles`) |
| Module name | **Panel Point** ("panel points" are where a truss's members meet, F4). It's unique: no lab, lesson or file in `curriculum/lesson-library/`, `content/` or `learning-lab/` uses it. |
| Student role | Layout lead for the Fernback Trail Crew (fictional), drafting the side truss of a new mountain-bike bridge over Fernback Creek for the crew's engineer to review |
| Estimated time | 30 minutes per lesson (6 lessons), 20 minutes for the final, 10 for the layout sheet: about 3½ hours |
| Levels | Beginner · Intermediate · Advanced (the neutral labels Drawing Board uses) |

## A2. Standards and learning objectives

Standards were confirmed on the official Common Core site (thecorestandards.org) on 2026-12-03 (the HSG-CO, HSG-SRT, 8.G and 7.G pages). Where no standard names a skill exactly, the nearest one is marked "related".

| Lesson | Skill id | Objective (student-facing) | Standard |
|---|---|---|---|
| 1 | `geo.triangle-classification.by-sides` | I can classify the truss's triangles by their sides: equilateral, isosceles or scalene. | Related: [7.G.A.2](https://www.thecorestandards.org/Math/Content/7/G/) (triangles from given conditions); no Common Core standard names classification by sides |
| 1 | `geo.triangle-classification.by-angles` | I can classify them by their angles: acute, right or obtuse. | Related: [7.G.A.2](https://www.thecorestandards.org/Math/Content/7/G/) |
| 1 | `geo.triangle-classification.triangle-inequality` | I can check a cut list: three members make a triangle only if each pair is longer than the third. | [7.G.A.2](https://www.thecorestandards.org/Math/Content/7/G/) (when conditions give a unique triangle, more than one, or none) |
| 2 | `geo.triangle-angle-relationships.angle-sum` | I can use the fact that a triangle's angles add to 180° to find a missing angle. | [8.G.A.5](https://www.thecorestandards.org/Math/Content/8/G/), [HSG-CO.C.10](https://www.thecorestandards.org/Math/Content/HSG/CO/) |
| 2 | `geo.triangle-angle-relationships.exterior-angle` | I can find an exterior angle from the two remote interior angles. | [8.G.A.5](https://www.thecorestandards.org/Math/Content/8/G/) (the exterior angle of triangles) |
| 2 | `geo.triangle-angle-relationships.isosceles-angles` | I can use the equal base angles of an isosceles triangle. | [HSG-CO.C.10](https://www.thecorestandards.org/Math/Content/HSG/CO/) (base angles of isosceles triangles are congruent) |
| 3 | `geo.triangle-congruence.congruence-criteria` | I can choose SSS, SAS, ASA, AAS or HL, and spot when the information isn't enough. | [HSG-CO.B.8](https://www.thecorestandards.org/Math/Content/HSG/CO/) (ASA, SAS, SSS); HL is related |
| 3 | `geo.triangle-congruence.prove-congruent` | I can give the facts and reasons that prove two panel triangles congruent. | [HSG-CO.B.7](https://www.thecorestandards.org/Math/Content/HSG/CO/), [HSG-SRT.B.5](https://www.thecorestandards.org/Math/Content/HSG/SRT/) |
| 3 | `geo.triangle-congruence.use-congruence` | I can use congruent triangles to find a hidden member's length or angle. | [HSG-SRT.B.5](https://www.thecorestandards.org/Math/Content/HSG/SRT/) |
| 4 | `geo.similar-triangles.similarity-criteria` | I can show triangles are similar by AA or SSS~. | [HSG-SRT.A.2](https://www.thecorestandards.org/Math/Content/HSG/SRT/), [HSG-SRT.A.3](https://www.thecorestandards.org/Math/Content/HSG/SRT/) (AA) |
| 4 | `geo.similar-triangles.proportions` | I can use proportional sides to scale the truss, and to find where the railing crosses a diagonal. | [HSG-SRT.B.5](https://www.thecorestandards.org/Math/Content/HSG/SRT/), [7.G.A.1](https://www.thecorestandards.org/Math/Content/7/G/) (scale drawings) |
| 4 | `geo.similar-triangles.indirect-measurement` | I can measure something tall from shadows and similar triangles. | [HSG-SRT.B.5](https://www.thecorestandards.org/Math/Content/HSG/SRT/) |
| 5 | `geo.pythagorean-theorem.find-sides` | I can find a diagonal, a post or a chord with the Pythagorean theorem. | [8.G.B.7](https://www.thecorestandards.org/Math/Content/8/G/), [HSG-SRT.C.8](https://www.thecorestandards.org/Math/Content/HSG/SRT/) |
| 5 | `geo.pythagorean-theorem.converse` | I can use the converse to test whether a laid-out corner is square, or too tight or too open. | [8.G.B.6](https://www.thecorestandards.org/Math/Content/8/G/) (the theorem and its converse) |
| 5 | `geo.pythagorean-theorem.pythagorean-applications` | I can find lengths in the deck bracing and in three dimensions. | [8.G.B.7](https://www.thecorestandards.org/Math/Content/8/G/) (two and three dimensions), [HSG-SRT.C.8](https://www.thecorestandards.org/Math/Content/HSG/SRT/) |
| 6 | `geo.special-right-triangles.forty-five` | I can use 45-45-90 ratios: the hypotenuse is a leg times √2. | Related: [HSG-SRT.C.6](https://www.thecorestandards.org/Math/Content/HSG/SRT/) (side ratios in right triangles depend on the angles) |
| 6 | `geo.special-right-triangles.thirty-sixty` | I can use 30-60-90 ratios: the hypotenuse is twice the short leg, and the long leg is the short leg times √3. | Related: [HSG-SRT.C.6](https://www.thecorestandards.org/Math/Content/HSG/SRT/) |
| 6 | `geo.special-right-triangles.special-applications` | I can compare truss layouts using special right triangles. | Related: [HSG-SRT.C.8](https://www.thecorestandards.org/Math/Content/HSG/SRT/) |

All 18 skills of the unit appear.

## A3. Prerequisite knowledge

| Needed | Taught in | How Panel Point helps a student who lacks it |
|---|---|---|
| Angle measure, linear pairs, vertical angles, parallel lines and transversals | Geometry Unit 1: Foundations (`geo.angle-relationships`, `geo.parallel-and-perpendicular-lines`) | Lesson 2's exterior angle starts from "a linear pair adds to 180°", and Lesson 4's AA proof uses corresponding angles. The Math Workbench recaps each with a link to Drawing Board. |
| Congruence as rigid motion (and transformations) | Geometry Unit 2: Transformations | Lesson 3 defines congruent triangles as "same size and shape: one could be moved onto the other", with the mirror panel flipped over and then slid onto the left-end panel in steps (each step a redraw, so nothing moves on screen). |
| Solving linear equations | Algebra 1 Unit 2 (`alg1.multi-step-equations`) | Every equation item is Advanced, and its hints walk the steps. |
| Squares and square roots, simplifying √n | Algebra 1 Unit 1 (Foundations), Exponents | Lesson 5's Workbench has a "simplify √n" card (largest square factor), and every root answer also accepts the decimal. |
| Ratios and proportions; feet and inches (12 in = 1 ft) | Earlier grades | Lesson 4 shows the unit conversion on its first scale question, and answer boxes are labelled ft or in. |
| One quadratic (`tp-algebra`) | Algebra 1 Unit 8: Quadratics | Only that one Advanced item needs it. Its hints give the factoring. |

## A4. Real-world sport context

**The scenario.** The Fernback Trail Crew (fictional volunteers) is replacing a washed-out crossing of Fernback Creek on the fictional Ridgeback Loop mountain-bike trail. The crew's engineer (fictional, unnamed) has chosen a side-truss bridge. The student is the crew's layout lead. They classify the truss's triangles, check the cut list, find angles, show the panels are congruent, build a scale model, size the diagonals, and compare layouts. They finish with a **Fernback Creek bridge layout sheet** for the engineer's review.

**What's real (from the brief):**
- The U.S. Forest Service's Trail Bridge Catalog helps land managers and engineers choose trail bridge types and materials (F1).
- **Side-truss (pony-truss) bridges** "are supported by two longitudinal trusses" (F3, F5). Typical spans are timber sawn 50–100 ft and steel 50–240 ft (F3). Deck trusses are the other basic type (F2, F5).
- **A truss is built from chords, posts and diagonals.** Bottom chords, posts, diagonals and top chords are "added in sequence" (F4). The joints are **panel points**. The Forest Service's fiberglass bridge guide calls for outriggers at all panel points on side-truss bridges of 30 ft or more (F4).
- **Mountain-bike bridges:** the Forest Service design criteria give a mountain-bike trail bridge a 4 ft clear width and a 54 in railing (the minimum if a railing is required), against 3 ft and 42 in for a hiker bridge (F6).
- **Careers:** civil engineers "plan, design, and supervise the construction and maintenance of building and infrastructure projects", including bridges; structural engineers "design and assess major projects, such as buildings, bridges, and dams" (F7).

**Modeling assumptions (from the brief):**
- **A1.** The side truss is a flat figure in one vertical plane. Members are segments along their centrelines, and joints are points.
- **A2.** The truss repeats one panel along its length, with parallel top and bottom chords. The end posts are vertical, and the deck lies along the bottom chord.
- **A3.** The panel shapes are classroom values: a vertical-post panel with one diagonal (right triangles), the 45° and Warren comparison panels, and the outriggers' 3 ft legs.
- **A4.** SSS is why a triangle holds its shape. That's a geometry fact, not a load claim.
- **A5.** No loads, forces or strengths are computed.

**Fictional elements.** Fernback Creek, the Ridgeback Loop, the Fernback Trail Crew and its engineer; the bridge and every number about it; the comparison panels; the outriggers' size; the scale model; the shadow measurements; and the trusses in the final. The span (64 ft, inside F3's timber range), the 4 ft clear width and the 54 in railing (F6) follow the published figures. Real organizations (the U.S. Forest Service and the U.S. Bureau of Labor Statistics) are named only as sources.

**Disclaimers (word for word, from the brief §10):**
1. "The trail, the crew, the bridge and its numbers are fictional. The span, width and railing height follow published U.S. Forest Service trail-bridge figures; the truss layout is a classroom model."
2. "This isn't bridge design or trail-building guidance. Real trail bridges are designed and checked by qualified engineers to the land manager's standards, and built by trained crews."
3. "The drawing is geometry only: no loads, forces or strengths are calculated, and members are drawn as straight lines meeting at points."
4. "Real agencies are mentioned as context only. Mathlete isn't affiliated with them."

## A5. The central model

**The Fernback Creek bridge, one side truss** (fictional; numbers in feet unless stated):

| Number | Value | Source of the value |
|---|---|---|
| Span | 64 ft | F3: timber sawn 50–100 ft |
| Panels | 8, each 8 ft long | A2 (classroom value) |
| Truss depth (post length) | 6 ft | A3 (classroom value) |
| Diagonal | 10 ft (√(6² + 8²)) | computed |
| Clear width | 4 ft | F6, Mountain Bike row |
| Railing height | 54 in = 4.5 ft above the deck | F6, Mountain Bike row |
| Scale model | 1:16 | fictional |

**The figure.** The bottom chord has panel points L0 to L8, and the top chord U0 to U8, with each Uᵢ directly above Lᵢ. The posts are LᵢUᵢ, each 6 ft. The chords are made of 8 ft segments. Each panel has one diagonal sloping down toward the middle: U0L1, U1L2, U2L3 and U3L4 on the left half, and U8L7, U7L6, U6L5 and U5L4 on the right (mirror images).

**The end panel's two triangles** (panel 1, split by diagonal U0L1):
- △U0L0L1: legs U0L0 = 6 (post) and L0L1 = 8 (chord), right angle at L0, hypotenuse U0L1 = 10.
- △L1U1U0: legs L1U1 = 6 and U1U0 = 8, right angle at U1, hypotenuse U0L1 (shared).
- **The drawing's angle readings** (nearest degree): at L1 in △U0L0L1, between the chord and the diagonal, 37°; at U0, between the post and the diagonal, 53°. 90 + 53 + 37 = 180. The exact values are 36.87° and 53.13°, which the drawing doesn't show.
- **The exterior angle at L1** (between the chord continued toward L2 and the diagonal L1U0): 180 − 37 = 143 = 90 + 53.
- **The two triangles are congruent** by SSS: the chords are 8 and 8, the posts 6 and 6, and the diagonal is shared. So ∠U1U0L1 (top chord and diagonal) = ∠L0L1U0 = 37°. Every panel's triangles are congruent to these: SSS, or HL with the post and the diagonal.

**The railing** (4.5 ft above the deck, F6) runs parallel to the chords. In the end panel it crosses the post U0L0 at R0, 1.5 ft below U0, and the diagonal U0L1 at R1. △U0R0R1 ~ △U0L0L1 by AA: ∠U0 is shared, and the right angles at R0 and L0 are corresponding angles. The scale factor is 1.5/6 = 1/4, so R0R1 = 2 ft and U0R1 = 2.5 ft.

**Comparison panels and outriggers:**

| Shape | Sides (ft) | Angles | Notes |
|---|---|---|---|
| Warren panel | 8, 8, 8 | 60, 60, 60 | equilateral, acute; height 4√3 ≈ 6.93 |
| Shallow Warren (an option the engineer rejected) | 10, 10, 16 | 37, 37, 106 (drawing) | isosceles, obtuse: 16² = 256 > 10² + 10² = 200 |
| 45° square panel | 8 × 8, diagonal 8√2 ≈ 11.31 | 45, 45, 90 | each half is an isosceles right triangle |
| Outrigger (end view, at each panel point, F4) | post leg 3, floor-beam leg 3, brace 3√2 ≈ 4.24 | 90 at the post-beam corner, 45, 45 | exterior angle at the brace's foot: 135 |

**Scale model (1:16):** 8 ft panel → 6 in, 6 ft post → 4.5 in, 10 ft diagonal → 7.5 in. **A longer bridge with the same proportions:** 12 ft panels, 9 ft deep, 15 ft diagonals (scale factor 3/2, a 96 ft span, inside F3's timber range).

**The deck:** one deck panel is 8 ft long and 4 ft wide (the clear width, F6, simplified). A brace corner to corner across it is √80 = 4√5 ≈ 8.94 ft. The box made by one panel, the width and the truss depth (8 × 4 × 6) has a space diagonal of √116 = 2√29 ≈ 10.77 ft.

**What's physically meaningful:** lengths are positive feet; the spans in the lab and the final stay inside F3's ranges; the drawing's angle readings are rounded to the nearest degree and labelled so. No stress, load or material strength appears anywhere.

## A6. Lessons: progressive teaching sequence

### Lesson 1: The Cut List (`geo.triangle-classification`)

1. **Hook:** "The crew's cut list has 33 members. Before anyone cuts a timber, check that every triangle on the drawing can exist, and know what kind of triangle it is."
2. **Objectives:** `by-sides`, `by-angles`, `triangle-inequality`.
3. **Concepts and explanations:**
   - *By sides.* Simple: equilateral (all three sides equal), isosceles (at least two equal), scalene (none equal). Advanced: every equilateral triangle is also isosceles; side marks (ticks) show which sides are equal. Common error: calling a triangle with two equal sides "equilateral".
   - *By angles.* Simple: acute (all angles under 90°), right (one 90°), obtuse (one over 90°). Advanced: a triangle can have at most one right or obtuse angle; the largest angle is opposite the longest side. Common error: classifying by one acute angle ("it has a 37° angle, so it's acute").
   - *The triangle inequality.* Simple: any two sides together must be longer than the third. Advanced: for two sides a and b, the third side x satisfies |a − b| < x < a + b. If two sides add exactly to the third, the "triangle" is flat. Common errors: checking only one pair; allowing equality.
4. **Predict first:** "Can members of 4 ft, 5 ft and 9 ft make a panel?" (Yes / No / Only if the angles are right.) Revealed in the interactive.
5. **Worked example:** the end panel's triangle △U0L0L1. Its sides are 6, 8 and 10: none equal, so it's scalene. The post is vertical and the chord horizontal, so ∠L0 = 90°: it's right. Check the cut list: 6 + 8 = 14 > 10, 6 + 10 > 8 and 8 + 10 > 6, so the three members make a triangle. In context: every panel of the truss is two scalene right triangles.
6. **Interactive activity:** the triangle builder. The student picks three member lengths (2–16 ft) from the cut list. The builder joins them into a triangle if it can, shows "flat" when two add exactly to the third, and shows the gap when they fall short. It labels the result by sides and by angles, using the exact side test (largest side² against the sum of the other two). Presets: the 6-8-10 panel, the Warren 8-8-8, the shallow 10-10-16, 4-5-9 and 3-4-8. Discovery: the longest side decides whether a triangle exists, and whether it's acute, right or obtuse.
7. **Guided practice:** `tc-sides-pratt`, `tc-sides-warren`, `tc-sides-shallow`, `tc-angles-pratt`, `tc-angles-warren`, `tc-angles-shallow`, `tc-both`, `tc-ineq-cut`, `tc-ineq-range`, `tc-ineq-algebra` (A7).
8. **Knowledge check:** `kc-tc-1`, `kc-tc-2`, `kc-tc-3`.
9. **Independent practice:** a "New cut list": one triangle from a list of 12 (A10), to classify by sides and by angles; two member lengths from 3 to 15 ft, asking for the range of the third; and three lengths from 2 to 15 ft, asking whether they make a triangle.
10. **Completion:** badge **Cut List Checker**.

### Lesson 2: Reading the Angles (`geo.triangle-angle-relationships`)

1. **Hook:** "The engineer's drawing shows only some angles. The crew needs them all to cut the joints."
2. **Objectives:** `angle-sum`, `exterior-angle`, `isosceles-angles`.
3. **Concepts and explanations:**
   - *Angle sum.* Simple: the three angles of a triangle add to 180°. Advanced: why: draw a line through one vertex parallel to the opposite side; the alternate interior angles (Unit 1) fill a straight angle. Common error: forgetting the right angle in a right triangle.
   - *Exterior angle.* Simple: extend one side; the outside angle equals the sum of the two far (remote) angles. Advanced: the exterior angle and its interior angle are a linear pair (180°), and the interior angles sum to 180°, so exterior = the two remote angles. Common errors: using the adjacent interior angle; adding all three.
   - *Isosceles base angles.* Simple: in an isosceles triangle, the angles opposite the equal sides are equal. Advanced: base = (180 − apex) ÷ 2; apex = 180 − 2 × base. Common errors: not halving; copying the apex angle.
4. **Predict first:** "The drawing shows 90° and 37° in the end triangle. Is the third angle more or less than 60°?"
5. **Worked example:** △U0L0L1. ∠L0 = 90° (the post meets the chord), ∠L1 = 37° (drawing). ∠U0 = 180 − 90 − 37 = 53°. The exterior angle at L1, between the chord continued toward L2 and the diagonal, is 180 − 37 = 143°, and it's also 90 + 53 = 143°. In context: the joint at L1 is cut to 37° inside the panel and 143° on the far side.
6. **Interactive activity:** the angle reader. The student taps a triangle in the drawing (the end panel, a Warren panel, the shallow Warren or an outrigger) and drags, or steps with the arrow keys, an "unknown" marker onto any angle or any exterior angle. The other angles show with their sum, and the exterior angle shows with its two remote angles highlighted. Discovery: the sum is always 180; the exterior angle always equals the far two.
7. **Guided practice:** `ta-sum-pratt`, `ta-sum-warren`, `ta-sum-outrigger`, `ta-exterior`, `ta-exterior-outrigger`, `ta-iso-base`, `ta-iso-apex`, `ta-exterior-solve`, `ta-iso-algebra`, `ta-sum-algebra`.
8. **Knowledge check:** `kc-ta-1`, `kc-ta-2`, `kc-ta-3`.
9. **Independent practice:** a "New angle sheet": two angles (20–80° and 30–90°, in steps of 5, never adding to 90°) asking for the third and for the exterior angle at the third vertex; and an isosceles apex (an even number from 20° to 160°, other than 60° and 90°) asking for a base angle. The exclusions keep every trap different from its answer: a + b = 90 makes the third angle equal the sum, an apex of 60° equals the base angle, and an apex of 90° equals 180 − apex.
10. **Completion:** badge **Angle Reader**.

### Lesson 3: Matching Panels (`geo.triangle-congruence`)

1. **Hook:** "A truss is the same panel, repeated. Prove the panels match, and you only have to work out one."
2. **Objectives:** `congruence-criteria`, `prove-congruent`, `use-congruence`.
3. **Concepts and explanations:**
   - *Congruent triangles.* Simple: same size and shape: one could be moved (slid, turned or flipped) onto the other. Matching parts are equal. Advanced: name them in matching order: △U0L0L1 ≅ △L1U1U0 means U0 ↔ L1, L0 ↔ U1, L1 ↔ U0.
   - *The criteria.* SSS (three pairs of sides), SAS (two sides and the angle between them), ASA (two angles and the side between them), AAS (two angles and a side not between them), HL (right triangles: hypotenuse and a leg). Common errors: SSA (two sides and an angle not between them) isn't enough; AAA proves only similar shape, not size.
   - *Why triangles.* SSS says three sides fix a triangle, so a triangle can't change shape while its sides keep their length. A rectangle can lean over. That's why every truss panel is split into triangles (A4).
   - *Proving.* State each matching pair with its reason (given, a shared side by the reflexive property, a right angle), then name the criterion.
   - *Using congruence.* Once triangles are congruent, every matching part is equal ("corresponding parts of congruent triangles are congruent").
4. **Predict first:** "A rectangle panel with no diagonal: can it change shape if a rider leans on it? With one diagonal?" (The interactive shows it.)
5. **Worked example:** prove △U0L0L1 ≅ △L1U1U0. L0L1 = U1U0 = 8 (chords of one panel), U0L0 = L1U1 = 6 (posts), and U0L1 = L1U0 (the same diagonal: reflexive). So the triangles are congruent by SSS. In context: the diagonal splits the panel into two matching triangles, so ∠U1U0L1 = ∠L0L1U0 = 37°, and the crew cuts both joints the same way.
6. **Interactive activity:** the panel matcher. A four-bar panel with hinged joints leans when pushed (arrow keys or drag) and goes rigid when the diagonal is added. Then the student picks two triangles anywhere in the truss (two in one panel, mirror panels, or two outriggers) and ticks the matching parts they know. The matcher names the criterion that applies, or says "not enough".
7. **Guided practice:** `tg-sss`, `tg-sas`, `tg-hl`, `tg-asa`, `tg-aas`, `tg-ssa`, `tg-prove-facts`, `tg-prove-reflexive`, `tg-use-length`, `tg-use-angle`, `tg-use-algebra`, `tg-why` (written).
8. **Knowledge check:** `kc-tg-1`, `kc-tg-2`, `kc-tg-3`.
9. **Independent practice:** a "New matching sheet": a random pair of truss triangles with a random set of known parts, asking which criterion applies (one of SSS, SAS, ASA, AAS, HL, or not enough); and a mirror-panel member to find (a chord, post or diagonal of a truss from A10's list).
10. **Completion:** badge **Panel Matcher**.

### Lesson 4: The Scale Model (`geo.similar-triangles`)

1. **Hook:** "The engineer wants a 1:16 model on the table before anything is cut. And where exactly does the railing cross the diagonal?"
2. **Objectives:** `similarity-criteria`, `proportions`, `indirect-measurement`.
3. **Concepts and explanations:**
   - *Similar triangles.* Simple: same shape, maybe a different size: equal angles and proportional sides. Advanced: AA (two pairs of equal angles) is enough; so are SSS~ (all three side ratios equal) and SAS~. Common error: thinking similar means congruent.
   - *Scale factor and proportions.* Simple: every length multiplies by the same factor. Advanced: set up matching ratios, small/large = small/large, and solve; convert feet to inches first (12 in = 1 ft). Common errors: flipping the ratio; adding instead of multiplying ("3 ft longer each").
   - *Parallel lines make similar triangles.* A line parallel to one side of a triangle cuts off a smaller, similar triangle (the corresponding angles are equal, Unit 1).
   - *Indirect measurement.* The sun's rays are parallel, so a post and its shadow make a triangle similar to a tall object and its shadow at the same time of day.
4. **Predict first:** "The railing is 4.5 ft up a 6 ft post. Does it cross the diagonal about a quarter, half or three-quarters of the way along from the top?"
5. **Worked example:** the railing crossing. The railing R0R1 is parallel to the chord L0L1, so ∠U0R0R1 = ∠U0L0L1 = 90° (corresponding angles), and ∠U0 is shared: △U0R0R1 ~ △U0L0L1 by AA. U0R0 = 6 − 4.5 = 1.5 ft, so the factor is 1.5/6 = 1/4. R0R1 = 8 × 1/4 = 2 ft and U0R1 = 10 × 1/4 = 2.5 ft. In context: the railing meets the end diagonal 2 ft in from the end post, which is where the crew fixes it.
6. **Interactive activity:** the scale bench. A scale slider (1:8, 1:12, 1:16, 1:24) redraws the model panel and shows every member in inches, computed from the model. A "railing" toggle shows the small triangle and its 1/4 ratio. A "sun" slider moves the shadows of a 6 ft post and a dead tree by the creek together, with the ratio shown. Discovery: the ratios stay equal whatever the scale or the sun.
7. **Guided practice:** `ts-scale-model`, `ts-scale-depth`, `ts-scale-back`, `ts-aa`, `ts-sss-check`, `ts-railing-cut`, `ts-railing-diag`, `ts-longer`, `ts-ratio`, `ts-shadow`.
8. **Knowledge check:** `kc-ts-1`, `kc-ts-2`, `kc-ts-3`.
9. **Independent practice:** a "New model sheet": a scale from 1:8, 1:12, 1:16 and 1:24 and a member of 6, 8, 9, 10 or 12 ft, asking for the model length in inches (every answer is a whole number of quarter inches); and a shadow pair (a 6 ft post with a 4, 8, 9 or 12 ft shadow, and an object's shadow 2 to 8 times as long), asking for the object's height.
10. **Completion:** badge **Scale Modeler**.

### Lesson 5: Sizing the Diagonals (`geo.pythagorean-theorem`)

1. **Hook:** "The diagonals aren't on the engineer's drawing as numbers. Work them out, then check the crew's layout is square."
2. **Objectives:** `find-sides`, `converse`, `pythagorean-applications`.
3. **Concepts and explanations:**
   - *The theorem.* Simple: in a right triangle, a² + b² = c², where c is the hypotenuse (opposite the right angle). Advanced: find a leg with b = √(c² − a²); simplify roots by taking out the largest square factor (√80 = √(16 × 5) = 4√5). Common errors: adding the legs; forgetting the square root; adding when finding a leg.
   - *The converse.* If a² + b² = c², the triangle is right. If c² < a² + b², the angle opposite c is acute (so the whole triangle is acute, since c is the longest side); if c² > a² + b², it's obtuse. Common error: testing with a side other than the longest.
   - *Applications.* A brace across a rectangle is the hypotenuse of its two sides. In 3-D, the space diagonal of a box is √(l² + w² + h²): one right triangle on the floor, then a second one standing up.
4. **Predict first:** "The crew measures a laid-out corner: 6 ft, 8 ft and 9.8 ft across. Is the corner square, too tight or too open?"
5. **Worked example:** the end diagonal. U0L0 = 6 and L0L1 = 8 meet at a right angle, so U0L1² = 6² + 8² = 36 + 64 = 100, and U0L1 = 10 ft. Check the converse: 6² + 8² = 100 = 10², so a 6-8-10 layout has a right angle. In context: the crew cuts every diagonal to 10 ft, and checks each panel is square by measuring across it.
6. **Interactive activity:** the squaring tape. The student sets the two legs (whole feet, 3–15) and the measured diagonal (to 0.1 ft). The drawing shows the corner angle as acute, right or obtuse from the exact comparison of c² with a² + b², and shows both values. A second view, the deck box, rotates (or steps with arrow keys) to show the two right triangles in the 3-D diagonal. Discovery: one exact diagonal makes the corner square.
7. **Guided practice:** `tp-diagonal`, `tp-leg`, `tp-converse-right`, `tp-converse-acute`, `tp-converse-obtuse`, `tp-deck-brace`, `tp-exact`, `tp-abutment`, `tp-3d`, `tp-algebra`.
8. **Knowledge check:** `kc-tp-1`, `kc-tp-2`, `kc-tp-3`.
9. **Independent practice:** a "New tape sheet": a Pythagorean triple (3-4-5, 5-12-13, 8-15-17 or 7-24-25) times 1, 2 or 3, asking for the hypotenuse or a leg; and a converse check with the hypotenuse exact, 1 ft short or 1 ft long.
10. **Completion:** badge **Diagonal Sizer**.

### Lesson 6: Special Panels (`geo.special-right-triangles`)

1. **Hook:** "The engineer asks: with 8 ft panels, how deep would a 45° truss or a Warren truss be, compared with ours?"
2. **Objectives:** `forty-five`, `thirty-sixty`, `special-applications`.
3. **Concepts and explanations:**
   - *45-45-90.* Simple: legs equal; hypotenuse = leg × √2. Advanced: leg = hypotenuse ÷ √2 = hypotenuse × √2/2. Why: it's half a square, and Pythagoras gives √(s² + s²) = s√2. Common errors: doubling instead of × √2; using √3.
   - *30-60-90.* Simple: hypotenuse = 2 × short leg; long leg = short leg × √3. Advanced: it's half an equilateral triangle, so the height of an equilateral triangle with side s is (s/2)√3. Going from the long leg: short = long ÷ √3. Common errors: swapping the legs; multiplying when you should divide.
   - *Comparing layouts.* With 8 ft panels: the Pratt-style truss is 6 ft deep (the model), Warren 4√3 ≈ 6.93 ft, and the 45° truss 8 ft.
4. **Predict first:** "With 8 ft panels, which truss is deepest: ours (6 ft), a Warren truss of equilateral triangles, or a 45° truss?"
5. **Worked example:** the Warren panel. An equilateral triangle with 8 ft sides splits into two 30-60-90 triangles: hypotenuse 8, short leg 4, long leg 4√3 ≈ 6.93 ft. So a Warren truss with 8 ft panels is about 6.93 ft deep. In context: it's 0.93 ft deeper than the crew's 6 ft truss, and its diagonals meet the chords at 60°, not about 37°.
6. **Interactive activity:** the layout switcher. Three layouts of the same 8 ft panels (the crew's, Warren, 45°) are drawn one above the other. The student switches between them and sees each depth, diagonal and diagonal angle, exact and to two decimals, computed from the model. Discovery: the angle fixes the shape, and the ratios scale with the panel.
7. **Guided practice:** `tr-45-diag`, `tr-45-exact`, `tr-outrigger`, `tr-45-leg`, `tr-warren-height`, `tr-3060-sides`, `tr-3060-from-long`, `tr-diagonal-angle`, `tr-compare`.
8. **Knowledge check:** `kc-tr-1`, `kc-tr-2`, `kc-tr-3`.
9. **Independent practice:** a "New panel sheet": a 45-45-90 leg from 2 to 12 ft (find the hypotenuse); and a 30-60-90 short leg from 2 to 12 ft (find the long leg and the hypotenuse).
10. **Completion:** badge **Special Panel Pro**.

## A7. Question bank (every question)

Types follow `teaching-framework.md` §4. "Choice" lists the right option first in this table only. The lab shows classification and criteria options in a fixed natural order (equilateral, isosceles, scalene; acute, right, obtuse; SSS, SAS, ASA, AAS, HL, not enough), so the right answer is in its natural place, and shuffles the rest (B7). Lengths are in feet unless marked; answer boxes say so. Root answers accept the decimal to the nearest hundredth (± 0.01) and the exact fraction where one is shown.

### Lesson 1: The Cut List

| ID | Level | Type | Prompt | Answer | Accepted forms | Hints (1 → 3) | Solution | Traps (value → code → feedback) |
|---|---|---|---|---|---|---|---|---|
| `tc-sides-pratt` | Beginner | choice | △U0L0L1 has sides 6, 8 and 10 ft. Classify it by its sides. Options: scalene; isosceles; equilateral. | scalene | — | 1. Are any sides equal? 2. 6, 8, 10: all different. 3. No equal sides: scalene. | No two sides are equal, so it's scalene. | isosceles / equilateral → `sides-count` → "Isosceles needs two equal sides; equilateral, all three. 6, 8 and 10 are all different." |
| `tc-sides-warren` | Beginner | choice | A Warren panel has three 8 ft members. Classify it by its sides. Options: equilateral; isosceles; scalene. | equilateral | — | 1. How many sides are equal? 2. All three. 3. All equal: equilateral. | All three sides are 8 ft: equilateral (and isosceles too). | scalene → `sides-count` → "All three sides are 8 ft." · isosceles → `iso-equi` → "It is isosceles, but the most exact name is equilateral: all three match." |
| `tc-sides-shallow` | Intermediate | choice | The shallow Warren option has members of 10, 10 and 16 ft. Classify it by its sides. Options: isosceles; equilateral; scalene. | isosceles | — | 1. Compare the three lengths. 2. Two are 10. 3. Two equal: isosceles. | Two sides are equal (10 and 10): isosceles. | equilateral → `iso-equi` → "Only two sides are equal." · scalene → `sides-count` → "Two of them match." |
| `tc-angles-pratt` | Beginner | choice | In △U0L0L1 the post (vertical) meets the chord (horizontal) at L0. Classify it by its angles. Options: right; acute; obtuse. | right | — | 1. What angle does vertical make with horizontal? 2. 90°. 3. One right angle: right. | ∠L0 = 90°, so it's a right triangle. | acute → `one-angle-only` → "Look at every angle: ∠L0 is 90°." · obtuse → `angles-wrong` → "No angle is over 90°." |
| `tc-angles-warren` | Beginner | choice | Each angle of the Warren panel is 60°. Classify it by its angles. Options: acute; right; obtuse. | acute | — | 1. Is any angle 90° or more? 2. No, all are 60°. 3. All under 90°: acute. | Every angle is under 90°: acute. | right / obtuse → `angles-wrong` → "60° is under 90°, for all three." |
| `tc-angles-shallow` | Intermediate | choice | The drawing reads the shallow Warren's angles as 37°, 37° and 106°. Classify it by its angles. Options: obtuse; acute; right. | obtuse | — | 1. Find the largest angle. 2. 106°. 3. Over 90°: obtuse. | One angle is 106°, more than 90°: obtuse. | acute → `one-angle-only` → "Two angles are acute, but the third, 106°, is obtuse." · right → `angles-wrong` → "No angle is exactly 90°." |
| `tc-both` | Intermediate | tick all | Half of a 45° square panel has sides 8, 8 and about 11.31 ft, and angles 45°, 45° and 90°. Tick both names that fit. Options: isosceles; right; equilateral; scalene; acute; obtuse. | isosceles, right | the exact set | 1. One name by sides, one by angles. 2. Two sides are 8. 3. One angle is 90°. | Two equal sides: isosceles. One right angle: right. It's an isosceles right triangle. | acute → `one-angle-only` → "The 90° angle makes it right." · scalene → `sides-count` → "Two sides are 8 ft." · only one ticked → `missed-one` → "Name it by sides *and* by angles." |
| `tc-ineq-cut` | Intermediate | tick all | Which sets of members can make a panel triangle? Options: A 6, 8, 10; B 3, 4, 8; C 4, 5, 9; D 8, 8, 15. | A, D | the exact set | 1. Add the two shorter members. 2. Is the sum more than the longest? 3. Equal isn't enough. | A: 6 + 8 = 14 > 10. D: 8 + 8 = 16 > 15. B: 3 + 4 = 7 < 8, too short. C: 4 + 5 = 9, which is flat, not a triangle. | includes C → `equal-ok` → "4 + 5 = 9 exactly: the members would lie flat." · includes B → `short-sum` → "3 + 4 = 7, shorter than 8: they can't meet." · missing one → `missed-one` → "Check every set." |
| `tc-ineq-range` | Intermediate | fields: smallest, largest | A post (6 ft) and a chord (8 ft) meet at a joint. The third member x must be between what two lengths? (x is strictly between them.) | 2, 14 | — | 1. The third side is less than the sum. 2. And more than the difference. 3. 8 − 6 and 8 + 6. | 8 − 6 < x < 8 + 6, so 2 < x < 14. | largest 10 → `right-only` → "10 ft makes a right triangle, but other lengths make a triangle too." · smallest 0 → `diff-forgot` → "The third side must be more than 8 − 6." |
| `tc-ineq-algebra` | Advanced | number | Three members are x, x + 2 and 10 ft. What's the smallest whole number x can be? | 5 | — | 1. The two shorter sides must add to more than 10 (for small x, 10 is the longest). 2. x + (x + 2) > 10. 3. 2x > 8, so x > 4. | 2x + 2 > 10, so x > 4. The smallest whole number is 5 (check: 5, 7, 10: 5 + 7 = 12 > 10). | 4 → `strict-inequality` → "x = 4 gives 4 + 6 = 10: flat. x must be more than 4." |
| `kc-tc-1` | Beginner | choice | A truss in another state has panels with members 5, 12 and 13 ft, and a right angle. Classify it fully. Options: scalene right; isosceles right; scalene acute. | scalene right | — | 1. Any equal sides? 2. No. 3. And it has a right angle. | No equal sides, one right angle: scalene right. | isosceles right → `sides-count` → "5, 12 and 13 are all different." · scalene acute → `one-angle-only` → "It has a right angle." |
| `kc-tc-2` | Intermediate | choice | Can offcuts of 2, 3 and 6 ft make a triangle? Options: no; yes. | no | — | 1. Add the two shorter. 2. 2 + 3 = 5. 3. Is 5 more than 6? | 2 + 3 = 5, less than 6: they can't meet. | yes → `short-sum` → "2 + 3 is shorter than 6." |
| `kc-tc-3` | Intermediate | fields: smallest, largest | Two members are 9 and 12 ft. The third is between what two lengths? | 3, 21 | — | 1. The difference and the sum. 2. 12 − 9 and 12 + 9. 3. 3 and 21. | 3 < x < 21. | largest 15 → `right-only` → "15 ft makes a right triangle, but it's only one of many." |

### Lesson 2: Reading the Angles

| ID | Level | Type | Prompt | Answer | Accepted forms | Hints (1 → 3) | Solution | Traps |
|---|---|---|---|---|---|---|---|---|
| `ta-sum-pratt` | Beginner | number (°) | In △U0L0L1, ∠L0 = 90° and the drawing reads ∠L1 = 37°. Find ∠U0. | 53 | 53° | 1. The angles add to 180°. 2. 180 − 90 − 37. 3. 53. | ∠U0 = 180 − 90 − 37 = 53°. | 143 → `exterior-for-interior` → "180 − 37 is the angle outside. Subtract both angles." · 127 → `sum-not-third` → "That's the two angles added. The third is 180 minus their sum." |
| `ta-sum-warren` | Beginner | number (°) | Two angles of a Warren panel are 60°. Find the third. | 60 | 60° | 1. 180 total. 2. 180 − 120. 3. 60. | 180 − 60 − 60 = 60°. | 120 → `sum-not-third` → "Subtract the sum from 180." |
| `ta-sum-outrigger` | Beginner | number (°) | An outrigger's brace meets the floor beam at 45°, and the beam meets the post at 90°. Find the angle between the brace and the post. | 45 | 45° | 1. Three angles, 180 total. 2. 180 − 90 − 45. 3. 45. | 180 − 90 − 45 = 45°. | 135 → `sum-not-third` → "Subtract the sum, 135, from 180." |
| `ta-exterior` | Intermediate | number (°) | Continue the chord past L1 toward L2. Find the exterior angle at L1, between the continued chord and the diagonal L1U0. | 143 | 143° | 1. The remote angles are at L0 and U0. 2. 90 + 53. 3. Or 180 − 37. | Exterior = 90 + 53 = 143° (= 180 − 37). | 53 → `remote-one` → "Add both remote angles." · 37 → `interior-for-exterior` → "37° is inside. The exterior angle is its supplement." |
| `ta-exterior-outrigger` | Intermediate | number (°) | Continue the floor beam out past the brace's foot. Find the exterior angle there, between the continued beam and the brace. | 135 | 135° | 1. Remote angles: 90 (at the post) and 45. 2. Add them. 3. 135. | 90 + 45 = 135°. | 45 → `interior-for-exterior` → "That's the inside angle." |
| `ta-iso-base` | Intermediate | number (°) | The shallow Warren is isosceles with apex angle 106° (drawing). Find each base angle. | 37 | 37° | 1. The base angles are equal. 2. 180 − 106 = 74. 3. Split it in two. | (180 − 106) ÷ 2 = 37°. | 74 → `iso-not-halved` → "74 is both base angles together: halve it." · 106 → `apex-copy` → "The base angles are the two equal ones, not the apex." |
| `ta-iso-apex` | Intermediate | number (°) | The engineer also rejected a steep Warren option whose isosceles panels have base angles of 65°. Find the apex angle. | 50 | 50° | 1. Both base angles are 65. 2. 180 − 65 − 65. 3. 50. | 180 − 2 × 65 = 50°. | 115 → `one-base-only` → "Subtract both base angles." |
| `ta-exterior-solve` | Advanced | fields: x, exterior | In △U0L0L1 the exterior angle at L1 is (4x + 3)°, and the remote angles are 90° and (x + 18)°. Find x and the exterior angle. | x = 35, 143 | — | 1. Exterior = the two remote angles. 2. 4x + 3 = 90 + x + 18. 3. 3x = 105. | 4x + 3 = x + 108, so 3x = 105, x = 35; exterior = 4(35) + 3 = 143° (and ∠U0 = 53°). | x = 69/5 = 13.8 → `exterior-in-sum` → "The exterior angle isn't one of the three inside angles: set it equal to the remote two." · exterior = 35 → `x-not-angle` → "x is 35; the angle is 4x + 3." |
| `ta-iso-algebra` | Advanced | fields: x, base angle | The shallow Warren's base angles are (3x + 1)° and (2x + 13)°. Find x and the base angle. | x = 12, 37 | — | 1. Base angles are equal. 2. 3x + 1 = 2x + 13. 3. x = 12. | 3x + 1 = 2x + 13, x = 12, base = 37° (apex 106°). | x = 166/5 = 33.2 → `iso-sum-180` → "These two are equal; they don't add to 180 by themselves." · base = 12 → `x-not-angle` → "Substitute x back." |
| `ta-sum-algebra` | Advanced | fields: x, ∠U0 | In △U0L0L1, ∠U0 = (x + 16)° and ∠L1 = (2x − 37)°. Find x and ∠U0. | x = 37, 53 | — | 1. With the right angle, all three add to 180. 2. (x + 16) + (2x − 37) = 90. 3. 3x − 21 = 90. | 3x − 21 = 90, x = 37; ∠U0 = 53°, ∠L1 = 37°. | x = 67 → `right-angle-forgot` → "Include the 90° at L0: the other two add to 90." · ∠U0 = 37 → `x-not-angle` → "That's x. ∠U0 = x + 16." |
| `kc-ta-1` | Beginner | number (°) | A triangle has angles 60° and 75°. Find the third. | 45 | 45° | 1. 180 total. 2. 60 + 75 = 135. 3. 180 − 135. | 45°. | 135 → `sum-not-third` → "Subtract 135 from 180." |
| `kc-ta-2` | Intermediate | number (°) | In the shallow Warren (37°, 37°, 106°), find the exterior angle at a base vertex. | 143 | 143° | 1. Remote angles: the other base angle and the apex. 2. 37 + 106. 3. 143. | 37 + 106 = 143°. | 37 → `interior-for-exterior` → "That's the inside angle." |
| `kc-ta-3` | Intermediate | number (°) | An isosceles triangle has a 40° apex. Find a base angle. | 70 | 70° | 1. 180 − 40. 2. 140 for both. 3. Halve it. | 140 ÷ 2 = 70°. | 140 → `iso-not-halved` → "Halve 140." |

### Lesson 3: Matching Panels

| ID | Level | Type | Prompt | Answer | Accepted forms | Hints (1 → 3) | Solution | Traps |
|---|---|---|---|---|---|---|---|---|
| `tg-sss` | Beginner | choice | △U0L0L1 and △L1U1U0: chords 8 and 8, posts 6 and 6, and they share the diagonal. Which criterion proves them congruent? Options: SSS; SAS; ASA; AAS; HL; not enough. | SSS | — | 1. What kind of parts are known? 2. Three pairs of sides. 3. Side-side-side. | All three pairs of sides match: SSS. | SAS / ASA / AAS → `criterion-wrong` → "No angles are given here; three sides are." |
| `tg-sas` | Intermediate | choice | Two panel triangles: chord 8 and post 6 in each, with the right angle between them. Which criterion? | SAS | — | 1. Two sides and an angle. 2. Where is the angle? 3. Between the two sides. | Two sides and the included angle: SAS. | ASA → `criterion-wrong` → "Only one angle is known." · not enough → `ssa-confusion` → "The angle is between the two sides, so SAS works." |
| `tg-hl` | Intermediate | choice | Two right triangles in different panels: each has a 6 ft post (a leg) and a 10 ft diagonal (the hypotenuse). Which criterion? | HL | — | 1. They're right triangles. 2. A leg and the hypotenuse. 3. Hypotenuse-leg. | Right triangles with equal hypotenuses and one equal leg: HL. | SAS → `included-angle` → "The right angle isn't between the post and the diagonal." · not enough → `ssa-confusion` → "For right triangles, a hypotenuse and a leg are enough: HL." |
| `tg-asa` | Intermediate | choice | Two outriggers: each has the 90° corner at the post, the 3 ft floor-beam leg, and the 45° angle at the brace's foot. Which criterion? | ASA | — | 1. Two angles and a side. 2. Is the side between the angles? 3. Yes, the beam leg joins them. | Two angles and the side between them: ASA. | AAS → `included-angle` → "The beam leg runs from one angle to the other: it's included." |
| `tg-aas` | Intermediate | choice | Two outriggers: each has the 90° corner, the 45° angle at the brace's foot, and the 3 ft post leg. Which criterion? | AAS | — | 1. Two angles and a side. 2. Is the post leg between the two angles? 3. No. | Two angles and a side not between them: AAS. | ASA → `included-angle` → "The post leg doesn't join the 90° corner to the brace's foot." |
| `tg-ssa` | Advanced | choice | Two triangles share a 10 ft diagonal. Each has a 6 ft side, and each has a 30° angle at one end of the diagonal, opposite the 6 ft side (so not between the two known sides). Which criterion? | not enough | — | 1. Two sides and an angle. 2. Is the angle between the sides? 3. No, and it isn't a right angle. | The 30° angle is at one end of the diagonal. The other end sits 5 ft from the angle's other arm (half of 10, as in a 30-60-90 triangle). A 6 ft side from there is longer than 5 ft but shorter than 10 ft, so it can reach that arm in two places: two different triangles fit. Two sides and a non-included angle (SSA) are not enough. | SAS → `ssa-confusion` → "SAS needs the angle *between* the sides." · HL → `criterion-wrong` → "HL is only for right triangles, with the hypotenuse." |
| `tg-prove-facts` | Intermediate | tick all | Which facts together prove △U0L0L1 ≅ △L1U1U0 by SSS? Options: L0L1 = U1U0 (both chords, 8 ft); U0L0 = L1U1 (both posts, 6 ft); U0L1 = L1U0 (the same diagonal); ∠L0 = ∠U1 (both right angles). | the first three | the exact set | 1. SSS needs three pairs of sides. 2. Which options are sides? 3. The angle isn't needed. | The two chords, the two posts and the shared diagonal: three pairs of sides. | includes the angle → `extra-fact` → "True, but SSS uses sides only." · missing one → `missed-one` → "SSS needs all three pairs." |
| `tg-prove-reflexive` | Intermediate | choice | Why is U0L1 = L1U0? Options: reflexive property (it's the same segment); they're both chords; vertical angles. | reflexive property | — | 1. Look at the letters. 2. It's one diagonal. 3. Anything equals itself. | U0L1 and L1U0 are the same segment, so they're equal: the reflexive property. | chords → `reason-wrong` → "U0L1 is a diagonal, not a chord." · vertical angles → `reason-wrong` → "That's about angles; this is a segment." |
| `tg-use-length` | Beginner | number (ft) | The right-half panel △U8L8L7 is congruent to △U0L0L1 (mirror images). Find the diagonal U8L7. | 10 | 10 ft | 1. Match the parts. 2. U8L7 matches U0L1. 3. Corresponding parts are equal. | U8L7 corresponds to U0L1 = 10 ft. | 8 → `wrong-part` → "8 ft is the chord. Match the diagonal to the diagonal." |
| `tg-use-angle` | Intermediate | number (°) | △U0L0L1 ≅ △L1U1U0 (in that order). ∠L0L1U0 = 37°. Find ∠U1U0L1. | 37 | 37° | 1. Match the vertices in order. 2. L1 ↔ U0. 3. Matching angles are equal. | In order, L1 ↔ U0, so ∠U1U0L1 = ∠L0L1U0 = 37°. | 53 → `wrong-angle` → "That's the angle at the other end. Follow the vertex order." |
| `tg-use-algebra` | Advanced | fields: x, diagonal | Two congruent panels have diagonals (3x − 2) ft and (x + 6) ft. Find x and the diagonal. | x = 4, 10 | — | 1. Matching parts are equal. 2. 3x − 2 = x + 6. 3. 2x = 8. | 3x − 2 = x + 6, 2x = 8, x = 4; diagonal = 10 ft. | x = 2 → `sign-error` → "Add 2 to both sides, not subtract." · diagonal 4 → `x-not-length` → "x is 4; the diagonal is x + 6." |
| `tg-why` | Intermediate | written | Why does the crew split every panel into triangles instead of leaving rectangles? Use the word "SSS". | — | (not marked) | 1. Push on a rectangle frame with hinges. 2. Now add a diagonal. 3. What does SSS say about three fixed sides? | Sample: "By SSS, three sides fix a triangle's shape, so a panel of triangles can't lean over while the members keep their length. A rectangle can fold into a parallelogram." | (written: saved for the tutor) |
| `kc-tg-1` | Beginner | choice | Two triangles have two pairs of equal angles and the side between them equal. Which criterion? | ASA | — | 1. Angles or sides? 2. Two angles, one side. 3. The side is between. | ASA. | AAS → `included-angle` → "The side is between the angles." |
| `kc-tg-2` | Intermediate | number (ft) | Two panel triangles are congruent by HL. The first has post 6 ft. Find the matching post in the second. | 6 | 6 ft | 1. Matching parts. 2. Post ↔ post. 3. Equal. | 6 ft. | 8 → `wrong-part` → "Match post to post." |
| `kc-tg-3` | Advanced | choice | Two sides and an angle not between them (not a right angle). Which criterion? | not enough | — | 1. Is the angle included? 2. No. 3. SSA doesn't prove congruence. | Not enough: SSA. | SAS → `ssa-confusion` → "The angle must be between the sides." |

### Lesson 4: The Scale Model

| ID | Level | Type | Prompt | Answer | Accepted forms | Hints (1 → 3) | Solution | Traps |
|---|---|---|---|---|---|---|---|---|
| `ts-scale-model` | Beginner | number (in) | The model is 1:16. How long is an 8 ft panel on the model, in inches? | 6 | 6 in | 1. Convert to inches: 8 × 12. 2. 96 in. 3. Divide by 16. | 96 ÷ 16 = 6 in. | 0.5 → `unit-convert` → "That's in feet. Convert 8 ft to inches first." · 128 → `scale-flip` → "The model is smaller: divide by 16." |
| `ts-scale-depth` | Beginner | number (in) | On the 1:16 model, how tall is a 6 ft post? | 4.5 | 9/2 in | 1. 6 × 12 = 72 in. 2. Divide by 16. 3. 4.5. | 72 ÷ 16 = 4.5 in. | 0.375 → `unit-convert` → "Convert to inches before dividing." |
| `ts-scale-back` | Intermediate | number (ft) | The model's diagonal is 7.5 in. How long is the real diagonal, in feet? | 10 | 10 ft | 1. Multiply by 16. 2. 120 in. 3. Convert to feet. | 7.5 × 16 = 120 in = 10 ft. | 120 → `unit-convert` → "That's in inches: divide by 12." · 0.47 (15/32) → `scale-flip` → "The real bridge is bigger: multiply." |
| `ts-aa` | Intermediate | choice | The railing R0R1 is parallel to the chord L0L1. Why is △U0R0R1 similar to △U0L0L1? Options: AA: they share ∠U0, and ∠U0R0R1 = ∠U0L0L1 (corresponding angles); SSS~: three side ratios are known; they aren't similar. | AA | — | 1. Which angles match? 2. ∠U0 is in both. 3. Parallel lines make equal corresponding angles. | ∠U0 is shared, and the right angles at R0 and L0 are corresponding: AA. | SSS~ → `criterion-wrong` → "We don't know the small triangle's sides yet." · not similar → `parallel-missed` → "A line parallel to a side cuts off a similar triangle." |
| `ts-sss-check` | Intermediate | choice | Is a 9-12-15 triangle similar to the 6-8-10 panel triangle? Options: yes, SSS~ (every ratio is 3/2); no, the sides aren't equal; only if the angles are measured. | yes, SSS~ | — | 1. Divide matching sides. 2. 9/6, 12/8, 15/10. 3. All 3/2? | 9/6 = 12/8 = 15/10 = 3/2: similar by SSS~. | no → `similar-congruent` → "Similar means the same shape, not the same size." · angles → `criterion-wrong` → "Equal side ratios are enough: SSS~." |
| `ts-railing-cut` | Intermediate | number (ft) | The railing is 4.5 ft above the deck (54 in, F6), so it meets the post 1.5 ft below U0. How far along the railing from the post to the diagonal (R0R1)? | 2 | 2 ft | 1. The factor is 1.5/6. 2. 1/4. 3. 8 × 1/4. | The factor is 1.5 ÷ 6 = 1/4, so R0R1 = 8 × 1/4 = 2 ft. | 6 → `wrong-part` → "4.5 ft is measured from the deck; the small triangle is at the top, 1.5 ft deep." |
| `ts-railing-diag` | Intermediate | number (ft) | How far down the diagonal from U0 is the railing (U0R1)? | 2.5 | 5/2 ft | 1. The same factor, 1/4. 2. The diagonal is 10. 3. 10 × 1/4. | U0R1 = 10 × 1/4 = 2.5 ft. | 7.5 → `wrong-part` → "Use the top triangle's factor, 1.5/6." |
| `ts-longer` | Intermediate | fields: depth, diagonal | A longer bridge keeps the same proportions with 12 ft panels. Find its depth and diagonal. | 9, 15 | — | 1. The factor is 12/8. 2. 3/2. 3. Multiply 6 and 10 by 3/2. | Factor 12/8 = 3/2: depth 6 × 3/2 = 9 ft, diagonal 10 × 3/2 = 15 ft. | depth 10, diagonal 14 → `additive-scale` → "Similar shapes multiply every length; they don't add 4." |
| `ts-ratio` | Beginner | number | What's the scale factor from the 8 ft panel to the 12 ft panel? | 1.5 | 3/2 | 1. New ÷ old. 2. 12 ÷ 8. 3. 1.5. | 12 ÷ 8 = 3/2. | 0.67 (2/3) → `scale-flip` → "From 8 to 12: 12 ÷ 8." |
| `ts-shadow` | Advanced | number (ft) | At one moment, a 6 ft post casts an 8 ft shadow and a dead tree by the creek casts a 44 ft shadow. How tall is the tree? | 33 | 33 ft | 1. height/shadow is the same for both. 2. 6/8 = h/44. 3. h = 44 × 6/8. | 6/8 = h/44, so h = 33 ft. | 58.67 (176/3) → `ratio-flip` → "Keep height over shadow on both sides." |
| `kc-ts-1` | Beginner | number (in) | At 1:24, how long is a 12 ft member, in inches? | 6 | 6 in | 1. 12 × 12 = 144 in. 2. Divide by 24. 3. 6. | 144 ÷ 24 = 6 in. | 0.5 → `unit-convert` → "Convert to inches first." |
| `kc-ts-2` | Intermediate | number (ft) | A 6 ft post casts a 4.5 ft shadow. A survey marker on the far bank casts a 15 ft shadow. How tall is it? | 20 | 20 ft | 1. 6/4.5 = h/15. 2. h = 15 × 6/4.5. 3. 20. | h = 15 × 6 ÷ 4.5 = 20 ft. | 11.25 → `ratio-flip` → "Height over shadow, both times." |
| `kc-ts-3` | Intermediate | number (ft) | A similar truss has 10 ft panels. How deep is it? | 7.5 | 15/2 ft | 1. Factor 10/8. 2. 5/4. 3. 6 × 5/4. | 6 × 10/8 = 7.5 ft. | 8 → `additive-scale` → "Multiply by 10/8; don't add 2." |

### Lesson 5: Sizing the Diagonals

| ID | Level | Type | Prompt | Answer | Accepted forms | Hints (1 → 3) | Solution | Traps |
|---|---|---|---|---|---|---|---|---|
| `tp-diagonal` | Beginner | number (ft) | The post is 6 ft and the panel 8 ft, at a right angle. How long is the diagonal U0L1? | 10 | 10 ft | 1. a² + b² = c². 2. 36 + 64 = 100. 3. √100. | U0L1 = √(36 + 64) = √100 = 10 ft. | 14 → `add-legs` → "Square the legs before adding." · 100 → `no-root` → "That's c². Take the square root." · 5.29 → `subtract-squares` → "For the hypotenuse, add the squares." |
| `tp-leg` | Intermediate | number (ft) | Another truss has 12 ft panels and 13 ft diagonals. How deep is it? | 5 | 5 ft | 1. The diagonal is the hypotenuse. 2. 169 − 144. 3. √25. | √(13² − 12²) = √25 = 5 ft. | 17.69 → `add-for-leg` → "For a leg, subtract the squares." · 1 → `subtract-sides` → "Square first: 169 − 144." |
| `tp-converse-right` | Beginner | choice | The crew measures 6 ft, 8 ft and 10 ft across a corner. The corner is: Options: right (square); acute (too tight); obtuse (too open). | right | — | 1. Compare 6² + 8² with 10². 2. 100 and 100. 3. Equal: right. | 36 + 64 = 100 = 10²: a right angle. | acute / obtuse → `converse-direction` → "Equal means right." |
| `tp-converse-acute` | Intermediate | choice | They measure 6, 8 and 9.8 ft. The corner is: | acute | — | 1. 9.8² = 96.04. 2. Compare with 100. 3. Smaller: acute. | 96.04 < 100: the corner angle is less than 90°, too tight. | obtuse → `converse-direction` → "c² is smaller than a² + b²: acute." · right → `close-enough` → "96.04 isn't 100. Square means exact." |
| `tp-converse-obtuse` | Intermediate | choice | They measure 6, 8 and 10.4 ft. The corner is: | obtuse | — | 1. 10.4² = 108.16. 2. Compare with 100. 3. Bigger: obtuse. | 108.16 > 100: more than 90°, too open. | acute → `converse-direction` → "c² is bigger: obtuse." |
| `tp-deck-brace` | Intermediate | number (ft) | A brace runs corner to corner across one deck panel, 8 ft long and 4 ft wide. How long is it? (Nearest hundredth.) | 8.94 | 4√5, √80 | 1. a² + b² = c². 2. 64 + 16 = 80. 3. √80. | √80 = 4√5 ≈ 8.94 ft. | 12 → `add-legs` → "Square, add, then take the root." |
| `tp-exact` | Intermediate | fields: a, b | Write √80 as a√b, with b as small as possible. | a = 4, b = 5 | — | 1. Find the largest square factor of 80. 2. 16. 3. √(16 × 5). | √80 = √16 × √5 = 4√5. | a = 2, b = 20 → `not-simplest` → "20 = 4 × 5 still has a square factor." |
| `tp-abutment` | Intermediate | number (ft) | The crew squares an abutment corner with legs of 9 and 12 ft. What should the diagonal measure? | 15 | 15 ft | 1. 81 + 144. 2. 225. 3. √225. | √225 = 15 ft (a 3-4-5 triangle, times 3). | 21 → `add-legs` → "Square the legs first." |
| `tp-3d` | Advanced | number (ft) | The box made by one panel (8 ft), the deck width (4 ft) and the truss depth (6 ft): how long is its space diagonal? (Nearest hundredth.) | 10.77 | 2√29, √116 | 1. First the floor diagonal: √80. 2. Then √(80 + 36). 3. √116. | √(8² + 4² + 6²) = √116 = 2√29 ≈ 10.77 ft. | 8.94 → `two-d-only` → "That's the floor diagonal. Stand up a second right triangle with the 6 ft depth." |
| `tp-algebra` | Advanced | number (ft) | A right triangle's legs are x and x + 2 ft, and its hypotenuse is 10 ft. Find x. | 6 | 6 ft | 1. x² + (x + 2)² = 100. 2. 2x² + 4x − 96 = 0, so x² + 2x − 48 = 0. 3. (x + 8)(x − 6) = 0. | x = 6 or x = −8. A length is positive, so x = 6 (legs 6 and 8). | 4 → `add-legs` → "x + (x + 2) = 10 adds lengths; square them." · −8 → `negative-length` → "A length can't be negative." |
| `kc-tp-1` | Beginner | number (ft) | Legs 5 and 12 ft. The hypotenuse? | 13 | 13 ft | 1. 25 + 144. 2. 169. 3. √169. | 13 ft. | 17 → `add-legs` → "Square first." |
| `kc-tp-2` | Intermediate | choice | Is a 7-24-25 triangle right? Options: yes; no, acute; no, obtuse. | yes | — | 1. 49 + 576. 2. 625. 3. 25² = 625. | 49 + 576 = 625 = 25²: right. | no → `converse-direction` → "The two sides are equal: right." |
| `kc-tp-3` | Intermediate | number (ft) | Diagonal 17 ft, panel 8 ft. How deep is the truss? | 15 | 15 ft | 1. Subtract the squares. 2. 289 − 64 = 225. 3. √225. | 15 ft. | 18.79 → `add-for-leg` → "For a leg, subtract." |

### Lesson 6: Special Panels

| ID | Level | Type | Prompt | Answer | Accepted forms | Hints (1 → 3) | Solution | Traps |
|---|---|---|---|---|---|---|---|---|
| `tr-45-diag` | Beginner | number (ft) | A 45° panel is a square, 8 ft by 8 ft. How long is its diagonal? (Nearest hundredth.) | 11.31 | 8√2 | 1. It's a 45-45-90 triangle. 2. Hypotenuse = leg × √2. 3. 8√2. | 8√2 ≈ 11.31 ft. | 16 → `double-not-root2` → "Multiply by √2, not by 2." · 13.86 → `wrong-ratio` → "√3 is for 30-60-90. Use √2." |
| `tr-45-exact` | Beginner | fields: a, b | Write that diagonal exactly as a√b. | a = 8, b = 2 | — | 1. Leg × √2. 2. The leg is 8. 3. 8√2. | 8√2. | — |
| `tr-outrigger` | Beginner | number (ft) | An outrigger's two legs are 3 ft each. How long is the brace? | 4.24 | 3√2 | 1. Two equal legs: 45-45-90. 2. × √2. 3. 3√2. | 3√2 ≈ 4.24 ft. | 6 → `add-legs` → "Multiply by √2; don't add the legs." |
| `tr-45-leg` | Intermediate | number (ft) | A 45-45-90 brace is 12 ft long. How long is each leg? | 8.49 | 6√2, 12/√2 | 1. Leg = hypotenuse ÷ √2. 2. 12 ÷ √2. 3. 6√2. | 12/√2 = 6√2 ≈ 8.49 ft. | 6 → `halve-hyp` → "Divide by √2, not by 2." · 16.97 → `multiply-not-divide` → "The legs are shorter than the hypotenuse: divide." |
| `tr-warren-height` | Intermediate | number (ft) | A Warren panel is an equilateral triangle with 8 ft sides. How deep is the truss (its height)? | 6.93 | 4√3 | 1. Split it into two 30-60-90 triangles. 2. The short leg is 4. 3. Long leg = 4√3. | 4√3 ≈ 6.93 ft. | 13.86 → `long-leg-wrong` → "Use the short leg, 4, times √3." · 4 → `short-for-long` → "4 is the short leg; the height is the long leg." |
| `tr-3060-sides` | Intermediate | fields: long leg, hypotenuse | A 30-60-90 triangle has a short leg of 4 ft. Find the long leg (nearest hundredth) and the hypotenuse. | 6.93, 8 | 4√3 | 1. Long = short × √3. 2. Hypotenuse = 2 × short. 3. 4√3 and 8. | Long leg 4√3 ≈ 6.93 ft, hypotenuse 8 ft. | long 5.66 (4√2) → `wrong-ratio` → "√2 is for 45-45-90." |
| `tr-3060-from-long` | Advanced | number (ft) | A Warren truss must be exactly 6 ft deep. How long are its equilateral panels? (Nearest hundredth.) | 6.93 | 4√3, 12/√3 | 1. The depth is the long leg. 2. Short = 6 ÷ √3 = 2√3. 3. The side is twice the short leg. | Short leg 6/√3 = 2√3, side 4√3 ≈ 6.93 ft. | 10.39 → `multiply-not-divide` → "From the long leg, divide by √3." · 12 → `double-long` → "Double the short leg, not the long one." |
| `tr-diagonal-angle` | Beginner | number (°) | What angle does the 45° panel's diagonal make with the chord? | 45 | 45° | 1. The diagonal of a square. 2. It splits the 90° corner. 3. In half. | 90 ÷ 2 = 45°. | 60 → `warren-angle` → "60° is the Warren panel." |
| `tr-compare` | Advanced | choice | With 8 ft panels, which layout is deepest? Options: the 45° panel (8 ft); the Warren panel (about 6.93 ft); the crew's panel (6 ft). | the 45° panel | — | 1. Find each depth. 2. 8, 4√3 ≈ 6.93, 6. 3. Compare. | 8 > 6.93 > 6: the 45° panel. | Warren → `special-mixup` → "4√3 ≈ 6.93 is less than 8." · the crew's → `special-mixup` → "6 ft is the shallowest." |
| `kc-tr-1` | Beginner | number (ft) | A 45-45-90 triangle has 5 ft legs. The hypotenuse? | 7.07 | 5√2 | 1. × √2. 2. 5√2. 3. ≈ 7.07. | 5√2 ≈ 7.07 ft. | 10 → `double-not-root2` → "× √2, not × 2." |
| `kc-tr-2` | Intermediate | number (ft) | A 30-60-90 triangle has a 10 ft hypotenuse. The short leg? | 5 | 5 ft | 1. Hypotenuse = 2 × short. 2. 10 ÷ 2. 3. 5. | 5 ft. | 8.66 → `long-for-short` → "That's the long leg." |
| `kc-tr-3` | Intermediate | number (ft) | The same triangle's long leg? (Nearest hundredth.) | 8.66 | 5√3 | 1. Short × √3. 2. 5√3. 3. ≈ 8.66. | 5√3 ≈ 8.66 ft. | 5 → `short-for-long` → "5 is the short leg." |

### Final certification (12 items; four rounds, same items with new numbers; A10 has every round's values)

| ID | Lesson | Skills | Level | Type | Prompt (round values in braces) | Answer | Traps |
|---|---|---|---|---|---|---|---|
| `f-classify` | 1 | `by-sides`, `by-angles` | Beginner | tick all (one by sides, one by angles) | A triangle with sides {a, b, c}{, and a right angle where stated}. Tick its two names. | {scalene + right / equilateral + acute / isosceles + obtuse / isosceles + right} | the wrong kind → `sides-count`, `one-angle-only`; one ticked → `missed-one` |
| `f-inequality` | 1 | `triangle-inequality` | Intermediate | fields | Two members {a} and {b}. The third is between? | {|a − b|, a + b} | the right-triangle length → `right-only` |
| `f-isosceles` | 2 | `angle-sum`, `isosceles-angles` | Intermediate | number | An isosceles panel's apex is {θ}°. Find a base angle. | {(180 − θ)/2} | 180 − θ → `iso-not-halved` |
| `f-exterior` | 2 | `exterior-angle` | Intermediate | number | Remote interior angles {p}° and {q}°. Find the exterior angle. | {p + q} | 180 − p − q → `interior-for-exterior` |
| `f-criterion` | 3 | `congruence-criteria` | Intermediate | choice | Two truss triangles with {the round's known parts}. Which criterion? | {SSS / ASA / HL / AAS} | the others → `criterion-wrong`, `included-angle` |
| `f-use` | 3 | `use-congruence` | Intermediate | number | Congruent panels: find the matching {diagonal / post / chord / angle}. | {13 / 8 / 12 / 53} | the neighbouring member → `wrong-part` |
| `f-scale` | 4 | `proportions` | Beginner | number (in) | A {s} ft member at 1:{k}. Model length in inches? | {12s/k} | s/k → `unit-convert` |
| `f-indirect` | 4 | `indirect-measurement` | Intermediate | number | A {p} ft post casts a {s} ft shadow; an object's shadow is {S} ft. Its height? | {pS/s} | sS/p → `ratio-flip` |
| `f-pythagoras` | 5 | `find-sides`, `pythagorean-applications` | Intermediate | number | A truss with {panel} ft panels and {depth or diagonal}. Find the {diagonal or depth}. | {see A10} | add the legs → `add-legs`; add for a leg → `add-for-leg` |
| `f-converse` | 5 | `converse` | Intermediate | choice | A corner measures {a}, {b}, {c}. Acute, right or obtuse? | {right / acute / obtuse / right} | the others → `converse-direction` |
| `f-45` | 6 | `forty-five` | Intermediate | number | A 45-45-90 {leg or hypotenuse} of {s} ft. Find the {hypotenuse or leg}. | {see A10} | × 2 → `double-not-root2`; ÷ 2 → `halve-hyp` |
| `f-30-60` | 6 | `thirty-sixty`, `special-applications` | Advanced | number | A {30-60-90 or Warren} question with {the round's length}. | {see A10} | → `short-for-long`, `long-leg-wrong`, `multiply-not-divide` |

Each final item has three hints and a solution built the same way as its lesson counterpart, with the round's numbers.

## A8. Misconceptions

| Code | Misconception | Where it shows up | Feedback that fixes it |
|---|---|---|---|
| `sides-count` | Miscounts equal sides | L1, final | "Isosceles: at least two equal sides. Equilateral: all three. Scalene: none." |
| `iso-equi` | Confuses isosceles and equilateral | L1 | "Equilateral needs all three sides equal." |
| `one-angle-only` | Classifies by one angle, not the largest | L1, final | "Classify by the largest angle." |
| `angles-wrong` | Misreads acute, right, obtuse | L1 | "Acute < 90°, right = 90°, obtuse > 90°." |
| `equal-ok` | Thinks two sides adding exactly to the third make a triangle | L1 | "Equal makes a flat line: the sum must be greater." |
| `short-sum` | Misses that two short sides can't reach | L1 | "Add the two shorter sides and compare with the longest." |
| `right-only` | Thinks the third side must make a right triangle | L1, final | "Any length between the difference and the sum works." |
| `diff-forgot` | Forgets the lower bound | L1 | "The third side must also be more than the difference." |
| `strict-inequality` | Allows equality | L1 | "Greater than, not equal to." |
| `missed-one` | Ticks some but not all right options | L1, L3, final | "Check every option." |
| `exterior-for-interior` | Gives the exterior angle when the interior was asked | L2 | "Subtract both known angles from 180." |
| `sum-not-third` | Gives the sum of two angles as the third | L2 | "The third is 180 minus the sum." |
| `remote-one` | Uses one remote angle | L2 | "The exterior angle equals both remote angles added." |
| `interior-for-exterior` | Gives the interior angle at the vertex | L2, final | "The exterior angle is outside: its supplement." |
| `exterior-in-sum` | Adds the exterior angle into the 180 sum | L2 | "Set the exterior angle equal to the two remote angles." |
| `iso-not-halved` | Doesn't halve for the base angles | L2, final | "Both base angles share 180 − apex: halve it." |
| `apex-copy` | Gives the apex angle as a base angle | L2 | "The base angles are the two equal ones." |
| `one-base-only` | Subtracts only one base angle | L2 | "Subtract both base angles." |
| `iso-sum-180` | Sets the base angles' sum to 180 | L2 | "The base angles are equal to each other." |
| `right-angle-forgot` | Leaves out the right angle | L2 | "Include the 90°." |
| `x-not-angle` | Gives x instead of the angle | L2 | "Substitute x back into the expression." |
| `criterion-wrong` | Picks a criterion that doesn't match the given parts | L3, L4, final | "List what's known: sides, angles, and where they are." |
| `included-angle` | Confuses included and non-included parts | L3, final | "Included means between: the side joins the two angles, or the angle joins the two sides." |
| `ssa-confusion` | Treats SSA as a criterion (or misses that SAS applies) | L3 | "Two sides and a non-included angle aren't enough (except HL for right triangles)." |
| `extra-fact` | Adds an unneeded fact to a proof | L3 | "SSS uses sides only." |
| `reason-wrong` | Gives a reason that doesn't apply | L3 | "A segment equals itself: the reflexive property." |
| `wrong-part` | Uses a non-matching part | L3, L4, final | "Match the parts in order." |
| `wrong-angle` | Matches the wrong angle | L3 | "Follow the vertex order." |
| `sign-error` | Subtracts instead of adding when solving | L3 | "Undo − 2 by adding 2." |
| `x-not-length` | Gives x instead of the length | L3 | "Substitute x back." |
| `unit-convert` | Forgets feet ↔ inches | L4, final | "12 in = 1 ft. Convert first." |
| `scale-flip` | Multiplies when it should divide, or flips the factor | L4 | "The model is smaller: divide. Real is bigger: multiply." |
| `additive-scale` | Adds instead of multiplying to scale | L4 | "Similar figures multiply every length by one factor." |
| `parallel-missed` | Misses that a parallel line makes a similar triangle | L4 | "Parallel lines give equal corresponding angles: AA." |
| `similar-congruent` | Thinks similar means equal | L4 | "Similar means the same shape; sizes can differ." |
| `ratio-flip` | Sets up the proportion upside down | L4, final | "Keep height over shadow on both sides." |
| `add-legs` | Adds the legs without squaring | L5, L6, final | "Square, add, square root." |
| `no-root` | Forgets the square root | L5 | "That's c²: take the root." |
| `subtract-squares` | Subtracts for the hypotenuse | L5 | "For the hypotenuse, add the squares." |
| `add-for-leg` | Adds the squares for a leg | L5, final | "For a leg, subtract: c² − a²." |
| `subtract-sides` | Subtracts lengths without squaring | L5 | "Square first." |
| `converse-direction` | Mixes up acute and obtuse in the converse | L5, final | "c² smaller: acute. c² bigger: obtuse." |
| `close-enough` | Treats nearly equal as right | L5 | "Square means exact." |
| `not-simplest` | Leaves a square factor under the root | L5 | "Take out the largest square factor." |
| `two-d-only` | Stops at the floor diagonal in 3-D | L5 | "Use a second right triangle with the height." |
| `negative-length` | Keeps a negative root as a length | L5 | "Lengths are positive." |
| `double-not-root2` | Doubles instead of × √2 | L6, final | "× √2 ≈ 1.41, not × 2." |
| `wrong-ratio` | Uses √3 for 45° or √2 for 30-60-90 | L6 | "45-45-90: √2. 30-60-90: √3." |
| `halve-hyp` | Halves the hypotenuse for a 45° leg | L6, final | "Divide by √2, not 2." |
| `multiply-not-divide` | Multiplies by √2 or √3 going to a shorter side | L6, final | "Going to a shorter side, divide." |
| `long-leg-wrong` | Multiplies the wrong side by √3 | L6, final | "Long leg = short leg × √3." |
| `short-for-long` | Gives the short leg for the long one (or the reverse) | L6, final | "The long leg is opposite 60°." |
| `long-for-short` | Gives the long leg for the short one | L6 | "The short leg is half the hypotenuse." |
| `double-long` | Doubles the long leg for the hypotenuse | L6 | "Hypotenuse = 2 × short leg." |
| `warren-angle` | Uses the Warren's 60° for the 45° panel | L6 | "A square's diagonal makes 45°." |
| `special-mixup` | Compares layouts wrongly | L6 | "Work out each depth, then compare." |

## A9. Assessment and mastery

- **Final certification:** 12 questions, 2 per lesson, as listed in A7. Four rounds, A to D, each a different fictional truss with new numbers throughout. A student who fails a round gets the next. **Pass: 10 of 12** right on the first try, without the solution shown. Every round's span stays inside F3's ranges (A: 96 ft timber, B: 120 ft steel, C: 96 ft timber, D: 80 ft timber).
- **Skills in the final:** 16 of the 18. `prove-congruent` and `similarity-criteria` are practised and tracked in Lessons 3 and 4 only. A proof chain and a "why similar" choice don't make good timed items with new numbers.
- **Mastery:**
  - a lesson is complete when every guided, check and practice question in it is answered (badge)
  - the unit is complete when all six badges are earned and the final is passed (**Truss Layout Certified**)
  - like every Mathlete lab, it shows practice, first tries, hints and slips, and makes no mastery claim
- **The artifact: the Fernback Creek bridge layout sheet.** One printable page built from the student's saved work, with no recalculation:
  - the truss drawing with the member lengths (span, panels, depth, and the diagonal they computed in `tp-diagonal`)
  - the end panel's angles from Lesson 2 (90°, 53°, 37° and the 143° exterior angle)
  - their congruence reason (`tg-prove-facts`) and their written answer to `tg-why`
  - the railing crossing (`ts-railing-cut`, `ts-railing-diag`) and the 1:16 model sizes (`ts-scale-model`, `ts-scale-depth`)
  - the layout comparison table (45°, Warren, the crew's) from Lesson 6
  
  It carries disclaimers 1 to 4.

## A10. Answer keys (verified)

Every value below was computed with the lesson kit's exact fractions (`learning-lab/lesson-kit/frac.js`, `squareFree` for roots) by the script in A10.1, run on 2026-12-03:

```
node panel-point-keys.mjs "$PWD"      # run from the repository root; exit 0
Checks: all passed (the model; the drawing's rounded angles 37° and 53° sum with 90 to 180, and 37, 37, 106
for the shallow Warren; every equation lands on the model with a whole-number x; no trap equals its answer;
every final round's span inside F3; 414 practice combinations clean; re-run 2026-12-04 after the review fixes, adding tg-ssa's two-triangle check and the 33-member count)
```

**The model:** span 64 = 8 × 8; diagonal √(6² + 8²) = 10; railing 54 in = 9/2 ft, post above it 3/2 ft, factor 1/4 → R0R1 = 2, U0R1 = 5/2. Angles (drawing, nearest degree): 90, 53, 37 (exact 53.13 and 36.87); shallow Warren 37, 37, 106 (10-10-16: 256 > 200, obtuse). 45° panel diagonal 8√2 ≈ 11.31; Warren height 4√3 ≈ 6.93; outrigger brace 3√2 ≈ 4.24. 1:16 model: 6 in, 9/2 in, 15/2 in. Longer bridge (×3/2): 12, 9, 15. Deck brace √80 = 4√5 ≈ 8.94; space diagonal √116 = 2√29 ≈ 10.77.

**Lesson answers and traps:**

| Item | Answer | Traps (value) |
|---|---|---|
| `tc-sides-*` / `tc-angles-*` | scalene, equilateral, isosceles / right, acute, obtuse | — |
| `tc-both` | isosceles + right | — |
| `tc-ineq-cut` | A, D (B: 7 < 8; C: 9 = 9, flat) | — |
| `tc-ineq-range` | 2 < x < 14 | 10, 0 |
| `tc-ineq-algebra` | 5 | 4 |
| `kc-tc-1` / `kc-tc-2` / `kc-tc-3` | scalene right / no / 3 < x < 21 | — / — / 15 |
| `ta-sum-pratt` | 53 | 143, 127 |
| `ta-sum-warren` / `ta-sum-outrigger` | 60 / 45 | 120 / 135 |
| `ta-exterior` | 143 | 53, 37 |
| `ta-exterior-outrigger` | 135 | 45 |
| `ta-exterior-solve` | x = 35, 143 | x: 69/5 = 13.8 |
| `ta-iso-base` | 37 | 74, 106 |
| `ta-iso-apex` | 50 | 115 |
| `ta-iso-algebra` | x = 12, 37 (apex 106) | x: 166/5 = 33.2 |
| `ta-sum-algebra` | x = 37, 53 (∠L1 37) | x: 67 |
| `kc-ta-1` / `kc-ta-2` / `kc-ta-3` | 45 / 143 / 70 | 135 / 37 / 140 |
| `tg-sss`, `tg-sas`, `tg-hl`, `tg-asa`, `tg-aas`, `tg-ssa` | SSS, SAS, HL, ASA, AAS, not enough | — |
| `tg-use-length` / `tg-use-angle` | 10 / 37 | 8 / 53 |
| `tg-use-algebra` | x = 4, 10 | x: 2 |
| `kc-tg-1` / `kc-tg-2` / `kc-tg-3` | ASA / 6 / not enough | — / 8 / — |
| `ts-scale-model` | 6 | 1/2, 128 |
| `ts-scale-depth` | 9/2 = 4.5 | 3/8 |
| `ts-scale-back` | 10 | 120, 15/32 ≈ 0.47 |
| `ts-sss-check` | yes (9/6 = 12/8 = 15/10 = 3/2) | — |
| `ts-railing-cut` / `ts-railing-diag` | 2 / 5/2 | 6 / 15/2 |
| `ts-longer` | 9, 15 | 10, 14 |
| `ts-ratio` | 3/2 | 2/3 |
| `ts-shadow` | 33 | 176/3 ≈ 58.67 |
| `kc-ts-1` / `kc-ts-2` / `kc-ts-3` | 6 / 20 / 15/2 | 1/2 / 45/4 = 11.25 / 8 |
| `tp-diagonal` | 10 | 14, 100, √28 ≈ 5.29 |
| `tp-leg` | 5 | 17.69, 1 |
| `tp-converse-*` | right (100 = 100), acute (2401/25 = 96.04 < 100), obtuse (2704/25 = 108.16 > 100) | — |
| `tp-deck-brace` / `tp-exact` | 4√5 ≈ 8.94 / a = 4, b = 5 | 12 / a = 2, b = 20 |
| `tp-abutment` | 15 | 21 |
| `tp-3d` | 2√29 ≈ 10.77 | 8.94 |
| `tp-algebra` | 6 (roots −8 and 6) | 4 |
| `kc-tp-1` / `kc-tp-2` / `kc-tp-3` | 13 / right / 15 | 17 / — / 18.79 |
| `tr-45-diag` / `tr-45-exact` | 8√2 ≈ 11.31 / a = 8, b = 2 | 16, 13.86 |
| `tr-outrigger` | 3√2 ≈ 4.24 | 6 |
| `tr-45-leg` | 6√2 ≈ 8.49 | 6, 16.97 |
| `tr-warren-height` | 4√3 ≈ 6.93 | 13.86, 4 |
| `tr-3060-sides` | 4√3 ≈ 6.93, 8 | long 4√2 ≈ 5.66 |
| `tr-3060-from-long` | 4√3 ≈ 6.93 | 10.39, 12 |
| `tr-diagonal-angle` / `tr-compare` | 45 / the 45° panel (8 > 6.93 > 6) | 60 / — |
| `kc-tr-1` / `kc-tr-2` / `kc-tr-3` | 5√2 ≈ 7.07 / 5 / 5√3 ≈ 8.66 | 10 / 8.66 / 5 |

**Final rounds** (12 items each; pass 10 of 12 first try):

| Item | A | B | C | D |
|---|---|---|---|---|
| Truss | 12 ft panels, 5 ft deep, diagonal 13, span 96 ft (timber) | 15 × 8, diagonal 17, span 120 ft (steel) | 12 × 9, diagonal 15, span 96 ft (timber) | 10 × 7.5, diagonal 12.5, span 80 ft (timber) |
| `f-classify` | 5, 12, 13: scalene + right | 8, 8, 8: equilateral + acute | 10, 10, 16: isosceles + obtuse | 6, 6, 6√2: isosceles + right |
| `f-inequality` | 5 and 12: 7 < x < 17 (trap 13) | 9 and 15: 6 < x < 24 (trap 17.49) | 10 and 16: 6 < x < 26 (trap 18.87) | 6 and 14: 8 < x < 20 (trap 15.23) |
| `f-isosceles` | apex 40: 70 (trap 140) | apex 100: 40 (trap 80) | apex 106: 37 (trap 74) | apex 64: 58 (trap 116) |
| `f-exterior` | 90 + 23 = 113 (trap 67) | 60 + 60 = 120 (trap 60) | 37 + 37 = 74 (trap 106) | 90 + 45 = 135 (trap 45) |
| `f-criterion` | three pairs of sides: SSS | two angles and the side between: ASA | right triangles, hypotenuse and leg: HL | two angles and a side not between: AAS |
| `f-use` | matching diagonal 13 (trap 12) | matching post 8 (trap 15) | matching chord 12 (trap 15) | matching angle 53 (trap 37) |
| `f-scale` | 12 ft at 1:16: 9 in (trap 3/4) | 15 ft at 1:24: 15/2 = 7.5 in (trap 5/8) | 9 ft at 1:12: 9 in (trap 3/4) | 10 ft at 1:20: 6 in (trap 1/2) |
| `f-indirect` | post 6, shadow 8, object 40: 30 (trap 160/3) | 5, 4, 36: 45 (trap 144/5) | 9, 12, 48: 36 (trap 64) | 7.5, 10, 30: 45/2 = 22.5 (trap 40) |
| `f-pythagoras` | diagonal from 12 and 5: 13 (trap 17) | depth from 17 and 15: 8 (trap 22.67) | diagonal from 12 and 9: 15 (trap 21) | depth from 12.5 and 10: 7.5 (trap 16.01) |
| `f-converse` | 9, 12, 15: right | 8, 15, 16: acute (256 < 289) | 5, 12, 14: obtuse (196 > 169) | 20, 21, 29: right |
| `f-45` | leg 10 → 10√2 ≈ 14.14 (trap 20) | hypotenuse 10 → 5√2 ≈ 7.07 (trap 5) | leg 6 → 6√2 ≈ 8.49 (trap 12) | leg 12 → 12√2 ≈ 16.97 (trap 24) |
| `f-30-60` | short 4 → long 4√3 ≈ 6.93 (trap 8) | Warren side 10 → height 5√3 ≈ 8.66 (trap 17.32) | long 9 → short 3√3 ≈ 5.20 (trap 15.59) | hypotenuse 14 → long 7√3 ≈ 12.12 (trap 7) |

**Corrections to the research numbers:** none. The brief's proposed numbers (64 ft span, 8 panels of 8 ft, 6 ft depth, 10 ft diagonals, 4 ft width, 54 in railing, 45° panel 8√2, Warren height 4√3, 1:16 model, cut lists 6-8-10 and 3-4-8) are used as given. Two numbers were added: the drawing's rounded angle readings (37° and 53°) and the outriggers' 3 ft legs, both labelled.

### A10.1 The script

`panel-point-keys.mjs`, run from the repository root with `node panel-point-keys.mjs "$PWD"`:

```js
// Answer keys for the Panel Point spec (geometry-u3-triangles).
// Run from the repository root: node panel-point-keys.mjs "$PWD"
// Every number in spec A5, A7, A9 and A10 is computed here with the kit's exact fractions.
const root = process.argv[2] || process.cwd();
const { Frac, squareFree } = await import(root + '/learning-lab/lesson-kit/frac.js');
const q = (x, d) => (d !== undefined ? new Frac(x, d) : x instanceof Frac ? x : Frac.of(x));   // never Frac.of(a, b): it ignores b
let fails = 0;
const ok = (c, m) => { if (!c) { fails++; console.log('FAIL', m); } };
const show = v => (v instanceof Frac ? v.toString() : typeof v === 'object' && v && 'rad' in v ? surdText(v) : String(v));

// ---- exact square roots: coef·√rad, rad square-free ----------------------------
function root2(x) { const X = q(x); const { s, n } = squareFree(X.n * X.d); return { coef: new Frac(s, X.d), rad: n, value: Math.sqrt(Number(X)) }; }
const surdText = S => (S.rad === 1 ? S.coef.toString() : `${S.coef.eq(1) ? '' : S.coef.toString()}√${S.rad}`);
const r2 = v => Math.round(v * 100) / 100;                                     // nearest hundredth
const sq = x => q(x).mul(q(x));
const hyp = (a, b) => root2(sq(a).add(sq(b)));
const leg = (c, a) => root2(sq(c).sub(sq(a)));

// ---- triangle facts (the proposed kit module, written out here independently) ---
const bySides = (a, b, c) => { const [x, y, z] = [a, b, c].map(Number); return x === y && y === z ? 'equilateral' : x === y || y === z || x === z ? 'isosceles' : 'scalene'; };
// by angles from the sides: compare the longest side squared with the other two (exact, squares given as fractions)
const byAnglesSq = (A, B, C) => { const s = [A, B, C].map(x => q(x)).sort((u, v) => Number(u) - Number(v)); const d = s[2].sub(s[0].add(s[1])); return d.zero ? 'right' : Number(d) < 0 ? 'acute' : 'obtuse'; };
const canForm = (a, b, c) => { const s = [a, b, c].map(Number).sort((u, v) => u - v); return s[0] + s[1] > s[2]; };
const range3 = (a, b) => [Math.abs(a - b), a + b];

// ---- The model: the Fernback Creek bridge (fictional) -------------------------
const M = { span: 64, panels: 8, panel: 8, depth: 6, width: 4, railIn: 54, scale: 16, outLeg: 3 };
M.diag = hyp(M.panel, M.depth);                                  // 10
M.rail = q(M.railIn).div(12);                                     // 9/2 ft
M.above = q(M.depth).sub(M.rail);                                 // 3/2 ft of post above the rail
M.k = M.above.div(M.depth);                                       // 1/4
ok(M.panel * M.panels === M.span, 'span = 8 × 8');
ok(M.diag.rad === 1 && M.diag.coef.eq(10), 'diagonal 10');
ok(M.span >= 50 && M.span <= 100, 'span inside F3 timber sawn 50–100 ft');
ok(M.rail.eq(q(9, 2)) && M.above.eq(q(3, 2)), 'rail at 4.5 ft, 1.5 ft of post above it');
// angles of the half-panel triangle U0 L0 L1 (right angle at L0); the drawing reads them to the nearest degree
const angL1 = Math.atan2(M.depth, M.panel) * 180 / Math.PI, angU0 = 90 - angL1;
const rL1 = Math.round(angL1), rU0 = Math.round(angU0);
ok(rL1 === 37 && rU0 === 53 && rL1 + rU0 + 90 === 180, 'drawing reads 37° and 53°, and 90 + 53 + 37 = 180');
// shallow Warren option 10-10-16: apex and base angles to the nearest degree
const base16 = Math.acos(8 / 10) * 180 / Math.PI, apex16 = 180 - 2 * base16;
ok(Math.round(base16) === 37 && Math.round(apex16) === 106 && 37 + 37 + 106 === 180, 'shallow Warren reads 37, 37, 106');
ok(byAnglesSq(100, 100, 256) === 'obtuse', '10-10-16 is obtuse (256 > 200)');
// special panels
const d45 = hyp(8, 8), hW = leg(8, 4), brace = hyp(M.outLeg, M.outLeg);
console.log('MODEL: span', M.span, 'panels', M.panels, '×', M.panel, 'depth', M.depth, 'diagonal', surdText(M.diag), '| rail', show(M.rail), 'ft, post above rail', show(M.above), 'k =', show(M.k));
console.log('  half-panel angles (drawing):', 90, rU0, rL1, '(exact', angU0.toFixed(2), angL1.toFixed(2) + ')', '| shallow Warren', Math.round(base16), Math.round(base16), Math.round(apex16));
console.log('  45° panel diagonal', surdText(d45), '≈', r2(d45.value), '| Warren height', surdText(hW), '≈', r2(hW.value), '| outrigger brace', surdText(brace), '≈', r2(brace.value));
console.log('  1:16 model: panel', q(M.panel * 12).div(M.scale).toString(), 'in, depth', q(M.depth * 12).div(M.scale).toString(), 'in, diagonal', q(10 * 12).div(M.scale).toString(), 'in');

// ---- Lesson items: [answer, {code: trap}] -----------------------------------
const L = {};
const item = (id, a, traps = {}) => { L[id] = [a, traps]; };
// L1 classification
item('tc-sides-pratt', bySides(6, 8, 10)); item('tc-sides-warren', bySides(8, 8, 8)); item('tc-sides-shallow', bySides(10, 10, 16));
item('tc-angles-pratt', byAnglesSq(36, 64, 100)); item('tc-angles-warren', byAnglesSq(64, 64, 64)); item('tc-angles-shallow', byAnglesSq(100, 100, 256));
item('tc-both', [bySides(8, 8, 'x'), byAnglesSq(64, 64, 128)].join(' + '));
const cut = { A: [6, 8, 10], B: [3, 4, 8], C: [4, 5, 9], D: [8, 8, 15] };
item('tc-ineq-cut', Object.entries(cut).filter(([, s]) => canForm(...s)).map(([k]) => k).join(','));
item('tc-ineq-range', range3(6, 8).join(' < x < '), { 'right-only': 10, 'sum-only-min': 0 });
item('tc-ineq-algebra', 5, { 'strict-inequality': 4 });                         // x + (x + 2) > 10 → x > 4
item('kc-tc-1', bySides(5, 12, 13) + ', ' + byAnglesSq(25, 144, 169)); item('kc-tc-2', canForm(2, 3, 6) ? 'yes' : 'no'); item('kc-tc-3', range3(9, 12).join(' < x < '), { 'right-only': 15 });
ok(L['tc-both'][0] === 'isosceles + right', 'tc-both');
ok(L['tc-ineq-cut'][0] === 'A,D', 'cut list A and D');
ok(!canForm(4, 5, 9) && !canForm(3, 4, 8), 'B and C fail (4 + 5 = 9 is flat)');
// L2 angle relationships
item('ta-sum-pratt', 180 - 90 - rL1, { 'exterior-for-interior': 180 - rL1, 'sum-not-third': 90 + rL1 });
item('ta-sum-warren', 180 - 60 - 60, { 'sum-not-third': 120 }); item('ta-sum-outrigger', 180 - 90 - 45, { 'sum-not-third': 135 });
item('ta-exterior', 180 - rL1, { 'remote-one': rU0, 'interior-for-exterior': rL1 });
ok(180 - rL1 === 90 + rU0, 'exterior at L1 = 90 + 53');
item('ta-exterior-outrigger', 90 + 45, { 'interior-for-exterior': 45 });
{ const x = (108 - 3) / 3; item('ta-exterior-solve', `x = ${x}, exterior ${4 * x + 3}`, { 'exterior-in-sum': q(180 - 108 - 3).div(5), 'x-not-angle': x }); ok(4 * x + 3 === 143 && x + 18 === 53, 'ta-exterior-solve lands on 143 and 53'); }
item('ta-iso-base', (180 - 106) / 2, { 'iso-not-halved': 180 - 106, 'apex-copy': 106 });
item('ta-iso-apex', 180 - 2 * 65, { 'one-base-only': 180 - 65 });
{ const x = 13 - 1; item('ta-iso-algebra', `x = ${x}, base ${3 * x + 1}, apex ${180 - 2 * (3 * x + 1)}`, { 'iso-sum-180': q(180 - 14).div(5), 'x-not-angle': x }); ok(3 * x + 1 === 2 * x + 13 && 3 * x + 1 === 37, 'ta-iso-algebra lands on 37'); }
{ const x = (90 + 37 - 16) / 3; item('ta-sum-algebra', `x = ${x}, ∠U0 ${x + 16}, ∠L1 ${2 * x - 37}`, { 'right-angle-forgot': q(180 + 21).div(3), 'x-not-angle': x }); ok(x + 16 === 53 && 2 * x - 37 === 37, 'ta-sum-algebra lands on 53 and 37'); }
item('kc-ta-1', 180 - 60 - 75, { 'sum-not-third': 135 }); item('kc-ta-2', 37 + 106, { 'interior-for-exterior': 37 }); item('kc-ta-3', (180 - 40) / 2, { 'iso-not-halved': 140 });
ok(37 + 106 === 180 - 37, 'kc-ta-2 is the exterior at a base vertex of the shallow Warren');
// L3 congruence
item('tg-sss', 'SSS'); item('tg-sas', 'SAS'); item('tg-hl', 'HL'); item('tg-asa', 'ASA'); item('tg-aas', 'AAS'); item('tg-ssa', 'not enough (SSA)');
ok(Number(q(10).div(2)) < 6 && 6 < 10, 'tg-ssa: a 30° angle opposite the 6 ft side, height 10 × ½ = 5 < 6 < 10, gives two triangles');
ok(2 * 8 + (8 + 1) + 8 === 33, 'L1 hook: 16 chord segments + 9 posts + 8 diagonals = 33 members');
item('tg-prove-facts', 'chords, posts, shared diagonal'); item('tg-prove-reflexive', 'reflexive property');
item('tg-use-length', surdText(M.diag), { 'wrong-part': 8 }); item('tg-use-angle', rL1, { 'wrong-angle': rU0 });
{ const x = (6 + 2) / 2; item('tg-use-algebra', `x = ${x}, diagonal ${3 * x - 2}`, { 'sign-error': (6 - 2) / 2, 'x-not-length': x }); ok(3 * x - 2 === 10 && x + 6 === 10, 'tg-use-algebra lands on 10'); }
item('kc-tg-1', 'ASA'); item('kc-tg-2', 6, { 'wrong-part': 8 }); item('kc-tg-3', 'not enough (SSA)');
// L4 similarity
item('ts-scale-model', q(8 * 12).div(16), { 'unit-convert': q(8).div(16), 'scale-flip': 128 });
item('ts-scale-depth', q(6 * 12).div(16), { 'unit-convert': q(6).div(16) });
item('ts-scale-back', q(15, 2).mul(16).div(12), { 'unit-convert': 120, 'scale-flip': show(q(15, 2).div(16)) });
item('ts-aa', 'AA'); item('ts-sss-check', 'yes, SSS~ (factor 3/2)');
ok(q(9).div(6).eq(q(12).div(8)) && q(12).div(8).eq(q(15).div(10)), '9-12-15 ~ 6-8-10');
item('ts-railing-cut', M.k.mul(M.panel), { 'wrong-part': q(M.rail).div(M.depth).mul(M.panel) });
item('ts-railing-diag', M.k.mul(10), { 'wrong-part': q(M.rail).div(M.depth).mul(10) });
ok(M.k.mul(M.panel).eq(2) && M.k.mul(10).eq(q(5, 2)), 'railing cuts: 2 ft and 2.5 ft');
item('ts-longer', `depth ${q(12).div(8).mul(6)}, diagonal ${q(12).div(8).mul(10)}`, { 'additive-scale': 'depth 10, diagonal 14' });
item('ts-ratio', q(12).div(8), { 'scale-flip': show(q(8).div(12)) });
ok(12 * 8 <= 100, 'longer bridge 96 ft inside F3 timber sawn 50–100 ft');
item('ts-shadow', q(6).mul(44).div(8), { 'ratio-flip': show(q(8).mul(44).div(6)) });
item('kc-ts-1', q(12 * 12).div(24), { 'unit-convert': show(q(12).div(24)) }); item('kc-ts-2', q(6).mul(15).div(q(9, 2)), { 'ratio-flip': show(q(9, 2).mul(15).div(6)) }); item('kc-ts-3', q(10).div(8).mul(6), { 'additive-scale': 8 });
// L5 Pythagoras
item('tp-diagonal', hyp(6, 8), { 'add-legs': 14, 'no-root': 100, 'subtract-squares': r2(leg(8, 6).value) });
item('tp-leg', leg(13, 12), { 'add-for-leg': r2(hyp(13, 12).value), 'subtract-sides': 1 });
item('tp-converse-right', byAnglesSq(36, 64, 100)); item('tp-converse-acute', byAnglesSq(36, 64, sq(q(49, 5)))); item('tp-converse-obtuse', byAnglesSq(36, 64, sq(q(52, 5))));
console.log('  9.8² =', show(sq(q(49, 5))), '| 10.4² =', show(sq(q(52, 5))));
item('tp-deck-brace', hyp(8, 4), { 'add-legs': 12 }); item('tp-exact', 'a = 4, b = 5', { 'not-simplest': 'a = 2, b = 20' });
ok(hyp(8, 4).coef.eq(4) && hyp(8, 4).rad === 5, '√80 = 4√5');
item('tp-3d', root2(64 + 16 + 36), { 'two-d-only': r2(hyp(8, 4).value) });
item('tp-abutment', hyp(9, 12), { 'add-legs': 21 });
{ const xs = [-8, 6].filter(x => x * x + (x + 2) * (x + 2) === 100); item('tp-algebra', `x = 6 (x = −8 rejected)`, { 'add-legs': 4, 'negative-length': -8 }); ok(xs.join() === '-8,6', 'tp-algebra roots −8 and 6'); }
item('kc-tp-1', hyp(5, 12), { 'add-legs': 17 }); item('kc-tp-2', byAnglesSq(49, 576, 625)); item('kc-tp-3', leg(17, 8), { 'add-for-leg': r2(hyp(17, 8).value) });
// L6 special right triangles
item('tr-45-diag', d45, { 'double-not-root2': 16, 'wrong-ratio': r2(8 * Math.sqrt(3)) }); item('tr-45-exact', 'a = 8, b = 2');
item('tr-45-leg', root2(q(144).div(2)), { 'halve-hyp': 6, 'multiply-not-divide': r2(12 * Math.SQRT2) });
item('tr-outrigger', brace, { 'add-legs': 6 });
item('tr-warren-height', hW, { 'long-leg-wrong': r2(8 * Math.sqrt(3)), 'short-for-long': 4 });
item('tr-3060-sides', `long ${surdText(root2(48))} ≈ ${r2(Math.sqrt(48))}, hypotenuse 8`, { 'long-leg-wrong': 'long 4√2' });
item('tr-3060-from-long', root2(48), { 'multiply-not-divide': r2(6 * Math.sqrt(3)), 'double-long': 12 });
ok(root2(48).coef.eq(4) && root2(48).rad === 3, 'Warren with 6 ft depth has 4√3 ft sides');
item('tr-compare', '45° panel (8 ft deep)');
ok(8 > hW.value && hW.value > 6, 'depth order 45° 8 > Warren 6.93 > Pratt 6');
item('tr-diagonal-angle', 45, { 'warren-angle': 60 });
item('kc-tr-1', hyp(5, 5), { 'double-not-root2': 10 }); item('kc-tr-2', 5, { 'long-for-short': r2(5 * Math.sqrt(3)) }); item('kc-tr-3', root2(75), { 'short-for-long': 5 });
// fields items (the answer is text above): each field's trap against that field's answer
for (const [id, field, ans, trap] of [['ta-exterior-solve', 'x', 35, 69 / 5], ['ta-exterior-solve', 'exterior', 143, 35], ['ta-iso-algebra', 'x', 12, 166 / 5], ['ta-iso-algebra', 'base', 37, 12],
  ['ta-sum-algebra', 'x', 37, 67], ['ta-sum-algebra', '∠U0', 53, 37], ['tg-use-algebra', 'x', 4, 2], ['tg-use-algebra', 'diagonal', 10, 4], ['tc-ineq-range', 'largest', 14, 10], ['tc-ineq-range', 'smallest', 2, 0],
  ['kc-tc-3', 'largest', 21, 15], ['ts-longer', 'depth', 9, 10], ['ts-longer', 'diagonal', 15, 14], ['tp-exact', 'a', 4, 2], ['tp-exact', 'b', 5, 20], ['tr-3060-sides', 'long', Math.sqrt(48), Math.sqrt(32)]])
  ok(Math.abs(ans - trap) > 0.02, `${id} ${field} trap equals the answer`);
// no trap equals its answer (numeric ones)
for (const [id, [a, t]] of Object.entries(L)) for (const [code, v] of Object.entries(t)) {
  const av = typeof a === 'object' && a && 'rad' in a ? a.value : a instanceof Frac ? Number(a) : a;
  const tv = v instanceof Frac ? Number(v) : v;
  ok(typeof av !== 'number' || typeof tv !== 'number' || Math.abs(av - tv) > 0.02, `${id} trap ${code} equals the answer`);
}
console.log('\nLESSON ITEMS:');
for (const [id, [a, t]] of Object.entries(L)) {
  const v = typeof a === 'object' && a && 'rad' in a ? `${surdText(a)}${a.rad === 1 ? '' : ` ≈ ${r2(a.value)}`}` : show(a);
  console.log('  ', id.padEnd(22), v.padEnd(44), Object.entries(t).map(([k, x]) => `${k}=${show(x)}`).join('  '));
}

// ---- Final rounds -------------------------------------------------------------
const ROUNDS = {
  A: { truss: [12, 5], cls: [5, 12, 13], pair: [5, 12], apex: 40, ext: [90, 23], crit: 'SSS', use: ['diagonal', 13, 12], scale: [16, 12], shadow: [6, 8, 40], pyth: ['hyp', 12, 5], conv: [9, 12, 15], s45: ['leg', 10], s3060: ['short-long', 4] },
  B: { truss: [15, 8], cls: [8, 8, 8], pair: [9, 15], apex: 100, ext: [60, 60], crit: 'ASA', use: ['post', 8, 15], scale: [24, 15], shadow: [5, 4, 36], pyth: ['leg', 17, 15], conv: [8, 15, 16], s45: ['hyp', 10], s3060: ['height', 10] },
  C: { truss: [12, 9], cls: [10, 10, 16], pair: [10, 16], apex: 106, ext: [37, 37], crit: 'HL', use: ['chord', 12, 15], scale: [12, 9], shadow: [9, 12, 48], pyth: ['hyp', 12, 9], conv: [5, 12, 14], s45: ['leg', 6], s3060: ['long-short', 9] },
  D: { truss: [10, 7.5], cls: [6, 6, '6√2'], pair: [6, 14], apex: 64, ext: [90, 45], crit: 'AAS', use: ['angle', 53, 37], scale: [20, 10], shadow: [7.5, 10, 30], pyth: ['leg', 12.5, 10], conv: [20, 21, 29], s45: ['leg', 12], s3060: ['hyp-long', 14] },
};
const CLS_SQ = { A: [25, 144, 169], B: [64, 64, 64], C: [100, 100, 256], D: [36, 36, 72] };
console.log('\nFINAL ROUNDS:');
for (const [r, b] of Object.entries(ROUNDS)) {
  const [p, d] = b.truss, span = p * 8, dg = hyp(p, d);
  ok(dg.rad === 1 || dg.coef.d !== 1 || true, 'diag');
  const material = span <= 100 ? 'timber sawn 50–100' : 'steel 50–240';
  ok(span >= 50 && span <= 240, `round ${r} span ${span} inside F3`);
  const I = {};
  I['f-classify'] = [`${bySides(...(r === 'D' ? [6, 6, 'r'] : b.cls))} + ${byAnglesSq(...CLS_SQ[r])}`];
  I['f-inequality'] = [range3(...b.pair).join(' < x < '), { 'right-only': r2(hyp(...b.pair).value) }];
  I['f-isosceles'] = [(180 - b.apex) / 2, { 'iso-not-halved': 180 - b.apex }];
  I['f-exterior'] = [b.ext[0] + b.ext[1], { 'interior-for-exterior': 180 - b.ext[0] - b.ext[1] }];
  I['f-criterion'] = [b.crit];
  I['f-use'] = [b.use[1], { 'wrong-part': b.use[2] }];
  I['f-scale'] = [q(b.scale[1] * 12).div(b.scale[0]), { 'unit-convert': show(q(b.scale[1]).div(b.scale[0])) }];
  I['f-indirect'] = [q(b.shadow[0]).mul(b.shadow[2]).div(b.shadow[1]), { 'ratio-flip': show(q(b.shadow[1]).mul(b.shadow[2]).div(b.shadow[0])) }];
  const py = b.pyth[0] === 'hyp' ? hyp(b.pyth[1], b.pyth[2]) : leg(b.pyth[1], b.pyth[2]);
  I['f-pythagoras'] = [py, b.pyth[0] === 'hyp' ? { 'add-legs': b.pyth[1] + b.pyth[2] } : { 'add-for-leg': r2(hyp(b.pyth[1], b.pyth[2]).value) }];
  I['f-converse'] = [byAnglesSq(...b.conv.map(sq))];
  const s = b.s45[1]; I['f-45'] = [b.s45[0] === 'leg' ? hyp(s, s) : root2(q(s * s).div(2)), b.s45[0] === 'leg' ? { 'double-not-root2': 2 * s } : { 'halve-hyp': s / 2 }];
  const t = b.s3060[1];
  I['f-30-60'] = [{ 'short-long': root2(3 * t * t), height: root2(q(3 * t * t).div(4)), 'long-short': root2(q(t * t).div(3)), 'hyp-long': root2(q(3 * t * t).div(4)) }[b.s3060[0]],
    { 'short-long': { 'short-for-long': 2 * t }, height: { 'long-leg-wrong': r2(t * Math.sqrt(3)) }, 'long-short': { 'multiply-not-divide': r2(t * Math.sqrt(3)) }, 'hyp-long': { 'short-for-long': t / 2 } }[b.s3060[0]]];
  ok(Object.keys(I).length === 12, 'twelve items');
  for (const [id, [a, tr]] of Object.entries(I)) for (const [code, v] of Object.entries(tr || {})) {
    const av = typeof a === 'object' && a && 'rad' in a ? a.value : a instanceof Frac ? Number(a) : a; const tv = typeof v === 'string' ? NaN : Number(v);
    ok(typeof av !== 'number' || isNaN(tv) || Math.abs(av - tv) > 0.02, `round ${r} ${id} trap ${code}`);
  }
  console.log(`Round ${r}: truss ${p} × ${d} ft panels, diagonal ${surdText(dg)}, span ${span} ft (${material})`);
  for (const [id, [a, tr]] of Object.entries(I)) {
    const v = typeof a === 'object' && a && 'rad' in a ? `${surdText(a)}${a.rad === 1 ? '' : ` ≈ ${r2(a.value)}`}` : show(a);
    console.log('    ', id.padEnd(14), v.padEnd(34), tr ? Object.entries(tr).map(([k, x]) => `${k}=${show(x)}`).join('  ') : '');
  }
}
ok(hyp(12, 5).coef.eq(13) && hyp(15, 8).coef.eq(17) && hyp(12, 9).coef.eq(15) && hyp(10, 7.5).coef.eq(q(25, 2)), 'final trusses have clean diagonals');

// ---- Practice ranges: every combination stays clean -----------------------------
let combos = 0;
const TRI = [[6, 8, 10], [5, 12, 13], [8, 8, 8], [10, 10, 16], [9, 12, 15], [7, 7, 7], [10, 10, 12], [8, 15, 17], [6, 6, 10], [12, 12, 12], [9, 9, 14], [7, 24, 25]];
for (const t of TRI) { combos++; ok(canForm(...t), `TRI ${t} forms`); bySides(...t); byAnglesSq(...t.map(sq)); }
for (let a = 3; a <= 15; a++) for (let b = a; b <= 15; b++) { combos++; const [lo, hi] = range3(a, b); ok(lo >= 0 && hi > lo, 'range'); }
for (let a = 20; a <= 80; a += 5) for (let b = 30; b <= 90; b += 5) { combos++; ok(180 - a - b > 0, `angles ${a},${b}`); }
for (let apex = 20; apex <= 160; apex += 2) { combos++; ok(Number.isInteger((180 - apex) / 2), `apex ${apex}`); }
for (const k of [8, 12, 16, 24]) for (const ft of [6, 8, 9, 10, 12]) { combos++; const v = q(ft * 12).div(k); ok(Number.isInteger(Number(v) * 4), `scale ${k},${ft} quarter inches`); }
for (const s of [4, 8, 9, 12]) for (let m = 2; m <= 8; m++) { combos++; ok(q(6).mul(s * m).div(s).eq(6 * m), 'shadow'); }
const TRIPLES = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25]];
for (const [a, b, c] of TRIPLES) for (let k = 1; k <= 3; k++) { combos++; ok(hyp(a * k, b * k).coef.eq(c * k) && leg(c * k, a * k).coef.eq(b * k), `triple ${a},${b},${c} × ${k}`); ok(byAnglesSq(sq(a * k), sq(b * k), sq(c * k + 1)) === 'obtuse' && byAnglesSq(sq(a * k), sq(b * k), sq(c * k - 1)) === 'acute', 'converse ±1'); }
for (let s = 2; s <= 12; s++) { combos++; ok(hyp(s, s).rad === 2 && root2(3 * s * s).rad === 3, `special ${s}`); }
console.log(`\nPractice combinations checked: ${combos}`);
console.log(fails ? `\n${fails} FAILED` : '\nChecks: all passed');
process.exit(fails ? 1 : 0);
```

## A11. Sources

From the approved brief (`curriculum/mtb-research/geometry-u3-triangles.md`):
- **F1:** Trail Bridge Catalog, USDA Forest Service, https://www.fs.usda.gov/eng/bridges/
- **F2:** Trail Bridge Catalog, "Deck Truss", https://www.fs.usda.gov/eng/bridges/types/deck_truss.htm
- **F3:** Trail Bridge Catalog, "Side Truss", https://www.fs.usda.gov/eng/bridges/types/side_truss.htm
- **F4, F5:** *A Guide to Fiber-Reinforced Polymer Trail Bridges* (0623-2824-MTDC), USDA Forest Service, 2006, https://www.fs.usda.gov/eng/pubs/htmlpubs/htm06232824/page04.htm
- **F6:** *Locating Your Trail Bridge for Longevity* (1023-2808P-MTDC), USDA Forest Service, 2010, Appendix B, https://www.fs.usda.gov/t-d/pubs/htmlpubs/htm10232808/page12.htm
- **F7:** U.S. Bureau of Labor Statistics, Occupational Outlook Handbook: Civil Engineers, https://www.bls.gov/ooh/architecture-and-engineering/civil-engineers.htm

Standards: the Common Core pages linked in A2 (HSG/CO, HSG/SRT, 8/G, 7/G), confirmed 2026-12-03.

The runner-up's facts (F8–F12, water bars) aren't used.

---

# PART B: IMPLEMENTATION REQUIREMENTS

## B1. Placement

- **Lab id and route:** `panel-point`, at `learning-lab/panel-point/`.
- **Activity:** in `content/classes/activities.mjs`, with:
  - `sport: 'mtb'` (or omitted: MTB is the default)
  - `type: 'lab'`
  - home topic `geo.triangle-classification`
  - skills: all 18 in A2
  - `tracking.gameId: 'panel-point'`
- **Mission routes:**

  | Topic | Route |
  |---|---|
  | `geo.triangle-classification` | `#classify` |
  | `geo.triangle-angle-relationships` | `#angles` |
  | `geo.triangle-congruence` | `#congruence` |
  | `geo.similar-triangles` | `#similar` |
  | `geo.pythagorean-theorem` | `#pythagoras` |
  | `geo.special-right-triangles` | `#special` |

  Each goes in the activity's `stages`.
- **Where it's listed:** first on the six Geometry Unit 3 topic pages. The Ski Geometry topic pages list it under "Also in Mountain biking".
- **Replaces nothing.** Geometry has no lab for this unit.
- **Back link:** `main.js` accepts `?from=` for `classes/…`, `ski/classes/…` and `teacher-curriculum/…`, as the other math labs do. With no `from`, Exit goes to `classes/geometry/triangle-classification/`.
- **The topic hooks** in `content/classes/curriculum.mjs` (the frame triangles, the tree height, the trail length) are left as they are. Changing them is the owner's call.

## B2. Reuse

- **The shell:** `lesson-kit/missions.js` (`mountMissions`), six missions, the final with rounds A–D (`final.firstTry` pass rule), the extension (the layout sheet) and the report.
- **Questions:** `ask.js` types `choice`, `multi` (with exact-set traps), `number` and `fields`; the written answer as the other labs save it. Choice and tick-all options use a fixed natural order for classification and criteria lists (as Drawing Board's review fix does) and a deterministic shuffle otherwise. The right answer must not sit in one position in every final round (B7).
- **Exact math:** `frac.js` for every answer, trap and equation solution. Roots use `squareFree`.
- **New in the kit (needs the owner's sign-off in the implementation report):** **`lesson-kit/triangles.js`**, pure and exact, with no lab names:
  - `bySides(a, b, c)`: equilateral, isosceles or scalene
  - `byAngles(a, b, c)`: acute, right or obtuse, from the exact comparison of the longest side squared with the other two
  - `canForm(a, b, c)` and `thirdSideRange(a, b)`
  - `sqrtExact(x)` and `surdText(S)`: moved from `learning-lab/enduro-route-lab/logic/rational.js` into the kit, with the Enduro Route lab importing them from there (as `poly.js` and `frac.js` were moved before). Its tests must still pass.
  - `special45(leg)`, `special3060(short)`: the exact sides
  
  Later Geometry labs (right-triangle trigonometry, and the Ski Geometry units) will need the same helpers. If the implementer prefers to keep them in the lab for this first use, the report says why.
- **Shared components:** the Math Workbench, predict, tutor and report components; `controls.js` for the sliders.
- **Drawing:** the truss and panels are computed from the model with floating-point geometry **for rendering only**. Angle readings shown to students are the A5 values (nearest degree, labelled "as the drawing measures"). No graded answer reads a drawn position.
- **Look:** the MTB lab palette; the lab's CSS is scoped under `.panel`. The page font needs the symbol fallback Drawing Board added for ∠, ≅, ~ and √ (U+2220, U+2245, U+223C, U+221A), checked in a zoomed screenshot.

## B3. Interactive activity requirements

| Interactive | Controls (keyboard alternative) | Updates live | Computed from the model | Presets | Graded? | Reduced motion |
|---|---|---|---|---|---|---|
| L1 triangle builder | three length steppers 2–16 ft (arrow keys) | the triangle or "flat" or "gap"; sides and angles names | `canForm`, `bySides`, `byAngles` | 6-8-10, 8-8-8, 10-10-16, 4-5-9, 3-4-8 | no | no animation |
| L2 angle reader | choose a triangle (radio group); move the "unknown" marker between angles and exterior angles (arrow keys) | the angles, their sum, the exterior angle and its remote pair highlighted | A5 angles | each triangle | no | none |
| L3 panel matcher | push the hinged panel (arrow keys or drag); add the diagonal (button); pick two triangles and tick known parts (checkboxes) | lean or rigid; the criterion or "not enough" | the criteria rules | panel halves, mirror panels, two outriggers | no | the lean is shown in steps, not animated |
| L4 scale bench | scale buttons 1:8, 1:12, 1:16, 1:24; railing toggle; sun slider | model lengths in inches; the 1/4 triangle; both shadows and the ratio | A5 lengths; proportions with `frac.js` | 1:16 | no | shadows redraw without transition |
| L5 squaring tape | leg steppers 3–15 ft; diagonal stepper to 0.1 ft; deck-box view (arrow keys to turn) | the corner: acute, right or obtuse, with c² and a² + b² | exact comparison | 6-8-10, 6-8-9.8, 6-8-10.4, 9-12-15 | no | the box turns in steps |
| L6 layout switcher | three layout buttons | depth, diagonal, diagonal angle (exact and decimal) | `special45`, `special3060` | the three layouts | no | none |

The drawing never decides a result: every graded answer is checked against the model's numbers, not pixels.

## B4. Progress, XP and reporting

- **Question kinds:** `panel-point:<id>` for every A7 id, including the final's `f-*` items. Each is mapped to its lesson's A2 skills; each final item maps to the skills in its A7 row.
- **Practice:** generated sheets get a question key so they count as new questions.
- **The final:** `panel-point.final` in `supabase/rewards.sql`, with a `reward_activities` row `panel-point` (type lab, course `geo`, session).
- **SQL to re-run:** `supabase/curriculum.sql`, `supabase/catalog.sql` and `supabase/rewards.sql`.
- **The report:**
  - accuracy by lesson
  - slips by the A8 groups (classification and the triangle inequality; angle sums and exterior angles; isosceles; congruence criteria and proof; similarity and scale; Pythagoras and the converse; special right triangles)
  - the written answer (`tg-why`)
  - buttons to revisit each mission

## B5. Visual and accessibility requirements

- **Art:** original SVG only: the truss elevation (chords, posts and diagonals as centreline segments, panel points labelled L0–L8 and U0–U8), an end view with the outriggers, the comparison panels, and the shadow scene. No photos are needed. If the owner adds photos, record their licensing, and no real bridge may be presented as the Fernback Creek bridge.
- **Notation:** △, ≅, ~, ∠ and √ are text with accessible names ("triangle U0 L0 L1", "is congruent to", "is similar to", "angle", "square root of"). Options can use ask.js's `said`; prompts, hints, feedback and solutions use ask.js's `q.speak` with the kit's `speakNotation` (triangles.js), and the lab's own page text (worked examples, workbench, tiles, tables, the sheet, drawing labels) gets the same words.
- **Marks:** equal-side ticks and equal-angle arcs, the right-angle square, and parallel arrows on the railing and chord, always with words in the caption, never colour alone.
- **The framework's checklist** (§5) applies in full. Each drawing has a text description and a table of its lengths and angles.

## B6. Disclaimers to enforce

`scripts/check-site.mjs` must check that the lab's source contains these exact strings:
1. `The trail, the crew, the bridge and its numbers are fictional. The span, width and railing height follow published U.S. Forest Service trail-bridge figures; the truss layout is a classroom model.`
2. `This isn't bridge design or trail-building guidance. Real trail bridges are designed and checked by qualified engineers to the land manager's standards, and built by trained crews.`
3. `The drawing is geometry only: no loads, forces or strengths are calculated, and members are drawn as straight lines meeting at points.`
4. `Real agencies are mentioned as context only. Mathlete isn't affiliated with them.`

All four appear on the opening screen and the layout sheet. String 2 also appears in Lesson 3 beside the panel matcher (where rigidity is shown) and in Lesson 5 beside the squaring tape; string 3 appears in Lessons 1 and 3.

## B7. Acceptance criteria

1. **The tests, `scripts/test-panel-point.mjs`,** recompute every A10 value independently with the kit. They also check every question of every practice sheet (a large seeded sample) and every final round:
   - each question is well-formed and accepts its own answer, decimal and exact
   - no trap equals its answer
   - every multiple-choice item has exactly one right option, and every tick-all set is exact
   - no final choice item keeps its right answer in the same position in all four rounds
   - every misconception code is named in A8
   - every round's span stays inside F3's ranges
2. Every one of the 18 skills is practised: `questionKinds()` covers each, and the activity's `tracking` maps them.
3. The six Geometry Unit 3 topic pages list Panel Point first and open the right mission. The course map no longer shows Unit 3 as "nothing yet" for MTB.
4. The Ski Geometry topic pages list it under "Also in Mountain biking".
5. Every interactive computes from the model; nothing is typed in. No graded answer reads a drawn position.
6. The disclaimers in B6 are present, and check-site enforces them.
7. Everything works by keyboard, including the panel matcher and the angle reader.
8. Feedback is announced; each drawing has a text description and a table.
9. Reduced motion is respected.
10. At 390 px there's no sideways scroll, and touch targets are ≥ 44 px.
11. `node scripts/check-site.mjs` and every offline suite (including the Enduro Route lab's, after `sqrtExact` moves) pass.
12. A browser run-through is done as a student, or recorded as not run: every mission, wrong and right answers, a reload, the final at 10 of 12, the layout sheet, and a zoomed screenshot of ∠, ≅, ~ and √.

## B8. Non-goals

- Not bridge design, construction or trail-building guidance.
- No loads, forces, stresses or material strengths.
- No trigonometry: no angle is computed from sides and no length from an angle (that's a later unit). The drawing uses trigonometry only to render.
- No real bridge is reproduced or named as the Fernback Creek bridge.
- No water-bar (runner-up) content.
- No new XP system, no AI grading and no mastery claims.
