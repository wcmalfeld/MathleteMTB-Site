---
slug: physics-u7-rotation-torque-and-mechanical-advantage
sport: mtb
stage: spec
status: approved
approved_by: owner
approved_on: 2026-12-12
approval_note: 'Approved in chat (Gate B): "approve the Assist Mode spec". Approved as written; the eight open questions keep their drafted defaults: the Test Loop ports Gear Ratio Lab with F7/F8/29er sizes only, Gear Ratio Lab gets listed: false after Gate C, its math-class picker is dropped, the tuck is a labelled model rider, the new model numbers (25 N, 15 kg motor at (0.50, 0.30) m, 1.3 m/s walk, three loops) stand, the kit changes (quantity.js torque, angular acceleration, moment of inertia, angular momentum, mph; new lesson-kit/rotation.js) go ahead, the final covers 15 of 19 skills, and the Unit 7 card becomes Assist Mode.'
addendum_1: 'Review fixes approved in chat 2026-12-12: "run all recommended fixes" (reports/physics-u7-rotation-torque-and-mechanical-advantage-review.md). The changed text is marked *(Addendum 1)* and listed at the end.'
previous: curriculum/mtb-research/physics-u7-rotation-torque-and-mechanical-advantage.md
---

# Lesson specification: Assist Mode

**Mathlete MTB · Physics · Unit 7: Rotation, Torque, and Mechanical Advantage**

> Built from the approved research brief (`previous` above). Gate A was approved 2026-12-12: "I like assist mode better, let's build that one" (the brief's #6, Assist Mode, chosen over Climb Spec).
>
> **Rules:**
> - Follow `curriculum/mathlete-philosophy.md`, `curriculum/teaching-framework.md`, the physics rules in `product-specs/physicsCourseBlueprint.md` §3, and the MTB limits in `curriculum/mtb-research/README.md`: no riding, setup, trail-building or training advice.
> - Every answer is computed and checked (§A10).
> - Real-world claims come only from the brief's verified facts, cited by ID (F1–F11, R1–R3).
>
> **Part A is the educational content and Part B is the software requirements.** Educators review Part A; the implementer builds both.
>
> **Authoring decisions** (the owner can overrule any at Gate B):
> - **Gear Ratio Lab is ported, not linked** (the owner's decision after Gate A, 2026-12-12). Its course board, setup builder, "run the numbers" table, rival race, "make one change" prediction and past rounds are copied into Lesson 3 as the **Test Loop**, rebuilt on the mission shell in SI units, and extended with torque, the motor and the legal cut-off. The invented "push limit" per section is replaced by a computed one: the biggest gear the rider and motor can turn on that grade (A5).
> - **Changes the port makes to Gear Ratio Lab's numbers**, so that every number traces to the brief: chainrings 30/32/34 (F7; Gear Ratio Lab also had 36), the cassette 10–50 (F8; it had 10–51), and the 29er wheel only (F10; it also had 27.5 in, which has no verified circumference in the brief). Its four courses are replaced by three fictional test loops with the steeper grades of F9. Its 3 mph walking pace becomes 1.3 m/s, and its 5 s shift penalty is kept.
> - **Units are SI, with km/h and mph shown alongside speeds** (the EU limit is in km/h and the US one in mph, R1, R3). Every number answer carries its unit.
> - **The lessons follow the course map's order:** Rotational Motion → Torque and Levers → Gears and Drivetrains → Static Equilibrium → Rotational Inertia. One question runs through all five: *how does a motor that's limited by power and speed still get a heavy bike up a 30% pitch, and what does that do to the bike's balance?*
> - **The unit has 19 skills, not the 20 the brief counted.** All 19 appear in A2.
> - **The tuck uses a labelled model rider** (A9) for `angular-momentum`, the brief's default. A spinning wheel's angular momentum (from F3's benchmark) is taught beside it.
> - **Numbers this spec adds** (all labelled model values): a "rolling and air" resistance of 25 N on every loop section, a 1.3 m/s walking pace, a 5 s shift penalty, the three loops and their rivals, and the motor and battery's 15 kg placed at (0.5 m, 0.3 m) (B4).
> - **Number answers are accepted within ±1%** (at least ±0.01), and the lesson asks for three significant figures. Every key's three-figure rounding lands in its window (A10).
> - **The final has 15 items, three per lesson. Pass: 12 of 15** on the first try (80%). It covers 15 of the 19 skills.
> - **The guided items use different numbers from the worked examples, no final round repeats a worked example, and no bench prints a number a question asks for** (the Soft Landings, Two Bodies and Speed by Design reviews).

---

# PART A: EDUCATIONAL CONTENT

## A1. Metadata

| Field | Value |
|---|---|
| Sport | Mathlete MTB (`mtb`) |
| Course | Physics (`phys1`) |
| Unit | 7: Rotation, Torque, and Mechanical Advantage |
| Lessons | 1. Spin Rates (`phys1.rotational-kinematics`) · 2. Crank Torque (`phys1.torque-and-levers`) · 3. Test Loop (`phys1.rotational-dynamics`) · 4. Tip Point (`phys1.static-equilibrium`) · 5. Spinning Mass (`phys1.rotational-inertia`) |
| Module name | **Assist Mode.** Lab id `assist-mode`. Checked 2026-12-12: no lab, lesson or file in `content/`, `learning-lab/`, `scripts/` or `docs/` uses "assist-mode", "Assist Mode", "Torvane" or "Varela". |
| Student role | Drivetrain test engineer at **Torvane Bikes**, a fictional e-MTB maker. **Mika Varela** (fictional; they/them), the test lead, asks the questions. The bike is **the TR-1 test bike** (fictional). Test riders **Sol, Juno and Bram** (fictional) set the rival times on the Test Loop. |
| The data | A mid-drive motor's data sheet (R2); the EU and US e-bike limits (R1, R3); component sizes (F7, F8, F11); a 29er's circumference (F10); the Forest Service's bicycle trail grades (F9); a benchmark bicycle's geometry and wheels (F3); NIST's pitch-over analysis (F1, F2); crank-torque research (F6); bicycle self-stability research (F4, F5) |
| Artifact | **Assist Spec:** a one-page test report from the student's saved answers (A9) |
| Estimated time | About 35 minutes per lesson (Lesson 3 about 50, with the Test Loop), 20 minutes for the final and 10 for the Assist Spec: about 3¾ hours |
| Levels | Foundation · Application · Challenge (stored as beginner, intermediate, advanced) |

## A2. Standards and learning objectives

**What was confirmed, and where** (read 2026-12-12):
- **AP Physics 1** course page (https://apcentral.collegeboard.org/courses/ap-physics-1/course) lists "Unit 5: Torque and Rotational Dynamics" and "Unit 6: Energy and Momentum of Rotating Systems". The topic numbers inside them weren't read, so they're cited by unit.
- **NGSS HS-PS3-1:** "Create a computational model to calculate the change in the energy of one component in a system when the change in energy of the other component(s) and energy flows in and out of the system are known." Clarification: "Emphasis is on explaining the meaning of mathematical expressions used in the model." It fits the rotational-energy share of a rolling bike (Lesson 5).
- **Common Core HSN.Q.A.1:** "Use units as a way to understand problems and to guide the solution of multi-step problems; choose and interpret units consistently in formulas". This was read as quoted on the NGSS HS-PS3-1 page; the CCSS site's own page didn't load (404), so it's marked "quoted via NGSS".
- **Common Core HSA-CED.A.4** ("Rearrange formulas to highlight a quantity of interest…"), as read for Unit 6 (2026-12-08).

| Lesson | Skill id | Objective (student-facing) | Standard |
|---|---|---|---|
| 1 | `phys1.rotational-kinematics.angle-units` | I can switch an angle between degrees, radians and revolutions. | HSN.Q.A.1 (quoted via NGSS); AP Physics 1 Unit 5 |
| 1 | `phys1.rotational-kinematics.angular-speed` | I can convert a spin rate between rpm, rev/s and rad/s. | HSN.Q.A.1 (quoted via NGSS); AP Physics 1 Unit 5 |
| 1 | `phys1.rotational-kinematics.linear-angular` | I can use v = ωr to link a wheel's spin to the bike's speed. | AP Physics 1 Unit 5; [HSA-CED.A.4](https://www.thecorestandards.org/Math/Content/HSA/CED/) |
| 1 | `phys1.rotational-kinematics.angular-acceleration` | I can find an angular acceleration, α = Δω ÷ Δt, and link it to the bike's acceleration. | AP Physics 1 Unit 5 |
| 2 | `phys1.torque-and-levers.torque` | I can calculate a torque, τ = rF sin θ. | AP Physics 1 Unit 5 |
| 2 | `phys1.torque-and-levers.crank-torque` | I can explain and calculate how crank torque changes through a pedal stroke. | AP Physics 1 Unit 5 |
| 2 | `phys1.torque-and-levers.mechanical-advantage` | I can find the mechanical advantage of a lever, and of the whole bike from pedal to tire. | AP Physics 1 Unit 5 |
| 3 | `phys1.rotational-dynamics.gear-ratio` | I can calculate a gear ratio and say what it does. | AP Physics 1 Unit 5 |
| 3 | `phys1.rotational-dynamics.drivetrain` | I can follow a crank turn through the gears to the wheel to find distance, speed and the motor's added torque. | AP Physics 1 Unit 5 |
| 3 | `phys1.rotational-dynamics.wheel-torque` | I can find the torque at the wheel and the forward force at the tire. | AP Physics 1 Unit 5 |
| 3 | `phys1.rotational-dynamics.gear-choice` | I can choose a gear for a climb or a flat and explain the trade-off, including the legal cut-off. | AP Physics 1 Unit 5 |
| 3 | `phys1.rotational-dynamics.angular-velocity` | I can use P = τω to link a motor's power, torque and spin rate. | AP Physics 1 Units 5 and 6; [HSA-CED.A.4](https://www.thecorestandards.org/Math/Content/HSA/CED/) |
| 4 | `phys1.static-equilibrium.equilibrium-conditions` | I can use ΣF = 0 and Στ = 0 to find where a bike's balance point is and when its front wheel lifts. | AP Physics 1 Unit 5 |
| 4 | `phys1.static-equilibrium.weight-distribution` | I can find how a bike's weight is shared between its two wheels. | AP Physics 1 Unit 5 |
| 4 | `phys1.static-equilibrium.pitch-over` | I can find the hardest deceleration before pitching over, and explain how a descent changes it. | AP Physics 1 Unit 5 |
| 5 | `phys1.rotational-inertia.moment-of-inertia` | I can explain moment of inertia and why mass at the rim matters. | AP Physics 1 Unit 5 |
| 5 | `phys1.rotational-inertia.rotational-energy` | I can calculate a rolling wheel's rotational kinetic energy and compare it with the bike's. | AP Physics 1 Unit 6; [HS-PS3-1](https://www.nextgenscience.org/pe/hs-ps3-1-energy) |
| 5 | `phys1.rotational-inertia.angular-momentum` | I can use L = Iω, and its conservation, to explain spinning faster in a tuck. | AP Physics 1 Unit 6 |
| 5 | `phys1.rotational-inertia.bike-stability` | I can weigh a claim about why a moving bike stays up against published research. | AP Physics 1 Unit 6 |

All 19 skills of the unit appear.

## A3. Prerequisite knowledge

| Needed | Taught in | How Assist Mode helps a student who lacks it |
|---|---|---|
| Circumference 2πr; radius from circumference | Geometry Unit 7 (Wheel Bench); Physics Unit 6 (Speed by Design) | Lesson 1 draws the wheel and writes r = C ÷ 2π beside the 2.326 m. |
| Angular velocity, v = ωr, rev/s and Hz | Physics Unit 6 (`phys1.uniform-circular-motion`) | Lesson 1 restates it, then adds rpm and angular acceleration. |
| Force, weight = mg, ΣF = ma | Physics Unit 3 | Lessons 3 and 4 draw the free-body diagram first. |
| Components on a slope: mg sin θ along it | Physics Unit 3 (inclines); Unit 2 (`phys1.vectors`) | Lesson 3 draws a 25% grade as a 25-up, 100-across triangle, then takes sin of tan⁻¹. |
| Work, energy, power: P = W ÷ t = Fv, KE = ½mv² | Physics Unit 4 (Speed Without Pedals) | Lesson 3 writes P = Fv beside P = τω; Lesson 5 starts from ½mv². |
| Weighted average | Algebra 1 (The Split Report) | Lesson 4 works the combined center of mass as "mass × position, added, ÷ total mass". |

## A4. Real-world sport context

**The scenario.** Torvane Bikes (fictional) is testing the TR-1, an e-MTB with a mid-drive motor. Its test lead, Mika Varela (fictional), asks the student, a new drivetrain test engineer: *"The law caps our motor's power and the speed it helps to. Our customers still want to climb the steepest trails the Forest Service allows. Work out what the motor can actually do through the gears, and what all that weight and drive does to the bike's balance."* The Assist Spec is the answer.

**What's real (from the brief):**
- **The law, EU:** assisted cycles stay out of EU vehicle approval if they have "an auxiliary electric motor having a maximum continuous rated power of less than or equal to 250 W, where the output of the motor is cut off when the cyclist stops pedalling and is otherwise progressively reduced and finally cut off before the vehicle speed reaches 25 km/h" (R1).
- **The law, US:** a "low-speed electric bicycle" has "fully operable pedals and an electric motor of less than 750 watts (1 h.p.), whose maximum speed on a paved level surface, when powered solely by such a motor while ridden by an operator who weighs 170 pounds, is less than 20 mph" (R3).
- **The motor:** a published mid-drive data sheet lists "Maximum possible drive torque | 85 Nm", "Maximum power | 600 W", "Rated continuous output | 250 W", "Maximum support (%) | 340 %", "Max. power at a cadence of 70 rpm | 600 W" and "Max. supported speed | 20 mph" (R2). No brand is named in the lab.
- **The parts:** cranks "Available in 175mm, 170mm, 165mm, 160mm and 155mm lengths"; chainrings "30T, 32T, 34T" (F7); a 12-speed cassette with cogs "10,12,14,16,18,21,24,28,32,36,42,50" (F8); a 29 × 2.3 tire 2,326 mm around (F10); a freehub's engagement angle "calculated by dividing 360º by the number of engagement points", with "36 POINTS OF ENGAGEMENT = 10º" and a 54-tooth kit "reducing the engagement angle to 6.7°" (F11).
- **The grades:** the Forest Service's bicycle design parameters give target grades of "5% – 20%" (Trail Class 1) down to "2% – 5%" (Class 5), and short pitch maximums of "30%" (Class 1; "50% on downhill segments only") and "25%" (Class 2; "35% on downhill segments only") (F9).
- **Crank torque:** "Torque is determined by the effective force applied perpendicular to the crank arm"; it is "produced in a nearly sinusoidal manner with minimal torque being produced at the top and bottom dead centre points of the crank cycle" (F6).
- **Balance:** NIST's 1975 analysis defines pitch-over as the rear wheel's load reaching zero, and gives the limit a/g < ℓ/H, with ℓ "the distance of the cg … aft of the front wheel axis" and H its height (F1). Its tabulated limits run from about 0.70 to 0.88 g (F2). A peer-reviewed benchmark bicycle has a 1.02 m wheelbase and an 85 kg rider and frame whose center of mass is 0.3 m ahead of the rear contact and 0.9 m up (F3).
- **Wheels and stability:** the benchmark's rear wheel is 2 kg, 0.3 m in radius, with I = 0.12 kg·m² about its axle; the front is 3 kg, 0.35 m, 0.28 kg·m² (F3). Kooijman et al. built "a bicycle with extra counter-rotating wheels (canceling the wheel spin angular momentum)" that still "automatically recovers to upright travel", and say "various design variables … contribute to stability in complex interacting ways" (F4); "neither gyro nor trail effects are needed for self-stability" (F5).
- The EU, the US Congress, NIST, the USDA Forest Service and the researchers are named only as sources. No maker is named, and Torvane isn't any real company.

**Modeling assumptions (from the brief):**
- **A1:** g = 9.8 m/s².
- **A2:** wheel radius 2.326 ÷ 2π = 0.370 m, rolling without slip.
- **A3:** a model pedal push (400 N), with crank torque F·L·sin θ through the stroke.
- **A5:** the benchmark's geometry as the TR-1's: wheelbase 1.02 m, rider and frame 85 kg with center of mass at 0.3 m ahead of the rear contact and 0.9 m up.
- **A6:** on a slope, the front wheel lifts when tan θ = b ÷ H, and the pitch-over limit is a/g = (ℓ/H) cos θ − sin θ, both derived from Στ = 0 in the lesson.
- **A7:** grades as percent, θ = tan⁻¹(grade).
- **A8:** the benchmark's wheels for Lesson 5 (labelled "benchmark values").
- **A9:** a model rider spinning in the air, I = 15 kg·m² open and 10 kg·m² tucked.
- **A10:** cadences and speeds chosen by the lab.
- **B1:** TR-1 and rider 100 kg (85 kg + a model 15 kg of motor, battery and frame).
- **B2:** the motor adds torque at the crank: motor power = 3.4 × rider power, capped at 85 N·m and 600 W, and zero above 25 km/h.
- **B3:** a model rider output of 150 W.
- **B4:** the motor and battery as one 15 kg point at 0.5 m ahead of the rear contact and 0.3 m up.
- **B5:** the cut-off as a sharp stop at 25 km/h.
- **Spec model values (A10):** 25 N of rolling and air resistance on every loop section; walking pace 1.3 m/s; a 5 s shift penalty; the three loops.

**Careers** (brief §8, O*NET):
- **Mechanical engineers:** "Perform engineering duties in planning and designing tools, engines, machines, and other mechanically functioning equipment".
- **Bicycle repairers:** "Repair and service bicycles", including "Install and adjust speed and gear mechanisms."
- Named once, on the completion screen and in the Assist Spec.

**Fictional elements:** Torvane Bikes, the TR-1, Mika Varela, Sol, Juno and Bram, the test engineer role, the three test loops and their sections, the 100 kg mass, the rider's 150 W and 400 N push, the motor's placement, the 25 N resistance, the tuck, and every cadence and speed the lab chooses.

**Disclaimers** (the brief's §10, word for word; disclaimer 8 adapts the brief's "models labelled" line from Climb Spec's wording to Assist Mode's; B6):
1. "This lab works out what physics says about pedalling, climbing and braking. It isn't advice on how to climb, brake or ride any slope. Never test a pitch-over limit."
2. "Gear sizes and crank lengths here are numbers for a physics model. This isn't advice on what gearing or crank length to choose, buy or fit."
3. "The pedal force and cadence are model values, not targets."
4. "The trail grades are published design guidance quoted for their physics, not a guide to building a trail."
5. "The power and speed limits are quoted to explain their physics. This isn't legal advice about where an e-bike may be ridden; local rules differ."
6. "Never change or get around an e-bike's power or speed limit."
7. "The company and its bike are fictional; the motor numbers come from a published data sheet, and the limits from EU and US law."
8. "The test bike's geometry and wheels come from a published benchmark bicycle, not a real model; its mass, the rider's power, the tuck and the loops are model values."

## A5. The central model

**The TR-1 and its rider** (B1, A5, B4): 100 kg in all (weight 980 N). Rider and frame 85 kg at (0.30 m ahead of the rear contact, 0.90 m up); motor and battery 15 kg at (0.50 m, 0.30 m). Combined center of mass: **(0.33 m, 0.81 m)**. Wheelbase 1.02 m.

**The drivetrain** (F7, F8, F10, A2): crank 170 mm (155–175 on the benches), chainring 32 T (30/32/34), cogs 10–50 T, wheel circumference 2.326 m, radius **0.370 m**.

**The motor** (R2, B2, B3): rider 150 W; motor = 3.4 × 150 = 510 W (under the 600 W peak), as torque 510 ÷ ω_crank, capped at **85 N·m**; zero above **25 km/h = 6.94 m/s** (R1, B5).

**The formulas:**

| Quantity | Formula |
|---|---|
| Angle | 1 rev = 360° = 2π rad; engagement angle = 360° ÷ points (F11) |
| Spin rate | rev/s = rpm ÷ 60; ω (rad/s) = 2π × rpm ÷ 60 |
| Rolling | v = ωr; wheel rpm = crank rpm × ring ÷ cog |
| Angular acceleration | α = Δω ÷ Δt; a = αr |
| Torque | τ = rF sin θ (θ between the crank and the push) |
| Mechanical advantage | output force ÷ input force; whole bike: (L_crank ÷ r_wheel) × (cog ÷ ring) |
| Gear ratio, development | ratio = ring ÷ cog; distance per crank turn = C × ratio |
| Wheel torque, tire force | τ_wheel = τ_crank × cog ÷ ring; F_tire = τ_wheel ÷ r |
| Power | P = τω (= Fv) |
| Grade force | F = mg sin(tan⁻¹ grade) |
| Weight on the front wheel | N_front = mg × b ÷ wheelbase (Στ = 0 about the rear contact) |
| Center of mass | x̄ = Σ m x ÷ Σ m |
| Front wheel lifts on a steady climb | tan θ = b ÷ H (grade = 100 b ÷ H %) |
| Pitch-over limit | a/g = (ℓ/H) cos θ − sin θ on a descent of θ; ℓ/H on the flat (F1) |
| Moment of inertia | ring mr²; disc ½mr²; the benchmark's wheels between (F3) |
| Rotational energy, angular momentum | KE_rot = ½Iω²; L = Iω; I₁ω₁ = I₂ω₂ |

**The test's numbers** (A10 recomputes each):

| Check | Result |
|---|---|
| The motor's peak | 600 W at 70 rpm (7.33 rad/s) = **81.9 N·m**, just under its 85 N·m maximum; 85 N·m at 70 rpm would be 623 W. The 250 W rated output at 70 rpm is **34.1 N·m** |
| The legal cut-off | 25 km/h = 6.944 m/s → wheel **18.76 rad/s = 179.1 rpm**; US 20 mph = 8.941 m/s → **230.6 rpm** |
| Crank cadence at the cut-off (32 T) | 10 T 56.0 rpm, **14 T 78.4**, 18 T 100.8, 21 T 117.6, 50 T **279.9**: the climbing gears can never reach it |
| Crank torque available (rider + motor) | 50 rpm 28.6 + **85 (capped)** = 113.6 N·m; 60 rpm 23.9 + 81.2 = **105.0**; 70 rpm 90.0; 90 rpm 70.0 |
| Grade force, 100 kg | 8% 78.2 N · 10% 97.5 · 15% 145.4 · 20% 192.2 · **25% 237.7** · **30% 281.6** |
| Whole-bike mechanical advantage (170 mm) | 32 × 50 **0.718** … 32 × 10 **0.144** |
| A 400 N push at 90° | 68.0 N·m at the crank; in 32 × 50, **106.3 N·m** at the wheel and **287 N** at the tire |
| Balance, rider and frame alone (85 kg) | front 245 N, rear 588 N; front lifts at **33.3%**; pitch-over **0.800 g** flat, 0.425 g at 35% down, 0.268 g at 50% |
| Balance, the TR-1 (100 kg) | front **317 N**; front lifts at **40.7%**; pitch-over **0.852 g** flat, 0.474 g at 35%, 0.315 g at 50% |
| Wheels at 5 m/s (benchmark) | rear ω 16.7 rad/s, KE_rot **16.7 J**, L **2.00 kg·m²/s**; front KE_rot 28.6 J; both wheels' spin **45.2 J = 3.62%** on top of the bike's 1250 J |
| The tuck (model) | 1.0 rev/s at 15 kg·m² → **1.50 rev/s** at 10 kg·m² |

**What's physically meaningful:** speeds, torques, forces and energies are positive; the pitch-over limit reaches 0 at an 80% descent for the benchmark (ℓ/H = 0.8), past which the model says the bike tips with no braking at all (no item goes there). Cog choices come only from F8's list.

**What the model leaves out** (said beside the benches): the rider shifting their body, suspension, tire slip, the motor's torque curve (only its peaks are published), the motor's own spinning parts, drive torque lifting the front wheel while accelerating, and air drag beyond the 25 N model resistance.

## A6. Lessons: progressive teaching sequence

Every lesson ends with a written reflection, saved for the tutor and printed on the Assist Spec.

### Lesson 1: Spin Rates (`phys1.rotational-kinematics`)

1. **Hook:** "Mika hands over the motor's data sheet. 'Peak power at 70 rpm. And the law cuts the motor at 25 km/h. One's a crank, one's a wheel. Same thing, really?' The student's first job: turn both into spin rates."
2. **Objectives:** `angle-units`, `angular-speed`, `linear-angular`, `angular-acceleration`.
3. **Concepts and explanations:**
   - **Three ways to measure an angle.**
     - *Simple:* one turn = 360° = 2π rad = 1 rev. A freehub with 36 engagement points turns 360° ÷ 36 = 10° before it bites (F11).
     - *Advanced:* radians are arc length ÷ radius, which is why v = ωr needs ω in rad/s.
     - *Common errors:* using the number of points as the angle (`points-for-angle`); ×180/π the wrong way (`inverted-conversion`); turns for radians (`revs-for-radians`); repeating the given number (`same-value`); radians typed as degrees (`radians-for-degrees`).
   - **Spin rates.**
     - *Simple:* rpm ÷ 60 = rev/s; × 2π = rad/s. 70 rpm = 1.17 rev/s = 7.33 rad/s.
     - *Advanced:* a frequency (rev/s, Hz, rpm) and an angular velocity (rad/s) differ by exactly 2π.
     - *Common errors:* `forgot-60`, `multiplied-60`, `rev-for-rad`, `rad-for-rev`, `forgot-2pi`, `pi-not-2pi`.
   - **Turning into rolling.**
     - *Simple:* v = ωr. The legal 25 km/h (R1) becomes a wheel spin the same way: ÷ 3.6 for m/s, then ω = v ÷ r. The results are questions (`sr-cut-ms`, `sr-cut-omega`, `sr-cut-rpm`), so the explanation shows the method, not the numbers. *(Addendum 1)*
     - *Advanced:* the crank turns cog ÷ ring times as fast as the wheel. At the cut-off, 32 × 14 needs 78 rpm at the crank, but 32 × 50 needs 280 rpm: impossible, so climbing gears never meet the limit.
     - *Common errors:* `multiplied`, `diameter-for-radius`, `ratio-upside-down`, `wheel-for-crank`.
   - **Angular acceleration.**
     - *Simple:* α = Δω ÷ Δt, in rad/s². The bike's acceleration is a = αr.
     - *Common errors:* `multiplied`, `inverted-rate`, `linear-for-angular`, `angular-for-linear`.
4. **Predict first:** "At the legal 25 km/h, which spins faster: the crank in 32 × 14, or the wheel?" (The wheel / The crank / The same.) It's revealed on the spin bench.
5. **Worked example: a different rider.**
   - **Given:** a cadence of 90 rpm, and a wheel of radius 0.370 m at 5.0 m/s.
   - **Cadence:** 90 ÷ 60 = 1.5 rev/s; × 2π = 9.42 rad/s.
   - **Wheel:** ω = 5.0 ÷ 0.370 = 13.5 rad/s.
   - **In context:** the crank turns slower than the wheel in most gears, because the chainring is bigger than the cog.
6. **Interactive activity: the spin bench.**
   - A side view of crank, chain, cog and wheel, turning together. Controls: cadence (40–120 rpm), cog (F8's list), chainring (30/32/34), and a "25 km/h line" toggle.
   - The crank and wheel spin at their computed rates. A speed gauge marks the 25 km/h and 20 mph lines as bands, unnumbered. Past 25 km/h, a "motor off" badge lights.
   - A freehub close-up shows 36 or 54 engagement points and the gap between them.
   - **Discovery:** in the big cogs, the bike can't reach the cut-off at any sensible cadence; in the small cogs it can.
7. **Guided practice:** `sr-engage`, `sr-engage-rad`, `sr-engage-54`, `sr-quarter`, `sr-cad-revs`, `sr-cad-rad`, `sr-cut-ms`, `sr-cut-omega`, `sr-cut-rpm`, `sr-gear-cad`, `sr-gear-50`, `sr-us`, `sr-alpha-crank`, `sr-alpha-wheel`, `sr-alpha-a`, `sr-write` (A7).
8. **Knowledge check:** `kc-sr-1`, `kc-sr-2`, `kc-sr-3`, `kc-sr-4`.
9. **Independent practice:** **"Wheel table"** (`p-sr-wheel`): a speed of 2.0–9.0 m/s (steps of 0.5) on a wheel of radius 0.30, 0.35 or 0.37 m: ω. 45 sheets.
10. **Completion:** badge **Spin Counter**.

### Lesson 2: Crank Torque (`phys1.torque-and-levers`)

1. **Hook:** "Mika sets a test rider on the TR-1 with the motor off. 'Push as hard as you like with the crank straight up: nothing happens. Push with it level: the bike goes. Why? And how does a pedal push become a push at the tire?'"
2. **Objectives:** `torque`, `crank-torque`, `mechanical-advantage`.
3. **Concepts and explanations:**
   - **Torque.**
     - *Simple:* torque = how hard a force turns something: τ = rF sin θ, where r is the lever arm (the crank, in metres) and θ the angle between crank and push. Unit N·m.
     - *Advanced:* only the part of the push perpendicular to the crank turns it: research says "Torque is determined by the effective force applied perpendicular to the crank arm" (F6).
     - *Common errors:* crank in mm (`mm-not-m`); dividing (`divided`); ignoring the angle (`ignored-angle`); cos for sin (`cos-for-sin`); torque typed as a force (`torque-for-force`).
   - **Through the stroke.**
     - *Simple:* pushing straight down, torque is zero with the crank straight up or down (θ = 0° or 180°) and biggest with it level (90°). F6: torque is "nearly sinusoidal", with "minimal torque … at the top and bottom dead centre points".
     - *Advanced:* a 400 N push (model value, A3) on a 170 mm crank: 68.0 N·m at 90°, 34.0 at 30° from the top, 0 at the top. Longer cranks (F7: 155–175 mm) give more torque for the same push.
   - **Mechanical advantage.**
     - *Simple:* MA = output force ÷ input force. A lever with a longer effort arm than load arm multiplies force.
     - *Advanced:* the whole bike, pedal to tire: MA = (L_crank ÷ r_wheel) × (cog ÷ ring). It's under 1 in every gear (0.718 in 32 × 50 down to 0.144 in 32 × 10): the bike trades force for distance, because the tire moves much farther than the pedal.
     - *Common errors:* the gears upside down (`ratio-upside-down`); leaving out the lever (`forgot-lever`) or the gears (`forgot-gears`); dividing by MA (`divided`).
4. **Predict first:** "Same push, crank at 30° past the top versus level. The torque at 30° is…" (Half / The same / Zero.) It's revealed on the crank bench.
5. **Worked example: a different push.**
   - **Given:** 300 N straight down on a 175 mm crank.
   - **Level:** τ = 0.175 × 300 × sin 90° = 52.5 N·m.
   - **At 60° from the top:** 0.175 × 300 × sin 60° ≈ 45.5 N·m.
   - **In context:** most of the stroke's work happens in the middle of the downstroke.
6. **Interactive activity: the crank bench.**
   - A crank on a spindle with a push arrow. Controls: crank angle (drag, or arrow keys in 15° steps), push (100–600 N, "model value"), crank length (F7's five lengths).
   - The push arrow splits into a "turns it" part and a "wasted" part along the crank; a torque bar grows and shrinks, unnumbered. A trace of torque around one full turn draws the sine shape.
   - A second panel shows the whole bike as a lever chain (pedal → crank → ring → chain → cog → wheel → tire) with arrows at the pedal and tire.
   - **Discovery:** the torque is zero at the top and bottom, and the tire's push is always smaller than the pedal's.
7. **Guided practice:** `ct-90`, `ct-tdc`, `ct-30`, `ct-shape`, `ct-175`, `ct-155`, `ct-motor-push`, `ct-ma-def`, `ct-ma-low`, `ct-ma-high`, `ct-tire`, `ct-ma-lt1`, `ct-write` (A7).
8. **Knowledge check:** `kc-ct-1`, `kc-ct-2`, `kc-ct-3`.
9. **Independent practice:** **"Torque table"** (`p-ct-torque`): a push of 200–500 N (steps of 50) on each of F7's five crank lengths at 30°, 60°, 90° or 120° from the top: τ. 140 sheets.
10. **Completion:** badge **Torque Turner**.

### Lesson 3: Test Loop (`phys1.rotational-dynamics`)

1. **Hook:** "Mika points at the test loops. 'Sol, Juno and Bram have each set a time. Build a setup that beats them. The motor helps, until 25 km/h. And on the 30% pitch, if the gear's too hard, you walk.'"
2. **Objectives:** `gear-ratio`, `drivetrain`, `wheel-torque`, `gear-choice`, `angular-velocity`.
3. **Concepts and explanations:**
   - **Gear ratio and development.**
     - *Simple:* ratio = chainring teeth ÷ cog teeth: the wheel turns that many times per crank turn. Distance per crank turn = 2.326 m × ratio. Speed = that × cadence ÷ 60.
     - *Common errors:* `ratio-upside-down`, `ratio-for-distance`, `radius-for-circumference`, `forgot-60`.
   - **Torque through the gears.**
     - *Simple:* the chain pulls with the same force on ring and cog, so torque scales by cog ÷ ring: τ_wheel = τ_crank × cog ÷ ring. Then F_tire = τ_wheel ÷ r.
     - *Advanced:* easy gears (big cogs) multiply torque and divide speed; power stays the same, P = τω.
     - *Common errors:* `ratio-upside-down`, `multiplied`, `circumference-for-radius`, `same-value`.
   - **The motor: P = τω.**
     - *Simple:* the data sheet's 600 W at 70 rpm (R2) is 600 ÷ 7.33 = 81.9 N·m, just under its 85 N·m maximum. The 250 W rated output is 34.1 N·m at the same cadence.
     - *Advanced:* with 340% support (R2), a 150 W rider (model) gets 510 W more. At 60 rpm that's 23.9 + 81.2 = 105.0 N·m at the crank. Below about 57 rpm the 85 N·m cap takes over.
     - *Common errors:* rpm for rad/s (`rpm-for-rad`); peak for rated (`peak-for-rated`); `forgot-motor`; `motor-only`; using the 600 W peak instead of the support (`peak-for-support`).
   - **Choosing a gear.**
     - *Simple:* on a climb the tire must push at least the grade force, mg sin θ (plus 25 N, model), so the gear must be easy enough: cog ≥ ring × F × r ÷ τ_crank. On a flat the limit is the law: above 25 km/h the motor stops, and the model rider alone can't hold the speed.
     - *Advanced:* the trade-off: an easier gear gives more torque at the wheel but less speed at the same cadence.
     - *Common errors:* `tan-for-sin`, `weight-for-slope`, `mass-for-weight`.
4. **Predict first:** "On the flat bike path at 95 rpm, a harder gear always makes the TR-1 faster." (True / False: past 25 km/h the motor stops.) It's revealed on the Test Loop.
5. **Worked example: a different gear.**
   - **Given:** 34 × 21 at 80 rpm.
   - **Ratio:** 34 ÷ 21 = 1.619. **Distance per crank turn:** 2.326 × 1.619 = 3.77 m.
   - **Speed:** 3.77 × 80 ÷ 60 = 5.02 m/s (18.1 km/h): under the cut-off, so the motor helps.
   - **In context:** each crank turn rolls the bike 3.77 m.
6. **Interactive activity: the Test Loop** (Gear Ratio Lab's tools, ported and extended; B3).
   - **Loop board:** three test loops (A10), each a list of sections with length, grade and cadence, a profile sketch, the steepest pitch and the rival's time.
   - **Build your setup:** a chainring (30/32/34) and one cog per section from F8's cassette.
   - **Run the numbers:** a table, one row per section, where the student fills in ratio, distance per crank turn, speed and time (graded, ±1%). Then the lab shows, per section, whether the gear turns (torque needed vs available), whether the motor is on, and any walking.
   - **Race day:** the student's run and the rival's, as two dots on the profile; totals include 5 s per shift.
   - **Make one change:** change one gear, predict the new total time (graded if within 5% of the computed time), then run it.
   - **Past rounds:** best times per loop on this device.
   - **The mechanic's question:** one written prompt per round, as in Gear Ratio Lab (four prompts, reworded for the motor; A7 `tl-mech`).
   - **Discovery:** the fastest flat gear is the hardest one that stays under 25 km/h; the 30% pitch needs one of the cassette's biggest cogs even with the motor (32 T or larger).
7. **Guided practice:** `tl-ratio`, `tl-dev`, `tl-speed`, `tl-omega`, `tl-wheel-t`, `tl-tire-f`, `tl-grade`, `tl-motor-t`, `tl-rated-t`, `tl-assist`, `tl-cog`, `tl-cutoff`, `tl-trade`, `tl-write` (A7), plus the Test Loop's own graded cells (`loop-ratio`, `loop-dev`, `loop-speed`, `loop-time`, `loop-predict`) and `tl-mech`.
8. **Knowledge check:** `kc-tl-1`, `kc-tl-2`, `kc-tl-3`.
9. **Independent practice:** **"Gear table"** (`p-tl-speed`): chainring 30, 32 or 34, any of F8's 12 cogs, at 60, 70, 80 or 90 rpm: the bike's speed. 144 sheets.
10. **Completion:** badge **Loop Tuner** (the lesson's items, plus one Test Loop round run to the end on any loop).

### Lesson 4: Tip Point (`phys1.static-equilibrium`)

1. **Hook:** "The TR-1 can climb steeper than a pedal bike. Mika frowns: 'So can it climb steep enough to flip backwards? And on the way down, how hard can a rider brake before going over the bars? NIST worked that out in 1975 (F1).'"
2. **Objectives:** `equilibrium-conditions`, `weight-distribution`, `pitch-over`.
3. **Concepts and explanations:**
   - **Equilibrium.**
     - *Simple:* a bike that isn't speeding up, slowing down or tipping has ΣF = 0 and Στ = 0.
     - *Advanced:* pick the pivot that removes the most unknowns: the rear contact, to find the front wheel's load.
   - **Weight on each wheel.**
     - *Simple:* N_front × wheelbase = mg × b, so N_front = mg × b ÷ wheelbase; the rear carries the rest. The benchmark's rider and frame (F3): 245 N front, 588 N rear.
     - *Advanced:* adding the motor and battery low and forward moves the combined center of mass: x̄ = (85 × 0.30 + 15 × 0.50) ÷ 100 = 0.33 m, H = 0.81 m.
     - *Common errors:* `swapped-wheels`, `mass-for-weight`, `whole-weight`, `unweighted-average`, `added-positions`.
   - **Climbing until the front lifts.**
     - *Simple:* on a steady climb, the front wheel unloads when the center of mass is straight above the rear contact: tan θ = b ÷ H. For the benchmark: 0.3 ÷ 0.9, a 33% grade, right at F9's steepest short pitches. For the TR-1: 40.7%.
     - *Common errors:* `inverted-ratio`, `degrees-for-percent`, `same-value`.
   - **Pitch-over.**
     - *Simple:* hard braking tips the bike about the front contact. NIST: the limit is a/g = ℓ ÷ H (F1), 0.80 g for the benchmark, inside NIST's tabulated 0.70–0.88 g (F2).
     - *Advanced:* on a descent of angle θ, gravity's downhill pull adds to the tipping: a/g = (ℓ/H) cos θ − sin θ (A6). At F9's 35% downhill pitch it falls to 0.425 g; at 50%, 0.268 g.
     - *Common errors:* `inverted-ratio`, `wrong-wheel-distance`, `g-for-ms2`, `ignored-slope`, `slope-added`.
4. **Predict first:** "On a 50% descent, the hardest braking before pitching over is… compared with flat ground." (Bigger / Smaller / The same.) It's revealed on the tip bench.
5. **Worked example: a different bike.**
   - **Given:** 90 kg, wheelbase 1.10 m, center of mass 0.45 m ahead of the rear contact and 1.00 m up.
   - **Front load:** 90 × 9.8 × 0.45 ÷ 1.10 ≈ 361 N.
   - **Front lifts at:** 0.45 ÷ 1.00 = a 45% grade.
   - **Pitch-over on the flat:** ℓ = 1.10 − 0.45 = 0.65 m, so 0.65 ÷ 1.00 = 0.65 g.
6. **Interactive activity: the tip bench.**
   - A side view of the TR-1 on a slope with its center of mass marked, two wheel-load bars, and a vertical line dropped from the center of mass. Controls: slope (−60% to +45%), braking (0 to 1 g, "model"), motor and battery on/off, center-of-mass height (0.7–1.1 m).
   - The load bars change; when the rear (braking) or front (climbing) bar reaches zero, a "tips here" marker shows, and the line from the center of mass passes the contact point. No numbers on the bars.
   - **Discovery:** the dropped line crossing a contact point is exactly where the bike tips; a lower center of mass moves both limits outward.
7. **Guided practice:** `tp-cond`, `tp-front`, `tp-rear`, `tp-ebike-x`, `tp-ebike-front`, `tp-climb`, `tp-climb-e`, `tp-flat-po`, `tp-flat-a`, `tp-nist`, `tp-slope`, `tp-slope-50`, `tp-ebike-po`, `tp-write` (A7).
8. **Knowledge check:** `kc-tp-1`, `kc-tp-2`, `kc-tp-3`.
9. **Independent practice:** **"Load table"** (`p-tp-front`): 70–100 kg (steps of 5), center of mass 0.30–0.45 m ahead of the rear contact (steps of 0.05), wheelbase 1.05–1.20 m (steps of 0.05): the front wheel's load. 112 sheets.
10. **Completion:** badge **Tip Checker**.

### Lesson 5: Spinning Mass (`phys1.rotational-inertia`)

1. **Hook:** "A customer asks: 'Heavier e-bike, heavier wheels: that's why it feels so stable, right? Gyroscopes?' Mika passes it to the student: 'Check the physics, and check the research.'"
2. **Objectives:** `moment-of-inertia`, `rotational-energy`, `angular-momentum`, `bike-stability`.
3. **Concepts and explanations:**
   - **Moment of inertia.**
     - *Simple:* how hard something is to spin up depends on where its mass is: all at the rim, I = mr²; spread like a flat disc, ½mr². The benchmark's rear wheel (2 kg, 0.3 m, F3) has I = 0.12 kg·m²: between the two, so much of its mass is out near the rim.
     - *Common errors:* `not-squared`, `disc-for-ring`, `ring-for-disc`.
   - **Rotational energy.**
     - *Simple:* a rolling wheel has straight-line energy ½mv² and spin energy ½Iω², with ω = v ÷ r. At 5 m/s the rear wheel has 25 J of one and 16.7 J of the other.
     - *Advanced:* both wheels' spin adds 45.2 J to the TR-1's 1250 J at 5 m/s: 3.6% more energy to supply on every speed-up, and more if the rims are heavier.
     - *Common errors:* `forgot-half`, `forgot-square`, `wrong-radius`, `energy-for-percent`, `one-wheel`.
   - **Angular momentum.**
     - *Simple:* L = Iω. With no outside torque, L stays the same: pull mass in (smaller I) and ω goes up.
     - *Advanced:* a model rider in the air (A9) spinning 1.0 rev/s at 15 kg·m² tucks to 10 kg·m²: 15 × 1.0 = 10 × ω, so 1.5 rev/s.
     - *Common errors:* `inverse-flipped`, `energy-for-L`, `linear-for-angular`, `rev-for-rad`.
   - **Why bikes stay up.**
     - *Simple:* a common claim says spinning wheels act as gyroscopes that hold a bike up. Kooijman et al. built a bike whose wheel spin was cancelled, with no gyroscopic effect, and it still balanced itself (F4, F5).
     - *Advanced:* the research says stability comes from "various design variables" working "in complex interacting ways" (F4). Wheel angular momentum can contribute, but it isn't needed.
4. **Predict first:** "Two wheels, same mass: one with heavy rims, one with the mass near the hub. Which spins up more easily?" (The hub one / The rim one / The same.) It's revealed on the spin-up bench.
5. **Worked example: a different wheel.**
   - **Given:** a 1.5 kg wheel of radius 0.35 m, treated as a ring, at 6.0 m/s.
   - **I:** 1.5 × 0.35² ≈ 0.184 kg·m². **ω:** 6.0 ÷ 0.35 ≈ 17.1 rad/s.
   - **Spin energy:** ½ × 0.184 × 17.1² ≈ 27.0 J.
6. **Interactive activity: the spin-up bench.**
   - Two wheels side by side with the same mass and a slider moving mass between hub and rim; the same torque spins both up. A spinning-rider figure with a tuck/open toggle (model values shown as "model"). A "claim card" panel for the stability claims, with the research summary (F4, F5) beside it.
   - **Discovery:** the rim-heavy wheel lags; the tuck spins faster; the gyroscope claim doesn't survive the research.
7. **Guided practice:** `sm-ring`, `sm-disc`, `sm-bench`, `sm-rim`, `sm-omega`, `sm-ke-rot`, `sm-ke-lin`, `sm-ke-front`, `sm-share`, `sm-l-wheel`, `sm-tuck`, `sm-tuck-l`, `sm-gyro`, `sm-heavy`, `sm-write` (A7).
8. **Knowledge check:** `kc-sm-1`, `kc-sm-2`, `kc-sm-3`.
9. **Independent practice:** **"Spin table"** (`p-sm-ke`): I = 0.08–0.16 kg·m² (steps of 0.02) at ω = 10–25 rad/s (steps of 2.5): KE_rot. 35 sheets.
10. **Completion:** badge **Spin Keeper**.

## A7. Question bank (every question)

- **Number answers** are typed with their unit. They're accepted within ±1% (at least ±0.01) in any unit of the right kind: rpm, rev/s and Hz are one kind (frequency); rad/s is angular velocity (rpm isn't accepted there); m/s, km/h and mph are velocity; N·m is torque (B2); rad/s² is angular acceleration; kg·m² moment of inertia; kg·m²/s angular momentum. The prompt asks for three significant figures where the answer isn't exact.
- **"Number" items** are plain numbers (ratios, percent grades, g's, and conversions where typing the given value with a unit would otherwise be "right": `sr-engage-rad`, `sr-quarter`, `sr-cad-revs`, `sr-cut-ms`).
- **Missing units** get "Add the unit (for example N·m)." and aren't counted as a try. **A unit of the wrong kind** is wrong, code `wrong-unit` (68 J for a torque; 7.33 Hz for an angular velocity).
- **Rounded model values:** where a prompt shows a rounded value (3.13 rad/s², 3.545 m, 4.73 m/s, 106.3 N·m, 0.718, 833 N, 245 N, 0.33 m and 0.81 m, 0.69 m), the key is computed from the value shown, and A10 checks it's inside the exact key's window.
- Every drawing an item refers to is on screen with it. Choice options are shuffled; the right one is listed first here.
- Every prompt citing a real number names its source on screen (e.g. "the data sheet (R2)" as "a published motor data sheet").

### Lesson 1: Spin Rates

| ID | Skill | Level | Type | Prompt | Answer | Hints 1 → 3 | Solution | Traps (value → code → feedback) |
|---|---|---|---|---|---|---|---|---|
| `sr-engage` | angle-units | Foundation | quantity | A freehub has 36 engagement points around one turn (F11). How many degrees between points? | 10.0° | 1. A full turn is 360°. 2. Share it between the points. 3. 360 ÷ 36. | 360° ÷ 36 = 10°. | 36 → `points-for-angle` → "That's the number of points, not the angle." · 0.175 → `radians-for-degrees` → "That's radians. The question asks for degrees." |
| `sr-engage-rad` | angle-units | Foundation | number | That 10° gap, in radians? | 0.175 | 1. 180° = π rad. 2. Multiply by π/180. 3. 10 × π ÷ 180. | 10 × π ÷ 180 ≈ 0.175 rad. | 10 → `same-value` → "Convert: ×π/180." · 573 → `inverted-conversion` → "That's ×180/π: the other way." |
| `sr-engage-54` | angle-units | Application | quantity | A 54-tooth kit replaces the 36 (F11). The new gap in degrees? | 6.67° | 1. Same idea, more points. 2. 360 ÷ 54. 3. Smaller than 10°. | 360 ÷ 54 ≈ 6.67° (F11 prints 6.7°). | 10 → `same-value` · 54 → `points-for-angle` |
| `sr-quarter` | angle-units | Foundation | number | The crank turns a quarter of a turn. How many radians? | 1.57 | 1. A turn is 2π rad. 2. A quarter of that. 3. π ÷ 2. | π/2 ≈ 1.57 rad. | 90 → `same-value` → "That's degrees." · 0.25 → `revs-for-radians` → "That's turns." |
| `sr-cad-revs` | angular-speed | Foundation | number | The motor's peak power is at a cadence of 70 rpm (R2). How many revolutions per second? | 1.17 | 1. A minute is 60 s. 2. Divide. 3. 70 ÷ 60. | 70 ÷ 60 ≈ 1.17 rev/s. | 70 → `same-value` · 4200 → `multiplied-60` → "Per second is fewer than per minute: divide." |
| `sr-cad-rad` | angular-speed | Foundation | quantity | 70 rpm as an angular velocity, in rad/s? | 7.33 rad/s | 1. One turn is 2π rad. 2. rev/s × 2π. 3. 1.167 × 2π. | 70 × 2π ÷ 60 ≈ 7.33 rad/s. | 1.17 → `rev-for-rad` → "That's turns per second. ×2π." · 440 → `forgot-60` → "rpm is per minute: ÷60." · 3.67 → `pi-not-2pi` → "A full turn is 2π rad." |
| `sr-cut-ms` | linear-angular | Foundation | number | The EU limit is 25 km/h (R1). How many metres per second? | 6.94 | 1. 1 km/h = 1000 m ÷ 3600 s. 2. Divide by 3.6. 3. 25 ÷ 3.6. | 25 ÷ 3.6 ≈ 6.94 m/s. | 25 → `same-value` · 90 → `inverted-conversion` → "Divide by 3.6, don't multiply." |
| `sr-cut-omega` | linear-angular | Application | quantity | A 29er wheel is 2.326 m around (F10), radius 0.370 m. At 6.94 m/s, its angular velocity? | 18.8 rad/s | 1. v = ωr. 2. ω = v ÷ r. 3. 6.944 ÷ 0.370. | 6.944 ÷ 0.3702 ≈ 18.8 rad/s. | 2.57 → `multiplied` → "ω = v ÷ r." · 2.99 → `rev-for-rad` → "That's v ÷ C: turns per second." · 9.38 → `diameter-for-radius` → "Use the radius, not the diameter." |
| `sr-cut-rpm` | angular-speed | Application | quantity | That wheel spin, 18.8 rad/s, in rpm? | 179 rpm (2.99 rev/s) | 1. ÷2π gives rev/s. 2. ×60 gives rpm. 3. 18.76 × 60 ÷ 2π. | ≈ 179 rpm. | 18.8 rpm → `rad-for-rev` → "That's rad/s with an rpm label." · 1126 rpm → `forgot-2pi` → "Divide by 2π first." |
| `sr-gear-cad` | linear-angular | Application | quantity | In 32 × 14, the crank turns 14/32 as fast as the wheel. At the cut-off (wheel 179 rpm), the crank's cadence? | 78.4 rpm | 1. Crank = wheel × cog ÷ ring. 2. 179.1 × 14 ÷ 32. 3. Under the wheel's rate. | 179.1 × 14 ÷ 32 ≈ 78.4 rpm. | 409 → `ratio-upside-down` → "The crank turns slower: × cog ÷ ring." · 179 → `wheel-for-crank` |
| `sr-gear-50` | linear-angular | Challenge | quantity | In the easiest gear, 32 × 50 (F7, F8), at 70 rpm, how fast does the bike go? | 1.74 m/s | 1. Wheel rpm = 70 × 32 ÷ 50. 2. Turns per second × 2.326 m. 3. 44.8 ÷ 60 × 2.326. | 44.8 rpm → 0.747 rev/s → × 2.326 ≈ 1.74 m/s (6.25 km/h). | 4.24 → `ratio-upside-down` · 104 → `forgot-60` |
| `sr-us` | angular-speed | Challenge | quantity | The US limit is under 20 mph (R3), 8.94 m/s. The wheel's rpm there? | 231 rpm | 1. ω = v ÷ r. 2. Then to rpm. 3. 8.941 ÷ 0.3702 × 60 ÷ 2π. | 24.15 rad/s ≈ 231 rpm. | 24.2 rpm → `rad-for-rev` · 179 → `same-value` → "That's the EU limit." |
| `sr-alpha-crank` | angular-acceleration | Foundation | quantity | From a standstill, the crank reaches 7.33 rad/s in 2.0 s. Its angular acceleration? | 3.67 rad/s² | 1. α = Δω ÷ Δt. 2. 7.33 ÷ 2.0. 3. Units rad/s². | ≈ 3.67 rad/s². | 14.7 → `multiplied` · 0.273 → `inverted-rate` |
| `sr-alpha-wheel` | angular-acceleration | Application | quantity | The wheel goes from 0 to 18.8 rad/s (the cut-off) in 6.0 s. α? | 3.13 rad/s² | 1. Δω ÷ Δt. 2. 18.76 ÷ 6.0. 3. rad/s². | ≈ 3.13 rad/s². | 113 → `multiplied` · 1.16 → `linear-for-angular` → "That's the speed's change: use ω." |
| `sr-alpha-a` | angular-acceleration | Challenge | quantity | With α = 3.13 rad/s² and r = 0.370 m, the bike's acceleration? | 1.16 m/s² | 1. a = αr. 2. 3.13 × 0.370. 3. m/s². | ≈ 1.16 m/s². | 8.45 → `inverted-rate` → "a = αr, not α ÷ r." · 3.13 → `angular-for-linear` |
| `sr-write` | linear-angular | Application | written | Mika asked: "70 rpm and 25 km/h: same thing?" Explain how each is a spin rate, and why the TR-1's easiest gears can't reach the cut-off. | — (model answer: cadence is the crank's spin, the cut-off is the wheel's; the gears link them, and in big cogs the crank would need far more than any rider's cadence) | — | — | — |
| `kc-sr-1` | angular-speed | Foundation | quantity | 120 rpm in rad/s? *(Addendum 1)* | 12.6 rad/s | | 120 × 2π ÷ 60. | 2.0 → `rev-for-rad` · 754 → `forgot-60` |
| `kc-sr-2` | linear-angular | Foundation | quantity | A wheel of radius 0.35 m spins at 20 rad/s. The bike's speed? | 7.00 m/s | | 20 × 0.35. | 57.1 → `inverted-rate` |
| `kc-sr-3` | angular-acceleration | Foundation | quantity | 0 to 12 rad/s in 4.0 s. α? | 3.00 rad/s² | | 12 ÷ 4.0. | 48 → `multiplied` |
| `kc-sr-4` | angle-units | Foundation | choice | One full turn is… | 2π rad | | | π rad / 360 rad / 1 rad → "One turn = 360° = 2π rad." |

### Lesson 2: Crank Torque

| ID | Skill | Level | Type | Prompt | Answer | Hints 1 → 3 | Solution | Traps |
|---|---|---|---|---|---|---|---|---|
| `ct-90` | torque | Foundation | quantity | A test rider pushes 400 N (model value) straight down on a 170 mm crank (F7) held level. The torque? | 68.0 N·m | 1. τ = rF sin θ. 2. Level: θ = 90°, sin = 1. 3. 0.170 × 400. | 0.170 m × 400 N = 68.0 N·m. | 68000 → `mm-not-m` → "Put the crank in metres." · 2353 → `divided` → "Multiply r and F." |
| `ct-tdc` | crank-torque | Foundation | choice | The crank points straight up and the push is straight down. The torque is… | zero: the push points straight through the pivot | 1. What's θ? 2. sin 0° = 0. 3. F6: "minimal torque" at the dead centres. | θ = 0°, so τ = 0. | the most / half / the same → "Look at the angle between crank and push." |
| `ct-30` | crank-torque | Application | quantity | The same 400 N push with the crank 30° past the top (the angle between crank and push is 30°, as drawn). The torque? | 34.0 N·m | 1. τ = rF sin θ. 2. sin 30° = 0.5. 3. 68.0 × 0.5. | 0.170 × 400 × 0.5 = 34.0 N·m. | 68 → `ignored-angle` → "Only the perpendicular part turns the crank." · 58.9 → `cos-for-sin` → "Use sin θ." |
| `ct-shape` | crank-torque | Application | choice | Pushing straight down all the way round, where is the torque biggest? | with the crank level and forward (90° past the top) | 1. sin θ is largest at 90°. 2. F6: "nearly sinusoidal". 3. Not at the top or bottom. | sin 90° = 1. | top / bottom / everywhere the same → "F6: least at the dead centres." |
| `ct-175` | torque | Application | quantity | The same 400 N, level, on a 175 mm crank (F7's longest)? | 70.0 N·m | 1. τ = rF. 2. A longer r. 3. 0.175 × 400. | 70.0 N·m. | 68 → `same-value` · 70000 → `mm-not-m` |
| `ct-155` | torque | Application | quantity | On a 155 mm crank, what level push gives the same 68.0 N·m? | 439 N | 1. F = τ ÷ r. 2. 68 ÷ 0.155. 3. More than 400 N. | ≈ 439 N. | 10.5 → `multiplied` · 400 → `same-crank` → "The crank is shorter: it takes more push." |
| `ct-motor-push` | torque | Challenge | quantity | The motor's maximum is 85 N·m (R2). What level push on a 170 mm crank gives the same torque? | 500 N | 1. F = τ ÷ r. 2. 85 ÷ 0.170. 3. In newtons. | 500 N. | 14.5 → `multiplied` · 85 → `torque-for-force` → "That's a torque; find the force." |
| `ct-ma-def` | mechanical-advantage | Foundation | choice | A machine's mechanical advantage is… | output force ÷ input force | 1. How many times the force is multiplied. 2. Output over input. 3. | | the others → "MA = F_out ÷ F_in." |
| `ct-ma-low` | mechanical-advantage | Application | number | Pedal to tire in 32 × 50: MA = (0.170 ÷ 0.370) × (50 ÷ 32). Its value? | 0.718 | 1. The crank-to-wheel lever. 2. Times the gear's cog ÷ ring. 3. 0.459 × 1.5625. | ≈ 0.718. | 0.294 → `ratio-upside-down` · 1.56 → `forgot-lever` · 0.459 → `forgot-gears` |
| `ct-ma-high` | mechanical-advantage | Application | number | And in 32 × 10? | 0.144 | 1. Same lever. 2. × 10 ÷ 32. 3. | ≈ 0.144. | 1.47 → `ratio-upside-down` · 0.313 → `forgot-lever` |
| `ct-tire` | mechanical-advantage | Application | quantity | A 400 N push in 32 × 50 (MA 0.718). The force at the tire? | 287 N | 1. F_out = MA × F_in. 2. 0.718 × 400. 3. Less than the push. | ≈ 287 N. | 557 → `divided` · 400 → `same-value` |
| `ct-ma-lt1` | mechanical-advantage | Challenge | choice | Every gear's MA is under 1. Why is that still useful? | it trades force for distance: the tire moves much farther than the pedal | 1. Work in = work out (ideally). 2. Force × distance. 3. | | badly designed / multiplies force / descents only → "Small force × long distance = big force × short distance." |
| `ct-write` | crank-torque | Application | written | Explain to Mika why the push does nothing at the top of the stroke, and why a 400 N push becomes only a few hundred newtons at the tire. | — | — | — | — |
| `kc-ct-1` | torque | Foundation | quantity | 250 N, level, on a 165 mm crank. τ? | 41.3 N·m | | 0.165 × 250. | 41250 → `mm-not-m` |
| `kc-ct-2` | crank-torque | Foundation | quantity | The same at 30° from the top? | 20.6 N·m | | × sin 30°. | 41.3 → `ignored-angle` |
| `kc-ct-3` | mechanical-advantage | Foundation | number | A lever with a 0.60 m effort arm and a 0.15 m load arm. MA? | 4.00 | | 0.60 ÷ 0.15. | 0.25 → `ratio-upside-down` |

### Lesson 3: Test Loop

| ID | Skill | Level | Type | Prompt | Answer | Hints 1 → 3 | Solution | Traps |
|---|---|---|---|---|---|---|---|---|
| `tl-ratio` | gear-ratio | Foundation | number | The gear ratio of 32 × 21? | 1.52 | 1. Ring ÷ cog. 2. 32 ÷ 21. 3. Wheel turns per crank turn. | ≈ 1.52. | 0.656 → `ratio-upside-down` |
| `tl-dev` | drivetrain | Foundation | quantity | How far does the TR-1 roll per crank turn in 32 × 21? | 3.54 m | 1. Wheel turns × circumference. 2. 1.524 × 2.326. 3. In metres. | ≈ 3.54 m. | 1.52 → `ratio-for-distance` · 0.564 → `radius-for-circumference` |
| `tl-speed` | drivetrain | Application | quantity | 3.545 m per crank turn at 80 rpm. Speed? | 4.73 m/s | 1. Distance per turn × turns per second. 2. 80 ÷ 60. 3. 3.545 × 1.333. | ≈ 4.73 m/s (17.0 km/h). | 284 → `forgot-60` |
| `tl-omega` | angular-velocity | Application | quantity | At 4.73 m/s, the wheel's angular velocity? | 12.8 rad/s | 1. ω = v ÷ r. 2. 4.73 ÷ 0.370. 3. | ≈ 12.8 rad/s. | 2.03 → `rev-for-rad` · 1.75 → `multiplied` |
| `tl-wheel-t` | wheel-torque | Foundation | quantity | 68.0 N·m at the crank in 32 × 50. Torque at the wheel? | 106 N·m | 1. × cog ÷ ring. 2. 68 × 50 ÷ 32. 3. Bigger: an easy gear. | ≈ 106 N·m. | 43.5 → `ratio-upside-down` · 68 → `same-value` |
| `tl-tire-f` | wheel-torque | Application | quantity | 106.3 N·m at a 0.370 m wheel. The forward force at the tire? | 287 N | 1. F = τ ÷ r. 2. 106.3 ÷ 0.370. 3. Matches ct-tire. | ≈ 287 N. | 39.3 → `multiplied` · 45.7 → `circumference-for-radius` |
| `tl-grade` | gear-choice | Foundation | quantity | The TR-1 and rider, 100 kg (model), on a 25% grade (inside F9's short pitches). Gravity's pull down the slope? | 238 N | 1. θ = tan⁻¹ 0.25. 2. F = mg sin θ. 3. 980 × sin 14.04°. | ≈ 238 N. | 245 → `tan-for-sin` → "25% is tan θ; you need sin θ." · 980 → `weight-for-slope` · 25 → `mass-for-weight` |
| `tl-motor-t` | angular-velocity | Application | quantity | The data sheet: 600 W at 70 rpm (R2). The motor's torque there? | 81.9 N·m | 1. P = τω. 2. ω = 7.33 rad/s. 3. 600 ÷ 7.33. | ≈ 81.9 N·m, under the 85 N·m maximum. | 8.57 → `rpm-for-rad` → "Turn rpm into rad/s first." · 4398 → `multiplied` |
| `tl-rated-t` | angular-velocity | Application | quantity | The rated continuous output, 250 W (R1, R2), at 70 rpm, as torque? | 34.1 N·m | 1. Same method. 2. 250 ÷ 7.33. 3. | ≈ 34.1 N·m. | 3.57 → `rpm-for-rad` · 81.9 → `peak-for-rated` → "Use the rated 250 W." |
| `tl-assist` | drivetrain | Challenge | quantity | A model rider gives 150 W at 60 rpm; the motor adds 340% (R2): 510 W. The total crank torque? | 105 N·m | 1. ω = 6.28 rad/s. 2. (150 + 510) ÷ ω. 3. Motor under 85 N·m? Yes. | 23.9 + 81.2 ≈ 105 N·m. | 23.9 → `forgot-motor` · 81.2 → `motor-only` · 119 → `peak-for-support` → "The motor gives 3.4 × 150 W, not 600 W." |
| `tl-cog` | gear-choice | Challenge | choice | On the 25% Quarry pitch the tire must push 263 N (238 N + 25 N model). With 105 N·m at the crank and a 32 T ring, the smallest cog that turns? | 32 teeth | 1. cog ≥ 32 × 263 × 0.370 ÷ 105. 2. ≈ 29.6. 3. The next cog on the cassette. | 29.6 → the 32 T cog. | 24 / 28 / 36 → "Find the minimum, then the next cog up." |
| `tl-cutoff` | gear-choice | Application | choice | On a flat at 90 rpm with a 32 T ring, which is the fastest cog that keeps the motor on (≤ 25 km/h)? | 18 teeth | 1. Speed = 2.326 × 32/cog × 1.5. 2. Try 16 and 18. 3. 16 → 6.98 m/s, just over. | 18 T: 6.20 m/s. | 14 / 16 / 21 → "Check each against 6.94 m/s." |
| `tl-trade` | gear-choice | Foundation | choice | Shifting to a bigger cog at the same cadence gives… | more torque at the wheel, but a slower speed for the same cadence | 1. τ × cog ÷ ring. 2. Speed ∝ ring ÷ cog. 3. P = τω. | | the others → "Torque and speed trade; power stays." |
| `tl-write` | gear-choice | Application | written | Explain to Mika why the TR-1's fastest flat gear isn't its hardest gear. | — | — | — | — |
| `tl-mech` | gear-choice | Application | written | (Test Loop) one of four prompts per round, Gear Ratio Lab's "mechanic's question" reworded: a 34 T ring vs the rival; the slowest section (gear, cadence or length?); why a bigger cog helps on climbs but not on flats; whether a higher cadence beats the cut-off (B3). | — | — | — | — |
| `kc-tl-1` | gear-ratio | Foundation | number | 34 × 17. Ratio? | 2.00 | | 34 ÷ 17. | 0.5 → `ratio-upside-down` |
| `kc-tl-2` | drivetrain | Foundation | quantity | Ratio 2.00, wheel 2.326 m around. Distance per crank turn? | 4.65 m | | 2 × 2.326. | 0.740 → `radius-for-circumference` |
| `kc-tl-3` | wheel-torque | Foundation | quantity | 50 N·m at the crank, 32 × 40. Wheel torque? | 62.5 N·m | | 50 × 40 ÷ 32. | 40 → `ratio-upside-down` |

**The Test Loop's graded cells** (generated from the student's own setup; keys from the model in A5):

| Kind | Skill | What the student fills in | Key | Window |
|---|---|---|---|---|
| `loop-ratio` | gear-ratio | each section's ratio | ring ÷ cog | ±1% |
| `loop-dev` | drivetrain | distance per crank turn (m) | 2.326 × ratio | ±1% |
| `loop-speed` | drivetrain | speed (m/s; km/h and mph accepted) | dev × cadence ÷ 60 (the pedalled speed, before any walking) | ±1% |
| `loop-time` | drivetrain | section time (s; min accepted) | length ÷ speed, using the walking pace if the gear doesn't turn | ±1% |
| `loop-predict` | gear-choice | the new total after one change | the model's total, shift penalties included | ±5% |

### Lesson 4: Tip Point

| ID | Skill | Level | Type | Prompt | Answer | Hints 1 → 3 | Solution | Traps |
|---|---|---|---|---|---|---|---|---|
| `tp-cond` | equilibrium-conditions | Foundation | choice | A bike standing still on level ground is in equilibrium. That means… | the forces add to zero and the torques add to zero | 1. Not moving. 2. Not turning. 3. Both. | | forces only / torques only / must be moving → "Both: ΣF = 0 and Στ = 0." |
| `tp-front` | weight-distribution | Foundation | quantity | The benchmark's rider and frame (F3): 85 kg, center of mass 0.30 m ahead of the rear contact, wheelbase 1.02 m. The front wheel's load? | 245 N | 1. Torques about the rear contact. 2. N_front × 1.02 = mg × 0.30. 3. 833 × 0.30 ÷ 1.02. | ≈ 245 N. | 588 → `swapped-wheels` · 25 → `mass-for-weight` |
| `tp-rear` | weight-distribution | Foundation | quantity | The weight is 833 N and the front carries 245 N. The rear? | 588 N | 1. ΣF = 0. 2. 833 − 245. 3. | 588 N. | 833 → `whole-weight` · 245 → `swapped-wheels` |
| `tp-ebike-x` | equilibrium-conditions | Application | quantity | Add the TR-1's motor and battery: 15 kg at 0.50 m (model, B4). Combined center of mass, distance ahead of the rear contact? | 0.330 m | 1. Weighted average. 2. (85 × 0.30 + 15 × 0.50) ÷ 100. 3. Closer to 0.30. | 0.330 m. | 0.40 → `unweighted-average` · 0.80 → `added-positions` |
| `tp-ebike-front` | weight-distribution | Application | quantity | The TR-1, 100 kg with its center of mass 0.33 m ahead of the rear contact. Front load? | 317 N | 1. Same method. 2. 980 × 0.33 ÷ 1.02. 3. | ≈ 317 N. | 663 → `swapped-wheels` · 245 → `same-value` |
| `tp-climb` | equilibrium-conditions | Application | number | Rider and frame alone (b = 0.30 m, H = 0.90 m), on a steady climb. The grade, in percent, where the front wheel unloads? | 33.3 | 1. The center of mass sits above the rear contact. 2. tan θ = b ÷ H. 3. × 100 for percent. | 0.30 ÷ 0.90 = 33.3%. | 300 → `inverted-ratio` · 18.4 → `degrees-for-percent` → "That's degrees; the grade is tan θ × 100." |
| `tp-climb-e` | equilibrium-conditions | Challenge | number | The TR-1: b = 0.33 m, H = 0.81 m. The grade where its front unloads? | 40.7 | 1. Same. 2. 0.33 ÷ 0.81. 3. Steeper than without the motor. | ≈ 40.7%: past F9's steepest short pitches. | 33.3 → `same-value` · 245 → `inverted-ratio` |
| `tp-flat-po` | pitch-over | Foundation | number | NIST's pitch-over limit is a/g = ℓ ÷ H (F1). For rider and frame alone, ℓ = 1.02 − 0.30 = 0.72 m and H = 0.90 m. The limit, in g? | 0.800 | 1. ℓ is the front axle to the center of mass. 2. 0.72 ÷ 0.90. 3. | 0.800 g. | 1.25 → `inverted-ratio` · 0.333 → `wrong-wheel-distance` → "Use the distance to the front wheel." |
| `tp-flat-a` | pitch-over | Foundation | quantity | 0.800 g in m/s²? | 7.84 m/s² | 1. × 9.8. 2. 0.8 × 9.8. 3. | 7.84 m/s². | 0.8 → `g-for-ms2` · 12.3 → `divided` |
| `tp-nist` | pitch-over | Application | choice | NIST's tables give pitch-over at about 0.70–0.88 g for different bicycles (F2). Which pitches over at a gentler deceleration? | the bike with the higher center of mass | 1. ℓ ÷ H. 2. Bigger H. 3. Smaller limit. | | lower CoM / heavier rider always / neither → "a/g = ℓ ÷ H." |
| `tp-slope` | pitch-over | Challenge | number | Down a 35% pitch (F9's steepest for Class 2 downhill-only segments), the limit is a/g = (ℓ/H) cos θ − sin θ. For rider and frame alone (ℓ/H = 0.8)? | 0.425 | 1. θ = tan⁻¹ 0.35. 2. 0.8 cos θ − sin θ. 3. 0.755 − 0.330. | ≈ 0.425 g. | 0.8 → `ignored-slope` · 1.09 → `slope-added` → "Downhill, gravity adds to the tipping: subtract." |
| `tp-slope-50` | pitch-over | Challenge | number | And down a 50% pitch (F9's steepest, Class 1 downhill-only)? | 0.268 | 1. θ = tan⁻¹ 0.5. 2. Same formula. 3. | ≈ 0.268 g. | 0.8 → `ignored-slope` · 1.16 → `slope-added` |
| `tp-ebike-po` | pitch-over | Application | number | The TR-1 on the flat: ℓ = 0.69 m, H = 0.81 m. Limit? | 0.852 | 1. ℓ ÷ H. 2. 0.69 ÷ 0.81. 3. | ≈ 0.852 g: the low motor helps. | 0.8 → `same-value` · 1.17 → `inverted-ratio` |
| `tp-write` | pitch-over | Application | written | Mika asked: "Can the TR-1 flip backwards on a climb, and does the weight help or hurt braking?" Answer with your numbers. | — | — | — | — |
| `kc-tp-1` | weight-distribution | Foundation | quantity | 90 kg, center of mass 0.40 m ahead of the rear contact, wheelbase 1.10 m. Front load? | 321 N | | 882 × 0.40 ÷ 1.10. | 561 → `swapped-wheels` |
| `kc-tp-2` | pitch-over | Foundation | number | ℓ = 0.60 m, H = 1.00 m, flat. Limit in g? | 0.600 | | 0.60 ÷ 1.00. | 1.67 → `inverted-ratio` |
| `kc-tp-3` | pitch-over | Foundation | choice | As a descent gets steeper, the hardest braking before pitching over… | falls | | | rises / same / impossible → "a/g = (ℓ/H) cos θ − sin θ." |

### Lesson 5: Spinning Mass

| ID | Skill | Level | Type | Prompt | Answer | Hints 1 → 3 | Solution | Traps |
|---|---|---|---|---|---|---|---|---|
| `sm-ring` | moment-of-inertia | Foundation | quantity | The benchmark's rear wheel is 2 kg with radius 0.30 m (F3). If all its mass were at the rim, I? | 0.180 kg·m² | 1. Ring: I = mr². 2. 2 × 0.30². 3. kg·m². | 0.180 kg·m². | 0.60 → `not-squared` · 0.09 → `disc-for-ring` |
| `sm-disc` | moment-of-inertia | Foundation | quantity | If it were a flat disc instead, I = ½mr²? | 0.0900 kg·m² | 1. Half the ring's. 2. 0.5 × 0.18. 3. | 0.0900 kg·m². | 0.18 → `ring-for-disc` · 0.30 → `not-squared` |
| `sm-bench` | moment-of-inertia | Application | choice | The benchmark gives this wheel I = 0.12 kg·m² (F3). Compared with the ring and the disc… | between the two: much of its mass is out near the rim | 1. 0.09 < 0.12 < 0.18. 2. Closer to which? 3. | | more than a ring / less than a disc / exactly a ring → "Compare the three numbers." |
| `sm-rim` | moment-of-inertia | Application | choice | Same mass, same torque: which wheel spins up more easily? | the wheel with the mass near the hub | 1. Smaller I. 2. α = τ ÷ I. 3. | | rim / same / bigger → "Mass far out makes I bigger." |
| `sm-omega` | rotational-energy | Foundation | quantity | That rear wheel (radius 0.30 m) rolling at 5.0 m/s. ω? | 16.7 rad/s | 1. ω = v ÷ r. 2. 5 ÷ 0.30. 3. | ≈ 16.7 rad/s. | 1.5 → `multiplied` · 2.65 → `rev-for-rad` |
| `sm-ke-rot` | rotational-energy | Application | quantity | Its spin energy, with I = 0.12 kg·m²? | 16.7 J | 1. ½Iω². 2. 0.5 × 0.12 × 16.67². 3. | ≈ 16.7 J. | 33.3 → `forgot-half` · 1.0 → `forgot-square` |
| `sm-ke-lin` | rotational-energy | Foundation | quantity | Its straight-line energy, ½mv², at 5.0 m/s? | 25.0 J | 1. ½ × 2 × 5². 2. 3. | 25.0 J. | 50 → `forgot-half` · 5 → `forgot-square` |
| `sm-ke-front` | rotational-energy | Application | quantity | The front wheel (I = 0.28 kg·m², r = 0.35 m, F3) at 5.0 m/s. Spin energy? | 28.6 J | 1. ω = 5 ÷ 0.35. 2. ½Iω². 3. | ≈ 28.6 J. | 38.9 → `wrong-radius` · 57.1 → `forgot-half` |
| `sm-share` | rotational-energy | Challenge | number | Both wheels' spin, 45.2 J, on top of the 100 kg TR-1's ½mv² = 1250 J at 5 m/s. As a percentage of 1250 J? | 3.62 | 1. 45.24 ÷ 1250. 2. × 100. 3. | ≈ 3.62%. | 45.2 → `energy-for-percent` · 1.33 → `one-wheel` |
| `sm-l-wheel` | angular-momentum | Foundation | quantity | The rear wheel's angular momentum at 16.7 rad/s? | 2.00 kg·m²/s | 1. L = Iω. 2. 0.12 × 16.67. 3. | 2.00 kg·m²/s. | 16.7 → `energy-for-L` · 10 → `linear-for-angular` |
| `sm-tuck` | angular-momentum | Application | quantity | A model rider and bike in the air (A9) spin at 1.0 rev/s with I = 15 kg·m², then tuck to 10 kg·m². New spin rate? | 1.50 rev/s | 1. L stays the same. 2. 15 × 1.0 = 10 × f. 3. | 1.50 rev/s. | 0.667 → `inverse-flipped` · 1.0 → `same-value` |
| `sm-tuck-l` | angular-momentum | Application | quantity | Their angular momentum before the tuck (1.0 rev/s, 15 kg·m²)? | 94.2 kg·m²/s | 1. ω in rad/s. 2. 15 × 2π. 3. | ≈ 94.2 kg·m²/s. | 15 → `rev-for-rad` · 296 → `energy-for-L` |
| `sm-gyro` | bike-stability | Application | choice | Claim: "A moving bike stays up only because its spinning wheels act as gyroscopes." What does the research say (F4, F5)? | not supported: a bike built with no gyroscopic effect still balanced itself | 1. What did they build? 2. Wheel spin cancelled. 3. Did it balance? | | the others → "F4: counter-rotating wheels, and it still recovered." |
| `sm-heavy` | bike-stability | Challenge | choice | Claim: "The TR-1's heavier wheels carry more angular momentum, so it must be more stable." | not supported: stability comes from several design variables working together, not mainly from wheel spin | 1. F4's last sentence. 2. "complex interacting ways". 3. | | the others → "Angular momentum isn't needed (F4, F5)." |
| `sm-write` | bike-stability | Application | written | Answer the customer: heavier e-bike, heavier wheels, gyroscopes? Use the energy, the angular momentum and the research. | — | — | — | — |
| `kc-sm-1` | moment-of-inertia | Foundation | quantity | A 1.0 kg ring of radius 0.40 m. I? | 0.160 kg·m² | | 1.0 × 0.4². | 0.4 → `not-squared` |
| `kc-sm-2` | rotational-energy | Foundation | quantity | I = 0.10 kg·m² at 20 rad/s. KE_rot? | 20.0 J | | ½ × 0.1 × 400. | 40 → `forgot-half` |
| `kc-sm-3` | angular-momentum | Foundation | quantity | I = 0.20 kg·m² at 10 rad/s. L? | 2.00 kg·m²/s | | 0.2 × 10. | 10 → `energy-for-L` |

### Independent practice sheets

| Sheet | Lesson | Skill | Space | Count | Answer | Traps |
|---|---|---|---|---|---|---|
| `p-sr-wheel` | 1 | linear-angular | v 2.0–9.0 m/s (0.5) × r 0.30, 0.35, 0.37 m | 45 | v ÷ r (rad/s) | vr → `multiplied` · v/(2πr) → `rev-for-rad` |
| `p-ct-torque` | 2 | torque | F 200–500 N (50) × L 155–175 mm (F7) × θ 30°, 60°, 90°, 120° | 140 | LF sin θ (N·m) | LF → `ignored-angle` · LF\|cos θ\| → `cos-for-sin` · at 90°, LF × 1000 → `mm-not-m` |
| `p-tl-speed` | 3 | drivetrain | ring 30/32/34 × F8's 12 cogs × 60/70/80/90 rpm | 144 | 2.326 × ring/cog × cad/60 (m/s) | no ÷60 → `forgot-60` · cog/ring → `ratio-upside-down` (not offered when ring = cog) |
| `p-tp-front` | 4 | weight-distribution | m 70–100 kg (5) × b 0.30–0.45 m (0.05) × w 1.05–1.20 m (0.05) | 112 | mgb ÷ w (N) | mg − that → `swapped-wheels` · mb/w → `mass-for-weight` |
| `p-sm-ke` | 5 | rotational-energy | I 0.08–0.16 kg·m² (0.02) × ω 10–25 rad/s (2.5) | 35 | ½Iω² (J) | Iω² → `forgot-half` · ½Iω → `forgot-square` |

### Final certification (15 items; four rounds, A to D, the same items with new numbers)

| ID | Lesson | Skill | Level | Prompt (round numbers in braces) | Answer | Traps |
|---|---|---|---|---|---|---|
| `f-sr-cad` | 1 | `angular-speed` | Foundation | A cadence of {n} rpm, in rad/s? | {2πn/60} rad/s | n/60 → `rev-for-rad` · 2πn → `forgot-60` |
| `f-sr-omega` | 1 | `linear-angular` | Foundation | A wheel of radius {r} m at {v} m/s. ω? | {v/r} rad/s | vr → `multiplied` · r/v → `inverted-rate` |
| `f-sr-alpha` | 1 | `angular-acceleration` | Application | 0 to {ω} rad/s in {t} s. α? | {ω/t} rad/s² | ωt → `multiplied` · t/ω → `inverted-rate` |
| `f-ct-torque` | 2 | `torque` | Foundation | {F} N, level, on a {L} m crank. τ? | {LF} N·m | ×1000 → `mm-not-m` · F/L → `divided` |
| `f-ct-crank` | 2 | `crank-torque` | Application | {F} N at {θ}° between crank and push, on a {L} m crank. τ? | {LF sin θ} N·m | LF → `ignored-angle` · LF\|cos θ\| → `cos-for-sin` |
| `f-ct-ma` | 2 | `mechanical-advantage` | Application | A {F} N push in {ring} × {cog} (170 mm crank, 0.370 m wheel). Force at the tire? | {F × (0.170/0.370) × cog/ring} N | ÷ MA → `divided` · ring/cog → `ratio-upside-down` |
| `f-tl-dev` | 3 | `drivetrain` | Foundation | {ring} × {cog} on a 2.326 m wheel. Distance per crank turn? | {2.326 ring/cog} m | ratio → `ratio-for-distance` · r × ratio → `radius-for-circumference` |
| `f-tl-wheelt` | 3 | `wheel-torque` | Application | {τ} N·m at the crank in {ring} × {cog}. Wheel torque? | {τ cog/ring} N·m | τ ring/cog → `ratio-upside-down` · τ → `same-value` |
| `f-tl-cog` | 3 | `gear-choice` | Challenge | A {p}% grade, 100 kg + 25 N, {τ} N·m at the crank, 32 T ring. Smallest cassette cog that turns? (four cogs offered) | {next F8 cog ≥ 32 × F × 0.370 ÷ τ} | the cogs either side → `wrong-cog` |
| `f-tp-front` | 4 | `weight-distribution` | Application | {m} kg, center of mass {b} m ahead of the rear contact, wheelbase {w} m. Front load? | {mgb/w} N | mg − that → `swapped-wheels` · mb/w → `mass-for-weight` |
| `f-tp-climb` | 4 | `equilibrium-conditions` | Application | b = {b} m, H = {H} m. Grade (%) where the front unloads? | {100 b/H} | 100 H/b → `inverted-ratio` · degrees → `degrees-for-percent` |
| `f-tp-po` | 4 | `pitch-over` | Challenge | ℓ = {ℓ} m, H = {H} m, down a {p}% grade. Pitch-over limit in g? | {(ℓ/H) cos θ − sin θ} | ℓ/H → `ignored-slope` · + sin θ → `slope-added` |
| `f-sm-i` | 5 | `moment-of-inertia` | Foundation | A {m} kg ring of radius {r} m. I? | {mr²} kg·m² | mr → `not-squared` · ½mr² → `disc-for-ring` |
| `f-sm-ke` | 5 | `rotational-energy` | Application | A wheel, I = {I} kg·m², radius {r} m, rolling at {v} m/s. KE_rot? | {½I(v/r)²} J | no ½ → `forgot-half` · ½Iv² → `linear-for-angular` |
| `f-sm-tuck` | 5 | `angular-momentum` | Application | Spinning {f} rev/s at {I₀} kg·m², tucks to {I₁} kg·m². New spin rate? | {f I₀/I₁} rev/s | f I₁/I₀ → `inverse-flipped` · f → `same-value` |

**Rounds** (A10 computes every value; answers to three figures):

| Item | A | B | C | D |
|---|---|---|---|---|
| `f-sr-cad` | 80 rpm → 8.38 | 65 → 6.81 | 95 → 9.95 | 55 → 5.76 |
| `f-sr-omega` | 6.0 m/s, 0.370 m → 16.2 | 4.5, 0.350 → 12.9 | 7.5, 0.370 → 20.3 | 3.0, 0.340 → 8.82 |
| `f-sr-alpha` | 16 rad/s in 5.0 s → 3.20 | 12 in 3.0 → 4.00 | 20 in 8.0 → 2.50 | 9.0 in 6.0 → 1.50 |
| `f-ct-torque` | 350 N, 0.170 m → 59.5 | 450, 0.165 → 74.3 | 320, 0.175 → 56.0 | 380, 0.160 → 60.8 |
| `f-ct-crank` | 400 N, 0.170 m, 60° → 58.9 | 350, 0.175, 50° → 46.9 | 300, 0.165, 30° → 24.8 | 450, 0.170, 120° → 66.3 |
| `f-ct-ma` | 400 N, 32 × 42 → 241 | 350, 30 × 36 → 193 | 300, 34 × 50 → 203 | 450, 32 × 28 → 181 |
| `f-tl-dev` | 30 × 14 → 4.98 | 34 × 18 → 4.39 | 32 × 12 → 6.20 | 30 × 24 → 2.91 |
| `f-tl-wheelt` | 90 N·m, 32 × 42 → 118 | 80, 30 × 36 → 96.0 | 100, 34 × 50 → 147 | 75, 32 × 24 → 56.3 |
| `f-tl-cog` | 20%, 105 N·m → 28 T | 15%, 90 → 24 T | 30%, 113.6 → 32 T | 10%, 70 → 21 T |
| `f-tp-front` | 90 kg, 0.35, 1.10 → 281 | 80, 0.40, 1.15 → 273 | 95, 0.38, 1.20 → 295 | 70, 0.45, 1.05 → 294 |
| `f-tp-climb` | 0.35, 0.95 → 36.8 | 0.40, 1.00 → 40.0 | 0.28, 0.85 → 32.9 | 0.45, 1.05 → 42.9 |
| `f-tp-po` | 0.70, 0.90, 30% → 0.458 | 0.75, 1.00, 20% → 0.539 | 0.65, 0.85, 40% → 0.339 | 0.80, 0.95, 25% → 0.574 |
| `f-sm-i` | 1.8 kg, 0.37 m → 0.246 | 1.6, 0.36 → 0.207 | 2.2, 0.33 → 0.240 | 1.2, 0.30 → 0.108 |
| `f-sm-ke` | 0.15, 0.37 m, 6.0 m/s → 19.7 | 0.10, 0.33, 4.0 → 7.35 | 0.20, 0.37, 7.0 → 35.8 | 0.12, 0.30, 3.0 → 6.00 |
| `f-sm-tuck` | 1.2 rev/s, 14 → 10 → 1.68 | 0.8, 16 → 12 → 1.07 | 1.0, 20 → 16 → 1.25 | 1.5, 12 → 9 → 2.00 |

`f-tl-cog` offers four of F8's cogs: the answer, the next smaller and the next larger, and one more. `sr-write`, `ct-write`, `tl-write`, `tp-write`, `sm-write` and the Test Loop's `tl-mech` are the unit's written answers, kept for the Assist Spec.

## A8. Misconceptions

| Code | Misconception | Where it shows up | Feedback that fixes it |
|---|---|---|---|
| `points-for-angle` | Uses the number of engagement points as the angle | L1 | "Angle = 360° ÷ points." |
| `radians-for-degrees` / `revs-for-radians` / `inverted-conversion` | Angle-unit slips | L1 | "1 turn = 360° = 2π rad; × π/180 to radians." |
| `same-value` | Repeats a given or earlier number | every lesson, final | "Something changed: work it through." |
| `forgot-60` / `multiplied-60` | rpm ↔ per second slips | L1, L3, final | "rpm ÷ 60 = per second." |
| `rev-for-rad` / `rad-for-rev` / `forgot-2pi` / `pi-not-2pi` | Turns vs radians | L1, L3, L5, final | "One turn = 2π rad." |
| `multiplied` / `divided` / `inverted-rate` | Multiplies where it should divide, or flips a rate | every lesson, final | "Check the formula: v = ωr, ω = v/r, α = Δω/Δt." |
| `diameter-for-radius` / `radius-for-circumference` / `circumference-for-radius` / `wrong-radius` | Wheel-size slips | L1, L3, L5, final | "r = C ÷ 2π = 0.370 m; distance per turn is C." |
| `ratio-upside-down` | Uses cog ÷ ring for ring ÷ cog, or the reverse | L1–L3, final | "The wheel turns ring ÷ cog times per crank turn; torque scales the other way." |
| `wheel-for-crank` | Gives the wheel's rate for the crank's | L1 | "The crank turns cog ÷ ring as fast as the wheel." |
| `linear-for-angular` / `angular-for-linear` | Mixes a and α, v and ω, p and L | L1, L5, final | "a = αr; v = ωr; L = Iω." |
| `mm-not-m` | Crank length left in millimetres | L2, final | "170 mm = 0.170 m." |
| `ignored-angle` / `cos-for-sin` | Torque angle slips | L2, final | "τ = rF sin θ: only the perpendicular part turns it." |
| `same-crank` / `torque-for-force` | Crank-length and unit slips | L2 | "F = τ ÷ r." |
| `forgot-lever` / `forgot-gears` | Leaves a stage out of the bike's MA | L2 | "MA = (crank ÷ wheel radius) × (cog ÷ ring)." |
| `ratio-for-distance` | Gives the ratio for the distance per turn | L3, final | "× 2.326 m." |
| `tan-for-sin` / `weight-for-slope` / `mass-for-weight` | Grade-force slips | L3, L4, final | "F = mg sin(tan⁻¹ grade)." |
| `rpm-for-rad` | Uses rpm in P = τω | L3 | "ω must be in rad/s." |
| `peak-for-rated` / `peak-for-support` / `forgot-motor` / `motor-only` | Motor-power slips | L3 | "Rated 250 W, peak 600 W; support = 3.4 × the rider's power; add rider and motor." |
| `wrong-cog` | Picks a cog that's too hard, or harder than needed | L3, final | "Find the minimum cog, then the next one up on the cassette." |
| `swapped-wheels` / `whole-weight` | Front and rear loads mixed up | L4, final | "Torques about the rear contact give the front load." |
| `unweighted-average` / `added-positions` | Center-of-mass slips | L4 | "Σ mx ÷ Σ m." |
| `inverted-ratio` / `degrees-for-percent` / `wrong-wheel-distance` / `g-for-ms2` | Balance-ratio slips | L4, final | "Lift: b/H. Pitch-over: ℓ/H, with ℓ to the front axle." |
| `ignored-slope` / `slope-added` | Slope slips in the pitch-over limit | L4, final | "Downhill: (ℓ/H) cos θ − sin θ." |
| `not-squared` / `disc-for-ring` / `ring-for-disc` | Moment-of-inertia slips | L5, final | "Ring mr²; disc ½mr²." |
| `forgot-half` / `forgot-square` / `energy-for-percent` / `one-wheel` | Energy slips | L5, final | "KE = ½Iω²; add both wheels; ÷ 1250 × 100." |
| `energy-for-L` / `inverse-flipped` | Angular-momentum slips | L5, final | "L = Iω; a smaller I means a bigger ω." |
| `wrong-unit` | Types a unit of the wrong kind | every quantity item | "That's a unit of {kind}. This answer is {kind}." |
| `no-unit` | Types no unit (explained, not counted) | every quantity item | "Add the unit (for example N·m)." |

## A9. Assessment and mastery

- **Final certification:** 15 questions, 3 per lesson, as listed in A7.
  - Four rounds, A to D, with new numbers. A student who fails a round gets the next.
  - **Pass: 12 of 15** right on the first try, without the solution shown (80%).
  - No final answer sits inside the window of a same-kind answer from its own lesson, no two same-kind answers in a round share a window, and no round repeats a worked example (A10). `f-tl-cog`'s answer differs in every round.
  - The final covers all five topics and 15 of the 19 skills. Not in it: `angle-units`, `gear-ratio`, `angular-velocity` and `bike-stability`, which their lessons track (`sr-engage` … `kc-sr-4`; `tl-ratio`, `kc-tl-1`, `loop-ratio`; `tl-omega`, `tl-motor-t`, `tl-rated-t`; `sm-gyro`, `sm-heavy`, `sm-write`).
- **Mastery:**
  - a lesson is complete when every guided, check and practice question in it is answered (badge); Lesson 3 also needs one Test Loop round run to the end
  - the unit is complete when all five badges are earned and the final is passed (**Assist Engineer**)
  - like every Mathlete lab, it shows practice, first tries, hints and slips, and makes no mastery claim
- **The artifact: Assist Spec.** One printable Letter page in black, from saved work with no recalculation:
  - **The question** and the TR-1's numbers, with disclaimers 1, 5, 6 and 7
  - **The motor:** torque at 600 W and at 250 W (`tl-motor-t`, `tl-rated-t`); the assisted crank torque (`tl-assist`)
  - **The limits as spin rates:** 25 km/h as wheel rad/s and rpm (`sr-cut-omega`, `sr-cut-rpm`), 20 mph (`sr-us`), and the 32 × 14 cadence (`sr-gear-cad`)
  - **The Test Loop:** the student's best setup and time per loop vs the rival's, and their filled table for that run, with disclaimer 2
  - **The climb:** the cog for the 25% pitch (`tl-cog`), the grade force (`tl-grade`), with disclaimer 4
  - **Balance:** front loads (`tp-front`, `tp-ebike-front`), front-lift grades (`tp-climb`, `tp-climb-e`), pitch-over limits (`tp-flat-po`, `tp-slope`, `tp-slope-50`, `tp-ebike-po`)
  - **Spinning mass:** wheel spin energy and share (`sm-ke-rot`, `sm-ke-front`, `sm-share`), with disclaimer 8
  - **The engineer's notes:** the five written answers and the last `tl-mech`
  - **Careers:** the two O*NET occupations (A4)
  - **Sources:** F1–F11 and R1–R3 as cited

## A10. Answer keys (verified)

Every value in this spec was computed by the script in A10.1, run on 2026-12-12. The script:
- takes g from the kit's `kinematics.js` (`G` = 9.8) and the answer window from `quantity.js` (`windowOf`: ±1%, at least ±0.01)
- writes every formula out itself, independently of the kit module B2 asks for, so the implementer's tests can compare the two
- computes every key in A7, every practice sheet, every final round, and the Test Loop's rivals and best setups (a brute-force search over F7's rings and F8's cogs)

```
node assist-mode-keys.mjs "$PWD"      # run from the repository root; exit 0
Checks: 2685 passed, 0 failed.
```

**The script checks:**
- **The model:** the wheel radius from 2.326 m is 0.370 m; R2 is self-consistent (85 N·m at 70 rpm ≈ 623 W, and 600 W at 70 rpm needs under 85 N·m); 340% of 150 W is under 600 W; the 85 N·m cap binds at 50 rpm; at 60 rpm rider + motor ≈ 105 N·m; 32 × 50 stays under 25 km/h at any cadence up to 110 rpm; 32 × 14 meets the cut-off at 78.4 rpm; the benchmark's front lifts at 33.3%; the TR-1's combined center of mass is (0.33, 0.81) m; the low motor raises both the lift grade and the flat pitch-over limit; the pitch-over limit reaches 0 at an 80% descent and falls as the descent steepens; the benchmark's 0.80 g lies inside NIST's 0.70–0.88 g (F2); both benchmark wheels lie between a disc and a ring; the tuck conserves L; the US limit is a faster wheel than the EU one.
- **Every number answer:** its value, that its three-figure rounding lands in its window, that every trap is outside it, and that each value a prompt shows rounded gives a key inside the exact key's window.
- **Every choice item:** four distinct options, one right; `tl-cog` is 32 T (minimum 29.6) and `tl-cutoff` is 18 T (16 T reaches 6.98 m/s, over 6.94).
- **The skills:** all 19 are practised; ids are unique and lowercase.
- **The practice spaces:** all five counts (at least 10), every value finite and positive, every rounding in its window, no trap in its window.
- **Every final round:** 15 items, 3 per lesson, 15 distinct skills; traps outside; no worked example repeated; no final answer in the window of a same-kind answer of its own lesson; no two same-kind answers in a round sharing a window; `f-tl-cog` different in each round.
- **The loops:** each rival finishes without walking; each loop's best setup beats its rival and never walks; 32 × 21 throughout walks on the Summit Pitch's 30% section; 32 × 16 at 95 rpm on the Valley bike path turns the motor off and walks.
- **Without the motor:** no cassette gear turns at 30% and 55 rpm for the model rider.

**The Test Loop's loops** (fictional; model values; grades within F9):

| Loop | Sections (length, grade, cadence) | Rival | Rival's time | Best setup found | Best time |
|---|---|---|---|---|---|
| **Quarry Loop** | Fire-road start 600 m, 0%, 90 rpm · Fire-road climb 1200 m, 8%, 75 · Quarry pitch 120 m, 25%, 60 · Ridge singletrack 900 m, 3%, 85 · Flat finish 500 m, 0%, 90 | Sol: 32 × [18, 21, 32, 18, 18] | 668.4 s (3 shifts) | 34 × [18, 16, 32, 18, 18] | 569.3 s (3 shifts) |
| **Valley Run** | Bike path 1500 m, 0%, 95 · Gravel rollers 1200 m, 2%, 90 · Short kicker 150 m, 12%, 70 · Valley flats 1000 m, 1%, 92 | Juno: 34 × [21, 18, 28, 18] | 642.6 s (3 shifts) | 30 × [16, 16, 18, 16] | 593.4 s (2 shifts) |
| **Summit Pitch** | Valley warm-up 600 m, 1%, 90 · Switchback climb 1500 m, 10%, 70 · Summit pitch 80 m, 30%, 55 · Ridge 800 m, 4%, 80 · Descent home 1200 m, −8%, 90 | Bram: 30 × [18, 32, 42, 24, 12] | 1109 s (4 shifts) | 34 × [18, 18, 36, 16, 10] | 661.0 s (3 shifts) |

**The brief's checked values, recomputed** (brief §4 and §6): 600 W at 70 rpm = 81.85 N·m; 250 W = 34.10 N·m; 85 N·m at 70 rpm = 623 W; 25 km/h = 6.944 m/s = 18.76 rad/s = 179.1 rpm; 20 mph = 230.6 rpm; crank cadence at the cut-off 56.0 (32 × 10), 78.4 (32 × 14), 117.6 (32 × 21), 279.9 (32 × 50); 150 W at 70 rpm = 20.46 N·m, + 340% = 69.57 N·m; the grade forces for 100 kg; the balance numbers (33.3%, 0.80 / 0.425 / 0.268 g); the wheel energies (16.7 J, 25 J, L = 2.0). All agree.

**Numbers the spec adds or changes:**

| Brief | Spec uses | Why |
|---|---|---|
| "all 20" skills (brief §1) | 19 | the course map's five topics have 4 + 3 + 5 + 3 + 4 = 19 skills |
| motor + battery "a model point mass low near the bottom bracket" (B4) | 15 kg at (0.50 m, 0.30 m) | gives the combined (0.33 m, 0.81 m) and the TR-1's 40.7% and 0.852 g |
| "rolling resistance and air drag left out, or added as one labelled extra force" (A4) | 25 N on every loop section (model) | without it, flat sections have no limit at all, and the legal cut-off would never matter |
| "about 105 N·m at the crank" (brief §4) | 105.04 N·m from 150 W + 510 W at 60 rpm | the exact value behind the brief's figure |
| (Gear Ratio Lab: 3 mph walking, 5 s per shift, four courses) | 1.3 m/s, 5 s, three new loops | SI, and loops steep enough for the motor to matter (F9) |
| (none) | rounds' masses 70–95 kg, cranks, wheels and spins | new numbers for the checks and the final |

**Items checked by review rather than the script:** the written items, the wording of the choice items' wrong options, and the Test Loop's per-setup cells (generated; the script checks the model they come from).

### A10.1 The script

Saved as `assist-mode-keys.mjs` (the implementer copies it into `scripts/` as the seed of `test-assist-mode.mjs`).

```js
// Answer keys for the Physics Unit 7 spec (physics-u7-rotation-torque-and-mechanical-advantage, "Assist Mode").
// Run from the repository root:  node <path>/assist-mode-keys.mjs "$PWD"
// Uses the kit's kinematics.js (G = 9.8) and quantity.js (windowOf: ±1%, at least ±0.01). Every rotation,
// torque, drivetrain, balance and inertia formula is written out here, independently of the kit module the
// spec asks for (B2), so the implementer's tests can compare the two.
const root = process.argv[2] || process.cwd();
const K = await import(root + '/learning-lab/lesson-kit/kinematics.js');
const Qk = await import(root + '/learning-lab/lesson-kit/quantity.js');
const g = K.G;                                                // 9.8 (A1)
const RAD = Math.PI / 180, deg = x => x / RAD, sind = d => Math.sin(d * RAD), cosd = d => Math.cos(d * RAD);
let pass = 0, fail = 0;
const ok = (name, cond, detail) => { cond ? pass++ : fail++; if (!cond) console.log('FAIL  ' + name + (detail !== undefined ? '  -> ' + JSON.stringify(detail) : '')); };
const win = Qk.windowOf;
const inWin = (x, a) => Math.abs(x - a) <= win(a) + 1e-12;
const sig3 = x => Number(x.toPrecision(3));
const show = x => Number(x.toPrecision(4));

// ---------------- the facts and model values ----------------
const C = 2.326;                       // F10: 29 × 2.3 rolling circumference (m)
const r = C / (2 * Math.PI);           // A2: wheel radius
const CASS = [10, 12, 14, 16, 18, 21, 24, 28, 32, 36, 42, 50];   // F8
const RINGS = [30, 32, 34];            // F7
const CRANKS = [0.155, 0.160, 0.165, 0.170, 0.175];               // F7
const TMAX = 85, PMAX = 600, PRATED = 250, SUPPORT = 3.4;          // R2
const EU = 25 / 3.6, US = 20 * 0.44704, USW = 750;                 // R1, R3
const M = 100, PR = 150, REXTRA = 25, WALK = 1.3, SHIFT = 5;       // B1, B3, spec model values
const WB = 1.02, MB = 85, XB = 0.3, HB = 0.9;                       // F3 (benchmark, A5)
const MM = 15, XM = 0.5, HM = 0.3;                                   // B4 (model)
const W = { rear: { m: 2, r: 0.3, I: 0.12 }, front: { m: 3, r: 0.35, I: 0.28 } };   // F3

// ---------------- formulas (A5) ----------------
const rpmToRad = n => n * 2 * Math.PI / 60;
const radToRpm = w => w * 60 / (2 * Math.PI);
const omegaOf = (v, rr = r) => v / rr;
const torque = (rr, F, th = 90) => rr * F * sind(th);
const ratio = (ring, cog) => ring / cog;
const dev = (ring, cog) => C * ring / cog;
const speed = (ring, cog, cad) => dev(ring, cog) * cad / 60;
const wheelT = (tc, ring, cog) => tc * cog / ring;
const tireF = (tc, ring, cog) => wheelT(tc, ring, cog) / r;
const MA = (L, ring, cog) => (L / r) * (cog / ring);
const gradeAngle = p => deg(Math.atan(p / 100));
const slopeF = (m, p) => m * g * sind(gradeAngle(p));
const riderT = cad => PR / rpmToRad(cad);
const motorT = cad => Math.min(TMAX, Math.min(PMAX, SUPPORT * PR) / rpmToRad(cad));
const frontN = (m, b, w) => m * g * b / w;
const comX = (85 * XB + MM * XM) / (MB + MM), comH = (MB * HB + MM * HM) / (MB + MM);
const liftGrade = (b, H) => 100 * b / H;
const pitch = (l, H, p = 0) => { const t = gradeAngle(p); return (l / H) * cosd(t) - sind(t); };
const keRot = (I, v, rr) => 0.5 * I * (v / rr) ** 2;

// ---------------- the loop model (Lesson 3's Test Loop, B3) ----------------
const LOOPS = {
  quarry: { name: 'Quarry Loop', sections: [['Fire-road start', 600, 0, 90], ['Fire-road climb', 1200, 8, 75], ['Quarry pitch', 120, 25, 60], ['Ridge singletrack', 900, 3, 85], ['Flat finish', 500, 0, 90]],
    rival: { name: 'Sol', ring: 32, cogs: [18, 21, 32, 18, 18] } },
  valley: { name: 'Valley Run', sections: [['Bike path', 1500, 0, 95], ['Gravel rollers', 1200, 2, 90], ['Short kicker', 150, 12, 70], ['Valley flats', 1000, 1, 92]],
    rival: { name: 'Juno', ring: 34, cogs: [21, 18, 28, 18] } },
  summit: { name: 'Summit Pitch', sections: [['Valley warm-up', 600, 1, 90], ['Switchback climb', 1500, 10, 70], ['Summit pitch', 80, 30, 55], ['Ridge', 800, 4, 80], ['Descent home', 1200, -8, 90]],
    rival: { name: 'Bram', ring: 30, cogs: [18, 32, 42, 24, 12] } }
};
function section([name, len, grade, cad], ring, cog) {
  const v = speed(ring, cog, cad), motorOn = v <= EU + 1e-12;
  const avail = riderT(cad) + (motorOn ? motorT(cad) : 0);
  const need = Math.max(0, (slopeF(M, grade) + REXTRA) * r * ring / cog);
  const turns = need <= avail + 1e-12;
  const vv = turns ? v : WALK;
  return { name, ratio: ratio(ring, cog), dev: dev(ring, cog), v: vv, motorOn, avail, need, turns, time: len / vv };
}
function runLoop(L, ring, cogs) {
  const rows = L.sections.map((s, i) => section(s, ring, cogs[i]));
  let shifts = 0; for (let i = 1; i < cogs.length; i++) if (cogs[i] !== cogs[i - 1]) shifts++;
  const ride = rows.reduce((a, x) => a + x.time, 0);
  return { rows, shifts, total: ride + shifts * SHIFT, stalled: rows.some(x => !x.turns) };
}
function bestLoop(L) {   // brute force over F7's rings and F8's cogs, shift penalties included
  let best = null; const n = L.sections.length, idx = Array(n).fill(0);
  for (const ring of RINGS) {
    const go = k => { if (k === n) { const cogs = idx.map(i => CASS[i]); const res = runLoop(L, ring, cogs); if (!best || res.total < best.total - 1e-9) best = { ring, cogs, ...res }; return; }
      for (let i = 0; i < CASS.length; i++) { idx[k] = i; go(k + 1); } };
    go(0);
  }
  return best;
}

// ---------------- items ----------------
const I = [];
// quantity / number items: { id, lesson, skill, kind, key, traps: [[value, code]], shown: [[shownValue, keyFromShown]] }
const q = (id, lesson, skill, kind, key, traps = [], extra = {}) => I.push({ id, lesson, skill, kind, key, traps, ...extra });
const CH = [];
const ch = (id, lesson, skill, right, wrong, check = true) => CH.push({ id, lesson, skill, right, wrong, check });

// Lesson 1: Spin Rates (phys1.rotational-kinematics)
q('sr-engage', 1, 'angle-units', 'angle', 360 / 36, [[36, 'points-for-angle'], [0.1745, 'radians-for-degrees']]);
q('sr-engage-rad', 1, 'angle-units', 'number', 10 * RAD, [[10, 'same-value'], [572.96, 'inverted-conversion']]);
q('sr-engage-54', 1, 'angle-units', 'angle', 360 / 54, [[10, 'same-value'], [54, 'points-for-angle']]);
q('sr-quarter', 1, 'angle-units', 'number', Math.PI / 2, [[90, 'same-value'], [0.25, 'revs-for-radians']]);
q('sr-cad-revs', 1, 'angular-speed', 'number', 70 / 60, [[70, 'same-value'], [4200, 'multiplied-60']]);
q('sr-cad-rad', 1, 'angular-speed', 'angular velocity', rpmToRad(70), [[70 / 60, 'rev-for-rad'], [70 * 2 * Math.PI, 'forgot-60'], [70 * Math.PI / 60, 'pi-not-2pi']]);
q('sr-cut-ms', 1, 'linear-angular', 'number', EU, [[25, 'same-value'], [90, 'inverted-conversion']]);
q('sr-cut-omega', 1, 'linear-angular', 'angular velocity', omegaOf(EU), [[EU * r, 'multiplied'], [EU / C, 'rev-for-rad'], [EU / (2 * r), 'diameter-for-radius']]);
q('sr-cut-rpm', 1, 'angular-speed', 'frequency', radToRpm(omegaOf(EU)) / 60, [[omegaOf(EU) / 60, 'rad-for-rev'], [omegaOf(EU), 'forgot-2pi']], { unitShown: 'rpm', note: 'key in Hz; 179 rpm accepted' });
// wheel rpm at the cut-off, then the crank's in 32 × 14 (crank turns cog/ring as fast as the wheel)
const wheelRpmEU = radToRpm(omegaOf(EU));
q('sr-gear-cad', 1, 'linear-angular', 'frequency', wheelRpmEU * 14 / 32 / 60, [[wheelRpmEU * 32 / 14 / 60, 'ratio-upside-down'], [wheelRpmEU / 60, 'wheel-for-crank']]);
q('sr-gear-50', 1, 'linear-angular', 'velocity', speed(32, 50, 70), [[speed(50, 32, 70), 'ratio-upside-down'], [speed(32, 50, 70) * 60, 'forgot-60']]);
q('sr-us', 1, 'angular-speed', 'frequency', radToRpm(omegaOf(US)) / 60, [[omegaOf(US) / 60, 'rad-for-rev'], [radToRpm(omegaOf(EU)) / 60, 'same-value']]);
q('sr-alpha-crank', 1, 'angular-acceleration', 'angular acceleration', rpmToRad(70) / 2.0, [[rpmToRad(70) * 2.0, 'multiplied'], [2.0 / rpmToRad(70), 'inverted-rate']]);
q('sr-alpha-wheel', 1, 'angular-acceleration', 'angular acceleration', omegaOf(EU) / 6.0, [[omegaOf(EU) * 6.0, 'multiplied'], [EU / 6.0, 'linear-for-angular']]);
q('sr-alpha-a', 1, 'angular-acceleration', 'acceleration', (omegaOf(EU) / 6.0) * r, [[(omegaOf(EU) / 6.0) / r, 'inverted-rate'], [omegaOf(EU) / 6.0, 'angular-for-linear']], { shown: [[3.13 * r]] });
q('kc-sr-1', 1, 'angular-speed', 'angular velocity', rpmToRad(120), [[2, 'rev-for-rad'], [120 * 2 * Math.PI, 'forgot-60']]);
q('kc-sr-2', 1, 'linear-angular', 'velocity', 20 * 0.35, [[20 / 0.35, 'inverted-rate']]);
q('kc-sr-3', 1, 'angular-acceleration', 'angular acceleration', 12 / 4.0, [[48, 'multiplied']]);
ch('kc-sr-4', 1, 'angle-units', '2π rad', ['π rad', '360 rad', '1 rad']);

// Lesson 2: Crank Torque (phys1.torque-and-levers)
q('ct-90', 2, 'torque', 'torque', torque(0.170, 400), [[400 * 170, 'mm-not-m'], [400 / 0.170, 'divided']]);
q('ct-30', 2, 'crank-torque', 'torque', torque(0.170, 400, 30), [[torque(0.170, 400), 'ignored-angle'], [0.170 * 400 * cosd(30), 'cos-for-sin']]);
q('ct-175', 2, 'torque', 'torque', torque(0.175, 400), [[torque(0.170, 400), 'same-value'], [400 * 175, 'mm-not-m']]);
q('ct-155', 2, 'torque', 'force', 68 / 0.155, [[68 * 0.155, 'multiplied'], [68 / 0.170, 'same-crank']]);
q('ct-motor-push', 2, 'torque', 'force', TMAX / 0.170, [[TMAX * 0.170, 'multiplied'], [TMAX, 'torque-for-force']]);
q('ct-ma-low', 2, 'mechanical-advantage', 'number', MA(0.170, 32, 50), [[MA(0.170, 50, 32), 'ratio-upside-down'], [50 / 32, 'forgot-lever'], [0.170 / r, 'forgot-gears']]);
q('ct-ma-high', 2, 'mechanical-advantage', 'number', MA(0.170, 32, 10), [[MA(0.170, 10, 32), 'ratio-upside-down'], [10 / 32, 'forgot-lever']]);
q('ct-tire', 2, 'mechanical-advantage', 'force', 400 * MA(0.170, 32, 50), [[400 / MA(0.170, 32, 50), 'divided'], [400, 'same-value']], { shown: [[400 * 0.718]] });
ch('ct-tdc', 2, 'crank-torque', 'zero: the push points straight through the pivot', ['the most it ever is', 'half the maximum', 'the same as anywhere else']);
ch('ct-shape', 2, 'crank-torque', 'with the crank level and forward (90° past the top)', ['at the top of the stroke', 'at the bottom of the stroke', 'the same all the way round']);
ch('ct-ma-def', 2, 'mechanical-advantage', 'output force ÷ input force', ['input force ÷ output force', 'output force × input force', 'torque ÷ force']);
ch('ct-ma-lt1', 2, 'mechanical-advantage', 'it trades force for distance: the tire moves much farther than the pedal', ['it means the bike is badly designed', 'it multiplies the force at the tire', 'it only matters on descents']);
q('kc-ct-1', 2, 'torque', 'torque', torque(0.165, 250), [[250 * 165, 'mm-not-m']]);
q('kc-ct-2', 2, 'crank-torque', 'torque', torque(0.165, 250, 30), [[torque(0.165, 250), 'ignored-angle']]);
q('kc-ct-3', 2, 'mechanical-advantage', 'number', 0.6 / 0.15, [[0.25, 'ratio-upside-down']]);

// Lesson 3: Test Loop (phys1.rotational-dynamics)
q('tl-ratio', 3, 'gear-ratio', 'number', ratio(32, 21), [[21 / 32, 'ratio-upside-down']]);
q('tl-dev', 3, 'drivetrain', 'length', dev(32, 21), [[ratio(32, 21), 'ratio-for-distance'], [r * ratio(32, 21), 'radius-for-circumference']]);
q('tl-speed', 3, 'drivetrain', 'velocity', speed(32, 21, 80), [[dev(32, 21) * 80, 'forgot-60']], { shown: [[3.545 * 80 / 60]] });
q('tl-omega', 3, 'angular-velocity', 'angular velocity', omegaOf(speed(32, 21, 80)), [[omegaOf(speed(32, 21, 80)) / (2 * Math.PI), 'rev-for-rad'], [speed(32, 21, 80) * r, 'multiplied']], { shown: [[4.73 / r]] });
q('tl-wheel-t', 3, 'wheel-torque', 'torque', wheelT(68, 32, 50), [[wheelT(68, 50, 32), 'ratio-upside-down'], [68, 'same-value']]);
q('tl-tire-f', 3, 'wheel-torque', 'force', wheelT(68, 32, 50) / r, [[wheelT(68, 32, 50) * r, 'multiplied'], [wheelT(68, 32, 50) / C, 'circumference-for-radius']], { shown: [[106.3 / r]] });
q('tl-grade', 3, 'gear-choice', 'force', slopeF(M, 25), [[M * g * 0.25, 'tan-for-sin'], [M * g, 'weight-for-slope'], [M * 0.25, 'mass-for-weight']]);
q('tl-motor-t', 3, 'angular-velocity', 'torque', PMAX / rpmToRad(70), [[PMAX / 70, 'rpm-for-rad'], [PMAX * rpmToRad(70), 'multiplied']]);
q('tl-rated-t', 3, 'angular-velocity', 'torque', PRATED / rpmToRad(70), [[PRATED / 70, 'rpm-for-rad'], [PMAX / rpmToRad(70), 'peak-for-rated']]);
q('tl-assist', 3, 'drivetrain', 'torque', riderT(60) + motorT(60), [[riderT(60), 'forgot-motor'], [motorT(60), 'motor-only'], [(PR + PMAX) / rpmToRad(60), 'peak-for-support']]);
const needQP = (slopeF(M, 25) + REXTRA) * r * 32;            // cog ≥ needQP ÷ τ
const cogMinQP = needQP / (riderT(60) + motorT(60));
const cogQP = CASS.find(c => c >= cogMinQP);
ch('tl-cog', 3, 'gear-choice', String(cogQP) + ' teeth', ['24 teeth', '28 teeth', '36 teeth'].filter(x => x !== String(cogQP) + ' teeth'));
const flatCogOK = c => section(['flat', 1, 0, 90], 32, c).turns;
const fastestFlat = CASS.filter(flatCogOK)[0];
ch('tl-cutoff', 3, 'gear-choice', String(fastestFlat) + ' teeth', ['14 teeth', '16 teeth', '21 teeth']);
ch('tl-trade', 3, 'gear-choice', 'more torque at the wheel, but a slower speed for the same cadence', ['more power and more speed', 'less torque and less speed', 'the same torque, just quieter']);
q('kc-tl-1', 3, 'gear-ratio', 'number', ratio(34, 17), [[0.5, 'ratio-upside-down']]);
q('kc-tl-2', 3, 'drivetrain', 'length', C * 2.0, [[r * 2.0, 'radius-for-circumference']]);
q('kc-tl-3', 3, 'wheel-torque', 'torque', wheelT(50, 32, 40), [[wheelT(50, 40, 32), 'ratio-upside-down']]);

// Lesson 4: Tip Point (phys1.static-equilibrium)
ch('tp-cond', 4, 'equilibrium-conditions', 'the forces add to zero and the torques add to zero', ['only the forces add to zero', 'only the torques add to zero', 'the bike must be moving']);
q('tp-front', 4, 'weight-distribution', 'force', frontN(MB, XB, WB), [[MB * g - frontN(MB, XB, WB), 'swapped-wheels'], [MB * XB / WB, 'mass-for-weight']]);
q('tp-rear', 4, 'weight-distribution', 'force', MB * g - frontN(MB, XB, WB), [[MB * g, 'whole-weight'], [frontN(MB, XB, WB), 'swapped-wheels']], { shown: [[833 - 245]] });
q('tp-ebike-x', 4, 'equilibrium-conditions', 'length', comX, [[(XB + XM) / 2, 'unweighted-average'], [XB + XM, 'added-positions']]);
q('tp-ebike-front', 4, 'weight-distribution', 'force', frontN(M, comX, WB), [[M * g - frontN(M, comX, WB), 'swapped-wheels'], [frontN(MB, XB, WB), 'same-value']]);
q('tp-climb', 4, 'equilibrium-conditions', 'number', liftGrade(XB, HB), [[100 * HB / XB, 'inverted-ratio'], [deg(Math.atan(XB / HB)), 'degrees-for-percent']]);
q('tp-climb-e', 4, 'equilibrium-conditions', 'number', liftGrade(comX, comH), [[liftGrade(XB, HB), 'same-value'], [100 * comH / comX, 'inverted-ratio']], { shown: [[100 * 0.33 / 0.81]] });
q('tp-flat-po', 4, 'pitch-over', 'number', pitch(WB - XB, HB), [[HB / (WB - XB), 'inverted-ratio'], [XB / HB, 'wrong-wheel-distance']]);
q('tp-flat-a', 4, 'pitch-over', 'acceleration', pitch(WB - XB, HB) * g, [[pitch(WB - XB, HB), 'g-for-ms2'], [g / pitch(WB - XB, HB), 'divided']]);
ch('tp-nist', 4, 'pitch-over', 'the bike with the higher center of mass', ['the bike with the lower center of mass', 'the heavier rider, always', 'neither: it only depends on the brakes']);
q('tp-slope', 4, 'pitch-over', 'number', pitch(WB - XB, HB, 35), [[pitch(WB - XB, HB), 'ignored-slope'], [(WB - XB) / HB * cosd(gradeAngle(35)) + sind(gradeAngle(35)), 'slope-added']]);
q('tp-slope-50', 4, 'pitch-over', 'number', pitch(WB - XB, HB, 50), [[pitch(WB - XB, HB), 'ignored-slope'], [(WB - XB) / HB * cosd(gradeAngle(50)) + sind(gradeAngle(50)), 'slope-added']]);
q('tp-ebike-po', 4, 'pitch-over', 'number', pitch(WB - comX, comH), [[pitch(WB - XB, HB), 'same-value'], [comH / (WB - comX), 'inverted-ratio']], { shown: [[0.69 / 0.81]] });
q('kc-tp-1', 4, 'weight-distribution', 'force', frontN(90, 0.4, 1.1), [[90 * g - frontN(90, 0.4, 1.1), 'swapped-wheels']]);
q('kc-tp-2', 4, 'pitch-over', 'number', pitch(0.6, 1.0), [[1 / 0.6, 'inverted-ratio']]);
ch('kc-tp-3', 4, 'pitch-over', 'the braking limit falls', ['the braking limit rises', 'it stays the same', 'pitch-over becomes impossible']);

// Lesson 5: Spinning Mass (phys1.rotational-inertia)
const R = W.rear, F = W.front;
q('sm-ring', 5, 'moment-of-inertia', 'moment of inertia', R.m * R.r ** 2, [[R.m * R.r, 'not-squared'], [0.5 * R.m * R.r ** 2, 'disc-for-ring']]);
q('sm-disc', 5, 'moment-of-inertia', 'moment of inertia', 0.5 * R.m * R.r ** 2, [[R.m * R.r ** 2, 'ring-for-disc'], [0.5 * R.m * R.r, 'not-squared']]);
ch('sm-bench', 5, 'moment-of-inertia', 'between the two: much of its mass is out near the rim', ['more than a ring: impossible for this mass', 'less than a disc: the mass is at the hub', 'exactly a ring']);
ch('sm-rim', 5, 'moment-of-inertia', 'the wheel with the mass near the hub', ['the wheel with the mass at the rim', 'they spin up the same: same mass', 'whichever is bigger']);
q('sm-omega', 5, 'rotational-energy', 'angular velocity', omegaOf(5, R.r), [[5 * R.r, 'multiplied'], [omegaOf(5, R.r) / (2 * Math.PI), 'rev-for-rad']]);
q('sm-ke-rot', 5, 'rotational-energy', 'energy', keRot(R.I, 5, R.r), [[R.I * (5 / R.r) ** 2, 'forgot-half'], [0.5 * R.I * (5 / R.r), 'forgot-square']]);
q('sm-ke-lin', 5, 'rotational-energy', 'energy', 0.5 * R.m * 25, [[R.m * 25, 'forgot-half'], [0.5 * R.m * 5, 'forgot-square']]);
q('sm-ke-front', 5, 'rotational-energy', 'energy', keRot(F.I, 5, F.r), [[keRot(F.I, 5, R.r), 'wrong-radius'], [F.I * (5 / F.r) ** 2, 'forgot-half']]);
const spinBoth = keRot(R.I, 5, R.r) + keRot(F.I, 5, F.r), linBike = 0.5 * M * 25;
q('sm-share', 5, 'rotational-energy', 'number', 100 * spinBoth / linBike, [[spinBoth, 'energy-for-percent'], [100 * keRot(R.I, 5, R.r) / linBike, 'one-wheel']]);
q('sm-l-wheel', 5, 'angular-momentum', 'angular momentum', R.I * omegaOf(5, R.r), [[keRot(R.I, 5, R.r), 'energy-for-L'], [R.m * 5, 'linear-for-angular']]);
q('sm-tuck', 5, 'angular-momentum', 'frequency', 1.0 * 15 / 10, [[1.0 * 10 / 15, 'inverse-flipped'], [1.0, 'same-value']]);
q('sm-tuck-l', 5, 'angular-momentum', 'angular momentum', 15 * 2 * Math.PI * 1.0, [[15 * 1.0, 'rev-for-rad'], [0.5 * 15 * (2 * Math.PI) ** 2, 'energy-for-L']]);
ch('sm-gyro', 5, 'bike-stability', 'not supported: a bike built with no gyroscopic effect still balanced itself', ['proved: the wheels are gyroscopes and nothing else matters', 'proved for heavy bikes only', 'impossible to test']);
ch('sm-heavy', 5, 'bike-stability', 'not supported: stability comes from several design variables working together, not mainly from wheel spin', ['true: more angular momentum always means more stable', 'true, but only above 25 km/h', 'true, because the motor is a gyroscope']);
q('kc-sm-1', 5, 'moment-of-inertia', 'moment of inertia', 1.0 * 0.4 ** 2, [[0.4, 'not-squared']]);
q('kc-sm-2', 5, 'rotational-energy', 'energy', 0.5 * 0.1 * 400, [[0.1 * 400, 'forgot-half']]);
q('kc-sm-3', 5, 'angular-momentum', 'angular momentum', 0.2 * 10, [[0.5 * 0.2 * 100, 'energy-for-L']]);

// ---------------- checks on items ----------------
for (const it of I) {
  ok(it.id + ' finite positive', Number.isFinite(it.key) && it.key > 0, it.key);
  ok(it.id + ' 3-sf rounding in window', inWin(sig3(it.key), it.key), [it.key, sig3(it.key)]);
  for (const [t, code] of it.traps) ok(it.id + ' trap ' + code + ' outside window', !inWin(t, it.key), [t, it.key]);
  for (const [sh] of (it.shown || [])) ok(it.id + ' shown-rounded key in window', inWin(sh, it.key), [sh, it.key]);
}
const ids = [...I.map(x => x.id), ...CH.map(x => x.id)];
ok('ids unique', new Set(ids).size === ids.length);
ok('ids lowercase', ids.every(x => x === x.toLowerCase()), ids.filter(x => x !== x.toLowerCase()));
for (const c of CH) { const opts = [c.right, ...c.wrong]; ok(c.id + ' four distinct options', opts.length === 4 && new Set(opts).size === 4, opts); }
const SKILLS = { 1: ['angle-units', 'angular-speed', 'linear-angular', 'angular-acceleration'], 2: ['torque', 'crank-torque', 'mechanical-advantage'],
  3: ['gear-ratio', 'drivetrain', 'wheel-torque', 'gear-choice', 'angular-velocity'], 4: ['equilibrium-conditions', 'weight-distribution', 'pitch-over'],
  5: ['moment-of-inertia', 'rotational-energy', 'angular-momentum', 'bike-stability'] };
const all = [...I, ...CH];
for (const [L, list] of Object.entries(SKILLS)) for (const s of list) ok('skill ' + s + ' practised in L' + L, all.some(x => x.lesson == L && x.skill === s));
ok('19 skills', Object.values(SKILLS).flat().length === 19);

// ---------------- the physics behind the model ----------------
ok('wheel radius from 2.326 m is 0.370 m', Math.abs(r - 0.3702) < 1e-4, r);
ok('P = τω: 85 N·m at 70 rpm is about 600 W (R2 consistent)', Math.abs(TMAX * rpmToRad(70) - 623) < 1, TMAX * rpmToRad(70));
ok('600 W at 70 rpm needs less than 85 N·m', PMAX / rpmToRad(70) < TMAX);
ok('support 340% of 150 W is under the 600 W peak', SUPPORT * PR < PMAX);
ok('motor torque is capped at 85 N·m at 50 rpm', motorT(50) === TMAX, motorT(50));
ok('at 60 rpm rider + motor ≈ 105 N·m', Math.abs(riderT(60) + motorT(60) - 105.04) < 0.01, riderT(60) + motorT(60));
ok('climbing gear 32×50 at any cadence ≤ 110 rpm stays under 25 km/h', speed(32, 50, 110) < EU);
ok('32×14 reaches 25 km/h near 78 rpm', Math.abs(wheelRpmEU * 14 / 32 - 78.4) < 0.1);
ok('benchmark front lift at 33.3%', Math.abs(liftGrade(XB, HB) - 33.333) < 0.01);
ok('e-bike CoM (0.33, 0.81)', Math.abs(comX - 0.33) < 1e-12 && Math.abs(comH - 0.81) < 1e-12, [comX, comH]);
ok('the low motor raises the lift grade and the flat pitch-over limit', liftGrade(comX, comH) > liftGrade(XB, HB) && pitch(WB - comX, comH) > pitch(WB - XB, HB));
ok('pitch-over limit reaches 0 at tan θ = ℓ/H (80%)', Math.abs(pitch(WB - XB, HB, 80)) < 1e-9);
ok('pitch-over falls as the descent steepens', pitch(0.72, 0.9, 0) > pitch(0.72, 0.9, 35) && pitch(0.72, 0.9, 35) > pitch(0.72, 0.9, 50));
ok('benchmark 0.80 g sits inside NIST’s 0.70–0.88 g (F2)', pitch(WB - XB, HB) > 0.70 && pitch(WB - XB, HB) < 0.88);
ok('benchmark wheel I between disc and ring', R.I > 0.5 * R.m * R.r ** 2 && R.I < R.m * R.r ** 2 && F.I > 0.5 * F.m * F.r ** 2 && F.I < F.m * F.r ** 2);
ok('the tuck conserves L', Math.abs(15 * 1.0 - 10 * 1.5) < 1e-12);
ok('tl-cog: 32 teeth on 25% at 105 N·m', cogQP === 32, [cogMinQP, cogQP]);
ok('tl-cutoff: 18 teeth is the fastest flat gear that keeps the motor', fastestFlat === 18 && speed(32, 16, 90) > EU && speed(32, 18, 90) <= EU, fastestFlat);
ok('without the motor no cassette gear turns at 30% and 55 rpm', CASS.every(c => (slopeF(M, 30) + REXTRA) * r * 32 / c > riderT(55)));
ok('the US limit (20 mph) is a faster wheel than the EU one', omegaOf(US) > omegaOf(EU));
ok('the US limit power (750 W) is 3× the EU rated 250 W', USW / PRATED === 3);

// ---------------- worked examples (must not be reused as items or final rounds) ----------------
const WE = {
  L1: { rpm90rad: rpmToRad(90), wheel5: 5.0 / 0.370 },
  L2: { t90: torque(0.175, 300), t60: torque(0.175, 300, 60) },
  L3: { ratio: ratio(34, 21), dev: dev(34, 21), v80: speed(34, 21, 80) },
  L4: { front: 90 * g * 0.45 / 1.10, lift: 45, po: 0.65 },
  L5: { I: 1.5 * 0.35 ** 2, w: 6 / 0.35, ke: keRot(1.5 * 0.35 ** 2, 6, 0.35) }
};

// ---------------- practice sheets ----------------
const range = (a, b, s) => { const out = []; for (let x = a; x <= b + 1e-9; x += s) out.push(Math.round(x * 1000) / 1000); return out; };
const SHEETS = {
  'p-sr-wheel': range(2.0, 9.0, 0.5).flatMap(v => [0.30, 0.35, 0.37].map(rr => ({ v, rr, key: v / rr, traps: [v * rr, v / rr / (2 * Math.PI)] }))),
  'p-ct-torque': range(200, 500, 50).flatMap(Fp => CRANKS.flatMap(L => [30, 60, 90, 120].map(th => ({ Fp, L, th, key: torque(L, Fp, th), traps: th === 90 ? [Fp * L * 1000] : [Fp * L, Math.abs(Fp * L * cosd(th))] })))),
  'p-tl-speed': RINGS.flatMap(ring => CASS.flatMap(cog => [60, 70, 80, 90].map(cad => ({ ring, cog, cad, key: speed(ring, cog, cad), traps: ring === cog ? [dev(ring, cog) * cad] : [dev(ring, cog) * cad, speed(cog, ring, cad)] })))),
  'p-tp-front': range(70, 100, 5).flatMap(m => [0.30, 0.35, 0.40, 0.45].flatMap(b => [1.05, 1.10, 1.15, 1.20].map(w => ({ m, b, w, key: frontN(m, b, w), traps: [m * g - frontN(m, b, w), m * b / w] })))),
  'p-sm-ke': [0.08, 0.10, 0.12, 0.14, 0.16].flatMap(Ii => range(10, 25, 2.5).map(w => ({ Ii, w, key: 0.5 * Ii * w * w, traps: [Ii * w * w, 0.5 * Ii * w] })))
};
for (const [name, list] of Object.entries(SHEETS)) {
  ok(name + ' at least 10 sheets', list.length >= 10, list.length);
  for (const s of list) {
    ok(name + ' finite positive', Number.isFinite(s.key) && s.key > 0, s);
    ok(name + ' rounding in window', inWin(sig3(s.key), s.key), s);
    for (const t of s.traps) if (!(name === 'p-ct-torque' && false)) ok(name + ' trap outside', !inWin(t, s.key), { ...s, t });
  }
}

// ---------------- final rounds ----------------
const R4 = ['A', 'B', 'C', 'D'];
const FIN = {
  'f-sr-cad':   { L: 1, skill: 'angular-speed', kind: 'angular velocity', P: [80, 65, 95, 55], key: n => rpmToRad(n), traps: n => [[n / 60, 'rev-for-rad'], [n * 2 * Math.PI, 'forgot-60']] },
  'f-sr-omega': { L: 1, skill: 'linear-angular', kind: 'angular velocity', P: [[6.0, 0.370], [4.5, 0.350], [7.5, 0.370], [3.0, 0.340]], key: ([v, rr]) => v / rr, traps: ([v, rr]) => [[v * rr, 'multiplied'], [rr / v, 'inverted-rate']] },
  'f-sr-alpha': { L: 1, skill: 'angular-acceleration', kind: 'angular acceleration', P: [[16, 5.0], [12, 3.0], [20, 8.0], [9.0, 6.0]], key: ([w, t]) => w / t, traps: ([w, t]) => [[w * t, 'multiplied'], [t / w, 'inverted-rate']] },
  'f-ct-torque':{ L: 2, skill: 'torque', kind: 'torque', P: [[350, 0.170], [450, 0.165], [320, 0.175], [380, 0.160]], key: ([Fp, L]) => torque(L, Fp), traps: ([Fp, L]) => [[Fp * L * 1000, 'mm-not-m'], [Fp / L, 'divided']] },
  'f-ct-crank': { L: 2, skill: 'crank-torque', kind: 'torque', P: [[400, 0.170, 60], [350, 0.175, 50], [300, 0.165, 30], [450, 0.170, 120]], key: ([Fp, L, th]) => torque(L, Fp, th), traps: ([Fp, L, th]) => [[Fp * L, 'ignored-angle'], [Math.abs(Fp * L * cosd(th)), 'cos-for-sin']] },
  'f-ct-ma':    { L: 2, skill: 'mechanical-advantage', kind: 'force', P: [[400, 32, 42], [350, 30, 36], [300, 34, 50], [450, 32, 28]], key: ([Fp, ring, cog]) => Fp * MA(0.170, ring, cog), traps: ([Fp, ring, cog]) => [[Fp / MA(0.170, ring, cog), 'divided'], [Fp * MA(0.170, cog, ring), 'ratio-upside-down']] },
  'f-tl-dev':   { L: 3, skill: 'drivetrain', kind: 'length', P: [[30, 14], [34, 18], [32, 12], [30, 24]], key: ([ring, cog]) => dev(ring, cog), traps: ([ring, cog]) => [[ratio(ring, cog), 'ratio-for-distance'], [r * ratio(ring, cog), 'radius-for-circumference']] },
  'f-tl-wheelt':{ L: 3, skill: 'wheel-torque', kind: 'torque', P: [[90, 32, 42], [80, 30, 36], [100, 34, 50], [75, 32, 24]], key: ([tc, ring, cog]) => wheelT(tc, ring, cog), traps: ([tc, ring, cog]) => [[wheelT(tc, cog, ring), 'ratio-upside-down'], [tc, 'same-value']] },
  'f-tl-cog':   { L: 3, skill: 'gear-choice', kind: 'choice', P: [[20, 105], [15, 90], [30, riderT(50) + motorT(50)], [10, 70]], key: ([p, tc]) => CASS.find(c => c >= (slopeF(M, p) + REXTRA) * r * 32 / tc), traps: () => [] },
  'f-tp-front': { L: 4, skill: 'weight-distribution', kind: 'force', P: [[90, 0.35, 1.10], [80, 0.40, 1.15], [95, 0.38, 1.20], [70, 0.45, 1.05]], key: ([m, b, w]) => frontN(m, b, w), traps: ([m, b, w]) => [[m * g - frontN(m, b, w), 'swapped-wheels'], [m * b / w, 'mass-for-weight']] },
  'f-tp-climb': { L: 4, skill: 'equilibrium-conditions', kind: 'number', P: [[0.35, 0.95], [0.40, 1.00], [0.28, 0.85], [0.45, 1.05]], key: ([b, H]) => liftGrade(b, H), traps: ([b, H]) => [[100 * H / b, 'inverted-ratio'], [deg(Math.atan(b / H)), 'degrees-for-percent']] },
  'f-tp-po':    { L: 4, skill: 'pitch-over', kind: 'number', P: [[0.70, 0.90, 30], [0.75, 1.00, 20], [0.65, 0.85, 40], [0.80, 0.95, 25]], key: ([l, H, p]) => pitch(l, H, p), traps: ([l, H, p]) => [[l / H, 'ignored-slope'], [(l / H) * cosd(gradeAngle(p)) + sind(gradeAngle(p)), 'slope-added']] },
  'f-sm-i':     { L: 5, skill: 'moment-of-inertia', kind: 'moment of inertia', P: [[1.8, 0.37], [1.6, 0.36], [2.2, 0.33], [1.2, 0.30]], key: ([m, rr]) => m * rr * rr, traps: ([m, rr]) => [[m * rr, 'not-squared'], [0.5 * m * rr * rr, 'disc-for-ring']] },
  'f-sm-ke':    { L: 5, skill: 'rotational-energy', kind: 'energy', P: [[0.15, 6.0, 0.37], [0.10, 4.0, 0.33], [0.20, 7.0, 0.37], [0.12, 3.0, 0.30]], key: ([Ii, v, rr]) => keRot(Ii, v, rr), traps: ([Ii, v, rr]) => [[Ii * (v / rr) ** 2, 'forgot-half'], [0.5 * Ii * v * v, 'linear-for-angular']] },
  'f-sm-tuck':  { L: 5, skill: 'angular-momentum', kind: 'frequency', P: [[1.2, 14, 10], [0.8, 16, 12], [1.0, 20, 16], [1.5, 12, 9]], key: ([f, I0, I1]) => f * I0 / I1, traps: ([f, I0, I1]) => [[f * I1 / I0, 'inverse-flipped'], [f, 'same-value']] }
};
const ROUNDS = R4.map((_, i) => Object.fromEntries(Object.entries(FIN).map(([id, d]) => [id, { key: d.key(d.P[i]), traps: d.traps(d.P[i]), kind: d.kind, L: d.L }])));
ok('final has 15 items', Object.keys(FIN).length === 15);
ok('final 3 per lesson', [1, 2, 3, 4, 5].every(L => Object.values(FIN).filter(d => d.L === L).length === 3));
ok('final 15 distinct skills', new Set(Object.values(FIN).map(d => d.skill)).size === 15);
const weVals = Object.values(WE).flatMap(o => Object.values(o));
ROUNDS.forEach((rd, i) => {
  for (const [id, x] of Object.entries(rd)) {
    if (x.kind === 'choice') { ok(id + ' ' + R4[i] + ' a cassette cog', CASS.includes(x.key), x.key); continue; }
    ok(id + ' ' + R4[i] + ' rounding in window', inWin(sig3(x.key), x.key), x.key);
    for (const [t, code] of x.traps) ok(id + ' ' + R4[i] + ' trap ' + code + ' outside', !inWin(t, x.key), [t, x.key]);
    ok(id + ' ' + R4[i] + ' not a worked example', !weVals.some(w => inWin(w, x.key) && Math.abs(w - x.key) < 1e-9), x.key);
    // no final answer in the window of a same-kind answer from its own lesson
    for (const it of I.filter(it => it.lesson === x.L && it.kind === x.kind)) ok(id + ' ' + R4[i] + ' clear of ' + it.id, !inWin(x.key, it.key), [x.key, it.key]);
  }
  const vals = Object.entries(rd).filter(([, x]) => x.kind !== 'choice');
  for (let a = 0; a < vals.length; a++) for (let b = a + 1; b < vals.length; b++) if (vals[a][1].kind === vals[b][1].kind) ok(R4[i] + ' ' + vals[a][0] + '/' + vals[b][0] + ' distinct windows', !inWin(vals[a][1].key, vals[b][1].key), [vals[a][1].key, vals[b][1].key]);
});
ok('f-tl-cog has four different answers across rounds', new Set(ROUNDS.map(rd => rd['f-tl-cog'].key)).size === 4, ROUNDS.map(rd => rd['f-tl-cog'].key));

// ---------------- the loops ----------------
const LOOPOUT = {};
for (const [id, L] of Object.entries(LOOPS)) {
  const riv = runLoop(L, L.rival.ring, L.rival.cogs), best = bestLoop(L);
  LOOPOUT[id] = { riv, best };
  ok(id + ' rival finishes without stalling', !riv.stalled);
  ok(id + ' best setup beats the rival', best.total < riv.total - 1e-9, [best.total, riv.total]);
  ok(id + ' best setup never stalls', !best.stalled);
}
// a single-gear rider on the Summit Pitch (32 × 21 throughout) must stall on the 30% pitch
ok('summit: 32×21 everywhere stalls on the pitch', runLoop(LOOPS.summit, 32, [21, 21, 21, 21, 21]).rows[2].turns === false);
// valley: 32×16 on the bike path crosses 25 km/h at 95 rpm and stalls (rider alone can't hold it)
ok('valley: 32×16 at 95 rpm cuts the motor and stalls', (() => { const s = section(LOOPS.valley.sections[0], 32, 16); return !s.motorOn && !s.turns; })());

// ---------------- output ----------------
console.log('Model:');
console.log('  wheel r ' + show(r) + ' m; 70 rpm = ' + show(70 / 60) + ' rev/s = ' + show(rpmToRad(70)) + ' rad/s');
console.log('  25 km/h = ' + show(EU) + ' m/s → wheel ' + show(omegaOf(EU)) + ' rad/s = ' + show(wheelRpmEU) + ' rpm; 20 mph = ' + show(US) + ' m/s → ' + show(radToRpm(omegaOf(US))) + ' rpm');
console.log('  crank rpm at 25 km/h: ' + CASS.map(c => c + 'T ' + show(wheelRpmEU * c / 32)).join(', '));
console.log('  motor: 600 W at 70 rpm = ' + show(PMAX / rpmToRad(70)) + ' N·m; 250 W = ' + show(PRATED / rpmToRad(70)) + ' N·m; 85 N·m at 70 rpm = ' + show(TMAX * rpmToRad(70)) + ' W');
console.log('  crank torque available (rider 150 W + 340%): ' + [50, 55, 60, 70, 75, 80, 85, 90, 92, 95].map(c => c + ' rpm ' + show(riderT(c)) + '+' + show(motorT(c)) + '=' + show(riderT(c) + motorT(c))).join('; '));
console.log('  slope force 100 kg: ' + [8, 10, 12, 15, 20, 25, 30, 35].map(p => p + '% ' + show(slopeF(M, p))).join(', ') + ' N');
console.log('  bike MA (170 mm): ' + CASS.map(c => '32×' + c + ' ' + show(MA(0.170, 32, c))).join(', '));
console.log('  benchmark: front ' + show(frontN(MB, XB, WB)) + ' N, rear ' + show(MB * g - frontN(MB, XB, WB)) + ' N; lift ' + show(liftGrade(XB, HB)) + '%; pitch-over 0% ' + show(pitch(0.72, 0.9)) + ', 35% ' + show(pitch(0.72, 0.9, 35)) + ', 50% ' + show(pitch(0.72, 0.9, 50)));
console.log('  e-bike: CoM (' + show(comX) + ', ' + show(comH) + '); front ' + show(frontN(M, comX, WB)) + ' N; lift ' + show(liftGrade(comX, comH)) + '%; pitch-over 0% ' + show(pitch(WB - comX, comH)) + ', 35% ' + show(pitch(WB - comX, comH, 35)) + ', 50% ' + show(pitch(WB - comX, comH, 50)));
console.log('  wheels at 5 m/s: rear ω ' + show(omegaOf(5, R.r)) + ', KE rot ' + show(keRot(R.I, 5, R.r)) + ' J, L ' + show(R.I * omegaOf(5, R.r)) + '; front ω ' + show(omegaOf(5, F.r)) + ', KE rot ' + show(keRot(F.I, 5, F.r)) + ' J; spin total ' + show(spinBoth) + ' J vs ' + show(linBike) + ' J (' + show(100 * spinBoth / linBike) + '%)');
console.log('Worked examples: ' + JSON.stringify(Object.fromEntries(Object.entries(WE).map(([k, o]) => [k, Object.fromEntries(Object.entries(o).map(([a, b]) => [a, show(b)]))]))));
console.log('Items:');
for (const it of I) console.log('  ' + it.id.padEnd(15) + show(it.key) + '  (' + it.kind + ')' + '  traps ' + it.traps.map(([t, c]) => show(t) + ' ' + c).join(', '));
for (const c of CH) console.log('  ' + c.id.padEnd(15) + '[choice] ' + c.right);
console.log('Practice sheets: ' + Object.entries(SHEETS).map(([k, v]) => k + ' ' + v.length).join(', '));
console.log('Final rounds:');
for (const id of Object.keys(FIN)) console.log('  ' + id.padEnd(13) + ROUNDS.map((rd, i) => R4[i] + ' ' + show(rd[id].key)).join(' | '));
console.log('Loops:');
for (const [id, L] of Object.entries(LOOPS)) {
  const { riv, best } = LOOPOUT[id];
  const fmt = res => res.rows.map(x => x.name + ': ratio ' + show(x.ratio) + ', dev ' + show(x.dev) + ' m, ' + show(x.v) + ' m/s' + (x.turns ? '' : ' (stalls: walk)') + (x.motorOn ? '' : ' [motor off]') + ', ' + show(x.time) + ' s').join(' · ');
  console.log('  ' + L.name + ' rival ' + L.rival.name + ' ' + L.rival.ring + ' × [' + L.rival.cogs + ']: ' + show(riv.total) + ' s (' + riv.shifts + ' shifts)');
  console.log('     ' + fmt(riv));
  console.log('  ' + L.name + ' best ' + best.ring + ' × [' + best.cogs + ']: ' + show(best.total) + ' s (' + best.shifts + ' shifts)');
  console.log('     ' + fmt(best));
}
console.log('Checks: ' + pass + ' passed, ' + fail + ' failed.');
process.exit(fail ? 1 : 0);
```

### A10.2 The script's output

```
Model:
  wheel r 0.3702 m; 70 rpm = 1.167 rev/s = 7.33 rad/s
  25 km/h = 6.944 m/s → wheel 18.76 rad/s = 179.1 rpm; 20 mph = 8.941 m/s → 230.6 rpm
  crank rpm at 25 km/h: 10T 55.98, 12T 67.18, 14T 78.37, 16T 89.57, 18T 100.8, 21T 117.6, 24T 134.4, 28T 156.7, 32T 179.1, 36T 201.5, 42T 235.1, 50T 279.9
  motor: 600 W at 70 rpm = 81.85 N·m; 250 W = 34.1 N·m; 85 N·m at 70 rpm = 623.1 W
  crank torque available (rider 150 W + 340%): 50 rpm 28.65+85=113.6; 55 rpm 26.04+85=111; 60 rpm 23.87+81.17=105; 70 rpm 20.46+69.57=90.04; 75 rpm 19.1+64.94=84.03; 80 rpm 17.9+60.88=78.78; 85 rpm 16.85+57.3=74.15; 90 rpm 15.92+54.11=70.03; 92 rpm 15.57+52.94=68.51; 95 rpm 15.08+51.26=66.34
  slope force 100 kg: 8% 78.15, 10% 97.51, 12% 116.8, 15% 145.4, 20% 192.2, 25% 237.7, 30% 281.6, 35% 323.7 N
  bike MA (170 mm): 32×10 0.1435, 32×12 0.1722, 32×14 0.2009, 32×16 0.2296, 32×18 0.2583, 32×21 0.3014, 32×24 0.3444, 32×28 0.4018, 32×32 0.4592, 32×36 0.5166, 32×42 0.6027, 32×50 0.7175
  benchmark: front 245 N, rear 588 N; lift 33.33%; pitch-over 0% 0.8, 35% 0.4247, 50% 0.2683
  e-bike: CoM (0.33, 0.81); front 317.1 N; lift 40.74%; pitch-over 0% 0.8519, 35% 0.4737, 50% 0.3147
  wheels at 5 m/s: rear ω 16.67, KE rot 16.67 J, L 2; front ω 14.29, KE rot 28.57 J; spin total 45.24 J vs 1250 J (3.619%)
Worked examples: {"L1":{"rpm90rad":9.425,"wheel5":13.51},"L2":{"t90":52.5,"t60":45.47},"L3":{"ratio":1.619,"dev":3.766,"v80":5.021},"L4":{"front":360.8,"lift":45,"po":0.65},"L5":{"I":0.1837,"w":17.14,"ke":27}}
Items:
  sr-engage      10  (angle)  traps 36 points-for-angle, 0.1745 radians-for-degrees
  sr-engage-rad  0.1745  (number)  traps 10 same-value, 573 inverted-conversion
  sr-engage-54   6.667  (angle)  traps 10 same-value, 54 points-for-angle
  sr-quarter     1.571  (number)  traps 90 same-value, 0.25 revs-for-radians
  sr-cad-revs    1.167  (number)  traps 70 same-value, 4200 multiplied-60
  sr-cad-rad     7.33  (angular velocity)  traps 1.167 rev-for-rad, 439.8 forgot-60, 3.665 pi-not-2pi
  sr-cut-ms      6.944  (number)  traps 25 same-value, 90 inverted-conversion
  sr-cut-omega   18.76  (angular velocity)  traps 2.571 multiplied, 2.986 rev-for-rad, 9.379 diameter-for-radius
  sr-cut-rpm     2.986  (frequency)  traps 0.3126 rad-for-rev, 18.76 forgot-2pi
  sr-gear-cad    1.306  (frequency)  traps 6.824 ratio-upside-down, 2.986 wheel-for-crank
  sr-gear-50     1.737  (velocity)  traps 4.24 ratio-upside-down, 104.2 forgot-60
  sr-us          3.844  (frequency)  traps 0.4025 rad-for-rev, 2.986 same-value
  sr-alpha-crank 3.665  (angular acceleration)  traps 14.66 multiplied, 0.2728 inverted-rate
  sr-alpha-wheel 3.126  (angular acceleration)  traps 112.6 multiplied, 1.157 linear-for-angular
  sr-alpha-a     1.157  (acceleration)  traps 8.446 inverted-rate, 3.126 angular-for-linear
  kc-sr-1        12.57  (angular velocity)  traps 2 rev-for-rad, 754 forgot-60
  kc-sr-2        7  (velocity)  traps 57.14 inverted-rate
  kc-sr-3        3  (angular acceleration)  traps 48 multiplied
  ct-90          68  (torque)  traps 68000 mm-not-m, 2353 divided
  ct-30          34  (torque)  traps 68 ignored-angle, 58.89 cos-for-sin
  ct-175         70  (torque)  traps 68 same-value, 70000 mm-not-m
  ct-155         438.7  (force)  traps 10.54 multiplied, 400 same-crank
  ct-motor-push  500  (force)  traps 14.45 multiplied, 85 torque-for-force
  ct-ma-low      0.7175  (number)  traps 0.2939 ratio-upside-down, 1.563 forgot-lever, 0.4592 forgot-gears
  ct-ma-high     0.1435  (number)  traps 1.469 ratio-upside-down, 0.3125 forgot-lever
  ct-tire        287  (force)  traps 557.5 divided, 400 same-value
  kc-ct-1        41.25  (torque)  traps 41250 mm-not-m
  kc-ct-2        20.62  (torque)  traps 41.25 ignored-angle
  kc-ct-3        4  (number)  traps 0.25 ratio-upside-down
  tl-ratio       1.524  (number)  traps 0.6563 ratio-upside-down
  tl-dev         3.544  (length)  traps 1.524 ratio-for-distance, 0.5641 radius-for-circumference
  tl-speed       4.726  (velocity)  traps 283.6 forgot-60
  tl-omega       12.77  (angular velocity)  traps 2.032 rev-for-rad, 1.749 multiplied
  tl-wheel-t     106.3  (torque)  traps 43.52 ratio-upside-down, 68 same-value
  tl-tire-f      287  (force)  traps 39.33 multiplied, 45.68 circumference-for-radius
  tl-grade       237.7  (force)  traps 245 tan-for-sin, 980 weight-for-slope, 25 mass-for-weight
  tl-motor-t     81.85  (torque)  traps 8.571 rpm-for-rad, 4398 multiplied
  tl-rated-t     34.1  (torque)  traps 3.571 rpm-for-rad, 81.85 peak-for-rated
  tl-assist      105  (torque)  traps 23.87 forgot-motor, 81.17 motor-only, 119.4 peak-for-support
  kc-tl-1        2  (number)  traps 0.5 ratio-upside-down
  kc-tl-2        4.652  (length)  traps 0.7404 radius-for-circumference
  kc-tl-3        62.5  (torque)  traps 40 ratio-upside-down
  tp-front       245  (force)  traps 588 swapped-wheels, 25 mass-for-weight
  tp-rear        588  (force)  traps 833 whole-weight, 245 swapped-wheels
  tp-ebike-x     0.33  (length)  traps 0.4 unweighted-average, 0.8 added-positions
  tp-ebike-front 317.1  (force)  traps 662.9 swapped-wheels, 245 same-value
  tp-climb       33.33  (number)  traps 300 inverted-ratio, 18.43 degrees-for-percent
  tp-climb-e     40.74  (number)  traps 33.33 same-value, 245.5 inverted-ratio
  tp-flat-po     0.8  (number)  traps 1.25 inverted-ratio, 0.3333 wrong-wheel-distance
  tp-flat-a      7.84  (acceleration)  traps 0.8 g-for-ms2, 12.25 divided
  tp-slope       0.4247  (number)  traps 0.8 ignored-slope, 1.085 slope-added
  tp-slope-50    0.2683  (number)  traps 0.8 ignored-slope, 1.163 slope-added
  tp-ebike-po    0.8519  (number)  traps 0.8 same-value, 1.174 inverted-ratio
  kc-tp-1        320.7  (force)  traps 561.3 swapped-wheels
  kc-tp-2        0.6  (number)  traps 1.667 inverted-ratio
  sm-ring        0.18  (moment of inertia)  traps 0.6 not-squared, 0.09 disc-for-ring
  sm-disc        0.09  (moment of inertia)  traps 0.18 ring-for-disc, 0.3 not-squared
  sm-omega       16.67  (angular velocity)  traps 1.5 multiplied, 2.653 rev-for-rad
  sm-ke-rot      16.67  (energy)  traps 33.33 forgot-half, 1 forgot-square
  sm-ke-lin      25  (energy)  traps 50 forgot-half, 5 forgot-square
  sm-ke-front    28.57  (energy)  traps 38.89 wrong-radius, 57.14 forgot-half
  sm-share       3.619  (number)  traps 45.24 energy-for-percent, 1.333 one-wheel
  sm-l-wheel     2  (angular momentum)  traps 16.67 energy-for-L, 10 linear-for-angular
  sm-tuck        1.5  (frequency)  traps 0.6667 inverse-flipped, 1 same-value
  sm-tuck-l      94.25  (angular momentum)  traps 15 rev-for-rad, 296.1 energy-for-L
  kc-sm-1        0.16  (moment of inertia)  traps 0.4 not-squared
  kc-sm-2        20  (energy)  traps 40 forgot-half
  kc-sm-3        2  (angular momentum)  traps 10 energy-for-L
  kc-sr-4        [choice] 2π rad
  ct-tdc         [choice] zero: the push points straight through the pivot
  ct-shape       [choice] with the crank level and forward (90° past the top)
  ct-ma-def      [choice] output force ÷ input force
  ct-ma-lt1      [choice] it trades force for distance: the tire moves much farther than the pedal
  tl-cog         [choice] 32 teeth
  tl-cutoff      [choice] 18 teeth
  tl-trade       [choice] more torque at the wheel, but a slower speed for the same cadence
  tp-cond        [choice] the forces add to zero and the torques add to zero
  tp-nist        [choice] the bike with the higher center of mass
  kc-tp-3        [choice] the braking limit falls
  sm-bench       [choice] between the two: much of its mass is out near the rim
  sm-rim         [choice] the wheel with the mass near the hub
  sm-gyro        [choice] not supported: a bike built with no gyroscopic effect still balanced itself
  sm-heavy       [choice] not supported: stability comes from several design variables working together, not mainly from wheel spin
Practice sheets: p-sr-wheel 45, p-ct-torque 140, p-tl-speed 144, p-tp-front 112, p-sm-ke 35
Final rounds:
  f-sr-cad     A 8.378 | B 6.807 | C 9.948 | D 5.76
  f-sr-omega   A 16.22 | B 12.86 | C 20.27 | D 8.824
  f-sr-alpha   A 3.2 | B 4 | C 2.5 | D 1.5
  f-ct-torque  A 59.5 | B 74.25 | C 56 | D 60.8
  f-ct-crank   A 58.89 | B 46.92 | C 24.75 | D 66.25
  f-ct-ma      A 241.1 | B 192.9 | C 202.6 | D 180.8
  f-tl-dev     A 4.984 | B 4.394 | C 6.203 | D 2.908
  f-tl-wheelt  A 118.1 | B 96 | C 147.1 | D 56.25
  f-tl-cog     A 28 | B 24 | C 32 | D 21
  f-tp-front   A 280.6 | B 272.7 | C 294.8 | D 294
  f-tp-climb   A 36.84 | B 40 | C 32.94 | D 42.86
  f-tp-po      A 0.4576 | B 0.5393 | C 0.3386 | D 0.5744
  f-sm-i       A 0.2464 | B 0.2074 | C 0.2396 | D 0.108
  f-sm-ke      A 19.72 | B 7.346 | C 35.79 | D 6
  f-sm-tuck    A 1.68 | B 1.067 | C 1.25 | D 2
Loops:
  Quarry Loop rival Sol 32 × [18,21,32,18,18]: 668.4 s (3 shifts)
     Fire-road start: ratio 1.778, dev 4.135 m, 6.203 m/s, 96.73 s · Fire-road climb: ratio 1.524, dev 3.544 m, 4.43 m/s, 270.9 s · Quarry pitch: ratio 1, dev 2.326 m, 2.326 m/s, 51.59 s · Ridge singletrack: ratio 1.778, dev 4.135 m, 5.858 m/s, 153.6 s · Flat finish: ratio 1.778, dev 4.135 m, 6.203 m/s, 80.61 s
  Quarry Loop best 34 × [18,16,32,18,18]: 569.3 s (3 shifts)
     Fire-road start: ratio 1.889, dev 4.394 m, 6.59 m/s, 91.04 s · Fire-road climb: ratio 2.125, dev 4.943 m, 6.178 m/s, 194.2 s · Quarry pitch: ratio 1.063, dev 2.471 m, 2.471 m/s, 48.56 s · Ridge singletrack: ratio 1.889, dev 4.394 m, 6.224 m/s, 144.6 s · Flat finish: ratio 1.889, dev 4.394 m, 6.59 m/s, 75.87 s
  Valley Run rival Juno 34 × [21,18,28,18]: 642.6 s (3 shifts)
     Bike path: ratio 1.619, dev 3.766 m, 5.963 m/s, 251.6 s · Gravel rollers: ratio 1.889, dev 4.394 m, 6.59 m/s, 182.1 s · Short kicker: ratio 1.214, dev 2.824 m, 3.295 m/s, 45.52 s · Valley flats: ratio 1.889, dev 4.394 m, 6.737 m/s, 148.4 s
  Valley Run best 30 × [16,16,18,16]: 593.4 s (2 shifts)
     Bike path: ratio 1.875, dev 4.361 m, 6.905 m/s, 217.2 s · Gravel rollers: ratio 1.875, dev 4.361 m, 6.542 m/s, 183.4 s · Short kicker: ratio 1.667, dev 3.877 m, 4.523 m/s, 33.17 s · Valley flats: ratio 1.875, dev 4.361 m, 6.687 m/s, 149.5 s
  Summit Pitch rival Bram 30 × [18,32,42,24,12]: 1109 s (4 shifts)
     Valley warm-up: ratio 1.667, dev 3.877 m, 5.815 m/s, 103.2 s · Switchback climb: ratio 0.9375, dev 2.181 m, 2.544 m/s, 589.6 s · Summit pitch: ratio 0.7143, dev 1.661 m, 1.523 m/s, 52.53 s · Ridge: ratio 1.25, dev 2.908 m, 3.877 m/s, 206.4 s · Descent home: ratio 2.5, dev 5.815 m, 8.723 m/s [motor off], 137.6 s
  Summit Pitch best 34 × [18,18,36,16,10]: 661 s (3 shifts)
     Valley warm-up: ratio 1.889, dev 4.394 m, 6.59 m/s, 91.04 s · Switchback climb: ratio 1.889, dev 4.394 m, 5.126 m/s, 292.6 s · Summit pitch: ratio 0.9444, dev 2.197 m, 2.014 m/s, 39.73 s · Ridge: ratio 2.125, dev 4.943 m, 6.59 m/s, 121.4 s · Descent home: ratio 3.4, dev 7.908 m, 11.86 m/s [motor off], 101.2 s
Checks: 2685 passed, 0 failed.
```

## A11. Sources

The brief's verified facts used here (all accessed 2026-12-12):

| # | Used for | Source |
|---|---|---|
| F1, F2 | the pitch-over limit and NIST's tabulated values (Lesson 4) | L. Mordfin, NBSIR 75-786, National Bureau of Standards, 1975: https://nvlpubs.nist.gov/nistpubs/Legacy/IR/nbsir75-786.pdf (§3, pp. 7–10; §10.5, p. 29) |
| F3 | the benchmark bicycle's geometry and wheels (Lessons 4, 5) | Meijaard, Papadopoulos, Ruina, Schwab, *Proc. R. Soc. A* 463 (2007) 1955–1982, Table 1, doi:10.1098/rspa.2007.1857 |
| F4 | self-stability without gyroscopic effects (Lesson 5) | Kooijman et al., *Science* 332 (2011) 339–342 (abstract) |
| F5 | the same, in a university news story (Lesson 5) | Cornell Chronicle, 2011-04-14: https://news.cornell.edu/index%2Ephp/node/270218 |
| F6 | crank torque through the stroke (Lesson 2) | Jobson et al., *J Sports Sci Med* 8(3) (2009) 463–467: https://pmc.ncbi.nlm.nih.gov/articles/PMC3763294/ |
| F7 | crank lengths and chainrings (Lessons 2, 3) | a crankset maker's product page: https://www.sram.com/en/sram/models/fc-90-a1 (no brand named in the lab) |
| F8 | the cassette's cogs (Lessons 1–3) | a cassette maker's product page: https://www.sram.com/en/sram/models/cs-xg-1275-a1 (no brand named) |
| F9 | bicycle trail grades (Lessons 3, 4) | USDA Forest Service, *Trail Fundamentals*, Design Parameters, Bicycle: https://www.fs.usda.gov/recreation/programs/trail-management/documents/trailfundamentals/03-TrailDesignParaHandout_Sec508_01-24-17_150dpi.pdf (pp. 53–54) |
| F10 | the 29er's circumference (every lesson) | Michelin and Garmin, as recorded in the brief |
| F11 | engagement angles (Lesson 1) | https://www.dtswiss.com/en/engagement-angle-technology (no brand named) |
| R1 | the EU 250 W / 25 km/h limit (Lessons 1, 3) | Regulation (EU) No 168/2013, Art. 2(2)(h): https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32013R0168 |
| R2 | the motor's data sheet (Lessons 1–3) | a mid-drive motor maker's technical data: https://www.bosch-ebike.com/us/products/performance-line-cx-bdu480cx (no brand named) |
| R3 | the US 750 W / 20 mph definition (Lessons 1, 3) | 15 U.S.C. § 2085(b): https://www.law.cornell.edu/uscode/text/15/2085 |
| Careers | the two occupations (A4) | O*NET OnLine: [17-2141.00](https://www.onetonline.org/link/summary/17-2141.00), [49-3091.00](https://www.onetonline.org/link/summary/49-3091.00) |

**Standards** (read 2026-12-12): AP Physics 1 course page (https://apcentral.collegeboard.org/courses/ap-physics-1/course); NGSS [HS-PS3-1](https://www.nextgenscience.org/pe/hs-ps3-1-energy) (which also quotes HSN.Q.A.1); CCSS [HSA-CED](https://www.thecorestandards.org/Math/Content/HSA/CED/) (read 2026-12-08).

**Reference text for the lab's `REFS`:** OpenStax *College Physics 2e*, chapters 9 (Statics and Torque) and 10 (Rotational Motion and Angular Momentum), as the blueprint (§2) names it. The implementer records the section links.

---

# PART B: IMPLEMENTATION REQUIREMENTS

## B1. Placement

- **Lab:** id `assist-mode`, route `learning-lab/assist-mode/`, on the kit's mission shell (`mountMissions`). Root class `.asm`. MTB styling.
- **Sport:** MTB (no `sport` field). It's listed first on the five MTB Physics Unit 7 topic pages and becomes the Unit 7 card on the Physics course page.
- **Home topic:** `phys1.rotational-dynamics` (where the ported Test Loop lives, and Gear Ratio Lab's home).
- **Each topic → its lesson route:**

| Topic | Route |
|---|---|
| `phys1.rotational-kinematics` | `learning-lab/assist-mode/#spin` |
| `phys1.torque-and-levers` | `#torque` |
| `phys1.rotational-dynamics` | `#loop` |
| `phys1.static-equilibrium` | `#balance` |
| `phys1.rotational-inertia` | `#inertia` |

- **Gear Ratio Lab:** its tools are ported (B3), not linked. It stays live at its URL, with its progress kept. **After the owner signs Gate C**, its activity gets `listed: false` (the Jump Trajectory Lab precedent), so the topic pages show Assist Mode only. Until then it stays listed. Its code isn't changed.
- **Topic hooks:** unchanged.

## B2. Reuse

- **The kit:** the mission shell (`missions.js`), `ask.js` question types (quantity, number, choice, written), hints, practice sheets, the final, the artifact and the report; `kinematics.js` (`G`); `vec.js` for force components on the tip bench; `controls.js`; `dom.js` (`el()`, `svg()`); the floating calculator; Lock In; Fresh start.
- **Kit change 1, `quantity.js`:**
  - a **torque** kind: "N·m" (and "N m", "Nm") are accepted for a torque key. Today they're filed as energy, so the parser must let a torque key accept them while "J" stays wrong for torque (`wrong-unit`, "Torque is in N·m, not joules") and every energy key keeps accepting N·m as before
  - **angular acceleration** (rad/s², "rad/s^2"), **moment of inertia** (kg·m², "kg m^2", "kg*m^2") and **angular momentum** (kg·m²/s, "kg m^2/s", "kg*m^2/s")
  - **mph** as a velocity unit (× 0.44704)
  - existing kinds, units and tests don't change
- **Kit change 2, a new pure module `lesson-kit/rotation.js`:** `rpmToRadPerS`, `radPerSToRpm`, `engagementAngle`, `angularAccel`, `torque` (r, F, θ), `gearRatio`, `development`, `wheelTorque`, `tireForce`, `bikeMechanicalAdvantage`, `powerFromTorque` / `torqueFromPower`, `gradeForce`, `frontLoad`, `centerOfMass`, `liftGrade`, `pitchOverLimit` (ℓ, H, grade), `ringInertia`, `discInertia`, `rotationalKE`, `angularMomentum`, `tuckRate`, taking g as a parameter (default `G`). It names no lab (check-site) and gets its own unit test (`scripts/test-rotation.mjs`).
- **Lab-only logic (`logic/`):** the TR-1's numbers, the motor rule (B2 of the brief), the cut-off, the three loops, the setup runner and the rival race. This is the port of Gear Ratio Lab's `simulate()`, rewritten in SI with the torque limit replacing `push`.
- **Reference labs:** Speed by Design (MTB physics on the shell, `circular.js`, quantity answers); Speed Without Pedals (energy bars); Gear Ratio Lab (`learning-lab/gear-ratio-lab/index.html`: the source of the Test Loop's flow and wording).

## B3. Interactive activity requirements

| Interactive | Controls (and keyboard) | Live updates | Computed from the model | Presets | Graded? | Reduced motion |
|---|---|---|---|---|---|---|
| **Spin bench** (L1) | cadence 40–120 rpm; chainring 30/32/34; cog (F8); 36/54 engagement toggle | crank and wheel spinning at their rates; a speed gauge with the 25 km/h and 20 mph bands (unnumbered); a "motor off" badge past 25 km/h | `rotation.js` | 70 rpm in 32 × 14; 70 rpm in 32 × 50 | no | static, with rate arrows |
| **Crank bench** (L2) | crank angle (drag, or arrow keys in 15° steps); push 100–600 N ("model value"); crank length (F7's five) | push arrow split into "turns it" and "along the crank"; an unnumbered torque bar; a torque-vs-angle trace; the pedal-to-tire lever chain with force arrows | `rotation.js` | level; top dead centre | no | static |
| **Test Loop** (L3) | loop picker; chainring; a cog per section; "Run the numbers" boxes; Race; "Make one change" (one control) and a prediction box | per section: torque needed vs available (bars), motor on/off, walking marker; the race as two dots on the profile (yours and the rival's); totals with shift penalties | lab `logic/` on `rotation.js` | the three loops; each rival's setup viewable | **yes:** `loop-ratio`, `loop-dev`, `loop-speed`, `loop-time` (±1%), `loop-predict` (±5%) | the race shows final positions, no animation |
| **Tip bench** (L4) | slope −60% to +45%; braking 0–1 g ("model"); motor and battery on/off; center-of-mass height 0.7–1.1 m | wheel-load bars (unnumbered); a line dropped from the center of mass; a "tips here" marker when a load reaches zero | `rotation.js`, `vec.js` | flat; 33% climb; 35% and 50% descents | no | static |
| **Spin-up bench** (L5) | mass position (hub ↔ rim); "spin up"; tuck/open toggle; claim cards | two wheels spinning up under the same torque; the rider figure's spin rate; the research summary beside each claim | `rotation.js` | ring, disc, benchmark | no | static, with ω bars |

**What the Test Loop keeps from Gear Ratio Lab:** the phases (Spec → Plan → Lab → Race → Tune), the loop board with profile sketches, the setup editor (ring plus a cog per section), the "Run the numbers" table, the race against a named rival, the one-change prediction, the mechanic's written question, the round score (lab cells, race, no walking, tune, written) and medal, ranks, and past rounds. **What it changes:** SI units with km/h and mph alongside; F7's rings and F8's cogs; the 29er wheel only; the torque limit (with the motor and the cut-off) instead of `push`; three new loops; tracking through the mission shell. **What it drops:** Gear Ratio Lab's six "math class" task picker (Algebra I … Calculus). Its angular-speed task lives on as Lesson 1, and its other five are off-topic for this unit (Gate B question 3).

Every drawing is from the model, and no drawing decides a result. **No bench prints a number a question asks for:** bars and arrows have no value labels, and the Test Loop shows a section's speed and time only after the student has filled in that row. Each interactive states its model beside it: "Model rider 150 W · motor 3.4 × rider, up to 85 N·m and 600 W, off above 25 km/h · 25 N rolling and air · benchmark geometry · g = 9.8 m/s²".

## B4. Progress, XP and reporting

- **Question kinds** (`assist-mode:<kind>`, lowercase): every id in A7, `loop-ratio`, `loop-dev`, `loop-speed`, `loop-time`, `loop-predict`, `tl-mech`, the practice kinds `p-sr-wheel`, `p-ct-torque`, `p-tl-speed`, `p-tp-front`, `p-sm-ke`, and the 15 final ids.
- **Skills:** each kind maps to the full skill id of its A7 "Skill" column (`phys1.<topic>.<skill>`); the loop kinds map as their table.
- **Practice keys:** generated sheets and Test Loop cells get a question key (setup, section, cell) so new numbers count as new questions.
- **`content/classes/activities.mjs`:** an `ASSIST_MODE` map and the activity entry (type `lab`, status `live`, access `public`, home `phys1.rotational-dynamics`, route, summary, objectives, stages for the five routes, tracking `{ gameId: 'assist-mode', questions: ASSIST_MODE }`). Then `build-classes.mjs` and `build-catalog.mjs`. Gear Ratio Lab's entry is unchanged until Gate C (B1).
- **`supabase/rewards.sql`:** a `reward_activities` row for `assist-mode` ('Assist Mode', 'lab', 'phys1'), and `('assist-mode.final', 'assist-mode', 'Assist Mode: Assist Engineer', array[the 15 final ids])` in `reward_assessments`.
- **`scripts/check-site.mjs`:** the `LABS` entry (`course: 'phys1'`), the B6 disclaimers, the topic → lesson link check for all five routes, the kit-coupling list, and `rotation.js` in the kit list.
- **Knowledge base:** `build-knowledge-base.mjs`, and a row in `curriculum/mtb-research/used-concepts.md` (an e-MTB motor's torque and power against EU and US limits; the Test Loop ported from Gear Ratio Lab; climbing balance and pitch-over).
- **The report:** accuracy by lesson, slips by misconception (grouped: angles and spin rates · torque · gears and the motor · balance · spinning mass · units), the written answers, Test Loop best times, and buttons to revisit. Slips appear once, grouped.

## B5. Visual and accessibility requirements

- **Palette:** the site's dark lab palette.
- **Art:** original line drawings: a side-view e-MTB (no logos), a crank and spindle, a cassette and chain, a freehub's ratchet, loop profiles, a stick-figure rider. No photos and no brand names, so no licensing question.
- **Cues:** "motor on" / "motor off", "turns" / "walk", and "tips here" are words and icons, not colour alone.
- **Units in answer boxes:** each quantity box has a visible hint of the expected kind ("a torque, e.g. 68.0 N·m").
- Everything else per `teaching-framework.md` §5: keyboard, labels, `aria-live` feedback, reduced motion, 390 px with no sideways scroll (the Test Loop table scrolls inside its own region, with the section name sticky), 44 px targets; each bench has a text description.

## B6. Disclaimers to enforce

check-site must find all eight strings, word for word, in the lab (straight apostrophes):
1. "This lab works out what physics says about pedalling, climbing and braking. It isn't advice on how to climb, brake or ride any slope. Never test a pitch-over limit."
2. "Gear sizes and crank lengths here are numbers for a physics model. This isn't advice on what gearing or crank length to choose, buy or fit."
3. "The pedal force and cadence are model values, not targets."
4. "The trail grades are published design guidance quoted for their physics, not a guide to building a trail."
5. "The power and speed limits are quoted to explain their physics. This isn't legal advice about where an e-bike may be ridden; local rules differ."
6. "Never change or get around an e-bike's power or speed limit."
7. "The company and its bike are fictional; the motor numbers come from a published data sheet, and the limits from EU and US law."
8. "The test bike's geometry and wheels come from a published benchmark bicycle, not a real model; its mass, the rider's power, the tuck and the loops are model values."

**Where:**
- Disclaimer 1: every mission and the Assist Spec.
- Disclaimer 2: the spin bench, the crank bench, the Test Loop, and the Assist Spec.
- Disclaimer 3: the crank bench and the Test Loop.
- Disclaimer 4: beside every published grade (Lessons 3, 4) and on the Assist Spec.
- Disclaimers 5 and 6: Lessons 1 and 3 (wherever the limits appear) and the Assist Spec.
- Disclaimer 7: the opening screen and the Assist Spec.
- Disclaimer 8: the tip bench, the spin-up bench, the Test Loop and the Assist Spec.

## B7. Acceptance criteria

1. Every A10 value is recomputed by `scripts/test-assist-mode.mjs` from the lab's model through `rotation.js`, and matches the A10.1 script's independent formulas, including the loops' rival times and best setups.
2. Every question in every lesson, practice sheet and final round is well formed: it accepts its own answer (typed with a unit, and at its three-figure rounding), rejects every trap with the right code, and no trap sits in the answer's window.
3. Units: `ct-90` accepts "68 N·m", "68 N m" and "68 Nm"; "68 J" is `wrong-unit`. `sr-cut-rpm` accepts 179 rpm and 2.99 rev/s; 18.8 rad/s is `wrong-unit`. `tl-speed` accepts 4.73 m/s, 17.0 km/h and 10.6 mph. An energy answer in N·m (an existing lab) is still accepted.
4. `quantity.js`'s new kinds and `rotation.js` have unit tests, and every existing kit suite still passes.
5. All 19 unit skills are tracked: `questionKinds()` covers every skill in A2, and `activities.mjs` maps every kind.
6. The five MTB topic pages link to the five routes, Assist Mode first; the Physics course page's Unit 7 card is Assist Mode; Gear Ratio Lab stays listed until Gate C (B1).
7. The Test Loop reproduces Gear Ratio Lab's flow (B3): a full round on each loop runs from Spec to Results; walking and "motor off" appear exactly where the model says; the one-change prediction is graded at ±5%.
8. No bench shows a number a question asks for (B3).
9. The eight disclaimers appear where B6 says, and check-site enforces them.
10. The final: 15 items, four rounds with A10's numbers, pass at 12 of 15 first tries; the `assist-mode.final` row lists the 15 ids.
11. The Assist Spec prints on one Letter page in black from saved answers, with no recalculation.
12. The kit names no lab (check-site); no brand name appears anywhere in the lab.
13. `node scripts/check-site.mjs` and every offline suite pass.
14. Accessibility: every interactive works by keyboard; feedback is announced; reduced motion shows static frames; no sideways page scroll at 390 px; touch targets ≥ 44 px.

## B8. Non-goals

- **Not riding advice:** no climbing or braking technique, and no "how hard to brake". The pitch-over limit is physics, never a target (disclaimer 1).
- **Not bike setup or buying advice:** no recommended gearing, crank length, wheel or e-bike (disclaimer 2).
- **Not legal advice, and nothing about modifying a motor:** no tuning, "unlocking" or speed-limit workarounds, ever (disclaimers 5, 6).
- **Not trail building:** grades are quoted for their physics only (disclaimer 4).
- **No battery or range content** (Cycle Count covers batteries).
- **No brakes, rotors or brake heat** (Halfturn; the blueprint's Unit 9).
- **Not Climb Spec:** the brief's original recommendation isn't built, beyond the balance and wheel parts Assist Mode shares.
- **Gear Ratio Lab isn't deleted or changed;** only its listing changes, after Gate C.

---

## Open questions for the owner (Gate B)

1. **The Test Loop port** (your decision): Gear Ratio Lab's flow is copied into Lesson 3 in SI units, with the made-up push limit replaced by the torque the rider and motor can actually deliver. As drafted, it keeps F7's chainrings, F8's 10–50 cassette and the 29er only, so 36 T rings, the 51 T cog and 27.5 in wheels are dropped (no verified source). OK?
2. **Gear Ratio Lab's listing:** stays listed until you sign Gate C, then `listed: false` (its page and progress kept). OK?
3. **Gear Ratio Lab's "math class" picker** (six tasks from Algebra I to Calculus): dropped as drafted, since only the angular-speed one fits this unit and it's Lesson 1. Or keep it as an optional "Math corner" in the Test Loop?
4. **The tuck** (`angular-momentum`): a labelled model rider (15 → 10 kg·m²), as drafted, with the wheel's own L taught beside it. OK?
5. **New model numbers:** 25 N of rolling and air resistance, a 15 kg motor and battery at (0.50, 0.30) m, a 1.3 m/s walk, and the three loops. OK?
6. **The kit changes:** a torque kind (N·m accepted for torque while still accepted for energy), angular acceleration, moment of inertia, angular momentum and mph in `quantity.js`, plus a new `lesson-kit/rotation.js`. OK?
7. **The final covers 15 of 19 skills**, 3 per lesson (`angle-units`, `gear-ratio`, `angular-velocity` and `bike-stability` are tracked in their lessons). OK?
8. **The Unit 7 card** on the Physics course page becomes Assist Mode. OK?

---

## Addendum 1: review fixes (approved 2026-12-12)

The owner approved all of the review's recommended fixes (`lesson-specifications/reports/physics-u7-rotation-torque-and-mechanical-advantage-review.md`) in chat: "run all recommended fixes". The changed text is marked *(Addendum 1)* above. A10.1 and A10.2 were re-run after the change: `Checks: 2685 passed, 0 failed`, and the printed output matches the script line for line.

| Finding | Part A change | Part B / build change |
|---|---|---|
| **I1** (answers shown before a try) | None. | **New rule (B3, B5):** no example or note shown before a try may equal an answer.<br>• **Kit unit examples** (`quantity.js`): torque 92.0 N·m, angular acceleration 1.80 rad/s², moment of inertia 0.350 kg·m², angular momentum 4.50 kg·m²/s, frequency 2.4 Hz.<br>• **Assist Mode's own speed example:** 13.5 m/s, above every speed it asks for; the kit's 7.5 m/s is an answer on some Gear table sheets.<br>• **The "answers have units" note:** 92.0 N·m, 4.20 rad/s, 150 rpm, 1.80 rad/s², 0.350 kg·m², 9.50 J and 13.5 m/s.<br>• **Test:** `test-assist-mode.mjs` types every example and note value into every quantity key (lessons, all practice sheets, all final rounds) and requires a rejection. |
| **N1** (`p-tl-speed` hint 2) | None (A7 doesn't specify sheet hints). | Hint 2 gives the method; the computed distance per turn moves to hint 3. At 60 rpm that distance equals the speed. |
| **N2** (`kc-sr-1` repeated the worked example) | A7 `kc-sr-1`: **120 rpm in rad/s? → 12.6 rad/s**; traps 2.0 → `rev-for-rad`, 754 → `forgot-60`. A10.1 and A10.2 updated to match. | `logic/questions.js` and the test's copy of A10.1. |
| **N3** (the answer to `sr-cut-ms` printed above it) | A6 Lesson 1, "Turning into rolling", *Simple*: the method without the results. | The "rolling" workbench card reads "the EU's 25 km/h (R1): ÷ 3.6 for m/s, then ω = v ÷ r". |
| **N5** (race still frame) | — | The race, and its reduced-motion still frame, end when the first rider crosses the line, so the other dot shows where that rider is. |
| **N7** (time estimate) | — | The activity card reads "3¾ hours (5 lessons)", as A1 states. |

**Deviation accepted as built:**

| Spec text | As built | Why it's accepted |
|---|---|---|
| B3: `vec.js` for the tip bench | The tip bench's geometry comes from `rotation.js` and plain trigonometry. | The results are the same and `rotation.js` has its own tests. Speed by Design's equivalent was accepted. |

**Research errata (N4):** the brief's F4 row now records the sentence from the paper's abstract that A4, A6 and A7 quote: "Our results show that various design variables, like the front mass location and the steer axis tilt, contribute to stability in complex interacting ways." It was checked against the abstract (PubMed 21493856). Nothing in this spec or the lab changes.

