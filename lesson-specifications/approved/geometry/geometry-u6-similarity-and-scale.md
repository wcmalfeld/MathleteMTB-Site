---
slug: geometry-u6-similarity-and-scale
sport: mtb
stage: spec
status: approved
approved_by: owner
approved_on: 2026-12-06
approval_note: "Approved in chat: “I approve the spec, go with your recommendations” (authoring decisions kept as drafted: the names Quad Sheet, Cinder Ridge Trail Alliance and Mara Quinn; lessons in story order, Scale Drawings → Proportional Reasoning → Similar Figures → Scale Factors; topic hooks left as they are; pass 10 of 12; the two-page Pocket Ride Map with page 1 at actual 1:12,000 size)"
previous: curriculum/mtb-research/geometry-u6-similarity-and-scale.md
---

# Lesson specification: Quad Sheet: The Cinder Ridge Ride Map

**Mathlete MTB · Geometry · Unit 6: Similarity and Scale**

> Built from the approved research brief (`previous` above). Gate A was approved 2026-12-06 with "I approve the map concept, go with your recommendations". That covers:
> - the concept: map a fictional ridge to scale, from a USGS-style 1:24,000 sheet to a printed ride map and a raised-relief model
> - fictional names proposed here, at the spec stage (A1; the owner can change them at Gate B)
> - a **pocket ride map**, not a trailhead kiosk panel, to stay clear of Wayfinder's trailhead loop map
> - US customary units at 1:24,000 (inches and feet), with no metric side note
>
> **Rules:**
> - Follow `curriculum/mathlete-philosophy.md` and `curriculum/teaching-framework.md`.
> - Every number is computed and checked (§A10).
> - Real-world claims come only from the brief's verified facts, cited by ID (F1–F7).
>
> **Part A is the educational content and Part B is the software requirements.** Educators review Part A; the implementer builds both.
>
> **Authoring decisions** (the owner can overrule any at Gate B):
> - **The lessons run Scale Drawings → Proportional Reasoning → Similar Figures → Scale Factors.** The course map lists the topics in the opposite order (Scale Factors first). This order follows the story: read the map, set up the proportions behind it, prove the enlargement is similar, then scale areas and volumes. Each topic page still opens its own lesson directly.
> - **One model runs through all four lessons:** the same triangle of trails on the same sheet (A5).
> - **The final has 12 items, three per lesson,** and covers all 12 skills. Pass: **10 of 12** on the first try (83%).
> - **No new kit module is needed.** `transforms.js` (`dilate`, `translate`), `frac.js` and `triangles.js` (`hypotenuse`) do the math (B2).
> - **The brief's classroom numbers were adjusted** so they fit one consistent map (A10, "Corrections to the research numbers").

---

# PART A: EDUCATIONAL CONTENT

## A1. Metadata

| Field | Value |
|---|---|
| Sport | Mathlete MTB (`mtb`) |
| Course | Geometry (`geo`) |
| Unit | 6: Similarity and Scale |
| Lessons | 1. Scale Drawings (`geo.scale-drawings`) · 2. Proportional Reasoning (`geo.proportional-reasoning`) · 3. Similar Figures (`geo.similar-figures`) · 4. Scale Factors (`geo.scale-factors`) |
| Module name | **Quad Sheet: The Cinder Ridge Ride Map** (short name **Quad Sheet**). Lab id `quad-sheet`. No lab, lesson or file in `curriculum/lesson-library/`, `content/`, `learning-lab/` or `scripts/` uses "Quad Sheet", "Cinder Ridge" or "Mara Quinn" (checked 2026-12-06). "Quad" is the mappers' short name for a USGS quadrangle map (F1's FAQ is titled "Why are USGS topographic maps called 'quadrangles'?"). |
| Student role | Volunteer mapper for the **Cinder Ridge Trail Alliance** (fictional), working from the alliance's 1:24,000 sheet. **Mara Quinn**, the alliance's map coordinator (fictional), sends the jobs. |
| Artifact | **The Cinder Ridge Pocket Ride Map:** the student's 1:12,000 map, printed at actual size on a Letter page to fold into a pocket, with a second page holding the trail legend and the relief-model card (A9). |
| Estimated time | 35 minutes per lesson (4 lessons), 20 minutes for the final, 10 for the ride map: about 2 hours 50 minutes |
| Levels | Beginner · Intermediate · Advanced (the neutral labels the Geometry labs use) |

## A2. Standards and learning objectives

Standards were confirmed on the official Common Core site (thecorestandards.org) on 2026-12-06, on the 7.G, 7.RP, 8.G, HSG-SRT, HSG-MG, HSG-GMD and HSN-Q pages.
- **Volume ratios:** no standard names the ratio of volumes of similar solids (k³). The nearest are HSG-GMD.A.3 (volume formulas to solve problems) and HSG-MG.A.1 (modelling objects with geometric shapes), marked "related".

| Lesson | Skill id | Objective (student-facing) | Standard |
|---|---|---|---|
| 1 | `geo.scale-drawings.read-scale` | I can read a map scale like 1:24,000 and turn it into "1 inch = 2,000 feet". | [7.G.A.1](https://www.thecorestandards.org/Math/Content/7/G/) (compute actual lengths from a scale drawing); [HSN-Q.A.1](https://www.thecorestandards.org/Math/Content/HSN/Q/) (use units to guide the solution) |
| 1 | `geo.scale-drawings.make-scale-drawing` | I can redraw the trail map at a different scale and find the new scale and lengths. | [7.G.A.1](https://www.thecorestandards.org/Math/Content/7/G/) (reproduce a scale drawing at a different scale) |
| 1 | `geo.scale-drawings.map-distances` | I can find real trail distances from map lengths, including a loop and a straight-line diagonal, in feet and miles. | [7.G.A.1](https://www.thecorestandards.org/Math/Content/7/G/); [8.G.B.7](https://www.thecorestandards.org/Math/Content/8/G/) (Pythagorean theorem in real-world problems); [HSN-Q.A.1](https://www.thecorestandards.org/Math/Content/HSN/Q/) |
| 2 | `geo.proportional-reasoning.set-up-proportions` | I can set up a proportion with matching units in matching places, and solve it. | [7.RP.A.2](https://www.thecorestandards.org/Math/Content/7/RP/) (a, c: test and represent proportional relationships); [7.RP.A.3](https://www.thecorestandards.org/Math/Content/7/RP/) |
| 2 | `geo.proportional-reasoning.side-splitter` | I can use the triangle proportionality theorem to find a missing length, and its converse to decide whether a connector is parallel. | [HSG-SRT.B.4](https://www.thecorestandards.org/Math/Content/HSG/SRT/) (a line parallel to one side of a triangle divides the other two proportionally); [HSG-SRT.B.5](https://www.thecorestandards.org/Math/Content/HSG/SRT/) |
| 2 | `geo.proportional-reasoning.proportion-applications` | I can use proportions to solve map problems, including the map's own accuracy standard. | [7.RP.A.3](https://www.thecorestandards.org/Math/Content/7/RP/); [HSG-MG.A.3](https://www.thecorestandards.org/Math/Content/HSG/MG/) (apply geometric methods to design problems) |
| 3 | `geo.similar-figures.test-similarity` | I can decide whether two triangles or two rectangles are similar by checking every pair of sides. | [HSG-SRT.A.2](https://www.thecorestandards.org/Math/Content/HSG/SRT/) (similarity by transformations; proportional sides, equal angles); [8.G.A.4](https://www.thecorestandards.org/Math/Content/8/G/) |
| 3 | `geo.similar-figures.missing-measures` | I can find a missing side or angle of a similar figure. | [HSG-SRT.B.5](https://www.thecorestandards.org/Math/Content/HSG/SRT/) (similarity criteria to solve problems); [HSG-SRT.A.3](https://www.thecorestandards.org/Math/Content/HSG/SRT/) (AA) |
| 3 | `geo.similar-figures.similarity-transformations` | I can describe the dilation and translation that carry the sheet onto the pocket map, and find where a point goes. | [HSG-SRT.A.1](https://www.thecorestandards.org/Math/Content/HSG/SRT/) (a, b: properties of dilations); [HSG-SRT.A.2](https://www.thecorestandards.org/Math/Content/HSG/SRT/); [8.G.A.4](https://www.thecorestandards.org/Math/Content/8/G/) |
| 4 | `geo.scale-factors.find-scale-factor` | I can find the scale factor between two maps or two models, enlarging or reducing. | [HSG-SRT.A.1.b](https://www.thecorestandards.org/Math/Content/HSG/SRT/) (lengths change by the scale factor); [7.G.A.1](https://www.thecorestandards.org/Math/Content/7/G/) |
| 4 | `geo.scale-factors.perimeter-area-ratios` | I can use the fact that perimeters scale by k and areas by k², on paper and on the ground. | [7.G.A.1](https://www.thecorestandards.org/Math/Content/7/G/) (actual areas from a scale drawing); related: [HSG-GMD.A.3](https://www.thecorestandards.org/Math/Content/HSG/GMD/) |
| 4 | `geo.scale-factors.volume-ratios` | I can use the fact that volumes of similar solids scale by k³, and explain why a model with vertical exaggeration isn't similar. | Related: [HSG-GMD.A.3](https://www.thecorestandards.org/Math/Content/HSG/GMD/) (volume formulas for prisms); [HSG-MG.A.1](https://www.thecorestandards.org/Math/Content/HSG/MG/) (model objects with shapes) |

All 12 skills of the unit appear.

## A3. Prerequisite knowledge

| Needed | Taught in | How Quad Sheet helps a student who lacks it |
|---|---|---|
| Ratios, unit rates and converting inches, feet and miles (12 in = 1 ft, 5,280 ft = 1 mi) | Grade 6–7 ratios; Algebra 1 Unit 1 (Dream Line Project) | Lesson 1's Math Workbench shows the conversion chain 24,000 in → ÷ 12 → 2,000 ft, and every miles item names 5,280. |
| Solving a proportion (cross-multiplying, or scaling a ratio) | Grade 7; Algebra 1 Unit 2 (Dream Line Goes Pro) | Lesson 2 opens with two worked proportions before any theorem. |
| The Pythagorean theorem | Geometry Unit 3: Triangles (`geo.pythagorean-theorem`; Panel Point) | Return Run's length uses a 3-4-5 triangle (1.5, 2, 2.5 in), recapped in Lesson 1. |
| Similar triangles: the criteria, proportional sides, indirect measurement | Geometry Unit 3 (`geo.similar-triangles`: `similarity-criteria`, `proportions`, `indirect-measurement`; Panel Point) | Lesson 3 recaps AA and "all three ratios equal" with a link to Panel Point. |
| Corresponding angles with parallel lines | Geometry Unit 1 (`geo.angle-relationships`; Drawing Board) | Lesson 2's side-splitter worked example marks the corresponding angles at S and Q. |
| Rectangles and their sides | Geometry Unit 4 (`geo.properties-of-quadrilaterals`; Wayfinder) | The map window and the Letter page are rectangles; Lesson 3 compares their side ratios. |
| Dilations and translations on a grid | Geometry Unit 5 (`geo.dilations`, `geo.translations`; Halfturn) | Lesson 3 recaps "multiply both coordinates by k" and "add the vector", with a link to Halfturn. |

## A4. Real-world sport context

**The scenario.** The Cinder Ridge Trail Alliance (fictional) looks after a small trail network on Cinder Ridge (fictional). Its planning map is a sheet in the style of a USGS 1:24,000 topographic map. Mara Quinn, the alliance's map coordinator (fictional), asks the student, a volunteer mapper, to:
- read the trail lengths off the sheet
- set up the proportions, check a planned connector trail, and check the sheet against its accuracy standard
- enlarge the map to 1:12,000 for a pocket ride map, and prove it's the same shape
- work out the paper and resin for the ride map and a small raised-relief model of the ridge

They finish with the **Cinder Ridge Pocket Ride Map**.

**What's real (from the brief):**
- **The scale.** USGS 7.5-minute topographic maps of the 48 contiguous states and Hawaii are published at 1:24,000: "one inch on the map equals 24,000 inches (2,000 feet) on the ground" (F1). Alaska's 7.5-minute maps are at 1:25,000 (F1).
- **The series and other scales.** The 1:24,000 series covers the 48 contiguous States and Hawaii; maps are also published at 1:100,000 and 1:250,000; Alaska's primary scale is 1:63,360, where "1 inch represents 1 mile". "The larger the map scale, the more detail shown." (F2)
- **The accuracy standard.** "At least 90 percent of horizontal points tested on a 7.5 minute, 1:24,000-scale map must be accurate to within one-fiftieth of an inch on the map (40 feet on the ground)." Elevations must be within one-half the contour interval (F3).
- **Trails on topo maps.** "If you want to download a topographic map that includes trails, then US Topo and topoBuilder are your best options"; the trail data is refreshed "every 1-3 years from Federal Land Management Agencies" (F4). "Updated USGS digital topographic maps feature more trails" (F5).
- **Relief models.** "In a raised relief map, elevation is exaggerated or scaled to make topography easier to see and understand." "Designers decide how much vertical exaggeration to apply." Models may be "CNC-milled or 3D-printed using digital elevation data" (F6).
- **Careers** (brief §8): Cartographers and Photogrammetrists "collect, analyze, and interpret geographic information"; reported job titles include Cartographer, Digital Cartographer and Mapper (O*NET 17-1021.00, F7).

**Modeling assumptions (from the brief):**
- **A1.** The map, the ridge, the trail network and their names are fictional, drawn as a USGS-style 1:24,000 map.
- **A2.** Trails are measured as straight segments between marked points. A real trail curves, so it's a little longer than the map says.
- **A3.** Map distances are horizontal. The distance ridden on a slope is a little longer.
- **A4.** The pocket map is an exact dilation of the 1:24,000 sheet (k = 2, so 1:12,000), then moved onto the page. Real map-making also redraws and relabels.
- **A5.** The relief model is first built at true scale (1:24,000 across and up), so it's similar to the ridge. A second version uses a labelled 2× vertical exaggeration, a teaching value.
- **A6.** For volume, the ridge is modelled as a simple solid (here a triangular prism). Only the ratio (k³) matters, and that holds for any shape.
- **A7.** One connector trail runs exactly parallel to one side of a triangle of trails. It's a designed teaching case.

**Fictional elements:**
- the Cinder Ridge Trail Alliance, Mara Quinn, Cinder Ridge and Cinder Knob
- the sheet, its trails (Creek Climb, Ridge Traverse, Return Run, the Middle Line connector, the Knob Loop and the Spur Loop) and every distance on it
- the sheet's 40 ft contour interval and Cinder Knob's 1,200 ft height
- the relief model, its resin volumes and its board
- the pocket ride map
- every number in the final

Real organizations (the USGS, Whiteclouds and O*NET) are named only as sources.

**Disclaimers (word for word, from the brief §10):**
1. "The ridge, its trails, the trail alliance and every distance in this lab are fictional, drawn in the style of a USGS 1:24,000 topographic map."
2. "Map distances are horizontal and measured along straight segments, so a real trail is a little longer than the map says."
3. "This lab is about scale, not route choice: it gives no riding, navigation-safety or trail advice. Real rides need current maps and local trail information."
4. "The relief model's 2× vertical exaggeration is a design choice made for this lesson, not a standard."
5. "Real organizations (the USGS and others) are named as context only; none is affiliated with Mathlete."

## A5. The central model

**The sheet** (1:24,000, so 1 map inch = 24,000 ground inches = 2,000 ft, F1). Map coordinates are in **map inches**, with the origin O at the lower-left corner of a **4 in wide × 5 in tall map window** (A1).

**The triangle of trails** (A2):

| Point | Map coordinates | What it is |
|---|---|---|
| P | (1, 1) | Cinder Ridge Trailhead |
| Q | (1, 2.5) | Knob Junction, top of Creek Climb |
| R | (3, 2.5) | Ash Saddle, end of Ridge Traverse |
| S | (1, 1.6) | the Middle Line's west end, on Creek Climb |
| U | (1.8, 1.6) | the Middle Line's east end, on Return Run |

| Trail | Map length | Ground length |
|---|---|---|
| Creek Climb, P to Q (straight north) | 1.5 in | 3,000 ft |
| Ridge Traverse, Q to R (straight east) | 2 in | 4,000 ft |
| Return Run, R to P (the diagonal) | 2.5 in (√(1.5² + 2²)) | 5,000 ft |
| **The loop** | **6 in** | **12,000 ft ≈ 2.3 mi** |
| The Middle Line, S to U (parallel to Ridge Traverse, A7) | 0.8 in | 1,600 ft |

- **The angle at the trailhead** between Creek Climb and Return Run is about 53° (53.13°). The angle at Q is 90°.
- **The side-splitter:** S cuts PQ into PS = 0.6 and SQ = 0.9 in; U cuts PR into PU = 1.0 and UR = 1.5 in. 0.6 ÷ 0.9 = 1.0 ÷ 1.5 = 2/3. △PSU is similar to △PQR with k = 0.4.
- **The loop's area** on the map is ½ × 1.5 × 2 = 1.5 sq in; on the ground 6,000,000 sq ft ≈ 0.22 sq mi.

**Other trails on the sheet** (for Lesson 3):
- **The Knob Loop:** a triangle with map sides 1.2, 1.6 and 2.0 in. It's similar to the main loop with k = 0.8.
- **The Spur Loop:** a triangle with map sides 1, 2 and 2.5 in. It isn't similar to the main loop.

**The pocket ride map** (A4):
- a dilation by **k = 2** from O, so 1:12,000 (1 in = 1,000 ft), then a translation by **⟨0.25, 0.5⟩**, which centres the 8 × 10 in map on an 8.5 × 11 in Letter page
- P → (2.25, 2.5), Q → (2.25, 5.5), R → (6.25, 5.5) in page inches
- the loop's perimeter 6 → 12 in; the window's area 20 → 80 sq in; the loop's area 1.5 → 6 sq in
- the 4 × 5 window isn't similar to the 8.5 × 11 page (4/8.5 ≠ 5/11), so the largest k that fits is 8.5 ÷ 4 = 2.125

**The relief model** (A5, A6):
- **Cinder Knob** rises 1,200 ft above the valley (fictional). At true scale (1:24,000) the model is 1,200 × 12 ÷ 24,000 = **0.6 in** tall.
- **The ridge piece** is modelled as a triangular prism: a triangle 2.5 in wide and 0.6 in tall, 4 in long. Volume ½ × 2.5 × 0.6 × 4 = **3 cu in** of resin.
- **A desk copy** at 1:48,000 (k = ½) needs 3 × ⅛ = **0.375 cu in**. **A large copy** at 1:12,000 (k = 2) needs 3 × 8 = **24 cu in**.
- **The model's board** at true scale is the 4 × 5 window, 20 sq in; the desk copy's is 5 sq in.
- **The 2× vertical exaggeration** (A5): heights × 2, lengths and widths × 1, so the ridge piece becomes 6 cu in. A similar model twice the size would be 24. The exaggerated model isn't similar to the ridge.

**Unit facts used:** 12 in = 1 ft; 5,280 ft = 1 mi (so 1 mi = 2.64 in on the sheet); 1/50 in on the sheet = 40 ft (F3); 1:63,360 means 1 in = 5,280 ft (F2).

## A6. Lessons: progressive teaching sequence

### Lesson 1: Read the Sheet (`geo.scale-drawings`)

1. **Hook:** "Mara's message: 'New riders keep asking how long the Cinder Ridge loop is. The answer is on the sheet, if you can read it. 1:24,000. Can you turn that into feet?'"
2. **Objectives:** `read-scale`, `make-scale-drawing`, `map-distances`.
3. **Concepts and explanations:**
   - **A scale is a ratio of lengths.**
     - *Simple:* 1:24,000 means 1 inch on the map is 24,000 inches on the ground. 24,000 in ÷ 12 = 2,000 ft. So 1 in = 2,000 ft (F1).
     - *Advanced:* the ratio has no units because both sides are inches. "1 in = 2,000 ft" is the same scale written in words. A scale bar shows it as a picture.
     - *Common errors:* stopping at 24,000 (inches, not feet); dividing 2,000 by the map length instead of multiplying.
   - **Map distances.**
     - *Simple:* measure on the map, multiply by 2,000 to get feet, divide by 5,280 to get miles.
     - *Advanced:* a trail measured as straight pieces gives a slightly short length (A2), and a map distance is horizontal (A3) (disclaimer 2). A straight-line distance between two points can need the Pythagorean theorem.
     - *Common errors:* adding the legs for the diagonal; leaving out a leg of the loop.
   - **Redrawing at a new scale.**
     - *Simple:* twice as big on paper means every map length doubles and the scale becomes 1:12,000.
     - *Advanced:* a bigger drawing has a *smaller* scale number, and a larger map scale shows more detail (F2).
     - *Common error:* doubling the 24,000 when the drawing gets bigger.
4. **Predict first:** "The loop looks about 6 inches around on the sheet. How far is it on the ground?" (About 6,000 ft / about 12,000 ft / about 144,000 ft / About 6 miles.) It's revealed in the interactive.
5. **Worked example:** Creek Climb.
   - **Read the scale:** 1:24,000 → 24,000 in → ÷ 12 → 1 in = 2,000 ft.
   - **Measure:** P(1, 1) to Q(1, 2.5) is 1.5 in.
   - **Convert:** 1.5 × 2,000 = 3,000 ft.
   - **In context:** that's the horizontal length (A3); the trail itself is a little longer (A2, disclaimer 2).
6. **Interactive activity: the map table.**
   - **The sheet** shows the window with its grid, contour lines and the trails. The student picks a trail (or two points) with a picker or by keyboard; a ruler readout shows the map length, and the conversion chain fills in: map in → ground in → ft → mi.
   - **A scale switch** (1:24,000 / 1:12,000 / 1:63,360) redraws the scale bar and the chain, so students see the same trail get a different map length at each scale.
   - **Discovery:** multiplying by 2,000 is the scale; the scale number gets smaller as the drawing gets bigger.
7. **Guided practice:** `sd-scale-ft`, `sd-creek`, `sd-traverse`, `sd-diagonal`, `sd-diagonal-ft`, `sd-loop-ft`, `sd-loop-mi`, `sd-mile-map`, `sd-plan`, `sd-redraw-scale`, `sd-redraw-creek`, `sd-redraw-point`, `sd-detail`, `sd-alaska` (A7).
8. **Knowledge check:** `kc-sd-1`, `kc-sd-2`, `kc-sd-3`.
9. **Independent practice: "More trails on the sheet".**
   - `p-sd-real`: a map length in quarter inches from 0.25 to 6.25 in (not 1 in), asking for the ground length in feet
   - `p-sd-pocket`: a ground length from 500 to 6,250 ft in steps of 250, asking for its length on the 1:12,000 pocket map
10. **Completion:** badge **Sheet Reader**.

### Lesson 2: Set Up the Proportion (`geo.proportional-reasoning`)

1. **Hook:** "Mara: 'We want to cut a connector, the Middle Line, straight across the loop, parallel to Ridge Traverse. How long is it, and where does it meet Return Run? And can we even trust the sheet to 40 feet?'"
2. **Objectives:** `set-up-proportions`, `side-splitter`, `proportion-applications`.
3. **Concepts and explanations:**
   - **A proportion keeps matching things in matching places.**
     - *Simple:* map ÷ ground = map ÷ ground: 1/24,000 = 1.75/g. Solve: g = 1.75 × 24,000 = 42,000 in = 3,500 ft.
     - *Advanced:* both sides of the proportion must use the same units in the same places. One scale works for every length on the sheet because the map is a scale drawing: every length is multiplied by the same number.
     - *Common errors:* flipping one side; mixing inches and feet.
   - **The triangle proportionality theorem (side-splitter).**
     - *Simple:* a line parallel to one side of a triangle cuts the other two sides in the same ratio: PS/SQ = PU/UR.
     - *Advanced:*
       - it follows from similar triangles: SU ∥ QR makes ∠PSU = ∠PQR (corresponding angles), so △PSU ~ △PQR by AA
       - the parallel piece itself uses the whole-side ratio: SU/QR = PS/PQ, not PS/SQ
       - the converse: if the ratios are equal, the line is parallel; if they aren't, it isn't
     - *Common errors:* flipping a ratio; using a part where the whole belongs.
   - **The accuracy standard (F3).**
     - *Simple:* 1/50 in on the sheet × 24,000 = 480 in = 40 ft on the ground.
     - *Advanced:* the standard is for 90% of tested points; vertical accuracy is half the contour interval (F3).
4. **Predict first:** "The Middle Line leaves Creek Climb 0.6 in up from the trailhead (Creek Climb is 1.5 in long). How far along Return Run (2.5 in long) does it meet it?" (1.0 in from the trailhead / 0.6 in / 1.5 in / Halfway.) It's revealed in the interactive.
5. **Worked example:** the Middle Line.
   - **Set up:** PS = 0.6, SQ = 0.9, PU = 1.0. Because SU ∥ QR (A7), PS/SQ = PU/UR.
   - **Solve:** 0.6/0.9 = 1.0/UR → UR = 1.0 × 0.9 ÷ 0.6 = 1.5 in → 3,000 ft.
   - **The connector's length:** SU/QR = PS/PQ = 0.6/1.5 = 0.4 → SU = 0.4 × 2 = 0.8 in → 1,600 ft.
   - **Check:** PU + UR = 1.0 + 1.5 = 2.5 = PR ✓.
6. **Interactive activity: the connector planner.**
   - The student slides S up Creek Climb (0.1 in steps, arrow keys). The Middle Line redraws parallel to Ridge Traverse; readouts show PS, SQ, PU, UR, both ratios and SU, in map inches and feet.
   - **A "tilt" toggle** lets the connector's east end move off the parallel position; the two ratios then differ and the readout says "not parallel".
   - **Discovery:** the ratios match exactly when, and only when, the connector is parallel.
7. **Guided practice:** `pr-setup`, `pr-solve-in`, `pr-solve-ft`, `pr-why-same`, `pr-accuracy`, `pr-accuracy-map`, `pr-contour`, `pr-ss-ur`, `pr-ss-ft`, `pr-ss-su`, `pr-converse`, `pr-gps` (A7).
8. **Knowledge check:** `kc-pr-1`, `kc-pr-2`, `kc-pr-3`.
9. **Independent practice: "More connectors".**
   - `p-pr-ss`: PS and SQ from 0.4 to 1.2 in and PU from 0.4 to 1.6 in (even tenths, PS ≠ SQ), kept only where UR is a whole number of tenths no more than 2.4 in (68 sets), asking for UR
   - `p-pr-reverse`: a ground length from 500 to 12,000 ft in steps of 500, asking for its length on the 1:24,000 sheet
10. **Completion:** badge **Proportion Planner**.

### Lesson 3: Same Shape, Bigger Map (`geo.similar-figures`)

1. **Hook:** "Mara: 'The sheet is too small to read on a ride break. Blow it up for a pocket map, but every angle and every trail has to stay true. Prove it's the same map.'"
2. **Objectives:** `test-similarity`, `missing-measures`, `similarity-transformations`.
3. **Concepts and explanations:**
   - **Similar figures** are related by a dilation, possibly followed by rigid motions.
     - *Simple:* same shape, different size: every angle the same, every length times the same k.
     - *Advanced:* the pocket map is the sheet dilated by 2 from O, then translated by ⟨0.25, 0.5⟩ onto the page (A4). The order matters: translating first and then dilating moves the map to a different place.
     - *Common errors:* doing only one of the two steps; scaling the angles.
   - **Testing similarity.**
     - *Simple:* sort both triangles' sides, divide each pair; similar only if all three ratios are equal.
     - *Advanced:* for triangles, AA is enough. For rectangles, matching angles aren't enough: the side ratios must match too. A map stretched to fill a page (×2.125 across, ×2.2 up) isn't similar.
     - *Common errors:* checking only two pairs; "it fits" taken as "it's similar".
   - **Missing measures.**
     - *Simple:* find k from one matching pair, then multiply.
     - *Advanced:* k from big to small is less than 1; the angle doesn't change.
4. **Predict first:** "On the pocket map, every trail is twice as long. What happens to the 53° angle at the trailhead?" (Stays 53° / Doubles to 106° / Halves / Depends on the page.) It's revealed in the interactive.
5. **Worked example:** the trailhead on the pocket map.
   - **Dilate:** P(1, 1) × 2 → (2, 2).
   - **Translate:** (2, 2) + ⟨0.25, 0.5⟩ → (2.25, 2.5).
   - **Check:** Creek Climb runs from (2.25, 2.5) to Q′(2.25, 5.5), 3 in long, twice 1.5 ✓; at 1:12,000 that's 3,000 ft, the same trail ✓.
6. **Interactive activity: the enlarger.**
   - **A k slider** (0.5 to 2.5, steps of 0.125) and **a move pad** (arrow keys, 0.25 in steps) place the dilated map on a Letter page outline. Readouts: k, the image of P, Q and R, the loop's side lengths and angles, the side ratios, and "fits the page" ✓/✗.
   - **A "stretch to fill" button** applies 2.125 across and 2.2 up; the ratio readout shows the mismatch and the "similar?" readout says no.
   - **The loop tester:** the student drops the Knob Loop or the Spur Loop next to the main loop and sees the three ratios side by side.
   - **Discovery:** angles never change under a dilation; similarity needs every ratio equal.
7. **Guided practice:** `sf-image-p`, `sf-image-r`, `sf-sequence`, `sf-angle`, `sf-side`, `sf-test-upper`, `sf-test-spur`, `sf-k-upper`, `sf-upper-ft`, `sf-aa`, `sf-window`, `sf-window-fit`, `sf-stretch` (A7).
8. **Knowledge check:** `kc-sf-1`, `kc-sf-2`, `kc-sf-3`.
9. **Independent practice: "Similar or not?"**
   - `p-sf-missing`: one of four base triangles (0.9-1.2-1.5, 1.2-1.6-2.0, 1.5-2-2.5, 0.5-1.2-1.3 map inches) dilated by k from {0.5, 1.5, 2, 2.5, 3}, asking for one image side (60 sheets)
   - `p-sf-test`: a base triangle against a scaled copy, or a scaled copy with one side changed by 0.3 in, asking "similar or not?" (80 sheets)
10. **Completion:** badge **True to Shape**.

### Lesson 4: Paper and Resin (`geo.scale-factors`)

1. **Hook:** "Mara: 'Twice as big sounds like twice the paper. And the relief model of the ridge: at twice the size, twice the resin? Check before we order.'"
2. **Objectives:** `find-scale-factor`, `perimeter-area-ratios`, `volume-ratios`.
3. **Concepts and explanations:**
   - **The scale factor k** = new length ÷ old length. From 1:24,000 to 1:12,000, k = 24,000 ÷ 12,000 = 2; back again, ½.
   - **Perimeters scale by k, areas by k².**
     - *Simple:* the loop's 6 in perimeter becomes 12; the window's 20 sq in becomes 80, because both its width and its height double.
     - *Advanced:* the map-to-ground area ratio is 24,000², so 1.5 sq in of map covers 1.5 × 2,000 × 2,000 = 6,000,000 sq ft. Square miles divide by 5,280².
     - *Common errors:* multiplying an area by k; dividing square feet by 5,280.
   - **Volumes scale by k³** for similar solids.
     - *Simple:* a model twice as big each way needs 2 × 2 × 2 = 8 times the resin.
     - *Advanced:* a raised-relief model with vertical exaggeration (F6) stretches only the heights, so it isn't similar to the ridge and the k³ rule doesn't apply. Its volume scales by the exaggeration alone (disclaimer 4).
     - *Common errors:* using k or k² for volume; treating the stretched model as similar.
4. **Predict first:** "A model twice as big each way: how much more resin?" (Twice / Four times / Eight times / The same.) It's revealed in the interactive.
5. **Worked example:** the ridge piece at three sizes.
   - **True scale:** Cinder Knob's 1,200 ft → 1,200 × 12 ÷ 24,000 = 0.6 in. The prism: ½ × 2.5 × 0.6 × 4 = 3 cu in.
   - **The large copy (k = 2):** 3 × 2³ = 24 cu in. **The desk copy (k = ½):** 3 × (½)³ = 0.375 cu in.
   - **The exaggerated model:** heights × 2 only → 3 × 2 = 6 cu in. It isn't similar: a similar model twice the size would need 24.
6. **Interactive activity: the print and resin bench.**
   - **A k picker** (½, 1, 2, 3) shows the map window and the ridge piece side by side with readouts for length, perimeter, area and volume, each as "× k", "× k²" or "× k³" next to the number.
   - **An "exaggerate heights" switch** (1× / 2×) redraws the ridge piece taller only; the volume readout shows × 2, and a "similar to the ridge?" readout says no.
   - **Discovery:** lengths, areas and volumes grow by k, k² and k³; stretching one direction breaks similarity.
7. **Guided practice:** `sc-k`, `sc-k-back`, `sc-perimeter`, `sc-area-window`, `sc-area-loop`, `sc-ground-area`, `sc-ground-sqmi`, `sc-ratio-area`, `sc-true-height`, `sc-ridge-vol`, `sc-vol-half`, `sc-vol-double`, `sc-vol-k`, `sc-board-half`, `sc-exaggerated`, `sc-write` (A7).
8. **Knowledge check:** `kc-sc-1`, `kc-sc-2`, `kc-sc-3`.
9. **Independent practice: "Order check".**
   - `p-sc-area`: an area from {2, 3, 4, 6, 8, 10, 12, 20} sq in and k from {0.5, 1.5, 2, 3, 4}, asking for the new area (40 sheets)
   - `p-sc-volume`: a volume from {2, 4, 5, 8, 10, 12, 16, 24} cu in and the same k values, asking for the new volume (40 sheets)
10. **Completion:** badge **Scale Master**.

## A7. Question bank (every question)

**Formats:**
- Types follow `teaching-framework.md` §4.
- "Choice" lists the right option first in this table only. In the lab, options are shuffled (B7).
- Points are answered as two numbers, x and y ("point" below).
- Lengths are in the units the prompt names. Answers are exact unless the prompt asks for rounding: miles to the nearest 0.1 (± 0.05), square miles to the nearest hundredth (± 0.005). Commas in numbers are accepted (12,000).
- **Skills** use the short ids of A2.

### Lesson 1: Read the Sheet

| ID | Skill | Level | Type | Prompt | Answer | Accepted forms | Hints (1 → 3) | Solution | Traps (value → code → feedback) |
|---|---|---|---|---|---|---|---|---|---|
| `sd-scale-ft` | read-scale | Beginner | number | The sheet's scale is 1:24,000. 1 inch on the sheet is how many **feet** on the ground? | 2,000 | 2000 | 1. 1:24,000 compares inches with inches. 2. 24,000 inches. 3. Divide by 12 for feet. | 24,000 in ÷ 12 = 2,000 ft (F1). | 24,000 → `units-not-converted` → "That's inches. 12 inches make a foot." |
| `sd-creek` | read-scale, map-distances | Beginner | number | Creek Climb measures 1.5 in on the sheet. How long is it on the ground, in feet? | 3,000 | 3000 | 1. 1 in = 2,000 ft. 2. 1.5 inches. 3. 1.5 × 2,000. | 1.5 × 2,000 = 3,000 ft. | 36,000 → `units-not-converted` → "1.5 × 24,000 is inches; use 2,000 ft per inch." · 1,333.3 → `divide-not-multiply` → "More map inches means more feet: multiply." |
| `sd-traverse` | map-distances | Beginner | number | Ridge Traverse is 2 in on the sheet. Ground length in feet? | 4,000 | 4000 | 1. Same scale. 2. 2 inches. 3. 2 × 2,000. | 2 × 2,000 = 4,000 ft. | 48,000 → `units-not-converted` → "Feet, not inches: 2,000 ft per map inch." |
| `sd-diagonal` | map-distances | Intermediate | number | Return Run goes straight from P(1, 1) to R(3, 2.5). Creek Climb (1.5 in, north) and Ridge Traverse (2 in, east) meet at a right angle. How long is Return Run on the sheet, in inches? | 2.5 | 2.5; 5/2 | 1. It's the hypotenuse. 2. Legs 1.5 and 2. 3. √(1.5² + 2²). | √(2.25 + 4) = √6.25 = 2.5 in (a 3-4-5 shape). | 3.5 → `added-legs` → "The diagonal is shorter than the two legs together: use a² + b² = c²." · 6.25 → `no-root` → "That's c². Take the square root." |
| `sd-diagonal-ft` | map-distances | Intermediate | number | So how long is Return Run on the ground, in feet? | 5,000 | 5000 | 1. 2.5 in. 2. × 2,000. 3. Feet. | 2.5 × 2,000 = 5,000 ft. | 7,000 → `added-legs` → "Return Run is the diagonal, 2.5 in, not 1.5 + 2." |
| `sd-loop-ft` | map-distances | Intermediate | number | The loop is Creek Climb, Ridge Traverse and Return Run. How long is it on the ground, in feet? | 12,000 | 12000 | 1. Add the three map lengths. 2. 1.5 + 2 + 2.5 = 6 in. 3. × 2,000. | 6 × 2,000 = 12,000 ft (or 3,000 + 4,000 + 5,000). | 7,000 → `loop-missing-leg` → "A loop comes back to the start: include Return Run." |
| `sd-loop-mi` | map-distances | Intermediate | number | And in miles, to the nearest 0.1? (5,280 ft = 1 mi) | 2.3 | 2.25–2.35 | 1. Feet ÷ 5,280. 2. 12,000 ÷ 5,280. 3. ≈ 2.27. | 12,000 ÷ 5,280 ≈ 2.27 → 2.3 mi. | 12 → `miles-feet` → "A mile is 5,280 ft, not 1,000." |
| `sd-mile-map` | read-scale | Advanced | number | How long is one mile on the sheet, in inches? | 2.64 | 2.64; 66/25 | 1. One mile is 5,280 ft. 2. Each map inch is 2,000 ft. 3. 5,280 ÷ 2,000. | 5,280 ÷ 2,000 = 2.64 in. | 0.38 → `scale-inverted` → "Feet ÷ feet-per-inch gives inches: 5,280 ÷ 2,000." |
| `sd-plan` | make-scale-drawing | Intermediate | number | The alliance plans a 1,500-ft trail. How long should it be drawn on the sheet, in inches? | 0.75 | 0.75; 3/4 | 1. Ground → map: divide. 2. 2,000 ft per inch. 3. 1,500 ÷ 2,000. | 1,500 ÷ 2,000 = 0.75 in. | 3,000,000 → `scale-inverted` → "Going from the ground to the map, divide by 2,000." |
| `sd-redraw-scale` | make-scale-drawing | Intermediate | number | Mara wants the map redrawn twice as big. What's the new scale, 1 : ? | 12,000 | 12000 | 1. Each ground inch now gets twice the paper. 2. 1 in of paper covers half as much ground. 3. 24,000 ÷ 2. | 24,000 ÷ 2 = 12,000, so 1:12,000 (1 in = 1,000 ft). | 48,000 → `scale-direction` → "A bigger drawing has a smaller scale number." · 1,000 → `ratio-vs-words` → "1:12,000 compares inches with inches; 1 in = 1,000 ft is the same scale in words." |
| `sd-redraw-creek` | make-scale-drawing | Beginner | number | At 1:12,000, how long is Creek Climb (3,000 ft) on the new map, in inches? | 3 | 3 | 1. 1 in = 1,000 ft now. 2. 3,000 ÷ 1,000. 3. Or double 1.5 in. | 3,000 ÷ 1,000 = 3 in (twice 1.5). | 0.75 → `scale-direction` → "The new map is bigger, so the line is longer." · 1.5 → `copied-length` → "That's the old map's length; the new one is twice as big." |
| `sd-redraw-point` | make-scale-drawing | Intermediate | point | On the twice-as-big drawing (measured from the same corner O), where does Ash Saddle R(3, 2.5) go? | (6, 5) | 6; 5 | 1. Twice as big: both coordinates × 2. 2. 3 × 2. 3. 2.5 × 2. | (3 × 2, 2.5 × 2) = (6, 5). | (3, 2.5) → `copied-length` → "Twice as big moves every point twice as far from O." · (1.5, 1.25) → `scale-direction` → "Bigger, not smaller: multiply by 2." |
| `sd-detail` | read-scale | Beginner | choice | Which map shows more detail of Cinder Ridge? Options: a 1:24,000 sheet; a 1:100,000 map; a 1:250,000 map; all the same. | the 1:24,000 sheet | — | 1. Which gives the ridge the most paper? 2. 1/24,000 is the biggest fraction. 3. "The larger the map scale, the more detail shown." | 1/24,000 is the largest scale, and "the larger the map scale, the more detail shown" (F2). | 1:100,000 / 1:250,000 / all the same → `scale-detail` → "A bigger number after the colon means a smaller scale: less paper for the same ground." |
| `sd-alaska` | read-scale | Advanced | number | Alaska's primary scale is 1:63,360 (F2). 1 inch is how many feet? | 5,280 | 5280 | 1. 63,360 inches. 2. ÷ 12. 3. Recognise the number. | 63,360 ÷ 12 = 5,280 ft: 1 inch represents 1 mile (F2). | 63,360 → `units-not-converted` → "That's inches. Divide by 12." |
| `kc-sd-1` | map-distances | Beginner | number | A trail is 3.25 in on the sheet. Ground length in feet? | 6,500 | 6500 | 1. × 2,000. 2. 3.25 × 2,000. 3. Feet. | 3.25 × 2,000 = 6,500 ft. | 78,000 → `units-not-converted` → "2,000 ft per inch, not 24,000." |
| `kc-sd-2` | make-scale-drawing | Beginner | number | A 4,500-ft trail is drawn on the sheet. How many inches? | 2.25 | 2.25; 9/4 | 1. Ground → map. 2. ÷ 2,000. 3. 4,500 ÷ 2,000. | 4,500 ÷ 2,000 = 2.25 in. | 9,000,000 → `scale-inverted` → "Divide to go from the ground to the map." |
| `kc-sd-3` | read-scale, map-distances | Intermediate | number | On the 1:12,000 map a trail measures 2.5 in. Ground length in feet? | 2,500 | 2500 | 1. 1:12,000 → 1 in = 1,000 ft. 2. 2.5 × 1,000. 3. Feet. | 12,000 ÷ 12 = 1,000 ft per inch; 2.5 × 1,000 = 2,500 ft. | 5,000 → `scale-direction` → "That's the 1:24,000 scale. This map is 1:12,000." |

### Lesson 2: Set Up the Proportion

| ID | Skill | Level | Type | Prompt | Answer | Accepted forms | Hints (1 → 3) | Solution | Traps (value → code → feedback) |
|---|---|---|---|---|---|---|---|---|---|
| `pr-setup` | set-up-proportions | Beginner | choice | A segment is 1.75 in on the sheet. Which proportion gives its ground length g, in feet? Options: 1/2,000 = 1.75/g; 1/2,000 = g/1.75; 1/24,000 = 1.75/g; g = 1.75 ÷ 24,000 × 12. | 1/2,000 = 1.75/g | — | 1. Map over ground on both sides. 2. Feet with feet. 3. 1 in : 2,000 ft. | Inches over feet on both sides: 1/2,000 = 1.75/g, so g = 3,500 ft. | 1/2,000 = g/1.75 → `proportion-upside-down` → "Keep map over ground on both sides." · 1/24,000 = 1.75/g → `units-not-converted` → "With 24,000, g comes out in inches, not feet." · 1.75 ÷ 24,000 × 12 → `scale-inverted` → "Map to ground multiplies." |
| `pr-solve-in` | set-up-proportions | Beginner | number | Solve 1/24,000 = 1.75/g for g, in inches. | 42,000 | 42000 | 1. Cross-multiply. 2. g = 1.75 × 24,000. 3. Multiply. | g = 1.75 × 24,000 = 42,000 in. | 0.000073 → `proportion-upside-down` → "g is on the ground side: it's big." |
| `pr-solve-ft` | set-up-proportions, proportion-applications | Beginner | number | Write 42,000 in as feet. | 3,500 | 3500 | 1. 12 in per foot. 2. 42,000 ÷ 12. 3. Divide. | 42,000 ÷ 12 = 3,500 ft (and 1.75 × 2,000 = 3,500 ✓). | 42,000 → `units-not-converted` → "Divide by 12 for feet." |
| `pr-why-same` | set-up-proportions | Intermediate | choice | Why does the one scale work for every trail on the sheet? Options: the map is a scale drawing, so every length is multiplied by the same number; the trails are straight; the trails are all the same length; the sheet is flat. | the map is a scale drawing… | — | 1. What does 1:24,000 apply to? 2. Every length. 3. The same number every time. | A scale drawing multiplies every length by the same factor, so one proportion fits every trail. | any other → `scale-not-uniform` → "Straight or not, long or short: every length on a scale drawing uses the same ratio." |
| `pr-accuracy` | proportion-applications | Intermediate | number | The accuracy standard allows 1/50 in on the sheet (F3). How many feet is that on the ground? | 40 | 40 | 1. 1/50 = 0.02 in. 2. × 24,000 = 480 in. 3. ÷ 12. | 0.02 × 24,000 = 480 in = 40 ft (F3). | 480 → `units-not-converted` → "480 is inches. Divide by 12." |
| `pr-accuracy-map` | proportion-applications | Intermediate | number | Turn it round: 40 ft on the ground is how many inches on the sheet? | 0.02 | 0.02; 1/50 | 1. Ground → map. 2. ÷ 2,000. 3. 40 ÷ 2,000. | 40 ÷ 2,000 = 0.02 in = 1/50 in ✓. | 80,000 → `scale-inverted` → "Ground to map divides." |
| `pr-contour` | proportion-applications | Beginner | number | The sheet's contour interval is 40 ft (fictional). Elevations must be within half the contour interval (F3). Within how many feet? | 20 | 20 | 1. Half of the interval. 2. 40 ÷ 2. 3. Feet. | 40 ÷ 2 = 20 ft (F3: half the contour interval). | 40 → `half-missed` → "The standard is half the interval." |
| `pr-ss-ur` | side-splitter | Intermediate | number | The Middle Line SU runs parallel to Ridge Traverse QR. PS = 0.6, SQ = 0.9 and PU = 1.0 in. Find UR, in inches. | 1.5 | 1.5; 3/2 | 1. Parallel → PS/SQ = PU/UR. 2. 0.6/0.9 = 1.0/UR. 3. UR = 1.0 × 0.9 ÷ 0.6. | UR = 0.9 × 1.0 ÷ 0.6 = 1.5 in; PU + UR = 2.5 = PR ✓. | 0.6667 → `ss-inverted` → "Match part to part in the same order: PS/SQ = PU/UR." · 2.5 → `ss-part-whole` → "That's the whole of Return Run. UR is the piece past U." |
| `pr-ss-ft` | side-splitter, proportion-applications | Beginner | number | How long is the stretch of Return Run from U to Ash Saddle on the ground, in feet? | 3,000 | 3000 | 1. UR = 1.5 in. 2. × 2,000. 3. Feet. | 1.5 × 2,000 = 3,000 ft. | 1,333.3 → `ss-inverted` → "Check UR first: 1.5 in." |
| `pr-ss-su` | side-splitter | Advanced | number | How long is the Middle Line on the ground, in feet? | 1,600 | 1600 | 1. SU is parallel to QR, so SU/QR = PS/PQ. 2. PS/PQ = 0.6/1.5 = 0.4. 3. SU = 0.4 × 2 in, then × 2,000. | SU = 0.4 × 2 = 0.8 in → 0.8 × 2,000 = 1,600 ft. | 2,666.7 → `ss-part-whole` → "The parallel side uses the whole side: PS/PQ, not PS/SQ." · 0.8 → `units-not-converted` → "That's map inches. Convert to feet." |
| `pr-converse` | side-splitter | Advanced | choice | A second idea: a connector from V on Creek Climb (PV = 1.0, VQ = 0.5) to W on Return Run (PW = 1.5, WR = 1.0). Is VW parallel to Ridge Traverse? Options: no; yes. | no | — | 1. Compare PV/VQ and PW/WR. 2. 1.0/0.5 = 2. 3. 1.5/1.0 = 1.5. | 2 ≠ 1.5, so by the converse of the theorem VW isn't parallel to QR. | yes → `converse-ratio` → "Parallel only if the two ratios are equal: 2 and 1.5 aren't." |
| `pr-gps` | proportion-applications | Intermediate | number | A straight 2.5-mile forest road runs off the sheet. How long would it be at 1:24,000, in inches? | 6.6 | 6.6; 33/5 | 1. Miles → feet. 2. 2.5 × 5,280 = 13,200 ft. 3. ÷ 2,000. | 13,200 ÷ 2,000 = 6.6 in (longer than the window). | 13,200 → `units-not-converted` → "That's feet on the ground. Divide by 2,000 for map inches." |
| `kc-pr-1` | side-splitter | Intermediate | number | A connector runs parallel to one side of a triangle of trails. PS = 1.2, SQ = 0.8, PU = 1.5 in. Find UR. | 1.0 | 1; 1.0 | 1. PS/SQ = PU/UR. 2. 1.2/0.8 = 1.5/UR. 3. UR = 1.5 × 0.8 ÷ 1.2. | UR = 1.5 × 0.8 ÷ 1.2 = 1.0 in. | 2.25 → `ss-inverted` → "Keep the order: PS/SQ = PU/UR." · 2.5 → `ss-part-whole` → "That uses the whole side, PQ = 2.0. Use the parts." |
| `kc-pr-2` | proportion-applications | Beginner | number | 0.25 in on the sheet is how many feet? | 500 | 500 | 1. × 2,000. 2. 0.25 × 2,000. 3. Feet. | 0.25 × 2,000 = 500 ft. | 6,000 → `units-not-converted` → "That's inches. Use 2,000 ft per inch." |
| `kc-pr-3` | side-splitter | Intermediate | choice | PS = 0.9, SQ = 0.6, PU = 1.2, UR = 0.8. Is SU parallel to QR? Options: yes; no. | yes | — | 1. Compare the ratios. 2. 0.9/0.6 = 1.5. 3. 1.2/0.8 = 1.5. | Both ratios are 1.5, so SU ∥ QR (the converse). | no → `converse-ratio` → "Equal ratios mean parallel." |

### Lesson 3: Same Shape, Bigger Map

| ID | Skill | Level | Type | Prompt | Answer | Accepted forms | Hints (1 → 3) | Solution | Traps (value → code → feedback) |
|---|---|---|---|---|---|---|---|---|---|
| `sf-image-p` | similarity-transformations | Beginner | point | The pocket map: dilate by 2 from O, then translate by ⟨0.25, 0.5⟩. Where does the trailhead P(1, 1) go? | (2.25, 2.5) | 2.25; 2.5 | 1. Dilate first: × 2. 2. (2, 2). 3. Add ⟨0.25, 0.5⟩. | (1 × 2 + 0.25, 1 × 2 + 0.5) = (2.25, 2.5). | (2, 2) → `missed-step` → "Now translate onto the page: add ⟨0.25, 0.5⟩." · (1.25, 1.5) → `missed-step` → "Dilate by 2 first." |
| `sf-image-r` | similarity-transformations | Intermediate | point | Where does Ash Saddle R(3, 2.5) go? | (6.25, 5.5) | 6.25; 5.5 | 1. × 2. 2. (6, 5). 3. + ⟨0.25, 0.5⟩. | (6 + 0.25, 5 + 0.5) = (6.25, 5.5). | (6, 5) → `missed-step` → "Don't forget the move onto the page." · (3.25, 3) → `missed-step` → "Translating alone keeps the map the same size." |
| `sf-sequence` | similarity-transformations | Intermediate | choice | Which sequence carries the sheet onto the pocket map? Options: dilate by 2 from O, then translate ⟨0.25, 0.5⟩; translate ⟨0.25, 0.5⟩, then dilate by 2 from O; dilate by ½ from O, then translate ⟨0.25, 0.5⟩; translate ⟨0.25, 0.5⟩ only. | dilate by 2, then translate | — | 1. Bigger by 2. 2. Then placed on the page. 3. Does the order matter? Try P. | Dilating then translating sends P to (2.25, 2.5). Translating first sends it to (2.5, 3). | translate, then dilate → `order-matters` → "Try P: that order lands at (2.5, 3)." · dilate by ½ → `k-inverted` → "The pocket map is bigger: k = 2." · translate only → `translation-only` → "A translation alone can't change the size." |
| `sf-angle` | missing-measures | Beginner | number | The angle at the trailhead between Creek Climb and Return Run is about 53° on the sheet. On the pocket map? (degrees) | 53 | 53 | 1. What does a dilation do to angles? 2. Nothing. 3. Same angle. | Dilations and translations keep angles: 53°. | 106 → `angle-scaled` → "Lengths double; angles don't." |
| `sf-side` | missing-measures | Beginner | number | Ridge Traverse is 2 in on the sheet. How long on the pocket map, in inches? | 4 | 4 | 1. k = 2. 2. × 2. 3. Inches. | 2 × 2 = 4 in (still 4,000 ft at 1:12,000). | 2 → `copied-length` → "On the pocket map every length is doubled." |
| `sf-test-upper` | test-similarity | Intermediate | choice | Is the Knob Loop (1.2, 1.6, 2.0 in) similar to the main loop (1.5, 2, 2.5 in)? Options: yes; no. | yes | — | 1. Sort and pair the sides. 2. 1.2/1.5, 1.6/2, 2.0/2.5. 3. Are they equal? | All three ratios are 0.8, so they're similar. | no → `ratio-check` → "Divide each pair: 0.8, 0.8, 0.8." |
| `sf-test-spur` | test-similarity | Intermediate | choice | Is the Spur Loop (1, 2, 2.5 in) similar to the main loop (1.5, 2, 2.5 in)? Options: no; yes. | no | — | 1. Pair the sides. 2. 1/1.5, 2/2, 2.5/2.5. 3. All equal? | 2/2 = 2.5/2.5 = 1, but 1/1.5 ≈ 0.67: not similar. | yes → `one-ratio-only` → "Two pairs match, but every pair must." |
| `sf-k-upper` | missing-measures | Intermediate | number | What's the scale factor from the main loop to the Knob Loop? | 0.8 | 0.8; 4/5 | 1. New ÷ old. 2. Knob ÷ main. 3. 1.2 ÷ 1.5. | 1.2 ÷ 1.5 = 0.8. | 1.25 → `k-inverted` → "From the main loop to the Knob Loop: Knob ÷ main." · 0.3 → `add-not-multiply` → "Similar figures multiply, not subtract." |
| `sf-upper-ft` | missing-measures | Intermediate | number | The Knob Loop's side matching Ridge Traverse (4,000 ft): how long is it on the ground? | 3,200 | 3200 | 1. k = 0.8. 2. × 4,000. 3. Feet. | 0.8 × 4,000 = 3,200 ft (and 1.6 in × 2,000 ✓). | 5,000 → `k-inverted` → "The Knob Loop is smaller: multiply by 0.8." |
| `sf-aa` | test-similarity | Advanced | choice | Why is △PSU similar to △PQR? Options: AA: they share ∠P, and ∠PSU = ∠PQR because SU ∥ QR; SSS: their sides are equal; they're congruent; SAS: PS = SU. | AA… | — | 1. What do parallel lines give? 2. Corresponding angles. 3. Two angles are enough. | ∠P is shared, and the parallel lines make ∠PSU = ∠PQR (90°), so AA. | SSS / congruent → `congruent-not-similar` → "Their sides aren't equal; they're proportional." · SAS: PS = SU → `same-size-only` → "0.6 and 0.8 aren't equal, and SAS similarity needs ratios." |
| `sf-window` | test-similarity | Intermediate | choice | Is the 4 × 5 in map window similar to an 8.5 × 11 in Letter page? Options: no; yes. | no | — | 1. Width ratio 8.5/4. 2. Height ratio 11/5. 3. Equal? | 8.5 ÷ 4 = 2.125, 11 ÷ 5 = 2.2: not equal, so not similar. | yes → `fit-not-similar` → "Both rectangles, but the ratios differ." |
| `sf-window-fit` | missing-measures | Advanced | number | What's the largest k that fits the whole window on the page without stretching? | 2.125 | 2.125; 17/8 | 1. Width allows 8.5 ÷ 4. 2. Height allows 11 ÷ 5. 3. Take the smaller. | min(2.125, 2.2) = 2.125. | 2.2 → `fit-wrong-side` → "At 2.2 the width is 8.8 in: too wide." |
| `sf-stretch` | test-similarity | Advanced | choice | A designer stretches the window to fill the page exactly (× 2.125 across, × 2.2 up). Is the result similar to the sheet? Options: no; yes. | no | — | 1. Two different factors. 2. Angles of the triangle of trails? 3. Similar needs one k. | Different factors across and up: not a dilation, not similar; the trailhead's angle would change. | yes → `stretch-is-similar` → "Similar needs the same k in every direction." |
| `kc-sf-1` | similarity-transformations | Beginner | point | Where does Knob Junction Q(1, 2.5) go on the pocket map? | (2.25, 5.5) | 2.25; 5.5 | 1. × 2. 2. (2, 5). 3. + ⟨0.25, 0.5⟩. | (2 + 0.25, 5 + 0.5) = (2.25, 5.5). | (2, 5) / (1.25, 3) → `missed-step` → "Both steps: dilate, then translate." |
| `kc-sf-2` | missing-measures | Intermediate | number | △ABC ~ △DEF with AB = 1.2, BC = 2 and DE = 1.8 (DE matches AB). Find EF. | 3 | 3 | 1. k = DE ÷ AB. 2. 1.5. 3. × BC. | k = 1.8 ÷ 1.2 = 1.5; EF = 2 × 1.5 = 3. | 1.33 → `k-inverted` → "From ABC to DEF: DE ÷ AB." · 2.6 → `add-not-multiply` → "Similar figures multiply: add 0.6 doesn't work." |
| `kc-sf-3` | test-similarity | Intermediate | choice | Is a triangle with sides 2, 3, 4 similar to one with sides 3, 4.5, 6? Options: yes; no. | yes | — | 1. Ratios. 2. 3/2, 4.5/3, 6/4. 3. All 1.5? | Every ratio is 1.5: similar. | no → `ratio-check` → "Divide each pair." |

### Lesson 4: Paper and Resin

| ID | Skill | Level | Type | Prompt | Answer | Accepted forms | Hints (1 → 3) | Solution | Traps (value → code → feedback) |
|---|---|---|---|---|---|---|---|---|---|
| `sc-k` | find-scale-factor | Beginner | number | What's the scale factor from the 1:24,000 sheet to the 1:12,000 pocket map? | 2 | 2 | 1. Old number ÷ new number. 2. 24,000 ÷ 12,000. 3. Bigger map, k > 1. | k = 24,000 ÷ 12,000 = 2. | 0.5 → `k-inverted` → "The pocket map is bigger, so k > 1." |
| `sc-k-back` | find-scale-factor | Beginner | number | And from the pocket map back to the sheet? | 0.5 | 0.5; 1/2 | 1. Undo × 2. 2. ÷ 2. 3. k < 1. | k = ½. | 2 → `k-inverted` → "Going back to the smaller map, k < 1." |
| `sc-perimeter` | perimeter-area-ratios | Beginner | number | The loop is 6 in around on the sheet. How long around on the pocket map? | 12 | 12 | 1. Perimeter is a length. 2. × k. 3. × 2. | 6 × 2 = 12 in. | 24 → `perimeter-k-squared` → "Perimeter is a length: × k, not × k²." |
| `sc-area-window` | perimeter-area-ratios | Intermediate | number | The map window is 4 × 5 = 20 sq in. Area of the pocket map, in sq in? | 80 | 80 | 1. Both sides double. 2. 8 × 10. 3. Or 20 × 2². | 20 × 2² = 80 sq in (8 × 10). | 40 → `k-not-squared` → "Width and height both double: × 4." |
| `sc-area-loop` | perimeter-area-ratios | Intermediate | number | The loop encloses 1.5 sq in on the sheet (½ × 1.5 × 2). On the pocket map? | 6 | 6 | 1. Area scales by k². 2. k² = 4. 3. 1.5 × 4. | 1.5 × 4 = 6 sq in. | 3 → `k-not-squared` → "Areas scale by k²." |
| `sc-ground-area` | perimeter-area-ratios | Advanced | number | How much ground does the loop enclose, in square feet? | 6,000,000 | 6000000 | 1. Each map inch is 2,000 ft each way. 2. 1 sq in = 2,000 × 2,000 sq ft. 3. × 1.5. | 1.5 × 2,000² = 6,000,000 sq ft. | 3,000 → `k-not-squared` → "A square inch of map is 2,000 ft by 2,000 ft." · 864,000,000 → `units-not-converted` → "That's square inches. Use 2,000 ft per inch." |
| `sc-ground-sqmi` | perimeter-area-ratios | Advanced | number | And in square miles, to the nearest hundredth? | 0.22 | 0.215–0.225 | 1. 1 sq mi = 5,280² sq ft. 2. 27,878,400. 3. 6,000,000 ÷ 27,878,400. | 6,000,000 ÷ 27,878,400 ≈ 0.215 → 0.22 sq mi. | 1,136.4 → `area-units-squared` → "Square feet to square miles divides by 5,280²." |
| `sc-ratio-area` | perimeter-area-ratios | Advanced | number | Ground area ÷ map area, for any region on the sheet? | 576,000,000 | 576000000 | 1. Length ratio 24,000. 2. Area ratio k². 3. 24,000². | 24,000² = 576,000,000. | 24,000 → `k-not-squared` → "Areas use the square of the length ratio." |
| `sc-true-height` | find-scale-factor | Intermediate | number | Cinder Knob rises 1,200 ft (fictional). How tall is it on a true-scale (1:24,000) model, in inches? | 0.6 | 0.6; 3/5 | 1. Feet → inches: × 12. 2. 14,400 in. 3. ÷ 24,000. | 1,200 × 12 ÷ 24,000 = 0.6 in. | 14,400 → `scale-inverted` → "That's the real height in inches. Divide by 24,000." · 0.05 → `units-not-converted` → "Change feet to inches first." |
| `sc-ridge-vol` | volume-ratios | Intermediate | number | The ridge piece is a triangular prism: a triangle 2.5 in wide and 0.6 in tall, 4 in long. How much resin, in cu in? | 3 | 3 | 1. Prism = base area × length. 2. Triangle = ½ × 2.5 × 0.6. 3. × 4. | ½ × 2.5 × 0.6 = 0.75; × 4 = 3 cu in. | 6 → `prism-half` → "The triangle's area is half of base × height." · 1 → `prism-third` → "A prism isn't a pyramid: no ⅓." |
| `sc-vol-half` | volume-ratios | Intermediate | number | A desk copy at 1:48,000 is k = ½. How much resin? | 0.375 | 0.375; 3/8 | 1. Volume × k³. 2. (½)³ = ⅛. 3. 3 × ⅛. | 3 × ⅛ = 0.375 cu in. | 1.5 → `k-not-cubed` → "Volume shrinks in three directions: × ⅛." · 0.75 → `k-squared-for-volume` → "k² is for area; volume is k³." |
| `sc-vol-double` | volume-ratios | Intermediate | number | A large copy at 1:12,000 (k = 2). How much resin? | 24 | 24 | 1. × k³. 2. 2³ = 8. 3. 3 × 8. | 3 × 8 = 24 cu in. | 6 → `k-not-cubed` → "Twice as long, wide and tall: × 8." · 12 → `k-squared-for-volume` → "Volume uses k³." |
| `sc-vol-k` | volume-ratios, find-scale-factor | Advanced | number | Another similar model needs 27 times the resin. What's its scale factor? | 3 | 3 | 1. k³ = 27. 2. Which number cubed is 27? 3. ∛27. | k = ∛27 = 3. | 9 → `cube-root` → "9 × 9 × 9 isn't 27. Find k with k³ = 27." |
| `sc-board-half` | perimeter-area-ratios | Intermediate | number | The true-scale model's board is the 4 × 5 window (20 sq in). The desk copy's board? (sq in) | 5 | 5 | 1. Area × k². 2. (½)² = ¼. 3. 20 × ¼. | 20 × ¼ = 5 sq in (2 × 2.5). | 10 → `k-not-squared` → "Both sides halve: × ¼." · 2.5 → `cubed-for-area` → "A board is an area: k², not k³." |
| `sc-exaggerated` | volume-ratios | Advanced | number | The display model uses a 2× vertical exaggeration (disclaimer 4): heights × 2, lengths and widths unchanged. How much resin does the ridge piece need now? | 6 | 6 | 1. Only one direction stretches. 2. × 2 once. 3. 3 × 2. | 3 × 2 = 6 cu in. It isn't similar to the ridge, so k³ doesn't apply. | 24 → `stretch-is-similar` → "Only the heights stretch. A similar model would scale all three." |
| `sc-write` | volume-ratios | Advanced | written | Write two or three sentences for Mara: is the exaggerated model similar to the ridge, and why can't you use k³ for its resin? | (saved, not graded) | — | 1. Which directions changed? 2. Does one k apply? 3. What does k³ need? | A model answer: "No. Only the heights doubled, so there isn't one scale factor in every direction. The k³ rule is for similar solids, so the volume just doubles: 6 cu in." | — |
| `kc-sc-1` | perimeter-area-ratios | Beginner | number | Two similar maps have k = 3. Their area ratio? | 9 | 9 | 1. k². 2. 3². 3. 9. | 3² = 9. | 3 → `k-not-squared` → "Area ratio is k²." |
| `kc-sc-2` | volume-ratios | Intermediate | number | A 5 cu in model is enlarged with k = 2. New volume? | 40 | 40 | 1. × k³. 2. 8. 3. 5 × 8. | 5 × 8 = 40 cu in. | 10 → `k-not-cubed` → "Volume: × 2³." · 20 → `k-squared-for-volume` → "Volume: k³, not k²." |
| `kc-sc-3` | perimeter-area-ratios | Intermediate | choice | The shading inside the loop on the pocket map uses how much more ink than on the sheet? Options: × 4; × 2; × 8; × 1. | × 4 | — | 1. Shading covers an area. 2. k = 2. 3. k². | Area × k² = × 4. | × 2 → `k-not-squared` → "An area doubles twice." · × 8 → `cubed-for-area` → "k³ is for volume." · × 1 → `area-unchanged` → "A bigger map has bigger areas." |

### Final certification (12 items; four rounds, the same items with new numbers; A10 has every round's values)

| ID | Lesson | Skills | Level | Type | Prompt (round values in braces) | Answer | Traps |
|---|---|---|---|---|---|---|---|
| `f-sd-real` | 1 | `read-scale`, `map-distances` | Beginner | number | A trail measures {L} in on the 1:24,000 sheet. Ground length in feet? | {L × 2,000} | L × 24,000 → `units-not-converted` · 2,000 ÷ L → `divide-not-multiply` |
| `f-sd-miles` | 1 | `map-distances` | Intermediate | number | A planned loop is {D} ft. How many miles, to the nearest 0.1? | {D ÷ 5,280} | D ÷ 1,000 → `miles-feet` |
| `f-sd-pocket` | 1 | `make-scale-drawing` | Intermediate | number | How long is a {D}-ft trail on the 1:12,000 pocket map, in inches? | {D ÷ 1,000} | D ÷ 2,000 → `scale-direction` · D ÷ 4,000 → `scale-direction` |
| `f-pr-ss` | 2 | `side-splitter` | Intermediate | number | A connector runs parallel to one side of a triangle of trails. PS = {a}, SQ = {b}, PU = {c} in. Find UR. | {c × b ÷ a} | c × a ÷ b → `ss-inverted` · c × (a + b) ÷ a → `ss-part-whole` |
| `f-pr-reverse` | 2 | `set-up-proportions`, `proportion-applications` | Beginner | number | How long is a {D}-ft trail on the 1:24,000 sheet, in inches? | {D ÷ 2,000} | D × 2,000 → `scale-inverted` |
| `f-pr-converse` | 2 | `side-splitter` | Intermediate | choice (yes / no) | PS = {a}, SQ = {b}, PU = {c}, UR = {d}. Is SU parallel to QR? | {a/b = c/d} | the other option → `converse-ratio` |
| `f-sf-image` | 3 | `similarity-transformations` | Intermediate | point | Dilate {P} by {k} from the origin, then translate by {v}. Where does it go? | {kP + v} | P + v (translation only) / kP (dilation only) → `missed-step` |
| `f-sf-missing` | 3 | `missing-measures` | Intermediate | number | A triangle with sides {B} in is dilated by {k}. How long is the image of the {side}? | {side × k} | side ÷ k → `k-inverted` |
| `f-sf-test` | 3 | `test-similarity` | Intermediate | choice (similar / not similar) | Is a triangle with sides {B} similar to one with sides {C}? | {all ratios equal} | the other option → `ratio-check` / `one-ratio-only` |
| `f-sc-k` | 4 | `find-scale-factor` | Beginner | number | The 1:24,000 sheet is reprinted at 1:{s}. Scale factor from the sheet to the reprint? | {24,000 ÷ s} | s ÷ 24,000 → `k-inverted` |
| `f-sc-area` | 4 | `perimeter-area-ratios` | Intermediate | number | A region covers {A} sq in. The map is redrawn with k = {k}. New area? | {A × k²} | A × k → `k-not-squared` · A × k³ → `cubed-for-area` |
| `f-sc-volume` | 4 | `volume-ratios` | Intermediate | number | A model needs {V} cu in of resin. A similar model has k = {k}. How much resin? | {V × k³} | V × k → `k-not-cubed` · V × k² → `k-squared-for-volume` |

## A8. Misconceptions

| Code | Misconception | Where it shows up | Feedback that fixes it |
|---|---|---|---|
| `units-not-converted` | Leaves an answer in inches (or feet) when the prompt asks for another unit | L1, L2, L4, final | "Check the units: 12 in per foot, 2,000 ft per map inch." |
| `divide-not-multiply` | Divides by the map length instead of multiplying | L1, final | "More map inches means more ground: multiply." |
| `scale-inverted` | Multiplies going ground → map (or divides going map → ground) | L1, L2, L4, final | "Map → ground multiplies; ground → map divides." |
| `scale-direction` | Uses the wrong map's scale, or thinks a bigger drawing has a bigger scale number | L1, final | "A bigger drawing has a smaller scale number: 1:12,000 is twice the size of 1:24,000." |
| `ratio-vs-words` | Confuses the ratio 1:12,000 with "1 in = 1,000 ft" | L1 | "The ratio compares inches with inches; the words give feet." |
| `copied-length` | Keeps the old length on a redrawn map | L1, L3 | "Every length on the new map is k times the old." |
| `scale-detail` | Thinks a bigger scale number shows more detail | L1 | "The larger the map scale (the smaller the number), the more detail (F2)." |
| `added-legs` | Adds the legs for a diagonal | L1 | "Use a² + b² = c²." |
| `no-root` | Stops at c² | L1 | "Take the square root." |
| `loop-missing-leg` | Leaves a leg out of a loop | L1 | "A loop returns to the start." |
| `miles-feet` | Divides by 1,000 for miles | L1, final | "5,280 ft = 1 mile." |
| `proportion-upside-down` | Flips one side of a proportion | L2 | "Map over ground on both sides." |
| `scale-not-uniform` | Thinks the scale depends on the trail | L2 | "A scale drawing multiplies every length by the same number." |
| `half-missed` | Uses the whole contour interval | L2 | "The standard allows half the interval (F3)." |
| `ss-inverted` | Flips one ratio in the side-splitter | L2, final | "Part to part, in the same order: PS/SQ = PU/UR." |
| `ss-part-whole` | Mixes a part with a whole side | L2, final | "Parts with parts; the parallel side uses the whole side." |
| `converse-ratio` | Calls a connector parallel (or not) without equal ratios | L2, final | "Parallel exactly when the ratios are equal." |
| `missed-step` | Does only the dilation or only the translation | L3, final | "Both steps: dilate, then translate." |
| `order-matters` | Thinks the order of dilation and translation doesn't matter | L3 | "Try one point both ways: the results differ." |
| `translation-only` | Thinks a translation can change size | L3 | "A translation keeps size; a dilation changes it." |
| `k-inverted` | Uses old ÷ new for k, or divides by k | L3, L4, final | "k = new ÷ old; bigger means k > 1." |
| `add-not-multiply` | Adds or subtracts instead of multiplying by k | L3 | "Similar figures multiply." |
| `angle-scaled` | Scales an angle | L3 | "Angles don't change under a dilation." |
| `ratio-check` | Decides without dividing every pair | L3, final | "Divide each pair of matching sides." |
| `one-ratio-only` | Stops when two pairs match | L3, final | "Every pair must match." |
| `congruent-not-similar` | Confuses similar with congruent | L3 | "Similar: proportional sides. Congruent: equal sides." |
| `same-size-only` | Expects equal sides for similarity | L3 | "SAS similarity needs equal ratios, not equal sides." |
| `fit-not-similar` | Thinks two rectangles are similar because one fits the other | L3 | "Check width ratio and height ratio." |
| `fit-wrong-side` | Takes the larger of the two fitting factors | L3 | "The smaller factor is the one that fits." |
| `stretch-is-similar` | Thinks a one-direction stretch keeps similarity | L3, L4 | "Similar needs the same k in every direction." |
| `perimeter-k-squared` | Squares k for a perimeter | L4 | "Perimeter is a length: × k." |
| `k-not-squared` | Uses k for an area | L4, final | "Areas scale by k²." |
| `area-units-squared` | Converts square units with the linear factor | L4 | "Square feet → square miles: ÷ 5,280²." |
| `cubed-for-area` | Uses k³ for an area | L4, final | "k³ is for volume." |
| `area-unchanged` | Thinks areas don't change on a bigger map | L4 | "Areas grow by k²." |
| `prism-half` | Forgets the ½ in a triangle's area | L4 | "Triangle = ½ × base × height." |
| `prism-third` | Uses the pyramid's ⅓ for a prism | L4 | "A prism is base area × length." |
| `k-not-cubed` | Uses k for a volume | L4, final | "Volumes scale by k³." |
| `k-squared-for-volume` | Uses k² for a volume | L4, final | "k² is for area; volume is k³." |
| `cube-root` | Takes a square root for k from a volume ratio | L4 | "k³ = ratio, so k = ∛ratio." |

## A9. Assessment and mastery

- **Final certification:** 12 questions, 3 per lesson, as listed in A7.
  - There are four rounds, A to D, each with new numbers. A student who fails a round gets the next.
  - **Pass: 10 of 12** right on the first try, without the solution shown.
  - No computed final value repeats any lesson answer (checked in A10.1).
- **Skills in the final:** all 12. The A7 final table maps each item to its skills.
- **Mastery:**
  - a lesson is complete when every guided, check and practice question in it is answered (badge)
  - the unit is complete when all four badges are earned and the final is passed (**Cinder Ridge Mapper**)
  - like every Mathlete lab, it shows practice, first tries, hints and slips, and makes no mastery claim
- **The artifact: the Cinder Ridge Pocket Ride Map.** Two printable Letter pages built from the student's saved work, with no recalculation:
  - **Page 1, the map:** the loop, the Middle Line, the Knob Loop and the trailhead drawn at 1:12,000 at actual size (8 × 10 in, centred, the student's ⟨0.25, 0.5⟩ placement), with a scale bar, "1:12,000 · 1 in = 1,000 ft" and "Print at actual size (100%)".
  - **Page 2, the legend and the relief card:**
    - the trail lengths from the student's answers (`sd-creek`, `sd-traverse`, `sd-diagonal-ft`, `pr-ss-su`) and the loop (`sd-loop-ft`, `sd-loop-mi`)
    - the scale statements (`sd-scale-ft`, `sd-redraw-scale`, `sc-k`)
    - the relief card: the true height (`sc-true-height`), the resin at three sizes (`sc-vol-half`, `sc-ridge-vol`, `sc-vol-double`), the exaggerated model (`sc-exaggerated`), and the student's `sc-write` answer
  - Both pages carry disclaimers 1, 2 and 3. Page 2 also carries 4 and 5.

## A10. Answer keys (verified)

Every value below was computed by the script in A10.1, run on 2026-12-06, using:
- the lesson kit's exact fractions (`learning-lab/lesson-kit/frac.js`)
- the kit's `dilate` and `translate` (`learning-lab/lesson-kit/transforms.js`) for every image point
- the kit's `hypotenuse` (`learning-lab/lesson-kit/triangles.js`) for every trail length on the sheet

```
node quad-sheet-keys.mjs "$PWD"      # run from the repository root; exit 0
Checks: 164 passed, 0 failed.
```

The script checks:
- the model (the scale, the triangle of trails, the connector, the pocket map, the angle at P)
- every lesson number answer against the A7 table, and that every trap is more than the kit's 1.5% from its answer
- every point answer and its traps
- every computable choice item: each option's truth is computed, and exactly one is right
- every practice space, sheet by sheet (no trap equals its answer; at least 24 sheets each)
- every final round against the table below, that no final number repeats any lesson answer, and that every final trap is more than 1.5% from its answer
- that the yes/no final items don't give the same answer every round, and that the miles values aren't near a rounding boundary

Items without a computable answer (`pr-why-same`, `sf-aa`, `sc-write`) are checked by review: each choice has one option that states the theorem or fact taught in A6, and the others are the named misconceptions.

**The model:** as A5. Key values:
- 1:24,000 → 1 in = 2,000 ft; 1:12,000 → 1 in = 1,000 ft; 1:63,360 → 1 in = 5,280 ft
- PQ 1.5, QR 2, PR 2.5 in; loop 6 in = 12,000 ft ≈ 2.27 mi
- PS 0.6, SQ 0.9, PU 1.0, UR 1.5, SU 0.8 in (1,600 ft)
- the pocket map: P → (2.25, 2.5), Q → (2.25, 5.5), R → (6.25, 5.5)
- the angle at P: 53.13° → 53°
- the ridge piece: 3 cu in; × ⅛ = 0.375; × 8 = 24; exaggerated 6

**The final, rounds A–D:**

| Item | A | B | C | D |
|---|---|---|---|---|
| `f-sd-real` | 2.75 in → 5,500 (traps 66,000; 727.3) | 3.75 → 7,500 (90,000; 533.3) | 3.5 → 7,000 (84,000; 571.4) | 4.25 → 8,500 (102,000; 470.6) |
| `f-sd-miles` | 15,000 ft → 2.8 (trap 15) | 9,000 → 1.7 (9) | 20,000 → 3.8 (20) | 18,000 → 3.4 (18) |
| `f-sd-pocket` | 4,500 ft → 4.5 (2.25; 1.125) | 3,750 → 3.75 (1.875; 0.9375) | 5,250 → 5.25 (2.625; 1.3125) | 6,250 → 6.25 (3.125; 1.5625) |
| `f-pr-ss` | 0.8, 1.2, 1.4 → 2.1 (0.9333; 3.5) | 1.0, 0.6, 1.5 → 0.9 (2.5; 2.4) | 0.5, 0.7, 1.0 → 1.4 (0.7143; 2.4) | 1.2, 0.9, 1.6 → 1.2 (2.1333; 2.8) |
| `f-pr-reverse` | 3,500 ft → 1.75 (7,000,000) | 5,500 → 2.75 (11,000,000) | 2,500 → 1.25 (5,000,000) | 7,500 → 3.75 (15,000,000) |
| `f-pr-converse` | 0.6, 0.9, 0.8, 1.2 → yes | 1.0, 0.5, 1.2, 0.8 → no | 0.9, 0.6, 1.5, 1.0 → yes | 0.8, 0.4, 1.0, 0.6 → no |
| `f-sf-image` | (2, 1), k 2, ⟨1, 0⟩ → (5, 2) | (1.5, 2), k 2, ⟨0, 1⟩ → (3, 5) | (1, 3), k 3, ⟨0.5, 0.5⟩ → (3.5, 9.5) | (2.5, 1), k 2, ⟨−1, 1⟩ → (4, 3) |
| `f-sf-missing` | 1.2-1.6-2.0, k 1.5, middle side → 2.4 (1.0667) | 1.5-2-2.5, k 1.4, longest → 3.5 (1.7857) | 0.9-1.2-1.5, k 2.5, longest → 3.75 (0.6) | 1.5-2-2.5, k 1.8, middle → 3.6 (1.1111) |
| `f-sf-test` | 1.5-2-2.5 vs 2.4-3.2-4.0 → similar | 1.2-1.6-2.0 vs 1.8-2.4-2.8 → not | 0.9-1.2-1.5 vs 2.7-3.6-4.5 → similar | 2-3-4 vs 3-4.5-5.5 → not |
| `f-sc-k` | 1:3,000 → 8 (0.125) | 1:20,000 → 1.2 (0.8333) | 1:60,000 → 0.4 (2.5) | 1:96,000 → 0.25 (4) |
| `f-sc-area` | 2.5, k 2 → 10 (5; 20) | 6, k 1.5 → 13.5 (9; 20.25) | 2, k 3 → 18 (6; 54) | 5, k 0.5 → 1.25 (2.5; 0.625) |
| `f-sc-volume` | 56, k ½ → 7 (28; 14) | 4, k 2 → 32 (8; 16) | 2, k 3 → 54 (6; 18) | 10, k 1.5 → 33.75 (15; 22.5) |

`f-sf-image` traps (translation only; dilation only): A (3, 1), (4, 2) · B (1.5, 3), (3, 4) · C (1.5, 3.5), (3, 9) · D (1.5, 2), (5, 2).

**Practice spaces** (A6 item 9), each checked sheet by sheet:

| Kind | Sheets | Range | Traps |
|---|---|---|---|
| `p-sd-real` | 24 | 0.25–6.25 in in quarters, not 1 in | L × 24,000; 2,000 ÷ L |
| `p-sd-pocket` | 24 | 500–6,250 ft in 250s | D ÷ 2,000; D ÷ 4,000 |
| `p-pr-ss` | 68 | PS, SQ 0.4–1.2; PU 0.4–1.6 (even tenths); UR a whole number of tenths ≤ 2.4 | inverted; part-whole |
| `p-pr-reverse` | 24 | 500–12,000 ft in 500s | D × 2,000; D ÷ 24,000 |
| `p-sf-missing` | 60 | 4 base triangles × k {0.5, 1.5, 2, 2.5, 3} × 3 sides | side ÷ k |
| `p-sf-test` | 80 | 4 bases × 5 k × (exact copy or one side + 0.3) | the other option |
| `p-sc-area` | 40 | A {2, 3, 4, 6, 8, 10, 12, 20} × k {0.5, 1.5, 2, 3, 4} | A·k; A·k³ |
| `p-sc-volume` | 40 | V {2, 4, 5, 8, 10, 12, 16, 24} × the same k | V·k; V·k² |

In `p-sd-real`, 1 in is left out because there 2,000 ÷ L equals the answer.

**Corrections to the research numbers.** The brief's verified facts (F1–F7) are used as given. Its proposed classroom numbers were adjusted so they fit one consistent map:
- **The loop:** the brief suggested "about 5 in on the map … 10,000 ft, about 1.9 miles". The spec's loop is the 1.5-2-2.5 in triangle: **6 in = 12,000 ft ≈ 2.3 mi**, so Return Run's length is a clean Pythagorean answer.
- **The side-splitter:** the brief's example (sides 3 in and 2 in, the connector at 1.2 in, giving 0.8 in = 1,600 ft) is replaced by the same answer on the spec's triangle: PS/PQ = 0.6/1.5 = 0.4, SU = 0.4 × 2 = **0.8 in = 1,600 ft**. The brief's arithmetic was right; the triangle changed so it's the same one as Lesson 1's.
- **The relief model:** the brief's "model ridge 6 in long" is now a **4 in** ridge piece (it fits the 4 × 5 window), with a fictional Cinder Knob height of **1,200 ft (0.6 in at true scale)** and a resin volume of **3 cu in**. The brief's ratios (k = ½ → ⅛ of the resin; 2× exaggeration → volume doubles, not similar) are kept.
- **The pocket map's move:** ⟨0.25, 0.5⟩, the move that centres the 8 × 10 in map on an 8.5 × 11 in page.
- **Unchanged:** 1:24,000 = 2,000 ft per inch (F1); the 1:12,000 enlargement (k = 2); the 4 × 5 → 8 × 10 window; 1/50 in = 40 ft (F3).

### A10.1 The script

`quad-sheet-keys.mjs`, run from the repository root with `node quad-sheet-keys.mjs "$PWD"`:

```js
// Quad Sheet (Geometry U6, Similarity and Scale): every number in the spec, recomputed with the kit.
// Run from the repository root: node quad-sheet-keys.mjs "$PWD"
const ROOT = process.argv[2];
const { Frac } = await import(ROOT + '/learning-lab/lesson-kit/frac.js');
const T = await import(ROOT + '/learning-lab/lesson-kit/transforms.js');
const TR = await import(ROOT + '/learning-lab/lesson-kit/triangles.js');
const F = (x, d) => d === undefined ? Frac.of(typeof x === 'string' ? Frac.parse(x) : x) : new Frac(x, d);
const N = x => Number(F(x));
let pass = 0, fail = 0;
const ok = (name, cond, detail) => { cond ? pass++ : fail++; if (!cond) console.log('FAIL', name, detail === undefined ? '' : JSON.stringify(detail)); };
const near = (a, b, t = 1e-9) => Math.abs(a - b) <= t;
const TT = v => Math.max(0.01, Math.abs(v) * 0.015);           // the kit's trap tolerance (1.5%)
const apart = (a, b) => Math.abs(a - b) > TT(b) && Math.abs(a - b) > TT(a);
const r = (x, d) => Math.round(x * 10 ** d) / 10 ** d;

// ---------------------------------------------------------------- the model
const SCALE = 24000, FT_PER_IN = F(SCALE).div(12);           // 1:24,000 → 1 in = 2,000 ft (F1)
const MILE = 5280;
ok('1:24,000: 1 map inch = 24,000 in = 2,000 ft (F1)', FT_PER_IN.eq(2000));
const ft = mapIn => F(mapIn).mul(FT_PER_IN);                    // map inches → ground feet
const mapIn = feet => F(feet).div(FT_PER_IN);
const P = [F(1), F(1)], Q = [F(1), F(2.5)], R = [F(3), F(2.5)];
const len = (A, B) => TR.hypotenuse(F(B[0]).sub(A[0]), F(B[1]).sub(A[1]));
const PQ = len(P, Q), QR = len(Q, R), PR = len(P, R);
ok('Triangle of trails PQR: PQ 1.5, QR 2, PR 2.5 map inches (a 3-4-5 shape)', PQ.coef.eq(1.5) && PQ.rad === 1 && QR.coef.eq(2) && PR.coef.eq(2.5) && PR.rad === 1);
const loopIn = F(1.5).add(2).add(2.5);
ok('Loop 6 in → 12,000 ft → 2.27 mi → 2.3 (0.1 mi)', loopIn.eq(6) && ft(6).eq(12000) && r(12000 / MILE, 1) === 2.3);
// connector SU ∥ QR, S on PQ, U on PR
const PS = F(0.6), SQ = PQ.coef.sub(PS), PU = PS.mul(PR.coef).div(PQ.coef), UR = PR.coef.sub(PU), SU = PS.mul(QR.coef).div(PQ.coef);
ok('Connector: PS 0.6, SQ 0.9, PU 1.0, UR 1.5, SU 0.8 (side-splitter PS/SQ = PU/UR)', SQ.eq(0.9) && PU.eq(1) && UR.eq(1.5) && SU.eq(0.8) && PS.div(SQ).eq(PU.div(UR)));
const S = [F(1), F(1.6)], U = [F(1.8), F(1.6)];
ok('S (1, 1.6) and U (1.8, 1.6) lie on PQ and PR; SU is horizontal like QR', len(P, S).coef.eq(PS) && len(P, U).coef.eq(PU) && len(S, U).coef.eq(SU) && S[1].eq(U[1]) && Q[1].eq(R[1]));
// the pocket map: dilation by 2 from O, then translation ⟨0.25, 0.5⟩ onto the Letter page (A4)
const K = 2, V = [F(1, 4), F(1, 2)];                    // centre the 8 × 10 map on an 8.5 × 11 Letter page: margins 0.25 and 0.5
const pocket = X => T.translate(T.dilate(X, K), V);
const pk = X => pocket(X).map(N);
ok('Pocket map: P → (2.25, 2.5), Q → (2.25, 5.5), R → (6.25, 5.5); the 4 × 5 window → 8 × 10, centred on 8.5 × 11', pk(P).join() === '2.25,2.5' && pk(Q).join() === '2.25,5.5' && pk(R).join() === '6.25,5.5' && N(F(8.5).sub(8).div(2)) === 0.25 && N(F(11).sub(10).div(2)) === 0.5);
ok('Pocket map is 1:12,000 (1 in = 1,000 ft)', F(SCALE).div(K).eq(12000) && FT_PER_IN.div(K).eq(1000));
const angP = Math.atan2(2, 1.5) * 180 / Math.PI;
ok('Angle at the trailhead between Creek Climb and Return Run ≈ 53° (53.13°)', r(angP, 0) === 53);

// ---------------------------------------------------------------- lesson answers and traps (number items)
// [id, answer, [traps], tolerance]
const NUM = [
  // Lesson 1: Scale Drawings
  ['sd-scale-ft', N(FT_PER_IN), [24000]],
  ['sd-creek', N(ft(1.5)), [1.5 * 24000, r(2000 / 1.5, 1)]],
  ['sd-traverse', N(ft(2)), [2 * 24000]],
  ['sd-diagonal', N(PR.coef), [1.5 + 2, 1.5 ** 2 + 2 ** 2]],
  ['sd-diagonal-ft', N(ft(PR.coef)), [N(ft(3.5))]],
  ['sd-loop-ft', N(ft(loopIn)), [N(ft(3.5))]],
  ['sd-loop-mi', r(12000 / MILE, 1), [12], 0.05],
  ['sd-mile-map', N(mapIn(MILE)), [r(2000 / MILE, 2)], 0.005],
  ['sd-plan', N(mapIn(1500)), [1500 * 2000]],
  ['sd-redraw-scale', 12000, [1000, 48000]],
  ['sd-redraw-creek', N(F(3000).div(1000)), [0.75, 1.5]],
  ['sd-alaska', 63360 / 12, [63360]],
  ['kc-sd-1', N(ft(3.25)), [3.25 * 24000]],
  ['kc-sd-2', N(mapIn(4500)), [4500 * 2000]],
  ['kc-sd-3', N(F(2.5).mul(1000)), [N(ft(2.5))]],
  // Lesson 2: Proportional Reasoning
  ['pr-solve-in', N(F(1.75).mul(24000)), [r(1.75 / 24000, 6)]],
  ['pr-solve-ft', N(F(1.75).mul(24000).div(12)), [42000]],
  ['pr-accuracy', N(F(1, 50).mul(24000).div(12)), [N(F(1, 50).mul(24000))]],
  ['pr-accuracy-map', N(F(40).div(FT_PER_IN)), [N(F(40).mul(FT_PER_IN))]],
  ['pr-contour', 20, [40]],
  ['pr-ss-ur', N(UR), [r(N(PU.mul(PS).div(SQ)), 4), N(PU.mul(PQ.coef).div(PS))]],
  ['pr-ss-ft', N(ft(UR)), [N(ft(PU.mul(PS).div(SQ)))]],
  ['pr-ss-su', N(ft(SU)), [r(N(ft(QR.coef.mul(PS).div(SQ))), 1), N(SU)]],
  ['pr-gps', N(mapIn(F(2.5).mul(MILE))), [2.5 * MILE]],
  ['kc-pr-1', N(F(1.5).mul(0.8).div(1.2)), [r(1.5 * 1.2 / 0.8, 4), 1.5 * 2.0 / 1.2]],
  ['kc-pr-2', N(ft(0.25)), [0.25 * 24000]],
  // Lesson 3: Similar Figures
  ['sf-angle', 53, [106]],
  ['sf-side', N(QR.coef.mul(K)), [N(QR.coef)]],
  ['sf-k-upper', N(F(1.2).div(1.5)), [N(F(1.5).div(1.2)), 0.3]],
  ['sf-upper-ft', N(F(4000).mul(0.8)), [N(F(4000).div(0.8))]],
  ['sf-window-fit', N(F(8.5).div(4)), [N(F(11).div(5))]],
  ['kc-sf-2', N(F(2).mul(F(1.8).div(1.2))), [N(F(2).mul(F(1.2).div(1.8))), 2.6]],
  // Lesson 4: Scale Factors
  ['sc-k', K, [0.5]],
  ['sc-k-back', 0.5, [2]],
  ['sc-perimeter', N(loopIn.mul(K)), [N(loopIn.mul(K * K))]],
  ['sc-area-window', 4 * 5 * K * K, [4 * 5 * K]],
  ['sc-area-loop', 1.5 * K * K, [1.5 * K]],
  ['sc-ground-area', N(F(1.5).mul(FT_PER_IN).mul(FT_PER_IN)), [1.5 * 2000, 1.5 * 24000 ** 2]],
  ['sc-ground-sqmi', r(6000000 / MILE ** 2, 2), [r(6000000 / MILE, 1)], 0.005],
  ['sc-ratio-area', 24000 ** 2, [24000]],
  ['sc-true-height', N(F(1200).mul(12).div(24000)), [1200 * 12, N(F(1200).div(24000))]],
  ['sc-ridge-vol', N(F(1, 2).mul(F(5, 2)).mul(F(3, 5)).mul(4)), [N(F(5, 2).mul(F(3, 5)).mul(4)), N(F(1, 3).mul(F(5, 2)).mul(F(3, 5)).mul(4))]],
  ['sc-vol-half', N(F(3).mul(F(1, 8))), [1.5, 0.75]],
  ['sc-vol-double', 3 * 8, [6, 12]],
  ['sc-vol-k', 3, [9]],
  ['sc-board-half', N(F(20).mul(F(1, 4))), [10, 2.5]],
  ['sc-exaggerated', 3 * 2, [24]],
  ['kc-sc-1', 9, [3]],
  ['kc-sc-2', 5 * 8, [10, 20]],
];
const ANS = {};
for (const [id, a, traps, tol = 1e-9] of NUM) {
  ANS[id] = a;
  ok(`${id}: every trap is more than 1.5% from the answer (and outside its tolerance)`, traps.every(t => apart(t, a) && Math.abs(t - a) > tol), { a, traps });
}
const KEY = {
  'sd-scale-ft': 2000, 'sd-creek': 3000, 'sd-traverse': 4000, 'sd-diagonal': 2.5, 'sd-diagonal-ft': 5000, 'sd-loop-ft': 12000, 'sd-loop-mi': 2.3, 'sd-mile-map': 2.64, 'sd-plan': 0.75,
  'sd-redraw-scale': 12000, 'sd-redraw-creek': 3, 'sd-alaska': 5280, 'kc-sd-1': 6500, 'kc-sd-2': 2.25, 'kc-sd-3': 2500,
  'pr-solve-in': 42000, 'pr-solve-ft': 3500, 'pr-accuracy': 40, 'pr-accuracy-map': 0.02, 'pr-contour': 20, 'pr-ss-ur': 1.5, 'pr-ss-ft': 3000, 'pr-ss-su': 1600, 'pr-gps': 6.6, 'kc-pr-1': 1, 'kc-pr-2': 500,
  'sf-angle': 53, 'sf-side': 4, 'sf-k-upper': 0.8, 'sf-upper-ft': 3200, 'sf-window-fit': 2.125, 'kc-sf-2': 3,
  'sc-k': 2, 'sc-k-back': 0.5, 'sc-perimeter': 12, 'sc-area-window': 80, 'sc-area-loop': 6, 'sc-ground-area': 6000000, 'sc-ground-sqmi': 0.22, 'sc-ratio-area': 576000000,
  'sc-true-height': 0.6, 'sc-ridge-vol': 3, 'sc-vol-half': 0.375, 'sc-vol-double': 24, 'sc-vol-k': 3, 'sc-board-half': 5, 'sc-exaggerated': 6, 'kc-sc-1': 9, 'kc-sc-2': 40,
};
for (const [id, v] of Object.entries(KEY)) ok(`${id} = ${v} (the A7 answer)`, near(ANS[id], v, 1e-9), ANS[id]);
ok('sd-mile-map: 5,280 ÷ 2,000 = 2.64 in exactly', F(5280).div(2000).eq(2.64));
ok('sc-ground-sqmi: 6,000,000 ÷ 27,878,400 = 0.2152… → 0.22', MILE ** 2 === 27878400 && r(6e6 / 27878400, 4) === 0.2152);
ok('sc-vol-k: volume ratio 27 → length ratio ∛27 = 3', 3 ** 3 === 27);
ok('kc-sc-1: k = 3 → area ratio 9; kc-sc-2: 5 × 2³ = 40', 3 ** 2 === 9 && 5 * 2 ** 3 === 40);
ok('sc-exaggerated: heights ×2 (lengths and widths ×1) doubles the volume, 3 → 6; a similar ×2 model would be ×8 = 24', 3 * 2 * 1 * 1 === 6 && 3 * 2 ** 3 === 24);
ok('sc-ridge-vol: the ridge prism, triangle base 2.5 in, height 0.6 in, length 4 in → ½ × 2.5 × 0.6 × 4 = 3 cu in', F(1, 2).mul(F(5, 2)).mul(F(3, 5)).mul(4).eq(3));

// fields / points items
const FIELDS = {
  'sd-redraw-point': [T.dilate(R, 2).map(N), [[3, 2.5], [1.5, 1.25]]],
  'sf-image-p': [pk(P), [T.dilate(P, 2).map(N), T.translate(P, V).map(N)]],
  'sf-image-r': [pk(R), [T.translate(R, V).map(N), T.dilate(R, 2).map(N)]],
  'kc-sf-1': [pk(Q), [T.translate(Q, V).map(N), T.dilate(Q, 2).map(N)]],
};
ok('sd-redraw-point R (3, 2.5) → (6, 5)', FIELDS['sd-redraw-point'][0].join() === '6,5');
ok('sf-image-p P → (2.25, 2.5); sf-image-r R → (6.25, 5.5); kc-sf-1 Q → (2.25, 5.5)', FIELDS['sf-image-p'][0].join() === '2.25,2.5' && FIELDS['sf-image-r'][0].join() === '6.25,5.5' && FIELDS['kc-sf-1'][0].join() === '2.25,5.5');
for (const [id, [a, traps]] of Object.entries(FIELDS)) ok(`${id}: no trap point equals the answer`, traps.every(t => t.join() !== a.join()), { a, traps });

// choice items: the facts each one rests on
const ratios = (a, b) => a.map((x, i) => F(b[i]).div(x));
const similar = (a, b) => { const k = ratios([...a].sort((x, y) => x - y), [...b].sort((x, y) => x - y)); return k.every(x => x.eq(k[0])); };
ok('sf-test-upper: 1.2, 1.6, 2.0 is similar to 1.5, 2, 2.5 (k = 0.8)', similar([1.5, 2, 2.5], [1.2, 1.6, 2.0]));
ok('sf-test-spur: 1, 2, 2.5 is not similar to 1.5, 2, 2.5', !similar([1.5, 2, 2.5], [1, 2, 2.5]));
ok('sf-window: 4 × 5 is not similar to 8.5 × 11 (4/8.5 ≠ 5/11); 4 × 5 is similar to 8 × 10', !similar([4, 5], [8.5, 11]) && similar([4, 5], [8, 10]));
ok('kc-sf-3: 2, 3, 4 and 3, 4.5, 6 are similar (k = 1.5)', similar([2, 3, 4], [3, 4.5, 6]));
ok('pr-converse: PV 1.0, VQ 0.5, PW 1.5, WR 1.0 → 2 ≠ 1.5, not parallel', !F(1).div(0.5).eq(F(1.5).div(1)));
ok('kc-pr-3: 0.9/0.6 = 1.2/0.8 = 1.5 (parallel)', F(0.9).div(0.6).eq(F(1.2).div(0.8)) && F(0.9).div(0.6).eq(1.5));
ok('sf-aa: ∠PSU = ∠PQR = 90° (SU and QR both horizontal, PQ vertical)', S[1].eq(U[1]) && P[0].eq(Q[0]));

// choice items: each option's truth is computed, and exactly one must be right
const solveG = (a, b, c) => N(F(c).mul(b).div(a));                      // a/b = c/g → g = b·c/a
const CHOICE = {
  'sd-detail': [[1, 24000], [1, 100000], [1, 250000]].map(([a, b], i, all) => F(a, b).valueOf() === Math.max(...all.map(([x, y]) => x / y))).concat([false]),   // 1:24,000 / 1:100,000 / 1:250,000 / all the same (F2: larger scale, more detail)
  'pr-setup': [solveG(1, 2000, 1.75) === 3500, N(F(1.75).div(2000)) === 3500, N(F(1.75).mul(24000)) === 3500, N(F(1.75).div(24000).mul(12)) === 3500],   // 1/2000 = 1.75/g · 1/2000 = g/1.75 · 1/24,000 = 1.75/g (g in ft) · g = 1.75 ÷ 24,000 × 12
  'pr-converse': [F(1).div(0.5).eq(F(1.5).div(1)), !F(1).div(0.5).eq(F(1.5).div(1))],                                  // parallel / not parallel
  'kc-pr-3': [F(0.9).div(0.6).eq(F(1.2).div(0.8)), !F(0.9).div(0.6).eq(F(1.2).div(0.8))],
  'sf-sequence': [pocket(P), T.dilate(T.translate(P, V), K), T.translate(T.dilate(P, F(1, 2)), V), T.translate(P, V)].map(X => X.map(N).join() === pk(P).join()),
  'sf-test-upper': [similar([1.5, 2, 2.5], [1.2, 1.6, 2.0]), !similar([1.5, 2, 2.5], [1.2, 1.6, 2.0])],
  'sf-test-spur': [similar([1.5, 2, 2.5], [1, 2, 2.5]), !similar([1.5, 2, 2.5], [1, 2, 2.5])],
  'sf-window': [similar([4, 5], [8.5, 11]), !similar([4, 5], [8.5, 11])],
  'sf-stretch': [similar([4, 5], [4 * 2.125, 5 * 2.2]), !similar([4, 5], [4 * 2.125, 5 * 2.2])],
  'kc-sf-3': [similar([2, 3, 4], [3, 4.5, 6]), !similar([2, 3, 4], [3, 4.5, 6])],
  'kc-sc-3': [2, 4, 8, 1].map(m => m === K * K),                                                                         // shading area ×2 / ×4 / ×8 / ×1
};
const RIGHT = { 'sd-detail': 0, 'pr-setup': 0, 'pr-converse': 1, 'kc-pr-3': 0, 'sf-sequence': 0, 'sf-test-upper': 0, 'sf-test-spur': 1, 'sf-window': 1, 'sf-stretch': 1, 'kc-sf-3': 0, 'kc-sc-3': 1 };
for (const [id, truth] of Object.entries(CHOICE)) ok(`${id}: exactly one right option, option ${RIGHT[id] + 1} (the A7 answer)`, truth.filter(Boolean).length === 1 && truth[RIGHT[id]] === true, truth);
ok('sf-sequence trap: translating first, then dilating, sends P to (2.5, 3), not (2.25, 2.5)', T.dilate(T.translate(P, V), K).map(N).join() === '2.5,3');

// ---------------------------------------------------------------- practice spaces
const q4 = []; for (let i = 1; i <= 25; i++) if (i !== 4) q4.push(F(i, 4));      // 0.25 … 6.25 in, skipping 1 in (where 2,000 ÷ L would equal L × 2,000)
const sp = {};
// p-sd-real: map length → feet
sp.sdReal = q4.map(L => ({ L, a: N(ft(L)), traps: [N(L) * 24000, r(2000 / N(L), 1)] }));
// p-sd-pocket: ground feet → pocket-map inches (1:12,000)
sp.sdPocket = []; for (let D = 500; D <= 6250; D += 250) sp.sdPocket.push({ D, a: D / 1000, traps: [D / 2000, D / 4000] });
// p-pr-ss: PS, SQ, PU (tenths, 0.4–1.2 / 0.4–1.6) with UR = PU·SQ/PS a whole number of tenths and ≤ 2.4
sp.prSS = [];
for (let a = 4; a <= 12; a += 2) for (let b = 4; b <= 12; b += 2) for (let c = 4; c <= 16; c += 2) {
  if (a === b) continue;
  const PSx = F(a, 10), SQx = F(b, 10), PUx = F(c, 10), URx = PUx.mul(SQx).div(PSx);
  if (!URx.mul(10).int || N(URx) > 2.4) continue;
  const inv = N(PUx.mul(PSx).div(SQx)), pw = N(PUx.mul(PSx.add(SQx)).div(PSx));
  sp.prSS.push({ PS: N(PSx), SQ: N(SQx), PU: N(PUx), a: N(URx), traps: [r(inv, 4), pw] });
}
// p-pr-reverse: ground feet → 1:24,000 map inches
sp.prRev = []; for (let D = 500; D <= 12000; D += 500) sp.prRev.push({ D, a: N(mapIn(D)), traps: [D * 2000, r(D / 24000, 6)] });
// p-sf-missing: base triangle (map inches) × k, find one side
const BASES = [[0.9, 1.2, 1.5], [1.2, 1.6, 2.0], [1.5, 2.0, 2.5], [0.5, 1.2, 1.3]];
const KS = [0.5, 1.5, 2, 2.5, 3];
sp.sfMissing = []; for (const B of BASES) for (const k of KS) for (const side of [0, 1, 2]) sp.sfMissing.push({ B, k: N(k), side, a: N(F(B[side]).mul(k)), traps: [r(B[side] / N(k), 4)] });
// p-sf-test: a base triangle against a scaled copy (similar) or one with a changed side (not)
sp.sfTest = []; for (const B of BASES) for (const k of KS) for (const bump of [null, 0, 1, 2]) {
  const C = B.map((x, i) => N(F(x).mul(k)) + (bump === i ? 0.3 : 0));
  sp.sfTest.push({ B, C, similar: similar(B, C) });
}
// p-sc-area: area × k²; p-sc-volume: volume × k³
const KA = [0.5, 1.5, 2, 3, 4], AREAS = [2, 3, 4, 6, 8, 10, 12, 20], VOLS = [2, 4, 5, 8, 10, 12, 16, 24];
sp.scArea = []; for (const k of KA) for (const A of AREAS) sp.scArea.push({ k: N(k), A, a: N(F(A).mul(F(k)).mul(F(k))), traps: [N(F(A).mul(k)), N(F(A).mul(k).mul(k).mul(k))] });
sp.scVol = []; for (const k of KA) for (const Vv of VOLS) sp.scVol.push({ k: N(k), V: Vv, a: N(F(Vv).mul(k).mul(k).mul(k)), traps: [N(F(Vv).mul(k)), N(F(Vv).mul(k).mul(k))] });
const sizes = Object.fromEntries(Object.entries(sp).map(([k, v]) => [k, v.length]));
console.log('Practice spaces:', JSON.stringify(sizes));
for (const [name, list] of Object.entries(sp)) {
  if (name === 'sfTest') { ok('p-sf-test: both answers occur, and every "similar" case is an exact scaled copy', list.some(x => x.similar) && list.some(x => !x.similar) && list.filter(x => x.similar).every(x => x.C.every((c, i) => near(c, x.B[i] * x.C[0] / x.B[0], 1e-9)))); continue; }
  const bad = list.filter(x => !x.traps.some(t => apart(t, x.a)) || x.traps.some(t => near(t, x.a, 1e-9)));
  ok(`${name}: no trap equals its answer (${list.length} sheets)`, bad.length === 0, bad.slice(0, 3));
  const unoff = list.filter(x => x.traps.some(t => !apart(t, x.a)));
  if (unoff.length) console.log(`  note: ${name}: ${unoff.length} sheets have a trap within 1.5% of the answer; that trap isn't offered there`);
}
ok('Every practice space has at least 24 sheets', Object.values(sizes).every(s => s >= 24), sizes);

// ---------------------------------------------------------------- final rounds A–D
const ROUNDS = [
  { id: 'A', real: 2.75, miles: 15000, pocket: 4500, ss: [0.8, 1.2, 1.4], rev: 3500, conv: [0.6, 0.9, 0.8, 1.2], img: [[2, 1], 2, [1, 0]], miss: [[1.2, 1.6, 2.0], 1.5, 1], test: [[1.5, 2, 2.5], [2.4, 3.2, 4.0]], area: [2.5, 2], vol: [56, 0.5], scale: 3000 },
  { id: 'B', real: 3.75, miles: 9000, pocket: 3750, ss: [1.0, 0.6, 1.5], rev: 5500, conv: [1.0, 0.5, 1.2, 0.8], img: [[1.5, 2], 2, [0, 1]], miss: [[1.5, 2, 2.5], 1.4, 2], test: [[1.2, 1.6, 2.0], [1.8, 2.4, 2.8]], area: [6, 1.5], vol: [4, 2], scale: 20000 },
  { id: 'C', real: 3.5, miles: 20000, pocket: 5250, ss: [0.5, 0.7, 1.0], rev: 2500, conv: [0.9, 0.6, 1.5, 1.0], img: [[1, 3], 3, [0.5, 0.5]], miss: [[0.9, 1.2, 1.5], 2.5, 2], test: [[0.9, 1.2, 1.5], [2.7, 3.6, 4.5]], area: [2, 3], vol: [2, 3], scale: 60000 },
  { id: 'D', real: 4.25, miles: 18000, pocket: 6250, ss: [1.2, 0.9, 1.6], rev: 7500, conv: [0.8, 0.4, 1.0, 0.6], img: [[2.5, 1], 2, [-1, 1]], miss: [[1.5, 2, 2.5], 1.8, 1], test: [[2, 3, 4], [3, 4.5, 5.5]], area: [5, 0.5], vol: [10, 1.5], scale: 96000 },
];
const WANT = {
  A: { 'f-sd-real': 5500, 'f-sd-miles': 2.8, 'f-sd-pocket': 4.5, 'f-pr-ss': 2.1, 'f-pr-reverse': 1.75, 'f-pr-converse': 'parallel', 'f-sf-image': '5,2', 'f-sf-missing': 2.4, 'f-sf-test': 'similar', 'f-sc-area': 10, 'f-sc-volume': 7, 'f-sc-k': 8 },
  B: { 'f-sd-real': 7500, 'f-sd-miles': 1.7, 'f-sd-pocket': 3.75, 'f-pr-ss': 0.9, 'f-pr-reverse': 2.75, 'f-pr-converse': 'not parallel', 'f-sf-image': '3,5', 'f-sf-missing': 3.5, 'f-sf-test': 'not similar', 'f-sc-area': 13.5, 'f-sc-volume': 32, 'f-sc-k': 1.2 },
  C: { 'f-sd-real': 7000, 'f-sd-miles': 3.8, 'f-sd-pocket': 5.25, 'f-pr-ss': 1.4, 'f-pr-reverse': 1.25, 'f-pr-converse': 'parallel', 'f-sf-image': '3.5,9.5', 'f-sf-missing': 3.75, 'f-sf-test': 'similar', 'f-sc-area': 18, 'f-sc-volume': 54, 'f-sc-k': 0.4 },
  D: { 'f-sd-real': 8500, 'f-sd-miles': 3.4, 'f-sd-pocket': 6.25, 'f-pr-ss': 1.2, 'f-pr-reverse': 3.75, 'f-pr-converse': 'not parallel', 'f-sf-image': '4,3', 'f-sf-missing': 3.6, 'f-sf-test': 'not similar', 'f-sc-area': 1.25, 'f-sc-volume': 33.75, 'f-sc-k': 0.25 },
};
const LESSON_NUMS = new Set(Object.values(KEY));
const FINAL_TRAPS = {};
for (const X of ROUNDS) {
  const v = {
    'f-sd-real': N(ft(X.real)),
    'f-sd-miles': r(X.miles / MILE, 1),
    'f-sd-pocket': X.pocket / 1000,
    'f-pr-ss': N(F(X.ss[2]).mul(X.ss[1]).div(X.ss[0])),
    'f-pr-reverse': N(mapIn(X.rev)),
    'f-pr-converse': F(X.conv[0]).div(X.conv[1]).eq(F(X.conv[2]).div(X.conv[3])) ? 'parallel' : 'not parallel',
    'f-sf-image': T.translate(T.dilate(X.img[0], X.img[1]), X.img[2]).map(N).join(),
    'f-sf-missing': N(F(X.miss[0][X.miss[2]]).mul(X.miss[1])),
    'f-sf-test': similar(...X.test) ? 'similar' : 'not similar',
    'f-sc-area': N(F(X.area[0]).mul(X.area[1]).mul(X.area[1])),
    'f-sc-volume': N(F(X.vol[0]).mul(X.vol[1]).mul(X.vol[1]).mul(X.vol[1])),
    'f-sc-k': N(F(24000).div(X.scale)),
  };
  const bad = Object.entries(WANT[X.id]).filter(([k, w]) => (typeof w === 'number' ? !near(v[k], w, 1e-9) : v[k] !== w));
  ok(`Round ${X.id}: every value matches the spec's table`, bad.length === 0, bad.map(([k, w]) => `${k}: ${v[k]} vs ${w}`));
  const reps = ['f-sd-real', 'f-sd-miles', 'f-sd-pocket', 'f-pr-ss', 'f-pr-reverse', 'f-sf-missing', 'f-sc-area', 'f-sc-volume', 'f-sc-k'].filter(k => LESSON_NUMS.has(v[k]));
  ok(`Round ${X.id}: no computed final number repeats a lesson answer`, reps.length === 0, reps.map(k => `${k} = ${v[k]}`));
  const T_ = {
    'f-sd-real': [N(F(X.real).mul(24000)), r(2000 / N(F(X.real)), 1)],
    'f-sd-miles': [X.miles / 1000],
    'f-sd-pocket': [X.pocket / 2000, X.pocket / 4000],
    'f-pr-ss': [r(N(F(X.ss[2]).mul(X.ss[0]).div(X.ss[1])), 4), N(F(X.ss[2]).mul(F(X.ss[0]).add(X.ss[1])).div(X.ss[0]))],
    'f-pr-reverse': [X.rev * 2000],
    'f-sf-missing': [r(X.miss[0][X.miss[2]] / N(F(X.miss[1])), 4)],
    'f-sc-area': [N(F(X.area[0]).mul(X.area[1])), N(F(X.area[0]).mul(X.area[1]).mul(X.area[1]).mul(X.area[1]))],
    'f-sc-volume': [N(F(X.vol[0]).mul(X.vol[1])), N(F(X.vol[0]).mul(X.vol[1]).mul(X.vol[1]))],
    'f-sc-k': [N(F(X.scale).div(24000))],
  };
  FINAL_TRAPS[X.id] = T_;
  const tbad = Object.entries(T_).filter(([k, ts]) => ts.some(t => !apart(t, v[k])));
  ok(`Round ${X.id}: every trap is more than 1.5% from its answer`, tbad.length === 0, tbad.map(([k, ts]) => `${k}: ${v[k]} vs ${ts}`));
  const img = v['f-sf-image'], tOnly = T.translate(X.img[0], X.img[2]).map(N).join(), dOnly = T.dilate(X.img[0], X.img[1]).map(N).join();
  ok(`Round ${X.id}: f-sf-image traps (translation only ${tOnly}; dilation only ${dOnly}) differ from the answer`, tOnly !== img && dOnly !== img);
  console.log(`Round ${X.id}:`, JSON.stringify(v), 'traps', JSON.stringify(T_));
}
ok('The converse and similarity answers alternate across rounds (not the same option every round)', new Set(ROUNDS.map(X => WANT[X.id]['f-pr-converse'])).size === 2 && new Set(ROUNDS.map(X => WANT[X.id]['f-sf-test'])).size === 2);
ok('Final miles round to 0.1 cleanly (not within 0.005 mi of a rounding boundary)', ROUNDS.every(X => { const m = X.miles / MILE * 10; return Math.abs(m - Math.floor(m) - 0.5) > 0.05; }), ROUNDS.map(X => X.miles / MILE));
console.log(`\nChecks: ${pass} passed, ${fail} failed.`);
process.exit(fail ? 1 : 0);

```

### A10.2 The script's output

```
Practice spaces: {"sdReal":24,"sdPocket":24,"prSS":68,"prRev":24,"sfMissing":60,"sfTest":80,"scArea":40,"scVol":40}
Round A: {"f-sd-real":5500,"f-sd-miles":2.8,"f-sd-pocket":4.5,"f-pr-ss":2.1,"f-pr-reverse":1.75,"f-pr-converse":"parallel","f-sf-image":"5,2","f-sf-missing":2.4,"f-sf-test":"similar","f-sc-area":10,"f-sc-volume":7,"f-sc-k":8} traps {"f-sd-real":[66000,727.3],"f-sd-miles":[15],"f-sd-pocket":[2.25,1.125],"f-pr-ss":[0.9333,3.5],"f-pr-reverse":[7000000],"f-sf-missing":[1.0667],"f-sc-area":[5,20],"f-sc-volume":[28,14],"f-sc-k":[0.125]}
Round B: {"f-sd-real":7500,"f-sd-miles":1.7,"f-sd-pocket":3.75,"f-pr-ss":0.9,"f-pr-reverse":2.75,"f-pr-converse":"not parallel","f-sf-image":"3,5","f-sf-missing":3.5,"f-sf-test":"not similar","f-sc-area":13.5,"f-sc-volume":32,"f-sc-k":1.2} traps {"f-sd-real":[90000,533.3],"f-sd-miles":[9],"f-sd-pocket":[1.875,0.9375],"f-pr-ss":[2.5,2.4],"f-pr-reverse":[11000000],"f-sf-missing":[1.7857],"f-sc-area":[9,20.25],"f-sc-volume":[8,16],"f-sc-k":[0.8333333333333334]}
Round C: {"f-sd-real":7000,"f-sd-miles":3.8,"f-sd-pocket":5.25,"f-pr-ss":1.4,"f-pr-reverse":1.25,"f-pr-converse":"parallel","f-sf-image":"3.5,9.5","f-sf-missing":3.75,"f-sf-test":"similar","f-sc-area":18,"f-sc-volume":54,"f-sc-k":0.4} traps {"f-sd-real":[84000,571.4],"f-sd-miles":[20],"f-sd-pocket":[2.625,1.3125],"f-pr-ss":[0.7143,2.4],"f-pr-reverse":[5000000],"f-sf-missing":[0.6],"f-sc-area":[6,54],"f-sc-volume":[6,18],"f-sc-k":[2.5]}
Round D: {"f-sd-real":8500,"f-sd-miles":3.4,"f-sd-pocket":6.25,"f-pr-ss":1.2,"f-pr-reverse":3.75,"f-pr-converse":"not parallel","f-sf-image":"4,3","f-sf-missing":3.6,"f-sf-test":"not similar","f-sc-area":1.25,"f-sc-volume":33.75,"f-sc-k":0.25} traps {"f-sd-real":[102000,470.6],"f-sd-miles":[18],"f-sd-pocket":[3.125,1.5625],"f-pr-ss":[2.1333,2.8],"f-pr-reverse":[15000000],"f-sf-missing":[1.1111],"f-sc-area":[2.5,0.625],"f-sc-volume":[15,22.5],"f-sc-k":[4]}

Checks: 164 passed, 0 failed.

```

## A11. Sources

From the approved brief (`curriculum/mtb-research/geometry-u6-similarity-and-scale.md`):
- **F1:** "Why are USGS topographic maps called 'quadrangles'?", U.S. Geological Survey, https://www.usgs.gov/faqs/why-are-usgs-topographic-maps-called-quadrangles
- **F2, F3:** *Topographic Mapping* (online edition, historical reference), U.S. Geological Survey, https://pubs.usgs.gov/gip/topomapping/topo.html
- **F4:** "Q&As About USGS Trail Data", U.S. Geological Survey, https://www.usgs.gov/national-digital-trails/qas-about-usgs-trail-data
- **F5:** "USGS Maps Will Help You Explore the Great Outdoors", U.S. Geological Survey, June 9, 2020, https://www.usgs.gov/news/usgs-maps-will-help-you-explore-great-outdoors
- **F6:** "What Is a Raised Relief Map?", Whiteclouds, https://www.whiteclouds.com/what-is/what-is-a-raised-relief-map/
- **F7:** O*NET 17-1021.00 Cartographers and Photogrammetrists, https://www.onetonline.org/link/summary/17-1021.00

**Standards:** the Common Core pages linked in A2 (7/G, 7/RP, 8/G, HSG/SRT, HSG/MG, HSG/GMD, HSN/Q), confirmed 2026-12-06.

**Not used:**
- the runner-up's facts (the scaled-down bikes)
- everything in the brief's §11 marked not verified (the BLS page, typical exaggeration values, the Penn State page)
- the F2 product count (the page is a historical reference) and the metric 1:25,000 side note (Gate A: US units only)

---

# PART B: IMPLEMENTATION REQUIREMENTS

## B1. Placement

- **Lab id and route:** `quad-sheet`, at `learning-lab/quad-sheet/`.
- **Activity:** in `content/classes/activities.mjs`, with:
  - `sport: 'mtb'` (or omitted: MTB is the default)
  - `type: 'lab'`
  - home topic `geo.scale-drawings`
  - skills: all 12 in A2
  - `tracking.gameId: 'quad-sheet'`
- **Mission routes:**

  | Topic | Route |
  |---|---|
  | `geo.scale-drawings` | `#scale` |
  | `geo.proportional-reasoning` | `#proportion` |
  | `geo.similar-figures` | `#similar` |
  | `geo.scale-factors` | `#factors` |

  Each goes in the activity's `stages`. The missions run in this order (the authoring decision above), whatever the course map's topic order.
- **Where it's listed:** first on the four Geometry Unit 6 topic pages. The Ski Geometry topic pages list it under "Also in Mountain biking".
- **Replaces nothing.** Geometry has no lab for this unit.
- **Back link:** `main.js` accepts `?from=` for `classes/…`, `ski/classes/…` and `teacher-curriculum/…`, as the other math labs do. With no `from`, Exit goes to `classes/geometry/scale-drawings/`.
- **The topic hooks** in `content/classes/curriculum.mjs` are left as they are. Scale Drawings already has the MTB hook "A trail map at 1:24,000: measure on the map, work out the real distance"; the other three have none for MTB. Adding map hooks is the owner's call (an open question at Gate B).
- **Lock In:** the lab page loads `js/lock-in.js` like every lab page (check-site enforces it).

## B2. Reuse

- **The shell:** `lesson-kit/missions.js` (`mountMissions`), with:
  - four missions
  - the final with rounds A–D (the `final.firstTry` pass rule, 10 of 12)
  - the extension (the ride map)
  - the report
- **Questions:**
  - `ask.js` types `choice`, `number`, `fields` (points as x and y) and the written answer, saved as the other labs save it.
  - Number answers accept commas (12,000) and the fraction forms in A7; miles and square miles use the A7 tolerances.
  - Options use a deterministic shuffle. No final choice item's right answer sits in the same option position in all four rounds (B7).
- **Exact math:**
  - `frac.js` for every answer, trap, ratio and scale factor
  - `transforms.js` `dilate` and `translate` for every image point
  - `triangles.js` `hypotenuse` for Return Run
  - `validate.js` for parsing (commas, fractions)
- **No new kit module.** Scale conversions are one-line Frac products and stay in the lab's `logic/`. If the implementer finds a general need (for example a unit-conversion helper), it's proposed in the implementation report, free of lab names.
- **Shared components:**
  - the Math Workbench, predict, tutor and report components
  - `controls.js` for the steppers, the k slider, the scale switch and the pickers
- **Drawing:**
  - The sheet, the contours, the trails, the page outline and the relief piece are original SVG drawn from the model. The contour lines are decorative and never graded.
  - The ruler and readouts show model values; no graded answer reads a drawn position.
- **Look:**
  - The MTB lab palette, with the lab's CSS scoped under one root class (`.qs`).
  - The sheet is styled as a generic topographic map (contours, a grid, a scale bar). It doesn't copy a real USGS sheet's layout, collar text, seal or symbols (B8).
  - The page font needs the symbol fallback for ⟨ ⟩, ∛, ∥, ~ and ≈, checked in a zoomed screenshot.

## B3. Interactive activity requirements

| Interactive | Controls (keyboard alternative) | Updates live | Computed from the model | Presets | Graded? | Reduced motion |
|---|---|---|---|---|---|---|
| L1 map table | trail picker (Creek Climb, Ridge Traverse, Return Run, the loop); point picker for two points; scale switch 1:24,000 / 1:12,000 / 1:63,360 (`segs`, arrow keys) | the ruler, the map length, the chain map in → ground in → ft → mi; the scale bar | Frac scale products; `hypotenuse` | each trail; the loop | no | the ruler appears without animation |
| L2 connector planner | S stepper along Creek Climb in 0.1 in steps (arrow keys); "tilt" toggle | PS, SQ, PU, UR, both ratios, SU in inches and feet, "parallel ✓ / not parallel ✗" | side-splitter with Frac | S at 0.6 (the Middle Line); tilted | no | none |
| L3 enlarger | k slider 0.5–2.5 in 0.125 steps; move pad in 0.25 in steps (arrow keys); "stretch to fill" button; loop tester picker (Knob Loop, Spur Loop) | the images of P, Q and R; side lengths, the angle at P, side ratios; "fits the page ✓/✗"; "similar ✓/✗" with the three ratios | `dilate`, `translate`; Frac ratios | k 2 + ⟨0.25, 0.5⟩ (the pocket map); k 2.125; stretch | no | the map redraws in place |
| L4 print and resin bench | k picker ½, 1, 2, 3; "exaggerate heights" 1× / 2× | the window's perimeter and area, the ridge piece's volume, each with "× k", "× k²", "× k³"; "similar ✓/✗" | Frac powers | k ½, 2; 2× exaggeration | no | none |

The drawing never decides a result: every graded answer is checked against the model's numbers, not pixels.

## B4. Progress, XP and reporting

- **Question kinds:** `quad-sheet:<id>` for every A7 id, including the final's `f-*` items, all lowercase. Each lesson item is mapped to the skills in its A7 Skill column, and each final item to the skills in its A7 row.
- **Practice:**
  - two generated kinds per lesson: `p-sd-real`, `p-sd-pocket`, `p-pr-ss`, `p-pr-reverse`, `p-sf-missing`, `p-sf-test`, `p-sc-area`, `p-sc-volume`
  - each sheet gets a question key, so it counts as new questions
  - 67 lesson items, 12 final items and 8 practice kinds make 87 question kinds
- **The final:** `quad-sheet.final` in `supabase/rewards.sql`, with a `reward_activities` row `quad-sheet` (type lab, course `geo`, session).
- **SQL to re-run:** `supabase/curriculum.sql`, `supabase/catalog.sql` and `supabase/rewards.sql`.
- **The report:**
  - accuracy by lesson
  - slips by the A8 groups:
    - units and conversions
    - scale direction
    - distances and loops
    - proportions and the side-splitter
    - similarity and transformations
    - scale factors for area and volume
  - the written answer (`sc-write`)
  - buttons to revisit each mission

## B5. Visual and accessibility requirements

- **Art:** original SVG only:
  - the sheet: the window, a light grid, decorative contours, the trails as labelled lines, the trailhead and junction markers, a scale bar
  - the page outline for the enlarger
  - the ridge piece as a simple prism with its dimensions
  
  No photos are needed. If the owner adds photos of real maps or relief models, record their licensing; no real map is presented as the alliance's.
- **Notation:**
  - Scales are written 1:24,000 and "1 in = 2,000 ft". Vectors are written ⟨a, b⟩.
  - Prompts, hints, feedback and solutions use ask.js's `q.speak` with the kit's `speakNotation`, so "1:24,000" is read "1 to 24,000", ∥ "is parallel to", ~ "is similar to", ∛ "the cube root of". If `speakNotation` doesn't yet voice any of these, the implementer adds generic words in the kit and reports it.
  - The lab's own page text gets the same words: worked examples, the workbench, readouts, tables and the ride map.
- **Marks:** trails are distinguished by label and line style (solid, dashed, dotted), never colour alone; ✓ and ✗ always come with words.
- **The framework's checklist** (§5) applies in full. Each drawing has a text description and a table of its points and lengths.

## B6. Disclaimers to enforce

`scripts/check-site.mjs` must check that the lab's source contains these exact strings:
1. `The ridge, its trails, the trail alliance and every distance in this lab are fictional, drawn in the style of a USGS 1:24,000 topographic map.`
2. `Map distances are horizontal and measured along straight segments, so a real trail is a little longer than the map says.`
3. `This lab is about scale, not route choice: it gives no riding, navigation-safety or trail advice. Real rides need current maps and local trail information.`
4. `The relief model's 2× vertical exaggeration is a design choice made for this lesson, not a standard.`
5. `Real organizations (the USGS and others) are named as context only; none is affiliated with Mathlete.`

All five appear on the opening screen. On the ride map, page 1 carries 1, 2 and 3 and page 2 carries all five. Also:
- **String 2** appears in Lesson 1 beside the map table.
- **String 3** appears in Lesson 1 beside the loop items and in Lesson 2 beside the connector planner.
- **String 4** appears in Lesson 4 beside the "exaggerate heights" switch.

## B7. Acceptance criteria

1. **The tests, `scripts/test-quad-sheet.mjs`,** recompute every A10 value independently with the kit. They also check every question of every practice sheet and every final round:
   - each question is well-formed and accepts its own answer (decimal, fraction and comma forms where A7 allows them)
   - no trap equals its answer
   - every multiple-choice item has exactly one right option
   - every image point equals the kit's `dilate` then `translate`
   - no final item's right option sits in the same position in all four rounds
   - no final value repeats a lesson answer
   - every misconception code is named in A8
2. Every one of the 12 skills is practised: `questionKinds()` covers each, and the activity's `tracking` maps them.
3. The four Geometry Unit 6 topic pages list Quad Sheet first and open the right mission. The course map no longer shows Unit 6 as "nothing yet" for MTB.
4. The Ski Geometry topic pages list it under "Also in Mountain biking".
5. Every interactive computes from the model; nothing is typed in. No graded answer reads a drawn position.
6. The disclaimers in B6 are present, and check-site enforces them.
7. Everything works by keyboard, including the connector planner, the enlarger's move pad and the k slider.
8. Feedback is announced; each drawing has a text description and a table.
9. Reduced motion is respected.
10. At 390 px there's no sideways scroll, and touch targets are ≥ 44 px.
11. `node scripts/check-site.mjs` and every offline suite pass.
12. **The ride map prints on two Letter pages in black,** both blank and with a long written answer:
    - page 1's map frame measures 8 × 10 in when printed at 100% (checked in the print preview's PDF), and its scale bar measures 1 in for 1,000 ft
    - page 2 holds the legend, the relief card and the written answer without spilling onto a third page
13. A browser run-through is done as a student, or recorded as not run. It covers:
    - every mission, with wrong and right answers
    - a reload
    - the final at 10 of 12
    - the ride map and its print
    - a focus check that no button loses keyboard focus after it's pressed (the Wayfinder review's finding 2)
    - a zoomed screenshot of ⟨ ⟩, ∛, ∥, ~ and ≈
    - the Lock In button in the lab's top bar

## B8. Non-goals

- **No route or safety advice:** no riding, navigation-safety, route-choice, trail-condition or trail-difficulty content, and no claim about any real trail (disclaimer 3; the MTB limits).
- **No real places or maps:** Cinder Ridge isn't a real place, and the sheet doesn't copy a real USGS map's layout, collar, seal or symbols. The USGS, Whiteclouds and O*NET are named only as sources.
- **No GPS or slope distance math:** distances are horizontal (A3); there's no slope-length or elevation-gain calculation.
- **No vertical-exaggeration recommendation:** the 2× is the lesson's choice (disclaimer 4), and no typical value is stated (brief §11).
- **No metric side note** (Gate A: US units only), and no 1:25,000 items.
- **Nothing from the runner-up:** no scaled-down bike content.
- No new XP system, no AI grading and no mastery claims.
