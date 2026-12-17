---
slug: ski-physics-u6-circular-motion-and-gravitation
sport: ski
stage: spec
status: approved
approved_by: owner
approved_on: 2026-12-17
approval_note: 'Approved in chat (Gate B): "I approve on both", in answer to the summary of all 11 Ski Physics specs that asked to approve them "with the five cross-unit fixes above and the recommended defaults", and the Soft Landings addendum. Approved with: the five cross-unit fixes (Tabletop 4 ramp from Unit 2 in Unit 1; Unit 11 lift load within Unit 7''s 300 kW; skier masses labelled per person in cinder-peak.md; Rhea renamed Halvorsen; Unit 12 uses Unit 1''s uncertainty.js names), video spaces in Ski labs, planned Ski Lab tools kept separate, the proposed Ski wording and hooks, the proposed cinder-peak.md rows and kit additions, finals as drafted, and every other open question at its drafted default.'
previous: curriculum/ski-research/ski-physics-u6-circular-motion-and-gravitation.md
lab_id: race-hill
---

# Lesson specification: Race Hill

**Mathlete Ski · Physics · Unit 6: Circular Motion and Gravitation**

> Built from the approved research brief (`previous` above). Gate A was approved 2026-12-17 ("approve all 11 concepts, use Cinder Peak"): the brief's recommended concept, Race Hill, set at Cinder Peak (`curriculum/ski-research/cinder-peak.md`).
>
> **Rules:**
> - Follow `curriculum/mathlete-philosophy.md`, `curriculum/teaching-framework.md`, the physics rules in `product-specs/physicsCourseBlueprint.md` §3, and the Ski limits in `curriculum/ski-research/README.md`: no terrain or snow-safety decisions, no equipment settings, no speed or technique advice.
> - Every answer is computed and checked (§A10).
> - Real-world claims come only from the brief's verified facts, cited by ID (F1–F14, and R1 for one sentence about ski cross). R2–R3 aren't used.
>
> **Part A is the educational content and Part B is the software requirements.** Educators review Part A; the implementer builds both.
>
> **Authoring decisions** (the owner can overrule any at Gate B):
> - **The lessons follow the course map's order,** and the story answers one question in that order: *FIS rules fix how a giant slalom is set (F1, F2), and researchers measured about twice body weight on racers in the main part of a turn on courses set that way (F7). Where does "twice" come from, and what changes it?*
> - **The architecture is Speed by Design's** (MTB Unit 6: five lessons on the mission shell, one central model, the kit's `circular.js`), with Ski content throughout. Nothing is copied from it: every scenario, number and question here is new.
> - **Carve Lab is linked, not repeated.** This lab never makes a radius from a ski's sidecut or edge angle (R = R_sc cos θ). Its radii come from the course (F2, F4) and from measured racer data (F7–F10). Lesson 2 has an "Open Carve Lab" link, "where a ski's own turn radius comes from" (the brief's open question 3), as Speed by Design links Berm Lab.
> - **The brief's classroom numbers are kept** and every one was recomputed (A10): GS apex 17.5 m/s on an 18 m arc (A2), 1.41 s per turn (F9), a U14 racer at 15.0 m/s (F9), the ski-cross bank 12 m at 30° (A5), the super-G crest 40 m and compression 30 m (A6) at 18–24 m/s, an 80 kg racer with gear (A7), and the venue altitudes 1000 m and 3000 m (A8).
> - **Numbers this spec adds** (all labelled model values): **one skidding grip, μ = 0.4**, from the brief's 0.3–0.5 (A4), with 0.3 and 0.5 on the bench; the race hill's GS **vertical drop, 400 m** (start 2,400 m, finish 2,000 m: fictional), and **50 direction changes**, both inside the FIS ranges (F1, F2); a 36 m arc (twice 18 m) for the √r comparison; and worked-example numbers that no guided item reuses.
> - **Gravitation is "g on the mountain"**, as the brief says, not other planets (that's MTB's Speed by Design). Lesson 5 finds g from G, M and R, then how much weaker it is 3000 m up and at the equator, and checks the inverse square against NOAA's measured gradient (F14). Small changes in g are asked as **per cent** and **mGal** (plain numbers), because a change of 0.009 m/s² is smaller than the ±0.01 floor of the kit's answer window.
> - **Units are SI, and every number answer carries its unit** (blueprint §3). The kit already has every kind this lab needs (acceleration, frequency, angular velocity, force, velocity, angle, length, time). Ratios, percentages and mGal are plain numbers.
> - **Number answers are accepted within ±1%** (at least ±0.01), and the lesson asks for three significant figures. Every key's three-figure rounding lands inside its window (A10).
> - **The final has 15 items, three per lesson.** Pass: **12 of 15** on the first try (80%). It covers 15 of the 16 skills; `speed-and-radius` is tracked in Lesson 1 (as in Speed by Design).
> - **Lessons learned from the Soft Landings review:** every comparative claim in a prompt or option was checked numerically (A10); the guided items use different numbers from the worked examples; no bench prints a number a question asks for, and no prediction's reveal states one; there are no trick names; prompts use "an" before 8, 11 and 18 ("an 80 kg racer", "an 18 m arc").

---

# PART A: EDUCATIONAL CONTENT

## A1. Metadata

| Field | Value |
|---|---|
| Sport | Mathlete Ski (`ski`) |
| Course | Physics (`phys1`) |
| Unit | 6: Circular Motion and Gravitation |
| Lessons | 1. Gate to Gate (`phys1.uniform-circular-motion`) · 2. Grip Isn't Enough (`phys1.flat-turns`) · 3. The Bank (`phys1.banked-turns`) · 4. The Super-G Crest (`phys1.vertical-circles`) · 5. Gravity on the Mountain (`phys1.gravitation`) |
| Module name | **Race Hill.** Lab id `race-hill`. Checked 2026-12-17: no lab, lesson or file in `content/`, `learning-lab/`, `scripts/`, `docs/` or `lesson-specifications/` uses "race-hill", "Race Hill" or "Rhea" (only the brief, `cinder-peak.md` and `product-specs/skiPhysicsCourse.md` do). The surname **Halvorsen** is already used by two fictional MTB characters, Ari Halvorsen (Wheel Bench) and Kai Halvorsen (Frame the Line): open question 5. |
| Student role | Course analyst for race week on **the race hill at Cinder Peak** (fictional). **Rhea Halvorsen** (fictional; they/them), the race-week course setter, asks the questions (`cinder-peak.md`). Racers appear only as "the racer" (a model racer built from published group averages); no real racer's data is shown as an individual's. |
| The course | Race week's **giant slalom** (Lessons 1–2), a **bank on the ski-cross course** (Lesson 3), the **super-G**'s crest and compression (Lesson 4), and the race series' **glacier venue** at 3000 m (Lesson 5). All fictional, labelled. |
| Artifact | **Course Report:** a one-page analysis of race week's turns, bank and crest, and of g on the mountain, from the student's saved answers (A9). |
| Estimated time | About 35 minutes per lesson (5 lessons), 20 minutes for the final and 10 for the Course Report: about 3¼ hours |
| Levels | Foundation · Application · Challenge (stored as beginner, intermediate, advanced) |

## A2. Standards and learning objectives

**What was confirmed, and where:**
- **AP Physics 1.** The course page on AP Central (https://apcentral.collegeboard.org/courses/ap-physics-1/course) lists "Unit 2: Force and Translational Dynamics", read 2026-12-12 for Speed by Design. The page doesn't name circular motion or gravitation as topics, so the unit is cited as **AP Physics 1 Unit 2 (topic placement unverified)**. Not re-read for this spec.
- **NGSS HS-PS2-4:** "Use mathematical representations of Newton's Law of Gravitation and Coulomb's Law to describe and predict the gravitational and electrostatic forces between objects." Assessment boundary: "Assessment is limited to systems with two objects." Text confirmed on nextgenscience.org on 2026-12-12 (Speed by Design spec A2); not re-read for this spec. Lesson 5 fits it: Earth and a racer, or two racers.
- **Common Core mathematics** (text confirmed on thecorestandards.org on 2026-12-08; not re-read for this spec):
  - **HSA-CED.A.4:** "Rearrange formulas to highlight a quantity of interest, using the same reasoning as in solving equations."
  - **HSG-SRT.C.8:** "Use trigonometric ratios and the Pythagorean Theorem to solve right triangles in applied problems."
- No other code is cited. The reviewer may re-confirm the three links.

| Lesson | Skill id | Objective (student-facing) | Standard |
|---|---|---|---|
| 1 | `phys1.uniform-circular-motion.period-frequency` | I can find the period and frequency of a turn, including a racer's turn rhythm, and switch between them. | AP Physics 1 Unit 2 (unverified) |
| 1 | `phys1.uniform-circular-motion.angular-velocity` | I can use v = ωr to relate a racer's speed, angular velocity and the turn's radius. | AP Physics 1 Unit 2 (unverified); [HSA-CED.A.4](https://www.thecorestandards.org/Math/Content/HSA/CED/) |
| 1 | `phys1.uniform-circular-motion.centripetal-acceleration` | I can calculate a racer's centripetal acceleration with a = v²/r, say which way it points, and give it in g. | AP Physics 1 Unit 2 (unverified) |
| 1 | `phys1.uniform-circular-motion.speed-and-radius` | I can explain how a change of speed or radius changes what a turn demands. | AP Physics 1 Unit 2 (unverified) |
| 2 | `phys1.flat-turns.centripetal-force` | I can calculate the inward force a turn needs, name what supplies it on flat snow, and combine it with the weight into the snow's whole push. | AP Physics 1 Unit 2 (unverified); [HSG-SRT.C.8](https://www.thecorestandards.org/Math/Content/HSG/SRT/) |
| 2 | `phys1.flat-turns.max-speed` | I can find the fastest speed a skidding grip allows on a flat turn, v = √(μgr), and explain why the mass cancels. | AP Physics 1 Unit 2 (unverified); [HSA-CED.A.4](https://www.thecorestandards.org/Math/Content/HSA/CED/) |
| 2 | `phys1.flat-turns.lean-angle` | I can find a skier's lean angle from tan θ = v²/(rg). | [HSG-SRT.C.8](https://www.thecorestandards.org/Math/Content/HSG/SRT/); AP Physics 1 Unit 2 (unverified) |
| 3 | `phys1.banked-turns.banking` | I can explain how a bank pushes a skier inward, and find the bank angle that matches a speed. | [HSG-SRT.C.8](https://www.thecorestandards.org/Math/Content/HSG/SRT/); AP Physics 1 Unit 2 (unverified) |
| 3 | `phys1.banked-turns.design-speed` | I can find a bank's design speed, v = √(gr tan θ), where no friction is needed. | AP Physics 1 Unit 2 (unverified); [HSA-CED.A.4](https://www.thecorestandards.org/Math/Content/HSA/CED/) |
| 3 | `phys1.banked-turns.off-design` | I can say which way friction must act above and below the design speed, and find how much. | AP Physics 1 Unit 2 (unverified) |
| 4 | `phys1.vertical-circles.crest-normal` | I can find the normal force at the top of a crest, N = m(g − v²/r). | AP Physics 1 Unit 2 (unverified) |
| 4 | `phys1.vertical-circles.compression-normal` | I can find the normal force at the bottom of a compression, N = m(g + v²/r). | AP Physics 1 Unit 2 (unverified) |
| 4 | `phys1.vertical-circles.leave-ground` | I can find the speed at which a skier leaves the snow over a crest, v = √(gr), and the tightest crest a speed allows. | AP Physics 1 Unit 2 (unverified); [HSA-CED.A.4](https://www.thecorestandards.org/Math/Content/HSA/CED/) |
| 5 | `phys1.gravitation.law-of-gravitation` | I can use F = Gm₁m₂/r² for Earth and a racer, and for two racers. | [HS-PS2-4](https://www.nextgenscience.org/pe/hs-ps2-4-motion-and-stability-forces-and-interactions); AP Physics 1 Unit 2 (unverified) |
| 5 | `phys1.gravitation.surface-gravity` | I can find g from g = GM/R², and how much it changes with altitude and from the equator to the pole. | [HS-PS2-4](https://www.nextgenscience.org/pe/hs-ps2-4-motion-and-stability-forces-and-interactions) |
| 5 | `phys1.gravitation.inverse-square` | I can explain and calculate how the pull changes with distance from Earth's center, from twice the radius down to a mountain's height. | [HS-PS2-4](https://www.nextgenscience.org/pe/hs-ps2-4-motion-and-stability-forces-and-interactions) |

All 16 skills of the unit appear.

## A3. Prerequisite knowledge

| Needed | Taught in | How Race Hill helps a student who lacks it |
|---|---|---|
| Speed, distance and time; a circle's circumference 2πr | Physics Unit 1; Geometry Unit 7 | Lesson 1's worked example writes T = 2πr/v as "distance around ÷ speed", with the circle drawn through the gate. |
| Newton's second law, ΣF = ma; weight = mg; the normal force | Physics Unit 3 (no Ski lab yet; MTB: Newton's Laws) | Lessons 2 and 4 draw the free-body diagram first and write ΣF = ma toward the center. |
| Friction, f ≤ μN | Physics Unit 3 (Friction on Snow) | Lesson 2 restates it beside the grip bench, with N = mg on level snow. |
| Vectors, components, the Pythagorean theorem | Physics Unit 2 (`phys1.vectors`) | Lesson 2 adds the snow's up push and inward push as two legs of a right triangle; Lesson 3 splits forces along and across the bank. |
| Inverse tangent | Geometry (right triangles) | Lessons 2 and 3 show tan θ = opposite ÷ adjacent on the drawn triangle before tan⁻¹. |
| Scientific notation; percentages | Algebra 1 (exponents); middle school | Lesson 5's worked example shows each power of ten and the "change ÷ original × 100" step on the workbench. |
| Momentum and impulse are not needed | (Unit 5, Soft Landings) | Race Hill is a separate story; it doesn't build on Soft Landings' numbers. |

## A4. Real-world sport context

**The scenario.** It's race week at Cinder Peak (fictional). Rhea Halvorsen (fictional), the course setter, has set a giant slalom on the race hill, a bank on the ski-cross course and a super-G with a crest and a compression. Rhea brings the student, the week's course analyst, one question: *"FIS tells me how to set a GS. Researchers have measured what racers feel on courses set that way: about twice their body weight in the middle of a turn. Where does 'twice' come from? And when we go to the series' glacier venue, does gravity up there change any of it?"* The Course Report is the answer.

**What's real (from the brief):**
- **The rules for setting a GS** (FIS, *International Competition Rules*, Book IV, July 2020): the men's GS vertical drop is 250–450 m, and at least 300 m for the World Cup, Olympics and World Championships (F1). "The distance between the nearest turning poles of two successive gates must not be less than 10 m", and the number of direction changes is "11% - 15% of the vertical drop in meters" (F2). A GS "consists of a variety of long, medium and short turns", and competitors choose their own line (F3).
- **What World Cup GS courses are like:** median gate distance 26.24 m, offset 7.47 m, slope 17.8°, vertical drop 407 m, 53.8 gates (F4); median skier speed in GS 17.75 m/s, super-G 23.82 m/s (F5). Measured by differential GNSS (F4, F11).
- **What racers feel in a GS turn:** in a training GS set with 27 m gate distances on a 26° slope (F6), the ground reaction force in the main direction-change phase was 1.91–2.05 times body weight, the skis' turn radius 16.7–19.1 m and the edge angle 67.2–68.8° (F7). A case study measured turn speeds of about 17.5 m/s and maximum centripetal forces of 2.17–2.21 times body weight, with turns counted from where the radius was 30 m or less (F8).
- **Turn rhythm:** on medium-steep GS terrain, elite racers took 1.41 s per turn and U14 racers 1.58 s; U14 racers moved at 54.00 km/h (F9).
- **Super-G:** entry speeds averaged 24.16 m/s; the largest ground reaction force per run averaged 2.38 times body weight, up to 4.43; "Super-G courses also include an average of 2.3 jumps" (F10).
- **Ski cross:** FIS says ski-cross courses have "Banked turns and steep jumps" (R1). No bank dimensions are published, so the bank here is a model.
- **Gravity:** G = 6.674 30 × 10⁻¹¹ m³ kg⁻¹ s⁻² (NIST, F12). Earth: 5.9722 × 10²⁴ kg, mean radius 6371.000 km, mean surface gravity 9.820 m/s², 9.780 m/s² at the equator and 9.832 m/s² at the pole (NASA, F13). NOAA's National Geodetic Survey gives g's vertical gradient near the surface as 0.3086 mGal per metre, "derived from experimental data" (F14); 1 mGal = 10⁻⁵ m/s².
- **Why the forces were measured** (said once, calmly, in Lesson 2): several of the studies (F6–F10) were part of research on reducing injuries in ski racing; that's why engineers measure the forces on racers.
- FIS, NIST, NASA and NOAA are named only as the sources of their rules and data; the research groups only as the studies' authors. None is a partner, and Cinder Peak isn't a real venue.

**Modeling assumptions (from the brief, A1–A8):**
- **A1:** g = 9.8 m/s² on the course; Lesson 5 shows why that's fine.
- **A2:** the racer is a point mass at a steady speed on a circular arc through the turn's apex, **radius 18 m (model value)**, inside the measured 16.7–19.1 m (F7).
- **A3:** the apex is treated as on level snow: the slope's pull along the hill is left out of the circle model. The measured forces are a check, not an exact match.
- **A4:** two models of what pushes a skier inward: (a) a **skidding ski on level snow, grip μ = 0.4** (a model value from the brief's 0.3–0.5; no source); (b) a **carving ski whose edge cuts a groove**, so the snow's push acts like a small bank. Both are labelled models.
- **A5:** the ski-cross bank: **radius 12 m, banked 30° (model values)**.
- **A6:** the super-G crest and compression as circular arcs: **crest radius 40 m, compression radius 30 m (model values)**; speeds 18–24 m/s.
- **A7:** racer and gear, **80 kg (model value)**.
- **A8:** venue altitudes (sea level, 1000 m, 3000 m) are model values for a fictional race series.

**Careers** (brief §8, O*NET OnLine; named on the completion screen and in the Course Report):
- **Coaches and Scouts** (27-2022.00): "Instruct or coach groups or individuals in the fundamentals of sports for the primary purpose of competition." Ski coaches set training courses.
- **Geodetic Surveyors** (17-1022.01): "Measure large areas of the Earth's surface using satellite observations, global navigation satellite systems (GNSS)…". GNSS is how the studies measured racers' paths and forces (F11), and geodesists model how g changes with height (F14).

**Fictional elements:** Cinder Peak, its race hill and race week, the GS's vertical drop and direction changes, the ski-cross course and its bank, the super-G's crest and compression, the race series and its glacier venue, Rhea Halvorsen, the analyst role, the model racer (80 kg), the grip value and every arc radius.

**Disclaimers** (the brief's §10 and §7, word for word except the fiction note, which follows Soft Landings' form; B6):
1. "This lab works out what physics says about turns, banks and crests. It isn't advice on how fast to ski or how to turn. Speeds and forces here are modelled or come from studies of elite racers on closed race courses; never use a number here to choose a speed or a line."
2. "FIS rules are quoted for their physics. Real race courses are set, inspected and approved by qualified officials; this isn't a guide to setting or judging a course."
3. "Nothing here is a recommendation about skis, edges, tuning or bindings."
4. "The grip value, the bank, the crest and compression radii and the turn's radius are model values, not measurements."
5. "Cinder Peak, its race hill and its race week are made up for this lesson. The course rules come from FIS; the speeds and forces come from published studies of racers, credited where shown."

## A5. The central model

**The racer** (A7): racer and gear, **80 kg**, one point mass; weight 80 × 9.8 = **784 N**.

**Race week's features** (fictional; radii are model values unless marked):

| Feature | Numbers | From |
|---|---|---|
| The GS | vertical drop **400 m** (start 2,400 m, finish 2,000 m), **50 direction changes** | F1 (250–450 m), F2 (11–15% of 400 = 44–60) |
| The GS turn's apex | **17.5 m/s** on an **18 m** arc, on level snow | F5, F8 (speed); F7, A2 (radius); A3 |
| Turn rhythm | **1.41 s** per turn (elite); **1.58 s** (U14) | F9 |
| The U14 racer | **15.0 m/s** (54.00 km/h) on the same arc | F9 |
| Skidding grip | **μ = 0.4** (bench: 0.2–0.6) | A4a |
| The ski-cross bank | **12 m**, banked **30°** | A5, R1 |
| The super-G crest | **40 m** radius, at **18–24 m/s** | A6, F10 |
| The super-G compression | **30 m** radius, at **24 m/s** | A6, F10 |
| The glacier venue | **3000 m** up (worked example: 1000 m) | A8 |

**The formulas** (one racer on a circle of radius r at a steady speed v; all in the kit's `circular.js`):

| Quantity | Formula |
|---|---|
| Centripetal acceleration (toward the center) | a = v²/r; in g: a ÷ 9.8 |
| Period, frequency, angular velocity | T = 2πr/v · f = 1/T · ω = v/r |
| Turn rhythm | f = 1 ÷ (time per turn) |
| Flat turn: inward force; skidding grip limit | F = mv²/r ≤ μmg → v_max = √(μgr) |
| The snow's whole push on level snow | √((mg)² + (mv²/r)²) = m√(g² + a²) |
| Lean angle (from vertical); matched bank angle | tan θ = v²/(rg) |
| Design speed (no friction needed) | v_d = √(gr tan θ) |
| Friction on a bank (positive = down the slope) | f = m(a cos θ − g sin θ); N = m(g cos θ + a sin θ) |
| Grip limit on a bank | v_max = √(rg (tan θ + μ)/(1 − μ tan θ)) |
| Crest (top) and compression (bottom) | N = m(g − v²/r) · N = m(g + v²/r) |
| Leaving the snow over a crest | N = 0 at v = √(gr); at a speed v, the tightest crest is r = v²/g |
| Gravitation | F = GMm/d² · g = GM/R² · at a height h: g_h = GM/(R + h)² |
| Near the surface | (g₀ − g_h)/g₀ ≈ 2h/R, so g falls by about 2g/R per metre |

**The analysis's numbers** (A10 recomputes each):

| Feature | Result |
|---|---|
| GS apex, 17.5 m/s on 18 m | a = **17.0 m/s²** (**1.74 g**); ω = **0.972 rad/s**; a full circle would take **6.46 s** (f = **0.155 Hz**); inward force **1361 N**; the snow's whole push on level snow **1571 N = 2.00 × weight** (F7 measured 1.91–2.05) |
| Turn rhythm | 1.41 s per turn → **0.709 Hz**; a left-right pair **2.82 s**; 50 direction changes at 1.41 s each → **70.5 s** of turning; turning for 1.41 s on the 18 m arc would sweep **78.5°** |
| U14 racer, 15.0 m/s on 18 m | a = **12.5 m/s²**, **0.735** of the elite racer's; at half the radius, the elite racer's a **doubles** |
| Skidding on level snow | μ = 0.4: friction up to **314 N**; limit on the 18 m arc **8.40 m/s**, on 36 m **11.9 m/s** (× **1.41**); the racer would need μ = **1.74** |
| Lean | the racer **60.1°** from vertical (F7's edge angles are 67–69°); the U14 racer **51.9°** |
| F8's check | 2.2 × body weight of centripetal force at 17.5 m/s needs r = **14.2 m** (under F8's 30 m) |
| The ski-cross bank (12 m, 30°) | design speed **8.24 m/s**; N at design **905 N**; matched angle for 10 m/s **40.4°**; at 6 m/s friction **184 N up the slope** (grip needed **0.231**); at 10 m/s **0.183** down; at 12 m/s **439 N down** (**0.379**); grip limit **12.2 m/s** (flat at the same radius: 6.86) |
| The super-G crest (40 m) | leaves the snow above **19.8 m/s**; at 18 m/s N = **136 N** (**0.173 × weight**); at 24 m/s any crest tighter than **58.8 m** leaves the snow |
| The compression (30 m) at 24 m/s | N = **2320 N** (**2.96 × weight**; F10: mean maximum 2.38, highest 4.43); 3 × weight at **24.2 m/s** |
| g from G, M, R | **9.82 m/s²**; Earth's pull on the 80 kg racer **786 N** |
| At 3000 m | g is **0.0941%** weaker: **924 mGal** (0.0092 m/s²); NOAA's gradient gives **926 mGal**; 2g/R = **0.308 mGal/m** |
| Pole vs equator | 9.832 vs 9.780: **0.532%** of the equator's value; the bank's design speed 8.232 → 8.253 m/s |
| Twice Earth's radius | **2.46 m/s²**, a quarter |
| Two 80 kg racers 2.0 m apart | **1.07 × 10⁻⁷ N** |

**What's physically meaningful:** radii, speeds, periods, frequencies and forces are positive. Friction on a bank carries a direction, stated in words (up or down the slope), never a sign. A crest's N can't be negative: past √(gr) the racer leaves the snow and the model stops. Small changes in g are given as positive "weaker by" amounts.

**What the model leaves out** (said beside the benches): the slope along the hill (A3), the radius and speed changing through a turn, the centre of mass running inside the skis' path (A2), real ski–snow mechanics (A4), air drag, the course's real terrain, and the shape and rotation of the Earth (the equator and pole values include them, F13).

## A6. Lessons: progressive teaching sequence

Every lesson ends with a written reflection, saved for the tutor and printed on the Course Report. Every mission shows disclaimer 1.

### Lesson 1: Gate to Gate (`phys1.uniform-circular-motion`)

1. **Hook:** "Rhea walks the GS with the student. 'FIS lets me set 11 to 15% of the vertical drop as direction changes, with the turning poles at least 10 m apart (F2). This hill drops 400 m, so I set 50. World Cup GS racers average about 17.75 m/s (F5); our model racer holds a steady 17.5 m/s through the turn. Steady speed, so nothing's accelerating, right?' The student's first job: show it isn't."
2. **Objectives:** `period-frequency`, `angular-velocity`, `centripetal-acceleration`, `speed-and-radius`.
3. **Concepts and explanations:**
   - **Turning is accelerating.**
     - *Simple:* velocity has a direction. Through a turn the direction keeps changing, so the racer accelerates even at a steady speed. The acceleration points to the center of the turn: a = v²/r. Divide by 9.8 to give it in g.
     - *Advanced:* in a short time Δt the velocity turns through an angle vΔt/r, so it changes by v × vΔt/r, toward the center. The model treats the turn's apex as part of a circle of radius 18 m, inside the measured 16.7–19.1 m (F7, A2); real turns tighten and open.
     - *Common errors:* leaving v unsquared (`no-square`); multiplying by r (`multiplied`); pointing it forward or outward (choice items).
   - **Period, frequency, angular velocity, rhythm.**
     - *Simple:* a full circle is 2πr long, so one lap would take T = 2πr/v. Frequency f = 1/T counts laps (or turns) per second, in Hz. Angular velocity ω = v/r is the angle swept per second, in rad/s.
     - *Advanced:* a racer never rides the full circle, but the same idea counts turns: elite racers took 1.41 s per turn (F9), so 1 ÷ 1.41 turns per second. A left-right pair is two turns. Over a time t on the arc, the racer sweeps an angle ωt (in radians; × 180/π for degrees).
     - *Common errors:* the half circle (`half-circle`); r for 2πr (`radius-for-circumference`); T and f swapped (`frequency-for-period`, `period-for-frequency`); ω for f (`omega-for-frequency`); one turn for a pair (`one-turn`, `pair-for-turn`); radians left as degrees (`radians-for-degrees`); the distance for the angle (`distance-for-angle`).
   - **Speed and radius.**
     - *Simple:* a = v²/r. A slower racer on the same arc needs less, by the square of the speed ratio; half the radius at the same speed doubles it.
     - *Advanced:* the U14 racer's speed (15.0 m/s, F9) is 0.857 of the elite racer's, but the acceleration is 0.857² ≈ 0.735 of it. Speed counts twice.
     - *Common errors:* scaling a with v, not v² (`linear-not-square`); squaring the radius (`square-the-radius`).
4. **Predict first:** "In the middle of a GS turn at 17.5 m/s, which is bigger: the inward push that turns the racer, or the racer's weight?" (The inward push / The weight / About the same.) It's revealed on the arc bench, where the two arrows are drawn to scale, unlabelled.
5. **Worked example: a different turn.**
   - **Given:** a turn of radius 22 m at 16 m/s.
   - **Acceleration:** a = 16² ÷ 22 = 256 ÷ 22 ≈ 11.6 m/s², toward the center; 11.6 ÷ 9.8 ≈ 1.19 g.
   - **Period:** a full circle would take 2π × 22 ÷ 16 ≈ 8.64 s; the frequency is 1 ÷ 8.64 ≈ 0.116 Hz.
   - **Angular velocity:** ω = 16 ÷ 22 ≈ 0.727 rad/s.
   - **In context:** nobody skis the full circle, but the period tells how fast the direction is changing.
6. **Interactive activity: the arc bench.**
   - Top view of a GS gate and the arc through it. Sliders: speed (10–25 m/s) and radius (8–40 m), with presets "GS apex" (17.5 m/s, 18 m) and "U14" (15.0 m/s, 18 m).
   - A dot skis the arc; its velocity arrow (along the path) and acceleration arrow (to the center) are drawn to scale, unlabelled. Beside it, a side view of the racer with two arrows to the same scale: the weight and the inward push.
   - A **rhythm strip**: left-right turn marks tick past at a chosen time per turn (presets 1.41 s and 1.58 s, F9), with no frequency shown.
   - **Discovery:** the acceleration arrow grows with the square of the speed and shrinks as the radius grows; at the GS apex the inward arrow is longer than the weight arrow.
7. **Guided practice:** `ar-dir`, `ar-acc`, `ar-g`, `ar-omega`, `ar-period`, `ar-freq`, `ar-rhythm`, `ar-pair`, `ar-rule`, `ar-angle`, `ar-u14`, `ar-u14-ratio`, `ar-half-r`, `ar-biggest`, `ar-write` (A7).
8. **Knowledge check:** `kc-ar-1`, `kc-ar-2`, `kc-ar-3`, `kc-ar-4`.
9. **Independent practice:** **"Arc table"** (`p-ar-acc`): a speed of 12–24 m/s (steps of 2) on an arc of 10–40 m (steps of 5): the centripetal acceleration. 49 sheets.
10. **Completion:** badge **Arc Reader**.

### Lesson 2: Grip Isn't Enough (`phys1.flat-turns`)

1. **Hook:** "Rhea: 'On flat snow, when a ski skids, only the snow's sideways grip turns you. So how does a racer pull 1.7 g at 17.5 m/s? Researchers measured about twice body weight in the main part of a GS turn (F7). Check it.'"
2. **Objectives:** `centripetal-force`, `max-speed`, `lean-angle`.
3. **Concepts and explanations:**
   - **What supplies the inward force.**
     - *Simple:* to move on a circle, something must push the skier toward the center with F = mv²/r. On level snow with a skidding ski, the only sideways push is friction from the snow on the skis. There's no "centrifugal force" pushing out.
     - *Advanced:* free-body diagram on level snow (A3): weight down, the snow's push up (N = mg), the snow's grip toward the center. The snow's **whole** push is the hypotenuse of "up mg" and "in mv²/r": m√(g² + a²). For the racer that's about 2.00 × body weight, inside the 1.91–2.05 that researchers measured in the main part of GS turns (F7). Several of these studies were part of research on reducing injuries in ski racing; that's why engineers measure the forces on racers.
     - *Common errors:* the acceleration for the force (`acc-for-force`); the weight for the force (`weight-for-force`); only the inward part (`inward-only`); adding the two parts (`added-components`); a centrifugal force (choice items).
   - **The skidding grip limit.**
     - *Simple:* friction can be at most μN = μmg. Set mv²/r = μmg and the mass cancels: v_max = √(μgr). The grip value 0.4 is a **model value**, not a measurement (A4).
     - *Advanced:* the limit grows with √r: double the radius and it grows √2 ≈ 1.41 times. At 17.5 m/s on 18 m, the racer would need μ = a/g ≈ 1.74, several times any model sliding grip. So skidding can't explain a race turn.
     - *Common errors:* forgetting the root (`no-root`); leaving out g (`forgot-g`) or μ (`forgot-mu`); weight for friction (`weight-for-friction`); dividing by μ (`divided-by-mu`); "twice the radius, twice the speed" (`linear-not-root`); "heavier skiers can go faster" (choice item).
   - **The lean angle, and the carving model.**
     - *Simple:* a skier leans so the snow's whole push points through their center of mass: tan θ = v²/(rg), from vertical.
     - *Advanced:* the racer's lean is tan⁻¹ 1.74 ≈ 60°. The edge angles measured on racers' skis were 67–69° (F7): both say racers are tipped far over. They needn't match: an edge angle is measured on the ski, and the model is simplified. **The model's answer to "how?"** (A4b, a model, not a finding): a carving edge cuts a groove, so the snow can push sideways on the edge like a small bank. Lesson 3 looks at a bank you can see.
     - *Common errors:* the angle from the snow (`angle-from-other-axis`); forgetting tan⁻¹ (`no-inverse`); v for v² (`no-square`).
   - **Where a ski's own radius comes from** is Carve Lab's subject: "Open Carve Lab" (link only, new tab). Disclaimer 3 sits beside the link.
4. **Predict first:** "With a skidding grip of μ = 0.4 (a model value), the fastest steady speed on the 18 m arc is…" (Fast enough for the racer's 17.5 m/s / Well short of 17.5 m/s / It depends on the racer's mass.) It's revealed on the grip bench, where the bars meet; no speed is printed.
5. **Worked example: a different turn.**
   - **Given:** a flat turn of radius 10 m with a skidding grip of μ = 0.3.
   - **The limit:** v_max = √(0.3 × 9.8 × 10) = √29.4 ≈ 5.42 m/s.
   - **A lean:** at 5.0 m/s, tan θ = 5.0² ÷ (10 × 9.8) = 0.255, so θ ≈ 14.3° from vertical.
   - **In context:** 5.0 m/s is under the limit, so skidding grip can hold this turn. A racer's turn is a different story.
6. **Interactive activity: the grip bench.**
   - Top view of a flat turn, and a skier figure seen from behind. Presets: "GS apex" (17.5 m/s, 18 m), "U14" (15.0 m/s), "a 36 m arc". Sliders: speed (5–25 m/s), radius (8–40 m), grip μ (0.2–0.6, labelled "model value"), mass (50–100 kg).
   - Two bars, "grip needed" and "grip available", unnumbered. Past the limit the path straightens off the turn (a drawn dashed line, no crash) and the needed bar is hatched. The figure leans to the matching angle.
   - **Discovery:** the speed where the bars meet rises with the radius, but slower than the radius does; the mass slider moves both bars together; at the GS apex the needed bar runs off the scale.
7. **Guided practice:** `gr-source`, `gr-force`, `gr-fmax`, `gr-vmax`, `gr-vmax-wide`, `gr-ratio`, `gr-mu-need`, `gr-verdict`, `gr-mass`, `gr-push`, `gr-push-x`, `gr-radius`, `gr-lean`, `gr-lean-u14`, `gr-edge`, `gr-carve`, `gr-write` (A7).
8. **Knowledge check:** `kc-gr-1`, `kc-gr-2`, `kc-gr-3`, `kc-gr-4`.
9. **Independent practice:** **"Grip table"** (`p-gr-vmax`): a grip of 0.20–0.60 (steps of 0.05) on a radius of 8–40 m (steps of 4): the skidding grip limit. 81 sheets.
10. **Completion:** badge **Grip Checker**.

### Lesson 3: The Bank (`phys1.banked-turns`)

1. **Hook:** "Rhea takes the student to the ski-cross course. 'Ski cross is known for its banked turns (R1). In the last lesson the snow had to push sideways somehow. Here you can see how: the snow itself is tilted. Our bank is a model: radius 12 m, banked 30°.'"
2. **Objectives:** `banking`, `design-speed`, `off-design`.
3. **Concepts and explanations:**
   - **How a bank pushes inward.**
     - *Simple:* on a bank, the snow's push (the normal force) tilts, and part of it points to the center of the turn.
     - *Advanced:* the matched bank angle for a speed is tan θ = v²/(rg): the same formula as the lean angle. For the GS racer that's 60°: the groove model (Lesson 2, A4b) needs the snow to push as a 60° bank would.
     - *Common errors:* the angle from vertical (`angle-from-other-axis`); forgetting tan⁻¹ (`no-inverse`).
   - **The design speed.**
     - *Simple:* at one speed the tilted push is exactly enough on its own: v_d = √(gr tan θ). There, no friction is needed.
     - *Advanced:* at the design speed N cos θ = mg, so N = mg ÷ cos θ, more than the weight. On this bank the design speed, with no friction at all, is already higher than the skidding limit (μ = 0.4) on flat snow of the same radius.
     - *Common errors:* forgetting the root (`no-root`); sin for tan (`sine-for-tangent`); the flat limit for the design speed (`flat-limit-for-design`); the design speed as the top speed (`design-for-max`); the weight for N (`weight-for-normal`); cos for 1/cos (`cos-for-sec`).
   - **Off the design speed.**
     - *Simple:* faster than v_d, friction must act **down the slope** (toward the inside). Slower, it acts **up the slope**, or the skier slides down the bank.
     - *Advanced:* along the slope f = m(a cos θ − g sin θ); across it N = m(g cos θ + a sin θ). The grip needed is f ÷ N. With grip too, the bank holds speeds far above its design speed: v_max = √(rg (tan θ + μ)/(1 − μ tan θ)).
     - *Common errors:* the whole mv²/r as the friction (`centripetal-for-friction`); N as the friction (`normal-for-friction`); only the weight's slope part (`gravity-part-for-friction`); the available grip for the needed (`available-for-needed`); f ÷ N upside down (`inverted-rate`); the wrong direction (`off-design-direction`).
4. **Predict first:** "On the 30° bank, the speed that needs no friction at all is…" (Faster than the skidding limit on flat snow of the same radius / Slower than it / Zero: only a stopped skier needs no friction.) It's revealed on the bank cross-section.
5. **Worked example: a different bank.**
   - **Given:** a bank of radius 25 m at 35°.
   - **Design speed:** v_d = √(9.8 × 25 × tan 35°) = √171.5 ≈ 13.1 m/s.
   - **Above it:** at 15 m/s the needed inward push is more than the tilted normal force gives, so friction acts down the slope.
   - **In context:** a bigger, steeper bank has a higher design speed.
6. **Interactive activity: the bank cross-section.**
   - A cross-section of the bank, with a bank-angle slider (0–45°), a radius slider (8–25 m, preset 12 m) and a speed slider (4–16 m/s). Presets: "the ski-cross bank" (12 m, 30°), "flat snow" (0°).
   - Weight, normal force and friction arrows, to scale and unlabelled by value; friction's label switches between "up the slope", "down the slope" and "none needed". A "grip needed" bar against the μ = 0.4 line.
   - **Discovery:** at one speed the friction arrow disappears; above it, friction points into the turn; below it, out.
7. **Guided practice:** `bk-design`, `bk-why`, `bk-normal`, `bk-match`, `bk-groove`, `bk-slow-dir`, `bk-slow-f`, `bk-slow-mu`, `bk-fast-dir`, `bk-fast-f`, `bk-fast-mu`, `bk-vmax`, `bk-write` (A7).
8. **Knowledge check:** `kc-bk-1`, `kc-bk-2`, `kc-bk-3`, `kc-bk-4`.
9. **Independent practice:** **"Bank table"** (`p-bk-design`): a radius of 8–20 m (steps of 2) banked at 15–45° (steps of 5): the design speed. 49 sheets.
10. **Completion:** badge **Bank Reader**.

### Lesson 4: The Super-G Crest (`phys1.vertical-circles`)

1. **Hook:** "Super-G courses average 2.3 jumps, and racers enter turns at about 24 m/s (F10). Rhea's super-G rolls over a crest (radius 40 m, a model value) and then drops through a compression (30 m, a model value). 'Where does a racer leave the snow? And how hard does the compression push?'"
2. **Objectives:** `crest-normal`, `compression-normal`, `leave-ground`.
3. **Concepts and explanations:**
   - **The crest.**
     - *Simple:* over a crest, the center of the circle is below the racer. Net force down = mv²/r, so mg − N = mv²/r and N = m(g − v²/r): less than the weight. The racer feels lighter.
     - *Advanced:* "× weight" is N ÷ mg = 1 − v²/(gr). Part of gravity is used to bend the path down, so the snow needs to push less.
     - *Common errors:* ignoring the curve (`no-curve`); adding at a crest (`crest-adds`); giving mv²/r as N (`centripetal-for-normal`); mass for weight (`mass-for-weight`); dividing by g (`divided`).
   - **Leaving the snow.**
     - *Simple:* N can't go below 0. It reaches 0 when v²/r = g: v = √(gr). Faster than that, the racer leaves the snow: the crest becomes a jump.
     - *Advanced:* turned round, at a speed v the tightest crest a racer can stay on is r = v²/g. At 24 m/s that's 58.8 m, so the 40 m crest launches a racer at 24 m/s.
     - *Common errors:* forgetting the root (`no-root`); √(g/r) (`inverted-rate`); half of gr (`half-gr`); v/g for v²/g (`no-square`); the speed for the radius (`speed-for-radius`).
   - **The compression.**
     - *Simple:* at the bottom of a compression the center is above. N − mg = mv²/r, so N = m(g + v²/r): more than the weight.
     - *Advanced:* at 24 m/s through the 30 m compression, about 2.96 × body weight. The largest forces measured on World Cup super-G runs averaged 2.38 × body weight, up to 4.43 (F10). The studies don't say where on the course each maximum happened, so this is a scale check, not a match.
     - *Common errors:* subtracting at a compression (`dip-subtracts`); `no-curve`; `centripetal-for-normal`; using 3g for "3 × weight" (`three-not-two`) or g (`one-not-two`).
4. **Predict first:** "At 24 m/s over the 40 m crest, the snow pushes…" (Less than body weight / More than body weight / Not at all: the racer leaves the snow.) It's revealed on the profile bench.
5. **Worked example: a different skier.**
   - **Given:** a 75 kg skier with gear over a crest of radius 50 m at 16 m/s.
   - **Normal force:** N = 75 × (9.8 − 16² ÷ 50) = 75 × 4.68 = 351 N, against a weight of 735 N.
   - **Leaving the snow:** v = √(9.8 × 50) ≈ 22.1 m/s.
   - **In context:** at 16 m/s the snow still pushes with about half the weight.
6. **Interactive activity: the profile bench.**
   - A side profile of the super-G section: a crest then a compression, with radius sliders (20–100 m each) and a speed slider (10–28 m/s); presets "the crest" (40 m), "the compression" (30 m) and "entry speed" (24 m/s).
   - At the crest's top and the compression's bottom, the weight and normal-force arrows are drawn to scale, and an unnumbered "× weight" bar with a 1 × mark. When N would go below 0, a "leaves the snow" marker shows and a dashed flight path is drawn (drawing only).
   - **Discovery:** the faster the racer, the lighter at the crest and the heavier in the compression; a tighter crest launches at a lower speed.
7. **Guided practice:** `cr-weight`, `cr-crest`, `cr-crest-x`, `cr-why`, `cr-leave`, `cr-22`, `cr-tightest`, `cr-dip`, `cr-dip-x`, `cr-compare`, `cr-dip-3x`, `cr-write` (A7).
8. **Knowledge check:** `kc-cr-1`, `kc-cr-2`, `kc-cr-3`, `kc-cr-4`.
9. **Independent practice:** **"Crest table"** (`p-cr-crest`): a racer and gear of 60–90 kg (steps of 10) over a crest of 30–80 m (steps of 10) at 10–24 m/s (steps of 2), keeping only cases where v² < 0.8gr (well on the snow): the normal force. 132 sheets.
10. **Completion:** badge **Crest Reader**.

### Lesson 5: Gravity on the Mountain (`phys1.gravitation`)

1. **Hook:** "Every number this week used g = 9.8 m/s². The series' next race is at its glacier venue, 3000 m up (fictional). Rhea: 'Is g different up there? Enough to change anything in your report?'"
2. **Objectives:** `law-of-gravitation`, `surface-gravity`, `inverse-square`.
3. **Concepts and explanations:**
   - **The law of gravitation.**
     - *Simple:* every two masses pull on each other: F = Gm₁m₂/d², with G = 6.674 30 × 10⁻¹¹ m³ kg⁻¹ s⁻² (F12) and d the distance between their centers.
     - *Advanced:* for a racer on Earth, d is Earth's radius and F = GMm/R² is their weight. Between two racers, d is a couple of metres and the pull is about 10⁻⁷ N: real, but far too small to notice.
     - *Common errors:* forgetting to square d (`not-squared`); leaving out the racer's mass (`forgot-mass`); km for m (`km-not-m`).
   - **Where g comes from, and how it changes on Earth.**
     - *Simple:* the weight is mg, so g = GM/R² = 9.82 m/s² from NASA's mass and radius (F13). The course's 9.8 is within 0.3% of it. NASA also gives 9.780 m/s² at the equator and 9.832 at the pole (F13): about half a per cent apart (those values include Earth's spin and shape).
     - *Advanced:* one mGal is 10⁻⁵ m/s², the unit geodesists use for small changes in g. NOAA gives g's fall with height near the surface as 0.3086 mGal per metre, derived from experimental data (F14).
     - *Common errors:* the difference for the per cent (`difference-for-percent`); what's left for what changed (`ratio-for-change`); m/s² for mGal (`mgal-units`); dividing by the gradient (`divided`).
   - **The inverse square, from orbit to the mountain.**
     - *Simple:* double the distance from Earth's center and the pull is a quarter; triple it, a ninth.
     - *Advanced:* 3000 m up, the distance is R + h, so g_h = g₀ (R/(R + h))². For small h this is about g₀(1 − 2h/R): g weakens by about 2h/R, 0.094% at 3000 m. The slope 2g/R ≈ 0.308 mGal per metre agrees with NOAA's measured-based 0.3086 (F14). **The analyst's verdict:** a tenth of a per cent changes no speed in the report by anything a course could measure, which is why the lab uses 9.8 m/s² everywhere.
     - *Common errors:* halving for twice the distance (`inverse-not-square`); quadrupling (`inverse-square-flipped`); h/R for 2h/R (`inverse-not-square`).
4. **Predict first:** "At the 3000 m venue, compared with sea level, g is…" (Weaker, by so little that no speed on the course would change noticeably / Weaker, enough to change a racer's speeds / Exactly the same: g doesn't change with height.) It's revealed on the gravity gauge.
5. **Worked example: a 1000 m venue.**
   - **Given:** sea-level g₀ = GM/R² = 9.82 m/s²; a venue 1000 m up (A8).
   - **Inverse square:** g = 9.82 × (6371 ÷ 6372)² ≈ 9.8169 m/s²: weaker by about 0.0031 m/s², or 308 mGal, or 0.031%.
   - **Shortcut:** 2h/R = 2 × 1000 ÷ 6 371 000 ≈ 0.000 314 = 0.031%.
   - **NOAA's gradient:** 0.3086 × 1000 ≈ 309 mGal (F14): the same, to within half a per cent.
   - **In context:** a racer at 1000 m weighs about 0.03% less. Nothing on the course would show it.
6. **Interactive activity: the gravity gauge.**
   - An altitude slider (0–5000 m) and an equator / mid-latitude / pole switch (F13 values), driving a magnified, unnumbered gauge of g whose only marks are words at its two ends, "equator, sea level" and "pole, sea level" (F13), and the bank's design-speed bar from Lesson 3 redrawn with that g.
   - A "distance from Earth's center" slider (1–5 R) shrinks the racer's weight arrow by 1/d², beside an unnumbered 1/d² curve.
   - **Discovery:** climbing 3000 m barely moves the gauge; going from the equator to the pole moves it more than five times as far; the design-speed bar doesn't visibly change; doubling the distance quarters the arrow.
7. **Guided practice:** `gv-earth`, `gv-force`, `gv-two`, `gv-inv-2`, `gv-pct`, `gv-mgal`, `gv-noaa`, `gv-agree`, `gv-slope`, `gv-pole`, `gv-matter`, `gv-write` (A7).
8. **Knowledge check:** `kc-gv-1`, `kc-gv-2`, `kc-gv-3`.
9. **Independent practice:** **"Venue table"** (`p-gv-alt`): a venue 500–4000 m up (steps of 250 m, leaving out the worked example's 1000 m and the guided 3000 m): how many mGal weaker g is than at sea level (inverse square). 13 sheets. NOAA's linear estimate lands inside every sheet's window, so either method is right.
10. **Completion:** badge **Mountain Gravimeter**.

## A7. Question bank (every question)

- **Number answers** are typed with their unit ("17.0 m/s²", "6.46 s", "0.709 Hz", "0.972 rad/s", "1361 N", "60.1°"). They're accepted within ±1% (at least ±0.01) in any unit of the right kind: Hz and rev/s are the same kind; km/h is a velocity. The prompt asks for three significant figures where the answer isn't exact.
- **Plain numbers** (`ar-g`, `ar-u14-ratio`, `ar-half-r`, `gr-ratio`, `gr-mu-need`, `gr-push-x`, `bk-slow-mu`, `bk-fast-mu`, `cr-crest-x`, `cr-dip-x`, `gv-pct`, `gv-mgal`, `gv-noaa`, `gv-slope`, `gv-pole`, `kc-gv-1`, `kc-gv-2`) have the same window. The prompt names what the number is ("in g", "a per cent", "in mGal").
- **Missing units** get "Add the unit (for example m/s²)." and aren't counted as a try. **A unit of the wrong kind** is wrong, with code `wrong-unit`.
- **Directions** (friction up or down the slope; the acceleration's direction) are choice items, never signs.
- **Rounded model values:** where a prompt shows a rounded value (17.0 m/s², 6.46 s, 0.972 rad/s, 12.5 m/s², 11.9 and 8.40 m/s, 1361 N, 1571 N, 184 N and 799 N, 439 N and 1159 N, 136 N, 2320 N, 9.82 m/s²), the key is computed from the value shown, and A10 checks it's within the window of the exact one.
- Every drawing an item refers to is on screen with it. Choice options are shuffled; A10 lists the right one first.
- **Articles:** generated prompts use "an" before a number read with a vowel sound ("an 80 kg racer", "an 18 m arc", "an 8.0 m/s skier"). Final prompts are worded "A racer and gear of {m} kg" to avoid the question.

### Lesson 1: Gate to Gate

| ID | Skill | Level | Type | Prompt | Answer | Hints 1 → 3 | Solution | Traps (value → code → feedback) |
|---|---|---|---|---|---|---|---|---|
| `ar-dir` | centripetal-acceleration | Foundation | choice | The racer holds a steady 17.5 m/s through the turn's apex. Which way does their acceleration point? | toward the center of the turn | 1. Is the velocity changing? 2. Its direction is. 3. The change points into the turn. | The direction keeps bending toward the center, so a points to the center. | forward → "Steady speed: no forward acceleration." · outward → "Nothing pulls outward; the path bends in." · none → "Changing direction is accelerating." |
| `ar-acc` | centripetal-acceleration | Foundation | quantity | The turn's apex is modelled as an arc of radius 18 m (A2). At a steady 17.5 m/s, the racer's centripetal acceleration? | 17.0 m/s² (17.01) | 1. a = v²/r. 2. Square the speed first. 3. 306.25 ÷ 18. | 17.5² ÷ 18 ≈ 17.0 m/s². | 0.972 → `no-square` → "Square the speed." · 5512.5 → `multiplied` → "Divide by the radius." |
| `ar-g` | centripetal-acceleration | Application | number | 17.0 m/s² is how many g? (g = 9.8 m/s²) | 1.74 | 1. Divide by g. 2. 17.0 ÷ 9.8. 3. More than 1. | 17.0 ÷ 9.8 ≈ 1.74 g. | 166.7 → `multiplied` → "Divide by 9.8." · 0.576 → `inverted-rate` → "a ÷ g, not g ÷ a." |
| `ar-omega` | angular-velocity | Foundation | quantity | The racer's angular velocity around the arc's center? | 0.972 rad/s | 1. v = ωr. 2. ω = v/r. 3. 17.5 ÷ 18. | 17.5 ÷ 18 ≈ 0.972 rad/s. | 315 → `multiplied` → "ω = v ÷ r." · 1.03 → `inverted-rate` → "Speed over radius." · 17.0 → `acc-for-omega` → "That's a = v²/r." |
| `ar-period` | period-frequency | Foundation | quantity | If the racer kept going around the whole 18 m circle at 17.5 m/s, how long would one lap take? | 6.46 s | 1. Distance ÷ speed. 2. A full circle is 2πr. 3. 2π × 18 ÷ 17.5. | 113.1 m ÷ 17.5 m/s ≈ 6.46 s. | 3.23 → `half-circle` → "A full lap is 2πr." · 1.03 → `radius-for-circumference` → "The distance is 2πr, not r." · 0.155 → `frequency-for-period` → "That's laps per second." |
| `ar-freq` | period-frequency | Foundation | quantity | The period is 6.46 s. The frequency? | 0.155 Hz | 1. f = 1/T. 2. Laps per second. 3. 1 ÷ 6.46. | 1 ÷ 6.46 ≈ 0.155 Hz. | 6.46 → `period-for-frequency` → "That's the period. Take 1 over it." · 0.972 → `omega-for-frequency` → "That's ω in rad/s." |
| `ar-rhythm` | period-frequency | Application | quantity | Elite racers took 1.41 s per turn on medium-steep GS terrain (F9). How many turns per second is that? | 0.709 Hz | 1. Turns per second = 1 ÷ seconds per turn. 2. 1 ÷ 1.41. | ≈ 0.709 turns per second (Hz). | 1.41 → `period-for-frequency` → "That's seconds per turn." · 0.355 → `pair-for-turn` → "That's left-right pairs per second." |
| `ar-pair` | period-frequency | Foundation | quantity | A left turn and a right turn make one pair. At 1.41 s per turn, how long does one pair take? | 2.82 s | 1. A pair is two turns. 2. 2 × 1.41. | 2.82 s. | 1.41 → `one-turn` → "A pair is two turns." · 0.709 → `frequency-for-period` |
| `ar-rule` | period-frequency | Application | quantity | Rhea set 50 direction changes, inside FIS's 11%–15% of the 400 m drop (F2). If each took 1.41 s, how long would the racer spend turning? | 70.5 s | 1. Number of turns × time per turn. 2. 50 × 1.41. | 70.5 s. (A model: real turns vary, F3.) | 35.5 → `frequency-for-period` → "Multiply by the time per turn." · 141 → `pair-for-turn` → "Each direction change is one turn." |
| `ar-angle` | angular-velocity | Challenge | quantity | ω = 0.972 rad/s. If the racer spent a whole 1.41 s on the 18 m arc, through how many degrees would they turn? | 78.5° | 1. Angle = ωt. 2. 0.972 × 1.41 in radians. 3. × 180/π. | 1.37 rad × 57.3 ≈ 78.5°. (A model: no real turn stays on one arc.) | 1.37 → `radians-for-degrees` → "That's in radians. Convert to degrees." · 24.7 → `distance-for-angle` → "That's the distance in metres, v × t." |
| `ar-u14` | speed-and-radius | Application | quantity | A U14 racer moves at 15.0 m/s (54.00 km/h, F9) on the same 18 m arc. Their acceleration? | 12.5 m/s² | 1. a = v²/r. 2. 225 ÷ 18. | 12.5 m/s². | 17.0 → `same-acc` → "The speed changed." · 0.833 → `no-square` |
| `ar-u14-ratio` | speed-and-radius | Application | number | 12.5 m/s² ÷ 17.0 m/s²: what fraction of the elite racer's acceleration does the U14 racer need? | 0.735 | 1. Divide. 2. Compare with 15 ÷ 17.5. 3. It's the square of that. | 12.5 ÷ 17.0 ≈ 0.735 = (15 ÷ 17.5)². | 0.857 → `linear-not-square` → "a has v²: square the speed ratio." · 1.36 → `inverted-rate` |
| `ar-half-r` | speed-and-radius | Application | number | At 17.5 m/s on an arc half as wide (9 m), how many times the acceleration? | 2 | 1. a = v²/r. 2. r is on the bottom, once. | Half the radius, twice the acceleration. | 4 → `square-the-radius` → "Only v is squared." · 0.5 → `inverted-rate` |
| `ar-biggest` | speed-and-radius | Application | choice | Which needs the biggest acceleration? | 15 m/s on a 12 m arc | 1. Compute v²/r for each. 2. Speed is squared, radius isn't. | 18.75, 17.0, 16.5 and 16.0 m/s². | each wrong option → `speed-only` → "Compute v²/r: the fastest isn't always the biggest." |
| `ar-write` | speed-and-radius | Application | written | Rhea asked: "steady speed, so nothing's accelerating?" Answer, and say which changes a turn's demand more, the speed or the radius. Then reflect: where have you felt a turn "pull" harder? | — (model answer: the direction changes, so the racer accelerates toward the center; a = v²/r, so speed counts squared) | — | — | — |
| `kc-ar-1` | centripetal-acceleration | Foundation | quantity | 20 m/s on a 30 m arc. Acceleration? | 13.3 m/s² | | 400 ÷ 30. | 0.667 → `no-square` · 12000 → `multiplied` |
| `kc-ar-2` | period-frequency | Foundation | quantity | A racer takes 1.5 s per turn. Turns per second? | 0.667 Hz | | 1 ÷ 1.5. | 1.5 → `period-for-frequency` |
| `kc-ar-3` | angular-velocity | Foundation | quantity | 18 m/s on a 24 m arc. Angular velocity? | 0.750 rad/s | | 18 ÷ 24. | 432 → `multiplied` · 1.33 → `inverted-rate` |
| `kc-ar-4` | speed-and-radius | Application | choice | Same arc, twice the speed. The acceleration is… | four times as big | | a = v²/r. | twice / the same / half → `linear-not-square` → "Speed is squared." |

### Lesson 2: Grip Isn't Enough

| ID | Skill | Level | Type | Prompt | Answer | Hints 1 → 3 | Solution | Traps |
|---|---|---|---|---|---|---|---|---|
| `gr-source` | centripetal-force | Foundation | choice | On level snow with a skidding ski, what pushes the skier toward the center of the turn? | the snow's sideways grip on the skis (friction) | 1. Which forces act? 2. Weight and the snow's push up are vertical. 3. The only sideways one. | Friction is the only sideways force. | centrifugal → `centrifugal` → "Nothing pushes out; something must push in." · gravity / speed → "Gravity is vertical, and speed isn't a force." |
| `gr-force` | centripetal-force | Foundation | quantity | The 80 kg racer and gear at the apex, a = 17.0 m/s². Inward force needed? | 1361 N | 1. F = ma. 2. 80 × 17.0. | ≈ 1361 N. | 17.0 → `acc-for-force` → "That's a. Multiply by the mass." · 77.8 → `no-square` · 784 → `weight-for-force` → "That's the weight." |
| `gr-fmax` | centripetal-force | Application | quantity | With a skidding grip of μ = 0.4 (a model value), the most sideways grip the snow can give on level snow? | 314 N (313.6) | 1. f ≤ μN. 2. On level snow N = mg. 3. 0.4 × 80 × 9.8. | 0.4 × 784 ≈ 314 N. | 32 → `forgot-g` → "N = mg: × 9.8." · 784 → `weight-for-friction` → "× μ." · 1960 → `divided-by-mu` → "Multiply by μ." |
| `gr-vmax` | max-speed | Application | quantity | The skidding grip limit on the 18 m arc at μ = 0.4? | 8.40 m/s | 1. μmg = mv²/r. 2. The mass cancels: v = √(μgr). 3. √(0.4 × 9.8 × 18). | √70.56 ≈ 8.40 m/s. | 70.6 → `no-root` → "Take the square root." · 2.68 → `forgot-g` · 13.3 → `forgot-mu` → "Grip is μ, not 1." |
| `gr-vmax-wide` | max-speed | Application | quantity | The same grip on an arc twice as wide, 36 m? | 11.9 m/s | 1. v = √(μgr). 2. r = 36. | √141.1 ≈ 11.9 m/s. | 141 → `no-root` · 8.40 → `same-limit` → "Use the new radius." · 16.8 → `linear-not-root` → "Twice the radius isn't twice the speed." |
| `gr-ratio` | max-speed | Challenge | number | 11.9 m/s ÷ 8.40 m/s: how many times faster can the 36 m arc be held? | 1.41 | 1. Divide. 2. The radius doubled. 3. It's √2. | ≈ 1.41 = √2. | 2 → `linear-not-root` → "v grows with √r." · 0.707 → `inverted-rate` |
| `gr-mu-need` | max-speed | Application | number | To skid around the 18 m arc at 17.5 m/s, what grip would the racer need? (μ = a/g, with a = 17.0 m/s²) | 1.74 | 1. μmg = ma. 2. μ = a ÷ g. 3. 17.0 ÷ 9.8. | ≈ 1.74. | 0.576 → `inverted-rate` · 17.0 → `forgot-g` → "Divide by g." |
| `gr-verdict` | max-speed | Application | choice | Can skidding grip (model values 0.3–0.5) hold the racer's 17.5 m/s on the 18 m arc? | no: it would need a grip of about 1.74, several times the model's 0.3–0.5 | 1. Compare 1.74 with 0.5. | 1.74 > 3 × 0.5. | yes, 0.4 is plenty / yes, speed adds grip / can't tell without the mass → `grip-enough` → "Compare the grip needed, 1.74, with 0.3–0.5." |
| `gr-mass` | max-speed | Application | choice | A heavier skier on the same 18 m arc, same snow. Their skidding grip limit is… | the same: the mass cancels from v = √(μgr) | 1. Write μmg = mv²/r. 2. Divide by m. | Both sides have m. | lower / higher / zero → `mass-matters` → "Mass is on both sides." |
| `gr-push` | centripetal-force | Challenge | quantity | On level snow the snow pushes up with the weight, 784 N, and inward with 1361 N. The size of its whole push? | 1571 N | 1. The two pushes are at right angles. 2. Pythagoras. 3. √(784² + 1361²). | ≈ 1571 N. | 1361 → `inward-only` → "Add the up push too, at right angles." · 2145 → `added-components` → "They're at right angles: use Pythagoras, not addition." |
| `gr-push-x` | centripetal-force | Application | number | 1571 N ÷ 784 N: the snow's push in body weights? Compare with the 1.91–2.05 researchers measured in the main part of GS turns (F7). | 2.00 | 1. Divide by the weight. | ≈ 2.00 × body weight: inside F7's range. (A3: level-snow model; a check, not a match.) | 1.74 → `inward-only` · 2.74 → `added-components` |
| `gr-radius` | centripetal-force | Challenge | quantity | A case study measured peak centripetal forces of about 2.2 × body weight at turn speeds near 17.5 m/s (F8). What radius gives mv²/r = 2.2 mg at 17.5 m/s? | 14.2 m | 1. mv²/r = 2.2mg. 2. r = v² ÷ (2.2g). 3. 306.25 ÷ 21.56. | ≈ 14.2 m, a tighter part of the turn than the 18 m apex, and inside F8's 30 m. | 31.3 → `forgot-g` · 7.95 → `no-square` |
| `gr-lean` | lean-angle | Application | quantity | The racer at 17.5 m/s on the 18 m arc: lean from vertical? (tan θ = v²/(rg)) | 60.1° | 1. tan θ = a ÷ g. 2. tan θ = 1.74. 3. tan⁻¹. | tan⁻¹ 1.736 ≈ 60.1°. | 29.9 → `angle-from-other-axis` → "Measure from vertical." · 1.74 → `no-inverse` → "That's tan θ. Take tan⁻¹." · 5.67 → `no-square` |
| `gr-lean-u14` | lean-angle | Application | quantity | The U14 racer at 15.0 m/s on the same arc: lean from vertical? | 51.9° | 1. tan θ = v²/(rg). 2. 225 ÷ 176.4. 3. tan⁻¹. | tan⁻¹ 1.276 ≈ 51.9°. | 38.1 → `angle-from-other-axis` · 1.28 → `no-inverse` · 60.1 → `same-acc` → "The speed changed." |
| `gr-edge` | lean-angle | Challenge | choice | The model's lean is 60°. Researchers measured edge angles of 67–69° on racers' skis (F7). What's the best reading? | both say racers are tipped far over, well past 45°; they needn't match, because an edge angle is measured on the ski and the model is simplified | 1. What does each angle measure? 2. What did the model leave out (A2, A3)? | Same story, different measurements. | "the model must be wrong" → `exact-match` → "A model is a check, not a copy." · "racers lean less" → `misread-compare` · "edge angle = radius" → `angle-for-radius` |
| `gr-carve` | centripetal-force | Application | choice | Skidding grip can't supply 1.74 g. What's the model's explanation for a carving racer? | a carving edge cuts a groove, so the snow can push sideways on the edge like a small bank (a model) | 1. What else can push sideways? 2. A tilted surface. | The groove acts as a small bank (A4b): Lesson 3. | centrifugal → `centrifugal` · "speed adds grip" → `speed-adds-grip` · "gravity pulls toward the gate" → `gravity-sideways` |
| `gr-write` | centripetal-force | Application | written | Explain to Rhea where "about twice body weight" comes from, and why a skid can't explain a race turn. | — (model: up push mg and inward push ma ≈ 1.74 mg combine to ≈ 2.0 mg; skidding grip of 0.3–0.5 is far less than 1.74) | — | — | — |
| `kc-gr-1` | max-speed | Foundation | quantity | Flat turn, r = 20 m, μ = 0.3. Skidding grip limit? | 7.67 m/s | | √58.8. | 58.8 → `no-root` · 14.0 → `forgot-mu` |
| `kc-gr-2` | centripetal-force | Foundation | quantity | A 70 kg skier at 10 m/s on a 25 m arc. Inward force? | 280 N | | 70 × 100 ÷ 25. | 28 → `no-square` · 4.0 → `acc-for-force` |
| `kc-gr-3` | lean-angle | Application | quantity | 14 m/s on a 25 m arc. Lean from vertical? | 38.7° | | tan⁻¹(196 ÷ 245). | 51.3 → `angle-from-other-axis` · 0.800 → `no-inverse` |
| `kc-gr-4` | centripetal-force | Foundation | choice | On level snow, a skidding skier's inward force comes from… | the snow's grip on the skis | | | centrifugal force / the poles / air → `centrifugal` → "Only the snow's grip acts sideways." |

### Lesson 3: The Bank

| ID | Skill | Level | Type | Prompt | Answer | Hints 1 → 3 | Solution | Traps |
|---|---|---|---|---|---|---|---|---|
| `bk-design` | design-speed | Application | quantity | The ski-cross bank: radius 12 m, banked 30° (model values). Its design speed? | 8.24 m/s | 1. v = √(gr tan θ). 2. tan 30° = 0.577. 3. √67.9. | ≈ 8.24 m/s. | 67.9 → `no-root` · 6.86 → `flat-limit-for-design` → "That's the flat skidding limit, with μ." · 7.67 → `sine-for-tangent` → "Use tan θ." |
| `bk-why` | banking | Foundation | choice | How does a bank help turn a skier? | the tilted snow's push has a part that points toward the center | 1. Draw N on the bank. | N tilts with the snow. | each wrong option → `bank-myth` → "Draw the normal force on the tilted snow." |
| `bk-normal` | design-speed | Challenge | quantity | At the design speed no friction acts. The normal force on the 80 kg racer? (N cos θ = mg) | 905 N | 1. Vertical: N cos θ = mg. 2. N = 784 ÷ cos 30°. | ≈ 905 N. | 784 → `weight-for-normal` → "On a bank N > mg." · 679 → `cos-for-sec` → "Divide by cos θ." |
| `bk-match` | banking | Application | quantity | What bank angle would match 10 m/s on a 12 m radius? | 40.4° | 1. tan θ = v²/(rg). 2. 100 ÷ 117.6. 3. tan⁻¹. | tan⁻¹ 0.850 ≈ 40.4°. | 49.6 → `angle-from-other-axis` · 0.850 → `no-inverse` |
| `bk-groove` | banking | Application | choice | The matched bank angle for the GS racer (17.5 m/s, 18 m) equals their lean from Lesson 2, about 60°. Why? | both come from tan θ = v²/(rg): the snow's push has to point along the skier's lean | 1. Write both formulas. | Same formula, same angle. | each wrong option → `bank-myth` |
| `bk-slow-dir` | off-design | Application | choice | A skier rides the bank at 6 m/s (design 8.24 m/s). Friction must act… | up the slope, toward the outside of the turn | 1. Slower than design. 2. The bank pushes in too much. | Without friction the skier would slide down the bank. | down / none / forward → `off-design-direction` → "Below the design speed, friction holds the skier up the bank." |
| `bk-slow-f` | off-design | Challenge | quantity | How much friction at 6 m/s (up the slope)? f = m(g sin θ − a cos θ) | 184 N | 1. a = 36 ÷ 12 = 3.0. 2. 80 × (4.9 − 2.60). | ≈ 184 N. | 240 → `centripetal-for-friction` → "The bank supplies part of mv²/r." · 392 → `gravity-part-for-friction` → "Take off the inward part." |
| `bk-slow-mu` | off-design | Challenge | number | At 6 m/s, f = 184 N and N = 799 N. Grip needed (f ÷ N)? | 0.231 | 1. f ÷ N. 2. 184 ÷ 799. | ≈ 0.231, under the model 0.4. | 0.4 → `available-for-needed` · 4.34 → `inverted-rate` |
| `bk-fast-dir` | off-design | Application | choice | At 12 m/s (design 8.24 m/s), friction must act… | down the slope, toward the inside of the turn | 1. Faster than design. 2. The bank isn't enough. | Friction adds inward push. | up / none / straight down → `off-design-direction` |
| `bk-fast-f` | off-design | Challenge | quantity | How much friction at 12 m/s (down the slope)? f = m(a cos θ − g sin θ) | 439 N | 1. a = 144 ÷ 12 = 12. 2. 80 × (10.39 − 4.9). | ≈ 439 N. | 960 → `centripetal-for-friction` · 1159 → `normal-for-friction` → "That's N." |
| `bk-fast-mu` | off-design | Challenge | number | At 12 m/s, f = 439 N and N = 1159 N. Grip needed? | 0.379 | 1. f ÷ N. | ≈ 0.379: just under the model's 0.4. | 0.4 → `available-for-needed` · 0.560 → `weight-for-normal` → "Use N, not mg." |
| `bk-vmax` | off-design | Challenge | quantity | The bank's grip limit with μ = 0.4: v = √(rg (tan θ + μ)/(1 − μ tan θ))? | 12.2 m/s | 1. tan 30° = 0.577. 2. (0.977)/(0.769). 3. √(117.6 × 1.27). | ≈ 12.2 m/s, against 6.86 on flat snow of the same radius. | 6.86 → `flat-limit-for-design` · 8.24 → `design-for-max` → "That's where no friction is needed." |
| `bk-write` | banking | Application | written | Rhea asks why ski-cross courses bank their turns. Answer with the design speed and what friction does above and below it. | — (model: the tilted push turns the skier at 8.24 m/s with no friction; above, friction pushes in; below, it holds the skier up) | — | — | — |
| `kc-bk-1` | design-speed | Foundation | quantity | A bank of radius 20 m at 35°. Design speed? | 11.7 m/s | | √(9.8 × 20 × tan 35°). | 137 → `no-root` · 10.6 → `sine-for-tangent` |
| `kc-bk-2` | banking | Application | quantity | Bank angle to match 9 m/s on a 15 m radius? | 28.9° | | tan⁻¹(81 ÷ 147). | 61.1 → `angle-from-other-axis` · 0.551 → `no-inverse` |
| `kc-bk-3` | off-design | Foundation | choice | 10 m/s on the 12 m, 30° bank (design 8.24 m/s). Friction acts… | down the slope | | Above design. | up / none / depends on mass → `off-design-direction` |
| `kc-bk-4` | design-speed | Application | quantity | A 70 kg skier at the design speed of a 20° bank. Normal force? | 730 N | | 686 ÷ cos 20°. | 686 → `weight-for-normal` · 645 → `cos-for-sec` |

### Lesson 4: The Super-G Crest

| ID | Skill | Level | Type | Prompt | Answer | Hints 1 → 3 | Solution | Traps |
|---|---|---|---|---|---|---|---|---|
| `cr-weight` | crest-normal | Foundation | quantity | The 80 kg racer and gear's weight? | 784 N | 1. W = mg. 2. 80 × 9.8. | 784 N. | 80 → `mass-for-weight` → "Weight is mg, in N." · 8.16 → `divided` |
| `cr-crest` | crest-normal | Application | quantity | Over the 40 m crest at 18 m/s, the normal force? N = m(g − v²/r) | 136 N | 1. v²/r = 324 ÷ 40 = 8.1. 2. 9.8 − 8.1. 3. × 80. | 80 × 1.7 = 136 N. | 784 → `no-curve` → "The path curves: subtract v²/r." · 1432 → `crest-adds` → "At a crest the center is below: subtract." · 648 → `centripetal-for-normal` |
| `cr-crest-x` | crest-normal | Application | number | 136 N ÷ 784 N: the racer's "× weight" over the crest? | 0.173 | 1. Divide. | ≈ 0.173: very light. | 1.83 → `crest-adds` · 0.827 → `centripetal-for-normal` |
| `cr-why` | crest-normal | Foundation | choice | Why does the snow push less over a crest? | part of gravity is used to bend the path downward, so the snow needs to push up less | 1. The net force points to the center: down. | mg − N = mv²/r. | each wrong option → `weight-changes` → "The racer's mass and weight don't change." |
| `cr-leave` | leave-ground | Application | quantity | Above what speed would the racer leave the snow over the 40 m crest? | 19.8 m/s | 1. N = 0. 2. g = v²/r. 3. √(9.8 × 40). | √392 ≈ 19.8 m/s. | 392 → `no-root` · 0.495 → `inverted-rate` → "√(gr), not √(g/r)." · 14.0 → `half-gr` |
| `cr-22` | leave-ground | Application | choice | A racer crosses the 40 m crest at 22 m/s. Does the model keep them on the snow? | no: 22 m/s is faster than the crest's 19.8 m/s, so the model racer leaves the snow | 1. Compare with √(gr). | 22 > 19.8. | each wrong option → `same-limit` → "Compare the speed with √(gr) for this crest." |
| `cr-tightest` | leave-ground | Challenge | quantity | At 24 m/s, the tightest crest a racer can stay on? (r = v²/g) | 58.8 m | 1. N = 0 at v²/r = g. 2. r = v²/g. 3. 576 ÷ 9.8. | ≈ 58.8 m: the 40 m crest is tighter, so at 24 m/s it's a jump. | 2.45 → `no-square` · 0.0170 → `inverted-rate` · 24 → `speed-for-radius` |
| `cr-dip` | compression-normal | Application | quantity | Through the 30 m compression at 24 m/s? N = m(g + v²/r) | 2320 N | 1. v²/r = 576 ÷ 30 = 19.2. 2. 9.8 + 19.2. 3. × 80. | 80 × 29.0 = 2320 N. | 784 → `no-curve` · 752 → `dip-subtracts` → "At a compression the center is above: add." · 1536 → `centripetal-for-normal` |
| `cr-dip-x` | compression-normal | Application | number | 2320 N ÷ 784 N? | 2.96 | | ≈ 2.96 × weight. | 0.959 → `dip-subtracts` · 1.96 → `centripetal-for-normal` |
| `cr-compare` | compression-normal | Application | choice | On World Cup super-G runs, the largest force on each racer averaged 2.38 × body weight, and the highest was 4.43 (F10). How does the model's 2.96 compare? | it's inside the range measured on World Cup super-G (mean maximum 2.38, highest 4.43 × body weight), but the studies don't say where each maximum happened | 1. Is 2.96 between 2.38 and 4.43? 2. What did F10 measure? | A scale check, not a match. | "proves compressions are 30 m" → `exact-match` · "far more than measured" → `misread-compare` · "model is wrong" → `exact-match` |
| `cr-dip-3x` | compression-normal | Challenge | quantity | At what speed would the 30 m compression push with 3 × body weight? | 24.2 m/s | 1. N = 3mg. 2. So v²/r = 2g. 3. √(2 × 9.8 × 30). | ≈ 24.2 m/s. | 588 → `no-root` · 29.7 → `three-not-two` → "N = mg + mv²/r: v²/r is 2g, not 3g." · 17.1 → `one-not-two` |
| `cr-write` | leave-ground | Application | written | Rhea asks why super-G crests turn into jumps at speed. Explain with v = √(gr), and say what happens to the push in the compression after. | — (model: above √(gr) the snow can't bend the path enough; a faster racer leaves the snow sooner, and the compression pushes harder) | — | — | — |
| `kc-cr-1` | crest-normal | Foundation | quantity | A 70 kg skier over a 49 m crest at 14 m/s. N? | 406 N | | 70(9.8 − 4.0). | 966 → `crest-adds` · 686 → `no-curve` |
| `kc-cr-2` | compression-normal | Foundation | quantity | A 70 kg skier through a 25 m compression at 20 m/s. N? | 1806 N | | 70(9.8 + 16). | 434 → `dip-subtracts` · 686 → `no-curve` |
| `kc-cr-3` | leave-ground | Application | quantity | Leave-the-snow speed over a 90 m crest? | 29.7 m/s | | √882. | 882 → `no-root` · 0.330 → `inverted-rate` |
| `kc-cr-4` | compression-normal | Foundation | choice | Where is the snow's push biggest? | at the bottom of a compression | | N = m(g + v²/r). | crest / flat / same → `crest-adds` → "In a compression the snow adds the inward push." |

### Lesson 5: Gravity on the Mountain

| ID | Skill | Level | Type | Prompt | Answer | Hints 1 → 3 | Solution | Traps |
|---|---|---|---|---|---|---|---|---|
| `gv-earth` | surface-gravity | Application | quantity | From G = 6.6743 × 10⁻¹¹ (F12), Earth's mass 5.9722 × 10²⁴ kg and radius 6.371 × 10⁶ m (F13): g = GM/R²? | 9.82 m/s² | 1. Square R first. 2. GM = 3.986 × 10¹⁴. 3. ÷ 4.059 × 10¹³. | ≈ 9.82 m/s², NASA's mean (F13). | 6.26 × 10⁷ → `not-squared` → "Square the radius." · 9.82 × 10⁶ → `km-not-m` → "Use metres." |
| `gv-force` | law-of-gravitation | Application | quantity | With F = GMm/R², Earth's pull on the 80 kg racer and gear? | 786 N | 1. g × m. 2. Or the whole formula. | ≈ 786 N: their weight. | 9.82 → `forgot-mass` → "Multiply by the 80 kg." · 5.01 × 10⁹ → `not-squared` |
| `gv-two` | law-of-gravitation | Application | choice | Two 80 kg racers stand 2.0 m apart in the start area. Their pull on each other, F = Gm₁m₂/d², is… | about 10⁻⁷ N: far too small to notice | 1. G is 6.67 × 10⁻¹¹. 2. × 6400 ÷ 4. | ≈ 1.07 × 10⁻⁷ N. | about 1 N / about 800 N / exactly zero → `big-g-small` → "Work it out: G is tiny, and the masses are only 80 kg." |
| `gv-inv-2` | inverse-square | Application | quantity | Twice as far from Earth's center as the surface (2R), with g₀ = 9.82 m/s²: g there? | 2.46 m/s² | 1. F ∝ 1/d². 2. (1/2)² = 1/4. 3. 9.82 ÷ 4. | ≈ 2.46 m/s², a quarter. | 4.91 → `inverse-not-square` → "Square the distance ratio." · 39.3 → `inverse-square-flipped` |
| `gv-pct` | inverse-square | Application | number | At the glacier venue, 3000 m up, the distance from Earth's center is R + 3000 m. By what per cent is g weaker than at sea level? | 0.0941 (%) | 1. g_h ÷ g₀ = (R/(R + h))². 2. Or the shortcut 2h/R. 3. × 100 for a per cent. | 1 − (6371/6374)² ≈ 0.000 941 = 0.0941%. | 0.0471 → `inverse-not-square` → "The distance is squared: 2h/R, not h/R." · 99.9 → `ratio-for-change` → "That's what's left. The question asks how much weaker." |
| `gv-mgal` | surface-gravity | Application | number | How many mGal weaker is that? (g₀ = 9.82 m/s²; 1 mGal = 10⁻⁵ m/s²) | 924 | 1. Δg = g₀ × 0.000 941. 2. In m/s², then ÷ 10⁻⁵. | 0.00924 m/s² = 924 mGal. | 462 → `inverse-not-square` · 0.00924 → `mgal-units` → "That's m/s². ÷ 10⁻⁵ for mGal." |
| `gv-noaa` | surface-gravity | Application | number | NOAA gives g's fall near the surface as 0.3086 mGal per metre (F14). Over 3000 m? | 926 (mGal) | 1. Per metre × metres. 2. 0.3086 × 3000. | ≈ 926 mGal. | 9721 → `divided` → "Multiply by the height." · 0.00926 → `mgal-units` |
| `gv-agree` | inverse-square | Application | choice | The inverse square gave 924 mGal; NOAA's gradient, derived from experimental data, gives 926. Do they agree? | yes: 924 and 926 mGal differ by about 0.2%, so the inverse square predicts NOAA's measured-based gradient | 1. How far apart, as a per cent? | 2 ÷ 924 ≈ 0.2%. | each wrong option → `misread-compare` |
| `gv-slope` | inverse-square | Challenge | number | Near the surface, g weakens by about 2g/R per metre. With g = 9.82 m/s² and R = 6.371 × 10⁶ m, how many mGal per metre is that? | 0.308 | 1. 2 × 9.82 ÷ 6.371 × 10⁶ in m/s² per m. 2. ÷ 10⁻⁵. | 3.08 × 10⁻⁶ m/s² per m = 0.308 mGal/m, against NOAA's 0.3086 (F14). | 0.154 → `inverse-not-square` → "The 2 comes from the square." · 3.08 × 10⁻⁶ → `mgal-units` |
| `gv-pole` | surface-gravity | Application | number | NASA gives g = 9.780 m/s² at the equator and 9.832 at the pole (F13). The pole's is how many per cent bigger than the equator's? | 0.532 (%) | 1. Difference ÷ the equator's value. 2. 0.052 ÷ 9.780. 3. × 100. | ≈ 0.532%. | 0.052 → `difference-for-percent` → "Divide by 9.780, then × 100." · 100.5 → `ratio-for-change` |
| `gv-matter` | surface-gravity | Challenge | choice | With the pole's g, the ski-cross bank's design speed is 8.253 m/s; with the equator's, 8.232 m/s. Does the change in g matter for the course? | no: the bank's design speed changes by about 0.02 m/s, much less than the 1% the course's answers allow, so 9.8 m/s² is fine everywhere | 1. How big is 0.02 next to 8.24? | 0.26%: lost in the course's rounding, and the altitude effect is smaller still. | each wrong option → `misread-compare` |
| `gv-write` | surface-gravity | Application | written | Rhea asked whether g at the glacier venue changes the report. Answer with the per cent you found, and say where g comes from. Would g at our own 2,400 m start change anything? | — (model: g = GM/R²; 3000 m up it's about 0.09% weaker, less than the pole–equator half per cent; neither changes any number in the report) | — | — | — |
| `kc-gv-1` | inverse-square | Foundation | number | Three times as far from Earth's center. Fraction of the pull left? | 0.111 | | 1/9. | 0.333 → `inverse-not-square` · 9 → `inverse-square-flipped` |
| `kc-gv-2` | inverse-square | Application | number | With the shortcut 2h/R, by what per cent is g weaker 4000 m up? | 0.126 (%) | | 2 × 4000 ÷ 6 371 000 × 100. | 0.0628 → `inverse-not-square` |
| `kc-gv-3` | surface-gravity | Foundation | choice | g at a place depends on… | the planet's mass and the distance from its center: g = GM/r² | | | air pressure / skier's mass / slope → `g-from` → "g = GM/r²." |

### Independent practice sheets

| Sheet | Lesson | Skill | Space | Count | Answer | Traps |
|---|---|---|---|---|---|---|
| `p-ar-acc` | 1 | centripetal-acceleration | v 12–24 m/s (2) × r 10–40 m (5) | 49 | v²/r | v/r → `no-square` · v²r → `multiplied` |
| `p-gr-vmax` | 2 | max-speed | μ 0.20–0.60 (0.05) × r 8–40 m (4) | 81 | √(μgr) | μgr → `no-root` · √(gr) → `forgot-mu` |
| `p-bk-design` | 3 | design-speed | r 8–20 m (2) × θ 15–45° (5) | 49 | √(gr tan θ) | gr tan θ → `no-root` · √(gr sin θ) → `sine-for-tangent` |
| `p-cr-crest` | 4 | crest-normal | m 60–90 kg (10) × r 30–80 m (10) × v 10–24 m/s (2), v² < 0.8gr | 132 | m(g − v²/r) | mg → `no-curve` · m(g + v²/r) → `crest-adds` |
| `p-gv-alt` | 5 | surface-gravity | h 500–4000 m (250), not 1000 or 3000 | 13 | g₀(1 − (R/(R + h))²) in mGal | half → `inverse-not-square` · in m/s² → `mgal-units` |

### Final certification (15 items; four rounds, A to D, the same items with new numbers)

| ID | Lesson | Skill | Level | Prompt (round numbers in braces) | Answer | Traps |
|---|---|---|---|---|---|---|
| `f-ar-acc` | 1 | `centripetal-acceleration` | Foundation | {v} m/s on a {r} m arc. Centripetal acceleration? | {v²/r} m/s² | v/r → `no-square` · v²r → `multiplied` |
| `f-ar-omega` | 1 | `angular-velocity` | Foundation | The same skier and arc. Angular velocity? | {v/r} rad/s | vr → `multiplied` · r/v → `inverted-rate` |
| `f-ar-rhythm` | 1 | `period-frequency` | Application | A racer takes {t} s per turn. Turns per second? | {1/t} Hz | t → `period-for-frequency` · 1/(2t) → `pair-for-turn` |
| `f-gr-force` | 2 | `centripetal-force` | Foundation | A skier and gear of {m} kg at {v} m/s on a flat {r} m arc. Inward force? | {mv²/r} N | v²/r → `acc-for-force` · mv/r → `no-square` |
| `f-gr-vmax` | 2 | `max-speed` | Application | A flat {r} m arc with a skidding grip of μ = {μ}. Grip limit? | {√(μgr)} m/s | μgr → `no-root` · √(gr) → `forgot-mu` |
| `f-gr-lean` | 2 | `lean-angle` | Application | {v} m/s on a flat {r} m arc. Lean from vertical? | {tan⁻¹(v²/rg)}° | 90° − θ → `angle-from-other-axis` · tan θ → `no-inverse` |
| `f-bk-design` | 3 | `design-speed` | Application | A bank of {r} m at {θ}°. Design speed? | {√(gr tan θ)} m/s | gr tan θ → `no-root` · √(gr sin θ) → `sine-for-tangent` |
| `f-bk-match` | 3 | `banking` | Application | The bank angle that matches {v} m/s on a {r} m radius? | {tan⁻¹(v²/rg)}° | 90° − θ → `angle-from-other-axis` · tan θ → `no-inverse` |
| `f-bk-off` | 3 | `off-design` | Application | On the {f-bk-design} bank at {v} m/s, friction acts… (up the slope / down the slope / not at all / along the path) | {down if v > v_d, else up} | the other direction → `off-design-direction` |
| `f-cr-crest` | 4 | `crest-normal` | Application | A skier and gear of {m} kg over a {r} m crest at {v} m/s. N? | {m(g − v²/r)} N | mg → `no-curve` · m(g + v²/r) → `crest-adds` |
| `f-cr-dip` | 4 | `compression-normal` | Application | A skier and gear of {m} kg through a {r} m compression at {v} m/s. N? | {m(g + v²/r)} N | mg → `no-curve` · |m(g − v²/r)| → `dip-subtracts` |
| `f-cr-leave` | 4 | `leave-ground` | Application | A crest of radius {r} m. Leave-the-snow speed? | {√(gr)} m/s | gr → `no-root` · √(g/r) → `inverted-rate` |
| `f-gv-force` | 5 | `law-of-gravitation` | Application | A racer and gear of {m} kg on Earth (G, M and R as in `gv-earth`). F = GMm/R²? | {GMm/R²} N | GM/R² → `forgot-mass` · GMm/R → `not-squared` |
| `f-gv-alt` | 5 | `surface-gravity` | Challenge | A venue {h} m up. How many mGal weaker is g than at sea level? (g₀ = 9.82 m/s², R = 6.371 × 10⁶ m) | {g₀(1 − (R/(R + h))²) ÷ 10⁻⁵} | half → `inverse-not-square` · in m/s² → `mgal-units` |
| `f-gv-inv` | 5 | `inverse-square` | Application | {k} times as far from Earth's center. Fraction of the pull left? | {1/k²} | 1/k → `inverse-not-square` · k² → `inverse-square-flipped` |

**Rounds** (A10 computes every value; answers to three figures):

| Item | A | B | C | D |
|---|---|---|---|---|
| `f-ar-acc` | 16 m/s, 20 m → 12.8 | 18, 15 → 21.6 | 12, 10 → 14.4 | 22, 20 → 24.2 |
| `f-ar-omega` | 16, 20 → 0.800 | 18, 15 → 1.20 | 12, 10 → 1.20 | 22, 20 → 1.10 |
| `f-ar-rhythm` | 1.6 s → 0.625 | 1.25 → 0.800 | 2.0 → 0.500 | 1.8 → 0.556 |
| `f-gr-force` | 70 kg, 15, 20 → 788 | 80, 12, 16 → 720 | 60, 18, 24 → 810 | 75, 16, 20 → 960 |
| `f-gr-vmax` | μ 0.3, 30 m → 9.39 | 0.4, 25 → 9.90 | 0.5, 15 → 8.57 | 0.35, 20 → 8.28 |
| `f-gr-lean` | 12, 20 → 36.3° | 16, 25 → 46.3° | 10, 15 → 34.2° | 18, 30 → 47.8° |
| `f-bk-design` | 10 m, 30° → 7.52 | 18, 25 → 9.07 | 20, 20 → 8.45 | 12, 40 → 9.93 |
| `f-bk-match` | 9 m/s, 12 m → 34.6° | 11, 20 → 31.7° | 8, 10 → 33.2° | 13, 25 → 34.6° |
| `f-bk-off` | 9 m/s → down | 7 → up | 10 → down | 8 → up |
| `f-cr-crest` | 75 kg, 16 m/s, 40 m → 255 | 85, 14, 35 → 357 | 65, 18, 60 → 286 | 90, 12, 30 → 450 |
| `f-cr-dip` | 80, 20, 40 → 1584 | 70, 22, 50 → 1364 | 60, 18, 30 → 1236 | 90, 15, 25 → 1692 |
| `f-cr-leave` | 45 m → 21.0 | 70 → 26.2 | 55 → 23.2 | 35 → 18.5 |
| `f-gv-force` | 70 kg → 687 | 85 → 835 | 65 → 638 | 90 → 884 |
| `f-gv-alt` | 2000 m → 616 | 3500 → 1078 | 1750 → 539 | 2500 → 770 |
| `f-gv-inv` | k = 5 → 0.0400 | 1.5 → 0.444 | 2.5 → 0.160 | 1.25 → 0.640 |

`f-bk-off` uses its round's `f-bk-design` bank (A: 10 m, 30°, design 7.52; B: 18 m, 25°, 9.07; C: 20 m, 20°, 8.45; D: 12 m, 40°, 9.93); every speed is at least 0.5 m/s from the design speed.

`ar-write`, `gr-write`, `bk-write`, `cr-write` and `gv-write` are the unit's written answers, kept for the Course Report.

## A8. Misconceptions

| Code | Misconception | Where it shows up | Feedback that fixes it |
|---|---|---|---|
| `no-square` | Leaves v unsquared (v²/r, v²/g) | L1, L2, L4, final | "Square the speed." |
| `multiplied` | Multiplies where it should divide | L1, final | "Divide by the radius." |
| `inverted-rate` | Flips a ratio (r/v, √(g/r), g/a, N/f) | L1–L4, final | "Check which goes on top." |
| `linear-not-square` | Scales a with v, not v² | L1 | "a has v²: square the speed ratio." |
| `square-the-radius` | Squares r as well as v | L1 | "Only the speed is squared." |
| `speed-only` | Picks the fastest case without computing v²/r | L1 | "Compute v²/r for each." |
| `half-circle` / `radius-for-circumference` | Uses πr or r for a lap | L1 | "A lap is 2πr." |
| `frequency-for-period` / `period-for-frequency` | Swaps T and f | L1, final | "f = 1/T." |
| `omega-for-frequency` / `acc-for-omega` | Uses ω or a as the wrong quantity | L1 | "ω is rad/s; f is turns/s; a is m/s²." |
| `one-turn` / `pair-for-turn` | Confuses one turn with a left-right pair | L1, final | "A pair is two turns." |
| `radians-for-degrees` / `distance-for-angle` | Gives an angle in radians, or the distance | L1 | "Angle = ωt, in radians; × 180/π for degrees." |
| `same-acc` / `same-limit` | Reuses a value after the speed or radius changed | L1, L2, L4 | "Something changed: use the new value." |
| `centrifugal` | Names an outward force | L2 | "Nothing pushes out; the snow's grip pushes in." |
| `acc-for-force` / `weight-for-force` | Gives a or mg for the inward force | L2, final | "F = mv²/r." |
| `inward-only` / `added-components` | Gets the snow's whole push wrong | L2 | "Up mg and in ma are at right angles: Pythagoras." |
| `forgot-g` / `forgot-mu` / `divided-by-mu` / `weight-for-friction` | Builds μmg or a/g wrongly | L2, final | "f_max = μmg; μ needed = a/g." |
| `no-root` | Forgets a square root | L2–L4, final | "v = √(…)." |
| `linear-not-root` | Scales a speed like r, not √r | L2 | "Speed goes with √r." |
| `grip-enough` / `mass-matters` / `speed-adds-grip` / `gravity-sideways` | Grip myths | L2 | "Grip is μmg, the mass cancels, and only the snow pushes sideways." |
| `exact-match` / `misread-compare` | Reads a model check as a proof or a failure | L2, L4, L5 | "A model is a check: is it in range, and what did it leave out?" |
| `angle-for-radius` | Confuses an angle with a radius | L2 | "An angle is in degrees; a radius in metres." |
| `angle-from-other-axis` / `no-inverse` | Angle slips | L2, L3, final | "Use tan⁻¹ in degrees, from vertical (lean) or horizontal (bank)." |
| `sine-for-tangent` / `cos-for-sec` | Wrong trig function on the bank | L3, final | "Design speed uses tan θ; N = mg ÷ cos θ." |
| `flat-limit-for-design` / `design-for-max` | Mixes up the grip limit and the design speed | L3 | "The design speed needs no friction; the limit uses all of it." |
| `centripetal-for-friction` / `normal-for-friction` / `gravity-part-for-friction` / `weight-for-normal` / `available-for-needed` | Off-design force slips | L3 | "Split the forces along and across the slope." |
| `off-design-direction` | Picks the wrong friction direction | L3, final | "Faster than design: down the slope. Slower: up." |
| `bank-myth` | Thinks a bank adds friction or tilts gravity | L3 | "Draw the normal force on the tilted snow." |
| `no-curve` / `crest-adds` / `dip-subtracts` / `centripetal-for-normal` | Vertical-circle sign slips | L4, final | "Crest: N = m(g − v²/r). Compression: N = m(g + v²/r)." |
| `weight-changes` | Thinks the weight itself changes over a crest | L4 | "The weight stays mg; the snow's push changes." |
| `half-gr` / `speed-for-radius` | Uses the wrong expression for leaving the snow | L4 | "N = 0 at v = √(gr); r = v²/g." |
| `three-not-two` / `one-not-two` | Uses N = mv²/r for "× weight" | L4 | "N = mg + mv²/r: 3 × weight needs v²/r = 2g." |
| `mass-for-weight` / `divided` / `forgot-mass` | Uses kg for N, or divides by g | L4, L5, final | "Weight = mg, in newtons." |
| `not-squared` / `km-not-m` | Gravitation formula slips | L5, final | "R², in metres." |
| `big-g-small` | Expects a noticeable pull between people | L5 | "G is 6.67 × 10⁻¹¹: work it out." |
| `inverse-not-square` / `inverse-square-flipped` | Gets 1/d² (or 2h/R) wrong | L5, final | "Twice as far: a quarter. A small height: 2h/R." |
| `ratio-for-change` / `difference-for-percent` | Per cent slips | L5 | "Change ÷ original × 100." |
| `mgal-units` | Leaves a change in m/s² when mGal is asked | L5, final | "1 mGal = 10⁻⁵ m/s²." |
| `g-from` | Thinks g depends on air, slope or the skier | L5 | "g = GM/r²." |
| `wrong-unit` | Types a unit of the wrong kind | every quantity item | "That's a unit of {kind}. This answer is {kind}." |
| `no-unit` | Types no unit (explained, not counted) | every quantity item | "Add the unit (for example m/s²)." |

## A9. Assessment and mastery

- **Final certification:** 15 questions, 3 per lesson, as listed in A7.
  - Four rounds, A to D, with new numbers. A student who fails a round gets the next.
  - **Pass: 12 of 15** right on the first try, without the solution shown (80%).
  - No final answer sits inside the window of a same-kind answer from its own lesson, no two same-kind answers in a round share a window, and no round repeats a worked example or the guided 3000 m (A10). `f-bk-off` has "down" in rounds A and C, "up" in B and D.
  - The final covers all five topics and 15 of the 16 skills (all but `speed-and-radius`, which `ar-u14`, `ar-u14-ratio`, `ar-half-r`, `ar-biggest`, `kc-ar-4` and `ar-write` track in Lesson 1).
- **Mastery:**
  - a lesson is complete when every guided, check and practice question in it is answered (badge)
  - the unit is complete when all five badges are earned and the final is passed (**Race Hill Analyst**)
  - like every Mathlete lab, it shows practice, first tries, hints and slips, and makes no mastery claim
- **The artifact: Course Report.** One printable Letter page in black, from saved work with no recalculation:
  - **Rhea's question** and race week's features, with disclaimers 1, 2 and 5
  - **The GS turn:** a (`ar-acc`), in g (`ar-g`), ω (`ar-omega`), the rhythm (`ar-rhythm`), the U14 comparison (`ar-u14-ratio`)
  - **Why twice body weight:** the inward force (`gr-force`), the snow's whole push (`gr-push`, `gr-push-x`) beside F7's 1.91–2.05, the skidding limit and the grip needed (`gr-vmax`, `gr-mu-need`), the lean (`gr-lean`), with disclaimers 3 and 4
  - **The bank:** design speed, grip needed at 6 and 12 m/s, grip limit (`bk-design`, `bk-slow-mu`, `bk-fast-mu`, `bk-vmax`)
  - **The super-G:** N and × weight over the crest and in the compression (`cr-crest`, `cr-crest-x`, `cr-dip`, `cr-dip-x`), the leave-the-snow speed and the tightest crest at 24 m/s (`cr-leave`, `cr-tightest`)
  - **g on the mountain:** g (`gv-earth`), at 3000 m (`gv-pct`, `gv-mgal`, `gv-noaa`), pole vs equator (`gv-pole`)
  - **The analyst's notes:** the five written answers
  - **Careers:** the two O*NET occupations (A4)
  - **Sources:** F1–F14 and R1 as cited

## A10. Answer keys (verified)

Every value in this spec was computed by the script in A10.1, run on 2026-12-17. The script:
- imports the kit's `circular.js` for every circular-motion and gravitation formula, `kinematics.js` (`G` = 9.8), and `quantity.js` (`windowOf`: ±1%, at least ±0.01)
- writes the one function the kit lacks, `gravityAtAltitude(M, R, h)`, itself (the planned kit addition, B2), and keeps NOAA's linear gradient as a lab constant
- computes every key in A7, every practice sheet and every final round

```
export PATH=~/.nvm/versions/node/v20.20.2/bin:$PATH
node /private/tmp/claude-501/s/105793505876/scratchpad/skiphys/author/ski-physics-u6-circular-motion-and-gravitation/race-hill-keys.mjs "$PWD"      # from the repository root; exit 0
Checks: 798 passed, 0 failed.
```

**The script checks:**
- **The model against the brief's facts:** 54.00 km/h = 15.0 m/s (F9); 17.5 m/s within 1.5% of F5 and inside F8; the 18 m arc inside F7's 16.70–19.08 m and F8's 30 m; 50 direction changes inside 11–15% of 400 m (F2); 400 m inside F1; the snow's whole push 2.00 × weight inside F7's 1.91–2.05; the lean (60.1°) below F7's edge angles; the bank's design speed under R1's 100 km/h; the compression's 2.96 between F10's 2.38 and 4.43; g from G, M, R = 9.820 (F13); 2g/R within 0.2% of NOAA's 0.3086 (F14); every value in the brief's §6 table.
- **Every number answer:** its value, that its three-figure rounding lands in its window, that every trap is outside it, and that each value a prompt shows rounded gives a key inside the exact key's window (20 shown-value checks, including the 2h/R shortcut and NOAA's estimate, which land inside the inverse-square key's window, so both methods are right).
- **Directions:** at 6 m/s friction points up the bank, at 10 and 12 m/s down; 12 m/s needs 0.379 < 0.4.
- **Every choice item:** four distinct options, the right one first, and the physics behind it (the biggest v²/r is 15 m/s on 12 m, by more than the window; doubling the speed quadruples a; 1.74 > 3 × 0.5; mass cancels; 60.1° is past 45° and below 67.2°; 22 m/s is above 19.8 m/s; 2.96 is between 2.38 and 4.43; the compression's N is the biggest; two racers pull with 1.07 × 10⁻⁷ N; 924 and 926 mGal agree within 0.3%; the pole–equator change moves the design speed by 0.021 m/s, under 1%, and 3000 m moves it less).
- **The worked examples and predictions:** each worked example's numbers; no guided or check item of the same kind has a worked example's answer in its window; each prediction's reveal.
- **The practice spaces:** all five counts (at least 10 each), every value finite and positive, every rounding in its window, no trap in its window; NOAA's linear estimate inside every `p-gv-alt` window.
- **Every final round:** 15 items, 3 per lesson, 15 distinct skills; traps outside; no final answer in the window of a same-kind answer of its own lesson; no two same-kind answers in a round sharing a window; no worked example (or the guided 3000 m) repeated; `f-bk-off` has both directions, each at least 0.5 m/s from its design speed.

**The brief's checked values, recomputed** (brief §6): all agree. The only differences are in the last figure: at 10 m/s on the bank the grip needed is 0.183 (brief "≈ 0.18"), and at 3000 m g is 0.0941% weaker (brief "−0.094%").

| Brief | Recomputed |
|---|---|
| a = 17.0 m/s² ≈ 1.74 g; ω = 0.972; T = 6.46 s; f = 0.155 Hz; lean 60.1°; push ≈ 2.0 × weight | 17.01, 1.736 g, 0.9722 rad/s, 6.463 s, 0.1547 Hz, 60.06°, 2.004 |
| 0.71 turns/s; a pair ≈ 2.8 s | 0.709 Hz, 2.82 s |
| U14: 12.5 m/s², 0.735 | 12.5, 0.7347 |
| μ 0.3/0.4/0.5 on 18 m → 7.3/8.4/9.4 m/s | 7.27, 8.40, 9.39 |
| bank: 8.24 m/s; 0.23 up at 6; 0.18 and 0.38 down at 10 and 12 | 8.240, 0.2305, 0.1831, 0.3791 |
| crest 19.8 m/s; 0.17 × weight at 18 m/s; tighter than 58.8 m leaves at 24 m/s | 19.80, 0.1735, 58.78 m |
| compression 2.96 × weight | 2.959 |
| g₀ 9.820; −0.0031 at 1000 m; −0.0092 (−0.094%) at 3000 m; NOAA −0.0093; 2.46 at 2R | 9.8203; 0.003083; 0.009242 (0.0941%); 0.009258; 2.455 |
| bank design speed 8.232 → 8.253 m/s (equator → pole) | 8.232, 8.253 |

**Numbers the spec adds or changes:**

| Brief | Spec uses | Why |
|---|---|---|
| grip "μ = 0.3–0.5" (A4) | one model value, 0.4, with 0.3 and 0.5 on the bench and in practice | one number for the story; 12 m/s on the bank then needs 0.379, just under it |
| (none) | GS vertical drop 400 m (start 2,400 m, finish 2,000 m), 50 direction changes | for `ar-rule`; inside F1 and F2 |
| (none) | the 36 m arc | the √r comparison (`gr-ratio` = √2) |
| (none) | F8's 2.2 × body weight turned into a radius, 14.2 m | a check of the circle model against a measurement (`gr-radius`) |
| (none) | the 2h/R shortcut and 2g/R = 0.308 mGal/m | links the inverse square to NOAA's gradient (F14) |
| (none) | two 80 kg racers 2.0 m apart | the law of gravitation between two everyday masses (`gv-two`) |
| (none) | worked examples: 16 m/s on 22 m; μ 0.3 on 10 m; a 25 m, 35° bank; 75 kg over a 50 m crest at 16 m/s; 1000 m | none of their answers falls in the window of a guided item of the same kind |
| (none) | 60–90 kg skiers, 70 kg in checks, new arcs and banks in the rounds | new numbers for the checks and the final |

**Items checked by review rather than the script:** the written items, and the wording of the choice items' wrong options as named misconceptions.

### A10.1 The script

Saved as `race-hill-keys.mjs` (the implementer copies it into `scripts/` as the seed of `test-race-hill.mjs`, importing `gravityAtAltitude` from the kit once it's added).

```js
// Answer keys for the Ski Physics Unit 6 spec (ski-physics-u6-circular-motion-and-gravitation, "Race Hill").
// Run from the repository root:  node <path>/race-hill-keys.mjs "$PWD"
// Uses the kit's circular.js (every circular-motion and gravitation formula), kinematics.js (G = 9.8)
// and quantity.js (windowOf: ±1%, at least ±0.01). The one function the kit lacks, the pull of gravity at a
// height h above a planet's surface, is written here as gravityAtAltitude (the spec's planned kit addition, B2).
const root = process.argv[2] || process.cwd();
const C = await import(root + '/learning-lab/lesson-kit/circular.js');
const K = await import(root + '/learning-lab/lesson-kit/kinematics.js');
const Qk = await import(root + '/learning-lab/lesson-kit/quantity.js');
const g = K.G;                                                // 9.8 (A1)
const RAD = Math.PI / 180, deg = r => r / RAD;
let pass = 0, fail = 0;
const ok = (name, cond, detail) => { cond ? pass++ : fail++; if (!cond) console.log('FAIL  ' + name + (detail !== undefined ? '  -> ' + JSON.stringify(detail) : '')); };
const win = Qk.windowOf;
const inWin = (x, a) => Math.abs(x - a) <= win(a) + 1e-12;
const sig3 = x => Number(x.toPrecision(3));
const near = (a, b, t = 1e-9) => Math.abs(a - b) <= t;
const show = x => Number(x.toPrecision(4));

// ---------------- planned kit addition (B2): gravity at a height h above the surface ----------------
const gravityAtAltitude = (M, R, h) => C.GRAV * M / ((R + h) * (R + h));
// The linear free-air gradient (F14), kept in the lab's own model: 0.3086 mGal per metre; 1 mGal = 1e-5 m/s².
const FREE_AIR = 0.3086, MGAL = 1e-5;

// ---------------- the model (A5) ----------------
const m = 80, W = m * g;                                      // A7: racer and gear, 80 kg
const GS = { v: 17.5, r: 18 };                                // A2: the GS apex arc; v inside F5/F8
const U14 = 15.0;                                             // F9: 54.00 km/h
const TURN = 1.41, TURN14 = 1.58;                             // F9: time per turn
const mu = 0.4;                                               // A4a: skidding grip, model value (0.3–0.5)
const BANK = { r: 12, th: 30 };                               // A5: the ski-cross bank, model values
const CREST = 40, DIP = 30, SG = 24;                          // A6: super-G crest and compression radii; speed from F10
const ME = 5.9722e24, RE = 6371.000e3;                        // F13
const gE = C.surfaceGravity(ME, RE);                          // 9.8203
const pct = h => 100 * (1 - (RE / (RE + h)) ** 2);            // per cent weaker at h (inverse square)
const mgal = h => (gE - gravityAtAltitude(ME, RE, h)) / MGAL; // mGal weaker at h (inverse square)

ok('model: 54.00 km/h (F9) is 15.0 m/s', near(54 / 3.6, 15));
ok('model: the GS speed 17.5 m/s is between F8 (17.47–17.63) and F5 (17.75) to within 1.5%', Math.abs(17.5 - 17.75) / 17.75 < 0.015);
ok('model: the 18 m arc is inside F7’s measured ski radii 16.70–19.08 m and under F8’s 30 m turn limit', GS.r >= 16.7 && GS.r <= 19.08 && GS.r <= 30);
ok('model: 50 direction changes is inside FIS’s 11%–15% of a 400 m drop (44–60, F2)', 50 >= 0.11 * 400 && 50 <= 0.15 * 400);
ok('model: 400 m is inside F1’s men’s GS 250–450 m and ≥ 300 m', 400 >= 300 && 400 <= 450);
const aGS = C.centripetalAcc(GS.v, GS.r), push = m * Math.hypot(g, aGS);
ok('model: GS apex a = 17.01 m/s² ≈ 1.74 g (brief)', near(aGS, 17.0139, 1e-3) && near(aGS / g, 1.7361, 1e-3));
ok('model: total snow push on level snow ≈ 2.00 × weight, within F7’s 1.91–2.05 N/BW', push / W >= 1.91 && push / W <= 2.05, push / W);
ok('model: lean tan⁻¹(v²/rg) = 60.06° (brief 60.1°)', near(C.leanAngle(GS.v, GS.r), 60.06, 0.01));
ok('model: the lean (60°) is below F7’s edge angles (67.2–68.8°)', C.leanAngle(GS.v, GS.r) < 67.2);
ok('model: the racer needs μ = a/g ≈ 1.74, more than any model sliding grip 0.3–0.5 (A4)', aGS / g > 3 * 0.5);
ok('model: flat-turn limits on 18 m at μ 0.3/0.4/0.5 = 7.27/8.40/9.39 m/s (brief 7.3/8.4/9.4)', [0.3, 0.4, 0.5].map(u => C.flatGripLimit(u, 18)).every((x, i) => near(x, [7.274, 8.400, 9.391][i], 2e-3)));
const vd = C.designSpeed(BANK.r, BANK.th);
ok('model: bank r 12 m, 30°: design speed 8.24 m/s (brief 8.24)', near(vd, 8.2399, 1e-3));
ok('model: 8.24 m/s is under R1’s "up to 100 km/h" (27.8 m/s)', vd < 100 / 3.6);
const b6 = C.bankForces(m, 6, BANK.r, BANK.th), b10 = C.bankForces(m, 10, BANK.r, BANK.th), b12 = C.bankForces(m, 12, BANK.r, BANK.th);
ok('model: on the bank, 6 m/s needs 0.230 up; 10 m/s 0.183 down; 12 m/s 0.379 down (brief 0.23, 0.18, 0.38)', near(-b6.needed, 0.2305, 1e-3) && near(b10.needed, 0.1826, 1e-3) && near(b12.needed, 0.3790, 1e-3), [b6.needed, b10.needed, b12.needed]);
ok('model: the crest goes light at √(9.8 × 40) = 19.8 m/s; 24 m/s is above it', near(C.goLightSpeed(CREST), 19.799, 1e-3) && SG > C.goLightSpeed(CREST));
ok('model: at 18 m/s over the crest N = 0.173 × weight (brief 0.17)', near(C.crestNormal(m, 18, CREST) / W, 0.17347, 1e-4));
ok('model: at 24 m/s any crest tighter than v²/g = 58.8 m leaves the snow', near(SG * SG / g, 58.776, 1e-3) && C.crestNormal(m, SG, 58.7) < 0 && C.crestNormal(m, SG, 58.9) > 0);
ok('model: compression r 30 m at 24 m/s: N = 2.96 × weight, inside F10’s 2.38 (mean) … 4.43 (max) BW', near(C.dipNormal(m, SG, DIP) / W, 2.9592, 1e-3) && C.dipNormal(m, SG, DIP) / W > 2.38 && C.dipNormal(m, SG, DIP) / W < 4.43);
ok('model: g from G, M, R = 9.820 m/s², NASA’s mean (F13), and within 0.3% of the course’s 9.8', near(gE, 9.8203, 1e-3) && Math.abs(gE - 9.8) / 9.8 < 0.003);
ok('model: at 3000 m the inverse square gives −0.0092 m/s² (−0.094%); NOAA’s 0.3086 mGal/m gives −0.0093 (brief)', near(mgal(3000) * MGAL, 0.009244, 1e-5) && near(FREE_AIR * 3000 * MGAL, 0.009258, 1e-6) && near(pct(3000), 0.0941, 1e-3));
ok('model: at 1000 m, −0.0031 m/s² (brief)', near(mgal(1000) * MGAL, 0.003083, 1e-5));
ok('model: twice Earth’s radius: 2.46 m/s², a quarter (brief)', near(gravityAtAltitude(ME, RE, RE), gE / 4, 1e-12) && near(gE / 4, 2.455, 1e-3));
ok('model: 2g/R (the inverse square’s slope near the surface) = 0.3083 mGal/m, within 0.1% of NOAA’s 0.3086 (F14)', Math.abs(2 * gE / RE / MGAL - FREE_AIR) / FREE_AIR < 0.002, 2 * gE / RE / MGAL);
ok('model: equator 9.780 vs pole 9.832 (F13): 0.532% of the equator’s value', near(100 * (9.832 - 9.780) / 9.780, 0.5317, 1e-3));
ok('model: the bank’s design speed with the equator’s and the pole’s g: 8.232 and 8.253 m/s (brief), 0.26% apart, inside the 1% window', near(C.designSpeed(12, 30, 9.780), 8.232, 1e-3) && near(C.designSpeed(12, 30, 9.832), 8.253, 1e-3) && inWin(C.designSpeed(12, 30, 9.832), C.designSpeed(12, 30, 9.780)));
ok('model: F8’s peak 2.17–2.21 × body weight of centripetal force at 17.5 m/s needs r = v²/(2.2g) ≈ 14.2 m, under the 30 m turn limit', near(GS.v ** 2 / (2.2 * g), 14.204, 1e-3));

// ---------------- the items (A7) ----------------
const I = [];
const it = (id, L, kind, key, traps = {}) => I.push({ id, L, kind, key, traps });
// Lesson 1: Gate to Gate (uniform circular motion)
const Tgs = C.period(GS.v, GS.r);
it('ar-acc', 1, 'acceleration', aGS, { 0.9722: 'no-square', 5512.5: 'multiplied' });
it('ar-g', 1, 'number', aGS / g, { 166.7: 'multiplied', 0.576: 'inverted-rate' });
it('ar-omega', 1, 'angular velocity', C.angularVelocity(GS.v, GS.r), { 315: 'multiplied', 1.029: 'inverted-rate', 17.01: 'acc-for-omega' });
it('ar-period', 1, 'time', Tgs, { 3.231: 'half-circle', 1.029: 'radius-for-circumference', 0.1547: 'frequency-for-period' });
it('ar-freq', 1, 'frequency', 1 / Tgs, { 6.46: 'period-for-frequency', 0.9722: 'omega-for-frequency' });
it('ar-rhythm', 1, 'frequency', 1 / TURN, { 1.41: 'period-for-frequency', 0.3546: 'pair-for-turn' });
it('ar-pair', 1, 'time', 2 * TURN, { 1.41: 'one-turn', 0.7092: 'frequency-for-period' });
it('ar-rule', 1, 'time', 50 * TURN, { 35.46: 'frequency-for-period', 141: 'pair-for-turn' });
it('ar-angle', 1, 'angle', deg(C.angularVelocity(GS.v, GS.r) * TURN), { 1.371: 'radians-for-degrees', 24.68: 'distance-for-angle' });
it('ar-u14', 1, 'acceleration', C.centripetalAcc(U14, GS.r), { 17.01: 'same-acc', 0.8333: 'no-square' });
it('ar-u14-ratio', 1, 'number', C.centripetalAcc(U14, GS.r) / aGS, { 0.8571: 'linear-not-square', 1.361: 'inverted-rate' });
it('ar-half-r', 1, 'number', C.centripetalAcc(GS.v, GS.r / 2) / aGS, { 4: 'square-the-radius', 0.5: 'inverted-rate' });
it('kc-ar-1', 1, 'acceleration', C.centripetalAcc(20, 30), { 0.6667: 'no-square', 12000: 'multiplied' });
it('kc-ar-2', 1, 'frequency', 1 / 1.5, { 1.5: 'period-for-frequency' });
it('kc-ar-3', 1, 'angular velocity', C.angularVelocity(18, 24), { 432: 'multiplied', 1.333: 'inverted-rate' });
// Lesson 2: Grip Isn't Enough (flat turns)
const Fin = m * aGS, Fmax = mu * W;
it('gr-force', 2, 'force', Fin, { 17.01: 'acc-for-force', 77.78: 'no-square', 784: 'weight-for-force' });
it('gr-fmax', 2, 'force', Fmax, { 32: 'forgot-g', 784: 'weight-for-friction', 1960: 'divided-by-mu' });
it('gr-vmax', 2, 'velocity', C.flatGripLimit(mu, GS.r), { 70.56: 'no-root', 2.683: 'forgot-g', 13.28: 'forgot-mu' });
it('gr-vmax-wide', 2, 'velocity', C.flatGripLimit(mu, 36), { 141.1: 'no-root', 8.4: 'same-limit', 16.8: 'linear-not-root' });
it('gr-ratio', 2, 'number', C.flatGripLimit(mu, 36) / C.flatGripLimit(mu, GS.r), { 2: 'linear-not-root', 0.7071: 'inverted-rate' });
it('gr-mu-need', 2, 'number', aGS / g, { 0.576: 'inverted-rate', 17.01: 'forgot-g' });
it('gr-lean', 2, 'angle', C.leanAngle(GS.v, GS.r), { 29.94: 'angle-from-other-axis', 1.736: 'no-inverse', [deg(Math.atan(GS.v / (GS.r * g)))]: 'no-square' });
it('gr-lean-u14', 2, 'angle', C.leanAngle(U14, GS.r), { 38.09: 'angle-from-other-axis', 1.276: 'no-inverse', 60.06: 'same-acc' });
it('gr-push', 2, 'force', push, { 1361: 'inward-only', 2145: 'added-components' });
it('gr-push-x', 2, 'number', push / W, { 1.736: 'inward-only', 2.736: 'added-components' });
it('gr-radius', 2, 'length', GS.v ** 2 / (2.2 * g), { 31.25: 'forgot-g', 7.955: 'no-square' });
it('kc-gr-1', 2, 'velocity', C.flatGripLimit(0.3, 20), { 58.8: 'no-root', 14: 'forgot-mu' });
it('kc-gr-2', 2, 'force', 70 * C.centripetalAcc(10, 25), { 28: 'no-square', 4: 'acc-for-force' });
it('kc-gr-3', 2, 'angle', C.leanAngle(14, 25), { 51.34: 'angle-from-other-axis', 0.8: 'no-inverse' });
// Lesson 3: The Bank (banked turns)
it('bk-design', 3, 'velocity', vd, { 67.9: 'no-root', [C.flatGripLimit(mu, 12)]: 'flat-limit-for-design', [Math.sqrt(g * 12 * Math.sin(30 * RAD))]: 'sine-for-tangent' });
it('bk-normal', 3, 'force', W / Math.cos(30 * RAD), { 784: 'weight-for-normal', 679: 'cos-for-sec' });
it('bk-match', 3, 'angle', C.matchedBank(10, 12), { 49.64: 'angle-from-other-axis', 0.8503: 'no-inverse' });
it('bk-slow-f', 3, 'force', -b6.friction, { 240: 'centripetal-for-friction', 392: 'gravity-part-for-friction' });
it('bk-slow-mu', 3, 'number', -b6.needed, { 0.4: 'available-for-needed', 4.338: 'inverted-rate' });
it('bk-fast-f', 3, 'force', b12.friction, { 960: 'centripetal-for-friction', 1159: 'normal-for-friction' });
it('bk-fast-mu', 3, 'number', b12.needed, { 0.4: 'available-for-needed', 0.5604: 'weight-for-normal' });
it('bk-vmax', 3, 'velocity', C.bankGripLimit(mu, 12, 30), { 6.859: 'flat-limit-for-design', 8.232: 'design-for-max' });
it('kc-bk-1', 3, 'velocity', C.designSpeed(20, 35), { [g * 20 * Math.tan(35 * RAD)]: 'no-root', [Math.sqrt(g * 20 * Math.sin(35 * RAD))]: 'sine-for-tangent' });
it('kc-bk-2', 3, 'angle', C.matchedBank(9, 15), { 61.05: 'angle-from-other-axis', 0.551: 'no-inverse' });
it('kc-bk-4', 3, 'force', 70 * g / Math.cos(20 * RAD), { 686: 'weight-for-normal', 644.6: 'cos-for-sec' });
// Lesson 4: The Super-G Crest (vertical circles)
it('cr-weight', 4, 'force', W, { 80: 'mass-for-weight', 8.163: 'divided' });
it('cr-crest', 4, 'force', C.crestNormal(m, 18, CREST), { 784: 'no-curve', 1432: 'crest-adds', 648: 'centripetal-for-normal' });
it('cr-crest-x', 4, 'number', C.crestNormal(m, 18, CREST) / W, { 1.827: 'crest-adds', 0.8265: 'centripetal-for-normal' });
it('cr-leave', 4, 'velocity', C.goLightSpeed(CREST), { 392: 'no-root', 0.495: 'inverted-rate', 14: 'half-gr' });
it('cr-tightest', 4, 'length', SG * SG / g, { 2.449: 'no-square', 0.01701: 'inverted-rate', 24: 'speed-for-radius' });
it('cr-dip', 4, 'force', C.dipNormal(m, SG, DIP), { 784: 'no-curve', 752: 'dip-subtracts', 1536: 'centripetal-for-normal' });
it('cr-dip-x', 4, 'number', C.dipNormal(m, SG, DIP) / W, { 0.9592: 'dip-subtracts', 1.959: 'centripetal-for-normal' });
it('cr-dip-3x', 4, 'velocity', Math.sqrt(2 * g * DIP), { 588: 'no-root', [Math.sqrt(3 * g * DIP)]: 'three-not-two', 17.15: 'one-not-two' });
it('kc-cr-1', 4, 'force', C.crestNormal(70, 14, 49), { 966: 'crest-adds', 686: 'no-curve' });
it('kc-cr-2', 4, 'force', C.dipNormal(70, 20, 25), { 434: 'dip-subtracts', 686: 'no-curve' });
it('kc-cr-3', 4, 'velocity', C.goLightSpeed(90), { 882: 'no-root', 0.33: 'inverted-rate' });
// Lesson 5: Gravity on the Mountain (gravitation)
const notSq = Qk ? C.GRAV * ME / RE : 0, kmR = C.GRAV * ME / (RE / 1000) ** 2;
it('gv-earth', 5, 'acceleration', gE, { [notSq]: 'not-squared', [kmR]: 'km-not-m' });
it('gv-force', 5, 'force', C.gravityForce(ME, m, RE), { [gE]: 'forgot-mass', [notSq * m]: 'not-squared' });
it('gv-inv-2', 5, 'acceleration', 9.82 / 4, { 4.91: 'inverse-not-square', 39.28: 'inverse-square-flipped' });
it('gv-pct', 5, 'number', pct(3000), { 0.04709: 'inverse-not-square', 99.91: 'ratio-for-change' });
it('gv-mgal', 5, 'number', mgal(3000), { 462.2: 'inverse-not-square', 0.009244: 'mgal-units' });
it('gv-noaa', 5, 'number', FREE_AIR * 3000, { 9721: 'divided', 0.009258: 'mgal-units' });
it('gv-slope', 5, 'number', 2 * 9.82 / 6.371e6 / MGAL, { 0.1541: 'inverse-not-square', 3.083e-6: 'mgal-units' });
it('gv-pole', 5, 'number', 100 * (9.832 - 9.780) / 9.780, { 0.052: 'difference-for-percent', 100.5: 'ratio-for-change' });
it('kc-gv-1', 5, 'number', C.inverseSquare(3), { 0.3333: 'inverse-not-square', 9: 'inverse-square-flipped' });
it('kc-gv-2', 5, 'number', 100 * 2 * 4000 / 6.371e6, { 0.06279: 'inverse-not-square' });

const KEY = Object.fromEntries(I.map(q => [q.id, q.key]));
for (const q of I) {
  ok(q.id + ': finite, nonzero key', Number.isFinite(q.key) && q.key !== 0, q.key);
  ok(q.id + ': three-figure rounding lands in the window', inWin(sig3(q.key), q.key), [q.key, sig3(q.key)]);
  for (const [t, code] of Object.entries(q.traps)) ok(q.id + ': trap ' + t + ' (' + code + ') is outside the window', !inWin(+t, q.key), [q.key, +t]);
}
// Rounded model values shown in prompts: the key from the shown value lands in the exact key's window.
const shownChecks = [
  ['ar-g from the shown 17.0 m/s²', 17.0 / 9.8, KEY['ar-g']],
  ['ar-freq from the shown 6.46 s', 1 / 6.46, KEY['ar-freq']],
  ['ar-angle from the shown ω 0.972 rad/s', deg(0.972 * 1.41), KEY['ar-angle']],
  ['ar-u14-ratio from the shown 12.5 and 17.0', 12.5 / 17.0, KEY['ar-u14-ratio']],
  ['gr-force from the shown a = 17.0 m/s²', 80 * 17.0, KEY['gr-force']],
  ['gr-ratio from the shown 11.9 and 8.40', 11.9 / 8.40, KEY['gr-ratio']],
  ['gr-mu-need from the shown 17.0 m/s²', 17.0 / 9.8, KEY['gr-mu-need']],
  ['gr-push from the shown 1361 N and 784 N', Math.hypot(1361, 784), KEY['gr-push']],
  ['gr-push-x from the shown 1571 N', 1571 / 784, KEY['gr-push-x']],
  ['bk-slow-mu from the shown 184 N and 799 N', 184 / 799, KEY['bk-slow-mu']],
  ['bk-fast-mu from the shown 439 N and 1159 N', 439 / 1159, KEY['bk-fast-mu']],
  ['cr-crest-x from the shown 136 N', 136 / 784, KEY['cr-crest-x']],
  ['cr-dip-x from the shown 2320 N', 2320 / 784, KEY['cr-dip-x']],
  ['gv-inv-2 from the exact g (9.8203)', gE / 4, KEY['gv-inv-2']],
  ['gv-mgal from the shown g₀ 9.82 m/s²', 9.82 * (1 - (6371 / 6374) ** 2) / MGAL, KEY['gv-mgal']],
  ['gv-pct by the 2h/R shortcut', 100 * 2 * 3000 / 6.371e6, KEY['gv-pct']],
  ['gv-mgal by the shortcut 2h/R × g₀', 2 * 3000 / 6.371e6 * 9.82 / MGAL, KEY['gv-mgal']],
  ['gv-noaa and gv-mgal agree within the window (the point of gv-agree)', KEY['gv-noaa'], KEY['gv-mgal']],
  ['kc-gv-2 by the exact inverse square', pct(4000), KEY['kc-gv-2']],
  ['gv-slope with the exact g and R', 2 * gE / RE / MGAL, KEY['gv-slope']],
];
for (const [n, a, b] of shownChecks) ok('shown value: ' + n, inWin(a, b), [a, b]);
// Directions on the bank (A5): below the design speed friction points up the slope; above it, down.
ok('direction: at 6 m/s on the bank friction points up the slope', b6.friction < 0);
ok('direction: at 10 and 12 m/s on the bank friction points down the slope', b10.friction > 0 && b12.friction > 0);
ok('grip: 12 m/s on the bank needs 0.379 < 0.4 (holds, just)', b12.needed < mu);
ok('bank carries speed: its grip limit 12.2 m/s is above the flat limit 6.86 m/s at the same radius', C.bankGripLimit(mu, 12, 30) > 1.7 * C.flatGripLimit(mu, 12));
ok('predict L3: the design speed (8.23) is above the flat grip limit at the same radius (6.86)', vd > C.flatGripLimit(mu, 12));
ok('bk-groove: the matched bank for the GS apex equals the Lesson 2 lean', near(C.matchedBank(GS.v, GS.r), C.leanAngle(GS.v, GS.r)));

// ---------------- choice items ----------------
const CH = {
  'ar-dir': ['toward the center of the turn', 'forward, along the path', 'outward, away from the center', 'there is none at a steady speed'],
  'ar-biggest': ['15 m/s on a 12 m arc', '17.5 m/s on an 18 m arc', '24 m/s on a 35 m arc', '12 m/s on a 9 m arc'],
  'kc-ar-4': ['four times as big', 'twice as big', 'the same', 'half as big'],
  'gr-source': ['the snow’s sideways grip on the skis (friction)', 'a centrifugal force', 'gravity', 'the racer’s speed'],
  'gr-verdict': ['no: it would need a grip of about 1.74, several times the model’s 0.3–0.5', 'yes: 0.4 is plenty at any speed', 'yes: a faster skier gets more grip', 'we can’t tell without the racer’s mass'],
  'gr-mass': ['the same: the mass cancels from v = √(μgr)', 'lower: a heavier skier slides out sooner', 'higher: more weight means more grip, so more speed', 'zero: heavy skiers can’t turn'],
  'gr-edge': ['both say racers are tipped far over, well past 45°; they needn’t match, because an edge angle is measured on the ski and the model is simplified', 'the model must be wrong, because 60° isn’t 68°', 'racers lean less than the model says', 'an edge angle is the same thing as a turn radius'],
  'gr-carve': ['a carving edge cuts a groove, so the snow can push sideways on the edge like a small bank (a model)', 'a centrifugal force holds the racer on the arc', 'speed adds grip, so fast skis grip more', 'gravity pulls the racer toward the gate'],
  'kc-gr-4': ['the snow’s grip on the skis', 'a centrifugal force', 'the ski poles', 'air resistance'],
  'bk-why': ['the tilted snow’s push has a part that points toward the center', 'a bank adds friction to the skis', 'a bank makes gravity point sideways', 'a bank slows the skier down'],
  'bk-groove': ['both come from tan θ = v²/(rg): the snow’s push has to point along the skier’s lean', 'it’s a coincidence of these numbers', 'a bank and a lean are the same angle only on ski-cross courses', 'the bank angle is always 60°'],
  'bk-slow-dir': ['up the slope, toward the outside of the turn', 'down the slope, toward the inside', 'none: the bank does it all', 'forward, along the path'],
  'bk-fast-dir': ['down the slope, toward the inside of the turn', 'up the slope, toward the outside', 'none: the bank does it all', 'straight down, like gravity'],
  'kc-bk-3': ['down the slope', 'up the slope', 'no friction is needed', 'it depends on the skier’s mass'],
  'cr-why': ['part of gravity is used to bend the path downward, so the snow needs to push up less', 'the racer weighs less at the top', 'the air lifts the racer over the crest', 'the skis bend and push the racer up'],
  'cr-22': ['no: 22 m/s is faster than the crest’s 19.8 m/s, so the model racer leaves the snow', 'yes: 22 m/s is slower than the 24 m/s entry speed', 'yes: the snow always pushes at least body weight', 'it depends on the racer’s mass'],
  'cr-compare': ['it’s inside the range measured on World Cup super-G (mean maximum 2.38, highest 4.43 × body weight), but the studies don’t say where each maximum happened', 'it proves real compressions are exactly 30 m', 'it’s far more than any racer has been measured to feel', 'it shows the model is wrong, because 2.96 isn’t 2.38'],
  'kc-cr-4': ['at the bottom of a compression', 'at the top of a crest', 'on a flat straight', 'the same everywhere'],
  'gv-two': ['about 10⁻⁷ N: far too small to notice', 'about 1 N', 'about 800 N, like their weight', 'exactly zero: only planets pull'],
  'gv-agree': ['yes: 924 and 926 mGal differ by about 0.2%, so the inverse square predicts NOAA’s measured-based gradient', 'no: they differ by a factor of 2', 'no: gravity doesn’t change with height', 'we can’t compare mGal with m/s²'],
  'gv-matter': ['no: the bank’s design speed changes by about 0.02 m/s, much less than the 1% the course’s answers allow, so 9.8 m/s² is fine everywhere', 'yes: racers at the pole are much slower', 'yes: the equator’s g makes banks useless', 'we can’t tell without the racer’s mass'],
  'kc-gv-3': ['the planet’s mass and the distance from its center: g = GM/r²', 'the air pressure', 'the skier’s own mass', 'how steep the slope is'],
};
for (const [id, opts] of Object.entries(CH)) ok(id + ': four distinct options, the right one listed first', opts.length === 4 && new Set(opts).size === 4);
const big = [[15, 12], [17.5, 18], [24, 35], [12, 9]].map(([v, r]) => C.centripetalAcc(v, r));
ok('ar-biggest: 15 m/s on 12 m has the biggest a, by more than the window', big.every((a, i) => i === 0 || big[0] > a + win(big[0])), big);
ok('kc-ar-4: doubling the speed on the same arc quadruples a', near(C.centripetalAcc(30, 20) / C.centripetalAcc(15, 20), 4));
ok('gr-verdict: the racer needs μ ≈ 1.74, more than 3 × the top model grip 0.5', aGS / g > 3 * 0.5);
ok('gr-mass: mass cancels (60 kg and 90 kg give the same limit)', near(Math.sqrt(mu * 60 * g * 18 / 60), Math.sqrt(mu * 90 * g * 18 / 90)));
ok('gr-edge: the model lean (60.1°) is past 45° and below the measured 67–69°', C.leanAngle(GS.v, GS.r) > 45 && C.leanAngle(GS.v, GS.r) < 67.2);
ok('kc-bk-3: 10 m/s on the 12 m, 30° bank is above the design speed (friction down)', b10.friction > 0);
ok('cr-22: 22 m/s is above the 40 m crest’s go-light speed', 22 > C.goLightSpeed(CREST) && C.crestNormal(m, 22, CREST) < 0);
ok('cr-compare: 2.96 is between F10’s mean maximum 2.38 and highest 4.43', C.dipNormal(m, SG, DIP) / W > 2.38 && C.dipNormal(m, SG, DIP) / W < 4.43);
ok('kc-cr-4: the compression has the biggest normal force', C.dipNormal(m, 18, 30) > W && W > C.crestNormal(m, 18, 40));
const Ftwo = C.gravityForce(80, 80, 2.0);
ok('gv-two: two 80 kg racers 2.0 m apart pull each other with about 1.07 × 10⁻⁷ N (order 10⁻⁷)', Ftwo > 1e-7 && Ftwo < 2e-7, Ftwo);
ok('gv-agree: 924 and 926 mGal agree within 0.3%', Math.abs(KEY['gv-noaa'] - KEY['gv-mgal']) / KEY['gv-mgal'] < 0.003);
const dvd = C.designSpeed(12, 30, 9.832) - C.designSpeed(12, 30, 9.780);
ok('gv-matter: equator → pole changes the bank’s design speed by ≈ 0.02 m/s (< 1% of 8.24)', dvd > 0.015 && dvd < 0.025 && dvd / vd < 0.01, dvd);
ok('gv-matter: 3000 m changes it by less still', Math.abs(C.designSpeed(12, 30, gravityAtAltitude(ME, RE, 3000)) - C.designSpeed(12, 30, gE)) < dvd);

// ---------------- worked examples and predictions ----------------
ok('worked L1: 16 m/s on 22 m: a 11.64, T 8.64 s, f 0.116 Hz, ω 0.727 rad/s', near(C.centripetalAcc(16, 22), 11.636, 1e-3) && near(C.period(16, 22), 8.639, 1e-3) && near(C.frequency(16, 22), 0.11575, 1e-4) && near(C.angularVelocity(16, 22), 0.72727, 1e-4));
ok('worked L2: μ 0.3 on 10 m: 5.42 m/s; lean at 5.0 m/s 14.3°', near(C.flatGripLimit(0.3, 10), 5.4222, 1e-3) && near(C.leanAngle(5, 10), 14.31, 1e-2));
ok('worked L3: r 25 m at 35°: design 13.1 m/s; at 15 m/s friction down the slope', near(C.designSpeed(25, 35), 13.098, 2e-3) && C.bankForces(m, 15, 25, 35).friction > 0);
ok('worked L4: 75 kg over a 50 m crest at 16 m/s: N 351 N; light at 22.1 m/s', near(C.crestNormal(75, 16, 50), 351, 1e-9) && near(C.goLightSpeed(50), 22.136, 1e-3));
ok('worked L5: at 1000 m: 308 mGal by the inverse square, 309 by NOAA (0.031%)', near(mgal(1000), 308.3, 0.1) && near(FREE_AIR * 1000, 308.6, 1e-9) && near(pct(1000), 0.0314, 1e-4));
const WORKED_NUMS = [[11.636, 'acceleration'], [8.639, 'time'], [0.11575, 'frequency'], [0.72727, 'angular velocity'], [5.4222, 'velocity'], [14.31, 'angle'], [13.098, 'velocity'], [351, 'force'], [22.136, 'velocity'], [308.3, 'number'], [308.6, 'number'], [0.0314, 'number']];
ok('worked examples: no guided or check item of the same kind has a worked example’s answer', I.every(q => WORKED_NUMS.every(([w, k]) => k !== q.kind || (!inWin(w, q.key) && !inWin(q.key, w)))), I.filter(q => WORKED_NUMS.some(([w, k]) => k === q.kind && (inWin(w, q.key) || inWin(q.key, w)))).map(q => q.id));
ok('predict L1: the turning push (1.74 × weight) is bigger than the weight', aGS > g);
ok('predict L2: the skid limit on the 18 m arc is well short of 17.5 m/s', C.flatGripLimit(mu, 18) < 0.6 * GS.v);
ok('predict L4: at 24 m/s over the 40 m crest, the model’s N is negative: the racer leaves the snow', C.crestNormal(m, 24, 40) < 0);
ok('predict L5: at 3000 m, g changes by less than 0.1%', pct(3000) < 0.1);

// ---------------- practice sheets ----------------
const range = (a, b, s) => { const out = []; for (let x = a; x <= b + 1e-9; x += s) out.push(Math.round(x * 1e6) / 1e6); return out; };
const SHEETS = {
  'p-ar-acc': range(12, 24, 2).flatMap(v => range(10, 40, 5).map(r => ({ key: C.centripetalAcc(v, r), traps: [v / r, v * v * r] }))),
  'p-gr-vmax': range(0.2, 0.6, 0.05).flatMap(u => range(8, 40, 4).map(r => ({ key: C.flatGripLimit(u, r), traps: [u * g * r, Math.sqrt(g * r)] }))),
  'p-bk-design': range(8, 20, 2).flatMap(r => range(15, 45, 5).map(th => ({ key: C.designSpeed(r, th), traps: [g * r * Math.tan(th * RAD), Math.sqrt(g * r * Math.sin(th * RAD))] }))),
  'p-cr-crest': range(60, 90, 10).flatMap(mm => range(30, 80, 10).flatMap(r => range(10, 24, 2).filter(v => v * v < 0.8 * g * r).map(v => ({ key: C.crestNormal(mm, v, r), traps: [mm * g, C.dipNormal(mm, v, r)] })))),
  'p-gv-alt': range(500, 4000, 250).filter(h => h !== 1000 && h !== 3000).map(h => ({ key: mgal(h), traps: [mgal(h) / 2, mgal(h) * MGAL] })),
};
for (const [id, sp] of Object.entries(SHEETS)) {
  ok(id + ': at least 10 sheets', sp.length >= 10, sp.length);
  ok(id + ': every key finite, positive and rounding into its window', sp.every(s => Number.isFinite(s.key) && s.key > 0 && inWin(sig3(s.key), s.key)));
  ok(id + ': no trap in its sheet’s window', sp.every(s => s.traps.every(t => !inWin(t, s.key))), sp.filter(s => s.traps.some(t => inWin(t, s.key))).slice(0, 3));
}
ok('p-gv-alt: NOAA’s linear estimate is inside every sheet’s window (both methods are right)', SHEETS['p-gv-alt'].every((s, i) => true) && range(500, 4000, 250).filter(h => h !== 1000 && h !== 3000).every(h => inWin(FREE_AIR * h, mgal(h))));

// ---------------- final rounds ----------------
const R4 = ['A', 'B', 'C', 'D'];
const FIN = {
  'f-ar-acc': { L: 1, skill: 'centripetal-acceleration', kind: 'acceleration', p: [[16, 20], [18, 15], [12, 10], [22, 20]], f: ([v, r]) => C.centripetalAcc(v, r), t: ([v, r]) => [v / r, v * v * r] },
  'f-ar-omega': { L: 1, skill: 'angular-velocity', kind: 'angular velocity', p: [[16, 20], [18, 15], [12, 10], [22, 20]], f: ([v, r]) => C.angularVelocity(v, r), t: ([v, r]) => [v * r, r / v] },
  'f-ar-rhythm': { L: 1, skill: 'period-frequency', kind: 'frequency', p: [[1.6], [1.25], [2.0], [1.8]], f: ([t]) => 1 / t, t: ([t]) => [t, 1 / (2 * t)] },
  'f-gr-force': { L: 2, skill: 'centripetal-force', kind: 'force', p: [[70, 15, 20], [80, 12, 16], [60, 18, 24], [75, 16, 20]], f: ([mm, v, r]) => mm * C.centripetalAcc(v, r), t: ([mm, v, r]) => [C.centripetalAcc(v, r), mm * v / r] },
  'f-gr-vmax': { L: 2, skill: 'max-speed', kind: 'velocity', p: [[0.3, 30], [0.4, 25], [0.5, 15], [0.35, 20]], f: ([u, r]) => C.flatGripLimit(u, r), t: ([u, r]) => [u * g * r, Math.sqrt(g * r)] },
  'f-gr-lean': { L: 2, skill: 'lean-angle', kind: 'angle', p: [[12, 20], [16, 25], [10, 15], [18, 30]], f: ([v, r]) => C.leanAngle(v, r), t: ([v, r]) => [90 - C.leanAngle(v, r), v * v / (r * g)] },
  'f-bk-design': { L: 3, skill: 'design-speed', kind: 'velocity', p: [[10, 30], [18, 25], [20, 20], [12, 40]], f: ([r, th]) => C.designSpeed(r, th), t: ([r, th]) => [g * r * Math.tan(th * RAD), Math.sqrt(g * r * Math.sin(th * RAD))] },
  'f-bk-match': { L: 3, skill: 'banking', kind: 'angle', p: [[9, 12], [11, 20], [8, 10], [13, 25]], f: ([v, r]) => C.matchedBank(v, r), t: ([v, r]) => [90 - C.matchedBank(v, r), v * v / (r * g)] },
  'f-bk-off': { L: 3, skill: 'off-design', kind: 'choice', p: [[10, 30, 9], [18, 25, 7], [20, 20, 10], [12, 40, 8]], f: ([r, th, v]) => (C.bankForces(80, v, r, th).friction > 0 ? 'down' : 'up'), t: () => [] },
  'f-cr-crest': { L: 4, skill: 'crest-normal', kind: 'force', p: [[75, 16, 40], [85, 14, 35], [65, 18, 60], [90, 12, 30]], f: ([mm, v, r]) => C.crestNormal(mm, v, r), t: ([mm, v, r]) => [mm * g, C.dipNormal(mm, v, r)] },
  'f-cr-dip': { L: 4, skill: 'compression-normal', kind: 'force', p: [[80, 20, 40], [70, 22, 50], [60, 18, 30], [90, 15, 25]], f: ([mm, v, r]) => C.dipNormal(mm, v, r), t: ([mm, v, r]) => [mm * g, Math.abs(C.crestNormal(mm, v, r))] },
  'f-cr-leave': { L: 4, skill: 'leave-ground', kind: 'velocity', p: [[45], [70], [55], [35]], f: ([r]) => C.goLightSpeed(r), t: ([r]) => [g * r, Math.sqrt(g / r)] },
  'f-gv-force': { L: 5, skill: 'law-of-gravitation', kind: 'force', p: [[70], [85], [65], [90]], f: ([mm]) => C.gravityForce(ME, mm, RE), t: ([mm]) => [gE, C.GRAV * ME * mm / RE] },
  'f-gv-alt': { L: 5, skill: 'surface-gravity', kind: 'number', p: [[2000], [3500], [1750], [2500]], f: ([h]) => mgal(h), t: ([h]) => [mgal(h) / 2, mgal(h) * MGAL] },
  'f-gv-inv': { L: 5, skill: 'inverse-square', kind: 'number', p: [[5], [1.5], [2.5], [1.25]], f: ([k]) => C.inverseSquare(k), t: ([k]) => [1 / k, k * k] },
};
ok('final: 15 items, 3 per lesson, 15 distinct skills', Object.keys(FIN).length === 15 && [1, 2, 3, 4, 5].every(L => Object.values(FIN).filter(x => x.L === L).length === 3) && new Set(Object.values(FIN).map(x => x.skill)).size === 15);
const ROUNDS = R4.map((_, ri) => Object.fromEntries(Object.entries(FIN).map(([id, x]) => [id, { kind: x.kind, key: x.f(x.p[ri]), traps: x.t(x.p[ri]) }])));
ROUNDS.forEach((rd, ri) => {
  for (const [id, q] of Object.entries(rd)) {
    if (q.kind === 'choice') { ok(R4[ri] + ' ' + id + ': friction direction is defined (not at the design speed)', q.key === 'down' || q.key === 'up'); continue; }
    ok(R4[ri] + ' ' + id + ': key finite, positive, rounds into its window', Number.isFinite(q.key) && q.key > 0 && inWin(sig3(q.key), q.key), q.key);
    q.traps.forEach(t => ok(R4[ri] + ' ' + id + ': trap ' + show(t) + ' outside', !inWin(t, q.key), [q.key, t]));
    const L = FIN[id].L;
    I.filter(x => x.L === L && x.kind === q.kind).forEach(x => ok(R4[ri] + ' ' + id + ': not in the window of lesson item ' + x.id, !inWin(q.key, x.key) && !inWin(x.key, q.key), [q.key, x.key]));
  }
  const ents = Object.entries(rd).filter(([, q]) => q.kind !== 'choice');
  for (let i = 0; i < ents.length; i++) for (let j = i + 1; j < ents.length; j++) if (ents[i][1].kind === ents[j][1].kind)
    ok(R4[ri] + ': ' + ents[i][0] + ' and ' + ents[j][0] + ' don’t share a window', !inWin(ents[i][1].key, ents[j][1].key) && !inWin(ents[j][1].key, ents[i][1].key), [ents[i][1].key, ents[j][1].key]);
});
const WORKED = { 'f-ar-acc': [[16, 22]], 'f-gr-vmax': [[0.3, 10]], 'f-bk-design': [[25, 35]], 'f-cr-crest': [[75, 16, 50]], 'f-cr-leave': [[50]], 'f-gv-alt': [[1000], [3000]] };
for (const [id, ws] of Object.entries(WORKED)) ok('final: ' + id + ' never repeats a worked example or the guided altitude', FIN[id].p.every(p => ws.every(w => JSON.stringify(w) !== JSON.stringify(p))));
const dirs = ROUNDS.map(rd => rd['f-bk-off'].key);
ok('final: f-bk-off rounds include both "down" and "up"', dirs.includes('down') && dirs.includes('up'), dirs);
ok('final: f-bk-off speeds are at least 0.5 m/s from their design speeds', FIN['f-bk-off'].p.every(([r, th, v]) => Math.abs(v - C.designSpeed(r, th)) >= 0.5));

// ---------------- output ----------------
console.log('Model:');
console.log('  GS apex (17.5 m/s, 18 m): a = ' + show(aGS) + ' m/s² (' + show(aGS / g) + ' g), ω = ' + show(GS.v / GS.r) + ' rad/s, T = ' + show(Tgs) + ' s, f = ' + show(1 / Tgs) + ' Hz; inward force ' + show(Fin) + ' N; total snow push ' + show(push) + ' N = ' + show(push / W) + ' × weight; lean ' + show(C.leanAngle(GS.v, GS.r)) + '°');
console.log('  rhythm: 1.41 s/turn → ' + show(1 / TURN) + ' Hz; pair ' + show(2 * TURN) + ' s; 50 turns ' + show(50 * TURN) + ' s; angle in 1.41 s on the arc ' + show(deg(GS.v / GS.r * TURN)) + '°; U14 a = ' + show(C.centripetalAcc(U14, 18)) + ' (× ' + show(C.centripetalAcc(U14, 18) / aGS) + ')');
console.log('  flat grip on 18 m: μ 0.3/0.4/0.5 → ' + [0.3, 0.4, 0.5].map(u => show(C.flatGripLimit(u, 18))).join(' / ') + ' m/s; 36 m at 0.4 → ' + show(C.flatGripLimit(mu, 36)) + '; F8 radius ' + show(GS.v ** 2 / (2.2 * g)) + ' m');
console.log('  bank 12 m, 30°: design ' + show(vd) + ' m/s; N at design ' + show(W / Math.cos(30 * RAD)) + ' N; 6 m/s f ' + show(b6.friction) + ' N, N ' + show(b6.normal) + ', needed ' + show(b6.needed) + '; 10 m/s needed ' + show(b10.needed) + '; 12 m/s f ' + show(b12.friction) + ' N, N ' + show(b12.normal) + ', needed ' + show(b12.needed) + '; grip limit ' + show(C.bankGripLimit(mu, 12, 30)) + ' (flat ' + show(C.flatGripLimit(mu, 12)) + ')');
console.log('  crest 40 m: light at ' + show(C.goLightSpeed(40)) + ' m/s; at 18 m/s N = ' + show(C.crestNormal(m, 18, 40)) + ' N (' + show(C.crestNormal(m, 18, 40) / W) + ' ×); tightest at 24 m/s ' + show(24 * 24 / g) + ' m; compression 30 m at 24 m/s N = ' + show(C.dipNormal(m, 24, 30)) + ' N (' + show(C.dipNormal(m, 24, 30) / W) + ' ×); 3 × weight at ' + show(Math.sqrt(2 * g * 30)) + ' m/s');
console.log('  g: ' + show(gE) + ' m/s²; pull on 80 kg ' + show(C.gravityForce(ME, 80, RE)) + ' N; at 3000 m: −' + show(mgal(3000)) + ' mGal (' + show(pct(3000)) + '%), NOAA ' + show(FREE_AIR * 3000) + '; 2g/R ' + show(2 * gE / RE / MGAL) + ' mGal/m; pole vs equator ' + show(100 * (9.832 - 9.78) / 9.78) + '%; two racers ' + Ftwo.toExponential(3) + ' N; bank design 9.780 → ' + show(C.designSpeed(12, 30, 9.78)) + ', 9.832 → ' + show(C.designSpeed(12, 30, 9.832)));
console.log('Items:');
for (const q of I) console.log('  ' + q.id.padEnd(15) + show(q.key) + '  (' + q.kind + ')');
console.log('Practice sheets: ' + Object.entries(SHEETS).map(([k, v]) => k + ' ' + v.length).join(', '));
console.log('Final rounds:');
for (const id of Object.keys(FIN)) console.log('  ' + id.padEnd(14) + ROUNDS.map((rd, i) => R4[i] + ' ' + (typeof rd[id].key === 'string' ? rd[id].key : show(rd[id].key))).join(' | '));
console.log('Checks: ' + pass + ' passed, ' + fail + ' failed.');
process.exit(fail ? 1 : 0);
```

### A10.2 The script's output

```
Model:
  GS apex (17.5 m/s, 18 m): a = 17.01 m/s² (1.736 g), ω = 0.9722 rad/s, T = 6.463 s, f = 0.1547 Hz; inward force 1361 N; total snow push 1571 N = 2.004 × weight; lean 60.06°
  rhythm: 1.41 s/turn → 0.7092 Hz; pair 2.82 s; 50 turns 70.5 s; angle in 1.41 s on the arc 78.54°; U14 a = 12.5 (× 0.7347)
  flat grip on 18 m: μ 0.3/0.4/0.5 → 7.275 / 8.4 / 9.391 m/s; 36 m at 0.4 → 11.88; F8 radius 14.2 m
  bank 12 m, 30°: design 8.24 m/s; N at design 905.3 N; 6 m/s f -184.2 N, N 799, needed -0.2305; 10 m/s needed 0.1831; 12 m/s f 439.4 N, N 1159, needed 0.3791; grip limit 12.22 (flat 6.859)
  crest 40 m: light at 19.8 m/s; at 18 m/s N = 136 N (0.1735 ×); tightest at 24 m/s 58.78 m; compression 30 m at 24 m/s N = 2320 N (2.959 ×); 3 × weight at 24.25 m/s
  g: 9.82 m/s²; pull on 80 kg 785.6 N; at 3000 m: −924.2 mGal (0.09411%), NOAA 925.8; 2g/R 0.3083 mGal/m; pole vs equator 0.5317%; two racers 1.068e-7 N; bank design 9.780 → 8.232, 9.832 → 8.253
Items:
  ar-acc         17.01  (acceleration)
  ar-g           1.736  (number)
  ar-omega       0.9722  (angular velocity)
  ar-period      6.463  (time)
  ar-freq        0.1547  (frequency)
  ar-rhythm      0.7092  (frequency)
  ar-pair        2.82  (time)
  ar-rule        70.5  (time)
  ar-angle       78.54  (angle)
  ar-u14         12.5  (acceleration)
  ar-u14-ratio   0.7347  (number)
  ar-half-r      2  (number)
  kc-ar-1        13.33  (acceleration)
  kc-ar-2        0.6667  (frequency)
  kc-ar-3        0.75  (angular velocity)
  gr-force       1361  (force)
  gr-fmax        313.6  (force)
  gr-vmax        8.4  (velocity)
  gr-vmax-wide   11.88  (velocity)
  gr-ratio       1.414  (number)
  gr-mu-need     1.736  (number)
  gr-lean        60.06  (angle)
  gr-lean-u14    51.9  (angle)
  gr-push        1571  (force)
  gr-push-x      2.004  (number)
  gr-radius      14.2  (length)
  kc-gr-1        7.668  (velocity)
  kc-gr-2        280  (force)
  kc-gr-3        38.66  (angle)
  bk-design      8.24  (velocity)
  bk-normal      905.3  (force)
  bk-match       40.38  (angle)
  bk-slow-f      184.2  (force)
  bk-slow-mu     0.2305  (number)
  bk-fast-f      439.4  (force)
  bk-fast-mu     0.3791  (number)
  bk-vmax        12.22  (velocity)
  kc-bk-1        11.71  (velocity)
  kc-bk-2        28.86  (angle)
  kc-bk-4        730  (force)
  cr-weight      784  (force)
  cr-crest       136  (force)
  cr-crest-x     0.1735  (number)
  cr-leave       19.8  (velocity)
  cr-tightest    58.78  (length)
  cr-dip         2320  (force)
  cr-dip-x       2.959  (number)
  cr-dip-3x      24.25  (velocity)
  kc-cr-1        406  (force)
  kc-cr-2        1806  (force)
  kc-cr-3        29.7  (velocity)
  gv-earth       9.82  (acceleration)
  gv-force       785.6  (force)
  gv-inv-2       2.455  (acceleration)
  gv-pct         0.09411  (number)
  gv-mgal        924.2  (number)
  gv-noaa        925.8  (number)
  gv-slope       0.3083  (number)
  gv-pole        0.5317  (number)
  kc-gv-1        0.1111  (number)
  kc-gv-2        0.1256  (number)
Practice sheets: p-ar-acc 49, p-gr-vmax 81, p-bk-design 49, p-cr-crest 132, p-gv-alt 13
Final rounds:
  f-ar-acc      A 12.8 | B 21.6 | C 14.4 | D 24.2
  f-ar-omega    A 0.8 | B 1.2 | C 1.2 | D 1.1
  f-ar-rhythm   A 0.625 | B 0.8 | C 0.5 | D 0.5556
  f-gr-force    A 787.5 | B 720 | C 810 | D 960
  f-gr-vmax     A 9.391 | B 9.899 | C 8.573 | D 8.283
  f-gr-lean     A 36.3 | B 46.26 | C 34.23 | D 47.78
  f-bk-design   A 7.522 | B 9.07 | C 8.446 | D 9.934
  f-bk-match    A 34.56 | B 31.69 | C 33.15 | D 34.6
  f-bk-off      A down | B up | C down | D up
  f-cr-crest    A 255 | B 357 | C 286 | D 450
  f-cr-dip      A 1584 | B 1364 | C 1236 | D 1692
  f-cr-leave    A 21 | B 26.19 | C 23.22 | D 18.52
  f-gv-force    A 687.4 | B 834.7 | C 638.3 | D 883.8
  f-gv-alt      A 616.3 | B 1078 | C 539.3 | D 770.2
  f-gv-inv      A 0.04 | B 0.4444 | C 0.16 | D 0.64
Checks: 798 passed, 0 failed.
```

## A11. Sources

The brief's verified facts used here (all accessed 2026-12-16 by the brief):

| # | Used for | Source |
|---|---|---|
| F1–F3 | GS vertical drop, gate distances, direction changes, varied turns (A4, A5; Lesson 1) | FIS, *International Ski Competition Rules (ICR), Book IV*, July 2020, Art. 901–903: https://assets.fis-ski.com/f/252177/bfc1f5fe48/icr_02072020.pdf |
| F4, F5 | World Cup course and terrain; skier speeds (A4; Lessons 1, 4) | Gilgien et al. 2015, *PLoS ONE* 10(3): e0118119: https://pmc.ncbi.nlm.nih.gov/articles/PMC4356573 |
| F6, F7 | training GS course; forces, ski radius and edge angle (Lessons 1, 2) | Spörri et al. 2016, *Br J Sports Med* 50(1):14–19: https://pmc.ncbi.nlm.nih.gov/articles/PMC4717421/ |
| F8 | turn speed and maximum centripetal force (Lessons 1, 2) | Spörri et al. 2012, *Br J Sports Med* 46(15):1072–1077: https://pmc.ncbi.nlm.nih.gov/articles/PMC3505866 |
| F9 | speeds and time per turn by age group (Lessons 1, 2) | Bruhin et al. 2020, *Front. Sports Act. Living* 2:107: https://www.frontiersin.org/journals/sports-and-active-living/articles/10.3389/fspor.2020.00107/full |
| F10 | super-G entry speed, forces, jumps (Lesson 4) | Gilgien et al. 2021, *Scientific Reports* 11:3637: https://pmc.ncbi.nlm.nih.gov/articles/PMC7878813/ |
| F11 | how racers' forces are measured (careers) | Gilgien et al. 2013, *Sensors* 13:9821–9835: https://infoscience.epfl.ch/record/196875/files/1424-8220-13-8-9821.pdf |
| F12 | G (Lesson 5) | NIST CODATA: https://physics.nist.gov/cgi-bin/cuu/Value?bg |
| F13 | Earth's mass, radius, g, equator and pole (Lesson 5) | NASA NSSDC Earth Fact Sheet: https://nssdc.gsfc.nasa.gov/planetary/factsheet/earthfact.html |
| F14 | the free-air gradient (Lesson 5) | Damiani, NOAA NGS (AGU 2013 poster): https://geodesy.noaa.gov/web/science_edu/presentations_archive/files/damiani_agu_2013_v1.pdf |
| R1 | ski cross has banked turns (Lesson 3) | FIS, "The appliance of science to Ski Cross": https://fis-ski.com/inside-fis/news/2024-25/the-appliance-of-science-to-ski-cross |
| Careers | the two occupations (A4) | O*NET OnLine: [27-2022.00](https://www.onetonline.org/link/summary/27-2022.00), [17-1022.01](https://www.onetonline.org/link/summary/17-1022.01) |

R2–R3 aren't used.

**Standards** (see A2 for when each was read): AP Physics 1 course page (https://apcentral.collegeboard.org/courses/ap-physics-1/course); NGSS [HS-PS2-4](https://www.nextgenscience.org/pe/hs-ps2-4-motion-and-stability-forces-and-interactions); CCSS [HSA-CED](https://www.thecorestandards.org/Math/Content/HSA/CED/) and [HSG-SRT](https://www.thecorestandards.org/Math/Content/HSG/SRT/).

**Reference text for the lab's `REFS`:** OpenStax *College Physics 2e*, chapter 6 (Uniform Circular Motion and Gravitation), as Speed by Design. The implementer records the section links.

---

# PART B: IMPLEMENTATION REQUIREMENTS

## B1. Placement

- **Lab:** id `race-hill`, route `learning-lab/race-hill/`, on the kit's mission shell (`mountMissions`). Root class `.rhl`. Ski styling (`body.lab--ski`, as Soft Landings).
- **Sport:** `sport: 'ski'` in `activities.mjs`. It's listed first on the five Ski Physics Unit 6 topic pages (`ski/classes/physics/…`) and becomes the Unit 6 card on the Ski Physics course page; it's listed under "Also in Skiing" on the MTB ones (Speed by Design and Berm Lab are unchanged).
- **Home topic:** `phys1.uniform-circular-motion`.
- **Each topic → its lesson route:**

| Topic | Route |
|---|---|
| `phys1.uniform-circular-motion` | `learning-lab/race-hill/#arc` |
| `phys1.flat-turns` | `#grip` |
| `phys1.banked-turns` | `#bank` |
| `phys1.vertical-circles` | `#crest` |
| `phys1.gravitation` | `#gravity` |

- **Back link:** `main.js` accepts `?from=ski/classes/…` (check-site tests it).
- **Links out, not changed:** Lesson 2's "Open Carve Lab" (`learning-lab/carve-lab/`, new tab). Carve Lab, Speed by Design and Berm Lab aren't touched. The planned Ski Lab tool "Gate Timing Challenge" isn't built here (open question 3).

## B2. Reuse

- **The kit, as it is:** the mission shell (`missions.js`), `ask.js` question types (quantity, number, choice, written), hints, practice sheets, the final, the artifact and the report; **`circular.js`** for every formula (`centripetalAcc`, `period`, `frequency`, `angularVelocity`, `flatGripLimit`, `leanAngle`, `matchedBank`, `designSpeed`, `bankForces`, `bankGripLimit`, `crestNormal`, `dipNormal`, `goLightSpeed`, `GRAV`, `gravityForce`, `surfaceGravity`, `inverseSquare`); `kinematics.js` (`G`); `quantity.js` (no new kinds needed: acceleration, frequency, angular velocity, force, velocity, angle, length and time all exist); `controls.js`; `dom.js` (`el()`, `svg()`); the floating calculator; Lock In; Fresh start.
- **One kit addition, in `lesson-kit/circular.js`, next to `surfaceGravity`:** `gravityAtAltitude(M, R, h)` = GRAV·M/(R + h)², the pull of gravity per kilogram at a height h above a body's surface (h in metres). Pure, names no lab, documented in the file's header, with tests in `test-circular.mjs` (it equals `surfaceGravity` at h = 0; a quarter of it at h = R; Earth at 3000 m is 9.2 × 10⁻³ m/s² weaker, 0.0941%). The 2h/R shortcut and NOAA's 0.3086 mGal/m stay in the lab's own `logic/model.js`.
- **The ×10⁻⁵ mGal conversion and per cents** are computed in the lab's model; answers are plain numbers (`number` type), so `quantity.js` doesn't change.
- **Reference labs:** Speed by Design (`learning-lab/speed-by-design/`) for the five-lesson circular-motion structure and benches; Soft Landings (`learning-lab/soft-landings/`) for Ski styling, the Ski back link and the Ski topic pages.

## B3. Interactive activity requirements

| Interactive | Controls (and keyboard) | Live updates | Computed from the model | Presets | Graded? | Reduced motion |
|---|---|---|---|---|---|---|
| **Arc bench** (L1) | speed 10–25 m/s, radius 8–40 m (sliders with typed boxes); time per turn (1.41 s / 1.58 s / slider 1.0–2.5 s) | top view: a dot on the arc through a gate, a velocity arrow and an acceleration arrow, to scale and unlabelled; a side view with the weight and inward-push arrows to one scale; a rhythm strip of left-right marks | `circular.js` | GS apex (17.5, 18), U14 (15.0, 18) | no | static arrows; the rhythm strip shows marks without ticking |
| **Grip bench** (L2) | speed 5–25 m/s, radius 8–40 m, μ 0.2–0.6 ("model value"), mass 50–100 kg | "grip needed" vs "grip available" bars (unnumbered; the needed bar is clipped with an arrow when off the scale); past the limit, a dashed straight path off the turn and a hatched bar; a skier figure from behind at the lean angle; **"Open Carve Lab"** (new tab) with disclaimer 3 | `circular.js` | GS apex, U14, a 36 m arc | no | static |
| **Bank cross-section** (L3) | bank 0–45° (whole degrees, typed box any value), radius 8–25 m, speed 4–16 m/s | weight, normal and friction arrows to scale; friction's label "up the slope" / "down the slope" / "none needed"; a grip-needed bar against the 0.4 line | `circular.js` (`bankForces`) | the ski-cross bank (12 m, 30°), flat snow | no | static |
| **Profile bench** (L4) | crest radius and compression radius 20–100 m; speed 10–28 m/s | side profile; weight and normal arrows at the crest's top and the compression's bottom; unnumbered "× weight" bars with a 1 × mark; a "leaves the snow" marker and dashed flight path when N would go below 0 | `circular.js` | the crest (40 m), the compression (30 m), entry speed (24 m/s) | no | static |
| **Gravity gauge** (L5) | altitude 0–5000 m; equator / mid-latitude / pole; distance 1–5 R | a magnified, unnumbered gauge of g whose only marks are the words "equator, sea level" and "pole, sea level" at its ends; the bank's design-speed bar redrawn with that g; the weight arrow shrinking as 1/d² beside an unnumbered 1/d² curve | `circular.js` (`gravityAtAltitude`, `inverseSquare`, `designSpeed`) with F13's values | sea level, 3000 m, pole, equator | no | static |

Every drawing is from the model, and no drawing decides a result. **No bench prints a number a question asks for:** bars and arrows have no value labels; no acceleration, frequency, angle, speed limit, design speed, force or change in g is shown as a number; **no prediction's reveal text states a number a later item asks for** (the Soft Landings review, I1). The gauge's two end marks are words, not values, and no per cent or mGal is shown. Each interactive states its model beside it: "One point racer · steady speed · level snow in turns · μ is a model value · arcs are model shapes · g = 9.8 m/s²".

## B4. Progress, XP and reporting

- **Question kinds** (`race-hill:<kind>`, lowercase): every id in A7, the practice kinds `p-ar-acc`, `p-gr-vmax`, `p-bk-design`, `p-cr-crest` and `p-gv-alt`, and the 15 final ids.
- **Skills:** each kind maps to the full skill id of its A7 "Skill" column (`phys1.<topic>.<skill>`). Practice kinds map as their A7 row.
- **Practice keys:** generated sheets get a question key so new numbers count as new questions.
- **`content/classes/activities.mjs`:** a `RACE_HILL` map and the activity entry (type `lab`, status `live`, access `public`, `sport: 'ski'`, home `phys1.uniform-circular-motion`, route, summary, objectives, stages for the five routes, tracking `{ gameId: 'race-hill', questions: RACE_HILL }`). Then `build-classes.mjs` and `build-catalog.mjs`.
- **`supabase/rewards.sql`:** a `reward_activities` row for `race-hill` ('Race Hill', 'lab', 'phys1', in Soft Landings' form), and `('race-hill.final', 'race-hill', 'Race Hill: Race Hill Analyst', array[the 15 final ids])` in `reward_assessments`.
- **`supabase/mistakes.sql`** (`build-mistakes.mjs`): the plain names of the A8 codes new to this lab.
- **`scripts/check-site.mjs`:** the `LABS` entry (`course: 'phys1'`, the Ski sport), the B6 disclaimers, the topic → lesson link check for all five routes (Ski topic pages), the kit-coupling list, and the kit-independence check still passing with `gravityAtAltitude` added.
- **Knowledge base:** `build-knowledge-base.mjs`, and a row in `curriculum/ski-research/used-concepts.md` (race week: GS turns by FIS rules vs measured racer forces; a ski-cross bank; a super-G crest and compression; g with altitude and latitude).
- **The report:** accuracy by lesson, slips by misconception (grouped: circles and rhythm · forces in turns · grip and models · angles · banks · crests and compressions · gravity and per cents · units), the written answers, and buttons to revisit. Slips appear once, grouped.

**Video spaces** (`docs/VIDEO-SPACES.md`): five spaces, one per lesson, added to `learning-lab/video-spaces/spaces.js` under unit `circular-motion-and-gravitation` with lab `race-hill` (the unit already has Speed by Design's five; these are additional, for ski clips), plus the `onPage: videoSpaces('race-hill')` option in `main.js` and the stylesheet in `index.html`. Proposed text (the `watch` questions hold for any good clip):

| Route | after | Title | Watch for | Film idea (owner only) |
|---|---|---|---|---|
| `arc` | `rh-ar-1` | A turn is part of a circle | Imagine the whole circle this turn belongs to. Where is its center? | From above or high on the side of the slope: a skier making round, even turns. |
| `grip` | `rh-gr-1` | Skid or carve? | Look at the tracks. Is the ski sliding sideways or cutting a clean line? | Low and close: one skidded turn and one carved turn on groomed snow, with the tracks in shot. |
| `bank` | `rh-bk-1` | What the bank adds | Which way does the snow's surface face? Which way does it push the skis? | A skier through a banked turn, filmed from the outside of the turn. |
| `crest` | `rh-cr-1` | Light over the top | Where does the skier look lightest? Do the skis stay on the snow? | Side on: a skier over a rounded roller at two different speeds. |
| `gravity` | `rh-gv-1` | Gravity shapes every jump | The same pull brings every skier down. What would change if it were weaker? | Side on, camera still: one clean jump with the whole arc in the shot. |

Every clip follows the existing rules (no filming location, consent to publish); the film ideas are suggestions, not instructions to ski anything.

## B5. Visual and accessibility requirements

- **Palette:** the site's dark lab palette with the Ski styling.
- **Art:** original line drawings: a top view of a GS gate and arc, a skier from behind and from the side, a bank cross-section, a side profile of a crest and compression, a globe with a mountain for the gravity gauge. No photos and no brand names, so no licensing question. Gates are generic (no sponsor marks).
- **Directions:** "up the slope" and "down the slope" are words on the arrows, not colour alone. Light and heavy are a bar with a 1 × weight mark and text.
- **Units in answer boxes:** each quantity box has a visible hint of the expected kind; each number box says what the number is ("in g", "a per cent", "in mGal").
- **Injury context:** stated once, in plain words, in Lesson 2's concept text (A6). No images, no detail.
- Everything else per `teaching-framework.md` §5: keyboard, labels, `aria-live` feedback, reduced motion, 390 px with no sideways scroll, 44 px targets; each bench has a text description.

## B6. Disclaimers to enforce

check-site must find all five strings, word for word, in the lab:
1. "This lab works out what physics says about turns, banks and crests. It isn't advice on how fast to ski or how to turn. Speeds and forces here are modelled or come from studies of elite racers on closed race courses; never use a number here to choose a speed or a line."
2. "FIS rules are quoted for their physics. Real race courses are set, inspected and approved by qualified officials; this isn't a guide to setting or judging a course."
3. "Nothing here is a recommendation about skis, edges, tuning or bindings."
4. "The grip value, the bank, the crest and compression radii and the turn's radius are model values, not measurements."
5. "Cinder Peak, its race hill and its race week are made up for this lesson. The course rules come from FIS; the speeds and forces come from published studies of racers, credited where shown."

**Where:**
- Disclaimer 1: every mission and the Course Report.
- Disclaimer 2: beside every quoted FIS rule (Lesson 1's hook and concepts) and on the Course Report.
- Disclaimer 3: beside the grip bench's Carve Lab link, beside F7's edge angles, and on the Course Report.
- Disclaimer 4: beside the arc bench, grip bench, bank cross-section and profile bench, and on the Course Report.
- Disclaimer 5: the opening screen and the Course Report.

Race Hill isn't a park lab, so Soft Landings' park safety note isn't required; disclaimer 1 does that job here.

## B7. Acceptance criteria

1. Every A10 value is recomputed by `scripts/test-race-hill.mjs` from the lab's model through `circular.js`, and matches the A10.1 script.
2. Every question in every lesson, practice sheet and final round is well formed: it accepts its own answer (typed with a unit where it's a quantity, and at its three-figure rounding), rejects every trap with the right code, and no trap sits in the answer's window.
3. Units: 0.709 Hz and 0.709 rev/s are accepted for `ar-rhythm`, 0.709 rad/s is `wrong-unit`; 0.972 rad/s for `ar-omega`, 0.972 Hz is `wrong-unit`; 30.2 km/h is accepted for `gr-vmax` (8.40 m/s), and 8.40 m/s² is `wrong-unit`.
4. `gravityAtAltitude` is in `circular.js` with its tests; every existing kit suite still passes, and the kit names no lab.
5. All 16 unit skills are tracked: `questionKinds()` covers every skill in A2, and `activities.mjs` maps every kind.
6. The five Ski topic pages link to the five routes, Race Hill first; the Ski Physics course page's Unit 6 card is Race Hill; the MTB topic pages list it under "Also in Skiing"; Speed by Design, Berm Lab and Carve Lab are unchanged.
7. No bench shows a number a question asks for, and no prediction's reveal text states one (B3).
8. No sidecut radius or edge-angle-to-radius calculation appears anywhere in the lab (Carve Lab's subject); Lesson 2 links to Carve Lab.
9. The five disclaimers appear where B6 says, and check-site enforces them.
10. The final: 15 items, four rounds with A10's numbers, pass at 12 of 15 first tries; the `race-hill.final` row lists the 15 ids.
11. The Course Report prints on one Letter page in black from saved answers, with no recalculation.
12. The five video spaces exist, check-site's video-space checks pass, and `node scripts/test-video-spaces.mjs` passes.
13. Generated prompts use "an" before numbers read with a vowel sound (8, 11, 18, 80, 800…).
14. `node scripts/check-site.mjs` and every offline suite pass, including `test-sports` (Ski coverage).
15. Accessibility: every interactive works by keyboard; feedback is announced; reduced motion shows static frames; no sideways scroll at 390 px; touch targets ≥ 44 px.

## B8. Non-goals

- **Not skiing or racing advice:** no speeds to ski, no line choice, no turning or carving technique. The lean angle is physics, not instruction.
- **Not course setting:** FIS rules are quoted for their physics; nothing here sets, inspects or judges a real course (disclaimer 2).
- **Not equipment:** no sidecut, ski length, edge angle, tuning or binding content (disclaimer 3). Carve Lab, linked, keeps the sidecut physics.
- **Not Carve Lab, Speed by Design or Berm Lab rebuilt.**
- **Not a timing lab:** the planned "Gate Timing Challenge" stays separate (open question 3).
- **Not the runner-up:** no ski-cross course design beyond one labelled bank, no rollers or jumps beyond the super-G crest.
- **No other planets or orbits** (that's Speed by Design); gravitation stays on Earth.
- **No slope along the hill in the circle model, no changing speed or radius within a turn, no air drag.**
- **No individual racer's data:** only published group averages and one unnamed case study's range (F8).

## B9. Proposed changes outside this spec (not made; for the owner)

- **`curriculum/ski-research/cinder-peak.md`, "The mountain" table:** add to "The race hill" row: "GS start 2,400 m, finish 2,000 m (400 m vertical drop); the ski-cross course with one banked turn (12 m, 30°); the super-G's crest (40 m) and compression (30 m). The race series' glacier venue (3000 m) is a separate, fictional place." Add **"the race series' glacier venue (3000 m, fictional)"** as a place used by U6.
- **`content/classes/sport-text.mjs` (Ski wording):**
  - `'phys1.gravitation': { desc: 'Newton’s law of universal gravitation, where g comes from, and how g changes from the valley to a summit and from the equator to the pole.' }`
  - `'phys1.gravitation.surface-gravity': 'Explain where g comes from, and how it changes with altitude and latitude on Earth'`
  - `'phys1.uniform-circular-motion.speed-and-radius': 'Explain how speed and radius change the demands of a turn'` ("corner" → "turn"; optional)
  - The other Unit 6 skills already read correctly for skiing (`design-speed` and `leave-ground` have Ski wording; the rest don't name the bike).
- **`content/classes/sport-hooks.mjs`, Ski hook for `phys1.gravitation`:** the current hook ("On a smaller planet, the same jump would hang in the air longer") points at other planets, which this lab doesn't use. Proposed: "The same g that brings a skier down from a jump comes from Newton’s law of universal gravitation. It’s a little weaker at the top of the mountain than in the valley; how little is the surprise."
- **`docs/VIDEO-SPACES.md`:** its line "Mathlete Ski's own lab (Soft Landings) and topic pages have none" changes once Race Hill's spaces are built (open question 4).

---

## Open questions for the owner (Gate B)

1. **Skidding grip μ = 0.4** as one labelled model value (the brief gives 0.3–0.5 with no source), with 0.2–0.6 on the bench. OK?
2. **Cinder Peak elevations:** the race hill's GS runs from 2,400 m to 2,000 m (a 400 m drop, inside FIS's range). This spec owns those numbers; `cinder-peak.md` should record them (B9). OK, or another drop (it must stay 300–450 m)?
3. **Gate Timing Challenge** (brief §11): keep the planned Ski Lab tool separate from Race Hill (the default)?
4. **Video spaces in a Ski lab:** five spaces for ski clips (B4). Until now Ski labs have none. Add them (the default), or leave Race Hill without, as Soft Landings is?
5. **Rhea's surname (resolved at Gate B, 2026-12-17).** The setting doc first named her Rhea Lindqvist, but Lindqvist is used by Ari (Wheel Bench) and Kai (Frame the Line) in MTB labs, so she is renamed **Rhea Halvorsen**, a surname no other lab or spec uses.
6. **The final covers 15 of 16 skills**, 3 per lesson; `speed-and-radius` is tracked in Lesson 1 only (as in Speed by Design). OK?
7. **Small changes in g as per cents and mGal** (plain numbers) rather than m/s², because the kit's ±0.01 answer floor can't tell 0.009 m/s² from zero. OK, or add an explicit tolerance for m/s² answers instead?
8. **The sport-text and hook changes** in B9 (Ski wording for gravitation). Approve them for the implementer to make?
9. **Not verified (from the brief):** the July 2020 ICR edition (later editions not checked for changes to Art. 901); the PLoS ONE correction to F4–F5; Spörri 2012's labels (the lab quotes only F8's shared range). The spec relies on them as the brief records them.
