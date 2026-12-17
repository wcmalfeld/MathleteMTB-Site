---
slug: ski-physics-u2-kinematics
sport: ski
stage: spec
status: approved
approved_by: owner
approved_on: 2026-12-17
approval_note: 'Approved in chat (Gate B): "I approve on both", in answer to the summary of all 11 Ski Physics specs that asked to approve them "with the five cross-unit fixes above and the recommended defaults", and the Soft Landings addendum. Approved with: the five cross-unit fixes (Tabletop 4 ramp from Unit 2 in Unit 1; Unit 11 lift load within Unit 7''s 300 kW; skier masses labelled per person in cinder-peak.md; Rhea renamed Halvorsen; Unit 12 uses Unit 1''s uncertainty.js names), video spaces in Ski labs, planned Ski Lab tools kept separate, the proposed Ski wording and hooks, the proposed cinder-peak.md rows and kit additions, finals as drafted, and every other open question at its drafted default.'
previous: curriculum/ski-research/ski-physics-u2-kinematics.md
lab: landing-zone
---

# Lesson specification: Landing Zone

**Mathlete Ski · Physics · Unit 2: Kinematics: The Science of Motion**

> Built from the approved research brief (`previous` above). Gate A was approved 2026-12-17 ("approve all 11 concepts, use Cinder Peak"): the brief's recommended concept, **Landing Zone**, set at **Cinder Peak** (`curriculum/ski-research/cinder-peak.md`), as a deliberate **prequel to Soft Landings** (Unit 5; the brief's §11 Q2 option b).
>
> **Rules:**
> - Follow `curriculum/mathlete-philosophy.md`, `curriculum/teaching-framework.md`, the physics rules in `product-specs/physicsCourseBlueprint.md` §3, the Ski limits in `curriculum/ski-research/README.md` (no terrain or snow-safety decisions, no equipment settings, no speed or technique advice) and the Cinder Peak setting.
> - Every answer is computed and checked (§A10).
> - Real-world claims come only from the brief's verified facts, cited by ID: F1–F17 (the recommended concept) and, in the Engineer material only, K5, K6, K8 and K9 (the runner-up's FIS ski-jumping facts, used as the brief's §9 suggests: "a short 'same physics, much bigger' panel"). Simplifications cite the brief's assumptions (A1–A9).
>
> **Part A is the educational content and Part B is the software requirements.** Educators review Part A; the implementer builds both.
>
> **Authoring decisions** (the owner can overrule any at Gate B; see the open questions at the end):
> - **It is kinematics only: where, when and how fast.** No equivalent fall height, impulse or force appears anywhere. The unit ends with the touchdown velocity (a speed and an angle) and the word "knuckle"; Soft Landings (Unit 5) starts from there. This is the brief's split (§4).
> - **The lessons follow the course map's order,** which is also the order of one lap: the speed trap at the lip and the start poles (Motion in One Dimension), the lap's graphs (Motion Graphs), the inrun, the takeoff ramp and the run-out stop (Constant Acceleration and Free Fall), the arrows at the lip (Vectors), and the air (Projectile Motion).
> - **One jump carries all five lessons:** **Tabletop 4**, the park crew's newest jump (A5). This spec owns Tabletop 4's design numbers (`cinder-peak.md`, "Shared numbers"), and uses them exactly as the table gives them: an 18° inrun at a modelled 2.5 m/s² with start poles every 5 m, an 18° takeoff (no pop), a 5 m flat deck at lip height, a 27° landing slope dropping 3.5 m then a flat bottom, and a speed trap of two gates 1 m apart at the lip. **It adds the numbers the table left open** (A5; Part B asks for them to be added to `cinder-peak.md`): the takeoff ramp is **3.0 m** long and slows the skier at a modelled **4.0 m/s²**; the start poles stand **10, 15, 20, 25 and 30 m** up the inrun from its foot; the run-out slows the skier at a modelled **3.0 m/s²** (brief A6).
> - **One number from the brief moves** (A10): the brief's "20.0 m of inrun from rest gives 10.0 m/s" is kept, but it is the speed at the **foot of the takeoff ramp**, not at the lip, because the brief's own A4 asks for the ramp to slow the skier (so that the trap's average differs from the lip speed). The ramp takes the 20 m pole's 10.0 m/s down to 8.72 m/s at the lip. The **design speed** (the top usable start, F5) is the 25 m pole's **10.05 m/s**, close to the brief's 10.0 and to the paper's own 10.2 m/s example (F6).
> - **The same three levels as Frame by Frame** (its approved addendum 1): **Explore, Apply and Engineer**, stored as beginner, intermediate and advanced; a level switch on the mission shell (already in the kit); "In plain words" open at Explore; "Go deeper" and an optional **Engineer bench** open at Engineer; and an optional **Engineer challenge** (Test Run 7) before the final. The level changes support and depth, never the core lesson, its badges or the final. The default level is Apply.
> - **Units are SI, and every number answer carries its unit** (blueprint §3), as in Frame by Frame and Soft Landings. No new unit kind is needed.
> - **Number answers are accepted within ±1%** (at least ±0.01), and the lesson asks for three significant figures. Every key's three-figure rounding lands inside its window (A10).
> - **The final has 15 items, three per lesson,** in four rounds. Pass: **12 of 15** on the first try (80%), as in Frame by Frame.
> - **Lessons from the Soft Landings review are built in:** every comparative claim in a prompt was checked numerically (A10); no worked example uses the numbers of a guided item that follows it; benches and readouts show no number a later question asks for (B3 says exactly what each may show); a 360 is never drawn (no tricks are drawn in this lab at all); "an" before 8, 11 and 18 everywhere.
> - **One kit addition, generic and lab-free:** `kinematics.js` gains `touchdownOnProfile(vx, vy, g, points)`, the first touchdown of a drag-free flight on a ground profile made of straight pieces (B2). It does what Soft Landings' `run(v0)` does locally for Tabletop 3; A10 checks that the two agree at 121 speeds.

---

# PART A: EDUCATIONAL CONTENT

## A1. Metadata

| Field | Value |
|---|---|
| Sport | Mathlete Ski (`ski`) |
| Course | Physics (`phys1`) |
| Unit | 2: Kinematics: The Science of Motion |
| Lessons | 1. Speed Trap (`phys1.kinematics`) · 2. Lap Graphs (`phys1.motion-graphs`) · 3. Inrun to Run-out (`phys1.accelerated-motion`) · 4. Arrows at the Lip (`phys1.vectors`) · 5. Landing Zones (`phys1.projectile-motion`) |
| Module name | **Landing Zone.** Lab id `landing-zone`. Checked 2026-12-17: no lab, lesson, route or file in `learning-lab/`, `content/`, `curriculum/lesson-library/`, `scripts/` or `docs/` uses "landing-zone" or "Tabletop 4". The phrase "landing zone" appears only as ordinary words (Jump Lab's "landing zone" slider description; the riding pages' "landing zones"), not as a lab's name. |
| Student role | **Line analyst** for the park crew at **Cinder Peak Terrain Park** (fictional). **Marlo Senn** (fictional; they/them), the crew lead from Soft Landings, asks the questions. The skier on the test day is "the crew's test skier" and isn't named; the crew's filmer isn't named either. |
| The jump | **Tabletop 4** (fictional): inrun, takeoff ramp, speed trap, deck, knuckle, landing slope, flat bottom and run-out (A5). |
| Artifact | **Line Sheet:** a one-page sheet of Tabletop 4's test day, from the start poles to the run-out stop, built from the student's saved answers (A9). With the Engineer challenge done, an **Engineer page** is added. |
| Estimated time | About 35 minutes per lesson (5 lessons), 20 minutes for the final and 10 for the Line Sheet: **about 3½ hours**. Add **about 1½ hours** for the five Engineer benches and the challenge (A9). |
| Levels | **Explore · Apply · Engineer** (stored as beginner, intermediate, advanced). The student picks one and can change it any time; default Apply. |

**What each level means in this unit** (as in Frame by Frame's addendum 1):

| Level | For | What the student gets |
|---|---|---|
| **Explore** | New to physics | The whole lesson, with "In plain words" and its key words open in every lesson. Engineer content stays folded. |
| **Apply** | Standard high-school physics | The whole lesson. Both extra panels are folded but can be opened. |
| **Engineer** | Wants more mathematical depth | The whole lesson, with "Go deeper" and the Engineer bench open in every lesson, then the Engineer challenge. |

Every core question has a level tag (Explore, Apply or Engineer) that says how hard it is; a core item tagged Engineer is still core and required for everyone.

## A2. Standards and learning objectives

**Standards.** The same standards as Frame by Frame, which confirmed them on 2026-12-08 (approved spec `physics-u2-kinematics.md`, A2): the AP Physics 1 course page on AP Central (https://apcentral.collegeboard.org/courses/ap-physics-1/course) lists **"Unit 1: Kinematics"**, and the Common Core text was read on thecorestandards.org (an unofficial copy of the CCSS text, the one the other Mathlete specs link to). **They were not re-read for this spec** (no web access was used on 2026-12-17); the reviewer re-checks the links. As in Frame by Frame, no AP topic number is cited (the unit is benchmarked to AP Unit 1 as a whole), and no NGSS performance expectation is claimed (the blueprint places HS-PS2-1 in Unit 3). The (+) standards are beyond the CCSS college-and-career core and are cited because a physics course uses them.

| Lesson | Skill id | Objective (student-facing) | Standard |
|---|---|---|---|
| 1 | `phys1.kinematics.distance-displacement` | I can tell distance from displacement, and speed from velocity, for a skier's trip up and down the inrun. | AP Physics 1 Unit 1 |
| 1 | `phys1.kinematics.average-velocity` | I can turn a speed-trap time into an average velocity, and find an average speed and an average velocity for a whole trip. | AP Physics 1 Unit 1; [HSF-IF.B.6](https://www.thecorestandards.org/Math/Content/HSF/IF/) |
| 1 | `phys1.kinematics.instantaneous-velocity` | I can explain why a speed trap's average isn't the speed at the lip, and find the lip speed from it. | AP Physics 1 Unit 1; [HSF-IF.B.6](https://www.thecorestandards.org/Math/Content/HSF/IF/) |
| 1 | `phys1.kinematics.acceleration` | I can calculate an acceleration, including a negative one when the takeoff ramp slows the skier. | AP Physics 1 Unit 1 |
| 1 | `phys1.kinematics.reference-frames` | I can choose a positive direction, give each displacement and velocity the right sign, and describe the skier as a filmer skiing alongside sees them. | AP Physics 1 Unit 1 |
| 2 | `phys1.motion-graphs.read-xt` | I can read a position and a velocity (chord or tangent slope) from the inrun's position–time graph. | AP Physics 1 Unit 1; [HSF-IF.B.6](https://www.thecorestandards.org/Math/Content/HSF/IF/) |
| 2 | `phys1.motion-graphs.read-vt` | I can read a velocity and an acceleration from a velocity–time graph of the lap. | AP Physics 1 Unit 1; [HSF-IF.B.4](https://www.thecorestandards.org/Math/Content/HSF/IF/) |
| 2 | `phys1.motion-graphs.area-displacement` | I can find how far the skier went from the area under a velocity–time graph, including a trapezoid. | AP Physics 1 Unit 1 |
| 2 | `phys1.motion-graphs.sketch-graphs` | I can pick the matching x–t, v–t and a–t graphs for a stretch of the lap. | AP Physics 1 Unit 1; [HSF-IF.B.4](https://www.thecorestandards.org/Math/Content/HSF/IF/) |
| 3 | `phys1.accelerated-motion.kinematic-equations` | I can choose the constant-acceleration equation that fits what I know, and find a speed, a time or an inrun length. | AP Physics 1 Unit 1; [HSA-CED.A.4](https://www.thecorestandards.org/Math/Content/HSA/CED/) |
| 3 | `phys1.accelerated-motion.stopping-distance` | I can calculate the run-out's stopping distance, and explain why it grows with v². | AP Physics 1 Unit 1; [HSA-CED.A.4](https://www.thecorestandards.org/Math/Content/HSA/CED/) |
| 3 | `phys1.accelerated-motion.free-fall` | I can solve free-fall problems with g = 9.8 m/s². | AP Physics 1 Unit 1 |
| 3 | `phys1.accelerated-motion.multi-stage` | I can carry a speed from the inrun up the takeoff ramp to the lip, a two-stage problem. | AP Physics 1 Unit 1 |
| 4 | `phys1.vectors.scalars-vectors` | I can tell scalar and vector quantities apart. | AP Physics 1 Unit 1; [HSN-VM.A.1](https://www.thecorestandards.org/Math/Content/HSN/VM/) (+) |
| 4 | `phys1.vectors.components` | I can split a displacement along the 18° inrun into across and up-down components. | AP Physics 1 Unit 1; [HSG-SRT.C.8](https://www.thecorestandards.org/Math/Content/HSG/SRT/); [HSN-VM.A.3](https://www.thecorestandards.org/Math/Content/HSN/VM/) (+) |
| 4 | `phys1.vectors.add-vectors` | I can add the inrun and the ramp tip to tail and by components, and subtract velocities to find a change in velocity. | AP Physics 1 Unit 1; [HSN-VM.B.4.a, B.4.c](https://www.thecorestandards.org/Math/Content/HSN/VM/) (+) |
| 4 | `phys1.vectors.resultant` | I can find a resultant's size and direction, including the touchdown velocity's. | AP Physics 1 Unit 1; [HSN-VM.B.4.b](https://www.thecorestandards.org/Math/Content/HSN/VM/) (+) |
| 5 | `phys1.projectile-motion.components` | I can split the takeoff velocity along the 18° ramp into its across and up parts, and run it backwards from a peak time. | AP Physics 1 Unit 1; [HSG-SRT.C.8](https://www.thecorestandards.org/Math/Content/HSG/SRT/) |
| 5 | `phys1.projectile-motion.independence` | I can explain why the across and up-down motions in the air don't affect each other. | AP Physics 1 Unit 1 |
| 5 | `phys1.projectile-motion.flight` | I can calculate time to the peak, peak height and the time back to lip height. | AP Physics 1 Unit 1; [HSN-VM.A.3](https://www.thecorestandards.org/Math/Content/HSN/VM/) (+) |
| 5 | `phys1.projectile-motion.predict-landing` | I can predict whether a skier lands on the deck, the landing slope or the flat bottom, and where. | AP Physics 1 Unit 1 |
| 5 | `phys1.projectile-motion.launch-variables` | I can explain how the takeoff speed changes where a skier lands, and why the landing slope's window of speeds is narrow. | AP Physics 1 Unit 1 |

All 22 skills of the unit appear.

## A3. Prerequisite knowledge

| Needed | Taught in | How Landing Zone helps a student who lacks it |
|---|---|---|
| SI units; km/h ↔ m/s | Physics Unit 1 (`phys1.scientific-measurement`; Ski lab not built yet) | Every answer box lists the units it accepts. The only km/h value is in an Engineer item (`e-t-fis`), whose first hint is "÷ 3.6". |
| Rearranging a formula | Physics Unit 1 (`phys1.mathematics-review`); Algebra 1 (Dream Line Goes Pro) | Lesson 3's worked examples rearrange v² = v₀² + 2aΔx one step at a time, and hint 2 of every equation item names the step. |
| Slope as a rate of change | Algebra 1 Unit 3 (Map the Line; Ski: Lift Line) | Lesson 2 draws the rise and run on the graph, with their units, before dividing. |
| Area of a triangle, rectangle and trapezoid | earlier grades; Geometry Unit 8 (Runoff) | Lesson 2 shades each piece under the v–t graph, with its base and heights labelled (no area value). |
| Square roots and the quadratic formula | Algebra 1 Unit 8 (Pump Track Architect) | Free-fall times use √ with a worked step. Only the Engineer-tagged landing items (`z-slope-t`, `z-flat-t`, `e-c-quad`, `ch-land-x`) need the quadratic formula, and their hints set it up. |
| Sine, cosine and the Pythagorean theorem | Geometry Unit 3 (Panel Point); Physics Unit 1 | Lesson 4 opens with "cos for the side next to the angle" on the workbench, on the inrun's own 18° triangle. |
| Soft Landings (Unit 5) | — | Not needed: this unit comes first. Lesson 5 ends where Soft Landings begins. |

## A4. Real-world sport context

**The scenario.** Cinder Peak Terrain Park's crew (fictional) has shaped **Tabletop 4**, a medium tabletop, and runs a test day before it opens. Marlo Senn (fictional), the crew lead, gives the student one question: *"From which start pole does the skier reach the landing slope, and how narrow is that window?"* The student reads the speed trap, graphs the lap, works the inrun and the run-out with the constant-acceleration equations, draws the arrows at the lip, and predicts where each start pole's run lands. The Line Sheet is the answer, and its last line is the touchdown velocity that Soft Landings picks up in Unit 5.

**What's real (from the brief):**
- **The shape.** A standard terrain-park tabletop has "a generally horizontal deck (table top) and a constant slope landing area", the landing area "composed of two straight lines" (F1).
- **The model is the designers' own.** "For small to medium-sized jumps (say less than ∼12 m) the drag can also be ignored at about the 10 % level" (F2). With drag ignored, the designers use "the classical drag-free closed-form analytic solutions", giving "the classic parabolic relation for the jumper flight path" y(x) = x tan θ_T − g x²/(2v₀² cos²θ_T) (F3), where v₀ is the "initial speed at takeoff ignoring rider 'pop'" (F4). Tabletop 4 is about 11.9 m from the lip to the bottom of its landing slope, inside F2's range.
- **Design speed.** "The maximum takeoff velocity (resulting from the highest start point and minimum snow friction μ and air drag η) is called the design speed. This important parameter determines the maximum distance a jumper can cover and thus the overall size of the jump." (F5)
- **A worked design.** The same paper's example has an 18° parent slope, an 18° takeoff and a design speed of 10.2 m/s, with 13.7 m/s at the start of the approach transition; the uphill takeoff "will reduce this maximum speed by as much as 40 % before reaching the lip" (F6). Tabletop 4's 18° angles come from this example; its own ramp loss is smaller and labelled modelled (A4).
- **Where you land matters.** "Landing just before the knuckle or deep into the landing area can result in unsafe impacts" (F7). Said once, calmly, in Lesson 5, pointing to Unit 5 for how hard a landing is.
- **Measuring a test day.** Researchers timed takeoffs with "two … photo-gates spanning 1 m distance, placed at the last portion of the takeoff ramp" (F10; the lab names no brand); marked start points "from 10 m to 40 m at 5 m intervals up the run-in" (F11); told jumpers "not to 'pop' (jump) or rotate at takeoff" so the takeoff velocity would be parallel to the ramp (F12); and filmed each jump with "a 50 fps video camera, set up approximately 30 m away from the jump providing a good profile view", with landing marks "at 2 m intervals" (F13).
- **Not all jumps are engineered.** In the U.S., the authors write, park jumps "are not engineered, but rather sculpted from the snow based largely on the previous experience of the resort staff. Some resorts have used ballistic calculators to predict jump trajectories" (F14; the authors' view as of their preprint).
- **A jump line.** "The terminal point for one jump (and the corresponding velocity there) would become the start point for the next jump" (F9): the multi-stage idea of Lesson 3.
- **A proposal reported in the paper:** the straight section of a takeoff "be at least the nominal design takeoff speed times 1.5 human reaction times, or about 0.3 s" (F8). Used once, in `t-steady`, as a distance = speed × time example, never as a design rule.
- **Scale.** A black big-air tabletop "had a distance of 14 m from the kicker to the knuckle", with "just below 2 seconds" of airtime for slopestyle athletes (F16). Tabletop 4's deck is 5 m and its design run is in the air about 1.2 s: a medium jump. Slopestyle "tricks are executed at speeds of up to 90 km per hour" (F17: context only, never a target).
- **Snow friction** is small: one study used "μ≃0.06" (F15). With F6's 18° it gives the inrun's modelled 2.5 m/s² (brief A2: 9.8 × (sin 18° − 0.06 cos 18°) ≈ 2.47 m/s²). The lab says this once, in "Go deeper" (Lesson 3), and Unit 3 teaches why.
- **Same physics, much bigger (Engineer only, K-facts from the brief):** ski-jumping hills time inrun speed with two photocells 8 m apart (K8); one World Cup round averaged 91.1 km/h, and its jumps went 97.5–132.5 m (K9); the hill norm models flight with "air resistance and lift coefficients" (K5); and its outrun rule has the jumper slow "with an average deceleration of 4.8 m/s² … until a speed of 18 m/s is reached", then a side stop that "still requires 20 m" (K6). The brief's own drag-free check of that takeoff lands about 54 m down the hill (A9: the brief's arithmetic, not a fact), which shows where Marlo's model stops working.
- Named studies and FIS are context, never affiliation.

**Modeling assumptions (from the brief, A1–A8):**
- **A1:** the skier is a point (center of mass); flight is drag-free with g = 9.8 m/s².
- **A2:** the straight inrun gives a constant, modelled acceleration of 2.5 m/s².
- **A3:** the takeoff velocity points along the 18° ramp (no pop).
- **A4:** the takeoff ramp slows the skier at a constant, modelled rate (here 4.0 m/s² over its 3.0 m), so the trap's average over its last metre is a little more than the lip speed. The curved transition at the foot is treated as a point.
- **A5:** the jump is straight lines: the flat deck at lip height, the straight 27° landing slope, the flat bottom.
- **A6:** the run-out stop is a constant, modelled deceleration of 3.0 m/s².
- **A7:** the filmer skis alongside on the flat run-out at a steady 9.0 m/s.
- **A8:** "the landing slope" is the lab's own target zone; no source defines a "sweet spot", and the lab doesn't use the term.

**Careers** (brief §8, named as context): **Terrain Park Crew** (one employer's listing: "Safely construct and maintain terrain park features and open / close the park"; Tier B); **Mechanical Engineers** (O*NET 17-2141.00: "Perform engineering duties in planning and designing tools, engines, machines, and other mechanically functioning equipment"); **Physicists** (O*NET 19-2012.00: "Conduct research into physical phenomena, develop theories on the basis of observation and experiments…"). Marlo's role and the student's are fictional.

**Fictional elements:** Cinder Peak, its terrain park, Tabletop 4 and every dimension of it, the crew, Marlo Senn, the test skier, the filmer, the start poles, every trap reading, run, graph, camera frame and run-out speed, the snowball, the camera drone, and Test Run 7.

**Disclaimers** (B6; numbers 1 and 3 follow the Cinder Peak rule, 2 and 4 the brief's §10):
1. "This lesson is physics, not instruction or safety advice. Real terrain-park features are designed, built and inspected by trained park crews. Never test a landing, a speed or a trick because of a calculation here." (Soft Landings' `SAFETY_NOTE`, word for word, as `cinder-peak.md` requires for park labs.)
2. "Speeds in this lab are model outputs, not targets. Real takeoff speeds depend on snow, wind, the skier and the jump. Never choose a start point or a jump because of a calculation here." (Brief §10.2, with §10.1's last sentence moved here.)
3. "Cinder Peak, its park, Tabletop 4 and every run are made up for this lesson. The numbers are classroom numbers based on published terrain-park research, not measurements of a real jump or skier." (Soft Landings' `FICTION_NOTE` with the brief's §7 additions.)
4. "The model treats the skier as a point, with no air drag and no 'pop' at the lip, and gives the inrun, the takeoff ramp and the run-out each a constant acceleration. Researchers use this model for small and medium jumps; bigger jumps, like ski-jumping hills, need air forces." (Brief §10.4, with "the takeoff ramp" added.)

## A5. The central model

**Tabletop 4** (fictional; g = 9.8 m/s²). On the snow, one coordinate s along the path, positive in the direction of travel. In the air, x across and y up, from the lip.

| Part | Model | Numbers | Source |
|---|---|---|---|
| Inrun | straight, 18° below horizontal; from rest at a start pole, constant acceleration (A2) | a = **2.5 m/s²**; start poles at **10, 15, 20, 25 and 30 m** up the inrun from its foot (the 30 m pole is the top of the inrun) | F6 (18°), F11 (poles every 5 m), F15 + brief A2 (2.5 m/s²) |
| Takeoff ramp | straight, 18° above horizontal, **3.0 m** along the snow; slows the skier at a constant **4.0 m/s²** (A4); the foot's curved transition is a point | the lip is 3.0 sin 18° ≈ 0.927 m above the foot | F6 (18°), A4 |
| Speed trap | two gates **1.00 m** apart, the second at the lip; reads the time to 0.0001 s | — | F10 |
| Takeoff | along the ramp, 18° above horizontal, no pop (A3) | — | F4, F12 |
| Deck | flat, at lip height (A5) | x = 0 to **5.0 m**; the knuckle is at 5.0 m | F1 |
| Landing slope | straight, **27°** below horizontal, from the knuckle, dropping **3.5 m** (A5) | meets the flat at x = 5.0 + 3.5/tan 27° ≈ **11.87 m** | F1 |
| Flat bottom and run-out | flat, 3.5 m below the lip; the skier slows at **3.0 m/s²** (A6) | the design run rolls onto it at **12.0 m/s** (the crew's second timing pair; a given, fictional); a slower run at 9.0 m/s | A6 |
| Filmer | skis alongside on the run-out at a steady **9.0 m/s** (A7) | — | A7 |
| Camera | side-on, 50 frames per second | — | F13 (the research camera's rate) |

**The test day: one run from each start pole** (all computed in A10):

| Pole | Speed at the foot | Inrun time | Speed at the lip | Trap time (avg) | vₓ, v_y at takeoff | Peak above the lip | Lands on | At x | Touchdown |
|---|---|---|---|---|---|---|---|---|---|
| 10 m | 7.07 m/s | 2.83 s | 5.10 m/s | 0.1830 s (5.47 m/s) | 4.85, 1.58 m/s | 0.127 m | deck | 1.56 m | 5.10 m/s at 18.0° |
| 15 m | 8.66 m/s | 3.46 s | 7.14 m/s | 0.1349 s (7.41 m/s) | 6.79, 2.21 m/s | 0.248 m | deck | 3.06 m | 7.14 m/s at 18.0° |
| 20 m | **10.0 m/s** | **4.0 s** | 8.72 m/s | 0.1118 s (8.94 m/s) | 8.29, 2.69 m/s | 0.370 m | deck | 4.56 m (0.44 m short of the knuckle) | 8.72 m/s at 18.0° |
| **25 m (design run)** | 11.2 m/s | 4.47 s | **10.05 m/s** | 0.0976 s (10.25 m/s) | 9.56, 3.11 m/s | 0.492 m | **landing slope** | **11.39 m** (0.48 m above the flat's start) | **12.8 m/s at 41.9° below horizontal** |
| 30 m | 12.2 m/s | 4.90 s | 11.2 m/s | 0.0877 s (11.40 m/s) | 10.68, 3.47 m/s | 0.614 m | flat bottom | 13.56 m | 13.9 m/s at 40.1° |

**Key values:**
- **The two stages:** speed at the foot v_b = √(2 × 2.5 × d); then v_lip² = v_b² − 2 × 4.0 × 3.0 = v_b² − 24. So the inrun length that gives a lip speed v is d = (v² + 24) ÷ 5.0.
- **The speed trap:** with a steady slowdown, the trap's average equals the speed halfway through its time, and the lip speed is the average minus 4.0 × (half the trap time). The design run: 1.00 m in 0.0976 s → 10.25 m/s average; lip 10.05 m/s.
- **The landing-slope window:** a lip speed below **9.13 m/s** lands on the deck (it comes back to lip height before the knuckle: v² sin 36° ÷ g < 5.0 m); above **10.19 m/s** it passes the bottom of the slope and lands on the flat. The window is **1.05 m/s** wide, which is **4.08 m** of inrun (21.47 m to 25.55 m). The start poles are 5 m apart, so **only the 25 m pole lands on the slope.** That's `launch-variables` in one picture.
- **The jump in the landing point:** at 9.13 m/s the skier lands on the knuckle (5.0 m); at 9.15 m/s, 0.02 m/s faster, they clear it and land at **7.93 m**, nearly 3 m further, because the 27° slope falls away faster than the path, which leaves lip height at 18°.
- **The flight:** time to the peak v_y ÷ g; peak v_y² ÷ 2g; back at lip height after 2v_y ÷ g; on the slope or the flat, the later root of the quadratic where the path meets the ground (`touchdownOnProfile`, B2).
- **Distance vs displacement, pole to lip** (25 m pole): 25.0 m down the inrun and 3.0 m up the ramp is 28.0 m skied, but the displacement is (26.6, −6.80) m: **27.5 m at 14.3° below horizontal**.
- **Velocity vs speed, foot to lip** (25 m pole): the speed falls only from 11.2 to 10.05 m/s, but the velocity turns from 18° down to 18° up: the vertical part changes by **6.56 m/s** and the whole velocity by **6.65 m/s**.
- **The run-out:** the design run stops in 12.0² ÷ (2 × 3.0) = **24.0 m**, in 4.0 s. The slower run (9.0 m/s) stops in 13.5 m, in 3.0 s; the ratio of the distances is (12.0/9.0)² ≈ 1.78.
- **The design speed** (F5): the 25 m pole's 10.05 m/s. (Tabletop 4's 3.0 m straight ramp and this design speed happen to match F8's reported proposal: 10.05 × 0.3 ≈ 3.0 m. The lab doesn't say so, because it would read as judging a jump against a design rule; see B8.)

**What's physically meaningful:** times, distances and speeds are positive; displacements, velocities and accelerations carry the sign of the stated positive direction. Lip speeds stay between 5 and 12 m/s (18–40 km/h), under F17's "up to 90 km per hour" for slopestyle tricks. The jump is under F2's ~12 m, and smaller than F16's 14 m black feature. The inrun's 2.5 m/s² is the brief's rounding of 2.47 m/s², what gravity and F15's snow friction give on 18° (A2). The ramp's 4.0 m/s² is more than gravity and that friction give on an 18° climb (3.59 m/s²); the extra stands, in the model, for drag and the curved transition (A4, and F6's much larger real losses).

**What the model leaves out** (said beside the jump): air drag, the skier's pop and body motion, the curved transition at the foot, snow that changes from run to run, and how hard the landing is (Unit 5).


## A6. Lessons: progressive teaching sequence

Every lesson ends with a written reflection, saved for the tutor and printed on the Line Sheet. In every lesson, **"In plain words"** (Explore) sits right after the objectives, **"Go deeper"** (Engineer) right after the worked example, and the **Engineer bench (optional)** after independent practice and before the completion badge (as in Frame by Frame's addendum 1).

### Lesson 1: Speed Trap (`phys1.kinematics`)

1. **Hook:** "Marlo hands over the test-day sheet. 'The trap at the lip says one number for every run. The poles say where each run started. Before we fly anyone: how fast is the skier really going at the lip, and what does the trap actually measure?'"
2. **Objectives:** `distance-displacement`, `average-velocity`, `instantaneous-velocity`, `acceleration`, `reference-frames`.
3. **Concepts and explanations:**
   - **Position, distance and displacement.**
     - *Simple:* position is where the skier is on your measuring line. Distance is how far they travelled. Displacement is the change in position, with a sign.
     - *Advanced:* Δs = s_final − s_start. Distance adds up every bit of travel, so it's never less than |Δs|. A hike up the inrun and a run back down is a long distance and no displacement.
     - *Common errors:* the distance for the displacement (`distance-for-displacement`) or the reverse (`displacement-for-distance`); the wrong sign (`sign-flip`).
   - **Speed and velocity; average and instantaneous.**
     - *Simple:* average velocity = displacement ÷ time; average speed = distance ÷ time. A speed trap divides its 1.00 m by the time between its gates: an average.
     - *Advanced:* the instantaneous velocity is the velocity at one moment. When the speed changes steadily, the average over an interval equals the speed exactly halfway through that interval's *time*. The ramp slows the skier across the trap, so the lip speed is a little less than the trap's average (A4; the research crew put its gates "at the last portion of the takeoff ramp", F10).
     - *Common errors:* giving the average when asked for an instant (`average-not-instant`); time ÷ distance (`inverted-rate`); speed for velocity (`speed-for-velocity`) or the reverse (`velocity-for-speed`).
   - **Acceleration.**
     - *Simple:* a = change in velocity ÷ time, in m/s².
     - *Advanced:* a = (v − v₀) ÷ t. Slowing while moving in the positive direction is a negative acceleration: the ramp's −4.0 m/s².
     - *Common errors:* dropping the sign (`sign-dropped`); multiplying (`multiplied`); dividing upside down (`inverted-rate`).
   - **Reference frames.**
     - *Simple:* before measuring, choose where zero is and which way is positive.
     - *Advanced:* the choice changes the signs, not the motion. Measure up the inrun from its foot and every downhill velocity is negative. Someone moving sees a different velocity: relative velocity = v_skier − v_watcher.
     - *Common errors:* keeping the old sign in a new frame (`sign-unchanged`); adding the watcher's velocity (`added-velocities`); giving the ground's view (`ground-frame`).
4. **Predict first:** "The trap's two gates sit on the last metre of the takeoff ramp, and the ramp slows the skier the whole way. Which is bigger: the trap's reading, or the speed at the lip itself?" (The trap's reading / The lip speed / The same.) It's revealed on the trap bench in words only: "the trap reads a little more than the lip speed, because the skier is still slowing as they cross it." No number.
5. **Worked example: the 20 m pole's trap reading.**
   - **Given:** the gates are 1.00 m apart; the 20 m pole run crosses them 0.1118 s apart; the ramp slows the skier at 4.0 m/s².
   - **Average velocity:** 1.00 m ÷ 0.1118 s ≈ 8.94 m/s, positive (the direction of travel).
   - **Instantaneous at the lip:** 8.94 m/s is the speed halfway through the 0.1118 s. The lip comes 0.0559 s later, and in that time the skier loses 4.0 × 0.0559 ≈ 0.22 m/s. So the lip speed is about 8.94 − 0.22 = 8.72 m/s.
   - **In context:** the trap isn't wrong; it answers a different question (the average over a metre), and the difference is small because the trap is short.
6. **Interactive activity: the trap bench.**
   - A side-on drawing of Tabletop 4's inrun, ramp and lip with the five start poles and the two gates. The student picks a pole and watches a dot run from it to the lip; the trap shows its time (to 0.0001 s).
   - **"Flip the frame":** switches between "positive in the direction of travel" and "positive uphill, zero at the foot", and every arrow and sign on the drawing flips while the motion stays the same.
   - **"Filmer's view":** on the run-out, a strip shows the skier as the filmer (steady 9.0 m/s) sees them: pulling ahead, then drifting back.
   - **Discovery:** the trap reports an average; and signs come from your choice of frame, not from the motion.
7. **Guided practice:** `t-trap`, `t-steady`, `t-lip`, `t-acc-inrun`, `t-acc-ramp`, `t-hike-dist`, `t-hike-disp`, `t-hike-speed`, `t-hike-vel`, `t-frame-pole`, `t-frame-vel`, `t-filmer`, `t-filmer-later`, `t-write` (A7).
8. **Knowledge check:** `kc-t-1`, `kc-t-2`, `kc-t-3`, `kc-t-4`.
9. **Independent practice:**
   - **"New trap reading"** (`p-t-trap`): gates 1.00 m apart, a time of 0.0800–0.2000 s (steps of 0.0025 s); the student finds the average velocity. 49 sheets.
   - **"New stop"** (`p-t-acc`): a skier on a flat run-out slows from 6–14 m/s (steps of 1) to rest in 2.0–5.0 s (steps of 0.5); the student finds the acceleration, with its sign. 63 sheets.
10. **Completion:** badge **Trap Reader**.

**In plain words (Explore):**
- Distance is how far you went; displacement is where you ended up compared with where you started, with a sign.
- Average velocity = displacement ÷ time. A speed trap gives an average.
- Instantaneous velocity is the speed and direction at one moment, like a speedometer.
- Acceleration = change in velocity ÷ time. Slowing down while moving forward is a negative acceleration.
- **Key words:** position, distance, displacement, speed, velocity, average, instantaneous, acceleration, reference frame, speed trap.

**Go deeper (Engineer):**
- **Every reading has a range.** A timer that shows 0.098 s could mean anything from 0.097 to 0.099 s, and the speed from 1.00 m ÷ t has a range too. A longer baseline makes the same timer error matter less: ski-jumping hills time the inrun over 8 m (K8).
- **Relative position.** In the filmer's frame the skier starts level, pulls ahead while faster than the filmer, stops pulling ahead when their speeds match, and drops back after. "Still to the filmer" and "level with the filmer" happen at different times.

**Engineer bench:** `e-t-res`, `e-t-fis`, `e-t-still`, `e-t-catch` (A7).

### Lesson 2: Lap Graphs (`phys1.motion-graphs`)

1. **Hook:** "Marlo pins three graphs of the 20 m pole run to the board: position, velocity and acceleration against time. 'A coach reads these at a glance. Where did the skier speed up, where did the ramp slow them, and how far did they go?'"
2. **Objectives:** `read-xt`, `read-vt`, `area-displacement`, `sketch-graphs`.
3. **Concepts and explanations:**
   - **Position–time graphs.**
     - *Simple:* the slope of an x–t graph is the velocity. Steeper means faster; a curve that gets steeper means speeding up.
     - *Advanced:* the slope of a chord between two points is the average velocity; the slope of the tangent at one point is the instantaneous velocity. The graph isn't a picture of the slope: the inrun is a straight 18° line, but its x–t graph curves.
     - *Common errors:* the tangent for a chord (`tangent-not-chord`) or the reverse (`chord-not-tangent`); position ÷ time from one point (`position-over-time`); reading the graph as a picture (`graph-as-picture`).
   - **Velocity–time graphs.**
     - *Simple:* read the velocity straight off the graph; the slope is the acceleration.
     - *Advanced:* a rising straight line is a constant positive acceleration (the inrun), a falling one a negative acceleration (the ramp, the run-out), a level line a steady speed.
     - *Common errors:* reading the time axis (`read-time-axis`); a height for a slope (`height-not-slope`); an area for a slope (`area-not-slope`).
   - **Area under a v–t graph.**
     - *Simple:* the area under a v–t graph is the distance travelled (the displacement, moving one way).
     - *Advanced:* split it into triangles, rectangles and trapezoids; a trapezoid is ½ × (top + bottom) × width.
     - *Common errors:* forgetting the half (`rectangle-not-triangle`); one piece only (`one-piece`); the whole rectangle under a sloping line (`whole-rectangle`); the slope for the area (`slope-not-area`).
   - **Matching graphs.**
     - *Simple:* the same motion has three graphs. A constant acceleration is a curve on x–t, a sloped line on v–t and a level line on a–t.
     - *Advanced:* move from one graph to the next by slope (x–t → v–t → a–t) or by area (a–t → v–t → x–t).
     - *Common errors:* choosing a graph of the wrong shape (`wrong-graph`); thinking slowing means zero acceleration (`slowing-is-zero`).
4. **Predict first:** "On v–t, the 20 m pole run's inrun is a line from 0 up to 10.0 m/s over 4.0 s. A slower run's run-out is a line from 9.0 m/s down to 0 over 3.0 s. Which covers more ground?" (The inrun / The run-out / The same.) It's revealed by shading the two triangles side by side on one grid, with no numbers: the inrun's triangle is bigger.
5. **Worked example: how far up the inrun is the 20 m pole?**
   - **Given:** the v–t graph rises in a straight line from 0 to 10.0 m/s over 0–4.0 s.
   - **Area (a triangle):** ½ × 4.0 s × 10.0 m/s = 20.0 m.
   - **Slope:** 10.0 ÷ 4.0 = 2.5 m/s², the inrun's acceleration.
   - **In context:** the graph alone gives the start pole's distance and the inrun's acceleration: 20 m and 2.5 m/s², just as the crew marked and modelled them.
6. **Interactive activity: the graph bench.**
   - The 20 m pole run's ground part (inrun and ramp) and the slower run's run-out, as x–t, v–t and a–t graphs stacked on one shared time axis, with grid lines to read from.
   - **A time cursor** moves across all three graphs together, and a dot on the drawing of Tabletop 4 shows where the skier is. The cursor shows the time only (the student reads values off the grid).
   - **"Tangent"** draws the x–t tangent at the cursor, and **"Chord"** the line between two marked times. Neither prints a slope.
   - **"Shade area"** fills the v–t area between two times and labels each piece's base and heights, not its area.
   - **Discovery:** the slope of one graph is the height of the next, and the area under v–t is the distance.
7. **Guided practice:** `g-xt-shape`, `g-xt-read`, `g-chord`, `g-tangent`, `g-vt-read`, `g-vt-slope`, `g-area-runout`, `g-area-part`, `g-area-start`, `g-at`, `g-sketch`, `g-write` (A7).
8. **Knowledge check:** `kc-g-1`, `kc-g-2`, `kc-g-3`.
9. **Independent practice:** **"New run-out graph"** (`p-g-area`): a skier rolls onto the flat at 6–14 m/s (steps of 1) and stops steadily in 2.0–5.0 s (steps of 0.5); the student finds the distance from the area. 63 sheets.
10. **Completion:** badge **Lap Reader**.

**In plain words (Explore):**
- On an x–t graph, steeper means faster.
- On a v–t graph, the height is the velocity, the slope is the acceleration, and the area is the distance.
- A level line on v–t means a steady speed.
- **Key words:** slope, tangent, chord, area under a graph, x–t, v–t, a–t, trapezoid.

**Go deeper (Engineer):**
- **Acceleration from positions alone.** Take three positions s₁, s₂, s₃ equally spaced by Δt. The change in the changes, (s₃ − 2s₂ + s₁) ÷ Δt², is the acceleration: the slope of the slope, from data.
- **The air has graphs too.** In the air, vₓ is a level line and v_y a straight line sloping down at 9.8 m/s² every second, through zero at the peak. The area under v_y–t is the change in height: positive on the way up, negative on the way down. Add them with their signs and you get where the skier lands, compared with the lip.

**Engineer bench:** `e-g-second-diff`, `e-g-vy-slope`, `e-g-up-area`, `e-g-down-area` (A7).

### Lesson 3: Inrun to Run-out (`phys1.accelerated-motion`)

1. **Hook:** "Marlo points up the inrun. 'If we moved the start 5 m higher, would the skier hit the lip 5 m/s faster? And once they land, how much run-out do they use?'"
2. **Objectives:** `kinematic-equations`, `stopping-distance`, `free-fall`, `multi-stage`.
3. **Concepts and explanations:**
   - **The four constant-acceleration equations.**
     - *Simple:* v = v₀ + at; Δx = v₀t + ½at²; v² = v₀² + 2aΔx; Δx = ½(v₀ + v)t.
     - *Advanced:* each leaves out one of Δx, v₀, v, a, t. List what you know and what you want, and use the equation that leaves out the one you neither know nor need. The inrun gives a distance and wants a speed, so v² = v₀² + 2aΔx.
     - *Common errors:* an equation with two unknowns (`wrong-equation`); forgetting the 2 (`forgot-2a`) or the square root (`no-sqrt`); the time for the distance (`time-for-distance`).
   - **Two stages.**
     - *Simple:* solve the inrun, then carry its final speed up the takeoff ramp as the starting speed.
     - *Advanced:* the stages share one value, the speed at the foot. On the ramp a = −4.0 m/s² over 3.0 m, so v² falls by 24 m²/s². In a jump line, "the terminal point for one jump (and the corresponding velocity there) would become the start point for the next jump" (F9): the same idea, over and over.
     - *Common errors:* stopping after one stage (`one-stage`); the wrong sign on the ramp (`sign-flip`); subtracting an acceleration from a speed (`v-minus-a`).
   - **Stopping distance.**
     - *Simple:* to stop from speed v at a steady deceleration a, the distance is d = v² ÷ (2a).
     - *Advanced:* it comes from v² = v₀² + 2aΔx with v = 0. Because v is squared, a run-out that stops a skier at one speed needs (v₂/v₁)² times the room at another.
     - *Common errors:* forgetting the 2 (`forgot-2a`); the time for the distance (`time-for-distance`); the distance in step with v (`linear-in-v`); subtracting for "how many times" (`difference-for-ratio`).
   - **Free fall.**
     - *Simple:* anything dropped speeds up downward at g = 9.8 m/s², with no air resistance in the model.
     - *Advanced:* from rest, a fall of h takes t = √(2h ÷ g) and ends at v = gt. In the air, the skier's up-and-down motion is exactly this (Lesson 5).
     - *Common errors:* leaving out the 2 (`no-two`) or the square root (`no-sqrt`); the average speed for the final speed (`average-speed`); g as a speed (`g-is-speed`); the speed for the distance (`velocity-for-distance`).
4. **Predict first:** "Move the start from the 20 m pole to the 25 m pole: 5 m higher. Will the skier reach the lip about 5 m/s faster, about 1 m/s faster, or no faster?" (About 5 m/s / About 1 m/s / No faster.) It's revealed on the inrun bench by the two runs' speed bars side by side, with no numbers.
5. **Worked examples:**
   - **Which pole gives 10.0 m/s at the foot?**
     - *Given:* from rest, a = 2.5 m/s², want v = 10.0 m/s at the foot; no time.
     - *Steps:* v² = 2aΔx, so Δx = 10.0² ÷ (2 × 2.5) = 100 ÷ 5.0 = 20.0 m: the 20 m pole.
     - *Then up the ramp:* v² = 10.0² − 2 × 4.0 × 3.0 = 76, so v ≈ 8.72 m/s at the lip, the same lip speed Lesson 1 got from the trap.
     - *In context:* two stages, one shared speed.
   - **The slower run's stop.**
     - *Given:* 9.0 m/s onto the flat, slowing at 3.0 m/s².
     - *Steps:* d = 9.0² ÷ (2 × 3.0) = 81 ÷ 6.0 = 13.5 m, in 9.0 ÷ 3.0 = 3.0 s: the same as Lesson 2's triangle.
     - *In context:* the equation and the graph agree.
6. **Interactive activity: the inrun bench and the equation picker.**
   - **Inrun bench:** a start slider (5–30 m) on the drawing; bars for the speed at the foot and at the lip, drawn to scale on a grid, with no numbers; a ghost of the previous run's bars to compare. A **run-out** view: an entry-speed slider (4–14 m/s) draws the stopping distance as a bar on a 5 m grid with a ghost bar for double the speed, no numbers.
   - **Equation picker:** the student ticks what they know and what they want; the picker shows which equation leaves out the rest.
   - **Drop:** a snowball falls from the deck's side, strobed every 0.1 s, with the gaps growing 1 : 3 : 5 : 7.
   - **Discovery:** speed grows with the square root of the inrun's length, stopping distance with the square of the speed, and the ramp always takes the same 24 m²/s² off v².
7. **Guided practice:** `c-choose`, `c-foot`, `c-foot-t`, `c-pole-for`, `c-lip`, `c-multi-t`, `c-stop`, `c-stop-t`, `c-ratio`, `c-why`, `c-fall-t`, `c-fall-v`, `c-write` (A7).
8. **Knowledge check:** `kc-c-1`, `kc-c-2`, `kc-c-3`.
9. **Independent practice:**
   - **"New stop"** (`p-c-stop`): an entry speed of 6–14 m/s (steps of 1) and a deceleration of 2.0–5.0 m/s² (steps of 0.5); the student finds the stopping distance. 63 sheets.
   - **"New start"** (`p-c-lip`): a start 8–30 m up the inrun (steps of 2 m; the 30 m pole is its top); the student carries the speed through both stages to the lip (stopping at the foot speed is the coded trap). 12 sheets.
10. **Completion:** badge **Two-Stage Solver**.

**In plain words (Explore):**
- With steady acceleration, four equations link distance, starting speed, final speed, acceleration and time. Pick the one that leaves out what you don't know.
- Solve a two-stage run one stage at a time, carrying the speed across.
- Stopping distance is v² ÷ 2a, so twice the speed needs four times the room.
- Dropped things speed up downward at 9.8 m/s² in the model.
- **Key words:** constant acceleration, kinematic equation, stage, stopping distance, free fall, g.

**Go deeper (Engineer):**
- **Work backwards.** To find the start that gives a lip speed v, run the stages in reverse: add the ramp's 24 to v² to get v² at the foot, then divide by 2 × 2.5.
- **Two roots, one answer.** Δx = v₀t + ½at² is a quadratic in t. On the ramp one root is the real time to the lip; the other would have the skier stop, slide back and pass the lip again, which the model doesn't cover. Keep the root that fits.
- **Where 2.5 m/s² comes from.** On a slope, gravity's pull along the snow minus snow friction gives a = g(sin θ − μ cos θ). With 18° and a friction coefficient of about 0.06 (F15), that's about 2.47 m/s², rounded to 2.5 (brief A2). Unit 3 explains why.
- **Same physics, much bigger.** Ski-jumping outruns are sized by a published rule: after the first second, an average deceleration of 4.8 m/s² down to 18 m/s, then 20 m for a side stop (K6). It's a two-stage stop.

**Engineer bench:** `e-c-pole-back`, `e-c-quad`, `e-c-mark`, `e-c-fis` (A7).

### Lesson 4: Arrows at the Lip (`phys1.vectors`)

1. **Hook:** "Marlo freezes the drawing at the lip. 'Between the foot and the lip the skier lost only about a metre per second. So their velocity barely changed, right?'"
2. **Objectives:** `scalars-vectors`, `components`, `add-vectors`, `resultant`.
3. **Concepts and explanations:**
   - **Scalars and vectors.**
     - *Simple:* a scalar is a size (distance, speed, time). A vector is a size and a direction (displacement, velocity, acceleration).
     - *Advanced:* a vector is drawn as an arrow; two vectors are equal only if both their sizes and their directions match.
     - *Common errors:* a scalar for a vector (`scalar-for-vector`) or the reverse (`vector-for-scalar`).
   - **Components.**
     - *Simple:* any arrow is "across" plus "up or down". For an arrow A at θ to the horizontal: across = A cos θ, up or down = A sin θ.
     - *Advanced:* a downward component is negative when up is positive. The inrun's 18° and the ramp's 18° give the same-sized components with opposite vertical signs.
     - *Common errors:* swapping sin and cos (`sin-cos-swap`); the whole for a part (`magnitude-for-component`); dropping the sign (`sign-dropped`).
   - **Adding and subtracting vectors.**
     - *Simple:* tip to tail; in numbers, add the across parts and the up parts separately.
     - *Advanced:* the size of a sum isn't the sum of the sizes unless they point the same way. A change in velocity is v_final − v_start, by components, and it can be large even when the speed hardly changes.
     - *Common errors:* subtracting where you should add (`subtracted`); adding where you should subtract (`added-velocities`); a change in speed for a change in velocity (`speed-not-velocity`).
   - **The resultant.**
     - *Simple:* size = √(across² + up²); direction: tan θ = up ÷ across, named from the horizontal ("14.3° below horizontal").
     - *Advanced:* displacement is the straight line from start to end, so it's never longer than the distance skied.
     - *Common errors:* adding the components (`added-components`); the angle from the vertical (`angle-from-vertical`); one leg's angle for the total (`one-piece`); the distance for the displacement (`distance-for-displacement`); the takeoff speed or angle at touchdown (`same-speed`, `same-angle`).
4. **Predict first:** "From the 25 m pole the skier skis 25.0 m down the inrun and 3.0 m up the ramp: 28.0 m in all. Is the straight line from the pole to the lip 28.0 m, shorter, or longer?" (28.0 m / Shorter / Longer.) It's revealed on the vector board by the two arrows and their sum, drawn to scale, with no number.
5. **Worked example: from the 20 m pole to the lip.**
   - **The inrun:** 20.0 m at 18° below horizontal: across 20.0 cos 18° ≈ 19.0 m, down 20.0 sin 18° ≈ 6.18 m, so (19.0, −6.18) m.
   - **The ramp:** 3.0 m at 18° above horizontal: (2.85, 0.927) m.
   - **Sum:** (21.9, −5.25) m.
   - **Resultant:** √(21.9² + 5.25²) ≈ 22.5 m, at tan⁻¹(5.25 ÷ 21.9) ≈ 13.5° below horizontal.
   - **In context:** the displacement (22.5 m) is shorter than the 23.0 m skied, because the path bends at the foot.
6. **Interactive activity: the vector board.**
   - Arrows for the inrun, the ramp, the velocity at the foot, the velocity at the lip and the touchdown velocity, drawn to scale on a grid, each with its across and up-down legs dashed. **No arrow prints its components or size**; the student reads the grid.
   - **"Tip to tail"** chains the inrun and the ramp and draws their sum. **"Change in velocity"** draws v_lip − v_foot.
   - **Discovery:** components turn arrows into ordinary arithmetic, and a turn is a change in velocity even when the speed hardly changes.
7. **Guided practice:** `v-scalar`, `v-in-x`, `v-in-y`, `v-sum-x`, `v-sum-y`, `v-sum-mag`, `v-sum-angle`, `v-dvy`, `v-touch`, `v-touch-angle`, `v-write` (A7).
8. **Knowledge check:** `kc-v-1`, `kc-v-2`, `kc-v-3`.
9. **Independent practice:** **"New arrow"** (`p-v-comp`): a speed of 5–14 m/s (steps of 1) at 15°, 18°, 20°, 25°, 27° or 30°; the student finds the across component. 60 sheets.
10. **Completion:** badge **Vector Builder**.

**In plain words (Explore):**
- A scalar is just a size. A vector is a size and a direction, drawn as an arrow.
- Any arrow splits into "across" and "up or down".
- Add arrows tip to tail, or add their across parts and their up parts.
- **Key words:** scalar, vector, magnitude, direction, component, resultant, change in velocity.

**Go deeper (Engineer):**
- **The whole change in velocity.** Subtract by components, then use Pythagoras. Between the foot and the lip it's about six times the change in speed.
- **Relative velocity in 2-D.** Subtract the watcher's velocity from the skier's, component by component. A camera drone flying level at the skier's vₓ sees no across motion at all.
- **Average acceleration is a vector.** a_avg = Δv ÷ Δt. Over any flight in the model, Δv points straight down.

**Engineer bench:** `e-v-dv`, `e-v-drone`, `e-v-avg-acc` (A7).

### Lesson 5: Landing Zones (`phys1.projectile-motion`)

1. **Hook:** "Marlo lines up the five start poles. 'The deck, the landing slope or the flat bottom: before anyone drops in, tell me where each one lands. And why does only one of them reach the slope?'"
2. **Objectives:** `components`, `independence`, `flight`, `predict-landing`, `launch-variables`.
3. **Concepts and explanations:**
   - **Independence.**
     - *Simple:* in the air, across and up-and-down happen separately. Across: a steady speed. Up and down: like the dropped snowball.
     - *Advanced:* in the model the only acceleration is g, straight down (A1), so nothing changes vₓ. One clock runs both motions. These are the designers' own drag-free equations (F3).
     - *Common errors:* thinking the across speed falls in the air (`motion-needs-force`) or grows (`gravity-across`); letting the across motion set the time (`horizontal-sets-time`); the distance in 1 s for 0.1 s (`per-second`).
   - **Components at takeoff.**
     - *Simple:* with no pop, the takeoff velocity points along the 18° ramp (F4, F12): vₓ = v cos 18°, v_y = v sin 18°.
     - *Advanced:* run it backwards: if the camera shows when the skier peaks, v_y = g × t_peak, and v = v_y ÷ sin 18°.
     - *Common errors:* `sin-cos-swap`, `magnitude-for-component`, `speed-not-component`.
   - **Flight.**
     - *Simple:* time to the peak v_y ÷ g; peak height v_y² ÷ 2g; back at lip height after 2v_y ÷ g.
     - *Advanced:* these are Lesson 3's equations applied to y, with a = −g.
     - *Common errors:* stopping at the peak (`half-flight`) or giving the whole flight for the time up (`full-flight`); dropping the 2 (`no-two`).
   - **Predicting the landing.**
     - *Simple:* first ask where the path comes back to lip height. Short of the 5.0 m knuckle: the deck, at that x. Past it: the skier keeps falling, onto the landing slope or, if they pass 11.87 m, the flat bottom.
     - *Advanced:* write y(t) for the skier and for the piece of ground, set them equal and solve the quadratic. On the slope both roots are positive; the earlier one lies over the deck, where there is no slope, so take the later one. On the slope, y = −tan 27° (x − 5.0); on the flat, y = −3.5 m. Landing position matters to designers ("landing just before the knuckle or deep into the landing area can result in unsafe impacts", F7); how hard a landing is, is Unit 5.
     - *Common errors:* assuming a level landing (`level-landing`); the knuckle for the touchdown (`knuckle-not-landing`); the flat for the slope (`flat-not-slope`); the slope's end for the touchdown (`slope-end`); the earlier root (`earlier-root`); a drop from rest (`no-launch`).
   - **Launch variables.**
     - *Simple:* more speed means more airtime and much more distance: at lip height the range goes with v².
     - *Advanced:* the slope only takes a narrow window of lip speeds, about 1 m/s wide (the Engineer bench finds its two edges). Just past the edge where the path reaches the knuckle, the landing jumps nearly 3 m down the slope, because the slope falls away faster than the path. With the angle fixed at 18° (A3), speed is the variable here, and it's physics, not a target (disclaimer 2).
     - *Common errors:* "double the speed, double the distance" (`range-linear-in-v`); thinking the window takes several poles (`window-wide`).
4. **Predict first:** "A run is just fast enough to clear the knuckle. Does it land just past the knuckle, or well down the landing slope?" (Just past it / Well down the slope / On the knuckle.) It's revealed on the zone bench by dragging the speed slider across the edge, with no numbers.
5. **Worked examples:**
   - **The 20 m pole: onto the deck.**
     - *Given:* lip speed 8.72 m/s at 18°; g = 9.8 m/s².
     - *Components:* vₓ = 8.72 cos 18° ≈ 8.29 m/s; v_y = 8.72 sin 18° ≈ 2.69 m/s.
     - *Up:* t_up = 2.69 ÷ 9.8 ≈ 0.275 s; peak = 2.69² ÷ 19.6 ≈ 0.370 m.
     - *Back at lip height* after 2 × 0.275 ≈ 0.550 s, at x = 8.29 × 0.550 ≈ 4.56 m.
     - *In context:* 4.56 m is short of the 5.0 m knuckle, so the run lands on the deck, 0.44 m before the knuckle.
   - **A run at 9.70 m/s: onto the slope.**
     - *Given:* lip speed 9.70 m/s (a start between two poles); vₓ = 9.70 cos 18° ≈ 9.23 m/s, v_y = 9.70 sin 18° ≈ 3.00 m/s.
     - *Lip height* comes back at x ≈ 9.23 × 2 × 3.00 ÷ 9.8 ≈ 5.6 m: past the knuckle, so it doesn't land on the deck.
     - *So the slope:* 3.00t − 4.9t² = −0.5095 × (9.23t − 5.0), that is 4.9t² − 7.70t + 2.55 = 0, whose later root is t ≈ 1.10 s; x ≈ 9.23 × 1.10 ≈ 10.1 m.
     - *In context:* this run lands on the landing slope, before its end at 11.87 m. (The quadratic's other root, about 0.47 s, is where the path crosses the slope's line extended back over the deck, before the knuckle, so it doesn't count.)
6. **Interactive activity: the zone bench.**
   - A lip-speed slider (5.0–12.0 m/s in steps of 0.5 m/s, with a typed box that snaps to the same steps, so the band's edges can't be read to better than 0.5 m/s) and the five pole presets (each sets its pole's exact lip speed, from Lesson 3), over a side-on drawing of Tabletop 4 with its deck, knuckle, landing slope and flat bottom.
   - It draws the drag-free path (from `touchdownOnProfile`), a strobe of dots every 0.10 s with their dashed projections on the x-axis (evenly spaced) and the y-axis, and the touchdown point, and **names the zone** (deck, landing slope or flat bottom). Along the slider, the speeds that reach the landing slope are shaded as a band, **without numbers at its edges**.
   - The readout shows the lip speed and the zone, nothing else: no airtime, peak, touchdown x, time or velocity.
   - **Discovery:** the evenly spaced x-projections show independence; dragging across the band shows how narrow the window is and how the landing jumps at the knuckle.
7. **Guided practice:** `z-indep`, `z-comp-x`, `z-comp-y`, `z-strobe`, `z-tup`, `z-peak`, `z-airtime`, `z-deck-x`, `z-clear`, `z-slope-t`, `z-slope-x`, `z-flat-t`, `z-flat-x`, `z-window`, `z-double`, `z-just`, `z-write` (A7).
8. **Knowledge check:** `kc-z-1`, `kc-z-2`, `kc-z-3`.
9. **Independent practice:**
   - **"New deck run"** (`p-z-deck`): a lip speed of 6.0–9.0 m/s (steps of 0.25), all short of the knuckle; the student finds where it lands on the deck. 13 sheets.
   - **"New peak"** (`p-z-peak`): a lip speed of 6.0–12.0 m/s (steps of 0.5); the student finds the peak above the lip. 13 sheets.
10. **Completion:** badge **Zone Finder**.

**In plain words (Explore):**
- In the air, across and up-and-down happen separately: steady across, and up-and-down like a dropped snowball.
- Up takes as long as down, to the same height.
- First find where the skier is back at lip height. Short of the knuckle: the deck. Past it: further down.
- **Key words:** projectile, takeoff, no pop, airtime, peak, knuckle, deck, landing slope, flat bottom, touchdown.

**Go deeper (Engineer):**
- **The window's edges.** The low edge is where the lip-height range equals the deck: v² sin 36° ÷ g = 5.0 m. The high edge is where the path passes through the bottom of the slope: put x = 11.87 m and y = −3.50 m into F3's y(x) and solve for v.
- **Run it backwards.** From a peak time on the 50 frames-per-second camera, v_y = g × t_peak, then v = v_y ÷ sin 18°.
- **When the model breaks.** Drag pushes against the velocity: it slows vₓ, lowers the peak and makes the way down steeper than the way up. Researchers ignore it "at about the 10 % level" for jumps under about 12 m (F2), but ski-jumping hills are designed with "air resistance and lift coefficients" (K5). The brief's drag-free check of a World Cup takeoff lands about 54 m down the hill (A9, the brief's arithmetic); that round's real jumps went 97.5–132.5 m (K9).
- This is physics, not advice on speed or on building jumps (disclaimer 2).

**Engineer bench:** `e-z-low`, `e-z-high`, `e-z-window-d`, `e-z-inv-vy`, `e-z-inv-v`, `e-z-model` (A7).

### The Engineer challenge: Test Run 7 (after Lesson 5, before the final; optional at every level)

1. **Hook:** "Marlo holds up a page with a coffee ring on it. 'Run 7. Nobody wrote down the start pole. We've got the trap time and the camera. Can you take it from the start to the stop?'"
2. **Given on screen** (all fictional): the trap reads **0.1050 s** over its 1.00 m; Tabletop 4's numbers (A5); after landing, the second timing pair reads **11.0 m/s** at the start of the run-out, and the run-out slows the skier at 3.0 m/s².
3. **Parts:** `ch-avg`, `ch-lip`, `ch-pole`, `ch-vx`, `ch-vy`, `ch-land-x`, `ch-touch`, `ch-stop`, then `ch-write`.
4. **Completion:** with all five Engineer benches, badge **Lead Line Analyst**.


## A7. Question bank (every question)

- **Number answers** are typed with their unit ("10.2 m/s", "−4.0 m/s²", "14.3°"). They're accepted within ±1% (at least ±0.01) in any unit of the right kind (the kit's `quantity.js`, unchanged). The prompt asks for three significant figures where the answer isn't exact.
- **Plain numbers** (`c-ratio`, `z-double`) have the same window.
- **Missing units** get "Add the unit (for example m/s)." and aren't counted as a try. **A unit of the wrong kind** is wrong, with code `wrong-unit`.
- **Signs:** where a prompt names a positive direction, the sign is part of the answer (the kit's checker answers a right-size, wrong-sign value with `sign`).
- **Rounded model values:** where a prompt shows a value from the model (the 15 m pole's 8.66 m/s, the design run's (9.56, 3.11) m/s), the key is computed from the value shown, and A10 checks it's within the window of the exact value. The "exact" column of A10.2 lists both.
- **No answer is shown before its question:** no bench or readout prints a number a question asks for (B3), and no worked example uses a guided item's numbers.
- **Levels:** Explore, Apply or Engineer, stored beginner, intermediate or advanced. Skills use the short ids of A2 (`components` is `phys1.vectors.components` in Lesson 4 and `phys1.projectile-motion.components` in Lesson 5).
- Every drawing, graph or table an item refers to is on screen with it.


### Lesson 1: Speed Trap

| ID | Skill | Level | Type | Prompt | Answer | Hints (1 → 3) | Solution | Traps (value → code → feedback) |
|---|---|---|---|---|---|---|---|---|
| `t-trap` | average-velocity | Explore | quantity | The 25 m pole run crosses the speed trap’s two gates, 1.00 m apart, 0.0976 s apart. Average velocity across the trap, positive in the direction of travel? | 10.2 m/s | 1. Average velocity = displacement ÷ time. 2. 1.00 m ÷ 0.0976 s. 3. In m/s, positive forward. | 1.00 m ÷ 0.0976 s ≈ 10.2 m/s. | 0.0976 → `inverted-rate` → "That’s seconds per metre. Divide the distance by the time." |
| `t-steady` | average-velocity | Explore | quantity | A design paper reports a proposal (F8): the straight part of a takeoff should be at least the design speed times about 0.3 s. The paper’s own worked example has a design speed of 10.2 m/s (F6). How far does something moving at a steady 10.2 m/s go in 0.30 s? | 3.06 m | 1. Steady speed: distance = speed × time. 2. 10.2 × 0.30. 3. In metres. | 10.2 m/s × 0.30 s = 3.06 m. (A distance = speed × time example, not a design rule for any jump.) | 34.0 → `divided` → "Distance = speed × time: multiply." |
| `t-lip` | instantaneous-velocity | Apply | quantity | The ramp slows the skier steadily, at 4.0 m/s², all the way across the trap. With a steady slowdown, the trap’s average (from 0.0976 s) is the skier’s speed exactly halfway through those 0.0976 s, and the skier reaches the lip 0.0488 s after that halfway moment. Speed at the lip? | 10.1 m/s | 1. Start from the trap’s average speed. 2. In 0.0488 s at 4.0 m/s², the speed drops by 4.0 × 0.0488. 3. 10.2 − 4.0 × 0.0488. | 10.2 − 4.0 × 0.0488 ≈ 10.1 m/s: a little less than the trap’s average. | 10.2 → `average-not-instant` → "That’s the trap’s average. The skier keeps slowing for another 0.0488 s." · 10.4 → `sign-flip` → "The skier is slowing down: subtract." |
| `t-acc-inrun` | acceleration | Explore | quantity | From rest at the 20 m pole, the skier reaches the foot of the takeoff ramp at 10.0 m/s, 4.0 s later. Acceleration on the inrun, positive in the direction of travel? | 2.50 m/s² | 1. a = change in velocity ÷ time. 2. (10.0 − 0) ÷ 4.0. 3. In m/s². | (10.0 − 0) m/s ÷ 4.0 s = 2.5 m/s². | 40.0 → `multiplied` → "Divide the change in velocity by the time." · 0.400 → `inverted-rate` → "That’s time ÷ velocity. Put the change in velocity on top." |
| `t-acc-ramp` | acceleration | Apply | quantity | Up the takeoff ramp, that skier slows from 10.0 m/s at the foot to 8.72 m/s at the lip in 0.321 s. Acceleration, positive in the direction of travel? | −3.99 m/s² | 1. a = (v − v₀) ÷ t. 2. (8.72 − 10.0) ÷ 0.321. 3. Slowing down while moving forward: the sign is negative. | (8.72 − 10.0) ÷ 0.321 ≈ −3.99 m/s²: the ramp’s modelled −4.0 m/s², to rounding. | 3.99 → `sign-dropped` → "The skier is slowing while moving forward: the acceleration is negative." · −0.411 → `multiplied` → "Divide the change in velocity by the time." |
| `t-hike-dist` | distance-displacement | Explore | quantity | Before the run, the test skier hikes 20.0 m up the edge of the inrun, from its foot to the 20 m pole, then skis 20.0 m back down to the foot. Distance travelled? | 40.0 m | 1. Distance counts every metre, whichever way. 2. Up, then down. 3. 20.0 + 20.0. | 20.0 m up + 20.0 m down = 40.0 m. | 0.00 → `displacement-for-distance` → "That’s the displacement. Distance adds up every metre travelled." |
| `t-hike-disp` | distance-displacement | Explore | quantity | And the skier’s displacement, from the foot at the start of the hike to the foot at the end of the run? | 0.00 m | 1. Displacement = final position − starting position. 2. Where did they start? Where did they finish? 3. The same place. | They end where they started: displacement 0 m. | 40.0 → `distance-for-displacement` → "That’s the distance. Displacement is where you ended up minus where you started." |
| `t-hike-speed` | average-velocity | Apply | quantity | The hike took 56.0 s and the run down 4.0 s. Average speed for the whole trip? | 0.667 m/s | 1. Average speed = distance ÷ time. 2. Total time: 56.0 + 4.0 s. 3. 40.0 ÷ 60.0. | 40.0 m ÷ 60.0 s ≈ 0.667 m/s. | 0.00 → `velocity-for-speed` → "That’s the average velocity. Average speed = distance ÷ time." · 5.00 → `one-piece` → "That’s the run down alone. Use the whole trip: 40.0 m in 60.0 s." |
| `t-hike-vel` | average-velocity | Apply | quantity | Average velocity for the whole trip? | 0.00 m/s | 1. Average velocity = displacement ÷ time. 2. The displacement is 0. 3. 0 ÷ 60.0. | 0 m ÷ 60.0 s = 0 m/s. | 0.667 → `speed-for-velocity` → "That’s the average speed. Average velocity = displacement ÷ time." |
| `t-frame-pole` | reference-frames | Apply | quantity | Marlo measures positions up the inrun from its foot, positive uphill. The 25 m pole is at +25.0 m and the foot at 0. The skier’s displacement from the pole to the foot? | −25.0 m | 1. Displacement = final − start. 2. 0 − (+25.0). 3. Mind the sign. | 0 − 25.0 = −25.0 m: downhill, in a frame where uphill is positive. | 25.0 → `sign-flip` → "In Marlo’s frame uphill is positive, and the skier moves downhill." |
| `t-frame-vel` | reference-frames | Apply | quantity | In the same uphill-positive frame, the skier reaches the foot at a speed of 11.2 m/s. Their velocity there? | −11.2 m/s | 1. Velocity is speed with a sign. 2. Which way is the skier going? 3. Downhill is negative here. | −11.2 m/s: the same motion, described in a frame with uphill positive. | 11.2 → `sign-unchanged` → "The speed is the same, but this frame calls downhill negative." |
| `t-filmer` | reference-frames | Engineer | quantity | On the run-out, the crew’s filmer skis alongside at a steady 9.0 m/s, the same way as the skier. The skier passes them at 12.0 m/s. The skier’s velocity as the filmer sees it, positive forward? | 3.00 m/s | 1. Relative velocity = the skier’s − the filmer’s. 2. 12.0 − 9.0. 3. Positive means the skier pulls ahead. | 12.0 − 9.0 = +3.0 m/s: the skier pulls ahead of the filmer. | 21.0 → `added-velocities` → "Subtract the filmer’s velocity: 12.0 − 9.0." · 12.0 → `ground-frame` → "That’s the velocity the crew on the snow sees." |
| `t-filmer-later` | reference-frames | Apply | choice | A few moments later the skier, still slowing, is at 7.5 m/s. The filmer still skis at 9.0 m/s. On the filmer’s camera, the skier… Options: drifts backward at 1.5 m/s; moves forward at 7.5 m/s; moves forward at 1.5 m/s; stays still. | drifts backward at 1.5 m/s | 1. Relative velocity = skier − filmer. 2. 7.5 − 9.0. 3. A negative answer means backward. | 7.5 − 9.0 = −1.5 m/s: the filmer pulls ahead, so the skier drifts back in the shot. | moves forward at 7.5 m/s → `ground-frame` · moves forward at 1.5 m/s → `sign-flip` · stays still → `added-velocities` |
| `t-write` | instantaneous-velocity | Apply | written | Marlo asks: “The trap says one number and you say the lip speed is a bit lower. Who’s right?” Explain the difference between the trap’s reading and the speed at the lip. Then reflect: where else have you seen an average speed and a speed at one moment disagree? | — (rubric: the trap measures an average over 1 m; the skier slows across it; the lip speed is the speed at one instant, a little lower; both are right answers to different questions) | — | A model answer is shown after submitting. | — |
| `kc-t-1` | average-velocity | Explore | quantity | The 15 m pole run crosses the same two gates 0.1349 s apart. Average velocity across the trap? | 7.41 m/s | 1. Displacement ÷ time. 2. 1.00 ÷ 0.1349. 3. m/s. | 1.00 ÷ 0.1349 ≈ 7.41 m/s. | 0.135 → `inverted-rate` → "Divide the distance by the time." |
| `kc-t-2` | distance-displacement | Explore | choice | A skier skates 8 m forward along the flat, then 3 m back. Which is true? Options: distance 11 m, displacement +5 m; distance 5 m, displacement +11 m; distance 11 m, displacement +11 m; distance 5 m, displacement +5 m. | distance 11 m, displacement +5 m | 1. Distance adds every metre. 2. Displacement is end − start. 3. 8 + 3 and 8 − 3. | Distance 8 + 3 = 11 m; displacement 8 − 3 = +5 m. | distance 5 m, displacement +11 m → `distance-for-displacement` · distance 11 m, displacement +11 m → `distance-for-displacement` · distance 5 m, displacement +5 m → `displacement-for-distance` |
| `kc-t-3` | acceleration | Apply | quantity | On a flat run-out, a skier slows from 8.0 m/s to 2.0 m/s in 2.0 s. Acceleration, positive forward? | −3.00 m/s² | 1. (v − v₀) ÷ t. 2. (2.0 − 8.0) ÷ 2.0. 3. Negative. | (2.0 − 8.0) ÷ 2.0 = −3.0 m/s². | 3.00 → `sign-dropped` → "Slowing while moving forward: negative." |
| `kc-t-4` | instantaneous-velocity | Apply | choice | On a different jump, a skier is still speeding up as they cross a two-gate trap. Compared with the trap’s average, the speed at the second gate is… Options: higher; lower; the same; impossible to compare. | higher | 1. Which way is the speed changing? 2. The average sits between the speed at the first gate and the second. 3. Speeding up: the end is the fastest. | Higher: the skier is speeding up, so the last instant is faster than the average. | lower → `average-not-instant` · the same → `average-not-instant` · impossible to compare → `average-not-instant` |

### Lesson 2: Lap Graphs

| ID | Skill | Level | Type | Prompt | Answer | Hints (1 → 3) | Solution | Traps (value → code → feedback) |
|---|---|---|---|---|---|---|---|---|
| `g-xt-shape` | read-xt | Explore | choice | The x–t graph of the 20 m pole run’s inrun is a curve that gets steeper and steeper. What does that tell you? Options: the skier is speeding up; the skier is moving at a steady speed; the skier is slowing down; the inrun gets steeper. | the skier is speeding up | 1. Slope of x–t = velocity. 2. Steeper means a bigger slope. 3. The velocity is growing. | The slope is the velocity, and it grows: the skier is speeding up. (The inrun itself is a straight 18° slope; the graph isn’t a picture of it.) | the skier is moving at a steady speed → `wrong-graph` · the skier is slowing down → `wrong-graph` · the inrun gets steeper → `graph-as-picture` |
| `g-xt-read` | read-xt | Explore | quantity | Read the inrun’s x–t graph (positions along the snow, measured from the pole). Where is the skier at t = 3.0 s? | 11.3 m | 1. Go up from 3.0 s to the curve. 2. Then across to the x-axis. 3. Check: x = ½at² = ½ × 2.5 × 3.0². | ½ × 2.5 × 3.0² = 11.25 m from the pole. | 22.5 → `no-half` → "Read the graph: ½ × 2.5 × 3.0² if you check it by the formula." · 7.50 → `velocity-for-position` → "That’s the velocity at 3.0 s. Read the position." |
| `g-chord` | read-xt | Apply | quantity | Slope of the chord on that x–t graph from t = 0 to t = 3.0 s? | 3.75 m/s | 1. A chord joins two points. 2. Rise ÷ run: (11.25 − 0) ÷ (3.0 − 0). 3. That’s the average velocity. | 11.25 m ÷ 3.0 s = 3.75 m/s, the average velocity over the first 3.0 s. | 7.50 → `tangent-not-chord` → "That’s the tangent’s slope at 3.0 s. The chord joins the two points." |
| `g-tangent` | read-xt | Apply | quantity | The tangent drawn at t = 3.0 s passes through (2.0 s, 3.75 m) and (4.0 s, 18.75 m). Velocity at 3.0 s? | 7.50 m/s | 1. Velocity at an instant = the tangent’s slope. 2. Rise: 18.75 − 3.75. Run: 4.0 − 2.0. 3. 15.0 ÷ 2.0. | (18.75 − 3.75) ÷ (4.0 − 2.0) = 7.5 m/s. | 3.75 → `chord-not-tangent` → "That’s the chord from 0. Use the tangent’s two points." · 4.69 → `position-over-time` → "That’s one point’s x ÷ t. Use rise ÷ run between the two points." |
| `g-vt-read` | read-vt | Explore | quantity | On the inrun’s v–t graph, what is the skier’s speed at t = 1.6 s? | 4.00 m/s | 1. Go up from 1.6 s to the line. 2. Then across to the v-axis. 3. Check: v = 2.5 × 1.6. | 2.5 × 1.6 = 4.0 m/s. | 1.60 → `read-time-axis` → "That’s the time. Read the velocity axis." |
| `g-vt-slope` | read-vt | Apply | quantity | A slower test run’s v–t graph on the run-out falls in a straight line from 9.0 m/s to 0 in 3.0 s. The skier’s acceleration, positive forward? | −3.00 m/s² | 1. Acceleration = slope of v–t. 2. (0 − 9.0) ÷ 3.0. 3. Negative. | (0 − 9.0) ÷ 3.0 = −3.0 m/s². | 3.00 → `sign-dropped` → "The line slopes down: the slope is negative." · 13.5 → `area-not-slope` → "That’s the area. The slope is rise ÷ run." |
| `g-area-runout` | area-displacement | Apply | quantity | How far did that slower run travel on the run-out before it stopped? Use the area under its v–t line. | 13.5 m | 1. The area is a triangle. 2. ½ × base × height. 3. ½ × 3.0 × 9.0. | ½ × 3.0 s × 9.0 m/s = 13.5 m. | 27.0 → `rectangle-not-triangle` → "The area is a triangle: half of base × height." · −3.00 → `slope-not-area` → "That’s the slope. The distance is the area." |
| `g-area-part` | area-displacement | Apply | quantity | How far did the slower run travel in the first 1.0 s of its run-out, while its speed fell from 9.0 m/s to 6.0 m/s? | 7.50 m | 1. The area is a trapezoid: a rectangle with a triangle on top. 2. ½ × (9.0 + 6.0) × 1.0. 3. In metres. | ½ × (9.0 + 6.0) × 1.0 = 7.5 m. | 6.00 → `one-piece` → "Add the triangle on top of the rectangle." · 9.00 → `whole-rectangle` → "The line slopes down: use the average height, (9.0 + 6.0) ÷ 2." |
| `g-area-start` | area-displacement | Apply | quantity | A test run from a start nobody wrote down: its v–t graph rises in a straight line from 0 to 9.5 m/s in 3.8 s, reaching the foot of the takeoff ramp. How far up the inrun did it start? | 18.1 m | 1. Distance = area under v–t. 2. A triangle. 3. ½ × 3.8 × 9.5. | ½ × 3.8 s × 9.5 m/s = 18.05 m: between the 15 m and 20 m poles. | 36.1 → `rectangle-not-triangle` → "The area is a triangle: ½ × base × height." · 2.50 → `slope-not-area` → "That’s the slope (the acceleration). The distance is the area." |
| `g-at` | sketch-graphs | Apply | choice | Which a–t graph matches the 20 m pole run from the pole to the lip? Options: a level line at +2.5 m/s², then a level line at −4.0 m/s²; a line rising from 0 to 10.0, then falling a little; a level line at +2.5 m/s², then a level line at 0; a curve that gets steeper. | a level line at +2.5 m/s², then a level line at −4.0 m/s² | 1. a–t shows the acceleration at each moment. 2. Each stretch has one constant acceleration. 3. Inrun +2.5; ramp −4.0. | Two level lines: +2.5 m/s² on the inrun, −4.0 m/s² on the ramp. The rising-then-falling line is the v–t graph. | a line rising from 0 to 10.0, then falling a little → `wrong-graph` · a level line at +2.5 m/s², then a level line at 0 → `slowing-is-zero` · a curve that gets steeper → `wrong-graph` |
| `g-sketch` | sketch-graphs | Engineer | choice | Which x–t graph matches the run-out, from the moment the skier rolls onto the flat until they stop? Options: a curve rising less and less steeply, ending level; a straight rising line; a curve rising more and more steeply; a straight line sloping down to zero. | a curve rising less and less steeply, ending level | 1. Slope of x–t = velocity. 2. The velocity falls to zero. 3. So the slope shrinks to zero, but x still grows. | Position keeps growing, but more slowly, and the curve goes level when the skier stops. | a straight rising line → `wrong-graph` · a curve rising more and more steeply → `wrong-graph` · a straight line sloping down to zero → `graph-as-picture` |
| `g-write` | sketch-graphs | Apply | written | Marlo asks: “Tell me the lap’s story from the v–t graph alone.” Describe each stretch (inrun, ramp, run-out) by its slope and its area. Then reflect: which graph would you rather read as a coach, x–t or v–t, and why? | — (rubric: inrun: rising line (speeding up), area = inrun length; ramp: falling line (slowing), small area = ramp length; run-out: falling line to zero, area = stopping distance; slope = acceleration, area = distance) | — | A model answer is shown after submitting. | — |
| `kc-g-1` | read-vt | Explore | quantity | A v–t line rises from 2.0 m/s to 9.0 m/s in 2.0 s. Acceleration? | 3.50 m/s² | 1. Slope = rise ÷ run. 2. (9.0 − 2.0) ÷ 2.0. 3. m/s². | 7.0 ÷ 2.0 = 3.5 m/s². | 4.50 → `height-not-slope` → "That’s a height ÷ time. Use the change: (9.0 − 2.0) ÷ 2.0." · 11.0 → `area-not-slope` → "That’s the area. The slope is rise ÷ run." |
| `kc-g-2` | area-displacement | Apply | quantity | A v–t line falls from 6.0 m/s to 0 in 4.0 s. Distance travelled? | 12.0 m | 1. Area = displacement. 2. A triangle. 3. ½ × 4.0 × 6.0. | ½ × 4.0 × 6.0 = 12 m. | 24.0 → `rectangle-not-triangle` → "Half of base × height." |
| `kc-g-3` | sketch-graphs | Explore | choice | A level line on a v–t graph means… Options: a steady speed; standing still; speeding up; a flat piece of snow. | a steady speed | 1. Read the height: the velocity. 2. Level: the velocity isn’t changing. 3. Zero slope: zero acceleration. | A steady speed (it’s only standing still if the line is at 0). | standing still → `graph-as-picture` · speeding up → `wrong-graph` · a flat piece of snow → `graph-as-picture` |

### Lesson 3: Inrun to Run-out

| ID | Skill | Level | Type | Prompt | Answer | Hints (1 → 3) | Solution | Traps (value → code → feedback) |
|---|---|---|---|---|---|---|---|---|
| `c-choose` | kinematic-equations | Explore | choice | On the inrun you know v₀ = 0, a = 2.5 m/s² and the distance. You want the speed at the foot. No time is given. Which equation? Options: v² = v₀² + 2aΔx; v = v₀ + at; Δx = v₀t + ½at²; Δx = ½(v₀ + v)t. | v² = v₀² + 2aΔx | 1. List what you know and what you want. 2. Which quantity is neither known nor wanted? 3. Pick the equation without t. | v² = v₀² + 2aΔx: it leaves out t, which you neither know nor need. | v = v₀ + at → `wrong-equation` · Δx = v₀t + ½at² → `wrong-equation` · Δx = ½(v₀ + v)t → `wrong-equation` |
| `c-foot` | kinematic-equations | Explore | quantity | From rest at the 15 m pole, the skier speeds up at 2.5 m/s² for 15.0 m. Speed at the foot of the takeoff ramp? | 8.66 m/s | 1. v² = v₀² + 2aΔx. 2. v² = 0 + 2 × 2.5 × 15.0 = 75. 3. √75. | v = √(2 × 2.5 × 15.0) = √75 ≈ 8.66 m/s. | 75.0 → `no-sqrt` → "That’s v². Take the square root." · 6.12 → `forgot-2a` → "v² = 2aΔx: don’t forget the 2." · 37.5 → `no-sqrt` → "That’s aΔx. v² = 2aΔx, then the square root." |
| `c-foot-t` | kinematic-equations | Apply | quantity | How long did that take, from the pole to the foot (8.66 m/s at 2.5 m/s²)? | 3.46 s | 1. v = v₀ + at. 2. t = (8.66 − 0) ÷ 2.5. 3. In seconds. | 8.66 ÷ 2.5 ≈ 3.46 s. | 6.00 → `wrong-equation` → "15.0 ÷ 2.5 divides a distance by an acceleration: that isn’t a time. Use v = v₀ + at." · 21.6 → `multiplied` → "t = v ÷ a." |
| `c-pole-for` | kinematic-equations | Apply | quantity | Which inrun length, from rest at 2.5 m/s², gives 9.0 m/s at the foot? | 16.2 m | 1. v² = 2aΔx, so Δx = v² ÷ 2a. 2. 9.0² = 81. 3. 81 ÷ 5.0. | 9.0² ÷ (2 × 2.5) = 81 ÷ 5.0 = 16.2 m up the inrun. | 32.4 → `forgot-2a` → "Δx = v² ÷ 2a: divide by 2 × 2.5." · 3.60 → `time-for-distance` → "That’s the time, v ÷ a." |
| `c-lip` | multi-stage | Apply | quantity | The 15 m pole run reaches the foot at 8.66 m/s, then climbs the 3.0 m takeoff ramp slowing at 4.0 m/s². Speed at the lip? | 7.14 m/s | 1. Stage 2 starts with stage 1’s final speed. 2. v² = v₀² + 2aΔx with a = −4.0, Δx = 3.0. 3. v² = 8.66² − 24. | v² = 8.66² − 2 × 4.0 × 3.0 ≈ 51.0, so v ≈ 7.14 m/s. | 8.66 → `one-stage` → "That’s the speed at the foot. Carry it up the ramp." · 9.95 → `sign-flip` → "The ramp slows the skier: a = −4.0 m/s²." · 4.66 → `v-minus-a` → "Speed and acceleration can’t be subtracted. Use v² = v₀² + 2aΔx." |
| `c-multi-t` | multi-stage | Engineer | quantity | Total time from the 15 m pole to the lip? (Foot: 8.66 m/s; lip: 7.14 m/s.) | 3.84 s | 1. Two stages, two times. 2. Inrun: 8.66 ÷ 2.5. Ramp: (8.66 − 7.14) ÷ 4.0. 3. Add them. | 3.46 + 0.380 ≈ 3.84 s. | 3.46 → `one-stage` → "Add the time on the ramp." · 0.380 → `one-stage` → "Add the time on the inrun." |
| `c-stop` | stopping-distance | Explore | quantity | The design run (the 25 m pole) rolls onto the flat run-out at 12.0 m/s and slows steadily at 3.0 m/s² (modelled). Stopping distance? | 24.0 m | 1. v² = v₀² + 2aΔx, with v = 0. 2. Δx = v₀² ÷ 2a. 3. 144 ÷ 6.0. | 12.0² ÷ (2 × 3.0) = 144 ÷ 6.0 = 24.0 m. | 48.0 → `forgot-2a` → "d = v² ÷ 2a: divide by 2 × 3.0." · 4.00 → `time-for-distance` → "That’s the time to stop, v ÷ a." |
| `c-stop-t` | kinematic-equations | Explore | quantity | How long does that stop take? | 4.00 s | 1. v = v₀ + at, with v = 0. 2. t = 12.0 ÷ 3.0. 3. In seconds. | 12.0 ÷ 3.0 = 4.0 s. | 36.0 → `multiplied` → "t = v ÷ a." · 0.250 → `inverted-rate` → "That’s a ÷ v." |
| `c-ratio` | stopping-distance | Apply | number | The slower run reached the run-out at 9.0 m/s and stopped in 13.5 m (Lesson 2). The design run reaches it at 12.0 m/s with the same slowdown. How many times as far does it need? (A plain number.) | 1.78 | 1. d ∝ v². 2. Speed ratio 12.0 ÷ 9.0. 3. Square it. | (12.0 ÷ 9.0)² = 16/9 ≈ 1.78: 13.5 × 1.78 = 24.0 m. | 1.33 → `linear-in-v` → "Stopping distance grows with v², not v." · 10.5 → `difference-for-ratio` → "“How many times” divides." |
| `c-why` | stopping-distance | Apply | choice | Why does the stopping distance grow faster than the speed? Options: a faster skier needs more time to stop and covers more ground each second; a faster skier has a smaller deceleration; the run-out is steeper at speed; it doesn’t: double the speed, double the distance. | a faster skier needs more time to stop and covers more ground each second | 1. Time to stop = v ÷ a. 2. Average speed while stopping = v ÷ 2. 3. Distance = (v ÷ 2) × (v ÷ a). | Twice the speed takes twice as long to stop, at twice the average speed: four times the distance. | a faster skier has a smaller deceleration → `decel-changes` · the run-out is steeper at speed → `decel-changes` · it doesn’t: double the speed, double the distance → `linear-in-v` |
| `c-fall-t` | free-fall | Explore | quantity | Marlo drops a snowball from the side of Tabletop 4’s deck, 3.5 m above the run-out snow. Ignoring air, how long does it fall? | 0.845 s | 1. From rest: h = ½gt². 2. t = √(2h ÷ g). 3. √(7.0 ÷ 9.8). | √(2 × 3.5 ÷ 9.8) ≈ 0.845 s. | 0.598 → `no-two` → "t = √(2h ÷ g)." · 0.357 → `no-sqrt` → "Take the square root." |
| `c-fall-v` | free-fall | Apply | quantity | How fast is it falling when it reaches the snow (0.845 s later)? | 8.28 m/s | 1. v = v₀ + gt, from rest. 2. 9.8 × 0.845. 3. Or √(2gh). | 9.8 × 0.845 ≈ 8.28 m/s. | 4.14 → `average-speed` → "That’s the average speed of the fall. The final speed is g × t." · 34.3 → `no-sqrt` → "v = √(2gh), or g × t." · 9.80 → `g-is-speed` → "g is an acceleration. Multiply by the time." |
| `c-write` | multi-stage | Apply | written | Marlo asks: “If we moved the start 5 m higher, would the skier reach the lip 5 m/s faster?” Use the two stages (inrun, ramp) to explain why not. Then reflect: which stage was easiest to get wrong, and why? | — (rubric: speed depends on √(distance), not distance; v² grows by 2a × 5 = 25 m²/s² on the inrun; the ramp then takes 24 m²/s² off v²; e.g. 20 m → 8.72 m/s, 25 m → 10.05 m/s: about 1.3 m/s more) | — | A model answer is shown after submitting. | — |
| `kc-c-1` | stopping-distance | Explore | quantity | A skier at 10.0 m/s slows steadily at 2.0 m/s². Stopping distance? | 25.0 m | 1. d = v² ÷ 2a. 2. 100 ÷ 4.0. 3. m. | 100 ÷ 4.0 = 25 m. | 50.0 → `forgot-2a` → "Divide by 2a." · 5.00 → `time-for-distance` → "That’s the time." |
| `kc-c-2` | free-fall | Apply | quantity | A dropped glove falls for 0.60 s. How far? | 1.76 m | 1. h = ½gt². 2. ½ × 9.8 × 0.60². 3. m. | ½ × 9.8 × 0.36 ≈ 1.76 m. | 3.53 → `no-half` → "h = ½gt²." · 5.88 → `velocity-for-distance` → "That’s its speed, g × t." |
| `kc-c-3` | multi-stage | Apply | choice | In a two-stage problem, what links the stages? Options: the speed at the end of stage 1 is the starting speed of stage 2; both stages have the same acceleration; both stages take the same time; the distances are equal. | the speed at the end of stage 1 is the starting speed of stage 2 | 1. Where do the stages meet? 2. What does the skier carry across? 3. Their speed. | The speed where they meet: stage 1’s final speed is stage 2’s v₀. | both stages have the same acceleration → `one-stage` · both stages take the same time → `one-stage` · the distances are equal → `one-stage` |

### Lesson 4: Arrows at the Lip

| ID | Skill | Level | Type | Prompt | Answer | Hints (1 → 3) | Solution | Traps (value → code → feedback) |
|---|---|---|---|---|---|---|---|---|
| `v-scalar` | scalars-vectors | Explore | tick all | Tick every vector. Options: the displacement from the 25 m pole to the lip; the skier’s velocity at the lip; the acceleration on the run-out; the trap time, 0.0976 s; the 28.0 m skied along the snow; a speed of 12.0 m/s. | the displacement from the 25 m pole to the lip; the skier’s velocity at the lip; the acceleration on the run-out | 1. Does it have a direction? 2. Time, distance and speed are sizes only. 3. Three are vectors. | Displacement, velocity and acceleration have directions. Time, distance and speed don’t. | the trap time, 0.0976 s → `scalar-for-vector` · the 28.0 m skied along the snow → `scalar-for-vector` · a speed of 12.0 m/s → `scalar-for-vector` |
| `v-in-x` | components | Explore | quantity | The inrun from the 25 m pole is 25.0 m along the snow, 18° below horizontal. Its across component? | 23.8 m | 1. Across is next to the 18° angle. 2. cos goes with the side next to the angle. 3. 25.0 cos 18°. | 25.0 cos 18° ≈ 23.8 m. | 7.73 → `sin-cos-swap` → "That’s the up-down part. Across goes with cos." · 25.0 → `magnitude-for-component` → "That’s the whole arrow." |
| `v-in-y` | components | Apply | quantity | Its vertical component, positive up? | −7.73 m | 1. Opposite the angle: sin. 2. 25.0 sin 18°. 3. Down is negative. | −25.0 sin 18° ≈ −7.73 m. | 7.73 → `sign-dropped` → "The inrun goes down: negative when up is positive." · −23.8 → `sin-cos-swap` → "Up-down goes with sin." |
| `v-sum-x` | add-vectors | Apply | quantity | Add the inrun (23.8, -7.73) m and the ramp (2.85, 0.927) m. Across component of the displacement from the pole to the lip? | 26.7 m | 1. Tip to tail: add the components. 2. 23.8 + 2.85. 3. m. | 23.8 + 2.85 = 26.7 m. | 20.9 → `subtracted` → "Both go forward: add the across parts." |
| `v-sum-y` | add-vectors | Apply | quantity | And its vertical component, positive up? | −6.80 m | 1. Add the up parts, with signs. 2. -7.73 + 0.927. 3. Negative: the lip is below the pole. | -7.73 + 0.927 = −6.80 m. | −8.66 → `sign-dropped` → "The ramp’s part is up (+0.927): add it." · 8.66 → `sign-flip` → "The inrun’s part is down: negative." |
| `v-sum-mag` | resultant | Engineer | quantity | The displacement is (26.6, -6.8) m. Its size? | 27.5 m | 1. √(across² + up²). 2. √(26.6² + 6.8²). 3. m. | √(26.6² + 6.8²) ≈ 27.5 m: shorter than the 28.0 m skied. | 33.4 → `added-components` → "Use Pythagoras, not a sum." · 28.0 → `distance-for-displacement` → "That’s the distance along the snow. Displacement is the straight line." |
| `v-sum-angle` | resultant | Engineer | quantity | Its direction, in degrees below horizontal? | 14.3° | 1. tan θ = down ÷ across. 2. tan⁻¹(6.8 ÷ 26.6). 3. Below horizontal. | tan⁻¹(6.8 ÷ 26.6) ≈ 14.3° below horizontal. | 75.7° → `angle-from-vertical` → "Measure from the horizontal." · 18.0° → `one-piece` → "18° is the inrun alone. The ramp bends the total." |
| `v-dvy` | add-vectors | Apply | quantity | At the foot, the design run moves at (10.6, -3.45) m/s; at the lip, at (9.56, 3.11) m/s (the curve at the foot turns the skier upward). Change in the vertical velocity, positive up? | 6.56 m/s | 1. Change = final − starting. 2. 3.11 − (-3.45). 3. Minus a negative is plus. | 3.11 − (-3.45) = +6.56 m/s, though the speed fell by only 1.09 m/s. | −0.340 → `sign-dropped` → "Subtract the starting value: 3.11 − (-3.45)." · −1.09 → `speed-not-velocity` → "That’s the change in speed. The velocity also turned." · −1.13 → `speed-not-velocity` → "That’s the change in speed. The velocity also turned." |
| `v-touch` | resultant | Apply | quantity | The crew’s camera shows the design run touching down with velocity components (9.56, -8.57) m/s. Touchdown speed? | 12.8 m/s | 1. √(across² + up²). 2. √(9.56² + 8.57²). 3. m/s. | √(9.56² + 8.57²) ≈ 12.8 m/s. | 18.1 → `added-components` → "Use Pythagoras." · 10.0 → `same-speed` → "That’s the lip speed. The skier fell and sped up." |
| `v-touch-angle` | resultant | Apply | quantity | Its direction, in degrees below horizontal? | 41.9° | 1. tan θ = down ÷ across. 2. tan⁻¹(8.57 ÷ 9.56). 3. Below horizontal. | tan⁻¹(8.57 ÷ 9.56) ≈ 41.9° below horizontal. | 48.1° → `angle-from-vertical` → "Measure from the horizontal." · 18.0° → `same-angle` → "It leaves at 18° but lands lower, so it comes down steeper." |
| `v-write` | scalars-vectors | Apply | written | Marlo asks: “Between the foot and the lip the skier lost about a metre per second. Did their velocity change by about a metre per second?” Explain with the arrows. Then reflect: where in skiing does direction matter as much as speed? | — (rubric: the speed fell a little but the direction turned from 18° down to 18° up; the vertical velocity changed by about 6.6 m/s; velocity is a vector, so a turn is a change) | — | A model answer is shown after submitting. | — |
| `kc-v-1` | scalars-vectors | Explore | choice | Which is a vector? Options: 12.0 m/s forward; 12.0 m/s; 24.0 m; 4.0 s. | 12.0 m/s forward | 1. Look for a direction. 2. Only one has one. 3. “Forward”. | 12.0 m/s forward: a speed with a direction is a velocity. | 12.0 m/s → `vector-for-scalar` · 24.0 m → `vector-for-scalar` · 4.0 s → `vector-for-scalar` |
| `kc-v-2` | components | Apply | quantity | A velocity of 10.0 m/s at 30° above horizontal. Across component? | 8.66 m/s | 1. Next to the angle: cos. 2. 10.0 cos 30°. 3. m/s. | 10.0 cos 30° ≈ 8.66 m/s. | 5.00 → `sin-cos-swap` → "Across goes with cos." · 10.0 → `magnitude-for-component` → "That’s the whole arrow." |
| `kc-v-3` | resultant | Apply | quantity | A displacement of 6.0 m across and 8.0 m down. Its size? | 10.0 m | 1. √(6.0² + 8.0²). 2. √100. 3. m. | √(36 + 64) = 10 m. | 14.0 → `added-components` → "Use Pythagoras." |

### Lesson 5: Landing Zones

| ID | Skill | Level | Type | Prompt | Answer | Hints (1 → 3) | Solution | Traps (value → code → feedback) |
|---|---|---|---|---|---|---|---|---|
| `z-indep` | independence | Explore | choice | The crew films the air side-on at 50 frames per second. Every 5 frames (0.10 s), they mark the skier’s x. The gaps between those marks… Options: stay the same; shrink, because the skier slows in the air; grow, because gravity speeds the skier up; shrink on the way up and grow on the way down. | stay the same | 1. What acts on the skier in the air, in the model? 2. Only g, straight down. 3. Nothing changes the across speed. | They stay the same: nothing pushes across in the model, so vₓ is constant. | shrink, because the skier slows in the air → `motion-needs-force` · grow, because gravity speeds the skier up → `gravity-across` · shrink on the way up and grow on the way down → `horizontal-sets-time` |
| `z-comp-x` | components | Explore | quantity | The 15 m pole run leaves the lip at 7.14 m/s, 18° above horizontal (no pop: along the ramp). Across component? | 6.79 m/s | 1. Across: cos. 2. 7.14 cos 18°. 3. m/s. | 7.14 cos 18° ≈ 6.79 m/s. | 2.21 → `sin-cos-swap` → "That’s the up part. Across goes with cos." · 7.14 → `magnitude-for-component` → "That’s the whole speed." |
| `z-comp-y` | components | Explore | quantity | Its up component? | 2.21 m/s | 1. Up: sin. 2. 7.14 sin 18°. 3. m/s. | 7.14 sin 18° ≈ 2.21 m/s. | 6.79 → `sin-cos-swap` → "Up goes with sin." |
| `z-strobe` | independence | Apply | quantity | So how far apart are the x marks, every 0.10 s (vₓ = 6.79 m/s)? | 0.679 m | 1. Across is steady. 2. Distance = vₓ × t. 3. 6.79 × 0.10. | 6.79 × 0.10 ≈ 0.679 m, every gap. | 6.79 → `per-second` → "That’s the distance in 1 s. The marks are 0.10 s apart." |
| `z-tup` | flight | Apply | quantity | With v_y = 2.21 m/s at takeoff, how long until the peak? | 0.226 s | 1. At the peak, v_y = 0. 2. t = v_y ÷ g. 3. 2.21 ÷ 9.8. | 2.21 ÷ 9.8 ≈ 0.226 s. | 0.451 → `full-flight` → "That’s the whole flight back to lip height. The peak is halfway." · 0.729 → `speed-not-component` → "Use the up component, not the speed." |
| `z-peak` | flight | Apply | quantity | How high above the lip is the peak? | 0.249 m | 1. h = v_y² ÷ 2g. 2. 2.21² ÷ 19.6. 3. m. | 2.21² ÷ 19.6 ≈ 0.249 m. | 0.498 → `no-two` → "Divide by 2g." · 2.60 → `speed-not-component` → "Use v_y, not the speed." |
| `z-airtime` | flight | Apply | quantity | The deck is at lip height. How long until the skier is back at lip height? | 0.451 s | 1. Up and down to the same height take equal times. 2. 2 × t_up. 3. 2 × 2.21 ÷ 9.8. | 2 × 2.21 ÷ 9.8 ≈ 0.451 s. | 0.226 → `half-flight` → "That’s only up to the peak. Down takes as long again." |
| `z-deck-x` | predict-landing | Apply | quantity | Where does the 15 m pole run land: how far from the lip? (vₓ = 6.79 m/s; the deck is 5.0 m long.) | 3.06 m | 1. Lip height again after the airtime. 2. x = vₓ × airtime. 3. Is it less than 5.0 m? Then it’s on the deck. | 6.79 × 0.451 ≈ 3.06 m: on the deck, short of the knuckle. | 1.53 → `half-flight` → "That’s where the peak is. Use the whole airtime." · 5.00 → `knuckle-not-landing` → "The knuckle is where the deck ends, not where this skier lands." |
| `z-clear` | predict-landing | Apply | quantity | The design run leaves the lip at (9.56, 3.11) m/s. If the deck went on for ever, how far out would it come back to lip height? | 6.07 m | 1. Airtime to lip height: 2v_y ÷ g. 2. x = vₓ × airtime. 3. 9.56 × 2 × 3.11 ÷ 9.8. | 9.56 × 0.635 ≈ 6.07 m: past the 5.0 m knuckle, so the skier clears the deck and comes down on the landing slope. | 3.03 → `half-flight` → "Use the whole airtime, 2v_y ÷ g." |
| `z-slope-t` | predict-landing | Engineer | quantity | The landing slope starts at the knuckle (5.0 m out, at lip height) and drops at 27°: y = −tan 27° × (x − 5.0). With x = 9.56t and y = 3.11t − 4.9t², when does the design run touch down? | 1.19 s | 1. Set the skier’s y equal to the slope’s y. 2. 3.11t − 4.9t² = −0.5095 × (9.56t − 5.0). 3. Solve the quadratic. Both roots are positive: the earlier one is over the deck, where there is no slope, so take the later one. | 4.9t² − (3.11 + 0.5095 × 9.56)t − 2.548 = 0 → t ≈ 1.19 s. | 0.635 → `level-landing` → "That’s when it’s back at lip height. The slope is lower, so it flies longer." · 1.22 → `flat-not-slope` → "That’s the time to the flat bottom. It meets the slope first." · 0.436 → `earlier-root` → "That root is where the path crosses the slope’s line extended back over the deck, before the knuckle. Take the later one." |
| `z-slope-x` | predict-landing | Engineer | quantity | So how far from the lip does it touch down (vₓ = 9.56 m/s)? | 11.4 m | 1. x = vₓ × t. 2. 9.56 × 1.19. 3. Check it’s between 5.0 and 11.9 m. | 9.56 × 1.19 ≈ 11.4 m: on the landing slope, before it meets the flat at 11.9 m. | 6.07 → `level-landing` → "That’s at lip height. Use the touchdown time." · 11.9 → `slope-end` → "That’s the bottom of the slope. Use x = vₓt." |
| `z-flat-t` | predict-landing | Engineer | quantity | The 30 m pole run leaves at (10.7, 3.47) m/s and flies past the end of the slope. How long until it reaches the flat bottom, 3.5 m below the lip? | 1.27 s | 1. 3.47t − 4.9t² = −3.5. 2. 4.9t² − 3.47t − 3.5 = 0. 3. The positive root. | t = (3.47 + √(3.47² + 68.6)) ÷ 9.8 ≈ 1.27 s. | 0.708 → `level-landing` → "The flat bottom is 3.5 m below the lip." · 0.845 → `no-launch` → "That’s a drop from rest. The skier starts moving up." |
| `z-flat-x` | predict-landing | Apply | quantity | How far from the lip does it land (vₓ = 10.7 m/s, 1.27 s)? | 13.6 m | 1. x = vₓ × t. 2. 10.7 × 1.27. 3. More than 11.9 m: the flat. | 10.7 × 1.27 ≈ 13.6 m, on the flat bottom past the slope. | 11.9 → `slope-end` → "That’s where the slope meets the flat." |
| `z-window` | launch-variables | Apply | choice | The zone bench shows the five start poles. On how many does the model put the skier on the landing slope? Options: one; two; three; all five. | one | 1. Drag through the poles on the zone bench. 2. Watch which zone the bench names for each pole. 3. Only the 25 m pole is in that window. | One: only the 25 m pole. 10, 15 and 20 m land on the deck; 30 m lands on the flat. The window is narrow. | two → `window-wide` · three → `window-wide` · all five → `window-wide` |
| `z-double` | launch-variables | Apply | number | On a long enough deck, how many times as far does a skier go (back to lip height) if they leave the same 18° lip at twice the speed? (A plain number.) | 4.00 | 1. vₓ doubles. 2. v_y doubles, so the airtime doubles too. 3. 2 × 2. | Twice the across speed for twice as long: 4 times as far (range ∝ v²). | 2.00 → `range-linear-in-v` → "Twice vₓ and twice the airtime: 2 × 2." |
| `z-just` | launch-variables | Engineer | quantity | A run at 9.15 m/s only just clears the knuckle, 5.0 m out. Where does it land? (It touches down 0.912 s after takeoff; vₓ = 8.70 m/s.) | 7.93 m | 1. x = vₓ × t. 2. 8.70 × 0.912. 3. Compare with 5.0 m. | 8.70 × 0.912 ≈ 7.93 m: about 3 m past the knuckle, though it only just cleared it. The slope falls away faster than the path. | 5.00 → `knuckle-not-landing` → "It clears the knuckle and flies on over the slope." |
| `z-write` | launch-variables | Apply | written | Marlo asks: “Why does only one start pole land on the slope?” Explain with the window of lip speeds and how the landing point moves with speed. End with the touchdown speed and angle you found, the numbers Unit 5 starts from. Then reflect: what surprised you about the air? | — (rubric: the slope only takes a narrow window of lip speeds, about 1 m/s wide (the 25 m pole’s 10.05 m/s is inside it; the 20 m pole’s 8.72 and the 30 m pole’s 11.22 are outside); poles are 5 m apart and each changes the lip speed by more than 1 m/s; range grows with v²; just past the knuckle the landing jumps ~3 m; the design run touches down about 12.8 m/s at about 42° below horizontal) | — | A model answer is shown after submitting. | — |
| `kc-z-1` | flight | Explore | quantity | A skier leaves a lip with v_y = 4.9 m/s. Time back to lip height? | 1.00 s | 1. 2v_y ÷ g. 2. 2 × 4.9 ÷ 9.8. 3. s. | 9.8 ÷ 9.8 = 1.0 s. | 0.500 → `half-flight` → "That’s only up to the peak." |
| `kc-z-2` | independence | Explore | choice | In the model, a skier’s across speed in the air… Options: stays the same; falls to zero at the peak; grows on the way down; depends on the airtime. | stays the same | 1. What acts across? 2. Nothing in the model. 3. So vₓ is constant. | It stays the same: only g acts, and it’s vertical. | falls to zero at the peak → `motion-needs-force` · grows on the way down → `gravity-across` · depends on the airtime → `horizontal-sets-time` |
| `kc-z-3` | predict-landing | Apply | choice | A skier’s path comes back to lip height 6.0 m out, but the deck ends at 5.0 m and the landing slopes down. Where do they touch down? Options: on the landing slope, further than 6.0 m; at 6.0 m; at the knuckle, 5.0 m; on the deck. | on the landing slope, further than 6.0 m | 1. At 6.0 m the path is at lip height. 2. The slope is below lip height there. 3. So the skier keeps falling. | Further down the landing slope: the snow there is below lip height, so the skier flies on. | at 6.0 m → `level-landing` · at the knuckle, 5.0 m → `knuckle-not-landing` · on the deck → `level-landing` |


### Engineer benches and challenge (optional; level Engineer, stored advanced)

The same rules apply. These items don't count toward the lesson badges, the final or Line Analyst (A9). Every new scenario is a plain hypothetical inside the fictional park (the cheaper timer, the camera drone, the run-out marker, Test Run 7), except the K-items, which quote the brief's verified FIS facts as context.


#### Lesson 1: Speed Trap (Engineer bench)

| ID | Skill | Type | Prompt | Answer | Hints | Solution | Traps |
|---|---|---|---|---|---|---|---|
| `e-t-res` | average-velocity | quantity | A cheaper timer shows the design run’s trap time as 0.098 s, so the real time is somewhere from 0.097 s to 0.099 s. How wide is the range of possible average speeds over the 1.00 m? | 0.208 m/s | 1. Speed = 1.00 ÷ time, at each end. 2. 1.00 ÷ 0.097 and 1.00 ÷ 0.099. 3. Subtract. | 10.3 − 10.1 ≈ 0.208 m/s. | 10.2 → `nominal-only` → "That’s the reading itself. Find the speed at both ends of the range." · 0.105 → `one-side` → "Subtract the smallest speed from the largest." |
| `e-t-fis` | average-velocity | quantity | Ski jumping times inrun speed with two photocells 8 m apart (K8). In one World Cup round the average speed was 91.1 km/h (K9). How long does a jumper at that speed take between the photocells? | 0.316 s | 1. 91.1 km/h ÷ 3.6 = m/s. 2. Time = distance ÷ speed. 3. 8 ÷ 25.3. | 91.1 ÷ 3.6 ≈ 25.3 m/s; 8 ÷ 25.3 ≈ 0.316 s. A longer baseline gives a longer time to measure, so the same timer error matters less. | 0.0878 → `units-mixed` → "Convert 91.1 km/h to m/s first (÷ 3.6)." · 3.16 → `inverted-rate` → "Time = distance ÷ speed." |
| `e-t-still` | reference-frames | quantity | On the run-out the skier rolls past the filmer at 12.0 m/s and slows at 3.0 m/s²; the filmer holds a steady 9.0 m/s. How long until the skier looks still on the filmer’s camera? | 1.00 s | 1. Still to the filmer: the same velocity as the filmer. 2. 12.0 − 3.0t = 9.0. 3. t = 3.0 ÷ 3.0. | 12.0 − 3.0t = 9.0 → t = 1.0 s. | 4.00 → `stop-time` → "That’s when the skier stops on the snow. To the filmer, still means the same speed as the filmer." · 3.00 → `velocity-for-time` → "That’s the relative velocity at the start." |
| `e-t-catch` | reference-frames | quantity | They were level at t = 0. In the filmer’s frame the skier’s position is x = 3.0t − 1.5t² (m). When are they level again? | 2.00 s | 1. Level again: x = 0. 2. 3.0t − 1.5t² = 0. 3. t(3.0 − 1.5t) = 0: the non-zero root. | t = 3.0 ÷ 1.5 = 2.0 s. (At 1.0 s the skier is still to the filmer, 1.5 m ahead.) | 1.00 → `still-not-level` → "At 1.0 s the skier is still to the filmer, but 1.5 m ahead." |

#### Lesson 2: Lap Graphs (Engineer bench)

| ID | Skill | Type | Prompt | Answer | Hints | Solution | Traps |
|---|---|---|---|---|---|---|---|
| `e-g-second-diff` | read-xt | quantity | The camera’s inrun data: at 2, 2.4, 2.8 s the skier is 5.00, 7.20, 9.80 m from the pole. Find the acceleration from these three positions alone. | 2.50 m/s² | 1. Change in the changes ÷ Δt². 2. (9.80 − 2 × 7.20 + 5.00) ÷ 0.4². 3. 0.40 ÷ 0.16. | (9.80 − 14.40 + 5.00) ÷ 0.16 = 2.50 m/s²: the inrun’s modelled 2.5. | 0.400 → `no-divide-dt` → "Divide by Δt²." · 1.00 → `dt-not-squared` → "Divide by Δt², 0.4² = 0.16." · 6.50 → `velocity-for-acceleration` → "That’s an average velocity." |
| `e-g-vy-slope` | read-vt | quantity | In the model, the v_y–t graph of every flight off Tabletop 4 is a straight line. Its slope, positive up? | −9.80 m/s² | 1. Slope of v_y–t = vertical acceleration. 2. Only gravity acts. 3. Downward. | −9.8 m/s²: the same at every instant, peak included. | 9.80 → `sign-dropped` → "v_y falls: the slope is negative." · 0.00 → `peak-zero` → "v_y is zero at the peak, but the slope is the same all the way." |
| `e-g-up-area` | area-displacement | quantity | The 30 m pole run’s v_y–t line starts at 3.47 m/s and reaches 0 at 0.354 s. Area under it up to that moment? | 0.614 m | 1. A triangle. 2. ½ × 0.354 × 3.47. 3. It’s the rise to the peak. | ½ × 0.354 × 3.47 ≈ 0.614 m: the peak above the lip. | 1.23 → `no-half` → "A triangle: ½ × base × height." |
| `e-g-down-area` | area-displacement | quantity | After the peak, the line goes below the axis until the skier lands on the flat bottom, 3.5 m below the lip. The area above the axis was 0.614 m. How big is the area below it? | 4.11 m | 1. Total signed area = change in height = −3.5 m. 2. +0.614 − (area below) = −3.5. 3. Solve. | 0.614 + 3.5 = 4.11 m: the fall from the peak. | 3.50 → `drop-only` → "The skier fell from the peak, 0.614 m above the lip." · 2.89 → `subtracted` → "Signed areas: +0.614 − (area below) = −3.5." |

#### Lesson 3: Inrun to Run-out (Engineer bench)

| ID | Skill | Type | Prompt | Answer | Hints | Solution | Traps |
|---|---|---|---|---|---|---|---|
| `e-c-pole-back` | multi-stage | quantity | Work backwards through both stages: which inrun length, from rest, gives a lip speed of 9.50 m/s? | 22.9 m | 1. At the foot: v_b² = 9.50² + 2 × 4.0 × 3.0. 2. Then d = v_b² ÷ (2 × 2.5). 3. (90.25 + 24) ÷ 5.0. | (90.25 + 24) ÷ 5.0 ≈ 22.9 m. | 18.1 → `one-stage` → "The ramp takes speed off: add its 2 × 4.0 × 3.0 = 24 to v² first." · 13.3 → `sign-flip` → "Going backwards up the ramp, v² at the foot is bigger." |
| `e-c-quad` | kinematic-equations | quantity | The design run enters the 3.0 m ramp at 11.2 m/s and slows at 4.0 m/s². Solve 3.0 = 11.2t − 2.0t² for the time to reach the lip. | 0.282 s | 1. 2.0t² − 11.2t + 3.0 = 0. 2. Quadratic formula: two roots. 3. The smaller one fits the motion. | t = (11.2 − √(11.2² − 24)) ÷ 4.0 ≈ 0.282 s. | 5.32 → `later-root` → "That root would have the skier stop, slide back and pass the lip again. Keep the one that fits." |
| `e-c-mark` | stopping-distance | quantity | On the design run’s 24.0 m stop (12.0 m/s at 3.0 m/s²), how fast is the skier moving as they pass a marker 20.0 m along the run-out? | 4.90 m/s | 1. v² = v₀² + 2aΔx. 2. v² = 144 − 2 × 3.0 × 20.0. 3. √24. | √(144 − 120) = √24 ≈ 4.90 m/s: with only a sixth of the distance left, a good part of the speed is still there. | 2.00 → `linear-in-d` → "Speed doesn’t fall in step with distance. Use v² = v₀² + 2aΔx." · 24.0 → `no-sqrt` → "That’s v². Take the root." |
| `e-c-fis` | multi-stage | quantity | Ski-jumping outruns are sized with a published rule (K6): after the first second, the jumper “continues with an average deceleration of 4.8 m/s² … until a speed of 18 m/s is reached”, then “still requires 20 m” for a side (hockey) stop. Suppose a jumper starts this part at 24.0 m/s (a classroom number). Distance for both parts? | 46.3 m | 1. Stage 1: from 24.0 to 18 m/s at 4.8 m/s². 2. Δx = (24.0² − 18²) ÷ (2 × 4.8). 3. Then add 20 m. | (576 − 324) ÷ 9.6 = 26.25 m, + 20 m ≈ 46.3 m. | 26.3 → `one-stage` → "Add the 20 m for the stop." · 60.0 → `to-zero` → "The 4.8 m/s² part only runs down to 18 m/s." |

#### Lesson 4: Arrows at the Lip (Engineer bench)

| ID | Skill | Type | Prompt | Answer | Hints | Solution | Traps |
|---|---|---|---|---|---|---|---|
| `e-v-dv` | add-vectors | quantity | Foot (10.6, -3.45) m/s; lip (9.56, 3.11) m/s. Size of the change in velocity? | 6.64 m/s | 1. Δv = v_lip − v_foot, by components. 2. (9.56 − 10.6, 3.11 − (-3.45)). 3. Then Pythagoras. | Δv ≈ (−1.04, 6.56) m/s, size ≈ 6.64 m/s, about six times the change in speed. | 1.09 → `speed-not-velocity` → "That’s the change in speed. Subtract the vectors." · 1.13 → `speed-not-velocity` → "That’s the change in speed. Subtract the vectors." · 20.2 → `added-velocities` → "Subtract: final − starting." |
| `e-v-drone` | add-vectors | choice | A camera drone flies level beside the jump at exactly the design run’s vₓ. What does the drone’s camera see the skier do in the air? Options: go straight up, stop, and come straight down; follow the same parabola the crew sees; move backward along a parabola; hover still. | go straight up, stop, and come straight down | 1. Subtract the drone’s velocity. 2. The across parts cancel. 3. Only v_y is left. | Straight up and down: relative to the drone, vₓ is 0 and only the free-fall part is left. | follow the same parabola the crew sees → `ground-frame` · move backward along a parabola → `added-velocities` · hover still → `ground-frame` |
| `e-v-avg-acc` | add-vectors | quantity | The 10 m pole run leaves the lip at (4.85, 1.58) m/s and lands on the deck 0.322 s later at (4.85, −1.58) m/s. Average acceleration, positive up? | −9.81 m/s² | 1. a_avg = Δv ÷ Δt. 2. Δv_y = −1.58 − 1.58. 3. ÷ 0.322. | −3.16 ÷ 0.322 ≈ −9.81 m/s²: g, downward. | 0.00 → `speed-not-velocity` → "The speed is the same, but the velocity changed: Δv = −3.16 m/s." · −4.91 → `half-change` → "v_y goes from +1.58 to −1.58: a change of 3.16." |

#### Lesson 5: Landing Zones (Engineer bench)

| ID | Skill | Type | Prompt | Answer | Hints | Solution | Traps |
|---|---|---|---|---|---|---|---|
| `e-z-low` | launch-variables | quantity | At what lip speed does the path come back to lip height exactly at the knuckle, 5.0 m out? (Range at lip height = v² sin 36° ÷ g.) | 9.13 m/s | 1. 5.0 = v² sin 36° ÷ 9.8. 2. v² = 49 ÷ sin 36°. 3. Square root. | v = √(49 ÷ sin 36°) ≈ 9.13 m/s. Slower lands on the deck. | 7.00 → `no-angle` → "Include sin(2 × 18°)." · 83.4 → `no-sqrt` → "That’s v². Take the root." |
| `e-z-high` | launch-variables | quantity | At what lip speed does the path pass exactly through the bottom of the landing slope, 11.9 m out and 3.50 m below the lip? Use y = x tan 18° − g x² ÷ (2v² cos² 18°) (F3). | 10.2 m/s | 1. Put x = 11.87 and y = −3.50 into F3’s equation. 2. v² = g x² ÷ (2 cos² 18° (x tan 18° + 3.50)). 3. Square root. | v ≈ 10.2 m/s. Faster lands on the flat bottom. | 14.1 → `level-landing` → "That lands 11.9 m out at lip height. The slope’s bottom is 3.50 m lower." |
| `e-z-window-d` | launch-variables | quantity | The slope takes lip speeds from 9.13 to 10.19 m/s. How many metres of inrun is that window? (Inrun length = (v_lip² + 24) ÷ 5.0.) | 4.10 m | 1. Turn each speed into an inrun length. 2. (10.19² + 24) ÷ 5.0 and (9.13² + 24) ÷ 5.0. 3. Subtract. | 25.6 − 21.5 ≈ 4.10 m: less than the 5 m between poles. | 1.06 → `speed-for-distance` → "That’s the window in m/s. Convert both ends to inrun lengths." · 0.225 → `difference-squared` → "Square each speed, then subtract." |
| `e-z-inv-vy` | components | quantity | Another run, no trap reading: the 50 frames-per-second camera shows the skier peaking 15 frames after leaving the lip. Their v_y at takeoff? | 2.94 m/s | 1. At the peak v_y = 0, so v_y(takeoff) = g × t_peak. 2. t_peak = 15 ÷ 50 s. 3. 9.8 × 0.30. | 9.8 × 0.30 ≈ 2.94 m/s. | 147 → `frames-as-seconds` → "Turn frames into seconds: 15 ÷ 50." · 5.88 → `full-flight` → "15 frames is the time to the peak, not the whole flight." |
| `e-z-inv-v` | components | quantity | With no pop, the takeoff is along the 18° ramp. Their lip speed (v_y = 2.94 m/s)? | 9.51 m/s | 1. v_y = v sin 18°. 2. v = 2.94 ÷ sin 18°. 3. Which zone is that? | 2.94 ÷ sin 18° ≈ 9.51 m/s: inside the slope window. | 0.909 → `multiplied` → "v_y = v sin 18°, so v = v_y ÷ sin 18°." · 3.09 → `sin-cos-swap` → "v_y goes with sin." |
| `e-z-model` | independence | written | Researchers say drag can be ignored “at about the 10 % level” for jumps under about 12 m (F2), but ski-jumping hills are designed with air resistance and lift (K5). A drag-free check of a World Cup takeoff lands about 54 m down the hill (brief A9: our arithmetic, not a measurement); that round’s real jumps went 97.5–132.5 m (K9). Why does Marlo’s model work for Tabletop 4 and fail for a large hill? Which way does air push, and what would it do to the parabola? | — (rubric: Tabletop 4 is small and slow (under ~12 m, ~10 m/s), so drag is a small correction (F2); ski jumpers fly at ~25 m/s for much longer, and their skis and body give lift as well as drag, so the drag-free parabola is far off; drag opposes the velocity: it slows vₓ, lowers the peak and steepens the way down; lift holds a jumper up, which is why real jumps go further than the drag-free 54 m) | — | A model answer is shown after submitting. | — |

#### The Engineer challenge: Test Run 7

| ID | Skill | Type | Prompt | Answer | Hints | Solution | Traps |
|---|---|---|---|---|---|---|---|
| `ch-avg` | average-velocity | quantity | Test Run 7: nobody wrote down the start. The trap reads 0.1050 s over its 1.00 m. Average velocity across the trap? | 9.52 m/s | 1. 1.00 ÷ 0.1050. 2. m/s. | 1.00 ÷ 0.1050 ≈ 9.52 m/s. | 0.105 → `inverted-rate` → "Distance ÷ time." |
| `ch-lip` | instantaneous-velocity | quantity | The ramp slows the skier at 4.0 m/s² across the trap. Speed at the lip? | 9.31 m/s | 1. The average is the speed at the middle time. 2. The lip is 0.0525 s later. 3. 9.52 − 4.0 × 0.0525. | 9.52 − 0.21 ≈ 9.31 m/s. | 9.52 → `average-not-instant` → "The average is the speed halfway through the time. The lip comes 0.0525 s later." · 9.73 → `sign-flip` → "Slowing: subtract." |
| `ch-pole` | multi-stage | quantity | Where on the inrun did Run 7 start, from rest? (Lip 9.31 m/s; ramp 3.0 m at −4.0 m/s²; inrun 2.5 m/s².) | 22.1 m | 1. Back down the ramp: v_b² = v_lip² + 24. 2. d = v_b² ÷ 5.0. 3. (9.31² + 24) ÷ 5.0. | (9.31² + 24) ÷ 5.0 ≈ 22.1 m: between the 20 m and 25 m poles. | 17.3 → `one-stage` → "Add the ramp’s 24 to v² first." |
| `ch-vx` | components | quantity | Its takeoff components: across? | 8.85 m/s | 1. cos 18°. 2. 9.31 cos 18°. | 8.85 m/s. | 2.88 → `sin-cos-swap` → "Across: cos." |
| `ch-vy` | components | quantity | And up? | 2.88 m/s | 1. sin 18°. 2. 9.31 sin 18°. | 2.88 m/s. | 8.85 → `sin-cos-swap` → "Up: sin." |
| `ch-land-x` | predict-landing | quantity | Where does Run 7 touch down, measured across from the lip? (vₓ = 8.85, v_y = 2.88 m/s.) First decide which part of the jump it lands on. | 8.62 m | 1. Back at lip height after 2v_y ÷ g: past 5.0 m? 2. Yes: solve against the slope, y = −tan 27° (x − 5.0). 3. Take the later root (the earlier one is over the deck), then x = vₓt. | Lip-height range 5.20 m > 5.0 m, so the slope: t ≈ 0.974 s, x ≈ 8.62 m. | 5.20 → `level-landing` → "It clears the knuckle, so it lands on the slope, below lip height: further." · 5.00 → `knuckle-not-landing` → "It passes over the knuckle." |
| `ch-touch` | resultant | quantity | Touchdown speed? (t = 0.974 s.) | 11.1 m/s | 1. v_y = v_y0 − 9.8t. 2. Then Pythagoras with vₓ. | v_y ≈ −6.67 m/s; speed ≈ 11.1 m/s. | 9.31 → `same-speed` → "It lands lower than the lip, so faster." |
| `ch-stop` | stopping-distance | quantity | Run 7 rolls onto the run-out at 11.0 m/s (the second timing pair) and slows at 3.0 m/s². Stopping distance? | 20.2 m | 1. v² ÷ 2a. 2. 121 ÷ 6.0. | 121 ÷ 6.0 ≈ 20.2 m. | 40.3 → `forgot-2a` → "Divide by 2a." · 3.67 → `time-for-distance` → "That’s the time." |
| `ch-write` | predict-landing | written | Write Marlo a three-sentence note on Run 7: where it started, where it landed, and one thing the model leaves out that could move the real landing. | — (rubric: started about 22.1 m up the inrun; landed on the landing slope about 8.6 m out; e.g. pop, drag, the curved transition, a different snow speed) | — | A model answer is shown after submitting. | — |


### Final certification (15 items; four rounds, A to D, the same items with new numbers)

| ID | Lesson | Skill | Level | Prompt (round numbers in braces) | Answer | Traps |
|---|---|---|---|---|---|---|
| `f-t-trap` | 1 | `average-velocity` | Explore | A speed trap's gates are 1.00 m apart; a skier crosses them {t} s apart. Average velocity? | {1/t} m/s | t → `inverted-rate` |
| `f-t-acc` | 1 | `acceleration` | Apply | On a flat run-out a skier slows from {v} m/s to rest in {t} s. Acceleration, positive forward? | {−v/t} m/s² | +v/t → `sign-dropped` · −vt → `multiplied` |
| `f-t-disp` | 1 | `distance-displacement` | Apply | A skier skates {d₁} m forward along the flat, then {d₂} m back. Displacement, positive forward? | {d₁ − d₂} m | d₁ + d₂ → `distance-for-displacement` |
| `f-g-area` | 2 | `area-displacement` | Apply | A v–t line falls from {v} m/s to 0 in {t} s. Distance travelled? | {½vt} m | vt → `rectangle-not-triangle` · −v/t → `slope-not-area` |
| `f-g-slope` | 2 | `read-vt` | Explore | A v–t line rises from 0 to {v} m/s in {t} s. Acceleration? | {v/t} m/s² | ½vt → `area-not-slope` |
| `f-g-chord` | 2 | `read-xt` | Apply | From rest, the x–t curve reaches {s} m at {t} s. Slope of the chord from 0 to {t} s? | {s/t} m/s | 2s/t → `tangent-not-chord` |
| `f-c-stop` | 3 | `stopping-distance` | Explore | A skier rolls onto a run-out at {v} m/s and slows steadily at {a} m/s². Stopping distance? | {v²/2a} m | v²/a → `forgot-2a` · v/a → `time-for-distance` |
| `f-c-multi` | 3 | `multi-stage` | Apply | From rest {d} m up Tabletop 4's inrun (2.5 m/s²), then the 3.0 m takeoff ramp (−4.0 m/s²). Speed at the lip? | {√(5d − 24)} m/s | √(5d) → `one-stage` |
| `f-c-fall` | 3 | `free-fall` | Apply | A snowball falls {h} m from rest. How long? | {√(2h/9.8)} s | √(h/9.8) → `no-two` · h/9.8 → `no-sqrt` |
| `f-v-comp` | 4 | `vectors.components` | Explore | A velocity of {v} m/s at {θ}° above horizontal. Across component? | {v cos θ} m/s | v sin θ → `sin-cos-swap` · v → `magnitude-for-component` |
| `f-v-mag` | 4 | `resultant` | Apply | A displacement of {a} m across and {b} m down. Its size? | {√(a² + b²)} m | a + b → `added-components` |
| `f-v-angle` | 4 | `resultant` | Apply | The same displacement's direction, in degrees below horizontal? | {tan⁻¹(b/a)}° | 90° − that → `angle-from-vertical` |
| `f-z-peak` | 5 | `flight` | Apply | A skier leaves Tabletop 4's 18° lip at {v} m/s. Peak above the lip? | {(v sin 18°)²/2g} m | v²/2g → `speed-not-component` · ×2 → `no-two` |
| `f-z-air` | 5 | `flight` | Apply | The same run: time until it's back at lip height? | {2v sin 18°/g} s | v sin 18°/g → `half-flight` |
| `f-z-deck` | 5 | `predict-landing` | Apply | The same run lands on the deck. How far from the lip? | {v² sin 36°/g} m | v²/g → `no-angle` · half of it → `half-flight` |

**Rounds** (A10 computes every value; every Lesson 5 speed lands on the deck):

| Item | A | B | C | D |
|---|---|---|---|---|
| `f-t-trap` | 0.125 → 8.00 m/s | 0.11 → 9.09 m/s | 0.095 → 10.5 m/s | 0.16 → 6.25 m/s |
| `f-t-acc` | 9, 2 → −4.50 m/s² | 11, 2 → −5.50 m/s² | 12, 2.4 → −5.00 m/s² | 7, 3.5 → −2.00 m/s² |
| `f-t-disp` | 18, 5 → 13.0 m | 22, 7 → 15.0 m | 16, 4 → 12.0 m | 25, 9 → 16.0 m |
| `f-g-area` | 11, 3 → 16.5 m | 14, 4 → 28.0 m | 8, 5 → 20.0 m | 13, 3 → 19.5 m |
| `f-g-slope` | 9, 4.5 → 2.00 m/s² | 7.5, 3 → 2.50 m/s² | 12, 4 → 3.00 m/s² | 6, 4 → 1.50 m/s² |
| `f-g-chord` | 20, 4 → 5.00 m/s | 18, 3 → 6.00 m/s | 14.4, 3.2 → 4.50 m/s | 24.5, 3.5 → 7.00 m/s |
| `f-c-stop` | 12, 4 → 18.0 m | 10, 2.5 → 20.0 m | 15, 5 → 22.5 m | 9, 2 → 20.3 m |
| `f-c-multi` | 12 → 6.00 m/s | 17.6 → 8.00 m/s | 24.8 → 10.0 m/s | 21 → 9.00 m/s |
| `f-c-fall` | 4.9 → 1.00 s | 2.45 → 0.707 s | 1.225 → 0.500 s | 7.2 → 1.21 s |
| `f-v-comp` | 12, 30 → 10.4 m/s | 8, 18 → 7.61 m/s | 10, 27 → 8.91 m/s | 15, 20 → 14.1 m/s |
| `f-v-mag` | 12, 9 → 15.0 m | 12, 5 → 13.0 m | 15, 8 → 17.0 m | 24, 7 → 25.0 m |
| `f-v-angle` | 12, 9 → 36.9° | 12, 5 → 22.6° | 15, 8 → 28.1° | 24, 7 → 16.3° |
| `f-z-peak` | 7.5 → 0.274 m | 8 → 0.312 m | 6 → 0.175 m | 8.5 → 0.352 m |
| `f-z-air` | 7.5 → 0.473 s | 8 → 0.505 s | 6 → 0.378 s | 8.5 → 0.536 s |
| `f-z-deck` | 7.5 → 3.37 m | 8 → 3.84 m | 6 → 2.16 m | 8.5 → 4.33 m |

`t-write`, `g-write`, `c-write`, `v-write` and `z-write` are the unit's written answers, kept for the Line Sheet; `e-z-model` and `ch-write` are the Engineer ones.


## A8. Misconceptions

"E1"–"E5" are the Engineer benches of Lessons 1–5; "ch" is the Engineer challenge. Every trap in A7 carries one of these codes; items' own feedback (A7) is more specific.

| Code | Misconception | Where it shows up | Feedback that fixes it |
|---|---|---|---|
| `distance-for-displacement` | Gives the distance for the displacement | L1, L4 | "Displacement is where you ended up minus where you started." |
| `displacement-for-distance` | Gives the displacement for the distance | L1 | "Distance adds up every metre travelled." |
| `speed-for-velocity` | Gives the average speed for the average velocity | L1 | "Average velocity = displacement ÷ time." |
| `velocity-for-speed` | Gives the average velocity for the average speed | L1 | "Average speed = distance ÷ time." |
| `average-not-instant` | Gives the trap's average for the speed at one instant | L1, ch | "The skier keeps slowing after the middle of the trap." |
| `inverted-rate` | Divides the wrong way round (time ÷ distance) | L1, L3, E1, ch, final | "Check which quantity goes on top." |
| `divided` | Divides where the rule multiplies | L1 | "Distance = speed × time." |
| `multiplied` | Multiplies where the rule divides | L1, L3, E5, final | "a = Δv ÷ t; t = v ÷ a; v = v_y ÷ sin θ." |
| `sign-dropped` | Drops a negative sign | L1, L2, L4, E2, final | "Slowing while moving forward, or moving down with up positive: negative." |
| `sign-flip` | Flips a sign the wrong way | L1, L3, L4, E3, ch | "Check which way is positive, and which way the skier is going." |
| `sign-unchanged` | Keeps the old sign in a new frame | L1 | "A new positive direction flips every sign." |
| `one-piece` | Leaves a piece out (of a trip, an area or a sum) | L1, L2, L4 | "Add every piece." |
| `added-velocities` | Adds the watcher's velocity | L1, E4 | "Relative velocity = the skier's − the watcher's." |
| `ground-frame` | Gives the ground's view when asked for a moving watcher's | L1, E4 | "Subtract the watcher's velocity." |
| `graph-as-picture` | Reads a graph as a picture of the snow | L2 | "The graph shows a quantity against time, not the slope's shape." |
| `wrong-graph` | Picks a graph of the wrong shape | L2 | "Slope of one graph = height of the next." |
| `slowing-is-zero` | Thinks slowing down means zero acceleration | L2 | "Slowing is a negative acceleration." |
| `no-half` | Leaves out a ½ | L2, L3, E2 | "½at², ½ × base × height." |
| `velocity-for-position` | Gives a velocity for a position | L2 | "Read the position axis." |
| `tangent-not-chord` | Gives the tangent's slope for the chord's | L2 | "A chord joins the two points." |
| `chord-not-tangent` | Gives the chord's slope for the tangent's | L2 | "The tangent touches at one instant." |
| `position-over-time` | Divides one point's position by its time | L2 | "Slope = rise ÷ run between two points." |
| `read-time-axis` | Reads the time axis | L2 | "Read the velocity axis." |
| `height-not-slope` | Gives a height ÷ time for a slope | L2 | "Use the change in height." |
| `area-not-slope` | Gives an area for a slope | L2 | "Slope = rise ÷ run." |
| `slope-not-area` | Gives a slope for an area | L2, final | "Distance is the area." |
| `rectangle-not-triangle` | Uses the whole rectangle under a triangle | L2, final | "A triangle is half the rectangle." |
| `whole-rectangle` | Uses the starting height under a sloping line | L2 | "Use the average height: a trapezoid." |
| `wrong-equation` | Uses an equation that doesn't fit | L3 | "List what you know and want; leave out the fifth." |
| `no-sqrt` | Forgets a square root | L3, E3, E5 | "That's v² (or t²). Take the root." |
| `forgot-2a` | Leaves out the 2 in v² = 2aΔx | L3, ch, final | "Divide by 2a." |
| `time-for-distance` | Gives the time for the distance | L3, ch, final | "v ÷ a is a time." |
| `one-stage` | Stops after one stage | L3, E3, ch | "Carry the speed into the next stage." |
| `v-minus-a` | Subtracts an acceleration from a speed | L3 | "Use v² = v₀² + 2aΔx." |
| `linear-in-v` | Thinks stopping distance grows in step with speed | L3 | "It grows with v²." |
| `difference-for-ratio` | Subtracts for "how many times" | L3 | "'How many times' divides." |
| `decel-changes` | Explains v² by a changing deceleration | L3 | "The deceleration is the same; time and average speed both grow." |
| `no-two` | Leaves out a 2 (2h/g, v²/2g) | L3, L5, final | "t = √(2h ÷ g); h = v_y² ÷ 2g." |
| `average-speed` | Gives a fall's average speed for its final speed | L3 | "Final speed = g × t." |
| `g-is-speed` | Treats g as a speed | L3 | "g is an acceleration: multiply by the time." |
| `velocity-for-distance` | Gives a speed for a distance | L3 | "h = ½gt²." |
| `scalar-for-vector` | Calls a scalar a vector | L4 | "Does it have a direction?" |
| `vector-for-scalar` | Calls a vector a scalar, or misses one | L4 | "A direction makes it a vector." |
| `sin-cos-swap` | Swaps sine and cosine | L4, L5, E5, ch, final | "cos goes with the side next to the angle." |
| `magnitude-for-component` | Gives the whole for a component | L4, L5, final | "A component is one leg of the triangle." |
| `subtracted` | Subtracts where the parts add | L4, E2 | "Add the components (with their signs)." |
| `added-components` | Adds components for a size | L4, final | "Use Pythagoras." |
| `angle-from-vertical` | Measures the angle from the vertical | L4, final | "Measure from the horizontal." |
| `speed-not-velocity` | Uses a change in speed for a change in velocity | L4, E4 | "A turn changes the velocity too." |
| `same-speed` | Thinks the touchdown speed is the lip speed | L4, ch | "They land lower than the lip, so faster." |
| `same-angle` | Thinks the touchdown angle is the takeoff angle | L4 | "Only true back at lip height." |
| `motion-needs-force` | Thinks the across speed falls in the air | L5 | "Nothing pushes across in the model." |
| `gravity-across` | Thinks gravity changes the across speed | L5 | "Gravity pulls straight down." |
| `horizontal-sets-time` | Thinks the across motion sets the time | L5 | "The up-down motion sets the time." |
| `per-second` | Gives the distance in 1 s for a shorter interval | L5 | "Multiply by the interval." |
| `half-flight` | Stops at the peak | L5, final | "Down takes as long as up." |
| `full-flight` | Gives the whole flight for the time up | L5, E5, final | "At the peak v_y = 0: halfway." |
| `speed-not-component` | Uses the speed for v_y | L5, final | "v_y = v sin 18°." |
| `level-landing` | Assumes the landing is at lip height | L5, E5, ch | "Past the knuckle the snow is lower." |
| `knuckle-not-landing` | Gives the knuckle for the touchdown | L5, ch | "The knuckle is where the deck ends." |
| `flat-not-slope` | Solves for the flat when the skier meets the slope first | L5 | "Check which piece of ground the path meets first." |
| `earlier-root` | Keeps the root that lies over the deck | L5 | "On the slope, take the later root." |
| `slope-end` | Gives the slope's end for the touchdown | L5 | "Use x = vₓt." |
| `no-launch` | Treats a jump as a drop from rest | L5 | "The skier starts moving up." |
| `window-wide` | Thinks several poles reach the slope | L5 | "The window is narrower than the gap between poles." |
| `range-linear-in-v` | Thinks the range grows in step with speed | L5 | "Twice vₓ for twice as long: × 4." |
| `nominal-only` | Gives a reading when asked for its range | E1 | "Use both ends of the timer's range." |
| `one-side` | Gives one side of a range | E1 | "Largest − smallest." |
| `units-mixed` | Mixes km/h and m/s | E1 | "÷ 3.6 first." |
| `stop-time` | Gives the time to stop on the snow for another time | E1 | "Still to the filmer means the filmer's speed." |
| `velocity-for-time` | Gives a velocity for a time | E1 | "When does it happen?" |
| `still-not-level` | Thinks "still to the filmer" means "level with the filmer" | E1 | "At that moment the skier is ahead." |
| `no-divide-dt` | Stops before dividing by Δt² | E2 | "Divide by Δt²." |
| `dt-not-squared` | Divides a second difference by Δt | E2 | "Divide by Δt²." |
| `velocity-for-acceleration` | Gives a velocity for an acceleration | E2 | "That's an average velocity." |
| `peak-zero` | Thinks the acceleration is zero at the peak | E2 | "v_y is zero there; its slope isn't." |
| `drop-only` | Uses only the drop below the lip | E2 | "Add the rise to the peak." |
| `later-root` | Keeps the root the model doesn't cover | E3 | "Take the root that fits the motion." |
| `linear-in-d` | Thinks speed falls in step with distance | E3 | "Use v² = v₀² + 2aΔx." |
| `to-zero` | Runs a stage past its end | E3 | "That stage ends at 18 m/s." |
| `half-change` | Halves a change | E4 | "From +v_y to −v_y is 2v_y." |
| `no-angle` | Leaves the angle out of the range formula | E5 | "R = v² sin 2θ ÷ g." |
| `speed-for-distance` | Gives a window in m/s for one in metres | E5 | "Convert each end to an inrun length." |
| `difference-squared` | Squares a difference instead of subtracting squares | E5 | "Square each, then subtract." |
| `frames-as-seconds` | Treats frames as seconds | E5 | "Frames ÷ 50 = seconds." |
| `wrong-unit` | Types a unit of the wrong kind | every quantity item | "That's a unit of {kind}. This answer is {kind}." (kit) |
| `no-unit` | Types no unit (explained, not counted) | every quantity item | "Add the unit (for example m/s)." (kit) |

## A9. Assessment and mastery

- **Final certification:** 15 questions, 3 per lesson (A7).
  - Four rounds, A to D, with new numbers. A student who fails a round gets the next.
  - **Pass: 12 of 15** right on the first try, without the solution shown (80%). The same at every level.
  - Every value can be found by hand with a calculator. No final answer sits inside the window of a same-unit answer from its own lesson's core items, and within each round no two same-unit answers share a window (A10). Every Lesson 5 final item uses a speed that lands on the deck (A10 checks it), so the final needs no quadratic.
  - The final covers all five topics and 13 of the 22 skills: `average-velocity`, `acceleration`, `distance-displacement`, `area-displacement`, `read-vt`, `read-xt`, `stopping-distance`, `multi-stage`, `free-fall`, `vectors.components`, `resultant`, `flight` and `predict-landing`. The other nine are tracked in the lessons (Frame by Frame's final covers 12).
- **Mastery:**
  - a lesson is complete when every core guided, check and practice question in it is answered (its badge)
  - the unit is complete when all five badges are earned and the final is passed: **Line Analyst**
  - **Engineer (optional at every level):** a bench is complete when every item in it is answered correctly (any number of tries); the challenge when its 8 graded parts are right and `ch-write` is saved; **Lead Line Analyst** needs all five benches and the challenge, and doesn't depend on the chosen level. Optional work never blocks or lowers a core result.
  - like every Mathlete lab, it shows practice, first tries, hints and slips, and makes no mastery claim
- **The artifact: Line Sheet.** One printable Letter page in black, from saved work with no recalculation:
  - **The jump:** a side-on drawing of Tabletop 4 with the five start poles and where each lands (from the model), and disclaimers 1–4
  - **The trap:** the design run's trap reading and lip speed (`t-trap`, `t-lip`); the ramp's acceleration (`t-acc-ramp`)
  - **The lap:** the start found from a graph (`g-area-start`); the run-out's distance (`g-area-runout`)
  - **Two stages:** the 15 m pole's foot and lip speeds (`c-foot`, `c-lip`); the design run's stop (`c-stop`, `c-stop-t`)
  - **Arrows:** the pole-to-lip displacement (`v-sum-mag`, `v-sum-angle`); the touchdown velocity (`v-touch`, `v-touch-angle`), labelled "where Unit 5 starts"
  - **Landing zones:** the 15 m pole's landing (`z-deck-x`), the design run's (`z-slope-x`) and the 30 m pole's (`z-flat-x`); the window (`z-window`, `z-just`)
  - **The analyst's notes:** the student's five written answers
  - **Sources:** F1–F17 as cited
- **Line Sheet, Engineer page** (a second Letter page, printed only when the challenge is done): the timer range (`e-t-res`); acceleration from three positions (`e-g-second-diff`); working backwards to a start (`e-c-pole-back`); the change in velocity (`e-v-dv`); the window's edges (`e-z-low`, `e-z-high`, `e-z-window-d`); Test Run 7 from `ch-avg` to `ch-stop`; and the two Engineer written answers (`e-z-model`, `ch-write`), with K5–K9 as cited.

**Time estimates (Engineer):** benches 12 + 12 + 15 + 10 + 18 = 67 minutes; challenge 25 minutes; about 1½ hours added (about 5 hours in all). The opening says: "About 3½ hours. Add about 1½ hours for the Engineer benches and challenge."


## A10. Answer keys (verified)

Every value in this spec was computed on 2026-12-17 by the scripts printed in full in A10.1 (`model.mjs`, `items.mjs`, `check.mjs`, `extra.mjs`; `emit.mjs` wrote A7's tables), with their output in A10.2, so anyone can rerun them. They:
- build Tabletop 4 and every run with the kit's `kinematics.js` (`launch`, `velocity`, `peakHeight`, `timeToPeak`, `airtime`, `stoppingDistance`, `stoppingTime`, `fallTime`, `fallSpeed`, `solve`, `touchdownOnLine`) and `vec.js` (`fromPolar`, `add`, `sub`, `mag`), with g = 9.8
- implement the planned kit function `touchdownOnProfile` (B2) in `model.mjs`, and check it against the kit's `touchdownOnLine` and against Soft Landings' own `run(v0)` on Tabletop 3
- hold every item of A7 (prompts, keys, traps, hints, solutions) in `items.mjs`, from which A7's tables were generated, so the tables and the keys can't drift apart
- run every number key through the kit's own `quantity.js` checker (`checkQuantity`, `windowOf`)

```
export PATH=~/.nvm/versions/node/v20.20.2/bin:$PATH
REPO=<repository root> node check.mjs   # in the scripts' folder; exit 0
Checks: 1705 passed, 0 failed.
REPO=<repository root> node extra.mjs   # the worked examples' and A4/A5's extra numbers
```

**What `check.mjs` checks:**
- **The model:** poles 10, 15 and 20 m land on the deck, 25 m on the landing slope, 30 m on the flat; the zone edges found by bisection equal their closed forms (9.1304 and 10.1853 m/s); 9.15 m/s lands on the slope more than 7.5 m out; for every pole, the trap's average equals the mean of the two gate speeds and the average minus 4.0 × half the trap time equals the lip speed; the 20 m pole gives 10.0 m/s at the foot after 4.0 s; the run-out from 12.0 m/s takes 24.0 m and 4.0 s; 12.0 m/s is below the design run's touchdown speed; the slope ends under F2's ~12 m; the kit's `solve` gives the same foot and lip speeds.
- **The kit addition:** `touchdownOnProfile` equals `touchdownOnLine` on the landing slope at four speeds, and equals Soft Landings' `run(v0)` (zone, time and x) at all 121 speeds from 7.0 to 13.0 m/s in steps of 0.05 on Tabletop 3.
- **Every number answer** (97 quantity and number items): finite; its three-figure rounding inside its ±1% window; where the prompt shows a rounded model value, the key from the shown value inside the exact value's window, and its rounding too; every trap outside the window; the kit's checker accepts the three-figure answer with its unit and returns each trap's own code.
- **Every choice item:** exactly one right option; distinct options; every wrong option coded. **Tick-all:** right and wrong options both present. **Written:** a rubric.
- **The physics behind the choice items:** exactly one pole reaches the slope (`z-window`); range ∝ v² (`z-double`); a lip-height range of 6.0 m lands on the slope beyond 6.0 m (`kc-z-3`); 7.5 − 9.0 < 0 (`t-filmer-later`); Test Run 7's 0.1050 s is exactly consistent with the 4.0 m/s² ramp, it lands on the slope, and it starts between the 20 m and 25 m poles.
- **Ids:** unique and lowercase; three hints on every non-written item.
- **Practice:** all eight spaces have at least 10 sheets, every key finite and nonzero with its rounding in its window, every listed trap outside it, and every `p-z-deck` sheet lands on the deck.
- **The final:** 15 items per round, 3 per lesson; every trap outside its window; every Lesson 5 speed lands on the deck; no final answer within the window of a same-unit core answer from its own lesson; no two same-unit answers in a round share a window.

**The comparative claims in prompts, checked** (the Soft Landings review's B1 lesson): the trap's average is more than the lip speed (10.25 > 10.05; `t-lip`, predict L1); the inrun triangle is bigger than the slower run-out's (20.0 > 13.5 m; predict L2); moving 5 m higher adds about 1.3 m/s at the lip, not 5 (8.72 → 10.05; predict L3, `c-write`); the displacement is shorter than the distance skied (27.5 < 28.0 m; predict L4); the foot-to-lip speed change is 1.13 m/s (1.09 m/s from the rounded components shown) while the velocity change is 6.65 m/s (6.64 from the shown components), "about six times" (5.9 and 6.1; `v-dvy`, Go deeper L4, `e-v-dv`); a run just over the edge lands about 3 m past the knuckle (7.93 − 5.0 = 2.93; predict L5, `z-just`); only one pole reaches the slope (`z-window`); "the slope falls away faster than the path": the deck is at lip height, so a run that just reaches the knuckle comes back to lip height there descending at 18° (the parabola is symmetric), while the slope descends at 27°; a longer timing baseline makes the same timer error matter less (K8's 8 m baseline gives 0.316 s at 91.1 km/h against the trap's 0.0976 s; `e-t-fis`); the inrun's 2.5 m/s² is the rounding of 2.47 m/s², and the ramp's 4.0 m/s² exceeds the 3.59 m/s² of gravity and friction alone (`extra.mjs`).

**The brief's checked values, recomputed** (brief §6): all agree.

| Brief | Recomputed |
|---|---|
| deck below about 9.13 m/s | 9.1304 m/s |
| slope from about 9.13 to 10.19 m/s | 9.1304 to 10.1853 m/s |
| 8 m/s: airtime 0.505 s, x = 3.84 m, peak 0.312 m | 0.505 s, 3.839 m, 0.312 m |
| 10 m/s: airtime 1.18 s, x = 11.21 m, 12.7 m/s at 41.6° | 1.178 s, 11.207 m, 12.73 m/s at 41.6° |
| 11 m/s: x = 13.19 m | 13.186 m |
| landing slope reaches the flat at x ≈ 11.87 m | 11.869 m |
| 20.0 m of inrun from rest gives 10.0 m/s | 10.000 m/s (at the foot of the ramp: see below) |
| run-out from 10 m/s at 3.0 m/s²: 16.7 m, 3.33 s | 16.667 m, 3.333 s (the spec's design run uses 12.0 m/s: 24.0 m, 4.0 s) |
| a = 9.8 × (0.309 − 0.057) ≈ 2.47 m/s² | 2.4691 m/s² |

**Numbers the spec adds or changes:**

| Brief | Spec uses | Why |
|---|---|---|
| "20.0 m of inrun from rest gives 10.0 m/s", read as the lip speed | 10.0 m/s at the **foot** of the takeoff ramp; 8.72 m/s at the lip | The brief's A4 asks the ramp to slow the skier, so that the trap's average differs from the lip speed. The 20 m figure and its 10.0 m/s are kept, one stage earlier. |
| takeoff ramp: loss "small, labelled" | **3.0 m** long, **4.0 m/s²** (modelled) | Gives a lip speed about 1–2 m/s under the foot speed (well inside F6's "as much as 40 %"), and more than gravity and F15's friction alone (3.59 m/s²). |
| start poles "every 5 m" | **10, 15, 20, 25, 30 m** up the inrun from its foot | F11's research crew marked 10–40 m; five poles keep the bench readable and give one deck run below the window, one in it (25 m) and one past it (30 m). |
| design speed ≈ 10.0 m/s | **10.05 m/s** (the 25 m pole) | The top start inside the window; close to F6's 10.2 m/s. |
| run-out speed not set | **12.0 m/s** for the design run (a given reading), **9.0 m/s** for a slower run | 12.0 m/s is below the design run's 12.8 m/s touchdown speed and gives clean numbers (24.0 m, 4.0 s, ratio 16/9 with the 9.0 m/s run). |
| filmer: "a steady speed" | **9.0 m/s** | Gives +3.0 m/s and −1.5 m/s relative velocities, and the Engineer bench's 1.0 s and 2.0 s. |
| trap and lip of the brief's 8, 10, 11 m/s runs | the five poles' runs (A5) | The runs come from the poles, so every lip speed is a model output. |

**Numbers changed while drafting** (so no trap or final answer collides with another answer):

| First draft | Now | Why |
|---|---|---|
| `kc-t-3`: 8.0 → 2.0 m/s in 1.5 s (−4.0) | in 2.0 s (−3.0) | −4.0 m/s² was `t-acc-ramp`'s answer. |
| `kc-c-1`: 10.0 m/s at 2.5 m/s² (20 m) | at 2.0 m/s² (25 m) | 20 m was round B's `f-c-stop`. |
| `kc-g-1`: 2.0 → 8.0 m/s in 2.0 s (3.0) | 2.0 → 9.0 (3.5) | 3.0 m/s² was round C's `f-g-slope`. |
| `f-t-acc` rounds (−4.0 in A) | −4.5, −5.5, −5.0, −2.0 | −4.0 was a Lesson 1 answer. |
| `f-g-chord` round C 4.0 m/s | 4.5 m/s | 4.0 m/s was `g-vt-read`'s answer. |
| `f-g-area` round C 18.0 m | 20.0 m | 18.0 m was within `g-area-start`'s window (18.05). |
| `f-z-*` round A at 7.0 m/s | 7.5 m/s | 7.0 m/s's peak (0.240 m) was within the 0.01 m minimum window of `z-peak` (0.248 m). |
| `e-z-inv`: peak at 16 frames (10.15 m/s) | 15 frames (9.51 m/s) | 10.15 m/s was within `e-z-high`'s window (10.19). |
| `g-area-ramp` (the ramp's area, 3.0 m) and `g-area-total` (23.0 m) | `g-area-part` (7.5 m), `g-area-start` (18.05 m) | The old answers were the ramp's and poles' lengths, already on the board. |
| `v-ramp` (the ramp's components) | removed | Lesson 4's worked example shows them. |
| `z-just` trap 5.02 m | removed | It sat inside the 5.00 m trap's window, so the kit would never return its code. |
| Lesson 5's second worked example at 9.60 m/s (vₓ ≈ 9.13 m/s) | 9.70 m/s (vₓ ≈ 9.23, lands at 10.1 m) | Its vₓ showed the digits of `e-z-low`'s answer (9.13 m/s). |
| `z-just`: "A run at 9.13 m/s lands right on the knuckle…" | "A run at 9.15 m/s only just clears the knuckle…" | The prompt showed `e-z-low`'s answer; Go deeper (L5), `z-window`'s hint and `z-write`'s model answer no longer give the window's edges either. |
| zone bench slider in steps of 0.05 m/s | steps of 0.5 m/s (the pole presets set exact values) | Dragging to the band's edge would have given `e-z-low` and `e-z-high` within their windows. |
| `v-dvy`'s and `e-v-dv`'s "change in speed" 1.20 m/s (from the rounded speeds 11.2 and 10.0) | two traps: 1.09 m/s (from the components shown) and 1.13 m/s (from the exact speeds) | The trap now matches what a student gets from the numbers on screen. |

**Items checked by review rather than the script:** the written items' rubrics, and the wording of the choice items' wrong options as named misconceptions.


### A10.1 The scripts

Run in the folder that holds them: `REPO=<repository root> node check.mjs` (and `node extra.mjs`). `emit.mjs` wrote A7's tables from `items.mjs`. They import only the kit (`kinematics.js`, `vec.js`, `quantity.js`) and, in `check.mjs`, Soft Landings' `logic/model.js` for the comparison.

<details><summary><code>model.mjs</code></summary>

````js
// Landing Zone (ski-physics-u2-kinematics): the model (spec A5). Scratch copy for the spec's A10.
// Tabletop 4 at Cinder Peak Terrain Park (fictional). Uses the kit's kinematics.js and vec.js;
// touchdownOnProfile is the planned kit addition (B2), implemented here.
const root = process.env.REPO; if (!root) throw new Error('set REPO to the repository root');
export const K = await import(root + '/learning-lab/lesson-kit/kinematics.js');
export const V = await import(root + '/learning-lab/lesson-kit/vec.js');
export const Qk = await import(root + '/learning-lab/lesson-kit/quantity.js');
const { G, launch, velocity, position, peakHeight, timeToPeak, airtime, stoppingDistance, stoppingTime, fallTime, fallSpeed } = K;
export const RAD = Math.PI / 180;

// ---- planned kit addition: kinematics.js touchdownOnProfile(vx, vy, g, points)
// points: a ground profile as a polyline [{x, y}, …] from the launch point's x, in order of x; the last
// point may have x = Infinity (a level run-out). Returns the first touchdown after launch: { t, x, y, seg }
// (seg: the index of the segment it lands on), or null.
export function touchdownOnProfile(vx, vy, g, points) {
  let best = null;
  for (let i = 0; i < points.length - 1; i++) {
    const p = points[i], q = points[i + 1];
    const m = isFinite(q.x) ? (q.y - p.y) / (q.x - p.x) : 0;
    // vy t − g t²/2 = p.y + m (vx t − p.x)  →  (g/2) t² + (m vx − vy) t + (p.y − m p.x) = 0
    const A = g / 2, B = m * vx - vy, C = p.y - m * p.x, disc = B * B - 4 * A * C;
    if (disc < 0) continue;
    for (const t of [(-B - Math.sqrt(disc)) / (2 * A), (-B + Math.sqrt(disc)) / (2 * A)]) {
      if (!(t > 1e-9)) continue;
      const x = vx * t;
      if (x < p.x - 1e-9 || x > q.x + 1e-9) continue;
      if (!best || t < best.t) best = { t, x, y: vy * t - g * t * t / 2, seg: i };
    }
  }
  return best;
}

// ---- the given values (A5; Cinder Peak's shared numbers for Tabletop 4, owned by this unit)
export const TH = 18;                 // takeoff ramp and inrun angle (°)
export const A_IN = 2.5;              // inrun acceleration (m/s², modelled)
export const POLES = [10, 15, 20, 25, 30];   // start poles: metres up the inrun from its foot
export const RAMP = 3.0, A_RAMP = 4.0;       // takeoff ramp: 3.0 m along the snow; slows the skier at 4.0 m/s² (modelled)
export const TRAP = 1.0;              // speed trap: two gates 1.00 m apart, the second at the lip
export const DECK = 5.0, SLOPE = 27, DROP = 3.5;
export const SLOPE_END = DECK + DROP / Math.tan(SLOPE * RAD);       // 11.87 m
export const PROFILE = [{ x: 0, y: 0 }, { x: DECK, y: 0 }, { x: SLOPE_END, y: -DROP }, { x: Infinity, y: -DROP }];
export const ZONES = ['deck', 'landing slope', 'flat bottom'];
export const A_OUT = 3.0;             // run-out slowdown (m/s², modelled)
export const V_OUT = 12.0;            // the design run's speed onto the run-out (the second timing pair; fictional)
export const V_OUT_SLOW = 9.0, T_OUT_SLOW = 3.0;   // a slower run's run-out (Lesson 2's graph)
export const FILMER = 9.0;            // the filmer's steady speed on the run-out (A7)
export const SIDE_H = 3.5;            // the deck's side: 3.5 m above the run-out snow (= DROP)
export const FPS = 50;                // the crew's side-on camera (F13's research camera filmed at 50 fps)

export const footSpeed = d => Math.sqrt(2 * A_IN * d);
export const lipSpeedFromFoot = vb => Math.sqrt(vb * vb - 2 * A_RAMP * RAMP);
export const lipSpeed = d => lipSpeedFromFoot(footSpeed(d));
export const trapEntry = vl => Math.sqrt(vl * vl + 2 * A_RAMP * TRAP);
export const trapTime = vl => (trapEntry(vl) - vl) / A_RAMP;
export const inrunForLip = vl => (vl * vl + 2 * A_RAMP * RAMP) / (2 * A_IN);
export function fly(v) {
  const L = launch(v, TH), td = touchdownOnProfile(L.vx, L.vy, G, PROFILE), vel = velocity(L.vx, L.vy, td.t);
  return { v, vx: L.vx, vy: L.vy, ...td, zone: ZONES[td.seg], vT: V.vec(vel.x, vel.y), speed: Math.hypot(vel.x, vel.y), below: Math.atan2(-vel.y, vel.x) / RAD,
    peak: peakHeight(L.vy), tUp: timeToPeak(L.vy), tLip: airtime(L.vy, G, 0), xLip: L.vx * airtime(L.vy, G, 0) };
}
export function pole(d) {
  const vb = footSpeed(d), vl = lipSpeedFromFoot(vb), tt = trapTime(vl);
  return { d, vb, tIn: vb / A_IN, vl, tRamp: (vb - vl) / A_RAMP, vIn: trapEntry(vl), trapT: tt, trapAvg: TRAP / tt, ...fly(vl) };
}
export const RUNS = Object.fromEntries(POLES.map(d => [d, pole(d)]));
const edge = (lo, hi, test) => { for (let i = 0; i < 80; i++) { const m = (lo + hi) / 2; if (test(fly(m))) hi = m; else lo = m; } return hi; };
export const V_LOW = edge(7, 11, r => r.seg !== 0);    // ≈ 9.13 m/s: below, the deck
export const V_HIGH = edge(9.2, 13, r => r.seg === 2); // ≈ 10.19 m/s: above, the flat bottom
// closed forms for the two edges (checked against the bisection)
export const V_LOW_CF = Math.sqrt(DECK * G / Math.sin(2 * TH * RAD));
export const V_HIGH_CF = Math.sqrt(G * SLOPE_END ** 2 / (2 * Math.cos(TH * RAD) ** 2 * (SLOPE_END * Math.tan(TH * RAD) + DROP)));
export const D_LOW = inrunForLip(V_LOW), D_HIGH = inrunForLip(V_HIGH);

// displacement pole → lip (Lesson 4)
export const disp = d => V.add(V.fromPolar(d, -TH), V.fromPolar(RAMP, TH));
export { G };
export const sig3 = x => Number(Number(x).toPrecision(3));
export const s3 = x => { const v = Math.abs(x) < 1e-12 ? 0 : x; return (Math.abs(v) >= 1000 ? String(sig3(v)) : v.toPrecision(3)).replace('-', '−'); };
````

</details>

<details><summary><code>items.mjs</code></summary>

````js
// Landing Zone: every item (spec A7), its key computed from the model or from the values its prompt shows.
import * as M from './model.mjs';
const { RUNS, s3, G, RAD, K, V } = M;
const r4 = x => Number(x.toFixed(4));            // a trap time as the gates display it (0.0001 s)
const S = x => M.sig3(x);                         // a model value as a prompt shows it (3 s.f.)
const R15 = RUNS[15], R20 = RUNS[20], R25 = RUNS[25], R30 = RUNS[30], R10 = RUNS[10];
const deg = x => x / RAD, sin = d => Math.sin(d * RAD), cos = d => Math.cos(d * RAD), tan = d => Math.tan(d * RAD);
const atand = x => Math.atan(x) * 180 / Math.PI;
export const ITEMS = [];
const q = o => { ITEMS.push({ core: true, ...o }); };
const e = o => { ITEMS.push({ core: false, bench: true, level: 'Engineer', ...o }); };

// ================================================================ Lesson 1: Speed Trap (phys1.kinematics)
const T25 = r4(R25.trapT), T20 = r4(R20.trapT), T15 = r4(R15.trapT);
const avg25 = 1 / T25;
q({ id: 't-trap', L: 1, skill: 'average-velocity', level: 'Explore', type: 'quantity', unit: 'm/s',
  prompt: `The 25 m pole run crosses the speed trap’s two gates, 1.00 m apart, ${T25} s apart. Average velocity across the trap, positive in the direction of travel?`,
  ans: avg25, exact: R25.trapAvg, traps: [[T25, 'inverted-rate', 'That’s seconds per metre. Divide the distance by the time.']],
  hints: ['Average velocity = displacement ÷ time.', `1.00 m ÷ ${T25} s.`, 'In m/s, positive forward.'], sol: `1.00 m ÷ ${T25} s ≈ ${s3(avg25)} m/s.` });
q({ id: 't-steady', L: 1, skill: 'average-velocity', level: 'Explore', type: 'quantity', unit: 'm',
  prompt: 'A design paper reports a proposal (F8): the straight part of a takeoff should be at least the design speed times about 0.3 s. The paper’s own worked example has a design speed of 10.2 m/s (F6). How far does something moving at a steady 10.2 m/s go in 0.30 s?',
  ans: 10.2 * 0.3, traps: [[10.2 / 0.3, 'divided', 'Distance = speed × time: multiply.']],
  hints: ['Steady speed: distance = speed × time.', '10.2 × 0.30.', 'In metres.'], sol: '10.2 m/s × 0.30 s = 3.06 m. (A distance = speed × time example, not a design rule for any jump.)' });
const tHalf = T25 / 2, lipFromTrap = avg25 - M.A_RAMP * tHalf;
q({ id: 't-lip', L: 1, skill: 'instantaneous-velocity', level: 'Apply', type: 'quantity', unit: 'm/s',
  prompt: `The ramp slows the skier steadily, at 4.0 m/s², all the way across the trap. With a steady slowdown, the trap’s average (from ${T25} s) is the skier’s speed exactly halfway through those ${T25} s, and the skier reaches the lip ${r4(tHalf)} s after that halfway moment. Speed at the lip?`,
  ans: lipFromTrap, exact: R25.vl, traps: [[avg25, 'average-not-instant', 'That’s the trap’s average. The skier keeps slowing for another ' + r4(tHalf) + ' s.'], [avg25 + M.A_RAMP * tHalf, 'sign-flip', 'The skier is slowing down: subtract.']],
  hints: ['Start from the trap’s average speed.', `In ${r4(tHalf)} s at 4.0 m/s², the speed drops by 4.0 × ${r4(tHalf)}.`, `${s3(avg25)} − 4.0 × ${r4(tHalf)}.`],
  sol: `${s3(avg25)} − 4.0 × ${r4(tHalf)} ≈ ${s3(lipFromTrap)} m/s: a little less than the trap’s average.` });
q({ id: 't-acc-inrun', L: 1, skill: 'acceleration', level: 'Explore', type: 'quantity', unit: 'm/s^2',
  prompt: 'From rest at the 20 m pole, the skier reaches the foot of the takeoff ramp at 10.0 m/s, 4.0 s later. Acceleration on the inrun, positive in the direction of travel?',
  ans: 10 / 4, exact: M.A_IN, traps: [[40, 'multiplied', 'Divide the change in velocity by the time.'], [0.4, 'inverted-rate', 'That’s time ÷ velocity. Put the change in velocity on top.']],
  hints: ['a = change in velocity ÷ time.', '(10.0 − 0) ÷ 4.0.', 'In m/s².'], sol: '(10.0 − 0) m/s ÷ 4.0 s = 2.5 m/s².' });
const vb20 = 10.0, vl20s = S(R20.vl), tr20s = S(R20.tRamp), aRampShown = (vl20s - vb20) / tr20s;
q({ id: 't-acc-ramp', L: 1, skill: 'acceleration', level: 'Apply', type: 'quantity', unit: 'm/s^2',
  prompt: `Up the takeoff ramp, that skier slows from 10.0 m/s at the foot to ${vl20s} m/s at the lip in ${tr20s} s. Acceleration, positive in the direction of travel?`,
  ans: aRampShown, exact: -M.A_RAMP, traps: [[-aRampShown, 'sign-dropped', 'The skier is slowing while moving forward: the acceleration is negative.'], [(vl20s - vb20) * tr20s, 'multiplied', 'Divide the change in velocity by the time.']],
  hints: ['a = (v − v₀) ÷ t.', `(${vl20s} − 10.0) ÷ ${tr20s}.`, 'Slowing down while moving forward: the sign is negative.'], sol: `(${vl20s} − 10.0) ÷ ${tr20s} ≈ ${s3(aRampShown)} m/s²: the ramp’s modelled −4.0 m/s², to rounding.` });
q({ id: 't-hike-dist', L: 1, skill: 'distance-displacement', level: 'Explore', type: 'quantity', unit: 'm',
  prompt: 'Before the run, the test skier hikes 20.0 m up the edge of the inrun, from its foot to the 20 m pole, then skis 20.0 m back down to the foot. Distance travelled?',
  ans: 40, traps: [[0, 'displacement-for-distance', 'That’s the displacement. Distance adds up every metre travelled.']],
  hints: ['Distance counts every metre, whichever way.', 'Up, then down.', '20.0 + 20.0.'], sol: '20.0 m up + 20.0 m down = 40.0 m.' });
q({ id: 't-hike-disp', L: 1, skill: 'distance-displacement', level: 'Explore', type: 'quantity', unit: 'm',
  prompt: 'And the skier’s displacement, from the foot at the start of the hike to the foot at the end of the run?',
  ans: 0, traps: [[40, 'distance-for-displacement', 'That’s the distance. Displacement is where you ended up minus where you started.']],
  hints: ['Displacement = final position − starting position.', 'Where did they start? Where did they finish?', 'The same place.'], sol: 'They end where they started: displacement 0 m.' });
q({ id: 't-hike-speed', L: 1, skill: 'average-velocity', level: 'Apply', type: 'quantity', unit: 'm/s',
  prompt: 'The hike took 56.0 s and the run down 4.0 s. Average speed for the whole trip?',
  ans: 40 / 60, traps: [[0, 'velocity-for-speed', 'That’s the average velocity. Average speed = distance ÷ time.'], [5, 'one-piece', 'That’s the run down alone. Use the whole trip: 40.0 m in 60.0 s.']],
  hints: ['Average speed = distance ÷ time.', 'Total time: 56.0 + 4.0 s.', '40.0 ÷ 60.0.'], sol: '40.0 m ÷ 60.0 s ≈ 0.667 m/s.' });
q({ id: 't-hike-vel', L: 1, skill: 'average-velocity', level: 'Apply', type: 'quantity', unit: 'm/s',
  prompt: 'Average velocity for the whole trip?',
  ans: 0, traps: [[40 / 60, 'speed-for-velocity', 'That’s the average speed. Average velocity = displacement ÷ time.']],
  hints: ['Average velocity = displacement ÷ time.', 'The displacement is 0.', '0 ÷ 60.0.'], sol: '0 m ÷ 60.0 s = 0 m/s.' });
q({ id: 't-frame-pole', L: 1, skill: 'reference-frames', level: 'Apply', type: 'quantity', unit: 'm',
  prompt: 'Marlo measures positions up the inrun from its foot, positive uphill. The 25 m pole is at +25.0 m and the foot at 0. The skier’s displacement from the pole to the foot?',
  ans: -25, traps: [[25, 'sign-flip', 'In Marlo’s frame uphill is positive, and the skier moves downhill.']],
  hints: ['Displacement = final − start.', '0 − (+25.0).', 'Mind the sign.'], sol: '0 − 25.0 = −25.0 m: downhill, in a frame where uphill is positive.' });
const vb25s = S(R25.vb);
q({ id: 't-frame-vel', L: 1, skill: 'reference-frames', level: 'Apply', type: 'quantity', unit: 'm/s',
  prompt: `In the same uphill-positive frame, the skier reaches the foot at a speed of ${vb25s} m/s. Their velocity there?`,
  ans: -vb25s, exact: -R25.vb, traps: [[vb25s, 'sign-unchanged', 'The speed is the same, but this frame calls downhill negative.']],
  hints: ['Velocity is speed with a sign.', 'Which way is the skier going?', 'Downhill is negative here.'], sol: `−${vb25s} m/s: the same motion, described in a frame with uphill positive.` });
q({ id: 't-filmer', L: 1, skill: 'reference-frames', level: 'Engineer', type: 'quantity', unit: 'm/s',
  prompt: 'On the run-out, the crew’s filmer skis alongside at a steady 9.0 m/s, the same way as the skier. The skier passes them at 12.0 m/s. The skier’s velocity as the filmer sees it, positive forward?',
  ans: 12 - 9, traps: [[21, 'added-velocities', 'Subtract the filmer’s velocity: 12.0 − 9.0.'], [12, 'ground-frame', 'That’s the velocity the crew on the snow sees.']],
  hints: ['Relative velocity = the skier’s − the filmer’s.', '12.0 − 9.0.', 'Positive means the skier pulls ahead.'], sol: '12.0 − 9.0 = +3.0 m/s: the skier pulls ahead of the filmer.' });
q({ id: 't-filmer-later', L: 1, skill: 'reference-frames', level: 'Apply', type: 'choice',
  prompt: 'A few moments later the skier, still slowing, is at 7.5 m/s. The filmer still skis at 9.0 m/s. On the filmer’s camera, the skier…',
  options: [['drifts backward at 1.5 m/s', true], ['moves forward at 7.5 m/s', false, 'ground-frame'], ['moves forward at 1.5 m/s', false, 'sign-flip'], ['stays still', false, 'added-velocities']],
  hints: ['Relative velocity = skier − filmer.', '7.5 − 9.0.', 'A negative answer means backward.'], sol: '7.5 − 9.0 = −1.5 m/s: the filmer pulls ahead, so the skier drifts back in the shot.' });
q({ id: 't-write', L: 1, skill: 'instantaneous-velocity', level: 'Apply', type: 'written',
  prompt: 'Marlo asks: “The trap says one number and you say the lip speed is a bit lower. Who’s right?” Explain the difference between the trap’s reading and the speed at the lip. Then reflect: where else have you seen an average speed and a speed at one moment disagree?',
  rubric: 'the trap measures an average over 1 m; the skier slows across it; the lip speed is the speed at one instant, a little lower; both are right answers to different questions' });
// knowledge check
const T15avg = 1 / T15;
q({ id: 'kc-t-1', L: 1, skill: 'average-velocity', level: 'Explore', type: 'quantity', unit: 'm/s', kc: true,
  prompt: `The 15 m pole run crosses the same two gates ${T15} s apart. Average velocity across the trap?`, ans: T15avg, exact: R15.trapAvg,
  traps: [[T15, 'inverted-rate', 'Divide the distance by the time.']], hints: ['Displacement ÷ time.', `1.00 ÷ ${T15}.`, 'm/s.'], sol: `1.00 ÷ ${T15} ≈ ${s3(T15avg)} m/s.` });
q({ id: 'kc-t-2', L: 1, skill: 'distance-displacement', level: 'Explore', type: 'choice', kc: true,
  prompt: 'A skier skates 8 m forward along the flat, then 3 m back. Which is true?',
  options: [['distance 11 m, displacement +5 m', true], ['distance 5 m, displacement +11 m', false, 'distance-for-displacement'], ['distance 11 m, displacement +11 m', false, 'distance-for-displacement'], ['distance 5 m, displacement +5 m', false, 'displacement-for-distance']],
  hints: ['Distance adds every metre.', 'Displacement is end − start.', '8 + 3 and 8 − 3.'], sol: 'Distance 8 + 3 = 11 m; displacement 8 − 3 = +5 m.' });
q({ id: 'kc-t-3', L: 1, skill: 'acceleration', level: 'Apply', type: 'quantity', unit: 'm/s^2', kc: true,
  prompt: 'On a flat run-out, a skier slows from 8.0 m/s to 2.0 m/s in 2.0 s. Acceleration, positive forward?', ans: (2 - 8) / 2,
  traps: [[3, 'sign-dropped', 'Slowing while moving forward: negative.']], hints: ['(v − v₀) ÷ t.', '(2.0 − 8.0) ÷ 2.0.', 'Negative.'], sol: '(2.0 − 8.0) ÷ 2.0 = −3.0 m/s².' });
q({ id: 'kc-t-4', L: 1, skill: 'instantaneous-velocity', level: 'Apply', type: 'choice', kc: true,
  prompt: 'On a different jump, a skier is still speeding up as they cross a two-gate trap. Compared with the trap’s average, the speed at the second gate is…',
  options: [['higher', true], ['lower', false, 'average-not-instant'], ['the same', false, 'average-not-instant'], ['impossible to compare', false, 'average-not-instant']],
  hints: ['Which way is the speed changing?', 'The average sits between the speed at the first gate and the second.', 'Speeding up: the end is the fastest.'], sol: 'Higher: the skier is speeding up, so the last instant is faster than the average.' });

// ================================================================ Lesson 2: Lap Graphs (phys1.motion-graphs)
// inrun from the 20 m pole: s = ½ a t², v = a t (0–4.0 s); ramp 4.0–4.32 s
const sAt = t => 0.5 * M.A_IN * t * t;
q({ id: 'g-xt-shape', L: 2, skill: 'read-xt', level: 'Explore', type: 'choice',
  prompt: 'The x–t graph of the 20 m pole run’s inrun is a curve that gets steeper and steeper. What does that tell you?',
  options: [['the skier is speeding up', true], ['the skier is moving at a steady speed', false, 'wrong-graph'], ['the skier is slowing down', false, 'wrong-graph'], ['the inrun gets steeper', false, 'graph-as-picture']],
  hints: ['Slope of x–t = velocity.', 'Steeper means a bigger slope.', 'The velocity is growing.'], sol: 'The slope is the velocity, and it grows: the skier is speeding up. (The inrun itself is a straight 18° slope; the graph isn’t a picture of it.)' });
q({ id: 'g-xt-read', L: 2, skill: 'read-xt', level: 'Explore', type: 'quantity', unit: 'm',
  prompt: 'Read the inrun’s x–t graph (positions along the snow, measured from the pole). Where is the skier at t = 3.0 s?',
  ans: sAt(3), traps: [[M.A_IN * 9, 'no-half', 'Read the graph: ½ × 2.5 × 3.0² if you check it by the formula.'], [M.A_IN * 3, 'velocity-for-position', 'That’s the velocity at 3.0 s. Read the position.']],
  hints: ['Go up from 3.0 s to the curve.', 'Then across to the x-axis.', 'Check: x = ½at² = ½ × 2.5 × 3.0².'], sol: '½ × 2.5 × 3.0² = 11.25 m from the pole.' });
q({ id: 'g-chord', L: 2, skill: 'read-xt', level: 'Apply', type: 'quantity', unit: 'm/s',
  prompt: 'Slope of the chord on that x–t graph from t = 0 to t = 3.0 s?',
  ans: sAt(3) / 3, traps: [[M.A_IN * 3, 'tangent-not-chord', 'That’s the tangent’s slope at 3.0 s. The chord joins the two points.']],
  hints: ['A chord joins two points.', 'Rise ÷ run: (11.25 − 0) ÷ (3.0 − 0).', 'That’s the average velocity.'], sol: '11.25 m ÷ 3.0 s = 3.75 m/s, the average velocity over the first 3.0 s.' });
q({ id: 'g-tangent', L: 2, skill: 'read-xt', level: 'Apply', type: 'quantity', unit: 'm/s',
  prompt: `The tangent drawn at t = 3.0 s passes through (2.0 s, ${sAt(3) - 7.5} m) and (4.0 s, ${sAt(3) + 7.5} m). Velocity at 3.0 s?`,
  ans: 15 / 2, exact: M.A_IN * 3, traps: [[sAt(3) / 3, 'chord-not-tangent', 'That’s the chord from 0. Use the tangent’s two points.'], [(sAt(3) + 7.5) / 4, 'position-over-time', 'That’s one point’s x ÷ t. Use rise ÷ run between the two points.']],
  hints: ['Velocity at an instant = the tangent’s slope.', 'Rise: 18.75 − 3.75. Run: 4.0 − 2.0.', '15.0 ÷ 2.0.'], sol: '(18.75 − 3.75) ÷ (4.0 − 2.0) = 7.5 m/s.' });
q({ id: 'g-vt-read', L: 2, skill: 'read-vt', level: 'Explore', type: 'quantity', unit: 'm/s',
  prompt: 'On the inrun’s v–t graph, what is the skier’s speed at t = 1.6 s?', ans: M.A_IN * 1.6,
  traps: [[1.6, 'read-time-axis', 'That’s the time. Read the velocity axis.']], hints: ['Go up from 1.6 s to the line.', 'Then across to the v-axis.', 'Check: v = 2.5 × 1.6.'], sol: '2.5 × 1.6 = 4.0 m/s.' });
q({ id: 'g-vt-slope', L: 2, skill: 'read-vt', level: 'Apply', type: 'quantity', unit: 'm/s^2',
  prompt: 'A slower test run’s v–t graph on the run-out falls in a straight line from 9.0 m/s to 0 in 3.0 s. The skier’s acceleration, positive forward?',
  ans: -M.V_OUT_SLOW / M.T_OUT_SLOW, traps: [[3, 'sign-dropped', 'The line slopes down: the slope is negative.'], [13.5, 'area-not-slope', 'That’s the area. The slope is rise ÷ run.']],
  hints: ['Acceleration = slope of v–t.', '(0 − 9.0) ÷ 3.0.', 'Negative.'], sol: '(0 − 9.0) ÷ 3.0 = −3.0 m/s².' });
q({ id: 'g-area-runout', L: 2, skill: 'area-displacement', level: 'Apply', type: 'quantity', unit: 'm',
  prompt: 'How far did that slower run travel on the run-out before it stopped? Use the area under its v–t line.',
  ans: 0.5 * M.V_OUT_SLOW * M.T_OUT_SLOW, traps: [[M.V_OUT_SLOW * M.T_OUT_SLOW, 'rectangle-not-triangle', 'The area is a triangle: half of base × height.'], [-3, 'slope-not-area', 'That’s the slope. The distance is the area.']],
  hints: ['The area is a triangle.', '½ × base × height.', '½ × 3.0 × 9.0.'], sol: '½ × 3.0 s × 9.0 m/s = 13.5 m.' });
q({ id: 'g-area-part', L: 2, skill: 'area-displacement', level: 'Apply', type: 'quantity', unit: 'm',
  prompt: 'How far did the slower run travel in the first 1.0 s of its run-out, while its speed fell from 9.0 m/s to 6.0 m/s?',
  ans: 0.5 * (9 + 6) * 1, traps: [[6, 'one-piece', 'Add the triangle on top of the rectangle.'], [9, 'whole-rectangle', 'The line slopes down: use the average height, (9.0 + 6.0) ÷ 2.']],
  hints: ['The area is a trapezoid: a rectangle with a triangle on top.', '½ × (9.0 + 6.0) × 1.0.', 'In metres.'], sol: '½ × (9.0 + 6.0) × 1.0 = 7.5 m.' });
q({ id: 'g-area-start', L: 2, skill: 'area-displacement', level: 'Apply', type: 'quantity', unit: 'm',
  prompt: 'A test run from a start nobody wrote down: its v–t graph rises in a straight line from 0 to 9.5 m/s in 3.8 s, reaching the foot of the takeoff ramp. How far up the inrun did it start?',
  ans: 0.5 * 9.5 * 3.8, traps: [[9.5 * 3.8, 'rectangle-not-triangle', 'The area is a triangle: ½ × base × height.'], [9.5 / 3.8, 'slope-not-area', 'That’s the slope (the acceleration). The distance is the area.']],
  hints: ['Distance = area under v–t.', 'A triangle.', '½ × 3.8 × 9.5.'], sol: '½ × 3.8 s × 9.5 m/s = 18.05 m: between the 15 m and 20 m poles.' });
q({ id: 'g-at', L: 2, skill: 'sketch-graphs', level: 'Apply', type: 'choice',
  prompt: 'Which a–t graph matches the 20 m pole run from the pole to the lip?',
  options: [['a level line at +2.5 m/s², then a level line at −4.0 m/s²', true], ['a line rising from 0 to 10.0, then falling a little', false, 'wrong-graph'], ['a level line at +2.5 m/s², then a level line at 0', false, 'slowing-is-zero'], ['a curve that gets steeper', false, 'wrong-graph']],
  hints: ['a–t shows the acceleration at each moment.', 'Each stretch has one constant acceleration.', 'Inrun +2.5; ramp −4.0.'], sol: 'Two level lines: +2.5 m/s² on the inrun, −4.0 m/s² on the ramp. The rising-then-falling line is the v–t graph.' });
q({ id: 'g-sketch', L: 2, skill: 'sketch-graphs', level: 'Engineer', type: 'choice',
  prompt: 'Which x–t graph matches the run-out, from the moment the skier rolls onto the flat until they stop?',
  options: [['a curve rising less and less steeply, ending level', true], ['a straight rising line', false, 'wrong-graph'], ['a curve rising more and more steeply', false, 'wrong-graph'], ['a straight line sloping down to zero', false, 'graph-as-picture']],
  hints: ['Slope of x–t = velocity.', 'The velocity falls to zero.', 'So the slope shrinks to zero, but x still grows.'], sol: 'Position keeps growing, but more slowly, and the curve goes level when the skier stops.' });
q({ id: 'g-write', L: 2, skill: 'sketch-graphs', level: 'Apply', type: 'written',
  prompt: 'Marlo asks: “Tell me the lap’s story from the v–t graph alone.” Describe each stretch (inrun, ramp, run-out) by its slope and its area. Then reflect: which graph would you rather read as a coach, x–t or v–t, and why?',
  rubric: 'inrun: rising line (speeding up), area = inrun length; ramp: falling line (slowing), small area = ramp length; run-out: falling line to zero, area = stopping distance; slope = acceleration, area = distance' });
q({ id: 'kc-g-1', L: 2, skill: 'read-vt', level: 'Explore', type: 'quantity', unit: 'm/s^2', kc: true,
  prompt: 'A v–t line rises from 2.0 m/s to 9.0 m/s in 2.0 s. Acceleration?', ans: 3.5, traps: [[4.5, 'height-not-slope', 'That’s a height ÷ time. Use the change: (9.0 − 2.0) ÷ 2.0.'], [11, 'area-not-slope', 'That’s the area. The slope is rise ÷ run.']],
  hints: ['Slope = rise ÷ run.', '(9.0 − 2.0) ÷ 2.0.', 'm/s².'], sol: '7.0 ÷ 2.0 = 3.5 m/s².' });
q({ id: 'kc-g-2', L: 2, skill: 'area-displacement', level: 'Apply', type: 'quantity', unit: 'm', kc: true,
  prompt: 'A v–t line falls from 6.0 m/s to 0 in 4.0 s. Distance travelled?', ans: 12, traps: [[24, 'rectangle-not-triangle', 'Half of base × height.']],
  hints: ['Area = displacement.', 'A triangle.', '½ × 4.0 × 6.0.'], sol: '½ × 4.0 × 6.0 = 12 m.' });
q({ id: 'kc-g-3', L: 2, skill: 'sketch-graphs', level: 'Explore', type: 'choice', kc: true,
  prompt: 'A level line on a v–t graph means…', options: [['a steady speed', true], ['standing still', false, 'graph-as-picture'], ['speeding up', false, 'wrong-graph'], ['a flat piece of snow', false, 'graph-as-picture']],
  hints: ['Read the height: the velocity.', 'Level: the velocity isn’t changing.', 'Zero slope: zero acceleration.'], sol: 'A steady speed (it’s only standing still if the line is at 0).' });

// ================================================================ Lesson 3: Inrun to Run-out (phys1.accelerated-motion)
const vb15s = S(R15.vb), vl15fromShown = Math.sqrt(vb15s ** 2 - 2 * M.A_RAMP * M.RAMP), vl15s = S(vl15fromShown);
q({ id: 'c-choose', L: 3, skill: 'kinematic-equations', level: 'Explore', type: 'choice',
  prompt: 'On the inrun you know v₀ = 0, a = 2.5 m/s² and the distance. You want the speed at the foot. No time is given. Which equation?',
  options: [['v² = v₀² + 2aΔx', true], ['v = v₀ + at', false, 'wrong-equation'], ['Δx = v₀t + ½at²', false, 'wrong-equation'], ['Δx = ½(v₀ + v)t', false, 'wrong-equation']],
  hints: ['List what you know and what you want.', 'Which quantity is neither known nor wanted?', 'Pick the equation without t.'], sol: 'v² = v₀² + 2aΔx: it leaves out t, which you neither know nor need.' });
q({ id: 'c-foot', L: 3, skill: 'kinematic-equations', level: 'Explore', type: 'quantity', unit: 'm/s',
  prompt: 'From rest at the 15 m pole, the skier speeds up at 2.5 m/s² for 15.0 m. Speed at the foot of the takeoff ramp?',
  ans: R15.vb, traps: [[75, 'no-sqrt', 'That’s v². Take the square root.'], [Math.sqrt(2.5 * 15), 'forgot-2a', 'v² = 2aΔx: don’t forget the 2.'], [37.5, 'no-sqrt', 'That’s aΔx. v² = 2aΔx, then the square root.']],
  hints: ['v² = v₀² + 2aΔx.', 'v² = 0 + 2 × 2.5 × 15.0 = 75.', '√75.'], sol: `v = √(2 × 2.5 × 15.0) = √75 ≈ ${s3(R15.vb)} m/s.` });
q({ id: 'c-foot-t', L: 3, skill: 'kinematic-equations', level: 'Apply', type: 'quantity', unit: 's',
  prompt: `How long did that take, from the pole to the foot (${vb15s} m/s at 2.5 m/s²)?`,
  ans: vb15s / 2.5, exact: R15.tIn, traps: [[15 / 2.5, 'wrong-equation', '15.0 ÷ 2.5 divides a distance by an acceleration: that isn’t a time. Use v = v₀ + at.'], [vb15s * 2.5, 'multiplied', 't = v ÷ a.']],
  hints: ['v = v₀ + at.', `t = (${vb15s} − 0) ÷ 2.5.`, 'In seconds.'], sol: `${vb15s} ÷ 2.5 ≈ ${s3(vb15s / 2.5)} s.` });
q({ id: 'c-pole-for', L: 3, skill: 'kinematic-equations', level: 'Apply', type: 'quantity', unit: 'm',
  prompt: 'Which inrun length, from rest at 2.5 m/s², gives 9.0 m/s at the foot?',
  ans: 81 / 5, traps: [[81 / 2.5, 'forgot-2a', 'Δx = v² ÷ 2a: divide by 2 × 2.5.'], [9 / 2.5, 'time-for-distance', 'That’s the time, v ÷ a.']],
  hints: ['v² = 2aΔx, so Δx = v² ÷ 2a.', '9.0² = 81.', '81 ÷ 5.0.'], sol: '9.0² ÷ (2 × 2.5) = 81 ÷ 5.0 = 16.2 m up the inrun.' });
q({ id: 'c-lip', L: 3, skill: 'multi-stage', level: 'Apply', type: 'quantity', unit: 'm/s',
  prompt: `The 15 m pole run reaches the foot at ${vb15s} m/s, then climbs the 3.0 m takeoff ramp slowing at 4.0 m/s². Speed at the lip?`,
  ans: vl15fromShown, exact: R15.vl, traps: [[vb15s, 'one-stage', 'That’s the speed at the foot. Carry it up the ramp.'], [Math.sqrt(vb15s ** 2 + 24), 'sign-flip', 'The ramp slows the skier: a = −4.0 m/s².'], [vb15s - 4, 'v-minus-a', 'Speed and acceleration can’t be subtracted. Use v² = v₀² + 2aΔx.']],
  hints: ['Stage 2 starts with stage 1’s final speed.', 'v² = v₀² + 2aΔx with a = −4.0, Δx = 3.0.', `v² = ${vb15s}² − 24.`], sol: `v² = ${vb15s}² − 2 × 4.0 × 3.0 ≈ ${s3(vl15fromShown ** 2)}, so v ≈ ${s3(vl15fromShown)} m/s.` });
const tTot15 = vb15s / 2.5 + (vb15s - vl15s) / 4;
q({ id: 'c-multi-t', L: 3, skill: 'multi-stage', level: 'Engineer', type: 'quantity', unit: 's',
  prompt: `Total time from the 15 m pole to the lip? (Foot: ${vb15s} m/s; lip: ${vl15s} m/s.)`,
  ans: tTot15, exact: R15.tIn + R15.tRamp, traps: [[vb15s / 2.5, 'one-stage', 'Add the time on the ramp.'], [(vb15s - vl15s) / 4, 'one-stage', 'Add the time on the inrun.']],
  hints: ['Two stages, two times.', `Inrun: ${vb15s} ÷ 2.5. Ramp: (${vb15s} − ${vl15s}) ÷ 4.0.`, 'Add them.'], sol: `${s3(vb15s / 2.5)} + ${s3((vb15s - vl15s) / 4)} ≈ ${s3(tTot15)} s.` });
q({ id: 'c-stop', L: 3, skill: 'stopping-distance', level: 'Explore', type: 'quantity', unit: 'm',
  prompt: 'The design run (the 25 m pole) rolls onto the flat run-out at 12.0 m/s and slows steadily at 3.0 m/s² (modelled). Stopping distance?',
  ans: K.stoppingDistance(12, 3), traps: [[48, 'forgot-2a', 'd = v² ÷ 2a: divide by 2 × 3.0.'], [4, 'time-for-distance', 'That’s the time to stop, v ÷ a.']],
  hints: ['v² = v₀² + 2aΔx, with v = 0.', 'Δx = v₀² ÷ 2a.', '144 ÷ 6.0.'], sol: '12.0² ÷ (2 × 3.0) = 144 ÷ 6.0 = 24.0 m.' });
q({ id: 'c-stop-t', L: 3, skill: 'kinematic-equations', level: 'Explore', type: 'quantity', unit: 's',
  prompt: 'How long does that stop take?', ans: K.stoppingTime(12, 3), traps: [[36, 'multiplied', 't = v ÷ a.'], [0.25, 'inverted-rate', 'That’s a ÷ v.']],
  hints: ['v = v₀ + at, with v = 0.', 't = 12.0 ÷ 3.0.', 'In seconds.'], sol: '12.0 ÷ 3.0 = 4.0 s.' });
q({ id: 'c-ratio', L: 3, skill: 'stopping-distance', level: 'Apply', type: 'number',
  prompt: 'The slower run reached the run-out at 9.0 m/s and stopped in 13.5 m (Lesson 2). The design run reaches it at 12.0 m/s with the same slowdown. How many times as far does it need? (A plain number.)',
  ans: (12 / 9) ** 2, traps: [[12 / 9, 'linear-in-v', 'Stopping distance grows with v², not v.'], [24 - 13.5, 'difference-for-ratio', '“How many times” divides.']],
  hints: ['d ∝ v².', 'Speed ratio 12.0 ÷ 9.0.', 'Square it.'], sol: '(12.0 ÷ 9.0)² = 16/9 ≈ 1.78: 13.5 × 1.78 = 24.0 m.' });
q({ id: 'c-why', L: 3, skill: 'stopping-distance', level: 'Apply', type: 'choice',
  prompt: 'Why does the stopping distance grow faster than the speed?',
  options: [['a faster skier needs more time to stop and covers more ground each second', true], ['a faster skier has a smaller deceleration', false, 'decel-changes'], ['the run-out is steeper at speed', false, 'decel-changes'], ['it doesn’t: double the speed, double the distance', false, 'linear-in-v']],
  hints: ['Time to stop = v ÷ a.', 'Average speed while stopping = v ÷ 2.', 'Distance = (v ÷ 2) × (v ÷ a).'], sol: 'Twice the speed takes twice as long to stop, at twice the average speed: four times the distance.' });
const tFall = K.fallTime(M.SIDE_H), vFall = K.fallSpeed(M.SIDE_H);
q({ id: 'c-fall-t', L: 3, skill: 'free-fall', level: 'Explore', type: 'quantity', unit: 's',
  prompt: 'Marlo drops a snowball from the side of Tabletop 4’s deck, 3.5 m above the run-out snow. Ignoring air, how long does it fall?',
  ans: tFall, traps: [[Math.sqrt(3.5 / 9.8), 'no-two', 't = √(2h ÷ g).'], [3.5 / 9.8, 'no-sqrt', 'Take the square root.']],
  hints: ['From rest: h = ½gt².', 't = √(2h ÷ g).', '√(7.0 ÷ 9.8).'], sol: `√(2 × 3.5 ÷ 9.8) ≈ ${s3(tFall)} s.` });
q({ id: 'c-fall-v', L: 3, skill: 'free-fall', level: 'Apply', type: 'quantity', unit: 'm/s',
  prompt: `How fast is it falling when it reaches the snow (${s3(tFall)} s later)?`, ans: 9.8 * S(tFall), exact: vFall,
  traps: [[9.8 * S(tFall) / 2, 'average-speed', 'That’s the average speed of the fall. The final speed is g × t.'], [9.8 * 3.5, 'no-sqrt', 'v = √(2gh), or g × t.'], [9.8, 'g-is-speed', 'g is an acceleration. Multiply by the time.']],
  hints: ['v = v₀ + gt, from rest.', `9.8 × ${s3(tFall)}.`, 'Or √(2gh).'], sol: `9.8 × ${s3(tFall)} ≈ ${s3(9.8 * S(tFall))} m/s.` });
q({ id: 'c-write', L: 3, skill: 'multi-stage', level: 'Apply', type: 'written',
  prompt: 'Marlo asks: “If we moved the start 5 m higher, would the skier reach the lip 5 m/s faster?” Use the two stages (inrun, ramp) to explain why not. Then reflect: which stage was easiest to get wrong, and why?',
  rubric: 'speed depends on √(distance), not distance; v² grows by 2a × 5 = 25 m²/s² on the inrun; the ramp then takes 24 m²/s² off v²; e.g. 20 m → 8.72 m/s, 25 m → 10.05 m/s: about 1.3 m/s more' });
q({ id: 'kc-c-1', L: 3, skill: 'stopping-distance', level: 'Explore', type: 'quantity', unit: 'm', kc: true,
  prompt: 'A skier at 10.0 m/s slows steadily at 2.0 m/s². Stopping distance?', ans: 25, traps: [[50, 'forgot-2a', 'Divide by 2a.'], [5, 'time-for-distance', 'That’s the time.']],
  hints: ['d = v² ÷ 2a.', '100 ÷ 4.0.', 'm.'], sol: '100 ÷ 4.0 = 25 m.' });
q({ id: 'kc-c-2', L: 3, skill: 'free-fall', level: 'Apply', type: 'quantity', unit: 'm', kc: true,
  prompt: 'A dropped glove falls for 0.60 s. How far?', ans: 0.5 * 9.8 * 0.36, traps: [[9.8 * 0.36, 'no-half', 'h = ½gt².'], [9.8 * 0.6, 'velocity-for-distance', 'That’s its speed, g × t.']],
  hints: ['h = ½gt².', '½ × 9.8 × 0.60².', 'm.'], sol: '½ × 9.8 × 0.36 ≈ 1.76 m.' });
q({ id: 'kc-c-3', L: 3, skill: 'multi-stage', level: 'Apply', type: 'choice', kc: true,
  prompt: 'In a two-stage problem, what links the stages?',
  options: [['the speed at the end of stage 1 is the starting speed of stage 2', true], ['both stages have the same acceleration', false, 'one-stage'], ['both stages take the same time', false, 'one-stage'], ['the distances are equal', false, 'one-stage']],
  hints: ['Where do the stages meet?', 'What does the skier carry across?', 'Their speed.'], sol: 'The speed where they meet: stage 1’s final speed is stage 2’s v₀.' });

// ================================================================ Lesson 4: Arrows at the Lip (phys1.vectors)
const inr = V.fromPolar(25, -M.TH), rmp = V.fromPolar(M.RAMP, M.TH), D25 = M.disp(25);
const inxS = S(inr.x), inyS = S(inr.y), rxS = S(rmp.x), ryS = S(rmp.y), sumx = inxS + rxS, sumy = inyS + ryS;
q({ id: 'v-scalar', L: 4, skill: 'scalars-vectors', level: 'Explore', type: 'multi',
  prompt: 'Tick every vector.',
  options: [['the displacement from the 25 m pole to the lip', true], ['the skier’s velocity at the lip', true], ['the acceleration on the run-out', true], ['the trap time, 0.0976 s', false, 'scalar-for-vector'], ['the 28.0 m skied along the snow', false, 'scalar-for-vector'], ['a speed of 12.0 m/s', false, 'scalar-for-vector']],
  hints: ['Does it have a direction?', 'Time, distance and speed are sizes only.', 'Three are vectors.'], sol: 'Displacement, velocity and acceleration have directions. Time, distance and speed don’t.' });
q({ id: 'v-in-x', L: 4, skill: 'components', level: 'Explore', type: 'quantity', unit: 'm',
  prompt: 'The inrun from the 25 m pole is 25.0 m along the snow, 18° below horizontal. Its across component?', ans: inr.x,
  traps: [[-inr.y, 'sin-cos-swap', 'That’s the up-down part. Across goes with cos.'], [25, 'magnitude-for-component', 'That’s the whole arrow.']],
  hints: ['Across is next to the 18° angle.', 'cos goes with the side next to the angle.', '25.0 cos 18°.'], sol: `25.0 cos 18° ≈ ${s3(inr.x)} m.` });
q({ id: 'v-in-y', L: 4, skill: 'components', level: 'Apply', type: 'quantity', unit: 'm',
  prompt: 'Its vertical component, positive up?', ans: inr.y,
  traps: [[-inr.y, 'sign-dropped', 'The inrun goes down: negative when up is positive.'], [-inr.x, 'sin-cos-swap', 'Up-down goes with sin.']],
  hints: ['Opposite the angle: sin.', '25.0 sin 18°.', 'Down is negative.'], sol: `−25.0 sin 18° ≈ ${s3(inr.y)} m.` });
q({ id: 'v-sum-x', L: 4, skill: 'add-vectors', level: 'Apply', type: 'quantity', unit: 'm',
  prompt: `Add the inrun (${inxS}, ${inyS}) m and the ramp (${rxS}, ${ryS}) m. Across component of the displacement from the pole to the lip?`, ans: sumx, exact: D25.x,
  traps: [[inxS - rxS, 'subtracted', 'Both go forward: add the across parts.']],
  hints: ['Tip to tail: add the components.', `${inxS} + ${rxS}.`, 'm.'], sol: `${inxS} + ${rxS} = ${s3(sumx)} m.` });
q({ id: 'v-sum-y', L: 4, skill: 'add-vectors', level: 'Apply', type: 'quantity', unit: 'm',
  prompt: 'And its vertical component, positive up?', ans: sumy, exact: D25.y,
  traps: [[inyS - ryS, 'sign-dropped', 'The ramp’s part is up (+' + ryS + '): add it.'], [-inyS + ryS, 'sign-flip', 'The inrun’s part is down: negative.']],
  hints: ['Add the up parts, with signs.', `${inyS} + ${ryS}.`, 'Negative: the lip is below the pole.'], sol: `${inyS} + ${ryS} = ${s3(sumy)} m.` });
const sxS = S(D25.x), syS = S(D25.y), magS = Math.hypot(sxS, syS), angS = atand(-syS / sxS);
q({ id: 'v-sum-mag', L: 4, skill: 'resultant', level: 'Engineer', type: 'quantity', unit: 'm',
  prompt: `The displacement is (${sxS}, ${syS}) m. Its size?`, ans: magS, exact: V.mag(D25),
  traps: [[sxS - syS, 'added-components', 'Use Pythagoras, not a sum.'], [28, 'distance-for-displacement', 'That’s the distance along the snow. Displacement is the straight line.']],
  hints: ['√(across² + up²).', `√(${sxS}² + ${(-syS)}²).`, 'm.'], sol: `√(${sxS}² + ${-syS}²) ≈ ${s3(magS)} m: shorter than the 28.0 m skied.` });
q({ id: 'v-sum-angle', L: 4, skill: 'resultant', level: 'Engineer', type: 'quantity', unit: 'deg',
  prompt: 'Its direction, in degrees below horizontal?', ans: angS, exact: atand(-D25.y / D25.x),
  traps: [[90 - angS, 'angle-from-vertical', 'Measure from the horizontal.'], [18, 'one-piece', '18° is the inrun alone. The ramp bends the total.']],
  hints: ['tan θ = down ÷ across.', `tan⁻¹(${-syS} ÷ ${sxS}).`, 'Below horizontal.'], sol: `tan⁻¹(${-syS} ÷ ${sxS}) ≈ ${s3(angS)}° below horizontal.` });
const vf = V.fromPolar(R25.vb, -M.TH), vlip = V.fromPolar(R25.vl, M.TH);
const vfyS = S(vf.y), vlyS = S(vlip.y), vfxS = S(vf.x), vlxS = S(vlip.x);
const dSpeed = Math.hypot(vfxS, vfyS) - Math.hypot(vlxS, vlyS);
q({ id: 'v-dvy', L: 4, skill: 'add-vectors', level: 'Apply', type: 'quantity', unit: 'm/s',
  prompt: `At the foot, the design run moves at (${vfxS}, ${vfyS}) m/s; at the lip, at (${vlxS}, ${vlyS}) m/s (the curve at the foot turns the skier upward). Change in the vertical velocity, positive up?`,
  ans: vlyS - vfyS, exact: vlip.y - vf.y, traps: [[vlyS + vfyS, 'sign-dropped', 'Subtract the starting value: ' + vlyS + ' − (' + vfyS + ').'], [-dSpeed, 'speed-not-velocity', 'That’s the change in speed. The velocity also turned.'], [R25.vl - R25.vb, 'speed-not-velocity', 'That’s the change in speed. The velocity also turned.']],
  hints: ['Change = final − starting.', `${vlyS} − (${vfyS}).`, 'Minus a negative is plus.'], sol: `${vlyS} − (${vfyS}) = +${s3(vlyS - vfyS)} m/s, though the speed fell by only ${s3(dSpeed)} m/s.` });
const tvx = S(R25.vx), tvy = S(R25.vT.y), tsp = Math.hypot(tvx, tvy), tang = atand(-tvy / tvx);
q({ id: 'v-touch', L: 4, skill: 'resultant', level: 'Apply', type: 'quantity', unit: 'm/s',
  prompt: `The crew’s camera shows the design run touching down with velocity components (${tvx}, ${tvy}) m/s. Touchdown speed?`, ans: tsp, exact: R25.speed,
  traps: [[tvx - tvy, 'added-components', 'Use Pythagoras.'], [S(R25.vl), 'same-speed', 'That’s the lip speed. The skier fell and sped up.']],
  hints: ['√(across² + up²).', `√(${tvx}² + ${-tvy}²).`, 'm/s.'], sol: `√(${tvx}² + ${-tvy}²) ≈ ${s3(tsp)} m/s.` });
q({ id: 'v-touch-angle', L: 4, skill: 'resultant', level: 'Apply', type: 'quantity', unit: 'deg',
  prompt: 'Its direction, in degrees below horizontal?', ans: tang, exact: R25.below,
  traps: [[90 - tang, 'angle-from-vertical', 'Measure from the horizontal.'], [18, 'same-angle', 'It leaves at 18° but lands lower, so it comes down steeper.']],
  hints: ['tan θ = down ÷ across.', `tan⁻¹(${-tvy} ÷ ${tvx}).`, 'Below horizontal.'], sol: `tan⁻¹(${-tvy} ÷ ${tvx}) ≈ ${s3(tang)}° below horizontal.` });
q({ id: 'v-write', L: 4, skill: 'scalars-vectors', level: 'Apply', type: 'written',
  prompt: 'Marlo asks: “Between the foot and the lip the skier lost about a metre per second. Did their velocity change by about a metre per second?” Explain with the arrows. Then reflect: where in skiing does direction matter as much as speed?',
  rubric: 'the speed fell a little but the direction turned from 18° down to 18° up; the vertical velocity changed by about 6.6 m/s; velocity is a vector, so a turn is a change' });
q({ id: 'kc-v-1', L: 4, skill: 'scalars-vectors', level: 'Explore', type: 'choice', kc: true,
  prompt: 'Which is a vector?', options: [['12.0 m/s forward', true], ['12.0 m/s', false, 'vector-for-scalar'], ['24.0 m', false, 'vector-for-scalar'], ['4.0 s', false, 'vector-for-scalar']],
  hints: ['Look for a direction.', 'Only one has one.', '“Forward”.'], sol: '12.0 m/s forward: a speed with a direction is a velocity.' });
q({ id: 'kc-v-2', L: 4, skill: 'components', level: 'Apply', type: 'quantity', unit: 'm/s', kc: true,
  prompt: 'A velocity of 10.0 m/s at 30° above horizontal. Across component?', ans: 10 * cos(30),
  traps: [[5, 'sin-cos-swap', 'Across goes with cos.'], [10, 'magnitude-for-component', 'That’s the whole arrow.']], hints: ['Next to the angle: cos.', '10.0 cos 30°.', 'm/s.'], sol: '10.0 cos 30° ≈ 8.66 m/s.' });
q({ id: 'kc-v-3', L: 4, skill: 'resultant', level: 'Apply', type: 'quantity', unit: 'm', kc: true,
  prompt: 'A displacement of 6.0 m across and 8.0 m down. Its size?', ans: 10, traps: [[14, 'added-components', 'Use Pythagoras.']],
  hints: ['√(6.0² + 8.0²).', '√100.', 'm.'], sol: '√(36 + 64) = 10 m.' });

// ================================================================ Lesson 5: Landing Zones (phys1.projectile-motion)
const vl15S = S(R15.vl), L15 = K.launch(vl15S, M.TH), vx15 = S(L15.vx), vy15 = S(L15.vy);
q({ id: 'z-indep', L: 5, skill: 'independence', level: 'Explore', type: 'choice',
  prompt: 'The crew films the air side-on at 50 frames per second. Every 5 frames (0.10 s), they mark the skier’s x. The gaps between those marks…',
  options: [['stay the same', true], ['shrink, because the skier slows in the air', false, 'motion-needs-force'], ['grow, because gravity speeds the skier up', false, 'gravity-across'], ['shrink on the way up and grow on the way down', false, 'horizontal-sets-time']],
  hints: ['What acts on the skier in the air, in the model?', 'Only g, straight down.', 'Nothing changes the across speed.'], sol: 'They stay the same: nothing pushes across in the model, so vₓ is constant.' });
q({ id: 'z-comp-x', L: 5, skill: 'components', level: 'Explore', type: 'quantity', unit: 'm/s',
  prompt: `The 15 m pole run leaves the lip at ${vl15S} m/s, 18° above horizontal (no pop: along the ramp). Across component?`, ans: L15.vx, exact: R15.vx,
  traps: [[L15.vy, 'sin-cos-swap', 'That’s the up part. Across goes with cos.'], [vl15S, 'magnitude-for-component', 'That’s the whole speed.']],
  hints: ['Across: cos.', `${vl15S} cos 18°.`, 'm/s.'], sol: `${vl15S} cos 18° ≈ ${s3(L15.vx)} m/s.` });
q({ id: 'z-comp-y', L: 5, skill: 'components', level: 'Explore', type: 'quantity', unit: 'm/s',
  prompt: 'Its up component?', ans: L15.vy, exact: R15.vy, traps: [[L15.vx, 'sin-cos-swap', 'Up goes with sin.']],
  hints: ['Up: sin.', `${vl15S} sin 18°.`, 'm/s.'], sol: `${vl15S} sin 18° ≈ ${s3(L15.vy)} m/s.` });
q({ id: 'z-strobe', L: 5, skill: 'independence', level: 'Apply', type: 'quantity', unit: 'm',
  prompt: `So how far apart are the x marks, every 0.10 s (vₓ = ${vx15} m/s)?`, ans: vx15 * 0.1, exact: R15.vx * 0.1,
  traps: [[vx15, 'per-second', 'That’s the distance in 1 s. The marks are 0.10 s apart.']], hints: ['Across is steady.', 'Distance = vₓ × t.', `${vx15} × 0.10.`], sol: `${vx15} × 0.10 ≈ ${s3(vx15 * 0.1)} m, every gap.` });
const tup15 = vy15 / 9.8, pk15 = vy15 ** 2 / 19.6, air15 = 2 * vy15 / 9.8, x15 = vx15 * air15;
q({ id: 'z-tup', L: 5, skill: 'flight', level: 'Apply', type: 'quantity', unit: 's',
  prompt: `With v_y = ${vy15} m/s at takeoff, how long until the peak?`, ans: tup15, exact: R15.tUp,
  traps: [[2 * tup15, 'full-flight', 'That’s the whole flight back to lip height. The peak is halfway.'], [vl15S / 9.8, 'speed-not-component', 'Use the up component, not the speed.']],
  hints: ['At the peak, v_y = 0.', 't = v_y ÷ g.', `${vy15} ÷ 9.8.`], sol: `${vy15} ÷ 9.8 ≈ ${s3(tup15)} s.` });
q({ id: 'z-peak', L: 5, skill: 'flight', level: 'Apply', type: 'quantity', unit: 'm',
  prompt: 'How high above the lip is the peak?', ans: pk15, exact: R15.peak,
  traps: [[vy15 ** 2 / 9.8, 'no-two', 'Divide by 2g.'], [vl15S ** 2 / 19.6, 'speed-not-component', 'Use v_y, not the speed.']],
  hints: ['h = v_y² ÷ 2g.', `${vy15}² ÷ 19.6.`, 'm.'], sol: `${vy15}² ÷ 19.6 ≈ ${s3(pk15)} m.` });
q({ id: 'z-airtime', L: 5, skill: 'flight', level: 'Apply', type: 'quantity', unit: 's',
  prompt: 'The deck is at lip height. How long until the skier is back at lip height?', ans: air15, exact: R15.tLip,
  traps: [[tup15, 'half-flight', 'That’s only up to the peak. Down takes as long again.']],
  hints: ['Up and down to the same height take equal times.', '2 × t_up.', `2 × ${vy15} ÷ 9.8.`], sol: `2 × ${vy15} ÷ 9.8 ≈ ${s3(air15)} s.` });
q({ id: 'z-deck-x', L: 5, skill: 'predict-landing', level: 'Apply', type: 'quantity', unit: 'm',
  prompt: `Where does the 15 m pole run land: how far from the lip? (vₓ = ${vx15} m/s; the deck is 5.0 m long.)`, ans: x15, exact: R15.x,
  traps: [[vx15 * tup15, 'half-flight', 'That’s where the peak is. Use the whole airtime.'], [5, 'knuckle-not-landing', 'The knuckle is where the deck ends, not where this skier lands.']],
  hints: ['Lip height again after the airtime.', 'x = vₓ × airtime.', 'Is it less than 5.0 m? Then it’s on the deck.'], sol: `${vx15} × ${s3(air15)} ≈ ${s3(x15)} m: on the deck, short of the knuckle.` });
const vx25 = S(R25.vx), vy25 = S(R25.vy), xLip25 = vx25 * 2 * vy25 / 9.8;
q({ id: 'z-clear', L: 5, skill: 'predict-landing', level: 'Apply', type: 'quantity', unit: 'm',
  prompt: `The design run leaves the lip at (${vx25}, ${vy25}) m/s. If the deck went on for ever, how far out would it come back to lip height?`, ans: xLip25, exact: R25.xLip,
  traps: [[vx25 * vy25 / 9.8, 'half-flight', 'Use the whole airtime, 2v_y ÷ g.']],
  hints: ['Airtime to lip height: 2v_y ÷ g.', 'x = vₓ × airtime.', `${vx25} × 2 × ${vy25} ÷ 9.8.`], sol: `${vx25} × ${s3(2 * vy25 / 9.8)} ≈ ${s3(xLip25)} m: past the 5.0 m knuckle, so the skier clears the deck and comes down on the landing slope.` });
// slope touchdown from shown values: (g/2)t² + (m vx − vy)t − m·DECK... with m = −tan27, line y = −tan27 (x − 5)
const mS = -Math.tan(M.SLOPE * RAD), tdS = M.touchdownOnProfile(vx25, vy25, 9.8, M.PROFILE);
q({ id: 'z-slope-t', L: 5, skill: 'predict-landing', level: 'Engineer', type: 'quantity', unit: 's',
  prompt: `The landing slope starts at the knuckle (5.0 m out, at lip height) and drops at 27°: y = −tan 27° × (x − 5.0). With x = ${vx25}t and y = ${vy25}t − 4.9t², when does the design run touch down?`,
  ans: tdS.t, exact: R25.t, traps: [[2 * vy25 / 9.8, 'level-landing', 'That’s when it’s back at lip height. The slope is lower, so it flies longer.'], [K.airtime(vy25, 9.8, -M.DROP), 'flat-not-slope', 'That’s the time to the flat bottom. It meets the slope first.'], [2.548 / (4.9 * tdS.t), 'earlier-root', 'That root is where the path crosses the slope’s line extended back over the deck, before the knuckle. Take the later one.']],
  hints: ['Set the skier’s y equal to the slope’s y.', `${vy25}t − 4.9t² = −0.5095 × (${vx25}t − 5.0).`, 'Solve the quadratic. Both roots are positive: the earlier one is over the deck, where there is no slope, so take the later one.'], sol: `4.9t² − (${vy25} + 0.5095 × ${vx25})t − 2.548 = 0 → t ≈ ${s3(tdS.t)} s.` });
q({ id: 'z-slope-x', L: 5, skill: 'predict-landing', level: 'Engineer', type: 'quantity', unit: 'm',
  prompt: `So how far from the lip does it touch down (vₓ = ${vx25} m/s)?`, ans: vx25 * S(tdS.t), exact: R25.x,
  traps: [[xLip25, 'level-landing', 'That’s at lip height. Use the touchdown time.'], [M.SLOPE_END, 'slope-end', 'That’s the bottom of the slope. Use x = vₓt.']],
  hints: ['x = vₓ × t.', `${vx25} × ${s3(tdS.t)}.`, 'Check it’s between 5.0 and 11.9 m.'], sol: `${vx25} × ${s3(tdS.t)} ≈ ${s3(vx25 * S(tdS.t))} m: on the landing slope, before it meets the flat at 11.9 m.` });
const vx30 = S(R30.vx), vy30 = S(R30.vy), tf30 = (vy30 + Math.sqrt(vy30 ** 2 + 2 * 9.8 * 3.5)) / 9.8;
q({ id: 'z-flat-t', L: 5, skill: 'predict-landing', level: 'Engineer', type: 'quantity', unit: 's',
  prompt: `The 30 m pole run leaves at (${vx30}, ${vy30}) m/s and flies past the end of the slope. How long until it reaches the flat bottom, 3.5 m below the lip?`, ans: tf30, exact: R30.t,
  traps: [[2 * vy30 / 9.8, 'level-landing', 'The flat bottom is 3.5 m below the lip.'], [Math.sqrt(7 / 9.8), 'no-launch', 'That’s a drop from rest. The skier starts moving up.']],
  hints: [`${vy30}t − 4.9t² = −3.5.`, '4.9t² − ' + vy30 + 't − 3.5 = 0.', 'The positive root.'], sol: `t = (${vy30} + √(${vy30}² + 68.6)) ÷ 9.8 ≈ ${s3(tf30)} s.` });
q({ id: 'z-flat-x', L: 5, skill: 'predict-landing', level: 'Apply', type: 'quantity', unit: 'm',
  prompt: `How far from the lip does it land (vₓ = ${vx30} m/s, ${s3(tf30)} s)?`, ans: vx30 * S(tf30), exact: R30.x,
  traps: [[M.SLOPE_END, 'slope-end', 'That’s where the slope meets the flat.']],
  hints: ['x = vₓ × t.', `${vx30} × ${s3(tf30)}.`, 'More than 11.9 m: the flat.'], sol: `${vx30} × ${s3(tf30)} ≈ ${s3(vx30 * S(tf30))} m, on the flat bottom past the slope.` });
q({ id: 'z-window', L: 5, skill: 'launch-variables', level: 'Apply', type: 'choice',
  prompt: 'The zone bench shows the five start poles. On how many does the model put the skier on the landing slope?',
  options: [['one', true], ['two', false, 'window-wide'], ['three', false, 'window-wide'], ['all five', false, 'window-wide']],
  hints: ['Drag through the poles on the zone bench.', 'Watch which zone the bench names for each pole.', 'Only the 25 m pole is in that window.'], sol: 'One: only the 25 m pole. 10, 15 and 20 m land on the deck; 30 m lands on the flat. The window is narrow.' });
const R1 = vx15 * air15, v2 = 2 * vl15S;
q({ id: 'z-double', L: 5, skill: 'launch-variables', level: 'Apply', type: 'number',
  prompt: 'On a long enough deck, how many times as far does a skier go (back to lip height) if they leave the same 18° lip at twice the speed? (A plain number.)',
  ans: 4, traps: [[2, 'range-linear-in-v', 'Twice vₓ and twice the airtime: 2 × 2.']],
  hints: ['vₓ doubles.', 'v_y doubles, so the airtime doubles too.', '2 × 2.'], sol: 'Twice the across speed for twice as long: 4 times as far (range ∝ v²).' });
const just = M.fly(9.15);
q({ id: 'z-just', L: 5, skill: 'launch-variables', level: 'Engineer', type: 'quantity', unit: 'm',
  prompt: `A run at 9.15 m/s only just clears the knuckle, 5.0 m out. Where does it land? (It touches down ${s3(just.t)} s after takeoff; vₓ = ${s3(just.vx)} m/s.)`,
  ans: S(just.vx) * S(just.t), exact: just.x, traps: [[5, 'knuckle-not-landing', 'It clears the knuckle and flies on over the slope.']],
  hints: ['x = vₓ × t.', `${s3(just.vx)} × ${s3(just.t)}.`, 'Compare with 5.0 m.'], sol: `${s3(just.vx)} × ${s3(just.t)} ≈ ${s3(S(just.vx) * S(just.t))} m: about 3 m past the knuckle, though it only just cleared it. The slope falls away faster than the path.` });
q({ id: 'z-write', L: 5, skill: 'launch-variables', level: 'Apply', type: 'written',
  prompt: 'Marlo asks: “Why does only one start pole land on the slope?” Explain with the window of lip speeds and how the landing point moves with speed. End with the touchdown speed and angle you found, the numbers Unit 5 starts from. Then reflect: what surprised you about the air?',
  rubric: 'the slope only takes a narrow window of lip speeds, about 1 m/s wide (the 25 m pole’s 10.05 m/s is inside it; the 20 m pole’s 8.72 and the 30 m pole’s 11.22 are outside); poles are 5 m apart and each changes the lip speed by more than 1 m/s; range grows with v²; just past the knuckle the landing jumps ~3 m; the design run touches down about 12.8 m/s at about 42° below horizontal' });
q({ id: 'kc-z-1', L: 5, skill: 'flight', level: 'Explore', type: 'quantity', unit: 's', kc: true,
  prompt: 'A skier leaves a lip with v_y = 4.9 m/s. Time back to lip height?', ans: 1, traps: [[0.5, 'half-flight', 'That’s only up to the peak.']],
  hints: ['2v_y ÷ g.', '2 × 4.9 ÷ 9.8.', 's.'], sol: '9.8 ÷ 9.8 = 1.0 s.' });
q({ id: 'kc-z-2', L: 5, skill: 'independence', level: 'Explore', type: 'choice', kc: true,
  prompt: 'In the model, a skier’s across speed in the air…', options: [['stays the same', true], ['falls to zero at the peak', false, 'motion-needs-force'], ['grows on the way down', false, 'gravity-across'], ['depends on the airtime', false, 'horizontal-sets-time']],
  hints: ['What acts across?', 'Nothing in the model.', 'So vₓ is constant.'], sol: 'It stays the same: only g acts, and it’s vertical.' });
q({ id: 'kc-z-3', L: 5, skill: 'predict-landing', level: 'Apply', type: 'choice', kc: true,
  prompt: 'A skier’s path comes back to lip height 6.0 m out, but the deck ends at 5.0 m and the landing slopes down. Where do they touch down?',
  options: [['on the landing slope, further than 6.0 m', true], ['at 6.0 m', false, 'level-landing'], ['at the knuckle, 5.0 m', false, 'knuckle-not-landing'], ['on the deck', false, 'level-landing']],
  hints: ['At 6.0 m the path is at lip height.', 'The slope is below lip height there.', 'So the skier keeps falling.'], sol: 'Further down the landing slope: the snow there is below lip height, so the skier flies on.' });

// ================================================================ Engineer benches
// L1
const lo = 1 / 0.099, hi = 1 / 0.097;
e({ id: 'e-t-res', L: 1, skill: 'average-velocity', type: 'quantity', unit: 'm/s',
  prompt: 'A cheaper timer shows the design run’s trap time as 0.098 s, so the real time is somewhere from 0.097 s to 0.099 s. How wide is the range of possible average speeds over the 1.00 m?',
  ans: hi - lo, traps: [[1 / 0.098, 'nominal-only', 'That’s the reading itself. Find the speed at both ends of the range.'], [hi - 1 / 0.098, 'one-side', 'Subtract the smallest speed from the largest.']],
  hints: ['Speed = 1.00 ÷ time, at each end.', '1.00 ÷ 0.097 and 1.00 ÷ 0.099.', 'Subtract.'], sol: `${s3(hi)} − ${s3(lo)} ≈ ${s3(hi - lo)} m/s.` });
const fis = 91.1 / 3.6;
e({ id: 'e-t-fis', L: 1, skill: 'average-velocity', type: 'quantity', unit: 's',
  prompt: 'Ski jumping times inrun speed with two photocells 8 m apart (K8). In one World Cup round the average speed was 91.1 km/h (K9). How long does a jumper at that speed take between the photocells?',
  ans: 8 / fis, traps: [[8 / 91.1, 'units-mixed', 'Convert 91.1 km/h to m/s first (÷ 3.6).'], [fis / 8, 'inverted-rate', 'Time = distance ÷ speed.']],
  hints: ['91.1 km/h ÷ 3.6 = m/s.', 'Time = distance ÷ speed.', `8 ÷ ${s3(fis)}.`], sol: `91.1 ÷ 3.6 ≈ ${s3(fis)} m/s; 8 ÷ ${s3(fis)} ≈ ${s3(8 / fis)} s. A longer baseline gives a longer time to measure, so the same timer error matters less.` });
e({ id: 'e-t-still', L: 1, skill: 'reference-frames', type: 'quantity', unit: 's',
  prompt: 'On the run-out the skier rolls past the filmer at 12.0 m/s and slows at 3.0 m/s²; the filmer holds a steady 9.0 m/s. How long until the skier looks still on the filmer’s camera?',
  ans: (12 - 9) / 3, traps: [[4, 'stop-time', 'That’s when the skier stops on the snow. To the filmer, still means the same speed as the filmer.'], [3, 'velocity-for-time', 'That’s the relative velocity at the start.']],
  hints: ['Still to the filmer: the same velocity as the filmer.', '12.0 − 3.0t = 9.0.', 't = 3.0 ÷ 3.0.'], sol: '12.0 − 3.0t = 9.0 → t = 1.0 s.' });
e({ id: 'e-t-catch', L: 1, skill: 'reference-frames', type: 'quantity', unit: 's',
  prompt: 'They were level at t = 0. In the filmer’s frame the skier’s position is x = 3.0t − 1.5t² (m). When are they level again?',
  ans: 2, traps: [[1, 'still-not-level', 'At 1.0 s the skier is still to the filmer, but 1.5 m ahead.']],
  hints: ['Level again: x = 0.', '3.0t − 1.5t² = 0.', 't(3.0 − 1.5t) = 0: the non-zero root.'], sol: 't = 3.0 ÷ 1.5 = 2.0 s. (At 1.0 s the skier is still to the filmer, 1.5 m ahead.)' });
// L2
const tA = [2.0, 2.4, 2.8], sA = tA.map(sAt), sd = (sA[2] - 2 * sA[1] + sA[0]) / 0.16;
e({ id: 'e-g-second-diff', L: 2, skill: 'read-xt', type: 'quantity', unit: 'm/s^2',
  prompt: `The camera’s inrun data: at ${tA.join(', ')} s the skier is ${sA.map(x => x.toFixed(2)).join(', ')} m from the pole. Find the acceleration from these three positions alone.`,
  ans: sd, exact: M.A_IN, traps: [[sA[2] - 2 * sA[1] + sA[0], 'no-divide-dt', 'Divide by Δt².'], [(sA[2] - 2 * sA[1] + sA[0]) / 0.4, 'dt-not-squared', 'Divide by Δt², 0.4² = 0.16.'], [(sA[2] - sA[1]) / 0.4, 'velocity-for-acceleration', 'That’s an average velocity.']],
  hints: ['Change in the changes ÷ Δt².', `(${sA[2].toFixed(2)} − 2 × ${sA[1].toFixed(2)} + ${sA[0].toFixed(2)}) ÷ 0.4².`, '0.40 ÷ 0.16.'], sol: `(${sA[2].toFixed(2)} − ${(2 * sA[1]).toFixed(2)} + ${sA[0].toFixed(2)}) ÷ 0.16 = ${s3(sd)} m/s²: the inrun’s modelled 2.5.` });
e({ id: 'e-g-vy-slope', L: 2, skill: 'read-vt', type: 'quantity', unit: 'm/s^2',
  prompt: 'In the model, the v_y–t graph of every flight off Tabletop 4 is a straight line. Its slope, positive up?', ans: -9.8,
  traps: [[9.8, 'sign-dropped', 'v_y falls: the slope is negative.'], [0, 'peak-zero', 'v_y is zero at the peak, but the slope is the same all the way.']],
  hints: ['Slope of v_y–t = vertical acceleration.', 'Only gravity acts.', 'Downward.'], sol: '−9.8 m/s²: the same at every instant, peak included.' });
const up30 = 0.5 * vy30 * (vy30 / 9.8);
e({ id: 'e-g-up-area', L: 2, skill: 'area-displacement', type: 'quantity', unit: 'm',
  prompt: `The 30 m pole run’s v_y–t line starts at ${vy30} m/s and reaches 0 at ${s3(vy30 / 9.8)} s. Area under it up to that moment?`, ans: 0.5 * vy30 * S(vy30 / 9.8), exact: R30.peak,
  traps: [[vy30 * S(vy30 / 9.8), 'no-half', 'A triangle: ½ × base × height.']], hints: ['A triangle.', `½ × ${s3(vy30 / 9.8)} × ${vy30}.`, 'It’s the rise to the peak.'], sol: `½ × ${s3(vy30 / 9.8)} × ${vy30} ≈ ${s3(0.5 * vy30 * S(vy30 / 9.8))} m: the peak above the lip.` });
const upS = S(0.5 * vy30 * S(vy30 / 9.8));
e({ id: 'e-g-down-area', L: 2, skill: 'area-displacement', type: 'quantity', unit: 'm',
  prompt: `After the peak, the line goes below the axis until the skier lands on the flat bottom, 3.5 m below the lip. The area above the axis was ${upS} m. How big is the area below it?`,
  ans: 3.5 + upS, exact: 3.5 + R30.peak, traps: [[3.5, 'drop-only', 'The skier fell from the peak, ' + upS + ' m above the lip.'], [3.5 - upS, 'subtracted', 'Signed areas: +' + upS + ' − (area below) = −3.5.']],
  hints: ['Total signed area = change in height = −3.5 m.', `+${upS} − (area below) = −3.5.`, 'Solve.'], sol: `${upS} + 3.5 = ${s3(3.5 + upS)} m: the fall from the peak.` });
// L3
const dBack = (9.5 ** 2 + 24) / 5;
e({ id: 'e-c-pole-back', L: 3, skill: 'multi-stage', type: 'quantity', unit: 'm',
  prompt: 'Work backwards through both stages: which inrun length, from rest, gives a lip speed of 9.50 m/s?', ans: dBack,
  traps: [[9.5 ** 2 / 5, 'one-stage', 'The ramp takes speed off: add its 2 × 4.0 × 3.0 = 24 to v² first.'], [(9.5 ** 2 - 24) / 5, 'sign-flip', 'Going backwards up the ramp, v² at the foot is bigger.']],
  hints: ['At the foot: v_b² = 9.50² + 2 × 4.0 × 3.0.', 'Then d = v_b² ÷ (2 × 2.5).', `(90.25 + 24) ÷ 5.0.`], sol: `(90.25 + 24) ÷ 5.0 ≈ ${s3(dBack)} m.` });
const a2 = 2, b2 = -vb25s, c2 = 3, qr = [(-b2 - Math.sqrt(b2 * b2 - 4 * a2 * c2)) / (2 * a2), (-b2 + Math.sqrt(b2 * b2 - 4 * a2 * c2)) / (2 * a2)];
e({ id: 'e-c-quad', L: 3, skill: 'kinematic-equations', type: 'quantity', unit: 's',
  prompt: `The design run enters the 3.0 m ramp at ${vb25s} m/s and slows at 4.0 m/s². Solve 3.0 = ${vb25s}t − 2.0t² for the time to reach the lip.`,
  ans: qr[0], exact: R25.tRamp, traps: [[qr[1], 'later-root', 'That root would have the skier stop, slide back and pass the lip again. Keep the one that fits.']],
  hints: [`2.0t² − ${vb25s}t + 3.0 = 0.`, 'Quadratic formula: two roots.', 'The smaller one fits the motion.'], sol: `t = (${vb25s} − √(${vb25s}² − 24)) ÷ 4.0 ≈ ${s3(qr[0])} s.` });
const vmark = Math.sqrt(144 - 2 * 3 * 20);
e({ id: 'e-c-mark', L: 3, skill: 'stopping-distance', type: 'quantity', unit: 'm/s',
  prompt: 'On the design run’s 24.0 m stop (12.0 m/s at 3.0 m/s²), how fast is the skier moving as they pass a marker 20.0 m along the run-out?', ans: vmark,
  traps: [[12 * (4 / 24), 'linear-in-d', 'Speed doesn’t fall in step with distance. Use v² = v₀² + 2aΔx.'], [24, 'no-sqrt', 'That’s v². Take the root.']],
  hints: ['v² = v₀² + 2aΔx.', 'v² = 144 − 2 × 3.0 × 20.0.', '√24.'], sol: `√(144 − 120) = √24 ≈ ${s3(vmark)} m/s: with only a sixth of the distance left, a good part of the speed is still there.` });
const fisD = (24 ** 2 - 18 ** 2) / (2 * 4.8) + 20;
e({ id: 'e-c-fis', L: 3, skill: 'multi-stage', type: 'quantity', unit: 'm',
  prompt: 'Ski-jumping outruns are sized with a published rule (K6): after the first second, the jumper “continues with an average deceleration of 4.8 m/s² … until a speed of 18 m/s is reached”, then “still requires 20 m” for a side (hockey) stop. Suppose a jumper starts this part at 24.0 m/s (a classroom number). Distance for both parts?',
  ans: fisD, traps: [[fisD - 20, 'one-stage', 'Add the 20 m for the stop.'], [24 ** 2 / 9.6, 'to-zero', 'The 4.8 m/s² part only runs down to 18 m/s.']],
  hints: ['Stage 1: from 24.0 to 18 m/s at 4.8 m/s².', 'Δx = (24.0² − 18²) ÷ (2 × 4.8).', 'Then add 20 m.'], sol: `(576 − 324) ÷ 9.6 = 26.25 m, + 20 m ≈ ${s3(fisD)} m.` });
// L4
const dvx = vlxS - vfxS, dvy = vlyS - vfyS, dvm = Math.hypot(dvx, dvy);
e({ id: 'e-v-dv', L: 4, skill: 'add-vectors', type: 'quantity', unit: 'm/s',
  prompt: `Foot (${vfxS}, ${vfyS}) m/s; lip (${vlxS}, ${vlyS}) m/s. Size of the change in velocity?`, ans: dvm, exact: V.mag(V.sub(vlip, vf)),
  traps: [[dSpeed, 'speed-not-velocity', 'That’s the change in speed. Subtract the vectors.'], [R25.vb - R25.vl, 'speed-not-velocity', 'That’s the change in speed. Subtract the vectors.'], [Math.hypot(vlxS + vfxS, vlyS + vfyS), 'added-velocities', 'Subtract: final − starting.']],
  hints: ['Δv = v_lip − v_foot, by components.', `(${vlxS} − ${vfxS}, ${vlyS} − (${vfyS})).`, 'Then Pythagoras.'], sol: `Δv ≈ (${s3(dvx)}, ${s3(dvy)}) m/s, size ≈ ${s3(dvm)} m/s, about six times the change in speed.` });
e({ id: 'e-v-drone', L: 4, skill: 'add-vectors', type: 'choice',
  prompt: 'A camera drone flies level beside the jump at exactly the design run’s vₓ. What does the drone’s camera see the skier do in the air?',
  options: [['go straight up, stop, and come straight down', true], ['follow the same parabola the crew sees', false, 'ground-frame'], ['move backward along a parabola', false, 'added-velocities'], ['hover still', false, 'ground-frame']],
  hints: ['Subtract the drone’s velocity.', 'The across parts cancel.', 'Only v_y is left.'], sol: 'Straight up and down: relative to the drone, vₓ is 0 and only the free-fall part is left.' });
const L10 = K.launch(S(R10.vl), M.TH), vy10 = S(L10.vy), t10 = S(2 * L10.vy / 9.8), aavg = (-vy10 - vy10) / t10;
e({ id: 'e-v-avg-acc', L: 4, skill: 'add-vectors', type: 'quantity', unit: 'm/s^2',
  prompt: `The 10 m pole run leaves the lip at (${S(L10.vx)}, ${vy10}) m/s and lands on the deck ${t10} s later at (${S(L10.vx)}, −${vy10}) m/s. Average acceleration, positive up?`, ans: aavg, exact: -9.8,
  traps: [[0, 'speed-not-velocity', 'The speed is the same, but the velocity changed: Δv = −' + s3(2 * vy10) + ' m/s.'], [aavg / 2, 'half-change', 'v_y goes from +' + vy10 + ' to −' + vy10 + ': a change of ' + s3(2 * vy10) + '.']],
  hints: ['a_avg = Δv ÷ Δt.', `Δv_y = −${vy10} − ${vy10}.`, `÷ ${t10}.`], sol: `−${s3(2 * vy10)} ÷ ${t10} ≈ ${s3(aavg)} m/s²: g, downward.` });
// L5
e({ id: 'e-z-low', L: 5, skill: 'launch-variables', type: 'quantity', unit: 'm/s',
  prompt: 'At what lip speed does the path come back to lip height exactly at the knuckle, 5.0 m out? (Range at lip height = v² sin 36° ÷ g.)', ans: M.V_LOW_CF, exact: M.V_LOW,
  traps: [[Math.sqrt(5 * 9.8), 'no-angle', 'Include sin(2 × 18°).'], [5 * 9.8 / Math.sin(36 * RAD), 'no-sqrt', 'That’s v². Take the root.']],
  hints: ['5.0 = v² sin 36° ÷ 9.8.', 'v² = 49 ÷ sin 36°.', 'Square root.'], sol: `v = √(49 ÷ sin 36°) ≈ ${s3(M.V_LOW_CF)} m/s. Slower lands on the deck.` });
e({ id: 'e-z-high', L: 5, skill: 'launch-variables', type: 'quantity', unit: 'm/s',
  prompt: `At what lip speed does the path pass exactly through the bottom of the landing slope, ${s3(M.SLOPE_END)} m out and 3.50 m below the lip? Use y = x tan 18° − g x² ÷ (2v² cos² 18°) (F3).`, ans: M.V_HIGH_CF, exact: M.V_HIGH,
  traps: [[Math.sqrt(M.SLOPE_END * 9.8 / Math.sin(36 * RAD)), 'level-landing', 'That lands 11.9 m out at lip height. The slope’s bottom is 3.50 m lower.']],
  hints: ['Put x = 11.87 and y = −3.50 into F3’s equation.', 'v² = g x² ÷ (2 cos² 18° (x tan 18° + 3.50)).', 'Square root.'], sol: `v ≈ ${s3(M.V_HIGH_CF)} m/s. Faster lands on the flat bottom.` });
const lowS = +M.V_LOW.toFixed(2), highS = +M.V_HIGH.toFixed(2), wd = ((highS ** 2 + 24) - (lowS ** 2 + 24)) / 5;
e({ id: 'e-z-window-d', L: 5, skill: 'launch-variables', type: 'quantity', unit: 'm',
  prompt: `The slope takes lip speeds from ${lowS} to ${highS} m/s. How many metres of inrun is that window? (Inrun length = (v_lip² + 24) ÷ 5.0.)`, ans: wd, exact: M.D_HIGH - M.D_LOW,
  traps: [[highS - lowS, 'speed-for-distance', 'That’s the window in m/s. Convert both ends to inrun lengths.'], [(highS - lowS) ** 2 / 5, 'difference-squared', 'Square each speed, then subtract.']],
  hints: ['Turn each speed into an inrun length.', `(${highS}² + 24) ÷ 5.0 and (${lowS}² + 24) ÷ 5.0.`, 'Subtract.'], sol: `${s3((highS ** 2 + 24) / 5)} − ${s3((lowS ** 2 + 24) / 5)} ≈ ${s3(wd)} m: less than the 5 m between poles.` });
const tpk = 15 / 50, vyInv = 9.8 * tpk, vInv = vyInv / Math.sin(18 * RAD);
e({ id: 'e-z-inv-vy', L: 5, skill: 'components', type: 'quantity', unit: 'm/s',
  prompt: 'Another run, no trap reading: the 50 frames-per-second camera shows the skier peaking 15 frames after leaving the lip. Their v_y at takeoff?', ans: vyInv,
  traps: [[15 * 9.8, 'frames-as-seconds', 'Turn frames into seconds: 15 ÷ 50.'], [vyInv * 2, 'full-flight', '15 frames is the time to the peak, not the whole flight.']],
  hints: ['At the peak v_y = 0, so v_y(takeoff) = g × t_peak.', 't_peak = 15 ÷ 50 s.', '9.8 × 0.30.'], sol: `9.8 × 0.30 ≈ ${s3(vyInv)} m/s.` });
e({ id: 'e-z-inv-v', L: 5, skill: 'components', type: 'quantity', unit: 'm/s',
  prompt: `With no pop, the takeoff is along the 18° ramp. Their lip speed (v_y = ${s3(vyInv)} m/s)?`, ans: S(vyInv) / Math.sin(18 * RAD), exact: vInv,
  traps: [[S(vyInv) * Math.sin(18 * RAD), 'multiplied', 'v_y = v sin 18°, so v = v_y ÷ sin 18°.'], [S(vyInv) / Math.cos(18 * RAD), 'sin-cos-swap', 'v_y goes with sin.']],
  hints: ['v_y = v sin 18°.', `v = ${s3(vyInv)} ÷ sin 18°.`, 'Which zone is that?'], sol: `${s3(vyInv)} ÷ sin 18° ≈ ${s3(S(vyInv) / Math.sin(18 * RAD))} m/s: inside the slope window.` });
e({ id: 'e-z-model', L: 5, skill: 'independence', type: 'written',
  prompt: 'Researchers say drag can be ignored “at about the 10 % level” for jumps under about 12 m (F2), but ski-jumping hills are designed with air resistance and lift (K5). A drag-free check of a World Cup takeoff lands about 54 m down the hill (brief A9: our arithmetic, not a measurement); that round’s real jumps went 97.5–132.5 m (K9). Why does Marlo’s model work for Tabletop 4 and fail for a large hill? Which way does air push, and what would it do to the parabola?',
  rubric: 'Tabletop 4 is small and slow (under ~12 m, ~10 m/s), so drag is a small correction (F2); ski jumpers fly at ~25 m/s for much longer, and their skis and body give lift as well as drag, so the drag-free parabola is far off; drag opposes the velocity: it slows vₓ, lowers the peak and steepens the way down; lift holds a jumper up, which is why real jumps go further than the drag-free 54 m' });

// ================================================================ Engineer challenge: Test Run 7
const chT = 0.105, chAvg = 1 / chT, chLip = chAvg - 4 * chT / 2, chLipS = S(chLip);
const chPole = (chLipS ** 2 + 24) / 5, chL = K.launch(chLipS, M.TH), chvx = S(chL.vx), chvy = S(chL.vy);
const chTd = M.touchdownOnProfile(chvx, chvy, 9.8, M.PROFILE), chTdExact = M.fly(chLip);
const chVt = K.velocity(chvx, chvy, chTd.t), chSp = Math.hypot(chVt.x, chVt.y);
export const CH = { chT, chAvg, chLip, chPole, chTd, chTdExact, chSp };
const ch = o => ITEMS.push({ core: false, challenge: true, level: 'Engineer', ...o });
ch({ id: 'ch-avg', L: 6, skill: 'average-velocity', type: 'quantity', unit: 'm/s', prompt: 'Test Run 7: nobody wrote down the start. The trap reads 0.1050 s over its 1.00 m. Average velocity across the trap?', ans: chAvg,
  traps: [[chT, 'inverted-rate', 'Distance ÷ time.']], hints: ['1.00 ÷ 0.1050.', 'm/s.', '—'], sol: `1.00 ÷ 0.1050 ≈ ${s3(chAvg)} m/s.` });
ch({ id: 'ch-lip', L: 6, skill: 'instantaneous-velocity', type: 'quantity', unit: 'm/s', prompt: 'The ramp slows the skier at 4.0 m/s² across the trap. Speed at the lip?', ans: S(chAvg) - 4 * 0.0525, exact: chLip,
  traps: [[chAvg, 'average-not-instant', 'The average is the speed halfway through the time. The lip comes 0.0525 s later.'], [chAvg + 0.21, 'sign-flip', 'Slowing: subtract.']], hints: ['The average is the speed at the middle time.', 'The lip is 0.0525 s later.', `${s3(chAvg)} − 4.0 × 0.0525.`], sol: `${s3(chAvg)} − 0.21 ≈ ${s3(chLip)} m/s.` });
ch({ id: 'ch-pole', L: 6, skill: 'multi-stage', type: 'quantity', unit: 'm', prompt: `Where on the inrun did Run 7 start, from rest? (Lip ${chLipS} m/s; ramp 3.0 m at −4.0 m/s²; inrun 2.5 m/s².)`, ans: chPole, exact: M.inrunForLip(chLip),
  traps: [[chLipS ** 2 / 5, 'one-stage', 'Add the ramp’s 24 to v² first.']], hints: ['Back down the ramp: v_b² = v_lip² + 24.', 'd = v_b² ÷ 5.0.', `(${chLipS}² + 24) ÷ 5.0.`], sol: `(${chLipS}² + 24) ÷ 5.0 ≈ ${s3(chPole)} m: between the 20 m and 25 m poles.` });
ch({ id: 'ch-vx', L: 6, skill: 'components', type: 'quantity', unit: 'm/s', prompt: 'Its takeoff components: across?', ans: chL.vx, exact: chTdExact.vx, traps: [[chL.vy, 'sin-cos-swap', 'Across: cos.']], hints: ['cos 18°.', `${chLipS} cos 18°.`, '—'], sol: `${s3(chL.vx)} m/s.` });
ch({ id: 'ch-vy', L: 6, skill: 'components', type: 'quantity', unit: 'm/s', prompt: 'And up?', ans: chL.vy, exact: chTdExact.vy, traps: [[chL.vx, 'sin-cos-swap', 'Up: sin.']], hints: ['sin 18°.', `${chLipS} sin 18°.`, '—'], sol: `${s3(chL.vy)} m/s.` });
ch({ id: 'ch-land-x', L: 6, skill: 'predict-landing', type: 'quantity', unit: 'm', prompt: `Where does Run 7 touch down, measured across from the lip? (vₓ = ${chvx}, v_y = ${chvy} m/s.) First decide which part of the jump it lands on.`, ans: chTd.x, exact: chTdExact.x,
  traps: [[chvx * 2 * chvy / 9.8, 'level-landing', 'It clears the knuckle, so it lands on the slope, below lip height: further.'], [5, 'knuckle-not-landing', 'It passes over the knuckle.']], hints: ['Back at lip height after 2v_y ÷ g: past 5.0 m?', 'Yes: solve against the slope, y = −tan 27° (x − 5.0).', 'Take the later root (the earlier one is over the deck), then x = vₓt.'], sol: `Lip-height range ${s3(chvx * 2 * chvy / 9.8)} m > 5.0 m, so the slope: t ≈ ${s3(chTd.t)} s, x ≈ ${s3(chTd.x)} m.` });
ch({ id: 'ch-touch', L: 6, skill: 'resultant', type: 'quantity', unit: 'm/s', prompt: `Touchdown speed? (t = ${s3(chTd.t)} s.)`, ans: Math.hypot(chvx, chvy - 9.8 * S(chTd.t)), exact: chTdExact.speed,
  traps: [[chLipS, 'same-speed', 'It lands lower than the lip, so faster.']], hints: ['v_y = v_y0 − 9.8t.', 'Then Pythagoras with vₓ.', '—'], sol: `v_y ≈ ${s3(chvy - 9.8 * S(chTd.t))} m/s; speed ≈ ${s3(Math.hypot(chvx, chvy - 9.8 * S(chTd.t)))} m/s.` });
ch({ id: 'ch-stop', L: 6, skill: 'stopping-distance', type: 'quantity', unit: 'm', prompt: 'Run 7 rolls onto the run-out at 11.0 m/s (the second timing pair) and slows at 3.0 m/s². Stopping distance?', ans: 121 / 6,
  traps: [[121 / 3, 'forgot-2a', 'Divide by 2a.'], [11 / 3, 'time-for-distance', 'That’s the time.']], hints: ['v² ÷ 2a.', '121 ÷ 6.0.', '—'], sol: '121 ÷ 6.0 ≈ 20.2 m.' });
ch({ id: 'ch-write', L: 6, skill: 'predict-landing', type: 'written', prompt: 'Write Marlo a three-sentence note on Run 7: where it started, where it landed, and one thing the model leaves out that could move the real landing.', rubric: 'started about 22.1 m up the inrun; landed on the landing slope about 8.6 m out; e.g. pop, drag, the curved transition, a different snow speed' });
````

</details>

<details><summary><code>check.mjs</code></summary>

````js
// Landing Zone answer keys: run with  REPO=<repo root> node check.mjs  (exit 0 when every check passes)
import * as M from './model.mjs';
import { ITEMS, CH } from './items.mjs';
import { writeFileSync } from 'node:fs';
const { RUNS, s3, K, Qk } = M;
const W = Qk.windowOf;
let pass = 0, fail = 0; const bad = [];
const ok = (c, msg) => { if (c) pass++; else { fail++; bad.push(msg); } };
const inWin = (x, a) => Math.abs(x - a) <= W(a) + 1e-12;
const out = [];
const log = (...a) => out.push(a.join(' '));

// ---------------- the model
log('== The model (Tabletop 4) ==');
log('slope end x =', M.SLOPE_END.toFixed(4), 'm; flat bottom', M.DROP, 'm below the lip');
for (const d of M.POLES) { const r = RUNS[d]; log(`pole ${d} m: foot ${r.vb.toFixed(4)} m/s at ${r.tIn.toFixed(4)} s; ramp ${r.tRamp.toFixed(4)} s; lip ${r.vl.toFixed(4)} m/s; trap ${r.trapT.toFixed(5)} s (avg ${r.trapAvg.toFixed(4)}, entry ${r.vIn.toFixed(4)}); vx ${r.vx.toFixed(4)} vy ${r.vy.toFixed(4)}; t_up ${r.tUp.toFixed(4)} peak ${r.peak.toFixed(4)}; lip-height range ${r.xLip.toFixed(4)}; lands on ${r.zone} at x ${r.x.toFixed(4)}, y ${r.y.toFixed(4)}, t ${r.t.toFixed(4)}; touchdown ${r.speed.toFixed(4)} m/s at ${r.below.toFixed(3)}° below`); }
ok(RUNS[10].seg === 0 && RUNS[15].seg === 0 && RUNS[20].seg === 0, 'poles 10–20 land on the deck');
ok(RUNS[25].seg === 1, 'pole 25 (design run) lands on the slope');
ok(RUNS[30].seg === 2, 'pole 30 lands on the flat');
ok(Math.abs(M.V_LOW - M.V_LOW_CF) < 1e-9 && Math.abs(M.V_HIGH - M.V_HIGH_CF) < 1e-9, 'zone edges: bisection = closed form');
log('zone edges (lip speed):', M.V_LOW.toFixed(4), M.V_HIGH.toFixed(4), 'm/s; width', (M.V_HIGH - M.V_LOW).toFixed(4), '; inrun lengths', M.D_LOW.toFixed(4), M.D_HIGH.toFixed(4), 'width', (M.D_HIGH - M.D_LOW).toFixed(4));
const just = M.fly(9.15); log('just over the edge, 9.15 m/s: lands', just.zone, 'at x', just.x.toFixed(4), 't', just.t.toFixed(4));
ok(just.seg === 1 && just.x > 7.5, 'just past the knuckle edge the landing jumps ~3 m');
for (const d of M.POLES) { const r = RUNS[d]; ok(Math.abs(r.trapAvg - (r.vIn + r.vl) / 2) < 1e-9, 'trap avg = mean of gate speeds ' + d); ok(Math.abs(r.trapAvg - M.A_RAMP * r.trapT / 2 - r.vl) < 1e-9, 'avg − a t/2 = lip speed ' + d); }
ok(Math.abs(RUNS[20].vb - 10) < 1e-12 && Math.abs(RUNS[20].tIn - 4) < 1e-12, '20 m pole: 10.0 m/s at the foot after 4.0 s');
ok(Math.abs(K.stoppingDistance(12, 3) - 24) < 1e-12 && Math.abs(K.stoppingTime(12, 3) - 4) < 1e-12, 'run-out 12.0 m/s at 3.0 → 24.0 m, 4.0 s');
// the run-out speed is plausible: below the design run's touchdown speed
ok(M.V_OUT < RUNS[25].speed, 'run-out 12.0 m/s < design touchdown speed');
// drag-free size check (F2): lip to the bottom of the slope ≈ 11.9 m < ~12 m
ok(M.SLOPE_END < 12, 'jump under ~12 m (F2)');
// kit's solve agrees on the ramp
const s20 = K.solve({ v0: 10, a: -4, dx: 3 }); ok(Math.abs(s20.v - RUNS[20].vl) < 1e-9, 'kinematics.solve: ramp lip speed');
const sIn = K.solve({ v0: 0, a: 2.5, dx: 25 }); ok(Math.abs(sIn.v - RUNS[25].vb) < 1e-9, 'kinematics.solve: inrun foot speed');
// touchdownOnProfile vs the kit's touchdownOnLine on the slope, and vs Soft Landings' run() on Tabletop 3
for (const v of [9.2, 9.6, 10, 10.15]) { const L = K.launch(v, 18), a = M.touchdownOnProfile(L.vx, L.vy, 9.8, M.PROFILE), b = K.touchdownOnLine(L.vx, L.vy, 9.8, -Math.tan(27 * M.RAD), 5); ok(a.seg === 1 && Math.abs(a.t - b.t) < 1e-9, 'profile = touchdownOnLine on the slope at ' + v); }
const SL = await import(process.env.REPO + '/learning-lab/soft-landings/logic/model.js');
const P3 = [{ x: 0, y: 0 }, { x: SL.DECK, y: 0 }, { x: SL.SLOPE_END, y: -SL.DROP }, { x: Infinity, y: -SL.DROP }];
let slAgree = 0; for (let v = 7; v <= 13.0001; v += 0.05) { const L = K.launch(v, SL.TAKEOFF_DEG), a = M.touchdownOnProfile(L.vx, L.vy, 9.8, P3), b = SL.run(v); if (['deck', 'slope', 'flat'][a.seg] === b.zone && Math.abs(a.t - b.t) < 1e-9 && Math.abs(a.x - b.x) < 1e-9) slAgree++; else bad.push('SL mismatch ' + v); }
ok(slAgree === 121, 'touchdownOnProfile matches Soft Landings run() at 121 speeds (7–13 m/s) on Tabletop 3'); log('touchdownOnProfile vs Soft Landings run():', slAgree, '/ 121 agree');

// ---------------- brief values recomputed (brief §6)
log('\n== Brief §6 values, recomputed ==');
const b8 = M.fly(8), b10 = M.fly(10), b11 = M.fly(11);
log(`8 m/s: ${b8.zone}, airtime ${b8.t.toFixed(3)} s, x ${b8.x.toFixed(3)} m, peak ${b8.peak.toFixed(3)} m`);
log(`10 m/s: ${b10.zone}, t ${b10.t.toFixed(3)} s, x ${b10.x.toFixed(3)} m, touchdown ${b10.speed.toFixed(2)} m/s at ${b10.below.toFixed(1)}°`);
log(`11 m/s: ${b11.zone}, x ${b11.x.toFixed(3)} m`);
log(`20.0 m of inrun from rest at 2.5 m/s²: ${M.footSpeed(20).toFixed(3)} m/s (at the foot of the ramp in this spec); run-out from 10 m/s at 3.0: ${K.stoppingDistance(10, 3).toFixed(3)} m, ${K.stoppingTime(10, 3).toFixed(3)} s`);

// ---------------- every item
log('\n== Items ==');
const ids = new Set();
for (const it of ITEMS) {
  ok(!ids.has(it.id), 'unique id ' + it.id); ids.add(it.id);
  ok(it.id === it.id.toLowerCase(), 'lowercase ' + it.id);
  if (it.type !== 'written') ok(it.hints && it.hints.length === 3, '3 hints ' + it.id);
  if (it.type === 'quantity' || it.type === 'number') {
    const a = it.ans, w = W(a);
    ok(isFinite(a), 'finite ' + it.id);
    ok(inWin(M.sig3(a), a), '3sf in window ' + it.id);
    if (it.exact !== undefined) { ok(inWin(a, it.exact), 'shown-value key within exact window ' + it.id + ' ' + a + ' vs ' + it.exact); ok(inWin(M.sig3(a), it.exact), '3sf key within exact window ' + it.id); }
    for (const [tv, code] of it.traps || []) ok(Math.abs(tv - a) > w + 1e-12, `trap outside window ${it.id} ${code} ${tv}`);
    if (it.type === 'quantity') ok(!!Qk.unitOf(it.unit), 'kit unit ' + it.unit);
    if (it.type === 'quantity') { const c = Qk.checkQuantity({ unit: it.unit, answer: a, traps: (it.traps || []).map(([value, code]) => ({ value, code })) }, `${s3(a)} ${it.unit}`); ok(c.correct, 'kit accepts 3sf ' + it.id);
      for (const [tv, code] of it.traps || []) { const c2 = Qk.checkQuantity({ unit: it.unit, answer: a, traps: (it.traps || []).map(([value, code]) => ({ value, code })) }, `${tv} ${it.unit}`); ok(!c2.correct && (c2.code === code || (code.startsWith('sign') && c2.code === 'sign')), `kit trap code ${it.id} ${code} got ${c2.code}`); } }
    log(`${it.id.padEnd(16)} L${it.L} ${it.skill.padEnd(22)} ${s3(a).padStart(8)} ${it.unit || ''}   exact ${it.exact !== undefined ? +it.exact.toFixed(5) : '—'}   traps: ${(it.traps || []).map(([v, c]) => c + '=' + s3(v)).join(', ')}`);
  } else if (it.type === 'pair') {
    it.ans.forEach((a, i) => { ok(inWin(M.sig3(a), a), '3sf pair ' + it.id); for (const [tv, code] of it.traps) ok(Math.abs(tv[i] - a) > W(a), 'pair trap ' + it.id); });
    log(`${it.id.padEnd(16)} L${it.L} ${it.skill.padEnd(22)} (${it.ans.map(s3).join(', ')}) m`);
  } else if (it.type === 'choice') {
    ok(it.options.filter(o => o[1]).length === 1, 'one right option ' + it.id);
    ok(new Set(it.options.map(o => o[0])).size === it.options.length, 'distinct options ' + it.id);
    ok(it.options.filter(o => !o[1]).every(o => o[2]), 'every wrong option coded ' + it.id);
    log(`${it.id.padEnd(16)} L${it.L} ${it.skill.padEnd(22)} choice → ${it.options.find(o => o[1])[0]}`);
  } else if (it.type === 'multi') {
    ok(it.options.some(o => o[1]) && it.options.some(o => !o[1]), 'multi has right and wrong ' + it.id);
    log(`${it.id.padEnd(16)} L${it.L} ${it.skill.padEnd(22)} tick → ${it.options.filter(o => o[1]).map(o => o[0]).join(' | ')}`);
  } else if (it.type === 'written') { ok(!!it.rubric, 'rubric ' + it.id); }
}
// physics behind the choice items
ok(RUNS[25].seg === 1 && [10, 15, 20, 30].every(d => RUNS[d].seg !== 1), 'z-window: exactly one pole on the slope');
ok(Math.abs(M.fly(16).xLip / M.fly(8).xLip - 4) < 1e-9, 'z-double: range ∝ v²');
const kc3 = M.fly(Math.sqrt(6 * 9.8 / Math.sin(36 * M.RAD))); ok(kc3.seg === 1 && kc3.x > 6, 'kc-z-3: lip-height range 6.0 m lands on the slope beyond 6.0 m');
ok(7.5 - 9 < 0, 't-filmer-later: relative velocity negative');
ok(Math.abs(CH.chAvg - M.A_RAMP * CH.chT / 2 - CH.chLip) < 1e-12 && Math.abs(Math.sqrt(CH.chLip ** 2 + 8) - CH.chLip - M.A_RAMP * CH.chT) < 1e-9, 'Run 7: trap time 0.1050 s is exactly consistent with a 4.0 m/s² ramp');
ok(CH.chTdExact.seg === 1 && CH.chTd.seg === 1, 'Run 7 lands on the slope'); ok(CH.chPole > 20 && CH.chPole < 25, 'Run 7 starts between 20 and 25 m');
// no core answer of a lesson repeats another core answer of the same lesson with the same unit (informational list)
const core = ITEMS.filter(i => i.type === 'quantity');
const reps = [];
for (let i = 0; i < core.length; i++) for (let j = i + 1; j < core.length; j++) { const a = core[i], b = core[j]; if (a.unit === b.unit && a.L === b.L && inWin(b.ans, a.ans)) reps.push(`${a.id}=${b.id} (${s3(a.ans)})`); }
log('\nSame-lesson, same-unit equal answers (by design, listed):', reps.join('; ') || 'none');

// ---------------- practice spaces
log('\n== Practice ==');
const rng = (a, b, s) => { const r = []; for (let x = a; x <= b + 1e-9; x += s) r.push(+x.toFixed(4)); return r; };
const PR = {
  'p-t-trap': { unit: 'm/s', rows: rng(0.08, 0.2, 0.0025).map(t => ({ t, key: 1 / t, trap: t })) },
  'p-t-acc': { unit: 'm/s^2', rows: rng(6, 14, 1).flatMap(v => rng(2, 5, 0.5).map(t => ({ v, t, key: -v / t, trap: v / t }))) },
  'p-g-area': { unit: 'm', rows: rng(6, 14, 1).flatMap(v => rng(2, 5, 0.5).map(t => ({ v, t, key: v * t / 2, trap: v * t }))) },
  'p-c-stop': { unit: 'm', rows: rng(6, 14, 1).flatMap(v => rng(2, 5, 0.5).map(a => ({ v, a, key: v * v / (2 * a), trap: v * v / a }))) },
  'p-c-lip': { unit: 'm/s', rows: rng(8, 30, 2).map(d => ({ d, key: M.lipSpeed(d), trap: M.footSpeed(d) })) },
  'p-v-comp': { unit: 'm/s', rows: rng(5, 14, 1).flatMap(v => [15, 18, 20, 25, 27, 30].map(th => ({ v, th, key: v * Math.cos(th * M.RAD), trap: v * Math.sin(th * M.RAD) }))) },
  'p-z-deck': { unit: 'm', rows: rng(6, 9, 0.25).map(v => ({ v, key: M.fly(v).x, zone: M.fly(v).seg, trap: M.fly(v).x / 2 })) },
  'p-z-peak': { unit: 'm', rows: rng(6, 12, 0.5).map(v => ({ v, key: M.fly(v).peak, trap: M.fly(v).peak * 2 })) }
};
for (const [id, p] of Object.entries(PR)) {
  ok(p.rows.length >= 10, 'practice count ' + id);
  ok(p.rows.every(r => isFinite(r.key) && r.key !== 0 && inWin(M.sig3(r.key), r.key) && Math.abs(r.trap - r.key) > W(r.key)), 'practice rows ' + id);
  if (id === 'p-z-deck') ok(p.rows.every(r => r.zone === 0 && r.key < 5), 'p-z-deck: every sheet lands on the deck');
  log(`${id}: ${p.rows.length} sheets; e.g. ${JSON.stringify({ ...p.rows[3], key: +p.rows[3].key.toFixed(4) })}`);
}

// ---------------- final rounds
log('\n== Final rounds ==');
const sin = d => Math.sin(d * M.RAD), cos = d => Math.cos(d * M.RAD);
const F = {
  'f-t-trap': { L: 1, unit: 'm/s', f: ([t]) => 1 / t, trap: ([t]) => [t], r: [[0.125], [0.11], [0.095], [0.16]] },
  'f-t-acc': { L: 1, unit: 'm/s^2', f: ([v, t]) => -v / t, trap: ([v, t]) => [v / t, -v * t], r: [[9, 2], [11, 2], [12, 2.4], [7, 3.5]] },
  'f-t-disp': { L: 1, unit: 'm', f: ([a, b]) => a - b, trap: ([a, b]) => [a + b], r: [[18, 5], [22, 7], [16, 4], [25, 9]] },
  'f-g-area': { L: 2, unit: 'm', f: ([v, t]) => v * t / 2, trap: ([v, t]) => [v * t, -v / t], r: [[11, 3], [14, 4], [8, 5], [13, 3]] },
  'f-g-slope': { L: 2, unit: 'm/s^2', f: ([v, t]) => v / t, trap: ([v, t]) => [v * t / 2], r: [[9, 4.5], [7.5, 3], [12, 4], [6, 4]] },
  'f-g-chord': { L: 2, unit: 'm/s', f: ([s, t]) => s / t, trap: ([s, t]) => [2 * s / t], r: [[20, 4], [18, 3], [14.4, 3.2], [24.5, 3.5]] },
  'f-c-stop': { L: 3, unit: 'm', f: ([v, a]) => v * v / (2 * a), trap: ([v, a]) => [v * v / a, v / a], r: [[12, 4], [10, 2.5], [15, 5], [9, 2]] },
  'f-c-multi': { L: 3, unit: 'm/s', f: ([d]) => M.lipSpeed(d), trap: ([d]) => [M.footSpeed(d)], r: [[12], [17.6], [24.8], [21]] },
  'f-c-fall': { L: 3, unit: 's', f: ([h]) => Math.sqrt(2 * h / 9.8), trap: ([h]) => [Math.sqrt(h / 9.8), h / 9.8], r: [[4.9], [2.45], [1.225], [7.2]] },
  'f-v-comp': { L: 4, unit: 'm/s', f: ([v, th]) => v * cos(th), trap: ([v, th]) => [v * sin(th), v], r: [[12, 30], [8, 18], [10, 27], [15, 20]] },
  'f-v-mag': { L: 4, unit: 'm', f: ([a, b]) => Math.hypot(a, b), trap: ([a, b]) => [a + b], r: [[12, 9], [12, 5], [15, 8], [24, 7]] },
  'f-v-angle': { L: 4, unit: 'deg', f: ([a, b]) => Math.atan(b / a) / M.RAD, trap: ([a, b]) => [90 - Math.atan(b / a) / M.RAD], r: [[12, 9], [12, 5], [15, 8], [24, 7]] },
  'f-z-peak': { L: 5, unit: 'm', f: ([v]) => M.fly(v).peak, trap: ([v]) => [v * v / 19.6, 2 * M.fly(v).peak], r: [[7.5], [8], [6], [8.5]] },
  'f-z-air': { L: 5, unit: 's', f: ([v]) => M.fly(v).tLip, trap: ([v]) => [M.fly(v).tUp], r: [[7.5], [8], [6], [8.5]] },
  'f-z-deck': { L: 5, unit: 'm', f: ([v]) => M.fly(v).x, trap: ([v]) => [v * v / 9.8, M.fly(v).x / 2], r: [[7.5], [8], [6], [8.5]] }
};
const ROUNDS = ['A', 'B', 'C', 'D'];
const lessonAns = ITEMS.filter(i => i.type === 'quantity' && i.core);
const finalTable = [];
for (let k = 0; k < 4; k++) {
  const vals = [];
  for (const [id, f] of Object.entries(F)) {
    const p = f.r[k], a = f.f(p); vals.push({ id, a, unit: f.unit, L: f.L, p });
    ok(isFinite(a) && inWin(M.sig3(a), a), 'final finite ' + id + ROUNDS[k]);
    for (const t of f.trap(p)) ok(Math.abs(t - a) > W(a), `final trap ${id}${ROUNDS[k]}`);
    if (id.startsWith('f-z')) ok(M.fly(p[0]).seg === 0, 'final deck landing ' + id + ROUNDS[k]);
    for (const it of lessonAns) if (it.L === f.L && it.unit === f.unit) ok(!inWin(a, it.ans), `final ${id}${ROUNDS[k]} (${s3(a)}) not a lesson answer (${it.id})`);
  }
  for (let i = 0; i < vals.length; i++) for (let j = i + 1; j < vals.length; j++) if (vals[i].unit === vals[j].unit) ok(!inWin(vals[j].a, vals[i].a) && !inWin(vals[i].a, vals[j].a), `round ${ROUNDS[k]}: ${vals[i].id} vs ${vals[j].id}`);
  ok(vals.length === 15 && [1, 2, 3, 4, 5].every(L => vals.filter(v => v.L === L).length === 3), 'round has 15 items, 3 per lesson');
  log(`Round ${ROUNDS[k]}: ` + vals.map(v => `${v.id}=${s3(v.a)}`).join('  '));
  finalTable.push(vals);
}
log(`\nChecks: ${pass} passed, ${fail} failed.`);
console.log(out.join('\n'));
if (fail) { console.log(bad.join('\n')); process.exit(1); }
writeFileSync('final.json', JSON.stringify(finalTable.map(r => r.map(v => ({ id: v.id, p: v.p, a: v.a, unit: v.unit })))));
````

</details>

<details><summary><code>extra.mjs</code></summary>

````js
// worked-example values and bench numbers the spec quotes (A5, A6)
import * as M from './model.mjs';
const { RUNS, s3, K, V } = M;
const r = RUNS[20], f96 = M.fly(9.7);
console.log('L1 WE: 20 m pole trap', RUNS[20].trapT.toFixed(5), '→ shown 0.1118 →', (1/0.1118).toFixed(4), 'lip from trap', (1/0.1118 - 4*0.0559).toFixed(4), 'exact lip', r.vl.toFixed(4));
console.log('L4 WE: 20 m pole displacement', JSON.stringify(M.disp(20)), 'mag', V.mag(M.disp(20)).toFixed(4), 'angle', (Math.atan(-M.disp(20).y/M.disp(20).x)*180/Math.PI).toFixed(3), 'inrun comps', JSON.stringify(V.fromPolar(20,-18)), 'ramp', JSON.stringify(V.fromPolar(3,18)));
console.log('L5 WE1: 20 m pole', 'vx', r.vx.toFixed(4), 'vy', r.vy.toFixed(4), 'tup', r.tUp.toFixed(4), 'peak', r.peak.toFixed(4), 'tLip', r.tLip.toFixed(4), 'x', r.x.toFixed(4), 'margin to knuckle', (5 - r.x).toFixed(4));
console.log('L5 WE2: 9.70 m/s', 'vx', f96.vx.toFixed(4), 'vy', f96.vy.toFixed(4), 'xLip', f96.xLip.toFixed(4), 'zone', f96.zone, 't', f96.t.toFixed(4), 'x', f96.x.toFixed(4), 'y', f96.y.toFixed(4), 'speed', f96.speed.toFixed(4), 'below', f96.below.toFixed(3));
console.log('L3 WE: 20 m pole: d for 10 m/s', 100/5, 'lip', Math.sqrt(100-24).toFixed(4), '; slower stop 9.0 at 3.0', K.stoppingDistance(9,3), K.stoppingTime(9,3));
console.log('Predict L3: 20→25 m pole lip', RUNS[20].vl.toFixed(3), RUNS[25].vl.toFixed(3), 'gain', (RUNS[25].vl-RUNS[20].vl).toFixed(3));
console.log('lip heights: ramp rise', (3*Math.sin(18*Math.PI/180)).toFixed(4), 'inrun drop 25 m', (25*Math.sin(18*Math.PI/180)).toFixed(4), 'design straight-section 0.3 s', (RUNS[25].vl*0.3).toFixed(3));
console.log('F16 compare: design airtime', RUNS[25].t.toFixed(3), 'vs just under 2 s; deck 5 m vs 14 m kicker-to-knuckle');
console.log('filmer: rel pos at 1.0 s', 3*1-1.5*1);
console.log('Run 7 lip-height range', (M.fly(9.31381).xLip).toFixed(4));
console.log('v-dvy shown', s3(V.fromPolar(RUNS[25].vb,-18).x), s3(V.fromPolar(RUNS[25].vb,-18).y), s3(V.fromPolar(RUNS[25].vl,18).x), s3(V.fromPolar(RUNS[25].vl,18).y));
const R = Math.PI / 180;
console.log('inrun a = g(sin18 − 0.06 cos18) =', (9.8 * (Math.sin(18 * R) - 0.06 * Math.cos(18 * R))).toFixed(4), '; ramp g(sin18 + 0.06 cos18) =', (9.8 * (Math.sin(18 * R) + 0.06 * Math.cos(18 * R))).toFixed(4));
console.log('lip speeds in km/h:', [10, 15, 20, 25, 30].map(d => (RUNS[d].vl * 3.6).toFixed(1)).join(', '));
console.log('L1 hike: avg speed', (40 / 60).toFixed(4), '; filmer rel at 12.0:', 12 - 9, 'at 7.5:', 7.5 - 9);
````

</details>

<details><summary><code>emit.mjs</code></summary>

````js
import { ITEMS } from './items.mjs';
import { s3 } from './model.mjs';
import { writeFileSync } from 'node:fs';
const U = { 'm/s^2': 'm/s²', deg: '°', 'm/s': 'm/s', m: 'm', s: 's' };
const esc = t => String(t).replace(/\|/g, '\\|');
const ans = it => it.type === 'quantity' ? (it.unit === 'deg' ? s3(it.ans) + '°' : `${s3(it.ans)} ${U[it.unit]}`) : it.type === 'number' ? s3(it.ans) : it.type === 'choice' ? it.options.find(o => o[1])[0] : it.type === 'multi' ? it.options.filter(o => o[1]).map(o => o[0]).join('; ') : `— (rubric: ${it.rubric})`;
const type = it => ({ quantity: 'quantity', number: 'number', choice: 'choice', multi: 'tick all', written: 'written' })[it.type];
const prompt = it => it.type === 'choice' || it.type === 'multi' ? `${it.prompt} Options: ${it.options.map(o => o[0]).join('; ')}.` : it.prompt;
const traps = it => it.type === 'choice' || it.type === 'multi' ? it.options.filter(o => !o[1]).map(o => `${o[0]} → \`${o[2]}\``).join(' · ') : it.type === 'written' ? '—' : (it.traps || []).map(([v, c, f]) => `${it.unit === 'deg' ? s3(v) + '°' : s3(v)} → \`${c}\` → "${f}"`).join(' · ');
const row = (it, lvl = true) => `| \`${it.id}\` | ${it.skill} |${lvl ? ' ' + it.level + ' |' : ''} ${type(it)} | ${esc(prompt(it))} | ${esc(ans(it))} | ${it.hints ? it.hints.map((h, i) => `${i + 1}. ${h}`).join(' ').replace(/ 3\. —$/, '') : '—'} | ${esc(it.sol || 'A model answer is shown after submitting.')} | ${esc(traps(it))} |`;
const T = ['Speed Trap', 'Lap Graphs', 'Inrun to Run-out', 'Arrows at the Lip', 'Landing Zones'];
let md = '';
for (let L = 1; L <= 5; L++) {
  md += `\n### Lesson ${L}: ${T[L - 1]}\n\n| ID | Skill | Level | Type | Prompt | Answer | Hints (1 → 3) | Solution | Traps (value → code → feedback) |\n|---|---|---|---|---|---|---|---|---|\n`;
  md += ITEMS.filter(i => i.core && i.L === L).map(i => row(i)).join('\n') + '\n';
}
let eb = '';
for (let L = 1; L <= 5; L++) {
  eb += `\n#### Lesson ${L}: ${T[L - 1]} (Engineer bench)\n\n| ID | Skill | Type | Prompt | Answer | Hints | Solution | Traps |\n|---|---|---|---|---|---|---|---|\n`;
  eb += ITEMS.filter(i => i.bench && i.L === L).map(i => row(i, false)).join('\n') + '\n';
}
eb += `\n#### The Engineer challenge: Test Run 7\n\n| ID | Skill | Type | Prompt | Answer | Hints | Solution | Traps |\n|---|---|---|---|---|---|---|---|\n` + ITEMS.filter(i => i.challenge).map(i => row(i, false)).join('\n') + '\n';
writeFileSync('a7-core.md', md); writeFileSync('a7-eng.md', eb);
const codes = new Map();
for (const it of ITEMS) { const list = it.type === 'choice' || it.type === 'multi' ? it.options.filter(o => !o[1]).map(o => [o[2], '']) : (it.traps || []).map(t => [t[1], t[2]]); for (const [c, f] of list) { if (!codes.has(c)) codes.set(c, { f, where: new Set() }); const e = codes.get(c); if (!e.f && f) e.f = f; e.where.add(it.challenge ? 'challenge' : (it.bench ? 'E' : 'L') + it.L); } }
writeFileSync('codes.txt', [...codes].map(([c, e]) => `${c}\t${[...e.where].join(', ')}\t${e.f}`).join('\n'));
console.log(ITEMS.filter(i => i.core).length, 'core items;', ITEMS.filter(i => i.bench).length, 'bench;', ITEMS.filter(i => i.challenge).length, 'challenge;', codes.size, 'codes');
console.log([1,2,3,4,5].map(L => `L${L}: ${ITEMS.filter(i => i.core && i.L === L && !i.kc).length} guided + ${ITEMS.filter(i => i.core && i.L === L && i.kc).length} kc`).join('; '));
````

</details>

### A10.2 The scripts' output

<details><summary><code>check.mjs</code> (in full)</summary>

````text
== The model (Tabletop 4) ==
slope end x = 11.8691 m; flat bottom 3.5 m below the lip
pole 10 m: foot 7.0711 m/s at 2.8284 s; ramp 0.4930 s; lip 5.0990 m/s; trap 0.18298 s (avg 5.4650, entry 5.8310); vx 4.8495 vy 1.5757; t_up 0.1608 peak 0.1267; lip-height range 1.5594; lands on deck at x 1.5594, y 0.0000, t 0.3216; touchdown 5.0990 m/s at 18.000° below
pole 15 m: foot 8.6603 m/s at 3.4641 s; ramp 0.3797 s; lip 7.1414 m/s; trap 0.13493 s (avg 7.4113, entry 7.6811); vx 6.7919 vy 2.2068; t_up 0.2252 peak 0.2485; lip-height range 3.0589; lands on deck at x 3.0589, y 0.0000, t 0.4504; touchdown 7.1414 m/s at 18.000° below
pole 20 m: foot 10.0000 m/s at 4.0000 s; ramp 0.3206 s; lip 8.7178 m/s; trap 0.11184 s (avg 8.9415, entry 9.1652); vx 8.2911 vy 2.6939; t_up 0.2749 peak 0.3703; lip-height range 4.5583; lands on deck at x 4.5583, y 0.0000, t 0.5498; touchdown 8.7178 m/s at 18.000° below
pole 25 m: foot 11.1803 m/s at 4.4721 s; ramp 0.2826 s; lip 10.0499 m/s; trap 0.09761 s (avg 10.2451, entry 10.4403); vx 9.5580 vy 3.1056; t_up 0.3169 peak 0.4921; lip-height range 6.0578; lands on landing slope at x 11.3856, y -3.2536, t 1.1912; touchdown 12.8363 m/s at 41.875° below
pole 30 m: foot 12.2474 m/s at 4.8990 s; ramp 0.2556 s; lip 11.2250 m/s; trap 0.08772 s (avg 11.4004, entry 11.5758); vx 10.6756 vy 3.4687; t_up 0.3539 peak 0.6139; lip-height range 7.5572; lands on flat bottom at x 13.5604, y -3.5000, t 1.2702; touchdown 13.9499 m/s at 40.068° below
zone edges (lip speed): 9.1304 10.1853 m/s; width 1.0549 ; inrun lengths 21.4728 25.5482 width 4.0754
just over the edge, 9.15 m/s: lands landing slope at x 7.9327 t 0.9116
touchdownOnProfile vs Soft Landings run(): 121 / 121 agree

== Brief §6 values, recomputed ==
8 m/s: deck, airtime 0.505 s, x 3.839 m, peak 0.312 m
10 m/s: landing slope, t 1.178 s, x 11.207 m, touchdown 12.73 m/s at 41.6°
11 m/s: flat bottom, x 13.186 m
20.0 m of inrun from rest at 2.5 m/s²: 10.000 m/s (at the foot of the ramp in this spec); run-out from 10 m/s at 3.0: 16.667 m, 3.333 s

== Items ==
t-trap           L1 average-velocity           10.2 m/s   exact 10.24509   traps: inverted-rate=0.0976
t-steady         L1 average-velocity           3.06 m   exact —   traps: divided=34.0
t-lip            L1 instantaneous-velocity     10.1 m/s   exact 10.04988   traps: average-not-instant=10.2, sign-flip=10.4
t-acc-inrun      L1 acceleration               2.50 m/s^2   exact 2.5   traps: multiplied=40.0, inverted-rate=0.400
t-acc-ramp       L1 acceleration              −3.99 m/s^2   exact -4   traps: sign-dropped=3.99, multiplied=−0.411
t-hike-dist      L1 distance-displacement      40.0 m   exact —   traps: displacement-for-distance=0.00
t-hike-disp      L1 distance-displacement      0.00 m   exact —   traps: distance-for-displacement=40.0
t-hike-speed     L1 average-velocity          0.667 m/s   exact —   traps: velocity-for-speed=0.00, one-piece=5.00
t-hike-vel       L1 average-velocity           0.00 m/s   exact —   traps: speed-for-velocity=0.667
t-frame-pole     L1 reference-frames          −25.0 m   exact —   traps: sign-flip=25.0
t-frame-vel      L1 reference-frames          −11.2 m/s   exact -11.18034   traps: sign-unchanged=11.2
t-filmer         L1 reference-frames           3.00 m/s   exact —   traps: added-velocities=21.0, ground-frame=12.0
t-filmer-later   L1 reference-frames       choice → drifts backward at 1.5 m/s
kc-t-1           L1 average-velocity           7.41 m/s   exact 7.41129   traps: inverted-rate=0.135
kc-t-2           L1 distance-displacement  choice → distance 11 m, displacement +5 m
kc-t-3           L1 acceleration              −3.00 m/s^2   exact —   traps: sign-dropped=3.00
kc-t-4           L1 instantaneous-velocity choice → higher
g-xt-shape       L2 read-xt                choice → the skier is speeding up
g-xt-read        L2 read-xt                    11.3 m   exact —   traps: no-half=22.5, velocity-for-position=7.50
g-chord          L2 read-xt                    3.75 m/s   exact —   traps: tangent-not-chord=7.50
g-tangent        L2 read-xt                    7.50 m/s   exact 7.5   traps: chord-not-tangent=3.75, position-over-time=4.69
g-vt-read        L2 read-vt                    4.00 m/s   exact —   traps: read-time-axis=1.60
g-vt-slope       L2 read-vt                   −3.00 m/s^2   exact —   traps: sign-dropped=3.00, area-not-slope=13.5
g-area-runout    L2 area-displacement          13.5 m   exact —   traps: rectangle-not-triangle=27.0, slope-not-area=−3.00
g-area-part      L2 area-displacement          7.50 m   exact —   traps: one-piece=6.00, whole-rectangle=9.00
g-area-start     L2 area-displacement          18.1 m   exact —   traps: rectangle-not-triangle=36.1, slope-not-area=2.50
g-at             L2 sketch-graphs          choice → a level line at +2.5 m/s², then a level line at −4.0 m/s²
g-sketch         L2 sketch-graphs          choice → a curve rising less and less steeply, ending level
kc-g-1           L2 read-vt                    3.50 m/s^2   exact —   traps: height-not-slope=4.50, area-not-slope=11.0
kc-g-2           L2 area-displacement          12.0 m   exact —   traps: rectangle-not-triangle=24.0
kc-g-3           L2 sketch-graphs          choice → a steady speed
c-choose         L3 kinematic-equations    choice → v² = v₀² + 2aΔx
c-foot           L3 kinematic-equations        8.66 m/s   exact —   traps: no-sqrt=75.0, forgot-2a=6.12, no-sqrt=37.5
c-foot-t         L3 kinematic-equations        3.46 s   exact 3.4641   traps: wrong-equation=6.00, multiplied=21.6
c-pole-for       L3 kinematic-equations        16.2 m   exact —   traps: forgot-2a=32.4, time-for-distance=3.60
c-lip            L3 multi-stage                7.14 m/s   exact 7.14143   traps: one-stage=8.66, sign-flip=9.95, v-minus-a=4.66
c-multi-t        L3 multi-stage                3.84 s   exact 3.84381   traps: one-stage=3.46, one-stage=0.380
c-stop           L3 stopping-distance          24.0 m   exact —   traps: forgot-2a=48.0, time-for-distance=4.00
c-stop-t         L3 kinematic-equations        4.00 s   exact —   traps: multiplied=36.0, inverted-rate=0.250
c-ratio          L3 stopping-distance          1.78    exact —   traps: linear-in-v=1.33, difference-for-ratio=10.5
c-why            L3 stopping-distance      choice → a faster skier needs more time to stop and covers more ground each second
c-fall-t         L3 free-fall                 0.845 s   exact —   traps: no-two=0.598, no-sqrt=0.357
c-fall-v         L3 free-fall                  8.28 m/s   exact 8.28251   traps: average-speed=4.14, no-sqrt=34.3, g-is-speed=9.80
kc-c-1           L3 stopping-distance          25.0 m   exact —   traps: forgot-2a=50.0, time-for-distance=5.00
kc-c-2           L3 free-fall                  1.76 m   exact —   traps: no-half=3.53, velocity-for-distance=5.88
kc-c-3           L3 multi-stage            choice → the speed at the end of stage 1 is the starting speed of stage 2
v-scalar         L4 scalars-vectors        tick → the displacement from the 25 m pole to the lip | the skier’s velocity at the lip | the acceleration on the run-out
v-in-x           L4 components                 23.8 m   exact —   traps: sin-cos-swap=7.73, magnitude-for-component=25.0
v-in-y           L4 components                −7.73 m   exact —   traps: sign-dropped=7.73, sin-cos-swap=−23.8
v-sum-x          L4 add-vectors                26.7 m   exact 26.62958   traps: subtracted=20.9
v-sum-y          L4 add-vectors               −6.80 m   exact -6.79837   traps: sign-dropped=−8.66, sign-flip=8.66
v-sum-mag        L4 resultant                  27.5 m   exact 27.48368   traps: added-components=33.4, distance-for-displacement=28.0
v-sum-angle      L4 resultant                  14.3 deg   exact 14.32137   traps: angle-from-vertical=75.7, one-piece=18.0
v-dvy            L4 add-vectors                6.56 m/s   exact 6.5605   traps: sign-dropped=−0.340, speed-not-velocity=−1.09, speed-not-velocity=−1.13
v-touch          L4 resultant                  12.8 m/s   exact 12.83632   traps: added-components=18.1, same-speed=10.0
v-touch-angle    L4 resultant                  41.9 deg   exact 41.87475   traps: angle-from-vertical=48.1, same-angle=18.0
kc-v-1           L4 scalars-vectors        choice → 12.0 m/s forward
kc-v-2           L4 components                 8.66 m/s   exact —   traps: sin-cos-swap=5.00, magnitude-for-component=10.0
kc-v-3           L4 resultant                  10.0 m   exact —   traps: added-components=14.0
z-indep          L5 independence           choice → stay the same
z-comp-x         L5 components                 6.79 m/s   exact 6.7919   traps: sin-cos-swap=2.21, magnitude-for-component=7.14
z-comp-y         L5 components                 2.21 m/s   exact 2.20682   traps: sin-cos-swap=6.79
z-strobe         L5 independence              0.679 m   exact 0.67919   traps: per-second=6.79
z-tup            L5 flight                    0.226 s   exact 0.22519   traps: full-flight=0.451, speed-not-component=0.729
z-peak           L5 flight                    0.249 m   exact 0.24847   traps: no-two=0.498, speed-not-component=2.60
z-airtime        L5 flight                    0.451 s   exact 0.45037   traps: half-flight=0.226
z-deck-x         L5 predict-landing            3.06 m   exact 3.05888   traps: half-flight=1.53, knuckle-not-landing=5.00
z-clear          L5 predict-landing            6.07 m   exact 6.05779   traps: half-flight=3.03
z-slope-t        L5 predict-landing            1.19 s   exact 1.19121   traps: level-landing=0.635, flat-not-slope=1.22, earlier-root=0.436
z-slope-x        L5 predict-landing            11.4 m   exact 11.38561   traps: level-landing=6.07, slope-end=11.9
z-flat-t         L5 predict-landing            1.27 s   exact 1.27023   traps: level-landing=0.708, no-launch=0.845
z-flat-x         L5 predict-landing            13.6 m   exact 13.56043   traps: slope-end=11.9
z-window         L5 launch-variables       choice → one
z-double         L5 launch-variables           4.00    exact —   traps: range-linear-in-v=2.00
z-just           L5 launch-variables           7.93 m   exact 7.93273   traps: knuckle-not-landing=5.00
kc-z-1           L5 flight                     1.00 s   exact —   traps: half-flight=0.500
kc-z-2           L5 independence           choice → stays the same
kc-z-3           L5 predict-landing        choice → on the landing slope, further than 6.0 m
e-t-res          L1 average-velocity          0.208 m/s   exact —   traps: nominal-only=10.2, one-side=0.105
e-t-fis          L1 average-velocity          0.316 s   exact —   traps: units-mixed=0.0878, inverted-rate=3.16
e-t-still        L1 reference-frames           1.00 s   exact —   traps: stop-time=4.00, velocity-for-time=3.00
e-t-catch        L1 reference-frames           2.00 s   exact —   traps: still-not-level=1.00
e-g-second-diff  L2 read-xt                    2.50 m/s^2   exact 2.5   traps: no-divide-dt=0.400, dt-not-squared=1.00, velocity-for-acceleration=6.50
e-g-vy-slope     L2 read-vt                   −9.80 m/s^2   exact —   traps: sign-dropped=9.80, peak-zero=0.00
e-g-up-area      L2 area-displacement         0.614 m   exact 0.61387   traps: no-half=1.23
e-g-down-area    L2 area-displacement          4.11 m   exact 4.11387   traps: drop-only=3.50, subtracted=2.89
e-c-pole-back    L3 multi-stage                22.9 m   exact —   traps: one-stage=18.1, sign-flip=13.3
e-c-quad         L3 kinematic-equations       0.282 s   exact 0.28262   traps: later-root=5.32
e-c-mark         L3 stopping-distance          4.90 m/s   exact —   traps: linear-in-d=2.00, no-sqrt=24.0
e-c-fis          L3 multi-stage                46.3 m   exact —   traps: one-stage=26.3, to-zero=60.0
e-v-dv           L4 add-vectors                6.64 m/s   exact 6.64801   traps: speed-not-velocity=1.09, speed-not-velocity=1.13, added-velocities=20.2
e-v-drone        L4 add-vectors            choice → go straight up, stop, and come straight down
e-v-avg-acc      L4 add-vectors               −9.81 m/s^2   exact -9.8   traps: speed-not-velocity=0.00, half-change=−4.91
e-z-low          L5 launch-variables           9.13 m/s   exact 9.13038   traps: no-angle=7.00, no-sqrt=83.4
e-z-high         L5 launch-variables           10.2 m/s   exact 10.18532   traps: level-landing=14.1
e-z-window-d     L5 launch-variables           4.10 m   exact 4.0754   traps: speed-for-distance=1.06, difference-squared=0.225
e-z-inv-vy       L5 components                 2.94 m/s   exact —   traps: frames-as-seconds=147, full-flight=5.88
e-z-inv-v        L5 components                 9.51 m/s   exact 9.51404   traps: multiplied=0.909, sin-cos-swap=3.09
ch-avg           L6 average-velocity           9.52 m/s   exact —   traps: inverted-rate=0.105
ch-lip           L6 instantaneous-velocity     9.31 m/s   exact 9.31381   traps: average-not-instant=9.52, sign-flip=9.73
ch-pole          L6 multi-stage                22.1 m   exact 22.14941   traps: one-stage=17.3
ch-vx            L6 components                 8.85 m/s   exact 8.85796   traps: sin-cos-swap=2.88
ch-vy            L6 components                 2.88 m/s   exact 2.87813   traps: sin-cos-swap=8.85
ch-land-x        L6 predict-landing            8.62 m   exact 8.64062   traps: level-landing=5.20, knuckle-not-landing=5.00
ch-touch         L6 resultant                  11.1 m/s   exact 11.09526   traps: same-speed=9.31
ch-stop          L6 stopping-distance          20.2 m   exact —   traps: forgot-2a=40.3, time-for-distance=3.67

Same-lesson, same-unit equal answers (by design, listed): none

== Practice ==
p-t-trap: 49 sheets; e.g. {"t":0.0875,"key":11.4286,"trap":0.0875}
p-t-acc: 63 sheets; e.g. {"v":6,"t":3.5,"key":-1.7143,"trap":1.7142857142857142}
p-g-area: 63 sheets; e.g. {"v":6,"t":3.5,"key":10.5,"trap":21}
p-c-stop: 63 sheets; e.g. {"v":6,"a":3.5,"key":5.1429,"trap":10.285714285714286}
p-c-lip: 12 sheets; e.g. {"d":14,"key":6.7823,"trap":8.366600265340756}
p-v-comp: 60 sheets; e.g. {"v":5,"th":25,"key":4.5315,"trap":2.1130913087034973}
p-z-deck: 13 sheets; e.g. {"v":6.75,"key":2.7328,"zone":0,"trap":1.3663757937538674}
p-z-peak: 13 sheets; e.g. {"v":7.5,"key":0.2741,"trap":0.5481017380821023}

== Final rounds ==
Round A: f-t-trap=8.00  f-t-acc=−4.50  f-t-disp=13.0  f-g-area=16.5  f-g-slope=2.00  f-g-chord=5.00  f-c-stop=18.0  f-c-multi=6.00  f-c-fall=1.00  f-v-comp=10.4  f-v-mag=15.0  f-v-angle=36.9  f-z-peak=0.274  f-z-air=0.473  f-z-deck=3.37
Round B: f-t-trap=9.09  f-t-acc=−5.50  f-t-disp=15.0  f-g-area=28.0  f-g-slope=2.50  f-g-chord=6.00  f-c-stop=20.0  f-c-multi=8.00  f-c-fall=0.707  f-v-comp=7.61  f-v-mag=13.0  f-v-angle=22.6  f-z-peak=0.312  f-z-air=0.505  f-z-deck=3.84
Round C: f-t-trap=10.5  f-t-acc=−5.00  f-t-disp=12.0  f-g-area=20.0  f-g-slope=3.00  f-g-chord=4.50  f-c-stop=22.5  f-c-multi=10.0  f-c-fall=0.500  f-v-comp=8.91  f-v-mag=17.0  f-v-angle=28.1  f-z-peak=0.175  f-z-air=0.378  f-z-deck=2.16
Round D: f-t-trap=6.25  f-t-acc=−2.00  f-t-disp=16.0  f-g-area=19.5  f-g-slope=1.50  f-g-chord=7.00  f-c-stop=20.3  f-c-multi=9.00  f-c-fall=1.21  f-v-comp=14.1  f-v-mag=25.0  f-v-angle=16.3  f-z-peak=0.352  f-z-air=0.536  f-z-deck=4.33

Checks: 1705 passed, 0 failed.
````

</details>

<details><summary><code>extra.mjs</code></summary>

````text
L1 WE: 20 m pole trap 0.11184 → shown 0.1118 → 8.9445 lip from trap 8.7209 exact lip 8.7178
L4 WE: 20 m pole displacement {"x":21.87429987478853,"y":-5.253288904374106} mag 22.4963 angle 13.504 inrun comps {"x":19.02113032590307,"y":-6.180339887498948} ramp {"x":2.8531695488854605,"y":0.9270509831248421}
L5 WE1: 20 m pole vx 8.2911 vy 2.6939 tup 0.2749 peak 0.3703 tLip 0.5498 x 4.5583 margin to knuckle 0.4417
L5 WE2: 9.70 m/s vx 9.2252 vy 2.9975 xLip 5.6433 zone landing slope t 1.0971 x 10.1211 y -2.6093 speed 12.0513 below 40.048
L3 WE: 20 m pole: d for 10 m/s 20 lip 8.7178 ; slower stop 9.0 at 3.0 13.5 3
Predict L3: 20→25 m pole lip 8.718 10.050 gain 1.332
lip heights: ramp rise 0.9271 inrun drop 25 m 7.7254 design straight-section 0.3 s 3.015
F16 compare: design airtime 1.191 vs just under 2 s; deck 5 m vs 14 m kicker-to-knuckle
filmer: rel pos at 1.0 s 1.5
Run 7 lip-height range 5.2029
v-dvy shown 10.6 −3.45 9.56 3.11
inrun a = g(sin18 − 0.06 cos18) = 2.4691 ; ramp g(sin18 + 0.06 cos18) = 3.5876
lip speeds in km/h: 18.4, 25.7, 31.4, 36.2, 40.4
L1 hike: avg speed 0.6667 ; filmer rel at 12.0: 3 at 7.5: -1.5
````

</details>


## A11. Sources

The brief's verified facts used here (all accessed 2026-12-16, as the brief records):

| # | Used for | Source |
|---|---|---|
| F1, F2, F3 | the standard tabletop of straight lines (A5); drag ignored for jumps under ~12 m (A4, disclaimer 4); the drag-free path (Lesson 5; `e-z-high`) | Levy, Hubbard, McNeil & Swedberg, "A design rationale for safer terrain park jumps that limit equivalent fall height", *Sports Engineering* 18 (2015), open access (CC BY 4.0): https://link.springer.com/article/10.1007/s12283-015-0182-6/fulltext.html |
| F4, F5, F6 | takeoff speed without "pop"; the design speed; the 18° inrun and takeoff and the 10.2 m/s worked example (A4, A5; `t-steady`) | same source |
| F7 | why the landing position matters (said once, pointing to Unit 5) | same source |
| F8 | the 0.3 s straight-section proposal, used once as a distance = speed × time example (`t-steady`) | same source |
| F9 | a jump line: one jump's end is the next one's start (Lesson 3, multi-stage) | same source |
| F10–F13 | photo-gates 1 m apart at the end of the ramp; start poles every 5 m from 10 m; no pop; a 50 fps profile camera and landing marks (A4, A5; Lessons 1, 2, 5) | Petrone, Cognolato, McNeil & Hubbard, arXiv:1611.04448: https://ar5iv.labs.arxiv.org/html/1611.04448 |
| F14, F15 | park jumps "sculpted from the snow"; snow friction μ ≈ 0.06 (A4; Go deeper L3) | same source |
| F16, F17 | a black big-air tabletop's size and airtime; slopestyle speeds "up to 90 km per hour" (A4: scale, context only) | Löfquist & Björklund 2020, *Int J Exerc Sci* 13(1): https://pmc.ncbi.nlm.nih.gov/articles/PMC7745909 |
| K5, K6 | the ski-jumping norm's drag-and-lift flight model and its outrun rule (Engineer only: `e-c-fis`, Go deeper) | FIS, *Jumping Hills Construction Norm 2018*: https://assets.fis-ski.com/f/252177/5ba64e29f2/construction-norm-2018-2.pdf |
| K8 | photocells 8 m apart for inrun speed (Engineer only: `e-t-fis`) | FIS jumping hill inspection report template: https://assets.fis-ski.com/f/252177/x/8566a20741/ddmmyy_place_hs_inspection-report.docx |
| K9 | one World Cup round's average speed (91.1 km/h) and distances (Engineer only) | FIS official results, Bischofshofen, 6 Jan 2018: https://assets.fis-ski.com/f/252177/c2d7f6dfe2/2018jp3066rl.pdf |
| Careers | Terrain Park Crew (one employer's listing, Tier B); Mechanical Engineers (O*NET 17-2141.00); Physicists (O*NET 19-2012.00) | the brief's §8: https://recruiting.paylocity.com/recruiting/jobs/Details/383834, https://www.onetonline.org/link/summary/17-2141.00, https://www.onetonline.org/link/summary/19-2012.00 |

Not used: K1–K4, K7, K10 (the rest of the ski-jumping runner-up) and the brief's §11 "not verified" items (the Shealy laser speed trap, the radar speed study, the NSAA zone names, any "sweet spot" definition). A9 (the brief's drag-free World Cup check) is the brief's own arithmetic, used once in Go deeper and labelled as such, never as a fact.

**Standards:** as A2: the AP Physics 1 course page (https://apcentral.collegeboard.org/courses/ap-physics-1/course) and the CCSS pages for [HSF-IF](https://www.thecorestandards.org/Math/Content/HSF/IF/), [HSA-CED](https://www.thecorestandards.org/Math/Content/HSA/CED/) and [HSN-VM](https://www.thecorestandards.org/Math/Content/HSN/VM/), confirmed by Frame by Frame's spec on 2026-12-08 and **not re-read for this spec** (the reviewer re-checks them).

**Reference text for the lab's `REFS`:** OpenStax *College Physics 2e*, chapters 2 (Kinematics) and 3 (Two-Dimensional Kinematics), as Frame by Frame uses. The implementer copies Frame by Frame's section links.

---

# PART B: IMPLEMENTATION REQUIREMENTS

## B1. Placement

- **Lab:** id `landing-zone`, route `learning-lab/landing-zone/`, on the kit's mission shell (`mountMissions`) with its levels (`levels`, `levelBlock`, as Frame by Frame). Root class `.lzn` (checked 2026-12-17: not used anywhere). Ski styling (`body.lab--ski`, as Soft Landings and Lift Line). Files as Frame by Frame and Soft Landings: `landing-zone.js`, `landing-zone.css`, `main.js` (the only file that talks to the site), `logic/model.js`, `logic/questions.js`, `components/labs.js`, `components/sheet.js`.
- **Sport:** `sport: 'ski'` in `activities.mjs`. Listed first on the five Ski Physics Unit 2 topic pages (`ski/classes/physics/…`), and under "Also in Skiing" on the MTB ones (where Frame by Frame stays first).
- **Home topic:** `phys1.kinematics`.
- **Each topic → its lesson route:**

| Topic | Route |
|---|---|
| `phys1.kinematics` | `learning-lab/landing-zone/#trap` |
| `phys1.motion-graphs` | `#graphs` |
| `phys1.accelerated-motion` | `#inrun` |
| `phys1.vectors` | `#arrows` |
| `phys1.projectile-motion` | `#zones` |

  The Engineer challenge is `#challenge`; the final and the Line Sheet follow the shell's own routes.
- **Back link:** `main.js` accepts `?from=ski/classes/…` (check-site tests it, as for Soft Landings).
- **Topic hooks:** unchanged.
- **Nothing else changes:** no other lab, and the Ski Lab tool "Kicker Air Time" isn't built here (open question 1).

## B2. Reuse

- **The kit, as it is:** the mission shell (`missions.js`) with levels, "In plain words", "Go deeper", optional missions and the level badge (all built for Frame by Frame's addendum 1); `ask.js` question types (quantity, number, choice, tick-all, written), hints, practice sheets, the final, the artifact and the report; `kinematics.js` (`launch`, `velocity`, `position`, `peakHeight`, `timeToPeak`, `airtime`, `stoppingDistance`, `stoppingTime`, `fallTime`, `fallSpeed`, `solve`); `vec.js` (`fromPolar`, `add`, `sub`, `mag`); `plot.js` for the x–t, v–t and a–t graphs; `quantity.js` (m, s, m/s, km/h, m/s², deg all exist: **no new unit kind**); `controls.js`; `dom.js` (`el()`, `svg()`); the floating calculator; Lock In; Fresh start.
- **One kit addition: `kinematics.js` gains `touchdownOnProfile(vx, vy, g, points)`.**
  - **What it does:** the first touchdown of a drag-free flight, launched from the origin at (vx, vy), on a ground profile made of straight pieces. `points` is a polyline `[{x, y}, …]` in order of x, starting at the launch point's x; the last point may have `x = Infinity` (a level run-out). It returns `{ t, x, y, seg }` (`seg` is the index of the piece it lands on) or `null` if the path never meets the profile.
  - **How:** for each piece, solve ½g t² + (m vx − vy) t + (y_p − m x_p) = 0 for its slope m (0 for an infinite piece), keep roots with t > 0 whose x = vx t lies on the piece, and return the earliest. A10.1's `model.mjs` has a working version; the kit's copy follows the file's existing style (pure, no DOM, documented in the header comment beside `touchdownOnLine`).
  - **Generic:** it names no lab, no jump and no sport (check-site's kit-independence rule).
  - **Tests** (`scripts/test-kinematics.mjs` grows): a flat profile through the launch point gives `range`; a single sloping piece equals `touchdownOnLine`; a deck-slope-flat profile lands on each piece for a slow, middle and fast launch, and the point is on both the path and the piece; a profile entirely above the path returns `null`; a touchdown exactly on a vertex is reported once.
  - **Soft Landings is unchanged.** Its `run(v0)` agrees with `touchdownOnProfile` at all 121 speeds A10 tried; moving it onto the kit function is an optional later refactor, not part of this build (open question 5).
- **No other new engine:** the speed trap, the two-stage inrun and the run-out are one-line formulas in the lab's `logic/model.js`, built on `kinematics.js`.
- **Reference labs:** Frame by Frame (`learning-lab/frame-by-frame/`) for the levels, the graph bench and the Engineer challenge; Soft Landings for Ski styling, the Ski back link, Cinder Peak's notes and Tabletop drawings.

## B3. Interactive activity requirements

| Interactive | Controls (and keyboard) | Live updates | Computed from the model | Must NOT show | Graded? | Reduced motion |
|---|---|---|---|---|---|---|
| **Trap bench** (L1) | the five start poles (buttons); "Flip the frame"; "Filmer's view" | a dot runs from the pole to the lip; the trap's time to 0.0001 s; arrows and signs flip with the frame; the filmer's strip | `logic/model.js` (inrun, ramp, trap) | any speed (average or lip), any acceleration | no | the dot jumps to the lip; the strip is static |
| **Graph bench** (L2) | a time cursor (slider and arrow keys); "Tangent"; "Chord" (two marked times); "Shade area" | three stacked graphs (x–t, v–t, a–t) on one time axis with a grid; a dot on the drawing | `kinematics.js` `position` and `velocity`; `plot.js` | any slope or area as a number; the cursor shows the time only; shaded pieces show base and heights, not areas | no | static graphs; the cursor moves only when the student moves it |
| **Inrun bench** (L3) | start slider 5–30 m (step 1); run-out entry speed 4–14 m/s (step 1); "Drop" | foot and lip speed bars on a grid (no numbers) with a ghost of the last run; a stopping-distance bar on a 5 m grid with a ghost for double the speed; the snowball strobe | `solve`, `stoppingDistance`, `position` | any speed, length or time as a number | no | static bars and strobe |
| **Equation picker** (L3) | tick "know" and "want" for v₀, v, a, t, Δx | which equation leaves out the rest | — | any value | no | — |
| **Vector board** (L4) | "Tip to tail"; "Change in velocity"; arrow choice | arrows drawn to scale on a grid with dashed legs | `vec.js` | any component, size or angle as a number | no | static |
| **Zone bench** (L5) | lip speed slider 5.0–12.0 m/s **in steps of 0.5** with a typed box that snaps to the same steps; the five pole presets (each sets its exact lip speed) | the drag-free path, a 0.10 s strobe with x- and y-projections, the touchdown point, the zone's name, the slope band along the slider (no numbers at its edges) | `launch`, `touchdownOnProfile` | airtime, peak, touchdown x, time, velocity, the band's edge speeds | no | the path is drawn at once |

- **Observation item, by design:** `z-window` is answered by watching the zone bench's pole presets (its hint says so). It is the one item a bench answers, and it is a count, not a number any other item asks for.
- **Why the zone slider steps by 0.5 m/s:** finer steps would let a student drag to the band's edges and read `e-z-low` (9.13 m/s) and `e-z-high` (10.19 m/s) within their windows. With 0.5 m/s steps the nearest settings (9.0, 9.5, 10.0, 10.5) all sit outside those windows (A10).
- **Every drawing is from the model, and no drawing decides a result.** Each interactive states its model beside it (blueprint §3): "Point skier · no air drag · no pop · constant acceleration on the snow · g = 9.8 m/s²".
- **No tricks are drawn.** The skier is a dot (benches) or a plain upright stick figure (the opening drawing), never spinning or flipping.

## B4. Progress, XP and reporting

- **Question kinds** (`landing-zone:<kind>`, lowercase): every id in A7 (83 core, 21 bench, 9 challenge), the practice kinds `p-t-trap`, `p-t-acc`, `p-g-area`, `p-c-stop`, `p-c-lip`, `p-v-comp`, `p-z-deck`, `p-z-peak`, and the 15 final ids.
- **Skills:** each kind maps to the full skill id of its A7 "Skill" column (`phys1.<topic>.<skill>`). Practice: `p-t-trap` → kinematics.average-velocity; `p-t-acc` → kinematics.acceleration; `p-g-area` → motion-graphs.area-displacement; `p-c-stop` → accelerated-motion.stopping-distance; `p-c-lip` → accelerated-motion.multi-stage; `p-v-comp` → vectors.components; `p-z-deck` → projectile-motion.predict-landing; `p-z-peak` → projectile-motion.flight. All 22 unit skills are tracked (A2).
- **Practice keys:** generated sheets get a question key so new numbers count as new questions.
- **Mistake codes:** the 85 codes of A7/A8 go in the lab's `MISCONCEPTIONS` with their plain names, so `build-mistakes.mjs --check` passes; then `node scripts/build-mistakes.mjs` (supabase/mistakes.sql).
- **`content/classes/activities.mjs`:** a `LANDING_ZONE` map and the activity entry (type `lab`, status `live`, access `public`, `sport: 'ski'`, home `phys1.kinematics`, the five routes, summary, objectives, tracking `{ gameId: 'landing-zone', questions: LANDING_ZONE }`). Then `build-classes.mjs` and `build-catalog.mjs`.
- **`supabase/rewards.sql`:** a `reward_activities` row for `landing-zone` ('Landing Zone', 'lab', 'phys1', in Soft Landings' form), and `('landing-zone.final', 'landing-zone', 'Landing Zone: Line Analyst', array[the 15 final ids])` in `reward_assessments`.
- **`scripts/check-site.mjs`:** the `LABS` entry (`{ id: 'landing-zone', name: 'Landing Zone', root: '.lzn', css: 'landing-zone.css', entry: 'landing-zone.js', home: 'ski/classes/physics/kinematics/index.html', final: 'landing-zone.final', course: 'phys1' }`), the B6 disclaimers, the topic → lesson link check for all five routes, the levels check (as Frame by Frame's), and the kit-coupling list.
- **Knowledge base:** `build-knowledge-base.mjs`, and a row in `curriculum/ski-research/used-concepts.md` (terrain-park jump kinematics: speed trap, inrun and run-out, landing zones on a tabletop).
- **The report:** accuracy by lesson, slips by misconception (grouped as A8), the written answers, the level and the Engineer badge, and buttons to revisit.
- **SQL the owner re-runs** after the build: `supabase/curriculum.sql`, `supabase/catalog.sql`, `supabase/rewards.sql`, `supabase/mistakes.sql`.

## B5. Visual and accessibility requirements

- **Palette:** the site's dark lab palette with the Ski styling.
- **Art:** an original side-on line drawing of Tabletop 4 (start poles, inrun, takeoff ramp, the two gates, deck, knuckle, landing slope, flat bottom, run-out), drawn from A5's numbers to scale. No photos, so no licensing question. No real resort, brand or rider.
- **Graphs:** by `plot.js`, with axis labels and units, a screen-reader description and a data-table alternative (the table lists the times and the given values only, never a slope or area a question asks for).
- **Directions:** a "+" arrow on every drawing shows the positive direction. Negative values are written with "−", never shown by colour alone. Dashed legs differ from arrows by line style and label.
- **Units in answer boxes:** each quantity box has a visible hint of the expected kind.
- Everything else per `teaching-framework.md` §5: keyboard, labels, `aria-live` feedback, reduced motion, 390 px with no sideways scroll, 44 px targets.

**Video spaces** (`docs/VIDEO-SPACES.md`; the first in any Ski lab). In `learning-lab/video-spaces/spaces.js`, `...lab('kinematics', 'landing-zone', [...])`, one per lesson and one for the challenge (ids `landing-zone.<route>.1`; the implementer picks each `after` card). The `film` notes are for the owner, who films their own skiers; they ask for ordinary riding the skier already does, never a speed or a jump chosen for the clip.

| Id | Title | Watch (for students) | Film (owner only) |
|---|---|---|---|
| `landing-zone.trap.1` | Average over a short stretch | Pick two marks on the snow. How long does the skier take between them? | Side on, camera still: a skier gliding past two marks a measured distance apart. |
| `landing-zone.graphs.1` | A lap you can graph | Where is the skier speeding up, steady and slowing down? | One continuous side-on shot of a skier on a gentle run-out from glide to stop. |
| `landing-zone.inrun.1` | Speeding up, then slowing down | Where does the speed grow, and where does it shrink? | Side on: a skier on an inrun, then slowing to a stop on the flat. |
| `landing-zone.arrows.1` | Where the velocity points | Freeze at the lip. Which way does the velocity arrow point? | Side on, close up: a skier leaving the lip of a small jump. |
| `landing-zone.zones.1` | Across and up, separately | Watch only the forward motion, then only the up-and-down. Which changes in the air? | Side on, camera still: a whole small jump from takeoff to landing, full arc in frame. |
| `landing-zone.challenge.1` | One run, start to stop | Split the run into stages. Where is the acceleration constant, or close to it? | One continuous shot: start, inrun, jump, landing and run-out stop. |

## B6. Disclaimers to enforce

check-site must find all four strings, word for word, in the lab:
1. "This lesson is physics, not instruction or safety advice. Real terrain-park features are designed, built and inspected by trained park crews. Never test a landing, a speed or a trick because of a calculation here." (Soft Landings' `SAFETY_NOTE`.)
2. "Speeds in this lab are model outputs, not targets. Real takeoff speeds depend on snow, wind, the skier and the jump. Never choose a start point or a jump because of a calculation here."
3. "Cinder Peak, its park, Tabletop 4 and every run are made up for this lesson. The numbers are classroom numbers based on published terrain-park research, not measurements of a real jump or skier."
4. "The model treats the skier as a point, with no air drag and no 'pop' at the lip, and gives the inrun, the takeoff ramp and the run-out each a constant acceleration. Researchers use this model for small and medium jumps; bigger jumps, like ski-jumping hills, need air forces."

Disclaimer 1 shows on every mission and on the Line Sheet. Disclaimer 2 is beside every speed a bench or readout shows (trap, inrun and zone benches; the challenge) and on the Line Sheet. Disclaimer 3 is on the opening screen and the Line Sheet. Disclaimer 4 is beside the inrun and zone benches and in the challenge. Every research figure (F-facts, K-facts) carries its source when shown.

## B7. Acceptance criteria

1. Every A10 value is recomputed by `scripts/test-landing-zone.mjs` from the lab's model through `kinematics.js` and `vec.js`, and matches (the five poles, the zone edges 9.1304 and 10.1853 m/s, the design run, the run-outs, Test Run 7, every worked example).
2. Every question in every lesson, bench, practice sheet, the challenge and every final round is well formed: it accepts its own answer (typed with a unit, and at its three-figure rounding), rejects every trap with the right code, and no trap sits in the answer's window; every choice item has exactly one right option.
3. `touchdownOnProfile` is in `kinematics.js` with its tests (B2), the kit names no lab, and `test-kinematics` and Soft Landings' suite still pass.
4. Signs: `t-acc-ramp` accepts −3.99 m/s² (from the shown numbers; −4.0 is in its window) and rejects +3.99 with the `sign` or `sign-dropped` code; `v-dvy` accepts +6.56 m/s.
5. All 22 unit skills are tracked: `questionKinds()` covers every skill in A2, and `activities.mjs` maps every kind.
6. The five Ski topic pages link to the five routes, with Landing Zone listed first; the MTB topic pages list it under "Also in Skiing".
7. **No answer before its question:** no bench, readout, graph table or worked example shows a number a later question asks for (B3's "Must NOT show" column is tested where it can be: the zone bench's slider steps, the readouts' fields).
8. The levels: Explore, Apply and Engineer switch support only; the core items, badges and final are the same at every level; the Engineer badge needs the five benches and the challenge.
9. The four disclaimers appear where B6 says, and check-site enforces them.
10. The final: 15 items, four rounds with A9's numbers, pass at 12 of 15 first tries; the `landing-zone.final` assessment row lists the 15 ids.
11. The Line Sheet (and the Engineer page) print on one Letter page each in black from saved answers, with no recalculation.
12. The six video spaces exist and check-site's "every Physics unit has a space" check still passes.
13. `node scripts/check-site.mjs`, `build-mistakes.mjs --check` and every offline suite pass, including `test-sports` (Ski coverage).
14. Accessibility: every interactive works by keyboard; graphs have descriptions and tables; feedback is announced; reduced motion shows static frames; no sideways scroll at 390 px; touch targets ≥ 44 px.

## B8. Non-goals

- **Not EFH, impulse or force:** no equivalent fall height, no landing force, no "how hard" any landing is. That is Soft Landings (Unit 5). The unit ends at the touchdown velocity.
- **Not safety, technique or park-design advice:** no speeds to ski, no start point to choose, no judgement of whether Tabletop 4 or any real jump is well built. F8's 0.3 s proposal is used once as arithmetic, never to judge the ramp.
- **Not an equipment guide:** no binding, DIN, wax or tuning settings.
- **Not ski jumping:** the K-facts are an Engineer-only "same physics, much bigger" panel; the lab doesn't model a hill.
- **Not a jump simulator for its own sake:** "Kicker Air Time" stays a separate tool (open question 1).
- **No air drag, lift or pop** in any calculation; no curved transitions (the ramp foot is a point).

### Proposed changes outside this spec (not made; for the owner to approve)

- **`curriculum/ski-research/cinder-peak.md`, "Shared numbers", Tabletop 4:** add the numbers this spec sets: takeoff ramp 3.0 m at a modelled −4.0 m/s²; start poles at 10, 15, 20, 25 and 30 m up the inrun from its foot (30 m is the top); design speed 10.05 m/s (the 25 m pole); landing slope meets the flat at x ≈ 11.87 m; run-out at a modelled 3.0 m/s², the design run onto it at 12.0 m/s; the filmer's steady 9.0 m/s. And change "20.0 m of inrun gives 10.0 m/s" to say it is the speed at the foot of the ramp (8.72 m/s at the lip). **Coordination with Unit 1:** if the Unit 1 spec uses a Tabletop 4 photo-gate example (a 9.62 m/s reading was proposed), it should use one of these trap readings instead (for example the 20 m pole's 0.1118 s, 8.94 m/s), so the two units agree.
- **`content/sport-text.mjs`:** the Ski wording for `phys1.accelerated-motion.multi-stage` is still the bike's ("such as rolling in and then braking"). Proposed Ski text: "Solve a motion in stages, such as speeding up down an inrun and then slowing on a run-out, where one stage's final speed is the next stage's starting speed." The implementer checks the other U2 skill descriptions for bike wording the same way.

---

## Open questions for the owner (Gate B)

1. **Kicker Air Time** (brief §11 Q3, still open): keep the planned Ski Lab tool separate (the default here), or let Landing Zone stand in for it?
2. **The K-facts** (FIS ski jumping): used only in Engineer material ("same physics, much bigger"), as the brief's hybrid suggests. Keep (the default), or drop them?
3. **The numbers this spec adds to Tabletop 4** (ramp 3.0 m at 4.0 m/s², poles 10–30 m, run-out 3.0 m/s² and 12.0 m/s, filmer 9.0 m/s), and the move of "20 m → 10.0 m/s" to the foot of the ramp: approve them for `cinder-peak.md` (Part B), and the Unit 1 coordination?
4. **The final covers 13 of the 22 skills** (three items per lesson; 12 of 15 to pass). The other nine are tracked in the lessons only. OK, or swap items?
5. **Soft Landings' `run(v0)`:** leave it as it is (the default), or refactor it onto `touchdownOnProfile` later?
6. **Badge names:** Trap Reader, Lap Reader, Two-Stage Solver, Vector Builder, Zone Finder; the unit's Line Analyst; Engineer's Lead Line Analyst. Keep?
7. **Disclaimers 1 and 2:** disclaimer 1 is Soft Landings' `SAFETY_NOTE` word for word (as `cinder-peak.md` asks), and the brief's "never choose a start point… or a jump" moved into disclaimer 2. OK?
8. **Default level Apply**, as Frame by Frame. OK?
9. **Video spaces:** six (B5), the first in a Ski lab, filmed by the owner with their own skiers. OK, or fewer?

**Needs research (not used, so nothing in the lab rests on them):** a real measured ramp loss for a small tabletop (the 4.0 m/s² is modelled, A4); a sourced "sweet spot" definition (the lab says "the landing slope" instead, A8); the NSAA zone names (the lab's "deck" and "knuckle" rest on F1 and F7's text).
