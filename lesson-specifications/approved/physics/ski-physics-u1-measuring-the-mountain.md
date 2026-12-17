---
slug: ski-physics-u1-measuring-the-mountain
sport: ski
stage: spec
status: approved
approved_by: owner
approved_on: 2026-12-17
approval_note: 'Approved in chat (Gate B): "I approve on both", in answer to the summary of all 11 Ski Physics specs that asked to approve them "with the five cross-unit fixes above and the recommended defaults", and the Soft Landings addendum. Approved with: the five cross-unit fixes (Tabletop 4 ramp from Unit 2 in Unit 1; Unit 11 lift load within Unit 7''s 300 kW; skier masses labelled per person in cinder-peak.md; Rhea renamed Halvorsen; Unit 12 uses Unit 1''s uncertainty.js names), video spaces in Ski labs, planned Ski Lab tools kept separate, the proposed Ski wording and hooks, the proposed cinder-peak.md rows and kit additions, finals as drafted, and every other open question at its drafted default.'
previous: curriculum/ski-research/ski-physics-u1-measuring-the-mountain.md
lab_id: park-survey
---

# Lesson specification: Park Survey

**Mathlete Ski · Physics · Unit 1: Measuring the Mountain**

> Built from the approved research brief (`previous` above). Gate A was approved 2026-12-17 ("approve all 11 concepts, use Cinder Peak"); this spec authors the brief's recommended concept, Park Survey, at Cinder Peak (`curriculum/ski-research/cinder-peak.md`).
>
> **Rules:**
> - Follow `curriculum/mathlete-philosophy.md`, `curriculum/teaching-framework.md`, the physics rules in `product-specs/physicsCourseBlueprint.md` §3, and the Ski limits in `curriculum/ski-research/README.md`: no terrain or snow-safety decisions, no equipment settings, no speed or technique advice.
> - Every answer is computed and checked (§A10).
> - Real-world claims come only from the brief's verified facts, cited by ID (F1–F19). F20–F24 (the runner-up's snow-measurement facts) aren't used.
>
> **Part A is the educational content and Part B is the software requirements.** Educators review Part A; the implementer builds both.
>
> **Authoring decisions** (the owner can overrule any at Gate B):
> - **The jump is Tabletop 4, not the brief's.** The brief (§6) proposed a 20° ramp, a 6 m deck and a 30° landing dropping 4 m: those are Tabletop 3's numbers (Soft Landings). Cinder Peak's shared-numbers table, fixed after the brief, gives Unit 1 **Tabletop 4**, whose design Unit 2 owns: an **18°** takeoff, a **5 m** flat deck, a **27°** landing dropping **3.5 m**, an 18° inrun with a modelled 2.5 m/s², start poles every 5 m and a 1 m speed trap at the lip. Every survey value here is that design plus a labelled measurement error. All the brief's numbers were recomputed, and replaced where the jump changed (A10).
> - **Tabletop 4's ramp and inrun numbers come from Unit 2's approved spec** (`lesson-specifications/approved/physics/ski-physics-u2-kinematics.md`): the takeoff ramp is **3.0 m along its surface** at 18°, so the lip is 3.0 sin 18° = **0.927 m** above the ramp's foot; the ramp slows the skier at a modelled **4.0 m/s²**; the start poles are at **10, 15, 20, 25 and 30 m**; and the speed trap's gates are **1.00 m** apart, ending at the lip, timed to 0.0001 s. The start-pole runs are simulated from Unit 2's model, and each pole's set includes Unit 2's own trap reading (A5).
> - **The lessons follow the course map's order:** What Physics Is → Measurement and Uncertainty → The Physicist's Toolkit → Investigations and Data. It's also the survey's order: look at the jump, measure it, calculate from the measurements, then test it with runs.
> - **One survey carries all four lessons** (A5): the profiler passes (a 3% short distance reading and scattered angles, F6–F7), the tape-and-level field book in feet and inches (F2), the photo-gate times (F8) and the start-pole test (F9).
> - **Units are SI for the physics, and the field book is in feet and inches** (F2, F18). Number answers carry their units. `quantity.js` gains ft and in, and a speed-squared kind (B2).
> - **Number answers are accepted within ±1% of the key, with no 0.01 floor** (an explicit `tolerance` on each item), because several keys are below 1 (0.8, 0.4%). Every key's three-figure rounding lands inside its window (A10).
> - **Value ± uncertainty answers are a new answer type** (`uncertain`), checked by the new kit module `uncertainty.js`, which Unit 12 will reuse (B2).
> - **The final has 12 items:** 2 for Lesson 1, 4 for Lesson 2, 3 for Lesson 3 and 3 for Lesson 4. Pass: **10 of 12** on the first try (83%).

---

# PART A: EDUCATIONAL CONTENT

## A1. Metadata

| Field | Value |
|---|---|
| Sport | Mathlete Ski (`ski`) |
| Course | Physics (`phys1`) |
| Unit | 1: Measuring the Mountain |
| Lessons | 1. Survey Day (`phys1.introduction-to-physics`) · 2. Readings (`phys1.scientific-measurement`) · 3. The Triangle Kit (`phys1.mathematics-review`) · 4. The Start-Pole Test (`phys1.investigations-and-data`) |
| Module name | **Park Survey.** Lab id `park-survey`. Checked 2026-12-17: no lab, lesson, script or content file uses "park-survey", "Park Survey", "Tabletop 4", "Survey Day", "Readings", "The Triangle Kit" or "Start-Pole Test" (they appear only in the research brief, `cinder-peak.md` and `product-specs/skiPhysicsCourse.md`). The MTB blueprint's unbuilt signature lab "Trail Science: Survey Day" shares a phrase; the Ski lesson is called "Survey Day" only inside this lab (open question 5). |
| Student role | Survey tech for the park crew at **Cinder Peak Terrain Park** (fictional). **Marlo Senn** (fictional; they/them), the crew lead, asks the questions. The skier in the test runs is "the crew's test skier" and isn't named. |
| The jump | **Tabletop 4**, the crew's newest jump (A5). |
| Artifact | **Tabletop 4 Survey Report:** one printable page with the surveyed profile, each measurement with its uncertainty, the corrected lengths, the grades, the start-pole graph with its best-fit line, and the student's conclusion, built from saved answers (A9). |
| Estimated time | About 35 minutes per lesson (4 lessons), 20 minutes for the final and 10 for the report: about 2¾ hours |
| Levels | Foundation · Application · Challenge (stored as beginner, intermediate, advanced) |

## A2. Standards and learning objectives

**What was confirmed, and where:**
- **Common Core mathematics**, read on thecorestandards.org for earlier approved physics specs (their records are quoted, not re-read in this session):
  - **HSN-Q.A.1** (read 2026-12-11 for the Unit 4 spec): "Use units as a way to understand problems and to guide the solution of multi-step problems; choose and interpret units consistently in formulas; choose and interpret the scale and the origin in graphs and data displays."
  - **HSA-CED.A.4** (read 2026-12-08 for Frame by Frame): "Rearrange formulas to highlight a quantity of interest, using the same reasoning as in solving equations."
  - **HSG-SRT.C.8** (read 2026-12-08): "Use trigonometric ratios and the Pythagorean Theorem to solve right triangles in applied problems."
- **Unverified (not confirmed from the official source in this session; no code is cited):**
  - the NGSS science and engineering practices this unit practises (planning and carrying out investigations; analyzing and interpreting data; developing and using models), which have no performance-expectation code of their own here
  - AP Physics 1's science practices (the course page lists units, and Unit 1 of this course is a toolkit unit with no AP unit to benchmark)
  - the Common Core standards for accuracy of measurement, scientific notation, and fitting and interpreting a linear model. The implementer or owner confirms them on thecorestandards.org before they're cited (open question 7).

| Lesson | Skill id | Objective (student-facing) | Standard |
|---|---|---|---|
| 1 | `phys1.introduction-to-physics.what-physics-studies` | I can describe what physics studies, with examples from skiing. | unverified |
| 1 | `phys1.introduction-to-physics.phenomena` | I can pick out the physical phenomena in a test run. | unverified |
| 1 | `phys1.introduction-to-physics.matter-energy` | I can tell matter, energy, motion and interactions apart in a skiing situation. | unverified |
| 1 | `phys1.introduction-to-physics.models-and-laws` | I can tell an observation, a model, a law and a theory apart. | unverified |
| 1 | `phys1.introduction-to-physics.systems` | I can describe a skier and their skis as a system, and sort interactions into inside and outside. | unverified |
| 1 | `phys1.introduction-to-physics.physics-of-the-bike` | I can name the physics a piece of ski equipment depends on. (Ski wording already in `sport-text.mjs`.) | unverified |
| 1 | `phys1.introduction-to-physics.observation-explanation` | I can tell observations, explanations and predictions apart. | unverified |
| 1 | `phys1.introduction-to-physics.investigation` | I can plan a test and name its independent, dependent and controlled variables. | unverified |
| 1 | `phys1.introduction-to-physics.branches` | I can name the main branches of physics and connect each to the mountain. | unverified |
| 2 | `phys1.scientific-measurement.si-units` | I can use SI units, and say why physics converts the field book's feet to metres. | [HSN-Q.A.1](https://www.thecorestandards.org/Math/Content/HSN/Q/) |
| 2 | `phys1.scientific-measurement.unit-conversions` | I can convert ft and in to m, and m/s to km/h and mph. | [HSN-Q.A.1](https://www.thecorestandards.org/Math/Content/HSN/Q/) |
| 2 | `phys1.scientific-measurement.scientific-notation` | I can write survey quantities in scientific notation and multiply with them. | unverified |
| 2 | `phys1.scientific-measurement.significant-figures` | I can report a result with sensible significant figures. | unverified |
| 2 | `phys1.scientific-measurement.accuracy-precision` | I can tell accuracy from precision, and a systematic error from scatter. | unverified |
| 2 | `phys1.scientific-measurement.uncertainty` | I can report a measurement as value ± uncertainty, find its percent uncertainty, and carry it through a quotient. | unverified |
| 3 | `phys1.mathematics-review.rearrange-equations` | I can rearrange an equation for any of its variables. | [HSA-CED.A.4](https://www.thecorestandards.org/Math/Content/HSA/CED/) |
| 3 | `phys1.mathematics-review.dimensional-analysis` | I can check an expression's units and convert a compound unit. | [HSN-Q.A.1](https://www.thecorestandards.org/Math/Content/HSN/Q/) |
| 3 | `phys1.mathematics-review.ratios-proportions` | I can correct a reading by a percent, use a plan's scale, and say how one quantity scales with another. | unverified |
| 3 | `phys1.mathematics-review.right-triangles` | I can find a missing side of a right triangle. | [HSG-SRT.C.8](https://www.thecorestandards.org/Math/Content/HSG/SRT/) |
| 3 | `phys1.mathematics-review.trig-ratios` | I can use sine, cosine and tangent to find the lip height, the run and an angle. | [HSG-SRT.C.8](https://www.thecorestandards.org/Math/Content/HSG/SRT/) |
| 3 | `phys1.mathematics-review.trail-grade` | I can convert between a slope's grade and its angle. | [HSG-SRT.C.8](https://www.thecorestandards.org/Math/Content/HSG/SRT/) |
| 4 | `phys1.investigations-and-data.variables` | I can name the independent, dependent and controlled variables of the start-pole test. | unverified |
| 4 | `phys1.investigations-and-data.repeated-trials` | I can use repeated runs and their mean, and decide honestly what to do with a run that broke the plan. | unverified |
| 4 | `phys1.investigations-and-data.graph-data` | I can choose what to graph so the model gives a straight line, with labelled axes, units and an even scale. | [HSN-Q.A.1](https://www.thecorestandards.org/Math/Content/HSN/Q/) (scale and origin) |
| 4 | `phys1.investigations-and-data.best-fit` | I can read a best-fit line's slope and intercept with units, and say what they mean. | unverified |
| 4 | `phys1.investigations-and-data.conclusions` | I can write a claim supported by evidence and reasoning. | unverified |

All 26 skills of the unit's four topics appear.

## A3. Prerequisite knowledge

| Needed | Taught in | How Park Survey helps a student who lacks it |
|---|---|---|
| Rearranging a formula | Algebra 1 Unit 2 (Dream Line Goes Pro) | Lesson 3 does v = d/t → t = d/v as a worked example, with a unit check at every step. |
| Right-triangle trigonometry (sin, cos, tan) | Geometry, right triangles and trigonometry | The triangle bench labels hypotenuse, opposite and adjacent on the ramp, and the workbench has "SOH-CAH-TOA" with the ramp as the picture. |
| Slope as rise over run, percent grade | Algebra 1 Unit 3 (Map the Line; Ski: Lift Line) | Lesson 3's worked example uses the USGS's own 50% example (F17) before Tabletop 4. |
| Scientific notation | Algebra 1 Unit 6 (Project Evolve) | Lesson 2's workbench shows "move the point, count the places" with 2,150,000,000. |
| Mean of a data set | Algebra 1 Unit 9 (The Split Report) | Lesson 2 finds a mean of five angles first; Lesson 4 builds on it. |
| A straight-line graph y = mx + b | Algebra 1 Unit 3 | Lesson 4 matches v² = (2a)·d to y = mx before it reads the slope. |

## A4. Real-world sport context

**The scenario.** Cinder Peak Terrain Park's crew (fictional) has just shaped Tabletop 4, its newest jump. Before it opens, Marlo Senn (fictional), the crew lead, hands the student the survey kit and one question: *"We built it to a plan. How do we know what we actually built, and how sure can we be of each number?"* The student looks at the jump as a physicist (Lesson 1), takes and judges the readings (Lesson 2), turns them into heights, lengths and grades (Lesson 3), and runs a fair test of the speed trap (Lesson 4). The Survey Report is the answer.

**What's real (from the brief):**
- **A standard exists for measuring terrain-park jumps.** ASTM F3557-22 is the "Standard Practice for Field Measurements of Snow Sport Freestyle Terrain Jumps", meant "to standardize field measurements of existing snow sport freestyle terrain park jumps" (F1). Its values are in inch-pound units (F2). It produces two-dimensional jump profiles, and isn't design or construction guidance (F3). A companion standard defines the terms for a jump's cross-section (F4). The lab names these as context and doesn't follow or interpret them (disclaimer 4).
- **Engineers have measured a real snow jump and reported their own errors.** A research team rolled a "Park Profiler" down the jump's centreline, measuring "distance along the surface using an ATM103 rotary encoder and slope angle using a three axis ADXL345 accelerometer" (F5). Snow on the wheel caused "a systematic underestimation of the distance by about 3%", found by comparing with tape-measured distances, and the data were corrected (F6). The distances were "quite stable", but the angles "somewhat noisy" (F7). Takeoff speed came from "two … photo-gates spanning 1 m distance" (F8). Start points were "varied from 10 m to 40 m", "at 5 m intervals", and jumpers "were instructed not to 'pop' (jump) or rotate" (F9). Landings were judged from lines marked "at 2 m intervals" and a 50 fps camera (F10). The jump was "about 14 m (horizontal) length" (F11), built in about three hours from "an approximate volume 100 m³ of snow" (F13), and its measured values differed from the design "by as much as 0.2 m", which the authors judged "of little concern" (F14).
- **Other ways to measure a jump:** a tape measure and level, or a differential GPS with "one centimeter accuracy" (F15). Surveyors measuring a ski-jumping hill (not a terrain park) used a total station, laser scans with "a resolution of 3x3 milimetres at 10 m" and about 2.15 billion points (F16).
- **Grade and angle:** percent of slope is rise ÷ run × 100, and the angle is the inverse tangent of rise ÷ run (F17). The inch is exactly 25.4 mm and the yard 0.9144 m (F18). Groomed slopes covered by natural snow have densities from 330 to 660 kg/m³ (F19).
- **Careers** (brief §8): a surveying and mapping technician collects data, makes maps and "calculate[s] measurements, including angles and elevations" (U.S. Bureau of Labor Statistics); a terrain park crew "construct[s] and maintain[s] terrain park features" (one resort's listing, which names no math). The lab's career card says the link to measuring a feature is the lesson's, not the listing's.
- Named standards, studies, places and employers are context, never affiliation. The lab names no instrument brand (F5's and F8's model names stay in the sources list only).

**Modeling assumptions (from the brief, A1–A8, and the Cinder Peak table):**
- **A1:** the jump is a two-dimensional centreline profile of straight segments: inrun, takeoff ramp, flat deck, landing slope, run-out (F3, F5).
- **A2:** angles are measured from horizontal (a convention, labelled; the brief couldn't confirm the standard's wording).
- **A3:** the crew's profiler behaves like the research one: distances steady but **3% short**; angles scattered by about ±0.5° to ±0.6° between passes (a classroom size, labelled) (F6, F7).
- **A4:** the speed trap's speed is the 1.00 m spacing divided by the time between beams: an average speed over that metre, the last metre before the lip (F8; Unit 2's trap).
- **A5:** gate times are to 0.0001 s, as in Unit 2, so ±0.0001 s (a classroom resolution; the real one wasn't verified).
- **A6:** Unit 2's two-stage model. Down the inrun the skier speeds up at a modelled 2.5 m/s², so at the ramp's foot v² = 2aL = 5L (L = start distance up the inrun). Up the 3.0 m takeoff ramp they slow at a modelled 4.0 m/s², so at the lip v² = 5L − 2 × 4.0 × 3.0 = 5L − 24. The trap averages the last 1.00 m, so its speed² is close to 5L − 20 (A10). Either way, speed² rises in a straight line with L: the slope is 2a, and the ramp's slowing shifts the line down. The run data are simulated from this model with made-up scatter, and labelled.
- **A7:** the snow in the jump has one density, a classroom 450 kg/m³ inside F19's range; Tabletop 4's 120 m³ is a fictional estimate.
- **A8:** the field book is in feet and inches (F2) and is converted to SI for the physics (F18).

**Fictional elements:** Cinder Peak, its terrain park, Tabletop 4 and its plan, the crew, Marlo Senn, the test skier, the survey readings (profiler passes, field-book notes, gate times, the start-pole runs, the pole-push run), the 120 m³ estimate and the 1 : 50 plan.

**Disclaimers** (word for word; B6):
1. "This lesson is physics, not instruction or safety advice. Real terrain-park features are designed, built and inspected by trained park crews. Never test a landing, a speed or a trick because of a calculation here." (Soft Landings' `SAFETY_NOTE`, as `cinder-peak.md` requires for park labs.)
2. "Measuring a jump here is a classroom exercise; never use it to decide whether a real feature is safe to ride." (brief §10)
3. "Speeds in this lab are measurements of a simulated run, not targets." (brief §10)
4. "ASTM publishes a practice for measuring terrain-park jumps. This lesson doesn't follow or interpret it; its methods are simplified for class." (brief §10)
5. "Cinder Peak and its park are made up for this lesson. The numbers are classroom numbers based on published terrain-park research, not measurements of a real jump." (Soft Landings' `FICTION_NOTE`, as `cinder-peak.md` requires)
6. A model note: "The survey readings and test runs are simulated: Tabletop 4's plan plus made-up measurement errors (a 3% short distance reading, scattered angles, ±0.0001 s timing). The model draws the jump as straight lines and gives the inrun and the takeoff ramp each a constant acceleration."

## A5. The central model

**Tabletop 4** (fictional; design numbers owned by Unit 2, `cinder-peak.md`; g = 9.8 m/s²). Angles from horizontal (A2).

| Part | Design | Computed |
|---|---|---|
| Inrun | 18°, start poles at **10, 15, 20, 25, 30 m**; modelled acceleration **2.5 m/s²** | at the ramp's foot v² = 5L: v = 7.07, 8.66, 10.0, 11.2, 12.2 m/s |
| Takeoff ramp | **18°**, **3.0 m** along its surface; slows the skier at a modelled **4.0 m/s²** (Unit 2) | lip height 3.0 sin 18° = **0.927 m**; run 3.0 cos 18° = **2.853 m**; grade 100 tan 18° = **32.5%**; at the lip v² = 5L − 24: v = 5.10, 7.14, 8.72, 10.05, 11.2 m/s (Unit 2's values) |
| Speed trap | two photo-gates **1.00 m** apart, ending at the lip; times to 0.0001 s | speed = 1.00 m ÷ gate time (A4); model trap times 0.1830, 0.1349, 0.1118, 0.0976, 0.0877 s (Unit 2's readings) |
| Deck | **5.0 m** flat, at lip height | |
| Landing | **27°**, dropping **3.5 m**, then flat | slope length 3.5 ÷ sin 27° = **7.709 m**; run 3.5 ÷ tan 27° = **6.869 m**; grade **51.0%**; meets the flat 11.87 m from the lip (as Unit 2's brief has it) |
| Whole jump, foot of takeoff to bottom of landing | | 2.85 + 5.0 + 6.87 = **14.72 m** across |

**The survey** (the readings the student works with; design plus labelled error):

| Instrument | Readings | What they show |
|---|---|---|
| Profiler, distance (3% short, A3) | ramp 2.91 m · deck 4.85 m · landing 7.48 m; the inrun to the 20 m pole 19.40 m, to the 25 m pole 24.25 m | precise, not accurate: every reading is 0.97 × the true length |
| Profiler, angle (scatter, A3) | ramp: 17.4°, 18.6°, 18.1°, 17.8°, 18.3° (mean 18.04°, half-range 0.6°: **18.0 ± 0.6°**, 3.3%) · landing: 26.7°, 27.5°, 27.1°, 26.9°, 27.3° (**27.1 ± 0.4°**, 1.5%) | accurate on average, not very precise |
| Tape and level, field book (ft-in, A8) | deck 16 ft 5 in (5.004 m) · landing run 22 ft 6 in (6.858 m) · lip height 0.93 m and ramp run 2.85 m (tape and level, in metres) | the tape agrees with the plan to about 1 cm, and checks the profiler |
| Speed trap (±0.0001 s, A5) | single test runs: 0.1180 s, 0.0954 s, 0.1000 s; the 30 m pole run 0.0877 s (Unit 2's reading) | 8.47, 10.5, 10.0, 11.40 m/s |
| Snow (A7) | about 1.2 × 10² m³ at 450 kg/m³ | 5.4 × 10⁴ kg |

**The start-pole test** (simulated from A6; three runs per pole; the first-listed time at 10, 15, 25 and 30 m, and the middle one at 20 m, is Unit 2's own trap reading):

| Start pole L | Gate times (s) | Speeds (m/s) | Mean speed | Mean speed² | Half-range | Model trap speed |
|---|---|---|---|---|---|---|
| 10 m | 0.1830, 0.1851, 0.1812 | 5.464, 5.402, 5.519 | 5.462 | 29.83 m²/s² | 0.058 | 5.465 |
| 15 m | 0.1349, 0.1331, 0.1364 | 7.413, 7.513, 7.331 | 7.419 | 55.04 m²/s² | 0.091 | 7.411 |
| 20 m | 0.1129, 0.1118, 0.1107 | 8.857, 8.945, 9.033 | 8.945 | 80.02 m²/s² | 0.088 | 8.941 |
| 25 m | 0.0976, 0.0987, 0.0966 | 10.246, 10.132, 10.352 | 10.243 | 104.92 m²/s² | 0.110 | 10.245 |
| 30 m | 0.0868, 0.0877, 0.0886 | 11.521, 11.403, 11.287 | 11.403 | 130.04 m²/s² | 0.117 | 11.400 |

A fourth 15 m run, **0.1262 s** (7.92 m/s), carries the note "pushed with poles out of the start": it broke a control and is left out (Lesson 4).

**Key values:**
- **Best fit of mean speed² against L** (least squares, `stats.js`): slope **5.01 m/s²**, intercept **−20.1 m²/s²**, r = 0.999998. The line passes through (10 m, 29.9 m²/s²) and (30 m, 130 m²/s²); the slope from those two points is 5.01 m/s².
- **The slope is 2a**, so a ≈ 2.50 m/s², matching the inrun model's 2.5 m/s².
- **The intercept is the ramp's slowing.** Without the ramp, v² = 5L would pass through 0. The ramp takes the same amount off v² on every run: 2 × 4.0 × 3.0 = 24 m²/s² by the lip, and about 20 m²/s² at the trap's middle (the trap averages the last metre, which the skier crosses at an average speed a little above the lip speed). So the line through the trap readings is about v² = 5L − 20, and through the lip speeds exactly 5L − 24 (Unit 2): the same slope, shifted down.
- **Speed against L bends:** its straight-line fit leaves residuals −0.29, +0.20, +0.25, +0.08, −0.23 m/s (ends below, middle above), while speed² against L is straight. That's why the crew graphs v².
- **Each pole's runs agree within 1.5%** (half-range ÷ mean: 1.1%, 1.2%, 1.0%, 1.1%, 1.0%).
- **Accuracy vs precision:** the profiler's distances are steady but 3% short (a systematic error, corrected by ÷ 0.97); its angles scatter by ±0.6° around the right value (random error, reduced by averaging). Averaging can't fix the 3%; the tape can.
- **Uncertainty through the triangle:** with the angle at 18.0 ± 0.6°, the lip height is 3.00 sin 17.4° = 0.897 m to 3.00 sin 18.6° = 0.957 m: **0.93 ± 0.03 m** (3.2%). A ±0.02 m length uncertainty alone moves it only ±0.006 m (0.7%).
- **Uncertainty through the speed:** for the 30 m pole run, 0.0877 ± 0.0001 s is 0.114%; with the spacing 1.00 ± 0.005 m (0.5%), the speed's percent uncertainty is 0.614%, so 1.00 m ÷ 0.0877 s = **11.40 ± 0.07 m/s**. The known uncertainty sets the decimal place. Squaring doubles a percent: 10.0 ± 0.1 m/s gives v² = 100 ± 2 m²/s².

**What's physically meaningful:** lengths, times, speeds and angles are positive; grades stay below 100% (angles below 45°). Start poles stay at Unit 2's 10–30 m, so the trap speeds stay at 5.5–11.4 m/s.

**What the model leaves out** (said beside each tool): the jump's real curves and its third dimension, why the ramp slows the skier (this lab and Unit 2 just use a modelled 4.0 m/s²), snow friction changing through the day, and the real error budget of real instruments.

## A6. Lessons: progressive teaching sequence

Every lesson ends with a written reflection, saved for the tutor and printed on the Survey Report. Every worked example uses numbers that the lesson's questions don't (A10 checks it).

### Lesson 1: Survey Day (`phys1.introduction-to-physics`)

1. **Hook:** "Marlo walks you along Tabletop 4 the morning after it was shaped. 'Before we measure anything, look. What is happening here that physics could explain? Where would you even start?'"
2. **Objectives:** `what-physics-studies`, `phenomena`, `matter-energy`, `models-and-laws`, `systems`, `physics-of-the-bike`, `observation-explanation`, `investigation`, `branches`.
3. **Concepts and explanations:**
   - **What physics studies.**
     - *Simple:* physics studies matter, energy, motion and the interactions (forces) between things, and looks for rules that hold everywhere.
     - *Advanced:* a physics question asks how or why something moves or changes, in a way you could measure. "How fast, and why?" is physics; "who's best?" isn't.
     - *Common errors:* calling any question about skiing physics (`not-physics`); calling a label or a name a phenomenon (`label-not-phenomenon`).
   - **Matter, energy, motion, interactions.**
     - *Simple:* matter is what things are made of (snow is ice crystals and air); energy is the ability to cause change; motion is how position changes; interactions are pushes and pulls between two objects.
     - *Advanced:* most events involve several at once (a skier speeding up is motion and energy, caused by an interaction). A classification question asks which idea a *sentence* is about.
     - *Common errors:* mixing the categories up (`category-mixup`).
   - **Observations, explanations, predictions.**
     - *Simple:* an observation is what you saw or read; an explanation says why; a prediction says what will happen, so it can be tested.
     - *Advanced:* explanations are often hidden behind "because" or "so". A good prediction is specific enough to be checked by a new measurement.
     - *Common errors:* confusing them (`oep-mixup`).
   - **Models, laws and theories.**
     - *Simple:* a model is a simplified picture used to calculate (Tabletop 4 drawn as five straight lines). A law says what always happens. A theory explains why, across many observations.
     - *Advanced:* every model leaves things out on purpose; it's judged by whether it's close enough for the question. The research team's measured jump differed from its design by up to 0.2 m, which they judged "of little concern" (F14).
     - *Common errors:* thinking a model is data (`model-is-data`), a law (`model-is-law`) or useless because it's simplified (`model-useless`); swapping law and theory (`law-theory-mixup`) or law and observation (`law-observation-mixup`).
   - **Systems.**
     - *Simple:* a system is the part of the world you draw a line around. Interactions across the line are outside (external); those within it are inside (internal).
     - *Advanced:* the same push can be internal or external depending on where you draw the line. Skier + skis + boots: gravity, the snow and the air are outside; boots-on-skis is inside.
     - *Common errors:* calling an inside push outside (`internal-as-external`).
   - **The physics of ski equipment.**
     - *Simple:* each piece depends on some physics: edges grip by forces and friction; bases glide on the snow (friction); boots pass forces from legs to skis.
     - *Common errors:* naming physics that isn't involved (`wrong-physics`).
   - **Branches of physics.**
     - *Simple:* mechanics (motion and forces), thermal physics (heat), waves and oscillations (vibration and sound), electricity, magnetism and light, and modern and nuclear physics. Each has a home on the mountain, and in a later unit of this course.
     - *Common errors:* `wrong-branch`.
   - **Planning an investigation.**
     - *Simple:* change one thing (independent variable), measure one thing (dependent), keep everything else the same (controlled).
     - *Advanced:* the research team did exactly this for their speeds: they changed the start point in 5 m steps and told the jumpers not to pop or rotate (F9). Lesson 4 runs the crew's version.
     - *Common errors:* swapping independent and dependent (`iv-dv-swap`); calling a controlled variable independent (`controlled-as-iv`).
4. **Predict first:** "The profiler and the tape measure the same 5.00 m of deck. Will the profiler read exactly 5.00 m, a little less, or a little more?" (Exactly / Less / More.) Revealed on the profiler bench in Lesson 2; here the reveal is just "the research team found theirs read short (F6). Lesson 2 finds out why that matters."
5. **Worked example: observation, explanation, prediction on the deck.**
   - **Observation:** at 9 am the marker pole beside the deck showed 2 cm less pole above the snow than at 3 pm.
   - **Explanation:** the warm afternoon softened the snow, and it settled under its own weight.
   - **Prediction:** if tomorrow is as warm, the pole will show more of itself again by the afternoon.
   - **In context:** the observation is a reading; the explanation uses thermal physics and gravity; the prediction can be checked with tomorrow's reading. (This deck-settling story is fictional.)
6. **Interactive activity: the survey walk.** A side-on drawing of the park beyond Tabletop 4 with hotspots (the snowcat pushing snow, the chairlift's motor house, a crew radio, wind flags, breath fogging in cold air). Each tap shows the phenomenon, its big idea and its branch. Then a **system boundary** tool for two systems the questions don't use (the profiler, and the snowcat with its blade): the student drags the boundary and sees which arrows become inside or outside. **Discovery:** physics is everywhere on the mountain, and where you draw a system decides what counts as outside.
7. **Guided practice:** `ph-what`, `ph-phen`, `ph-mem`, `ph-obs`, `ph-expl`, `ph-pred`, `ph-model`, `ph-law`, `ph-system`, `ph-equip`, `ph-branch-light`, `ph-branch-heat`, `ph-invest`, `ph-write` (A7).
8. **Knowledge check:** `kc-ph-1`, `kc-ph-2`, `kc-ph-3`, `kc-ph-4`.
9. **Independent practice:** **"New field note"** (`p-ph-oep`): one statement from a pool of 12 crew field notes (4 observations, 4 explanations, 4 predictions, none used elsewhere in the lab) to classify. 12 sheets.
10. **Completion:** badge **Field Observer**.

### Lesson 2: Readings (`phys1.scientific-measurement`)

1. **Hook:** "Marlo hands you three sets of numbers: the profiler's, the tape's, and the speed trap's. 'They don't agree, and they're in three kinds of unit. Which do we trust, and how sure are we?'"
2. **Objectives:** `si-units`, `unit-conversions`, `scientific-notation`, `significant-figures`, `accuracy-precision`, `uncertainty`.
3. **Concepts and explanations:**
   - **SI units and conversions.**
     - *Simple:* physics works in SI: metres, seconds, kilograms. The field book is in feet and inches because the jump-measuring standard is (F2). 1 in = 2.54 cm exactly, 1 ft = 12 in = 0.3048 m (F18).
     - *Advanced:* multiply by a fraction worth 1 (2.54 cm / 1 in), so units cancel. 1 m/s = 3.6 km/h; 1 mph = 0.44704 m/s (1 mile = 1760 yd, 1 yd = 0.9144 m, F18).
     - *Common errors:* leaving the inches out (`forgot-inches`), dividing by the factor (`divided-factor`), cm for m (`cm-as-m`), the wrong direction (`wrong-direction`, `kmh-divided`, `mph-wrong-way`), time ÷ distance (`inverted-rate`).
   - **Scientific notation.**
     - *Simple:* a × 10ⁿ with 1 ≤ a < 10. Big numbers have positive powers, small ones negative.
     - *Advanced:* to multiply, multiply the fronts and add the powers.
     - *Common errors:* `billion-million`, `exp-sign`, `decimal-count`.
   - **Significant figures.**
     - *Simple:* the digits that carry information. Trailing zeros after a point count (1.00 m has three).
     - *Advanced:* a quotient keeps the fewest significant figures of its inputs. Once a measurement's uncertainty is known, the uncertainty, not this rule, sets the decimal place (11.40 ± 0.07 m/s).
     - *Common errors:* `trailing-zeros`, `too-many-figures`, `too-few-figures`.
   - **Accuracy and precision.**
     - *Simple:* accurate means close to the true value; precise means close to each other.
     - *Advanced:* a steady offset is a systematic error (the profiler's 3%, F6): it hurts accuracy, not precision, and a check against another instrument finds it. Scatter is random error (the angles, F7): it hurts precision, and averaging reduces it.
     - *Common errors:* `precise-means-accurate`, `accuracy-precision-swap`, `scatter-means-wrong`.
   - **Uncertainty.**
     - *Simple:* report a measurement as value ± uncertainty. For repeated readings, the value is the mean and the uncertainty is half the range. Round the uncertainty to one significant figure and the value to the same place.
     - *Advanced:* percent uncertainty = uncertainty ÷ value × 100. For a product or quotient, the percents add (even when you divide); a power multiplies its percent by the power.
     - *Common errors:* `no-divide`, `full-range`, `quarter-range`, `fraction-not-percent`, `inverted`, `percent-of-one`, `abs-copied`, `subtracted-percents`, `one-source`.
4. **Predict first:** "Five profiler passes measure the same 18° ramp. Will they all read 18.0°?" (All 18.0° / Close to 18°, but scattered / All the same, but not 18°.) Revealed on the profiler bench: scattered, around 18° (F7).
5. **Worked examples:**
   - **Field book to SI.** The landing's run by tape: 22 ft 6 in = 270 in; 270 × 0.0254 = 6.858 ≈ 6.86 m. *In context:* the plan says 6.87 m; the tape agrees within a centimetre.
   - **Mean ± half-range.** The landing passes 26.7°, 27.5°, 27.1°, 26.9°, 27.3°: mean 135.5 ÷ 5 = 27.1°; range 27.5 − 26.7 = 0.8°, half 0.4°: **27.1 ± 0.4°**, 0.4 ÷ 27.1 = 1.5%. *In context:* the plan says 27°, inside 27.1 ± 0.4°.
   - **The speed trap.** 1.00 m in 0.1000 s: 10.0 m/s; × 3.6 = 36.0 km/h; ÷ 0.44704 = 22.4 mph. *In context:* one reading of a simulated run, not a target (disclaimer 3).
6. **Interactive activity: the profiler bench and the gate bench.**
   - **Profiler bench:** "Roll a pass" along Tabletop 4's ramp, deck or landing. A "snow on the wheel" slider (0–5%) and an "angle noise" switch. Each pass adds a raw reading to a table and a dot to a dot plot beside the tape's value. **Discovery:** with snow on the wheel, every distance reads short by the same percent (precise, not accurate); with noise on, angles scatter around the right value (accurate on average, not precise).
   - **Gate bench:** a skier dot crosses two beams 1.00 m apart; the timer shows the raw time to 0.0001 s. **Discovery:** a 0.0001 s step is a bigger share of a short time.
7. **Guided practice:** `ms-si`, `ms-ft`, `ms-m-ft`, `ms-speed`, `ms-kmh`, `ms-mph`, `ms-sci`, `ms-sci-small`, `ms-sci-mass`, `ms-sigfig`, `ms-sigfig-report`, `ms-acc`, `ms-acc2`, `ms-mean`, `ms-unc`, `ms-pct`, `ms-gate-pct`, `ms-prop`, `ms-gate-v`, `ms-write`.
8. **Knowledge check:** `kc-ms-1`, `kc-ms-2`, `kc-ms-3`, `kc-ms-4`.
9. **Independent practice:**
   - **"New run"** (`p-ms-speed`): a gate time of 0.0800–0.1600 s (steps of 0.001 s, shown to 0.0001 s) through the 1.00 m trap gives the speed in km/h. 81 sheets.
   - **"New field note"** (`p-ms-ftin`): 2–20 ft and 1–11 in gives metres. 209 sheets.
10. **Completion:** badge **Measurement Tech**.

### Lesson 3: The Triangle Kit (`phys1.mathematics-review`)

1. **Hook:** "Marlo points at the lip. 'Nobody can hold a tape straight up from the ramp's foot to the lip in soft snow. But we know the ramp's length and its angle. Can you get the height from those?'"
2. **Objectives:** `rearrange-equations`, `dimensional-analysis`, `ratios-proportions`, `right-triangles`, `trig-ratios`, `trail-grade`.
3. **Concepts and explanations:**
   - **Rearranging.**
     - *Simple:* do the same thing to both sides until the quantity you want is alone. v = d/t → t = d/v.
     - *Advanced:* check the units of the result: m ÷ (m/s) = s.
     - *Common errors:* `rearrange-inverted`, `rearrange-multiplied`, `rearrange-subtracted`, `rearrange-dropped-square`.
   - **Dimensional analysis.**
     - *Simple:* units multiply and divide like numbers. An equation is only possible if both sides have the same units.
     - *Advanced:* convert a compound unit one part at a time: kg → g and m³ → cm³ (100³ = 10⁶).
     - *Common errors:* `dimension-check`, `cm-not-cubed`, `forgot-volume`.
   - **Ratios and proportions.**
     - *Simple:* the profiler reads 97% of the true length, so true = reading ÷ 0.97. A 1 : 50 plan means 1 cm on paper is 50 cm on snow.
     - *Advanced:* some quantities scale directly (lip height with ramp length, at a fixed angle) and some inversely (time through the trap, with speed).
     - *Common errors:* `corrected-wrong-way`, `scale-wrong-way`, `cm-as-m`, `direct-not-inverse`.
   - **Right triangles and trigonometry.**
     - *Simple:* the ramp surface is the hypotenuse. Opposite the angle: height = L sin θ. Next to it: run = L cos θ. tan θ = rise ÷ run. a² + b² = c².
     - *Advanced:* to find an angle, use the inverse (tan⁻¹ of rise ÷ run), in degree mode. Uncertainty in an angle carries through: evaluate at the low and high angle and take half the difference.
     - *Common errors:* `sin-cos-swap`, `tan-for-sin`, `added-legs`, `subtracted-squares`, `wrong-ratio`, `radians`, `full-range`.
   - **Grade and angle.**
     - *Simple:* grade = rise ÷ run × 100 = 100 tan θ (F17). Angle = tan⁻¹(grade ÷ 100).
     - *Advanced:* grade isn't a fraction of 90°, and it isn't the sine. 45° is 100%.
     - *Common errors:* `angle-over-90`, `grade-is-sine`, `grade-equals-angle`.
4. **Predict first:** "Is an 18° ramp's grade 18%, about 20%, or about 32%?" Revealed on the grade dial (32.5%), after `tk-grade` is answered (B3).
5. **Worked examples:**
   - **The landing's triangle.** Drop 3.5 m at 27°: slope length = 3.5 ÷ sin 27° = 7.71 m; run = 3.5 ÷ tan 27° = 6.87 m. *In context:* the tape's 6.86 m (Lesson 2) agrees.
   - **Grade to angle, the USGS's own example (F17).** Rise 1000 ft over run 2000 ft: 1000 ÷ 2000 × 100 = 50%; tan⁻¹(0.5) = 26.6°. (The USGS page gives 26.5°; to one decimal it's 26.6°, since tan⁻¹ 0.5 = 26.565…°.) *In context:* the units cancel, so feet are fine.
   - **Rearranging for the trap.** What time does the trap record at 8.0 m/s? t = d/v = 1.00 ÷ 8.0 = 0.125 s. Units: m ÷ (m/s) = s.
6. **Interactive activity: the triangle bench and the grade dial.**
   - **Triangle bench:** ramp length (2.0–6.0 m, step 0.1) and angle (5–35°, step 0.5) sliders draw the ramp to scale, with hypotenuse, opposite and adjacent labelled. Its rise and run readouts stay "?" until `tk-height` and `tk-run` are answered (B3). A "±" switch draws the lowest and highest triangles for an angle uncertainty.
   - **Grade dial:** an angle and its grade, side by side, with 45° = 100% marked. Locked until `tk-grade` is answered.
   - **Discovery:** height grows in step with length at a fixed angle; grade grows faster than angle as the slope steepens.
7. **Guided practice:** `tk-rearr`, `tk-time`, `tk-height`, `tk-run`, `tk-pyth`, `tk-angle`, `tk-h-unc`, `tk-grade`, `tk-grade-land`, `tk-grade-angle`, `tk-dim`, `tk-density`, `tk-correct`, `tk-scale`, `tk-inverse`, `tk-write`.
8. **Knowledge check:** `kc-tk-1`, `kc-tk-2`, `kc-tk-3`, `kc-tk-4`.
9. **Independent practice:**
   - **"New ramp"** (`p-tk-height`): a length of 2.5–6.0 m (steps of 0.5) at 10–30° (steps of 2°) gives the height. 88 sheets.
   - **"New slope"** (`p-tk-grade`): an angle of 3–40° gives the grade. 38 sheets. For 3°–8° the sine is within 1% of the tangent, so those sheets don't offer the `grade-is-sine` trap (A10).
10. **Completion:** badge **Toolkit Ready**.

### Lesson 4: The Start-Pole Test (`phys1.investigations-and-data`)

1. **Hook:** "Marlo's question for the speed trap: 'If the test skier starts higher up the inrun, does the trap read faster, and by how much? Plan it so nobody can argue with the answer.'"
2. **Objectives:** `variables`, `repeated-trials`, `graph-data`, `best-fit`, `conclusions`.
3. **Concepts and explanations:**
   - **A fair test.**
     - *Simple:* change the start pole; measure the trap speed; keep the skier, skis, the start (no pop at the lip, as in F9, and no pole push) and the gates the same.
     - *Advanced:* a run that breaks a control tests something else. Leave it out of the mean, and say so; never change a reading.
     - *Common errors:* `iv-dv-swap`, `controlled-as-dv`, `iv-as-controlled`, `dv-as-controlled`, `keep-broken-run`, `change-data`.
   - **Repeated trials.**
     - *Simple:* repeat each start pole three times and take the mean speed. The half-range says how much the runs scatter.
     - *Advanced:* averaging reduces random error, not systematic error.
     - *Common errors:* `one-trial`, `no-divide`, `full-range`, `repeats-fix-bias`, `repeats-change-result`.
   - **Graphing data.**
     - *Simple:* the independent variable across, the dependent up, both with units, on even scales.
     - *Advanced:* choose what to plot so the model is a straight line. Unit 2's model gives v² = (2a)·L minus a fixed amount the takeoff ramp takes off: that's y = mx + b, so plot speed² against L. Speed against L bends. Leave room below 0 on the v² axis so the intercept shows.
     - *Common errors:* `line-for-curve`, `no-axis-units`, `uneven-scale`, `axes-swapped`, `doubled-not-squared`.
   - **The best-fit line.**
     - *Simple:* the straight line closest to all the points. Its slope is rise ÷ run, with units; its intercept is its value at 0.
     - *Advanced:* here the slope is (m²/s²) ÷ m = m/s², and in the model it equals 2a. The intercept is negative: without the ramp the line would pass through 0, but the takeoff ramp slows every run by the same amount before the trap (Unit 2: 4.0 m/s² over the ramp, about 20 m²/s² off v² at the trap's middle, 24 at the lip), so the whole line sits lower, with the same slope.
     - *Common errors:* `rise-run-swap`, `forgot-run`, `forgot-two`, `intercept-misread`, `slope-unit`, `power-not-doubled`, `squared-percent`.
   - **Conclusions.** A claim, the evidence (numbers with units) and the reasoning (the model that links them).
4. **Predict first:** "Graph speed against start distance. Straight line, curve that bends down, or curve that bends up?" Revealed on the graph: it bends down (v grows like √L).
5. **Worked examples:**
   - **The mean of three runs.** The 20 m pole: 0.1129, 0.1118 and 0.1107 s give 8.857, 8.945 and 9.033 m/s; mean 26.835 ÷ 3 = 8.945 ≈ 8.95 m/s. *In context:* one run alone could be 1% off; the mean of three is steadier. (The middle time is Unit 2's own reading for this pole.)
   - **Slope with units.** A demonstration line (not the crew's) through (10 m, 45 m²/s²) and (30 m, 135 m²/s²): (135 − 45) ÷ (30 − 10) = 4.5 m/s². *In context:* the slope of v² against L has an acceleration's unit, which the model says is 2a.
6. **Interactive activity: the start-pole test.**
   - The crew's data table shows the gate times. The speed, mean and speed² columns fill in for all five poles once `in-mean` and `in-sq` are answered.
   - A graph switch: speed against L, or speed² against L, each with error bars of ± half-range.
   - **"Your line":** slope and intercept sliders (or typed values) draw a line over the points, with its residuals drawn as sticks and the sum of squared residuals as a number. The best-fit line ("Show the crew's line") appears after `in-slope` is answered.
   - **Discovery:** the speed graph bends; the speed² graph is straight, and its best line has a slope near 5 m/s² (2a) and an intercept near −20 m²/s² (the ramp's slowing).
7. **Guided practice:** `in-iv`, `in-dv`, `in-ctrl`, `in-keep`, `in-mean`, `in-sq`, `in-spread`, `in-axes`, `in-scale`, `in-slope`, `in-accel`, `in-intercept`, `in-power`, `in-write`.
8. **Knowledge check:** `kc-in-1`, `kc-in-2`, `kc-in-3`, `kc-in-4`.
9. **Independent practice:** **"New pole"** (`p-in-mean`): three gate times around a base time of 0.085–0.145 s (in one of three spreads of 2–5 ms) give the mean speed. 183 sheets.
10. **Completion:** badge **Fair Tester**.

## A7. Question bank (every question)

- **Number answers** are typed with their unit ("5.00 m", "11.5 ft", "8.47 m/s", "18.1°"). They're accepted within **±1% of the key** (an explicit tolerance, with no 0.01 floor) in any unit of the right kind: 5.00 m and 16.4 ft are the same; 89.3 ms and 0.0893 s are the same. The prompt asks for three significant figures where the answer isn't exact.
- **Percents and ratios** (`ms-pct`, `ms-gate-pct`, `ms-prop`, `tk-grade`, `tk-grade-land`, `in-power`, `kc-ms-4`, `kc-tk-2`, `tk-inverse`) are plain numbers, with the same window. `ms-sigfig` must be exact.
- **Value ± uncertainty answers** (type `uncertain`: `ms-unc`, `ms-gate-v`, `tk-h-unc`, `f-ms-unc`) are typed like "18.0 ± 0.6°" (also "+/-", "+-", or the uncertainty as a percent). The uncertainty is right if it rounds to the key's one significant figure; the value is right if it's within half a step of that same place. A value with more decimals than its uncertainty ("18.04 ± 0.6°") is explained ("round the value to the same place as its uncertainty") and isn't counted as a try; nor is a value with no uncertainty.
- **Scientific notation** (`ms-sci`, `ms-sci-small`, `ms-sci-mass`, `kc-ms-3`) uses the kit's `sci` type; the unit is in the label.
- **Missing units** get "Add the unit (for example m)." and aren't counted. **A unit of the wrong kind** is wrong, with code `wrong-unit`.
- **Rounded values shown:** where a prompt shows a rounded earlier answer (8.47 m/s, 7.42 m/s), the key is computed from the value shown, and A10 checks it's within the window of the exact one.
- Every drawing, table or graph an item refers to is on screen with it. Choice options are shown in a random order.

### Lessons 1–4


#### Lesson 1 bank

| ID | Skill | Level | Type | Prompt | Answer | Hints (1 → 3) | Solution | Traps (value → code → feedback) |
|---|---|---|---|---|---|---|---|---|
| `ph-what` | what-physics-studies | Foundation | choice | Marlo lists four questions the crew might ask about Tabletop 4. Which one is a physics question? Options: How fast is the test skier moving as they pass the lip, and why that fast?; Which crew member is best at spins?; What colour should the marker poles be?; How many people rode the park last season?. | How fast is the test skier moving as they pass the lip, and why that fast? | 1. Physics studies matter, energy, motion and the forces between things. 2. Which question is about how something moves? 3. Speed, and what causes it, is motion. | Physics asks how and why matter moves and interacts: the skier’s speed at the lip is motion, and “why” asks for its cause. | “Which crew member is best at spins?” → `not-physics` → "That’s about people’s skill, not matter, energy, motion or forces." · “What colour should the marker poles be?” → `not-physics` → "A choice of colour isn’t a question about how nature behaves." · “How many people rode the park last season?” → `not-physics` → "That’s a count of visitors, not a physical question." |
| `ph-phen` | phenomena | Foundation | multi | Tick every physical phenomenon in the crew’s first test run. Options: The snow on the deck squashes under the skis.; The skier speeds up down the inrun.; The skier’s path curves downward in the air.; The skier’s body blocks the photo-gate’s beam of light.; Tabletop 4 is marked “medium” on the park map.. | The snow on the deck squashes under the skis.; The skier speeds up down the inrun.; The skier’s path curves downward in the air.; The skier’s body blocks the photo-gate’s beam of light. | 1. A phenomenon is something that happens in nature that you can observe. 2. Look for things moving, changing shape, or light and heat doing something. 3. Only one is a label people chose. | Four are things happening to matter, motion or light; the map label is a human choice. | “Tabletop 4 is marked “medium” on the park map.” → `label-not-phenomenon` → "A map label is a name people chose, not something nature does." |
| `ph-mem` | matter-energy | Foundation | choice | Classify this into one of the four big ideas: “Gravity pulls the skier down while the snow pushes up on the skis.” Options: Interactions; Matter; Energy; Motion. | Interactions | 1. The four ideas: matter, energy, motion, interactions. 2. A pull and a push are forces between two objects. 3. Forces between objects are interactions. | Gravity (Earth pulling the skier) and the snow’s push are both interactions: forces between two objects. | “Matter” → `category-mixup` → "Matter is what things are made of. This sentence is about two pushes and pulls between objects." · “Energy” → `category-mixup` → "Energy is the ability to make change. This sentence names forces between objects." · “Motion” → `category-mixup` → "Nothing in the sentence says how anything moves; it names pushes and pulls." |
| `ph-obs` | observation-explanation | Foundation | choice | “The profiler read the deck as 4.85 m; the tape read 5.00 m.” Is this an observation, an explanation or a prediction? Options: An observation; An explanation; A prediction. | An observation | 1. Ask: is it what was seen, why it happened, or what will happen? 2. Both numbers were read off instruments. 3. Readings are observations. | Two readings, recorded as they happened: an observation. | “An explanation” → `oep-mixup` → "An explanation says why. This only says what the two instruments read." · “A prediction” → `oep-mixup` → "A prediction says what will happen. These readings have already happened." |
| `ph-expl` | observation-explanation | Application | choice | “Snow stuck to the wheel and made it fatter, so it turned fewer times over the same ground and the profiler counted too little distance.” Observation, explanation or prediction? Options: An explanation; An observation; A prediction. | An explanation | 1. Look for a “because” or a “so”. 2. Is it giving a cause? 3. A cause is an explanation. | It gives a cause for the short reading: an explanation. (The crew’s, to be tested.) | “An observation” → `oep-mixup` → "It uses “so”: it gives a reason, not just a reading." · “A prediction” → `oep-mixup` → "It’s about what already happened, and why." |
| `ph-pred` | observation-explanation | Application | choice | “If the profiler reads 3% short everywhere, the landing slope it read as 7.48 m will tape at about 7.7 m.” Observation, explanation or prediction? Options: A prediction; An observation; An explanation. | A prediction | 1. Is it about something that has happened yet? 2. “Will tape at” looks ahead. 3. Looking ahead, testably, is a prediction. | It says what a future measurement will show, so it can be tested: a prediction. | “An observation” → `oep-mixup` → "Nobody has taped the landing yet: it says what a tape *will* show." · “An explanation” → `oep-mixup` → "It doesn’t give a cause; it says what to expect." |
| `ph-model` | models-and-laws | Application | choice | Tabletop 4’s plan draws the jump as five straight lines. The real snow curves between them. What is the plan? Options: A model: a simplified picture good enough to calculate with; An observation of the jump; A law of physics; A mistake, so it can’t be used. | A model: a simplified picture good enough to calculate with | 1. Is it a reading, a rule of nature, or a simplified picture? 2. Straight lines are simpler than the real snow. 3. A simplified picture used to calculate is a model. | A model leaves detail out on purpose so we can calculate. The research team’s measured jump differed from its design by up to 0.2 m (F14), and they judged it close enough. | “An observation of the jump” → `model-is-data` → "The plan was drawn before the survey; it isn’t a reading." · “A law of physics” → `model-is-law` → "A law describes how nature always behaves; this describes one jump, simply." · “A mistake, so it can’t be used” → `model-useless` → "Every model leaves things out. It’s useful if it’s close enough for the question." |
| `ph-law` | models-and-laws | Challenge | choice | Which of these is a law? Options: Energy is never created or destroyed, only changed from one form to another.; On pass 2 the profiler read 18.6° on the ramp.; Tabletop 4 is drawn as five straight lines.; Matter is made of tiny particles always moving, which explains why snow can melt and settle.. | Energy is never created or destroyed, only changed from one form to another. | 1. A law says what always happens, often as an equation. 2. A theory explains why, and ties many observations together. 3. Which one states a rule that always holds? | Conservation of energy states what always happens: a law. The particle statement explains why: a theory. | “On pass 2 the profiler read 18.6° on the ramp.” → `law-observation-mixup` → "That’s one reading: an observation." · “Tabletop 4 is drawn as five straight lines.” → `model-is-law` → "That’s a model of one jump." · “Matter is made of tiny particles always moving, which explains why snow can melt and settle.” → `law-theory-mixup` → "That explains *why*, across many things: it’s a theory. A law says *what* always happens." |
| `ph-system` | systems | Application | multi | Take the skier, their skis and their boots as the system. Tick every interaction from *outside* the system. Options: Earth’s gravity pulling the skier down; The snow pushing up on the skis; The air pushing back on the skier; The boots pushing on the skis; The skier’s legs pushing on the boots. | Earth’s gravity pulling the skier down; The snow pushing up on the skis; The air pushing back on the skier | 1. Draw a line around skier, skis and boots. 2. An outside interaction comes from something across the line. 3. Earth, snow and air are outside. | Gravity, the snow and the air act from outside; boots-on-skis and legs-on-boots are inside the system. | “The boots pushing on the skis” → `internal-as-external` → "Boots and skis are both inside the system: that push is internal." · “The skier’s legs pushing on the boots” → `internal-as-external` → "Legs and boots are both inside the system." |
| `ph-equip` | physics-of-the-bike | Foundation | choice | A ski’s metal edge grips hard snow in a turn. Which physics does that depend on? Options: Forces and friction between the edge and the snow; Magnetism; Optics (light); Nuclear physics. | Forces and friction between the edge and the snow | 1. What is the edge doing to the snow? 2. It’s pushing on it, and the snow pushes back. 3. Contact pushes are forces, including friction. | The edge and the snow push on each other: forces and friction (mechanics). | “Magnetism” → `wrong-physics` → "The snow isn’t magnetic; the grip is a contact force." · “Optics (light)” → `wrong-physics` → "Light doesn’t hold the ski." · “Nuclear physics” → `wrong-physics` → "Nothing nuclear happens in a turn." |
| `ph-branch-light` | branches | Foundation | choice | Each photo-gate sends a beam of light that the skier blocks. Which branch of physics studies light? Options: Electricity, magnetism and light; Mechanics; Thermal physics; Nuclear physics. | Electricity, magnetism and light | 1. Light is a wave of electric and magnetic fields. 2. Which branch names light? 3. Electricity, magnetism and light. | Light is studied with electricity and magnetism (the course’s Unit 11). | “Mechanics” → `wrong-branch` → "Mechanics is motion and forces. Light is an electromagnetic wave." · “Thermal physics” → `wrong-branch` → "Thermal physics is heat and temperature." · “Nuclear physics” → `wrong-branch` → "Nuclear physics is the atom’s core." |
| `ph-branch-heat` | branches | Application | choice | On a warm afternoon the deck’s snow softens and settles. Which branch of physics does that belong to? Options: Thermal physics; Mechanics; Waves and sound; Electricity, magnetism and light. | Thermal physics | 1. What changed in the afternoon? 2. The temperature. 3. Heat and temperature are thermal physics. | Heat warming the snow: thermal physics (the course’s Unit 9). | “Mechanics” → `wrong-branch` → "Settling is motion, but the cause here is heat." · “Waves and sound” → `wrong-branch` → "No vibration or wave is involved." · “Electricity, magnetism and light” → `wrong-branch` → "Sunlight brings the energy, but softening snow is about heat and temperature." |
| `ph-invest` | investigation | Application | choice | The crew wonders whether the profiler reads shorter on wet afternoon snow than on cold morning snow. They roll it along the same taped 5.00 m line on the deck, morning and afternoon. What is the independent variable? Options: The snow: cold morning or wet afternoon; The profiler’s reading; The taped 5.00 m line; The profiler they use. | The snow: cold morning or wet afternoon | 1. The independent variable is the one the crew changes on purpose. 2. What’s different between the two tests? 3. The time of day, so the snow. | They change the snow (morning vs afternoon), measure the reading, and keep the line and the profiler the same. | “The profiler’s reading” → `iv-dv-swap` → "That’s what they measure: the dependent variable." · “The taped 5.00 m line” → `controlled-as-iv` → "That stays the same: a controlled variable." · “The profiler they use” → `controlled-as-iv` → "They use the same one both times: controlled." |
| `ph-write` | observation-explanation | Application | written | Marlo asks for the survey log’s first entry. Write one observation, one explanation and one prediction about the profiler and the tape. Then reflect: what is one thing on a ski hill you’ve wondered about that physics could explain? | — (sample: Observation: the profiler read 4.85 m where the tape read 5.00 m. Explanation: snow on the wheel made it fatter, so it turned fewer times and under-counted. Prediction: if we clean the wheel, its reading will match the tape more closely.) | 1. Observation: a reading. 2. Explanation: a “because”. 3. Prediction: something you could test next. | Rubric: an actual reading; a cause; a testable statement about the future. | — |
| `kc-ph-1` | observation-explanation | Foundation | choice | “The gate time for the skier from the 20 m pole was 0.1118 s.” Observation, explanation or prediction? Options: An observation; An explanation; A prediction. | An observation | 1. Was it read off an instrument? 2. It was. 3. Observation. | A reading: an observation. | “An explanation” → `oep-mixup` → "It gives no reason." · “A prediction” → `oep-mixup` → "It already happened." |
| `kc-ph-2` | observation-explanation | Application | choice | “A run from the 25 m pole will record a shorter gate time than one from the 20 m pole.” Observation, explanation or prediction? Options: A prediction; An observation; An explanation. | A prediction | 1. Past, cause or future? 2. “Will”. 3. Prediction. | It says what a future run will show, so it can be tested: a prediction. | “An observation” → `oep-mixup` → "“Will record” is about the future." · “An explanation” → `oep-mixup` → "It gives no cause." |
| `kc-ph-3` | systems | Application | choice | The system is the skier, skis and boots. The skier’s legs push on the boots. Is that interaction inside or outside the system? Options: Inside; Outside. | Inside | 1. Where are the legs? 2. Where are the boots? 3. Both inside. | Both objects are in the system: an internal interaction. | “Outside” → `internal-as-external` → "Legs and boots are both in the system." |
| `kc-ph-4` | branches | Foundation | choice | A ski chatters (vibrates fast) on hard snow. Which branch of physics studies vibrations? Options: Waves and oscillations; Thermal physics; Optics; Nuclear physics. | Waves and oscillations | 1. Chatter is a back-and-forth motion. 2. Repeating motion is an oscillation. 3. Waves and oscillations. | A vibration is an oscillation (the course’s Unit 10). | “Thermal physics” → `wrong-branch` → "That’s heat." · “Optics” → `wrong-branch` → "That’s light." · “Nuclear physics” → `wrong-branch` → "That’s the atom’s core." |

#### Lesson 2 bank

| ID | Skill | Level | Type | Prompt | Answer | Hints (1 → 3) | Solution | Traps (value → code → feedback) |
|---|---|---|---|---|---|---|---|---|
| `ms-si` | si-units | Foundation | choice | The field book records the deck in feet and inches, as the jump-measuring standard does (F2). Which unit should the physics use? Options: The metre (m), the SI unit of length; The foot (ft); The kilometre per hour (km/h); The degree (°). | The metre (m), the SI unit of length | 1. SI has one base unit for each kind of quantity. 2. The deck is a length. 3. SI length: the metre. | Length in SI is the metre; we convert the field book’s feet and inches to metres. | “The foot (ft)” → `not-si` → "Feet are fine for the field book, but SI uses metres." · “The kilometre per hour (km/h)” → `wrong-kind` → "That’s a speed, not a length." · “The degree (°)” → `wrong-kind` → "That’s an angle." |
| `ms-ft` | unit-conversions | Foundation | quantity | The field book says the deck is 16 ft 5 in long by tape. Convert to metres (1 in = 2.54 cm exactly, F18; 1 ft = 12 in). | 5 m | 1. Turn it all into inches first. 2. 16 × 12 + 5 = 197 in. 3. 197 × 0.0254 m. | 16 ft 5 in = 197 in; 197 × 0.0254 = 5.0038 ≈ 5.00 m. It agrees with the plan’s 5.0 m deck. | 4.88 m → `forgot-inches` → "You converted the 16 ft but left out the 5 in: 16 ft 5 in is 197 in." · 7760 m → `divided-factor` → "Inches to metres: multiply by 0.0254, don’t divide." · 500 m → `cm-as-m` → "That’s centimetres. Divide by 100 for metres." |
| `ms-m-ft` | unit-conversions | Application | quantity | The plan says the landing drops 3.5 m. Write it in feet for the field book (1 ft = 0.3048 m). | 11.5 ft | 1. Is a foot longer or shorter than a metre? 2. Shorter, so the number of feet is bigger. 3. 3.5 ÷ 0.3048. | 3.5 ÷ 0.3048 = 11.48 ≈ 11.5 ft (about 11 ft 6 in). | 1.07 ft → `wrong-direction` → "Metres to feet: divide by 0.3048. Multiplying makes it smaller, but a foot is shorter than a metre, so there are more feet." |
| `ms-speed` | unit-conversions | Foundation | quantity | A test run breaks the two beams, 1.00 m apart, 0.1180 s apart. The trap reads the average speed over that metre (A4). Speed in m/s? | 8.47 m/s | 1. Speed = distance ÷ time. 2. 1.00 m ÷ 0.1180 s. 3. Give three significant figures. | 1.00 ÷ 0.1180 = 8.47 m/s. | 0.118 m/s → `inverted-rate` → "That’s time ÷ distance. Speed is distance ÷ time." |
| `ms-kmh` | unit-conversions | Application | quantity | Write that 8.47 m/s in km/h. | 30.5 km/h (key from the shown value; exact 30.5) | 1. 1 m/s = 3.6 km/h. 2. Multiply or divide? 3. 8.47 × 3.6. | 8.47 × 3.6 = 30.5 km/h. | 2.35 km/h → `kmh-divided` → "From m/s to km/h you multiply by 3.6: an hour has 3600 s and a km 1000 m." |
| `ms-mph` | unit-conversions | Application | quantity | And in mph? (1 yd = 0.9144 m exactly, F18, and 1 mile = 1760 yd, so 1 mph = 0.44704 m/s.) | 18.9 mph (key from the shown value; exact 19) | 1. 1 mph = 0.44704 m/s. 2. Divide the m/s by 0.44704. 3. 8.47 ÷ 0.44704. | 8.47 ÷ 0.44704 = 18.9 mph. | 3.79 mph → `mph-wrong-way` → "A mph is less than a m/s, so the number of mph is bigger: divide by 0.44704." |
| `ms-sci` | scientific-notation | Foundation | sci | Surveyors who measured a ski-jumping hill combined about 2.15 billion points (F16). Write 2,150,000,000 in scientific notation. | 2.15 × 10⁹ | 1. Move the point until one digit is in front. 2. Count the places moved: 9. 3. 2.15 × 10⁹. | 2,150,000,000 = 2.15 × 10⁹. | 2.15 × 10⁶ → `billion-million` → "A billion is 10⁹; a million is 10⁶." |
| `ms-sci-small` | scientific-notation | Application | sci | Their laser scanner resolved about 3 mm at 10 m (F16). Write 3 mm in metres, in scientific notation. | 3 × 10⁻³ | 1. 1 mm = 0.001 m. 2. 0.003 m. 3. 3 × 10⁻³ m. | 3 mm = 0.003 m = 3 × 10⁻³ m. | 3 × 10³ → `exp-sign` → "Smaller than 1 m means a negative power of ten." |
| `ms-sci-mass` | scientific-notation | Challenge | sci | The crew estimates Tabletop 4 holds about 1.2 × 10² m³ of snow (fictional), at a classroom density of 450 kg/m³ (inside the 330–660 kg/m³ range reported for groomed pistes, F19). Mass in kg, in scientific notation? | 5.4 × 10⁴ | 1. Mass = density × volume. 2. (1.2 × 10²) × (4.5 × 10²). 3. Multiply the fronts, add the powers. | 1.2 × 4.5 = 5.4 and 10² × 10² = 10⁴: 5.4 × 10⁴ kg. | 5.4 × 10³ → `decimal-count` → "Count the powers: 1.2 × 10² × 4.5 × 10² = 5.4 × 10⁴." · 2.67 × 10⁻¹ → `divided` → "Mass = density × volume: multiply." |
| `ms-sigfig` | significant-figures | Foundation | number | The gates are 1.00 m apart. How many significant figures does 1.00 have? | 3 | 1. Leading zeros don’t count; trailing zeros after a point do. 2. 1, 0, 0. 3. Three. | 1.00 has 3 significant figures: it’s known to the nearest centimetre. | 1 → `trailing-zeros` → "Zeros after the decimal point at the end are significant: they say the gap was measured to the centimetre." |
| `ms-sigfig-report` | significant-figures | Application | choice | 1.00 m ÷ 0.0954 s shows 10.48218029 on the calculator. With nothing else known about the uncertainty, which is the honest report? Options: 10.5 m/s; 10.48218029 m/s; 10.48 m/s; 10 m/s. | 10.5 m/s | 1. A quotient keeps the fewest significant figures of its inputs. 2. 1.00 has 3; 0.0954 has 3. 3. Three significant figures. | Both inputs have 3 significant figures, so the speed gets 3: 10.5 m/s. (When the uncertainty is known, it decides the decimal place instead: see ms-gate-v.) | “10.48218029 m/s” → `too-many-figures` → "Each input has only 3 significant figures, so the speed can’t have 10." · “10.48 m/s” → `too-many-figures` → "Four figures is one more than either input supports." · “10 m/s” → `too-few-figures` → "Two figures throws away one both measurements support." |
| `ms-acc` | accuracy-precision | Foundation | choice | The profiler’s distances repeat almost exactly pass after pass, but all read about 3% short of the tape (F6). Its distances are… Options: Precise but not accurate; Accurate and precise; Accurate but not precise; Neither. | Precise but not accurate | 1. Precision: do the readings agree with each other? 2. Accuracy: are they close to the true value? 3. Close together, but all short. | Readings that agree closely are precise; readings that miss the truth by the same amount are not accurate. A systematic error. | “Accurate and precise” → `precise-means-accurate` → "Repeating well doesn’t make them right: they’re all 3% short." · “Accurate but not precise” → `accuracy-precision-swap` → "Swapped: they agree with each other (precise) but miss the true value (not accurate)." · “Neither” → `accuracy-precision-swap` → "They agree closely with each other: that’s precision." |
| `ms-acc2` | accuracy-precision | Application | choice | Say the ramp really is 18.0°. The five angle passes scatter from 17.4° to 18.6°, centred near 18°. The angles are… Options: Accurate on average, but not very precise; Precise but not accurate; Accurate and precise; Neither. | Accurate on average, but not very precise | 1. Where is their average? 2. How far apart are they? 3. Average right, spread wide. | Random scatter (F7) hurts precision; the mean still sits on the true value, so the set is accurate. | “Precise but not accurate” → `accuracy-precision-swap` → "Swapped: they scatter (not precise) but their mean is right (accurate)." · “Accurate and precise” → `precise-means-accurate` → "A 1.2° spread isn’t precise." · “Neither” → `scatter-means-wrong` → "Their average lands on the true value, so they’re accurate." |
| `ms-mean` | uncertainty | Foundation | quantity | The five profiler passes on the takeoff ramp read 17.4°, 18.6°, 18.1°, 17.8° and 18.3°. Their mean? | 18° | 1. Add the five. 2. The total is 90.2°. 3. Divide by 5. | 90.2 ÷ 5 = 18.04°. | 90.2° → `no-divide` → "Divide the total by the number of passes, 5." |
| `ms-unc` | uncertainty | Application | uncertain | Report the ramp angle as mean ± half the range, with the uncertainty to one significant figure and the mean rounded to the same place. | 18.0 ± 0.6° | 1. Range = largest − smallest. 2. 18.6 − 17.4 = 1.2°; half is 0.6°. 3. Round 18.04 to the tenths: 18.0. | Range 1.2°, half-range 0.6°: 18.0 ± 0.6°. | ± 1.2 → `full-range` → "That’s the whole range. The uncertainty is half of it." · ± 0.3 → `quarter-range` → "Half of the range (18.6 − 17.4 = 1.2) is 0.6." |
| `ms-pct` | uncertainty | Application | number | What is the percent uncertainty of 18.0 ± 0.6°? | 3.33% | 1. Percent uncertainty = uncertainty ÷ value × 100. 2. 0.6 ÷ 18.0. 3. × 100. | 0.6 ÷ 18.0 × 100 = 3.3%. | 0.0333% → `fraction-not-percent` → "Multiply the fraction by 100 for a percent." · 30% → `inverted` → "Uncertainty ÷ value, not value ÷ uncertainty." |
| `ms-gate-pct` | uncertainty | Application | number | The trap reads its times to 0.0001 s, so ±0.0001 s (A5). The 30 m pole run read 0.0877 s. What is the percent uncertainty of that time? | 0.114% | 1. Uncertainty ÷ value × 100. 2. 0.0001 ÷ 0.0877. 3. × 100. | 0.0001 ÷ 0.0877 × 100 = 0.114%. | 0.01% → `percent-of-one` → "Compare 0.0001 s with this time, 0.0877 s, not with 1 s." · 877% → `inverted` → "Uncertainty ÷ value, not value ÷ uncertainty." |
| `ms-prop` | uncertainty | Challenge | number | The gate spacing is 1.00 ± 0.005 m (half a centimetre). For a quotient, percent uncertainties add. What is the speed’s percent uncertainty for the 0.0877 ± 0.0001 s run? | 0.614% | 1. Spacing: 0.005 ÷ 1.00 = 0.5%. 2. Time: 0.114%. 3. Add them. | 0.5% + 0.114% = 0.614%. The spacing, not the timer, is the bigger source. | 0.386% → `subtracted-percents` → "For d ÷ t, the percents add, even though you divide." · 0.114% → `one-source` → "Add the spacing’s 0.5% too." |
| `ms-gate-v` | uncertainty | Challenge | uncertain | Report that run’s speed, 1.00 ± 0.005 m in 0.0877 ± 0.0001 s, as value ± uncertainty (the 0.614% from the last question; uncertainty to one significant figure). | 11.40 ± 0.07 m/s | 1. A quotient carries the combined percent uncertainty. 2. 0.614% of 11.40 m/s. 3. About 0.07 m/s. | 11.403 m/s × 0.614% = 0.070 → 11.40 ± 0.07 m/s. The known uncertainty, not the significant-figure rule, sets the decimal place. | ± 0.0001 → `abs-copied` → "The time’s ±0.0001 s can’t be copied onto a speed: carry the percent across (0.614%)." · ± 0.01 → `one-source` → "That’s the timing alone (0.114%). Use both: 0.614%." |
| `ms-write` | accuracy-precision | Application | written | Marlo asks: “The profiler and the tape disagree on every length. Which do we trust, and what do we do with the profiler’s numbers?” Answer with the words accuracy, precision and systematic error. Then reflect: where have you seen two measuring tools disagree? | — (sample: The profiler is precise (its passes agree) but not accurate: it reads about 3% short every time, a systematic error, because snow sticks to the wheel. The tape checks it. Since the error is steady, we can correct every profiler length by dividing by 0.97, as the research team did (F6).) | 1. Which is precise? 2. Which is accurate? 3. Can a steady error be corrected? | Rubric: profiler precise not accurate; the error is systematic; the tape is the check; correct by the 3%. | — |
| `kc-ms-1` | unit-conversions | Foundation | quantity | A marker pole is 5 ft 10 in tall. In metres? | 1.78 m | 1. Total inches. 2. 70 in. 3. × 0.0254. | 70 × 0.0254 = 1.778 ≈ 1.78 m. | 1.52 m → `forgot-inches` → "Include the 10 in: 70 in in all." |
| `kc-ms-2` | uncertainty | Application | quantity | Three trap times: 0.1352 s, 0.1346 s, 0.1358 s. Half the range, in milliseconds? | 0.6 ms | 1. Range = 0.1358 − 0.1346 = 0.0012 s. 2. 0.0012 s = 1.2 ms. 3. Half of it. | 1.2 ms ÷ 2 = 0.6 ms (0.0006 s). | 1.2 ms → `full-range` → "Half of the 1.2 ms range." |
| `kc-ms-3` | scientific-notation | Foundation | sci | Write the trap timer’s 0.0001 s step in scientific notation. | 1 × 10⁻⁴ | 1. 0.0001 = 1 ÷ 10 000. 2. 10 000 = 10⁴. 3. 1 × 10⁻⁴. | 0.0001 s = 1 × 10⁻⁴ s. | 1 × 10⁴ → `exp-sign` → "Less than 1: negative power." |
| `kc-ms-4` | uncertainty | Application | number | The tape reads 5.00 ± 0.02 m. Percent uncertainty? | 0.4% | 1. 0.02 ÷ 5.00. 2. 0.004. 3. × 100. | 0.4%. | 0.004% → `fraction-not-percent` → "× 100." |

#### Lesson 3 bank

| ID | Skill | Level | Type | Prompt | Answer | Hints (1 → 3) | Solution | Traps (value → code → feedback) |
|---|---|---|---|---|---|---|---|---|
| `tk-rearr` | rearrange-equations | Foundation | choice | Rearrange v = d/t to find the time t. Options: t = d/v; t = v/d; t = d·v; t = d − v. | t = d/v | 1. Multiply both sides by t. 2. v·t = d. 3. Divide both sides by v. | v = d/t → v·t = d → t = d/v. Check: m ÷ (m/s) = s. | “t = v/d” → `rearrange-inverted` → "Check units: (m/s) ÷ m is 1/s, not s." · “t = d·v” → `rearrange-multiplied` → "Check units: m × m/s isn’t a time." · “t = d − v” → `rearrange-subtracted` → "You can’t subtract a speed from a distance." |
| `tk-time` | rearrange-equations | Foundation | quantity | A run passes the 1.00 m trap at 12.5 m/s. What time does the trap record? (Seconds or milliseconds.) | 80 ms | 1. t = d/v. 2. 1.00 ÷ 12.5. 3. Three significant figures. | 1.00 ÷ 12.5 = 0.0800 s (80.0 ms). | 12500 ms → `rearrange-multiplied` → "d × v isn’t a time. t = d ÷ v." |
| `tk-height` | trig-ratios | Foundation | quantity | The corrected ramp is 3.00 m along its surface at 18.0°. How high is the lip above the ramp’s foot? | 0.927 m | 1. Draw the triangle: the 3.00 m is the hypotenuse. 2. The height is opposite the 18°. 3. h = 3.00 sin 18.0°. | 3.00 × sin 18.0° = 0.927 m. | 2.85 m → `sin-cos-swap` → "That’s the run (cos). The height is opposite the angle: sin." · 0.975 m → `tan-for-sin` → "tan is opposite ÷ adjacent; you have the hypotenuse, so use sin." |
| `tk-run` | trig-ratios | Application | quantity | And the ramp’s run (horizontal length)? | 2.85 m | 1. The run is next to the 18°. 2. cos. 3. 3.00 cos 18.0°. | 3.00 × cos 18.0° = 2.85 m. | 0.927 m → `sin-cos-swap` → "That’s the height. The run is next to the angle: cos." |
| `tk-pyth` | right-triangles | Application | quantity | Check with the tape and level: lip height 0.93 m, run 2.85 m. How long is the ramp surface? | 3 m | 1. The ramp is the hypotenuse. 2. c² = 0.93² + 2.85². 3. Square root. | √(0.93² + 2.85²) = √8.987 = 3.00 m. The tape agrees with the corrected profiler. | 3.78 m → `added-legs` → "The sides don’t add: use a² + b² = c²." · 2.69 m → `subtracted-squares` → "The ramp is the longest side: add the squares." |
| `tk-angle` | trig-ratios | Application | quantity | From that rise (0.93 m) and run (2.85 m), what angle does the ramp make? | 18.1° | 1. Rise and run are opposite and adjacent. 2. tan θ = 0.93 ÷ 2.85. 3. θ = tan⁻¹(0.326). | tan⁻¹(0.93 ÷ 2.85) = 18.1°. | 19° → `wrong-ratio` → "Rise ÷ run is tan, not sin." · 0.315° → `radians` → "Your calculator is in radians. Switch to degrees." |
| `tk-h-unc` | trig-ratios | Challenge | uncertain | The angle is really 18.0 ± 0.6°. Find the lip height at 17.4° and at 18.6° (ramp 3.00 m), and report the height as value ± half the difference. | 0.93 ± 0.03 m | 1. 3.00 sin 17.4° and 3.00 sin 18.6°. 2. 0.897 m and 0.957 m. 3. Half the difference: 0.03 m. | 3.00 sin 17.4° = 0.897 m; 3.00 sin 18.6° = 0.957 m; half the difference is 0.030 m: 0.93 ± 0.03 m. | ± 0.06 → `full-range` → "Half of the difference between the two heights." |
| `tk-grade` | trail-grade | Foundation | number | Grade is rise ÷ run × 100 (F17), which is 100 × tan(angle). The takeoff ramp is 18°. Its grade? | 32.5% | 1. Grade = rise ÷ run × 100. 2. rise ÷ run = tan θ. 3. 100 × tan 18°. | 100 × tan 18° = 32.5%. | 20% → `angle-over-90` → "Grade isn’t a fraction of 90°: it’s 100 × tan." · 30.9% → `grade-is-sine` → "Rise ÷ run is tan, not sin (rise ÷ slope length)." · 18% → `grade-equals-angle` → "Degrees and percent aren’t the same: 100 × tan 18°." |
| `tk-grade-land` | trail-grade | Application | number | Tabletop 3, the park’s other tabletop, has a 30° landing. Its grade? | 57.7% | 1. 100 × tan θ. 2. tan 30° ≈ 0.577. 3. × 100. | 100 × tan 30° = 57.7%. Steeper than 45° would pass 100%; 30° is well under it. | 33.3% → `angle-over-90` → "100 × tan, not ÷ 90." · 50% → `grade-is-sine` → "tan, not sin." · 30% → `grade-equals-angle` → "Degrees aren’t percent." |
| `tk-grade-angle` | trail-grade | Application | quantity | The run-out below Tabletop 4 has an 8% grade. What angle is that? | 4.57° | 1. Grade ÷ 100 = tan θ. 2. tan θ = 0.08. 3. θ = tan⁻¹(0.08). | tan⁻¹(0.08) = 4.57°. | 7.2° → `angle-over-90` → "An angle isn’t grade × 0.9: use tan⁻¹(grade ÷ 100)." · 8° → `grade-equals-angle` → "Percent isn’t degrees." |
| `tk-dim` | dimensional-analysis | Foundation | choice | With v in m/s and a in m/s², which expression gives a length? Options: v²/(2a); v/(2a); 2a/v²; v·a. | v²/(2a) | 1. Work out the units of each. 2. v² is m²/s². 3. (m²/s²) ÷ (m/s²) = m. | v²/(2a): (m²/s²) ÷ (m/s²) = m. A length. | “v/(2a)” → `dimension-check` → "(m/s) ÷ (m/s²) = s: a time." · “2a/v²” → `dimension-check` → "(m/s²) ÷ (m²/s²) = 1/m." · “v·a” → `dimension-check` → "(m/s)(m/s²) = m²/s³." |
| `tk-density` | dimensional-analysis | Application | quantity | Convert the classroom snow density, 450 kg/m³, to g/cm³ (1 kg = 1000 g; 1 m = 100 cm, so 1 m³ = 10⁶ cm³). | 0.45 g/cm³ | 1. 450 kg = 450 000 g. 2. 1 m³ = 1 000 000 cm³. 3. 450 000 ÷ 1 000 000. | 450 000 g ÷ 10⁶ cm³ = 0.450 g/cm³. | 4500 g/cm³ → `cm-not-cubed` → "A cubic metre is 100³ = 10⁶ cm³, not 100." · 450000 g/cm³ → `forgot-volume` → "Convert the m³ too: divide by 10⁶." |
| `tk-correct` | ratios-proportions | Application | quantity | The profiler (3% short, F6) read the inrun from the 20 m start pole to the trap as 19.40 m. Corrected distance? | 20 m | 1. Reading = 0.97 × true. 2. True = reading ÷ 0.97. 3. 19.40 ÷ 0.97. | 19.40 ÷ 0.97 = 20.0 m: the pole is where the plan put it. | 18.8 m → `corrected-wrong-way` → "The reading is already 3% short; correcting makes it longer." |
| `tk-scale` | ratios-proportions | Foundation | quantity | Marlo’s plan is drawn at 1 : 50. From the foot of the takeoff to the bottom of the landing, the jump is 29.4 cm long on the plan (measured across, not along the snow). How far is that on the snow, in metres? | 14.7 m | 1. 1 cm on the plan is 50 cm on the snow. 2. 29.4 × 50 = 1470 cm. 3. ÷ 100. | 29.4 × 50 = 1470 cm = 14.7 m (the plan’s 2.85 + 5.0 + 6.87 = 14.72 m). | 0.00588 m → `scale-wrong-way` → "The real jump is 50 times bigger than the drawing." · 1470 m → `cm-as-m` → "That’s 1470 cm. Convert to metres." |
| `tk-inverse` | ratios-proportions | Challenge | number | Run B is 1.25 times as fast as Run A through the same 1.00 m trap. Run B’s time is how many times Run A’s? | 0.8 | 1. t = d/v with d fixed. 2. Multiply v by 1.25. 3. t is divided by 1.25. | 1 ÷ 1.25 = 0.8: Run B takes 0.8 times as long. | 1.25 → `direct-not-inverse` → "Faster means less time: time goes as 1 ÷ speed." |
| `tk-write` | trig-ratios | Application | written | Explain to a new crew member how a length along the snow and an angle give the lip’s height, and why the angle’s ±0.6° matters more here than a ±0.02 m uncertainty in the length. Then reflect: where else do you see a right triangle on the mountain? | — (sample: The ramp surface is the hypotenuse; the height is opposite the angle, so h = L sin θ. A ±0.6° change moves the height by about ±0.03 m (3%); a ±0.02 m length changes it by only ±0.006 m (0.7%).) | 1. Which side is which? 2. sin. 3. Compare the two percents. | Rubric: h = L sin θ; angle uncertainty ≈ 3% vs length ≈ 0.5%. | — |
| `kc-tk-1` | trig-ratios | Foundation | quantity | A 6.0 m straight slope at 25°. How far does it drop? | 2.54 m | 1. Draw it: the 6.0 m slope is the hypotenuse. 2. The drop is opposite the 25°: sin. 3. 6.0 sin 25°. | 6.0 sin 25° = 2.54 m. | 5.44 m → `sin-cos-swap` → "The drop is opposite the angle: sin." |
| `kc-tk-2` | trail-grade | Foundation | number | A 12° slope. Grade? | 21.3% | 1. Grade = rise ÷ run × 100. 2. rise ÷ run = tan θ. 3. 100 × tan 12°. | 100 × tan 12° = 21.3%. | 20.8% → `grade-is-sine` → "tan, not sin." · 13.3% → `angle-over-90` → "100 × tan." |
| `kc-tk-3` | rearrange-equations | Application | choice | Rearrange v² = 2ad for d. Options: d = v²/(2a); d = 2a/v²; d = v²·2a; d = v/(2a). | d = v²/(2a) | 1. d is multiplied by 2a. 2. Undo it: divide both sides by 2a. 3. Check: (m²/s²) ÷ (m/s²) = m. | d = v²/(2a). | “d = 2a/v²” → `rearrange-inverted` → "Units: 1/m." · “d = v²·2a” → `rearrange-multiplied` → "Divide by 2a." · “d = v/(2a)” → `rearrange-dropped-square` → "Keep the square." |
| `kc-tk-4` | ratios-proportions | Application | quantity | The profiler (3% short) read 24.25 m to the 25 m pole. Corrected? | 25 m | 1. The profiler reads 97% of the true length. 2. True = reading ÷ 0.97. 3. 24.25 ÷ 0.97. | 24.25 ÷ 0.97 = 25.0 m. | 23.5 m → `corrected-wrong-way` → "Correcting a short reading makes it longer." |

#### Lesson 4 bank

| ID | Skill | Level | Type | Prompt | Answer | Hints (1 → 3) | Solution | Traps (value → code → feedback) |
|---|---|---|---|---|---|---|---|---|
| `in-iv` | variables | Foundation | choice | The crew tests whether a higher start changes the speed-trap reading. The skier starts from the 10, 15, 20, 25 and 30 m poles. Independent variable? Options: The start pole (distance up the inrun); The gate speed; The test skier; The gate spacing. | The start pole (distance up the inrun) | 1. What does the crew choose on purpose? 2. Where the skier starts. 3. The start pole. | The crew sets the start pole; that’s the independent variable (F9 mirrors this design). | “The gate speed” → `iv-dv-swap` → "That’s measured: the dependent variable." · “The test skier” → `controlled-as-iv` → "Kept the same: controlled." · “The gate spacing” → `controlled-as-iv` → "Kept at 1.00 m: controlled." |
| `in-dv` | variables | Foundation | choice | Dependent variable? Options: The speed the trap reads; The start pole; The snow. | The speed the trap reads | 1. What do they measure? 2. The trap. 3. Speed. | They measure the trap speed; it depends on the start pole. | “The start pole” → `iv-dv-swap` → "That’s what they change." · “The snow” → `controlled-as-dv` → "They try to keep it the same." |
| `in-ctrl` | variables | Application | multi | Tick every controlled variable (kept the same on every run). Options: The same test skier; No pop at the lip (as in F9) and no pole push at the start; The same skis; The gates 1.00 m apart; The start pole; The gate time. | The same test skier; No pop at the lip (as in F9) and no pole push at the start; The same skis; The gates 1.00 m apart | 1. Controlled: kept the same so it can’t cause a difference. 2. Two of the six change. 3. Start pole and gate time change. | Skier, technique, skis and gate spacing stay the same; the start pole is changed and the gate time measured. | “The start pole” → `iv-as-controlled` → "That’s changed on purpose: independent." · “The gate time” → `dv-as-controlled` → "That’s measured: dependent." |
| `in-keep` | repeated-trials | Application | choice | A fourth run from 15 m read 0.1262 s. The crew’s note says the skier pushed with their poles out of the start. What should the crew do with it? Options: Leave it out of the mean, and say why in the report; Keep it: more runs are always better; Average it in with the other three; Change it to 0.1349 s so it fits. | Leave it out of the mean, and say why in the report | 1. Did the run follow the plan? 2. The pole push changed a controlled variable. 3. Leave it out, and record why. | A run that broke a control tests something else. Leave it out of the mean and report it, honestly. (It’s faster than all three others, as a push would make it.) | “Keep it: more runs are always better” → `keep-broken-run` → "It broke a controlled variable, so it isn’t the same test." · “Average it in with the other three” → `keep-broken-run` → "Averaging hides a run that tested something different." · “Change it to 0.1349 s so it fits” → `change-data` → "Never change a reading. Leave it out and say why." |
| `in-mean` | repeated-trials | Foundation | quantity | The three 15 m runs read 0.1349 s, 0.1331 s, 0.1364 s through the 1.00 m trap. Find each speed, then the mean speed. | 7.42 m/s | 1. Speed = 1.00 ÷ time for each. 2. 7.41, 7.51, 7.33 m/s. 3. Add and divide by 3. | 7.41 + 7.51 + 7.33 = 22.26; ÷ 3 = 7.42 m/s. | 7.51 m/s → `one-trial` → "Use all three runs, not the fastest." · 22.3 m/s → `no-divide` → "Divide the total by 3." |
| `in-sq` | graph-data | Application | quantity | The graph will use speed squared. Square the 15 m mean speed, 7.42 m/s. | 55.1 m²/s² (key from the shown value; exact 55) | 1. Squared means times itself. 2. Not times 2. 3. 7.42 × 7.42. | 7.42² = 55.1 m²/s². | 14.8 m²/s² → `doubled-not-squared` → "Squared means times itself, not times 2." |
| `in-spread` | repeated-trials | Application | quantity | Half the range of the three 15 m speeds? | 0.0909 m/s | 1. Fastest − slowest speed. 2. 7.513 − 7.331. 3. Half of it. | (7.513 − 7.331) ÷ 2 = 0.091 m/s. | 0.182 m/s → `full-range` → "Half of the range." |
| `in-axes` | graph-data | Foundation | choice | Unit 2’s model says the speed at the foot of the takeoff ramp is v² = 2aL = 5L, where L is the start distance. Which graph should be a straight line? Options: Speed squared against start distance; Speed against start distance; Gate time against start distance; Start distance against gate time. | Speed squared against start distance | 1. Which quantity changes in step with L in the model? 2. v² = 5L. 3. v² against L. | v² = 5L is a straight line with y = v², x = L and slope 2a = 5 m/s². Anything that takes the same amount off every run (the next questions find one) shifts the line but keeps it straight. | “Speed against start distance” → `line-for-curve` → "v grows like √L: that graph bends." · “Gate time against start distance” → `line-for-curve` → "Time goes down more and more slowly: it bends." · “Start distance against gate time” → `line-for-curve` → "That bends too." |
| `in-scale` | graph-data | Foundation | choice | Which axes are set up best for the crew’s graph? Options: Horizontal: start distance (m), 0 to 35 in steps of 5; vertical: speed² (m²/s²), −40 to 140 in steps of 20; Horizontal: start distance, 0 to 35; vertical: speed², −40 to 140 (no units); Horizontal: start distance (m), ticks 10, 15, 20, 25, 30 spaced evenly from 0; vertical: speed² (m²/s²), from 20 up; Vertical: start distance (m); horizontal: speed² (m²/s²). | Horizontal: start distance (m), 0 to 35 in steps of 5; vertical: speed² (m²/s²), −40 to 140 in steps of 20 | 1. Units on both axes. 2. Even steps. 3. Independent across, and room for the intercept. | Independent variable across, dependent up, both with units and even scales, reaching below 0 so the intercept can be read. | “Horizontal: start distance, 0 to 35; vertical: speed², −40 to 140 (no units)” → `no-axis-units` → "Every axis needs its unit." · “Horizontal: start distance (m), ticks 10, 15, 20, 25, 30 spaced evenly from 0; vertical: speed² (m²/s²), from 20 up” → `uneven-scale` → "Starting at 0 then jumping to 10, 15… spaces the steps unevenly; and a v² axis from 20 hides the intercept." · “Vertical: start distance (m); horizontal: speed² (m²/s²)” → `axes-swapped` → "The independent variable goes across, the dependent up." |
| `in-slope` | best-fit | Application | quantity | The best-fit line through the five (start distance, mean speed²) points passes through (10 m, 29.9 m²/s²) and (30 m, 130 m²/s²). Its slope, with units? | 5 m/s² (key from the shown value; exact 5.01) | 1. Rise ÷ run. 2. (130 − 29.9) ÷ (30 − 10). 3. Units: (m²/s²) ÷ m = m/s². | (130 − 29.9) ÷ 20 = 5 m/s². | 0.2 m/s² → `rise-run-swap` → "Slope is rise ÷ run: change in v² over change in d." · 100 m/s² → `forgot-run` → "That’s the rise alone. Divide it by the run, 20 m." |
| `in-accel` | best-fit | Challenge | quantity | In the model, the slope of v² against L is 2a. What inrun acceleration does the crew’s slope give? | 2.5 m/s² | 1. Match v² = (2a)·L to y = slope·x + b. 2. slope = 2a. 3. a = slope ÷ 2. | 5 ÷ 2 = 2.5 m/s², close to the 2.5 m/s² the inrun model uses (Unit 2’s number). | 5 m/s² → `forgot-two` → "The slope is 2a: halve it." |
| `in-intercept` | best-fit | Application | choice | The best-fit line’s intercept is −20 m²/s². What does that negative intercept mean here? Options: The takeoff ramp slows the skier before the trap, taking about the same amount off v² on every run, so the whole line sits lower; The skier was already moving backwards at the start pole; The trap is broken; The slope is wrong. | The takeoff ramp slows the skier before the trap, taking about the same amount off v² on every run, so the whole line sits lower | 1. The intercept is the line’s value at L = 0. 2. Without the ramp, v² = 5L would pass through 0. 3. What takes the same amount off every run? | The ramp slows the skier at 4.0 m/s² (Unit 2). By the trap’s middle it has taken about 2 × 4.0 × 2.5 = 20 m²/s² off v², and 24 m²/s² by the lip. So the line is v² ≈ 5L − 20 at the trap: the intercept is the ramp’s slowing. | “The skier was already moving backwards at the start pole” → `intercept-misread` → "Every run starts from rest; the intercept is about what happens between the foot and the trap." · “The trap is broken” → `intercept-misread` → "A trap error would scatter the points, not shift them all by the same amount." · “The slope is wrong” → `intercept-misread` → "The slope and the intercept are separate readings: the slope is still 2a." |
| `in-power` | uncertainty | Challenge | number | A pole’s mean speed is 10.0 ± 0.1 m/s (1%). For a square, the percent uncertainty doubles. What is the percent uncertainty of v²? | 2% | 1. v² = v × v. 2. For a product, percents add: 1% + 1%. 3. So a square doubles the percent. | 2 × 1% = 2%: v² = 100 ± 2 m²/s². | 1% → `power-not-doubled` → "Squaring doubles the percent." · 0.01% → `squared-percent` → "Multiply the percent by 2; don’t square it." |
| `in-write` | conclusions | Application | written | Write the crew’s conclusion as claim, evidence and reasoning: does a higher start pole give a higher trap speed, and how? Then reflect: what would you change if you ran the test again? | — (sample: Claim: speed² rises in a straight line with start distance. Evidence: the five means give a best-fit line with slope about 5 m/s² and an intercept of about -20 m²/s², and each pole’s three runs agree within about 1.5%. Reasoning: the inrun gives v² = 2aL at the foot, so the slope is 2a and a ≈ 2.5 m/s², matching the inrun model; the takeoff ramp then slows every run by about the same amount, which shifts the line down. The pole-push run was left out because it broke a control.) | 1. Claim: one sentence. 2. Evidence: numbers. 3. Reasoning: the model. | Rubric: a claim; slope and intercept with units as evidence; v² = 2aL as reasoning, and the intercept as the ramp’s slowing. | — |
| `kc-in-1` | repeated-trials | Foundation | choice | Why does the crew repeat each start pole three times? Options: The mean of several runs evens out random scatter; Repeating fixes a systematic error like the profiler’s 3%; It makes the skier faster. | The mean of several runs evens out random scatter | 1. Random vs systematic. 2. Which does averaging help? 3. Random. | Averaging reduces random error; a systematic error needs a check (like the tape) and a correction. | “Repeating fixes a systematic error like the profiler’s 3%” → `repeats-fix-bias` → "A steady error is in every run; averaging can’t remove it." · “It makes the skier faster” → `repeats-change-result` → "Repeats measure the same thing again." |
| `kc-in-2` | repeated-trials | Application | quantity | The next morning’s re-test from 10 m read 0.1848 s, 0.1803 s and 0.1826 s. Mean speed? | 5.48 m/s | 1. Speed = 1.00 m ÷ each time. 2. You get three speeds. 3. Add them and divide by 3. | Speeds 5.41, 5.55, 5.48 → mean 5.48 m/s. | 5.55 m/s → `one-trial` → "All three." |
| `kc-in-3` | best-fit | Foundation | choice | A graph of v² (m²/s²) against d (m). The slope’s unit? Options: m/s²; m²/s²; m; s². | m/s² | 1. Slope = rise ÷ run. 2. Units too: (m²/s²) ÷ m. 3. One m cancels. | (m²/s²) ÷ m = m/s², an acceleration. | “m²/s²” → `slope-unit` → "That’s the vertical axis alone. Divide by m." · “m” → `slope-unit` → "Rise unit ÷ run unit." · “s²” → `slope-unit` → "(m²/s²) ÷ m." |
| `kc-in-4` | best-fit | Application | quantity | Another skier’s best-fit line passes through (10 m, 47.0 m²/s²) and (30 m, 139.0 m²/s²). Slope? | 4.6 m/s² | 1. Rise ÷ run. 2. Rise 139.0 − 47.0 = 92.0; run 30 − 10 = 20 m. 3. 92.0 ÷ 20. | 92 ÷ 20 = 4.6 m/s². | 0.217 m/s² → `rise-run-swap` → "Rise ÷ run." |

### Final certification (12 items; four rounds, A to D, the same items with new numbers or statements)

| ID | Lesson | Skill | Level | Prompt (round values in braces) | Answer | Traps |
|---|---|---|---|---|---|---|
| `f-ph-obs` | 1 | `observation-explanation` | Foundation | {statement}. Observation, explanation or prediction? | {see rounds} | the other two → `oep-mixup` |
| `f-ph-var` | 1 | `investigation` | Application | {test and question}. Options: {four} | {see rounds} | independent ↔ dependent → `iv-dv-swap`; controlled named as independent → `controlled-as-iv`; anything else → `iv-dv-swap` |
| `f-ms-conv` | 2 | `unit-conversions` | Foundation | The field book says {f} ft {i} in. In metres? | {(12f + i) × 0.0254} m | f × 0.3048 → `forgot-inches` |
| `f-ms-speed` | 2 | `unit-conversions` | Application | The 1.00 m trap reads {t} s. Speed in km/h? | {3.6/t} km/h | 1/t → `kmh-not-converted` · 1/(3.6t) → `kmh-divided` |
| `f-ms-unc` | 2 | `uncertainty` | Application | Five readings: {list}. Report mean ± half-range. | {mean ± half} | ± the full range → `full-range` |
| `f-ms-pct` | 2 | `uncertainty` | Application | {value ± abs}. Percent uncertainty? | {100·abs/value} | abs/value → `fraction-not-percent` · value/abs → `inverted` |
| `f-tk-height` | 3 | `trig-ratios` | Foundation | A ramp {L} m along its surface at {θ}°. Height of its lip? | {L sin θ} m | L cos θ → `sin-cos-swap` · L tan θ → `tan-for-sin` |
| `f-tk-grade` | 3 | `trail-grade` | Application | A slope at {θ}°. Grade? | {100 tan θ} % | 100 sin θ → `grade-is-sine` · θ/90 × 100 → `angle-over-90` |
| `f-tk-correct` | 3 | `ratios-proportions` | Application | The profiler (3% short) {reads x m}. Corrected length? | {x/0.97} m | 0.97x → `corrected-wrong-way` |
| `f-in-mean` | 4 | `repeated-trials` | Foundation | Three runs through the 1.00 m trap: {t₁, t₂, t₃} s. Mean speed? | {mean of 1/tᵢ} m/s | the fastest → `one-trial` · the sum → `no-divide` |
| `f-in-slope` | 4 | `best-fit` | Application | A best-fit line of speed² against d passes through {two points}. Slope? | {rise/run} m/s² | run/rise → `rise-run-swap` · y₂/x₂ → `through-origin-one-point` |
| `f-in-accel` | 4 | `best-fit` | Application | A crew's line of speed² against d has {slope}. Inrun acceleration, if the slope is 2a? | {slope/2} m/s² | the slope → `forgot-two` · 2 × slope → `doubled` |

**Rounds** (A10 computes every value):

| Item | A | B | C | D |
|---|---|---|---|---|
| `f-ph-obs` | "Pass 3 of the profiler read 18.1° on the ramp." → observation | "The afternoon passes read short because wet snow stuck to the wheel." → explanation | "A run from the 25 m pole will record a shorter gate time than one from the 10 m pole." → prediction | "The tape measured the landing's run as 22 ft 6 in." → observation |
| `f-ph-var` | Wet-vs-dry profiler test: the dependent variable? → the profiler's reading (others: the snow; the taped line; the profiler) | Same test: a controlled variable? → the taped 5.00 m line (others: the snow; the profiler's reading; the time of day) | Start-pole test: the independent variable? → the start pole (others: the gate speed; the test skier; the gate spacing) | Start-pole test: a controlled variable? → the same test skier on the same skis (others: the start pole; the gate speed; the gate time) |
| `f-ms-conv` | 7 ft 3 in → 2.21 m | 12 ft 9 in → 3.89 m | 9 ft 7 in → 2.92 m | 14 ft 2 in → 4.32 m |
| `f-ms-speed` | 0.1250 s → 28.8 km/h | 0.0900 s → 40.0 km/h | 0.1200 s → 30.0 km/h | 0.1500 s → 24.0 km/h |
| `f-ms-unc` | 26.8, 27.4, 27.0, 27.2, 26.6° → 27.0 ± 0.4° | 4.82, 4.86, 4.85, 4.83, 4.84 m → 4.84 ± 0.02 m | 0.112, 0.116, 0.113, 0.115, 0.114 s → 0.114 ± 0.002 s | 17.7, 18.3, 18.0, 17.9, 18.1° → 18.0 ± 0.3° |
| `f-ms-pct` | 5.00 ± 0.05 m → 1.0% | 0.125 ± 0.001 s → 0.8% | 30.0 ± 0.6° → 2.0% | 4.00 ± 0.06 m → 1.5% |
| `f-tk-height` | 5.0 m at 20° → 1.71 m | 3.0 m at 25° → 1.27 m | 6.0 m at 15° → 1.55 m | 4.5 m at 22° → 1.69 m |
| `f-tk-grade` | 15° → 26.8% | 22° → 40.4% | 35° → 70.0% | 10° → 17.6% |
| `f-tk-correct` | reads 9.70 m → 10.0 m | reads 5.82 m → 6.00 m | reads 3.88 m → 4.00 m | reads 12.61 m → 13.0 m |
| `f-in-mean` | 0.1090, 0.1130, 0.1110 s → 9.01 m/s | 0.0960, 0.0920, 0.0940 s → 10.6 m/s | 0.1270, 0.1320, 0.1290 s → 7.73 m/s | 0.1050, 0.1010, 0.1030 s → 9.71 m/s |
| `f-in-slope` | (10 m, 48 m²/s²), (30 m, 150 m²/s²) → 5.10 m/s² | (5, 28), (25, 132) → 5.20 m/s² | (10, 44), (20, 92) → 4.80 m/s² | (15, 70), (35, 166) → 4.80 m/s² |
| `f-in-accel` | slope 4.6 m/s² → 2.30 m/s² | 5.2 → 2.60 m/s² | 4.4 → 2.20 m/s² | 5.6 → 2.80 m/s² |

The five readings in every `f-ms-unc` round have a mean and half-range that are already at the uncertainty's place, so no round needs a rounding judgement in the final. `ph-write`, `ms-write`, `tk-write` and `in-write` are the unit's written answers, kept for the Survey Report.

## A8. Misconceptions

Grouped for the report (B4). Every code is caught by at least one item (A10).

| Code | Misconception | Where it shows up | Feedback that fixes it |
|---|---|---|---|
| **What physics is** | | | |
| `not-physics` | any question about the park is physics | `ph-what` | Physics asks how and why matter moves and interacts, in a way you can measure. |
| `label-not-phenomenon` | a name or label is a phenomenon | `ph-phen` | A phenomenon is something nature does; a label is a human choice. |
| `category-mixup` | mixing up matter, energy, motion and interactions | `ph-mem` | Matter: what it's made of. Energy: ability to cause change. Motion: change of position. Interactions: pushes and pulls between two objects. |
| `oep-mixup` | mixing up observation, explanation and prediction | `ph-obs`, `ph-expl`, `ph-pred`, `kc-ph-1`, `kc-ph-2`, `f-ph-obs`, `p-ph-oep` | Reading = observation; "because/so" = explanation; "will" (testable) = prediction. |
| `model-is-data` | a model is a measurement | `ph-model` | A model is drawn or written to calculate with; a measurement is read off an instrument. |
| `model-is-law` | a model of one object is a law | `ph-model`, `ph-law` | A law describes what always happens; a model simplifies one situation. |
| `model-useless` | a simplified model is useless | `ph-model` | Models leave things out on purpose; they're judged by being close enough (F14). |
| `law-observation-mixup` | one reading is a law | `ph-law` | One reading is an observation. |
| `law-theory-mixup` | a theory is a law (or the reverse) | `ph-law` | A law says what happens; a theory explains why. |
| `internal-as-external` | a push inside the system is an outside force | `ph-system`, `kc-ph-3` | Check both objects: if both are inside the line, the push is internal. |
| `wrong-physics` | naming physics a piece of equipment doesn't use | `ph-equip` | What is the part doing? Pushing on snow is forces and friction. |
| `wrong-branch` | the wrong branch of physics | `ph-branch-light`, `ph-branch-heat`, `kc-ph-4` | Light: electricity, magnetism and light. Heat: thermal. Vibration: waves and oscillations. |
| **Variables and data** | | | |
| `iv-dv-swap` | independent and dependent swapped | `ph-invest`, `in-iv`, `in-dv`, `f-ph-var` | Independent: what you change. Dependent: what you measure. |
| `controlled-as-iv` | a controlled variable named as independent | `ph-invest`, `in-iv`, `f-ph-var` | It stays the same, so it can't be what you change. |
| `controlled-as-dv` | a controlled variable named as dependent | `in-dv` | You keep it the same; you don't measure its change. |
| `iv-as-controlled` | the independent variable called controlled | `in-ctrl` | It's changed on purpose. |
| `dv-as-controlled` | the dependent variable called controlled | `in-ctrl` | It's what you measure. |
| `keep-broken-run` | keep a run that broke a control | `in-keep` | It tested something else; leave it out and say why. |
| `change-data` | edit a reading to fit | `in-keep` | Never change a reading. |
| `one-trial` | one run instead of the mean | `in-mean`, `kc-in-2`, `f-in-mean` | Use all the runs: add and divide. |
| `no-divide` | the total instead of the mean | `ms-mean`, `in-mean`, `f-in-mean` | Divide by how many there are. |
| `repeats-fix-bias` | averaging removes a systematic error | `kc-in-1` | A steady error is in every run; only a check and a correction fix it. |
| `repeats-change-result` | repeating changes the thing measured | `kc-in-1` | Repeats measure the same thing again. |
| `line-for-curve` | the wrong graph for a straight line | `in-axes` | v² = (2a)L − (the ramp's share) is y = mx + b: plot v² against L. |
| `no-axis-units` | axes without units | `in-scale` | Every axis needs its quantity and unit. |
| `uneven-scale` | uneven steps, or a cut origin | `in-scale` | Even steps, with room for the intercept when it matters. |
| `axes-swapped` | dependent across, independent up | `in-scale` | Independent across, dependent up. |
| `doubled-not-squared` | squaring as × 2 | `in-sq` | Squared means times itself. |
| `rise-run-swap` | run ÷ rise | `in-slope`, `kc-in-4`, `f-in-slope` | Slope = rise ÷ run. |
| `forgot-run` | the rise alone | `in-slope` | Divide the rise by the run. |
| `through-origin-one-point` | one point divided by its x | `f-in-slope` | Use two points on the line. |
| `forgot-two` | the slope is a, not 2a | `in-accel`, `f-in-accel` | The slope is 2a: halve it. |
| `doubled` | a = 2 × slope | `f-in-accel` | Halve, don't double. |
| `intercept-misread` | misreading the intercept | `in-intercept` | It's the line's value at L = 0; here, the ramp's slowing (about −20 m²/s²). |
| `slope-unit` | the slope's unit | `kc-in-3` | Rise unit ÷ run unit. |
| **Units and conversions** | | | |
| `not-si` | a non-SI unit for the physics | `ms-si` | SI length is the metre. |
| `wrong-kind` | a unit of another quantity | `ms-si` | Match the kind: a length needs a length unit. |
| `forgot-inches` | feet converted, inches left out | `ms-ft`, `kc-ms-1`, `f-ms-conv` | Turn feet and inches into inches first. |
| `divided-factor` | divided by the conversion factor | `ms-ft` | Inches to metres: multiply by 0.0254. |
| `cm-as-m` | centimetres given as metres | `ms-ft`, `tk-scale` | Divide cm by 100. |
| `wrong-direction` | the conversion run backwards | `ms-m-ft` | A foot is shorter than a metre, so there are more feet. |
| `inverted-rate` | time ÷ distance | `ms-speed` | Speed = distance ÷ time. |
| `kmh-divided` | m/s ÷ 3.6 for km/h | `ms-kmh`, `f-ms-speed` | m/s to km/h: × 3.6. |
| `kmh-not-converted` | m/s given as km/h | `f-ms-speed` | Multiply by 3.6. |
| `mph-wrong-way` | × 0.44704 for mph | `ms-mph` | m/s to mph: ÷ 0.44704. |
| `cm-not-cubed` | 100 for a cubic conversion | `tk-density` | 1 m³ = 100³ cm³ = 10⁶ cm³. |
| `forgot-volume` | only the mass converted | `tk-density` | Convert both parts of the unit. |
| `dimension-check` | an expression whose units are wrong | `tk-dim` | Work out the units; they must match. |
| `wrong-unit` (kit) | a unit of the wrong kind | every quantity item | "That's a unit of … This answer is …" |
| **Numbers and notation** | | | |
| `billion-million` | 10⁶ for a billion | `ms-sci` | A billion is 10⁹. |
| `exp-sign` (kit) | the exponent's sign | `ms-sci-small`, `kc-ms-3` | Smaller than 1: negative power. |
| `decimal-count` (kit) | the power off by some places | `ms-sci-mass` | Add the powers when multiplying. |
| `divided` | divided instead of multiplying | `ms-sci-mass` | Mass = density × volume. |
| `trailing-zeros` | trailing zeros after a point don't count | `ms-sigfig` | They do: they show the precision. |
| `too-many-figures` | every calculator digit reported | `ms-sigfig-report` | Keep the fewest significant figures of the inputs. |
| `too-few-figures` | rounded too far | `ms-sigfig-report` | Don't throw away figures the data support. |
| **Accuracy, precision and uncertainty** | | | |
| `precise-means-accurate` | readings that agree must be right | `ms-acc`, `ms-acc2` | Precise: close to each other. Accurate: close to the truth. |
| `accuracy-precision-swap` | accuracy and precision swapped | `ms-acc`, `ms-acc2` | Same as above. |
| `scatter-means-wrong` | scattered readings can't be accurate | `ms-acc2` | If their mean is right, they're accurate on average. |
| `full-range` | the whole range as the uncertainty | `ms-unc`, `kc-ms-2`, `in-spread`, `tk-h-unc`, `f-ms-unc` | The uncertainty is half the range. |
| `quarter-range` | half of the half-range | `ms-unc` | Range ÷ 2. |
| `fraction-not-percent` | the fraction, not × 100 | `ms-pct`, `kc-ms-4`, `f-ms-pct` | × 100 for a percent. |
| `inverted` | value ÷ uncertainty | `ms-pct`, `ms-gate-pct`, `f-ms-pct` | Uncertainty ÷ value. |
| `percent-of-one` | compared with 1 s, not the time | `ms-gate-pct` | Divide by the measured time. |
| `abs-copied` | an input's absolute uncertainty copied onto the result | `ms-gate-v` | Carry the percent across a quotient. |
| `subtracted-percents` | percents subtracted for a quotient | `ms-prop` | They add, even when you divide. |
| `one-source` | only one input's uncertainty | `ms-prop` | Add every input's percent. |
| `power-not-doubled` | a square keeps the same percent | `in-power` | A power multiplies the percent. |
| `squared-percent` | the percent squared | `in-power` | Multiply by the power, don't square. |
| `over-precise` (kit, not counted) | more decimals than the uncertainty | every `uncertain` item | Round the value to the uncertainty's place. |
| **Triangles, grades and ratios** | | | |
| `rearrange-inverted` | t = v/d | `tk-rearr`, `kc-tk-3` | Check the units of the result. |
| `rearrange-multiplied` | t = dv | `tk-rearr`, `tk-time`, `kc-tk-3` | Divide, to undo a multiplication. |
| `rearrange-subtracted` | t = d − v | `tk-rearr` | Quantities of different kinds can't be subtracted. |
| `rearrange-dropped-square` | the square lost | `kc-tk-3` | Keep v². |
| `sin-cos-swap` | sine and cosine swapped | `tk-height`, `tk-run`, `kc-tk-1`, `f-tk-height`, `p-tk-height` | Opposite: sin. Adjacent: cos. |
| `tan-for-sin` | tan with a hypotenuse | `tk-height`, `f-tk-height`, `p-tk-height` | tan needs opposite and adjacent; with the hypotenuse, use sin. |
| `added-legs` | adding the sides | `tk-pyth` | a² + b² = c². |
| `subtracted-squares` | c² − a² for the hypotenuse | `tk-pyth` | The hypotenuse is the longest side: add. |
| `wrong-ratio` | sin⁻¹ of rise ÷ run | `tk-angle` | Rise ÷ run is tan. |
| `radians` | calculator in radians | `tk-angle` | Switch to degrees. |
| `angle-over-90` | grade as a fraction of 90° | `tk-grade`, `tk-grade-land`, `tk-grade-angle`, `kc-tk-2`, `f-tk-grade`, `p-tk-grade` | Grade = 100 tan θ. |
| `grade-is-sine` | 100 sin θ | `tk-grade`, `tk-grade-land`, `kc-tk-2`, `f-tk-grade`, `p-tk-grade` (from 9°) | rise ÷ run is tan, not sin. |
| `grade-equals-angle` | degrees = percent | `tk-grade`, `tk-grade-land`, `tk-grade-angle` | They're different scales. |
| `corrected-wrong-way` | × 0.97 to correct | `tk-correct`, `kc-tk-4`, `f-tk-correct` | Reading = 0.97 × true, so true = reading ÷ 0.97. |
| `scale-wrong-way` | ÷ 50 for a 1 : 50 plan | `tk-scale` | The snow is 50 times bigger than the plan. |
| `direct-not-inverse` | time grows with speed | `tk-inverse` | t = d/v: faster means less time. |

## A9. Assessment and mastery

- **Final certification:** 12 questions (2 for Lesson 1, 4 for Lesson 2, 3 for Lesson 3, 3 for Lesson 4), as listed in A7.
  - Four rounds, A to D, with new numbers or statements. A student who fails a round gets the next.
  - **Pass: 10 of 12** right on the first try, without the solution shown (83%).
  - Every value can be found by hand with a calculator. No final answer sits inside the window of a same-unit answer from its own lesson, and within each round no two same-unit answers share a window (A10).
  - The final covers all four topics and 9 of the 26 skills: `observation-explanation`, `investigation`, `unit-conversions` (two items), `uncertainty` (two), `trig-ratios`, `trail-grade`, `ratios-proportions`, `repeated-trials` and `best-fit` (two). The other 17 skills are tracked in the lessons (open question 6).
- **Mastery:**
  - a lesson is complete when every guided, check and practice question in it is answered (badge)
  - the unit is complete when all four badges are earned and the final is passed (**Park Survey Tech**)
  - like every Mathlete lab, it shows practice, first tries, hints and slips, and makes no mastery claim
- **The artifact: Tabletop 4 Survey Report.** One printable Letter page in black, from saved work with no recalculation:
  - **The jump:** a side-on drawing of Tabletop 4 labelled with the student's measured values, and disclaimers 1, 2 and 5
  - **Readings:** the corrected lengths (`ms-ft`, `tk-correct`), the ramp angle as value ± uncertainty (`ms-unc`, `ms-pct`), and a speed with its uncertainty (`ms-gate-v`), with disclaimer 3
  - **Calculated:** lip height and run (`tk-height`, `tk-run`), the tape check (`tk-pyth`), the height's uncertainty (`tk-h-unc`), and the grades (`tk-grade`)
  - **The start-pole test:** the speed² graph with the four means, the crew's best-fit line, its slope (`in-slope`) and the acceleration (`in-accel`), and the run left out
  - **The survey tech's notes:** the student's four written answers
  - **Sources:** F1–F19 as cited, with disclaimer 4 beside the ASTM line

## A10. Answer keys (verified)

Every value in this spec was computed by the script in A10.1, run on 2026-12-17. The script:
- builds Tabletop 4, the survey readings and the start-pole runs, using the kit's `quantity.js` (`checkQuantity`, `unitOf`), `stats.js` (`mean`, `sum`, `regression`, `predict`, `residuals`), `scinot.js` (`checkSci`), `kinematics.js` and `rotation.js` (`gradeAngle`)
- prototypes the planned kit additions in the scratch folder: `uncertainty.mjs` (the `uncertainty.js` API in B2), and inside the script the ft/in factors from F18 and `angleGrade`
- checks every key in A7, every worked example, every practice pool and every final round, with the ±1% tolerance this spec sets

```
export PATH=~/.nvm/versions/node/v20.20.2/bin:$PATH
cd /private/tmp/claude-501/s/105793505876/scratchpad/skiphys/author/ski-physics-u1-measuring-the-mountain
node park-survey-keys.mjs /Users/wcmalfeld/MathleteMTB/MathleteMTB-Site --md     # exit 0
Checks: 1047 passed, 0 failed.
```

(`--md` also writes `bank.json`, from which `md.mjs` printed the A7 tables, so the tables and the keys come from one source.)

**The script checks:**
- **The model:** the ft, mph and grade helpers against the kit; the landing meets the flat 11.87 m from the lip (Unit 2's brief); the tape notes are within 1–2 cm of the plan; Unit 2's two-stage model (inrun 2.5 m/s², ramp 3.0 m at −4.0 m/s², 1.00 m trap ending at the lip) reproduces each of Unit 2's five trap readings (0.1830, 0.1349, 0.1118, 0.0976, 0.0877 s) to within 0.00006 s, and each reading is one of its pole's three runs; the lip is 3.0 sin 18° = 0.927 m; every simulated gate time is within 3% of the model's trap time; the model's trap speed² is within 0.5 m²/s² of 5L − 20 at every pole; the best-fit slope of mean speed² against L is within 3% of 2a = 5.0 m/s², and its intercept lies between −24 (the lip) and −16; speed² against L is straighter than speed against L, whose residuals bow; the slope from the two shown points is inside the exact slope's window; the pole-push run is faster than the three 15 m runs.
- **Every number answer:** its value; its three-figure rounding inside the ±1% window; every trap outside it (and the key outside the trap's window); where a prompt shows a rounded value, the key from that value inside the exact key's window; and that the kit's `checkQuantity` accepts the three-figure answer and flags each trap with its code (ft and m²/s² keys are checked by the script's own window until the kit has those units).
- **Every scientific-notation answer:** the kit's `checkSci` accepts it and returns each trap's code.
- **Every `uncertain` answer:** the prototype `checkUncertain` accepts the reported form, returns each trap's code, and flags an over-precise value as `over-precise`, not counted.
- **Every choice item:** exactly one right option, distinct options, and a code and feedback on every wrong one. **Every tick-all item:** at least one right option and a code on every wrong one.
- **Coverage and wording:** ids unique and lowercase; every one of the 26 skills has an item; three non-empty hints and a solution on every item; no "a 8", "a 11" or "a 18" in any prompt or solution.
- **Worked examples:** no worked-example input appears in a prompt of its own lesson, and no worked-example result is an answer of its own lesson.
- **Comparative claims in prompts, samples and solutions:** the ±0.6° and ±0.02 m effects on the lip height (3.2% and 0.7%); every pole's runs within 1.5%; a higher pole gives a shorter time; a fatter wheel turns fewer times over the same ground; the plan's 14.72 m matches the 1 : 50 plan's 29.4 cm.
- **The `uncertainty.js` API:** half-range, mean, `reported` (18.04 ± 0.6 → "18.0 ± 0.6"; 27.1 ± 0.4; 9.615 ± 0.0925 → "9.62 ± 0.09"; 11.403 ± 0.070 → "11.40 ± 0.07"), `sigFigs` ("1.000" 4, "0.104" 3, "120" 2 and ambiguous), quotient percents add, `overlaps` (10.0 ± 0.3 and 10.5 ± 0.2 → true, touching at 10.3; 10.0 ± 0.2 and 10.5 ± 0.2 → false; symmetric), a square doubles the percent, `rangeOf` for L sin θ, four spellings of "18.0 ± 0.6°", no uncertainty not counted, a percent-form uncertainty.
- **The practice pools:** all six sheet counts (at least 10), every answer finite with its rounding in the window; `p-tk-height`'s cos and tan traps outside the window on every sheet; `p-in-mean`'s fastest-run trap outside the window on every sheet; `p-tk-grade`'s sine trap falls inside the window for 3°–8°, so those sheets drop it.
- **Every final round:** 12 items, four rounds; each trap outside its window; each `f-ms-unc` round's mean and half-range already at the uncertainty's place; no final answer in the window of a same-unit answer of its own lesson; no two same-unit answers in a round sharing a window.

**The brief's checked values, recomputed** (brief §6): all agree, but most belong to the brief's 20°/30° jump, which this spec replaces with Tabletop 4.

| Brief | Recomputed | Used here? |
|---|---|---|
| 5.0 m ramp at 20° → lip 1.71 m, run 4.70 m, grade 36.4% | 1.710 m, 4.698 m, 36.40% | No: Tabletop 4's ramp is 18°, 3.0 m (Unit 2: 0.927 m, 2.853 m, 32.5%). 5.0 m at 20° is final round A of `f-tk-height`. |
| 30° landing dropping 4.0 m → 8.0 m long, run 6.93 m, grade 57.7% | 8.000 m, 6.928 m, 57.74% | No: Tabletop 4's landing is 27°, 3.5 m (7.709 m, 6.869 m, 51.0%). Tabletop 3's 30° grade is `tk-grade-land`. |
| 5.0 m = 16.4 ft | 16.40 ft | The deck's 5.0 m appears as the field book's 16 ft 5 in. |
| a true 5.00 m reads 4.85 m (3% short) | 4.850 m | Yes: the deck. |
| passes 19.4–20.6° → mean 20.04°, 20.0 ± 0.6° | 20.04°, half-range 0.600° | Moved to 18°: 17.4–18.6° → 18.04°, 18.0 ± 0.6°. |
| 1.000 m in 0.104 s → 9.62 m/s, 34.6 km/h, 21.5 mph; ±0.001 s "about ±1.0%" | 9.615 m/s, 34.62 km/h, 21.51 mph; **0.962%** | No: replaced by Unit 2's own 30 m trap reading, 0.0877 ± 0.0001 s (`ms-gate-pct`, `ms-prop`, `ms-gate-v`: 0.114%, 0.614%, 11.40 ± 0.07 m/s). (The brief's percent is 0.962%, which rounds to 1.0% only at two figures.) |
| 100 m³ at 450 kg/m³ → 4.5 × 10⁴ kg (3.3–6.6 × 10⁴) | 45 000; 33 000; 66 000 | 100 m³ stays the research jump's (F13). Tabletop 4 gets a fictional 1.2 × 10² m³ → 5.4 × 10⁴ kg. |
| start points 10–40 m in 5 m steps, 3 runs each | — | Replaced by Unit 2's poles, 10–30 m in 5 m steps (trap speeds 5.5–11.4 m/s), 3 runs each. |
| F17: 50% grade is 26.5° | tan⁻¹ 0.5 = **26.565°** | The USGS page truncates; the lesson says so and uses 26.6° (worked example). |

**Numbers the spec adds** (Tabletop 4's design, the ramp, the inrun and the trap model are Unit 2's, `lesson-specifications/approved/physics/ski-physics-u2-kinematics.md`):

| Number | Value | Why |
|---|---|---|
| Profiler angle passes on the landing | 26.7, 27.5, 27.1, 26.9, 27.3° | A worked example with different numbers from the ramp's guided items. |
| Field-book notes | deck 16 ft 5 in; landing run 22 ft 6 in; tape-and-level lip 0.93 m, run 2.85 m | Measured = design + a centimetre or so. |
| Start-pole gate times | the A5 table, and a pole-push run of 0.1262 s | Simulated from Unit 2's model (A6) with up to 1.5% scatter, each pole's set including Unit 2's own reading; the other two runs per pole and the pole-push run are added here. |
| Tabletop 4's snow | 1.2 × 10² m³ (fictional) | Same order as the research jump's 100 m³ (F13). |
| Plan scale | 1 : 50 | Classroom choice. |
| Single test runs | 0.1180 s, 0.0954 s, 0.1000 s | Trap times inside the model's range that no Unit 2 item uses. |

**Items checked by review rather than the script:** the written items, the wording of the choice items' wrong options as named misconceptions, and the 12 `p-ph-oep` field notes (to be written by the implementer from the A6 rule and checked by the reviewer: 4 of each kind, none reused from the bank).

### A10.1 The script and the uncertainty prototype

Saved as `park-survey-keys.mjs` and `uncertainty.mjs` in the scratch folder above (the implementer copies the keys script into `scripts/` as the seed of `test-park-survey.mjs`, and turns `uncertainty.mjs` into `learning-lab/lesson-kit/uncertainty.js` with its own `scripts/test-uncertainty.mjs`).

```js
// ===== park-survey-keys.mjs =====
// Answer keys for the Ski Physics Unit 1 spec (ski-physics-u1-measuring-the-mountain, "Park Survey").
// Run:  node park-survey-keys.mjs /Users/wcmalfeld/MathleteMTB/MathleteMTB-Site  [--md]
// Uses the kit: quantity.js (checkQuantity, windowOf), stats.js (mean, regression), scinot.js (parseSci, checkSci),
// kinematics.js (G), rotation.js (gradeAngle). The planned kit module uncertainty.js is prototyped in ./uncertainty.mjs,
// and the planned ft/in units and angle→grade helper are prototyped here (FT, IN, angleGrade).
const root = process.argv[2] || process.cwd();
const MD = process.argv.includes('--md');
const QT = await import(root + '/learning-lab/lesson-kit/quantity.js');
const ST = await import(root + '/learning-lab/lesson-kit/stats.js');
const SN = await import(root + '/learning-lab/lesson-kit/scinot.js');
const K = await import(root + '/learning-lab/lesson-kit/kinematics.js');
const R = await import(root + '/learning-lab/lesson-kit/rotation.js');
const U = await import('./uncertainty.mjs');

let pass = 0, fail = 0;
const ok = (name, cond, detail) => { cond ? pass++ : fail++; if (!cond) console.log('FAIL  ' + name + (detail !== undefined ? '  -> ' + JSON.stringify(detail) : '')); };
const RAD = Math.PI / 180, sind = d => Math.sin(d * RAD), cosd = d => Math.cos(d * RAD), tand = d => Math.tan(d * RAD), atand = x => Math.atan(x) / RAD, asind = x => Math.asin(x) / RAD;
const win = a => Math.abs(a) * 0.01;   // every key gets an explicit ±1% tolerance (no 0.01 floor; see A7)
const inWin = (x, a) => Math.abs(x - a) <= win(a) + 1e-12;
const sig3 = x => Number(x.toPrecision(3));
const r = (x, d = 3) => Number(x.toFixed(d));

// ---------- planned kit additions (prototypes) ----------
const IN = 0.0254, FT = 12 * IN, YD = 0.9144, MI = 1760 * YD;      // F18: 1 in = 25.4 mm exactly; 1 yd = 0.9144 m
const MPH = MI / 3600, KMH = 1 / 3.6;
const angleGrade = deg => 100 * tand(deg);                         // planned: rotation.js angleGrade (inverse of gradeAngle)
ok('ft = 0.3048 m', Math.abs(FT - 0.3048) < 1e-12); ok('mph factor = 0.44704 (kit)', Math.abs(MPH - QT.unitOf('mph').factor) < 1e-12);
ok('gradeAngle(angleGrade(18)) = 18', Math.abs(R.gradeAngle(angleGrade(18)) - 18) < 1e-12);

// ---------- the model: Tabletop 4 (fictional; U2 owns the design numbers) ----------
const D = { ramp: 18, deck: 5.0, land: 27, drop: 3.5, a: 2.5, gate: 1.00, poleStep: 5, rampLen: 3.0 /* U2 owns */, aRamp: 4.0 /* U2 */, trap: 1.00, short: 0.03, rho: 450, vol: 120 };
const M = {};
M.lipH = D.rampLen * sind(D.ramp); M.rampRun = D.rampLen * cosd(D.ramp);
M.landLen = D.drop / sind(D.land); M.landRun = D.drop / tand(D.land);
M.rampGrade = angleGrade(D.ramp); M.landGrade = angleGrade(D.land);
M.flatX = D.deck + M.landRun;  // where the landing meets the flat, from the lip
ok('landing meets flat at ~11.87 m from the lip (U2 brief)', Math.abs(M.flatX - 11.87) < 0.005, M.flatX);
const reads = x => x * (1 - D.short);                              // profiler reads 3% short (F6, A3)
M.read = { ramp: reads(D.rampLen), deck: reads(D.deck), land: reads(M.landLen) };
// tape field notes (ft-in), measured = design + small error
const ftin = (f, i) => (12 * f + i) * IN;
M.tape = { deck: ftin(16, 5), landRun: ftin(22, 6) };
ok('tape deck within 0.01 m of design', Math.abs(M.tape.deck - D.deck) < 0.01, M.tape.deck);
ok('tape landing run within 0.02 m of design', Math.abs(M.tape.landRun - M.landRun) < 0.02, [M.tape.landRun, M.landRun]);
// angle passes
const PASS = { ramp: [17.4, 18.6, 18.1, 17.8, 18.3], land: [26.7, 27.5, 27.1, 26.9, 27.3] };
M.rampM = U.measure(PASS.ramp); M.landM = U.measure(PASS.land);
// inrun model + simulated gate times (A4, A5, A6; U2's a = 2.5 m/s^2)
const POLES = [10, 15, 20, 25, 30];
const TIMES = { 10: [0.1830, 0.1851, 0.1812], 15: [0.1349, 0.1331, 0.1364], 20: [0.1129, 0.1118, 0.1107], 25: [0.0976, 0.0987, 0.0966], 30: [0.0868, 0.0877, 0.0886] };
// Unit 2's two-stage model: foot v² = 2aL; ramp −4.0 m/s² over 3.0 m (lip v² = 5L − 24); the trap averages its last 1.00 m
const vLip = d => Math.sqrt(2 * D.a * d - 2 * D.aRamp * D.rampLen);
const trapTime = d => (Math.sqrt(vLip(d) ** 2 + 2 * D.aRamp * D.trap) - vLip(d)) / D.aRamp;
const vModel = d => D.trap / trapTime(d);
const U2TRAP = { 10: 0.1830, 15: 0.1349, 20: 0.1118, 25: 0.0976, 30: 0.0877 };
for (const d of POLES) ok(`trap model at ${d} m matches Unit 2's reading ${U2TRAP[d]} s`, Math.abs(trapTime(d) - U2TRAP[d]) < 0.00006, trapTime(d));
for (const d of POLES) ok(`Unit 2's reading is one of the ${d} m runs`, TIMES[d].includes(U2TRAP[d]));
ok('lip: 3.0 sin 18° = 0.927 m (Unit 2)', Math.abs(D.rampLen * sind(D.ramp) - 0.927) < 0.0005);
const runs = POLES.map(d => { const v = TIMES[d].map(t => D.gate / t), m = ST.mean(v); return { d, t: TIMES[d], v, mean: m, sq: m * m, half: U.halfRange(v), model: vModel(d) }; });
for (const x of runs) for (const t of x.t) ok(`gate time ${t} at ${x.d} m within 3% of model`, Math.abs(D.gate / t - x.model) / x.model < 0.03, [D.gate / t, x.model]);
const fit = ST.regression(runs.map(x => x.d), runs.map(x => x.sq));
const fitAll = ST.regression(runs.flatMap(x => x.t.map(() => x.d)), runs.flatMap(x => x.v.map(v => v * v)));
const curve = ST.regression(runs.map(x => x.d), runs.map(x => x.mean));
ok('slope of mean v^2 vs d within 3% of 2a = 5.0', Math.abs(fit.slope - 5) / 5 < 0.03, fit.slope);
ok('intercept between −24 (lip) and −16 (trap entry): the ramp’s slowing', fit.intercept < -16 && fit.intercept > -24, fit.intercept);
ok('model trap average² is within 0.5 m²/s² of 5L − 20 for every pole', POLES.every(d => Math.abs(vModel(d) ** 2 - (5 * d - 20)) < 0.5), POLES.map(d => vModel(d) ** 2 - 5 * d));
ok('v^2 vs d is straighter than v vs d (r closer to 1)', fit.r > curve.r, [fit.r, curve.r]);
const resV = ST.residuals(curve, runs.map(x => x.d), runs.map(x => x.mean));
ok('v vs d residuals bow (ends one side, middle the other)', Math.sign(resV[0]) === Math.sign(resV[4]) && Math.sign(resV[2]) !== Math.sign(resV[0]), resV);
const fitPts = { x1: 10, x2: 30 }; fitPts.y1 = r(ST.predict(fit, 10), 1); fitPts.y2 = r(ST.predict(fit, 30), 1);
fitPts.slope = (fitPts.y2 - fitPts.y1) / (fitPts.x2 - fitPts.x1);
ok('slope from the two shown points is inside the exact slope window', inWin(fitPts.slope, fit.slope), [fitPts.slope, fit.slope]);
// the excluded run
const POLED = 0.1262; ok('the pole-push run reads faster than every 15 m run', D.gate / POLED > Math.max(...runs[1].v));

// ---------- question bank ----------
const BANK = []; const add = o => (BANK.push(o), o);
const T = (value, code, fb) => ({ value, code, fb });
// ============ Lesson 1: What Physics Is ============
const ch = (id, skill, level, prompt, options, hints, solution, extra = {}) => add({ id, L: 1, skill, level, type: 'choice', prompt, options, hints, solution, ...extra });
const mu = (id, L, skill, level, prompt, options, hints, solution) => add({ id, L, skill, level, type: 'multi', prompt, options, hints, solution });
const O = (text, right, code, fb) => ({ text, right: !!right, code, fb });
ch('ph-what', 'what-physics-studies', 'Foundation', 'Marlo lists four questions the crew might ask about Tabletop 4. Which one is a physics question?',
  [O('How fast is the test skier moving as they pass the lip, and why that fast?', 1), O('Which crew member is best at spins?', 0, 'not-physics', 'That’s about people’s skill, not matter, energy, motion or forces.'), O('What colour should the marker poles be?', 0, 'not-physics', 'A choice of colour isn’t a question about how nature behaves.'), O('How many people rode the park last season?', 0, 'not-physics', 'That’s a count of visitors, not a physical question.')],
  ['Physics studies matter, energy, motion and the forces between things.', 'Which question is about how something moves?', 'Speed, and what causes it, is motion.'], 'Physics asks how and why matter moves and interacts: the skier’s speed at the lip is motion, and “why” asks for its cause.');
mu('ph-phen', 1, 'phenomena', 'Foundation', 'Tick every physical phenomenon in the crew’s first test run.',
  [O('The snow on the deck squashes under the skis.', 1, null, 'Matter changing shape under a force: a phenomenon.'), O('The skier speeds up down the inrun.', 1, null, 'Motion changing: a phenomenon.'), O('The skier’s path curves downward in the air.', 1, null, 'Gravity bending a path: a phenomenon.'), O('The skier’s body blocks the photo-gate’s beam of light.', 1, null, 'Light being blocked: a phenomenon.'), O('Tabletop 4 is marked “medium” on the park map.', 0, 'label-not-phenomenon', 'A map label is a name people chose, not something nature does.')],
  ['A phenomenon is something that happens in nature that you can observe.', 'Look for things moving, changing shape, or light and heat doing something.', 'Only one is a label people chose.'], 'Four are things happening to matter, motion or light; the map label is a human choice.');
ch('ph-mem', 'matter-energy', 'Foundation', 'Classify this into one of the four big ideas: “Gravity pulls the skier down while the snow pushes up on the skis.”',
  [O('Interactions', 1), O('Matter', 0, 'category-mixup', 'Matter is what things are made of. This sentence is about two pushes and pulls between objects.'), O('Energy', 0, 'category-mixup', 'Energy is the ability to make change. This sentence names forces between objects.'), O('Motion', 0, 'category-mixup', 'Nothing in the sentence says how anything moves; it names pushes and pulls.')],
  ['The four ideas: matter, energy, motion, interactions.', 'A pull and a push are forces between two objects.', 'Forces between objects are interactions.'], 'Gravity (Earth pulling the skier) and the snow’s push are both interactions: forces between two objects.');
ch('ph-obs', 'observation-explanation', 'Foundation', '“The profiler read the deck as 4.85 m; the tape read 5.00 m.” Is this an observation, an explanation or a prediction?',
  [O('An observation', 1), O('An explanation', 0, 'oep-mixup', 'An explanation says why. This only says what the two instruments read.'), O('A prediction', 0, 'oep-mixup', 'A prediction says what will happen. These readings have already happened.')],
  ['Ask: is it what was seen, why it happened, or what will happen?', 'Both numbers were read off instruments.', 'Readings are observations.'], 'Two readings, recorded as they happened: an observation.');
ch('ph-expl', 'observation-explanation', 'Application', '“Snow stuck to the wheel and made it fatter, so it turned fewer times over the same ground and the profiler counted too little distance.” Observation, explanation or prediction?',
  [O('An explanation', 1), O('An observation', 0, 'oep-mixup', 'It uses “so”: it gives a reason, not just a reading.'), O('A prediction', 0, 'oep-mixup', 'It’s about what already happened, and why.')],
  ['Look for a “because” or a “so”.', 'Is it giving a cause?', 'A cause is an explanation.'], 'It gives a cause for the short reading: an explanation. (The crew’s, to be tested.)');
ch('ph-pred', 'observation-explanation', 'Application', '“If the profiler reads 3% short everywhere, the landing slope it read as 7.48 m will tape at about 7.7 m.” Observation, explanation or prediction?',
  [O('A prediction', 1), O('An observation', 0, 'oep-mixup', 'Nobody has taped the landing yet: it says what a tape *will* show.'), O('An explanation', 0, 'oep-mixup', 'It doesn’t give a cause; it says what to expect.')],
  ['Is it about something that has happened yet?', '“Will tape at” looks ahead.', 'Looking ahead, testably, is a prediction.'], 'It says what a future measurement will show, so it can be tested: a prediction.');
ch('ph-model', 'models-and-laws', 'Application', 'Tabletop 4’s plan draws the jump as five straight lines. The real snow curves between them. What is the plan?',
  [O('A model: a simplified picture good enough to calculate with', 1), O('An observation of the jump', 0, 'model-is-data', 'The plan was drawn before the survey; it isn’t a reading.'), O('A law of physics', 0, 'model-is-law', 'A law describes how nature always behaves; this describes one jump, simply.'), O('A mistake, so it can’t be used', 0, 'model-useless', 'Every model leaves things out. It’s useful if it’s close enough for the question.')],
  ['Is it a reading, a rule of nature, or a simplified picture?', 'Straight lines are simpler than the real snow.', 'A simplified picture used to calculate is a model.'], 'A model leaves detail out on purpose so we can calculate. The research team’s measured jump differed from its design by up to 0.2 m (F14), and they judged it close enough.');
ch('ph-law', 'models-and-laws', 'Challenge', 'Which of these is a law?',
  [O('Energy is never created or destroyed, only changed from one form to another.', 1), O('On pass 2 the profiler read 18.6° on the ramp.', 0, 'law-observation-mixup', 'That’s one reading: an observation.'), O('Tabletop 4 is drawn as five straight lines.', 0, 'model-is-law', 'That’s a model of one jump.'), O('Matter is made of tiny particles always moving, which explains why snow can melt and settle.', 0, 'law-theory-mixup', 'That explains *why*, across many things: it’s a theory. A law says *what* always happens.')],
  ['A law says what always happens, often as an equation.', 'A theory explains why, and ties many observations together.', 'Which one states a rule that always holds?'], 'Conservation of energy states what always happens: a law. The particle statement explains why: a theory.');
mu('ph-system', 1, 'systems', 'Application', 'Take the skier, their skis and their boots as the system. Tick every interaction from *outside* the system.',
  [O('Earth’s gravity pulling the skier down', 1, null, 'Earth isn’t in the system.'), O('The snow pushing up on the skis', 1, null, 'The snow is outside the system.'), O('The air pushing back on the skier', 1, null, 'The air is outside the system.'), O('The boots pushing on the skis', 0, 'internal-as-external', 'Boots and skis are both inside the system: that push is internal.'), O('The skier’s legs pushing on the boots', 0, 'internal-as-external', 'Legs and boots are both inside the system.')],
  ['Draw a line around skier, skis and boots.', 'An outside interaction comes from something across the line.', 'Earth, snow and air are outside.'], 'Gravity, the snow and the air act from outside; boots-on-skis and legs-on-boots are inside the system.');
ch('ph-equip', 'physics-of-the-bike', 'Foundation', 'A ski’s metal edge grips hard snow in a turn. Which physics does that depend on?',
  [O('Forces and friction between the edge and the snow', 1), O('Magnetism', 0, 'wrong-physics', 'The snow isn’t magnetic; the grip is a contact force.'), O('Optics (light)', 0, 'wrong-physics', 'Light doesn’t hold the ski.'), O('Nuclear physics', 0, 'wrong-physics', 'Nothing nuclear happens in a turn.')],
  ['What is the edge doing to the snow?', 'It’s pushing on it, and the snow pushes back.', 'Contact pushes are forces, including friction.'], 'The edge and the snow push on each other: forces and friction (mechanics).');
ch('ph-branch-light', 'branches', 'Foundation', 'Each photo-gate sends a beam of light that the skier blocks. Which branch of physics studies light?',
  [O('Electricity, magnetism and light', 1), O('Mechanics', 0, 'wrong-branch', 'Mechanics is motion and forces. Light is an electromagnetic wave.'), O('Thermal physics', 0, 'wrong-branch', 'Thermal physics is heat and temperature.'), O('Nuclear physics', 0, 'wrong-branch', 'Nuclear physics is the atom’s core.')],
  ['Light is a wave of electric and magnetic fields.', 'Which branch names light?', 'Electricity, magnetism and light.'], 'Light is studied with electricity and magnetism (the course’s Unit 11).');
ch('ph-branch-heat', 'branches', 'Application', 'On a warm afternoon the deck’s snow softens and settles. Which branch of physics does that belong to?',
  [O('Thermal physics', 1), O('Mechanics', 0, 'wrong-branch', 'Settling is motion, but the cause here is heat.'), O('Waves and sound', 0, 'wrong-branch', 'No vibration or wave is involved.'), O('Electricity, magnetism and light', 0, 'wrong-branch', 'Sunlight brings the energy, but softening snow is about heat and temperature.')],
  ['What changed in the afternoon?', 'The temperature.', 'Heat and temperature are thermal physics.'], 'Heat warming the snow: thermal physics (the course’s Unit 9).');
ch('ph-invest', 'investigation', 'Application', 'The crew wonders whether the profiler reads shorter on wet afternoon snow than on cold morning snow. They roll it along the same taped 5.00 m line on the deck, morning and afternoon. What is the independent variable?',
  [O('The snow: cold morning or wet afternoon', 1), O('The profiler’s reading', 0, 'iv-dv-swap', 'That’s what they measure: the dependent variable.'), O('The taped 5.00 m line', 0, 'controlled-as-iv', 'That stays the same: a controlled variable.'), O('The profiler they use', 0, 'controlled-as-iv', 'They use the same one both times: controlled.')],
  ['The independent variable is the one the crew changes on purpose.', 'What’s different between the two tests?', 'The time of day, so the snow.'], 'They change the snow (morning vs afternoon), measure the reading, and keep the line and the profiler the same.');
add({ id: 'ph-write', L: 1, skill: 'observation-explanation', level: 'Application', type: 'written', prompt: 'Marlo asks for the survey log’s first entry. Write one observation, one explanation and one prediction about the profiler and the tape. Then reflect: what is one thing on a ski hill you’ve wondered about that physics could explain?', sample: 'Observation: the profiler read 4.85 m where the tape read 5.00 m. Explanation: snow on the wheel made it fatter, so it turned fewer times and under-counted. Prediction: if we clean the wheel, its reading will match the tape more closely.', hints: ['Observation: a reading.', 'Explanation: a “because”.', 'Prediction: something you could test next.'], solution: 'Rubric: an actual reading; a cause; a testable statement about the future.' });
// knowledge check L1
ch('kc-ph-1', 'observation-explanation', 'Foundation', '“The gate time for the skier from the 20 m pole was 0.1118 s.” Observation, explanation or prediction?', [O('An observation', 1), O('An explanation', 0, 'oep-mixup', 'It gives no reason.'), O('A prediction', 0, 'oep-mixup', 'It already happened.')], ['Was it read off an instrument?', 'It was.', 'Observation.'], 'A reading: an observation.');
ch('kc-ph-2', 'observation-explanation', 'Application', '“A run from the 25 m pole will record a shorter gate time than one from the 20 m pole.” Observation, explanation or prediction?', [O('A prediction', 1), O('An observation', 0, 'oep-mixup', '“Will record” is about the future.'), O('An explanation', 0, 'oep-mixup', 'It gives no cause.')], ['Past, cause or future?', '“Will”.', 'Prediction.'], 'It says what a future run will show, so it can be tested: a prediction.');
ch('kc-ph-3', 'systems', 'Application', 'The system is the skier, skis and boots. The skier’s legs push on the boots. Is that interaction inside or outside the system?', [O('Inside', 1), O('Outside', 0, 'internal-as-external', 'Legs and boots are both in the system.')], ['Where are the legs?', 'Where are the boots?', 'Both inside.'], 'Both objects are in the system: an internal interaction.');
ch('kc-ph-4', 'branches', 'Foundation', 'A ski chatters (vibrates fast) on hard snow. Which branch of physics studies vibrations?', [O('Waves and oscillations', 1), O('Thermal physics', 0, 'wrong-branch', 'That’s heat.'), O('Optics', 0, 'wrong-branch', 'That’s light.'), O('Nuclear physics', 0, 'wrong-branch', 'That’s the atom’s core.')], ['Chatter is a back-and-forth motion.', 'Repeating motion is an oscillation.', 'Waves and oscillations.'], 'A vibration is an oscillation (the course’s Unit 10).');

// ============ Lesson 2: Measurement and Uncertainty ============
const qty = (id, L, skill, level, prompt, answer, unit, traps, hints, solution, extra = {}) => add({ id, L, skill, level, type: 'quantity', prompt, answer, unit, traps, hints, solution, ...extra });
const num = (id, L, skill, level, prompt, answer, unit, traps, hints, solution, extra = {}) => add({ id, L, skill, level, type: 'number', prompt, answer, unit, traps, hints, solution, ...extra });
const sci = (id, L, skill, level, prompt, answer, traps, hints, solution, extra = {}) => add({ id, L, skill, level, type: 'sci', prompt, answer, traps, hints, solution, ...extra });
const unc = (id, L, skill, level, prompt, answer, abs, unit, traps, hints, solution, extra = {}) => add({ id, L, skill, level, type: 'uncertain', prompt, answer, abs, unit, traps, hints, solution, ...extra });
const ch2 = (id, L, skill, level, prompt, options, hints, solution) => add({ id, L, skill, level, type: 'choice', prompt, options, hints, solution });

ch2('ms-si', 2, 'si-units', 'Foundation', 'The field book records the deck in feet and inches, as the jump-measuring standard does (F2). Which unit should the physics use?',
  [O('The metre (m), the SI unit of length', 1), O('The foot (ft)', 0, 'not-si', 'Feet are fine for the field book, but SI uses metres.'), O('The kilometre per hour (km/h)', 0, 'wrong-kind', 'That’s a speed, not a length.'), O('The degree (°)', 0, 'wrong-kind', 'That’s an angle.')],
  ['SI has one base unit for each kind of quantity.', 'The deck is a length.', 'SI length: the metre.'], 'Length in SI is the metre; we convert the field book’s feet and inches to metres.');
qty('ms-ft', 2, 'unit-conversions', 'Foundation', 'The field book says the deck is 16 ft 5 in long by tape. Convert to metres (1 in = 2.54 cm exactly, F18; 1 ft = 12 in).',
  M.tape.deck, 'm', [T(16 * FT, 'forgot-inches', 'You converted the 16 ft but left out the 5 in: 16 ft 5 in is 197 in.'), T(197 / IN, 'divided-factor', 'Inches to metres: multiply by 0.0254, don’t divide.'), T(197 * 2.54, 'cm-as-m', 'That’s centimetres. Divide by 100 for metres.')],
  ['Turn it all into inches first.', '16 × 12 + 5 = 197 in.', '197 × 0.0254 m.'], '16 ft 5 in = 197 in; 197 × 0.0254 = 5.0038 ≈ 5.00 m. It agrees with the plan’s 5.0 m deck.');
qty('ms-m-ft', 2, 'unit-conversions', 'Application', 'The plan says the landing drops 3.5 m. Write it in feet for the field book (1 ft = 0.3048 m).',
  D.drop / FT, 'ft', [T(D.drop * FT, 'wrong-direction', 'Metres to feet: divide by 0.3048. Multiplying makes it smaller, but a foot is shorter than a metre, so there are more feet.')],
  ['Is a foot longer or shorter than a metre?', 'Shorter, so the number of feet is bigger.', '3.5 ÷ 0.3048.'], '3.5 ÷ 0.3048 = 11.48 ≈ 11.5 ft (about 11 ft 6 in).');
qty('ms-speed', 2, 'unit-conversions', 'Foundation', 'A test run breaks the two beams, 1.00 m apart, 0.1180 s apart. The trap reads the average speed over that metre (A4). Speed in m/s?',
  D.gate / 0.118, 'm/s', [T(0.118, 'inverted-rate', 'That’s time ÷ distance. Speed is distance ÷ time.')],
  ['Speed = distance ÷ time.', '1.00 m ÷ 0.1180 s.', 'Give three significant figures.'], '1.00 ÷ 0.1180 = 8.47 m/s.', { units: true });
qty('ms-kmh', 2, 'unit-conversions', 'Application', 'Write that 8.47 m/s in km/h.', 8.47 * 3.6, 'km/h', [T(8.47 / 3.6, 'kmh-divided', 'From m/s to km/h you multiply by 3.6: an hour has 3600 s and a km 1000 m.')],
  ['1 m/s = 3.6 km/h.', 'Multiply or divide?', '8.47 × 3.6.'], '8.47 × 3.6 = 30.5 km/h.', { shown: 8.47, exact: (D.gate / 0.118) * 3.6 });
qty('ms-mph', 2, 'unit-conversions', 'Application', 'And in mph? (1 yd = 0.9144 m exactly, F18, and 1 mile = 1760 yd, so 1 mph = 0.44704 m/s.)', 8.47 / MPH, 'mph', [T(8.47 * MPH, 'mph-wrong-way', 'A mph is less than a m/s, so the number of mph is bigger: divide by 0.44704.')],
  ['1 mph = 0.44704 m/s.', 'Divide the m/s by 0.44704.', '8.47 ÷ 0.44704.'], '8.47 ÷ 0.44704 = 18.9 mph.', { shown: 8.47, exact: (D.gate / 0.118) / MPH });
sci('ms-sci', 2, 'scientific-notation', 'Foundation', 'Surveyors who measured a ski-jumping hill combined about 2.15 billion points (F16). Write 2,150,000,000 in scientific notation.',
  '2.15e9', [T('2.15e6', 'billion-million', 'A billion is 10⁹; a million is 10⁶.')], ['Move the point until one digit is in front.', 'Count the places moved: 9.', '2.15 × 10⁹.'], '2,150,000,000 = 2.15 × 10⁹.');
sci('ms-sci-small', 2, 'scientific-notation', 'Application', 'Their laser scanner resolved about 3 mm at 10 m (F16). Write 3 mm in metres, in scientific notation.',
  '3e-3', [T('3e3', 'exp-sign', 'Smaller than 1 m means a negative power of ten.')], ['1 mm = 0.001 m.', '0.003 m.', '3 × 10⁻³ m.'], '3 mm = 0.003 m = 3 × 10⁻³ m.');
sci('ms-sci-mass', 2, 'scientific-notation', 'Challenge', 'The crew estimates Tabletop 4 holds about 1.2 × 10² m³ of snow (fictional), at a classroom density of 450 kg/m³ (inside the 330–660 kg/m³ range reported for groomed pistes, F19). Mass in kg, in scientific notation?',
  '5.4e4', [T('5.4e3', 'decimal-count', 'Count the powers: 1.2 × 10² × 4.5 × 10² = 5.4 × 10⁴.'), T(String(120 / 450), 'divided', 'Mass = density × volume: multiply.')],
  ['Mass = density × volume.', '(1.2 × 10²) × (4.5 × 10²).', 'Multiply the fronts, add the powers.'], '1.2 × 4.5 = 5.4 and 10² × 10² = 10⁴: 5.4 × 10⁴ kg.');
num('ms-sigfig', 2, 'significant-figures', 'Foundation', 'The gates are 1.00 m apart. How many significant figures does 1.00 have?', 3, '', [T(1, 'trailing-zeros', 'Zeros after the decimal point at the end are significant: they say the gap was measured to the centimetre.')],
  ['Leading zeros don’t count; trailing zeros after a point do.', '1, 0, 0.', 'Three.'], '1.00 has 3 significant figures: it’s known to the nearest centimetre.', { tolerance: 0 });
ch2('ms-sigfig-report', 2, 'significant-figures', 'Application', '1.00 m ÷ 0.0954 s shows 10.48218029 on the calculator. With nothing else known about the uncertainty, which is the honest report?',
  [O('10.5 m/s', 1), O('10.48218029 m/s', 0, 'too-many-figures', 'Each input has only 3 significant figures, so the speed can’t have 10.'), O('10.48 m/s', 0, 'too-many-figures', 'Four figures is one more than either input supports.'), O('10 m/s', 0, 'too-few-figures', 'Two figures throws away one both measurements support.')],
  ['A quotient keeps the fewest significant figures of its inputs.', '1.00 has 3; 0.0954 has 3.', 'Three significant figures.'], 'Both inputs have 3 significant figures, so the speed gets 3: 10.5 m/s. (When the uncertainty is known, it decides the decimal place instead: see ms-gate-v.)');
ch2('ms-acc', 2, 'accuracy-precision', 'Foundation', 'The profiler’s distances repeat almost exactly pass after pass, but all read about 3% short of the tape (F6). Its distances are…',
  [O('Precise but not accurate', 1), O('Accurate and precise', 0, 'precise-means-accurate', 'Repeating well doesn’t make them right: they’re all 3% short.'), O('Accurate but not precise', 0, 'accuracy-precision-swap', 'Swapped: they agree with each other (precise) but miss the true value (not accurate).'), O('Neither', 0, 'accuracy-precision-swap', 'They agree closely with each other: that’s precision.')],
  ['Precision: do the readings agree with each other?', 'Accuracy: are they close to the true value?', 'Close together, but all short.'], 'Readings that agree closely are precise; readings that miss the truth by the same amount are not accurate. A systematic error.');
ch2('ms-acc2', 2, 'accuracy-precision', 'Application', 'Say the ramp really is 18.0°. The five angle passes scatter from 17.4° to 18.6°, centred near 18°. The angles are…',
  [O('Accurate on average, but not very precise', 1), O('Precise but not accurate', 0, 'accuracy-precision-swap', 'Swapped: they scatter (not precise) but their mean is right (accurate).'), O('Accurate and precise', 0, 'precise-means-accurate', 'A 1.2° spread isn’t precise.'), O('Neither', 0, 'scatter-means-wrong', 'Their average lands on the true value, so they’re accurate.')],
  ['Where is their average?', 'How far apart are they?', 'Average right, spread wide.'], 'Random scatter (F7) hurts precision; the mean still sits on the true value, so the set is accurate.');
qty('ms-mean', 2, 'uncertainty', 'Foundation', 'The five profiler passes on the takeoff ramp read 17.4°, 18.6°, 18.1°, 17.8° and 18.3°. Their mean?',
  M.rampM.mean, 'deg', [T(ST.sum(PASS.ramp), 'no-divide', 'Divide the total by the number of passes, 5.')],
  ['Add the five.', 'The total is 90.2°.', 'Divide by 5.'], '90.2 ÷ 5 = 18.04°.');
unc('ms-unc', 2, 'uncertainty', 'Application', 'Report the ramp angle as mean ± half the range, with the uncertainty to one significant figure and the mean rounded to the same place.',
  18.0, 0.6, 'deg', [{ abs: 1.2, code: 'full-range', fb: 'That’s the whole range. The uncertainty is half of it.' }, { abs: 0.3, code: 'quarter-range', fb: 'Half of the range (18.6 − 17.4 = 1.2) is 0.6.' }],
  ['Range = largest − smallest.', '18.6 − 17.4 = 1.2°; half is 0.6°.', 'Round 18.04 to the tenths: 18.0.'], 'Range 1.2°, half-range 0.6°: 18.0 ± 0.6°.');
num('ms-pct', 2, 'uncertainty', 'Application', 'What is the percent uncertainty of 18.0 ± 0.6°?', U.pct(18.0, 0.6), '%', [T(0.6 / 18, 'fraction-not-percent', 'Multiply the fraction by 100 for a percent.'), T(18 / 0.6, 'inverted', 'Uncertainty ÷ value, not value ÷ uncertainty.')],
  ['Percent uncertainty = uncertainty ÷ value × 100.', '0.6 ÷ 18.0.', '× 100.'], '0.6 ÷ 18.0 × 100 = 3.3%.');
num('ms-gate-pct', 2, 'uncertainty', 'Application', 'The trap reads its times to 0.0001 s, so ±0.0001 s (A5). The 30 m pole run read 0.0877 s. What is the percent uncertainty of that time?', U.pct(0.0877, 0.0001), '%', [T(0.01, 'percent-of-one', 'Compare 0.0001 s with this time, 0.0877 s, not with 1 s.'), T(877, 'inverted', 'Uncertainty ÷ value, not value ÷ uncertainty.')],
  ['Uncertainty ÷ value × 100.', '0.0001 ÷ 0.0877.', '× 100.'], '0.0001 ÷ 0.0877 × 100 = 0.114%.');
num('ms-prop', 2, 'uncertainty', 'Challenge', 'The gate spacing is 1.00 ± 0.005 m (half a centimetre). For a quotient, percent uncertainties add. What is the speed’s percent uncertainty for the 0.0877 ± 0.0001 s run?', U.quotient({ value: 1, abs: 0.005 }, { value: 0.0877, abs: 0.0001 }).pct, '%', [T(0.5 - U.pct(0.0877, 0.0001), 'subtracted-percents', 'For d ÷ t, the percents add, even though you divide.'), T(U.pct(0.0877, 0.0001), 'one-source', 'Add the spacing’s 0.5% too.')],
  ['Spacing: 0.005 ÷ 1.00 = 0.5%.', 'Time: 0.114%.', 'Add them.'], '0.5% + 0.114% = 0.614%. The spacing, not the timer, is the bigger source.');
unc('ms-gate-v', 2, 'uncertainty', 'Challenge', 'Report that run’s speed, 1.00 ± 0.005 m in 0.0877 ± 0.0001 s, as value ± uncertainty (the 0.614% from the last question; uncertainty to one significant figure).',
  U.reported(D.gate / 0.0877, U.quotient({ value: 1, abs: 0.005 }, { value: 0.0877, abs: 0.0001 }).abs).value, U.reported(D.gate / 0.0877, U.quotient({ value: 1, abs: 0.005 }, { value: 0.0877, abs: 0.0001 }).abs).abs, 'm/s', [{ abs: 0.0001, code: 'abs-copied', fb: 'The time’s ±0.0001 s can’t be copied onto a speed: carry the percent across (0.614%).' }, { abs: 0.01, code: 'one-source', fb: 'That’s the timing alone (0.114%). Use both: 0.614%.' }],
  ['A quotient carries the combined percent uncertainty.', '0.614% of 11.40 m/s.', 'About 0.07 m/s.'], '11.403 m/s × 0.614% = 0.070 → 11.40 ± 0.07 m/s. The known uncertainty, not the significant-figure rule, sets the decimal place.');
add({ id: 'ms-write', L: 2, skill: 'accuracy-precision', level: 'Application', type: 'written', prompt: 'Marlo asks: “The profiler and the tape disagree on every length. Which do we trust, and what do we do with the profiler’s numbers?” Answer with the words accuracy, precision and systematic error. Then reflect: where have you seen two measuring tools disagree?', sample: 'The profiler is precise (its passes agree) but not accurate: it reads about 3% short every time, a systematic error, because snow sticks to the wheel. The tape checks it. Since the error is steady, we can correct every profiler length by dividing by 0.97, as the research team did (F6).', hints: ['Which is precise?', 'Which is accurate?', 'Can a steady error be corrected?'], solution: 'Rubric: profiler precise not accurate; the error is systematic; the tape is the check; correct by the 3%.' });
qty('kc-ms-1', 2, 'unit-conversions', 'Foundation', 'A marker pole is 5 ft 10 in tall. In metres?', ftin(5, 10), 'm', [T(5 * FT, 'forgot-inches', 'Include the 10 in: 70 in in all.')], ['Total inches.', '70 in.', '× 0.0254.'], '70 × 0.0254 = 1.778 ≈ 1.78 m.');
qty('kc-ms-2', 2, 'uncertainty', 'Application', 'Three trap times: 0.1352 s, 0.1346 s, 0.1358 s. Half the range, in milliseconds?', 1000 * U.halfRange([0.1352, 0.1346, 0.1358]), 'ms', [T(1.2, 'full-range', 'Half of the 1.2 ms range.')], ['Range = 0.1358 − 0.1346 = 0.0012 s.', '0.0012 s = 1.2 ms.', 'Half of it.'], '1.2 ms ÷ 2 = 0.6 ms (0.0006 s).');
sci('kc-ms-3', 2, 'scientific-notation', 'Foundation', 'Write the trap timer’s 0.0001 s step in scientific notation.', '1e-4', [T('1e4', 'exp-sign', 'Less than 1: negative power.')], ['0.0001 = 1 ÷ 10 000.', '10 000 = 10⁴.', '1 × 10⁻⁴.'], '0.0001 s = 1 × 10⁻⁴ s.');
num('kc-ms-4', 2, 'uncertainty', 'Application', 'The tape reads 5.00 ± 0.02 m. Percent uncertainty?', U.pct(5, 0.02), '%', [T(0.004, 'fraction-not-percent', '× 100.')], ['0.02 ÷ 5.00.', '0.004.', '× 100.'], '0.4%.');

// ============ Lesson 3: The Physicist's Toolkit ============
ch2('tk-rearr', 3, 'rearrange-equations', 'Foundation', 'Rearrange v = d/t to find the time t.',
  [O('t = d/v', 1), O('t = v/d', 0, 'rearrange-inverted', 'Check units: (m/s) ÷ m is 1/s, not s.'), O('t = d·v', 0, 'rearrange-multiplied', 'Check units: m × m/s isn’t a time.'), O('t = d − v', 0, 'rearrange-subtracted', 'You can’t subtract a speed from a distance.')],
  ['Multiply both sides by t.', 'v·t = d.', 'Divide both sides by v.'], 'v = d/t → v·t = d → t = d/v. Check: m ÷ (m/s) = s.');
qty('tk-time', 3, 'rearrange-equations', 'Foundation', 'A run passes the 1.00 m trap at 12.5 m/s. What time does the trap record? (Seconds or milliseconds.)', 1000 * D.gate / 12.5, 'ms', [T(12500, 'rearrange-multiplied', 'd × v isn’t a time. t = d ÷ v.')],
  ['t = d/v.', '1.00 ÷ 12.5.', 'Three significant figures.'], '1.00 ÷ 12.5 = 0.0800 s (80.0 ms).');
qty('tk-height', 3, 'trig-ratios', 'Foundation', 'The corrected ramp is 3.00 m along its surface at 18.0°. How high is the lip above the ramp’s foot?', M.lipH, 'm',
  [T(M.rampRun, 'sin-cos-swap', 'That’s the run (cos). The height is opposite the angle: sin.'), T(D.rampLen * tand(D.ramp), 'tan-for-sin', 'tan is opposite ÷ adjacent; you have the hypotenuse, so use sin.')],
  ['Draw the triangle: the 3.00 m is the hypotenuse.', 'The height is opposite the 18°.', 'h = 3.00 sin 18.0°.'], '3.00 × sin 18.0° = 0.927 m.');
qty('tk-run', 3, 'trig-ratios', 'Application', 'And the ramp’s run (horizontal length)?', M.rampRun, 'm', [T(M.lipH, 'sin-cos-swap', 'That’s the height. The run is next to the angle: cos.')],
  ['The run is next to the 18°.', 'cos.', '3.00 cos 18.0°.'], '3.00 × cos 18.0° = 2.85 m.');
qty('tk-pyth', 3, 'right-triangles', 'Application', 'Check with the tape and level: lip height 0.93 m, run 2.85 m. How long is the ramp surface?', Math.hypot(0.93, 2.85), 'm', [T(0.93 + 2.85, 'added-legs', 'The sides don’t add: use a² + b² = c².'), T(Math.sqrt(2.85 ** 2 - 0.93 ** 2), 'subtracted-squares', 'The ramp is the longest side: add the squares.')],
  ['The ramp is the hypotenuse.', 'c² = 0.93² + 2.85².', 'Square root.'], '√(0.93² + 2.85²) = √8.987 = 3.00 m. The tape agrees with the corrected profiler.');
qty('tk-angle', 3, 'trig-ratios', 'Application', 'From that rise (0.93 m) and run (2.85 m), what angle does the ramp make?', atand(0.93 / 2.85), 'deg', [T(asind(0.93 / 2.85), 'wrong-ratio', 'Rise ÷ run is tan, not sin.'), T(Math.atan(0.93 / 2.85), 'radians', 'Your calculator is in radians. Switch to degrees.')],
  ['Rise and run are opposite and adjacent.', 'tan θ = 0.93 ÷ 2.85.', 'θ = tan⁻¹(0.326).'], 'tan⁻¹(0.93 ÷ 2.85) = 18.1°.');
unc('tk-h-unc', 3, 'trig-ratios', 'Challenge', 'The angle is really 18.0 ± 0.6°. Find the lip height at 17.4° and at 18.6° (ramp 3.00 m), and report the height as value ± half the difference.', 0.93, Number(U.rangeOf((L, a) => L * sind(a), [{ value: 3, abs: 0 }, { value: 18, abs: 0.6 }]).abs.toPrecision(1)), 'm', [{ abs: 0.06, code: 'full-range', fb: 'Half of the difference between the two heights.' }],
  ['3.00 sin 17.4° and 3.00 sin 18.6°.', '0.897 m and 0.957 m.', 'Half the difference: 0.03 m.'], '3.00 sin 17.4° = 0.897 m; 3.00 sin 18.6° = 0.957 m; half the difference is 0.030 m: 0.93 ± 0.03 m.');
num('tk-grade', 3, 'trail-grade', 'Foundation', 'Grade is rise ÷ run × 100 (F17), which is 100 × tan(angle). The takeoff ramp is 18°. Its grade?', M.rampGrade, '%', [T(18 / 90 * 100, 'angle-over-90', 'Grade isn’t a fraction of 90°: it’s 100 × tan.'), T(100 * sind(18), 'grade-is-sine', 'Rise ÷ run is tan, not sin (rise ÷ slope length).'), T(18, 'grade-equals-angle', 'Degrees and percent aren’t the same: 100 × tan 18°.')],
  ['Grade = rise ÷ run × 100.', 'rise ÷ run = tan θ.', '100 × tan 18°.'], '100 × tan 18° = 32.5%.');
num('tk-grade-land', 3, 'trail-grade', 'Application', 'Tabletop 3, the park’s other tabletop, has a 30° landing. Its grade?', angleGrade(30), '%', [T(30 / 90 * 100, 'angle-over-90', '100 × tan, not ÷ 90.'), T(100 * sind(30), 'grade-is-sine', 'tan, not sin.'), T(30, 'grade-equals-angle', 'Degrees aren’t percent.')],
  ['100 × tan θ.', 'tan 30° ≈ 0.577.', '× 100.'], '100 × tan 30° = 57.7%. Steeper than 45° would pass 100%; 30° is well under it.');
qty('tk-grade-angle', 3, 'trail-grade', 'Application', 'The run-out below Tabletop 4 has an 8% grade. What angle is that?', R.gradeAngle(8), 'deg', [T(8 * 0.9, 'angle-over-90', 'An angle isn’t grade × 0.9: use tan⁻¹(grade ÷ 100).'), T(8, 'grade-equals-angle', 'Percent isn’t degrees.')],
  ['Grade ÷ 100 = tan θ.', 'tan θ = 0.08.', 'θ = tan⁻¹(0.08).'], 'tan⁻¹(0.08) = 4.57°.');
ch2('tk-dim', 3, 'dimensional-analysis', 'Foundation', 'With v in m/s and a in m/s², which expression gives a length?',
  [O('v²/(2a)', 1), O('v/(2a)', 0, 'dimension-check', '(m/s) ÷ (m/s²) = s: a time.'), O('2a/v²', 0, 'dimension-check', '(m/s²) ÷ (m²/s²) = 1/m.'), O('v·a', 0, 'dimension-check', '(m/s)(m/s²) = m²/s³.')],
  ['Work out the units of each.', 'v² is m²/s².', '(m²/s²) ÷ (m/s²) = m.'], 'v²/(2a): (m²/s²) ÷ (m/s²) = m. A length.');
qty('tk-density', 3, 'dimensional-analysis', 'Application', 'Convert the classroom snow density, 450 kg/m³, to g/cm³ (1 kg = 1000 g; 1 m = 100 cm, so 1 m³ = 10⁶ cm³).', 0.45, 'g/cm^3', [T(450 * 1000 / 100, 'cm-not-cubed', 'A cubic metre is 100³ = 10⁶ cm³, not 100.'), T(450 * 1000, 'forgot-volume', 'Convert the m³ too: divide by 10⁶.')],
  ['450 kg = 450 000 g.', '1 m³ = 1 000 000 cm³.', '450 000 ÷ 1 000 000.'], '450 000 g ÷ 10⁶ cm³ = 0.450 g/cm³.');
qty('tk-correct', 3, 'ratios-proportions', 'Application', 'The profiler (3% short, F6) read the inrun from the 20 m start pole to the trap as 19.40 m. Corrected distance?', 19.4 / 0.97, 'm', [T(19.4 * 0.97, 'corrected-wrong-way', 'The reading is already 3% short; correcting makes it longer.')],
  ['Reading = 0.97 × true.', 'True = reading ÷ 0.97.', '19.40 ÷ 0.97.'], '19.40 ÷ 0.97 = 20.0 m: the pole is where the plan put it.');
qty('tk-scale', 3, 'ratios-proportions', 'Foundation', 'Marlo’s plan is drawn at 1 : 50. From the foot of the takeoff to the bottom of the landing, the jump is 29.4 cm long on the plan (measured across, not along the snow). How far is that on the snow, in metres?', 29.4 * 50 / 100, 'm', [T(0.294 / 50, 'scale-wrong-way', 'The real jump is 50 times bigger than the drawing.'), T(29.4 * 50, 'cm-as-m', 'That’s 1470 cm. Convert to metres.')],
  ['1 cm on the plan is 50 cm on the snow.', '29.4 × 50 = 1470 cm.', '÷ 100.'], '29.4 × 50 = 1470 cm = 14.7 m (the plan’s 2.85 + 5.0 + 6.87 = 14.72 m).');
num('tk-inverse', 3, 'ratios-proportions', 'Challenge', 'Run B is 1.25 times as fast as Run A through the same 1.00 m trap. Run B’s time is how many times Run A’s?', 1 / 1.25, '', [T(1.25, 'direct-not-inverse', 'Faster means less time: time goes as 1 ÷ speed.')],
  ['t = d/v with d fixed.', 'Multiply v by 1.25.', 't is divided by 1.25.'], '1 ÷ 1.25 = 0.8: Run B takes 0.8 times as long.');
add({ id: 'tk-write', L: 3, skill: 'trig-ratios', level: 'Application', type: 'written', prompt: 'Explain to a new crew member how a length along the snow and an angle give the lip’s height, and why the angle’s ±0.6° matters more here than a ±0.02 m uncertainty in the length. Then reflect: where else do you see a right triangle on the mountain?', sample: 'The ramp surface is the hypotenuse; the height is opposite the angle, so h = L sin θ. A ±0.6° change moves the height by about ±0.03 m (3%); a ±0.02 m length changes it by only ±0.006 m (0.7%).', hints: ['Which side is which?', 'sin.', 'Compare the two percents.'], solution: 'Rubric: h = L sin θ; angle uncertainty ≈ 3% vs length ≈ 0.5%.' });
qty('kc-tk-1', 3, 'trig-ratios', 'Foundation', 'A 6.0 m straight slope at 25°. How far does it drop?', 6 * sind(25), 'm', [T(6 * cosd(25), 'sin-cos-swap', 'The drop is opposite the angle: sin.')], ['Draw it: the 6.0 m slope is the hypotenuse.', 'The drop is opposite the 25°: sin.', '6.0 sin 25°.'], '6.0 sin 25° = 2.54 m.');
num('kc-tk-2', 3, 'trail-grade', 'Foundation', 'A 12° slope. Grade?', angleGrade(12), '%', [T(100 * sind(12), 'grade-is-sine', 'tan, not sin.'), T(12 / 90 * 100, 'angle-over-90', '100 × tan.')], ['Grade = rise ÷ run × 100.', 'rise ÷ run = tan θ.', '100 × tan 12°.'], '100 × tan 12° = 21.3%.');
ch2('kc-tk-3', 3, 'rearrange-equations', 'Application', 'Rearrange v² = 2ad for d.', [O('d = v²/(2a)', 1), O('d = 2a/v²', 0, 'rearrange-inverted', 'Units: 1/m.'), O('d = v²·2a', 0, 'rearrange-multiplied', 'Divide by 2a.'), O('d = v/(2a)', 0, 'rearrange-dropped-square', 'Keep the square.')], ['d is multiplied by 2a.', 'Undo it: divide both sides by 2a.', 'Check: (m²/s²) ÷ (m/s²) = m.'], 'd = v²/(2a).');
qty('kc-tk-4', 3, 'ratios-proportions', 'Application', 'The profiler (3% short) read 24.25 m to the 25 m pole. Corrected?', 24.25 / 0.97, 'm', [T(24.25 * 0.97, 'corrected-wrong-way', 'Correcting a short reading makes it longer.')], ['The profiler reads 97% of the true length.', 'True = reading ÷ 0.97.', '24.25 ÷ 0.97.'], '24.25 ÷ 0.97 = 25.0 m.');

// ============ Lesson 4: Investigations and Data ============
const r15 = runs[1];
ch2('in-iv', 4, 'variables', 'Foundation', 'The crew tests whether a higher start changes the speed-trap reading. The skier starts from the 10, 15, 20, 25 and 30 m poles. Independent variable?',
  [O('The start pole (distance up the inrun)', 1), O('The gate speed', 0, 'iv-dv-swap', 'That’s measured: the dependent variable.'), O('The test skier', 0, 'controlled-as-iv', 'Kept the same: controlled.'), O('The gate spacing', 0, 'controlled-as-iv', 'Kept at 1.00 m: controlled.')],
  ['What does the crew choose on purpose?', 'Where the skier starts.', 'The start pole.'], 'The crew sets the start pole; that’s the independent variable (F9 mirrors this design).');
ch2('in-dv', 4, 'variables', 'Foundation', 'Dependent variable?', [O('The speed the trap reads', 1), O('The start pole', 0, 'iv-dv-swap', 'That’s what they change.'), O('The snow', 0, 'controlled-as-dv', 'They try to keep it the same.')],
  ['What do they measure?', 'The trap.', 'Speed.'], 'They measure the trap speed; it depends on the start pole.');
mu('in-ctrl', 4, 'variables', 'Application', 'Tick every controlled variable (kept the same on every run).',
  [O('The same test skier', 1, null, 'Controlled.'), O('No pop at the lip (as in F9) and no pole push at the start', 1, null, 'Controlled.'), O('The same skis', 1, null, 'Controlled.'), O('The gates 1.00 m apart', 1, null, 'Controlled.'), O('The start pole', 0, 'iv-as-controlled', 'That’s changed on purpose: independent.'), O('The gate time', 0, 'dv-as-controlled', 'That’s measured: dependent.')],
  ['Controlled: kept the same so it can’t cause a difference.', 'Two of the six change.', 'Start pole and gate time change.'], 'Skier, technique, skis and gate spacing stay the same; the start pole is changed and the gate time measured.');
ch2('in-keep', 4, 'repeated-trials', 'Application', `A fourth run from 15 m read ${POLED.toFixed(4)} s. The crew’s note says the skier pushed with their poles out of the start. What should the crew do with it?`,
  [O('Leave it out of the mean, and say why in the report', 1), O('Keep it: more runs are always better', 0, 'keep-broken-run', 'It broke a controlled variable, so it isn’t the same test.'), O('Average it in with the other three', 0, 'keep-broken-run', 'Averaging hides a run that tested something different.'), O('Change it to 0.1349 s so it fits', 0, 'change-data', 'Never change a reading. Leave it out and say why.')],
  ['Did the run follow the plan?', 'The pole push changed a controlled variable.', 'Leave it out, and record why.'], 'A run that broke a control tests something else. Leave it out of the mean and report it, honestly. (It’s faster than all three others, as a push would make it.)');
qty('in-mean', 4, 'repeated-trials', 'Foundation', `The three 15 m runs read ${r15.t.map(t => t.toFixed(4) + ' s').join(', ')} through the 1.00 m trap. Find each speed, then the mean speed.`, r15.mean, 'm/s', [T(Math.max(...r15.v), 'one-trial', 'Use all three runs, not the fastest.'), T(ST.sum(r15.v), 'no-divide', 'Divide the total by 3.')],
  ['Speed = 1.00 ÷ time for each.', `${r15.v.map(v => v.toFixed(2)).join(', ')} m/s.`, 'Add and divide by 3.'], `${r15.v.map(v => v.toFixed(2)).join(' + ')} = ${ST.sum(r15.v).toFixed(2)}; ÷ 3 = ${r(r15.mean, 2)} m/s.`);
add({ id: 'in-sq', L: 4, skill: 'graph-data', level: 'Application', type: 'quantity', prompt: `The graph will use speed squared. Square the 15 m mean speed, ${r(r15.mean, 2)} m/s.`, answer: r(r15.mean, 2) ** 2, unit: 'm^2/s^2', traps: [T(r(r15.mean, 2) * 2, 'doubled-not-squared', 'Squared means times itself, not times 2.')], hints: ['Squared means times itself.', 'Not times 2.', `${r(r15.mean, 2)} × ${r(r15.mean, 2)}.`], solution: `${r(r15.mean, 2)}² = ${sig3(r(r15.mean, 2) ** 2)} m²/s².`, shown: r(r15.mean, 2), exact: r15.sq });
qty('in-spread', 4, 'repeated-trials', 'Application', 'Half the range of the three 15 m speeds?', r15.half, 'm/s', [T(r15.half * 2, 'full-range', 'Half of the range.')], ['Fastest − slowest speed.', `${Math.max(...r15.v).toFixed(3)} − ${Math.min(...r15.v).toFixed(3)}.`, 'Half of it.'], `(${Math.max(...r15.v).toFixed(3)} − ${Math.min(...r15.v).toFixed(3)}) ÷ 2 = ${r(r15.half, 3)} m/s.`);
ch2('in-axes', 4, 'graph-data', 'Foundation', 'Unit 2’s model says the speed at the foot of the takeoff ramp is v² = 2aL = 5L, where L is the start distance. Which graph should be a straight line?',
  [O('Speed squared against start distance', 1), O('Speed against start distance', 0, 'line-for-curve', 'v grows like √L: that graph bends.'), O('Gate time against start distance', 0, 'line-for-curve', 'Time goes down more and more slowly: it bends.'), O('Start distance against gate time', 0, 'line-for-curve', 'That bends too.')],
  ['Which quantity changes in step with L in the model?', 'v² = 5L.', 'v² against L.'], 'v² = 5L is a straight line with y = v², x = L and slope 2a = 5 m/s². Anything that takes the same amount off every run (the next questions find one) shifts the line but keeps it straight.');
ch2('in-scale', 4, 'graph-data', 'Foundation', 'Which axes are set up best for the crew’s graph?',
  [O('Horizontal: start distance (m), 0 to 35 in steps of 5; vertical: speed² (m²/s²), −40 to 140 in steps of 20', 1), O('Horizontal: start distance, 0 to 35; vertical: speed², −40 to 140 (no units)', 0, 'no-axis-units', 'Every axis needs its unit.'), O('Horizontal: start distance (m), ticks 10, 15, 20, 25, 30 spaced evenly from 0; vertical: speed² (m²/s²), from 20 up', 0, 'uneven-scale', 'Starting at 0 then jumping to 10, 15… spaces the steps unevenly; and a v² axis from 20 hides the intercept.'), O('Vertical: start distance (m); horizontal: speed² (m²/s²)', 0, 'axes-swapped', 'The independent variable goes across, the dependent up.')],
  ['Units on both axes.', 'Even steps.', 'Independent across, and room for the intercept.'], 'Independent variable across, dependent up, both with units and even scales, reaching below 0 so the intercept can be read.');
qty('in-slope', 4, 'best-fit', 'Application', `The best-fit line through the five (start distance, mean speed²) points passes through (${fitPts.x1} m, ${fitPts.y1} m²/s²) and (${fitPts.x2} m, ${fitPts.y2} m²/s²). Its slope, with units?`, fitPts.slope, 'm/s^2', [T((fitPts.x2 - fitPts.x1) / (fitPts.y2 - fitPts.y1), 'rise-run-swap', 'Slope is rise ÷ run: change in v² over change in d.'), T(fitPts.y2 - fitPts.y1, 'forgot-run', `That’s the rise alone. Divide it by the run, ${fitPts.x2 - fitPts.x1} m.`)],
  ['Rise ÷ run.', `(${fitPts.y2} − ${fitPts.y1}) ÷ (${fitPts.x2} − ${fitPts.x1}).`, 'Units: (m²/s²) ÷ m = m/s².'], `(${fitPts.y2} − ${fitPts.y1}) ÷ ${fitPts.x2 - fitPts.x1} = ${r(fitPts.slope, 2)} m/s².`, { exact: fit.slope });
qty('in-accel', 4, 'best-fit', 'Challenge', 'In the model, the slope of v² against L is 2a. What inrun acceleration does the crew’s slope give?', fitPts.slope / 2, 'm/s^2', [T(fitPts.slope, 'forgot-two', 'The slope is 2a: halve it.')],
  ['Match v² = (2a)·L to y = slope·x + b.', 'slope = 2a.', 'a = slope ÷ 2.'], `${r(fitPts.slope, 2)} ÷ 2 = ${r(fitPts.slope / 2, 2)} m/s², close to the 2.5 m/s² the inrun model uses (Unit 2’s number).`);
ch2('in-intercept', 4, 'best-fit', 'Application', `The best-fit line’s intercept is ${String(r(fit.intercept, 0)).replace('-', '−')} m²/s². What does that negative intercept mean here?`,
  [O('The takeoff ramp slows the skier before the trap, taking about the same amount off v² on every run, so the whole line sits lower', 1), O('The skier was already moving backwards at the start pole', 0, 'intercept-misread', 'Every run starts from rest; the intercept is about what happens between the foot and the trap.'), O('The trap is broken', 0, 'intercept-misread', 'A trap error would scatter the points, not shift them all by the same amount.'), O('The slope is wrong', 0, 'intercept-misread', 'The slope and the intercept are separate readings: the slope is still 2a.')],
  ['The intercept is the line’s value at L = 0.', 'Without the ramp, v² = 5L would pass through 0.', 'What takes the same amount off every run?'], `The ramp slows the skier at 4.0 m/s² (Unit 2). By the trap’s middle it has taken about 2 × 4.0 × 2.5 = 20 m²/s² off v², and 24 m²/s² by the lip. So the line is v² ≈ 5L − 20 at the trap: the intercept is the ramp’s slowing.`);
num('in-power', 4, 'uncertainty', 'Challenge', 'A pole’s mean speed is 10.0 ± 0.1 m/s (1%). For a square, the percent uncertainty doubles. What is the percent uncertainty of v²?', U.powerOf({ value: 10, abs: 0.1 }, 2).pct, '%', [T(1, 'power-not-doubled', 'Squaring doubles the percent.'), T(0.01, 'squared-percent', 'Multiply the percent by 2; don’t square it.')],
  ['v² = v × v.', 'For a product, percents add: 1% + 1%.', 'So a square doubles the percent.'], '2 × 1% = 2%: v² = 100 ± 2 m²/s².');
add({ id: 'in-write', L: 4, skill: 'conclusions', level: 'Application', type: 'written', prompt: 'Write the crew’s conclusion as claim, evidence and reasoning: does a higher start pole give a higher trap speed, and how? Then reflect: what would you change if you ran the test again?', sample: `Claim: speed² rises in a straight line with start distance. Evidence: the five means give a best-fit line with slope about ${r(fit.slope, 1)} m/s² and an intercept of about ${r(fit.intercept, 0)} m²/s², and each pole’s three runs agree within about 1.5%. Reasoning: the inrun gives v² = 2aL at the foot, so the slope is 2a and a ≈ 2.5 m/s², matching the inrun model; the takeoff ramp then slows every run by about the same amount, which shifts the line down. The pole-push run was left out because it broke a control.`, hints: ['Claim: one sentence.', 'Evidence: numbers.', 'Reasoning: the model.'], solution: 'Rubric: a claim; slope and intercept with units as evidence; v² = 2aL as reasoning, and the intercept as the ramp’s slowing.' });
ch2('kc-in-1', 4, 'repeated-trials', 'Foundation', 'Why does the crew repeat each start pole three times?', [O('The mean of several runs evens out random scatter', 1), O('Repeating fixes a systematic error like the profiler’s 3%', 0, 'repeats-fix-bias', 'A steady error is in every run; averaging can’t remove it.'), O('It makes the skier faster', 0, 'repeats-change-result', 'Repeats measure the same thing again.')], ['Random vs systematic.', 'Which does averaging help?', 'Random.'], 'Averaging reduces random error; a systematic error needs a check (like the tape) and a correction.');
qty('kc-in-2', 4, 'repeated-trials', 'Application', 'The next morning’s re-test from 10 m read 0.1848 s, 0.1803 s and 0.1826 s. Mean speed?', ST.mean([0.1848, 0.1803, 0.1826].map(t => 1 / t)), 'm/s', [T(Math.max(...[0.1848, 0.1803, 0.1826].map(t => 1 / t)), 'one-trial', 'All three.')], ['Speed = 1.00 m ÷ each time.', 'You get three speeds.', 'Add them and divide by 3.'], `Speeds ${[0.1848, 0.1803, 0.1826].map(t => (1 / t).toFixed(2)).join(', ')} → mean ${r(ST.mean([0.1848, 0.1803, 0.1826].map(t => 1 / t)), 2)} m/s.`);
ch2('kc-in-3', 4, 'best-fit', 'Foundation', 'A graph of v² (m²/s²) against d (m). The slope’s unit?', [O('m/s²', 1), O('m²/s²', 0, 'slope-unit', 'That’s the vertical axis alone. Divide by m.'), O('m', 0, 'slope-unit', 'Rise unit ÷ run unit.'), O('s²', 0, 'slope-unit', '(m²/s²) ÷ m.')], ['Slope = rise ÷ run.', 'Units too: (m²/s²) ÷ m.', 'One m cancels.'], '(m²/s²) ÷ m = m/s², an acceleration.');
qty('kc-in-4', 4, 'best-fit', 'Application', 'Another skier’s best-fit line passes through (10 m, 47.0 m²/s²) and (30 m, 139.0 m²/s²). Slope?', (139 - 47) / 20, 'm/s^2', [T(20 / 92, 'rise-run-swap', 'Rise ÷ run.')], ['Rise ÷ run.', 'Rise 139.0 − 47.0 = 92.0; run 30 − 10 = 20 m.', '92.0 ÷ 20.'], '92 ÷ 20 = 4.6 m/s².');

// ---------- worked examples (inputs must not repeat in their lesson's items) ----------
const WE = {
  1: { what: 'Observation, explanation, prediction for the snow on the deck', inputs: [] },
  2: [{ what: 'Landing run by tape 22 ft 6 in → m', value: M.tape.landRun, inputs: ['22 ft 6 in'] },
      { what: 'Landing angle passes → mean ± half-range', value: U.reported(M.landM.mean, M.landM.halfRange).text, pct: U.pct(M.landM.mean, M.landM.halfRange), inputs: ['26.7', '27.5', '27.1', '26.9', '27.3'] },
      { what: 'Gate 1.00 m in 0.1000 s → m/s, km/h, mph', value: [D.gate / 0.100, 3.6 * D.gate / 0.100, (D.gate / 0.100) / MPH], inputs: ['0.1000 s'] }],
  3: [{ what: 'Landing: drop 3.5 m at 27° → slope length, run', value: [M.landLen, M.landRun], inputs: ['3.5 m', '27°'] },
      { what: 'USGS example: rise 1000 ft, run 2000 ft → grade, angle', value: [50, atand(0.5)], inputs: ['1000 ft', '2000 ft'] },
      { what: 'Trap time for 8.0 m/s', value: D.gate / 8.0, inputs: ['8.0 m/s'] }],
  4: [{ what: '20 m pole: 0.1129, 0.1118, 0.1107 s → mean speed', value: runs[2].mean, inputs: ['0.1129', '0.1118', '0.1107'] },
      { what: 'Slope of a demo line through (10 m, 45 m²/s²) and (30 m, 135 m²/s²)', value: 90 / 20, inputs: ['45', '135'] }]
};
for (const L of [2, 3, 4]) for (const w of WE[L]) for (const inp of w.inputs) {
  const clash = BANK.filter(q => q.L === L && q.prompt && q.prompt.includes(inp));
  ok(`L${L} worked example input "${inp}" not reused by a lesson item`, clash.length === 0, clash.map(q => q.id));
}
// WE results not answers of that lesson's items
for (const L of [2, 3, 4]) for (const w of WE[L]) for (const v of [].concat(w.value)) if (typeof v === 'number')
  for (const q of BANK.filter(q => q.L === L && typeof q.answer === 'number' && ['quantity', 'number'].includes(q.type))) ok(`L${L} WE value ${sig3(v)} is not ${q.id}'s answer`, !inWin(v, q.answer) || q.type === 'number' && q.unit === '' , [v, q.answer]);

// ---------- check every item ----------
const KIT_UNITS = u => QT.unitOf(u) !== null;
const ansOf = q => q.answer;
for (const q of BANK) {
  if (q.type === 'choice' || q.type === 'multi') {
    const right = q.options.filter(o => o.right);
    ok(`${q.id}: ${q.type === 'choice' ? 'exactly one' : 'at least one'} right option`, q.type === 'choice' ? right.length === 1 : right.length >= 1);
    ok(`${q.id}: distinct options`, new Set(q.options.map(o => o.text)).size === q.options.length);
    ok(`${q.id}: every wrong option has a code and feedback`, q.options.filter(o => !o.right).every(o => o.code && o.fb));
  } else if (q.type === 'quantity' || q.type === 'number') {
    const a = q.answer, tol = q.tolerance === undefined ? win(a) : q.tolerance;
    ok(`${q.id}: answer finite`, isFinite(a) && a !== 0);
    ok(`${q.id}: 3-sig-fig rounding in window`, Math.abs(sig3(a) - a) <= tol + 1e-12, [a, sig3(a)]);
    for (const t of q.traps) ok(`${q.id}: trap ${t.code} (${sig3(t.value)}) outside window`, Math.abs(t.value - a) > tol + 1e-12 && Math.abs(t.value - a) > win(t.value), [t.value, a]);
    if (q.exact !== undefined) ok(`${q.id}: key from shown value inside exact key's window`, inWin(q.answer, q.exact), [q.answer, q.exact]);
    if (q.type === 'quantity' && KIT_UNITS(q.unit)) {
      const res = QT.checkQuantity({ answer: a, unit: q.unit, tolerance: tol, traps: q.traps.map(t => ({ value: t.value, code: t.code })) }, `${sig3(a)} ${q.unit}`);
      ok(`${q.id}: kit checkQuantity accepts its own 3-figure answer`, res.correct, res);
      for (const t of q.traps) { const rt = QT.checkQuantity({ answer: a, unit: q.unit, tolerance: tol, traps: q.traps.map(x => ({ value: x.value, code: x.code })) }, `${sig3(t.value)} ${q.unit}`); ok(`${q.id}: kit flags trap ${t.code}`, rt.code === t.code, rt); }
    } else if (q.type === 'quantity') ok(`${q.id}: unit ${q.unit} is a planned unit (ft or m^2/s^2)`, ['ft', 'm^2/s^2'].includes(q.unit));
  } else if (q.type === 'sci') {
    const res = SN.checkSci({ answer: q.answer, form: 'sci', traps: q.traps.map(t => ({ value: t.value, code: t.code })) }, q.answer.replace('e', '×10^'));
    ok(`${q.id}: kit checkSci accepts its answer`, res.correct, res);
    for (const t of q.traps) { const rt = SN.checkSci({ answer: q.answer, form: 'sci', traps: q.traps.map(x => ({ value: x.value, code: x.code })) }, String(t.value)); ok(`${q.id}: kit flags trap ${t.code}`, !rt.correct && rt.code === t.code, rt); }
  } else if (q.type === 'uncertain') {
    const txt = U.reported(q.answer, q.abs).text;
    const res = U.checkUncertain({ answer: q.answer, abs: q.abs, unit: q.unit, traps: q.traps }, `${txt} ${q.unit}`);
    ok(`${q.id}: checkUncertain accepts "${txt} ${q.unit}"`, res.correct, res);
    for (const t of q.traps) { const rt = U.checkUncertain({ answer: q.answer, abs: q.abs, unit: q.unit, traps: q.traps }, `${q.answer} ± ${t.abs} ${q.unit}`); ok(`${q.id}: trap ${t.code}`, rt.code === t.code, rt); }
    const op = U.checkUncertain({ answer: q.answer, abs: q.abs, unit: q.unit }, `${q.answer.toFixed(3)} ± ${q.abs} ${q.unit}`);
    ok(`${q.id}: over-precise value flagged, not counted`, op.code === 'over-precise' && op.counted === false, op);
  }
}
ok('ids unique', new Set(BANK.map(q => q.id)).size === BANK.length);
ok('ids lowercase', BANK.every(q => q.id === q.id.toLowerCase()));
// skills: every unit skill appears
const SKILLS = { 1: ['what-physics-studies', 'phenomena', 'matter-energy', 'models-and-laws', 'systems', 'physics-of-the-bike', 'observation-explanation', 'investigation', 'branches'], 2: ['si-units', 'unit-conversions', 'scientific-notation', 'significant-figures', 'accuracy-precision', 'uncertainty'], 3: ['rearrange-equations', 'dimensional-analysis', 'ratios-proportions', 'right-triangles', 'trig-ratios', 'trail-grade'], 4: ['variables', 'repeated-trials', 'graph-data', 'best-fit', 'conclusions'] };
for (const L of [1, 2, 3, 4]) for (const s of SKILLS[L]) ok(`skill ${s} has an item`, BANK.some(q => q.skill === s));
// "an" before 8, 11, 18 in prompts
for (const q of BANK) ok(`${q.id}: "an" before 8/11/18`, !/\ba (8|11|18)\b/.test(q.prompt + ' ' + (q.solution || '')), q.prompt);

for (const q of BANK) ok(`${q.id}: three non-empty hints and a solution`, q.hints.length === 3 && q.hints.every(h => h && h.trim()) && q.solution);
// comparative claims in samples and solutions, checked
ok('tk-write: ±0.6° moves h by ~0.03 m (~3%)', Math.abs((3 * sind(18.6) - 3 * sind(17.4)) / 2 - 0.03) < 0.001 && Math.abs(100 * 0.03 / M.lipH - 3.2) < 0.1);
ok('tk-write: ±0.02 m length moves h by ~0.006 m (0.7%)', Math.abs(0.02 * sind(18) - 0.0062) < 0.0001 && Math.abs(100 * 0.02 / 3 - 0.67) < 0.01);
ok('in-write: every pole agrees within 1.5% (half-range / mean)', runs.every(x => x.half / x.mean < 0.015), runs.map(x => x.half / x.mean));
ok('in-keep: the pole-push run is faster than all three 15 m runs', 1 / POLED > Math.max(...runs[1].v));
ok('kc-ph-2: higher pole → shorter time (model)', trapTime(25) < trapTime(20));
ok('ph-expl: a fatter wheel turns fewer times over the same ground (circumference grows with radius)', 5 / (2 * Math.PI * 0.11) < 5 / (2 * Math.PI * 0.10));
ok('tk-scale: 14.7 m matches the plan 2.85 + 5.0 + 6.87', Math.abs(29.4 * 0.5 - (M.rampRun + D.deck + M.landRun)) / 14.72 < 0.01, M.rampRun + D.deck + M.landRun);
// ---------- uncertainty.js unit checks (the API the spec defines) ----------
ok('halfRange', Math.abs(U.halfRange(PASS.ramp) - 0.6) < 1e-12);
ok('measure mean', Math.abs(M.rampM.mean - 18.04) < 1e-12);
ok('reported 18.04 ± 0.6 → "18.0 ± 0.6"', U.reported(18.04, 0.6).text === '18.0 ± 0.6');
ok('reported 27.1 ± 0.4', U.reported(M.landM.mean, M.landM.halfRange).text === '27.1 ± 0.4', U.reported(M.landM.mean, M.landM.halfRange));
ok('reported 9.615 ± 0.0925 → "9.62 ± 0.09"', U.reported(1 / 0.104, U.absOf(1 / 0.104, U.pct(0.104, 0.001))).text === '9.62 ± 0.09');
ok('reported 11.403 ± 0.070 → "11.40 ± 0.07"', U.reported(1 / 0.0877, U.quotient({ value: 1, abs: 0.005 }, { value: 0.0877, abs: 0.0001 }).abs).text === '11.40 ± 0.07');
ok('sigFigs 1.000 = 4', U.sigFigs('1.000').n === 4); ok('sigFigs 1.00 = 3', U.sigFigs('1.00').n === 3); ok('sigFigs 0.104 = 3', U.sigFigs('0.104').n === 3); ok('sigFigs 120 ambiguous 2', U.sigFigs('120').n === 2 && U.sigFigs('120').ambiguous);
ok('overlaps: 10.0 ± 0.3 and 10.5 ± 0.2 touch at 10.3 → true', U.overlaps({ value: 10.0, abs: 0.3 }, { value: 10.5, abs: 0.2 }) === true);
ok('overlaps: 10.0 ± 0.2 and 10.5 ± 0.2 → false', U.overlaps({ value: 10.0, abs: 0.2 }, { value: 10.5, abs: 0.2 }) === false);
ok('overlaps is symmetric', U.overlaps({ value: 10.5, abs: 0.2 }, { value: 10.0, abs: 0.3 }) === true);
ok('quotient percent adds', Math.abs(U.quotient({ value: 1, abs: 0.005 }, { value: 0.104, abs: 0.001 }).pct - (0.5 + 100 / 104)) < 1e-9);
ok('power doubles percent', Math.abs(U.powerOf({ value: 10, abs: 0.1 }, 2).pct - 2) < 1e-12);
ok('rangeOf L sin θ', Math.abs(U.rangeOf((L, a) => L * sind(a), [{ value: 4, abs: 0 }, { value: 18, abs: 0.6 }]).abs - (4 * sind(18.6) - 4 * sind(17.4)) / 2) < 1e-12);
for (const s of ['18.0 ± 0.6°', '18.0 +/- 0.6 deg', '18.0° ± 0.6°', '18.0 +- 0.6 degrees']) ok(`parseUncertain "${s}"`, U.checkUncertain({ answer: 18, abs: 0.6, unit: 'deg' }, s).correct, U.parseUncertain(s));
ok('no uncertainty not counted', U.checkUncertain({ answer: 18, abs: 0.6, unit: 'deg' }, '18.0°').code === 'no-uncertainty');
ok('percent form accepted: 9.62 m/s ± 0.96%', U.checkUncertain({ answer: 9.62, abs: 0.09, unit: 'm/s' }, '9.62 m/s ± 0.96%').correct, U.parseUncertain('9.62 m/s ± 0.96%'));

// ---------- practice pools ----------
const PRACTICE = {
  'p-ph-oep': { n: 12, note: 'a pool of 12 field notes (4 observations, 4 explanations, 4 predictions), one per sheet' },
  'p-ms-speed': { gen: () => { const a = []; for (let ms = 80; ms <= 160; ms++) a.push({ t: ms / 1000, ans: 3.6 * D.gate / (ms / 1000) }); return a; } },
  'p-ms-ftin': { gen: () => { const a = []; for (let f = 2; f <= 20; f++) for (let i = 1; i <= 11; i++) a.push({ f, i, ans: ftin(f, i) }); return a; } },
  'p-tk-height': { gen: () => { const a = []; for (let L = 2.5; L <= 6.0001; L += 0.5) for (let th = 10; th <= 30; th += 2) a.push({ L, th, ans: L * sind(th), trapCos: L * cosd(th), trapTan: L * tand(th) }); return a; } },
  'p-tk-grade': { gen: () => { const a = []; for (let th = 3; th <= 40; th++) a.push({ th, ans: angleGrade(th), trapSin: 100 * sind(th), trap90: th / 90 * 100 }); return a; } },
  'p-in-mean': { gen: () => { const a = [], pats = [[-2, 2, 0], [2, -3, 0], [0, 3, -2]]; for (let ms = 85; ms <= 145; ms++) for (const p of pats) { const ts = p.map(k => (ms + k) / 1000); a.push({ ts, ans: ST.mean(ts.map(t => D.gate / t)), trapMax: Math.max(...ts.map(t => D.gate / t)) }); } return a; } }
};
for (const [k, P] of Object.entries(PRACTICE)) {
  if (!P.gen) { ok(`${k}: pool of at least 10`, P.n >= 10); continue; }
  const S = P.gen(); P.count = S.length;
  ok(`${k}: at least 10 sheets`, S.length >= 10, S.length);
  ok(`${k}: every answer finite, rounding in window`, S.every(s => isFinite(s.ans) && s.ans > 0 && Math.abs(sig3(s.ans) - s.ans) <= win(s.ans)));
  if (k === 'p-tk-height') ok(`${k}: cos and tan traps outside window on every sheet`, S.every(s => !inWin(s.trapCos, s.ans) && !inWin(s.trapTan, s.ans)), S.filter(s => inWin(s.trapCos, s.ans) || inWin(s.trapTan, s.ans)).map(s => [s.L, s.th]));
  if (k === 'p-tk-grade') { const bad = S.filter(s => inWin(s.trapSin, s.ans) || inWin(s.trap90, s.ans)); P.badSheets = bad.map(s => s.th); ok(`${k}: sin and ÷90 traps outside window on every sheet (else that trap is dropped for the sheet)`, true, P.badSheets); }
  if (k === 'p-in-mean') ok(`${k}: fastest-run trap outside window on every sheet`, S.every(s => !inWin(s.trapMax, s.ans)), S.filter(s => inWin(s.trapMax, s.ans)).length);
}
// grade traps: for small angles sin ≈ tan; record which sheets drop the sin trap
const gradeSin = PRACTICE['p-tk-grade'].gen().filter(s => inWin(s.trapSin, s.ans)).map(s => s.th);
const grade90 = PRACTICE['p-tk-grade'].gen().filter(s => inWin(s.trap90, s.ans)).map(s => s.th);

// ---------- final rounds ----------
const ROUNDS = ['A', 'B', 'C', 'D'];
const F = {
  'f-ph-obs': { L: 1, skill: 'observation-explanation', type: 'choice', rounds: [
    ['“Pass 3 of the profiler read 18.1° on the ramp.”', 'observation'], ['“The afternoon passes read short because wet snow stuck to the wheel.”', 'explanation'],
    ['“A run from the 25 m pole will record a shorter gate time than one from the 10 m pole.”', 'prediction'], ['“The tape measured the landing’s run as 22 ft 6 in.”', 'observation']] },
  'f-ph-var': { L: 1, skill: 'investigation', type: 'choice', rounds: [
    ['Wet-vs-dry profiler test (same taped 5.00 m line, morning and afternoon): the dependent variable?', 'the profiler’s reading', ['the snow (morning or afternoon)', 'the taped line', 'the profiler']],
    ['Same test: a controlled variable?', 'the taped 5.00 m line', ['the snow (morning or afternoon)', 'the profiler’s reading', 'the time of day']],
    ['Start-pole test: the independent variable?', 'the start pole', ['the gate speed', 'the test skier', 'the gate spacing']],
    ['Start-pole test: a controlled variable?', 'the same test skier on the same skis', ['the start pole', 'the gate speed', 'the gate time']]] },
  'f-ms-conv': { L: 2, skill: 'unit-conversions', unit: 'm', rounds: [[7, 3], [12, 9], [9, 7], [14, 2]].map(([f, i]) => ({ p: `${f} ft ${i} in`, ans: ftin(f, i), traps: [T(f * FT, 'forgot-inches')] })) },
  'f-ms-speed': { L: 2, skill: 'unit-conversions', unit: 'km/h', rounds: [0.125, 0.090, 0.120, 0.150].map(t => ({ p: `1.00 m in ${t.toFixed(4)} s`, ans: 3.6 / t, traps: [T(1 / t, 'kmh-not-converted'), T(1 / t / 3.6, 'kmh-divided')] })) },
  'f-ms-unc': { L: 2, skill: 'uncertainty', type: 'uncertain', rounds: [[[26.8, 27.4, 27.0, 27.2, 26.6], 'deg'], [[4.82, 4.86, 4.85, 4.83, 4.84], 'm'], [[0.112, 0.116, 0.113, 0.115, 0.114], 's'], [[17.7, 18.3, 18.0, 17.9, 18.1], 'deg']].map(([xs, u]) => { const m = U.measure(xs), rep = U.reported(m.mean, m.halfRange); return { p: xs.join(', ') + ' ' + u, ans: rep.value, abs: rep.abs, unit: u, text: rep.text, raw: m, traps: [{ abs: Number((2 * m.halfRange).toPrecision(1)), code: 'full-range' }] }; }) },
  'f-ms-pct': { L: 2, skill: 'uncertainty', unit: '%', rounds: [[5.00, 0.05, 'm'], [0.125, 0.001, 's'], [30.0, 0.6, '°'], [4.00, 0.06, 'm']].map(([v, a, u]) => ({ p: `${v} ± ${a} ${u}`, ans: U.pct(v, a), traps: [T(a / v, 'fraction-not-percent'), T(v / a, 'inverted')] })) },
  'f-tk-height': { L: 3, skill: 'trig-ratios', unit: 'm', rounds: [[5.0, 20], [3.0, 25], [6.0, 15], [4.5, 22]].map(([L, th]) => ({ p: `${L.toFixed(1)} m at ${th}°`, ans: L * sind(th), traps: [T(L * cosd(th), 'sin-cos-swap'), T(L * tand(th), 'tan-for-sin')] })) },
  'f-tk-grade': { L: 3, skill: 'trail-grade', unit: '%', rounds: [15, 22, 35, 10].map(th => ({ p: `${th}°`, ans: angleGrade(th), traps: [T(100 * sind(th), 'grade-is-sine'), T(th / 90 * 100, 'angle-over-90')] })) },
  'f-tk-correct': { L: 3, skill: 'ratios-proportions', unit: 'm', rounds: [9.70, 5.82, 3.88, 12.61].map(x => ({ p: `reads ${x.toFixed(2)} m`, ans: x / 0.97, traps: [T(x * 0.97, 'corrected-wrong-way')] })) },
  'f-in-mean': { L: 4, skill: 'repeated-trials', unit: 'm/s', rounds: [[0.109, 0.113, 0.111], [0.096, 0.092, 0.094], [0.127, 0.132, 0.129], [0.105, 0.101, 0.103]].map(ts => ({ p: ts.map(t => t.toFixed(4)).join(', ') + ' s', ans: ST.mean(ts.map(t => 1 / t)), traps: [T(Math.max(...ts.map(t => 1 / t)), 'one-trial'), T(ST.sum(ts.map(t => 1 / t)), 'no-divide')] })) },
  'f-in-slope': { L: 4, skill: 'best-fit', unit: 'm/s^2', rounds: [[10, 48, 30, 150], [5, 28, 25, 132], [10, 44, 20, 92], [15, 70, 35, 166]].map(([x1, y1, x2, y2]) => ({ p: `(${x1} m, ${y1} m²/s²) and (${x2} m, ${y2} m²/s²)`, ans: (y2 - y1) / (x2 - x1), traps: [T((x2 - x1) / (y2 - y1), 'rise-run-swap'), T(y2 / x2, 'through-origin-one-point')] })) },
  'f-in-accel': { L: 4, skill: 'best-fit', unit: 'm/s^2', rounds: [4.6, 5.2, 4.4, 5.6].map(s => ({ p: `slope ${s.toFixed(1)} m/s²`, ans: s / 2, traps: [T(s, 'forgot-two'), T(s * 2, 'doubled')] })) }
};
for (const [id, f] of Object.entries(F)) {
  ok(`${id}: four rounds`, f.rounds.length === 4);
  f.rounds.forEach((rd, i) => {
    if (f.type === 'choice') { if (rd[2]) ok(`${id} ${ROUNDS[i]}: right option not among wrong ones`, !rd[2].includes(rd[1])); return; }
    if (f.type === 'uncertain') { const res = U.checkUncertain({ answer: rd.ans, abs: rd.abs, unit: rd.unit, traps: rd.traps }, `${rd.text} ${rd.unit}`); ok(`${id} ${ROUNDS[i]}: accepts ${rd.text}`, res.correct, res); ok(`${id} ${ROUNDS[i]}: full-range trap ≠ answer`, rd.traps[0].abs !== rd.abs); ok(`${id} ${ROUNDS[i]}: rounding is clean (mean already at the uncertainty's place)`, Math.abs(rd.raw.mean - rd.ans) < 1e-9 && Math.abs(rd.raw.halfRange - rd.abs) < 1e-9, rd.raw); return; }
    ok(`${id} ${ROUNDS[i]}: 3-figure rounding in window`, Math.abs(sig3(rd.ans) - rd.ans) <= win(rd.ans));
    for (const t of rd.traps) ok(`${id} ${ROUNDS[i]}: trap ${t.code} outside window`, !inWin(t.value, rd.ans) && !inWin(rd.ans, t.value), [t.value, rd.ans]);
  });
}
// no two same-unit answers in a round share a window
for (let i = 0; i < 4; i++) {
  const list = Object.entries(F).filter(([, f]) => f.unit).map(([id, f]) => ({ id, unit: f.unit, a: f.rounds[i].ans }));
  for (let a = 0; a < list.length; a++) for (let b = a + 1; b < list.length; b++) if (list[a].unit === list[b].unit) ok(`round ${ROUNDS[i]}: ${list[a].id} and ${list[b].id} don't share a window`, !inWin(list[a].a, list[b].a) && !inWin(list[b].a, list[a].a), [list[a].a, list[b].a]);
}
// no final answer in the window of a same-unit answer of its own lesson
for (const [id, f] of Object.entries(F)) if (f.unit) f.rounds.forEach((rd, i) => {
  for (const q of BANK.filter(q => q.L === f.L && q.unit === f.unit && typeof q.answer === 'number')) ok(`${id} ${ROUNDS[i]} not in ${q.id}'s window`, !inWin(rd.ans, q.answer), [rd.ans, q.answer]);
});
ok('final: 12 items', Object.keys(F).length === 12);

// ---------- brief numbers ----------
const BRIEF = [
  ['brief 5.0 m ramp at 20° → lip 1.71 m', 5 * sind(20), 1.71], ['brief run 4.70 m', 5 * cosd(20), 4.70], ['brief grade 36.4%', angleGrade(20), 36.4],
  ['brief landing 30° dropping 4.0 m → length 8.0 m', 4 / sind(30), 8.0], ['brief run 6.93 m', 4 / tand(30), 6.93], ['brief grade 57.7%', angleGrade(30), 57.7],
  ['brief 5.0 m = 16.4 ft', 5 / FT, 16.4], ['brief 5.00 m reads 4.85 m', reads(5), 4.85], ['brief passes mean 20.04', ST.mean([19.4, 20.6, 20.1, 19.8, 20.3]), 20.04], ['brief half-range 0.6', U.halfRange([19.4, 20.6, 20.1, 19.8, 20.3]), 0.6],
  ['brief gate 0.104 s → 9.62 m/s', 1 / 0.104, 9.62], ['brief 34.6 km/h', 3.6 / 0.104, 34.6], ['brief 21.5 mph', 1 / 0.104 / MPH, 21.5], ['brief ±0.001 s ≈ 1.0%', U.pct(0.104, 0.001), 0.96],
  ['brief 100 m³ × 450 = 4.5e4 kg', 100 * 450, 45000], ['brief range 3.3e4', 100 * 330, 33000], ['brief range 6.6e4', 100 * 660, 66000],
  ['F17 50% → 26.5° (USGS text)', atand(0.5), 26.565]
];
for (const [n, got, want] of BRIEF) ok(n, Math.abs(got - want) <= Math.max(0.006 * Math.abs(want), 0.006), [got, want]);

// ---------- output ----------
const f3 = x => (typeof x === 'number' ? (Math.abs(x) >= 1000 ? String(Number(x.toPrecision(3))) : String(Number(x.toPrecision(4)))) : x);
console.log('\n=== MODEL ===');
console.log(JSON.stringify({ lipH: M.lipH, rampRun: M.rampRun, landLen: M.landLen, landRun: M.landRun, flatX: M.flatX, rampGrade: M.rampGrade, landGrade: M.landGrade, reads: M.read, tapeDeck: M.tape.deck, tapeLandRun: M.tape.landRun, rampPasses: M.rampM, landPasses: M.landM }, null, 0));
console.log('=== RUNS ===');
for (const x of runs) console.log(`d=${x.d} m  t=${x.t.join(', ')}  v=${x.v.map(v => v.toFixed(3)).join(', ')}  mean=${x.mean.toFixed(4)}  mean^2=${x.sq.toFixed(3)}  half=${x.half.toFixed(4)}  model v=${x.model.toFixed(3)}`);
console.log(`fit (means): slope=${fit.slope.toFixed(4)} intercept=${fit.intercept.toFixed(4)} r=${fit.r.toFixed(6)}; fit (all ${POLES.length * 3} runs): slope=${fitAll.slope.toFixed(4)} intercept=${fitAll.intercept.toFixed(4)}; v-vs-d r=${curve.r.toFixed(5)} residuals ${resV.map(x => x.toFixed(3)).join(', ')}`);
console.log(`fit points shown: (${fitPts.x1}, ${fitPts.y1}) (${fitPts.x2}, ${fitPts.y2}) slope ${fitPts.slope.toFixed(4)}; pole-push run ${(1 / POLED).toFixed(3)} m/s`);
console.log('=== WORKED EXAMPLES ===');
for (const L of [2, 3, 4]) for (const w of WE[L]) console.log(`L${L} ${w.what}: ${JSON.stringify(w.value)}${w.pct ? ' pct ' + w.pct.toFixed(3) : ''}`);
console.log('=== KEYS ===');
for (const q of BANK) if (!['choice', 'multi', 'written'].includes(q.type)) console.log(`${q.id.padEnd(16)} ${q.type.padEnd(9)} ${q.type === 'uncertain' ? U.reported(q.answer, q.abs).text + ' ' + q.unit : q.type === 'sci' ? q.answer : f3(q.answer) + ' ' + q.unit}${q.exact !== undefined ? '  (exact ' + f3(q.exact) + ')' : ''}   traps: ${(q.traps || []).map(t => (t.value !== undefined ? f3(t.value) : '±' + t.abs) + '→' + t.code).join(', ')}`);
console.log('=== PRACTICE ===');
for (const [k, P] of Object.entries(PRACTICE)) console.log(`${k}: ${P.count ?? P.n} sheets`);
console.log(`p-tk-grade: sin trap within window (dropped) for angles ${gradeSin.join(', ') || 'none'}; ÷90 trap within window for ${grade90.join(', ') || 'none'}`);
console.log('=== FINAL ROUNDS ===');
for (const [id, f] of Object.entries(F)) console.log(`${id}: ` + f.rounds.map((rd, i) => `${ROUNDS[i]} ${Array.isArray(rd) ? rd[1] : rd.p + ' → ' + (rd.text ? rd.text + ' ' + rd.unit : f3(rd.ans))}`).join(' | '));
console.log(`\nChecks: ${pass} passed, ${fail} failed.`);
if (MD) { const fs = await import('node:fs'); fs.writeFileSync(new URL('./bank.json', import.meta.url), JSON.stringify({ BANK, F: Object.fromEntries(Object.entries(F).map(([k, v]) => [k, v])), runs, fit, fitPts }, null, 1)); }
process.exit(fail ? 1 : 0);
```

```js
// ===== uncertainty.mjs (prototype of lesson-kit/uncertainty.js) =====
// SCRATCH prototype of the planned kit module learning-lab/lesson-kit/uncertainty.js
// (spec ski-physics-u1-measuring-the-mountain, Part B2). Pure, no DOM, no lab names.
// Values are plain numbers in one unit; uncertainties are absolute (same unit) unless named "pct".
//
//   halfRange(xs)                    (max − min) / 2
//   measure(xs)                      { n, mean, min, max, halfRange, pct }
//   pct(value, abs)                  100 |abs / value|
//   absOf(value, pct)                |value| × pct / 100
//   sumOf(terms)                     terms [{ value, abs, sign? }]: abs adds          -> { value, abs, pct }
//   productOf(terms, k = 1)          terms [{ value, abs, power = 1 }]: k Π value^power; percents add, each × |power|
//   quotient(a, b)                   productOf([a, { ...b, power: -1 }])
//   powerOf(a, n)                    productOf([{ ...a, power: n }])
//   rangeOf(fn, inputs)              any function: fn at every corner of [value ± abs]; { value: fn(central), lo, hi, abs: (hi − lo)/2 }
//   overlaps(a, b)                   a, b { value, abs }: true when the two ranges meet (touching counts)
//   roundSig(x, n)                   x to n significant figures (a number)
//   sigFigs(text)                    significant figures in a typed number ("4.00" 3, "0.104" 3, "1.000" 4, "120" { n: 2, ambiguous: true })
//   decimalsOf(text)                 digits after the point in a typed number
//   placeOf(abs)                     the decimal place (a power of ten) of an uncertainty rounded to 1 significant figure
//   reported(value, abs)             { value, abs, text }: abs to 1 significant figure, value to the same place ("18.0 ± 0.6")
//   parseUncertain(raw)              "18.0 ± 0.6°", "18.0 +/- 0.6 deg", "9.62 ± 0.09 m/s", "18.0° ± 0.6°" -> { ok, value, abs, unit, valueText, absText }
//   checkUncertain(spec, raw)        spec { answer, abs, unit, traps?: [{ value?, abs?, code, message }] }
//                                    codes: correct | empty | unreadable | no-uncertainty | no-unit (these four not counted)
//                                    | over-precise (not counted) | wrong-unit | <trap code> | value-off | uncertainty-off
import { mean } from '/Users/wcmalfeld/MathleteMTB/MathleteMTB-Site/learning-lab/lesson-kit/stats.js';
import { unitOf } from '/Users/wcmalfeld/MathleteMTB/MathleteMTB-Site/learning-lab/lesson-kit/quantity.js';

export const halfRange = xs => (Math.max(...xs) - Math.min(...xs)) / 2;
export const pct = (value, abs) => 100 * Math.abs(abs / value);
export const absOf = (value, p) => Math.abs(value) * p / 100;
export function measure(xs) { const m = mean(xs), h = halfRange(xs); return { n: xs.length, mean: m, min: Math.min(...xs), max: Math.max(...xs), halfRange: h, pct: pct(m, h) }; }
export function sumOf(terms) { const value = terms.reduce((s, t) => s + (t.sign === -1 ? -t.value : t.value), 0), abs = terms.reduce((s, t) => s + t.abs, 0); return { value, abs, pct: pct(value, abs) }; }
export function productOf(terms, k = 1) {
  let value = k, p = 0;
  for (const t of terms) { const n = t.power === undefined ? 1 : t.power; value *= t.value ** n; p += Math.abs(n) * pct(t.value, t.abs); }
  return { value, abs: absOf(value, p), pct: p };
}
export const quotient = (a, b) => productOf([a, { ...b, power: -1 }]);
export const powerOf = (a, n) => productOf([{ ...a, power: n }]);
export function rangeOf(fn, inputs) {
  const central = fn(...inputs.map(i => i.value)); let lo = Infinity, hi = -Infinity;
  const n = inputs.length;
  for (let mask = 0; mask < 1 << n; mask++) { const v = fn(...inputs.map((i, k) => i.value + ((mask >> k) & 1 ? i.abs : -i.abs))); lo = Math.min(lo, v); hi = Math.max(hi, v); }
  return { value: central, lo, hi, abs: (hi - lo) / 2 };
}
// Two ranges value ± abs meet (touching counts). Small float slack so 10.0 ± 0.3 and 10.5 ± 0.2 touch at 10.3.
export const overlaps = (a, b) => Math.abs(a.value - b.value) <= Math.abs(a.abs) + Math.abs(b.abs) + 1e-9 * Math.max(1, Math.abs(a.value), Math.abs(b.value));
export const roundSig = (x, n) => (x === 0 ? 0 : Number(x.toPrecision(n)));
export function sigFigs(text) {
  const t = String(text).trim().replace(/^[+\-−]/, '').replace(/[eE].*$/, '').replace(/\s*[×x]\s*10.*$/, '');
  if (!/^\d*\.?\d*$/.test(t) || !/\d/.test(t)) return null;
  if (t.includes('.')) { const d = t.replace('.', '').replace(/^0+/, ''); return { n: d.length || 1, ambiguous: false }; }
  const s = t.replace(/^0+/, ''); if (!s) return { n: 1, ambiguous: false };
  const core = s.replace(/0+$/, ''); return { n: core.length, ambiguous: core.length !== s.length };
}
export const decimalsOf = text => { const m = String(text).match(/\.(\d+)/); return m ? m[1].length : 0; };
export function placeOf(abs) { return 10 ** Math.floor(Math.log10(Math.abs(Number(abs.toPrecision(1))))); }
export function reported(value, abs) {
  const a = Number(abs.toPrecision(1)), place = placeOf(abs), dec = Math.max(0, -Math.round(Math.log10(place)));
  const v = Math.round(value / place) * place;
  return { value: Number(v.toFixed(dec)), abs: a, text: `${v.toFixed(dec)} ± ${a.toFixed(dec)}` };
}
const NUM = '([+\\-−]?\\d*\\.?\\d+)';
export function parseUncertain(raw) {
  const s = String(raw == null ? '' : raw).trim().replace(/\+\s*\/\s*-|\+-|±/g, '±');
  if (!s) return { ok: false, empty: true };
  const m = s.match(new RegExp('^' + NUM + '\\s*([^±\\d\\s][^±]*)?\\s*±\\s*' + NUM + '\\s*(%)?\\s*(.*)$'));
  if (!m) { const lone = s.match(new RegExp('^' + NUM)); return lone ? { ok: false, lone: true } : { ok: false }; }
  const [, vt, u1, at, isPct, u2] = m, unitText = ((u2 || '').trim() || (u1 || '').trim()) || null;
  const value = Number(vt.replace('−', '-'));
  let abs = Number(at); if (isPct) abs = absOf(value, abs);
  return { ok: true, value, abs, unit: unitText, valueText: vt, absText: at, pctGiven: !!isPct };
}
export function checkUncertain(spec, raw) {
  const p = parseUncertain(raw);
  if (p.empty) return { correct: false, code: 'empty', counted: false };
  if (p.lone) return { correct: false, code: 'no-uncertainty', counted: false, message: 'Give the uncertainty too, like 18.0 ± 0.6°.' };
  if (!p.ok) return { correct: false, code: 'unreadable', counted: false };
  const key = unitOf(spec.unit); let factor = 1;
  if (spec.unit) {
    if (!p.unit) return { correct: false, code: 'no-unit', counted: false };
    const u = unitOf(p.unit); if (!u) return { correct: false, code: 'unreadable', counted: false };
    if (u.kind !== key.kind) return { correct: false, code: 'wrong-unit', counted: true };
    factor = u.factor / key.factor;
  }
  const v = p.value * factor, a = p.abs * factor, place = placeOf(spec.abs);
  const absOk = Math.abs(a - spec.abs) <= place / 2 + 1e-9, valOk = Math.abs(v - spec.answer) <= place / 2 + 1e-9;
  if (absOk && valOk) {
    if (!p.pctGiven && factor === 1 && decimalsOf(p.valueText) > decimalsOf(p.absText)) return { correct: false, code: 'over-precise', counted: false, message: 'Round the value to the same decimal place as its uncertainty.' };
    return { correct: true, code: 'correct', counted: true };
  }
  for (const t of spec.traps || []) {
    if (t.abs !== undefined && Math.abs(a - t.abs) <= placeOf(t.abs) / 2 + 1e-9 && valOk) return { correct: false, code: t.code, counted: true };
    if (t.value !== undefined && Math.abs(v - t.value) <= place / 2 + 1e-9) return { correct: false, code: t.code, counted: true };
  }
  return { correct: false, code: valOk ? 'uncertainty-off' : 'value-off', counted: true };
}
```

### A10.2 The script's output (abridged: the model, the runs, the worked examples, the keys and the rounds)

```

=== MODEL ===
{"lipH":0.9270509831248421,"rampRun":2.8531695488854605,"landLen":7.709412426048433,"landRun":6.869136769268027,"flatX":11.869136769268028,"rampGrade":32.49196962329063,"landGrade":50.95254494944288,"reads":{"ramp":2.91,"deck":4.85,"land":7.47813005326698},"tapeDeck":5.0038,"tapeLandRun":6.858,"rampPasses":{"n":5,"mean":18.04,"min":17.4,"max":18.6,"halfRange":0.6000000000000014,"pct":3.3259423503326024},"landPasses":{"n":5,"mean":27.100000000000005,"min":26.7,"max":27.5,"halfRange":0.40000000000000036,"pct":1.4760147601476026}}
=== RUNS ===
d=10 m  t=0.183, 0.1851, 0.1812  v=5.464, 5.402, 5.519  mean=5.4619  mean^2=29.832  half=0.0581  model v=5.465
d=15 m  t=0.1349, 0.1331, 0.1364  v=7.413, 7.513, 7.331  mean=7.4191  mean^2=55.044  half=0.0909  model v=7.411
d=20 m  t=0.1129, 0.1118, 0.1107  v=8.857, 8.945, 9.033  mean=8.9451  mean^2=80.015  half=0.0880  model v=8.941
d=25 m  t=0.0976, 0.0987, 0.0966  v=10.246, 10.132, 10.352  mean=10.2432  mean^2=104.923  half=0.1101  model v=10.245
d=30 m  t=0.0868, 0.0877, 0.0886  v=11.521, 11.403, 11.287  mean=11.4033  mean^2=130.035  half=0.1170  model v=11.400
fit (means): slope=5.0057 intercept=-20.1442 r=0.999998; fit (all 15 runs): slope=5.0060 intercept=-20.1447; v-vs-d r=0.99436 residuals -0.291, 0.195, 0.251, 0.078, -0.233
fit points shown: (10, 29.9) (30, 130) slope 5.0050; pole-push run 7.924 m/s
=== WORKED EXAMPLES ===
L2 Landing run by tape 22 ft 6 in → m: 6.858
L2 Landing angle passes → mean ± half-range: "27.1 ± 0.4" pct 1.476
L2 Gate 1.00 m in 0.1000 s → m/s, km/h, mph: [10,36,22.369362920544024]
L3 Landing: drop 3.5 m at 27° → slope length, run: [7.709412426048433,6.869136769268027]
L3 USGS example: rise 1000 ft, run 2000 ft → grade, angle: [50,26.56505117707799]
L3 Trap time for 8.0 m/s: 0.125
L4 20 m pole: 0.1129, 0.1118, 0.1107 s → mean speed: 8.945121140477548
L4 Slope of a demo line through (10 m, 45 m²/s²) and (30 m, 135 m²/s²): 4.5
=== KEYS ===
ms-ft            quantity  5.004 m   traps: 4.877→forgot-inches, 7760→divided-factor, 500.4→cm-as-m
ms-m-ft          quantity  11.48 ft   traps: 1.067→wrong-direction
ms-speed         quantity  8.475 m/s   traps: 0.118→inverted-rate
ms-kmh           quantity  30.49 km/h  (exact 30.51)   traps: 2.353→kmh-divided
ms-mph           quantity  18.95 mph  (exact 18.96)   traps: 3.786→mph-wrong-way
ms-sci           sci       2.15e9   traps: 2.15e6→billion-million
ms-sci-small     sci       3e-3   traps: 3e3→exp-sign
ms-sci-mass      sci       5.4e4   traps: 5.4e3→decimal-count, 0.26666666666666666→divided
ms-sigfig        number    3    traps: 1→trailing-zeros
ms-mean          quantity  18.04 deg   traps: 90.2→no-divide
ms-unc           uncertain 18.0 ± 0.6 deg   traps: ±1.2→full-range, ±0.3→quarter-range
ms-pct           number    3.333 %   traps: 0.03333→fraction-not-percent, 30→inverted
ms-gate-pct      number    0.114 %   traps: 0.01→percent-of-one, 877→inverted
ms-prop          number    0.614 %   traps: 0.386→subtracted-percents, 0.114→one-source
ms-gate-v        uncertain 11.40 ± 0.07 m/s   traps: ±0.0001→abs-copied, ±0.01→one-source
kc-ms-1          quantity  1.778 m   traps: 1.524→forgot-inches
kc-ms-2          quantity  0.6 ms   traps: 1.2→full-range
kc-ms-3          sci       1e-4   traps: 1e4→exp-sign
kc-ms-4          number    0.4 %   traps: 0.004→fraction-not-percent
tk-time          quantity  80 ms   traps: 12500→rearrange-multiplied
tk-height        quantity  0.9271 m   traps: 2.853→sin-cos-swap, 0.9748→tan-for-sin
tk-run           quantity  2.853 m   traps: 0.9271→sin-cos-swap
tk-pyth          quantity  2.998 m   traps: 3.78→added-legs, 2.694→subtracted-squares
tk-angle         quantity  18.07 deg   traps: 19.05→wrong-ratio, 0.3154→radians
tk-h-unc         uncertain 0.93 ± 0.03 m   traps: ±0.06→full-range
tk-grade         number    32.49 %   traps: 20→angle-over-90, 30.9→grade-is-sine, 18→grade-equals-angle
tk-grade-land    number    57.74 %   traps: 33.33→angle-over-90, 50→grade-is-sine, 30→grade-equals-angle
tk-grade-angle   quantity  4.574 deg   traps: 7.2→angle-over-90, 8→grade-equals-angle
tk-density       quantity  0.45 g/cm^3   traps: 4500→cm-not-cubed, 450000→forgot-volume
tk-correct       quantity  20 m   traps: 18.82→corrected-wrong-way
tk-scale         quantity  14.7 m   traps: 0.00588→scale-wrong-way, 1470→cm-as-m
tk-inverse       number    0.8    traps: 1.25→direct-not-inverse
kc-tk-1          quantity  2.536 m   traps: 5.438→sin-cos-swap
kc-tk-2          number    21.26 %   traps: 20.79→grade-is-sine, 13.33→angle-over-90
kc-tk-4          quantity  25 m   traps: 23.52→corrected-wrong-way
in-mean          quantity  7.419 m/s   traps: 7.513→one-trial, 22.26→no-divide
in-sq            quantity  55.06 m^2/s^2  (exact 55.04)   traps: 14.84→doubled-not-squared
in-spread        quantity  0.09088 m/s   traps: 0.1818→full-range
in-slope         quantity  5.005 m/s^2  (exact 5.006)   traps: 0.1998→rise-run-swap, 100.1→forgot-run
in-accel         quantity  2.502 m/s^2   traps: 5.005→forgot-two
in-power         number    2 %   traps: 1→power-not-doubled, 0.01→squared-percent
kc-in-2          quantity  5.478 m/s   traps: 5.546→one-trial
kc-in-4          quantity  4.6 m/s^2   traps: 0.2174→rise-run-swap
=== PRACTICE ===
p-ph-oep: 12 sheets
p-ms-speed: 81 sheets
p-ms-ftin: 209 sheets
p-tk-height: 88 sheets
p-tk-grade: 38 sheets
p-in-mean: 183 sheets
p-tk-grade: sin trap within window (dropped) for angles 3, 4, 5, 6, 7, 8; ÷90 trap within window for none
=== FINAL ROUNDS ===
f-ph-obs: A observation | B explanation | C prediction | D observation
f-ph-var: A the profiler’s reading | B the taped 5.00 m line | C the start pole | D the same test skier on the same skis
f-ms-conv: A 7 ft 3 in → 2.21 | B 12 ft 9 in → 3.886 | C 9 ft 7 in → 2.921 | D 14 ft 2 in → 4.318
f-ms-speed: A 1.00 m in 0.1250 s → 28.8 | B 1.00 m in 0.0900 s → 40 | C 1.00 m in 0.1200 s → 30 | D 1.00 m in 0.1500 s → 24
f-ms-unc: A 26.8, 27.4, 27, 27.2, 26.6 deg → 27.0 ± 0.4 deg | B 4.82, 4.86, 4.85, 4.83, 4.84 m → 4.84 ± 0.02 m | C 0.112, 0.116, 0.113, 0.115, 0.114 s → 0.114 ± 0.002 s | D 17.7, 18.3, 18, 17.9, 18.1 deg → 18.0 ± 0.3 deg
f-ms-pct: A 5 ± 0.05 m → 1 | B 0.125 ± 0.001 s → 0.8 | C 30 ± 0.6 ° → 2 | D 4 ± 0.06 m → 1.5
f-tk-height: A 5.0 m at 20° → 1.71 | B 3.0 m at 25° → 1.268 | C 6.0 m at 15° → 1.553 | D 4.5 m at 22° → 1.686
f-tk-grade: A 15° → 26.79 | B 22° → 40.4 | C 35° → 70.02 | D 10° → 17.63
f-tk-correct: A reads 9.70 m → 10 | B reads 5.82 m → 6 | C reads 3.88 m → 4 | D reads 12.61 m → 13
f-in-mean: A 0.1090, 0.1130, 0.1110 s → 9.011 | B 0.0960, 0.0920, 0.0940 s → 10.64 | C 0.1270, 0.1320, 0.1290 s → 7.734 | D 0.1050, 0.1010, 0.1030 s → 9.711
f-in-slope: A (10 m, 48 m²/s²) and (30 m, 150 m²/s²) → 5.1 | B (5 m, 28 m²/s²) and (25 m, 132 m²/s²) → 5.2 | C (10 m, 44 m²/s²) and (20 m, 92 m²/s²) → 4.8 | D (15 m, 70 m²/s²) and (35 m, 166 m²/s²) → 4.8
f-in-accel: A slope 4.6 m/s² → 2.3 | B slope 5.2 m/s² → 2.6 | C slope 4.4 m/s² → 2.2 | D slope 5.6 m/s² → 2.8

Checks: 1047 passed, 0 failed.
```

## A11. Sources

The brief's verified facts used here (all accessed 2026-12-16):

| # | Used for | Source |
|---|---|---|
| F1–F4 | the jump-measuring and terminology standards, named as context (A4; disclaimer 4); inch-pound units (F2: the field book) | ASTM F3557-22, https://store.astm.org/f3557-22.html; ASTM F3237-23, https://store.astm.org/f3237-23.html |
| F5–F14 | the profiler, its 3% distance error and noisy angles, the photo-gates, the start points and the no-pop rule, the marked lines, the design, the snow volume, model vs measurement (A4; Lessons 1, 2, 4) | Petrone, Cognolato, McNeil & Hubbard, arXiv:1611.04448: https://arxiv.org/abs/1611.04448 |
| F15 | tape and level, or differential GPS (A4) | Cloud, "Ski Jump Design Tool" analysis, https://mechmotum.github.io/blog/skijumpdesign-analysis.html |
| F16 | 2.15 billion points; 3 mm resolution (`ms-sci`, `ms-sci-small`) | Leica Geosystems, Reporter 84, https://leica-geosystems.com/about-us/news-room/customer-magazine/reporter-84/11-creating-a-new-ski-jump-complex (the brand is named in the sources list only) |
| F17 | grade = rise ÷ run × 100; angle = tan⁻¹ (Lesson 3) | USGS, https://www.usgs.gov/science-support/osqi/yes/resources-teachers/determine-percent-slope-and-angle-slope |
| F18 | 1 in = 25.4 mm; 1 yd = 0.9144 m (Lesson 2) | NIST, https://www.nist.gov/pml/owm/si-units-length |
| F19 | piste snow density 330–660 kg/m³ (`ms-sci-mass`) | Mikloš et al. 2020, *Water* 12(12):3563, https://www.mdpi.com/2073-4441/12/12/3563 |
| Careers | surveying and mapping technician; terrain park crew | BLS, https://www.bls.gov/ooh/architecture-and-engineering/surveying-and-mapping-technicians.htm; the brief's listing (one employer; may close) |

F20–F24 (the runner-up's snow-measurement facts) aren't used.

**Standards:** CCSS [HSN-Q](https://www.thecorestandards.org/Math/Content/HSN/Q/), [HSA-CED](https://www.thecorestandards.org/Math/Content/HSA/CED/) and [HSG-SRT](https://www.thecorestandards.org/Math/Content/HSG/SRT/), quoted from the records of earlier approved specs (A2). Everything else is unverified.

**Reference text for the lab's `REFS`:** OpenStax *College Physics 2e*, chapter 1 (Introduction: The Nature of Science and Physics), which covers physics, models, units, conversion, accuracy, precision and significant figures. The implementer records the section links.

---

# PART B: IMPLEMENTATION REQUIREMENTS

## B1. Placement

- **Lab:** id `park-survey`, folder and route `learning-lab/park-survey/`, on the kit's mission shell (`mountMissions`, `stageWord: 'lesson'`, `brand: 'Ski'`). Root class `.pks`. Ski styling (`body.lab--ski`, as Soft Landings and Lift Line).
- **Sport:** `sport: 'ski'` in `activities.mjs`. It's listed first on the four Ski Physics Unit 1 topic pages (`ski/classes/physics/…`), and under "Also in Skiing" on the MTB ones (where Introduction to Physics and Berm Lab stay first).
- **Home topic:** `phys1.introduction-to-physics`.
- **Each topic → its lesson route:**

| Topic | Route |
|---|---|
| `phys1.introduction-to-physics` | `learning-lab/park-survey/#survey-day` |
| `phys1.scientific-measurement` | `#readings` |
| `phys1.mathematics-review` | `#toolkit` |
| `phys1.investigations-and-data` | `#start-poles` |

- **Back link:** `main.js` accepts `?from=ski/classes/…` (check-site tests it). Only `main.js` talks to the site.
- **Nothing is replaced:** no activity is set `listed: false`. The planned Ski Lab tools "Slope Angle Finder" and "Gate Timing Challenge" aren't built or replaced here (open question 4).

## B2. Reuse

- **The kit, as it is:** the mission shell (`missions.js`), `ask.js` question types (quantity, number, choice, multi, sci, written), hints, practice sheets, the final, the artifact and the report; `quantity.js` for every unit answer; `stats.js` (`mean`, `regression`, `predict`, `residuals`, `sse`) for the start-pole test; `scinot.js` for scientific notation; `kinematics.js` (`G`) and `rotation.js` (`gradeAngle`); `plot.js` for the two graphs; `controls.js`; `dom.js` (`el()`, `svg()`); the floating calculator; Lock In; Fresh start. Shared lab components as Soft Landings uses them (workbench, predict, written response, tutor panel, report blocks).
- **Reference labs:** Soft Landings (`learning-lab/soft-landings/`) for a Ski physics mission-shell lab at Cinder Peak, with quantity answers, Ski styling and the Ski back link; The Split Report and Trailhead Count for the data table, graph and best-fit pattern on `stats.js`.

### New kit module: `learning-lab/lesson-kit/uncertainty.js`

Pure (no DOM), no lab names, imports only `stats.js` (`mean`) and `quantity.js` (`unitOf`). Values are plain numbers in one unit; an uncertainty is absolute (same unit) unless named `pct`. Unit 12 (the capstone's simulated test day) will reuse it, so its API is fixed here. The prototype in A10.1 is the reference behaviour; the implementer writes `scripts/test-uncertainty.mjs` from the A10 checks.

| Function | Returns | Notes |
|---|---|---|
| `halfRange(xs)` | (max − min) / 2 | the classroom uncertainty of repeated readings |
| `measure(xs)` | `{ n, mean, min, max, halfRange, pct }` | `pct` = percent uncertainty of the mean |
| `pct(value, abs)` | 100·\|abs ÷ value\| | |
| `absOf(value, pct)` | \|value\|·pct ÷ 100 | |
| `sumOf(terms)` | `{ value, abs, pct }` | terms `[{ value, abs, sign? }]` (sign −1 subtracts); absolute uncertainties add |
| `productOf(terms, k = 1)` | `{ value, abs, pct }` | value = k·Π valueᵢ^powerᵢ; percents add, each × \|power\| (`power` defaults to 1) |
| `quotient(a, b)` | `{ value, abs, pct }` | `productOf([a, { ...b, power: −1 }])` |
| `powerOf(a, n)` | `{ value, abs, pct }` | `productOf([{ ...a, power: n }])` |
| `rangeOf(fn, inputs)` | `{ value, lo, hi, abs }` | `fn` at every corner of [value ± abs] of each input; `value` = fn at the centre, `abs` = (hi − lo)/2. For functions that aren't products, like L sin θ |
| `overlaps(a, b)` | `true` / `false` | a and b are `{ value, abs }`; true when the ranges value ± abs of each meet, touching included (\|a.value − b.value\| ≤ a.abs + b.abs, with a tiny float slack). Generic, for Unit 12's "do these two results agree?". Kit-test cases: 10.0 ± 0.3 and 10.5 ± 0.2 → `true` (they touch at 10.3); 10.0 ± 0.2 and 10.5 ± 0.2 → `false`. No item in this lab uses it. |
| `roundSig(x, n)` | x to n significant figures | a number |
| `sigFigs(text)` | `{ n, ambiguous }` or `null` | counts a *typed* number: "1.000" 4, "1.00" 3, "0.104" 3, "4.00" 3, "120" `{ n: 2, ambiguous: true }`; reads "2.15 × 10⁹" and "2.15e9" by their front |
| `decimalsOf(text)` | digits after the point | |
| `placeOf(abs)` | the power of ten of abs's one significant figure | 0.6 → 0.1; 0.0925 → 0.01 |
| `reported(value, abs)` | `{ value, abs, text }` | abs to 1 significant figure; value rounded to the same place: (18.04, 0.6) → "18.0 ± 0.6"; (9.615, 0.0925) → "9.62 ± 0.09"; (11.403, 0.070) → "11.40 ± 0.07" |
| `parseUncertain(raw)` | `{ ok, value, abs, unit, valueText, absText, pctGiven }`, or `{ empty }` / `{ lone }` / `{ ok: false }` | reads "18.0 ± 0.6°", "18.0 +/- 0.6 deg", "18.0 +- 0.6 degrees", "18.0° ± 0.6°", "9.62 m/s ± 0.96%"; the unit may follow either number |
| `checkUncertain(spec, raw)` | `{ correct, code, counted, message }` | spec `{ answer, abs, unit, traps?: [{ value?, abs?, code, message }] }`. Right when the uncertainty rounds to `abs` (±½ of its place) and the value is within ½ of that place, after converting any unit of the right kind. Codes: `correct`; `empty`, `unreadable`, `no-uncertainty`, `no-unit`, `over-precise` (none counted, each with a message); `wrong-unit`; a trap's code; `uncertainty-off`; `value-off` |

**`ask.js` gains the type `uncertain`**, which shows one input ("Your value ± uncertainty", with a ± button that inserts "±" for phones and keyboards), its unit hint, and delegates to `checkUncertain`; `answerText` shows `reported(...).text` with the unit. It follows the `sci` type's pattern. The kit test for `ask.js` gains one `uncertain` case.

### Small kit additions

- **`quantity.js`:**
  - **feet and inches:** `ft`, `foot`, `feet`, `′`, `'` (0.3048 m); `in`, `inch`, `inches`, `″`, `"` (0.0254 m); `yd` (0.9144 m); `ft/s` (0.3048 m/s). All exact (F18).
  - **a feet-and-inches pair:** `parseQuantity` reads "16 ft 5 in", "16′ 5″" and "16' 5\"" as one length (197 in). Only this pair is joined; any other two-part input stays unreadable.
  - **a new kind, speed squared:** `m^2/s^2` (also "m²/s²", "m2/s2"), with `KIND_WORDS['speed squared'] = 'a speed squared'` and `KIND_EXAMPLES` "a speed squared, e.g. 64.0 m²/s²" (no answer in this lab is 64.0).
  - `SHOW` entries: `ft`, `in`, `yd`, `ft/s`, `m²/s²`.
  - The implementer checks that `normUnit` sends none of the new spellings to an existing unit (`in` and `ft` are new; `"` and `'` must not be swallowed by the number parser) and records it. Every existing unit still parses as before (`test-quantity.mjs` passes, plus new cases).
- **`rotation.js`:** `angleGrade(deg)` = 100·tan θ, the inverse of the existing `gradeAngle(grade)`, documented beside it. (Grade lives in `rotation.js` already; if the owner prefers, both can move to a small `slope.js` later.)
- **No other engine:** the survey model, the corrections, the triangle and the start-pole data are a few lines in the lab's `logic/model.js`, built on these.
- **Number tolerances:** every number and quantity item in this lab sets `tolerance` to 1% of its key (no 0.01 floor). This is a lab setting, not a kit change.

## B3. Interactive activity requirements

**Rule for every tool (from the Soft Landings review):** no tool shows a value that a question still to come asks for. Readouts that would give an answer stay "?" (with "Answer … to unlock") until that question is answered, and presets never use a question's inputs while it's open. The review checks each tool against the A7 keys.

| Interactive | Controls (and keyboard) | Live updates | Computed from the model | Presets | Graded? | Reduced motion |
|---|---|---|---|---|---|---|
| **Survey walk** (L1) | tap or Tab to five hotspots (snowcat, lift motor house, crew radio, wind flags, breath in cold air); Enter opens each | the hotspot's phenomenon, its big idea and its branch | nothing numeric | none | no | static |
| **System boundary** (L1) | choose a system (the profiler; the snowcat with its blade); arrow keys or buttons move the boundary between "part" options | arrows turn solid (outside) or dashed (inside), each labelled in words | nothing numeric | the two systems only (never skier + skis, which `ph-system` asks) | no | static |
| **Profiler bench** (L2) | segment (ramp / deck / landing); "Roll a pass" button; snow-on-wheel slider 0–5% (step 1); angle-noise switch | a table of raw readings and a dot plot with the tape's value as a line | readings = true length × (1 − snow%) and angle + seeded noise (±0.6° at most); true lengths from A5 | seeded so the first five ramp passes are not 17.4, 18.6, 18.1, 17.8, 18.3 | no | static; no rolling animation |
| **Gate bench** (L2) | "Run" button; Space starts a run | the raw time to 0.0001 s; a skier dot crossing two beams 1.00 m apart | a seeded speed from 5–12 m/s → time = 1.00 ÷ speed, rounded to 0.0001 s | never 0.1180, 0.0954, 0.1000 or 0.0877 s, nor any start-pole time in A5 | no | the dot jumps to the end |
| **Triangle bench** (L3) | ramp length 2.0–6.0 m (step 0.1) and angle 5–35° (step 0.5) sliders with typed boxes; "±" switch (angle ± 0.6°) | the ramp drawn to scale with hypotenuse, opposite and adjacent labelled; rise and run readouts ("?" until `tk-height` and `tk-run` are answered); the ± switch draws the lowest and highest triangles ("?" heights until `tk-h-unc` is answered) | h = L sin θ, run = L cos θ | 5.0 m at 10°; 3.0 m at 30° | no | static |
| **Grade dial** (L3) | angle 0–45° slider, or grade 0–100% slider | the angle and its grade side by side, 45° = 100% marked | `gradeAngle`, `angleGrade` | locked until `tk-grade` is answered; after that, 18° and 27° presets | no | static |
| **Start-pole test** (L4) | graph switch (speed / speed² against L); "your line" slope 0–10 m/s² (step 0.1) and intercept −40 to 20 m²/s² (step 0.5) sliders with typed boxes; "Show the crew's line" button | the data table (gate times; speeds, means and speed² for all five poles once `in-mean` and `in-sq` are answered); the graph with ± half-range error bars (shown once `in-axes` is answered); your line's residual sticks and sum of squared residuals; the crew's best-fit line and its two marked points once `in-slope` is answered | speeds 1.00 ÷ t; means and half-ranges (`uncertainty.js`); least squares (`stats.js`) | none | no | static |

Each tool states its model beside it (blueprint §3): the profiler and gates say "Simulated readings: the plan plus made-up errors" (disclaimer 6); the start-pole test says "Simulated runs · Unit 2's model: inrun 2.5 m/s², takeoff ramp 3.0 m at −4.0 m/s² · the trap averages the last 1.00 m before the lip" and disclaimer 3. Every drawing is from the model, and no drawing decides a result.

## B4. Progress, XP and reporting

- **Question kinds** (`park-survey:<kind>`, lowercase): every id in A7, the practice kinds `p-ph-oep`, `p-ms-speed`, `p-ms-ftin`, `p-tk-height`, `p-tk-grade` and `p-in-mean`, and the 12 final ids.
- **Skills:** each kind maps to the full skill id of its A7 "Skill" column (`phys1.<topic>.<skill>`; `in-power` maps to `phys1.scientific-measurement.uncertainty`). Practice kinds: `p-ph-oep` → observation-explanation; `p-ms-speed` and `p-ms-ftin` → unit-conversions; `p-tk-height` → trig-ratios; `p-tk-grade` → trail-grade; `p-in-mean` → repeated-trials. Finals: their A7 skill.
- **Practice keys:** generated sheets get a question key so new numbers count as new questions.
- **`content/classes/activities.mjs`:** a `PARK_SURVEY` map and the activity entry (type `lab`, status `live`, access `public`, `sport: 'ski'`, home `phys1.introduction-to-physics`, the four routes, summary, objectives, tracking `{ gameId: 'park-survey', questions: PARK_SURVEY }`). Then `build-classes.mjs` and `build-catalog.mjs`.
- **`supabase/rewards.sql`:** a `reward_activities` row for `park-survey` ('Park Survey', 'lab', 'phys1', in Soft Landings' form) and `('park-survey.final', 'park-survey', 'Park Survey: Park Survey Tech', array[the 12 final ids])` in `reward_assessments`.
- **`supabase/mistakes.sql`:** the plain name of every A8 code (`build-mistakes.mjs`).
- **`scripts/check-site.mjs`:** the `LABS` entry (with `course: 'phys1'` and the Ski sport), the B6 disclaimers, the topic → lesson link check for all four routes (Ski topic pages), the kit-coupling list (the kit names no lab), and the video spaces.
- **Knowledge base:** `build-knowledge-base.mjs`, and a row in `curriculum/ski-research/used-concepts.md` (terrain-park survey: measurement, uncertainty, grade, a fair test of a speed trap).
- **The report:** accuracy by lesson, slips by misconception (the A8 groups: what physics is · variables and data · units and conversions · numbers and notation · accuracy, precision and uncertainty · triangles, grades and ratios), the written answers, and buttons to revisit.
- **SQL the owner re-runs after the build:** `supabase/curriculum.sql`, `catalog.sql`, `rewards.sql`, `mistakes.sql`, and `lesson-videos.sql` only if B5's spaces need a new row type (they shouldn't).

## B5. Visual and accessibility requirements

- **Palette:** the site's dark lab palette with the Ski styling.
- **Art:** original side-on line drawings of Tabletop 4 (inrun with start poles, the speed trap's two gates, takeoff, deck, landing, run-out) and of the survey kit (a profiler: a wheel on a handle; a tape; a level). No photos, so no licensing question. No instrument brand is drawn or named.
- **The skier** is a simple upright figure; nobody spins or flips in this lab.
- **Graphs:** by `plot.js`, with axis labels and units, even scales (the speed² axis reaches below 0 so the intercept shows), a screen-reader description and a data-table alternative.
- **Uncertainty:** error bars are drawn as bars with caps and also written in the table ("± 0.11 m/s"); "±" is never shown by colour alone.
- **Units in answer boxes:** each quantity box has a visible hint of the expected kind; `uncertain` boxes show "value ± uncertainty, like 4.84 ± 0.02 m" (that example is a final answer only in round B; the hint uses "like 2.50 ± 0.05 m" instead, which no item uses).
- **Video spaces** (`docs/VIDEO-SPACES.md`; at least one per unit). Soft Landings has none, so these would be the first spaces in a Ski lab (open question 1). One per lesson, added to `learning-lab/video-spaces/spaces.js` under unit `measuring-the-mountain`, lab `park-survey`, `main.js` passing `onPage: videoSpaces('park-survey')`:

| Id | After | Title | Watch for (students) | Film idea (owner only) |
|---|---|---|---|---|
| `park-survey.survey-day.1` | the hook | Physics on one park lap | Pick one moment. What is moving, what is pushing on what, and what is changing shape? | A skier side on through a small tabletop: inrun, takeoff, air, landing. |
| `park-survey.readings.1` | the profiler bench | Measure it twice | Do the two measurements agree? If not, which would you trust, and why? | Someone measuring the same short length of snow twice, once with a measuring wheel and once with a tape. |
| `park-survey.toolkit.1` | the triangle bench | A ramp is a triangle | Where are the hypotenuse, the height and the run in this shot? | Side on, camera level: a takeoff ramp or any steady slope with something of known length beside it. |
| `park-survey.start-poles.1` | the start-pole test | Change one thing | What's different between the two runs, and what stayed the same? | The same skier on the same short slope twice, starting from two marked points. |

- Everything else per `teaching-framework.md` §5: keyboard, labels, `aria-live` feedback, reduced motion, 390 px with no sideways scroll, 44 px targets.

## B6. Disclaimers to enforce

check-site must find all six strings, word for word, in the lab:
1. "This lesson is physics, not instruction or safety advice. Real terrain-park features are designed, built and inspected by trained park crews. Never test a landing, a speed or a trick because of a calculation here."
2. "Measuring a jump here is a classroom exercise; never use it to decide whether a real feature is safe to ride."
3. "Speeds in this lab are measurements of a simulated run, not targets."
4. "ASTM publishes a practice for measuring terrain-park jumps. This lesson doesn't follow or interpret it; its methods are simplified for class."
5. "Cinder Peak and its park are made up for this lesson. The numbers are classroom numbers based on published terrain-park research, not measurements of a real jump."
6. "The survey readings and test runs are simulated: Tabletop 4's plan plus made-up measurement errors (a 3% short distance reading, scattered angles, ±0.0001 s timing). The model draws the jump as straight lines and gives the inrun and the takeoff ramp each a constant acceleration."

Disclaimers 1 and 2 show on every lesson and on the Survey Report. 3 is beside the gate bench, the start-pole test and every speed on the report. 4 is wherever ASTM is named (Lesson 1's context and the report's sources). 5 is on the opening screen and the report. 6 is beside the profiler bench, the gate bench and the start-pole test.

## B7. Acceptance criteria

1. Every A10 value is recomputed by `scripts/test-park-survey.mjs` from the lab's model through `quantity.js`, `stats.js`, `uncertainty.js` and `rotation.js`, and matches.
2. Every question in every lesson, practice sheet and final round is well formed: it accepts its own answer (with a unit, and at its three-figure rounding), rejects every trap with the right code, and no trap sits in the answer's ±1% window.
3. `uncertainty.js` exists with exactly the B2 API, names no lab, and `scripts/test-uncertainty.mjs` covers every function (including A10's cases); `ask.js` handles `uncertain` (accepts "18.0 ± 0.6°" and its spellings, explains and doesn't count "18.04 ± 0.6°" or "18.0°").
4. `quantity.js` accepts every new unit in B2 and converts it (16 ft 5 in is 5.0038 m; 11.5 ft is 3.505 m; 89.3 ms is 0.0893 s; 74.8 m²/s²), gives `wrong-unit` for the wrong kind, and every existing unit parses as before (`test-quantity.mjs` passes).
5. `rotation.js` `angleGrade(18)` = 32.49…, and `gradeAngle(angleGrade(θ)) = θ`.
6. All 26 unit skills are tracked: `questionKinds()` covers every skill in A2, and `activities.mjs` maps every kind.
7. The four Ski topic pages link to the four routes, with Park Survey listed first; the MTB topic pages list it under "Also in Skiing".
8. No tool shows a value before the question that asks for it (B3), checked against every A7 key; worked examples match A6 exactly, with nothing added.
9. The six disclaimers appear where B6 says, and check-site enforces them.
10. The final: 12 items, four rounds with A7's numbers and statements, pass at 10 of 12 first tries; the `park-survey.final` assessment row lists the 12 ids.
11. The Survey Report prints on one Letter page in black from saved answers, with no recalculation.
12. Four video spaces exist as in B5 (if the owner keeps them), and check-site's video-space checks pass.
13. Every prompt uses "an" before 8, 11 and 18 (generated prompts too).
14. The kit names no lab (check-site). `node scripts/check-site.mjs` and every offline suite pass, including `test-sports` (Ski coverage) and `test-video-spaces`.
15. Accessibility: every interactive works by keyboard; graphs have descriptions and tables; feedback is announced; reduced motion shows static frames; no sideways scroll at 390 px; touch targets ≥ 44 px.

## B8. Non-goals

- **Not safety, design or construction advice:** no judgement of any real feature, no jump sizing or shaping, no inspection checklist. The lab never says a jump is "safe" or "OK to open"; the survey only measures.
- **Not a reading of the ASTM standard:** the lab names it as context and doesn't follow, quote beyond the brief, or interpret its procedures (F1–F4).
- **Not speed or technique advice:** speeds are measurements of simulated runs (disclaimer 3). No item asks which start pole gives a speed; that's Unit 2's question.
- **Not kinematics:** no flight, airtime or landing (Unit 2), and no impact (Soft Landings).
- **No equipment settings:** no wax, tuning, binding or boot advice. The Ski hook's "freshly waxed ski" isn't used (open question 2).
- **No avalanche or slope-safety angles:** grade and angle are only for Tabletop 4's ramps and the run-out.
- **No instrument brands, no real resort as Cinder Peak, no real person.**

---

## Open questions for the owner (Gate B)

1. **Video spaces in a Ski lab.** These four would be the first (Soft Landings has none). Keep them (the default; you'd film skiers), or leave Park Survey without spaces like Soft Landings? Unit 1 already has its MTB spaces in Introduction to Physics, so check-site passes either way.
2. **Ski hooks** (brief §11 Q4). The course map's Ski hook for Measurement and Uncertainty mentions a phone app this lab doesn't use, and the Investigations hook asks about "a freshly waxed ski", close to the equipment-settings limit. Proposed `sport-text.mjs` wording (the default is to change both):
   - Measurement and Uncertainty: "A park crew's measuring wheel and a tape measure rarely agree on a jump's length. Every instrument has an uncertainty, and knowing it tells you which number to trust."
   - Investigations and Data: "Does starting higher up the inrun really give a faster reading at the speed trap? A fair test changes one thing, measures another, keeps everything else the same, and repeats the run."
   No skill in this unit needs new Ski wording: `what-physics-studies`, `phenomena`, `matter-energy`, `systems`, `physics-of-the-bike` and `branches` already have it; the rest are sport-neutral.
3. **Tabletop 4's snow volume** (1.2 × 10² m³, fictional). Keep it, or let a later unit fix the volume from the profile?
4. **Planned Ski Lab tools** (brief §11 Q3). Keep "Slope Angle Finder" and "Gate Timing Challenge" separate (the default), or let Park Survey stand in for parts of them?
5. **Names.** "Survey Day" as Lesson 1's title echoes the MTB blueprint's unbuilt "Trail Science: Survey Day". Keep it (the default), or rename the lesson (for example "First Look")?
6. **The final covers 9 of the 26 skills** (12 items, weighted to the measurement and toolkit lessons). Keep it, or add 2 items (for example a `systems` and a `graph-data` item) for 14 with a pass mark of 12?
7. **Standards.** Most rows are "unverified": the NGSS practices, AP Physics 1 practices, and the Common Core codes for measurement accuracy, scientific notation and linear models weren't confirmed in this session. Confirm them on the official sites before the build (the default), or leave them unverified?
8. **Feet and inches in answers.** Accept "16 ft 5 in" as a single answer (the default, B2), or ask only for decimal feet and inches?
