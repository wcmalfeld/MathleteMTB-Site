---
slug: physics-u4-work-energy-and-power
sport: mtb
stage: spec
status: approved
approved_by: owner
approved_on: 2026-12-11
approval_note: 'Gate B 2026-12-11: "approve the speed without pedals spec" (all five open-question defaults kept)'
previous: curriculum/mtb-research/physics-u4-work-energy-and-power.md
---

# Lesson specification: Speed Without Pedals

**Mathlete MTB · Physics · Unit 4: Work, Energy, and Power**

> Built from the approved research brief (`previous` above). Gate A was approved 2026-12-11 ("let's go with your recommendation": Speed Without Pedals).
>
> **Rules:**
> - Follow `curriculum/mathlete-philosophy.md`, `curriculum/teaching-framework.md`, the physics rules in `product-specs/physicsCourseBlueprint.md` §3 (units in answers, g = 9.8, tolerance checking, stated models, no riding experiments, not setup or gear advice), and the MTB limits in `curriculum/mtb-research/README.md`: no riding, bike-setup, trail-construction or training advice.
> - Every answer is computed and checked (§A10).
> - Real-world claims come only from the brief's verified facts, cited by ID (F1–F16).
>
> **Part A is the educational content and Part B is the software requirements.** Educators review Part A; the implementer builds both.
>
> **Authoring decisions** (the owner can overrule any at Gate B):
> - **The lessons follow the course map's order:** Work → Forms of Energy → Conservation (with pumping) → Power and Efficiency. It's also the story's order: the forces on one roller, the energy the rider carries, the ledger along the whole line, then the climb back to the top.
> - **One track carries all four lessons** (A5): the fictional **Kettle Creek Bike Park**'s dirt pump track, **Line 2**: ten rollers, each 0.5 m tall and 8 m crest to crest, inside the UCI's published racing range (F4). One test rider plus bike: **80 kg** (66 kg rider + 14 kg bike).
> - **Pumping is modeled as work the legs do** (brief A7), made concrete: the rider pushes against the bike through each valley with more force (1200 N) than they hold back with over each crest (700 N), over the same 0.30 m stroke, so the legs put in (1200 − 700) × 0.30 = **150 J per roller**. Rolling resistance takes **125.44 J per roller** (C_rr = 0.02, brief A4). So a pumping rider speeds up a little each roller; a coasting rider stalls on roller 9. The leg forces are labelled fictional classroom numbers, not technique.
> - **Air drag is left out** (brief A5, and the owner's Gate A choice of the recommendation as written). The model note says so.
> - **Units are SI, and every quantity answer carries its unit**, as in Frame by Frame and Soft Landings. `quantity.js` gains three kinds: power (W, kW), power per mass (W/kg) and stiffness (N/m, N/mm, kN/m) (B2). Efficiency is typed as a percent (a number box marked %). Ratios are plain numbers.
> - **Number answers are accepted within ±1%** (at least ±0.01), and prompts ask for three significant figures. Every key's three-figure rounding lands inside its window (A10).
> - **The final has 16 items covering all 14 skills** (power and efficiency twice). Pass: **13 of 16** on the first try (81%).
> - **Real numbers appear only where the brief verified them:** the 2024 world-championship lap (F7) for a real speed, the UCI roller range (F4), the XCO race power (F9), the 20% body efficiency and metabolic powers (F11, F12), and C_rr ≈ 0.02 (F13). Everything else is labelled fictional.

---

# PART A: EDUCATIONAL CONTENT

## A1. Metadata

| Field | Value |
|---|---|
| Sport | Mathlete MTB (`mtb`) |
| Course | Physics (`phys1`) |
| Unit | 4: Work, Energy, and Power |
| Lessons | 1. Forces on a Roller (`phys1.work-energy-theorem`) · 2. Energy on the Line (`phys1.energy-and-gravitation`) · 3. The Ledger (`phys1.conservation-of-energy`) · 4. The Climb (`phys1.work-and-power`) |
| Module name | **Speed Without Pedals.** Lab id `speed-without-pedals`. Checked 2026-12-11: no lab, lesson or file in `content/`, `learning-lab/`, `curriculum/lesson-library/`, `docs/`, `scripts/` or `lesson-specifications/` uses "speed-without-pedals", "Speed Without Pedals", "Kettle Creek", "Jules Arden" or "Energy Ledger". The existing pump-track labs are Pump Track Profile Lab (`pump-track-lab`) and Pump Track Architect (`pump-track-architect`). |
| Student role | Track analyst for the crew opening **Line 2** at **Kettle Creek Bike Park** (fictional). **Jules Arden** (fictional; they/them) leads the crew and asks the questions. The rider in the test runs is "the crew's test rider" and isn't named. |
| The track | **Line 2:** a straight run of ten dirt rollers (A5). |
| Artifact | **Energy Ledger:** a one-page "How does Line 2 work?" board for the track's opening, built from the student's saved answers (A9). |
| Estimated time | About 35 minutes per lesson (4 lessons), 20 minutes for the final and 10 for the Energy Ledger: about 2¾ hours |
| Levels | Foundation · Application · Challenge (stored as beginner, intermediate, advanced) |

## A2. Standards and learning objectives

**What was confirmed, and where (2026-12-11):**
- **AP Physics 1.** The course page on AP Central (https://apcentral.collegeboard.org/courses/ap-physics-1/course) lists **"Unit 3: Work, Energy, and Power"** (18%–23% of the multiple-choice section). As in Frame by Frame and Soft Landings, no topic number is cited; the unit is benchmarked to AP Unit 3 as a whole.
- **NGSS** (read on nextgenscience.org):
  - **HS-PS3-1:** "Create a computational model to calculate the change in the energy of one component in a system when the change in energy of the other component(s) and energy flows in and out of the system are known." Its boundary allows "systems of two or three components" and "thermal energy, kinetic energy, and/or the energies in gravitational … fields", exactly Line 2's ledger.
  - **HS-PS3-2:** "Develop and use models to illustrate that energy at the macroscopic scale can be accounted for as a combination of energy associated with the motion of particles (objects) and energy associated with the relative positions of particles (objects)." Its clarification names "the conversion of kinetic energy to thermal energy" and "the energy stored due to position of an object above the earth".
  - **HS-PS3-3** is not claimed: it's a design-and-build expectation, and this lab builds nothing.
- **Common Core mathematics:**
  - **HSN-Q.A.1** (read 2026-12-11): "Use units as a way to understand problems and to guide the solution of multi-step problems; choose and interpret units consistently in formulas; choose and interpret the scale and the origin in graphs and data displays."
  - **HSA-CED.A.4** (read 2026-12-08 for Frame by Frame): "Rearrange formulas to highlight a quantity of interest, using the same reasoning as in solving equations."

| Lesson | Skill id | Objective (student-facing) | Standard |
|---|---|---|---|
| 1 | `phys1.work-energy-theorem.work` | I can calculate the work a force does with W = Fd cos θ. | AP Physics 1 Unit 3; [HSN-Q.A.1](https://www.thecorestandards.org/Math/Content/HSN/Q/) |
| 1 | `phys1.work-energy-theorem.sign-of-work` | I can tell whether a force does positive, negative or zero work on a rider, from the angle between the force and the motion. | AP Physics 1 Unit 3 |
| 1 | `phys1.work-energy-theorem.work-energy` | I can use W_net = ΔKE to find a rider's speed after some work, or the force that did it. | AP Physics 1 Unit 3; [HSA-CED.A.4](https://www.thecorestandards.org/Math/Content/HSA/CED/) |
| 2 | `phys1.energy-and-gravitation.kinetic-energy` | I can calculate a rider's kinetic energy and explain why doubling the speed quadruples it. | AP Physics 1 Unit 3; [HS-PS3-2](https://www.nextgenscience.org/pe/hs-ps3-2-energy) |
| 2 | `phys1.energy-and-gravitation.potential-energy` | I can calculate gravitational potential energy from a zero level I choose, and show the change doesn't depend on that choice. | AP Physics 1 Unit 3; [HS-PS3-2](https://www.nextgenscience.org/pe/hs-ps3-2-energy); [HSN-Q.A.1](https://www.thecorestandards.org/Math/Content/HSN/Q/) |
| 2 | `phys1.energy-and-gravitation.elastic-energy` | I can calculate the energy stored in a compressed spring with ½kx², in metres. | AP Physics 1 Unit 3; [HSN-Q.A.1](https://www.thecorestandards.org/Math/Content/HSN/Q/) |
| 3 | `phys1.conservation-of-energy.bar-charts` | I can read and complete an energy bar chart: energy before, work in and out, energy after. | [HS-PS3-1](https://www.nextgenscience.org/pe/hs-ps3-1-energy); AP Physics 1 Unit 3 |
| 3 | `phys1.conservation-of-energy.conservation` | I can use conservation of mechanical energy to find a rider's speed at a crest or in a valley. | [HS-PS3-1](https://www.nextgenscience.org/pe/hs-ps3-1-energy); AP Physics 1 Unit 3; [HSA-CED.A.4](https://www.thecorestandards.org/Math/Content/HSA/CED/) |
| 3 | `phys1.conservation-of-energy.energy-losses` | I can account for the energy rolling resistance turns into heat, and see what it does to a coasting rider. | [HS-PS3-1](https://www.nextgenscience.org/pe/hs-ps3-1-energy); [HS-PS3-2](https://www.nextgenscience.org/pe/hs-ps3-2-energy) |
| 3 | `phys1.conservation-of-energy.pumping` | I can explain, with work, how a rider's legs add energy on a pump track without pedaling. | [HS-PS3-1](https://www.nextgenscience.org/pe/hs-ps3-1-energy); AP Physics 1 Unit 3 |
| 4 | `phys1.work-and-power.power` | I can calculate average power as W ÷ t and as F × v. | AP Physics 1 Unit 3; [HSN-Q.A.1](https://www.thecorestandards.org/Math/Content/HSN/Q/) |
| 4 | `phys1.work-and-power.climbing-power` | I can calculate the power needed to climb at a steady rate, mg × v_up. | AP Physics 1 Unit 3; [HSA-CED.A.4](https://www.thecorestandards.org/Math/Content/HSA/CED/) |
| 4 | `phys1.work-and-power.power-to-weight` | I can compare riders by watts per kilogram and explain why it decides who climbs faster. | AP Physics 1 Unit 3 |
| 4 | `phys1.work-and-power.efficiency` | I can calculate an efficiency and use it to find the energy a body really uses. | AP Physics 1 Unit 3; [HS-PS3-1](https://www.nextgenscience.org/pe/hs-ps3-1-energy) |

All 14 skills of the unit appear.

## A3. Prerequisite knowledge

| Needed | Taught in | How Speed Without Pedals helps a student who lacks it |
|---|---|---|
| Average speed = distance ÷ time | Physics Unit 2 (`phys1.kinematics`; MTB lab Frame by Frame) | `en-race-v` is the only item that needs it, with "speed = distance ÷ time" on the workbench. |
| Weight = mg, the normal force, friction as a force | Physics Unit 3 (`phys1.free-body-diagrams`, the course map's prerequisite; MTB lesson Newton's Laws) | Lesson 1 opens with the rider's four forces drawn on one roller, and gives F_rr = C_rr × m × g as a rule with its numbers. |
| Sine and cosine of an angle | Physics Unit 2 (`phys1.vectors`); Geometry Unit 3 (Panel Point) | The work bench draws the force's component along the motion, and "cos θ is the share of the force along the motion" is on the workbench. |
| Squares and square roots; rearranging a formula | Algebra 1 (Units 2 and 7) | Every speed-from-energy item has "v = √(2 KE ÷ m)" on the workbench, and its first hint says which formula to rearrange. |
| Percent | middle-school math | Lesson 4 shows "efficiency = useful out ÷ total in × 100%" with one worked example before any item. |

## A4. Real-world sport context

**The scenario.** Kettle Creek Bike Park (fictional) is opening **Line 2**, a dirt pump track. Jules Arden (fictional), the crew lead, wants a board at the entrance that answers the question every new rider asks: *how do you go fast with no pedaling and no hill?* The rules are clear (F2): on a pump track, "Speed … is generated by pumping the bike – not by pedalling and not by gravity." The student follows the crew's test rider along Line 2, roller by roller, and keeps an Energy Ledger: what each force does, what forms the energy takes, where it leaks away, what the legs put back, and finally what it costs the rider in watts, and in food, to climb back up to the trailhead.

**What's real (from the brief):**
- **The rules of the sport.** Pump tracks are "continuous circuits with successive waves and berms" where "Pulling and pushing (pumping) movements are used to pick up speed" (F1). Regulation 4.6.001 says speed is "generated by pumping the bike - not by pedalling and not by gravity" (F2). For international racing, "Pedalling shall not be an advantage", and speed must be maintained "not by a vertical drop within the track" (F3).
- **Track sizes.** For international racing, the UCI requires "variable rollers heights from 30cm to minimum 80cm" and "variable roller distances from 3m to 10m", and a winning lap of at least 15 seconds; it gives no building standard (F4). Line 2's 0.5 m rollers, 8 m apart, sit inside that range.
- **A real speed.** At the 2024 UCI Pump Track World Championships in Durban, on a "191-metre-long track", the men's final was won in 17.028 s and the women's in 19.100 s (F7). That's about 11.2 m/s and 10.0 m/s on average. (The lab uses the times, not the riders.)
- **Pumping is real research.** A TU Dortmund team modeled a rider and bike as two masses and showed the model "capture[s] the longitudinal bike acceleration resulting from the relative vertical motion between the rider's upper body and the bicycle"; a test rider on a real pump track's banked curve "solely employed pumping motions to generate speed, without any pedaling" (F5). A second study defines energy pumping as gaining kinetic energy "based on an active vertical center of mass movement in rollers" and finds speed rises with the athlete's maximal force and that timing is "fundamental" (F6). Both are research models (F5 is a preprint; F6 says it has "no quantitative validation").
- **Rolling resistance.** Nine cross-country tyres measured off-road had a mean coefficient of rolling resistance of 0.0219 (F13). Terrain matters most, and sand is worst (F14). The UCI recommends asphalt partly for its "Low rolling resistance" (F15).
- **Real riders' power.** In a national-level cross-country race, riders averaged 249 W, 3.6 W/kg, over 96 minutes, on a 3.8 km lap that "included 101 m climb" (F9). International riders averaged 283 W, 4.31 W/kg (F10).
- **The body as an engine.** A physics textbook gives the efficiency of "cycling and climbing" as 20%, against 30% for a gasoline engine and 98% for an electric motor (F11), and lists cycling at 13–18 km/h as using 400 W and at 21 km/h as 700 W of the body's energy (F12).
- **A real spring size.** Coil rear shocks are sold in strokes from 37.5 mm to 75 mm (F16); Line 2's fictional spring compresses up to 40 mm.
- Named events, organizations and studies are context, never affiliation.

**Modeling assumptions (from the brief, A1–A9):**
- **A1:** rider + bike is one 80 kg system, moving along a side view of a straight roller line.
- **A2:** g = 9.8 m/s².
- **A3:** rollers 0.5 m tall and 8 m apart (inside F4's range); a 0.8 m roller appears once, as the UCI's tallest minimum.
- **A4:** rolling resistance is a steady C_rr × m × g = 0.02 × 80 × 9.8 = 15.68 N against the motion, counted per metre along the track ("about the value measured for cross-country tyres off-road", F13).
- **A5:** no air drag. Distances are measured along the ground as if it were flat: one roller's path is 8.08 m, within 1% of 8 m (A10).
- **A6:** the coil spring is fictional, rated 70 N/mm (70 000 N/m), compressed up to 40 mm; **not a setting**.
- **A7:** pumping is work the rider's legs do on the bike: a push of 1200 N through each valley and 700 N over each crest, over a 0.30 m stroke. These are fictional classroom numbers, not technique.
- **A8:** climbing power = m g v_up, with no losses on the climb.
- **A9:** body efficiency 20% for cycling (F11).

**Careers** (brief §8): **mechanical engineers** "design, develop, build, and test mechanical and thermal sensors and devices" (BLS), for example a bike's energy budget; **exercise physiologists** "develop fitness and exercise programs to help people improve their health" (BLS), and measure power and efficiency as in F9–F12. Shown in Lesson 4's completion screen, with their BLS links.

**Fictional elements:** Kettle Creek Bike Park, Line 2 and its dimensions, the crew, Jules Arden, the test rider and their mass, the coil spring's rate, the leg forces, the climb trail (50 m up), and Riders A and B in Lesson 4.

**Disclaimers** (the brief's §10, word for word; B6):
1. "The bike park, its track, rider and numbers are fictional. Track sizes are within the UCI's published racing range, and the race times are real results, used only to get a real speed."
2. "Pumping is modeled simply, as work the rider adds each roller. Researchers use much more detailed models, and they're still an active research topic."
3. "This is a physics lesson, not riding or training advice. The spring rate and power numbers are not settings or training targets, and nothing here tells you how to ride, set up a bike or build a track."
4. A model note (the physics rules' "stated model"): "The model treats the rider and bike as one 80 kg object on a side view of the track, with rolling resistance of 0.02 × weight, no air drag, and g = 9.8 m/s². Real riding is messier."

## A5. The central model

**Line 2** (fictional; g = 9.8 m/s²). Height h is measured up from the valley floor unless a prompt says otherwise.

| Part | Model | Numbers |
|---|---|---|
| Rider + bike | one object (A1) | 66 kg + 14 kg = **80 kg**; weight mg = **784 N** |
| Rollers | ten, each a smooth bump from valley to crest and back (A3) | **0.5 m** tall, **8 m** crest to crest (valley to crest 4 m) |
| Start deck | a flat start, used only for the zero-level lesson | **1.2 m** above the valleys |
| Rolling resistance | steady force against the motion (A4) | 0.02 × 80 × 9.8 = **15.68 N**: **62.72 J** valley to crest, **125.44 J** per roller |
| Gravity over a roller | negative work up the face, positive down the back | ∓ mgh = ∓ **392 J**; net 0 per roller |
| Pumping | the legs' work per roller (A7) | (1200 N − 700 N) × 0.30 m = **150 J** |
| Entry | the rider enters the first valley | **6.0 m/s** (KE 1440 J) |
| Coil spring | fictional, not a setting (A6) | **70 N/mm = 70 000 N/m**; 20 mm → 14 J; 40 mm → 56 J |
| The climb back | the trail from the track to the trailhead (A8) | **50 m** up |

**The ledger, roller by roller** (computed in A10):

| | Roller 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|
| Coasting: speed at the crest (m/s) | 4.96 | 4.64 | 4.28 | 3.90 | 3.48 | 2.99 | 2.41 | 1.64 | stalls | — |
| Coasting: speed in the valley after (m/s) | 5.73 | 5.45 | 5.16 | 4.84 | 4.51 | 4.15 | 3.75 | 3.30 | — | — |
| Pumping 150 J: speed in the valley after (m/s) | 6.05 | 6.10 | 6.15 | 6.20 | 6.25 | 6.30 | 6.35 | 6.40 | 6.44 | 6.49 |

**Key values:**
- **The puzzle's answer:** with no pumping, each roller costs 125.44 J, so a rider entering at 6.0 m/s clears **8 crests and stalls on the 9th**. With 150 J of pumping per roller, they gain 24.56 J per roller and leave the line faster than they came in. Break-even is 125.44 J per roller.
- **Why the legs can put energy in:** through a valley the track curves up, so the ground pushes back harder than the rider's weight; over a crest it pushes back less. A rider who pushes the bike away hard through the valley and lets it come up into them over the crest does more positive work than negative: (1200 − 700) × 0.30 = 150 J. This is the swing-pumping idea, and matches what the research models describe (F5, F6). It's said as physics, not as a riding instruction (disclaimer 3).
- **Crest speed, no losses:** KE 1440 − 392 = 1048 J → **5.12 m/s**; with the 62.72 J loss up the face → **4.96 m/s**.
- **A real race speed:** 191 m ÷ 17.028 s = **11.2 m/s** (F7); for an 80 kg rider and bike that's about **5020 J**, 3.5 times the test rider's 1440 J.
- **The climb:** 80 × 9.8 × 50 = **39 200 J**; at 0.20 m/s up (250 s), **157 W**; per kilogram of rider, **2.38 W/kg**, under the national-level race average of 3.6 W/kg (F9). At 20% efficiency (F11), the body uses **196 kJ** for it.
- **Holding speed:** against rolling resistance alone at 6.0 m/s, P = 15.68 × 6.0 = **94.1 W**; the pumping power at 150 J per 1.25 s is **120 W**.

**What's physically meaningful:** masses, heights, speeds, times, powers and efficiencies are positive; work and changes in energy carry signs. Speeds stay between 0 and 12 m/s. Efficiency is between 0 and 100%.

**What the model leaves out** (said beside the track): air drag; the true curved path (under 1% longer); the rider as a body that moves relative to the bike (only its work is counted); berms; and every detail of real pumping technique.

## A6. Lessons: progressive teaching sequence

Every lesson ends with a written reflection, saved for the tutor and printed on the Energy Ledger.

### Lesson 1: Forces on a Roller (`phys1.work-energy-theorem`)

1. **Hook:** "Jules points at the first roller. 'Four things push or pull on our test rider here: gravity, the ground, rolling resistance and their own legs. Which ones are giving the rider energy, and which are taking it away?'"
2. **Objectives:** `work`, `sign-of-work`, `work-energy`.
3. **Concepts and explanations:**
   - **Work.**
     - *Simple:* a force does work when it moves something along. W = F d cos θ, where θ is the angle between the force and the motion. The unit is the joule: 1 J = 1 N·m.
     - *Advanced:* only the force's component along the motion counts, F cos θ. Work is a scalar: it has a sign, not a direction.
     - *Common errors:* leaving out cos θ (`no-cos`); using sin for cos (`sin-cos-swap`); using the weight for the rolling-resistance force (`weight-not-friction`); forgetting g in C_rr × m × g (`forgot-g`).
   - **The sign of work.**
     - *Simple:* positive when the force has a part along the motion (θ < 90°), negative when against it (θ > 90°), zero when it's sideways (θ = 90°).
     - *Advanced:* up a roller's face gravity does −mgh; down its back, +mgh; whatever the shape between, so over a whole roller gravity's work is zero. The normal force is always perpendicular to the ground, so on a smooth track it does no work. Rolling resistance always points backward: negative work.
     - *Common errors:* dropping the sign (`sign-dropped`); using the path length for the height (`path-not-height`); thinking the normal force does work because it's big (`big-force-does-work`).
   - **Net work and kinetic energy.**
     - *Simple:* the total work of all the forces equals the change in kinetic energy: W_net = ΔKE = ½mv² − ½mv₀².
     - *Advanced:* to find a speed, add W_net to the KE, then v = √(2 KE ÷ m). To find a force, divide the change in KE by the distance.
     - *Common errors:* taking W ÷ m off the speed (`linear-in-v`); forgetting the square root (`no-sqrt`); giving the work for the force (`work-for-force`); counting only one force (`one-force`); adding a loss (`loss-added`); not cancelling gravity's work over a full roller (`gravity-not-cancelled`).
4. **Predict first:** "Over one whole roller, valley to valley, does gravity do positive work, negative work, or none?" (Positive / Negative / None overall.) It's revealed on the work bench.
5. **Worked example: rolling resistance on a flat 10 m.**
   - **Given:** 80 kg; C_rr = 0.02; the rider rolls 10 m along level ground.
   - **The force:** F = 0.02 × 80 × 9.8 = 15.68 N, pointing backward.
   - **The work:** W = 15.68 × 10 × cos 180° = −156.8 J.
   - **The speed after,** from 6.0 m/s: KE = 1440 − 156.8 = 1283.2 J, so v = √(2 × 1283.2 ÷ 80) ≈ 5.66 m/s.
   - **In context:** rolling resistance quietly takes energy every metre. That's the leak the rider has to plug.
6. **Interactive activity: the work bench.**
   - A force arrow and a motion arrow on a roller drawing: force size (0–1000 N), distance (0–30 m) and the angle between them (0–180°).
   - It shows F cos θ as a shadow on the motion arrow and the work with its sign, labelled positive, negative or zero.
   - Presets: rolling resistance (180°), the ground's normal force (90°), gravity on the face and on the back, a push along the handlebar at 25°.
   - **Discovery:** the sign of work is set by the angle alone; at 90° there's no work however big the force.
7. **Guided practice:** `wk-push`, `wk-rr-force`, `wk-rr`, `wk-normal`, `wk-face`, `wk-back`, `wk-sign`, `wk-rr-sign`, `we-coast`, `we-brake`, `we-net`, `we-net-v`, `wk-write` (A7).
8. **Knowledge check:** `kc-wk-1`, `kc-wk-2`, `kc-wk-3`.
9. **Independent practice:** **"New force"** (`p-wk`): a force of 50–300 N (steps of 50) over 5–30 m (steps of 5) at 0°, 30°, 60°, 120°, 150° or 180° gives the work, with its sign. 216 sheets.
10. **Completion:** badge **Work Spotter**.

### Lesson 2: Energy on the Line (`phys1.energy-and-gravitation`)

1. **Hook:** "Jules reads out the 2024 world-championship result: 191 m in 17.028 seconds (F7). 'That's fast. But our test rider has energy in three places at once: in their speed, in their height on a roller, and squeezed into the bike's spring when they land. How much is in each?'"
2. **Objectives:** `kinetic-energy`, `potential-energy`, `elastic-energy`.
3. **Concepts and explanations:**
   - **Kinetic energy.**
     - *Simple:* KE = ½mv², in joules.
     - *Advanced:* speed is squared, so double the speed and KE is four times bigger.
     - *Common errors:* mv, the momentum (`momentum-for-energy`); no ½ (`no-half`); doubling instead of quadrupling (`linear-ke`); time ÷ distance for a speed (`inverted-rate`).
   - **Gravitational potential energy.**
     - *Simple:* GPE = mgh, where h is the height above a zero level you choose.
     - *Advanced:* the choice of zero changes every GPE but never a change in GPE. Below the zero, GPE is negative.
     - *Common errors:* forgetting g (`forgot-g`); halving (`half-mgh`); centimetres for metres (`cm-not-m`); keeping the old zero (`old-zero`); adding heights instead of subtracting (`added-heights`); giving a level for a change (`level-not-change`).
   - **Elastic energy.**
     - *Simple:* a spring compressed by x stores ½kx². Use k in N/m and x in metres.
     - *Advanced:* F = kx, so k = F ÷ x; 70 N/mm is 70 000 N/m. Double the compression and the energy is four times bigger. (Line 2's spring is fictional, and its rate isn't a setting: disclaimer 3.)
     - *Common errors:* millimetres in the formula (`mm-not-m`); no ½ (`no-half`); no square (`no-square`); doubling (`linear-spring`); F × x for k (`multiplied`).
4. **Predict first:** "The world-championship winner averaged about 11 m/s; the test rider rolls in at 6 m/s. With the same mass, how many times more kinetic energy does the faster rider have: about 2, about 3.5, or about 11?" It's revealed on the energy bench (3.5).
5. **Worked example: the three energies at one moment.**
   - **Given:** 80 kg, on top of a 0.5 m crest at 5.12 m/s, with the spring squeezed 20 mm from the last landing.
   - **KE:** ½ × 80 × 5.12² ≈ 1048 J. **GPE** (zero at the valley): 80 × 9.8 × 0.5 = 392 J. **Spring:** ½ × 70 000 × 0.020² = 14 J.
   - **In context:** almost all of it is motion; the spring's share is tiny. The bike's spring is there to smooth the ride, not to store the energy that moves the rider.
6. **Interactive activity: the energy bench.**
   - A side view of two rollers with the rider; drag (or arrow-key) the rider along; a speed slider (0–12 m/s); a zero-level picker (valley / start deck / crest); a spring-compression slider (0–40 mm).
   - Three bars: KE, GPE (which can go below zero) and spring energy, with values.
   - Presets: the 2024 race speed (11.2 m/s); the test rider at 6.0 m/s; a 0.8 m UCI roller (F4).
   - **Discovery:** moving the zero shifts every GPE bar by the same amount; the difference between two places doesn't move.
7. **Guided practice:** `en-race-v`, `en-race-ke`, `en-ke`, `en-ke-x`, `en-gpe`, `en-gpe-uci`, `en-zero`, `en-zero-d`, `en-zero-c`, `en-spring`, `en-spring-x`, `en-spring-k`, `en-write`.
8. **Knowledge check:** `kc-en-1`, `kc-en-2`, `kc-en-3`.
9. **Independent practice:**
   - **"New rider"** (`p-ke`): 60–100 kg (steps of 5) at 2–12 m/s (steps of 1) gives the KE. 99 sheets.
   - **"New spring"** (`p-spring`): k = 40 000–90 000 N/m (steps of 10 000), x = 10–50 mm gives the stored energy. 30 sheets.
10. **Completion:** badge **Energy Counter**.

### Lesson 3: The Ledger (`phys1.conservation-of-energy`)

1. **Hook:** "Jules sends the test rider down Line 2 twice: once just rolling, once pumping. 'Rolling, they ran out of speed on roller 9. Pumping, they came out faster than they went in, and nobody pedaled. Where did the energy come from?'"
2. **Objectives:** `bar-charts`, `conservation`, `energy-losses`, `pumping`.
3. **Concepts and explanations:**
   - **Energy bar charts.**
     - *Simple:* bars for KE and GPE before, the work done on the rider from outside (in or out), and KE and GPE after. Before + work in − work out = after.
     - *Advanced:* the system is rider + bike. Rolling resistance's work leaves the system as heat and sound; the legs' work, counted on the bike, enters it. (Treating the body's chemical energy as outside the system makes the legs an outside source.)
     - *Common errors:* adding GPE when it should come from KE (`added-gpe`); giving the GPE for the KE (`gpe-for-ke`); forgetting the pump (`pump-ignored`); adding a loss (`loss-added`).
   - **Conservation of mechanical energy.**
     - *Simple:* with no losses, KE + GPE stays the same: ½mv₁² + mgh₁ = ½mv₂² + mgh₂.
     - *Advanced:* the mass cancels, so v₂ = √(v₁² + 2g(h₁ − h₂)). Speeds don't add; energies do.
     - *Common errors:* subtracting speeds (`subtracted-speeds`); adding speeds (`added-speeds`); using only the fall's speed (`fall-speed-only`).
   - **Losses.**
     - *Simple:* rolling resistance turns 15.68 J of every metre's motion into heat and sound: 125.44 J per roller.
     - *Advanced:* the energy isn't destroyed; it leaves the mechanical bars. With a fixed loss per roller, a coasting rider's KE drops in equal steps until they can't climb the next crest.
     - *Common errors:* giving the force for the work (`force-not-work`); half a roller for a whole (`half-roller`, `whole-roller`); ignoring the loss (`ignored-loss`); ignoring the height (`ignored-height`); subtracting mgh every roller (`height-each-time`).
   - **Pumping.**
     - *Simple:* the rider's legs push on the bike. Through each valley the ground pushes back hard; over each crest, gently. Push hard while extending in the valley and ease off while drawing up at the crest, and the legs do more positive work than negative.
     - *Advanced:* net leg work per roller = (F_valley − F_crest) × stroke. If that beats the loss per roller, the rider speeds up with no pedals and no drop. Real riders and research models are far more detailed (F5, F6; disclaimer 2), and none of it is riding advice (disclaimer 3).
     - *Common errors:* adding the two pushes (`added-strokes`); counting only the valley (`valley-only`); thinking the energy comes from the track or from nowhere (`energy-from-nowhere`).
4. **Predict first:** "Coasting from 6.0 m/s, losing 125 J per roller, how many 0.5 m crests does the test rider clear before stalling: about 3, about 8, or about 11?" It's revealed on the ledger (8).
5. **Worked example: one pumped roller, as a bar chart.**
   - **Before** (first valley): KE ½ × 80 × 6.0² = 1440 J; GPE 0.
   - **Work in** (legs): (1200 − 700) × 0.30 = 150 J. **Work out** (rolling resistance, 8 m): 15.68 × 8 = 125.44 J.
   - **After** (next valley): KE = 1440 + 150 − 125.44 = 1464.56 J; GPE 0. So v = √(2 × 1464.56 ÷ 80) ≈ 6.05 m/s.
   - **In context:** gravity gave back exactly what it took on the way up. The rider is 0.05 m/s faster, paid for by their legs.
6. **Interactive activity: the Line 2 ledger.** (The signature interactive.)
   - The ten rollers side-on, the rider, and a "Pump" switch (coast / pump).
   - Sliders: entry speed (4.0–8.0 m/s), C_rr (0.010–0.030; 0.02 marked "about the measured off-road value", F13), valley push and crest push (400–1500 N) and stroke (0.10–0.40 m), which set the pump work per roller.
   - Step roller by roller (buttons and arrow keys) or run it. At each roller, an energy bar chart: KE and GPE before; work in (legs) and out (rolling resistance → heat); KE and GPE after. A running "heat so far" and "legs so far".
   - Where a coasting rider can't reach a crest, the ledger shows "stalls on roller n".
   - **Discovery:** coasting stalls on roller 9; pumping more than 125.44 J per roller speeds the rider up; break-even is exactly the loss.
7. **Guided practice:** `co-total`, `co-crest-ke`, `co-crest-v`, `co-drop-v`, `co-loss`, `co-crest-loss`, `co-after`, `co-where`, `co-count`, `co-bars`, `pu-net`, `pu-when`, `pu-enough`, `pu-v`, `pu-write`.
8. **Knowledge check:** `kc-co-1`, `kc-co-2`, `kc-co-3`.
9. **Independent practice:** **"New drop"** (`p-co-v`): a rider at 2–6 m/s on a crest (steps of 1) rolls down 0.3–0.8 m (steps of 0.1), no losses; find the speed at the bottom. 30 sheets.
10. **Completion:** badge **Ledger Keeper**.

### Lesson 4: The Climb (`phys1.work-and-power`)

1. **Hook:** "Line 2 is done, and the test rider rides back up the 50 m climb trail to the trailhead. Jules asks: 'How hard was that, in watts? How do they compare with real racers? And how much of their breakfast did it burn?'"
2. **Objectives:** `power`, `climbing-power`, `power-to-weight`, `efficiency`.
3. **Concepts and explanations:**
   - **Power.**
     - *Simple:* power is work per second: P = W ÷ t, in watts (1 W = 1 J/s). For a steady force at a steady speed, P = F × v.
     - *Advanced:* the same work done faster needs more power. A minute is 60 seconds: convert before multiplying watts by time.
     - *Common errors:* multiplying for dividing (`multiplied`); dividing for multiplying (`divided`); time ÷ work (`inverted-rate`); using the weight for the drag force (`weight-not-friction`); minutes as seconds (`minutes-not-seconds`); joules for kilojoules (`j-not-kj`).
   - **Climbing power.**
     - *Simple:* climbing h metres takes mgh of work. At a steady climbing rate v_up, the power is m g v_up.
     - *Advanced:* m is rider + bike (A8 ignores the losses on the climb, so real climbs need more). Rearranged: the time is mgh ÷ P.
     - *Common errors:* forgetting g (`forgot-g`); leaving out the bike (`forgot-bike`).
   - **Power-to-weight.**
     - *Simple:* watts per kilogram, P ÷ m (by convention, the rider's body mass).
     - *Advanced:* the climbing rate is P ÷ (m_total g). A lighter rider with fewer watts can climb faster if their watts per kilogram are higher. Real XCO riders averaged 3.6 W/kg over a whole race (F9).
     - *Common errors:* dividing by rider + bike (`total-mass`); kilograms per watt (`inverted-rate`).
   - **Efficiency.**
     - *Simple:* efficiency = useful energy out ÷ energy in × 100%. A cycling body is about 20% efficient (F11).
     - *Advanced:* so the body uses about 5 times the work it delivers; the other 80% becomes heat. Energy in = useful out ÷ efficiency.
     - *Common errors:* in ÷ out (`inverted-rate`); a decimal for a percent (`decimal-not-percent`); multiplying by the efficiency (`multiplied-eff`); ignoring it (`ignored-eff`); giving the output or the input for the heat (`output-not-heat`, `input-not-heat`).
4. **Predict first:** "Rider A (66 kg) makes 200 W; Rider B (80 kg) makes 230 W. Each has a 14 kg bike. Who climbs faster?" (A / B / The same.) It's revealed on the climb bench.
5. **Worked example: the climb back up.**
   - **Given:** 80 kg (rider and bike), 50 m up, in 250 s.
   - **Work:** 80 × 9.8 × 50 = 39 200 J. **Power:** 39 200 ÷ 250 = 156.8 W (the same as 80 × 9.8 × 0.20 m/s).
   - **Per kilogram:** 156.8 ÷ 66 ≈ 2.38 W/kg, below the 3.6 W/kg a national-level racer averaged over a whole race (F9).
   - **Food energy:** at 20% (F11), 39 200 ÷ 0.20 = 196 000 J = 196 kJ.
   - **In context:** the climb's watts are modest; the body's real cost is five times the work.
6. **Interactive activity: the climb bench.**
   - Sliders: rider mass (45–100 kg), bike mass (8–20 kg), power (50–400 W), climb height (10–150 m), efficiency (15–25%).
   - It shows the climbing rate, the time to the top, W/kg, and the food energy, plus a race line at 3.6 W/kg (F9) labelled as a group average from one study.
   - Presets: the test rider (66 + 14 kg, 157 W, 50 m); Riders A and B; the XCO lap's 101 m climb (F9).
   - **Discovery:** for the same climb, time depends on watts per total kilogram, not on watts alone.
7. **Guided practice:** `pw-roller`, `pw-fv`, `pw-race`, `cl-work`, `cl-power`, `cl-rate`, `cl-time`, `pw-wkg`, `pw-naess`, `pw-a-wkg`, `pw-b-wkg`, `pw-compare`, `ef-calc`, `ef-heat`, `ef-food`, `pw-write`.
8. **Knowledge check:** `kc-pw-1`, `kc-pw-2`, `kc-pw-3`.
9. **Independent practice:** **"New climb"** (`p-cl`): rider + bike 70–100 kg (steps of 5), 20–100 m up (steps of 20), in 120–600 s (steps of 120) gives the climbing power. 175 sheets.
10. **Completion:** badge **Watt Reader**, with the careers card (mechanical engineer, exercise physiologist; A4).

## A7. Question bank (every question)

- **Quantity answers** are typed with their unit ("1630 J", "15.7 N", "5.66 m/s", "157 W", "2.38 W/kg", "70 000 N/m", "196 kJ"). They're accepted within ±1% (at least ±0.01) in any unit of the right kind (B2): 196 kJ and 196 000 J are the same. Prompts ask for three significant figures where the answer isn't exact.
- **Plain numbers** (`en-ke-x`, `en-spring-x`, `co-count`) and **percents** (`ef-calc`, `kc-pw-3`, the final's `f-pw-eff`, typed in a box marked %) have the same window.
- **Missing units** get "Add the unit (for example J)." and aren't counted as a try. **A unit of the wrong kind** is wrong, with code `wrong-unit`.
- **Signs:** work and changes of energy carry their sign; the prompt says "with its sign".
- **Rounded model values:** where a prompt shows a value from the model (11.2 m/s), the key is computed from the value shown, and A10 checks it's within the window of the exact one.
- Every drawing or chart an item refers to is on screen with it.

### Lesson 1: Forces on a Roller

| ID | Skill | Level | Type | Prompt | Answer | Hints (1 → 3) | Solution | Traps (value → code → feedback) |
|---|---|---|---|---|---|---|---|---|
| `wk-push` | work | Foundation | quantity | After a run the rider walks their bike 30 m back to the start, pushing on the bars with 60 N at 25° below horizontal. Work done by the push? | 1630 J (1631.35) | 1. W = Fd cos θ. 2. θ is between the push and the motion: 25°. 3. 60 × 30 × cos 25°. | 60 × 30 × cos 25° ≈ 1630 J. | 1800 → `no-cos` → "Only the part of the push along the motion counts: × cos 25°." · 761 → `sin-cos-swap` → "Along the motion is the side next to the angle: cos." |
| `wk-rr-force` | work | Foundation | quantity | Rolling resistance is C_rr × m × g, with C_rr = 0.02 (about the value measured off-road, F13). For the 80 kg rider and bike, how big is it? | 15.7 N (15.68) | 1. Multiply all three. 2. g = 9.8. 3. 0.02 × 80 × 9.8. | 15.68 N. | 1.6 → `forgot-g` → "Use the weight, m × g." · 784 → `weight-not-friction` → "That's the whole weight; multiply by 0.02." |
| `wk-rr` | work | Application | quantity | The rider rolls 10 m along a level stretch. Work done by rolling resistance, with its sign? | −157 J (−156.8) | 1. The force points backward. 2. θ = 180°, cos = −1. 3. 15.68 × 10 × (−1). | −156.8 J. | +157 → `sign-dropped` → "It points against the motion: negative." · −16 → `forgot-g` |
| `wk-normal` | sign-of-work | Foundation | choice | On that level stretch, the ground's normal force (784 N, straight up) does how much work? Options: zero: it's perpendicular to the motion; positive: it holds the rider up; negative: it pushes against the tyres; it depends on the speed. | zero: it's perpendicular to the motion | 1. Angle between up and forward? 2. 90°. 3. cos 90° = 0. | W = 784 × 10 × cos 90° = 0. | positive → `big-force-does-work` → "A big force at 90° does no work." · negative / depends → `big-force-does-work` |
| `wk-face` | sign-of-work | Application | quantity | Rolling up a roller's face, the rider rises 0.5 m. Work done by gravity, with its sign? | −392 J | 1. Gravity points down; the rider goes up. 2. W = −mgh. 3. 80 × 9.8 × 0.5. | −392 J. | +392 → `sign-dropped` → "Gravity is against an upward motion: negative." · −3140 → `path-not-height` → "Gravity's work depends on the height, 0.5 m, not the 4 m path." |
| `wk-back` | sign-of-work | Application | quantity | Rolling down the back of the same roller, 0.5 m down. Work done by gravity? | +392 J | 1. Now gravity is along the drop. 2. +mgh. 3. 392 J. | +392 J. | −392 → `sign-dropped` · 40 → `forgot-g` |
| `wk-sign` | sign-of-work | Foundation | choice | On a roller's back side, which force does positive work on the rider? Options: gravity; rolling resistance; the ground's normal force; none of them. | gravity | 1. Which has a part along the motion? 2. Down the back… 3. … | Gravity has a component down the slope, along the motion. | rolling resistance → `sign-dropped` → "It always points backward." · normal → `big-force-does-work` · none → `sign-dropped` |
| `wk-rr-sign` | sign-of-work | Foundation | choice | Rolling resistance's work is… Options: negative, always: it points against the motion; positive going downhill; zero on a level track; positive, because it's a push. | negative, always … | 1. Which way does it point? 2. Backward. 3. θ = 180°. | Always negative. | others → `sign-dropped` |
| `we-coast` | work-energy | Application | quantity | The rider enters that 10 m level stretch at 6.0 m/s and coasts. Speed at the end? | 5.66 m/s (5.664) | 1. KE before = ½ × 80 × 6.0². 2. Add the work: −156.8 J. 3. v = √(2 KE ÷ m). | √(2 × 1283.2 ÷ 80) ≈ 5.66 m/s. | 4.04 → `linear-in-v` → "Work changes the energy, not the speed directly." · 32.1 → `no-sqrt` → "Take the square root." |
| `we-brake` | work-energy | Application | quantity | At the end of Line 2 the rider slows from 6.0 to 2.0 m/s over 8.0 m. Average backward force (brakes and rolling resistance together)? | 160 N | 1. ΔKE = ½ × 80 × (2² − 6²). 2. That's −1280 J. 3. F = 1280 ÷ 8. | 160 N. | 20 → `no-square` → "Square the speeds before subtracting." · 1280 → `work-for-force` → "That's the work in J. Divide by the distance." |
| `we-net` | work-energy | Challenge | quantity | Over one roller (valley to valley): gravity −392 J up the face and +392 J down the back; rolling resistance −125.44 J; the rider's legs +150 J. Net work? | +24.6 J (24.56) | 1. Add all four with signs. 2. Gravity's two cancel. 3. 150 − 125.44. | +24.56 J. | 150 → `one-force` → "Add every force's work." · 275 → `loss-added` → "Rolling resistance takes energy: subtract it." · 809 → `gravity-not-cancelled` → "Up the face gravity's work is −392." |
| `we-net-v` | work-energy | Challenge | quantity | The rider entered that roller at 6.0 m/s. Speed in the next valley? | 6.05 m/s (6.051) | 1. KE before 1440 J. 2. + 24.56 J. 3. √(2 KE ÷ 80). | √(2 × 1464.56 ÷ 80) ≈ 6.05 m/s. | 5.73 → `pump-ignored` → "Include the legs' 150 J." · 6.31 → `linear-in-v` |
| `wk-write` | work-energy | Application | written | Jules asks: "Gravity pushes on the rider the whole time. Why doesn't it speed them up over a whole roller, and why does rolling resistance always slow them down?" Explain with the sign of work. Then reflect: where else on a ride does a force do zero work? | — (rubric: gravity's work is −mgh up and +mgh down, net zero over a roller; rolling resistance is always backward, θ = 180°, negative; W_net = ΔKE) | 1. Up, then down. 2. The angle each time. 3. Add them. | A model answer is shown after submitting. | — |
| `kc-wk-1` | work | Foundation | quantity | A 200 N force at 60° to the motion, over 5 m. Work? | 500 J | 1. Fd cos θ. 2. cos 60° = 0.5. 3. 200 × 5 × 0.5. | 500 J. | 1000 → `no-cos` · 866 → `sin-cos-swap` |
| `kc-wk-2` | sign-of-work | Foundation | choice | Which force does zero work on a rider rolling along level ground? Options: the ground's normal force; rolling resistance; the rider's push on the pedals; air drag. | the ground's normal force | 1. Which is at 90°? 2. … 3. … | The normal force is perpendicular to the motion. | others → `big-force-does-work` |
| `kc-wk-3` | work-energy | Application | quantity | An 80 kg rider and bike at 5.0 m/s have −400 J of net work done on them. New speed? | 3.87 m/s (3.873) | 1. KE = 1000 J. 2. 1000 − 400. 3. √(2 × 600 ÷ 80). | ≈ 3.87 m/s. | 15 → `no-sqrt` · 2.74 → `no-half` → "v = √(2 KE ÷ m): keep the 2." |

### Lesson 2: Energy on the Line

| ID | Skill | Level | Type | Prompt | Answer | Hints (1 → 3) | Solution | Traps (value → code → feedback) |
|---|---|---|---|---|---|---|---|---|
| `en-race-v` | kinetic-energy | Foundation | quantity | The 2024 men's world-championship final: 191 m in 17.028 s (F7). Average speed? | 11.2 m/s (11.217) | 1. Speed = distance ÷ time. 2. 191 ÷ 17.028. 3. m/s. | ≈ 11.2 m/s. | 0.0892 → `inverted-rate` → "Distance ÷ time." |
| `en-race-ke` | kinetic-energy | Application | quantity | An 80 kg rider and bike at 11.2 m/s. Kinetic energy? | 5020 J (5017.6) | 1. ½mv². 2. 11.2² = 125.44. 3. ½ × 80 × 125.44. | ≈ 5020 J. | 896 → `momentum-for-energy` → "That's mv. KE is ½mv²." · 10 000 → `no-half` |
| `en-ke` | kinetic-energy | Foundation | quantity | The test rider rolls in at 6.0 m/s (80 kg). Kinetic energy? | 1440 J | 1. ½mv². 2. 6.0² = 36. 3. ½ × 80 × 36. | 1440 J. | 480 → `momentum-for-energy` · 2880 → `no-half` |
| `en-ke-x` | kinetic-energy | Application | number | If the test rider went twice as fast, 12 m/s, how many times their kinetic energy? | 4 | 1. v is squared. 2. 2² = 4. 3. Check: 5760 ÷ 1440. | 4 times. | 2 → `linear-ke` → "Speed is squared in KE." |
| `en-gpe` | potential-energy | Foundation | quantity | The rider on top of a 0.5 m crest, zero at the valley. GPE? | 392 J | 1. mgh. 2. 80 × 9.8 × 0.5. 3. J. | 392 J. | 40 → `forgot-g` · 196 → `half-mgh` → "GPE has no ½." |
| `en-gpe-uci` | potential-energy | Foundation | quantity | The UCI's racing tracks have rollers up to at least 80 cm (F4). The rider on top of a 0.8 m roller? | 627 J (627.2) | 1. mgh. 2. h in metres: 0.8. 3. 80 × 9.8 × 0.8. | ≈ 627 J. | 64 → `forgot-g` · 62 700 → `cm-not-m` → "Use metres: 80 cm = 0.8 m." |
| `en-zero` | potential-energy | Challenge | quantity | Now put the zero at the start deck, 1.2 m above the valleys. GPE at the top of a 0.5 m crest? | −549 J (−548.8) | 1. How high is the crest above the deck? 2. 0.5 − 1.2 = −0.7 m. 3. 80 × 9.8 × (−0.7). | ≈ −549 J. | +549 → `sign-dropped` → "Below the zero, GPE is negative." · 392 → `old-zero` → "Measure from the new zero." · 1330 → `added-heights` |
| `en-zero-d` | potential-energy | Challenge | quantity | With the zero still at the deck: the change in GPE from the crest down to the valley? | −392 J | 1. After − before. 2. Valley: 80 × 9.8 × (−1.2) = −940.8. 3. −940.8 − (−548.8). | −392 J, the same as with the zero at the valley. | −941 → `level-not-change` → "That's the valley's GPE. Subtract the crest's." · +392 → `sign-dropped` |
| `en-zero-c` | potential-energy | Foundation | choice | So does the choice of zero change how much GPE the rider loses from crest to valley? Options: the change is −392 J whichever level is zero; the change depends on where zero is; it's 0 J if the zero is at the valley; it's −941 J with the zero at the deck. | the change is −392 J whichever level is zero | 1. Compare both answers. 2. … 3. … | Only changes matter. | depends → `old-zero` · 0 J → `level-not-change` · −941 → `level-not-change` |
| `en-spring` | elastic-energy | Application | quantity | Landing off a roller, the bike's fictional coil spring (70 N/mm = 70 000 N/m) compresses 20 mm. Energy stored? | 14 J | 1. ½kx². 2. x in metres: 0.020. 3. ½ × 70 000 × 0.020². | 14 J. | 14 000 → `mm-not-m` → "Use metres: 20 mm = 0.020 m, with k in N/m." · 28 → `no-half` · 700 → `no-square` |
| `en-spring-x` | elastic-energy | Application | number | If it compressed 40 mm instead, how many times the energy? | 4 | 1. x is squared. 2. 2² = 4. 3. 56 J ÷ 14 J. | 4 times. | 2 → `linear-spring` |
| `en-spring-k` | elastic-energy | Challenge | quantity | Another (fictional) spring pushes back with 2800 N when compressed 40 mm. Its stiffness k, in N/m? | 70 000 N/m | 1. F = kx. 2. k = F ÷ x. 3. 2800 ÷ 0.040. | 70 000 N/m (70 N/mm). | 70 → `mm-not-m` → "That's N/mm. In N/m, divide by 0.040 m." · 112 → `multiplied` |
| `en-write` | potential-energy | Application | written | Jules asks: "A visitor says the start deck gives riders 'free energy'. The rules say speed can't come from a drop (F3). Using GPE and a zero level, explain what the deck height does and doesn't give a rider on Line 2." Then reflect: where on a trail have you felt height turn into speed? | — (rubric: the deck's height is GPE that becomes KE once; on a flat-start line the rollers give back what they take; only changes in height matter) | 1. Where is the zero? 2. What changes between crests? 3. … | A model answer is shown after submitting. | — |
| `kc-en-1` | kinetic-energy | Foundation | quantity | 70 kg at 5.0 m/s. KE? | 875 J | 1. ½mv². 2. 25. 3. ½ × 70 × 25. | 875 J. | 350 → `momentum-for-energy` · 1750 → `no-half` |
| `kc-en-2` | potential-energy | Foundation | quantity | 80 kg, 0.3 m above the zero. GPE? | 235 J (235.2) | 1. mgh. 2. 80 × 9.8 × 0.3. 3. J. | 235.2 J. | 24 → `forgot-g` |
| `kc-en-3` | elastic-energy | Foundation | quantity | k = 50 000 N/m, compressed 30 mm. Energy? | 22.5 J | 1. ½kx². 2. 0.030 m. 3. ½ × 50 000 × 0.0009. | 22.5 J. | 45 → `no-half` · 750 → `no-square` |

### Lesson 3: The Ledger

| ID | Skill | Level | Type | Prompt | Answer | Hints (1 → 3) | Solution | Traps (value → code → feedback) |
|---|---|---|---|---|---|---|---|---|
| `co-total` | bar-charts | Foundation | quantity | In the first valley (h = 0) at 6.0 m/s: the rider's total mechanical energy, KE + GPE? | 1440 J | 1. KE = ½mv². 2. GPE = 0 here. 3. Add. | 1440 J. | 480 → `momentum-for-energy` · 1830 → `added-gpe` → "In the valley GPE is 0." |
| `co-crest-ke` | bar-charts | Application | quantity | With no losses, the bar chart at the next crest (0.5 m up): KE? | 1050 J (1048) | 1. The total stays 1440 J. 2. GPE at the crest: 392 J. 3. KE = total − GPE. | 1048 J. | 1830 → `added-gpe` → "GPE comes out of the KE." · 392 → `gpe-for-ke` |
| `co-crest-v` | conservation | Application | quantity | So the rider's speed at that crest (no losses)? | 5.12 m/s (5.119) | 1. KE = 1048 J. 2. v = √(2 KE ÷ m). 3. √(2 × 1048 ÷ 80). | ≈ 5.12 m/s. | 2.87 → `subtracted-speeds` → "Energies add and subtract; speeds don't." · 3.13 → `fall-speed-only` |
| `co-drop-v` | conservation | Application | quantity | On a 0.8 m roller, a rider crosses the crest at 4.0 m/s and rolls down to the valley (no losses). Speed at the bottom? | 5.63 m/s (5.628) | 1. v² = v₀² + 2gh. 2. 16 + 2 × 9.8 × 0.8. 3. √31.68. | ≈ 5.63 m/s. | 7.96 → `added-speeds` → "Add v², not v." · 3.96 → `fall-speed-only` → "The rider already had 4.0 m/s." |
| `co-loss` | energy-losses | Foundation | quantity | Rolling resistance (15.68 N) over one roller, 8 m. Energy turned into heat? | 125 J (125.44) | 1. Work = force × distance. 2. 15.68 × 8. 3. J. | 125.44 J. | 15.7 → `force-not-work` → "That's the force. × 8 m." · 62.7 → `half-roller` → "A roller is 8 m, valley to valley." |
| `co-crest-loss` | energy-losses | Application | quantity | Now with losses: from the first valley at 6.0 m/s to the first crest, 4 m along. Speed at the crest? | 4.96 m/s (4.963) | 1. Loss over 4 m: 62.72 J. 2. KE = 1440 − 392 − 62.72. 3. √(2 KE ÷ 80). | ≈ 4.96 m/s. | 5.12 → `ignored-loss` → "Take off the 62.72 J." · 4.80 → `whole-roller` → "Only 4 m to the crest." |
| `co-after` | energy-losses | Application | quantity | Coasting on, the rider reaches the next valley. Speed there? | 5.73 m/s (5.733) | 1. Gravity's work cancels over the roller. 2. KE = 1440 − 125.44. 3. √(2 KE ÷ 80). | ≈ 5.73 m/s. | 6.0 → `ignored-loss` · 4.43 → `linear-in-v` |
| `co-where` | energy-losses | Foundation | choice | Where did that 125 J go? Options: into heat and sound, through rolling resistance; it's destroyed; into gravitational energy at the next crest; into the rider's momentum. | into heat and sound, through rolling resistance | 1. Energy isn't destroyed. 2. What does friction do? 3. … | It leaves the mechanical bars as heat and sound. | destroyed → `energy-destroyed` → "Energy changes form; it's never destroyed." · GPE → `gpe-for-ke` · momentum → `momentum-for-energy` |
| `co-count` | energy-losses | Challenge | number | Coasting from 6.0 m/s, each roller costs 125.44 J, and each crest needs 392 J + 62.72 J more than the valley. How many crests does the rider clear before stalling? | 8 | 1. KE in valley n: 1440 − 125.44(n − 1). 2. It must beat 454.72 J. 3. Try n = 8 and 9. | Valley 8: 562.0 J > 454.72; valley 9: 436.5 J < 454.72. 8 crests. | 11 → `ignored-height` → "The rider must still climb each crest." · 3 → `height-each-time` → "Gravity gives the 392 J back on the way down." |
| `co-bars` | bar-charts | Application | quantity | The bar chart for one pumped roller: before KE 1440 J, GPE 0; work in (legs) 150 J; work out (rolling resistance) 125.44 J; after GPE 0. After KE? | 1460 J (1464.56) | 1. Before + in − out. 2. 1440 + 150 − 125.44. 3. J. | 1464.56 J. | 1310 → `pump-ignored` · 1720 → `loss-added` |
| `pu-net` | pumping | Application | quantity | Through each valley the rider pushes the bike away with 1200 N over a 0.30 m stroke; over each crest they let it come back up while holding 700 N (fictional classroom numbers). Net work by the legs per roller? | 150 J | 1. Valley: +1200 × 0.30. 2. Crest: −700 × 0.30. 3. Add. | 360 − 210 = 150 J. | 570 → `added-strokes` → "Drawing the bike back in is negative work." · 360 → `valley-only` |
| `pu-when` | pumping | Foundation | choice | In this model, when should the legs push hardest to add energy? Options: push hardest through the valleys, where the ground pushes back hardest; ease off over the crests; push hardest over the crests, where the ground pushes least; push the same everywhere: it's the total push that counts; push only on the faces, to climb them. | push hardest through the valleys … | 1. Extending = positive work. 2. Drawing in = negative work. 3. Big push out, small push in. | (F_valley − F_crest) × stroke is positive only if the valley push is bigger. | crests → `valley-only` → "Then the legs would do net negative work." · same → `added-strokes` → "Equal pushes cancel: out and in." · faces → `energy-from-nowhere` |
| `pu-enough` | pumping | Application | choice | Is 150 J per roller enough to keep the rider's speed? Options: yes: 150 J in and 125 J out, so the rider gains about 25 J each roller; no: the rider still slows down; exactly: the speed stays the same; it can't be told without the speed. | yes … | 1. Compare in and out. 2. 150 vs 125.44. 3. … | +24.56 J per roller. | no → `pump-ignored` · exactly → `loss-added` · can't tell → `energy-from-nowhere` |
| `pu-v` | pumping | Challenge | quantity | Pumping 150 J per roller from 6.0 m/s: the speed in the next valley? | 6.05 m/s (6.051) | 1. 1440 + 150 − 125.44. 2. 1464.56 J. 3. √(2 KE ÷ 80). | ≈ 6.05 m/s. | 5.73 → `pump-ignored` · 6.30 → `ignored-loss` |
| `pu-write` | pumping | Application | written | Jules asks: "A visitor says, 'You can't go faster without pedaling or a hill. Energy has to come from somewhere.' They're right about that. So where does it come from on Line 2?" Explain with the ledger. Then reflect: what makes this model simpler than the research models (F5, F6)? | — (rubric: from the rider's legs, as work on the bike: big push through the valley, small over the crest; the body's chemical energy; the model counts only work, not body motion, timing or berms) | 1. What's in the ledger's "in" column? 2. Whose energy? 3. … | A model answer is shown after submitting. | — |
| `kc-co-1` | conservation | Foundation | quantity | 500 J of KE in a valley; the next crest is 0.4 m up (80 kg, no losses). KE at the crest? | 186 J (186.4) | 1. GPE gained: 80 × 9.8 × 0.4. 2. 313.6 J. 3. 500 − 313.6. | 186.4 J. | 814 → `added-gpe` · 314 → `gpe-for-ke` |
| `kc-co-2` | energy-losses | Foundation | quantity | Rolling resistance 15.68 N over 20 m. Energy turned into heat? | 314 J (313.6) | 1. F × d. 2. 15.68 × 20. 3. J. | 313.6 J. | 15.7 → `force-not-work` · 32 → `forgot-g` |
| `kc-co-3` | pumping | Foundation | choice | On a flat pump track with no pedaling, where does the energy that beats rolling resistance come from? Options: the rider's legs, doing work on the bike; gravity, from a hidden drop; the rollers, which store energy; nowhere: energy is created by the motion. | the rider's legs, doing work on the bike | 1. What's in the "in" column? 2. … 3. … | The legs' work (F2: "not by pedalling and not by gravity"). | gravity → `energy-from-nowhere` → "The rules forbid a drop (F3), and rollers give back what they take." · others → `energy-from-nowhere` |

### Lesson 4: The Climb

| ID | Skill | Level | Type | Prompt | Answer | Hints (1 → 3) | Solution | Traps (value → code → feedback) |
|---|---|---|---|---|---|---|---|---|
| `pw-roller` | power | Foundation | quantity | The legs put in 150 J per roller, and a roller takes 1.25 s. Average pumping power? | 120 W | 1. P = W ÷ t. 2. 150 ÷ 1.25. 3. W. | 120 W. | 188 → `multiplied` → "Divide the work by the time." · 0.00833 → `inverted-rate` |
| `pw-fv` | power | Application | quantity | Rolling resistance is 15.68 N. Power needed just to hold 6.0 m/s against it? | 94.1 W (94.08) | 1. P = F × v. 2. 15.68 × 6.0. 3. W. | 94.08 W. | 2.61 → `divided` · 4700 → `weight-not-friction` |
| `pw-race` | power | Application | quantity | National-level XCO riders averaged 249 W for 96 minutes (F9). Work done in the race, in kJ? | 1430 kJ (1434.24) | 1. W = P × t. 2. t in seconds: 96 × 60. 3. ÷ 1000 for kJ. | 249 × 5760 = 1 434 240 J ≈ 1430 kJ. | 23.9 → `minutes-not-seconds` → "Convert minutes to seconds." · 1 430 000 → `j-not-kj` → "That's joules; the question asks for kJ." |
| `cl-work` | climbing-power | Foundation | quantity | The climb trail back to the trailhead rises 50 m. Work against gravity for the rider and bike (80 kg)? | 39 200 J | 1. W = mgh. 2. 80 × 9.8 × 50. 3. J. | 39 200 J. | 4000 → `forgot-g` · 32 300 → `forgot-bike` → "The bike climbs too: 80 kg." |
| `cl-power` | climbing-power | Application | quantity | The test rider takes 250 s. Average climbing power? | 157 W (156.8) | 1. P = W ÷ t. 2. 39 200 ÷ 250. 3. W. | 156.8 W. | 9 800 000 → `multiplied` · 16 → `forgot-g` |
| `cl-rate` | climbing-power | Application | quantity | Another day they climb at a steady 0.25 m/s upward. Power needed? | 196 W | 1. P = m g v_up. 2. 80 × 9.8 × 0.25. 3. W. | 196 W. | 20 → `forgot-g` · 162 → `forgot-bike` |
| `cl-time` | climbing-power | Challenge | quantity | At 200 W, how long does the 50 m climb take (80 kg, no losses)? | 196 s | 1. t = W ÷ P. 2. W = 39 200 J. 3. 39 200 ÷ 200. | 196 s. | 0.0051 → `inverted-rate` · 20 → `forgot-g` |
| `pw-wkg` | power-to-weight | Foundation | quantity | The test rider climbed at 156.8 W, and their body mass is 66 kg. Power-to-weight? | 2.38 W/kg (2.376) | 1. P ÷ rider mass. 2. 156.8 ÷ 66. 3. W/kg. | ≈ 2.38 W/kg. | 1.96 → `total-mass` → "By convention, W/kg uses the rider's body mass." · 0.421 → `inverted-rate` |
| `pw-naess` | power-to-weight | Application | quantity | In F9's race the riders averaged 3.6 W/kg, with a mean body mass of 68.5 kg. What average power is that? | 247 W (246.6) | 1. P = (W/kg) × kg. 2. 3.6 × 68.5. 3. W. | ≈ 247 W, close to the reported 249 W (group averages). | 0.0526 → `divided` · 19 → `inverted-rate` |
| `pw-a-wkg` | power-to-weight | Application | quantity | Rider A: 66 kg, 200 W. Power-to-weight? | 3.03 W/kg (3.030) | 1. P ÷ m. 2. 200 ÷ 66. 3. W/kg. | ≈ 3.03 W/kg. | 2.5 → `total-mass` |
| `pw-b-wkg` | power-to-weight | Application | quantity | Rider B: 80 kg, 230 W. Power-to-weight? | 2.88 W/kg (2.875) | 1. P ÷ m. 2. 230 ÷ 80. 3. W/kg. | ≈ 2.88 W/kg. | 2.45 → `total-mass` |
| `pw-compare` | power-to-weight | Application | choice | Each rides a 14 kg bike up the same climb at full power. Who climbs faster? Options: Rider A: more watts per kilogram; Rider B: more watts; they climb at the same speed; it can't be told without the climb's length. | Rider A: more watts per kilogram | 1. Climbing rate = P ÷ (m_total g). 2. A: 200 ÷ (80 × 9.8). 3. B: 230 ÷ (94 × 9.8). | A climbs at 0.255 m/s up, B at 0.250 m/s. | B → `watts-not-wkg` → "More watts, but more mass to lift." · same / can't tell → `watts-not-wkg` |
| `ef-calc` | efficiency | Foundation | number (%) | Riding at 21 km/h a body uses about 700 W (F12). If it delivers 140 W to the pedals, its efficiency? | 20 % | 1. Out ÷ in × 100. 2. 140 ÷ 700. 3. × 100. | 20%, the textbook's value for cycling (F11). | 5 → `inverted-rate` · 0.2 → `decimal-not-percent` → "× 100 for a percent." |
| `ef-heat` | efficiency | Application | quantity | Where does the rest go? Power turned into heat in the body? | 560 W | 1. In − useful out. 2. 700 − 140. 3. W. | 560 W, as body heat. | 140 → `output-not-heat` · 700 → `input-not-heat` |
| `ef-food` | efficiency | Application | quantity | The 50 m climb took 39 200 J of work. At 20% efficiency, how much food energy did the body use, in kJ? | 196 kJ | 1. In = out ÷ efficiency. 2. 39 200 ÷ 0.20. 3. ÷ 1000. | 196 kJ. | 7.84 → `multiplied-eff` → "Divide by the efficiency: the body uses more than it delivers." · 39.2 → `ignored-eff` |
| `pw-write` | power-to-weight | Application | written | Jules asks: "Light riders are said to climb well. Using watts, kilograms and the climbing rate, explain when that's true and when a heavier rider would win." Then reflect: why might racers care about W/kg on a climb but watts on the flat? | — (rubric: rate = P ÷ (m_total g); higher W/kg wins on the climb; the bike's mass counts in the climb; on the flat, rolling resistance and drag matter, not lifting mass) | 1. What does climbing cost? 2. Per kg. 3. … | A model answer is shown after submitting. | — |
| `kc-pw-1` | power | Foundation | quantity | 3000 J in 20 s. Power? | 150 W | 1. W ÷ t. 2. 3000 ÷ 20. 3. W. | 150 W. | 60 000 → `multiplied` |
| `kc-pw-2` | climbing-power | Foundation | quantity | 70 kg climbing at 0.30 m/s up. Power? | 206 W (205.8) | 1. m g v_up. 2. 70 × 9.8 × 0.30. 3. W. | 205.8 W. | 21 → `forgot-g` |
| `kc-pw-3` | efficiency | Foundation | number (%) | 90 J out for 450 J in. Efficiency? | 20 % | 1. Out ÷ in. 2. 0.2. 3. × 100. | 20%. | 5 → `inverted-rate` · 0.2 → `decimal-not-percent` |

### Final certification (16 items; four rounds, A to D, the same items with new numbers)

| ID | Lesson | Skill | Level | Prompt (round numbers in braces) | Answer | Traps |
|---|---|---|---|---|---|---|
| `f-wk-work` | 1 | `work` | Foundation | A {F} N force at {θ}° to the motion, over {d} m. Work? | {Fd cos θ} J | Fd → `no-cos` · Fd sin θ → `sin-cos-swap` |
| `f-wk-sign` | 1 | `sign-of-work` | Foundation | (choice) The work done by {force, situation} is… Options: positive; negative; zero. | {see rounds} | the other two → `sign-dropped` / `big-force-does-work` |
| `f-wk-we` | 1 | `work-energy` | Application | An 80 kg rider and bike at {v} m/s have {W} J of net work done on them. New speed? | {√(v² + 2W/m)} m/s | v + W/m → `linear-in-v` · v² + 2W/m → `no-sqrt` |
| `f-en-ke` | 2 | `kinetic-energy` | Foundation | {m} kg at {v} m/s. KE? | {½mv²} J | mv → `momentum-for-energy` · mv² → `no-half` |
| `f-en-gpe` | 2 | `potential-energy` | Foundation | {m} kg, {h} m above the zero. GPE? | {mgh} J | mh → `forgot-g` · mgh/2 → `half-mgh` |
| `f-en-spring` | 2 | `elastic-energy` | Application | A spring with k = {k} N/m compressed {x} m. Energy? | {½kx²} J | kx² → `no-half` · ½kx → `no-square` |
| `f-co-bars` | 3 | `bar-charts` | Application | Bar chart: KE before {E} J; work in {in} J; work out {out} J; GPE the same before and after. KE after? | {E + in − out} J | E − out → `pump-ignored` · E + in + out → `loss-added` |
| `f-co-cons` | 3 | `conservation` | Application | A rider crosses a crest at {v} m/s and rolls {h} m down, no losses. Speed at the bottom? | {√(v² + 2gh)} m/s | v + √(2gh) → `added-speeds` · √(2gh) → `fall-speed-only` |
| `f-co-loss` | 3 | `energy-losses` | Application | C_rr = 0.02, {m} kg, over {d} m. Energy turned into heat? | {0.02 m g d} J | 0.02mg → `force-not-work` · 0.02md → `forgot-g` |
| `f-co-pump` | 3 | `pumping` | Application | Valley push {a} N, crest push {b} N, stroke {s} m. Net leg work per roller? | {(a − b)s} J | (a + b)s → `added-strokes` · as → `valley-only` |
| `f-pw-p` | 4 | `power` | Foundation | {W} J in {t} s. Power? | {W/t} W | Wt → `multiplied` |
| `f-pw-fv` | 4 | `power` | Application | A steady {F} N force at {v} m/s. Power? | {Fv} W | F/v → `divided` |
| `f-cl-power` | 4 | `climbing-power` | Application | {m} kg (rider and bike) climbs {h} m in {t} s. Power? | {mgh/t} W | mh/t → `forgot-g` · mght → `multiplied` |
| `f-pw-wkg` | 4 | `power-to-weight` | Foundation | {P} W from a {m} kg rider. Power-to-weight? | {P/m} W/kg | m/P → `inverted-rate` |
| `f-pw-eff` | 4 | `efficiency` | Foundation | {out} W out for {in} W in. Efficiency, in %? | {out/in × 100} | in/out → `inverted-rate` · out/in → `decimal-not-percent` |
| `f-pw-food` | 4 | `efficiency` | Application | {W} kJ of work at {e}% efficiency. Energy the body uses, in kJ? | {W/e} kJ | W × e → `multiplied-eff` · W → `ignored-eff` |

**Rounds** (A10 computes every value):

| Item | A | B | C | D |
|---|---|---|---|---|
| `f-wk-work` | 80 N, 25 m, 30° → 1730 | 120, 15, 20° → 1690 | 50, 40, 40° → 1530 | 150, 12, 35° → 1470 |
| `f-wk-sign` | gravity, rolling up a roller's face → negative | the ground's normal force, on a level stretch → zero | gravity, rolling down a roller's back → positive | rolling resistance, anywhere on the track → negative |
| `f-wk-we` | 5 m/s, −200 J → 4.47 | 4, +240 → 4.69 | 6, −320 → 5.29 | 3, +200 → 3.74 |
| `f-en-ke` | 75 kg, 7 m/s → 1840 (1837.5) | 85, 6 → 1530 | 70, 9 → 2840 (2835) | 90, 5 → 1130 (1125) |
| `f-en-gpe` | 80 kg, 0.6 m → 470 | 75, 0.7 → 515 | 85, 0.4 → 333 | 90, 0.8 → 706 |
| `f-en-spring` | 60 000 N/m, 0.025 m → 18.8 | 80 000, 0.03 → 36 | 50 000, 0.04 → 40 | 90 000, 0.02 → 18 |
| `f-co-bars` | 1200, +150, −100 → 1250 | 1500, +220, −160 → 1560 | 1000, +200, −125 → 1075 | 1800, +100, −180 → 1720 |
| `f-co-cons` | 3 m/s, 0.6 m → 4.56 | 4, 0.6 → 5.27 | 2.5, 0.8 → 4.68 | 5, 0.5 → 5.90 |
| `f-co-loss` | 80 kg, 25 m → 392 | 75, 40 → 588 | 90, 30 → 529 | 70, 50 → 686 |
| `f-co-pump` | 1100, 650, 0.30 → 135 | 1300, 800, 0.28 → 140 | 1000, 550, 0.40 → 180 | 1250, 650, 0.20 → 120 |
| `f-pw-p` | 3900 J, 30 s → 130 | 4500, 25 → 180 | 2400, 15 → 160 | 5400, 40 → 135 |
| `f-pw-fv` | 20 N, 7 m/s → 140 | 16, 9 → 144 | 22, 6 → 132 | 18, 8 → 144 |
| `f-cl-power` | 80 kg, 45 m, 200 s → 176 | 75, 60, 300 → 147 | 90, 30, 180 → 147 | 85, 50, 250 → 167 |
| `f-pw-wkg` | 224 W, 70 kg → 3.2 | 250, 64 → 3.91 | 176, 55 → 3.2 | 230, 72 → 3.19 |
| `f-pw-eff` | 150 W, 625 W → 24 | 180, 800 → 22.5 | 126, 600 → 21 | 190, 1000 → 19 |
| `f-pw-food` | 30 kJ, 20% → 150 | 36, 20% → 180 | 25, 25% → 100 | 42, 20% → 210 |

`wk-write`, `en-write`, `pu-write` and `pw-write` are the unit's written answers, kept for the Energy Ledger.

## A8. Misconceptions

| Code | Misconception | Where it shows up | Feedback that fixes it |
|---|---|---|---|
| `no-cos` | Leaves out cos θ | L1, final | "Only the part of the force along the motion counts." |
| `sin-cos-swap` | Uses sin for cos | L1, final | "Along the motion is the side next to the angle: cos." |
| `forgot-g` | Uses the mass where the weight (mg) is needed | L1–L4, final | "Weight is m × g, with g = 9.8 m/s²." |
| `weight-not-friction` | Uses the whole weight for rolling resistance | L1, L4 | "Rolling resistance is only 0.02 × the weight here." |
| `sign-dropped` | Drops the sign of work | L1, L2, final | "Against the motion is negative." |
| `path-not-height` | Uses the path length for gravity's work | L1 | "Gravity's work depends only on the height change." |
| `big-force-does-work` | Thinks a large perpendicular force does work | L1, final | "At 90°, cos θ = 0: no work, however big." |
| `linear-in-v` | Takes W ÷ m off the speed | L1, L3, final | "Work changes KE; then find v from KE." |
| `no-sqrt` | Forgets the square root for a speed | L1, final | "v = √(2 KE ÷ m)." |
| `no-half` | Leaves out a ½ (in ½mv², ½kx², or v = √(2KE/m)) | L1–L2, final | "Keep the ½ (and the 2)." |
| `work-for-force` | Gives the work for a force | L1 | "Divide the work by the distance." |
| `no-square` | Forgets to square (speeds, compressions) | L1, L2, final | "Square first, then subtract or multiply." |
| `one-force` | Counts one force in the net work | L1 | "Add every force's work, with signs." |
| `loss-added` | Adds a loss instead of subtracting it | L1, L3, final | "Rolling resistance takes energy out." |
| `gravity-not-cancelled` | Doesn't let gravity's work cancel over a roller | L1 | "Up is −mgh, down is +mgh." |
| `pump-ignored` | Leaves out the legs' work | L1, L3, final | "Include the work the legs put in." |
| `momentum-for-energy` | Computes mv for KE | L2, L3, final | "KE is ½mv²." |
| `linear-ke` | Thinks KE doubles when speed doubles | L2 | "Speed is squared: 4 times." |
| `inverted-rate` | Divides the wrong way round | L2, L4, final | "Check which goes on top." |
| `half-mgh` | Puts a ½ in mgh | L2, final | "GPE is mgh, no ½." |
| `cm-not-m` | Uses centimetres in mgh | L2 | "Heights in metres." |
| `old-zero` | Keeps the old zero level | L2 | "Measure from the new zero." |
| `added-heights` | Adds heights instead of subtracting | L2 | "How far above (or below) the zero?" |
| `level-not-change` | Gives a GPE level for a change | L2 | "Change = after − before." |
| `mm-not-m` | Uses millimetres with N/m (or gives N/mm for N/m) | L2 | "Compressions in metres, k in N/m." |
| `linear-spring` | Thinks spring energy doubles with x | L2 | "x is squared: 4 times." |
| `multiplied` | Multiplies where the rule divides | L2, L4, final | "k = F ÷ x; P = W ÷ t." |
| `added-gpe` | Adds GPE when it comes out of KE | L3 | "Going up, KE turns into GPE." |
| `gpe-for-ke` | Gives the GPE for the KE | L3 | "KE is what's left." |
| `subtracted-speeds` | Subtracts speeds | L3 | "Energies subtract; speeds don't." |
| `added-speeds` | Adds speeds | L3, final | "Add v², not v." |
| `fall-speed-only` | Uses only the fall's speed | L3, final | "The rider already had speed." |
| `force-not-work` | Gives the force for the energy lost | L3, final | "Work = force × distance." |
| `half-roller` | Uses half a roller's distance for a whole | L3 | "Valley to valley is 8 m." |
| `whole-roller` | Uses a whole roller's loss to the crest | L3 | "Valley to crest is 4 m." |
| `ignored-loss` | Ignores rolling resistance | L3 | "Take off the loss." |
| `ignored-height` | Ignores the crest's height | L3 | "The rider must still climb each crest." |
| `height-each-time` | Subtracts mgh every roller | L3 | "Gravity gives it back on the way down." |
| `energy-destroyed` | Thinks lost energy is destroyed | L3 | "It changes form: heat and sound." |
| `added-strokes` | Adds the valley and crest pushes | L3, final | "Drawing in is negative work: subtract." |
| `valley-only` | Counts only the valley push | L3, final | "Subtract the crest's push too." |
| `energy-from-nowhere` | Thinks the energy comes from the track or nothing | L3 | "It comes from the rider's legs." |
| `divided` | Divides where the rule multiplies | L4, final | "P = F × v." |
| `minutes-not-seconds` | Uses minutes as seconds | L4 | "× 60 for seconds." |
| `j-not-kj` | Gives joules for kilojoules | L4 | "÷ 1000 for kJ." |
| `forgot-bike` | Leaves out the bike's mass in a climb | L4 | "The bike climbs too." |
| `total-mass` | Divides by rider + bike for W/kg | L4 | "W/kg uses the rider's body mass." |
| `watts-not-wkg` | Thinks more watts always climbs faster | L4 | "Watts per total kilogram decides the climb." |
| `decimal-not-percent` | Gives a decimal for a percent | L4, final | "× 100." |
| `output-not-heat` | Gives the useful output for the heat | L4 | "Heat = in − out." |
| `input-not-heat` | Gives the input for the heat | L4 | "Subtract the useful output." |
| `multiplied-eff` | Multiplies by the efficiency for the input | L4, final | "In = out ÷ efficiency." |
| `ignored-eff` | Ignores the efficiency | L4, final | "The body uses more than it delivers." |
| `wrong-unit` | Types a unit of the wrong kind | every quantity item | "That's a unit of {kind}. This answer is {kind}." |
| `no-unit` | Types no unit (explained, not counted) | every quantity item | "Add the unit (for example J)." |

## A9. Assessment and mastery

- **Final certification:** 16 questions, as listed in A7: 3 from Lesson 1, 3 from Lesson 2, 4 from Lesson 3 and 6 from Lesson 4, covering all 14 skills.
  - Four rounds, A to D, with new numbers (and, for `f-wk-sign`, a new situation). A student who fails a round gets the next.
  - **Pass: 13 of 16** right on the first try, without the solution shown (81%).
  - Every value can be found by hand with a calculator. No final answer sits inside the window of a same-unit answer from its own lesson, and within each round no two same-unit answers share a window (A10).
- **Mastery:**
  - a lesson is complete when every guided, check and practice question in it is answered (badge)
  - the unit is complete when all four badges are earned and the final is passed (**Line 2 Energy Analyst**)
  - like every Mathlete lab, it shows practice, first tries, hints and slips, and makes no mastery claim
- **The artifact: Energy Ledger.** One printable Letter page in black, from saved work with no recalculation, laid out as the crew's "How does Line 2 work?" board:
  - **The track:** a side view of Line 2 with the test rider, the rules' line (F2), and disclaimers 1 and 3
  - **The forces:** the signs of work on a roller (`wk-face`, `wk-back`, `wk-rr`), the net work and new speed (`we-net`, `we-net-v`)
  - **The energies:** the race speed and its KE (`en-race-v`, `en-race-ke`), the crest's GPE and the zero-level result (`en-gpe`, `en-zero-d`), the spring (`en-spring`)
  - **The ledger:** one roller's bar chart (`co-bars`), coasting vs pumping (`co-count`, `pu-net`, `pu-v`), with disclaimer 2
  - **The climb:** work, power and W/kg (`cl-work`, `cl-power`, `pw-wkg`) and the food energy (`ef-food`)
  - **The analyst's notes:** the student's four written answers
  - **Sources:** F1–F16 as cited

## A10. Answer keys (verified)

Every value in this spec was computed by the script in A10.1, run on 2026-12-11. The script:
- builds Line 2 and the ledger (coasting and pumping) with g from the kit's `kinematics.js`
- computes every key in A7, every practice sheet and every final round
- applies `quantity.js`'s own window (`windowOf`: ±1%, at least 0.01)

```
node speed-without-pedals-keys.mjs "$PWD"      # run from the repository root; exit 0
Checks: 1028 passed, 0 failed.
```

**The script checks:**
- **The model:** 80 kg; F_rr = 15.68 N; 125.44 J per roller; mgh = 392 J; pump 150 J; the roller sizes inside F4's range; the true path over a roller (8.08 m) within 1% of 8 m; a coasting rider clears 8 crests and stalls on the 9th; a pumping rider speeds up every roller; F9's 3.6 W/kg × 68.5 kg within 2% of its 249 W.
- **Every number answer:** its value, its window, that its three-figure rounding lands in the window, that every trap is outside it and distinct, and, where a prompt shows a rounded model value, that the key from the shown value is in the exact key's window.
- **Every choice item:** exactly one right option, distinct options, and the physics behind the right one (including `pw-compare`'s climbing rates, 0.255 vs 0.250 m/s up).
- **The practice spaces:** all five sheet counts (at least 10 each), every value finite and nonzero, every rounding in its window, and the main trap (no cos, no ½, added speeds, no square) never inside the window.
- **Every final round:** 16 items covering all 14 skills; each trap outside its window; no final answer in the window of a same-unit answer of its own lesson; no two same-unit answers in a round sharing a window; each round's `f-wk-sign` situation has the sign given.

**The brief's classroom numbers, recomputed** (brief §6): all agree.

| Brief | Recomputed |
|---|---|
| 191 m in 17.028 s → 11.2 m/s; in 19.100 s → 10.0 m/s | 11.2168 m/s; 10.0000 m/s |
| 80 kg at 8 m/s → 2560 J; 0.5 m roller → 392 J; coasting down from 8 m/s → 8.59 m/s | 2560 J; 392 J; 8.5907 m/s (not used: the spec's rider enters at 6.0 m/s) |
| loss per 10 m: 156.8 J; break-even ≈ 125 W at 8 m/s | 156.8 J (`wk-rr`); the spec's rollers are 8 m, so 125.44 J per roller |
| spring 70 N/mm: 14 J at 20 mm, 56 J at 40 mm | 14 J; 56 J |
| 80 kg up 101 m → 79 184 J; 6 min → 220 W; 70 kg → 3.1 W/kg; 396 kJ food | 79 184 J (the climb bench's F9 preset); the spec's own climb is 50 m (below) |

**Numbers the spec adds or changes:**

| Brief | Spec uses | Why |
|---|---|---|
| a rider at 8 m/s | the test rider enters at **6.0 m/s** | At 8 m/s a coasting rider clears too many crests for a short line; at 6.0 m/s they stall on roller 9 of 10, which makes the coasting-vs-pumping contrast visible on Line 2. |
| roller spacing 5–10 m | **8 m** | inside F4's 3–10 m; a whole number of metres per roller |
| a 70 kg rider for W/kg | the rider is **66 kg** (with a 14 kg bike, 80 kg total) | keeps the 80 kg system and gives W/kg by body mass, the convention F9 and F10 use |
| pumping as "W_pump per roller" (A7) | **(1200 − 700) N × 0.30 m = 150 J** | makes `pumping` a calculation students can do, while staying a labelled model |
| the climb: 101 m in 6 min | **50 m in 250 s** (157 W) | a park's climb trail rather than a race lap; F9's 101 m stays as a preset and in `pw-race`'s context |

**Items checked by review rather than the script:** the written items, and the wording of the choice items' wrong options as named misconceptions.

### A10.1 The script

Saved as `speed-without-pedals-keys.mjs` (the implementer copies it into `scripts/` as the seed of `test-speed-without-pedals.mjs`).

```js
// Answer keys for the Physics Unit 4 spec (physics-u4-work-energy-and-power, "Speed Without Pedals").
// Run from the repository root:  node <path>/speed-without-pedals-keys.mjs "$PWD"
// Pure arithmetic in SI units (g = 9.8 from the kit's kinematics.js), checked with the kit's
// quantity.js windows (±1%, at least 0.01). Where a prompt shows a rounded model value, the key is
// computed from the value the student sees and checked against the exact one.
const root = process.argv[2] || process.cwd();
const K = await import(root + '/learning-lab/lesson-kit/kinematics.js');
const QY = await import(root + '/learning-lab/lesson-kit/quantity.js');
const g = K.G;                                         // 9.8
const RAD = Math.PI / 180;
let pass = 0, fail = 0;
const ok = (name, cond, detail) => { cond ? pass++ : fail++; if (!cond) console.log('FAIL  ' + name + (detail !== undefined ? '  -> ' + JSON.stringify(detail) : '')); };
const win = QY.windowOf;                               // max(0.01, |a| × 1%)
const inWin = (x, a) => Math.abs(x - a) <= win(a) + 1e-12;
const sig3 = x => Number(x.toPrecision(3));
const near = (a, b, t = 1e-9) => Math.abs(a - b) <= t;
const cosd = d => Math.cos(d * RAD), sind = d => Math.sin(d * RAD);

// ---------------- the model (A5): the fictional Kettle Creek pump track, Line 2 ----------------
const P = {
  mRider: 66, mBike: 14,            // kg
  Crr: 0.02,                        // dirt, A4 (F13: 0.0219 measured off-road; F6 uses 0.02)
  H: 0.5, L: 8,                     // roller height (m), crest-to-crest spacing (m): inside F4's 0.30–0.80 m and 3–10 m
  n: 10,                            // rollers on Line 2
  v0: 6.0,                          // entry speed in the first valley (m/s)
  push: { valley: 1200, crest: 700, stroke: 0.30 },   // fictional leg forces (N) and stroke (m) for one pump (A7)
  deck: 1.2,                        // the start deck's height above the valleys (m), for the zero-level lesson
  k: 70000, kmm: 70,                // the fictional coil spring: 70 N/mm = 70 000 N/m (A6)
  eff: 0.20                         // body efficiency for cycling (F11)
};
P.m = P.mRider + P.mBike;                             // 80 kg
P.W = P.m * g;                                        // 784 N
P.Frr = P.Crr * P.m * g;                              // 15.68 N
P.lossRoller = P.Frr * P.L;                           // 125.44 J per roller
P.lossHalf = P.Frr * P.L / 2;                         // 62.72 J valley → crest
P.mgh = P.m * g * P.H;                                // 392 J
P.pump = (P.push.valley - P.push.crest) * P.push.stroke;  // 150 J per roller
const ke = (m, v) => 0.5 * m * v * v, vOf = (m, E) => Math.sqrt(2 * E / m);
// the roller profile y = (H/2)(1 − cos 2πx/L): its true path length per roller (the model counts horizontal metres, A5)
let arc = 0; for (let i = 0, N = 100000; i < N; i++) { const x = (i + 0.5) * P.L / N, dy = (P.H / 2) * (2 * Math.PI / P.L) * Math.sin(2 * Math.PI * x / P.L); arc += Math.hypot(1, dy) * P.L / N; }
// the ledger, roller by roller: coasting and pumping
function ledger(pumpJ, v0 = P.v0, n = P.n) {
  const rows = []; let E = ke(P.m, v0), heat = 0, legs = 0, stopped = null;
  for (let i = 1; i <= n; i++) {
    const atCrest = E - P.lossHalf - P.mgh;             // KE at roller i's crest (pumping is credited at the valley after it)
    if (atCrest < 0) { stopped = i; break; }
    E = E - P.lossRoller + pumpJ; heat += P.lossRoller; legs += pumpJ;
    rows.push({ roller: i, keCrest: atCrest, vCrest: vOf(P.m, atCrest), keValley: E, vValley: vOf(P.m, E), heat, legs });
  }
  return { rows, stopped };
}
const coast = ledger(0), pumped = ledger(P.pump);

ok('model: m = 80 kg (66 + 14)', P.m === 80);
ok('model: F_rr = 0.02 × 80 × 9.8 = 15.68 N', near(P.Frr, 15.68));
ok('model: loss per roller = 15.68 × 8 = 125.44 J', near(P.lossRoller, 125.44));
ok('model: mgh for a 0.5 m roller = 392 J', near(P.mgh, 392));
ok('model: pump work per roller = (1200 − 700) × 0.30 = 150 J', near(P.pump, 150));
ok('model: pumping beats the loss (150 > 125.44), so a pumped rider speeds up', P.pump > P.lossRoller && pumped.rows.every((r, i, a) => i === 0 || r.vValley > a[i - 1].vValley) && !pumped.stopped);
ok('model: the roller sizes are inside the UCI racing range (F4: 0.30–0.80 m tall, 3–10 m apart)', P.H >= 0.3 && P.H <= 0.8 && P.L >= 3 && P.L <= 10);
ok('model: the path over one roller is within 1% of 8 m (horizontal metres are a fair stand-in, A5)', arc / P.L - 1 < 0.01, arc);
ok('model: coasting, the rider clears 8 crests and stalls on the 9th', coast.stopped === 9 && coast.rows.length === 8);
ok('model: at 6.0 m/s the rider can reach a 0.5 m crest coasting (KE 1440 > 392 + 62.72)', ke(P.m, 6) > P.mgh + P.lossHalf);
console.log('== The model (A5) ==');
console.log(JSON.stringify({ m: P.m, W: P.W, Frr: P.Frr, lossRoller: P.lossRoller, lossHalf: P.lossHalf, mgh: P.mgh, pump: P.pump, arcPerRoller: +arc.toFixed(4) }));
console.log('coasting  :', coast.rows.map(r => `${r.roller}: crest ${r.vCrest.toFixed(2)} valley ${r.vValley.toFixed(2)}`).join(' | '), '→ stalls on roller', coast.stopped);
console.log('pumping   :', pumped.rows.map(r => `${r.roller}: ${r.vValley.toFixed(3)}`).join(' | '));
const pumpNeeded = P.lossRoller;                      // break-even pump work per roller
console.log('break-even pump work per roller:', pumpNeeded, 'J');
// The real-race speed (F7) and the real XCO figures (F9)
const vRace = 191 / 17.028, vRaceW = 191 / 19.100;
console.log('F7 average speeds:', vRace.toFixed(4), vRaceW.toFixed(4), ' F9: 3.6 W/kg × 68.5 kg =', (3.6 * 68.5).toFixed(1), 'W (reported 249 W)');
ok('F9 check: 3.6 W/kg × 68.5 kg is within 2% of the reported 249 W', Math.abs(3.6 * 68.5 - 249) / 249 < 0.02);

// Shown (rounded) values
const D = { vRace: sig3(vRace), Frr: sig3(P.Frr) };
console.log('displayed:', JSON.stringify(D));

// ---------------- the question bank: number and quantity items ----------------
const Q = [];
const q = (id, L, skill, level, value, unit, traps = [], exact) => Q.push({ id, L, skill, level, value, unit, traps, exact });
const m = P.m;
// Lesson 1: Work
q('wk-push', 1, 'work', 'Foundation', 60 * 30 * cosd(25), 'J', [[60 * 30, 'no-cos'], [60 * 30 * sind(25), 'sin-cos-swap']]);
q('wk-rr-force', 1, 'work', 'Foundation', P.Frr, 'N', [[P.Crr * m, 'forgot-g'], [P.W, 'weight-not-friction']]);
q('wk-rr', 1, 'work', 'Application', -P.Frr * 10, 'J', [[P.Frr * 10, 'sign-dropped'], [-P.Crr * m * 10, 'forgot-g']]);
q('wk-face', 1, 'sign-of-work', 'Application', -P.mgh, 'J', [[P.mgh, 'sign-dropped'], [-P.W * 4, 'path-not-height']]);
q('wk-back', 1, 'sign-of-work', 'Application', P.mgh, 'J', [[-P.mgh, 'sign-dropped'], [m * P.H, 'forgot-g']]);
q('we-coast', 1, 'work-energy', 'Application', vOf(m, ke(m, 6) - P.Frr * 10), 'm/s', [[6 - P.Frr * 10 / m, 'linear-in-v'], [2 * (ke(m, 6) - P.Frr * 10) / m, 'no-sqrt']]);
q('we-brake', 1, 'work-energy', 'Application', (ke(m, 6) - ke(m, 2)) / 8, 'N', [[0.5 * m * (6 - 2) / 8, 'no-square'], [ke(m, 6) - ke(m, 2), 'work-for-force']]);
q('we-net', 1, 'work-energy', 'Challenge', -P.mgh + P.mgh - P.lossRoller + P.pump, 'J', [[P.pump, 'one-force'], [P.pump + P.lossRoller, 'loss-added'], [P.mgh + P.mgh + P.pump - P.lossRoller, 'gravity-not-cancelled']]);
q('we-net-v', 1, 'work-energy', 'Challenge', vOf(m, ke(m, 6) + (P.pump - P.lossRoller)), 'm/s', [[vOf(m, ke(m, 6) - P.lossRoller), 'pump-ignored'], [6 + (P.pump - P.lossRoller) / m, 'linear-in-v']]);
q('kc-wk-1', 1, 'work', 'Foundation', 200 * 5 * cosd(60), 'J', [[1000, 'no-cos'], [200 * 5 * sind(60), 'sin-cos-swap']]);
q('kc-wk-3', 1, 'work-energy', 'Application', vOf(m, ke(m, 5) - 400), 'm/s', [[2 * (ke(m, 5) - 400) / m, 'no-sqrt'], [Math.sqrt((ke(m, 5) - 400) / m), 'no-half']]);
// Lesson 2: Forms of energy
q('en-race-v', 2, 'kinetic-energy', 'Foundation', 191 / 17.028, 'm/s', [[17.028 / 191, 'inverted-rate']]);
q('en-race-ke', 2, 'kinetic-energy', 'Application', ke(m, D.vRace), 'J', [[m * D.vRace, 'momentum-for-energy'], [m * D.vRace ** 2, 'no-half']], ke(m, vRace));
q('en-ke', 2, 'kinetic-energy', 'Foundation', ke(m, 6), 'J', [[m * 6, 'momentum-for-energy'], [m * 36, 'no-half']]);
q('en-ke-x', 2, 'kinetic-energy', 'Application', ke(m, 12) / ke(m, 6), '', [[2, 'linear-ke']]);
q('en-gpe', 2, 'potential-energy', 'Foundation', P.mgh, 'J', [[m * P.H, 'forgot-g'], [P.mgh / 2, 'half-mgh']]);
q('en-gpe-uci', 2, 'potential-energy', 'Foundation', m * g * 0.8, 'J', [[m * 0.8, 'forgot-g'], [m * g * 80, 'cm-not-m']]);
q('en-zero', 2, 'potential-energy', 'Challenge', m * g * (P.H - P.deck), 'J', [[-m * g * (P.H - P.deck), 'sign-dropped'], [P.mgh, 'old-zero'], [m * g * (P.H + P.deck), 'added-heights']]);
q('en-zero-d', 2, 'potential-energy', 'Challenge', -P.mgh, 'J', [[m * g * (0 - P.deck), 'level-not-change'], [P.mgh, 'sign-dropped']]);
q('en-spring', 2, 'elastic-energy', 'Application', 0.5 * P.k * 0.02 ** 2, 'J', [[0.5 * P.kmm * 20 ** 2, 'mm-not-m'], [P.k * 0.02 ** 2, 'no-half'], [0.5 * P.k * 0.02, 'no-square']]);
q('en-spring-x', 2, 'elastic-energy', 'Application', (0.5 * P.k * 0.04 ** 2) / (0.5 * P.k * 0.02 ** 2), '', [[2, 'linear-spring']]);
q('en-spring-k', 2, 'elastic-energy', 'Challenge', 2800 / 0.04, 'N/m', [[2800 / 40, 'mm-not-m'], [2800 * 0.04, 'multiplied']]);
q('kc-en-1', 2, 'kinetic-energy', 'Foundation', ke(70, 5), 'J', [[350, 'momentum-for-energy'], [1750, 'no-half']]);
q('kc-en-2', 2, 'potential-energy', 'Foundation', m * g * 0.3, 'J', [[m * 0.3, 'forgot-g']]);
q('kc-en-3', 2, 'elastic-energy', 'Foundation', 0.5 * 50000 * 0.03 ** 2, 'J', [[50000 * 0.03 ** 2, 'no-half'], [0.5 * 50000 * 0.03, 'no-square']]);
// Lesson 3: Conservation and pumping
const keCrest = ke(m, 6) - P.mgh;
q('co-total', 3, 'bar-charts', 'Foundation', ke(m, 6), 'J', [[m * 6, 'momentum-for-energy'], [ke(m, 6) + P.mgh, 'added-gpe']]);
q('co-crest-ke', 3, 'bar-charts', 'Application', keCrest, 'J', [[ke(m, 6) + P.mgh, 'added-gpe'], [P.mgh, 'gpe-for-ke']]);
q('co-crest-v', 3, 'conservation', 'Application', vOf(m, keCrest), 'm/s', [[6 - Math.sqrt(2 * g * P.H), 'subtracted-speeds'], [Math.sqrt(2 * g * P.H), 'fall-speed-only']]);
q('co-drop-v', 3, 'conservation', 'Application', Math.sqrt(4 ** 2 + 2 * g * 0.8), 'm/s', [[4 + Math.sqrt(2 * g * 0.8), 'added-speeds'], [Math.sqrt(2 * g * 0.8), 'fall-speed-only']]);
q('co-loss', 3, 'energy-losses', 'Foundation', P.lossRoller, 'J', [[P.Frr, 'force-not-work'], [P.lossHalf, 'half-roller']]);
q('co-crest-loss', 3, 'energy-losses', 'Application', vOf(m, keCrest - P.lossHalf), 'm/s', [[vOf(m, keCrest), 'ignored-loss'], [vOf(m, keCrest - P.lossRoller), 'whole-roller']]);
q('co-after', 3, 'energy-losses', 'Application', vOf(m, ke(m, 6) - P.lossRoller), 'm/s', [[6, 'ignored-loss'], [6 - P.lossRoller / m, 'linear-in-v']]);
q('co-count', 3, 'energy-losses', 'Challenge', coast.rows.length, '', [[Math.floor(ke(m, 6) / P.lossRoller), 'ignored-height'], [Math.floor(ke(m, 6) / P.mgh), 'height-each-time']]);
q('co-bars', 3, 'bar-charts', 'Application', ke(m, 6) + P.pump - P.lossRoller, 'J', [[ke(m, 6) - P.lossRoller, 'pump-ignored'], [ke(m, 6) + P.pump + P.lossRoller, 'loss-added']]);
q('pu-net', 3, 'pumping', 'Application', P.pump, 'J', [[(P.push.valley + P.push.crest) * P.push.stroke, 'added-strokes'], [P.push.valley * P.push.stroke, 'valley-only']]);
q('pu-v', 3, 'pumping', 'Challenge', vOf(m, ke(m, 6) + P.pump - P.lossRoller), 'm/s', [[vOf(m, ke(m, 6) - P.lossRoller), 'pump-ignored'], [vOf(m, ke(m, 6) + P.pump), 'ignored-loss']]);
q('kc-co-1', 3, 'conservation', 'Foundation', 500 - m * g * 0.4, 'J', [[500 + m * g * 0.4, 'added-gpe'], [m * g * 0.4, 'gpe-for-ke']]);
q('kc-co-2', 3, 'energy-losses', 'Foundation', P.Frr * 20, 'J', [[P.Frr, 'force-not-work'], [P.Crr * m * 20, 'forgot-g']]);
// Lesson 4: Power and efficiency
q('pw-roller', 4, 'power', 'Foundation', P.pump / 1.25, 'W', [[P.pump * 1.25, 'multiplied'], [1.25 / P.pump, 'inverted-rate']]);
q('pw-fv', 4, 'power', 'Application', P.Frr * 6, 'W', [[P.Frr / 6, 'divided'], [P.W * 6, 'weight-not-friction']]);
q('pw-race', 4, 'power', 'Application', 249 * 96 * 60 / 1000, 'kJ', [[249 * 96 / 1000, 'minutes-not-seconds'], [249 * 96 * 60, 'j-not-kj']]);
q('cl-work', 4, 'climbing-power', 'Foundation', m * g * 50, 'J', [[m * 50, 'forgot-g'], [P.mRider * g * 50, 'forgot-bike']]);
q('cl-power', 4, 'climbing-power', 'Application', m * g * 50 / 250, 'W', [[m * g * 50 * 250, 'multiplied'], [m * 50 / 250, 'forgot-g']]);
q('cl-rate', 4, 'climbing-power', 'Application', m * g * 0.25, 'W', [[m * 0.25, 'forgot-g'], [P.mRider * g * 0.25, 'forgot-bike']]);
q('cl-time', 4, 'climbing-power', 'Challenge', m * g * 50 / 200, 's', [[200 / (m * g * 50), 'inverted-rate'], [m * 50 / 200, 'forgot-g']]);
q('pw-wkg', 4, 'power-to-weight', 'Foundation', 156.8 / P.mRider, 'W/kg', [[156.8 / m, 'total-mass'], [P.mRider / 156.8, 'inverted-rate']]);
q('pw-naess', 4, 'power-to-weight', 'Application', 3.6 * 68.5, 'W', [[3.6 / 68.5, 'divided'], [68.5 / 3.6, 'inverted-rate']]);
q('pw-a-wkg', 4, 'power-to-weight', 'Application', 200 / 66, 'W/kg', [[200 / 80, 'total-mass']]);
q('pw-b-wkg', 4, 'power-to-weight', 'Application', 230 / 80, 'W/kg', [[230 / 94, 'total-mass']]);
q('ef-calc', 4, 'efficiency', 'Foundation', 140 / 700 * 100, '%', [[700 / 140, 'inverted-rate'], [140 / 700, 'decimal-not-percent']]);
q('ef-heat', 4, 'efficiency', 'Application', 700 - 140, 'W', [[140, 'output-not-heat'], [700, 'input-not-heat']]);
q('ef-food', 4, 'efficiency', 'Application', m * g * 50 / P.eff / 1000, 'kJ', [[m * g * 50 * P.eff / 1000, 'multiplied-eff'], [m * g * 50 / 1000, 'ignored-eff']]);
q('kc-pw-1', 4, 'power', 'Foundation', 3000 / 20, 'W', [[60000, 'multiplied']]);
q('kc-pw-2', 4, 'climbing-power', 'Foundation', 70 * g * 0.3, 'W', [[21, 'forgot-g']]);
q('kc-pw-3', 4, 'efficiency', 'Foundation', 90 / 450 * 100, '%', [[5, 'inverted-rate'], [0.2, 'decimal-not-percent']]);

console.log('\n== Question bank keys (number and quantity items) ==');
for (const it of Q) {
  ok(`${it.id}: value finite and nonzero`, isFinite(it.value) && it.value !== 0);
  ok(`${it.id}: its 3-figure rounding is in its window`, inWin(sig3(it.value), it.value), [it.value, sig3(it.value)]);
  if (it.exact !== undefined) ok(`${it.id}: the key from the shown (rounded) numbers is in the exact key's window`, inWin(it.value, it.exact), [it.value, it.exact]);
  for (const [tv, code] of it.traps) ok(`${it.id}: trap ${code} (${tv}) outside the window`, !inWin(tv, it.value) && !inWin(it.value, tv), [tv, it.value]);
  ok(`${it.id}: trap values distinct`, new Set(it.traps.map(t => sig3(t[0]))).size === it.traps.length);
  if (it.unit && !['%', ''].includes(it.unit)) ok(`${it.id}: unit "${it.unit}" is known to quantity.js (after B2's additions)`, QY.unitOf(it.unit) !== null || ['W', 'W/kg', 'N/m', 'kJ'].includes(it.unit), it.unit);
  console.log(`${it.id.padEnd(14)} L${it.L} ${it.skill.padEnd(17)} ${String(sig3(it.value)).padStart(9)} ${it.unit.padEnd(5)} exact ${+it.value.toFixed(5)}  traps: ${it.traps.map(([v, c]) => c + '=' + sig3(v)).join(', ')}`);
}
const ids = Q.map(i => i.id); ok('bank: ids unique and lowercase', new Set(ids).size === ids.length && ids.every(i => i === i.toLowerCase()));

// ---------------- choice items: exactly one right option ----------------
const C = {
  'wk-normal': { right: 'zero: it’s perpendicular to the motion', options: ['zero: it’s perpendicular to the motion', 'positive: it holds the rider up', 'negative: it pushes against the tyres', 'it depends on the speed'], check: () => near(P.W * 10 * cosd(90), 0, 1e-9) },
  'wk-sign': { right: 'gravity', options: ['gravity', 'rolling resistance', 'the ground’s normal force', 'none of them'], check: () => P.mgh > 0 && -P.Frr < 0 },
  'wk-rr-sign': { right: 'negative, always: it points against the motion', options: ['negative, always: it points against the motion', 'positive going downhill', 'zero on a level track', 'positive, because it’s a push'], check: () => cosd(180) === -1 },
  'en-zero-c': { right: 'the change is −392 J whichever level is zero', options: ['the change is −392 J whichever level is zero', 'the change depends on where zero is', 'it’s 0 J if the zero is at the valley', 'it’s −941 J with the zero at the deck'], check: () => near(m * g * (0 - P.deck) - m * g * (P.H - P.deck), -P.mgh, 1e-9) },
  'co-where': { right: 'into heat and sound, through rolling resistance', options: ['into heat and sound, through rolling resistance', 'it’s destroyed', 'into gravitational energy at the next crest', 'into the rider’s momentum'], check: () => P.lossRoller > 0 },
  'pu-enough': { right: 'yes: 150 J in and 125 J out, so the rider gains about 25 J each roller', options: ['yes: 150 J in and 125 J out, so the rider gains about 25 J each roller', 'no: the rider still slows down', 'exactly: the speed stays the same', 'it can’t be told without the speed'], check: () => P.pump > P.lossRoller && near(P.pump - P.lossRoller, 24.56, 1e-9) },
  'pu-when': { right: 'push hardest through the valleys, where the ground pushes back hardest; ease off over the crests', options: ['push hardest through the valleys, where the ground pushes back hardest; ease off over the crests', 'push hardest over the crests, where the ground pushes least', 'push the same everywhere: it’s the total push that counts', 'push only on the faces, to climb them'], check: () => P.push.valley > P.push.crest && P.pump > 0 && (P.push.crest - P.push.valley) * P.push.stroke < 0 },
  'kc-co-3': { right: 'the rider’s legs, doing work on the bike', options: ['the rider’s legs, doing work on the bike', 'gravity, from a hidden drop', 'the rollers, which store energy', 'nowhere: energy is created by the motion'], check: () => true },
  'pw-compare': { right: 'Rider A: more watts per kilogram', options: ['Rider A: more watts per kilogram', 'Rider B: more watts', 'they climb at the same speed', 'it can’t be told without the climb’s length'], check: () => (200 / ((66 + 14) * g)) > (230 / ((80 + 14) * g)) && 200 / 66 > 230 / 80 }
};
for (const [id, c] of Object.entries(C)) {
  ok(`${id}: exactly one right option`, c.options.filter(o => o === c.right).length === 1 && new Set(c.options).size === c.options.length);
  ok(`${id}: the physics behind the right option`, c.check());
}
console.log('climb speeds (pw-compare): A', (200 / (80 * g)).toFixed(4), 'm/s up; B', (230 / (94 * g)).toFixed(4), 'm/s up');

// ---------------- practice sheets ----------------
const range = (a, b, s) => { const r = []; for (let x = a; x <= b + 1e-9; x += s) r.push(+x.toFixed(4)); return r; };
const sheets = { 'p-wk': [], 'p-ke': [], 'p-co-v': [], 'p-cl': [], 'p-spring': [] };
for (const F of range(50, 300, 50)) for (const d of range(5, 30, 5)) for (const th of [0, 30, 60, 120, 150, 180]) sheets['p-wk'].push({ F, d, th, key: F * d * cosd(th), trapNoCos: F * d });
for (const mm of range(60, 100, 5)) for (const v of range(2, 12, 1)) sheets['p-ke'].push({ m: mm, v, key: ke(mm, v), trapNoHalf: mm * v * v });
for (const v0 of range(2, 6, 1)) for (const h of range(0.3, 0.8, 0.1)) sheets['p-co-v'].push({ v0, h, key: Math.sqrt(v0 * v0 + 2 * g * h), trapAdd: v0 + Math.sqrt(2 * g * h) });
for (const mm of range(70, 100, 5)) for (const h of range(20, 100, 20)) for (const t of range(120, 600, 120)) sheets['p-cl'].push({ m: mm, h, t, key: mm * g * h / t });
for (const kk of range(40000, 90000, 10000)) for (const x of [0.01, 0.02, 0.03, 0.04, 0.05]) sheets['p-spring'].push({ k: kk, x, key: 0.5 * kk * x * x, trapNoSq: 0.5 * kk * x });
for (const [k, list] of Object.entries(sheets)) {
  ok(`${k}: at least 10 sheets`, list.length >= 10, list.length);
  ok(`${k}: every key finite and nonzero`, list.every(s => isFinite(s.key) && Math.abs(s.key) > 1e-9));
  ok(`${k}: three-figure rounding in the window`, list.every(s => inWin(sig3(s.key), s.key)));
  if (k === 'p-wk') ok('p-wk: the no-cos trap never lands in the window (θ ≠ 0)', list.filter(s => s.th !== 0).every(s => !inWin(s.trapNoCos, s.key)));
  if (k === 'p-ke') ok('p-ke: the no-half trap never lands in the window', list.every(s => !inWin(s.trapNoHalf, s.key)));
  if (k === 'p-co-v') ok('p-co-v: the added-speeds trap never lands in the window', list.every(s => !inWin(s.trapAdd, s.key)));
  if (k === 'p-spring') ok('p-spring: the no-square trap never lands in the window', list.every(s => !inWin(s.trapNoSq, s.key)));
  console.log(`${k}: ${list.length} sheets; e.g. ${JSON.stringify(list[Math.floor(list.length / 2)])}`);
}

// ---------------- the final: 16 items (one per skill), 4 rounds ----------------
const FINAL = [
  { id: 'f-wk-work', L: 1, skill: 'work', unit: 'J', rounds: [[80, 25, 30], [120, 15, 20], [50, 40, 40], [150, 12, 35]], key: ([F, d, th]) => F * d * cosd(th), traps: ([F, d, th]) => [[F * d, 'no-cos'], [F * d * sind(th), 'sin-cos-swap']] },
  { id: 'f-wk-we', L: 1, skill: 'work-energy', unit: 'm/s', rounds: [[5, -200], [4, 240], [6, -320], [3, 200]], key: ([v, W]) => vOf(m, ke(m, v) + W), traps: ([v, W]) => [[v + W / m, 'linear-in-v'], [2 * (ke(m, v) + W) / m, 'no-sqrt']] },
  { id: 'f-en-ke', L: 2, skill: 'kinetic-energy', unit: 'J', rounds: [[75, 7], [85, 6], [70, 9], [90, 5]], key: ([mm, v]) => ke(mm, v), traps: ([mm, v]) => [[mm * v, 'momentum-for-energy'], [mm * v * v, 'no-half']] },
  { id: 'f-en-gpe', L: 2, skill: 'potential-energy', unit: 'J', rounds: [[80, 0.6], [75, 0.7], [85, 0.4], [90, 0.8]], key: ([mm, h]) => mm * g * h, traps: ([mm, h]) => [[mm * h, 'forgot-g'], [mm * g * h / 2, 'half-mgh']] },
  { id: 'f-en-spring', L: 2, skill: 'elastic-energy', unit: 'J', rounds: [[60000, 0.025], [80000, 0.03], [50000, 0.04], [90000, 0.02]], key: ([k, x]) => 0.5 * k * x * x, traps: ([k, x]) => [[k * x * x, 'no-half'], [0.5 * k * x, 'no-square']] },
  { id: 'f-co-bars', L: 3, skill: 'bar-charts', unit: 'J', rounds: [[1200, 150, 100], [1500, 220, 160], [1000, 200, 125], [1800, 100, 180]], key: ([E, Win, Wout]) => E + Win - Wout, traps: ([E, Win, Wout]) => [[E - Wout, 'pump-ignored'], [E + Win + Wout, 'loss-added']] },
  { id: 'f-co-cons', L: 3, skill: 'conservation', unit: 'm/s', rounds: [[3, 0.6], [4, 0.6], [2.5, 0.8], [5, 0.5]], key: ([v, h]) => Math.sqrt(v * v + 2 * g * h), traps: ([v, h]) => [[v + Math.sqrt(2 * g * h), 'added-speeds'], [Math.sqrt(2 * g * h), 'fall-speed-only']] },
  { id: 'f-co-loss', L: 3, skill: 'energy-losses', unit: 'J', rounds: [[80, 25], [75, 40], [90, 30], [70, 50]], key: ([mm, d]) => P.Crr * mm * g * d, traps: ([mm, d]) => [[P.Crr * mm * g, 'force-not-work'], [P.Crr * mm * d, 'forgot-g']] },
  { id: 'f-co-pump', L: 3, skill: 'pumping', unit: 'J', rounds: [[1100, 650, 0.3], [1300, 800, 0.28], [1000, 550, 0.4], [1250, 650, 0.2]], key: ([a, b, s]) => (a - b) * s, traps: ([a, b, s]) => [[(a + b) * s, 'added-strokes'], [a * s, 'valley-only']] },
  { id: 'f-pw-p', L: 4, skill: 'power', unit: 'W', rounds: [[3900, 30], [4500, 25], [2400, 15], [5400, 40]], key: ([W, t]) => W / t, traps: ([W, t]) => [[W * t, 'multiplied']] },
  { id: 'f-pw-fv', L: 4, skill: 'power', unit: 'W', rounds: [[20, 7], [16, 9], [22, 6], [18, 8]], key: ([F, v]) => F * v, traps: ([F, v]) => [[F / v, 'divided']] },
  { id: 'f-cl-power', L: 4, skill: 'climbing-power', unit: 'W', rounds: [[80, 45, 200], [75, 60, 300], [90, 30, 180], [85, 50, 250]], key: ([mm, h, t]) => mm * g * h / t, traps: ([mm, h, t]) => [[mm * h / t, 'forgot-g'], [mm * g * h * t, 'multiplied']] },
  { id: 'f-pw-wkg', L: 4, skill: 'power-to-weight', unit: 'W/kg', rounds: [[224, 70], [250, 64], [176, 55], [230, 72]], key: ([Pw, mm]) => Pw / mm, traps: ([Pw, mm]) => [[mm / Pw, 'inverted-rate']] },
  { id: 'f-pw-eff', L: 4, skill: 'efficiency', unit: '%', rounds: [[150, 625], [180, 800], [126, 600], [190, 1000]], key: ([o, i]) => o / i * 100, traps: ([o, i]) => [[i / o, 'inverted-rate'], [o / i, 'decimal-not-percent']] },
  { id: 'f-pw-food', L: 4, skill: 'efficiency', unit: 'kJ', rounds: [[30, 0.20], [36, 0.20], [25, 0.25], [42, 0.20]], key: ([W, e]) => W / e, traps: ([W, e]) => [[W * e, 'multiplied-eff'], [W, 'ignored-eff']] }
];
// sign-of-work is a choice item in the final: one scenario per round (A7)
const SIGN_ROUNDS = [
  { scenario: 'gravity, as the rider rolls up a roller’s face', right: 'negative', check: () => cosd(90 + 10) < 0 },
  { scenario: 'the ground’s normal force, on a level stretch', right: 'zero', check: () => near(cosd(90), 0, 1e-12) },
  { scenario: 'gravity, as the rider rolls down a roller’s back', right: 'positive', check: () => cosd(90 - 10) > 0 },
  { scenario: 'rolling resistance, anywhere on the track', right: 'negative', check: () => cosd(180) < 0 }
];
SIGN_ROUNDS.forEach((s, r) => ok(`round ${'ABCD'[r]} f-wk-sign: ${s.scenario} → ${s.right}`, s.check()));
console.log('\n== Final rounds ==');
ok('final: 16 items (15 + f-wk-sign): 3, 3, 4 and 6 per lesson', FINAL.length + 1 === 16 && [3, 3, 4, 6].every((n, i) => FINAL.filter(it => it.L === i + 1).length + (i === 0 ? 1 : 0) === n));
const finalSkills = new Set([...FINAL.map(i => i.skill), 'sign-of-work']);
ok('final: covers all 14 skills of the unit', finalSkills.size === 14, [...finalSkills]);
console.log('final skills:', [...finalSkills].join(', '), `(${finalSkills.size})`);
for (let r = 0; r < 4; r++) {
  const keys = FINAL.map(it => ({ id: it.id, L: it.L, unit: it.unit, v: it.key(it.rounds[r]), traps: it.traps(it.rounds[r]) }));
  console.log(`Round ${'ABCD'[r]}: ` + keys.map(k => `${k.id}=${sig3(k.v)}`).join('  ') + `  f-wk-sign=${SIGN_ROUNDS[r].right}`);
  for (const k of keys) {
    ok(`round ${'ABCD'[r]} ${k.id}: rounding in window`, inWin(sig3(k.v), k.v));
    for (const [tv, code] of k.traps) ok(`round ${'ABCD'[r]} ${k.id}: trap ${code} outside`, !inWin(tv, k.v) && !inWin(k.v, tv), [tv, k.v]);
    for (const b of Q.filter(b => b.L === k.L && b.unit === k.unit)) ok(`round ${'ABCD'[r]} ${k.id}: not in the window of lesson answer ${b.id}`, !inWin(k.v, b.value) && !inWin(b.value, k.v), [k.v, b.value]);
  }
  for (let i = 0; i < keys.length; i++) for (let j = i + 1; j < keys.length; j++)
    if (keys[i].unit === keys[j].unit) ok(`round ${'ABCD'[r]}: ${keys[i].id} and ${keys[j].id} don't share a window`, !inWin(keys[i].v, keys[j].v) && !inWin(keys[j].v, keys[i].v), [keys[i].v, keys[j].v]);
}
console.log(`\nChecks: ${pass} passed, ${fail} failed.`);
process.exit(fail ? 1 : 0);
```

### A10.2 The script's output (abridged: the model, the keys and the rounds)

```
== The model (A5) ==
{"m":80,"W":784,"Frr":15.680000000000001,"lossRoller":125.44000000000001,"lossHalf":62.720000000000006,"mgh":392,"pump":150,"arcPerRoller":8.0766}
coasting  : 1: crest 4.96 valley 5.73 | 2: crest 4.64 valley 5.45 | 3: crest 4.28 valley 5.16 | 4: crest 3.90 valley 4.84 | 5: crest 3.48 valley 4.51 | 6: crest 2.99 valley 4.15 | 7: crest 2.41 valley 3.75 | 8: crest 1.64 valley 3.30 → stalls on roller 9
pumping   : 1: 6.051 | 2: 6.101 | 3: 6.152 | 4: 6.201 | 5: 6.251 | 6: 6.300 | 7: 6.348 | 8: 6.396 | 9: 6.444 | 10: 6.492
break-even pump work per roller: 125.44000000000001 J
F7 average speeds: 11.2168 10.0000  F9: 3.6 W/kg × 68.5 kg = 246.6 W (reported 249 W)
displayed: {"vRace":11.2,"Frr":15.7}

== Question bank keys (number and quantity items) ==
wk-push        L1 work                   1630 J     exact 1631.35402  traps: no-cos=1800, sin-cos-swap=761
wk-rr-force    L1 work                   15.7 N     exact 15.68  traps: forgot-g=1.6, weight-not-friction=784
wk-rr          L1 work                   -157 J     exact -156.8  traps: sign-dropped=157, forgot-g=-16
wk-face        L1 sign-of-work           -392 J     exact -392  traps: sign-dropped=392, path-not-height=-3140
wk-back        L1 sign-of-work            392 J     exact 392  traps: sign-dropped=-392, forgot-g=40
we-coast       L1 work-energy            5.66 m/s   exact 5.66392  traps: linear-in-v=4.04, no-sqrt=32.1
we-brake       L1 work-energy             160 N     exact 160  traps: no-square=20, work-for-force=1280
we-net         L1 work-energy            24.6 J     exact 24.56  traps: one-force=150, loss-added=275, gravity-not-cancelled=809
we-net-v       L1 work-energy            6.05 m/s   exact 6.05095  traps: pump-ignored=5.73, linear-in-v=6.31
kc-wk-1        L1 work                    500 J     exact 500  traps: no-cos=1000, sin-cos-swap=866
kc-wk-3        L1 work-energy            3.87 m/s   exact 3.87298  traps: no-sqrt=15, no-half=2.74
en-race-v      L2 kinetic-energy         11.2 m/s   exact 11.21682  traps: inverted-rate=0.0892
en-race-ke     L2 kinetic-energy         5020 J     exact 5017.6  traps: momentum-for-energy=896, no-half=10000
en-ke          L2 kinetic-energy         1440 J     exact 1440  traps: momentum-for-energy=480, no-half=2880
en-ke-x        L2 kinetic-energy            4       exact 4  traps: linear-ke=2
en-gpe         L2 potential-energy        392 J     exact 392  traps: forgot-g=40, half-mgh=196
en-gpe-uci     L2 potential-energy        627 J     exact 627.2  traps: forgot-g=64, cm-not-m=62700
en-zero        L2 potential-energy       -549 J     exact -548.8  traps: sign-dropped=549, old-zero=392, added-heights=1330
en-zero-d      L2 potential-energy       -392 J     exact -392  traps: level-not-change=-941, sign-dropped=392
en-spring      L2 elastic-energy           14 J     exact 14  traps: mm-not-m=14000, no-half=28, no-square=700
en-spring-x    L2 elastic-energy            4       exact 4  traps: linear-spring=2
en-spring-k    L2 elastic-energy        70000 N/m   exact 70000  traps: mm-not-m=70, multiplied=112
kc-en-1        L2 kinetic-energy          875 J     exact 875  traps: momentum-for-energy=350, no-half=1750
kc-en-2        L2 potential-energy        235 J     exact 235.2  traps: forgot-g=24
kc-en-3        L2 elastic-energy         22.5 J     exact 22.5  traps: no-half=45, no-square=750
co-total       L3 bar-charts             1440 J     exact 1440  traps: momentum-for-energy=480, added-gpe=1830
co-crest-ke    L3 bar-charts             1050 J     exact 1048  traps: added-gpe=1830, gpe-for-ke=392
co-crest-v     L3 conservation           5.12 m/s   exact 5.11859  traps: subtracted-speeds=2.87, fall-speed-only=3.13
co-drop-v      L3 conservation           5.63 m/s   exact 5.6285  traps: added-speeds=7.96, fall-speed-only=3.96
co-loss        L3 energy-losses           125 J     exact 125.44  traps: force-not-work=15.7, half-roller=62.7
co-crest-loss  L3 energy-losses          4.96 m/s   exact 4.96306  traps: ignored-loss=5.12, whole-roller=4.8
co-after       L3 energy-losses          5.73 m/s   exact 5.73271  traps: ignored-loss=6, linear-in-v=4.43
co-count       L3 energy-losses             8       exact 8  traps: ignored-height=11, height-each-time=3
co-bars        L3 bar-charts             1460 J     exact 1464.56  traps: pump-ignored=1310, loss-added=1720
pu-net         L3 pumping                 150 J     exact 150  traps: added-strokes=570, valley-only=360
pu-v           L3 pumping                6.05 m/s   exact 6.05095  traps: pump-ignored=5.73, ignored-loss=6.3
kc-co-1        L3 conservation            186 J     exact 186.4  traps: added-gpe=814, gpe-for-ke=314
kc-co-2        L3 energy-losses           314 J     exact 313.6  traps: force-not-work=15.7, forgot-g=32
pw-roller      L4 power                   120 W     exact 120  traps: multiplied=188, inverted-rate=0.00833
pw-fv          L4 power                  94.1 W     exact 94.08  traps: divided=2.61, weight-not-friction=4700
pw-race        L4 power                  1430 kJ    exact 1434.24  traps: minutes-not-seconds=23.9, j-not-kj=1430000
cl-work        L4 climbing-power        39200 J     exact 39200  traps: forgot-g=4000, forgot-bike=32300
cl-power       L4 climbing-power          157 W     exact 156.8  traps: multiplied=9800000, forgot-g=16
cl-rate        L4 climbing-power          196 W     exact 196  traps: forgot-g=20, forgot-bike=162
cl-time        L4 climbing-power          196 s     exact 196  traps: inverted-rate=0.0051, forgot-g=20
pw-wkg         L4 power-to-weight        2.38 W/kg  exact 2.37576  traps: total-mass=1.96, inverted-rate=0.421
pw-naess       L4 power-to-weight         247 W     exact 246.6  traps: divided=0.0526, inverted-rate=19
pw-a-wkg       L4 power-to-weight        3.03 W/kg  exact 3.0303  traps: total-mass=2.5
pw-b-wkg       L4 power-to-weight        2.88 W/kg  exact 2.875  traps: total-mass=2.45
ef-calc        L4 efficiency               20 %     exact 20  traps: inverted-rate=5, decimal-not-percent=0.2
ef-heat        L4 efficiency              560 W     exact 560  traps: output-not-heat=140, input-not-heat=700
ef-food        L4 efficiency              196 kJ    exact 196  traps: multiplied-eff=7.84, ignored-eff=39.2
kc-pw-1        L4 power                   150 W     exact 150  traps: multiplied=60000
kc-pw-2        L4 climbing-power          206 W     exact 205.8  traps: forgot-g=21
kc-pw-3        L4 efficiency               20 %     exact 20  traps: inverted-rate=5, decimal-not-percent=0.2
climb speeds (pw-compare): A 0.2551 m/s up; B 0.2497 m/s up
p-wk: 216 sheets; e.g. {"F":200,"d":5,"th":0,"key":1000,"trapNoCos":1000}
p-ke: 99 sheets; e.g. {"m":80,"v":7,"key":1960,"trapNoHalf":3920}
p-co-v: 30 sheets; e.g. {"v0":4,"h":0.6,"key":5.268775948927796,"trapAdd":7.429285639896449}
p-cl: 175 sheets; e.g. {"m":85,"h":60,"t":360,"key":138.83333333333334}
p-spring: 30 sheets; e.g. {"k":70000,"x":0.01,"key":3.5,"trapNoSq":350}

== Final rounds ==
final skills: work, work-energy, kinetic-energy, potential-energy, elastic-energy, bar-charts, conservation, energy-losses, pumping, power, climbing-power, power-to-weight, efficiency, sign-of-work (14)
Round A: f-wk-work=1730  f-wk-we=4.47  f-en-ke=1840  f-en-gpe=470  f-en-spring=18.8  f-co-bars=1250  f-co-cons=4.56  f-co-loss=392  f-co-pump=135  f-pw-p=130  f-pw-fv=140  f-cl-power=176  f-pw-wkg=3.2  f-pw-eff=24  f-pw-food=150  f-wk-sign=negative
Round B: f-wk-work=1690  f-wk-we=4.69  f-en-ke=1530  f-en-gpe=515  f-en-spring=36  f-co-bars=1560  f-co-cons=5.27  f-co-loss=588  f-co-pump=140  f-pw-p=180  f-pw-fv=144  f-cl-power=147  f-pw-wkg=3.91  f-pw-eff=22.5  f-pw-food=180  f-wk-sign=zero
Round C: f-wk-work=1530  f-wk-we=5.29  f-en-ke=2840  f-en-gpe=333  f-en-spring=40  f-co-bars=1080  f-co-cons=4.68  f-co-loss=529  f-co-pump=180  f-pw-p=160  f-pw-fv=132  f-cl-power=147  f-pw-wkg=3.2  f-pw-eff=21  f-pw-food=100  f-wk-sign=positive
Round D: f-wk-work=1470  f-wk-we=3.74  f-en-ke=1130  f-en-gpe=706  f-en-spring=18  f-co-bars=1720  f-co-cons=5.9  f-co-loss=686  f-co-pump=120  f-pw-p=135  f-pw-fv=144  f-cl-power=167  f-pw-wkg=3.19  f-pw-eff=19  f-pw-food=210  f-wk-sign=negative

Checks: 1028 passed, 0 failed.
```

## A11. Sources

The brief's verified facts used here (all accessed 2026-12-11):

| # | Used for | Source |
|---|---|---|
| F1–F4, F15 | the pump track's definition and rules, roller sizes, asphalt's low rolling resistance (A4; Lessons 2–3) | *UCI Pump Track Guide* v2.0 (2023): https://assets.ctfassets.net/761l7gh5x5an/6WXzcUVrAjo9Qhw8bVkWn9/1b766a45c1da9c521d3cec1fe606ee92/2023_UCI_Pump_Track_Guide.pdf |
| F5 | the two-mass pumping model and its real-track test (Lesson 3) | Golembiewski et al., arXiv:2311.07251: https://arxiv.org/abs/2311.07251 |
| F6 | energy pumping in rollers (Lesson 3) | Luginbühl et al., *Sports* 11(2):31: https://www.mdpi.com/2075-4663/11/2/31 |
| F7 | the 2024 world-championship lap times (Lesson 2) | UCI: https://www.uci.org/article/pump-track-gilchrist-and-kosarkova-crowned-2024-uci-world-champions/7qXbqnThjm3UpXewamfmLb |
| F9 | XCO race power, W/kg and the lap's climb (Lesson 4) | Næss et al. 2021, *Frontiers in Physiology*: https://www.frontiersin.org/articles/10.3389/fphys.2021.702415/full |
| F10 | international XCO race power (Lesson 4 concepts) | Granier et al. 2018: https://ro.ecu.edu.au/ecuworkspost2013/5349 |
| F11, F12 | body efficiency and metabolic power (Lesson 4) | OpenStax *College Physics 2e* §7.6 and §7.8: https://openstax.org/books/college-physics-2e/pages/7-6-conservation-of-energy, https://openstax.org/books/college-physics-2e/pages/7-8-work-energy-and-power-in-humans |
| F13, F14 | rolling resistance off-road (A4; Lessons 1, 3) | Maier et al. 2018 (record): https://lida.sport-iat.de/bdr/Record/4046812; Steyn & Warnich 2014: https://repository.up.ac.za/handle/2263/42518 |
| F16 | a real coil-shock stroke (the spring's 40 mm) | RockShox Deluxe Coil Select: https://www.sram.com/en/rockshox/models/rs-dlxc-sel-b1 (the lab names no brand) |

F8 (the 2026 Beijing announcement) isn't used.

**Careers:** BLS Occupational Outlook Handbook, [Mechanical Engineers](https://www.bls.gov/ooh/architecture-and-engineering/mechanical-engineers.htm) and [Exercise Physiologists](https://www.bls.gov/ooh/healthcare/exercise-physiologists.htm) (brief §8).

**Standards** (read 2026-12-11): AP Physics 1 course page (https://apcentral.collegeboard.org/courses/ap-physics-1/course); NGSS [HS-PS3-1](https://www.nextgenscience.org/pe/hs-ps3-1-energy) and [HS-PS3-2](https://www.nextgenscience.org/pe/hs-ps3-2-energy); CCSS [HSN-Q](https://www.thecorestandards.org/Math/Content/HSN/Q/) (read 2026-12-11) and [HSA-CED](https://www.thecorestandards.org/Math/Content/HSA/CED/) (read 2026-12-08).

**Reference text for the lab's `REFS`:** OpenStax *College Physics 2e*, chapter 7 (Work, Energy, and Energy Resources), as the blueprint (§2) names it.

---

# PART B: IMPLEMENTATION REQUIREMENTS

## B1. Placement

- **Lab:** id `speed-without-pedals`, route `learning-lab/speed-without-pedals/`, on the kit's mission shell (`mountMissions`). Root class `.swp`. MTB styling (the default).
- **Sport:** MTB (no `sport` field). It's listed first on the four MTB Physics topic pages, and under "Also in Mountain Biking" on the Ski ones.
- **Home topic:** `phys1.conservation-of-energy` (the signature lesson).
- **Each topic → its lesson route:**

| Topic | Route |
|---|---|
| `phys1.work-energy-theorem` | `learning-lab/speed-without-pedals/#work` |
| `phys1.energy-and-gravitation` | `#energy` |
| `phys1.conservation-of-energy` | `#ledger` |
| `phys1.work-and-power` | `#climb` |

- **Back link:** `main.js` accepts `?from=classes/…` (and `ski/classes/…`), as the other physics labs do.
- **Topic hooks:** unchanged (the course map's MTB hooks already fit).
- **Nothing else changes:** no other lab is replaced or unlisted.

## B2. Reuse

- **The kit, as it is:** the mission shell (`missions.js`), `ask.js` question types (quantity, number, choice, written), hints, practice sheets, the final, the artifact and the report; `kinematics.js` for g; `plot.js`; `controls.js`; `dom.js` (`el()`, `svg()`); the floating calculator; Lock In; Fresh start.
- **Kit change 1: `quantity.js` gains three kinds** (pure; no lab names; its test file grows):
  - power: W, kW (and "watt", "watts")
  - power per mass: W/kg
  - stiffness: N/m, N/mm (× 1000), kN/m (× 1000)
  - Each gets a `KIND_WORDS` and `KIND_EXAMPLES` entry ("a power, e.g. 157 W"; "a power per kilogram, e.g. 2.38 W/kg"; "a stiffness, e.g. 70 000 N/m"). The implementer checks that `normUnit`'s lower-casing makes no collision ("w" is new; "n/m" and "n/mm" are new; "mm" stays a length), and that numbers typed with thin or normal spaces as thousands separators ("70 000 N/m") parse, or else prompts and keys avoid them; either way it's recorded.
- **Kit change 2: `energybars.js`** (new, as the blueprint's kit plan names it, §5): energy bar charts.
  - Pure part: `ledger({ before: { KE, GPE, EPE }, in: [{ label, J }], out: [{ label, J }], after })` → the bars, the totals and a `balanced` check (before + in − out = after, within 1e-9).
  - Drawing part: an SVG bar chart through `dom.js` (`svg()`), with labelled bars, values, a zero line for negative GPE, a screen-reader description and a table alternative.
  - Names no lab. Its own test file.
- **No new engine for the physics:** W = Fd cos θ, KE, GPE, ½kx², the ledger and the power formulas are one-line formulas in the lab's `logic/model.js`.
- **Percent answers:** a `number` item with a visible "%" after the box (B5); no new ask type.
- **Reference labs:** Soft Landings and Frame by Frame for a physics mission-shell lab with quantity answers.

## B3. Interactive activity requirements

| Interactive | Controls (and keyboard) | Live updates | Computed from the model | Presets | Graded? | Reduced motion |
|---|---|---|---|---|---|---|
| **Work bench** (L1) | force 0–1000 N, distance 0–30 m, angle 0–180° (sliders with typed boxes; step 5) | force and motion arrows on a roller; the F cos θ shadow; W with its sign and the words positive / negative / zero | W = Fd cos θ | rolling resistance (15.68 N, 10 m, 180°); normal force (784 N, 90°); gravity up the face and down the back; the 60 N push at 25° | no | static |
| **Energy bench** (L2) | the rider's position along two rollers (slider and arrow keys); speed 0–12 m/s (step 0.1); zero level (valley / deck / crest); spring compression 0–40 mm | KE, GPE and spring bars with values; the zero line on the drawing | ½mv², mgh from the chosen zero, ½kx² | the 2024 race speed (11.2 m/s); the test rider at 6.0 m/s; a 0.8 m UCI roller | no | static |
| **Line 2 ledger** (L3) | Pump switch (coast / pump); entry speed 4.0–8.0 m/s; C_rr 0.010–0.030 (step 0.001, 0.02 marked "about the measured off-road value, F13"); valley push, crest push 400–1500 N; stroke 0.10–0.40 m; step back / forward through rollers (buttons and arrow keys); Run | the rider on Line 2; at the chosen roller, an `energybars.js` chart (before; in: legs; out: rolling resistance → heat; after); "heat so far", "legs so far"; "stalls on roller n" where a crest can't be reached | the ledger in A5/A10 (losses per horizontal metre, pumping per roller) | coast at 6.0 m/s (stalls on 9); pump 150 J (speeds up); break-even (push values giving 125.44 J) | no | Run steps without animation |
| **Climb bench** (L4) | rider 45–100 kg, bike 8–20 kg, power 50–400 W, climb 10–150 m, efficiency 15–25% | climbing rate, time, W/kg, food energy; the 3.6 W/kg line (F9), labelled "a race average from one study" | P = m g v_up; t = mgh ÷ P; W/kg; energy in = out ÷ efficiency | the test rider; Riders A and B; the XCO lap's 101 m climb (F9) | no | static |

Every drawing is from the model, and no drawing decides a result. Each interactive states its model beside it (disclaimer 4).

## B4. Progress, XP and reporting

- **Question kinds** (`speed-without-pedals:<kind>`, lowercase): every id in A7, the practice kinds `p-wk`, `p-ke`, `p-spring`, `p-co-v` and `p-cl`, and the 16 final ids.
- **Skills:** each kind maps to the full skill id of its A7 "Skill" column (`phys1.<topic>.<skill>`). Practice kinds: `p-wk` → work and sign-of-work; `p-ke` → kinetic-energy; `p-spring` → elastic-energy; `p-co-v` → conservation; `p-cl` → climbing-power.
- **Practice keys:** generated sheets get a question key so new numbers count as new questions.
- **`content/classes/activities.mjs`:** a `SPEED_WITHOUT_PEDALS` map and the activity entry (type `lab`, status `live`, access `public`, home `phys1.conservation-of-energy`, route, summary, objectives, tracking `{ gameId: 'speed-without-pedals', questions: SPEED_WITHOUT_PEDALS }`). Then `build-classes.mjs` and `build-catalog.mjs`.
- **`supabase/rewards.sql`:** a `reward_activities` row for `speed-without-pedals` ('Speed Without Pedals', 'lab', 'phys1', in the same form as Frame by Frame's), and `('speed-without-pedals.final', 'speed-without-pedals', 'Speed Without Pedals: Line 2 Energy Analyst', array[the 16 final ids])` in `reward_assessments`.
- **`scripts/check-site.mjs`:** the `LABS` entry (with `course: 'phys1'`), the B6 disclaimers, the topic → lesson link check for all four routes, and the kit-coupling list (including `energybars.js`).
- **Knowledge base:** `build-knowledge-base.mjs`, and a row in `curriculum/mtb-research/used-concepts.md` (pump-track energy: work on a roller, the energy ledger, pumping as leg work, climbing power; updating the "Pump tracks and rollers" row to note the energy angle).
- **The report:** accuracy by lesson, slips by misconception (grouped: work and its sign · speeds from energy · energy forms and zero levels · springs · bar charts and losses · pumping · power and W/kg · efficiency · units), the written answers, and buttons to revisit.

## B5. Visual and accessibility requirements

- **Palette:** the site's dark lab palette (MTB).
- **Art:** an original side-on line drawing of Line 2 (ten rollers, the start deck, the climb trail's start), a simple rider-and-bike figure, and the work-bench arrows. No photos, so no licensing question.
- **Charts:** energy bar charts by `energybars.js` and any graph by `plot.js`, with labels and units, a screen-reader description and a data-table alternative.
- **Signs and directions:** positive and negative work and below-zero GPE are written with "+" and "−" and words, never shown by colour alone. Work in and work out differ by position and label, not colour alone.
- **Units in answer boxes:** each quantity box has a visible hint of the expected kind; percent boxes show "%".
- Everything else per `teaching-framework.md` §5: keyboard, labels, `aria-live` feedback, reduced motion, 390 px with no sideways scroll, 44 px targets.

## B6. Disclaimers to enforce

check-site must find all four strings, word for word, in the lab:
1. "The bike park, its track, rider and numbers are fictional. Track sizes are within the UCI's published racing range, and the race times are real results, used only to get a real speed."
2. "Pumping is modeled simply, as work the rider adds each roller. Researchers use much more detailed models, and they're still an active research topic."
3. "This is a physics lesson, not riding or training advice. The spring rate and power numbers are not settings or training targets, and nothing here tells you how to ride, set up a bike or build a track."
4. "The model treats the rider and bike as one 80 kg object on a side view of the track, with rolling resistance of 0.02 × weight, no air drag, and g = 9.8 m/s². Real riding is messier."

Disclaimer 1 is on the opening screen and the Energy Ledger. Disclaimer 2 is beside the Line 2 ledger, in Lesson 3's pumping concept and on the Energy Ledger. Disclaimer 3 shows on every mission and on the Energy Ledger. Disclaimer 4 is beside every interactive.

## B7. Acceptance criteria

1. Every A10 value is recomputed by `scripts/test-speed-without-pedals.mjs` from the lab's model, and matches.
2. Every question in every lesson, practice sheet and final round is well formed: it accepts its own answer (typed with a unit, and at its three-figure rounding), rejects every trap with the right code, and no trap sits in the answer's window.
3. `quantity.js` accepts every new unit form in B2 and converts it (0.157 kW is 157 W; 70 N/mm is 70 000 N/m), gives `wrong-unit` for the wrong kind (157 J for a power), and every existing unit still parses as before (its test file passes).
4. `energybars.js`: `ledger()` balances for every Line 2 roller, coasting and pumping; its chart has a description and a table; it names no lab.
5. Signs: −157 J is accepted for `wk-rr` and +157 isn't; `en-zero` accepts −549 J.
6. All 14 unit skills are tracked: `questionKinds()` covers every skill in A2, and `activities.mjs` maps every kind.
7. The four MTB Physics topic pages link to the four routes, with Speed Without Pedals listed first; the Ski topic pages list it under "Also in Mountain Biking".
8. The Line 2 ledger matches A5: coasting from 6.0 m/s stalls on roller 9; pumping 150 J gives 6.05 m/s after roller 1 and 6.49 m/s after roller 10.
9. The four disclaimers appear where B6 says, and check-site enforces them.
10. The final: 16 items, four rounds with A10's numbers, pass at 13 of 16 first tries; the `speed-without-pedals.final` assessment row lists the 16 ids.
11. The Energy Ledger prints on one Letter page in black from saved answers, with no recalculation.
12. The kit names no lab (check-site).
13. `node scripts/check-site.mjs` and every offline suite pass.
14. Accessibility: every interactive works by keyboard; charts have descriptions and tables; feedback is announced; reduced motion shows static frames; no sideways scroll at 390 px; touch targets ≥ 44 px.

## B8. Non-goals

- **Not riding or technique advice:** the pumping model counts work; it doesn't teach how or when to pump, and its forces are labelled fictional.
- **Not bike setup:** the spring rate is fictional and isn't a setting; no sag, pressures or tyre choices.
- **Not track building:** Line 2's sizes come from the UCI's racing range (F4), which isn't a building standard; nothing here sizes or builds a feature.
- **Not training advice:** the watts and W/kg compare physics, not fitness targets.
- **No air drag** in any calculation (open question 2).
- **Not the shape lessons again:** no polynomial or parabola fitting of the profile (that's the Algebra labs).
- **Not circular motion:** why the ground pushes harder in a valley is said in words; the numbers are Unit 6's.

---

## Open questions for the owner (Gate B)

1. **The pumping model.** The spec makes pumping a calculation, (valley push − crest push) × stroke, with fictional forces (1200 N and 700 N over 0.30 m), so students can work out *how* legs add energy. It's labelled a model and not technique (disclaimers 2 and 3). Keep it, or keep pumping as a single given "work per roller" (the brief's A7 as written)?
2. **Air drag stays out** (brief open question 2, unchanged). OK?
3. **The final is 16 items** (one per skill, plus a second power and efficiency item), pass 13 of 16. Or a shorter 12-item final like Soft Landings, leaving two skills to the lessons?
4. **The park's name, "Kettle Creek", and the crew lead, Jules Arden (they/them).** Keep or rename?
5. **The home topic** is Conservation of Energy (the signature lesson). Or Work and the Work–Energy Theorem (the unit's first topic)?
