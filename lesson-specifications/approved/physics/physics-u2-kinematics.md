---
slug: physics-u2-kinematics
sport: mtb
stage: spec
status: approved
approved_by: owner
approved_on: 2026-12-08
approval_note: 'Approved in chat (Gate B): "approve the frame by frame spec". Approved as written; the four open questions keep their drafted defaults: the name Frame by Frame, a 15-item final covering 12 of 22 skills, 32.2 ft/s² in Jump Lab feet mode, and sim.js deferred.'
previous: curriculum/mtb-research/physics-u2-kinematics.md
---

# Lesson specification: Frame by Frame

**Mathlete MTB · Physics · Unit 2: Kinematics: The Science of Motion**

> Built from the approved research brief (`previous` above). Gate A was approved 2026-12-08, with three answers from the owner:
> - **"Frame by Frame (Recommended)":** the concept. A junior ride-data analyst studies a slow-motion clip of one bike-park run.
> - **"Link out (Recommended)":** the projectile mission sends students to the existing **Jump Lab** to check their prediction. Jump Lab stays as it is, apart from the next point.
> - **"Change Jump Lab to 9.8 (Recommended)":** g = 9.8 m/s² everywhere in the course, so Jump Lab changes from 9.81 to 9.8 (B1).
>
> **Rules:**
> - Follow `curriculum/mathlete-philosophy.md`, `curriculum/teaching-framework.md` and the physics rules in `product-specs/physicsCourseBlueprint.md` §3.
> - Every answer is computed and checked (§A10).
> - Real-world claims come only from the brief's verified facts, cited by ID (F1–F11).
>
> **Part A is the educational content and Part B is the software requirements.** Educators review Part A; the implementer builds both.
>
> **Authoring decisions** (the owner can overrule any at Gate B):
> - **The lessons follow the course map's order:** One Dimension → Graphs → Constant Acceleration and Free Fall → Vectors → Projectile Motion. It's also the clip's order: the drop-in and run-in, the graphs of that ground run, the braking zone and the glove, the arrows at the lip, then the air.
> - **One clip carries all five lessons** (A5): "Clip 01", a fictional rider's run down a fictional bike park's intermediate jump line, filmed side-on at 240 frames per second.
> - **The classroom numbers were changed from the brief's proposal** (A10 records why). The brief left the final values to the author:
>   - **Takeoff 7.5 m/s at 30°**, not 8.0 m/s. 7.5 m/s is exactly 27 km/h, a setting on Jump Lab's metric speed slider, and 30° is on its angle slider. So the student can set Jump Lab to the clip's own jump. 8.0 m/s (28.8 km/h) isn't on the slider's 0.5 km/h steps.
>   - **The whole ground run was re-scaled to 7.5 m/s:** drop-in 2.5 m/s² for 3.0 s; run-in 1.5 s; gates 3.0 m apart read 96 frames; braking at 3.75 m/s² for 2.0 s and 7.5 m.
>   - **The glove drop is 1.225 m in exactly 120 frames,** so the clip's own data gives g = 9.8 m/s².
> - **Units are SI throughout,** and units are part of every number answer (blueprint §3). The student types "7.5 m/s". A missing unit is explained and doesn't count as a try; a wrong kind of unit is marked wrong (B3).
> - **Number answers are accepted within ±1%** (at least ±0.01), and the lesson says to give three significant figures. Every key's three-figure rounding lands inside its window (A10).
> - **The final has 15 items, three per lesson.** Pass: **12 of 15** on the first try (80%).
> - **Three new kit modules, as the blueprint planned** (§5): `quantity.js` (numbers with units), `vec.js` (2-D vectors) and `kinematics.js` (constant acceleration and projectiles). `sim.js` is **not** needed here: the clip is stepped frame by frame, and Jump Lab already animates the jump. It waits for a later unit (B2).
> - **Jump Lab joins by a link that opens in a new tab,** with the clip's settings listed beside it. Jump Lab's own ten tracked questions keep counting as they do now (B1).

---

# PART A: EDUCATIONAL CONTENT

## A1. Metadata

| Field | Value |
|---|---|
| Sport | Mathlete MTB (`mtb`) |
| Course | Physics (`phys1`) |
| Unit | 2: Kinematics: The Science of Motion |
| Lessons | 1. Motion in One Dimension (`phys1.kinematics`) · 2. Motion Graphs (`phys1.motion-graphs`) · 3. Constant Acceleration and Free Fall (`phys1.accelerated-motion`) · 4. Vectors (`phys1.vectors`) · 5. Projectile Motion (`phys1.projectile-motion`) |
| Module name | **Frame by Frame** (working title from the brief; see open question 1). Lab id `frame-by-frame`. Checked 2026-12-08: no lab, lesson or file in `content/`, `learning-lab/`, `curriculum/lesson-library/`, `scripts/`, `docs/` or `lesson-specifications/` uses "frame-by-frame", "Copperline" or "Avery Lund". The only "Frame by Frame" in the repository is the brief. |
| Student role | Junior ride-data analyst for the film and coaching crew at **Copperline Bike Park** (fictional). **Avery Lund** (fictional; they/them) is the crew's coach and asks the questions. The rider in the clip is "the crew's test rider" and isn't named. |
| The clip | **Clip 01:** one run down Copperline's intermediate jump line. Drop-in ramp, run-in, tabletop, braking run-out, filmed side-on at 240 frames per second (A5). |
| Artifact | **Run Report:** a one-page sheet of the clip's frame data, graphs, vectors and predictions, built from the student's saved answers (A9). |
| Estimated time | About 35 minutes per lesson (5 lessons), 20 minutes for the final and 10 for the Run Report: about 3½ hours |
| Levels | Foundation · Application · Challenge (the blueprint's names; stored as beginner, intermediate, advanced) |

## A2. Standards and learning objectives

**What was confirmed, and where (2026-12-08):**
- **AP Physics 1.** The course page on AP Central (https://apcentral.collegeboard.org/courses/ap-physics-1/course) confirms **"Unit 1: Kinematics"** (10%–15% of the multiple-choice section). The topic numbers (1.1, 1.2, …) are in the Course and Exam Description PDF, which couldn't be read as text, so no topic number is cited. This unit is benchmarked to AP Unit 1 as a whole.
- **NGSS.** No high-school performance expectation is about kinematics alone. The blueprint (§2) places HS-PS2-1 in Unit 3, so none is claimed here.
- **Common Core mathematics.** The math the unit uses is tagged with the standards below. Their text was read 2026-12-08 on thecorestandards.org. That site is an unofficial copy of the CCSS text, and is the one the other Mathlete specs link to.
  - **HSF-IF.B.6:** "Calculate and interpret the average rate of change of a function (presented symbolically or as a table)…" and "Estimate the rate of change from a graph."
  - **HSF-IF.B.4:** "For a function that models a relationship between two quantities, interpret key features of graphs and tables in terms of the quantities, and sketch graphs showing key features given a verbal description of the relationship." (The page continues with the list of key features.)
  - **HSA-CED.A.4:** "Rearrange formulas to highlight a quantity of interest, using the same reasoning as in solving equations."
  - **HSG-SRT.C.8:** "Use trigonometric ratios and the Pythagorean Theorem to solve right triangles in applied problems."
  - **HSN-VM.A.1 (+):** "Recognize vector quantities as having both magnitude and direction…"
  - **HSN-VM.A.3 (+):** "Solve problems involving velocity and other quantities that can be represented by vectors."
  - **HSN-VM.B.4.a:** "Add vectors end-to-end, component-wise, and by the parallelogram rule. Understand that the magnitude of a sum of two vectors is typically not the sum of the magnitudes."
  - **HSN-VM.B.4.b:** "Given two vectors in magnitude and direction form, determine the magnitude and direction of their sum."
  - **HSN-VM.B.4.c:** vector subtraction, v − w as v + (−w), done component-wise or graphically (paraphrased).
  - The (+) standards are beyond the CCSS college-and-career core. They're cited because a physics course uses them, marked "(+)" below.

| Lesson | Skill id | Objective (student-facing) | Standard |
|---|---|---|---|
| 1 | `phys1.kinematics.distance-displacement` | I can tell distance from displacement, and speed from velocity, on the clip's run-out. | AP Physics 1 Unit 1 |
| 1 | `phys1.kinematics.average-velocity` | I can turn frame counts into time and calculate an average speed or average velocity. | AP Physics 1 Unit 1; [HSF-IF.B.6](https://www.thecorestandards.org/Math/Content/HSF/IF/) |
| 1 | `phys1.kinematics.instantaneous-velocity` | I can estimate the velocity at one instant from frames close on either side of it, and say how it differs from an average. | AP Physics 1 Unit 1; [HSF-IF.B.6](https://www.thecorestandards.org/Math/Content/HSF/IF/) |
| 1 | `phys1.kinematics.acceleration` | I can calculate an acceleration, including a negative one when the rider brakes. | AP Physics 1 Unit 1 |
| 1 | `phys1.kinematics.reference-frames` | I can choose a positive direction and a starting point, and give each velocity and acceleration the right sign. | AP Physics 1 Unit 1 |
| 2 | `phys1.motion-graphs.read-xt` | I can read velocity from the slope of a position–time graph, including a tangent's slope. | AP Physics 1 Unit 1; [HSF-IF.B.6](https://www.thecorestandards.org/Math/Content/HSF/IF/) |
| 2 | `phys1.motion-graphs.read-vt` | I can read velocity and acceleration from a velocity–time graph. | AP Physics 1 Unit 1; [HSF-IF.B.4](https://www.thecorestandards.org/Math/Content/HSF/IF/) |
| 2 | `phys1.motion-graphs.area-displacement` | I can find a displacement from the area under a velocity–time graph. | AP Physics 1 Unit 1 |
| 2 | `phys1.motion-graphs.sketch-graphs` | I can pick or sketch the matching x–t, v–t and a–t graphs for a described stretch of the run. | AP Physics 1 Unit 1; [HSF-IF.B.4](https://www.thecorestandards.org/Math/Content/HSF/IF/) |
| 3 | `phys1.accelerated-motion.kinematic-equations` | I can choose the constant-acceleration equation that fits what I know and what I'm asked. | AP Physics 1 Unit 1; [HSA-CED.A.4](https://www.thecorestandards.org/Math/Content/HSA/CED/) |
| 3 | `phys1.accelerated-motion.stopping-distance` | I can calculate a stopping distance, and explain why doubling the speed quadruples it. | AP Physics 1 Unit 1; [HSA-CED.A.4](https://www.thecorestandards.org/Math/Content/HSA/CED/) |
| 3 | `phys1.accelerated-motion.free-fall` | I can solve free-fall problems with g = 9.8 m/s², and measure g from the clip's frames. | AP Physics 1 Unit 1 |
| 3 | `phys1.accelerated-motion.multi-stage` | I can solve a two-stage run, speeding up and then braking, by carrying the speed from one stage to the next. | AP Physics 1 Unit 1 |
| 4 | `phys1.vectors.scalars-vectors` | I can tell scalar and vector quantities apart. | AP Physics 1 Unit 1; [HSN-VM.A.1](https://www.thecorestandards.org/Math/Content/HSN/VM/) (+) |
| 4 | `phys1.vectors.components` | I can split a displacement or a velocity into horizontal and vertical components. | AP Physics 1 Unit 1; [HSG-SRT.C.8](https://www.thecorestandards.org/Math/Content/HSG/SRT/); [HSN-VM.A.3](https://www.thecorestandards.org/Math/Content/HSN/VM/) (+) |
| 4 | `phys1.vectors.add-vectors` | I can add vectors tip to tail and by components, and subtract them to find a change in velocity. | AP Physics 1 Unit 1; [HSN-VM.B.4.a, B.4.c](https://www.thecorestandards.org/Math/Content/HSN/VM/) |
| 4 | `phys1.vectors.resultant` | I can find a resultant's size and direction. | AP Physics 1 Unit 1; [HSN-VM.B.4.b](https://www.thecorestandards.org/Math/Content/HSN/VM/) |
| 5 | `phys1.projectile-motion.components` | I can find the takeoff velocity's components, from the angle or from the air frames. | AP Physics 1 Unit 1; [HSG-SRT.C.8](https://www.thecorestandards.org/Math/Content/HSG/SRT/) |
| 5 | `phys1.projectile-motion.independence` | I can explain why horizontal and vertical motion in the air don't affect each other. | AP Physics 1 Unit 1 |
| 5 | `phys1.projectile-motion.flight` | I can calculate time to the peak, airtime, peak height and range. | AP Physics 1 Unit 1; [HSN-VM.A.3](https://www.thecorestandards.org/Math/Content/HSN/VM/) (+) |
| 5 | `phys1.projectile-motion.predict-landing` | I can predict where a rider touches down, including on a downslope, and check it in Jump Lab. | AP Physics 1 Unit 1 |
| 5 | `phys1.projectile-motion.launch-variables` | I can explain how takeoff speed and angle change the airtime and range. | AP Physics 1 Unit 1 |

All 22 skills of the unit appear.

## A3. Prerequisite knowledge

| Needed | Taught in | How Frame by Frame helps a student who lacks it |
|---|---|---|
| SI units, and converting km/h ↔ m/s | Physics Unit 1 (`phys1.scientific-measurement`; no lab yet) | The workbench shows "÷ 3.6" with the clip's own 27 km/h = 7.5 m/s, and the answer box lists the units it accepts. |
| Rearranging a formula | Physics Unit 1 (`phys1.mathematics-review`); Algebra 1 (Dream Line Goes Pro) | Lesson 3's worked examples rearrange each equation one step at a time, and hint 2 of every equation item names the step. |
| Slope as a rate of change | Algebra 1 Unit 3 (`alg1` linear relationships; Map the Line) | Lesson 2 draws the rise and run on the graph, with their units, before dividing. |
| Area of a triangle and rectangle | earlier grades; Geometry Unit 8 (Runoff) | Lesson 2 shades each piece under the v–t graph, with its base and height labelled. |
| Square roots and the quadratic formula | Algebra 1 Unit 8 (Pump Track Architect) | Free-fall times use √ with a worked step. Only the Challenge landing item (`p-land-x`) needs the quadratic formula, and its hints set it up. |
| Sine, cosine and the Pythagorean theorem | Geometry Unit 3 (Panel Point); Physics Unit 1 (`phys1.mathematics-review`) | Lesson 4 opens on the drop-in ramp, a 3-4-5 triangle that needs no trig. Trig arrives with the 30° lip, with "cos for the side next to the angle" on the workbench. |

## A4. Real-world sport context

**The scenario.** Copperline Bike Park's film and coaching crew (fictional) filmed one run down its intermediate jump line in slow motion. Avery Lund (fictional), the crew's coach, asks the student one question: *"What exactly happened on that run, and could we have predicted it?"* The student steps through the clip frame by frame, the way physics students do with video-analysis software, and writes the Run Report.

**What's real (from the brief):**
- **Video analysis is real physics practice.** Tracker is "a free video analysis and modeling tool built on the Open Source Physics (OSP) Java framework", "designed to be used in physics education" (F1). It provides "manual and automated object tracking with position, velocity and acceleration overlays and data", in SI units by default (F2). The lab teaches the method; it neither uses nor embeds Tracker.
- **Phones film this fast.** A current phone's rear camera records "slo-mo video support for 1080p at 120 fps or 240 fps" (F3). The lab names no phone brand: it says "a phone filming at 240 frames per second".
- **Gravity.** The standard acceleration of gravity is 9.806 65 m/s² by definition (F4). The course rounds it to 9.8 m/s², and the clip's glove drop measures it.
- **Jumps are sized as a set.** IMBA Canada's guide says:
  - "Jump length will be 4-7 feet from the lip to the landing for beginner jumps, and will increase with difficulty" (F5)
  - "Jump height should be 2-3 feet for beginner jumps" (F6)
  - "Jump length must be paired with jump height and takeoff angle so riders will hit the landing" (F7)
  - "Table-tops are essential for beginner and lower-intermediate lines" (F8)
  These are context for why the clip's jump is "intermediate". The lab gives no jump-building advice.
- **Jumps in the sport's events** (context only, no affiliation):
  - Crankworx slopestyle, where "athletes ride a course built with jumps, drops, and wooden features, performing tricks in the air for points from judges" (F10)
  - Red Bull Rampage, which "pits the world's best freeride mountain bikers against Utah's brutal desert cliffs" (F11)

**Modeling assumptions (from the brief, A1–A7):**
- **A1:** the clip is 240 frames per second, each frame exactly 1/240 s; the data tables use every 24th frame (0.1 s) on the ground.
- **A2:** the camera is side-on, far away and still; one 1.0 m marker board sets the scale.
- **A3:** the rider is a point (the centre of the bike and rider).
- **A4:** each ground segment has constant acceleration (speeding up on the drop-in, zero on the run-in and the short lip, steady braking on the run-out).
- **A5:** in the air the only acceleration is g = 9.8 m/s² downward; no air resistance.
- **A6:** the jump is a fictional intermediate tabletop; touchdown is modelled where the path meets the landing slope.
- **A7:** a glove dropped from the start deck is a free-fall check.

Every A5 number is fictional. The lab says so beside the clip.

**Careers** (brief §8, O*NET):
- **Camera Operators, Television, Video, and Film** "Operate television, video, or film camera to record images or scenes for … productions" (27-4031.00).
- **Physicists** "Conduct research into physical phenomena, develop theories on the basis of observation and experiments" (19-2012.00).
- **Mechanical Engineers** "Perform engineering duties in planning and designing tools, engines, machines, and other mechanically functioning equipment" (17-2141.00).

**Fictional elements:** Copperline Bike Park, its jump line, the film and coaching crew, Avery Lund, the test rider, Clip 01 and every frame, position, time and speed in it, the timing gates, the marker board, the camera tower and the glove.

**Disclaimers** (the brief's §10, word for word; B6):
1. "The bike park, the crew, the rider and the clip are made up for this lab. The numbers are classroom numbers in realistic proportions, not measurements of a real rider or jump."
2. "This lab is about physics, not riding. It doesn't teach you how to jump, how fast to go, or how to build or size a jump. Riding jumps takes skill, the right gear and the right place, and every real jump is different."
3. "The model leaves things out: air resistance, the rider's body moving, and the camera's perspective. Real motion is messier than the clip."
4. "Never film or measure a jump attempt for this lab. If you want to try video analysis yourself, film something safe, like a ball rolling off a table."

## A5. The central model

**Clip 01** (fictional; 240 frames per second; g = 9.8 m/s²). The ground run uses one coordinate, s, measured along the path from the top of the drop-in, positive in the direction of travel. The air uses x across and y up, from the lip.

| Segment | Model | Numbers | Time in the clip |
|---|---|---|---|
| Drop-in | from rest, constant acceleration along the ramp (A4) | a = 2.5 m/s² for 3.0 s → 7.5 m/s after 11.25 m. The ramp drops 3 m for every 4 m across: 9.0 m across and 6.75 m down. | 0 to 3.0 s (frames 0–720) |
| Run-in | constant velocity, level (A4) | 7.5 m/s for 1.5 s → 11.25 m. Timing gates 3.0 m apart read 0.40 s (96 frames). | 3.0 to 4.5 s |
| Lip and takeoff | the lip is short; takeoff velocity is measured from the first air frames (A4) | 7.5 m/s (27 km/h) at 30° above horizontal: vₓ = 7.5 cos 30° ≈ 6.50 m/s, v_y = 7.5 sin 30° = 3.75 m/s. The air frames show x moving 1.30 m every 48 frames. | 4.5 s, s = 22.5 m |
| Air | projectile, only g (A5) | time to peak 0.383 s; peak 0.717 m above the lip; back at lip height after 0.765 s (184 frames), 4.97 m out | 4.5 to about 5.44 s |
| Landing | tabletop: deck at lip height, knuckle 4.5 m from the lip, landing slope dropping 1 m for every 2 m across (A6) | the rider passes the knuckle with 0.47 m to spare, and touches down on the slope 0.939 s after takeoff, **6.10 m** across and **0.80 m** below the lip | — |
| Run-out (braking) | constant deceleration (A4); its clock starts at 0 when the brakes go on | from 7.5 m/s, a = −3.75 m/s² for 2.0 s → stops after 7.5 m. Then the rider walks the bike 1.5 m back uphill in 3.0 s. | its own clock: 0 to 5.0 s |
| Glove drop | free fall from the start deck (A7) | 1.225 m in 120 frames (0.50 s) → g = 2(1.225)/0.50² = 9.8 m/s²; it hits the ground at 4.9 m/s | — |

**The drop-in's frame table** (every 0.1 s on screen; the samples used in the lessons): s = ½(2.5)t² = 1.25t².

| t (s) | 0 | 0.5 | 1.0 | 1.5 | 1.9 | 2.0 | 2.1 | 2.5 | 3.0 |
|---|---|---|---|---|---|---|---|---|---|
| frame | 0 | 120 | 240 | 360 | 456 | 480 | 504 | 600 | 720 |
| s (m) | 0 | 0.3125 | 1.25 | 2.8125 | 4.5125 | 5.00 | 5.5125 | 7.8125 | 11.25 |

**Key values** (all computed in A10):
- **The ground run:** 22.5 m from the start to the lip, in 4.5 s. The area under v–t is 11.25 + 11.25 = 22.5 m.
- **Displacements:** the drop-in is (9.0, −6.75) m, and the run-in (11.25, 0) m, so start to lip is (20.25, −6.75) m. That's **21.3 m** at **18.4° below horizontal**, less than the 22.5 m ridden.
- **The air:** t_up = v_y/g = 0.383 s; airtime 2v_y/g = 0.765 s; peak v_y²/2g = 0.717 m; range at lip height vₓ × airtime = 4.97 m.
- **At lip height on the way down,** the velocity is (6.50, −3.75) m/s: still 7.5 m/s, now 30° below horizontal. The change in velocity is 7.5 m/s straight down, which is g × airtime.
- **Braking:** stopping distance v²/2a = 7.5²/(2 × 3.75) = 7.5 m. At double the speed, 15 m/s, it would be 30 m (× 4).
- **Distance vs displacement on the run-out:** 7.5 m forward, then 1.5 m back: distance 9.0 m, displacement +6.0 m. Over the 5.0 s, average speed is 1.8 m/s and average velocity +1.2 m/s.

**What's physically meaningful:**
- times and distances are positive; velocities and accelerations carry the sign of the chosen positive direction
- the run's speed stays at or below 7.5 m/s (27 km/h)
- the jump is several times IMBA's beginner length (F5), which is why the lab calls it intermediate
- the touchdown is on the landing slope, past the knuckle (A6)

**What the model leaves out** (said beside the clip): air resistance, the rider's body moving, the camera's perspective, and the small speed lost on the short lip (A4, A5). Why the lip slows a rider is Unit 4 (energy).

## A6. Lessons: progressive teaching sequence

Every lesson ends with a written reflection, saved for the tutor and printed on the Run Report (blueprint §3, PRD "H").

### Lesson 1: Frame Count (`phys1.kinematics`)

1. **Hook:** "Avery drops the clip on the bench. 'The timing gates say 0.40 seconds. The clip says 96 frames. Are they telling the same story? And how fast was the rider going at exactly two seconds, not on average?'"
2. **Objectives:** `distance-displacement`, `average-velocity`, `instantaneous-velocity`, `acceleration`, `reference-frames`.
3. **Concepts and explanations:**
   - **Frames are a clock.**
     - *Simple:* at 240 frames per second, time = frames ÷ 240.
     - *Advanced:* the frame rate sets the smallest time step you can measure (1/240 s ≈ 0.0042 s). Counting frames between two events is how video analysis measures time (F1, F2).
     - *Common errors:* multiplying instead of dividing (`frames-inverted`); treating frames as seconds (`frames-as-seconds`).
   - **Position, distance and displacement.**
     - *Simple:* position is where the rider is on your measuring line. Distance is how far they travelled. Displacement is the change in position, with a sign.
     - *Advanced:* Δs = s_final − s_initial. Distance adds up every bit of travel, so it's never less than |Δs|.
     - *Common errors:* giving the distance for the displacement (`distance-for-displacement`), or the reverse (`displacement-for-distance`); the wrong sign (`sign-flip`).
   - **Speed and velocity; average and instantaneous.**
     - *Simple:* average velocity = displacement ÷ time. Average speed = distance ÷ time.
     - *Advanced:* instantaneous velocity is the average over a very short interval around one instant. With constant acceleration, the average over a short interval *centred* on an instant equals the velocity at that instant.
     - *Common errors:* dividing a position by a clock time (`position-over-time`); giving an average when asked for an instant (`average-not-instant`); giving speed when asked for velocity (`speed-for-velocity`).
   - **Acceleration.**
     - *Simple:* a = change in velocity ÷ time.
     - *Advanced:* a = (v − v₀)/t, in m/s². Slowing down in the positive direction gives a negative acceleration.
     - *Common errors:* dropping the sign (`sign-dropped`); multiplying (`multiplied`) or dividing upside down (`inverted-rate`).
   - **Reference frames.**
     - *Simple:* before measuring, choose where zero is and which way is positive.
     - *Advanced:* the choice changes the signs, not the physics. Flip the positive direction and every velocity and acceleration flips sign; the motion is the same.
     - *Common errors:* keeping the old sign after changing direction (`sign-unchanged`).
4. **Predict first:** "Between frames 240 and 480 (1.0 s to 2.0 s) the rider covers 3.75 m. At frame 480 itself, is the rider going faster than, slower than, or the same as 3.75 m/s?" (Faster / Slower / The same.) It's revealed with the frame scrubber.
5. **Worked example: the timing gates and the frames.**
   - **Given:** gates 3.0 m apart on the run-in; the rider crosses them 96 frames apart; 240 frames per second.
   - **Time:** 96 ÷ 240 = 0.40 s.
   - **Average velocity:** v = Δs/Δt = 3.0 m ÷ 0.40 s = 7.5 m/s, positive (the direction of travel).
   - **In context:** the frames and the gates agree. On the run-in the speed is constant, so the average is also the speed at every instant there.
6. **Interactive activity: the frame scrubber.**
   - The student steps through Clip 01 by one frame or 24 frames at a time and sees the frame number, t = frame ÷ 240, and the rider's position s on the measuring line.
   - **Mark two frames** to get Δs, Δt and the average velocity between them.
   - **Shrink the interval** around one frame (±24, ±12, ±6 frames) and watch the average settle on the instantaneous velocity.
   - **Flip the positive direction** and watch every sign change while the motion stays the same.
   - **Discovery:** an instantaneous velocity is what averages approach as the interval shrinks, and the signs come from your choice of direction.
7. **Guided practice:** `m-frames`, `m-gate`, `m-avg`, `m-inst`, `m-inst-choice`, `m-acc`, `m-brake-acc`, `m-frame`, `m-flip`, `m-distance`, `m-displacement`, `m-roundtrip`, `m-write` (A7).
8. **Knowledge check:** `kc-m-1`, `kc-m-2`, `kc-m-3`, `kc-m-4`.
9. **Independent practice:**
   - **"New gate reading"** (`p-m-gate`): gates 2.0–6.0 m apart, and a speed of 4–12 m/s chosen so the frame count is whole and at most 480. The student turns frames into seconds, then finds the speed. 44 sheets.
   - **"New braking zone"** (`p-m-acc`): a rider brakes from 4–12 m/s to rest in 1.0–4.0 s; the student finds the acceleration, with its sign. 38 sheets.
10. **Completion:** badge **Timekeeper**.

### Lesson 2: The Graphs (`phys1.motion-graphs`)

1. **Hook:** "Avery pins two graphs of the ground run to the board, one of position and one of speed. 'A coach reads these at a glance. Where did the rider speed up, hold, and brake, and how far did they go?'"
2. **Objectives:** `read-xt`, `read-vt`, `area-displacement`, `sketch-graphs`.
3. **Concepts and explanations:**
   - **Position–time graphs.**
     - *Simple:* the slope of an x–t graph is the velocity. Steeper means faster; a curve that gets steeper means speeding up.
     - *Advanced:* on a curve, the velocity at one instant is the slope of the tangent there. The slope of a chord between two points is the average velocity.
     - *Common errors:* reading position ÷ time from the origin instead of the slope (`position-over-time`); a chord's slope for a tangent's (`chord-not-tangent`).
   - **Velocity–time graphs.**
     - *Simple:* read the velocity straight off the graph; the slope is the acceleration.
     - *Advanced:* a straight sloped line is constant acceleration, a level line is constant velocity, and a line heading for zero is braking.
     - *Common errors:* reading the wrong axis (`read-time-axis`); giving the height instead of the slope (`height-not-slope`).
   - **Area under a v–t graph.**
     - *Simple:* the area under a v–t graph is the displacement.
     - *Advanced:* split the area into triangles and rectangles. Area below the axis counts as negative displacement.
     - *Common errors:* forgetting the triangle's half (`no-half`); one rectangle over the whole time (`rectangle-not-triangle`); leaving a piece out (`one-piece`); giving the slope for the area (`slope-not-area`).
   - **Matching graphs.**
     - *Simple:* the same motion has three graphs: x–t, v–t and a–t. Constant acceleration is a curve, a sloped line and a level line.
     - *Advanced:* move from one graph to the next by slope (x–t → v–t → a–t) or by area (a–t → v–t → x–t).
     - *Common errors:* choosing a graph of the wrong shape (`wrong-graph`).
4. **Predict first:** "On the v–t graph, the drop-in is a sloped line and the run-in is level. They last 3.0 s and 1.5 s. Did the rider cover more ground on the drop-in, on the run-in, or the same on each?" (Drop-in / Run-in / The same.) It's revealed by shading the two areas: 11.25 m each.
5. **Worked example: how far before the lip?**
   - **Given:** the v–t graph rises from 0 to 7.5 m/s over 0–3.0 s, then stays at 7.5 m/s to 4.5 s.
   - **Area 1 (triangle):** ½ × 3.0 s × 7.5 m/s = 11.25 m.
   - **Area 2 (rectangle):** 1.5 s × 7.5 m/s = 11.25 m.
   - **Displacement:** 22.5 m, where the lip is.
   - **In context:** the graph alone, with no stopwatch on the course, tells the crew how long the run-in to the lip is.
6. **Interactive activity: the graph bench.**
   - Plots the ground run's frame data as x–t, v–t and a–t, stacked, with one shared time axis.
   - **Slide a time cursor** across all three graphs together; the clip frame for that time shows beside them.
   - **"Tangent"** draws the x–t tangent at the cursor and gives its slope. **"Chord"** draws the line between two marked times.
   - **"Shade area"** fills the v–t area between two times and gives each piece's area.
   - Presets: the drop-in and run-in, the run-out, and the run-out with the walk back (where velocity goes negative).
   - **Discovery:** the slope of one graph is the height of the next, and the area under v–t is the change in position.
7. **Guided practice:** `g-xt-shape`, `g-xt-slope`, `g-tangent`, `g-vt-read`, `g-vt-slope`, `g-area-dropin`, `g-area-total`, `g-area-runout`, `g-at`, `g-sketch`, `g-write` (A7).
8. **Knowledge check:** `kc-g-1`, `kc-g-2`, `kc-g-3`.
9. **Independent practice:**
   - **"New run graph"** (`p-g-area`): speed up from rest to 4–10 m/s in 1–4 s, then hold for 1–3 s. The student finds the displacement from the area. 84 sheets.
10. **Completion:** badge **Graph Reader**.

### Lesson 3: Speed Up, Slow Down (`phys1.accelerated-motion`)

1. **Hook:** "Avery points at the run-out. 'The rider stopped in 7.5 metres. If they'd come in twice as fast, would they need 15 metres? And can the clip tell us what g is?'"
2. **Objectives:** `kinematic-equations`, `stopping-distance`, `free-fall`, `multi-stage`.
3. **Concepts and explanations:**
   - **The four constant-acceleration equations.**
     - *Simple:* v = v₀ + at; Δx = v₀t + ½at²; v² = v₀² + 2aΔx; Δx = ½(v₀ + v)t.
     - *Advanced:* each equation leaves out one of the five quantities (Δx, v₀, v, a, t). List what you know and what you want, then use the equation that leaves out the one you don't know and don't need.
     - *Common errors:* choosing an equation with two unknowns (`wrong-equation`); forgetting ½ (`no-half`); giving the velocity for the distance (`velocity-for-distance`) or the reverse (`distance-for-velocity`).
   - **Stopping distance.**
     - *Simple:* to stop from speed v at a steady deceleration a, the distance is d = v²/(2a).
     - *Advanced:* it comes from v² = v₀² + 2aΔx with v = 0. Because v is squared, doubling the speed quadruples the distance.
     - *Common errors:* forgetting the 2 (`forgot-2a`); dividing v by a, which is the time (`time-for-distance`); doubling the distance with the speed (`linear-in-v`).
   - **Free fall.**
     - *Simple:* anything dropped speeds up downward at g = 9.8 m/s², with no air resistance.
     - *Advanced:* from rest, a fall of h takes t = √(2h/g), and lands at v = gt. Turn it round, g = 2h/t², and the clip measures g. The standard value is 9.806 65 m/s² (F4); 9.8 is that, rounded.
     - *Common errors:* leaving out the 2 (`no-two`) or the square root (`no-sqrt`); giving the average speed for the final speed (`average-speed`); thinking g is a speed (`g-is-speed`); dividing distance by time for g (`v-not-a`).
   - **Two-stage motion.**
     - *Simple:* solve one stage, then carry its final speed into the next as the starting speed.
     - *Advanced:* the stages share one value (the speed where they meet). Add the distances and the times.
     - *Common errors:* answering one stage only (`one-stage`).
4. **Predict first:** "The rider stops in 7.5 m from 7.5 m/s. With the same brakes, how far from 15 m/s?" (15 m / 22.5 m / 30 m / 60 m.) It's revealed on the braking bench.
5. **Worked examples:**
   - **The stop.**
     - *Given:* v₀ = 7.5 m/s, v = 0, a = −3.75 m/s² (positive is forward).
     - *Wanted:* Δx; no time is given, so use v² = v₀² + 2aΔx.
     - *Steps:* 0 = 7.5² + 2(−3.75)Δx, so Δx = 56.25 ÷ 7.5 = 7.5 m.
     - *In context:* the braking zone has to be at least 7.5 m, at this speed and this deceleration.
   - **The glove.**
     - *Given:* the glove falls 1.225 m in 120 frames.
     - *Steps:* t = 120 ÷ 240 = 0.50 s, and g = 2h/t² = 2(1.225) ÷ 0.25 = 9.8 m/s².
     - *In context:* the clip has measured gravity, and got the value the course uses.
6. **Interactive activity: the braking bench and the drop.**
   - **Braking bench:** sliders for the entry speed (2–15 m/s) and the deceleration (1–6 m/s²). Shows the stopping distance as a bar, the time, the v–t triangle, and a ghost bar for double the speed.
   - **Drop:** steps the glove's fall frame by frame, with the distances growing as 1 : 4 : 9 in equal times.
   - **Equation picker:** the student ticks what they know and what they want, and the picker shows which equation leaves out the rest.
   - **Discovery:** the stopping distance grows with the square of the speed, and every dropped object in the model falls the same way.
7. **Guided practice:** `c-choose`, `c-dropin-v`, `c-dropin-x`, `c-stop`, `c-double`, `c-why`, `c-glove-t`, `c-glove-g`, `c-glove-v`, `c-tower`, `c-multi-d`, `c-multi-t`, `c-write` (A7).
8. **Knowledge check:** `kc-c-1`, `kc-c-2`, `kc-c-3`.
9. **Independent practice:**
   - **"New braking zone"** (`p-c-stop`): an entry speed of 4–12 m/s and a deceleration of 2–6 m/s², chosen so the stopping distance has at most three decimal places. 38 sheets.
   - **"New drop"** (`p-c-fall`): a height computed from a fall time of 0.3–1.2 s; the student finds the time. 10 sheets.
10. **Completion:** badge **Brake Zone**.

### Lesson 4: Arrows (`phys1.vectors`)

1. **Hook:** "Avery freezes the clip at the lip. 'A speed says how fast. A velocity also says which way, and that's what decides the jump. Let's draw the arrows.'"
2. **Objectives:** `scalars-vectors`, `components`, `add-vectors`, `resultant`.
3. **Concepts and explanations:**
   - **Scalars and vectors.**
     - *Simple:* a scalar is a size (distance, speed, time, mass). A vector is a size and a direction (displacement, velocity, acceleration).
     - *Advanced:* a vector is drawn as an arrow; its length is its magnitude. Two vectors are equal only if both their sizes and directions match.
     - *Common errors:* calling a scalar a vector (`scalar-for-vector`) or the reverse (`vector-for-scalar`).
   - **Components.**
     - *Simple:* any arrow is "across" plus "up or down". For an arrow of length A at angle θ above horizontal: across = A cos θ, up = A sin θ.
     - *Advanced:* the components form a right triangle with the vector as its hypotenuse. A downward component is negative when up is positive.
     - *Common errors:* swapping sin and cos (`sin-cos-swap`); giving the whole magnitude for a component (`magnitude-for-component`); dropping the sign (`sign-dropped`).
   - **Adding vectors.**
     - *Simple:* put them tip to tail; the sum goes from the first tail to the last tip. In numbers, add the across parts and the up parts separately.
     - *Advanced:* the size of a sum isn't the sum of the sizes unless they point the same way. Subtracting w is adding −w, which is how a change in velocity is found.
     - *Common errors:* adding magnitudes (`added-magnitudes`); leaving a piece out (`one-piece`); "same speed, so no change in velocity" (`speed-not-velocity`); halving the change (`half-change`).
   - **The resultant.**
     - *Simple:* size = √(across² + up²); direction: tan θ = up ÷ across.
     - *Advanced:* say the angle from a named direction ("18.4° below horizontal").
     - *Common errors:* adding the components (`added-components`); measuring the angle from the vertical (`angle-from-vertical`).
4. **Predict first:** "The rider rode 11.25 m down the drop-in and 11.25 m along the run-in. Is the straight-line distance from the start to the lip 22.5 m, less, or more?" (22.5 m / Less / More.) It's revealed on the vector board: 21.3 m.
5. **Worked example: start to lip.**
   - **The drop-in:** 11.25 m down a ramp that drops 3 m for every 4 m across. Across = 11.25 × 4/5 = 9.0 m; down = 11.25 × 3/5 = 6.75 m, so (9.0, −6.75) m.
   - **The run-in:** (11.25, 0) m.
   - **Sum:** (20.25, −6.75) m.
   - **Resultant:** √(20.25² + 6.75²) ≈ 21.3 m, at tan⁻¹(6.75/20.25) ≈ 18.4° below horizontal.
   - **In context:** the displacement (21.3 m) is less than the distance ridden (22.5 m), because the path bends at the bottom of the ramp.
6. **Interactive activity: the vector board.**
   - Arrows for the drop-in, the run-in, the takeoff velocity and the landing velocity, each with its components drawn as dashed legs.
   - The student types a magnitude and angle, or components, and the other form updates. **"Tip to tail"** chains two arrows and draws their sum.
   - **"Change in velocity"** draws v_final − v_initial for takeoff to lip height.
   - **Discovery:** components turn arrows into ordinary arithmetic, and two equal speeds can still mean a large change in velocity.
7. **Guided practice:** `v-scalar`, `v-ramp-x`, `v-ramp-y`, `v-take-x`, `v-take-y`, `v-sum-x`, `v-sum-mag`, `v-sum-angle`, `v-land`, `v-dv`, `v-write` (A7).
8. **Knowledge check:** `kc-v-1`, `kc-v-2`, `kc-v-3`.
9. **Independent practice:**
   - **"New arrow"** (`p-v-comp`): a speed of 5–12 m/s at an angle of 20–60°; the student finds the components. 40 sheets.
   - **"New sum"** (`p-v-sum`): two perpendicular legs from scaled Pythagorean triples; the student finds the resultant's size and angle. 24 sheets.
10. **Completion:** badge **Vector Ace**.

### Lesson 5: Air Time (`phys1.projectile-motion`)

1. **Hook:** "Avery plays the jump at quarter speed. 'From the frames at the lip, could you have told me where the rider would touch down, before they did?'"
2. **Objectives:** `components`, `independence`, `flight`, `predict-landing`, `launch-variables`.
3. **Concepts and explanations:**
   - **Independence.**
     - *Simple:* in the air, the across motion and the up-and-down motion happen separately. Across: steady speed. Up and down: like the dropped glove.
     - *Advanced:* in the model, the only acceleration is g, straight down, so nothing changes vₓ (A5). The same clock runs both motions.
     - *Common errors:* thinking the across speed slows in the air (`motion-needs-force`); letting the across speed set the fall time (`horizontal-sets-time`).
   - **Flight.**
     - *Simple:* time to the peak t_up = v_y/g; airtime back to lip height = 2v_y/g; peak height = v_y²/(2g); range = vₓ × airtime.
     - *Advanced:* these come from Lesson 3's equations, applied to y only, with a = −g.
     - *Common errors:* stopping at the peak (`half-flight`), or giving the whole flight for the time up (`full-flight`); using the takeoff speed for a component (`speed-not-component`); dropping the 2 (`no-two`); leaving gravity out (`no-gravity`).
   - **Predicting the landing.**
     - *Simple:* the rider lands where the path meets the ground. On a level landing that's the range; on a downslope it's further.
     - *Advanced:* write y(t) for the rider and for the landing line, set them equal, and solve the quadratic for the later time.
     - *Common errors:* assuming a level landing (`level-landing`); giving the knuckle for the touchdown (`knuckle-not-landing`); giving the range for the margin (`range-not-margin`).
   - **Launch variables.**
     - *Simple:* more speed means more airtime and much more range. The angle shares the speed between going up and going across.
     - *Advanced:* range at lip height is v² sin 2θ / g, so it grows with v², and 30° and 60° give the same range. The blueprint's rule stands: this is physics, not advice on speed or angle (disclaimer 2).
     - *Common errors:* "double the speed, double the range" (`range-linear-in-v`); "steeper always goes further" (`higher-is-farther`).
4. **Predict first:** "In the air, the frames show the rider's x every 48 frames. Do the gaps between those positions grow, shrink or stay the same?" (Grow / Shrink / Stay the same.) It's revealed with the air frames: 1.30 m each time.
5. **Worked example: from the lip to lip height.**
   - **Given:** takeoff 7.5 m/s at 30°; g = 9.8 m/s².
   - **Components:** vₓ = 7.5 cos 30° ≈ 6.50 m/s; v_y = 7.5 sin 30° = 3.75 m/s.
   - **Up:** t_up = 3.75 ÷ 9.8 ≈ 0.383 s; peak = 3.75² ÷ 19.6 ≈ 0.717 m.
   - **Airtime to lip height:** 2 × 0.383 ≈ 0.765 s (about 184 frames).
   - **Across:** 6.50 × 0.765 ≈ 4.97 m.
   - **In context:** that's past the knuckle (4.5 m), so the rider clears the deck by about 0.47 m and comes down on the landing slope.
6. **Interactive activity: air frames and Jump Lab.**
   - **Air frames:** the jump's frames as a strobe: dots every 24 frames, with dashed projections onto the x-axis (evenly spaced) and the y-axis (bunching at the top). The velocity arrow and its components can be shown at any frame.
   - **"Check it in Jump Lab":** a panel lists the settings for Clip 01's jump: metric units, takeoff speed 27 km/h, angle 30°, takeoff elevation 0 m, landing elevation 0 m, and a second run with landing elevation −0.80 m. A link opens Jump Lab in a new tab. The student records Jump Lab's landing distances and compares them with their own (`p-write`).
   - **Discovery:** the across motion and the up-and-down motion really are separate, and the student's own calculation predicts what the simulator shows.
7. **Guided practice:** `p-indep`, `p-comp`, `p-drop-t`, `p-drop-x`, `p-tup`, `p-airtime`, `p-peak`, `p-range`, `p-clear`, `p-double`, `p-angle`, `p-land-x`, `p-land-y`, `p-write` (A7).
8. **Knowledge check:** `kc-p-1`, `kc-p-2`, `kc-p-3`.
9. **Independent practice:**
   - **"New takeoff"** (`p-p-flight`): a takeoff speed of 18–45 km/h (in 4.5 km/h steps) and an angle of 15–35°, all inside Jump Lab's sliders, with a level landing. The student finds the airtime, the peak and the range. 35 sheets.
   - **"New drop"** (`p-p-drop`): a horizontal roll-off from a drop that takes 0.3–0.8 s to fall, at 2–8 m/s; the student finds the fall time and the landing distance. 42 sheets.
10. **Completion:** badge **Airtime**.

## A7. Question bank (every question)

- **Number answers** are typed with their unit ("7.5 m/s", "-3.75 m/s^2", "18.4°"). They're accepted within ±1% of the value (at least ±0.01), in any unit of the right kind (B3). The prompt asks for three significant figures where the answer isn't exact.
- **Missing units** get "Add the unit (for example m/s)." and aren't counted as a try. **A unit of the wrong kind** (a length for a speed) is wrong, with code `wrong-unit`.
- **Signs:** where a prompt names a positive direction, the sign is part of the answer.
- **Traps** are checked after the answer, and none sits inside the answer's window (A10).
- **Skills** use the short ids of A2. Every graph, frame table or drawing an item refers to is on screen with it.

### Lesson 1: Frame Count

| ID | Skill | Level | Type | Prompt | Answer | Hints (1 → 3) | Solution | Traps (value → code → feedback) |
|---|---|---|---|---|---|---|---|---|
| `m-frames` | average-velocity | Foundation | number | The rider crosses the two run-in gates 96 frames apart. The clip is 240 frames per second. How long is that? | 0.40 s | 1. Frames ÷ frames per second. 2. 96 ÷ 240. 3. In seconds. | 96 ÷ 240 = 0.40 s. | 2.5 s → `frames-inverted` → "That's 240 ÷ 96. Divide the frames by 240." · 96 s → `frames-as-seconds` → "96 is a frame count, not seconds." |
| `m-gate` | average-velocity | Foundation | number | The gates are 3.0 m apart, crossed 0.40 s apart. The rider's average velocity, positive forward? | 7.5 m/s | 1. Displacement ÷ time. 2. 3.0 ÷ 0.40. 3. Forward is positive. | 3.0 m ÷ 0.40 s = +7.5 m/s. | 1.2 → `multiplied` → "Divide the distance by the time." · 0.133 → `inverted-rate` → "That's time ÷ distance: s per m, not m/s." |
| `m-avg` | average-velocity | Application | number | From the frame table: s = 1.25 m at frame 240 (1.0 s) and 5.00 m at frame 480 (2.0 s). Average velocity between them? | 3.75 m/s | 1. Change in position. 2. Change in time. 3. Divide. | (5.00 − 1.25) ÷ (2.0 − 1.0) = 3.75 m/s. | 2.5 → `position-over-time` → "That's 5.00 ÷ 2.0, from the start. Use the change in position over the change in time." · 5 → `endpoint-position` → "5.00 m is a position. Subtract the starting position." |
| `m-inst` | instantaneous-velocity | Application | number | The frames either side of frame 480: s = 4.5125 m at frame 456 (1.9 s) and 5.5125 m at frame 504 (2.1 s). Estimate the velocity at frame 480. | 5.0 m/s | 1. A short interval centred on frame 480. 2. Δs = 1.00 m. 3. Δt = 0.2 s. | 1.00 m ÷ 0.20 s = 5.0 m/s. | 2.5 → `position-over-time` → "Use the change in position over the change in time, not 5.00 ÷ 2.0." · 3.75 → `average-not-instant` → "That's the average over the whole second before. Use the frames close on either side." |
| `m-inst-choice` | instantaneous-velocity | Foundation | choice | Which is an instantaneous velocity? Options: the speedometer reading at frame 480, direction forward; the gates' 7.5 m/s; the run to the lip's 22.5 m ÷ 4.5 s; the stop's 7.5 m ÷ 2.0 s. | the speedometer reading at frame 480, direction forward | 1. "Instantaneous" means at one instant. 2. Which isn't an average over an interval? 3. A reading at one frame. | Only a reading at one moment is instantaneous; the other three are averages over an interval. | each average → `average-not-instant` → "That's averaged over an interval." |
| `m-acc` | acceleration | Foundation | number | The rider goes from rest to 7.5 m/s in the drop-in's 3.0 s. Acceleration? | 2.5 m/s² | 1. Change in velocity ÷ time. 2. 7.5 − 0. 3. ÷ 3.0. | (7.5 − 0) ÷ 3.0 = 2.5 m/s². | 22.5 → `multiplied` → "Divide the change in velocity by the time." · 0.4 → `inverted-rate` → "That's time ÷ velocity." |
| `m-brake-acc` | acceleration | Application | number | On the run-out the rider brakes from 7.5 m/s to rest in 2.0 s. Positive is forward. Acceleration? | −3.75 m/s² | 1. (v − v₀) ÷ t. 2. v = 0, v₀ = 7.5. 3. Slowing while moving forward: negative. | (0 − 7.5) ÷ 2.0 = −3.75 m/s². | 3.75 → `sign-dropped` → "The velocity is getting smaller in the positive direction, so a is negative." · −15 → `multiplied` → "Divide by the time." |
| `m-frame` | reference-frames | Foundation | choice | Positive is forward (downhill along the trail). While braking on the run-out, what are the signs of the velocity and the acceleration? Options: v +, a −; v +, a +; v −, a −; v −, a +. | v +, a − | 1. Which way is the rider moving? 2. Is the velocity growing or shrinking? 3. Shrinking in the positive direction. | Moving forward, so v is positive; slowing, so a points backward: negative. | v +, a + → `sign-dropped` → "Braking points backward." · v −, … → `sign-flip` → "The rider still moves forward." |
| `m-flip` | reference-frames | Application | number | Avery redraws the run-out with positive pointing uphill (backward). What's the braking acceleration now? | +3.75 m/s² | 1. The motion is the same. 2. Every sign flips. 3. Was −3.75. | Flipping the positive direction flips the sign: +3.75 m/s². | −3.75 → `sign-unchanged` → "The direction you call positive changed, so the sign changes too." |
| `m-distance` | distance-displacement | Foundation | number | From the brake marker the rider stops 7.5 m further on, then walks the bike 1.5 m back. Distance travelled from the marker? | 9.0 m | 1. Distance adds every bit of travel. 2. Forward 7.5, back 1.5. 3. Add them. | 7.5 + 1.5 = 9.0 m. | 6 → `displacement-for-distance` → "That's the displacement. Distance counts the walk back too." |
| `m-displacement` | distance-displacement | Foundation | number | Same trip, positive forward. Displacement from the marker? | +6.0 m | 1. Final position − starting position. 2. Ends 7.5 − 1.5 from the marker. 3. Forward of it: positive. | 7.5 − 1.5 = +6.0 m. | 9 → `distance-for-displacement` → "That's the distance. Displacement is where you ended up." · −6 → `sign-flip` → "The rider ends up forward of the marker." |
| `m-roundtrip` | distance-displacement | Challenge | number | The braking took 2.0 s and the walk back 3.0 s. Average velocity over the whole 5.0 s, positive forward? | +1.2 m/s | 1. Velocity uses displacement. 2. +6.0 m. 3. ÷ 5.0 s. | 6.0 ÷ 5.0 = +1.2 m/s (the average speed is 9.0 ÷ 5.0 = 1.8 m/s). | 1.8 → `speed-for-velocity` → "That's the average speed: distance ÷ time. Velocity uses displacement." · 3 → `one-leg` → "Use the whole trip's time, 5.0 s." |
| `m-write` | instantaneous-velocity | Application | written | Avery asks: "Why isn't the speed at 2.0 s just 5.00 m ÷ 2.0 s?" Explain using the frames. Then reflect: where have you felt the difference between average and instantaneous speed on a ride? | — (rubric: 5.00 ÷ 2.0 is an average from the start; the rider was speeding up, so the speed at 2.0 s is higher; a short interval centred on the frame gives 5.0 m/s) | 1. What does 5.00 ÷ 2.0 average over? 2. Was the rider speeding up? 3. Use frames close to 480. | A model answer is shown after submitting. | — |
| `kc-m-1` | average-velocity | Foundation | number | 48 frames at 240 frames per second is how long? | 0.20 s | 1. Divide. 2. 48 ÷ 240. 3. Seconds. | 48 ÷ 240 = 0.20 s. | 5 → `frames-inverted` · 48 → `frames-as-seconds` |
| `kc-m-2` | average-velocity | Foundation | number | A slower rider takes 0.60 s between the gates, 3.0 m apart. Average velocity, positive forward? | 5.0 m/s | 1. Displacement ÷ time. 2. 3.0 ÷ 0.60. 3. Forward. | 3.0 ÷ 0.60 = +5.0 m/s. | 1.8 → `multiplied` · 0.2 → `inverted-rate` |
| `kc-m-3` | acceleration | Application | number | A rider brakes from 6.0 m/s to rest in 1.5 s, positive forward. Acceleration? | −4.0 m/s² | 1. (v − v₀) ÷ t. 2. (0 − 6.0) ÷ 1.5. 3. Negative. | −4.0 m/s². | 4 → `sign-dropped` · −9 → `multiplied` |
| `kc-m-4` | distance-displacement | Foundation | choice | Which pair is distance and displacement for "7.5 m forward, then 1.5 m back"? Options: 9.0 m and +6.0 m; 6.0 m and +9.0 m; 9.0 m and +9.0 m; 6.0 m and +6.0 m. | 9.0 m and +6.0 m | 1. Distance adds all travel. 2. Displacement is the change in position. 3. … | Distance 9.0 m; displacement +6.0 m. | the swaps → `distance-for-displacement` / `displacement-for-distance` |

### Lesson 2: The Graphs

| ID | Skill | Level | Type | Prompt | Answer | Hints | Solution | Traps |
|---|---|---|---|---|---|---|---|---|
| `g-xt-shape` | read-xt | Foundation | choice | On the x–t graph of the drop-in (0–3.0 s), the line… Options: curves upward, getting steeper; is straight; curves, getting flatter; is level. | curves upward, getting steeper | 1. Slope is velocity. 2. Was the rider speeding up? 3. A growing slope. | Speeding up means a growing slope: a curve getting steeper. | straight → `wrong-graph` → "Straight means constant velocity." · flatter → `wrong-graph` → "Flatter means slowing down." · level → `wrong-graph` → "Level means stopped." |
| `g-xt-slope` | read-xt | Foundation | number | The x–t graph's run-in is a straight line from (3.0 s, 11.25 m) to (4.5 s, 22.5 m). Velocity? | 7.5 m/s | 1. Slope = rise ÷ run. 2. 11.25 m over 1.5 s. 3. Divide. | (22.5 − 11.25) ÷ (4.5 − 3.0) = 7.5 m/s. | 5 → `position-over-time` → "That's 22.5 ÷ 4.5 from the origin. Use the line's own rise and run." |
| `g-tangent` | read-xt | Application | number | The tangent to the x–t curve at 2.0 s passes through (1.0 s, 0 m) and (3.0 s, 10.0 m). Velocity at 2.0 s? | 5.0 m/s | 1. A tangent's slope is the velocity at that instant. 2. Rise 10.0 m. 3. Run 2.0 s. | 10.0 ÷ 2.0 = 5.0 m/s. It matches `m-inst`. | 2.5 → `position-over-time` → "Use the tangent's slope." · 3.75 → `chord-not-tangent` → "That's the chord from 1.0 s to 2.0 s: an average. Use the tangent." |
| `g-vt-read` | read-vt | Foundation | number | Read the v–t graph of the drop-in at t = 1.2 s. Velocity? | 3.0 m/s | 1. Find 1.2 s on the time axis. 2. Go up to the line. 3. Read across. | v = 2.5 × 1.2 = 3.0 m/s. | 1.2 → `read-time-axis` → "That's the time. Read the velocity axis." · 1.8 → `read-position` → "1.8 m is the position at 1.2 s, from the x–t graph." |
| `g-vt-slope` | read-vt | Foundation | number | The v–t graph rises from (0 s, 0 m/s) to (3.0 s, 7.5 m/s). Acceleration? | 2.5 m/s² | 1. Slope of v–t. 2. Rise 7.5 m/s. 3. Run 3.0 s. | 7.5 ÷ 3.0 = 2.5 m/s². | 0.4 → `inverted-rate` → "Rise over run, not run over rise." · 7.5 → `height-not-slope` → "That's the velocity at the end. Acceleration is the slope." |
| `g-area-dropin` | area-displacement | Application | number | Area under that v–t line from 0 to 3.0 s, as a displacement? | 11.25 m | 1. A triangle. 2. ½ × base × height. 3. 3.0 s × 7.5 m/s. | ½ × 3.0 × 7.5 = 11.25 m. | 22.5 → `no-half` → "It's a triangle: halve the rectangle." · 2.5 → `slope-not-area` → "That's the slope. Displacement is the area." |
| `g-area-total` | area-displacement | Application | number | From 0 to 4.5 s (the drop-in, then 7.5 m/s held to 4.5 s). Displacement? | 22.5 m | 1. A triangle and a rectangle. 2. 11.25 + … 3. 1.5 × 7.5. | 11.25 + 11.25 = 22.5 m. | 33.75 → `rectangle-not-triangle` → "The rider wasn't at 7.5 m/s the whole time." · 11.25 → `one-piece` → "Add the run-in's rectangle." |
| `g-area-runout` | area-displacement | Application | number | The run-out's v–t graph falls from 7.5 m/s to 0 in 2.0 s. Braking distance from the graph? | 7.5 m | 1. A triangle. 2. Base 2.0 s, height 7.5 m/s. 3. Halve. | ½ × 2.0 × 7.5 = 7.5 m. | 15 → `no-half` · −3.75 → `slope-not-area` → "That's the slope (the acceleration)." |
| `g-at` | sketch-graphs | Application | choice | Which a–t graph matches the ground run from 0 to 4.5 s? Options: level at 2.5 m/s² to 3.0 s, then level at 0; a line rising to 7.5; level at 2.5 all the way; level at 0, then 2.5. | level at 2.5 m/s² to 3.0 s, then level at 0 | 1. Constant acceleration on the drop-in. 2. Constant velocity on the run-in. 3. Steady speed means zero acceleration. | a = 2.5 m/s² for 0–3.0 s, then 0. | rising → `wrong-graph` → "That's the v–t graph." · 2.5 throughout → `wrong-graph` → "The run-in has no acceleration." · swapped → `wrong-graph` |
| `g-sketch` | sketch-graphs | Challenge | choice | Run-out and walk back (positive forward): braking to rest, a pause, then walking slowly back. Which v–t graph? Options: falls to 0, level at 0, then level below 0; falls to 0, then rises again above 0; falls below 0 in one line; level, then falls to 0. | falls to 0, level at 0, then level below 0 | 1. Braking: v falls to 0. 2. Pausing: v = 0. 3. Walking back: v negative and steady. | Falling line to 0, level at 0, then level at a small negative velocity. | above 0 → `sign-flip` → "Walking back is the negative direction." · straight through → `wrong-graph` → "There's a pause at rest." · level first → `wrong-graph` |
| `g-write` | read-vt | Application | written | Explain to a new crew member what the level part of the v–t graph means, and why its area is a rectangle. Then reflect: where on a ride have you held a steady speed? | — (rubric: level means constant velocity, zero acceleration; the area is velocity × time, a rectangle; 11.25 m on the run-in) | 1. What does level mean on v–t? 2. What's the area's shape? 3. What's its size? | A model answer is shown after submitting. | — |
| `kc-g-1` | read-xt | Foundation | number | A straight x–t line from (2.0 s, 12 m) to (4.0 s, 30 m). Velocity? | 9.0 m/s | 1. Rise over run. 2. 18 m over 2.0 s. 3. Divide. | 18 ÷ 2.0 = 9.0 m/s. | 15 → `position-over-time` |
| `kc-g-2` | area-displacement | Foundation | number | A v–t line falls from 6.0 m/s to 0 in 4.0 s. Displacement? | 12 m | 1. Triangle. 2. ½ × 4.0 × 6.0. 3. Metres. | 12 m. | 24 → `no-half` · 1.5 → `slope-not-area` |
| `kc-g-3` | sketch-graphs | Application | choice | Which x–t graph shows braking to a stop? Options: a curve getting flatter until level; a curve getting steeper; a straight sloped line; a level line throughout. | a curve getting flatter until level | 1. Slope is velocity. 2. Velocity falls to 0. 3. Slope falls to 0. | The slope shrinks to zero: a curve flattening out. | the others → `wrong-graph` |

### Lesson 3: Speed Up, Slow Down

| ID | Skill | Level | Type | Prompt | Answer | Hints | Solution | Traps |
|---|---|---|---|---|---|---|---|---|
| `c-choose` | kinematic-equations | Foundation | choice | You know v₀, v and a and want Δx (no time). Which equation? Options: v² = v₀² + 2aΔx; v = v₀ + at; Δx = v₀t + ½at²; Δx = ½(v₀ + v)t. | v² = v₀² + 2aΔx | 1. Which quantity is missing? 2. t. 3. The equation without t. | Only v² = v₀² + 2aΔx leaves out t. | the others → `wrong-equation` → "That one needs t, which you don't know." |
| `c-dropin-v` | kinematic-equations | Foundation | number | From rest at 2.5 m/s² for 3.0 s. Final velocity? | 7.5 m/s | 1. v = v₀ + at. 2. v₀ = 0. 3. 2.5 × 3.0. | 0 + 2.5 × 3.0 = 7.5 m/s. | 1.2 → `inverted-rate` · 11.25 → `distance-for-velocity` → "That's the distance. Use v = v₀ + at." |
| `c-dropin-x` | kinematic-equations | Application | number | Same drop-in: how far down the ramp? | 11.25 m | 1. Δx = v₀t + ½at². 2. v₀ = 0. 3. ½ × 2.5 × 3.0². | ½ × 2.5 × 9 = 11.25 m. | 22.5 → `no-half` · 7.5 → `velocity-for-distance` → "That's the speed. Use Δx = ½at²." |
| `c-stop` | stopping-distance | Application | number | Braking from 7.5 m/s at 3.75 m/s² to rest. Stopping distance? | 7.5 m | 1. No time given. 2. v² = v₀² + 2aΔx, with v = 0 and a = −3.75. 3. Δx = v₀²/(2 × 3.75). | 56.25 ÷ 7.5 = 7.5 m. | 15 → `forgot-2a` → "It's v² ÷ 2a." · 2 → `time-for-distance` → "v ÷ a is the time to stop." · −7.5 → `sign-flip` → "The distance is forward: positive." |
| `c-double` | stopping-distance | Application | number | Same brakes (3.75 m/s²) from 15 m/s. Stopping distance? | 30 m | 1. d = v²/2a. 2. 15² = 225. 3. ÷ 7.5. | 225 ÷ 7.5 = 30 m: four times 7.5 m. | 15 → `linear-in-v` → "Speed is squared: double it and the distance is × 4." · 60 → `cubed` → "× 4, not × 8." |
| `c-why` | stopping-distance | Application | choice | Why does doubling the speed quadruple the stopping distance? Options: d = v²/2a, so d grows with v²; the brakes work half as well; it takes twice the time at the same average speed; it doesn't, it doubles. | d = v²/2a, so d grows with v² | 1. Look at the equation. 2. Where's v? 3. Squared. | v is squared, so 2v gives 4 × the distance. (On the v–t graph: twice the time *and* twice the average speed.) | brakes → `linear-in-v` → "Same brakes: a doesn't change." · same average speed → `linear-in-v` → "Starting twice as fast, the average speed doubles too." · doubles → `linear-in-v` |
| `c-glove-t` | free-fall | Foundation | number | The glove falls for 120 frames. How long, in seconds? | 0.50 s | 1. Frames ÷ 240. 2. 120 ÷ 240. 3. Seconds. | 0.50 s. | 120 → `frames-as-seconds` · 2 → `frames-inverted` |
| `c-glove-g` | free-fall | Application | number | It fell 1.225 m from rest in 0.50 s. Using Δy = ½gt², what does the clip give for g? | 9.8 m/s² | 1. Rearrange: g = 2Δy/t². 2. 2 × 1.225. 3. ÷ 0.25. | 2.45 ÷ 0.25 = 9.8 m/s². | 4.9 → `no-two` → "Δy = ½gt², so g = 2Δy/t²." · 2.45 → `v-not-a` → "Divide by t², not t." |
| `c-glove-v` | free-fall | Application | number | How fast is the glove falling when it hits the ground? | 4.9 m/s | 1. v = gt. 2. 9.8 × 0.50. 3. m/s. | 9.8 × 0.50 = 4.9 m/s (downward). | 2.45 → `average-speed` → "That's the average speed over the fall. It speeds up all the way." · 9.8 → `g-is-speed` → "g is an acceleration, not the speed." |
| `c-tower` | free-fall | Challenge | number | Something dropped from the 4.9 m camera tower. How long does it take to land? | 1.0 s | 1. Δy = ½gt². 2. t = √(2Δy/g). 3. √(9.8 ÷ 9.8). | √(2 × 4.9 ÷ 9.8) = 1.0 s. | 0.5 → `no-sqrt` → "That's t², not t." · 0.707 → `no-two` → "t = √(2h/g)." |
| `c-multi-d` | multi-stage | Challenge | number | A practice run on the flat with no jump: the drop-in (rest, 2.5 m/s² for 3.0 s), then straight onto the brakes at 3.75 m/s² to a stop. Total distance? | 18.75 m | 1. Stage 1 ends at 7.5 m/s. 2. Stage 1: 11.25 m. 3. Stage 2: 7.5 m. | 11.25 + 7.5 = 18.75 m. | 11.25 → `one-stage` → "Add the braking stage." · 7.5 → `one-stage` → "Add the drop-in." |
| `c-multi-t` | multi-stage | Application | number | Same practice run. Total time? | 5.0 s | 1. Stage 1: 3.0 s. 2. Stage 2: 7.5 ÷ 3.75. 3. Add. | 3.0 + 2.0 = 5.0 s. | 3 → `one-stage` → "Add the braking time." |
| `c-write` | stopping-distance | Application | written | Avery asks: "Why does coming in twice as fast need four times the braking zone?" Explain with the equation and the v–t graph. Then reflect: where on a ride have you noticed it takes much longer to stop from higher speed? | — (rubric: d = v²/2a; v is squared; on v–t, twice the height and twice the base give four times the area) | 1. The equation. 2. The triangle. 3. Both height and base double. | A model answer is shown after submitting. | — |
| `kc-c-1` | kinematic-equations | Foundation | number | Braking from 6.0 m/s at −4.0 m/s² for 1.0 s. Velocity then? | 2.0 m/s | 1. v = v₀ + at. 2. 6.0 + (−4.0)(1.0). 3. m/s. | 2.0 m/s. | 10 → `sign-dropped` · −4 → `a-not-v` → "That's the acceleration × time only. Add v₀." |
| `kc-c-2` | stopping-distance | Application | number | Stopping from 6.0 m/s at 4.0 m/s². Distance? | 4.5 m | 1. v²/2a. 2. 36 ÷ 8. 3. m. | 4.5 m. | 9 → `forgot-2a` · 1.5 → `time-for-distance` |
| `kc-c-3` | free-fall | Application | number | A dropped object falls 0.784 m. How long? | 0.40 s | 1. t = √(2h/g). 2. 1.568 ÷ 9.8. 3. √0.16. | 0.40 s. | 0.08 → `no-sqrt` · 0.283 → `no-two` |

### Lesson 4: Arrows

| ID | Skill | Level | Type | Prompt | Answer | Hints | Solution | Traps |
|---|---|---|---|---|---|---|---|---|
| `v-scalar` | scalars-vectors | Foundation | tick-all | Tick every vector: displacement; velocity; acceleration; distance; speed; time; mass. | displacement, velocity, acceleration | 1. Does it need a direction? 2. "7.5 m/s forward" vs "7.5 m/s". 3. Three of them. | Displacement, velocity and acceleration have directions; the rest are sizes only. | distance/speed/time/mass ticked → `scalar-for-vector` · a vector left out → `vector-for-scalar` |
| `v-ramp-x` | components | Foundation | number | The drop-in: 11.25 m down a ramp that drops 3 m for every 4 m across. Horizontal component? | 9.0 m | 1. A 3-4-5 triangle. 2. Across is 4/5 of the length. 3. 11.25 × 0.8. | 11.25 × 4/5 = 9.0 m. | 6.75 → `sin-cos-swap` → "That's the vertical part (3/5)." · 11.25 → `magnitude-for-component` → "That's the whole length." |
| `v-ramp-y` | components | Foundation | number | Its vertical component, with up positive? | −6.75 m | 1. 3/5 of the length. 2. 11.25 × 0.6. 3. Down is negative. | −(11.25 × 3/5) = −6.75 m. | 6.75 → `sign-dropped` → "The ramp goes down: negative." · −9 → `sin-cos-swap` |
| `v-take-x` | components | Application | number | Takeoff: 7.5 m/s at 30° above horizontal. Horizontal component? (three significant figures) | 6.50 m/s | 1. Across = v cos θ. 2. cos 30° ≈ 0.866. 3. 7.5 × 0.866. | 7.5 cos 30° ≈ 6.50 m/s. | 3.75 → `sin-cos-swap` → "That's v sin θ, the vertical part." · 7.5 → `magnitude-for-component` |
| `v-take-y` | components | Application | number | Its vertical component (up positive)? | 3.75 m/s | 1. Up = v sin θ. 2. sin 30° = 0.5. 3. 7.5 × 0.5. | 7.5 sin 30° = 3.75 m/s. | 6.50 → `sin-cos-swap` · 7.5 → `magnitude-for-component` |
| `v-sum-x` | add-vectors | Application | number | Add the drop-in (9.0, −6.75) m and the run-in (11.25, 0) m. Horizontal part of the sum? | 20.25 m | 1. Add the across parts. 2. 9.0 + 11.25. 3. m. | 20.25 m. | 22.5 → `added-magnitudes` → "Add components, not lengths." · 11.25 → `one-piece` |
| `v-sum-mag` | resultant | Challenge | number | The sum is (20.25, −6.75) m. How far is the lip from the start in a straight line? | 21.3 m | 1. Pythagoras. 2. 20.25² + 6.75². 3. Square root. | √(410.06 + 45.56) ≈ 21.3 m. | 22.5 → `added-magnitudes` → "That's the distance ridden. The straight line is shorter." · 27 → `added-components` → "Use Pythagoras, not 20.25 + 6.75." |
| `v-sum-angle` | resultant | Challenge | number | Its direction: how many degrees below horizontal? | 18.4° | 1. tan θ = down ÷ across. 2. 6.75 ÷ 20.25. 3. tan⁻¹. | tan⁻¹(1/3) ≈ 18.4° below horizontal. | 71.6 → `angle-from-vertical` → "That's from the vertical." · 36.87 → `one-piece` → "That's the ramp alone." |
| `v-land` | resultant | Application | number | Back at lip height, the velocity is (6.50, −3.75) m/s. Its magnitude? | 7.5 m/s | 1. Pythagoras. 2. 6.50² + 3.75². 3. Square root. | √(42.19 + 14.06) = 7.5 m/s: the same speed as takeoff. | 10.25 → `added-components` · 6.50 → `magnitude-for-component` |
| `v-dv` | add-vectors | Challenge | number | Takeoff velocity (6.50, 3.75) m/s; at lip height (6.50, −3.75) m/s. Size of the change in velocity? | 7.5 m/s (straight down) | 1. Δv = v_final − v_initial. 2. Subtract parts. 3. (0, −7.5). | (6.50 − 6.50, −3.75 − 3.75) = (0, −7.5): 7.5 m/s downward. (It's g × airtime: 9.8 × 0.765.) | 0 → `speed-not-velocity` → "The speeds match, but the direction changed." · 3.75 → `half-change` → "From +3.75 to −3.75 is a change of 7.5." |
| `v-write` | resultant | Application | written | Avery asks: "If the speed at takeoff and at lip height is the same, did anything change?" Explain with the arrows. Then reflect: where on a ride have you changed direction without changing speed? | — (rubric: velocity is a vector; its direction changed from 30° up to 30° down; Δv = 7.5 m/s down) | 1. Speed or velocity? 2. Compare the arrows. 3. Subtract them. | A model answer is shown after submitting. | — |
| `kc-v-1` | components | Foundation | number | 10.0 m/s at 30° above horizontal. Horizontal component? | 8.66 m/s | 1. v cos θ. 2. cos 30°. 3. × 10.0. | 8.66 m/s. | 5 → `sin-cos-swap` · 10 → `magnitude-for-component` |
| `kc-v-2` | resultant | Foundation | number | Components 6.0 m/s across and 8.0 m/s down. Magnitude? | 10 m/s | 1. Pythagoras. 2. 36 + 64. 3. √100. | 10 m/s. | 14 → `added-components` |
| `kc-v-3` | scalars-vectors | Foundation | choice | "7.5 m/s at 30° above horizontal" is… Options: a velocity (vector); a speed (scalar); a distance (scalar); an acceleration (vector). | a velocity (vector) | 1. Units m/s. 2. It has a direction. 3. … | A velocity: a size and a direction. | speed → `vector-for-scalar` · others → `wrong-quantity` → "Check the unit." |

### Lesson 5: Air Time

| ID | Skill | Level | Type | Prompt | Answer | Hints | Solution | Traps |
|---|---|---|---|---|---|---|---|---|
| `p-indep` | independence | Foundation | choice | In the air frames, x moves the same amount every 48 frames, but y doesn't. Why? Options: in the model nothing acts across, and gravity acts only up and down; the rider pedals in the air; air resistance pushes forward; the camera is panning. | nothing acts across; gravity acts only up and down | 1. What acts in the air (A5)? 2. Which way does it point? 3. Nothing across. | Only g acts, straight down, so vₓ stays the same and v_y changes. | the others → `motion-needs-force` → "In the model nothing changes the across speed." |
| `p-comp` | components | Foundation | number | In the air frames the rider moves 1.30 m across every 48 frames. Horizontal velocity? | 6.50 m/s | 1. 48 frames = 0.20 s. 2. 1.30 ÷ 0.20. 3. m/s. | 1.30 ÷ 0.20 = 6.5 m/s, matching 7.5 cos 30°. | 0.0271 → `frames-as-seconds` → "Turn 48 frames into seconds first." · 0.26 → `multiplied` · 1.3 → `distance-for-velocity` → "That's a distance. Divide by the time." |
| `p-drop-t` | independence | Foundation | number | On another line, a rider rolls straight off a 1.225 m drop at 3.0 m/s. How long until they land? | 0.50 s | 1. The fall doesn't care about the across speed. 2. Like the glove. 3. √(2h/g). | √(2 × 1.225 ÷ 9.8) = 0.50 s: the same as the glove. | 0.408 → `horizontal-sets-time` → "1.225 ÷ 3.0 mixes the across speed with the fall. The fall time comes from the height." · 0.25 → `no-sqrt` |
| `p-drop-x` | predict-landing | Foundation | number | How far out from the drop's edge do they land? | 1.5 m | 1. Across at a steady 3.0 m/s. 2. For 0.50 s. 3. Multiply. | 3.0 × 0.50 = 1.5 m. | 1.225 → `height-for-distance` → "That's the height." · 0.75 → `half-flight` |
| `p-tup` | flight | Application | number | v_y = 3.75 m/s at takeoff. Time to the peak? (three significant figures) | 0.383 s | 1. At the peak v_y = 0. 2. t = v_y/g. 3. 3.75 ÷ 9.8. | 0.383 s. | 0.765 → `full-flight` → "That's up and back down." · 36.75 → `multiplied` → "Divide by g." |
| `p-airtime` | flight | Application | number | Airtime until the rider is back at lip height? | 0.765 s | 1. Up and down take equal times. 2. 2 × 0.383. 3. Or 2v_y/g. | 2 × 3.75 ÷ 9.8 ≈ 0.765 s (about 184 frames). | 0.383 → `half-flight` → "That's only to the peak." · 1.53 → `speed-not-component` → "Use v_y, not the takeoff speed." |
| `p-peak` | flight | Application | number | How high above the lip is the peak? | 0.717 m | 1. v_y² = 2gh at the top. 2. h = v_y²/2g. 3. 14.0625 ÷ 19.6. | 0.717 m. | 1.43 → `no-two` → "Divide by 2g." · 2.87 → `no-gravity` → "v_y × airtime ignores gravity slowing the rise." |
| `p-range` | flight | Application | number | How far across is the rider when back at lip height? | 4.97 m | 1. Across is steady. 2. vₓ × airtime. 3. 6.50 × 0.765. | 6.495 × 0.765 ≈ 4.97 m. | 2.49 → `half-flight` · 5.74 → `speed-not-component` → "Use vₓ, not 7.5." · 2.87 → `sin-cos-swap` → "That used v_y." |
| `p-clear` | predict-landing | Application | number | The knuckle is 4.5 m from the lip. By how much does the rider clear it, measured across at lip height? | 0.47 m | 1. Compare the range with 4.5. 2. 4.97 − 4.5. 3. m. | 4.97 − 4.5 ≈ 0.47 m: the rider passes the knuckle. | −0.47 → `sign-flip` → "The range is longer than the deck." · 4.97 → `range-not-margin` → "Subtract the deck's length." |
| `p-double` | launch-variables | Application | choice | Same 30° lip, takeoff speed doubled. What happens to the range at lip height (no air resistance)? Options: × 4; × 2; × 8; it stays the same. | × 4 | 1. Both components double. 2. Airtime doubles. 3. Range = vₓ × airtime. | 2vₓ × 2(airtime) = 4 × the range. | × 2 → `range-linear-in-v` → "The airtime doubles too." · × 8 → `cubed` · same → `motion-needs-force` |
| `p-angle` | launch-variables | Challenge | choice | Same 7.5 m/s, lip at 60° instead of 30°. At lip height, the range is… Options: the same, with more airtime and a higher peak; twice as far; shorter, with less airtime; the same, with the same airtime. | the same, with more airtime and a higher peak | 1. Range = v² sin 2θ / g. 2. sin 60° = sin 120°. 3. v_y is bigger at 60°. | sin(2 × 30°) = sin(2 × 60°), so the same range; more of the speed goes up, so more airtime and height. | twice → `higher-is-farther` · shorter → `higher-is-farther` · same airtime → `speed-not-component` |
| `p-land-x` | predict-landing | Challenge | number | The landing slope drops 1 m for every 2 m across, starting at the knuckle 4.5 m from the lip. Where does the rider touch down, measured across from the lip? | 6.10 m | 1. Rider: y = 3.75t − 4.9t², x = 6.495t. 2. Slope: y = −½(x − 4.5). 3. Set them equal: 4.9t² − 6.998t + 2.25 = 0; take the later root. | t ≈ 0.939 s, so x ≈ 6.10 m. | 4.97 → `level-landing` → "The landing slopes down, so they fall further." · 4.5 → `knuckle-not-landing` → "That's where the slope starts." |
| `p-land-y` | predict-landing | Challenge | number | How far below the lip is that touchdown (up positive)? | −0.80 m | 1. y at t ≈ 0.939 s. 2. Or −½(6.10 − 4.5). 3. Negative: below. | −½(6.10 − 4.5) ≈ −0.80 m. | 0.80 → `sign-dropped` · 0 → `level-landing` |
| `p-write` | launch-variables | Application | written | Open Jump Lab with Clip 01's settings (27 km/h, 30°, takeoff 0 m, landing 0 m, then −0.80 m). Record its landing distances and compare them with yours. Then reflect: why can a takeoff's speed matter more than its angle? | — (rubric: Jump Lab gives about 4.97 m and about 6.10 m; they match; range grows with v², so speed changes it most; no advice on how fast to ride) | 1. Set Jump Lab to metric. 2. Enter the settings. 3. Read "horizontal distance to touchdown". | A model answer is shown after submitting. | — |
| `kc-p-1` | flight | Foundation | number | A takeoff with v_y = 4.9 m/s. Time to the peak? | 0.50 s | 1. v_y/g. 2. 4.9 ÷ 9.8. 3. s. | 0.50 s. | 1 → `full-flight` · 48.0 → `multiplied` |
| `kc-p-2` | flight | Application | number | vₓ = 6.0 m/s and v_y = 4.9 m/s. Range back at lip height? | 6.0 m | 1. Airtime 2v_y/g = 1.0 s. 2. × vₓ. 3. m. | 6.0 × 1.0 = 6.0 m. | 3 → `half-flight` |
| `kc-p-3` | independence | Foundation | choice | A glove is dropped and a rider rolls off the same height at the same moment. Which lands first (no air resistance)? Options: at the same time; the rider; the glove; depends on the rider's speed. | at the same time | 1. Vertical motion is the same for both. 2. Both start with v_y = 0. 3. … | Both fall the same height from v_y = 0: same time. | the rider / the glove → `heavier-falls-faster` · depends → `horizontal-sets-time` |

### Final certification (15 items; four rounds, the same items with new numbers; A10 has every round)

| ID | Lesson | Skill | Level | Type | Prompt (round numbers in braces) | Answer | Traps |
|---|---|---|---|---|---|---|---|
| `f-m-gate` | 1 | `average-velocity` | Foundation | number | Gates {d} m apart, crossed {n} frames apart at 240 fps. Average velocity, positive forward? | {240d/n} m/s | d × t → `multiplied` · t ÷ d → `inverted-rate` · d ÷ n → `frames-as-seconds` |
| `f-m-acc` | 1 | `acceleration` | Application | number | Braking from {v} m/s to rest in {t} s, positive forward. Acceleration? | {−v/t} m/s² | +v/t → `sign-dropped` · −vt → `multiplied` |
| `f-m-disp` | 1 | `distance-displacement` | Foundation | number | {f} m forward, then {b} m back. Displacement, positive forward? | {f − b} m | f + b → `distance-for-displacement` · b − f → `sign-flip` |
| `f-g-slope` | 2 | `read-xt` | Foundation | number | A straight x–t line from ({t₁} s, {x₁} m) to ({t₂} s, {x₂} m). Velocity? | {(x₂ − x₁)/(t₂ − t₁)} m/s | x₂/t₂ → `position-over-time` |
| `f-g-area` | 2 | `area-displacement` | Application | number | v–t: from rest to {v} m/s in {t₁} s, then level for {t₂} s. Displacement? | {½vt₁ + vt₂} m | v(t₁ + t₂) → `rectangle-not-triangle` · vt₂ → `one-piece` |
| `f-g-vt` | 2 | `read-vt` | Foundation | number | v–t from (0, 0) to ({t} s, {v} m/s). Acceleration? | {v/t} m/s² | t/v → `inverted-rate` · v → `height-not-slope` |
| `f-c-stop` | 3 | `stopping-distance` | Application | number | Braking from {v} m/s at {a} m/s² to rest. Stopping distance? | {v²/2a} m | v²/a → `forgot-2a` · v/a → `time-for-distance` |
| `f-c-fall` | 3 | `free-fall` | Application | number | Dropped from {h} m. Fall time? | {√(2h/9.8)} s | h/g → `no-sqrt` · √(h/g) → `no-two` |
| `f-c-multi` | 3 | `multi-stage` | Challenge | number | From rest at {a₁} m/s² for {t₁} s, then braking at {a₂} m/s² to a stop. Total distance? | {½a₁t₁² + (a₁t₁)²/2a₂} m | either stage alone → `one-stage` |
| `f-v-comp` | 4 | `components` | Application | number | {s} m/s at {θ}° above horizontal. Horizontal component? | {s cos θ} m/s | s sin θ → `sin-cos-swap` · s → `magnitude-for-component` |
| `f-v-res` | 4 | `resultant` | Foundation | number | Components {x} m/s across and {y} m/s down. Magnitude? | {√(x² + y²)} m/s | x + y → `added-components` |
| `f-v-dir` | 4 | `resultant` | Application | number | A displacement {x} m across and {y} m down. Degrees below horizontal? | {tan⁻¹(y/x)}° | from vertical → `angle-from-vertical` |
| `f-p-air` | 5 | `flight` | Application | number | v_y = {v_y} m/s at takeoff; level landing. Airtime? | {2v_y/9.8} s | v_y/g → `half-flight` |
| `f-p-range` | 5 | `flight` | Application | number | vₓ = {vₓ} m/s, v_y = {v_y} m/s; level landing. Range? | {vₓ · 2v_y/9.8} m | half → `half-flight` · v_y for vₓ → `sin-cos-swap` |
| `f-p-drop` | 5 | `predict-landing` | Application | number | Rolling straight off a {h} m drop at {vₓ} m/s. Landing distance from the edge? | {vₓ√(2h/9.8)} m | the fall time → `time-for-distance` · h → `height-for-distance` |

`m-write`, `g-write`, `c-write`, `v-write` and `p-write` are the unit's written answers, kept for the Run Report.

## A8. Misconceptions

| Code | Misconception | Where it shows up | Feedback that fixes it |
|---|---|---|---|
| `frames-inverted` | Divides 240 by the frame count | L1, L3 | "Time = frames ÷ 240." |
| `frames-as-seconds` | Treats a frame count as seconds | L1, L3, L5, final | "Turn frames into seconds first." |
| `multiplied` | Multiplies where the rate divides | L1, L5, final | "A rate is one quantity divided by another." |
| `inverted-rate` | Divides the wrong way round | L1–L3, final | "Velocity is distance ÷ time; acceleration is velocity ÷ time." |
| `position-over-time` | Uses a position ÷ a clock time from the start, not a change over a change | L1, L2, final | "Use Δs ÷ Δt, the change over the interval." |
| `endpoint-position` | Gives a position for a velocity | L1 | "Subtract the starting position, then divide by the time." |
| `average-not-instant` | Gives an average when asked for an instant | L1 | "Use a short interval centred on the instant." |
| `sign-dropped` | Leaves out a negative sign | L1, L3–L5, final | "Check the positive direction: is it pointing the other way?" |
| `sign-unchanged` | Keeps a sign after flipping the positive direction | L1 | "A new positive direction flips every sign." |
| `sign-flip` | Gives the wrong sign | L1, L2, L3, L5, final | "Which way did it end up, compared with your positive direction?" |
| `displacement-for-distance` | Gives displacement for distance | L1 | "Distance counts every bit of travel." |
| `distance-for-displacement` | Gives distance for displacement | L1, final | "Displacement is where you ended up, from where you started." |
| `speed-for-velocity` | Gives average speed for average velocity | L1 | "Velocity uses displacement." |
| `one-leg` | Uses only one part of the trip's time | L1 | "Use the whole trip." |
| `chord-not-tangent` | Uses a chord's slope for the velocity at an instant | L2 | "The tangent's slope is the velocity at that instant." |
| `read-time-axis` | Reads the time for the velocity | L2 | "Read across to the velocity axis." |
| `read-position` | Reads the position for the velocity | L2 | "Use the v–t graph." |
| `height-not-slope` | Gives a graph's height for its slope | L2, final | "Acceleration is the slope of v–t." |
| `no-half` | Forgets a ½ (triangle area, ½at²) | L2, L3 | "A triangle is half the rectangle; Δx = ½at² from rest." |
| `slope-not-area` | Gives the slope when asked for the area | L2 | "Displacement is the area under v–t." |
| `rectangle-not-triangle` | Uses the top speed for the whole time | L2, final | "Split the area: triangle while speeding up." |
| `one-piece` | Leaves a piece out of an area or a sum | L2, L4, final | "Add every piece." |
| `wrong-graph` | Picks a graph of the wrong shape | L2 | "Match the slope: curve, line or level." |
| `wrong-equation` | Picks an equation that needs an unknown | L3 | "Use the equation without the quantity you don't know." |
| `distance-for-velocity` | Gives a distance for a velocity | L3, L5 | "Use v = v₀ + at, or divide by the time." |
| `velocity-for-distance` | Gives a velocity for a distance | L3 | "Use Δx = v₀t + ½at²." |
| `forgot-2a` | Divides v² by a, not 2a | L3, final | "Stopping distance is v² ÷ 2a." |
| `time-for-distance` | Gives the time (v ÷ a, or a fall time) for a distance | L3, final | "That's a time. Use the distance equation." |
| `linear-in-v` | Thinks stopping distance grows in step with speed | L3 | "Speed is squared: double it, × 4." |
| `cubed` | Over-scales (× 8) | L3, L5 | "Squared: × 4." |
| `no-two` | Leaves out a 2 (g = 2h/t², t = √(2h/g), peak v_y²/2g) | L3, L5, final | "Check the equation's 2." |
| `no-sqrt` | Forgets the square root | L3, L5, final | "That's t². Take the square root." |
| `v-not-a` | Divides distance by time for an acceleration | L3 | "Divide by t²." |
| `average-speed` | Gives the average speed of a fall for its final speed | L3 | "It speeds up the whole way: v = gt." |
| `g-is-speed` | Treats g as a speed | L3 | "g is how fast the speed changes." |
| `one-stage` | Answers one stage of a two-stage run | L3, final | "Carry the speed on, and add both stages." |
| `a-not-v` | Gives at for v, forgetting v₀ | L3 | "v = v₀ + at." |
| `scalar-for-vector` | Calls a scalar a vector | L4 | "Does it need a direction?" |
| `vector-for-scalar` | Calls a vector a scalar | L4 | "It has a direction, so it's a vector." |
| `wrong-quantity` | Names the wrong kind of quantity | L4 | "Check the unit." |
| `sin-cos-swap` | Swaps sine and cosine | L4, L5, final | "cos goes with the side next to the angle." |
| `magnitude-for-component` | Gives the vector's size for a component | L4, final | "A component is one leg of the triangle." |
| `added-magnitudes` | Adds the sizes of vectors pointing different ways | L4 | "Add components." |
| `added-components` | Adds components for a magnitude | L4, final | "Use Pythagoras." |
| `angle-from-vertical` | Measures the angle from the wrong axis | L4, final | "Measure from the horizontal." |
| `speed-not-velocity` | Says no change in velocity because the speed matches | L4, L5 | "Direction counts: subtract the vectors." |
| `half-change` | Halves a change in velocity | L4 | "From +3.75 to −3.75 is 7.5." |
| `motion-needs-force` | Thinks the across speed changes in the air | L5 | "In the model, nothing acts across." |
| `horizontal-sets-time` | Lets the across speed set the fall time | L5 | "The fall time comes from the height." |
| `heavier-falls-faster` | Thinks one object falls faster | L5 | "Everything falls with the same g in the model." |
| `half-flight` | Stops at the peak | L5, final | "Up and back down: double it." |
| `full-flight` | Gives the whole flight for the time up | L5 | "At the peak, v_y = 0: halfway." |
| `speed-not-component` | Uses the takeoff speed for a component | L5 | "Split the speed into components first." |
| `no-gravity` | Ignores gravity slowing the rise | L5 | "v_y changes by g every second." |
| `height-for-distance` | Gives a height for a distance across | L5, final | "Across = vₓ × time." |
| `range-not-margin` | Gives the range for the margin | L5 | "Subtract the deck." |
| `level-landing` | Assumes a level landing on a slope | L5 | "Find where the path meets the slope." |
| `knuckle-not-landing` | Gives the knuckle for the touchdown | L5 | "That's where the slope starts." |
| `range-linear-in-v` | Thinks range grows in step with speed | L5 | "Airtime grows too: range × 4." |
| `higher-is-farther` | Thinks a steeper takeoff always goes further | L5 | "Range depends on sin 2θ." |
| `wrong-unit` | Types a unit of the wrong kind | every number item | "That's a unit of {kind}. This answer is a {kind}." |
| `no-unit` | Types no unit (explained, not counted) | every number item | "Add the unit (for example m/s)." |

## A9. Assessment and mastery

- **Final certification:** 15 questions, 3 per lesson, as listed in A7.
  - There are four rounds, A to D, with new numbers. A student who fails a round gets the next.
  - **Pass: 12 of 15** right on the first try, without the solution shown (80%).
  - Every value can be found by hand with a calculator. No final number sits inside the window of one of its own lesson's answers, and within each round no two final answers share a window (A10).
  - The final covers all five topics and 12 of the 22 skills. Every one of the 22 is practised and tracked in the lessons (A7).
- **Mastery:**
  - a lesson is complete when every guided, check and practice question in it is answered (badge)
  - the unit is complete when all five badges are earned and the final is passed (**Ride-Data Analyst**)
  - like every Mathlete lab, it shows practice, first tries, hints and slips, and makes no mastery claim
- **The artifact: Run Report.** One printable Letter page in black, from saved work with no recalculation:
  - **The clip:** a strip of the run (drop-in, run-in, jump, run-out), with the disclaimers
  - **Timing:** frames to seconds and the gate speed (`m-frames`, `m-gate`); the instantaneous estimate (`m-inst`)
  - **Graphs:** the x–t, v–t and a–t graphs of the ground run, with the student's slope and area answers (`g-xt-slope`, `g-vt-slope`, `g-area-total`)
  - **Braking:** the stopping distance and the double-speed distance (`c-stop`, `c-double`); the glove's g (`c-glove-g`)
  - **Arrows:** start-to-lip displacement and its direction (`v-sum-mag`, `v-sum-angle`); the takeoff components (`v-take-x`, `v-take-y`)
  - **The jump:** airtime, peak, range and touchdown (`p-airtime`, `p-peak`, `p-range`, `p-land-x`), beside the student's Jump Lab readings (`p-write`)
  - **The analyst's notes:** the student's five written answers
  - **Sources and disclaimers:** F1–F11 and the four disclaimers

## A10. Answer keys (verified)

Every value in this spec was computed by the script in A10.1, run on 2026-12-08. The script:
- keeps every rational value exact with the kit's fractions (`learning-lab/lesson-kit/frac.js`), with g = 49/5
- computes angles, components and the downslope touchdown in floating point (the touchdown by the quadratic formula, larger root)
- applies the ±1% window (at least ±0.01) the spec sets

```
node frame-by-frame-keys.mjs "$PWD"      # run from the repository root; exit 0
Checks: 435 passed, 0 failed.
```

**The script checks:**
- **The model:** the drop-in ends at 7.5 m/s after 11.25 m; the ramp is a 3-4-5 triangle (9.0 across, 6.75 down); the gates read 96 frames; 27 km/h is 7.5 m/s; the glove's data gives g = 9.8; the touchdown is past the knuckle and on the slope's line; braking takes 2.0 s and 7.5 m.
- **Every number answer:** its value, its window, that its three-figure rounding lands in the window, and that every trap is outside it.
- **Every final round:** each trap outside its window; no final answer inside the window of one of its own lesson's answers; no two answers in a round sharing a window; 15 items, 3 per lesson.
- **The practice spaces:** all nine sheet counts (at least 10 each), every value finite and nonzero, and every `p-p-flight` sheet inside Jump Lab's metric sliders.
- **Jump Lab's settings:** 27 km/h and 30° are on its slider steps (0.5), and the touchdown height −0.80 m is on its 0.05 m landing-elevation step (B1).

**Corrections to the brief's proposed numbers** (the brief, §6, left the final values to the author):

| Brief proposed | Spec uses | Why |
|---|---|---|
| drop-in 2.0 m/s² for 4 s, 8.0 m/s, 16 m | 2.5 m/s² for 3.0 s, 7.5 m/s, 11.25 m | One speed, 7.5 m/s, runs through the clip, and it's a Jump Lab setting (27 km/h). |
| run-in 8.0 m/s for 1.5 s, 12 m; gates 4.0 m, 0.50 s | 7.5 m/s for 1.5 s, 11.25 m; gates 3.0 m, 0.40 s (96 frames) | Same reason; 96 frames is a whole count. |
| takeoff e.g. vₓ = 6.0, v_y = 4.9 (about 7.7 m/s at 39°) | 7.5 m/s at 30°: vₓ ≈ 6.50, v_y = 3.75 | 39° is outside Jump Lab's 5–35° angle slider; 30° is on it. |
| run-out 4.0 m/s² from 8.0, 2.0 s, 8.0 m | 3.75 m/s² from 7.5, 2.0 s, 7.5 m | Keeps the 2.0 s and matches the clip's speed. |
| glove 1.2 m, about 0.49 s | 1.225 m in exactly 120 frames (0.50 s) | The clip's own frames then give g = 9.8 m/s² exactly. |

**Items checked by review rather than by the script:** the choice and tick-all items (`m-inst-choice`, `m-frame`, `kc-m-4`, `g-xt-shape`, `g-at`, `g-sketch`, `kc-g-3`, `c-choose`, `c-why`, `v-scalar`, `kc-v-3`, `p-indep`, `p-double`, `p-angle`, `kc-p-3`). Each has exactly one right option, and each wrong option is a named misconception. The physics behind `p-double` (range × 4) and `p-angle` (sin 60° = sin 120°) follows from the range formula, which the script's `p-range` and `f-p-range` keys use.

### A10.1 The script

Saved as `frame-by-frame-keys.mjs` (the implementer copies it into `scripts/` as the seed of `test-frame-by-frame.mjs`).

```js
// Answer keys for the Physics Unit 2 spec (physics-u2-kinematics, "Frame by Frame").
// Run from the repository root:  node <path>/frame-by-frame-keys.mjs "$PWD"
// Exact values use the kit's fractions (lesson-kit/frac.js) with g = 49/5;
// angles and components use floating point. Prints every key and every check.
const root = process.argv[2] || process.cwd();
const { Frac } = await import(root + '/learning-lab/lesson-kit/frac.js');
const F = (x) => Frac.of(x);
const g = new Frac(49, 5);                     // 9.8 m/s²
const FPS = 240;
const rad = (d) => (d * Math.PI) / 180, deg = (r) => (r * 180) / Math.PI;
const num = (v) => (v instanceof Frac ? v.n / v.d : v);
let pass = 0, fail = 0;
const ok = (name, cond, detail) => { cond ? pass++ : fail++; if (!cond) console.log('FAIL  ' + name + (detail !== undefined ? '  -> ' + JSON.stringify(detail) : '')); };
const near = (a, b, t = 1e-9) => Math.abs(num(a) - num(b)) <= t;
// The answer window: ±1% of the value, at least ±0.01 (blueprint §3).
const win = (a) => Math.max(0.01 * Math.abs(a), 0.01);
const inWin = (x, a) => Math.abs(x - a) <= win(a);
const sig3 = (x) => Number(x.toPrecision(3));

// ---------------- the model: Clip 01 (fictional; A5) ----------------
const M = {};
M.a1 = F(2.5); M.t1 = F(3); M.v1 = M.a1.mul(M.t1); M.s1 = F(0.5).mul(M.a1).mul(M.t1).mul(M.t1);
M.runT = F(1.5); M.runS = M.v1.mul(M.runT); M.sTake = M.s1.add(M.runS); M.tTake = M.t1.add(M.runT);
M.gateD = F(3); M.gateT = M.gateD.div(M.v1); M.gateFrames = M.gateT.mul(F(FPS));
M.rampX = F(9); M.rampY = F(-6.75);
M.v0 = 7.5; M.th = 30; M.vx = M.v0 * Math.cos(rad(M.th)); M.vy = F(3.75);   // 7.5 sin 30° = 3.75 exactly
M.tUp = M.vy.div(g); M.T = M.tUp.mul(F(2)); M.H = M.vy.mul(M.vy).div(g.mul(F(2))); M.R = M.vx * num(M.T);
M.knuckle = 4.5; M.slope = 0.5;   // landing drops 1 m for every 2 m across, from the knuckle
{ // touchdown: vy t − g t²/2 = −slope (vx t − knuckle)
  const A = num(g) / 2, B = -(num(M.vy) + M.slope * M.vx), C = M.slope * M.knuckle;
  const t = (-B + Math.sqrt(B * B - 4 * A * C)) / (2 * A);
  M.tLand = t; M.xLand = M.vx * t; M.yLand = num(M.vy) * t - (num(g) / 2) * t * t;
}
M.brakeV = F(7.5); M.brakeA = F(-3.75); M.brakeT = M.brakeV.div(M.brakeA).neg(); M.brakeD = M.brakeV.mul(M.brakeV).div(M.brakeA.mul(F(-2)));
M.walk = F(1.5); M.walkT = F(3); M.gloveD = F(1.225); M.gloveFrames = F(120); M.gloveT = M.gloveFrames.div(F(FPS));
M.s = (t) => F(0.5).mul(M.a1).mul(t).mul(t);    // drop-in position, 0 ≤ t ≤ 3

ok('model: drop-in ends at 7.5 m/s after 11.25 m', near(M.v1, 7.5) && near(M.s1, 11.25));
ok('model: ramp 9.0 across, 6.75 down, is 11.25 long (3-4-5)', near(Math.hypot(9, 6.75), 11.25));
ok('model: run-in 11.25 m, takeoff at s = 22.5 m, t = 4.5 s', near(M.runS, 11.25) && near(M.sTake, 22.5) && near(M.tTake, 4.5));
ok('model: gates 3.0 m apart read 0.40 s = 96 frames', near(M.gateT, 0.4) && near(M.gateFrames, 96));
ok('model: takeoff 27 km/h = 7.5 m/s', near(27 / 3.6, 7.5));
ok('model: glove 1.225 m in 120 frames gives g = 9.8', near(M.gloveD.mul(F(2)).div(M.gloveT.mul(M.gloveT)), 9.8));
ok('model: knuckle 4.5 m is short of the lip-height crossing', M.R > M.knuckle);
ok('model: touchdown is on the landing slope, past the knuckle', M.xLand > M.knuckle && near(M.yLand, -M.slope * (M.xLand - M.knuckle), 1e-9));
ok('model: braking 7.5 → 0 at 3.75 m/s² takes 2.0 s and 7.5 m', near(M.brakeT, 2) && near(M.brakeD, 7.5));

console.log('\n== The model (A5) ==');
const show = (k, v) => console.log(k.padEnd(34) + (v instanceof Frac ? `${v.n}/${v.d} = ${num(v)}` : String(+v.toFixed(6))));
for (const k of ['a1','t1','v1','s1','runS','sTake','tTake','gateT','gateFrames','vx','vy','tUp','T','H','R','tLand','xLand','yLand','brakeT','brakeD','gloveT']) show(k, M[k]);
console.log('drop-in frames (t, s):', [0,0.5,1,1.5,1.9,2,2.1,2.5,3].map(t => `${t}:${num(M.s(F(t)))}`).join('  '));
console.log('airtime in frames:', +(num(M.T) * FPS).toFixed(2), ' landing angle below horizontal:', +deg(Math.atan((num(g) * M.tLand - num(M.vy)) / M.vx)).toFixed(2));

// ---------------- the question bank (number items) ----------------
// [id, lesson, answer, unit, traps[[value, code]]]
const Q = [];
const q = (id, L, ans, unit, traps = []) => Q.push({ id, L, ans: num(ans), unit, traps: traps.map(([v, c]) => [num(v), c]) });
// Lesson 1: motion in one dimension
q('m-frames', 1, M.gateFrames.div(F(FPS)), 's', [[2.5, 'frames-inverted'], [96, 'frames-as-seconds']]);
q('m-gate', 1, M.gateD.div(M.gateT), 'm/s', [[1.2, 'multiplied'], [F(2).div(F(15)), 'inverted-rate']]);
q('m-avg', 1, M.s(F(2)).sub(M.s(F(1))), 'm/s', [[2.5, 'position-over-time'], [5, 'endpoint-position']]);
q('m-inst', 1, M.s(F(2.1)).sub(M.s(F(1.9))).div(F(0.2)), 'm/s', [[2.5, 'position-over-time'], [3.75, 'average-not-instant']]);
q('m-acc', 1, M.v1.div(M.t1), 'm/s²', [[22.5, 'multiplied'], [0.4, 'inverted-rate']]);
q('m-brake-acc', 1, M.brakeA, 'm/s²', [[3.75, 'sign-dropped'], [-15, 'multiplied']]);
q('m-flip', 1, M.brakeA.neg(), 'm/s²', [[-3.75, 'sign-unchanged']]);
q('m-distance', 1, M.brakeD.add(M.walk), 'm', [[6, 'displacement-for-distance']]);
q('m-displacement', 1, M.brakeD.sub(M.walk), 'm', [[9, 'distance-for-displacement'], [-6, 'sign-flip']]);
q('m-roundtrip', 1, M.brakeD.sub(M.walk).div(M.brakeT.add(M.walkT)), 'm/s', [[1.8, 'speed-for-velocity'], [3, 'one-leg']]);
q('kc-m-1', 1, F(48).div(F(FPS)), 's', [[5, 'frames-inverted'], [48, 'frames-as-seconds']]);
q('kc-m-2', 1, F(3).div(F(0.6)), 'm/s', [[1.8, 'multiplied'], [0.2, 'inverted-rate']]);
q('kc-m-3', 1, F(-6).div(F(1.5)), 'm/s²', [[4, 'sign-dropped'], [-9, 'multiplied']]);
// Lesson 2: motion graphs
q('g-xt-slope', 2, M.sTake.sub(M.s1).div(M.runT), 'm/s', [[5, 'position-over-time']]);
q('g-tangent', 2, F(10).div(F(2)), 'm/s', [[2.5, 'position-over-time'], [3.75, 'chord-not-tangent']]);
q('g-vt-read', 2, M.a1.mul(F(1.2)), 'm/s', [[1.2, 'read-time-axis'], [1.8, 'read-position']]);
q('g-vt-slope', 2, M.v1.div(M.t1), 'm/s²', [[0.4, 'inverted-rate'], [7.5, 'height-not-slope']]);
q('g-area-dropin', 2, M.s1, 'm', [[22.5, 'no-half'], [2.5, 'slope-not-area']]);
q('g-area-total', 2, M.sTake, 'm', [[33.75, 'rectangle-not-triangle'], [11.25, 'one-piece']]);
q('g-area-runout', 2, M.brakeD, 'm', [[15, 'no-half'], [-3.75, 'slope-not-area']]);
q('kc-g-1', 2, F(30 - 12).div(F(2)), 'm/s', [[15, 'position-over-time']]);
q('kc-g-2', 2, F(0.5 * 4 * 6), 'm', [[24, 'no-half'], [1.5, 'slope-not-area']]);
// Lesson 3: constant acceleration and free fall
q('c-dropin-v', 3, M.v1, 'm/s', [[1.2, 'inverted-rate'], [11.25, 'distance-for-velocity']]);
q('c-dropin-x', 3, M.s1, 'm', [[22.5, 'no-half'], [7.5, 'velocity-for-distance']]);
q('c-stop', 3, M.brakeD, 'm', [[15, 'forgot-2a'], [2, 'time-for-distance'], [-7.5, 'sign-flip']]);
q('c-double', 3, F(15 * 15).div(F(7.5)), 'm', [[15, 'linear-in-v'], [60, 'cubed']]);
q('c-glove-t', 3, M.gloveT, 's', [[120, 'frames-as-seconds'], [2, 'frames-inverted']]);
q('c-glove-g', 3, M.gloveD.mul(F(2)).div(M.gloveT.mul(M.gloveT)), 'm/s²', [[4.9, 'no-two'], [2.45, 'v-not-a']]);
q('c-glove-v', 3, g.mul(M.gloveT), 'm/s', [[2.45, 'average-speed'], [9.8, 'g-is-speed']]);
q('c-tower', 3, Math.sqrt(2 * 4.9 / 9.8), 's', [[0.5, 'no-sqrt'], [Math.sqrt(0.5), 'no-two']]);
q('c-multi-d', 3, M.s1.add(M.brakeD), 'm', [[11.25, 'one-stage'], [7.5, 'one-stage']]);
q('c-multi-t', 3, M.t1.add(M.brakeT), 's', [[3, 'one-stage']]);
q('kc-c-1', 3, F(6).add(F(-4).mul(F(1))), 'm/s', [[10, 'sign-dropped'], [-4, 'a-not-v']]);
q('kc-c-2', 3, F(36).div(F(8)), 'm', [[9, 'forgot-2a'], [1.5, 'time-for-distance']]);
q('kc-c-3', 3, Math.sqrt(2 * 0.784 / 9.8), 's', [[0.08, 'no-sqrt'], [Math.sqrt(0.08), 'no-two']]);
// Lesson 4: vectors
q('v-ramp-x', 4, M.rampX, 'm', [[6.75, 'sin-cos-swap'], [11.25, 'magnitude-for-component']]);
q('v-ramp-y', 4, M.rampY, 'm', [[6.75, 'sign-dropped'], [-9, 'sin-cos-swap']]);
q('v-take-x', 4, M.vx, 'm/s', [[3.75, 'sin-cos-swap'], [7.5, 'magnitude-for-component']]);
q('v-take-y', 4, M.vy, 'm/s', [[M.vx, 'sin-cos-swap'], [7.5, 'magnitude-for-component']]);
q('v-sum-x', 4, M.rampX.add(M.runS), 'm', [[22.5, 'added-magnitudes'], [11.25, 'one-piece']]);
const sx = num(M.rampX.add(M.runS)), sy = num(M.rampY);
q('v-sum-mag', 4, Math.hypot(sx, sy), 'm', [[22.5, 'added-magnitudes'], [sx + Math.abs(sy), 'added-components']]);
q('v-sum-angle', 4, deg(Math.atan(Math.abs(sy) / sx)), '°', [[90 - deg(Math.atan(Math.abs(sy) / sx)), 'angle-from-vertical'], [36.87, 'one-piece']]);
q('v-land', 4, Math.hypot(M.vx, num(M.vy)), 'm/s', [[M.vx + num(M.vy), 'added-components'], [M.vx, 'magnitude-for-component']]);
q('v-dv', 4, num(M.vy) * 2, 'm/s', [[0, 'speed-not-velocity'], [3.75, 'half-change']]);
q('kc-v-1', 4, 10 * Math.cos(rad(30)), 'm/s', [[5, 'sin-cos-swap'], [10, 'magnitude-for-component']]);
q('kc-v-2', 4, Math.hypot(6, 8), 'm/s', [[14, 'added-components']]);
// Lesson 5: projectile motion
q('p-comp', 5, F(1.3).div(F(48).div(F(FPS))), 'm/s', [[F(1.3).div(F(48)), 'frames-as-seconds'], [0.26, 'multiplied'], [1.3, 'distance-for-velocity']]);
ok('p-comp: 1.30 m per 48 frames agrees with 7.5 cos 30° within 1%', inWin(M.vx, 6.5));
q('p-tup', 5, M.tUp, 's', [[M.T, 'full-flight'], [num(M.vy) * 9.8, 'multiplied']]);
q('p-airtime', 5, M.T, 's', [[M.tUp, 'half-flight'], [2 * 7.5 / 9.8, 'speed-not-component']]);
q('p-peak', 5, M.H, 'm', [[num(M.vy) ** 2 / 9.8, 'no-two'], [num(M.vy) * num(M.T), 'no-gravity']]);
q('p-range', 5, M.R, 'm', [[M.R / 2, 'half-flight'], [7.5 * num(M.T), 'speed-not-component'], [num(M.vy) * num(M.T), 'sin-cos-swap']]);
q('p-drop-t', 5, Math.sqrt(2 * 1.225 / 9.8), 's', [[1.225 / 3, 'horizontal-sets-time'], [0.25, 'no-sqrt']]);
q('p-drop-x', 5, 3 * Math.sqrt(2 * 1.225 / 9.8), 'm', [[1.225, 'height-for-distance'], [0.75, 'half-flight']]);
q('p-clear', 5, M.R - M.knuckle, 'm', [[M.knuckle - M.R, 'sign-flip'], [M.R, 'range-not-margin']]);
q('p-land-x', 5, M.xLand, 'm', [[M.R, 'level-landing'], [M.knuckle, 'knuckle-not-landing']]);
q('p-land-y', 5, M.yLand, 'm', [[-M.yLand, 'sign-dropped'], [0, 'level-landing']]);
q('kc-p-1', 5, F(4.9).div(g), 's', [[1, 'full-flight'], [48.02, 'multiplied']]);
q('kc-p-2', 5, F(6).mul(F(2).mul(F(4.9)).div(g)), 'm', [[3, 'half-flight']]);

console.log('\n== Lesson items (answer, unit, window, traps) ==');
for (const it of Q) {
  console.log(`${it.id.padEnd(16)} L${it.L}  ${(+it.ans.toFixed(4)).toString().padStart(9)} ${it.unit.padEnd(5)} ±${+win(it.ans).toFixed(4)}   ` + it.traps.map(([v, c]) => `${+v.toFixed(4)}→${c}`).join(' · '));
  ok(`${it.id}: 3 significant figures land in the window`, inWin(sig3(it.ans), it.ans), sig3(it.ans));
  for (const [v, c] of it.traps) ok(`${it.id}: trap ${c} (${v}) is outside the window`, !inWin(v, it.ans), [v, it.ans]);
}
ok('lesson ids are unique and lowercase', new Set(Q.map(i => i.id)).size === Q.length && Q.every(i => i.id === i.id.toLowerCase()));

// ---------------- the final: 15 items, four rounds ----------------
const R = { A: {}, B: {}, C: {}, D: {} };
const rounds = {
  'f-m-gate':  { A: [4, 120], B: [5, 120], C: [2.75, 60], D: [4.5, 90] },                // d m, frames → v
  'f-m-acc':   { A: [8, 2.5], B: [10, 2], C: [9, 3], D: [12, 2.5] },                 // v0, t to stop → a
  'f-m-disp':  { A: [9, 2], B: [12, 2.5], C: [8, 2.5], D: [10, 3.5] },                 // forward, back → displacement
  'f-g-slope': { A: [1, 4, 3, 16], B: [2, 5, 5, 29], C: [1, 2, 3, 14], D: [2, 8, 4, 30] }, // two x–t points → v
  'f-g-area':  { A: [6, 2, 3], B: [8, 4, 2], C: [5, 2, 4], D: [9, 2, 2] },           // vmax, t speeding up, t steady → area
  'f-g-vt':    { A: [2, 7], B: [4, 6], C: [2.5, 10], D: [5, 7] },                    // from rest: t, v → a
  'f-c-stop':  { A: [10, 5], B: [6, 3], C: [12, 4], D: [8, 2] },                     // v, braking a → d
  'f-c-fall':  { A: [1.764], B: [3.136], C: [2.401], D: [3.969] },                   // h → t
  'f-c-multi': { A: [2, 3, 4], B: [3, 2, 3], C: [2.5, 2, 2.5], D: [1.5, 4, 3] },     // a1, t1, braking a → total distance
  'f-v-comp':  { A: [10, 35], B: [8, 60], C: [12, 40], D: [6, 25] },                 // speed, angle → x component
  'f-v-res':   { A: [5, 12], B: [8, 15], C: [9, 12], D: [7, 24] },                   // components → magnitude
  'f-v-dir':   { A: [12, 5], B: [15, 8], C: [12, 9], D: [24, 7] },                   // across, down → angle below horizontal
  'f-p-air':   { A: [4.9], B: [2.94], C: [3.92], D: [3.43] },                        // vy → airtime
  'f-p-range': { A: [5.5, 4.9], B: [7, 2.94], C: [6, 3.92], D: [8, 3.43] },            // vx, vy → range
  'f-p-drop':  { A: [1.225, 4], B: [0.784, 6], C: [1.764, 3], D: [0.441, 7] },       // h, vx → landing distance
};
const fin = {
  'f-m-gate':  ([d, n]) => ({ a: d / (n / FPS), u: 'm/s', t: [[d * n / FPS, 'multiplied'], [(n / FPS) / d, 'inverted-rate'], [d / n, 'frames-as-seconds']] }),
  'f-m-acc':   ([v, t]) => ({ a: -v / t, u: 'm/s²', t: [[v / t, 'sign-dropped'], [-v * t, 'multiplied']] }),
  'f-m-disp':  ([f, b]) => ({ a: f - b, u: 'm', t: [[f + b, 'distance-for-displacement'], [b - f, 'sign-flip']] }),
  'f-g-slope': ([t1, x1, t2, x2]) => ({ a: (x2 - x1) / (t2 - t1), u: 'm/s', t: [[x2 / t2, 'position-over-time']] }),
  'f-g-area':  ([v, t1, t2]) => ({ a: 0.5 * v * t1 + v * t2, u: 'm', t: [[v * (t1 + t2), 'rectangle-not-triangle'], [v * t2, 'one-piece']] }),
  'f-g-vt':    ([t, v]) => ({ a: v / t, u: 'm/s²', t: [[t / v, 'inverted-rate'], [v, 'height-not-slope']] }),
  'f-c-stop':  ([v, a]) => ({ a: (v * v) / (2 * a), u: 'm', t: [[(v * v) / a, 'forgot-2a'], [v / a, 'time-for-distance']] }),
  'f-c-fall':  ([h]) => ({ a: Math.sqrt((2 * h) / 9.8), u: 's', t: [[h / 9.8, 'no-sqrt'], [Math.sqrt(h / 9.8), 'no-two']] }),
  'f-c-multi': ([a1, t1, a2]) => { const v = a1 * t1, d1 = 0.5 * a1 * t1 * t1, d2 = (v * v) / (2 * a2); return { a: d1 + d2, u: 'm', t: [[d1, 'one-stage'], [d2, 'one-stage']] }; },
  'f-v-comp':  ([s, th]) => ({ a: s * Math.cos(rad(th)), u: 'm/s', t: [[s * Math.sin(rad(th)), 'sin-cos-swap'], [s, 'magnitude-for-component']] }),
  'f-v-res':   ([x, y]) => ({ a: Math.hypot(x, y), u: 'm/s', t: [[x + y, 'added-components']] }),
  'f-v-dir':   ([x, y]) => ({ a: deg(Math.atan(y / x)), u: '°', t: [[90 - deg(Math.atan(y / x)), 'angle-from-vertical']] }),
  'f-p-air':   ([vy]) => ({ a: (2 * vy) / 9.8, u: 's', t: [[vy / 9.8, 'half-flight']] }),
  'f-p-range': ([vx, vy]) => ({ a: vx * (2 * vy) / 9.8, u: 'm', t: [[vx * vy / 9.8, 'half-flight'], [vy * (2 * vy) / 9.8, 'sin-cos-swap']] }),
  'f-p-drop':  ([h, vx]) => { const t = Math.sqrt((2 * h) / 9.8); return { a: vx * t, u: 'm', t: [[t, 'time-for-distance'], [h, 'height-for-distance']] }; },
};
console.log('\n== Final rounds (answer; traps) ==');

for (const id of Object.keys(rounds)) {
  const line = [];
  for (const r of 'ABCD') {
    const k = fin[id](rounds[id][r]); R[r][id] = k.a;
    line.push(`${r}: ${rounds[id][r].join(', ')} → ${+k.a.toFixed(4)} ${k.u} [${k.t.map(([v, c]) => `${+v.toFixed(3)} ${c}`).join('; ')}]`);
    ok(`${id} ${r}: 3 s.f. lands in the window`, inWin(sig3(k.a), k.a));
    for (const [v, c] of k.t) ok(`${id} ${r}: trap ${c} outside the window`, !inWin(v, k.a), [v, k.a]);
    ok(`${id} ${r}: not one of its lesson's answers`, !Q.filter(i => i.L === 1 + 'mgcvp'.indexOf(id[2])).some(i => inWin(i.ans, k.a)), k.a);
  }
  console.log(id.padEnd(10) + '\n   ' + line.join('\n   '));
}
for (const r of 'ABCD') {
  const vals = Object.values(R[r]);
  ok(`round ${r}: no two final answers share a window`, vals.every((a, i) => vals.every((b, j) => i === j || !inWin(b, a))), vals);
}
ok('final: 15 items, 3 per lesson', Object.keys(rounds).length === 15 && [1,2,3,4,5].every(L => Object.keys(rounds).filter(k => k[2] === 'mcgvp'[L - 1]).length === 3));
// Final values used against the model's limits: takeoff speeds/angles stay physical.
ok('final: every round value is positive where it must be', Object.entries(R).every(([r, o]) => Object.entries(o).every(([k, v]) => k === 'f-m-acc' ? v < 0 : v > 0)));

// ---------------- practice spaces ----------------
console.log('\n== Practice spaces ==');
const sheets = {};
{ // p-m-gate: speed from gate distance and frames (whole frames, ≤ 2 s)
  const out = []; for (const v of [4, 5, 6, 7.5, 8, 9, 10, 12]) for (const d of [2, 2.5, 3, 4, 5, 6]) { const n = (d / v) * FPS; if (Number.isInteger(Math.round(n * 1e9) / 1e9) && n <= 480) out.push([d, n, v]); }
  sheets['p-m-gate'] = out;
}
{ // p-m-acc: braking from v0 to rest in t (two decimal places at most)
  const out = []; for (const v of [4, 5, 6, 7, 8, 9, 10, 12]) for (const t of [1, 1.5, 2, 2.5, 3, 4]) { const a = -v / t; if (Math.abs(Math.round(a * 100) - a * 100) < 1e-9) out.push([v, t, a]); }
  sheets['p-m-acc'] = out;
}
{ // p-g-area: speed up from rest to vmax in t1, hold for t2
  const out = []; for (const v of [4, 5, 6, 7, 8, 9, 10]) for (const t1 of [1, 2, 3, 4]) for (const t2 of [1, 2, 3]) out.push([v, t1, t2, 0.5 * v * t1 + v * t2]);
  sheets['p-g-area'] = out;
}
{ // p-c-stop: v²/2a with at most three decimal places
  const out = []; for (const v of [4, 5, 6, 7, 8, 9, 10, 12]) for (const a of [2, 2.5, 3, 4, 5, 6]) { const d = (v * v) / (2 * a); if (Math.abs(Math.round(d * 1000) - d * 1000) < 1e-6) out.push([v, a, d]); }
  sheets['p-c-stop'] = out;
}
{ // p-c-fall: fall time 0.3–1.2 s → height 4.9 t²
  const out = []; for (let k = 3; k <= 12; k++) { const t = k / 10; out.push([+(4.9 * t * t).toFixed(4), t]); }
  sheets['p-c-fall'] = out;
}
{ // p-v-comp: speed and angle → components
  const out = []; for (const s of [5, 6, 8, 10, 12]) for (const th of [20, 25, 30, 35, 40, 45, 50, 60]) out.push([s, th, s * Math.cos(rad(th)), s * Math.sin(rad(th))]);
  sheets['p-v-comp'] = out;
}
{ // p-v-sum: two perpendicular legs from Pythagorean triples (× 0.5, 1, 2)
  const out = []; for (const [a, b] of [[3, 4], [5, 12], [8, 15], [7, 24], [9, 12], [6, 8], [12, 16], [20, 21]]) for (const k of [0.5, 1, 2]) out.push([a * k, b * k, Math.hypot(a * k, b * k), deg(Math.atan(b / a))]);
  sheets['p-v-sum'] = out;
}
{ // p-p-flight: speeds and angles inside Jump Lab's metric sliders (16.5–56 km/h, 5–35°), level landing
  const out = []; for (let kmh = 18; kmh <= 45; kmh += 4.5) for (const th of [15, 20, 25, 30, 35]) { const v = kmh / 3.6, vy = v * Math.sin(rad(th)), vx = v * Math.cos(rad(th)), T = 2 * vy / 9.8; out.push([kmh, v, th, T, vy * vy / 19.6, vx * T]); }
  sheets['p-p-flight'] = out;
}
{ // p-p-drop: horizontal launch, fall time 0.3–0.8 s, 2–8 m/s
  const out = []; for (let k = 3; k <= 8; k++) for (let vx = 2; vx <= 8; vx++) { const t = k / 10; out.push([+(4.9 * t * t).toFixed(4), vx, t, vx * t]); }
  sheets['p-p-drop'] = out;
}
for (const [k, v] of Object.entries(sheets)) {
  console.log(`${k.padEnd(11)} ${String(v.length).padStart(3)} sheets   e.g. ${v.slice(0, 3).map(r => '[' + r.map(x => +(+x).toFixed(3)).join(', ') + ']').join(' ')}`);
  ok(`${k}: at least 10 sheets`, v.length >= 10, v.length);
  ok(`${k}: every value finite and the answer nonzero`, v.every(r => r.every(Number.isFinite) && r[r.length - 1] !== 0));
}
ok('p-p-flight: every sheet inside Jump Lab sliders', sheets['p-p-flight'].every(([kmh, , th]) => kmh >= 16.5 && kmh <= 56 && th >= 5 && th <= 35));
ok('Jump Lab check settings are on its slider grids (27 km/h step 0.5; 30° step 0.5; landing −0.80 m step 0.05)', 27 % 0.5 === 0 && 30 % 0.5 === 0 && Math.abs(Math.round(M.yLand / 0.05) * 0.05 - M.yLand) < 0.005);

console.log(`\nChecks: ${pass} passed, ${fail} failed.`);
process.exit(fail ? 1 : 0);
```

### A10.2 The script's output

```

== The model (A5) ==
a1                                5/2 = 2.5
t1                                3/1 = 3
v1                                15/2 = 7.5
s1                                45/4 = 11.25
runS                              45/4 = 11.25
sTake                             45/2 = 22.5
tTake                             9/2 = 4.5
gateT                             2/5 = 0.4
gateFrames                        96/1 = 96
vx                                6.495191
vy                                15/4 = 3.75
tUp                               75/196 = 0.3826530612244898
T                                 75/98 = 0.7653061224489796
H                                 1125/1568 = 0.7174744897959183
R                                 4.970809
tLand                             0.93914
xLand                             6.099894
yLand                             -0.799947
brakeT                            2/1 = 2
brakeD                            15/2 = 7.5
gloveT                            1/2 = 0.5
drop-in frames (t, s): 0:0  0.5:0.3125  1:1.25  1.5:2.8125  1.9:4.5125  2:5  2.1:5.5125  2.5:7.8125  3:11.25
airtime in frames: 183.67  landing angle below horizontal: 40.02

== Lesson items (answer, unit, window, traps) ==
m-frames         L1        0.4 s     ±0.01   2.5→frames-inverted · 96→frames-as-seconds
m-gate           L1        7.5 m/s   ±0.075   1.2→multiplied · 0.1333→inverted-rate
m-avg            L1       3.75 m/s   ±0.0375   2.5→position-over-time · 5→endpoint-position
m-inst           L1          5 m/s   ±0.05   2.5→position-over-time · 3.75→average-not-instant
m-acc            L1        2.5 m/s²  ±0.025   22.5→multiplied · 0.4→inverted-rate
m-brake-acc      L1      -3.75 m/s²  ±0.0375   3.75→sign-dropped · -15→multiplied
m-flip           L1       3.75 m/s²  ±0.0375   -3.75→sign-unchanged
m-distance       L1          9 m     ±0.09   6→displacement-for-distance
m-displacement   L1          6 m     ±0.06   9→distance-for-displacement · -6→sign-flip
m-roundtrip      L1        1.2 m/s   ±0.012   1.8→speed-for-velocity · 3→one-leg
kc-m-1           L1        0.2 s     ±0.01   5→frames-inverted · 48→frames-as-seconds
kc-m-2           L1          5 m/s   ±0.05   1.8→multiplied · 0.2→inverted-rate
kc-m-3           L1         -4 m/s²  ±0.04   4→sign-dropped · -9→multiplied
g-xt-slope       L2        7.5 m/s   ±0.075   5→position-over-time
g-tangent        L2          5 m/s   ±0.05   2.5→position-over-time · 3.75→chord-not-tangent
g-vt-read        L2          3 m/s   ±0.03   1.2→read-time-axis · 1.8→read-position
g-vt-slope       L2        2.5 m/s²  ±0.025   0.4→inverted-rate · 7.5→height-not-slope
g-area-dropin    L2      11.25 m     ±0.1125   22.5→no-half · 2.5→slope-not-area
g-area-total     L2       22.5 m     ±0.225   33.75→rectangle-not-triangle · 11.25→one-piece
g-area-runout    L2        7.5 m     ±0.075   15→no-half · -3.75→slope-not-area
kc-g-1           L2          9 m/s   ±0.09   15→position-over-time
kc-g-2           L2         12 m     ±0.12   24→no-half · 1.5→slope-not-area
c-dropin-v       L3        7.5 m/s   ±0.075   1.2→inverted-rate · 11.25→distance-for-velocity
c-dropin-x       L3      11.25 m     ±0.1125   22.5→no-half · 7.5→velocity-for-distance
c-stop           L3        7.5 m     ±0.075   15→forgot-2a · 2→time-for-distance · -7.5→sign-flip
c-double         L3         30 m     ±0.3   15→linear-in-v · 60→cubed
c-glove-t        L3        0.5 s     ±0.01   120→frames-as-seconds · 2→frames-inverted
c-glove-g        L3        9.8 m/s²  ±0.098   4.9→no-two · 2.45→v-not-a
c-glove-v        L3        4.9 m/s   ±0.049   2.45→average-speed · 9.8→g-is-speed
c-tower          L3          1 s     ±0.01   0.5→no-sqrt · 0.7071→no-two
c-multi-d        L3      18.75 m     ±0.1875   11.25→one-stage · 7.5→one-stage
c-multi-t        L3          5 s     ±0.05   3→one-stage
kc-c-1           L3          2 m/s   ±0.02   10→sign-dropped · -4→a-not-v
kc-c-2           L3        4.5 m     ±0.045   9→forgot-2a · 1.5→time-for-distance
kc-c-3           L3        0.4 s     ±0.01   0.08→no-sqrt · 0.2828→no-two
v-ramp-x         L4          9 m     ±0.09   6.75→sin-cos-swap · 11.25→magnitude-for-component
v-ramp-y         L4      -6.75 m     ±0.0675   6.75→sign-dropped · -9→sin-cos-swap
v-take-x         L4     6.4952 m/s   ±0.065   3.75→sin-cos-swap · 7.5→magnitude-for-component
v-take-y         L4       3.75 m/s   ±0.0375   6.4952→sin-cos-swap · 7.5→magnitude-for-component
v-sum-x          L4      20.25 m     ±0.2025   22.5→added-magnitudes · 11.25→one-piece
v-sum-mag        L4    21.3454 m     ±0.2135   22.5→added-magnitudes · 27→added-components
v-sum-angle      L4    18.4349 °     ±0.1843   71.5651→angle-from-vertical · 36.87→one-piece
v-land           L4        7.5 m/s   ±0.075   10.2452→added-components · 6.4952→magnitude-for-component
v-dv             L4        7.5 m/s   ±0.075   0→speed-not-velocity · 3.75→half-change
kc-v-1           L4     8.6603 m/s   ±0.0866   5→sin-cos-swap · 10→magnitude-for-component
kc-v-2           L4         10 m/s   ±0.1   14→added-components
p-comp           L5        6.5 m/s   ±0.065   0.0271→frames-as-seconds · 0.26→multiplied · 1.3→distance-for-velocity
p-tup            L5     0.3827 s     ±0.01   0.7653→full-flight · 36.75→multiplied
p-airtime        L5     0.7653 s     ±0.01   0.3827→half-flight · 1.5306→speed-not-component
p-peak           L5     0.7175 m     ±0.01   1.4349→no-two · 2.8699→no-gravity
p-range          L5     4.9708 m     ±0.0497   2.4854→half-flight · 5.7398→speed-not-component · 2.8699→sin-cos-swap
p-drop-t         L5        0.5 s     ±0.01   0.4083→horizontal-sets-time · 0.25→no-sqrt
p-drop-x         L5        1.5 m     ±0.015   1.225→height-for-distance · 0.75→half-flight
p-clear          L5     0.4708 m     ±0.01   -0.4708→sign-flip · 4.9708→range-not-margin
p-land-x         L5     6.0999 m     ±0.061   4.9708→level-landing · 4.5→knuckle-not-landing
p-land-y         L5    -0.7999 m     ±0.01   0.7999→sign-dropped · 0→level-landing
kc-p-1           L5        0.5 s     ±0.01   1→full-flight · 48.02→multiplied
kc-p-2           L5          6 m     ±0.06   3→half-flight

== Final rounds (answer; traps) ==
f-m-gate  
   A: 4, 120 → 8 m/s [2 multiplied; 0.125 inverted-rate; 0.033 frames-as-seconds]
   B: 5, 120 → 10 m/s [2.5 multiplied; 0.1 inverted-rate; 0.042 frames-as-seconds]
   C: 2.75, 60 → 11 m/s [0.688 multiplied; 0.091 inverted-rate; 0.046 frames-as-seconds]
   D: 4.5, 90 → 12 m/s [1.688 multiplied; 0.083 inverted-rate; 0.05 frames-as-seconds]
f-m-acc   
   A: 8, 2.5 → -3.2 m/s² [3.2 sign-dropped; -20 multiplied]
   B: 10, 2 → -5 m/s² [5 sign-dropped; -20 multiplied]
   C: 9, 3 → -3 m/s² [3 sign-dropped; -27 multiplied]
   D: 12, 2.5 → -4.8 m/s² [4.8 sign-dropped; -30 multiplied]
f-m-disp  
   A: 9, 2 → 7 m [11 distance-for-displacement; -7 sign-flip]
   B: 12, 2.5 → 9.5 m [14.5 distance-for-displacement; -9.5 sign-flip]
   C: 8, 2.5 → 5.5 m [10.5 distance-for-displacement; -5.5 sign-flip]
   D: 10, 3.5 → 6.5 m [13.5 distance-for-displacement; -6.5 sign-flip]
f-g-slope 
   A: 1, 4, 3, 16 → 6 m/s [5.333 position-over-time]
   B: 2, 5, 5, 29 → 8 m/s [5.8 position-over-time]
   C: 1, 2, 3, 14 → 6 m/s [4.667 position-over-time]
   D: 2, 8, 4, 30 → 11 m/s [7.5 position-over-time]
f-g-area  
   A: 6, 2, 3 → 24 m [30 rectangle-not-triangle; 18 one-piece]
   B: 8, 4, 2 → 32 m [48 rectangle-not-triangle; 16 one-piece]
   C: 5, 2, 4 → 25 m [30 rectangle-not-triangle; 20 one-piece]
   D: 9, 2, 2 → 27 m [36 rectangle-not-triangle; 18 one-piece]
f-g-vt    
   A: 2, 7 → 3.5 m/s² [0.286 inverted-rate; 7 height-not-slope]
   B: 4, 6 → 1.5 m/s² [0.667 inverted-rate; 6 height-not-slope]
   C: 2.5, 10 → 4 m/s² [0.25 inverted-rate; 10 height-not-slope]
   D: 5, 7 → 1.4 m/s² [0.714 inverted-rate; 7 height-not-slope]
f-c-stop  
   A: 10, 5 → 10 m [20 forgot-2a; 2 time-for-distance]
   B: 6, 3 → 6 m [12 forgot-2a; 2 time-for-distance]
   C: 12, 4 → 18 m [36 forgot-2a; 3 time-for-distance]
   D: 8, 2 → 16 m [32 forgot-2a; 4 time-for-distance]
f-c-fall  
   A: 1.764 → 0.6 s [0.18 no-sqrt; 0.424 no-two]
   B: 3.136 → 0.8 s [0.32 no-sqrt; 0.566 no-two]
   C: 2.401 → 0.7 s [0.245 no-sqrt; 0.495 no-two]
   D: 3.969 → 0.9 s [0.405 no-sqrt; 0.636 no-two]
f-c-multi 
   A: 2, 3, 4 → 13.5 m [9 one-stage; 4.5 one-stage]
   B: 3, 2, 3 → 12 m [6 one-stage; 6 one-stage]
   C: 2.5, 2, 2.5 → 10 m [5 one-stage; 5 one-stage]
   D: 1.5, 4, 3 → 18 m [12 one-stage; 6 one-stage]
f-v-comp  
   A: 10, 35 → 8.1915 m/s [5.736 sin-cos-swap; 10 magnitude-for-component]
   B: 8, 60 → 4 m/s [6.928 sin-cos-swap; 8 magnitude-for-component]
   C: 12, 40 → 9.1925 m/s [7.713 sin-cos-swap; 12 magnitude-for-component]
   D: 6, 25 → 5.4378 m/s [2.536 sin-cos-swap; 6 magnitude-for-component]
f-v-res   
   A: 5, 12 → 13 m/s [17 added-components]
   B: 8, 15 → 17 m/s [23 added-components]
   C: 9, 12 → 15 m/s [21 added-components]
   D: 7, 24 → 25 m/s [31 added-components]
f-v-dir   
   A: 12, 5 → 22.6199 ° [67.38 angle-from-vertical]
   B: 15, 8 → 28.0725 ° [61.928 angle-from-vertical]
   C: 12, 9 → 36.8699 ° [53.13 angle-from-vertical]
   D: 24, 7 → 16.2602 ° [73.74 angle-from-vertical]
f-p-air   
   A: 4.9 → 1 s [0.5 half-flight]
   B: 2.94 → 0.6 s [0.3 half-flight]
   C: 3.92 → 0.8 s [0.4 half-flight]
   D: 3.43 → 0.7 s [0.35 half-flight]
f-p-range 
   A: 5.5, 4.9 → 5.5 m [2.75 half-flight; 4.9 sin-cos-swap]
   B: 7, 2.94 → 4.2 m [2.1 half-flight; 1.764 sin-cos-swap]
   C: 6, 3.92 → 4.8 m [2.4 half-flight; 3.136 sin-cos-swap]
   D: 8, 3.43 → 5.6 m [2.8 half-flight; 2.401 sin-cos-swap]
f-p-drop  
   A: 1.225, 4 → 2 m [0.5 time-for-distance; 1.225 height-for-distance]
   B: 0.784, 6 → 2.4 m [0.4 time-for-distance; 0.784 height-for-distance]
   C: 1.764, 3 → 1.8 m [0.6 time-for-distance; 1.764 height-for-distance]
   D: 0.441, 7 → 2.1 m [0.3 time-for-distance; 0.441 height-for-distance]

== Practice spaces ==
p-m-gate     44 sheets   e.g. [2, 120, 4] [2.5, 150, 4] [3, 180, 4]
p-m-acc      38 sheets   e.g. [4, 1, -4] [4, 2, -2] [4, 2.5, -1.6]
p-g-area     84 sheets   e.g. [4, 1, 1, 6] [4, 1, 2, 10] [4, 1, 3, 14]
p-c-stop     38 sheets   e.g. [4, 2, 4] [4, 2.5, 3.2] [4, 4, 2]
p-c-fall     10 sheets   e.g. [0.441, 0.3] [0.784, 0.4] [1.225, 0.5]
p-v-comp     40 sheets   e.g. [5, 20, 4.698, 1.71] [5, 25, 4.532, 2.113] [5, 30, 4.33, 2.5]
p-v-sum      24 sheets   e.g. [1.5, 2, 2.5, 53.13] [3, 4, 5, 53.13] [6, 8, 10, 53.13]
p-p-flight   35 sheets   e.g. [18, 5, 15, 0.264, 0.085, 1.276] [18, 5, 20, 0.349, 0.149, 1.64] [18, 5, 25, 0.431, 0.228, 1.954]
p-p-drop     42 sheets   e.g. [0.441, 2, 0.3, 0.6] [0.441, 3, 0.3, 0.9] [0.441, 4, 0.3, 1.2]

Checks: 435 passed, 0 failed.
```

## A11. Sources

The brief's verified facts used here (all accessed 2026-12-08):

| # | Used for | Source |
|---|---|---|
| F1, F2 | video analysis as a physics method (A4; Lesson 1's workbench) | Tracker, Open Source Physics: https://opensourcephysics.github.io/tracker-website/ |
| F3 | 240 fps phone slow motion (A4; the clip's frame rate) | iPhone 16 Tech Specs, Apple: https://www.apple.com/iphone-16/specs/ (no brand is named in the lab) |
| F4 | standard gravity, 9.806 65 m/s² (Lesson 3's workbench; the g note in Jump Lab) | NIST CODATA 2022: https://physics.nist.gov/cgi-bin/cuu/Value?gn |
| F5–F8 | why the clip's jump is "intermediate"; jumps sized as a set (A4) | IMBA Canada, *Building A Dirt Jump Or Freeride Park*: https://imbacanada.com/?p=74686 |
| F10 | Crankworx slopestyle (A4, context) | https://www.crankworx.com/ |
| F11 | Red Bull Rampage (A4, context) | https://www.redbull.com/us-en/events/red-bull-rampage |
| careers | §8 of the brief | O*NET 27-4031.00, 19-2012.00, 17-2141.00 (https://www.onetonline.org/) |

F9 (equivalent fall height) isn't used: it belongs to Unit 5.

**Standards** (read 2026-12-08): AP Physics 1 course page (https://apcentral.collegeboard.org/courses/ap-physics-1/course); CCSS pages for [HSF-IF](https://www.thecorestandards.org/Math/Content/HSF/IF/), [HSA-CED](https://www.thecorestandards.org/Math/Content/HSA/CED/), [HSG-SRT](https://www.thecorestandards.org/Math/Content/HSG/SRT/) and [HSN-VM](https://www.thecorestandards.org/Math/Content/HSN/VM/).

**Reference text for the lab's `REFS`:** OpenStax *College Physics 2e*, chapters 2 (Kinematics) and 3 (Two-Dimensional Kinematics), as the blueprint (§2) names it. The implementer records the section links.

---

# PART B: IMPLEMENTATION REQUIREMENTS

## B1. Placement

- **Lab:** id `frame-by-frame`, route `learning-lab/frame-by-frame/`, on the kit's mission shell (`mountMissions`). Root class `.fbf`.
- **Home topic:** `phys1.kinematics`.
- **Each topic → its lesson route:**

| Topic | Route |
|---|---|
| `phys1.kinematics` | `learning-lab/frame-by-frame/#frames` |
| `phys1.motion-graphs` | `#graphs` |
| `phys1.accelerated-motion` | `#brakes` |
| `phys1.vectors` | `#vectors` |
| `phys1.projectile-motion` | `#air` |

- **Topic pages:** Frame by Frame is listed first on all five topics, and is Unit 2's main lab on the unit card. **Jump Lab stays listed** on Projectile Motion (second, still live and tracked). Newton's Laws stays on Vectors. Nothing is hidden (`listed: false` is not used).
- **Topic hooks:** the course map's existing hooks stay. They already describe a run (rolling in, holding speed, braking) and a timing log.
- **Jump Lab changes** (owner, Gate A: "Change Jump Lab to 9.8"). In `learning-lab/jump-lab/index.html`:
  - the gravity constant `G = 9.80665` becomes `9.8`
  - the displayed "9.81 m/s²" becomes "9.8 m/s²" (the `DEFS` list and the `gU` value)
  - every displayed "32.17 ft/s²" becomes "32.2 ft/s²" (9.8 m/s² is 32.15 ft/s²), shown wherever g appears in feet
  - **No other change.** In particular, no URL parameters and no new back link. Its missions are computed from its model, so they follow the new g. Its tracked question ids are unchanged.
  - **The implementer checks** that any worked example Jump Lab shows in feet still agrees with its computed answer at the new g, and records the result in the implementation report.
- **The link-out** (Lesson 5): a link "Check it in Jump Lab (opens in a new tab)" to `../jump-lab/`, with `target="_blank"` and `rel="noopener"`, beside a settings card: Units metric · Takeoff speed 27 km/h · Launch angle 30° · Takeoff elevation 0 m · Landing elevation 0 m, then −0.80 m. The card says Jump Lab reports "horizontal distance to touchdown".

## B2. Reuse

- **The kit, as it is:** the mission shell (`missions.js`), `ask.js` question types, hints, practice sheets, the final, the artifact and the report; `plot.js` for every graph; `frac.js` for exact values; `controls.js`; `dom.js` (`el()`, `svg()`); the floating calculator; Lock In; Fresh start.
- **New kit modules (pure, no DOM, no lab names, each with its own test file):**
  - **`quantity.js`:** parse a typed quantity ("7.5 m/s", "−3.75 m/s^2", "27 km/h", "18.4°", "6.10m", "0.4 s"). It reads a signed decimal and a unit, and knows each unit's kind (length, time, velocity, acceleration, angle) and its factor to SI:
    - length: m, cm, km
    - time: s, ms
    - velocity: m/s, m s^-1, m·s⁻¹, km/h
    - acceleration: m/s², m/s^2, m s^-2
    - angle: °, deg, degrees
    It checks a value against a key with the ±1% (at least ±0.01) window in the key's unit, and returns `ok`, `wrong-unit` (wrong kind), `no-unit` or `unreadable`. A **`quantity` ask type** is added to `ask.js`, built on it. `no-unit` and `unreadable` aren't counted as attempts; `wrong-unit` is a counted wrong answer with that code.
  - **`vec.js`:** 2-D vectors: from magnitude and angle, components, magnitude, angle (from a named axis), sum, difference, scale.
  - **`kinematics.js`:** the constant-acceleration solver: given any three of Δx, v₀, v, a and t, the other two, plus which equation it used. It also has the projectile functions: components, time to the peak, airtime to a height, peak height, range, the position at time t, and touchdown on a line y = m(x − x₀) (the quadratic's larger root). Clip 01's model, its frame table and every question's key are computed from these, never typed in.
- **Not built here:** `sim.js` (blueprint §5). The clip is stepped frame by frame from the model, and Jump Lab already animates the jump, so it waits for a later unit. `fbd.js` and the rest belong to later units.
- **Reference labs:** Runoff (`learning-lab/runoff/`) for a recent mission-shell lab with a new kit module; Split Report for charts and a printable report.

## B3. Interactive activity requirements

| Interactive | Controls (and keyboard) | Live updates | Computed from the model | Presets | Graded? | Reduced motion |
|---|---|---|---|---|---|---|
| **Frame scrubber** (L1) | step ±1 / ±24 frames (buttons; ← → and Shift+← →); "Mark A", "Mark B"; interval ±24, ±12, ±6; "Flip positive direction" | the frame number, t, s; the rider's dot on a side-on drawing; Δs, Δt and the average velocity between marks; the signed values after a flip | s(t) from `kinematics.js`, for every frame 0–720 and the run-out | drop-in; run-in with gates; run-out and walk back | no (exploration); questions follow | stepping only, no playback |
| **Graph bench** (L2) | a time cursor (a slider, with arrow keys); "Tangent", "Chord" (two marked times), "Shade area" (two times) | three stacked graphs (x–t, v–t, a–t) with the cursor; the tangent's slope; the chord's slope; each shaded piece's area | every point, slope and area from the model; the tangent from v(t) | ground run 0–4.5 s; run-out 0–2.0 s; run-out + walk back 0–5.0 s | no | the cursor moves without animation |
| **Braking bench** (L3) | entry speed 2–15 m/s and deceleration 1–6 m/s² (sliders with typed boxes; step 0.5) | the stopping distance as a labelled bar, the time, the v–t triangle, a ghost bar for double the speed | d = v²/2a and t = v/a from `kinematics.js` | Clip 01 (7.5, 3.75); its double (15, 3.75) | no | static |
| **Drop** (L3) | step the glove's fall ±1 / ±24 frames | the glove's position; the distance fallen in equal times (1 : 4 : 9) | ½gt² | the glove (1.225 m); the camera tower (4.9 m) | no | static |
| **Equation picker** (L3) | tick the known and wanted quantities (checkboxes) | which equation leaves out the rest | a lookup in `kinematics.js` | — | no | — |
| **Vector board** (L4) | type magnitude and angle, or components (both directions sync); "Tip to tail"; "Change in velocity" | arrows with dashed component legs and labels; the sum or difference arrow with its magnitude and angle | `vec.js` | drop-in ramp; run-in; takeoff velocity; velocity at lip height | no | static |
| **Air frames** (L5) | step through the jump ±1 / ±24 frames; "Show velocity"; "Show projections" | the strobe dots every 24 frames; projections on x (evenly spaced) and y (bunched at the top); the velocity arrow and its components | `kinematics.js` projectile functions; touchdown on the landing line | Clip 01; a horizontal drop (1.225 m, 3.0 m/s) | no | static strobe, no playback |
| **Jump Lab link-out** (L5) | a link that opens in a new tab | — | the settings card's numbers come from the model (27 km/h from 7.5 m/s; −0.80 m from the touchdown) | — | no (`p-write` records the readings) | — |

Every drawing is from the model, and no drawing decides a result. Each interactive states its model beside it (blueprint §3): "Point rider · constant acceleration on each segment · g = 9.8 m/s² · no air resistance".

## B4. Progress, XP and reporting

- **Question kinds** (`frame-by-frame:<kind>`, lowercase): every id in A7, the practice kinds `p-m-gate`, `p-m-acc`, `p-g-area`, `p-c-stop`, `p-c-fall`, `p-v-comp`, `p-v-sum`, `p-p-flight` and `p-p-drop`, and the 15 final ids.
- **Skills:** each kind maps to the full skill ids of its A7 "Skill" column (`phys1.<topic>.<skill>`). The final ids map to the skills in the final table. Practice kinds: `p-m-gate` → average-velocity; `p-m-acc` → acceleration; `p-g-area` → area-displacement; `p-c-stop` → stopping-distance; `p-c-fall` → free-fall; `p-v-comp` → vectors.components; `p-v-sum` → resultant; `p-p-flight` → flight; `p-p-drop` → independence and predict-landing.
- **Practice keys:** generated sheets get a question key (as every lab's practice does) so new numbers count as new questions.
- **`content/classes/activities.mjs`:** a `FRAME_BY_FRAME` map and the activity entry (type `lab`, status `live`, access `public`, home `phys1.kinematics`, route, summary, objectives, tracking `{ gameId: 'frame-by-frame', questions: FRAME_BY_FRAME }`). Then `build-classes.mjs` and `build-catalog.mjs`.
- **`supabase/rewards.sql`:**
  - `('frame-by-frame', 'Frame by Frame', 'lab', 'phys1', 'session', 5, 0, 0)` in `reward_activities`
  - `('frame-by-frame.final', 'frame-by-frame', 'Frame by Frame: Ride-Data Analyst', array[the 15 final ids])` in `reward_assessments`
- **`scripts/check-site.mjs`:** the `LABS` entry (with `course: 'phys1'`), the B6 disclaimers, the topic → lesson link check for all five routes, and the kit-coupling list for the three new modules.
- **The report:** accuracy by lesson, slips by misconception (grouped: rates and frames · signs and directions · graphs · equations · vectors · projectiles · units), the written answers, the Jump Lab readings, and buttons to revisit.

## B5. Visual and accessibility requirements

- **Palette:** the site's dark lab palette; Physics labs use the same tokens as the math labs.
- **Art:** an original side-on line drawing of Copperline's jump line (drop-in ramp, run-in with two gate posts, the tabletop with its knuckle and landing slope, the run-out with a brake marker, the camera tower, the 1.0 m marker board). No photos, so no licensing question. The rider is a simple point-and-bike glyph.
- **Graphs:** `plot.js`, with axis labels and units, a screen-reader description, and a data table alternative for each.
- **Signs and directions:** a "+" arrow on every drawing shows the positive direction. Negative values are written with "−", never shown by colour alone.
- **Units in answer boxes:** each number box has a visible hint of the expected kind ("a speed, e.g. 7.5 m/s").
- Everything else per `teaching-framework.md` §5: keyboard, labels, `aria-live` feedback, reduced motion, 390 px with no sideways scroll, 44 px targets.

## B6. Disclaimers to enforce

check-site must find all four strings, word for word, in the lab:
1. "The bike park, the crew, the rider and the clip are made up for this lab. The numbers are classroom numbers in realistic proportions, not measurements of a real rider or jump."
2. "This lab is about physics, not riding. It doesn't teach you how to jump, how fast to go, or how to build or size a jump. Riding jumps takes skill, the right gear and the right place, and every real jump is different."
3. "The model leaves things out: air resistance, the rider's body moving, and the camera's perspective. Real motion is messier than the clip."
4. "Never film or measure a jump attempt for this lab. If you want to try video analysis yourself, film something safe, like a ball rolling off a table."

Disclaimers 1 and 2 show on the opening screen and the Run Report; 3 beside the frame scrubber and the air frames; 4 in Lesson 1 (beside the Tracker mention) and the Run Report.

## B7. Acceptance criteria

1. Every A10 value is recomputed by `scripts/test-frame-by-frame.mjs` from the lab's model through `kinematics.js` and `vec.js`, and matches.
2. Every question in every lesson, practice sheet and final round is well formed: it accepts its own answer (typed with a unit, and with its three-figure rounding), rejects every trap with the right code, and no trap sits in the answer's window.
3. `quantity.js` accepts every unit form in B2 and converts it (27 km/h is 7.5 m/s; 750 cm is 7.5 m). It gives `no-unit` for a bare number, `wrong-unit` for the wrong kind (7.5 m for a speed), and `unreadable` for text. A bare number isn't counted as a try.
4. Signs: −3.75 m/s² is accepted for `m-brake-acc` and +3.75 isn't; the reverse for `m-flip`.
5. All 22 unit skills are tracked: `questionKinds()` covers every skill in A2, and `activities.mjs` maps every kind.
6. The five topic pages link to the five routes, and Frame by Frame is listed first on each; Jump Lab is still listed on Projectile Motion.
7. Jump Lab uses g = 9.8: `G` is 9.8, no "9.81" or "32.17" remains in its page, and its missions still accept the answers its own model computes.
8. The Jump Lab card's numbers come from the model, and the link opens Jump Lab in a new tab, announced as such.
9. The four disclaimers appear where B6 says, and check-site enforces them.
10. The final: 15 items, four rounds with A10's numbers, pass at 12 of 15 first tries; the `frame-by-frame.final` assessment row lists the 15 ids.
11. The Run Report prints on one Letter page in black from saved answers, with no recalculation.
12. The kit's three new modules name no lab (check-site), and each has its own test file.
13. `node scripts/check-site.mjs` and every offline suite pass.
14. Accessibility: every interactive works by keyboard; graphs have descriptions and tables; feedback is announced; reduced motion shows static frames; no sideways scroll at 390 px; touch targets ≥ 44 px.

## B8. Non-goals

- **Not riding advice:** no jump technique, no speeds or angles to ride, no braking technique, no jump building or sizing. The numbers describe one fictional clip.
- **Not a video tool:** the lab doesn't record, upload or analyse real video, and doesn't embed Tracker (F1 is context).
- **Not a new jump simulator:** Jump Lab is the simulator, reached by link. This lab doesn't animate the jump.
- **Not forces or energy:** why the drop-in accelerates at 2.5 m/s² (forces, friction) is Unit 3; why the lip slows a rider (energy) is Unit 4; landing impact is Unit 5.
- **No air resistance** in any calculation.
- **No change to Jump Lab** beyond g (B1).

---

## Open questions for the owner (Gate B)

1. **The name.** "Frame by Frame" is still the brief's working title. It sits close to Algebra 1's **Frame the Line** (a film lab). Keep it, or choose another (for example "Clip 01", "Slow Motion" or "Run Report")?
2. **The final covers 12 of the 22 skills** (three items per lesson, as Runoff's did), and all 22 are tracked in the lessons. Or should the final grow to 22 items, one per skill? That would be longer than the blueprint's 12–15.
3. **Physics in Jump Lab's feet mode:** g shows as "32.2 ft/s²", the rounded conversion of 9.8 m/s² (32.15). Is that acceptable, or should feet mode show "32.15 ft/s²"?
4. **`sim.js` is deferred** from this unit (B2), a change from the blueprint's §5 plan. Agree?
