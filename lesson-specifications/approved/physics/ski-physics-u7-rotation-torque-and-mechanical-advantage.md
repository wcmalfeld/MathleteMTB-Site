---
slug: ski-physics-u7-rotation-torque-and-mechanical-advantage
sport: ski
stage: spec
status: approved
approved_by: owner
approved_on: 2026-12-17
approval_note: 'Approved in chat (Gate B): "I approve on both", in answer to the summary of all 11 Ski Physics specs that asked to approve them "with the five cross-unit fixes above and the recommended defaults", and the Soft Landings addendum. Approved with: the five cross-unit fixes (Tabletop 4 ramp from Unit 2 in Unit 1; Unit 11 lift load within Unit 7''s 300 kW; skier masses labelled per person in cinder-peak.md; Rhea renamed Halvorsen; Unit 12 uses Unit 1''s uncertainty.js names), video spaces in Ski labs, planned Ski Lab tools kept separate, the proposed Ski wording and hooks, the proposed cinder-peak.md rows and kit additions, finals as drafted, and every other open question at its drafted default.'
previous: curriculum/ski-research/ski-physics-u7-rotation-torque-and-mechanical-advantage.md
lab_id: spin-theory
---

# Lesson specification: Spin Theory

**Mathlete Ski · Physics · Unit 7: Rotation, Torque, and Mechanical Advantage**

> Built from the approved research brief (`previous` above). Gate A was approved 2026-12-17: "approve all 11 concepts, use Cinder Peak" (the brief's recommended concept, Spin Theory, set at Cinder Peak).
>
> **Rules:**
> - Follow `curriculum/mathlete-philosophy.md`, `curriculum/teaching-framework.md`, the physics rules in `product-specs/physicsCourseBlueprint.md` §3, the Ski limits in `curriculum/ski-research/README.md` (no terrain or snow-safety decisions, no equipment settings, no speed or technique advice) and the setting in `curriculum/ski-research/cinder-peak.md`.
> - Every answer is computed and checked (§A10).
> - Real-world claims come only from the brief's verified facts, cited by ID (F1–F17). F2, F3, F4 and F7 are context only; F12's alpine values aren't used (their axis isn't stated).
>
> **Part A is the educational content and Part B is the software requirements.** Educators review Part A; the implementer builds both.
>
> **Authoring decisions** (the owner can overrule any at Gate B):
> - **Two places, one mountain.** The park half (the **Spin Lab**, at Cinder Peak's big-air kicker, with Marlo Senn) and the lift half (the **Lift Room**, the Park Chair's drive station, with Sol Varga) share one question: *what turns, how fast, and what makes it turn faster or slower?* Lessons 1, 2 and 4 visit both places; Lesson 3 is the Lift Room; Lesson 5 is the Spin Lab.
> - **The lessons follow the course map's order:** Rotational Motion → Torque and Levers → Gearboxes and Lift Drives → Static Equilibrium → Rotational Inertia and Angular Momentum.
> - **The Park Chair's numbers are fixed here** (this spec owns them in `cinder-peak.md`): a 5.0 m bullwheel (r = 2.5 m), rope speed 5.0 m/s, a model 75 : 1 gearbox at 95%. This spec adds a model 300 kW demand (brief A6) and model rope tensions of 180 kN and 120 kN (open question 2).
> - **Spins are drawn and described correctly.** A 360 (and a 720, 1080 …) is a flat spin about the **vertical axis**: the skier stays upright and turns round. A flip turns head over heels about the **side-to-side axis**. The two never share a drawing or a number (the Soft Landings review, I2).
> - **F6's tuck ratio is used only for flips.** F6 measured tuck vs layout *about the somersault axis*, without skis. So the brief's "12 kg·m² × 0.46" example is taught as an aerials flip (research context), and the Cinder Peak 360 gets its own model: arms in or out, plus two skis as rods with the parallel-axis term (A5). This changes where the brief put the ratio (open question 3).
> - **The standing-skier model uses the skis, not the boot sole.** The brief's A8 suggests a boot sole as the base. A boot clamped to a ski is supported by the ski, so leaning past the boot heel wouldn't tip a skier on snow; the spec's model has two ski contacts 1.50 m apart (open question 1).
> - **Number answers are accepted within ±1%** (at least ±0.01), the lesson asks for three significant figures, and every number answer carries its unit except counts, ratios, radians, degrees per second and fractions of g.
> - **The final has 15 items, three per lesson. Pass: 12 of 15** on the first try (80%). It covers 15 of the 19 skills.
> - **From the Soft Landings review:** no prompt states a comparison that A10 hasn't checked numerically; the worked examples use different numbers from the guided items that follow; no bench or readout shows a number a question asks for before it's asked; "an" before 8, 11 and 18 (the script checks every prompt).

---

# PART A: EDUCATIONAL CONTENT

## A1. Metadata

| Field | Value |
|---|---|
| Sport | Mathlete Ski (`ski`) |
| Course | Physics (`phys1`) |
| Unit | 7: Rotation, Torque, and Mechanical Advantage |
| Lessons | 1. Spin Count (`phys1.rotational-kinematics`) · 2. Pole Plant (`phys1.torque-and-levers`) · 3. Lift Room (`phys1.rotational-dynamics`) · 4. Balance Point (`phys1.static-equilibrium`) · 5. Spin Lab (`phys1.rotational-inertia`) |
| Module name | **Spin Theory.** Lab id `spin-theory`. Checked 2026-12-17: no lab, lesson, activity or spec in `content/`, `learning-lab/`, `curriculum/lesson-library/`, `scripts/`, `docs/` or `lesson-specifications/` uses "spin-theory" or "Spin Theory" (the MTB U7 brief's rejected candidate of that name was never built). |
| Student role | **Spin analyst** for the Cinder Peak park crew (fictional). **Marlo Senn** (fictional; they/them), the terrain-park crew lead, asks the park questions at the big-air kicker. **Sol Varga** (fictional; they/them), the lift maintenance lead, asks the Lift Room questions. The skier is "the crew's test skier" and isn't named (`cinder-peak.md`). |
| The places | **The big-air kicker** (the park's biggest jump, where spins are filmed) and **the Park Chair's drive station** (motor, gearbox, bullwheel), both fictional (`cinder-peak.md`) |
| Artifact | **Spin Sheet:** a one-page analysis of a spin and of the lift that carried the skier up, from the student's saved answers (A9) |
| Estimated time | About 35 minutes per lesson (Lesson 3 about 45, with the Drive Sheet), 20 minutes for the final and 10 for the Spin Sheet: about 3½ hours |
| Levels | Foundation · Application · Challenge (stored as beginner, intermediate, advanced) |

## A2. Standards and learning objectives

**What was confirmed, and where.** No standards page was re-read for this spec. The links below were read and confirmed for the MTB Unit 7 spec (Assist Mode, 2026-12-12) and are cited here as that spec recorded them:
- **AP Physics 1** course page (https://apcentral.collegeboard.org/courses/ap-physics-1/course) lists "Unit 5: Torque and Rotational Dynamics" and "Unit 6: Energy and Momentum of Rotating Systems". Topic numbers inside them weren't read, so they're cited by unit.
- **NGSS HS-PS3-1** (https://www.nextgenscience.org/pe/hs-ps3-1-energy): "Create a computational model to calculate the change in the energy of one component in a system when the change in energy of the other component(s) and energy flows in and out of the system are known." It fits the spin energy that rises when a skier pulls in (Lesson 5).
- **CCSS HSN.Q.A.1** ("Use units as a way to understand problems and to guide the solution of multi-step problems…"): read as quoted on the NGSS HS-PS3-1 page, marked "quoted via NGSS".
- **CCSS HSA-CED.A.4** (https://www.thecorestandards.org/Math/Content/HSA/CED/): "Rearrange formulas to highlight a quantity of interest, using the same reasoning as in solving equations."

| Lesson | Skill id | Objective (student-facing) | Standard |
|---|---|---|---|
| 1 | `phys1.rotational-kinematics.angle-units` | I can switch a spin's size between degrees, turns and radians. | HSN.Q.A.1 (quoted via NGSS); AP Physics 1 Unit 5 |
| 1 | `phys1.rotational-kinematics.angular-speed` | I can find a spin rate from the rotation and the airtime, and convert it between rev/s, degrees per second, rad/s and rpm. | HSN.Q.A.1 (quoted via NGSS); AP Physics 1 Unit 5 |
| 1 | `phys1.rotational-kinematics.linear-angular` | I can use v = ωr to link a bullwheel's spin to the rope's speed. | AP Physics 1 Unit 5; [HSA-CED.A.4](https://www.thecorestandards.org/Math/Content/HSA/CED/) |
| 1 | `phys1.rotational-kinematics.angular-acceleration` | I can find a bullwheel's angular acceleration at start-up, α = Δω ÷ Δt, and the rope's acceleration, a = αr. | AP Physics 1 Unit 5 |
| 2 | `phys1.torque-and-levers.torque` | I can calculate a torque, τ = rF sin θ. | AP Physics 1 Unit 5 |
| 2 | `phys1.torque-and-levers.crank-torque` | I can explain and calculate how the torque from a pole push changes with the pole's angle. | AP Physics 1 Unit 5 |
| 2 | `phys1.torque-and-levers.mechanical-advantage` | I can find a lever's mechanical advantage and what it costs in distance. | AP Physics 1 Unit 5 |
| 3 | `phys1.rotational-dynamics.gear-ratio` | I can calculate a gearbox's ratio and say what it does to speed and torque. | AP Physics 1 Unit 5 |
| 3 | `phys1.rotational-dynamics.drivetrain` | I can follow rotation from motor to gearbox to bullwheel to find the rope's speed, or the motor's rpm. | AP Physics 1 Unit 5 |
| 3 | `phys1.rotational-dynamics.wheel-torque` | I can find the pull on the rope from the power and speed, and the torque at the bullwheel and at the motor. | AP Physics 1 Unit 5 |
| 3 | `phys1.rotational-dynamics.gear-choice` | I can choose a gear ratio for a lift drive, or none at all, and explain the trade-off between torque and speed. | AP Physics 1 Unit 5 |
| 3 | `phys1.rotational-dynamics.angular-velocity` | I can use ω in rad/s with P = τω to link a drive's power, torque and spin rate. | AP Physics 1 Units 5 and 6; [HSA-CED.A.4](https://www.thecorestandards.org/Math/Content/HSA/CED/) |
| 4 | `phys1.static-equilibrium.equilibrium-conditions` | I can use ΣF = 0 and Στ = 0 for a bullwheel turning steadily and for a skier standing still. | AP Physics 1 Unit 5 |
| 4 | `phys1.static-equilibrium.weight-distribution` | I can find how a skier's weight is shared between the front and back of their skis. | AP Physics 1 Unit 5 |
| 4 | `phys1.static-equilibrium.pitch-over` | I can find the hardest slowdown before a model skier tips forward, and explain how a slope changes it. | AP Physics 1 Unit 5 |
| 5 | `phys1.rotational-inertia.moment-of-inertia` | I can explain moment of inertia, and find a ski's about a spin axis with the parallel-axis term. | AP Physics 1 Unit 5 |
| 5 | `phys1.rotational-inertia.rotational-energy` | I can calculate a spinning skier's rotational kinetic energy, and explain why it rises when they pull in. | AP Physics 1 Unit 6; [HS-PS3-1](https://www.nextgenscience.org/pe/hs-ps3-1-energy) |
| 5 | `phys1.rotational-inertia.angular-momentum` | I can use L = Iω, and its conservation, to explain spinning faster with arms in. | AP Physics 1 Unit 6 |
| 5 | `phys1.rotational-inertia.bike-stability` | I can weigh claims about why a skier spins faster when they pull their arms in. | AP Physics 1 Unit 6 |

All 19 skills of the unit appear. Four of them still read with bike words on the Ski pages; B9 proposes Ski wording.

## A3. Prerequisite knowledge

| Needed | Taught in | How Spin Theory helps a student who lacks it |
|---|---|---|
| Circumference πd = 2πr | Geometry Unit 7 (MTB lab Wheel Bench) | Lesson 1 draws the bullwheel with its radius and the rope's distance per turn. |
| Angular velocity, v = ωr | Physics Unit 6 (`phys1.uniform-circular-motion`; MTB lab Speed by Design; no Ski lab yet) | Lesson 1 restates it from turns per second before using it. |
| Weight = mg, ΣF = 0 | Physics Unit 3 | Lesson 4 draws both free-body diagrams (bullwheel, skier) first. |
| Power, P = Fv | Physics Unit 4 (MTB lab Speed Without Pedals; no Ski lab yet) | Lesson 3 writes P = ΔT × v beside P = τω. |
| The skier's center of mass and the test skier's 75 kg | Physics Unit 5 (Soft Landings, Lesson 4) | Lesson 4 reuses Soft Landings' numbers (75 kg; center of mass 0.94 m up) and says where they come from. Lesson 5 picks up Soft Landings' "a spin can't change the path" and adds what a spin *can* change. |
| Sine of an angle | Geometry Unit 3 (MTB lab Panel Point) | Lesson 2 draws the push split into "across the pole" and "along the pole". |

## A4. Real-world sport context

**The scenario.** Cinder Peak's park crew (fictional) films spins off the big-air kicker. Marlo Senn (fictional), the crew lead, gives the student, the crew's new spin analyst, one question: *"A skier gets about two seconds in the air. How fast do they have to turn to finish a 1080? Why do they spin faster when they pull their arms in, and slower with skis on? And what does all that turning have in common with the chairlift that carried them up?"* Sol Varga (fictional), the lift maintenance lead, opens the Park Chair's drive station for the second half. The Spin Sheet is the answer.

**What's real (from the brief):**
- **Spins are named in degrees.** One study measured elite snowboarders' backside 720°, 1080°, 1440° and 1800° tricks (F8). Their mean flight times were 2.33, 2.47, 2.58 and 2.64 s, "measured from takeoff to landing" (F9). The study was "at an outdoor dry slope with airbag landings" (F8); the lab says so wherever its numbers appear.
- **Freeskiers' airtime.** On one slopestyle big-air jump with a 14 m kicker-to-knuckle distance, athletes' air time was "just below 2 seconds" (F11).
- **Aerials flip and twist.** FIS's jump chart gives each aerials jump a code and a degree of difficulty, with somersault positions (tuck, pike, lay) and twists in the names: "Back Full-Double Full bFdF" (F1). FIS describes kickers, the inrun and the landing hill, and scoring (F2–F4: context only).
- **Pulling in speeds up a flip.** In a study of 34 divers and gymnasts (F7), "While holding a posture the athlete is quasi-rigid, so H ≈ Iyyω", and the median moment of inertia relative to a layout was 0.46 for a tuck, 0.49 for a pike and 0.34 for a tight tuck (F6). These are **about the somersault axis and without skis**.
- **Skis make twisting harder.** A simulation study of aerials found "The main limiting factor was the increased whole body frontal moment of inertia due to the equipment" (F5).
- **A puzzle.** In the snowboard study, "Contrary to conventional expectations, the moment of inertia during the takeoff phase increased as trick difficulty rose" (F10).
- **Lift drives.** One ropeway maker's geared drive has a "4-stage planetary gearbox", "max. drive torque 440 kNm", drive bullwheels of "4.20 m to 5.30 m", and "The planetary gearbox achieves an efficiency of 95%" (F13). Gearless drives have a motor whose "output shaft is connected directly to the sheave" (F14); a second maker's range runs "from 144 to 630 kNm" (F15). Detachable chairlifts run at "up to 6 m/s" (F16); one resort's four-seat chairlift runs at "5 m/s" (F17).
- **No maker, resort, team or athlete is named in the lab.** FIS, the researchers and the journals are named only as sources.

**Modeling assumptions (from the brief, A1–A9; how this spec uses each):**
- **A1:** g = 9.8 m/s²; no air drag.
- **A2:** in the air, the skier's angular momentum about the spin axis is constant (no outside torque about the center of mass); while a posture is held, L = Iω.
- **A3:** average spin rate = rotation ÷ airtime, with the whole airtime spent spinning. This is the *minimum* average; the lab says real spins are faster mid-air.
- **A4:** a model skier's moment of inertia. Used two ways: (a) **for a flip** (side-to-side axis), the brief's 12 kg·m² laid out with skis and F6's 0.46 for a tuck; (b) **for a 360** (vertical axis), a body of 2.8 kg·m² with arms wide and 1.2 kg·m² with arms in, plus two skis, each a 2.0 kg, 1.70 m uniform rod whose middle is 0.15 m from the axis (spec model values, A5).
- **A5:** the Park Chair's drive is one motor, one 75 : 1 gearbox (model) at 95% (F13), and a 5.0 m bullwheel (inside F13's 4.20–5.30 m).
- **A6:** at constant speed the bullwheel is in rotational equilibrium, drive torque = (T_tight − T_slack) × r, with a model 300 kW demand setting ΔT through P = ΔT × v.
- **A7:** a pole push as a model 150 N at a lever arm and angle, τ = rF sin θ: never a technique cue.
- **A8:** a model standing skier, a point mass on a rigid base, weight shared by Στ = 0, tipping when the center of mass passes the end of the base, and a/g = ℓ/H for a hard slowdown. This spec takes the base as the skis' two contacts (authoring decision; open question 1), labelled "a model skier, not a stance".
- **A9:** lift start-up as a constant angular acceleration over a model 10 s.

**Careers** (brief §8):
- **Lift technician:** "Diagnose, troubleshoot, and repair mechanical, electrical, hydraulic, control, and structural lift system issues", working "in accordance with ANSI B77" (a resort's job listing).
- **Mechanical engineer:** "Perform engineering duties in planning and designing tools, engines, machines, and other mechanically functioning equipment" (O*NET 17-2141.00).
- **Coach:** "Keep and review paper, computerized, and video records of athlete, team, and opposing team performance" (O*NET 27-2022.00; a general profile).
- Named once, on the completion screen and on the Spin Sheet.

**Fictional elements:** Cinder Peak, its park and big-air kicker, the Park Chair and its drive station, Marlo Senn, Sol Varga, the test skier, the spin analyst role, the 1080 Marlo films, the 2.0 s airtime as a classroom value, the test skier's body and ski numbers, the aerialist's 12 kg·m², the 75 : 1 gearbox, the 300 kW demand, the rope tensions, the 10 s start-up, the pole push, Sol's pry bar and cover plate, and the ski-contact model.

**Disclaimers** (brief §10 and `cinder-peak.md`, word for word, with straight apostrophes; B6):
1. "This lesson is physics, not instruction or safety advice. Real terrain-park features are designed, built and inspected by trained park crews. Never test a landing, a speed or a trick because of a calculation here." (Soft Landings' park note, required in every Cinder Peak park lab.)
2. "This lesson is physics, not coaching. Spin rates and airtimes here are model outputs from published research, never targets. Freestyle tricks are learned with qualified coaches, on features built and inspected by trained park crews; never try a trick because of a calculation here."
3. "A fictional lift. Real lifts are designed, inspected and maintained by trained lift technicians to standards such as ANSI B77. These numbers are typical published values, not any real lift's settings."
4. "This is about how mass far from the axis slows a spin. It isn't advice about choosing skis, bindings or settings."
5. "The snowboard numbers come from a study on a dry slope with airbag landings; the gymnast and diver ratios aren't measured on skiers."
6. "Cinder Peak and its park are made up for this lesson. Spin times and rates come from published freestyle research; the skier's body numbers, the Park Chair's drive and its rope tensions are model values." (The brief's §7 label, joined to the setting's fiction note.)
7. "The standing skier here is a model, not a stance. It isn't advice on how to stand, lean, slow down or stop."
8. A model note (the physics rules' "stated model"): "The model treats a spinning skier as rigid while they hold a position, with no air drag and no outside torque in the air, and a lift drive as one motor, one gearbox and one bullwheel. Real spins and real lifts are more complicated."

## A5. The central model

**One question, two machines.** Everything that turns in this unit is described by the same few quantities: an angle, a rate (ω), a torque (τ), a moment of inertia (I) and an angular momentum (L).

**The test skier** (Soft Landings' model, reused unchanged): 75 kg with skis and boots (weight 735 N); center of mass 0.94 m above the snow when standing.

**The spin** (vertical axis; A2, A3, A4b):

| Quantity | Value |
|---|---|
| A 1080 | 3 turns = 6π ≈ 18.8 rad |
| Airtime (classroom, F11 "just below 2 seconds") | 2.0 s |
| Average spin rate | 1.50 rev/s = 540°/s = 9.42 rad/s = 90.0 rpm |
| Body (model) | 2.8 kg·m² arms wide; 1.2 kg·m² arms in |
| One ski (model rod: 2.0 kg, 1.70 m) | mL²/12 = 0.482 kg·m² about its middle; + md² (d = 0.15 m) = 0.527 kg·m² about the spin axis |
| Skier with skis | 3.85 kg·m² arms wide; 2.25 kg·m² arms in |
| Leaving at 1.0 rev/s arms wide | L = 24.2 kg·m²/s; KE = 76.0 J |
| Arms in | 1.71 rev/s; KE = 130 J (the muscles do the work) |
| Arms in, no skis (same L) | 3.21 rev/s: the skis nearly halve the spin rate (F5's direction) |

**The flip** (side-to-side axis; aerials context, A4a, F6): laid out with skis 12 kg·m² (model) at 0.75 rev/s; tuck × 0.46 = 5.52 kg·m², so 1.63 rev/s; L = 56.5 kg·m²/s; KE 133 J → 290 J (the brief's numbers, recomputed).

**The Park Chair** (fictional; `cinder-peak.md`, this spec owns it):

| Quantity | Value |
|---|---|
| Bullwheel | 5.0 m across, r = 2.5 m (F13's range) |
| Rope speed | 5.0 m/s (F17; F16's "up to 6 m/s") |
| Bullwheel ω | 2.00 rad/s = 19.1 rpm; rope per turn πd = 15.7 m |
| Start-up (A9) | 0 → 2.00 rad/s in 10 s: α = 0.200 rad/s², rope a = 0.500 m/s² |
| Demand (A6) | 300 kW → ΔT = 60.0 kN → τ = 150 kN·m at the bullwheel (inside F15's 144–630 kN·m, under F13's 440) |
| Rope tensions (model) | tight 180 kN, slack 120 kN (difference 60 kN); the frame holds 300 kN |
| Gearbox (A5) | 75 : 1 at 95% (F13): motor 1432 rpm = 150 rad/s, 2105 N·m, 316 kW |
| Alternatives | 60 : 1: motor 1146 rpm, 2632 N·m. Gearless (F14, F15): the motor turns at 19.1 rpm and gives all 150 kN·m |

**The standing skier** (A8, spec model): the skis touch the snow at a front and a tail contact **1.50 m apart**; the center of mass is **0.70 m ahead of the tail contact** and 0.94 m up, so ℓ = 0.80 m behind the front contact. Front 343 N, tail 392 N. Tip-forward limit a/g = ℓ/H = 0.851 on the flat; (ℓ/H) cos θ − sin θ facing down a slope: 0.458 at 20°, 0.237 at 30° (Tabletop 3's landing angle).

**The pole and the lever** (A7, spec model): a 150 N push, hand 1.20 m from the pole's tip; Sol's pry bar with a 1.20 m effort arm and a 0.15 m load arm (MA 8.00).

**The formulas:**

| Quantity | Formula |
|---|---|
| Angle | 1 turn = 360° = 2π rad |
| Average spin rate | ω = θ ÷ t (A3); rev/s = rpm ÷ 60; rad/s = rev/s × 2π |
| Rolling rope | v = ωr; rope per turn = πd |
| Angular acceleration | α = Δω ÷ Δt; a = αr |
| Torque | τ = rF sin θ (θ between the lever and the push) |
| Lever | MA = output force ÷ input force = effort arm ÷ load arm; the effort moves MA times as far |
| Gearbox | ratio = motor rpm ÷ output rpm; τ_out = τ_motor × ratio × efficiency |
| Rope pull and torque | P = ΔT × v; τ = ΔT × r; P = τω |
| Bullwheel balance | Στ = 0: τ_drive = (T_tight − T_slack) × r; ΣF = 0: frame = T_tight + T_slack |
| Skier balance | N_front = mg × b ÷ base; tip-forward a/g = (ℓ/H) cos θ − sin θ |
| Moment of inertia | rod about its middle mL²/12; parallel-axis I = I_middle + md²; I's add |
| Rotation energy, angular momentum | KE = ½Iω²; L = Iω; I₁ω₁ = I₂ω₂ |

**What's physically meaningful:** every rate, torque, force and energy is positive. A3's spin rate is an average over the whole airtime (a minimum: real skiers spin faster mid-air and slow to land). The tip-forward limit falls as the slope steepens and would reach zero on a slope where tan θ = ℓ/H (about 40°); no item goes past 30°.

**What the model leaves out** (said beside the benches): twisting and somersaulting together, the skier changing shape gradually, air drag, the push off the kicker that starts the spin, the rope's own weight and sag, friction in the bullwheel's bearings, the gearbox's stages, the lift's chairs and riders as separate loads, the skier's ankles and boots, and how snow and skis actually share load along their length.

## A6. Lessons: progressive teaching sequence

Every lesson ends with a written reflection, saved for the tutor and printed on the Spin Sheet. Disclaimer 1 shows on every mission; 2 beside every spin rate or airtime; 3 everywhere the Park Chair's drive appears.

### Lesson 1: Spin Count (`phys1.rotational-kinematics`)

1. **Hook:** "Marlo plays a clip from the big-air kicker: the test skier spins a 1080. 'Three turns. About two seconds in the air. How fast is that?' Then Sol, on the radio: 'And my bullwheel turns the whole lift at under 20 rpm. Who's really spinning fast?'"
2. **Objectives:** `angle-units`, `angular-speed`, `linear-angular`, `angular-acceleration`.
3. **Concepts and explanations:**
   - **Spins are angles.**
     - *Simple:* a 360 is one full turn about the vertical axis: the skier stays upright and turns round. 1 turn = 360° = 2π rad. Spins are named in degrees: 720, 1080, 1440, 1800 (F8, F9).
     - *Advanced:* radians are arc length ÷ radius, which is why v = ωr needs ω in rad/s.
     - *Common errors:* typing the degrees again (`same-value`); 360 ÷ degrees (`inverted-conversion`); turns for radians (`revs-for-radians`); π for 2π (`pi-not-2pi`).
   - **Spin rates.**
     - *Simple:* average spin rate = rotation ÷ airtime (A3). Turns per second × 360 = degrees per second; × 2π = rad/s; × 60 = rpm.
     - *Advanced:* this is the *least* average rate that finishes the spin; a real skier spins up off the lip and slows to land, so they turn faster in the middle.
     - *Common errors:* `forgot-time`, `deg-for-rev`, `deg-for-rad`, `rev-for-rad`, `rad-for-rev`, `divided-60`, `inverted-rate`.
   - **A spinning wheel moves a rope.**
     - *Simple:* the rope moves one circumference (πd) for each turn of the bullwheel, so v = ωr. The bullwheel's own ω and rpm are questions (`sc-bull-omega`, `sc-bull-rpm`), so the explanation shows the method only.
     - *Common errors:* `diameter-for-radius`, `multiplied`, `radius-for-circumference`.
   - **Angular acceleration.**
     - *Simple:* α = Δω ÷ Δt, in rad/s². The rope's acceleration is a = αr.
     - *Common errors:* `multiplied`, `inverted-rate`, `linear-for-angular`, `angular-for-linear`.
4. **Predict first:** "Which turns more times per minute: the test skier in a 1080, or the Park Chair's bullwheel?" (The skier / The bullwheel / About the same.) Revealed on the spin counter after `sc-rpm` and `sc-bull-rpm` are answered (90 rpm vs 19.1 rpm).
5. **Worked examples: different numbers.**
   - **A 720 in 1.6 s.** 720° = 2 turns = 4π ≈ 12.6 rad. Average rate: 2 ÷ 1.6 = 1.25 rev/s = 7.85 rad/s = 75.0 rpm. *In context:* the whole flight is spent turning, so this is the least it averages.
   - **A smaller bullwheel:** 4.4 m across (r = 2.2 m, inside F13's range) with the rope at 4.0 m/s: ω = 4.0 ÷ 2.2 ≈ 1.82 rad/s ≈ 17.4 rpm. *In context:* a big wheel turns slowly even when the rope is fast.
6. **Interactive activity: the spin counter.**
   - **Spin view:** the test skier seen **from above** (a dot for the axis, a line for the skis, a nose mark) and **from the side** (upright; the skis shorten to end-on and back, as fixed in Soft Landings). Controls: rotation (180°–1800°, steps of 180°) and airtime (1.0–2.8 s). A strobe shows where the skier faces every 0.1 s; equal angles between frames show a steady average rate. No rate is printed.
   - **Bullwheel view:** the Park Chair's bullwheel with a marked spoke and a rope marker. Controls: rope speed (4.0–6.0 m/s) and a "Start up" button with start-up time (6–16 s). The wheel turns at its computed rate; the rope marker moves one circumference per turn. No ω or rpm is printed.
   - **Discovery:** the skier's spin is several times faster than the bullwheel's, but the bullwheel's big radius makes its rope move fast.
7. **Guided practice:** `sc-revs`, `sc-rad`, `sc-180`, `sc-rate`, `sc-deg-s`, `sc-rad-s`, `sc-rpm`, `sc-1440`, `sc-compare`, `sc-360-time`, `sc-bull-omega`, `sc-bull-rpm`, `sc-rope-turn`, `sc-alpha`, `sc-alpha-a`, `sc-alpha-t`, `sc-write` (A7).
8. **Knowledge check:** `kc-sc-1`, `kc-sc-2`, `kc-sc-3`, `kc-sc-4`.
9. **Independent practice:** **"Spin table"** (`p-sc-rate`): a rotation of 360°–1440° (steps of 180°) in an airtime of 1.2–2.6 s (steps of 0.2 s): the average angular velocity in rad/s. 56 sheets.
10. **Completion:** badge **Rev Counter**.

### Lesson 2: Pole Plant (`phys1.torque-and-levers`)

1. **Hook:** "On the flat by the kicker, the test skier pushes on a pole. Marlo: 'Push straight down a pole that's standing straight up: nothing swings. Lean it, and the same push swings it. Why?' In the Lift Room, Sol lifts a steel cover plate with one hand on a long bar."
2. **Objectives:** `torque`, `crank-torque`, `mechanical-advantage`.
3. **Concepts and explanations:**
   - **Torque.**
     - *Simple:* torque is how hard a force turns something about a pivot: τ = rF sin θ, with r the lever arm in metres and θ the angle between the lever and the push. Unit N·m. Here the pivot is the pole's tip in the snow, and the lever arm runs from the tip to the hand (A7: a model push, never a technique cue).
     - *Advanced:* only the part of the push *across* the pole turns it; the part along the pole just pushes it into the snow.
     - *Common errors:* `divided`, `cm-not-m`, `same-arm`, `multiplied`.
   - **Torque and the pole's angle.**
     - *Simple:* push straight down: a vertical pole has θ = 0° and no torque; leaning 30° gives sin 30° = ½ of the most; the most is at 90°.
     - *Common errors:* `ignored-angle`, `cos-for-sin`.
   - **Mechanical advantage.**
     - *Simple:* MA = output force ÷ input force. For a lever, MA = effort arm ÷ load arm.
     - *Advanced:* a lever doesn't give something for nothing: the hand moves MA times as far as the load (the work is the same, ignoring losses).
     - *Common errors:* `ratio-upside-down`, `added-arms`, `divided`, `multiplied`, `same-value`.
4. **Predict first:** "The same straight-down push on a pole leaning 30° from vertical, compared with the pole at right angles to the push. The torque is…" (Half / The same / Zero.) Revealed on the pole bench.
5. **Worked example: a different push.**
   - **Given:** 120 N at right angles to a pole, hand 1.10 m from the tip.
   - **Torque:** 1.10 × 120 × sin 90° = 132 N·m.
   - **At 45°:** 1.10 × 120 × sin 45° ≈ 93.3 N·m.
   - **A lever:** a 1.00 m effort arm and a 0.25 m load arm give MA = 4.00: a 100 N push lifts 400 N, and the hand moves 4 times as far.
6. **Interactive activity: the pole bench and the pry bar.**
   - **Pole bench:** a pole planted in the snow, a hand, and a push arrow. Controls: the pole's lean (0°–90°, arrow keys in 15° steps), push (50–250 N, "model value"), hand height on the pole (0.90–1.30 m). The push splits into an "across the pole" arrow and an "along the pole" arrow; an unnumbered torque bar grows and shrinks; a trace of torque against angle draws the sine shape.
   - **Pry bar:** Sol's bar on a pivot with the plate on the short side. Controls: pivot position, push. Arrows show the two forces and the two distances moved, unnumbered.
   - **Discovery:** the torque is zero when the push runs along the pole and biggest at right angles; a bar multiplies force and costs distance.
7. **Guided practice:** `pp-90`, `pp-zero`, `pp-30`, `pp-60`, `pp-shape`, `pp-force`, `pp-ma-def`, `pp-ma`, `pp-ma-out`, `pp-ma-in`, `pp-ma-dist`, `pp-write` (A7).
8. **Knowledge check:** `kc-pp-1`, `kc-pp-2`, `kc-pp-3`.
9. **Independent practice:** **"Torque table"** (`p-pp-torque`): a push of 100–250 N (steps of 50) at a lever arm of 1.00–1.30 m (steps of 0.10) at 30°, 60°, 90° or 120°: τ. 64 sheets.
10. **Completion:** badge **Lever Hand**.

### Lesson 3: Lift Room (`phys1.rotational-dynamics`)

1. **Hook:** "Sol opens the drive station. 'The motor spins fast and gives a small torque. The bullwheel turns slowly and needs a huge one. The gearbox in between trades one for the other. Some lifts don't have a gearbox at all (F14, F15). Work out what each choice asks of the motor.'"
2. **Objectives:** `gear-ratio`, `drivetrain`, `wheel-torque`, `gear-choice`, `angular-velocity`.
3. **Concepts and explanations:**
   - **Gear ratio.**
     - *Simple:* ratio = motor rpm ÷ bullwheel rpm. A 75 : 1 gearbox turns the bullwheel once for every 75 motor turns.
     - *Advanced:* torque goes the other way: τ_out = τ_motor × ratio × efficiency (F13: 95%).
     - *Common errors:* `ratio-upside-down`, `subtracted`, `forgot-gearbox`, `same-value`.
   - **From power to torque.**
     - *Simple:* the motor's power reaches the rope as a pull difference ΔT between its tight and slack sides: P = ΔT × v. At the bullwheel, τ = ΔT × r, and P = τω with ω in rad/s.
     - *Common errors:* `multiplied`, `inverted-rate`, `divided`, `diameter-for-radius`, `rpm-for-rad`, `rev-for-rad`.
   - **Losses.**
     - *Simple:* only 95% of what goes in comes out (F13), so the motor must give a little *more* torque and power: ÷ 0.95.
     - *Common errors:* `forgot-efficiency`, `efficiency-wrong-way`.
   - **Choosing a drive.**
     - *Simple:* a bigger ratio lets a fast, low-torque motor turn the bullwheel; a smaller ratio needs a slower, stronger motor; no gearbox at all needs a motor that turns at the bullwheel's 19.1 rpm and makes the whole 150 kN·m itself (F14, F15).
     - *Advanced:* the power is the same in each case (less the gearbox's loss): P = τω trades torque for speed.
4. **Predict first:** "Keep the motor's speed and swap the 75 : 1 gearbox for a 60 : 1. The rope will…" (Speed up / Slow down / Stay the same.) Revealed on the drive bench.
5. **Worked example: a different drive.**
   - **Given:** a 4.4 m bullwheel (r = 2.2 m) with the rope at 4.0 m/s, an 80 : 1 gearbox at 95% (model), and a 200 kW demand (model).
   - **Bullwheel:** ω = 4.0 ÷ 2.2 ≈ 1.82 rad/s ≈ 17.4 rpm. **Motor:** 17.4 × 80 ≈ 1389 rpm.
   - **Pull:** 200 000 ÷ 4.0 = 50.0 kN. **Bullwheel torque:** 50.0 × 2.2 = 110 kN·m.
   - **Motor torque:** 110 000 ÷ (80 × 0.95) ≈ 1447 N·m.
   - **In context:** the gearbox lets a motor with about 1/76 of the torque turn the bullwheel.
6. **Interactive activity: the drive bench and the Drive Sheet.**
   - **Drive bench:** motor → gearbox → bullwheel → rope, drawn as a chain. Controls: drive (50 : 1, 60 : 1, 75 : 1, 90 : 1, or gearless), rope speed (4.0–6.0 m/s), demand (200–400 kW, "model"). Unnumbered bars show the motor's rpm and torque; the rope marker moves at its speed.
   - **Drive Sheet** (graded): a table with one row per drive, where the student fills in the motor's rpm and torque for the sheet's rope speed and demand (±1%). The first sheet is a quieter morning: 4.5 m/s and 250 kW (model). "New sheet" gives rope speeds of 4.0–6.0 m/s (steps of 0.5) and demands of 200–400 kW (steps of 50), never the guided items' 5.0 m/s and 300 kW. A row's bars fill in only after its cells are answered.
   - **Discovery:** each step down in ratio raises the motor's torque and lowers its rpm; the gearless motor turns at the bullwheel's rate and gives the whole bullwheel torque.
7. **Guided practice:** `ld-ratio`, `ld-motor-rpm`, `ld-motor-omega`, `ld-chain`, `ld-pull`, `ld-bw-torque`, `ld-power-check`, `ld-motor-ideal`, `ld-motor-t`, `ld-motor-p`, `ld-60`, `ld-60-rpm`, `ld-trade`, `ld-direct`, `ld-write` (A7), plus the Drive Sheet's cells (`drive-rpm`, `drive-torque`).
8. **Knowledge check:** `kc-ld-1`, `kc-ld-2`, `kc-ld-3`.
9. **Independent practice:** **"Motor table"** (`p-ld-motor`): a 50, 60, 75 or 90 : 1 gearbox and a rope speed of 4.0–6.0 m/s (steps of 0.5) on the Park Chair's 2.5 m radius: the motor's rpm. 20 sheets.
10. **Completion:** badge **Drive Reader** (the lesson's items, plus one Drive Sheet filled in).

### Lesson 4: Balance Point (`phys1.static-equilibrium`)

1. **Hook:** "Sol: 'All day the motor pushes on the bullwheel, and it never speeds up. Why not?' Marlo, back at the park: 'Same question for the test skier standing on the deck. Nothing moves, so every force and every torque balances. Until it doesn't.'"
2. **Objectives:** `equilibrium-conditions`, `weight-distribution`, `pitch-over`.
3. **Concepts and explanations:**
   - **Equilibrium.**
     - *Simple:* something that isn't speeding up, slowing down, or starting to turn has ΣF = 0 and Στ = 0. A bullwheel turning at a *steady* rate counts.
     - *Advanced:* for the bullwheel, Στ = 0 gives τ_drive = (T_tight − T_slack) × r, and ΣF = 0 means the frame holds T_tight + T_slack (both runs pull the same way).
     - *Common errors:* `turning-not-balanced`, `added-tensions`, `subtracted-forces`, `divided`.
   - **Weight on the front and back of the skis.**
     - *Simple:* a model, not a stance (A8): the skis touch the snow at a front and a tail contact. Torques about the tail contact: N_front × base = W × b, so N_front = W × b ÷ base; the tail carries the rest.
     - *Advanced:* lean back and b shrinks, so the front load shrinks. It reaches zero when the center of mass is straight over the tail contact: past that, nothing can balance the weight's torque.
     - *Common errors:* `swapped-ends`, `mass-for-weight`, `whole-weight`.
   - **Tipping forward.**
     - *Simple:* if the skis slow hard, the skier tends to tip forward about the front contact. Torques about it balance until a/g = ℓ ÷ H.
     - *Advanced:* facing down a slope of angle θ, gravity's pull along the slope adds to the tipping: a/g = (ℓ/H) cos θ − sin θ, smaller on steeper slopes.
     - *Common errors:* `inverted-ratio`, `wrong-end-distance`, `g-for-ms2`, `ignored-slope`, `slope-added`.
4. **Predict first:** "Facing down a 30° slope, the hardest slowdown before the model skier tips forward is… compared with flat snow." (Smaller / Bigger / The same.) Revealed on the balance bench.
5. **Worked examples: different numbers.**
   - **A smaller bullwheel:** r = 2.2 m, tight side 150 kN, slack side 100 kN (model): τ_drive = 50 × 2.2 = 110 kN·m; the frame holds 250 kN.
   - **A lighter skier (model):** 60 kg, contacts 1.40 m apart, center of mass 0.60 m ahead of the tail contact: N_front = 60 × 9.8 × 0.60 ÷ 1.40 = 252 N.
   - **Tipping:** ℓ = 0.80 m, H = 1.00 m on flat snow: a/g = 0.800.
6. **Interactive activity: the balance bench.**
   - **Bullwheel:** a free-body drawing with the tight and slack arrows, the drive torque arrow and the frame's push. Uses the Park Chair's 180 kN and 120 kN, whose torque Lesson 3 already found. A "steady / speeding up / slowing down" label follows a drive-torque slider with no number on it.
   - **Skier:** the test skier on skis on a slope, with the two contacts, the center of mass and a vertical line dropped from it. Controls: lean (moves the center of mass fore and aft), slope (0°–30°), and slowing (0 to 1 g, "model"). Two unnumbered load bars; when one reaches zero, a "tips here" marker shows and the dropped line (or, when slowing, the line of the combined pull) passes the contact.
   - **Discovery:** a load reaches zero exactly when the center of mass (or the combined pull) passes a contact; a steeper slope makes the tip-forward limit smaller.
7. **Guided practice:** `bl-cond`, `bl-drive`, `bl-frame`, `bl-weight`, `bl-front`, `bl-tail`, `bl-lean`, `bl-unload`, `bl-po-flat`, `bl-po-a`, `bl-po-20`, `bl-po-30`, `bl-write` (A7).
8. **Knowledge check:** `kc-bl-1`, `kc-bl-2`, `kc-bl-3`.
9. **Independent practice:** **"Load table"** (`p-bl-front`): a model skier of 60–90 kg (steps of 10), center of mass 0.60–0.80 m ahead of the tail contact (steps of 0.05), contacts 1.40–1.60 m apart (steps of 0.10), never with the center of mass exactly halfway (where front and tail are equal and the swapped-ends trap can't be caught): the front load. 48 sheets.
10. **Completion:** badge **Balance Keeper**.

### Lesson 5: Spin Lab (`phys1.rotational-inertia`)

1. **Hook:** "Marlo slows the 1080 clip down. 'Watch the arms. Wide at takeoff, then pulled in, and the spin speeds up. Nobody pushed them. And with skis on, it's slower than it would be without. Soft Landings showed a spin can't change the path. So what *can* it change?'"
2. **Objectives:** `moment-of-inertia`, `rotational-energy`, `angular-momentum`, `bike-stability`.
3. **Concepts and explanations:**
   - **Two axes.**
     - *Simple:* a 360 turns about the vertical axis, head to feet. A flip turns head over heels about the side-to-side axis. A moment of inertia belongs to one axis.
   - **Moment of inertia.**
     - *Simple:* how hard something is to spin up depends on where its mass sits: mass far from the axis counts with r². A ski about its middle, as a uniform rod: I = mL² ÷ 12.
     - *Advanced:* the parallel-axis term: about an axis a distance d from its middle, I = I_middle + md². The skier's I adds up from body and skis.
     - *Common errors:* `forgot-twelfth`, `end-axis`, `not-squared`, `forgot-offset`, `offset-not-squared`, `one-ski`, `forgot-skis`, `mass-not-distribution`, `wrong-axis`.
   - **Angular momentum.**
     - *Simple:* L = Iω. In the air nothing outside twists the skier (A2), so L stays the same: pull in (smaller I) and ω goes up.
     - *Advanced:* skis add mass far from the axis, so the same L gives a slower spin; aerials research found equipment "the main limiting factor" in twisting (F5).
     - *Common errors:* `inverse-flipped`, `same-value`, `rev-for-rad`, `energy-for-L`.
   - **Rotational energy.**
     - *Simple:* KE = ½Iω², with ω in rad/s.
     - *Advanced:* when the skier pulls in, L stays the same but KE *rises*: the arms do work pulling inward against the spin.
     - *Common errors:* `forgot-half`, `forgot-square`, `rev-for-rad`, `energy-conserved-spin`.
   - **Weighing claims.**
     - *Simple:* "pulling in pushes you round" (no: inside forces can't change L); "a bigger I always means a slower spin" (only for the same L).
     - *Advanced:* F10's "Contrary to conventional expectations" result: at *takeoff*, elite riders' moment of inertia was larger for harder tricks. With L = Iω, turning with a larger I at takeoff carries more angular momentum into the air, and pulling in afterwards turns it into a faster spin. (One physics explanation consistent with L = Iω; the study measured only the takeoff.)
4. **Predict first:** "The test skier pulls their arms in mid-spin. Their spin rate…" (Goes up / Goes down / Stays the same.) And: "Their spin energy…" (Goes up / Goes down / Stays the same.) Revealed on the spin bench.
5. **Worked example: a different ski and a different spin.**
   - **A longer, heavier model ski:** 2.2 kg, 1.80 m, its middle 0.20 m from the axis. I_middle = 2.2 × 1.80² ÷ 12 ≈ 0.594 kg·m²; + 2.2 × 0.20² = 0.088, so ≈ 0.682 kg·m².
   - **A spin:** 3.0 kg·m² at 1.2 rev/s pulls in to 2.0 kg·m²: L = 3.0 × 2π × 1.2 ≈ 22.6 kg·m²/s; new rate 1.2 × 3.0 ÷ 2.0 = 1.80 rev/s.
   - **In context:** the ski's moment of inertia is mostly its length (L² ÷ 12); the offset adds a little.
6. **Interactive activity: the spin bench.**
   - The test skier **from above**, spinning about a dot (the vertical axis): two arms and two skis as bars. Toggles: arms wide / in; skis on / off. Three bars, unnumbered: I, ω and L. L stays level while I and ω trade; a fourth bar shows KE rising when the arms come in.
   - **The flip card:** a separate side-on drawing, labelled "a flip: the side-to-side axis", of an aerialist in layout and in tuck, with F6's ratio and disclaimer 5. It's the only place a figure is drawn upside down.
   - **Claim cards:** "pulling in pushes you round", "skis make no difference", and F10's takeoff result, each with the research or the physics beside it.
   - **Discovery:** the dot never moves, L never changes, and every change in spin rate comes from a change in I.
7. **Guided practice:** `in-axis`, `in-rod`, `in-par`, `in-pair`, `in-wide`, `in-l`, `in-pull`, `in-noski`, `in-ke-wide`, `in-ke-in`, `in-ke-why`, `in-claim`, `in-f10`, `in-flip`, `in-flip-ke`, `in-write` (A7).
8. **Knowledge check:** `kc-in-1`, `kc-in-2`, `kc-in-3`.
9. **Independent practice:** **"Pull-in table"** (`p-in-pull`): a spin of 0.8, 1.0 or 1.2 rev/s at 3.0–4.0 kg·m² (steps of 0.25) pulls in to 1.8–2.6 kg·m² (steps of 0.2): the new rate in rev/s. 75 sheets.
10. **Completion:** badge **Spin Theorist**.

## A7. Question bank (every question)

- **Number answers** are typed with their unit and accepted within ±1% (at least ±0.01) in any unit of the right kind: rpm, rev/s and Hz are one kind (frequency); rad/s is angular velocity (rpm isn't accepted there); N·m and kN·m are torque (B2: kN·m is new); N and kN are force; W and kW power; J energy; kg·m² moment of inertia; kg·m²/s angular momentum; rad/s² angular acceleration; m/s² acceleration; s, m and cm as usual. The prompt asks for three significant figures where the answer isn't exact.
- **"Number" items** are plain numbers: turns, radians, degrees per second, ratios, mechanical advantage and fractions of g.
- **Missing units** get "Add the unit (for example N·m)." and aren't counted as a try. **A unit of the wrong kind** is wrong, code `wrong-unit` ("Torque is in N·m, not joules" for a torque typed in J).
- **Rounded values in prompts:** where a prompt shows a rounded value (19.1 rpm, 2,105 N·m, 3.85 and 2.25 kg·m², 1.71 and 1.63 rev/s), A10 checks that the key computed from the shown value and the exact key are inside each other's windows.
- **Order matters:** no prompt, option or bench shows a number before the item that asks for it. Prompts that show an earlier answer (`sc-bull-rpm`, `ld-motor-p`, `ld-trade`, `ld-direct`, `in-l`, `in-pull`, `in-ke-in`, `in-flip-ke`) come after the item that asks for it, in A7's order (checked by review).
- Every drawing an item refers to is on screen with it. Choice options are shuffled; the right one is listed first here. Every prompt citing research names it on screen in plain words ("one study of elite snowboarders, on a dry slope with airbag landings").
- Every item has three hints and a worked solution, offered after two tries or all the hints (tutors can allow it any time).

### Lesson 1: Spin Count

| ID | Skill | Level | Type | Prompt | Answer | Hints 1 → 3 | Solution | Traps (value → code → feedback) |
|---|---|---|---|---|---|---|---|---|
| `sc-revs` | angle-units | Foundation | number | Spins are named in degrees: a 720, a 1080, a 1440 (F9). How many full turns is a 1080? | 3 | 1. One full turn is 360°. 2. How many 360s fit in 1080? 3. 1080 ÷ 360. | 1080 ÷ 360 = 3 turns. | 1080 → `same-value` → "That’s the degrees. A turn is 360°." · 0.333 → `inverted-conversion` → "Turns = degrees ÷ 360, not 360 ÷ degrees." |
| `sc-rad` | angle-units | Foundation | number | The same 1080°, in radians? | 18.8 | 1. 180° = π rad. 2. Multiply by π/180, or turns × 2π. 3. 3 × 2π. | 1080 × π ÷ 180 = 6π ≈ 18.8 rad. | 3 → `revs-for-radians` → "That’s turns. One turn is 2π rad." · 61900 → `inverted-conversion` → "That’s ×180/π: the other way. Multiply by π/180." · 9.42 → `pi-not-2pi` → "A full turn is 2π rad, not π." |
| `sc-180` | angle-units | Foundation | number | The skiers in one landing study each jumped 180s (F11). A 180, in radians? | 3.14 | 1. Half a turn. 2. A full turn is 2π rad. 3. Half of 2π. | 180° = π ≈ 3.14 rad. | 0.5 → `revs-for-radians` → "That’s half a turn, in turns. In radians a half turn is π." · 180 → `same-value` → "That’s degrees. Multiply by π/180." |
| `sc-rate` | angular-speed | Foundation | quantity | Marlo films the crew’s test skier spinning a 1080 off the big-air kicker. Airtime is 2.0 s (freeskiers’ air time was “just below 2 seconds” in one study, F11). If the whole airtime is spent spinning (A3), what is the average spin rate in rev/s? | 1.50 rev/s | 1. How many turns? 2. Rate = turns ÷ time. 3. 3 ÷ 2.0. | 1080° = 3 rev; 3 ÷ 2.0 s = 1.50 rev/s. | 540 → `deg-for-rev` → "That’s degrees per second. Turns first: 1080 ÷ 360." · 0.667 → `inverted-rate` → "Rate = turns ÷ time, not time ÷ turns." · 3 → `forgot-time` → "That’s the turns. Divide by the airtime." |
| `sc-deg-s` | angular-speed | Foundation | number | That spin rate in degrees per second? | 540 | 1. Degrees ÷ seconds. 2. 1080 ÷ 2.0. 3. Or 1.5 × 360. | 1080 ÷ 2.0 = 540°/s. | 1.5 → `same-value` → "That’s turns per second. ×360." · 2160 → `multiplied` → "Divide the angle by the time." |
| `sc-rad-s` | angular-speed | Application | quantity | And as an angular velocity, in rad/s? | 9.42 rad/s | 1. One turn is 2π rad. 2. rev/s × 2π. 3. 1.5 × 2π. | 1.5 × 2π ≈ 9.42 rad/s. | 1.5 → `rev-for-rad` → "That’s turns per second. One turn is 2π rad: ×2π." · 4.71 → `pi-not-2pi` → "A full turn is 2π rad." · 540 → `deg-for-rad` → "That’s degrees per second. ×π/180." |
| `sc-rpm` | angular-speed | Application | quantity | And in rpm (turns per minute)? | 90.0 rpm | 1. A minute is 60 s. 2. Turns per second × 60. 3. 1.5 × 60. | 1.5 × 60 = 90.0 rpm. | 9.42 → `rad-for-rev` → "That’s rad/s with an rpm label. Use turns: 1.5 rev/s." · 0.025 → `divided-60` → "A minute is longer than a second: there are more turns per minute. ×60." |
| `sc-1440` | angular-speed | Application | quantity | In one study, elite snowboarders’ backside 1440s had a mean flight time of 2.58 s (F9: snowboard, on a dry slope with airbag landings). Average spin rate over the whole flight, in rad/s? | 9.74 rad/s | 1. 1440° = 4 turns. 2. Turns ÷ time, then ×2π. 3. 4 ÷ 2.58 × 2π. | 4 ÷ 2.58 ≈ 1.55 rev/s; × 2π ≈ 9.74 rad/s. | 1.55 → `rev-for-rad` → "That’s turns per second. ×2π." · 558 → `deg-for-rad` → "That’s degrees per second. ×π/180." |
| `sc-compare` | angular-speed | Challenge | choice | In the same study (F9), backside 720s had a mean flight time of 2.33 s and 1800s 2.64 s. Averaged over the flight, the 1800’s spin rate compared with the 720’s is… | about 2.2 times as fast: 2.5 times the rotation in only about 13% more time | 1. Find each rate: turns ÷ time. 2. 720: 2 ÷ 2.33. 1800: 5 ÷ 2.64. 3. Divide one by the other. | 2 ÷ 2.33 ≈ 0.858 rev/s; 5 ÷ 2.64 ≈ 1.89 rev/s; 1.89 ÷ 0.858 ≈ 2.2. | 2.5 times as fast: the rotation is 2.5 times bigger / about the same: both are in the air for about 2.5 s / slower: it’s in the air longer → `forgot-time` |
| `sc-360-time` | angular-speed | Application | quantity | At the 1080’s average 1.5 rev/s, how long does one full turn take? | 0.667 s | 1. 1.5 turns every second. 2. Time for one turn = 1 ÷ 1.5. 3. Or 2.0 s ÷ 3 turns. | 1 ÷ 1.5 ≈ 0.667 s. | 1.5 → `inverted-rate` → "That’s the rate. Time per turn = 1 ÷ rate." · 2 → `same-value` → "That’s the whole airtime, for three turns." |
| `sc-bull-omega` | linear-angular | Foundation | quantity | In the Lift Room: the Park Chair’s bullwheel is 5.0 m across (a fictional lift; drive bullwheels of 4.20–5.30 m are published, F13) and its rope runs at 5.0 m/s (a published lift speed, F17). The bullwheel’s angular velocity? | 2.00 rad/s | 1. v = ωr, so ω = v ÷ r. 2. r is half of 5.0 m. 3. 5.0 ÷ 2.5. | ω = 5.0 ÷ 2.5 = 2.00 rad/s. | 1 → `diameter-for-radius` → "Use the radius: 5.0 m across is 2.5 m from the axle." · 12.5 → `multiplied` → "ω = v ÷ r." · 0.318 → `rev-for-rad` → "That’s turns per second (v ÷ circumference). ×2π." |
| `sc-bull-rpm` | angular-speed | Application | quantity | The bullwheel’s 2.00 rad/s, in rpm? | 19.1 rpm | 1. ÷2π gives rev/s. 2. ×60 gives rpm. 3. 2.00 × 60 ÷ 2π. | 2.00 ÷ 2π ≈ 0.318 rev/s; × 60 ≈ 19.1 rpm. | 2 → `rad-for-rev` → "That’s rad/s with an rpm label. ÷2π first." · 120 → `forgot-2pi` → "Divide by 2π to get turns, then ×60." |
| `sc-rope-turn` | linear-angular | Application | quantity | How far does the rope move for one full turn of the bullwheel? | 15.7 m | 1. One turn moves the rope one circumference. 2. C = πd. 3. π × 5.0. | π × 5.0 ≈ 15.7 m. | 7.85 → `radius-for-circumference` → "Circumference is 2πr (or πd), not πr." · 31.4 → `diameter-for-radius` → "That’s 2π × the diameter. Use 2π × 2.5 m." |
| `sc-alpha` | angular-acceleration | Foundation | quantity | Sol Varga starts the lift: the bullwheel goes from rest to 2.00 rad/s in 10 s (a model start-up, A9). Its angular acceleration? | 0.200 rad/s² | 1. α = Δω ÷ Δt. 2. Δω = 2.00 − 0. 3. 2.00 ÷ 10. | 2.00 ÷ 10 = 0.200 rad/s². | 20 → `multiplied` → "α = Δω ÷ Δt." · 5 → `inverted-rate` → "Change in ω ÷ time, not time ÷ change." · 0.5 → `linear-for-angular` → "That’s the rope’s change in speed. Use ω." |
| `sc-alpha-a` | angular-acceleration | Application | quantity | During that start-up, what is the rope’s acceleration? | 0.500 m/s² | 1. a = αr. 2. α = 0.200 rad/s², r = 2.5 m. 3. 0.200 × 2.5. | 0.200 × 2.5 = 0.500 m/s² (check: 5.0 m/s in 10 s). | 0.08 → `inverted-rate` → "a = αr, not α ÷ r." · 0.2 → `angular-for-linear` → "That’s the bullwheel’s α. Multiply by r." |
| `sc-alpha-t` | angular-acceleration | Challenge | quantity | A gentler model start-up has α = 0.125 rad/s². How long does the bullwheel take to reach 2.00 rad/s? | 16.0 s | 1. α = Δω ÷ Δt. 2. Rearrange: Δt = Δω ÷ α. 3. 2.00 ÷ 0.125. | 2.00 ÷ 0.125 = 16.0 s. | 0.25 → `multiplied` → "Δt = Δω ÷ α." · 0.0625 → `inverted-rate` → "Δt = Δω ÷ α, not α ÷ Δω." |
| `sc-write` | linear-angular | Application | written | Marlo asks: “A 1080 in two seconds, and the bullwheel only turns at 19 rpm. Which is spinning faster? And how can such a slow wheel move the rope at 5 m/s?” | — (model answer: the skier (90 rpm) turns almost five times as fast as the bullwheel (19.1 rpm); the rope is fast because v = ωr and the bullwheel’s radius is large) | — | A model answer is shown after submitting. | — |
| `kc-sc-1` | angular-speed | Foundation | quantity | 60 rpm, in rad/s? | 6.28 rad/s | 1. rpm ÷ 60 = rev/s. 2. rev/s × 2π = rad/s. 3. 60 × 2π ÷ 60. | 60 × 2π ÷ 60 ≈ 6.28 rad/s. | 1 → `rev-for-rad` → "That’s rev/s. ×2π." · 377 → `forgot-60` → "rpm is per minute: ÷60." |
| `kc-sc-2` | linear-angular | Foundation | quantity | A pulley of radius 2.0 m turns at 1.5 rad/s. The rope’s speed? | 3.00 m/s | 1. v = ωr. 2. 1.5 × 2.0. 3. m/s. | 1.5 × 2.0 = 3.00 m/s. | 0.75 → `inverted-rate` → "v = ωr." |
| `kc-sc-3` | angular-acceleration | Foundation | quantity | From rest to 3.0 rad/s in 6.0 s. α? | 0.500 rad/s² | 1. α = Δω ÷ Δt. 2. 3.0 ÷ 6.0. 3. rad/s². | 3.0 ÷ 6.0 = 0.500 rad/s². | 18 → `multiplied` → "α = Δω ÷ Δt." |
| `kc-sc-4` | angle-units | Foundation | choice | A 720 is… | 2 turns, or 4π rad | 1. One turn = 360°. 2. 720° = 2 turns. 3. One turn = 2π rad. | One turn = 360° = 2π rad; 720° = 2 turns = 4π rad. | 720 rad / 2π rad / 2 rad → `revs-for-radians` |

### Lesson 2: Pole Plant

| ID | Skill | Level | Type | Prompt | Answer | Hints 1 → 3 | Solution | Traps (value → code → feedback) |
|---|---|---|---|---|---|---|---|---|
| `pp-90` | torque | Foundation | quantity | On the flat by the kicker, the crew’s test skier pushes 150 N (a model value) at right angles to a pole, with their hand 1.20 m from the pole’s tip in the snow (model). The torque about the tip? | 180 N·m | 1. τ = rF sin θ. 2. At right angles, sin 90° = 1. 3. 1.20 × 150. | 1.20 m × 150 N = 180 N·m. | 125 → `divided` → "Multiply r and F." · 18000 → `cm-not-m` → "Put the lever arm in metres: 1.20 m." |
| `pp-zero` | crank-torque | Foundation | choice | The pole stands straight up and the push is straight down along it. The torque about the tip is… | zero: the push points straight through the tip | 1. What is the angle between the pole and the push? 2. sin 0° = 0. 3. The push has no part across the pole. | θ = 0°, so τ = rF sin 0° = 0. | the most it can be / half of 180 N·m / 180 N·m, the same as before → `ignored-angle` |
| `pp-30` | crank-torque | Application | quantity | Now the pole leans 30° from vertical and the same 150 N push is straight down, so the angle between pole and push is 30° (as drawn). The torque about the tip? | 90.0 N·m | 1. τ = rF sin θ. 2. sin 30° = 0.5. 3. 180 × 0.5. | 1.20 × 150 × sin 30° = 90.0 N·m. | 180 → `ignored-angle` → "Only the part of the push across the pole turns it." · 156 → `cos-for-sin` → "Use sin θ, with θ between the pole and the push." |
| `pp-60` | crank-torque | Application | quantity | The pole leans further, 60° from vertical, with the same straight-down push. The torque? | 156 N·m | 1. Same formula. 2. sin 60° ≈ 0.866. 3. 180 × 0.866. | 1.20 × 150 × sin 60° ≈ 156 N·m. | 90 → `cos-for-sin` → "Use sin 60°, not cos 60°." · 180 → `ignored-angle` → "Only the part across the pole turns it." |
| `pp-shape` | crank-torque | Application | choice | Same push, straight down. As the angle between the pole and the push grows from 0° to 90°, the torque about the tip… | grows, and is biggest at 90° | 1. τ = rF sin θ. 2. How does sin θ change from 0° to 90°? 3. sin 0° = 0, sin 90° = 1. | sin θ rises from 0 to 1, so τ rises from 0 to rF. | shrinks, and is biggest at 0° / stays the same: the push hasn’t changed / is biggest at 45° → `ignored-angle` |
| `pp-force` | torque | Application | quantity | What push at right angles, with the hand 0.90 m from the tip, gives the same 180 N·m? | 200 N | 1. τ = rF, so F = τ ÷ r. 2. 180 ÷ 0.90. 3. More than 150 N. | 180 ÷ 0.90 = 200 N. | 162 → `multiplied` → "F = τ ÷ r." · 150 → `same-arm` → "The lever arm is shorter, so it takes more push." |
| `pp-ma-def` | mechanical-advantage | Foundation | choice | A lever’s mechanical advantage is… | the force it puts out ÷ the force put in | 1. MA compares two forces. 2. Bigger than 1 means the lever multiplies force. 3. Output ÷ input. | MA = output force ÷ input force (for a lever, effort arm ÷ load arm). | the force put in ÷ the force it puts out / the effort arm + the load arm / the torque at the pivot → `ratio-upside-down` |
| `pp-ma` | mechanical-advantage | Foundation | number | In the Lift Room, Sol lifts a steel cover plate with a pry bar: their hand is 1.20 m from the pivot and the plate is 0.15 m from it on the other side (model values). The mechanical advantage (effort arm ÷ load arm)? | 8 | 1. MA = effort arm ÷ load arm. 2. 1.20 ÷ 0.15. 3. Bigger than 1. | 1.20 ÷ 0.15 = 8.00. | 0.125 → `ratio-upside-down` → "Effort arm ÷ load arm: the long arm on top." · 1.35 → `added-arms` → "Divide the arms, don’t add them." |
| `pp-ma-out` | mechanical-advantage | Application | quantity | Sol pushes down with 160 N. How hard does the bar push up on the plate? | 1280 N | 1. Output = MA × input. 2. 8 × 160. 3. Check with torques: 160 × 1.20 = F × 0.15. | 8 × 160 = 1280 N. | 20 → `divided` → "The bar multiplies the force: × MA." · 160 → `same-value` → "A lever changes the force: × 8." |
| `pp-ma-in` | mechanical-advantage | Application | quantity | The plate needs 1,200 N to lift. What is the least push at Sol’s hand? | 150 N | 1. Input = output ÷ MA. 2. 1200 ÷ 8. 3. Torques: F × 1.20 = 1200 × 0.15. | 1200 ÷ 8 = 150 N. | 9600 → `multiplied` → "Input = output ÷ MA." · 1200 → `same-value` → "The bar does part of the work: ÷ 8." |
| `pp-ma-dist` | mechanical-advantage | Challenge | quantity | To lift the plate 2.0 cm, how far must Sol’s hand move? | 16.0 cm | 1. Force goes up 8×; distance… 2. The hand travels 8 times as far. 3. 2.0 × 8. | 2.0 × 8 = 16.0 cm: a bigger force costs a longer push. | 0.25 → `divided` → "The hand moves further than the load: × MA." · 2 → `same-value` → "The long arm moves 8 times as far as the short one." |
| `pp-write` | crank-torque | Application | written | Marlo asks: “Why does a push straight down a vertical pole not swing it, when the same push on a leaning pole does? And how does Sol lift a plate eight times heavier than their push?” | — (model answer: only the part of a push across the lever turns it (τ = rF sin θ, zero at 0°); a pry bar trades distance for force: MA = 1.20 ÷ 0.15 = 8, so the hand moves 8 times as far) | — | A model answer is shown after submitting. | — |
| `kc-pp-1` | torque | Foundation | quantity | 200 N at right angles, 0.50 m from the pivot. τ? | 100 N·m | 1. τ = rF. 2. 0.50 × 200. 3. N·m. | 0.50 × 200 = 100 N·m. | 400 → `divided` → "Multiply r and F." |
| `kc-pp-2` | crank-torque | Foundation | quantity | 100 N at 30° to a 1.0 m lever. τ? | 50.0 N·m | 1. τ = rF sin θ. 2. sin 30° = 0.5. 3. 1.0 × 100 × 0.5. | 1.0 × 100 × sin 30° = 50.0 N·m. | 100 → `ignored-angle` → "Only the part across the lever turns it." · 86.6 → `cos-for-sin` → "Use sin θ." |
| `kc-pp-3` | mechanical-advantage | Foundation | number | A lever with a 0.90 m effort arm and a 0.30 m load arm. MA? | 3 | 1. MA = effort arm ÷ load arm. 2. 0.90 ÷ 0.30. 3. Bigger than 1. | 0.90 ÷ 0.30 = 3.00. | 0.333 → `ratio-upside-down` → "Effort arm ÷ load arm." |

### Lesson 3: Lift Room

| ID | Skill | Level | Type | Prompt | Answer | Hints 1 → 3 | Solution | Traps (value → code → feedback) |
|---|---|---|---|---|---|---|---|---|
| `ld-ratio` | gear-ratio | Foundation | number | On a test drive, Sol measures the motor at 1,719 rpm while the bullwheel turns at 19.1 rpm. The gearbox’s ratio (motor turns per bullwheel turn)? | 90 | 1. Ratio = input rpm ÷ output rpm. 2. 1719 ÷ 19.1. 3. About 90. | 1719 ÷ 19.1 = 90.0, a 90 : 1 gearbox. | 0.0111 → `ratio-upside-down` → "Motor rpm ÷ bullwheel rpm: the fast side on top." · 1700 → `subtracted` → "A ratio divides." |
| `ld-motor-rpm` | drivetrain | Foundation | quantity | The Park Chair’s gearbox is 75 : 1 (a model ratio, A5). With the bullwheel at 19.1 rpm, how fast does the motor turn? | 1432 rpm | 1. The motor turns 75 times per bullwheel turn. 2. 19.1 × 75. 3. About 1,400 rpm. | 19.1 × 75 ≈ 1430 rpm (1432 from the unrounded 19.10). | 0.255 → `ratio-upside-down` → "The motor is the fast side: × 75." · 19.1 → `same-value` → "That’s the bullwheel." |
| `ld-motor-omega` | angular-velocity | Foundation | quantity | The motor’s angular velocity, in rad/s? (The bullwheel turns at 2.00 rad/s.) | 150 rad/s | 1. 75 times the bullwheel’s ω. 2. 75 × 2.00. 3. Or 1432 × 2π ÷ 60. | 75 × 2.00 = 150 rad/s. | 1430 → `rpm-for-rad` → "That’s rpm. ×2π ÷ 60." · 23.9 → `rev-for-rad` → "That’s rev/s. ×2π." |
| `ld-chain` | drivetrain | Application | quantity | Another model drive: the motor turns at 1,500 rpm through a 75 : 1 gearbox, on a bullwheel of radius 2.5 m. The rope’s speed? | 5.24 m/s | 1. Bullwheel rpm = 1500 ÷ 75. 2. To rad/s: × 2π ÷ 60. 3. v = ωr. | 1500 ÷ 75 = 20 rpm = 2.09 rad/s; × 2.5 ≈ 5.24 m/s. | 0.833 → `forgot-2pi` → "rev/s × 2πr, not × r." · 10.5 → `diameter-for-radius` → "v = ωr with r = 2.5 m." · 393 → `forgot-gearbox` → "The gearbox slows the bullwheel: ÷ 75 first." |
| `ld-pull` | wheel-torque | Foundation | quantity | The drive delivers 300 kW to the rope (a model demand, A6) at 5.0 m/s. Power = pull difference × speed. The pull difference between the rope’s two sides? | 60.0 kN | 1. P = ΔT × v. 2. ΔT = P ÷ v. 3. 300 000 W ÷ 5.0 m/s. | 300 000 ÷ 5.0 = 60 000 N = 60.0 kN. | 1500 → `multiplied` → "P = ΔT × v, so ΔT = P ÷ v." · 0.0167 → `inverted-rate` → "ΔT = P ÷ v, not v ÷ P." |
| `ld-bw-torque` | wheel-torque | Application | quantity | That 60.0 kN acts at the bullwheel’s 2.5 m radius. The torque at the bullwheel? | 150 kN·m | 1. τ = rF. 2. 2.5 × 60.0. 3. In kN·m. | 2.5 m × 60.0 kN = 150 kN·m (inside the 144–630 kN·m range of one maker’s gearless drives, F15). | 24 → `divided` → "τ = rF." · 300 → `diameter-for-radius` → "Use the radius, 2.5 m." |
| `ld-power-check` | angular-velocity | Application | quantity | Check with P = τω: 150 kN·m at 2.00 rad/s? | 300 kW | 1. P = τω. 2. 150 000 × 2.00. 3. In W, then kW. | 150 000 × 2.00 = 300 000 W = 300 kW: the same as the demand. | 75 → `divided` → "P = τω: multiply." · 2870 → `rpm-for-rad` → "ω must be in rad/s." |
| `ld-motor-ideal` | gear-ratio | Application | quantity | If the 75 : 1 gearbox lost nothing, what torque would the motor need for 150 kN·m at the bullwheel? | 2000 N·m | 1. Torque out = torque in × ratio. 2. Torque in = 150 000 ÷ 75. 3. In N·m. | 150 000 ÷ 75 = 2000 N·m. | 11300000 → `multiplied` → "The gearbox multiplies the motor’s torque, so the motor needs less: ÷ 75." · 150000 → `same-value` → "That’s the bullwheel’s torque." |
| `ld-motor-t` | wheel-torque | Challenge | quantity | The planetary gearbox is 95% efficient (a published figure, F13). What torque must the motor give? | 2105 N·m | 1. Only 95% of the motor’s torque × 75 arrives. 2. τ_motor × 75 × 0.95 = 150 000. 3. 150 000 ÷ (75 × 0.95). | 150 000 ÷ 71.25 ≈ 2110 N·m (2105). | 1900 → `efficiency-wrong-way` → "Losses mean the motor must give more, not less: ÷ 0.95." · 2000 → `forgot-efficiency` → "Add the 5% lost in the gearbox: ÷ 0.95." |
| `ld-motor-p` | angular-velocity | Challenge | quantity | The motor gives 2,105 N·m at 150 rad/s. Its power? | 316 kW | 1. P = τω. 2. 2105 × 150. 3. More than 300 kW. | 2105 × 150 ≈ 316 000 W = 316 kW (= 300 ÷ 0.95). | 300 → `forgot-efficiency` → "That’s what reaches the rope. The motor also covers the gearbox’s loss." · 3020 → `rpm-for-rad` → "ω must be in rad/s." |
| `ld-60` | gear-choice | Application | quantity | Sol’s alternative: a 60 : 1 gearbox (model, 95%) for the same 5.0 m/s and 150 kN·m. The motor’s torque? | 2632 N·m | 1. τ_motor = 150 000 ÷ (ratio × 0.95). 2. 150 000 ÷ (60 × 0.95). 3. More than 2,105. | 150 000 ÷ 57 ≈ 2630 N·m. | 2110 → `same-value` → "That’s the 75 : 1 motor." · 1680 → `ratio-upside-down` → "Less reduction means the motor needs more torque, not less." |
| `ld-60-rpm` | gear-choice | Application | quantity | And how fast does that motor turn for the same rope speed? | 1146 rpm | 1. Motor rpm = bullwheel rpm × ratio. 2. 19.1 × 60. 3. Slower than 1,432. | 19.10 × 60 ≈ 1150 rpm (1146). | 1430 → `same-value` → "That’s the 75 : 1 motor." · 0.318 → `ratio-upside-down` → "The motor is the fast side: × 60." |
| `ld-trade` | gear-choice | Challenge | choice | Keep the motor at 1,432 rpm, but swap the 75 : 1 gearbox for a 60 : 1. For the same pull on the rope, the rope… | runs 1.25 times as fast (6.25 m/s), and the motor must give 1.25 times the torque | 1. The bullwheel turns at motor rpm ÷ ratio. 2. 75 ÷ 60 = 1.25. 3. Torque at the motor = bullwheel torque ÷ (ratio × 0.95). | Bullwheel 1432 ÷ 60 ≈ 23.9 rpm, 1.25 × as fast, so 6.25 m/s; motor torque ∝ 1 ÷ ratio, so 1.25 ×. | runs 1.25 times as fast, and the motor needs less torque / runs slower, and the motor needs less torque / runs at the same speed: the motor sets it → `ratio-upside-down` |
| `ld-direct` | gear-choice | Application | choice | Some lift drives have no gearbox: the motor’s shaft “is connected directly to the sheave” (F14), and one maker’s range runs “from 144 to 630 kNm” (F15). For the Park Chair’s 150 kN·m at 5.0 m/s, such a motor must… | turn at the bullwheel’s 19.1 rpm and give all 150 kN·m itself | 1. No gearbox: ratio 1 : 1. 2. The motor turns with the bullwheel. 3. So it carries the bullwheel’s whole torque. | With no gearbox the motor turns at the bullwheel’s rate and supplies its torque: a slow, high-torque motor. | turn at 1,432 rpm and give 2,105 N·m / turn at 19.1 rpm and give 2,105 N·m / turn at 1,432 rpm and give 150 kN·m → `forgot-gearbox` |
| `ld-write` | gear-choice | Application | written | Sol asks: “Geared or gearless? Explain the trade-off using each motor’s rpm and torque, and P = τω.” | — (model answer: a gearbox lets a fast, low-torque motor (1,432 rpm, 2,105 N·m) drive the slow bullwheel; a gearless drive needs a slow motor that makes the whole 150 kN·m (19.1 rpm); the power is about the same either way (P = τω), less the gearbox’s 5% loss) | — | A model answer is shown after submitting. | — |
| `kc-ld-1` | gear-ratio | Foundation | quantity | A 50 : 1 gearbox, motor at 1,000 rpm. The output’s rpm? | 20.0 rpm | 1. The output is the slow side. 2. Output rpm = input rpm ÷ ratio. 3. 1000 ÷ 50. | 1000 ÷ 50 = 20.0 rpm. | 50000 → `ratio-upside-down` → "The output is the slow side: ÷ 50." |
| `kc-ld-2` | angular-velocity | Foundation | quantity | 500 N·m at 100 rad/s. Power? | 50.0 kW | 1. P = τω. 2. 500 × 100. 3. W, then kW. | 500 × 100 = 50 000 W = 50.0 kW. | 5 → `divided` → "P = τω: multiply." |
| `kc-ld-3` | wheel-torque | Foundation | quantity | A 40 kN pull difference on a pulley of radius 2.0 m. Torque? | 80.0 kN·m | 1. τ = r × ΔT. 2. 2.0 × 40. 3. kN·m. | 2.0 × 40 = 80.0 kN·m. | 20 → `divided` → "τ = rF." |

**The Drive Sheet's graded cells** (`drive-rpm`, `drive-torque`; Lesson 3): for each of 50, 60, 75, 90 : 1 (95%) and gearless (no loss in this model), the motor's rpm = (v ÷ 2.5) × 60 ÷ 2π × ratio, and its torque = (P ÷ v) × 2.5 ÷ (ratio × 0.95), in N·m (kN·m accepted). First sheet (4.5 m/s, 250 kW): 50 : 1 859 rpm, 2920 N·m; 60 : 1 1030 rpm, 2440 N·m; 75 : 1 1290 rpm, 1950 N·m; 90 : 1 1550 rpm, 1620 N·m; gearless 17.2 rpm, 139 kN·m. Traps: rpm ÷ ratio → `ratio-upside-down`; ω × ratio typed as rpm → `rad-for-rev`; torque without ÷ 0.95 → `forgot-efficiency`; × 0.95 → `efficiency-wrong-way`.

### Lesson 4: Balance Point

| ID | Skill | Level | Type | Prompt | Answer | Hints 1 → 3 | Solution | Traps (value → code → feedback) |
|---|---|---|---|---|---|---|---|---|
| `bl-cond` | equilibrium-conditions | Foundation | choice | The bullwheel turns at a steady 2.00 rad/s. Which is true? | ΣF = 0 and Στ = 0: it isn’t speeding up, slowing down or moving off | 1. Steady means no angular acceleration. 2. Turning at a steady rate needs no net torque. 3. The axle stays put: no net force. | Equilibrium means no acceleration of either kind; a steady spin is rotational equilibrium. | Στ = 0, but ΣF isn’t zero / ΣF = 0, but Στ isn’t zero: it’s turning / neither: it’s moving, so nothing balances → `turning-not-balanced` |
| `bl-drive` | equilibrium-conditions | Application | quantity | In a quieter hour the rope’s tight side pulls 165 kN and its slack side 125 kN (model values) at r = 2.5 m. What drive torque keeps the bullwheel turning steadily? | 100 kN·m | 1. Στ = 0: drive torque = (T_tight − T_slack) × r. 2. 165 − 125 = 40 kN. 3. 40 × 2.5. | (165 − 125) × 2.5 = 100 kN·m. | 725 → `added-tensions` → "The two sides pull opposite ways round the axle: subtract." · 16 → `divided` → "τ = r × ΔT." |
| `bl-frame` | equilibrium-conditions | Application | quantity | Both rope runs pull the bullwheel toward the lift line: 165 kN and 125 kN. What force must its frame hold back (ΣF = 0)? | 290 kN | 1. Both pulls point down the line. 2. ΣF = 0: the frame balances their sum. 3. 165 + 125. | 165 + 125 = 290 kN. | 40 → `subtracted-forces` → "For forces, both pulls point the same way: add." |
| `bl-weight` | weight-distribution | Foundation | quantity | The crew’s test skier is 75 kg with skis and boots (Soft Landings’ model). Their weight? | 735 N | 1. W = mg. 2. g = 9.8 m/s². 3. 75 × 9.8. | 75 × 9.8 = 735 N. | 75 → `mass-for-weight` → "That’s the mass. W = mg." |
| `bl-front` | weight-distribution | Application | quantity | A model, not a stance: the skis touch the snow at a front contact and a tail contact 1.50 m apart, and the skier’s center of mass is 0.70 m ahead of the tail contact. The load on the front contact? | 343 N | 1. Στ = 0 about the tail contact. 2. N_front × 1.50 = 735 × 0.70. 3. 735 × 0.70 ÷ 1.50. | 735 × 0.70 ÷ 1.50 = 343 N. | 392 → `swapped-ends` → "That’s the tail. Take torques about the tail contact for the front." · 35 → `mass-for-weight` → "Use the weight, 735 N, not the mass." · 735 → `whole-weight` → "The two contacts share the weight." |
| `bl-tail` | weight-distribution | Application | quantity | And the load on the tail contact? | 392 N | 1. ΣF = 0. 2. The two add to 735 N. 3. 735 − 343. | 735 − 343 = 392 N. | 343 → `swapped-ends` → "That’s the front." · 735 → `whole-weight` → "Subtract the front’s share." |
| `bl-lean` | equilibrium-conditions | Application | quantity | The skier leans back until their center of mass is only 0.30 m ahead of the tail contact. The front contact’s load now? | 147 N | 1. Same torque balance. 2. 735 × 0.30 ÷ 1.50. 3. Smaller than before. | 735 × 0.30 ÷ 1.50 = 147 N. | 588 → `swapped-ends` → "That’s the tail’s share." · 343 → `same-value` → "The center of mass moved: recompute." |
| `bl-unload` | equilibrium-conditions | Challenge | choice | Leaning further back, when does the front contact’s load reach zero? | when the center of mass is straight above the tail contact; any further and the torques can’t balance | 1. N_front = W × b ÷ 1.50. 2. When is that zero? 3. b = 0. | N_front ∝ b, which is zero when the center of mass is over the tail contact; past it, nothing can balance the weight’s torque. | when the center of mass is above the boots / never: the front always carries half / when the skier’s weight has halved → `whole-weight` |
| `bl-po-flat` | pitch-over | Application | number | On flat snow the skis slow hard (a model). The center of mass is ℓ = 0.80 m behind the front contact and H = 0.94 m up. The hardest deceleration before the skier tips forward, as a fraction of g (a/g = ℓ ÷ H)? | 0.851 | 1. Torques about the front contact. 2. Tips when ma × H > mg × ℓ. 3. 0.80 ÷ 0.94. | 0.80 ÷ 0.94 ≈ 0.851 g. | 1.17 → `inverted-ratio` → "ℓ ÷ H, not H ÷ ℓ." · 0.745 → `wrong-end-distance` → "Tipping forward pivots about the front contact: use the 0.80 m to it." |
| `bl-po-a` | pitch-over | Application | quantity | That limit in m/s²? | 8.34 m/s² | 1. a = (a/g) × g. 2. 0.851 × 9.8. 3. m/s². | 0.851 × 9.8 ≈ 8.34 m/s². | 0.851 → `g-for-ms2` → "That’s in g. × 9.8." |
| `bl-po-20` | pitch-over | Challenge | number | On a 20° slope, facing downhill, gravity’s pull along the slope adds to the tipping: a/g = (ℓ/H) cos θ − sin θ. The limit now? | 0.458 | 1. (ℓ/H) cos θ − sin θ. 2. 0.851 × cos 20° − sin 20°. 3. 0.800 − 0.342. | 0.851 × 0.940 − 0.342 ≈ 0.458 g. | 0.851 → `ignored-slope` → "The slope changes it: × cos θ, − sin θ." · 1.14 → `slope-added` → "Downhill, gravity helps tip you: subtract sin θ." |
| `bl-po-30` | pitch-over | Challenge | number | On 30° (the angle of Tabletop 3’s landing, from Soft Landings)? | 0.237 | 1. Same formula. 2. 0.851 × cos 30° − 0.5. 3. Smaller than on 20°. | 0.851 × 0.866 − 0.5 ≈ 0.237 g. | 0.851 → `ignored-slope` → "Include the slope." · 1.24 → `slope-added` → "Subtract sin θ." |
| `bl-write` | pitch-over | Application | written | Marlo asks: “Why does the same skier tip forward more easily on a steeper slope? And what keeps the bullwheel from speeding up when the motor pushes on it all day?” Use torques for both. | — (model answer: downhill, gravity’s along-slope part adds a forward tipping torque about the front contact, so less braking is needed to tip ((ℓ/H) cos θ − sin θ falls); the bullwheel is in equilibrium because the rope’s pull difference × r balances the drive torque) | — | A model answer is shown after submitting. | — |
| `kc-bl-1` | weight-distribution | Foundation | quantity | An 80 kg skier (model), contacts 1.50 m apart, center of mass 0.60 m ahead of the tail contact. Front load? | 314 N | 1. W = mg. 2. N_front = W × b ÷ base. 3. 80 × 9.8 × 0.60 ÷ 1.50. | 80 × 9.8 × 0.60 ÷ 1.50 ≈ 314 N. | 470 → `swapped-ends` → "That’s the tail." |
| `kc-bl-2` | pitch-over | Foundation | number | ℓ = 0.70 m, H = 1.00 m, flat snow. Tip-forward limit, in g? | 0.700 | 1. a/g = ℓ ÷ H. 2. 0.70 ÷ 1.00. 3. A fraction of g. | 0.70 ÷ 1.00 = 0.700. | 1.43 → `inverted-ratio` → "ℓ ÷ H." |
| `kc-bl-3` | equilibrium-conditions | Foundation | quantity | Tight side 100 kN, slack side 70 kN, r = 2.0 m. Steady drive torque? | 60.0 kN·m | 1. Στ = 0. 2. (T_tight − T_slack) × r. 3. (100 − 70) × 2.0. | (100 − 70) × 2.0 = 60.0 kN·m. | 340 → `added-tensions` → "Subtract the two sides." |

### Lesson 5: Spin Lab

| ID | Skill | Level | Type | Prompt | Answer | Hints 1 → 3 | Solution | Traps (value → code → feedback) |
|---|---|---|---|---|---|---|---|---|
| `in-axis` | moment-of-inertia | Foundation | choice | A 360 and a back flip turn about different axes. Which is right? | a 360 turns about the vertical axis, head to feet; a back flip turns about the side-to-side axis | 1. Picture a 360 from above. 2. The skier stays upright and turns round. 3. A flip goes head over heels. | A 360 is a flat spin about the vertical axis; a flip turns head over heels about the side-to-side axis. | both turn about the side-to-side axis / a 360 turns about the side-to-side axis; a flip about the vertical one / both turn about the vertical axis → `wrong-axis` |
| `in-rod` | moment-of-inertia | Foundation | quantity | A model ski: 1.70 m long and 2.0 kg, treated as a uniform rod spinning about its middle: I = mL² ÷ 12. Its moment of inertia? | 0.482 kg·m² | 1. I = mL² ÷ 12. 2. 2.0 × 1.70². 3. ÷ 12. | 2.0 × 2.89 ÷ 12 ≈ 0.482 kg·m². | 5.78 → `forgot-twelfth` → "A rod about its middle is mL² ÷ 12." · 1.93 → `end-axis` → "mL² ÷ 3 is a rod about its end. The ski turns about its middle." · 0.283 → `not-squared` → "Square the length." |
| `in-par` | moment-of-inertia | Application | quantity | In a 360 the spin axis runs down through the skier, and each ski’s middle is 0.15 m from it (under a boot, model). Parallel-axis: I = I_middle + md². One ski’s I about the spin axis? | 0.527 kg·m² | 1. I = I_middle + md². 2. md² = 2.0 × 0.15². 3. 0.482 + 0.045. | 0.482 + 2.0 × 0.0225 ≈ 0.527 kg·m². | 0.482 → `forgot-offset` → "Add md² for the 0.15 m offset." · 0.782 → `offset-not-squared` → "Square the offset: m × 0.15²." |
| `in-pair` | moment-of-inertia | Application | quantity | The skier’s body with arms in is 1.2 kg·m² about the spin axis (model). Body and both skis? | 2.25 kg·m² | 1. Moments of inertia add. 2. 1.2 + 2 × 0.527. 3. kg·m². | 1.2 + 1.053 ≈ 2.25 kg·m². | 1.73 → `one-ski` → "Two skis." · 1.2 → `forgot-skis` → "Add the skis." |
| `in-wide` | moment-of-inertia | Foundation | choice | With arms out wide, the body is 2.8 kg·m² (model) instead of 1.2. With the same twisting push, which spins up more easily? | arms in: less mass far from the axis, a smaller I | 1. α = τ ÷ I. 2. Which has the smaller I? 3. Mass far from the axis counts more (r²). | Same torque, smaller I, bigger α: arms in. | arms out: the arms help push / the same: the mass hasn’t changed / arms out: a bigger I spins faster → `mass-not-distribution` |
| `in-l` | angular-momentum | Foundation | quantity | Arms wide with skis, I = 3.85 kg·m² (2.8 + 1.05, model). The skier leaves the kicker spinning 1.0 rev/s (model). Angular momentum? | 24.2 kg·m²/s | 1. L = Iω. 2. ω = 2π rad/s. 3. 3.85 × 2π. | 3.85 × 6.28 ≈ 24.2 kg·m²/s. | 3.85 → `rev-for-rad` → "L = Iω with ω in rad/s: 1.0 rev/s = 2π rad/s." · 76 → `energy-for-L` → "That’s ½Iω², an energy. L = Iω." |
| `in-pull` | angular-momentum | Application | quantity | In the air they pull their arms in: I = 2.25 kg·m². No outside torque acts (A2). New spin rate, in rev/s? | 1.71 rev/s | 1. L stays the same. 2. 3.85 × 1.0 = 2.25 × f. 3. f = 3.85 ÷ 2.25. | 3.85 ÷ 2.25 ≈ 1.71 rev/s. | 0.584 → `inverse-flipped` → "Smaller I, bigger ω: × 3.85 ÷ 2.25." · 1 → `same-value` → "L stays the same, not ω." |
| `in-noski` | angular-momentum | Challenge | quantity | The same angular momentum (3.85 kg·m² × 1.0 rev/s), arms in, but with no skis: I = 1.2 kg·m². Spin rate? | 3.21 rev/s | 1. Same L. 2. f = 3.85 × 1.0 ÷ 1.2. 3. Faster than with skis. | 3.85 ÷ 1.2 ≈ 3.21 rev/s: the skis’ moment of inertia nearly halves the spin. | 0.312 → `inverse-flipped` → "Smaller I, bigger ω." · 1.71 → `same-value` → "That’s with the skis." |
| `in-ke-wide` | rotational-energy | Foundation | quantity | Spin energy, arms wide: I = 3.85 kg·m² at 1.0 rev/s (2π rad/s)? | 76.0 J | 1. KE = ½Iω². 2. ω = 6.28 rad/s. 3. ½ × 3.85 × 6.28². | ½ × 3.85 × 39.5 ≈ 76.0 J. | 152 → `forgot-half` → "KE = ½Iω²." · 1.93 → `rev-for-rad` → "ω in rad/s: 2π, not 1." · 12.1 → `forgot-square` → "Square ω." |
| `in-ke-in` | rotational-energy | Application | quantity | Arms in: I = 2.25 kg·m² at 1.71 rev/s. Spin energy? | 130 J | 1. ω = 1.71 × 2π. 2. ½ × 2.25 × ω². 3. More than 76 J. | ω ≈ 10.7 rad/s; ½ × 2.25 × 115 ≈ 130 J. | 76 → `same-value` → "That’s arms wide. Recompute with the new I and ω." · 260 → `forgot-half` → "KE = ½Iω²." |
| `in-ke-why` | bike-stability | Application | choice | The spin energy rose from 76 J to 130 J, and nothing outside pushed the skier round. Where did the extra energy come from? | the skier’s muscles: pulling the arms in against the spin does work | 1. L stayed the same; did KE? 2. Something inside the skier did work. 3. Pulling in takes effort. | Angular momentum is conserved, but the skier’s arms do work pulling in, so the rotational energy rises. | the snow, at takeoff / gravity, during the fall / nowhere: energy can’t rise, so one number is wrong → `energy-conserved-spin` |
| `in-claim` | bike-stability | Application | choice | Claim: “Pulling the arms in pushes the skier round faster, like a pole push.” Is it supported? | no: the pull is inside the skier, so there is no outside torque; L stays the same, and a smaller I means a faster spin | 1. What would change L? 2. Only an outside torque. 3. L = Iω with L fixed. | Internal forces can’t change L; I falls, so ω rises. | yes: the arms push on the body and turn it faster / yes: pulling in adds angular momentum / no: pulling in has no effect on the spin → `internal-torque` |
| `in-f10` | bike-stability | Challenge | choice | One study found that elite snowboarders’ moment of inertia during takeoff was larger for harder tricks (F10: “Contrary to conventional expectations”). Does that contradict “pull in to spin faster”? | no: L = Iω, so turning with a larger I at takeoff carries more angular momentum into the air; pulling in afterwards turns it into a faster spin | 1. When was I measured? 2. At takeoff, not in the air. 3. What does a large I at takeoff give the skier to take into the air? | The study measured takeoff, not flight; more L at takeoff, then a smaller I in the air, gives a faster spin. (This is one physics explanation consistent with L = Iω; the study measured only the takeoff.) | yes: a bigger I always means a slower spin / yes: the study shows the tuck rule is wrong / no: moment of inertia doesn’t matter in a spin → `inverse-flipped` |
| `in-flip` | angular-momentum | Application | quantity | Aerialists flip (F1). In a flip, about the side-to-side axis, a tuck’s moment of inertia is about 0.46 of a layout’s (median, F6: gymnasts and divers, no skis). A model aerialist laid out with skis (12 kg·m², model) flips at 0.75 rev/s and tucks. New flip rate? | 1.63 rev/s | 1. I_tuck = 0.46 × 12. 2. 12 × 0.75 = 5.52 × f. 3. f = 0.75 ÷ 0.46. | 0.75 ÷ 0.46 ≈ 1.63 rev/s. | 0.345 → `inverse-flipped` → "Smaller I, faster flip: ÷ 0.46." · 0.75 → `same-value` → "L is conserved, not the rate." |
| `in-flip-ke` | rotational-energy | Challenge | quantity | That flip’s energy in the tuck: I = 5.52 kg·m² at 1.63 rev/s? | 289 J | 1. ω = 1.63 × 2π. 2. ½ × 5.52 × ω². 3. More than the layout’s 133 J. | ω ≈ 10.2 rad/s; ½ × 5.52 × 105 ≈ 289 J (290 J from the unrounded rate; the layout had 133 J). | 133 → `same-value` → "That’s the layout. Use the tuck’s I and rate." · 579 → `forgot-half` → "KE = ½Iω²." |
| `in-write` | angular-momentum | Application | written | Marlo asks you to explain to the crew: why does a skier spin faster with their arms in, why do skis slow a spin, and why are these numbers a model and never a target? | — (model answer: L = Iω is fixed in the air; arms in lower I so ω rises; skis add mass far from the axis (rod + parallel-axis) so the same L gives a slower spin; the body numbers are model values, and tricks are learned with coaches) | — | A model answer is shown after submitting. | — |
| `kc-in-1` | moment-of-inertia | Foundation | quantity | A 1.0 kg rod, 1.2 m long, about its middle. I? | 0.120 kg·m² | 1. I = mL² ÷ 12. 2. 1.0 × 1.2². 3. ÷ 12. | 1.0 × 1.44 ÷ 12 = 0.120 kg·m². | 1.44 → `forgot-twelfth` → "mL² ÷ 12." · 0.48 → `end-axis` → "About its middle: ÷ 12, not ÷ 3." |
| `kc-in-2` | rotational-energy | Foundation | quantity | I = 2.0 kg·m² at 3.0 rad/s. KE_rot? | 9.00 J | 1. KE = ½Iω². 2. ½ × 2.0 × 3.0². 3. J. | ½ × 2.0 × 9.0 = 9.00 J. | 18 → `forgot-half` → "KE = ½Iω²." |
| `kc-in-3` | angular-momentum | Foundation | quantity | Spinning 1.0 rev/s at 4.0 kg·m², pulls in to 2.0 kg·m². New rate? | 2.00 rev/s | 1. L stays the same. 2. 4.0 × 1.0 = 2.0 × f. 3. f = 4.0 ÷ 2.0. | 1.0 × 4.0 ÷ 2.0 = 2.00 rev/s. | 0.5 → `inverse-flipped` → "Smaller I, faster spin." |

### Independent practice sheets

| Sheet | Lesson | Skill | Space | Count | Answer | Traps |
|---|---|---|---|---|---|---|
| `p-sc-rate` | 1 | angular-speed | rotation 360°–1440° (180) × airtime 1.2–2.6 s (0.2) | 56 | (θ × π/180) ÷ t (rad/s) | turns ÷ t → `rev-for-rad` · θ ÷ t → `deg-for-rad` |
| `p-pp-torque` | 2 | torque | F 100–250 N (50) × r 1.00–1.30 m (0.10) × θ 30°, 60°, 90°, 120° | 64 | rF sin θ (N·m) | rF\|cos θ\| → `cos-for-sin` · rF (not at 90°) → `ignored-angle` |
| `p-ld-motor` | 3 | drivetrain | ratio 50, 60, 75, 90 × v 4.0–6.0 m/s (0.5), r = 2.5 m | 20 | (v ÷ r) × 60 ÷ 2π × ratio (rpm) | ÷ ratio → `ratio-upside-down` · (v ÷ r) × ratio → `rad-for-rev` |
| `p-bl-front` | 4 | weight-distribution | m 60–90 kg (10) × b 0.60–0.80 m (0.05) × base 1.40–1.60 m (0.10), b ≠ base ÷ 2 | 48 | mgb ÷ base (N) | mg − that → `swapped-ends` · mb ÷ base → `mass-for-weight` |
| `p-in-pull` | 5 | angular-momentum | f 0.8, 1.0, 1.2 rev/s × I₀ 3.0–4.0 (0.25) × I₁ 1.8–2.6 (0.2) kg·m² | 75 | f I₀ ÷ I₁ (rev/s) | f I₁ ÷ I₀ → `inverse-flipped` · f → `same-value` |

### Final certification (15 items; four rounds, A to D, the same items with new numbers)

| ID | Lesson | Skill | Level | Prompt (round numbers in braces) | Answer | Traps |
|---|---|---|---|---|---|---|
| `f-sc-rate` | 1 | `angular-speed` | Foundation | A spin of {θ}° fills an airtime of {t} s. Average angular velocity, in rad/s? | {θπ/180 ÷ t} rad/s | turns ÷ t → `rev-for-rad` · θ ÷ t → `deg-for-rad` |
| `f-sc-omega` | 1 | `linear-angular` | Foundation | A bullwheel {d} m across drives a rope at {v} m/s. Its angular velocity? | {v ÷ (d/2)} rad/s | v ÷ d → `diameter-for-radius` · v × r → `multiplied` |
| `f-sc-alpha` | 1 | `angular-acceleration` | Application | A bullwheel goes from rest to {ω} rad/s in {t} s. Its angular acceleration? | {ω ÷ t} rad/s² | ωt → `multiplied` · t ÷ ω → `inverted-rate` |
| `f-pp-torque` | 2 | `torque` | Foundation | A push of {F} N at right angles, {r} m from the pivot. Torque? | {rF} N·m | F ÷ r → `divided` · r in cm → `cm-not-m` |
| `f-pp-angle` | 2 | `crank-torque` | Application | A push of {F} N at {θ}° to a {r} m pole, about its tip. Torque? | {rF sin θ} N·m | rF → `ignored-angle` · rF cos θ → `cos-for-sin` |
| `f-pp-ma` | 2 | `mechanical-advantage` | Application | A pry bar with a {a} m effort arm and a {b} m load arm; the push is {F} N. Force on the load? | {F a ÷ b} N | F b ÷ a → `ratio-upside-down` · F → `same-value` |
| `f-ld-rpm` | 3 | `drivetrain` | Foundation | A rope at {v} m/s on a bullwheel of radius 2.5 m, through a {n} : 1 gearbox. The motor's rpm? | {(v/2.5) × 60/2π × n} rpm | ÷ n → `ratio-upside-down` · (v/2.5) × n → `rad-for-rev` |
| `f-ld-torque` | 3 | `wheel-torque` | Application | A drive delivers {P} kW to a rope at {v} m/s on a bullwheel of radius {r} m. Torque at the bullwheel? | {(P ÷ v) × r} kN·m | ÷ r → `divided` · × 2r → `diameter-for-radius` |
| `f-ld-choice` | 3 | `gear-choice` | Challenge | The bullwheel needs {τ} kN·m. The motor gives at most {τₘ} N·m, through a 95% gearbox. The smallest ratio that works: 50, 60, 75 or 90 : 1? (choice) | the smallest n with τₘ × n × 0.95 ≥ τ | the others → `wrong-ratio` ("Too small: the motor can't make enough torque" or "That works, but a smaller one does too") |
| `f-bl-front` | 4 | `weight-distribution` | Application | A model skier of {m} kg; contacts {base} m apart; center of mass {b} m ahead of the tail contact. Front load? | {mgb ÷ base} N | mg − that → `swapped-ends` · mb ÷ base → `mass-for-weight` |
| `f-bl-drive` | 4 | `equilibrium-conditions` | Application | Tight side {T₁} kN, slack side {T₂} kN, bullwheel radius {r} m, steady speed. Drive torque? | {(T₁ − T₂) r} kN·m | (T₁ + T₂) r → `added-tensions` · ÷ r → `divided` |
| `f-bl-po` | 4 | `pitch-over` | Challenge | ℓ = {ℓ} m, H = {H} m, facing down a {θ}° slope. Tip-forward limit, in g? | {(ℓ/H) cos θ − sin θ} | ℓ/H → `ignored-slope` · + sin θ → `slope-added` |
| `f-in-par` | 5 | `moment-of-inertia` | Application | A model ski of {m} kg and {L} m, its middle {d} m from the spin axis. I about the axis? | {mL²/12 + md²} kg·m² | mL²/12 → `forgot-offset` · + md → `offset-not-squared` |
| `f-in-ke` | 5 | `rotational-energy` | Application | I = {I} kg·m², spinning {f} rev/s. Rotational kinetic energy? | {½I(2πf)²} J | ½If² → `rev-for-rad` · I(2πf)² → `forgot-half` |
| `f-in-pull` | 5 | `angular-momentum` | Application | Spinning {f} rev/s at {I₀} kg·m², the skier pulls in to {I₁} kg·m². New spin rate? | {f I₀ ÷ I₁} rev/s | f I₁ ÷ I₀ → `inverse-flipped` · f → `same-value` |

**Rounds** (A10 computes every value; answers to three figures):

| Item | A | B | C | D |
|---|---|---|---|---|
| `f-sc-rate` | 720° in 1.8 s → 6.98 | 1440° in 2.4 s → 10.5 | 900° in 1.8 s → 8.73 | 1800° in 2.6 s → 12.1 |
| `f-sc-omega` | 4.4 m across, 5.5 m/s → 2.5 | 5.0 m across, 6.0 m/s → 2.4 | 4.8 m across, 5.4 m/s → 2.25 | 5.2 m across, 4.5 m/s → 1.73 |
| `f-sc-alpha` | 0 → 2.4 rad/s in 8 s → 0.3 | 0 → 2.5 rad/s in 10 s → 0.25 | 0 → 1.8 rad/s in 12 s → 0.15 | 0 → 2.25 rad/s in 5 s → 0.45 |
| `f-pp-torque` | 160 N, 1.10 m → 176 | 140 N, 1.25 m → 175 | 180 N, 1.15 m → 207 | 125 N, 1.20 m → 150 |
| `f-pp-angle` | 150 N, 1.20 m, 40° → 116 | 120 N, 1.10 m, 60° → 114 | 160 N, 1.25 m, 25° → 84.5 | 140 N, 1.00 m, 50° → 107 |
| `f-pp-ma` | arms 1.00 m and 0.20 m, push 150 N → 750 | arms 1.20 m and 0.30 m, push 200 N → 800 | arms 0.90 m and 0.15 m, push 120 N → 720 | arms 1.50 m and 0.25 m, push 180 N → 1080 |
| `f-ld-rpm` | 5.5 m/s, 60 : 1 → 1260 | 4.0 m/s, 60 : 1 → 917 | 5.5 m/s, 50 : 1 → 1050 | 3.5 m/s, 90 : 1 → 1200 |
| `f-ld-torque` | 250 kW at 5.0 m/s, r 2.5 m → 125 | 360 kW at 4.5 m/s, r 2.2 m → 176 | 200 kW at 4.0 m/s, r 2.4 m → 120 | 420 kW at 6.0 m/s, r 2.5 m → 175 |
| `f-ld-choice` | 150 kN·m, motor up to 3000 N·m → 60 : 1 | 120 kN·m, motor up to 2000 N·m → 75 : 1 | 180 kN·m, motor up to 2200 N·m → 90 : 1 | 110 kN·m, motor up to 2400 N·m → 50 : 1 |
| `f-bl-front` | 70 kg, 0.65 m, 1.50 m → 297 | 85 kg, 0.70 m, 1.60 m → 364 | 65 kg, 0.60 m, 1.40 m → 273 | 90 kg, 0.65 m, 1.55 m → 370 |
| `f-bl-drive` | 170 and 115 kN, r 2.5 m → 138 | 150 and 90 kN, r 2.2 m → 132 | 200 and 140 kN, r 2.4 m → 144 | 140 and 105 kN, r 2.5 m → 87.5 |
| `f-bl-po` | ℓ 0.75, H 0.95, 15° → 0.504 | ℓ 0.85, H 1.00, 10° → 0.663 | ℓ 0.70, H 0.90, 25° → 0.282 | ℓ 0.80, H 1.00, 20° → 0.41 |
| `f-in-par` | 1.8 kg, 1.60 m, 0.15 m → 0.425 | 2.4 kg, 1.75 m, 0.12 m → 0.647 | 2 kg, 1.85 m, 0.18 m → 0.635 | 1.6 kg, 1.70 m, 0.20 m → 0.449 |
| `f-in-ke` | 3 kg·m², 1.2 rev/s → 85.3 | 2.5 kg·m², 1.5 rev/s → 111 | 4 kg·m², 0.8 rev/s → 50.5 | 2 kg·m², 2 rev/s → 158 |
| `f-in-pull` | 1 rev/s, 3.6 → 2.4 kg·m² → 1.5 | 0.9 rev/s, 4 → 2.5 kg·m² → 1.44 | 1.2 rev/s, 3.2 → 2 kg·m² → 1.92 | 0.8 rev/s, 3.5 → 2 kg·m² → 1.4 |

`f-ld-choice` always shows the four ratios 50, 60, 75 and 90 : 1; its answer is different in every round. `sc-write`, `pp-write`, `ld-write`, `bl-write` and `in-write` are the unit's written answers, kept for the Spin Sheet.

## A8. Misconceptions

| Code | Misconception | Where it shows up | Feedback that fixes it |
|---|---|---|---|
| `same-value` | Repeats a given or earlier number | every lesson, final | "Something changed: work it through." |
| `inverted-conversion` / `revs-for-radians` / `pi-not-2pi` | Angle-unit slips | L1 | "1 turn = 360° = 2π rad." |
| `forgot-time` / `deg-for-rev` / `deg-for-rad` | Leaves out the airtime, or gives degrees for turns or radians | L1, final | "Rate = rotation ÷ time; turns = degrees ÷ 360; rad = degrees × π/180." |
| `rev-for-rad` / `rad-for-rev` / `divided-60` / `forgot-2pi` / `forgot-60` | Turns, radians and minutes mixed up | L1, L3, L5, final | "rev/s × 2π = rad/s; rev/s × 60 = rpm." |
| `multiplied` / `divided` / `inverted-rate` | Multiplies where it should divide, or flips a rate | every lesson, final | "Check the formula: ω = v ÷ r, α = Δω ÷ Δt, τ = rF, F = τ ÷ r." |
| `diameter-for-radius` / `radius-for-circumference` | Bullwheel-size slips | L1, L3, final | "r is half the diameter; the rope moves πd per turn." |
| `linear-for-angular` / `angular-for-linear` | Mixes a and α, v and ω | L1 | "a = αr; v = ωr." |
| `cm-not-m` / `same-arm` | Lever-arm slips | L2, final | "Lever arms in metres; a shorter arm needs more push." |
| `ignored-angle` / `cos-for-sin` | Torque-angle slips | L2, final | "τ = rF sin θ, θ between the lever and the push." |
| `ratio-upside-down` | Uses a ratio the wrong way up | L2, L3, final | "Lever: effort arm ÷ load arm. Gearbox: the motor is the fast side; torque goes the other way." |
| `added-arms` / `subtracted` | Adds or subtracts where a ratio divides | L2, L3 | "A ratio divides one by the other." |
| `forgot-gearbox` | Leaves the gearbox out of the chain | L3 | "Motor rpm ÷ ratio = bullwheel rpm." |
| `rpm-for-rad` | Uses rpm in P = τω | L3 | "ω must be in rad/s." |
| `forgot-efficiency` / `efficiency-wrong-way` | Ignores or inverts the 95% | L3 | "Losses mean the motor gives more: ÷ 0.95." |
| `wrong-ratio` | Picks a ratio too small to work, or bigger than needed | final | "Find the least ratio: τ ÷ (τₘ × 0.95), then the next one up." |
| `turning-not-balanced` | Thinks a turning wheel can't be in equilibrium | L4 | "Steady turning means no angular acceleration: Στ = 0." |
| `added-tensions` / `subtracted-forces` | Mixes up the two rope runs' torques and forces | L4, final | "Torques: the runs pull opposite ways round the axle (subtract). Forces: both pull down the line (add)." |
| `swapped-ends` / `whole-weight` / `mass-for-weight` | Load-sharing slips | L4, final | "Torques about the tail contact give the front load; W = mg." |
| `inverted-ratio` / `wrong-end-distance` / `g-for-ms2` | Tipping-ratio slips | L4 | "Tip forward: ℓ (to the front contact) ÷ H, in g." |
| `ignored-slope` / `slope-added` | Slope slips in the tipping limit | L4, final | "Facing downhill: (ℓ/H) cos θ − sin θ." |
| `wrong-axis` | Thinks a 360 is a flip, or the reverse | L5 | "A 360 turns about the vertical axis; a flip about the side-to-side axis." |
| `forgot-twelfth` / `end-axis` / `not-squared` | Rod moment-of-inertia slips | L5 | "A rod about its middle: mL² ÷ 12." |
| `forgot-offset` / `offset-not-squared` | Parallel-axis slips | L5, final | "Add md², with d squared." |
| `one-ski` / `forgot-skis` / `mass-not-distribution` | Leaves out a part, or ignores where mass sits | L5 | "Moments of inertia add; mass far out counts most." |
| `inverse-flipped` | Thinks a smaller I gives a slower spin | L5, final | "L = Iω is fixed: smaller I, bigger ω." |
| `energy-for-L` | Gives an energy for an angular momentum | L5 | "L = Iω, not ½Iω²." |
| `forgot-half` / `forgot-square` | Energy slips | L5, final | "KE = ½Iω², ω in rad/s." |
| `energy-conserved-spin` | Thinks spin energy can't change in the air | L5 | "L is conserved; KE rises because the arms do work." |
| `internal-torque` | Thinks pulling in pushes the skier round | L5 | "Inside forces can't change L." |
| `wrong-unit` | Types a unit of the wrong kind | every quantity item | "That's a unit of {kind}. This answer is {kind}." |
| `no-unit` | Types no unit (explained, not counted) | every quantity item | "Add the unit (for example N·m)." |

## A9. Assessment and mastery

- **Final certification:** 15 questions, 3 per lesson, as listed in A7.
  - Four rounds, A to D, with new numbers. A student who fails a round gets the next.
  - **Pass: 12 of 15** right on the first try, without the solution shown (80%).
  - No final answer sits inside the window of a same-kind answer from its own lesson, no two same-kind answers in a round share a window, and no round repeats a worked example (A10). `f-ld-choice`'s answer differs in every round.
  - The final covers all five topics and 15 of the 19 skills. Not in it: `angle-units`, `gear-ratio`, `angular-velocity` and `bike-stability`, which their lessons track (`sc-revs` … `kc-sc-4`; `ld-ratio`, `ld-motor-ideal`, `kc-ld-1`; `ld-motor-omega`, `ld-power-check`, `ld-motor-p`, `kc-ld-2`; `in-ke-why`, `in-claim`, `in-f10`).
- **Mastery:**
  - a lesson is complete when every guided, check and practice question in it is answered (badge); Lesson 3 also needs one Drive Sheet filled in
  - the unit is complete when all five badges are earned and the final is passed (**Spin Analyst**)
  - like every Mathlete lab, it shows practice, first tries, hints and slips, and makes no mastery claim
- **The artifact: Spin Sheet.** One printable Letter page in black, from saved work with no recalculation:
  - **The question**, with disclaimers 1, 2 and 6
  - **The spin:** a 1080 as turns and radians (`sc-revs`, `sc-rad`); its average rate in rev/s, rad/s and rpm (`sc-rate`, `sc-rad-s`, `sc-rpm`); a 1440 from the research (`sc-1440`), with disclaimer 5
  - **The Lift Room:** the bullwheel's ω and rpm (`sc-bull-omega`, `sc-bull-rpm`), start-up α (`sc-alpha`), the rope pull and bullwheel torque (`ld-pull`, `ld-bw-torque`), the motor's rpm, torque and power (`ld-motor-rpm`, `ld-motor-t`, `ld-motor-p`), the 60 : 1 alternative (`ld-60`, `ld-60-rpm`) and the student's Drive Sheet, with disclaimer 3
  - **Balance:** the bullwheel's drive torque and frame force (`bl-drive`, `bl-frame`), the skier's front and tail loads (`bl-front`, `bl-tail`) and tipping limits (`bl-po-flat`, `bl-po-20`, `bl-po-30`), with disclaimer 7
  - **Spin Lab:** the ski's I (`in-rod`, `in-par`), the skier's I (`in-pair`), the pull-in (`in-pull`, `in-noski`), the energies (`in-ke-wide`, `in-ke-in`), and the flip (`in-flip`), with disclaimers 4 and 5
  - **The analyst's notes:** the five written answers
  - **Careers:** the three in A4
  - **Sources:** F1–F17 as cited

## A10. Answer keys (verified)

Every value in this spec was computed by the script in A10.1, run on 2026-12-17. The script:
- imports the kit's `rotation.js` (`rpmToRadPerS`, `radPerSToRpm`, `angularAccel`, `torque`, `leverMA`, `powerFromTorque`, `frontLoad`, `rearLoad`, `pitchOverLimit`, `rotationalKE`, `angularMomentum`, `tuckRate`, `discInertia`), `quantity.js` (`windowOf`, `checkQuantity`, `quantityText`) and `kinematics.js` (`G` = 9.8)
- writes the functions the kit lacks in a SCRATCH block (`degToRev`, `degToRad`, `spinRate`, `rodInertia`, `parallelAxis`, `pulleyTorque`, `pulleyPull`, `gearboxIn`, `gradeOf`): these are B2's planned kit additions, cross-checked against the kit where the kit can do the same job
- computes every key in A7, every practice sheet, the Drive Sheet, and every final round, and prints the A7 tables from the same data

```
export PATH=~/.nvm/versions/node/v20.20.2/bin:$PATH
node spin-theory-keys.mjs "$PWD"            # run from the repository root; exit 0
node spin-theory-keys.mjs "$PWD" --tables   # the same checks, plus the A7 tables and the rounds
Checks: 6674 passed, 0 failed.
```

**The script checks:**
- **The model:** the bullwheel is 2.00 rad/s and 19.1 rpm, inside F13's diameter range; 150 kN·m lies inside F15's 144–630 kN·m and under F13's 440 kN·m; P = τω gives 300 kW at the bullwheel and 300 ÷ 0.95 kW at the motor; the brief's 1,432 rpm, 1,146 rpm and 2,105 N·m; the model tensions carry the 60 kN difference; the two ski-contact loads add to the weight; the kit's `pitchOverLimit` (grade in percent) equals the degree formula; the tipping limit falls as the slope steepens; arms-in speeds the spin, by less than it would without skis; pulling in raises KE and keeps L; the same L without skis spins faster (F5's direction); the brief's flip numbers (5.52 kg·m², 4.71 → 10.24 rad/s, L = 56.5, KE 133 → 290 J) and 1440 in 2.58 s = 9.74 rad/s.
- **Every number answer:** its value, that its three-figure rounding lands in its window, that every trap is outside it, and that each value a prompt shows rounded gives a key inside the exact key's window.
- **The kit's checker:** every quantity item's answer typed with its unit is accepted by `checkQuantity`, every trap returns its own code, and a joule is `wrong-unit` for every torque. (kN·m and kW keys are checked in N·m and W until B2's kN·m unit exists.)
- **Every choice item:** four distinct options, one right; the physics behind `sc-compare` (2.2 ×, 13% more time), `ld-trade` (1.25 × speed, 1.25 × torque, 6.25 m/s), `bl-unload`, `in-wide`, `in-ke-why` and `in-flip` is recomputed.
- **Every prompt:** "an" before 8, 11 and 18 (finals too).
- **Worked examples:** no guided item's key, and no final answer, sits in the window of a same-kind worked-example value (compared in SI units).
- **The skills:** all 19 are practised; ids are unique and lowercase.
- **The practice spaces:** all five counts, every value finite and positive, every rounding in its window, no trap in its window.
- **The Drive Sheet:** the Park Chair's row through 75 : 1 is the model; the gearless row is the bullwheel; the first sheet (4.5 m/s, 250 kW) repeats no Lesson 3 key; all 24 other sheets round cleanly, and no cell's traps fall in its window.
- **Every final round:** 15 items, 3 per lesson, 15 distinct skills; traps outside; no final answer in the window of a same-kind answer from its own lesson; no two same-kind answers in a round sharing a window; `f-ld-choice` is the least ratio that works and differs in every round.

**The brief's checked values, recomputed** (brief §4 and §6): 1080 in 2.0 s = 1.5 rev/s = 540°/s = 9.42 rad/s = 90 rpm; 1440 in 2.58 s = 9.74 rad/s; layout 12 → tuck 5.52 kg·m²; 0.75 → 1.63 rev/s (4.71 → 10.24 rad/s); L = 56.5 kg·m²/s; KE 133 → 290 J; bullwheel 2.00 rad/s = 19.1 rpm; 75 : 1 → 1,432 rpm; 60 : 1 → 1,146 rpm; 300 kW at 5 m/s → 60 kN → 150 kN·m → 2,105 N·m at the motor (95%), 316 kW in; start-up α = 0.20 rad/s². All agree.

**Numbers the spec adds or changes:**

| Brief | Spec uses | Why |
|---|---|---|
| A4: "12 kg·m² laid out with skis, × 0.46 in a tuck" as the model skier's spin | the 12 → 5.52 kg·m² tuck only for an aerials **flip** (side-to-side axis); a separate **360** model: body 2.8 / 1.2 kg·m², two skis as 2.0 kg, 1.70 m rods 0.15 m off the axis | F6's ratio is about the somersault axis; a 360 turns about the vertical axis, where pulling the arms in is the change |
| A8: a rigid boot sole as the base | two ski contacts 1.50 m apart, center of mass 0.70 m ahead of the tail contact and 0.94 m up (Soft Landings) | a boot clamped to a ski is supported by the ski; leaning past the boot heel wouldn't tip a skier on snow |
| A6: tensions not set | tight 180 kN, slack 120 kN (and 165 / 125 kN in a quieter hour) | Στ = 0 and ΣF = 0 for the bullwheel need both runs; the difference is the brief's 60 kN |
| A7: "e.g. 150 N" | 150 N with the hand 1.20 m from the pole's tip | a lever arm for τ = rF sin θ |
| (none) | Sol's pry bar, 1.20 m and 0.15 m arms (MA 8.00) | `mechanical-advantage` needs a lever; a pole isn't one |
| (none) | 2.0 s as the classroom airtime | F11's "just below 2 seconds", rounded and labelled |
| (none) | the Drive Sheet's four ratios (50, 60, 75, 90 : 1) and gearless | the brief's 75 and 60, plus two for the choice |

**Items checked by review rather than the script:** the written items, the wording of the choice items' wrong options as named misconceptions, and that the benches print no asked-for number.

### A10.1 The script

The script, as run (it was kept in the session's scratchpad; this copy is the record):

```js
// Spin Theory (Mathlete Ski, Physics Unit 7): every number in the spec, recomputed.
// Run from the repository root:  node spin-theory-keys.mjs "$PWD" [--tables]
// Uses the kit's rotation.js, quantity.js and kinematics.js. The functions the kit
// lacks are written here (SCRATCH) and are the spec's planned kit additions (B2).
import { pathToFileURL } from 'node:url';
import path from 'node:path';

const ROOT = process.argv[2] || process.cwd();
const TABLES = process.argv.includes('--tables');
const kit = f => import(pathToFileURL(path.join(ROOT, 'learning-lab/lesson-kit', f)).href);
const { G } = await kit('kinematics.js');
const R = await kit('rotation.js');
const Q = await kit('quantity.js');
const { windowOf, checkQuantity, quantityText } = Q;

let pass = 0, fail = 0;
const fails = [];
function ok(cond, msg) { if (cond) pass++; else { fail++; fails.push(msg); } }
const inWin = (x, a) => Math.abs(x - a) <= windowOf(a) + 1e-12;
const r3 = x => Number(x.toPrecision(3));

// ------------------------------------------------------------ SCRATCH: planned kit additions (rotation.js)
const degToRev = deg => deg / 360;
const degToRad = deg => deg * Math.PI / 180;
const spinRate = (deg, t) => degToRad(deg) / t;             // average angular velocity, rad/s
const rodInertia = (m, L) => m * L * L / 12;                 // uniform rod about its middle
const parallelAxis = (Icm, m, d) => Icm + m * d * d;          // the parallel-axis term
const pulleyTorque = (tTight, tSlack, r) => (tTight - tSlack) * r;   // drive torque that balances a pulley (Στ = 0)
const pulleyPull = (P, v) => P / v;                           // the rope-pull difference that carries power P at speed v
const gearboxIn = (outT, ratio, eff = 1) => outT / (ratio * eff);    // input torque a gearbox needs for an output torque
const gradeOf = deg => 100 * Math.tan(degToRad(deg));          // slope angle → grade (%), for the kit's pitchOverLimit

// Cross-checks of the scratch functions against the kit where the kit can do the same job
ok(Math.abs(spinRate(1080, 2) - R.rpmToRadPerS(90)) < 1e-12, 'spinRate(1080, 2) = 90 rpm');
ok(Math.abs(R.discInertia(2, 1) - 1) < 1e-12, 'kit disc');
ok(Math.abs(R.torque(2.5, 60000) - pulleyTorque(180000, 120000, 2.5)) < 1e-9, 'pulleyTorque = r × ΔT');

// ------------------------------------------------------------ THE MODEL (A5)
const M = 75, H = 0.94;                 // the test skier with skis and boots (Soft Landings), center of mass height (Soft Landings cm-height)
const WEIGHT = M * G;                   // 735 N
const BASE = 1.50, B = 0.70;            // two-contact ski model: contacts 1.50 m apart, COM 0.70 m ahead of the tail contact (model)
const ELL = BASE - B;                   // 0.80 m, COM behind the front contact
const AIR = 2.0;                        // F11 "just below 2 seconds", A3
const D_BW = 5.0, RBW = 2.5, V = 5.0;   // Park Chair: bullwheel 5.0 m (F13 range 4.20–5.30 m), rope 5.0 m/s (F17; F16 up to 6)
const RATIO = 75, EFF = 0.95;           // model 75 : 1 (A5); 95% (F13)
const LOAD = 300e3;                      // model 300 kW (A6)
const T_SLACK = 120e3, T_TIGHT = 180e3; // model tensions (ΔT = 60 kN)
const RAMP = 10;                         // model start-up time (A9)
const POLE_R = 1.20, POLE_F = 150;       // pole lever arm and push (A7, model)
const BAR_E = 1.20, BAR_L = 0.15;        // Sol's pry bar arms (model)
const BODY_WIDE = 2.8, BODY_IN = 1.2;    // body about the vertical (spin) axis, model
const SKI_M = 2.0, SKI_L = 1.70, SKI_D = 0.15;  // model ski: 2.0 kg, 1.70 m, its middle 0.15 m from the spin axis
const F_LAYOUT = 12, TUCK = 0.46;        // flip (side-to-side axis): model 12 kg·m² laid out with skis (A4); tuck ratio (F6)

const omegaBW = V / RBW;                                // 2.00 rad/s
const rpmBW = R.radPerSToRpm(omegaBW);                  // 19.1 rpm
const pull = pulleyPull(LOAD, V);                       // 60 kN
const tauBW = pull * RBW;                               // 150 kN·m
const motorRpm = rpmBW * RATIO;                         // 1432 rpm
const motorW = omegaBW * RATIO;                         // 150 rad/s
const motorT = gearboxIn(tauBW, RATIO, EFF);            // 2105 N·m
const motorP = R.powerFromTorque(motorT, motorW);       // 315.8 kW
const ski1 = parallelAxis(rodInertia(SKI_M, SKI_L), SKI_M, SKI_D);  // 0.527
const skis = 2 * ski1;                                  // 1.053
const I_WIDE = BODY_WIDE + skis, I_IN = BODY_IN + skis; // 3.853, 2.253
const L_SPIN = R.angularMomentum(I_WIDE, 2 * Math.PI * 1.0);   // at 1.0 rev/s
const f_in = R.tuckRate(1.0, I_WIDE, I_IN);             // rev/s
const I_TUCK = F_LAYOUT * TUCK;                          // 5.52
const flipTuck = R.tuckRate(0.75, F_LAYOUT, I_TUCK);     // 1.63 rev/s

// Model checks
ok(Math.abs(omegaBW - 2) < 1e-12 && r3(rpmBW) === 19.1, 'bullwheel 2.00 rad/s, 19.1 rpm');
ok(D_BW >= 4.2 && D_BW <= 5.3, 'bullwheel inside F13 range');
ok(tauBW / 1000 >= 144 && tauBW / 1000 <= 630 && tauBW / 1000 <= 440, '150 kN·m inside F15 144–630 and under F13 440');
ok(Math.abs(motorP - LOAD / EFF) < 1e-6, 'P = τω at the motor equals load ÷ 0.95');
ok(Math.abs(R.powerFromTorque(tauBW, omegaBW) - LOAD) < 1e-6, 'P = τω at the bullwheel = 300 kW');
ok(Math.round(motorRpm) === 1432 && Math.round(motorT) === 2105, 'brief: 1,432 rpm and 2,105 N·m');
ok(Math.round(R.radPerSToRpm(omegaBW) * 60) === 1146, 'brief: 60 : 1 → 1,146 rpm');
ok(Math.abs(T_TIGHT - T_SLACK - pull) < 1e-9, 'model tensions carry the 60 kN difference');
ok(Math.abs(R.frontLoad(M, B, BASE) + R.rearLoad(M, B, BASE) - WEIGHT) < 1e-9, 'loads add to the weight');
ok(Math.abs(R.pitchOverLimit(ELL, H, gradeOf(20)) - ((ELL / H) * Math.cos(degToRad(20)) - Math.sin(degToRad(20)))) < 1e-12, 'kit pitchOverLimit with grade = degree formula');
ok(R.pitchOverLimit(ELL, H, gradeOf(30)) < R.pitchOverLimit(ELL, H, gradeOf(20)) && R.pitchOverLimit(ELL, H, gradeOf(20)) < ELL / H, 'steeper descent → smaller limit');
ok(f_in > 1 && f_in < BODY_WIDE / BODY_IN, 'arms in speeds the spin; skis make the speed-up smaller than without skis');
ok(R.rotationalKE(I_IN, 2 * Math.PI * f_in) > R.rotationalKE(I_WIDE, 2 * Math.PI), 'pulling in raises rotational energy');
ok(Math.abs(R.angularMomentum(I_IN, 2 * Math.PI * f_in) - L_SPIN) < 1e-9, 'L conserved');
ok(L_SPIN / BODY_IN > L_SPIN / I_IN, 'same L without skis spins faster (F5 direction)');
// brief §6 values
const briefFlip = { I_t: I_TUCK, w0: 2 * Math.PI * 0.75, w1: 2 * Math.PI * flipTuck };
ok(r3(briefFlip.I_t) === 5.52 && r3(briefFlip.w0) === 4.71 && r3(briefFlip.w1) === 10.2, 'brief flip 5.52, 4.71 → 10.24 rad/s');
ok(r3(R.angularMomentum(F_LAYOUT, briefFlip.w0)) === 56.5, 'brief L = 56.5');
ok(Math.round(R.rotationalKE(F_LAYOUT, briefFlip.w0)) === 133 && Math.round(R.rotationalKE(I_TUCK, briefFlip.w1)) === 290, 'brief KE 133 → 290 J');
ok(r3(spinRate(1440, 2.58)) === 9.74, 'brief 1440 in 2.58 s = 9.74 rad/s');

// ------------------------------------------------------------ ITEMS (A7)
// q(id, lesson, skill, level, type, prompt, answer, unit, traps, hints, solution, extra)
const ITEMS = [];
const q = (id, lesson, skill, level, type, prompt, ans, unit, traps, hints, sol, extra = {}) => ITEMS.push({ id, lesson, skill, level, type, prompt, ans, unit, traps, hints, sol, ...extra });
const ch = (id, lesson, skill, level, prompt, right, wrongs, hints, sol, code, extra = {}) => ITEMS.push({ id, lesson, skill, level, type: 'choice', prompt, right, wrongs, hints, sol, code, ...extra });
const wr = (id, lesson, skill, level, prompt, rubric) => ITEMS.push({ id, lesson, skill, level, type: 'written', prompt, rubric });
const T = (value, code, fb) => ({ value, code, fb });

// Lesson 1: Spin Count
q('sc-revs', 1, 'angle-units', 'Foundation', 'number', 'Spins are named in degrees: a 720, a 1080, a 1440 (F9). How many full turns is a 1080?', degToRev(1080), null,
  [T(1080, 'same-value', 'That’s the degrees. A turn is 360°.'), T(360 / 1080, 'inverted-conversion', 'Turns = degrees ÷ 360, not 360 ÷ degrees.')],
  ['One full turn is 360°.', 'How many 360s fit in 1080?', '1080 ÷ 360.'], '1080 ÷ 360 = 3 turns.');
q('sc-rad', 1, 'angle-units', 'Foundation', 'number', 'The same 1080°, in radians?', degToRad(1080), null,
  [T(3, 'revs-for-radians', 'That’s turns. One turn is 2π rad.'), T(1080 * 180 / Math.PI, 'inverted-conversion', 'That’s ×180/π: the other way. Multiply by π/180.'), T(3 * Math.PI, 'pi-not-2pi', 'A full turn is 2π rad, not π.')],
  ['180° = π rad.', 'Multiply by π/180, or turns × 2π.', '3 × 2π.'], '1080 × π ÷ 180 = 6π ≈ 18.8 rad.');
q('sc-180', 1, 'angle-units', 'Foundation', 'number', 'The skiers in one landing study each jumped 180s (F11). A 180, in radians?', degToRad(180), null,
  [T(0.5, 'revs-for-radians', 'That’s half a turn, in turns. In radians a half turn is π.'), T(180, 'same-value', 'That’s degrees. Multiply by π/180.')],
  ['Half a turn.', 'A full turn is 2π rad.', 'Half of 2π.'], '180° = π ≈ 3.14 rad.');
q('sc-rate', 1, 'angular-speed', 'Foundation', 'quantity', 'Marlo films the crew’s test skier spinning a 1080 off the big-air kicker. Airtime is 2.0 s (freeskiers’ air time was “just below 2 seconds” in one study, F11). If the whole airtime is spent spinning (A3), what is the average spin rate in rev/s?', degToRev(1080) / AIR, 'rev/s',
  [T(1080 / AIR, 'deg-for-rev', 'That’s degrees per second. Turns first: 1080 ÷ 360.'), T(AIR / 3, 'inverted-rate', 'Rate = turns ÷ time, not time ÷ turns.'), T(3, 'forgot-time', 'That’s the turns. Divide by the airtime.')],
  ['How many turns?', 'Rate = turns ÷ time.', '3 ÷ 2.0.'], '1080° = 3 rev; 3 ÷ 2.0 s = 1.50 rev/s.');
q('sc-deg-s', 1, 'angular-speed', 'Foundation', 'number', 'That spin rate in degrees per second?', 1080 / AIR, null,
  [T(1.5, 'same-value', 'That’s turns per second. ×360.'), T(1080 * AIR, 'multiplied', 'Divide the angle by the time.')],
  ['Degrees ÷ seconds.', '1080 ÷ 2.0.', 'Or 1.5 × 360.'], '1080 ÷ 2.0 = 540°/s.');
q('sc-rad-s', 1, 'angular-speed', 'Application', 'quantity', 'And as an angular velocity, in rad/s?', spinRate(1080, AIR), 'rad/s',
  [T(1.5, 'rev-for-rad', 'That’s turns per second. One turn is 2π rad: ×2π.'), T(1.5 * Math.PI, 'pi-not-2pi', 'A full turn is 2π rad.'), T(540, 'deg-for-rad', 'That’s degrees per second. ×π/180.')],
  ['One turn is 2π rad.', 'rev/s × 2π.', '1.5 × 2π.'], '1.5 × 2π ≈ 9.42 rad/s.');
q('sc-rpm', 1, 'angular-speed', 'Application', 'quantity', 'And in rpm (turns per minute)?', 1.5 * 60, 'rpm',
  [T(spinRate(1080, AIR), 'rad-for-rev', 'That’s rad/s with an rpm label. Use turns: 1.5 rev/s.'), T(1.5 / 60, 'divided-60', 'A minute is longer than a second: there are more turns per minute. ×60.')],
  ['A minute is 60 s.', 'Turns per second × 60.', '1.5 × 60.'], '1.5 × 60 = 90.0 rpm.');
q('sc-1440', 1, 'angular-speed', 'Application', 'quantity', 'In one study, elite snowboarders’ backside 1440s had a mean flight time of 2.58 s (F9: snowboard, on a dry slope with airbag landings). Average spin rate over the whole flight, in rad/s?', spinRate(1440, 2.58), 'rad/s',
  [T(4 / 2.58, 'rev-for-rad', 'That’s turns per second. ×2π.'), T(1440 / 2.58, 'deg-for-rad', 'That’s degrees per second. ×π/180.')],
  ['1440° = 4 turns.', 'Turns ÷ time, then ×2π.', '4 ÷ 2.58 × 2π.'], '4 ÷ 2.58 ≈ 1.55 rev/s; × 2π ≈ 9.74 rad/s.');
const r720 = degToRev(720) / 2.33, r1800 = degToRev(1800) / 2.64;
ch('sc-compare', 1, 'angular-speed', 'Challenge', 'In the same study (F9), backside 720s had a mean flight time of 2.33 s and 1800s 2.64 s. Averaged over the flight, the 1800’s spin rate compared with the 720’s is…',
  'about 2.2 times as fast: 2.5 times the rotation in only about 13% more time',
  ['2.5 times as fast: the rotation is 2.5 times bigger', 'about the same: both are in the air for about 2.5 s', 'slower: it’s in the air longer'],
  ['Find each rate: turns ÷ time.', '720: 2 ÷ 2.33. 1800: 5 ÷ 2.64.', 'Divide one by the other.'], '2 ÷ 2.33 ≈ 0.858 rev/s; 5 ÷ 2.64 ≈ 1.89 rev/s; 1.89 ÷ 0.858 ≈ 2.2.', 'forgot-time', { check: () => Math.abs(r1800 / r720 - 2.2) < 0.05 && Math.abs(2.64 / 2.33 - 1.13) < 0.01 });
q('sc-360-time', 1, 'angular-speed', 'Application', 'quantity', 'At the 1080’s average 1.5 rev/s, how long does one full turn take?', 1 / 1.5, 's',
  [T(1.5, 'inverted-rate', 'That’s the rate. Time per turn = 1 ÷ rate.'), T(AIR, 'same-value', 'That’s the whole airtime, for three turns.')],
  ['1.5 turns every second.', 'Time for one turn = 1 ÷ 1.5.', 'Or 2.0 s ÷ 3 turns.'], '1 ÷ 1.5 ≈ 0.667 s.');
q('sc-bull-omega', 1, 'linear-angular', 'Foundation', 'quantity', 'In the Lift Room: the Park Chair’s bullwheel is 5.0 m across (a fictional lift; drive bullwheels of 4.20–5.30 m are published, F13) and its rope runs at 5.0 m/s (a published lift speed, F17). The bullwheel’s angular velocity?', omegaBW, 'rad/s',
  [T(V / D_BW, 'diameter-for-radius', 'Use the radius: 5.0 m across is 2.5 m from the axle.'), T(V * RBW, 'multiplied', 'ω = v ÷ r.'), T(V / (2 * Math.PI * RBW), 'rev-for-rad', 'That’s turns per second (v ÷ circumference). ×2π.')],
  ['v = ωr, so ω = v ÷ r.', 'r is half of 5.0 m.', '5.0 ÷ 2.5.'], 'ω = 5.0 ÷ 2.5 = 2.00 rad/s.');
q('sc-bull-rpm', 1, 'angular-speed', 'Application', 'quantity', 'The bullwheel’s 2.00 rad/s, in rpm?', rpmBW, 'rpm',
  [T(omegaBW, 'rad-for-rev', 'That’s rad/s with an rpm label. ÷2π first.'), T(omegaBW * 60, 'forgot-2pi', 'Divide by 2π to get turns, then ×60.')],
  ['÷2π gives rev/s.', '×60 gives rpm.', '2.00 × 60 ÷ 2π.'], '2.00 ÷ 2π ≈ 0.318 rev/s; × 60 ≈ 19.1 rpm.');
q('sc-rope-turn', 1, 'linear-angular', 'Application', 'quantity', 'How far does the rope move for one full turn of the bullwheel?', Math.PI * D_BW, 'm',
  [T(Math.PI * RBW, 'radius-for-circumference', 'Circumference is 2πr (or πd), not πr.'), T(2 * Math.PI * D_BW, 'diameter-for-radius', 'That’s 2π × the diameter. Use 2π × 2.5 m.')],
  ['One turn moves the rope one circumference.', 'C = πd.', 'π × 5.0.'], 'π × 5.0 ≈ 15.7 m.');
q('sc-alpha', 1, 'angular-acceleration', 'Foundation', 'quantity', 'Sol Varga starts the lift: the bullwheel goes from rest to 2.00 rad/s in 10 s (a model start-up, A9). Its angular acceleration?', R.angularAccel(omegaBW, RAMP), 'rad/s^2',
  [T(omegaBW * RAMP, 'multiplied', 'α = Δω ÷ Δt.'), T(RAMP / omegaBW, 'inverted-rate', 'Change in ω ÷ time, not time ÷ change.'), T(V / RAMP, 'linear-for-angular', 'That’s the rope’s change in speed. Use ω.')],
  ['α = Δω ÷ Δt.', 'Δω = 2.00 − 0.', '2.00 ÷ 10.'], '2.00 ÷ 10 = 0.200 rad/s².');
q('sc-alpha-a', 1, 'angular-acceleration', 'Application', 'quantity', 'During that start-up, what is the rope’s acceleration?', R.angularAccel(omegaBW, RAMP) * RBW, 'm/s^2',
  [T(0.2 / RBW, 'inverted-rate', 'a = αr, not α ÷ r.'), T(0.2, 'angular-for-linear', 'That’s the bullwheel’s α. Multiply by r.')],
  ['a = αr.', 'α = 0.200 rad/s², r = 2.5 m.', '0.200 × 2.5.'], '0.200 × 2.5 = 0.500 m/s² (check: 5.0 m/s in 10 s).');
q('sc-alpha-t', 1, 'angular-acceleration', 'Challenge', 'quantity', 'A gentler model start-up has α = 0.125 rad/s². How long does the bullwheel take to reach 2.00 rad/s?', omegaBW / 0.125, 's',
  [T(omegaBW * 0.125, 'multiplied', 'Δt = Δω ÷ α.'), T(0.125 / omegaBW, 'inverted-rate', 'Δt = Δω ÷ α, not α ÷ Δω.')],
  ['α = Δω ÷ Δt.', 'Rearrange: Δt = Δω ÷ α.', '2.00 ÷ 0.125.'], '2.00 ÷ 0.125 = 16.0 s.');
wr('sc-write', 1, 'linear-angular', 'Application', 'Marlo asks: “A 1080 in two seconds, and the bullwheel only turns at 19 rpm. Which is spinning faster? And how can such a slow wheel move the rope at 5 m/s?”', 'the skier (90 rpm) turns almost five times as fast as the bullwheel (19.1 rpm); the rope is fast because v = ωr and the bullwheel’s radius is large');
q('kc-sc-1', 1, 'angular-speed', 'Foundation', 'quantity', '60 rpm, in rad/s?', R.rpmToRadPerS(60), 'rad/s', [T(1, 'rev-for-rad', 'That’s rev/s. ×2π.'), T(60 * 2 * Math.PI, 'forgot-60', 'rpm is per minute: ÷60.')], ['rpm ÷ 60 = rev/s.', 'rev/s × 2π = rad/s.', '60 × 2π ÷ 60.'], '60 × 2π ÷ 60 ≈ 6.28 rad/s.');
q('kc-sc-2', 1, 'linear-angular', 'Foundation', 'quantity', 'A pulley of radius 2.0 m turns at 1.5 rad/s. The rope’s speed?', 3.0, 'm/s', [T(1.5 / 2, 'inverted-rate', 'v = ωr.')], ['v = ωr.', '1.5 × 2.0.', 'm/s.'], '1.5 × 2.0 = 3.00 m/s.');
q('kc-sc-3', 1, 'angular-acceleration', 'Foundation', 'quantity', 'From rest to 3.0 rad/s in 6.0 s. α?', 0.5, 'rad/s^2', [T(18, 'multiplied', 'α = Δω ÷ Δt.')], ['α = Δω ÷ Δt.', '3.0 ÷ 6.0.', 'rad/s².'], '3.0 ÷ 6.0 = 0.500 rad/s².');
ch('kc-sc-4', 1, 'angle-units', 'Foundation', 'A 720 is…', '2 turns, or 4π rad', ['720 rad', '2π rad', '2 rad'], ['One turn = 360°.', '720° = 2 turns.', 'One turn = 2π rad.'], 'One turn = 360° = 2π rad; 720° = 2 turns = 4π rad.', 'revs-for-radians');

// Lesson 2: Pole Plant
q('pp-90', 2, 'torque', 'Foundation', 'quantity', 'On the flat by the kicker, the crew’s test skier pushes 150 N (a model value) at right angles to a pole, with their hand 1.20 m from the pole’s tip in the snow (model). The torque about the tip?', R.torque(POLE_R, POLE_F, 90), 'N*m',
  [T(POLE_F / POLE_R, 'divided', 'Multiply r and F.'), T(120 * POLE_F, 'cm-not-m', 'Put the lever arm in metres: 1.20 m.')],
  ['τ = rF sin θ.', 'At right angles, sin 90° = 1.', '1.20 × 150.'], '1.20 m × 150 N = 180 N·m.', { kind: 'torque' });
ch('pp-zero', 2, 'crank-torque', 'Foundation', 'The pole stands straight up and the push is straight down along it. The torque about the tip is…', 'zero: the push points straight through the tip', ['the most it can be', 'half of 180 N·m', '180 N·m, the same as before'],
  ['What is the angle between the pole and the push?', 'sin 0° = 0.', 'The push has no part across the pole.'], 'θ = 0°, so τ = rF sin 0° = 0.', 'ignored-angle');
q('pp-30', 2, 'crank-torque', 'Application', 'quantity', 'Now the pole leans 30° from vertical and the same 150 N push is straight down, so the angle between pole and push is 30° (as drawn). The torque about the tip?', R.torque(POLE_R, POLE_F, 30), 'N*m',
  [T(R.torque(POLE_R, POLE_F, 90), 'ignored-angle', 'Only the part of the push across the pole turns it.'), T(POLE_R * POLE_F * Math.cos(degToRad(30)), 'cos-for-sin', 'Use sin θ, with θ between the pole and the push.')],
  ['τ = rF sin θ.', 'sin 30° = 0.5.', '180 × 0.5.'], '1.20 × 150 × sin 30° = 90.0 N·m.', { kind: 'torque' });
q('pp-60', 2, 'crank-torque', 'Application', 'quantity', 'The pole leans further, 60° from vertical, with the same straight-down push. The torque?', R.torque(POLE_R, POLE_F, 60), 'N*m',
  [T(R.torque(POLE_R, POLE_F, 30), 'cos-for-sin', 'Use sin 60°, not cos 60°.'), T(R.torque(POLE_R, POLE_F, 90), 'ignored-angle', 'Only the part across the pole turns it.')],
  ['Same formula.', 'sin 60° ≈ 0.866.', '180 × 0.866.'], '1.20 × 150 × sin 60° ≈ 156 N·m.', { kind: 'torque' });
ch('pp-shape', 2, 'crank-torque', 'Application', 'Same push, straight down. As the angle between the pole and the push grows from 0° to 90°, the torque about the tip…', 'grows, and is biggest at 90°', ['shrinks, and is biggest at 0°', 'stays the same: the push hasn’t changed', 'is biggest at 45°'],
  ['τ = rF sin θ.', 'How does sin θ change from 0° to 90°?', 'sin 0° = 0, sin 90° = 1.'], 'sin θ rises from 0 to 1, so τ rises from 0 to rF.', 'ignored-angle');
q('pp-force', 2, 'torque', 'Application', 'quantity', 'What push at right angles, with the hand 0.90 m from the tip, gives the same 180 N·m?', 180 / 0.9, 'N',
  [T(180 * 0.9, 'multiplied', 'F = τ ÷ r.'), T(POLE_F, 'same-arm', 'The lever arm is shorter, so it takes more push.')],
  ['τ = rF, so F = τ ÷ r.', '180 ÷ 0.90.', 'More than 150 N.'], '180 ÷ 0.90 = 200 N.');
ch('pp-ma-def', 2, 'mechanical-advantage', 'Foundation', 'A lever’s mechanical advantage is…', 'the force it puts out ÷ the force put in', ['the force put in ÷ the force it puts out', 'the effort arm + the load arm', 'the torque at the pivot'],
  ['MA compares two forces.', 'Bigger than 1 means the lever multiplies force.', 'Output ÷ input.'], 'MA = output force ÷ input force (for a lever, effort arm ÷ load arm).', 'ratio-upside-down');
q('pp-ma', 2, 'mechanical-advantage', 'Foundation', 'number', 'In the Lift Room, Sol lifts a steel cover plate with a pry bar: their hand is 1.20 m from the pivot and the plate is 0.15 m from it on the other side (model values). The mechanical advantage (effort arm ÷ load arm)?', R.leverMA(BAR_E, BAR_L), null,
  [T(BAR_L / BAR_E, 'ratio-upside-down', 'Effort arm ÷ load arm: the long arm on top.'), T(BAR_E + BAR_L, 'added-arms', 'Divide the arms, don’t add them.')],
  ['MA = effort arm ÷ load arm.', '1.20 ÷ 0.15.', 'Bigger than 1.'], '1.20 ÷ 0.15 = 8.00.');
q('pp-ma-out', 2, 'mechanical-advantage', 'Application', 'quantity', 'Sol pushes down with 160 N. How hard does the bar push up on the plate?', 160 * R.leverMA(BAR_E, BAR_L), 'N',
  [T(160 / 8, 'divided', 'The bar multiplies the force: × MA.'), T(160, 'same-value', 'A lever changes the force: × 8.')],
  ['Output = MA × input.', '8 × 160.', 'Check with torques: 160 × 1.20 = F × 0.15.'], '8 × 160 = 1280 N.');
q('pp-ma-in', 2, 'mechanical-advantage', 'Application', 'quantity', 'The plate needs 1,200 N to lift. What is the least push at Sol’s hand?', 1200 / R.leverMA(BAR_E, BAR_L), 'N',
  [T(1200 * 8, 'multiplied', 'Input = output ÷ MA.'), T(1200, 'same-value', 'The bar does part of the work: ÷ 8.')],
  ['Input = output ÷ MA.', '1200 ÷ 8.', 'Torques: F × 1.20 = 1200 × 0.15.'], '1200 ÷ 8 = 150 N.');
q('pp-ma-dist', 2, 'mechanical-advantage', 'Challenge', 'quantity', 'To lift the plate 2.0 cm, how far must Sol’s hand move?', 2.0 * R.leverMA(BAR_E, BAR_L), 'cm',
  [T(2.0 / 8, 'divided', 'The hand moves further than the load: × MA.'), T(2.0, 'same-value', 'The long arm moves 8 times as far as the short one.')],
  ['Force goes up 8×; distance…', 'The hand travels 8 times as far.', '2.0 × 8.'], '2.0 × 8 = 16.0 cm: a bigger force costs a longer push.');
wr('pp-write', 2, 'crank-torque', 'Application', 'Marlo asks: “Why does a push straight down a vertical pole not swing it, when the same push on a leaning pole does? And how does Sol lift a plate eight times heavier than their push?”', 'only the part of a push across the lever turns it (τ = rF sin θ, zero at 0°); a pry bar trades distance for force: MA = 1.20 ÷ 0.15 = 8, so the hand moves 8 times as far');
q('kc-pp-1', 2, 'torque', 'Foundation', 'quantity', '200 N at right angles, 0.50 m from the pivot. τ?', 100, 'N*m', [T(400, 'divided', 'Multiply r and F.')], ['τ = rF.', '0.50 × 200.', 'N·m.'], '0.50 × 200 = 100 N·m.', { kind: 'torque' });
q('kc-pp-2', 2, 'crank-torque', 'Foundation', 'quantity', '100 N at 30° to a 1.0 m lever. τ?', R.torque(1, 100, 30), 'N*m', [T(100, 'ignored-angle', 'Only the part across the lever turns it.'), T(100 * Math.cos(degToRad(30)), 'cos-for-sin', 'Use sin θ.')], ['τ = rF sin θ.', 'sin 30° = 0.5.', '1.0 × 100 × 0.5.'], '1.0 × 100 × sin 30° = 50.0 N·m.', { kind: 'torque' });
q('kc-pp-3', 2, 'mechanical-advantage', 'Foundation', 'number', 'A lever with a 0.90 m effort arm and a 0.30 m load arm. MA?', 3, null, [T(1 / 3, 'ratio-upside-down', 'Effort arm ÷ load arm.')], ['MA = effort arm ÷ load arm.', '0.90 ÷ 0.30.', 'Bigger than 1.'], '0.90 ÷ 0.30 = 3.00.');

// Lesson 3: Lift Room
q('ld-ratio', 3, 'gear-ratio', 'Foundation', 'number', 'On a test drive, Sol measures the motor at 1,719 rpm while the bullwheel turns at 19.1 rpm. The gearbox’s ratio (motor turns per bullwheel turn)?', 1719 / 19.1, null,
  [T(19.1 / 1719, 'ratio-upside-down', 'Motor rpm ÷ bullwheel rpm: the fast side on top.'), T(1719 - 19.1, 'subtracted', 'A ratio divides.')],
  ['Ratio = input rpm ÷ output rpm.', '1719 ÷ 19.1.', 'About 90.'], '1719 ÷ 19.1 = 90.0, a 90 : 1 gearbox.', { shownExact: 90 });
q('ld-motor-rpm', 3, 'drivetrain', 'Foundation', 'quantity', 'The Park Chair’s gearbox is 75 : 1 (a model ratio, A5). With the bullwheel at 19.1 rpm, how fast does the motor turn?', motorRpm, 'rpm',
  [T(19.1 / RATIO, 'ratio-upside-down', 'The motor is the fast side: × 75.'), T(19.1, 'same-value', 'That’s the bullwheel.')],
  ['The motor turns 75 times per bullwheel turn.', '19.1 × 75.', 'About 1,400 rpm.'], '19.1 × 75 ≈ 1430 rpm (1432 from the unrounded 19.10).', { exact: 19.1 * RATIO });
q('ld-motor-omega', 3, 'angular-velocity', 'Foundation', 'quantity', 'The motor’s angular velocity, in rad/s? (The bullwheel turns at 2.00 rad/s.)', motorW, 'rad/s',
  [T(motorRpm, 'rpm-for-rad', 'That’s rpm. ×2π ÷ 60.'), T(motorRpm / 60, 'rev-for-rad', 'That’s rev/s. ×2π.')],
  ['75 times the bullwheel’s ω.', '75 × 2.00.', 'Or 1432 × 2π ÷ 60.'], '75 × 2.00 = 150 rad/s.');
q('ld-chain', 3, 'drivetrain', 'Application', 'quantity', 'Another model drive: the motor turns at 1,500 rpm through a 75 : 1 gearbox, on a bullwheel of radius 2.5 m. The rope’s speed?', R.rpmToRadPerS(1500 / 75) * RBW, 'm/s',
  [T(1500 / 75 / 60 * RBW, 'forgot-2pi', 'rev/s × 2πr, not × r.'), T(R.rpmToRadPerS(1500 / 75) * D_BW, 'diameter-for-radius', 'v = ωr with r = 2.5 m.'), T(R.rpmToRadPerS(1500) * RBW, 'forgot-gearbox', 'The gearbox slows the bullwheel: ÷ 75 first.')],
  ['Bullwheel rpm = 1500 ÷ 75.', 'To rad/s: × 2π ÷ 60.', 'v = ωr.'], '1500 ÷ 75 = 20 rpm = 2.09 rad/s; × 2.5 ≈ 5.24 m/s.');
q('ld-pull', 3, 'wheel-torque', 'Foundation', 'quantity', 'The drive delivers 300 kW to the rope (a model demand, A6) at 5.0 m/s. Power = pull difference × speed. The pull difference between the rope’s two sides?', pull / 1000, 'kN',
  [T(LOAD * V / 1000, 'multiplied', 'P = ΔT × v, so ΔT = P ÷ v.'), T(V / LOAD * 1000, 'inverted-rate', 'ΔT = P ÷ v, not v ÷ P.')],
  ['P = ΔT × v.', 'ΔT = P ÷ v.', '300 000 W ÷ 5.0 m/s.'], '300 000 ÷ 5.0 = 60 000 N = 60.0 kN.');
q('ld-bw-torque', 3, 'wheel-torque', 'Application', 'quantity', 'That 60.0 kN acts at the bullwheel’s 2.5 m radius. The torque at the bullwheel?', tauBW / 1000, 'kN*m',
  [T(60 / RBW, 'divided', 'τ = rF.'), T(60 * D_BW, 'diameter-for-radius', 'Use the radius, 2.5 m.')],
  ['τ = rF.', '2.5 × 60.0.', 'In kN·m.'], '2.5 m × 60.0 kN = 150 kN·m (inside the 144–630 kN·m range of one maker’s gearless drives, F15).', { kind: 'torque' });
q('ld-power-check', 3, 'angular-velocity', 'Application', 'quantity', 'Check with P = τω: 150 kN·m at 2.00 rad/s?', R.powerFromTorque(tauBW, omegaBW) / 1000, 'kW',
  [T(150 / 2, 'divided', 'P = τω: multiply.'), T(150 * 19.1, 'rpm-for-rad', 'ω must be in rad/s.')],
  ['P = τω.', '150 000 × 2.00.', 'In W, then kW.'], '150 000 × 2.00 = 300 000 W = 300 kW: the same as the demand.');
q('ld-motor-ideal', 3, 'gear-ratio', 'Application', 'quantity', 'If the 75 : 1 gearbox lost nothing, what torque would the motor need for 150 kN·m at the bullwheel?', tauBW / RATIO, 'N*m',
  [T(tauBW * RATIO, 'multiplied', 'The gearbox multiplies the motor’s torque, so the motor needs less: ÷ 75.'), T(tauBW, 'same-value', 'That’s the bullwheel’s torque.')],
  ['Torque out = torque in × ratio.', 'Torque in = 150 000 ÷ 75.', 'In N·m.'], '150 000 ÷ 75 = 2000 N·m.', { kind: 'torque' });
q('ld-motor-t', 3, 'wheel-torque', 'Challenge', 'quantity', 'The planetary gearbox is 95% efficient (a published figure, F13). What torque must the motor give?', motorT, 'N*m',
  [T(tauBW / RATIO * EFF, 'efficiency-wrong-way', 'Losses mean the motor must give more, not less: ÷ 0.95.'), T(tauBW / RATIO, 'forgot-efficiency', 'Add the 5% lost in the gearbox: ÷ 0.95.')],
  ['Only 95% of the motor’s torque × 75 arrives.', 'τ_motor × 75 × 0.95 = 150 000.', '150 000 ÷ (75 × 0.95).'], '150 000 ÷ 71.25 ≈ 2110 N·m (2105).', { kind: 'torque' });
q('ld-motor-p', 3, 'angular-velocity', 'Challenge', 'quantity', 'The motor gives 2,105 N·m at 150 rad/s. Its power?', R.powerFromTorque(2105, motorW) / 1000, 'kW',
  [T(LOAD / 1000, 'forgot-efficiency', 'That’s what reaches the rope. The motor also covers the gearbox’s loss.'), T(2105 * motorRpm / 1000, 'rpm-for-rad', 'ω must be in rad/s.')],
  ['P = τω.', '2105 × 150.', 'More than 300 kW.'], '2105 × 150 ≈ 316 000 W = 316 kW (= 300 ÷ 0.95).', { exact: motorP / 1000 });
const t60 = gearboxIn(tauBW, 60, EFF), rpm60 = rpmBW * 60;
q('ld-60', 3, 'gear-choice', 'Application', 'quantity', 'Sol’s alternative: a 60 : 1 gearbox (model, 95%) for the same 5.0 m/s and 150 kN·m. The motor’s torque?', t60, 'N*m',
  [T(motorT, 'same-value', 'That’s the 75 : 1 motor.'), T(motorT * 60 / 75, 'ratio-upside-down', 'Less reduction means the motor needs more torque, not less.')],
  ['τ_motor = 150 000 ÷ (ratio × 0.95).', '150 000 ÷ (60 × 0.95).', 'More than 2,105.'], '150 000 ÷ 57 ≈ 2630 N·m.', { kind: 'torque' });
q('ld-60-rpm', 3, 'gear-choice', 'Application', 'quantity', 'And how fast does that motor turn for the same rope speed?', rpm60, 'rpm',
  [T(motorRpm, 'same-value', 'That’s the 75 : 1 motor.'), T(19.1 / 60, 'ratio-upside-down', 'The motor is the fast side: × 60.')],
  ['Motor rpm = bullwheel rpm × ratio.', '19.1 × 60.', 'Slower than 1,432.'], '19.10 × 60 ≈ 1150 rpm (1146).');
ch('ld-trade', 3, 'gear-choice', 'Challenge', 'Keep the motor at 1,432 rpm, but swap the 75 : 1 gearbox for a 60 : 1. For the same pull on the rope, the rope…',
  'runs 1.25 times as fast (6.25 m/s), and the motor must give 1.25 times the torque',
  ['runs 1.25 times as fast, and the motor needs less torque', 'runs slower, and the motor needs less torque', 'runs at the same speed: the motor sets it'],
  ['The bullwheel turns at motor rpm ÷ ratio.', '75 ÷ 60 = 1.25.', 'Torque at the motor = bullwheel torque ÷ (ratio × 0.95).'], 'Bullwheel 1432 ÷ 60 ≈ 23.9 rpm, 1.25 × as fast, so 6.25 m/s; motor torque ∝ 1 ÷ ratio, so 1.25 ×.', 'ratio-upside-down',
  { check: () => Math.abs((motorRpm / 60) / (motorRpm / 75) - 1.25) < 1e-12 && Math.abs(R.rpmToRadPerS(motorRpm / 60) * RBW - 6.25) < 1e-9 && Math.abs(gearboxIn(tauBW, 60, EFF) / gearboxIn(tauBW, 75, EFF) - 1.25) < 1e-12 });
ch('ld-direct', 3, 'gear-choice', 'Application', 'Some lift drives have no gearbox: the motor’s shaft “is connected directly to the sheave” (F14), and one maker’s range runs “from 144 to 630 kNm” (F15). For the Park Chair’s 150 kN·m at 5.0 m/s, such a motor must…',
  'turn at the bullwheel’s 19.1 rpm and give all 150 kN·m itself',
  ['turn at 1,432 rpm and give 2,105 N·m', 'turn at 19.1 rpm and give 2,105 N·m', 'turn at 1,432 rpm and give 150 kN·m'],
  ['No gearbox: ratio 1 : 1.', 'The motor turns with the bullwheel.', 'So it carries the bullwheel’s whole torque.'], 'With no gearbox the motor turns at the bullwheel’s rate and supplies its torque: a slow, high-torque motor.', 'forgot-gearbox');
wr('ld-write', 3, 'gear-choice', 'Application', 'Sol asks: “Geared or gearless? Explain the trade-off using each motor’s rpm and torque, and P = τω.”', 'a gearbox lets a fast, low-torque motor (1,432 rpm, 2,105 N·m) drive the slow bullwheel; a gearless drive needs a slow motor that makes the whole 150 kN·m (19.1 rpm); the power is about the same either way (P = τω), less the gearbox’s 5% loss');
q('kc-ld-1', 3, 'gear-ratio', 'Foundation', 'quantity', 'A 50 : 1 gearbox, motor at 1,000 rpm. The output’s rpm?', 20, 'rpm', [T(50000, 'ratio-upside-down', 'The output is the slow side: ÷ 50.')], ['The output is the slow side.', 'Output rpm = input rpm ÷ ratio.', '1000 ÷ 50.'], '1000 ÷ 50 = 20.0 rpm.');
q('kc-ld-2', 3, 'angular-velocity', 'Foundation', 'quantity', '500 N·m at 100 rad/s. Power?', 50, 'kW', [T(5, 'divided', 'P = τω: multiply.')], ['P = τω.', '500 × 100.', 'W, then kW.'], '500 × 100 = 50 000 W = 50.0 kW.');
q('kc-ld-3', 3, 'wheel-torque', 'Foundation', 'quantity', 'A 40 kN pull difference on a pulley of radius 2.0 m. Torque?', 80, 'kN*m', [T(20, 'divided', 'τ = rF.')], ['τ = r × ΔT.', '2.0 × 40.', 'kN·m.'], '2.0 × 40 = 80.0 kN·m.', { kind: 'torque' });

// Lesson 4: Balance Point
ch('bl-cond', 4, 'equilibrium-conditions', 'Foundation', 'The bullwheel turns at a steady 2.00 rad/s. Which is true?', 'ΣF = 0 and Στ = 0: it isn’t speeding up, slowing down or moving off', ['Στ = 0, but ΣF isn’t zero', 'ΣF = 0, but Στ isn’t zero: it’s turning', 'neither: it’s moving, so nothing balances'],
  ['Steady means no angular acceleration.', 'Turning at a steady rate needs no net torque.', 'The axle stays put: no net force.'], 'Equilibrium means no acceleration of either kind; a steady spin is rotational equilibrium.', 'turning-not-balanced');
q('bl-drive', 4, 'equilibrium-conditions', 'Application', 'quantity', 'In a quieter hour the rope’s tight side pulls 165 kN and its slack side 125 kN (model values) at r = 2.5 m. What drive torque keeps the bullwheel turning steadily?', pulleyTorque(165, 125, RBW), 'kN*m',
  [T((165 + 125) * RBW, 'added-tensions', 'The two sides pull opposite ways round the axle: subtract.'), T(40 / RBW, 'divided', 'τ = r × ΔT.')],
  ['Στ = 0: drive torque = (T_tight − T_slack) × r.', '165 − 125 = 40 kN.', '40 × 2.5.'], '(165 − 125) × 2.5 = 100 kN·m.', { kind: 'torque' });
q('bl-frame', 4, 'equilibrium-conditions', 'Application', 'quantity', 'Both rope runs pull the bullwheel toward the lift line: 165 kN and 125 kN. What force must its frame hold back (ΣF = 0)?', 165 + 125, 'kN',
  [T(40, 'subtracted-forces', 'For forces, both pulls point the same way: add.')],
  ['Both pulls point down the line.', 'ΣF = 0: the frame balances their sum.', '165 + 125.'], '165 + 125 = 290 kN.');
q('bl-weight', 4, 'weight-distribution', 'Foundation', 'quantity', 'The crew’s test skier is 75 kg with skis and boots (Soft Landings’ model). Their weight?', WEIGHT, 'N',
  [T(M, 'mass-for-weight', 'That’s the mass. W = mg.')], ['W = mg.', 'g = 9.8 m/s².', '75 × 9.8.'], '75 × 9.8 = 735 N.');
q('bl-front', 4, 'weight-distribution', 'Application', 'quantity', 'A model, not a stance: the skis touch the snow at a front contact and a tail contact 1.50 m apart, and the skier’s center of mass is 0.70 m ahead of the tail contact. The load on the front contact?', R.frontLoad(M, B, BASE), 'N',
  [T(R.rearLoad(M, B, BASE), 'swapped-ends', 'That’s the tail. Take torques about the tail contact for the front.'), T(M * B / BASE, 'mass-for-weight', 'Use the weight, 735 N, not the mass.'), T(WEIGHT, 'whole-weight', 'The two contacts share the weight.')],
  ['Στ = 0 about the tail contact.', 'N_front × 1.50 = 735 × 0.70.', '735 × 0.70 ÷ 1.50.'], '735 × 0.70 ÷ 1.50 = 343 N.');
q('bl-tail', 4, 'weight-distribution', 'Application', 'quantity', 'And the load on the tail contact?', R.rearLoad(M, B, BASE), 'N',
  [T(R.frontLoad(M, B, BASE), 'swapped-ends', 'That’s the front.'), T(WEIGHT, 'whole-weight', 'Subtract the front’s share.')],
  ['ΣF = 0.', 'The two add to 735 N.', '735 − 343.'], '735 − 343 = 392 N.');
q('bl-lean', 4, 'equilibrium-conditions', 'Application', 'quantity', 'The skier leans back until their center of mass is only 0.30 m ahead of the tail contact. The front contact’s load now?', R.frontLoad(M, 0.30, BASE), 'N',
  [T(R.rearLoad(M, 0.30, BASE), 'swapped-ends', 'That’s the tail’s share.'), T(R.frontLoad(M, B, BASE), 'same-value', 'The center of mass moved: recompute.')],
  ['Same torque balance.', '735 × 0.30 ÷ 1.50.', 'Smaller than before.'], '735 × 0.30 ÷ 1.50 = 147 N.');
ch('bl-unload', 4, 'equilibrium-conditions', 'Challenge', 'Leaning further back, when does the front contact’s load reach zero?', 'when the center of mass is straight above the tail contact; any further and the torques can’t balance', ['when the center of mass is above the boots', 'never: the front always carries half', 'when the skier’s weight has halved'],
  ['N_front = W × b ÷ 1.50.', 'When is that zero?', 'b = 0.'], 'N_front ∝ b, which is zero when the center of mass is over the tail contact; past it, nothing can balance the weight’s torque.', 'whole-weight');
q('bl-po-flat', 4, 'pitch-over', 'Application', 'number', 'On flat snow the skis slow hard (a model). The center of mass is ℓ = 0.80 m behind the front contact and H = 0.94 m up. The hardest deceleration before the skier tips forward, as a fraction of g (a/g = ℓ ÷ H)?', ELL / H, null,
  [T(H / ELL, 'inverted-ratio', 'ℓ ÷ H, not H ÷ ℓ.'), T(B / H, 'wrong-end-distance', 'Tipping forward pivots about the front contact: use the 0.80 m to it.')],
  ['Torques about the front contact.', 'Tips when ma × H > mg × ℓ.', '0.80 ÷ 0.94.'], '0.80 ÷ 0.94 ≈ 0.851 g.');
q('bl-po-a', 4, 'pitch-over', 'Application', 'quantity', 'That limit in m/s²?', ELL / H * G, 'm/s^2',
  [T(ELL / H, 'g-for-ms2', 'That’s in g. × 9.8.')], ['a = (a/g) × g.', '0.851 × 9.8.', 'm/s².'], '0.851 × 9.8 ≈ 8.34 m/s².');
q('bl-po-20', 4, 'pitch-over', 'Challenge', 'number', 'On a 20° slope, facing downhill, gravity’s pull along the slope adds to the tipping: a/g = (ℓ/H) cos θ − sin θ. The limit now?', R.pitchOverLimit(ELL, H, gradeOf(20)), null,
  [T(ELL / H, 'ignored-slope', 'The slope changes it: × cos θ, − sin θ.'), T(ELL / H * Math.cos(degToRad(20)) + Math.sin(degToRad(20)), 'slope-added', 'Downhill, gravity helps tip you: subtract sin θ.')],
  ['(ℓ/H) cos θ − sin θ.', '0.851 × cos 20° − sin 20°.', '0.800 − 0.342.'], '0.851 × 0.940 − 0.342 ≈ 0.458 g.');
q('bl-po-30', 4, 'pitch-over', 'Challenge', 'number', 'On 30° (the angle of Tabletop 3’s landing, from Soft Landings)?', R.pitchOverLimit(ELL, H, gradeOf(30)), null,
  [T(ELL / H, 'ignored-slope', 'Include the slope.'), T(ELL / H * Math.cos(degToRad(30)) + 0.5, 'slope-added', 'Subtract sin θ.')],
  ['Same formula.', '0.851 × cos 30° − 0.5.', 'Smaller than on 20°.'], '0.851 × 0.866 − 0.5 ≈ 0.237 g.');
wr('bl-write', 4, 'pitch-over', 'Application', 'Marlo asks: “Why does the same skier tip forward more easily on a steeper slope? And what keeps the bullwheel from speeding up when the motor pushes on it all day?” Use torques for both.', 'downhill, gravity’s along-slope part adds a forward tipping torque about the front contact, so less braking is needed to tip ((ℓ/H) cos θ − sin θ falls); the bullwheel is in equilibrium because the rope’s pull difference × r balances the drive torque');
q('kc-bl-1', 4, 'weight-distribution', 'Foundation', 'quantity', 'An 80 kg skier (model), contacts 1.50 m apart, center of mass 0.60 m ahead of the tail contact. Front load?', R.frontLoad(80, 0.6, 1.5), 'N', [T(R.rearLoad(80, 0.6, 1.5), 'swapped-ends', 'That’s the tail.')], ['W = mg.', 'N_front = W × b ÷ base.', '80 × 9.8 × 0.60 ÷ 1.50.'], '80 × 9.8 × 0.60 ÷ 1.50 ≈ 314 N.');
q('kc-bl-2', 4, 'pitch-over', 'Foundation', 'number', 'ℓ = 0.70 m, H = 1.00 m, flat snow. Tip-forward limit, in g?', 0.7, null, [T(1 / 0.7, 'inverted-ratio', 'ℓ ÷ H.')], ['a/g = ℓ ÷ H.', '0.70 ÷ 1.00.', 'A fraction of g.'], '0.70 ÷ 1.00 = 0.700.');
q('kc-bl-3', 4, 'equilibrium-conditions', 'Foundation', 'quantity', 'Tight side 100 kN, slack side 70 kN, r = 2.0 m. Steady drive torque?', 60, 'kN*m', [T(340, 'added-tensions', 'Subtract the two sides.')], ['Στ = 0.', '(T_tight − T_slack) × r.', '(100 − 70) × 2.0.'], '(100 − 70) × 2.0 = 60.0 kN·m.', { kind: 'torque' });

// Lesson 5: Spin Lab
ch('in-axis', 5, 'moment-of-inertia', 'Foundation', 'A 360 and a back flip turn about different axes. Which is right?', 'a 360 turns about the vertical axis, head to feet; a back flip turns about the side-to-side axis', ['both turn about the side-to-side axis', 'a 360 turns about the side-to-side axis; a flip about the vertical one', 'both turn about the vertical axis'],
  ['Picture a 360 from above.', 'The skier stays upright and turns round.', 'A flip goes head over heels.'], 'A 360 is a flat spin about the vertical axis; a flip turns head over heels about the side-to-side axis.', 'wrong-axis');
q('in-rod', 5, 'moment-of-inertia', 'Foundation', 'quantity', 'A model ski: 1.70 m long and 2.0 kg, treated as a uniform rod spinning about its middle: I = mL² ÷ 12. Its moment of inertia?', rodInertia(SKI_M, SKI_L), 'kg*m^2',
  [T(SKI_M * SKI_L * SKI_L, 'forgot-twelfth', 'A rod about its middle is mL² ÷ 12.'), T(SKI_M * SKI_L * SKI_L / 3, 'end-axis', 'mL² ÷ 3 is a rod about its end. The ski turns about its middle.'), T(SKI_M * SKI_L / 12, 'not-squared', 'Square the length.')],
  ['I = mL² ÷ 12.', '2.0 × 1.70².', '÷ 12.'], '2.0 × 2.89 ÷ 12 ≈ 0.482 kg·m².');
q('in-par', 5, 'moment-of-inertia', 'Application', 'quantity', 'In a 360 the spin axis runs down through the skier, and each ski’s middle is 0.15 m from it (under a boot, model). Parallel-axis: I = I_middle + md². One ski’s I about the spin axis?', ski1, 'kg*m^2',
  [T(rodInertia(SKI_M, SKI_L), 'forgot-offset', 'Add md² for the 0.15 m offset.'), T(rodInertia(SKI_M, SKI_L) + SKI_M * SKI_D, 'offset-not-squared', 'Square the offset: m × 0.15².')],
  ['I = I_middle + md².', 'md² = 2.0 × 0.15².', '0.482 + 0.045.'], '0.482 + 2.0 × 0.0225 ≈ 0.527 kg·m².');
q('in-pair', 5, 'moment-of-inertia', 'Application', 'quantity', 'The skier’s body with arms in is 1.2 kg·m² about the spin axis (model). Body and both skis?', I_IN, 'kg*m^2',
  [T(BODY_IN + ski1, 'one-ski', 'Two skis.'), T(BODY_IN, 'forgot-skis', 'Add the skis.')],
  ['Moments of inertia add.', '1.2 + 2 × 0.527.', 'kg·m².'], '1.2 + 1.053 ≈ 2.25 kg·m².', { exact: I_IN });
ch('in-wide', 5, 'moment-of-inertia', 'Foundation', 'With arms out wide, the body is 2.8 kg·m² (model) instead of 1.2. With the same twisting push, which spins up more easily?', 'arms in: less mass far from the axis, a smaller I', ['arms out: the arms help push', 'the same: the mass hasn’t changed', 'arms out: a bigger I spins faster'],
  ['α = τ ÷ I.', 'Which has the smaller I?', 'Mass far from the axis counts more (r²).'], 'Same torque, smaller I, bigger α: arms in.', 'mass-not-distribution');
q('in-l', 5, 'angular-momentum', 'Foundation', 'quantity', 'Arms wide with skis, I = 3.85 kg·m² (2.8 + 1.05, model). The skier leaves the kicker spinning 1.0 rev/s (model). Angular momentum?', 3.85 * 2 * Math.PI, 'kg*m^2/s',
  [T(3.85, 'rev-for-rad', 'L = Iω with ω in rad/s: 1.0 rev/s = 2π rad/s.'), T(0.5 * 3.85 * (2 * Math.PI) ** 2, 'energy-for-L', 'That’s ½Iω², an energy. L = Iω.')],
  ['L = Iω.', 'ω = 2π rad/s.', '3.85 × 2π.'], '3.85 × 6.28 ≈ 24.2 kg·m²/s.', { exact: L_SPIN });
q('in-pull', 5, 'angular-momentum', 'Application', 'quantity', 'In the air they pull their arms in: I = 2.25 kg·m². No outside torque acts (A2). New spin rate, in rev/s?', 1.0 * 3.85 / 2.25, 'rev/s',
  [T(2.25 / 3.85, 'inverse-flipped', 'Smaller I, bigger ω: × 3.85 ÷ 2.25.'), T(1.0, 'same-value', 'L stays the same, not ω.')],
  ['L stays the same.', '3.85 × 1.0 = 2.25 × f.', 'f = 3.85 ÷ 2.25.'], '3.85 ÷ 2.25 ≈ 1.71 rev/s.', { exact: f_in });
q('in-noski', 5, 'angular-momentum', 'Challenge', 'quantity', 'The same angular momentum (3.85 kg·m² × 1.0 rev/s), arms in, but with no skis: I = 1.2 kg·m². Spin rate?', 3.85 / 1.2, 'rev/s',
  [T(1.2 / 3.85, 'inverse-flipped', 'Smaller I, bigger ω.'), T(3.85 / 2.25, 'same-value', 'That’s with the skis.')],
  ['Same L.', 'f = 3.85 × 1.0 ÷ 1.2.', 'Faster than with skis.'], '3.85 ÷ 1.2 ≈ 3.21 rev/s: the skis’ moment of inertia nearly halves the spin.', { exact: I_WIDE / BODY_IN });
q('in-ke-wide', 5, 'rotational-energy', 'Foundation', 'quantity', 'Spin energy, arms wide: I = 3.85 kg·m² at 1.0 rev/s (2π rad/s)?', R.rotationalKE(3.85, 2 * Math.PI), 'J',
  [T(3.85 * (2 * Math.PI) ** 2, 'forgot-half', 'KE = ½Iω².'), T(0.5 * 3.85, 'rev-for-rad', 'ω in rad/s: 2π, not 1.'), T(0.5 * 3.85 * 2 * Math.PI, 'forgot-square', 'Square ω.')],
  ['KE = ½Iω².', 'ω = 6.28 rad/s.', '½ × 3.85 × 6.28².'], '½ × 3.85 × 39.5 ≈ 76.0 J.', { exact: R.rotationalKE(I_WIDE, 2 * Math.PI) });
q('in-ke-in', 5, 'rotational-energy', 'Application', 'quantity', 'Arms in: I = 2.25 kg·m² at 1.71 rev/s. Spin energy?', R.rotationalKE(2.25, 2 * Math.PI * 1.71), 'J',
  [T(R.rotationalKE(3.85, 2 * Math.PI), 'same-value', 'That’s arms wide. Recompute with the new I and ω.'), T(2.25 * (2 * Math.PI * 1.71) ** 2, 'forgot-half', 'KE = ½Iω².')],
  ['ω = 1.71 × 2π.', '½ × 2.25 × ω².', 'More than 76 J.'], 'ω ≈ 10.7 rad/s; ½ × 2.25 × 115 ≈ 130 J.', { exact: R.rotationalKE(I_IN, 2 * Math.PI * f_in) });
ch('in-ke-why', 5, 'bike-stability', 'Application', 'The spin energy rose from 76 J to 130 J, and nothing outside pushed the skier round. Where did the extra energy come from?', 'the skier’s muscles: pulling the arms in against the spin does work', ['the snow, at takeoff', 'gravity, during the fall', 'nowhere: energy can’t rise, so one number is wrong'],
  ['L stayed the same; did KE?', 'Something inside the skier did work.', 'Pulling in takes effort.'], 'Angular momentum is conserved, but the skier’s arms do work pulling in, so the rotational energy rises.', 'energy-conserved-spin');
ch('in-claim', 5, 'bike-stability', 'Application', 'Claim: “Pulling the arms in pushes the skier round faster, like a pole push.” Is it supported?', 'no: the pull is inside the skier, so there is no outside torque; L stays the same, and a smaller I means a faster spin', ['yes: the arms push on the body and turn it faster', 'yes: pulling in adds angular momentum', 'no: pulling in has no effect on the spin'],
  ['What would change L?', 'Only an outside torque.', 'L = Iω with L fixed.'], 'Internal forces can’t change L; I falls, so ω rises.', 'internal-torque');
ch('in-f10', 5, 'bike-stability', 'Challenge', 'One study found that elite snowboarders’ moment of inertia during takeoff was larger for harder tricks (F10: “Contrary to conventional expectations”). Does that contradict “pull in to spin faster”?', 'no: L = Iω, so turning with a larger I at takeoff carries more angular momentum into the air; pulling in afterwards turns it into a faster spin', ['yes: a bigger I always means a slower spin', 'yes: the study shows the tuck rule is wrong', 'no: moment of inertia doesn’t matter in a spin'],
  ['When was I measured?', 'At takeoff, not in the air.', 'What does a large I at takeoff give the skier to take into the air?'], 'The study measured takeoff, not flight; more L at takeoff, then a smaller I in the air, gives a faster spin. (This is one physics explanation consistent with L = Iω; the study measured only the takeoff.)', 'inverse-flipped');
q('in-flip', 5, 'angular-momentum', 'Application', 'quantity', 'Aerialists flip (F1). In a flip, about the side-to-side axis, a tuck’s moment of inertia is about 0.46 of a layout’s (median, F6: gymnasts and divers, no skis). A model aerialist laid out with skis (12 kg·m², model) flips at 0.75 rev/s and tucks. New flip rate?', 0.75 / TUCK, 'rev/s',
  [T(0.75 * TUCK, 'inverse-flipped', 'Smaller I, faster flip: ÷ 0.46.'), T(0.75, 'same-value', 'L is conserved, not the rate.')],
  ['I_tuck = 0.46 × 12.', '12 × 0.75 = 5.52 × f.', 'f = 0.75 ÷ 0.46.'], '0.75 ÷ 0.46 ≈ 1.63 rev/s.');
q('in-flip-ke', 5, 'rotational-energy', 'Challenge', 'quantity', 'That flip’s energy in the tuck: I = 5.52 kg·m² at 1.63 rev/s?', R.rotationalKE(I_TUCK, 2 * Math.PI * 1.63), 'J',
  [T(R.rotationalKE(F_LAYOUT, 2 * Math.PI * 0.75), 'same-value', 'That’s the layout. Use the tuck’s I and rate.'), T(I_TUCK * (2 * Math.PI * 1.63) ** 2, 'forgot-half', 'KE = ½Iω².')],
  ['ω = 1.63 × 2π.', '½ × 5.52 × ω².', 'More than the layout’s 133 J.'], 'ω ≈ 10.2 rad/s; ½ × 5.52 × 105 ≈ 289 J (290 J from the unrounded rate; the layout had 133 J).', { exact: R.rotationalKE(I_TUCK, 2 * Math.PI * flipTuck) });
wr('in-write', 5, 'angular-momentum', 'Application', 'Marlo asks you to explain to the crew: why does a skier spin faster with their arms in, why do skis slow a spin, and why are these numbers a model and never a target?', 'L = Iω is fixed in the air; arms in lower I so ω rises; skis add mass far from the axis (rod + parallel-axis) so the same L gives a slower spin; the body numbers are model values, and tricks are learned with coaches');
q('kc-in-1', 5, 'moment-of-inertia', 'Foundation', 'quantity', 'A 1.0 kg rod, 1.2 m long, about its middle. I?', rodInertia(1, 1.2), 'kg*m^2', [T(1.44, 'forgot-twelfth', 'mL² ÷ 12.'), T(0.48, 'end-axis', 'About its middle: ÷ 12, not ÷ 3.')], ['I = mL² ÷ 12.', '1.0 × 1.2².', '÷ 12.'], '1.0 × 1.44 ÷ 12 = 0.120 kg·m².');
q('kc-in-2', 5, 'rotational-energy', 'Foundation', 'quantity', 'I = 2.0 kg·m² at 3.0 rad/s. KE_rot?', R.rotationalKE(2, 3), 'J', [T(18, 'forgot-half', 'KE = ½Iω².')], ['KE = ½Iω².', '½ × 2.0 × 3.0².', 'J.'], '½ × 2.0 × 9.0 = 9.00 J.');
q('kc-in-3', 5, 'angular-momentum', 'Foundation', 'quantity', 'Spinning 1.0 rev/s at 4.0 kg·m², pulls in to 2.0 kg·m². New rate?', R.tuckRate(1, 4, 2), 'rev/s', [T(0.5, 'inverse-flipped', 'Smaller I, faster spin.')], ['L stays the same.', '4.0 × 1.0 = 2.0 × f.', 'f = 4.0 ÷ 2.0.'], '1.0 × 4.0 ÷ 2.0 = 2.00 rev/s.');

// ------------------------------------------------------------ Lesson tables of guided order etc
const SKILLS = {
  'rotational-kinematics': ['angle-units', 'angular-speed', 'linear-angular', 'angular-acceleration'],
  'torque-and-levers': ['torque', 'crank-torque', 'mechanical-advantage'],
  'rotational-dynamics': ['gear-ratio', 'drivetrain', 'wheel-torque', 'gear-choice', 'angular-velocity'],
  'static-equilibrium': ['equilibrium-conditions', 'weight-distribution', 'pitch-over'],
  'rotational-inertia': ['moment-of-inertia', 'rotational-energy', 'angular-momentum', 'bike-stability']
};
const ALLSKILLS = Object.values(SKILLS).flat();

// ------------------------------------------------------------ Worked examples (A6), recomputed
const WE = {
  L1: { deg720rev: degToRev(720), rad: degToRad(720), rev: 2 / 1.6, radps: spinRate(720, 1.6), rpm: 2 / 1.6 * 60, bw: 4.0 / 2.2, bwrpm: R.radPerSToRpm(4.0 / 2.2) },
  L2: { t90: R.torque(1.10, 120, 90), t45: R.torque(1.10, 120, 45), ma: R.leverMA(1.0, 0.25), out: 100 * R.leverMA(1.0, 0.25) },
  L3: { w: 4.0 / 2.2, rpm: R.radPerSToRpm(4.0 / 2.2), motor: R.radPerSToRpm(4.0 / 2.2) * 80, pull: pulleyPull(200e3, 4.0), tau: pulleyPull(200e3, 4.0) * 2.2, mt: gearboxIn(pulleyPull(200e3, 4.0) * 2.2, 80, EFF) },
  L4: { tau: pulleyTorque(150, 100, 2.2), frame: 250, front: R.frontLoad(60, 0.6, 1.4), po: 0.8 / 1.0 },
  L5: { rod: rodInertia(2.2, 1.8), par: parallelAxis(rodInertia(2.2, 1.8), 2.2, 0.2), L: R.angularMomentum(3.0, 2 * Math.PI * 1.2), f: R.tuckRate(1.2, 3.0, 2.0) }
};
const WEU = { L1: { deg720rev: null, rad: null, rev: 'rev/s', radps: 'rad/s', rpm: 'rpm', bw: 'rad/s', bwrpm: 'rpm' }, L2: { t90: 'N*m', t45: 'N*m', ma: null, out: 'N' },
  L3: { w: 'rad/s', rpm: 'rpm', motor: 'rpm', pull: 'N', tau: 'N*m', mt: 'N*m' }, L4: { tau: 'kN*m', frame: 'kN', front: 'N', po: null }, L5: { rod: 'kg*m^2', par: 'kg*m^2', L: 'kg*m^2/s', f: 'rev/s' } };
const WEvals = [];
for (const [k, L] of Object.entries(WE)) for (const [n, v] of Object.entries(L)) WEvals.push({ v, u: WEU[k][n] });
const clash = (a, ua, b, ub) => unitKind(ua) === unitKind(ub) && (inWin(si(a, ua), si(b, ub)) || inWin(si(b, ub), si(a, ua)));

// ------------------------------------------------------------ Check every item
const KINDS = { 'rev/s': 'frequency', rpm: 'frequency', 'rad/s': 'angular velocity', 's': 'time', m: 'length', cm: 'length', 'm/s': 'velocity', 'm/s^2': 'acceleration', 'rad/s^2': 'angular acceleration', 'N*m': 'torque', 'kN*m': 'torque', N: 'force', kN: 'force', kW: 'power', J: 'energy', 'kg*m^2': 'moment of inertia', 'kg*m^2/s': 'angular momentum' };
const SIF = { 'kN*m': 1000, kN: 1000, kW: 1000, cm: 0.01, rpm: 1 / 60 };
const unitKind = u => KINDS[u] || (u === null ? 'number' : u);
const si = (a, u) => a * (SIF[u] || 1);
const SHOWU = { 'N*m': 'N·m', 'kN*m': 'kN·m', 'm/s^2': 'm/s²', 'rad/s^2': 'rad/s²', 'kg*m^2': 'kg·m²', 'kg*m^2/s': 'kg·m²/s' };
const ids = new Set();
for (const it of ITEMS) {
  ok(!ids.has(it.id), 'unique id ' + it.id); ids.add(it.id);
  ok(it.id === it.id.toLowerCase(), 'lowercase ' + it.id);
  ok(ALLSKILLS.includes(it.skill), 'skill ' + it.id);
  if (it.prompt) ok(!/\b[Aa] (8\d{0,2}|11|18|18\d\d)(?![\d.])/.test(it.prompt), 'an before 8/11/18: ' + it.id);
  if (it.type === 'quantity' || it.type === 'number') {
    const a = it.ans;
    ok(isFinite(a) && a > 0, 'finite positive ' + it.id);
    ok(inWin(r3(a), a), '3sf in window ' + it.id);
    if (it.exact !== undefined) ok(inWin(a, it.exact), 'shown-rounded key in exact window ' + it.id + ' ' + a + ' vs ' + it.exact);
    if (it.shownExact !== undefined) ok(inWin(a, it.shownExact), 'shown-rounded key ' + it.id);
    for (const t of it.traps) ok(!inWin(t.value, a) && Math.abs(t.value - a) > windowOf(a), `trap ${t.code} outside window ${it.id}`);
    if (it.hints && it.hints.length) ok(it.hints.length === 3, '3 hints ' + it.id);
    // kit check: the answer typed with its unit is accepted; every trap gives its code
    if (it.type === 'quantity') {
      let unit = it.unit, factor = 1;
      if (unit === 'kN*m') { unit = 'N*m'; factor = 1000; }   // kN·m isn't in the kit yet (B2): checked in N·m
      if (unit === 'kW') { unit = 'W'; factor = 1000; }
      const spec = { answer: a * factor, unit, kind: KINDS[it.unit] === 'torque' ? 'torque' : undefined, traps: it.traps.map(t => ({ value: t.value * factor, code: t.code })) };
      const typed = `${r3(a * factor)} ${unit.replace('*', '·')}`;
      const res = checkQuantity(spec, typed);
      ok(res.correct, `kit accepts ${it.id}: "${typed}" → ${res.code}`);
      for (const t of it.traps) { const rr = checkQuantity(spec, `${t.value * factor} ${unit.replace('*', '·')}`); ok(rr.code === t.code, `kit trap ${it.id} ${t.code} → ${rr.code}`); }
      if (KINDS[it.unit] === 'torque') ok(checkQuantity(spec, `${r3(a * factor)} J`).code === 'wrong-unit', 'J wrong for torque ' + it.id);
    }
  }
  if (it.type === 'choice') {
    const opts = [it.right, ...it.wrongs];
    ok(opts.length === 4 && new Set(opts).size === 4, 'choice four distinct ' + it.id);
    if (it.check) ok(it.check(), 'choice physics ' + it.id);
  }
}
// specific choice physics
ok(R.frontLoad(M, 0, BASE) === 0, 'bl-unload: zero at b = 0');
ok(R.rotationalKE(I_IN, 2 * Math.PI * f_in) > R.rotationalKE(I_WIDE, 2 * Math.PI), 'in-ke-why: KE rises');
ok(I_WIDE > I_IN, 'in-wide');
ok(0.75 / TUCK > 0.75, 'in-flip faster');
// skills coverage
const practised = new Set(ITEMS.map(i => i.skill));
for (const s of ALLSKILLS) ok(practised.has(s), 'skill practised ' + s);
ok(ALLSKILLS.length === 19, '19 skills');
// worked examples don't equal guided answers (same kind)
for (const it of ITEMS.filter(i => i.ans !== undefined && !i.id.startsWith('kc-'))) for (const w of WEvals) ok(!clash(w.v, w.u, it.ans, it.unit), `worked example value ${w.v} ≠ ${it.id} ${it.ans}`);

// ------------------------------------------------------------ Practice sheets
const range = (a, b, s) => { const out = []; for (let x = a; x <= b + 1e-9; x += s) out.push(Math.round(x * 1000) / 1000); return out; };
const PRACTICE = {
  'p-sc-rate': { lesson: 1, skill: 'angular-speed', unit: 'rad/s', space: [], make() { for (const d of range(360, 1440, 180)) for (const t of range(1.2, 2.6, 0.2)) this.space.push({ d, t, ans: spinRate(d, t), traps: [T(degToRev(d) / t, 'rev-for-rad'), T(d / t, 'deg-for-rad')] }); } },
  'p-pp-torque': { lesson: 2, skill: 'torque', unit: 'N*m', space: [], make() { for (const F of range(100, 250, 50)) for (const r of range(1.0, 1.3, 0.1)) for (const th of [30, 60, 90, 120]) { const tr = [T(r * F * Math.abs(Math.cos(degToRad(th))), 'cos-for-sin')]; if (th !== 90) tr.push(T(r * F, 'ignored-angle')); this.space.push({ F, r, th, ans: R.torque(r, F, th), traps: tr }); } } },
  'p-ld-motor': { lesson: 3, skill: 'drivetrain', unit: 'rpm', space: [], make() { for (const n of [50, 60, 75, 90]) for (const v of range(4.0, 6.0, 0.5)) this.space.push({ n, v, ans: R.radPerSToRpm(v / RBW) * n, traps: [T(R.radPerSToRpm(v / RBW) / n, 'ratio-upside-down'), T(v / RBW * n, 'rad-for-rev')] }); } },
  'p-bl-front': { lesson: 4, skill: 'weight-distribution', unit: 'N', space: [], make() { for (const m of range(60, 90, 10)) for (const b of range(0.6, 0.8, 0.05)) for (const L of range(1.4, 1.6, 0.1)) if (Math.abs(2 * b - L) > 1e-9) this.space.push({ m, b, L, ans: R.frontLoad(m, b, L), traps: [T(R.rearLoad(m, b, L), 'swapped-ends'), T(m * b / L, 'mass-for-weight')] }); } },
  'p-in-pull': { lesson: 5, skill: 'angular-momentum', unit: 'rev/s', space: [], make() { for (const I0 of range(3.0, 4.0, 0.25)) for (const I1 of range(1.8, 2.6, 0.2)) for (const f of range(0.8, 1.2, 0.2)) this.space.push({ I0, I1, f, ans: R.tuckRate(f, I0, I1), traps: [T(f * I1 / I0, 'inverse-flipped'), T(f, 'same-value')] }); } }
};
for (const [id, p] of Object.entries(PRACTICE)) {
  p.make();
  ok(p.space.length >= 10, 'practice count ' + id);
  for (const s of p.space) {
    ok(isFinite(s.ans) && s.ans > 0 && inWin(r3(s.ans), s.ans), 'practice value ' + id);
    for (const t of s.traps) ok(!inWin(t.value, s.ans) && Math.abs(t.value - s.ans) > windowOf(s.ans), `practice trap ${id} ${t.code} ${JSON.stringify(s)}`);
  }
}

// ------------------------------------------------------------ Final certification (A9): 15 items × rounds A–D
const RATIOS = [50, 60, 75, 90];
const minRatio = (tauK, tm) => RATIOS.find(n => tm * n * EFF >= tauK * 1000);
const FINAL = [
  { id: 'f-sc-rate', lesson: 1, skill: 'angular-speed', unit: 'rad/s', f: ([d, t]) => spinRate(d, t), traps: ([d, t]) => [T(degToRev(d) / t, 'rev-for-rad'), T(d / t, 'deg-for-rad')], rounds: [[720, 1.8], [1440, 2.4], [900, 1.8], [1800, 2.6]], fmt: ([d, t]) => `${d}° in ${t.toFixed(1)} s` },
  { id: 'f-sc-omega', lesson: 1, skill: 'linear-angular', unit: 'rad/s', f: ([D, v]) => v / (D / 2), traps: ([D, v]) => [T(v / D, 'diameter-for-radius'), T(v * D / 2, 'multiplied')], rounds: [[4.4, 5.5], [5.0, 6.0], [4.8, 5.4], [5.2, 4.5]], fmt: ([D, v]) => `${D.toFixed(1)} m across, ${v.toFixed(1)} m/s` },
  { id: 'f-sc-alpha', lesson: 1, skill: 'angular-acceleration', unit: 'rad/s^2', f: ([w, t]) => w / t, traps: ([w, t]) => [T(w * t, 'multiplied'), T(t / w, 'inverted-rate')], rounds: [[2.4, 8.0], [2.5, 10], [1.8, 12], [2.25, 5.0]], fmt: ([w, t]) => `0 → ${w} rad/s in ${t} s` },
  { id: 'f-pp-torque', lesson: 2, skill: 'torque', unit: 'N*m', f: ([F, r]) => R.torque(r, F), traps: ([F, r]) => [T(F / r, 'divided'), T(F * r * 100, 'cm-not-m')], rounds: [[160, 1.10], [140, 1.25], [180, 1.15], [125, 1.20]], fmt: ([F, r]) => `${F} N, ${r.toFixed(2)} m` },
  { id: 'f-pp-angle', lesson: 2, skill: 'crank-torque', unit: 'N*m', f: ([F, r, th]) => R.torque(r, F, th), traps: ([F, r, th]) => [T(F * r, 'ignored-angle'), T(F * r * Math.abs(Math.cos(degToRad(th))), 'cos-for-sin')], rounds: [[150, 1.20, 40], [120, 1.10, 60], [160, 1.25, 25], [140, 1.00, 50]], fmt: ([F, r, th]) => `${F} N, ${r.toFixed(2)} m, ${th}°` },
  { id: 'f-pp-ma', lesson: 2, skill: 'mechanical-advantage', unit: 'N', f: ([a, b, F]) => F * a / b, traps: ([a, b, F]) => [T(F * b / a, 'ratio-upside-down'), T(F, 'same-value')], rounds: [[1.0, 0.20, 150], [1.2, 0.30, 200], [0.90, 0.15, 120], [1.5, 0.25, 180]], fmt: ([a, b, F]) => `arms ${a.toFixed(2)} m and ${b.toFixed(2)} m, push ${F} N` },
  { id: 'f-ld-rpm', lesson: 3, skill: 'drivetrain', unit: 'rpm', f: ([v, n]) => R.radPerSToRpm(v / RBW) * n, traps: ([v, n]) => [T(R.radPerSToRpm(v / RBW) / n, 'ratio-upside-down'), T(v / RBW * n, 'rad-for-rev')], rounds: [[5.5, 60], [4.0, 60], [5.5, 50], [3.5, 90]], fmt: ([v, n]) => `${v.toFixed(1)} m/s, ${n} : 1` },
  { id: 'f-ld-torque', lesson: 3, skill: 'wheel-torque', unit: 'kN*m', f: ([P, v, r]) => P / v * r, traps: ([P, v, r]) => [T(P / v / r, 'divided'), T(P / v * 2 * r, 'diameter-for-radius')], rounds: [[250, 5.0, 2.5], [360, 4.5, 2.2], [200, 4.0, 2.4], [420, 6.0, 2.5]], fmt: ([P, v, r]) => `${P} kW at ${v.toFixed(1)} m/s, r ${r} m` },
  { id: 'f-ld-choice', lesson: 3, skill: 'gear-choice', unit: 'choice', f: ([tk, tm]) => minRatio(tk, tm), traps: () => [], rounds: [[150, 3000], [120, 2000], [180, 2200], [110, 2400]], fmt: ([tk, tm]) => `${tk} kN·m, motor up to ${tm} N·m` },
  { id: 'f-bl-front', lesson: 4, skill: 'weight-distribution', unit: 'N', f: ([m, b, L]) => R.frontLoad(m, b, L), traps: ([m, b, L]) => [T(R.rearLoad(m, b, L), 'swapped-ends'), T(m * b / L, 'mass-for-weight')], rounds: [[70, 0.65, 1.50], [85, 0.70, 1.60], [65, 0.60, 1.40], [90, 0.65, 1.55]], fmt: ([m, b, L]) => `${m} kg, ${b.toFixed(2)} m, ${L.toFixed(2)} m` },
  { id: 'f-bl-drive', lesson: 4, skill: 'equilibrium-conditions', unit: 'kN*m', f: ([a, b, r]) => pulleyTorque(a, b, r), traps: ([a, b, r]) => [T((a + b) * r, 'added-tensions'), T((a - b) / r, 'divided')], rounds: [[170, 115, 2.5], [150, 90, 2.2], [200, 140, 2.4], [140, 105, 2.5]], fmt: ([a, b, r]) => `${a} and ${b} kN, r ${r} m` },
  { id: 'f-bl-po', lesson: 4, skill: 'pitch-over', unit: null, f: ([l, h, th]) => R.pitchOverLimit(l, h, gradeOf(th)), traps: ([l, h, th]) => [T(l / h, 'ignored-slope'), T(l / h * Math.cos(degToRad(th)) + Math.sin(degToRad(th)), 'slope-added')], rounds: [[0.75, 0.95, 15], [0.85, 1.00, 10], [0.70, 0.90, 25], [0.80, 1.00, 20]], fmt: ([l, h, th]) => `ℓ ${l.toFixed(2)}, H ${h.toFixed(2)}, ${th}°` },
  { id: 'f-in-par', lesson: 5, skill: 'moment-of-inertia', unit: 'kg*m^2', f: ([m, L, d]) => parallelAxis(rodInertia(m, L), m, d), traps: ([m, L, d]) => [T(rodInertia(m, L), 'forgot-offset'), T(rodInertia(m, L) + m * d, 'offset-not-squared')], rounds: [[1.8, 1.60, 0.15], [2.4, 1.75, 0.12], [2.0, 1.85, 0.18], [1.6, 1.70, 0.20]], fmt: ([m, L, d]) => `${m} kg, ${L.toFixed(2)} m, ${d.toFixed(2)} m` },
  { id: 'f-in-ke', lesson: 5, skill: 'rotational-energy', unit: 'J', f: ([I, f]) => R.rotationalKE(I, 2 * Math.PI * f), traps: ([I, f]) => [T(0.5 * I * f * f, 'rev-for-rad'), T(I * (2 * Math.PI * f) ** 2, 'forgot-half')], rounds: [[3.0, 1.2], [2.5, 1.5], [4.0, 0.8], [2.0, 2.0]], fmt: ([I, f]) => `${I} kg·m², ${f} rev/s` },
  { id: 'f-in-pull', lesson: 5, skill: 'angular-momentum', unit: 'rev/s', f: ([f, a, b]) => R.tuckRate(f, a, b), traps: ([f, a, b]) => [T(f * b / a, 'inverse-flipped'), T(f, 'same-value')], rounds: [[1.0, 3.6, 2.4], [0.9, 4.0, 2.5], [1.2, 3.2, 2.0], [0.8, 3.5, 2.0]], fmt: ([f, a, b]) => `${f} rev/s, ${a} → ${b} kg·m²` }
];
const PROMPTS = {
  'f-sc-rate': ([d, t]) => `A spin of ${d}° fills an airtime of ${t} s. Average angular velocity, in rad/s?`,
  'f-sc-omega': ([D, v]) => `A bullwheel ${D} m across drives a rope at ${v} m/s. Its angular velocity?`,
  'f-sc-alpha': ([w, t]) => `A bullwheel goes from rest to ${w} rad/s in ${t} s. Its angular acceleration?`,
  'f-pp-torque': ([F, r]) => `A push of ${F} N at right angles, ${r} m from the pivot. Torque?`,
  'f-pp-angle': ([F, r, th]) => `A push of ${F} N at ${th}° to a ${r} m pole, about its tip. Torque?`,
  'f-pp-ma': ([a, b, F]) => `A pry bar with a ${a} m effort arm and a ${b} m load arm; the push is ${F} N. Force on the load?`,
  'f-ld-rpm': ([v, n]) => `A rope at ${v} m/s on a bullwheel of radius 2.5 m, through a ${n} : 1 gearbox. The motor's rpm?`,
  'f-ld-torque': ([P, v, r]) => `A drive delivers ${P} kW to a rope at ${v} m/s on a bullwheel of radius ${r} m. Torque at the bullwheel?`,
  'f-ld-choice': ([tk, tm]) => `The bullwheel needs ${tk} kN·m. The motor gives at most ${tm} N·m, through a 95% gearbox. The smallest ratio that works: 50, 60, 75 or 90 : 1?`,
  'f-bl-front': ([m, b, L]) => `A model skier of ${m} kg; contacts ${L} m apart; center of mass ${b} m ahead of the tail contact. Front load?`,
  'f-bl-drive': ([a, b, r]) => `Tight side ${a} kN, slack side ${b} kN, bullwheel radius ${r} m, steady speed. Drive torque?`,
  'f-bl-po': ([l, h, th]) => `ℓ = ${l} m, H = ${h} m, facing down a ${th}° slope. Tip-forward limit, in g?`,
  'f-in-par': ([m, L, d]) => `A model ski of ${m} kg and ${L} m, its middle ${d} m from the spin axis. I about the axis?`,
  'f-in-ke': ([I, f]) => `I = ${I} kg·m², spinning ${f} rev/s. Rotational kinetic energy?`,
  'f-in-pull': ([f, a, b]) => `Spinning ${f} rev/s at ${a} kg·m², the skier pulls in to ${b} kg·m². New spin rate?`
};
const ROUNDS = ['A', 'B', 'C', 'D'];
for (const f of FINAL) for (const p of f.rounds) ok(!/\b[Aa]n? (8\d{0,2}|11|18|18\d\d)(?![\d.])/.test(PROMPTS[f.id](p)) || /\b[Aa]n (8\d{0,2}|11|18|18\d\d)(?![\d.])/.test(PROMPTS[f.id](p)), 'final an rule ' + f.id);
ok(FINAL.length === 15, '15 final items');
for (let L = 1; L <= 5; L++) ok(FINAL.filter(f => f.lesson === L).length === 3, '3 per lesson ' + L);
ok(new Set(FINAL.map(f => f.skill)).size === 15, '15 distinct final skills');
const choiceAns = new Set();
const roundVals = ROUNDS.map(() => []);

for (const f of FINAL) {
  f.answers = f.rounds.map(p => f.f(p));
  f.answers.forEach((a, i) => {
    if (f.unit === 'choice') { ok(RATIOS.includes(a), 'choice ratio exists ' + f.id); return; }
    ok(isFinite(a) && a > 0 && inWin(r3(a), a), `final value ${f.id} ${ROUNDS[i]}`);
    for (const t of f.traps(f.rounds[i])) ok(!inWin(t.value, a), `final trap ${f.id} ${ROUNDS[i]} ${t.code}`);
    // not a worked-example value
    for (const w of WEvals) ok(!clash(w.v, w.u, a, f.unit), `final ${f.id} ${ROUNDS[i]} isn't worked example ${w.v}`);
    // not in the window of a same-kind answer from its own lesson
    for (const it of ITEMS.filter(x => x.lesson === f.lesson && x.ans !== undefined)) ok(!clash(a, f.unit, it.ans, it.unit), `final ${f.id} ${ROUNDS[i]} (${a}) vs ${it.id} (${it.ans})`);
    roundVals[i].push({ id: f.id, u: f.unit, a });
  });
  if (f.unit === 'choice') { ok(new Set(f.answers).size === 4, 'f-ld-choice differs every round'); f.answers.forEach((a, i) => { const [tk, tm] = f.rounds[i]; const need = tk * 1000 / (tm * EFF); ok(a >= need && RATIOS.filter(n => n < a).every(n => n < need), 'f-ld-choice minimal ' + ROUNDS[i]); }); }
}
for (const [i, vals] of roundVals.entries()) for (let a = 0; a < vals.length; a++) for (let b = a + 1; b < vals.length; b++) ok(!clash(vals[a].a, vals[a].u, vals[b].a, vals[b].u), `round ${ROUNDS[i]} ${vals[a].id} vs ${vals[b].id}`);

// ------------------------------------------------------------ Drive Sheet (Lesson 3 graded cells)
const DRIVES = [50, 60, 75, 90, 1];
const sheet = (v, P) => DRIVES.map(n => ({ n, rpm: R.radPerSToRpm(v / RBW) * n, torque: gearboxIn(P / v * RBW, n, n === 1 ? 1 : EFF) }));
const parkChair = sheet(V, LOAD);
ok(Math.round(parkChair[2].rpm) === 1432 && Math.round(parkChair[2].torque) === 2105, 'the Park Chair through 75 : 1 = model');
ok(Math.abs(parkChair[4].torque - tauBW) < 1e-9 && Math.abs(parkChair[4].rpm - rpmBW) < 1e-9, 'direct row = bullwheel');
const base = sheet(4.5, 250e3);   // the Drive Sheet's first sheet: a quieter morning (model), not the guided items' numbers
const guidedKeys = ITEMS.filter(i => i.lesson === 3 && i.ans !== undefined);
for (const row of base) for (const it of guidedKeys) { ok(!clash(row.rpm, 'rpm', it.ans, it.unit), `first sheet rpm ${row.n} vs ${it.id}`); ok(!clash(row.torque, 'N*m', it.ans, it.unit), `first sheet torque ${row.n} vs ${it.id}`); }
let sheets = 0;
for (const v of range(4.0, 6.0, 0.5)) for (const P of range(200e3, 400e3, 50e3)) { if (v === 5 && P === 300e3) continue; sheets++; for (const row of sheet(v, P)) { ok(inWin(r3(row.rpm), row.rpm) && inWin(r3(row.torque), row.torque), 'drive cell rounding'); ok(row.rpm > 0 && row.torque > 0, 'drive cell positive');
    if (row.n > 1) { const bw = R.radPerSToRpm(v / RBW), tb = P / v * RBW;
      for (const t of [bw / row.n, v / RBW * row.n]) ok(!inWin(t, row.rpm), 'drive rpm trap');
      for (const t of [tb / row.n, tb / row.n * EFF]) ok(!inWin(t, row.torque), 'drive torque trap'); } } }
ok(sheets === 24, '24 drive sheets');

// ------------------------------------------------------------ Output
console.log(`Checks: ${pass} passed, ${fail} failed.`);
if (fail) { for (const f of fails.slice(0, 60)) console.log('  FAIL ' + f); }

if (TABLES) {
  const U = u => SHOWU[u] || u;
  const fmtA = (a, u) => u ? quantityText(a, u === 'kN*m' ? 'N·m' : u === 'kW' ? 'kW' : u.replace('*', '·')).replace(/ N·m$/, u === 'kN*m' ? ' kN·m' : ' N·m') : String(r3(a));
  console.log('\n# MODEL');
  console.log({ WEIGHT, omegaBW, rpmBW, pull, tauBW, motorRpm, motorW, motorT, motorP, ski1, skis, I_WIDE, I_IN, L_SPIN, f_in, I_TUCK, flipTuck, front: R.frontLoad(M, B, BASE), tail: R.rearLoad(M, B, BASE), po0: ELL / H, po20: R.pitchOverLimit(ELL, H, gradeOf(20)), po30: R.pitchOverLimit(ELL, H, gradeOf(30)), keWide: R.rotationalKE(I_WIDE, 2 * Math.PI), keIn: R.rotationalKE(I_IN, 2 * Math.PI * f_in), noski: I_WIDE / BODY_IN, flipKE0: R.rotationalKE(F_LAYOUT, 2 * Math.PI * 0.75), flipKE1: R.rotationalKE(I_TUCK, 2 * Math.PI * flipTuck) });
  console.log('\n# WORKED EXAMPLES'); console.log(JSON.stringify(WE, (k, v) => typeof v === 'number' ? Number(v.toPrecision(4)) : v, 1));
  for (let L = 1; L <= 5; L++) {
    console.log(`\n# BANK L${L}`);
    console.log('| ID | Skill | Level | Type | Prompt | Answer | Hints 1 → 3 | Solution | Traps (value → code → feedback) |');
    console.log('|---|---|---|---|---|---|---|---|---|');
    for (const it of ITEMS.filter(i => i.lesson === L)) {
      let ans = '', traps = '';
      if (it.type === 'choice') { ans = it.right; traps = it.wrongs.join(' / ') + ` → \`${it.code}\``; }
      else if (it.type === 'written') { ans = '— (model answer: ' + it.rubric + ')'; }
      else { const fa = (x, count) => count && Number.isInteger(x) ? String(x) : Math.abs(x) >= 1000 ? String(Math.round(x)) : x.toPrecision(3); ans = it.type === 'number' ? fa(it.ans, true) : `${fa(it.ans)} ${U(it.unit)}`; traps = it.traps.map(t => `${r3(t.value)} → \`${t.code}\`` + (t.fb ? ` → "${t.fb}"` : '')).join(' · '); }
      const hints = it.hints && it.hints.length ? it.hints.map((h, i) => `${i + 1}. ${h}`).join(' ') : '';
      console.log(`| \`${it.id}\` | ${it.skill} | ${it.level} | ${it.type} | ${it.prompt} | ${ans} | ${it.type === 'written' ? '—' : hints} | ${it.type === 'written' ? 'A model answer is shown after submitting.' : (it.sol || '')} | ${it.type === 'written' ? '—' : traps} |`);
    }
  }
  console.log('\n# PRACTICE');
  for (const [id, p] of Object.entries(PRACTICE)) console.log(id, p.space.length, 'min', r3(Math.min(...p.space.map(s => s.ans))), 'max', r3(Math.max(...p.space.map(s => s.ans))));
  console.log('\n# FINAL ROUNDS');
  for (const f of FINAL) console.log(`${f.id}: ${PROMPTS[f.id](f.rounds[0])}`);
  console.log('| Item | A | B | C | D |'); console.log('|---|---|---|---|---|');
  for (const f of FINAL) console.log(`| \`${f.id}\` | ` + f.rounds.map((p, i) => `${f.fmt(p)} → ${f.unit === 'choice' ? f.answers[i] + ' : 1' : r3(f.answers[i])}`).join(' | ') + ' |');
  console.log('\n# DRIVE SHEET first sheet (4.5 m/s, 250 kW)'); for (const r of base) console.log(r.n, r3(r.rpm), r3(r.torque));
  console.log('# Park Chair (5.0 m/s, 300 kW)'); for (const r of parkChair) console.log(r.n, r3(r.rpm), r3(r.torque));
}
process.exit(fail ? 1 : 0);
```

### A10.2 The script's output (abridged: the checks, the model and the rounds)

```
Checks: 6674 passed, 0 failed.

# MODEL
{
  WEIGHT: 735,
  omegaBW: 2,
  rpmBW: 19.098593171027442,
  pull: 60000,
  tauBW: 150000,
  motorRpm: 1432.3944878270581,
  motorW: 150,
  motorT: 2105.2631578947367,
  motorP: 315789.4736842105,
  ski1: 0.5266666666666666,
  skis: 1.0533333333333332,
  I_WIDE: 3.853333333333333,
  I_IN: 2.253333333333333,
  L_SPIN: 24.211207383665336,
  f_in: 1.7100591715976332,
  I_TUCK: 5.5200000000000005,
  flipTuck: 1.6304347826086956,
  front: 343,
  tail: 392,
  po0: 0.8510638297872342,
  po20: 0.45771825734318966,
  po30: 0.23704289683782037,
  keWide: 76.06175125106198,
  keIn: 130.07009533465632,
  noski: 3.211111111111111,
  flipKE0: 133.23965941470632,
  flipKE1: 289.65143351023113
}

# WORKED EXAMPLES
{
 "L1": {
  "deg720rev": 2,
  "rad": 12.57,
  "rev": 1.25,
  "radps": 7.854,
  "rpm": 75,
  "bw": 1.818,
  "bwrpm": 17.36
 },
 "L2": {
  "t90": 132,
  "t45": 93.34,
  "ma": 4,
  "out": 400
 },
 "L3": {
  "w": 1.818,
  "rpm": 17.36,
  "motor": 1389,
  "pull": 50000,
  "tau": 110000,
  "mt": 1447
 },
 "L4": {
  "tau": 110,
  "frame": 250,
  "front": 252,
  "po": 0.8
 },
 "L5": {
  "rod": 0.594,
  "par": 0.682,
  "L": 22.62,
  "f": 1.8
 }
}

# PRACTICE
p-sc-rate 56 min 2.42 max 20.9
p-pp-torque 64 min 50 max 325
p-ld-motor 20 min 764 max 2060
p-bl-front 48 min 221 max 504
p-in-pull 75 min 0.923 max 2.67

# FINAL ROUNDS
f-sc-rate: A spin of 720° fills an airtime of 1.8 s. Average angular velocity, in rad/s?
f-sc-omega: A bullwheel 4.4 m across drives a rope at 5.5 m/s. Its angular velocity?
f-sc-alpha: A bullwheel goes from rest to 2.4 rad/s in 8 s. Its angular acceleration?
f-pp-torque: A push of 160 N at right angles, 1.1 m from the pivot. Torque?
f-pp-angle: A push of 150 N at 40° to a 1.2 m pole, about its tip. Torque?
f-pp-ma: A pry bar with a 1 m effort arm and a 0.2 m load arm; the push is 150 N. Force on the load?
f-ld-rpm: A rope at 5.5 m/s on a bullwheel of radius 2.5 m, through a 60 : 1 gearbox. The motor's rpm?
f-ld-torque: A drive delivers 250 kW to a rope at 5 m/s on a bullwheel of radius 2.5 m. Torque at the bullwheel?
f-ld-choice: The bullwheel needs 150 kN·m. The motor gives at most 3000 N·m, through a 95% gearbox. The smallest ratio that works: 50, 60, 75 or 90 : 1?
f-bl-front: A model skier of 70 kg; contacts 1.5 m apart; center of mass 0.65 m ahead of the tail contact. Front load?
f-bl-drive: Tight side 170 kN, slack side 115 kN, bullwheel radius 2.5 m, steady speed. Drive torque?
f-bl-po: ℓ = 0.75 m, H = 0.95 m, facing down a 15° slope. Tip-forward limit, in g?
f-in-par: A model ski of 1.8 kg and 1.6 m, its middle 0.15 m from the spin axis. I about the axis?
f-in-ke: I = 3 kg·m², spinning 1.2 rev/s. Rotational kinetic energy?
f-in-pull: Spinning 1 rev/s at 3.6 kg·m², the skier pulls in to 2.4 kg·m². New spin rate?
| Item | A | B | C | D |
|---|---|---|---|---|
| `f-sc-rate` | 720° in 1.8 s → 6.98 | 1440° in 2.4 s → 10.5 | 900° in 1.8 s → 8.73 | 1800° in 2.6 s → 12.1 |
| `f-sc-omega` | 4.4 m across, 5.5 m/s → 2.5 | 5.0 m across, 6.0 m/s → 2.4 | 4.8 m across, 5.4 m/s → 2.25 | 5.2 m across, 4.5 m/s → 1.73 |
| `f-sc-alpha` | 0 → 2.4 rad/s in 8 s → 0.3 | 0 → 2.5 rad/s in 10 s → 0.25 | 0 → 1.8 rad/s in 12 s → 0.15 | 0 → 2.25 rad/s in 5 s → 0.45 |
| `f-pp-torque` | 160 N, 1.10 m → 176 | 140 N, 1.25 m → 175 | 180 N, 1.15 m → 207 | 125 N, 1.20 m → 150 |
| `f-pp-angle` | 150 N, 1.20 m, 40° → 116 | 120 N, 1.10 m, 60° → 114 | 160 N, 1.25 m, 25° → 84.5 | 140 N, 1.00 m, 50° → 107 |
| `f-pp-ma` | arms 1.00 m and 0.20 m, push 150 N → 750 | arms 1.20 m and 0.30 m, push 200 N → 800 | arms 0.90 m and 0.15 m, push 120 N → 720 | arms 1.50 m and 0.25 m, push 180 N → 1080 |
| `f-ld-rpm` | 5.5 m/s, 60 : 1 → 1260 | 4.0 m/s, 60 : 1 → 917 | 5.5 m/s, 50 : 1 → 1050 | 3.5 m/s, 90 : 1 → 1200 |
| `f-ld-torque` | 250 kW at 5.0 m/s, r 2.5 m → 125 | 360 kW at 4.5 m/s, r 2.2 m → 176 | 200 kW at 4.0 m/s, r 2.4 m → 120 | 420 kW at 6.0 m/s, r 2.5 m → 175 |
| `f-ld-choice` | 150 kN·m, motor up to 3000 N·m → 60 : 1 | 120 kN·m, motor up to 2000 N·m → 75 : 1 | 180 kN·m, motor up to 2200 N·m → 90 : 1 | 110 kN·m, motor up to 2400 N·m → 50 : 1 |
| `f-bl-front` | 70 kg, 0.65 m, 1.50 m → 297 | 85 kg, 0.70 m, 1.60 m → 364 | 65 kg, 0.60 m, 1.40 m → 273 | 90 kg, 0.65 m, 1.55 m → 370 |
| `f-bl-drive` | 170 and 115 kN, r 2.5 m → 138 | 150 and 90 kN, r 2.2 m → 132 | 200 and 140 kN, r 2.4 m → 144 | 140 and 105 kN, r 2.5 m → 87.5 |
| `f-bl-po` | ℓ 0.75, H 0.95, 15° → 0.504 | ℓ 0.85, H 1.00, 10° → 0.663 | ℓ 0.70, H 0.90, 25° → 0.282 | ℓ 0.80, H 1.00, 20° → 0.41 |
| `f-in-par` | 1.8 kg, 1.60 m, 0.15 m → 0.425 | 2.4 kg, 1.75 m, 0.12 m → 0.647 | 2 kg, 1.85 m, 0.18 m → 0.635 | 1.6 kg, 1.70 m, 0.20 m → 0.449 |
| `f-in-ke` | 3 kg·m², 1.2 rev/s → 85.3 | 2.5 kg·m², 1.5 rev/s → 111 | 4 kg·m², 0.8 rev/s → 50.5 | 2 kg·m², 2 rev/s → 158 |
| `f-in-pull` | 1 rev/s, 3.6 → 2.4 kg·m² → 1.5 | 0.9 rev/s, 4 → 2.5 kg·m² → 1.44 | 1.2 rev/s, 3.2 → 2 kg·m² → 1.92 | 0.8 rev/s, 3.5 → 2 kg·m² → 1.4 |

# DRIVE SHEET first sheet (4.5 m/s, 250 kW)
50 859 2920
60 1030 2440
75 1290 1950
90 1550 1620
1 17.2 139000
# Park Chair (5.0 m/s, 300 kW)
50 955 3160
60 1150 2630
75 1430 2110
90 1720 1750
1 19.1 150000
```

## A11. Sources

The brief's verified facts used here (all accessed 2026-12-16):

| # | Used for | Source |
|---|---|---|
| F1 | aerials jump names and flips (L5 `in-flip`) | FIS, *Aerial Jump Code and Degree of Difficulty Chart* (23.06.2023): https://assets.fis-ski.com/f/252177/12a2c25de0/aerial-jump-code-and-degree-of-difficulty-chart_062023.pdf |
| F2–F4 | aerials context (kickers, venue, scoring): context only, no item | FIS, "Aerials 101" (17 Feb 2026): https://www.fis-ski.com/freestyle/news/moguls-aerials-2025-26/aerials-101-understanding-aerials-and-aerials-mixed-team |
| F5 | equipment limits twisting (L5) | Yeadon 2013, *J Biomech* 46(5):1008–1013, PMID 23235111 (abstract): https://pubmed.ncbi.nlm.nih.gov/23235111/ |
| F6, F7 | tuck vs layout moment of inertia, H ≈ Iyyω (L5) | Mikl 2014, ISBS: https://ojs.ub.uni-konstanz.de/cpa/article/view/6056 |
| F8–F10 | snowboard spins: tricks, flight times, takeoff moment of inertia (L1, L5) | Jiang et al. 2025, *Applied Sciences* 15(12):6618: https://www.mdpi.com/2076-3417/15/12/6618 |
| F11 | freeskiers' airtime and 180s (L1) | Löfquist & Björklund 2020, *Int J Exerc Sci* 13(1): https://pmc.ncbi.nlm.nih.gov/articles/PMC7745909 |
| F13, F14 | geared drive (gearbox, 95%, bullwheel sizes, 440 kN·m) and gearless drive (L1, L3) | a ropeway maker's drive page: https://www.leitner.com/en/products/ropeway-components/directdrive/ (no maker named in the lab) |
| F15 | gearless torque range 144–630 kN·m (L3) | a second maker's data sheet: https://www.poma.net/wp-content/uploads/2023/04/DIRECTDRIVE-EN.pdf (no maker named) |
| F16 | detachable chairlifts up to 6 m/s (L1, context) | https://bartholet.swiss/en/ropeway-systems/detachable-chairlifts/ (no maker named) |
| F17 | a 5 m/s chairlift (L1) | a resort's lift page: https://www.plose.org/en/lift/sessellift-rossalmpfannspitze/ (no resort named) |
| Careers | lift technician; mechanical engineer; coach (A4) | Lutsen Mountains job listing (https://www.lutsen.com/employment/lift-technician-1); O*NET [17-2141.00](https://www.onetonline.org/link/summary/17-2141.00) and [27-2022.00](https://www.onetonline.org/link/summary/27-2022.00) |

F12 (the 1972 alpine ski moments of inertia, as cited in a 1983 paper) isn't used: its axis isn't stated, so it can't be compared with the model ski about its middle.

**Standards:** AP Physics 1 course page (https://apcentral.collegeboard.org/courses/ap-physics-1/course); NGSS [HS-PS3-1](https://www.nextgenscience.org/pe/hs-ps3-1-energy) (which quotes HSN.Q.A.1); CCSS [HSA-CED](https://www.thecorestandards.org/Math/Content/HSA/CED/). As recorded by the Assist Mode spec (read 2026-12-12); not re-read for this spec.

**Reference text for the lab's `REFS`:** OpenStax *College Physics 2e*, chapters 9 (Statics and Torque) and 10 (Rotational Motion and Angular Momentum), the same sections Assist Mode lists in `curriculum/standards/index.md` (9.2, 9.5, 10.4, 10.5), plus §10.3 for the moment of inertia of a rod, which the implementer records.

---

# PART B: IMPLEMENTATION REQUIREMENTS

## B1. Placement

- **Lab:** id `spin-theory`, route `learning-lab/spin-theory/`, on the kit's mission shell (`mountMissions`). Root class `.spt`. Ski styling (`body.lab--ski`, as Soft Landings).
- **Sport:** `sport: 'ski'` in `activities.mjs`. It's listed first on the five Ski Physics Unit 7 topic pages (`ski/classes/physics/…`), under "Also in Skiing" on the MTB ones, and becomes the Unit 7 card on the Ski Physics course page.
- **Home topic:** `phys1.rotational-dynamics` (where the Lift Room lives, as Assist Mode's home is).
- **Each topic → its lesson route:**

| Topic | Route |
|---|---|
| `phys1.rotational-kinematics` | `learning-lab/spin-theory/#spin` |
| `phys1.torque-and-levers` | `#torque` |
| `phys1.rotational-dynamics` | `#drive` |
| `phys1.static-equilibrium` | `#balance` |
| `phys1.rotational-inertia` | `#inertia` |

- **Back link:** `main.js` accepts `?from=ski/classes/…` (check-site tests it).
- **Topic hooks:** unchanged (the course map's Ski hooks already fit).
- **Nothing else changes:** no other lab. Assist Mode stays MTB's Unit 7 lab. The planned Ski Lab tool "Kicker Air Time" isn't built here (open question 9).

## B2. Reuse

- **The kit, as it is:** the mission shell (`missions.js`), `ask.js` question types (quantity, number, choice, written), hints, practice sheets, the final, the artifact and the report; `rotation.js` for every spin rate, torque, lever, power, load, tipping limit, energy and angular momentum; `kinematics.js` (`G`); `quantity.js` (torque, angular acceleration, moment of inertia, angular momentum, frequency, angular velocity, power, force); `controls.js`; `dom.js` (`el()`, `svg()`); the floating calculator; Lock In; Fresh start; the video spaces (B10).
- **Kit change 1, `rotation.js`, new pure functions** (named for the physics, never a lab; header comment and `scripts/test-rotation.mjs` updated):
  - `degToRev(deg)` = deg ÷ 360 and `degToRad(deg)` = deg × π ÷ 180
  - `spinRate(deg, t)` = degToRad(deg) ÷ t, the average angular velocity in rad/s of a rotation of `deg` degrees in `t` seconds
  - `rodInertia(m, L)` = mL² ÷ 12, a uniform rod about its middle
  - `parallelAxis(Icm, m, d)` = Icm + md², the parallel-axis term
  - `pulleyTorque(tTight, tSlack, r)` = (tTight − tSlack) × r, the drive torque that balances a pulley or bullwheel at steady speed (Στ = 0)
  - `pulleyPull(P, v)` = P ÷ v, the tension difference that carries power P at rope speed v
  - `gearboxIn(outT, ratio, eff = 1)` = outT ÷ (ratio × eff), the input torque a gearbox needs for an output torque
  - Optional: `pitchOverLimit` accepting an angle as well as a grade (e.g. `pitchOverLimitDeg(l, H, deg)`), or the lab converts with 100 tan θ as A10 does.
  - Each is the formula in A10.1's SCRATCH block; the lab's tests compare the two.
- **Kit change 2, `quantity.js`:** **kN·m** as a torque unit: "kN·m", "kN m", "kNm" (canonical `kn*m`, `kn m`, `knm`), filed with N·m (factor 1000, energy kind, joined to `TORQUE_UNITS`), shown as "kN·m". So "150 kN·m" and "150000 N·m" are the same torque, and "150 kJ" is `wrong-unit` for a torque key. The implementer checks that no new spelling collides with an existing one ("knm" vs "nm", "kn" alone stays a force) and adds tests to `test-quantity.mjs`. Existing kinds, units and tests don't change.
- **Lab-only logic (`logic/`):** the test skier's, the spin's, the ski's and the Park Chair's numbers (A5), the Drive Sheet generator, and the minimum-ratio rule for `f-ld-choice`.
- **Drawing:** the Soft Landings figure (upright, foreshortening skis, nose mark) for side views of a 360; a new plan view (from above) for the spin counter and spin bench. A figure is drawn inverted only on the Lesson 5 flip card.
- **Reference labs:** Assist Mode (`learning-lab/assist-mode/`, the same unit for MTB: its benches, `rotation.js` and question layout); Soft Landings (`learning-lab/soft-landings/`, Ski styling, the Cinder Peak notes, the corrected 360 drawing, `an`/`An` helpers for prompts).

## B3. Interactive activity requirements

| Interactive | Controls (and keyboard) | Live updates | Computed from the model | Presets | Graded? | Reduced motion |
|---|---|---|---|---|---|---|
| **Spin counter** (L1) | rotation 180°–1800° (step 180); airtime 1.0–2.8 s (step 0.1); rope speed 4.0–6.0 m/s; "Start up" with start-up time 6–16 s | the skier from above and from the side, turning about the vertical axis; strobe frames every 0.1 s; the bullwheel and rope marker turning | `rotation.js` (`spinRate`, `degToRev`, `radPerSToRpm`) | the 1080 in 2.0 s; the Park Chair at 5.0 m/s | no | static strobe; the bullwheel shown at its final position with a rate arrow |
| **Pole bench and pry bar** (L2) | pole lean 0°–90° (arrow keys, 15° steps); push 50–250 N ("model value"); hand height 0.90–1.30 m; pry-bar pivot and push | the push split into across and along arrows; an unnumbered torque bar; a torque-vs-angle trace; the bar's forces and distances as arrows | `rotation.js` (`torque`, `leverMA`) | pole upright; pole level; Sol's bar | no | static |
| **Drive bench and Drive Sheet** (L3) | drive (50, 60, 75, 90 : 1, gearless); rope speed; demand; the sheet's input boxes; "New sheet" | the chain from motor to rope; unnumbered rpm and torque bars, filled for a row only after its cells are answered | `rotation.js` (`pulleyPull`, `gearboxIn`, `radPerSToRpm`) | the first sheet (4.5 m/s, 250 kW) | **yes:** `drive-rpm`, `drive-torque` (±1%) | static |
| **Balance bench** (L4) | drive-torque slider (unnumbered); lean; slope 0°–30°; slowing 0–1 g ("model") | "steady / speeding up / slowing down"; two unnumbered load bars; the dropped line; a "tips here" marker | `rotation.js` (`pulleyTorque`, `frontLoad`, `pitchOverLimit`) | the Park Chair (180 / 120 kN); standing on the flat; facing down 20° and 30° | no | static |
| **Spin bench** (L5) | arms wide / in; skis on / off; claim cards; the flip card's layout / tuck | the skier from above spinning about a fixed dot; unnumbered I, ω, L and KE bars | `rotation.js` (`rodInertia`, `parallelAxis`, `tuckRate`, `angularMomentum`, `rotationalKE`) | arms wide with skis; arms in with skis; arms in without skis | no | static, with ω bars |

Every drawing is from the model, and no drawing decides a result. **No bench prints a number a question asks for:** bars and arrows carry no value labels, the predict reveals show answers only after their items are answered, and the Drive Sheet fills a row's bars only after the row is answered. Each interactive states its model beside it: "Average spin over the whole airtime · rigid between moves · no air drag · one motor, one gearbox, one bullwheel · model skier, not a stance · g = 9.8 m/s²".

**Spins:** every 360-family spin is shown turning about the vertical axis, upright (plan view, or side view with foreshortening skis and a nose mark). The test (`scripts/test-spin-theory.mjs`) checks that the side-view figure's head stays above its feet in every frame of every spin preset.

## B4. Progress, XP and reporting

- **Question kinds** (`spin-theory:<kind>`, lowercase): every id in A7, `drive-rpm`, `drive-torque`, the practice kinds `p-sc-rate`, `p-pp-torque`, `p-ld-motor`, `p-bl-front`, `p-in-pull`, and the 15 final ids.
- **Skills:** each kind maps to the full skill id of its A7 "Skill" column (`phys1.<topic>.<skill>`); `drive-rpm` → drivetrain and gear-choice; `drive-torque` → wheel-torque and gear-choice; practice kinds as their table.
- **Practice keys:** generated sheets and Drive Sheet cells get a question key (sheet, row, cell) so new numbers count as new questions.
- **`content/classes/activities.mjs`:** a `SPIN_THEORY` map and the activity entry (type `lab`, status `live`, access `public`, `sport: 'ski'`, home `phys1.rotational-dynamics`, route, summary, objectives, stages for the five routes, tracking `{ gameId: 'spin-theory', questions: SPIN_THEORY }`). Then `build-classes.mjs` and `build-catalog.mjs`.
- **`supabase/rewards.sql`:** a `reward_activities` row for `spin-theory` ('Spin Theory', 'lab', 'phys1', as Soft Landings'), and `('spin-theory.final', 'spin-theory', 'Spin Theory: Spin Analyst', array[the 15 final ids])` in `reward_assessments`.
- **`scripts/check-site.mjs`:** the `LABS` entry (`course: 'phys1'`, the Ski sport), the B6 disclaimers, the topic → lesson link check for all five routes (Ski topic pages), the kit-coupling list.
- **Mistake codes:** the A8 codes go into the lab's mistake list for `build-mistakes.mjs`.
- **Knowledge base:** `build-knowledge-base.mjs`, and a row in `curriculum/ski-research/used-concepts.md` (freestyle spin rates, moment of inertia and angular momentum in a 360; a chairlift's drive: gearbox, bullwheel torque, Στ = 0; a model skier's balance on skis).
- **The report:** accuracy by lesson, slips by misconception (grouped: angles and spin rates · torque and levers · the drive · balance · spinning bodies · units), the written answers, the Drive Sheets filled, and buttons to revisit.
- **SQL for the owner after the build:** `supabase/curriculum.sql`, `supabase/catalog.sql`, `supabase/rewards.sql`, and `supabase/mistakes.sql`.

## B5. Visual and accessibility requirements

- **Palette:** the site's dark lab palette with the Ski styling.
- **Art:** original line drawings: the big-air kicker (no dimensions, no figures that read as a design), the test skier as a stick figure from above and from the side, a pole in the snow, Sol's pry bar, the drive station's chain (motor, gearbox box, bullwheel, rope), a bullwheel free-body diagram, a skier on skis with two contact marks, the flip card. No photos, no logos, no brand or resort names, so no licensing question.
- **Axes:** every spin drawing names its axis in words ("vertical axis", "side-to-side axis") and draws it as a dashed line.
- **Cues:** "steady" / "speeding up", "tips here", "arms in" / "arms wide" are words and icons, not colour alone.
- **Units in answer boxes:** each quantity box shows a hint of the expected kind ("a torque, e.g. 92.0 N·m").
- Everything else per `teaching-framework.md` §5: keyboard, labels, `aria-live` feedback, reduced motion, 390 px with no sideways scroll (the Drive Sheet scrolls inside its own region, with the drive name sticky), 44 px targets; each bench has a text description.

## B6. Disclaimers to enforce

check-site must find all eight strings, word for word, in the lab (straight apostrophes):
1. "This lesson is physics, not instruction or safety advice. Real terrain-park features are designed, built and inspected by trained park crews. Never test a landing, a speed or a trick because of a calculation here."
2. "This lesson is physics, not coaching. Spin rates and airtimes here are model outputs from published research, never targets. Freestyle tricks are learned with qualified coaches, on features built and inspected by trained park crews; never try a trick because of a calculation here."
3. "A fictional lift. Real lifts are designed, inspected and maintained by trained lift technicians to standards such as ANSI B77. These numbers are typical published values, not any real lift's settings."
4. "This is about how mass far from the axis slows a spin. It isn't advice about choosing skis, bindings or settings."
5. "The snowboard numbers come from a study on a dry slope with airbag landings; the gymnast and diver ratios aren't measured on skiers."
6. "Cinder Peak and its park are made up for this lesson. Spin times and rates come from published freestyle research; the skier's body numbers, the Park Chair's drive and its rope tensions are model values."
7. "The standing skier here is a model, not a stance. It isn't advice on how to stand, lean, slow down or stop."
8. "The model treats a spinning skier as rigid while they hold a position, with no air drag and no outside torque in the air, and a lift drive as one motor, one gearbox and one bullwheel. Real spins and real lifts are more complicated."

**Where:**
- Disclaimer 1: every mission and the Spin Sheet.
- Disclaimer 2: the spin counter, the spin bench, beside every research spin rate or airtime, and the Spin Sheet.
- Disclaimer 3: every Lift Room view (Lessons 1, 3, 4) and the Spin Sheet.
- Disclaimer 4: the spin bench, wherever a ski's moment of inertia appears, and the Spin Sheet.
- Disclaimer 5: beside every F8–F10 or F6 number (Lessons 1, 5) and the Spin Sheet.
- Disclaimer 6: the opening screen and the Spin Sheet.
- Disclaimer 7: the balance bench, Lesson 4's concepts, and the Spin Sheet.
- Disclaimer 8: beside every bench.

## B7. Acceptance criteria

1. Every A10 value is recomputed by `scripts/test-spin-theory.mjs` from the lab's model through `rotation.js`, and matches A10.1's independent formulas, including the practice spaces, the Drive Sheet and the four final rounds.
2. Every question in every lesson, practice sheet, Drive Sheet and final round is well formed: it accepts its own answer (typed with a unit, and at its three-figure rounding), rejects every trap with the right code, and no trap sits in the answer's window.
3. Units: `ld-bw-torque` accepts "150 kN·m", "150 kN m", "150 kNm" and "150000 N·m"; "150 kJ" is `wrong-unit`. `sc-rpm` accepts 90 rpm and 1.5 rev/s; 9.42 rad/s is `wrong-unit`. `ld-power-check` accepts 300 kW and 300000 W. Every existing `quantity.js` test still passes.
4. `rotation.js`'s new functions have unit tests in `scripts/test-rotation.mjs`, and every existing kit suite still passes. The kit names no lab (check-site).
5. All 19 unit skills are tracked: `questionKinds()` covers every skill in A2, and `activities.mjs` maps every kind.
6. The five Ski topic pages link to the five routes, Spin Theory first; the MTB pages list it under "Also in Skiing"; the Ski Physics course page's Unit 7 card is Spin Theory.
7. Every 360-family spin is drawn upright about the vertical axis (B3's head-above-feet test); the flip card is labelled "side-to-side axis".
8. No bench, readout, predict reveal or worked example shows a number a question asks for before that question (B3); the worked examples' values are A6's, which A10 checks against the guided keys.
9. The eight disclaimers appear where B6 says, and check-site enforces them.
10. The final: 15 items, four rounds with A10's numbers, pass at 12 of 15 first tries; the `spin-theory.final` row lists the 15 ids. Every prompt uses "an" before 8, 11 and 18.
11. The Spin Sheet prints on one Letter page in black from saved answers, with no recalculation.
12. No maker, resort, athlete, team or brand name appears in the lab outside A11's source list.
13. The video spaces in B10 exist, and check-site's video-space check passes.
14. `node scripts/check-site.mjs` and every offline suite pass, including `test-sports` (Ski coverage and wording).
15. Accessibility: every interactive works by keyboard; feedback is announced; reduced motion shows static frames; no sideways page scroll at 390 px; touch targets ≥ 44 px.

## B8. Non-goals

- **Not coaching, technique or safety advice:** no spin technique, no "how to pull in", no takeoff advice, no airtime or spin rate to aim for (disclaimers 1, 2). The 1080 is a calculation about a filmed spin, never a suggestion.
- **Not an equipment guide:** no ski length, weight, binding, DIN or mounting advice (disclaimer 4). The model ski is a rod.
- **Not stance advice:** the ski-contact model is a model, not how to stand, lean or stop (disclaimer 7).
- **Not lift operation or maintenance:** no lift settings, procedures, inspections or speeds to run at (disclaimer 3). The pry bar lifts a cover plate in a drawing.
- **Not a landing lab:** no landing impact, EFH or center-of-mass path (Soft Landings covers them).
- **Not a jump designer or an airtime calculator:** airtime is a given input; "Kicker Air Time" stays a separate decision (open question 9).
- **Not lift planning:** no tower survey, profile or hourly capacity (Lift Line covers them).
- **No twisting somersaults:** one axis at a time.

## B9. Ski wording for the unit's skills (a proposed `content/classes/sport-text.mjs` change)

Four Unit 7 skills still show bike wording on the Ski pages (the course map; brief §11 Q6). Proposed Ski text, to add to `SPORT_TEXT.ski` under "Skills", then `node scripts/build-classes.mjs`:

| Skill id | Shared text now | Proposed Ski text |
|---|---|---|
| `phys1.static-equilibrium.weight-distribution` | Find how weight is shared between the two wheels | Find how a skier's weight is shared between the front and back of their skis |
| `phys1.static-equilibrium.pitch-over` | Find the hardest deceleration before pitching over, and explain how slope changes it | Find the hardest slowdown before a skier tips forward, and explain how slope changes it |
| `phys1.rotational-inertia.moment-of-inertia` | Explain moment of inertia and why wheel mass at the rim matters | Explain moment of inertia and why mass far from the spin axis, such as skis, matters |
| `phys1.rotational-inertia.rotational-energy` | Calculate rotational kinetic energy, including a rolling wheel | Calculate rotational kinetic energy, including a spinning skier's |

They follow the file's rules (classroom wording, no statistic, place or brand, no technique or equipment advice). The rest of the unit's Ski wording already exists (unit question, five topic descriptions, `crank-torque`, the four `rotational-dynamics` skills and `bike-stability`). This spec's A2 objectives already use the proposed meaning.

## B10. Video spaces

One per lesson, added to `learning-lab/video-spaces/spaces.js` under the unit `rotation-and-torque` with lab `spin-theory` (ids `spin-theory.<route>.1`, permanent), the `onPage` option in `main.js`, and the stylesheet in `index.html` (`docs/VIDEO-SPACES.md`). That doc says Soft Landings has none; these would be the first Ski spaces (open question 7).

| Route | After | Title | Watch for (students) | Film (owner only) |
|---|---|---|---|---|
| `spin` | `spt-sc-1` | Counting a spin | From takeoff to landing, how many times does the skier face the camera? About how long are they in the air? | From the side or behind, camera still: a freestyle skier's spin off a park jump, filmed with the rider's permission. |
| `torque` | `spt-pp-1` | A pole push | When the pole is upright, does the push swing it? When it leans, which way does it swing? | Close up, side on: a skier pushing along on flat snow with their poles. |
| `drive` | `spt-ld-1` | A bullwheel turning | Count the bullwheel's turns in 30 seconds. How far does the rope move in one turn? | From a public area only: a chairlift's bullwheel turning, with the rope in the shot. |
| `balance` | `spt-bl-1` | Standing still on skis | Where is the skier's body above their skis? Does anything move while they stand? | Side on: a skier standing still on flat snow, then shifting their weight forward and back. |
| `inertia` | `spt-in-1` | Arms in, arms out | When do the arms come in? Does the spin speed up or slow down? | From above or side on: a person spinning on a swivel chair or a spin board, pulling their arms in and out. |

Each "Watch for" holds for any good clip of its subject; no film note asks for a trick, a restricted area or a lift setting.

## B11. The Cinder Peak shared numbers (a proposed `cinder-peak.md` change)

This spec owns the Park Chair (`cinder-peak.md`) and uses its table's values unchanged: bullwheel 5.0 m (r = 2.5 m), rope 5.0 m/s, 75 : 1 at 95%. It adds, for U10 and U11 to reuse:

| Number | Value (model, labelled) | Owner | Also used by |
|---|---|---|---|
| Park Chair demand | 300 kW at 5.0 m/s (ΔT = 60 kN; 150 kN·m at the bullwheel) | U7 | U10, U11 |
| Park Chair rope tensions | tight side 180 kN, slack side 120 kN | U7 | U10 (haul rope) |
| Park Chair motor (through 75 : 1) | 1432 rpm, 2105 N·m, 316 kW | U7 | U11 |
| The test skier | 75 kg with skis and boots, center of mass 0.94 m up (Soft Landings) | U5 | U7 |

---

## Open questions for the owner (Gate B)

1. **The standing skier** (`weight-distribution`, `pitch-over`): the brief's A8 uses a boot sole as the base. As drafted, the base is the skis' two contacts, 1.50 m apart, because a boot clamped to a ski is supported by the ski. OK, or keep the boot sole?
2. **New model numbers:** the rope tensions (180 / 120 kN, and 165 / 125 kN in a quieter hour), the 1.20 m pole lever arm, Sol's pry bar (1.20 m and 0.15 m), the 360 model (body 2.8 / 1.2 kg·m²; ski 2.0 kg, 1.70 m, 0.15 m off the axis), and the Drive Sheet's extra ratios (50 and 90 : 1). OK? And add the Park Chair's demand, tensions and motor to `cinder-peak.md` (B11)?
3. **Flips vs 360s:** F6's tuck ratio is about the somersault axis, so it's used only for an aerials flip (research context), and the Cinder Peak 360 uses an arms-in/out model with skis. This moves the brief's "12 kg·m² × 0.46" from the skier's spin to a flip. OK?
4. **Snowboard data in a Ski lab** (brief Q5): F8–F10 are used, always with disclaimer 5. OK, or keep to F11 and aerials only (which would drop `sc-1440`, `sc-compare` and `in-f10`)?
5. **Ski wording** (B9): add the four proposed skill texts to `sport-text.mjs`?
6. **The kit changes** (B2): seven pure functions in `rotation.js` and kN·m in `quantity.js`. OK?
7. **Video spaces** (B10): five Ski spaces, the first in a Ski lab. OK, or none for Ski labs (as Soft Landings)?
8. **The final covers 15 of 19 skills** (`angle-units`, `gear-ratio`, `angular-velocity` and `bike-stability` are tracked in their lessons). OK?
9. **"Kicker Air Time"** (brief Q3): airtime here is only an input. Keep the planned Ski Lab tool separate (the default)?
10. **Placement:** Spin Theory first on the Ski Unit 7 topic pages, "Also in Skiing" on the MTB ones, and the Ski Physics course page's Unit 7 card. OK?
