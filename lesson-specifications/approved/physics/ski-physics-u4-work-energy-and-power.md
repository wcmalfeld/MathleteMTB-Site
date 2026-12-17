---
slug: ski-physics-u4-work-energy-and-power
sport: ski
stage: spec
status: approved
approved_by: owner
approved_on: 2026-12-17
approval_note: 'Approved in chat (Gate B): "I approve on both", in answer to the summary of all 11 Ski Physics specs that asked to approve them "with the five cross-unit fixes above and the recommended defaults", and the Soft Landings addendum. Approved with: the five cross-unit fixes (Tabletop 4 ramp from Unit 2 in Unit 1; Unit 11 lift load within Unit 7''s 300 kW; skier masses labelled per person in cinder-peak.md; Rhea renamed Halvorsen; Unit 12 uses Unit 1''s uncertainty.js names), video spaces in Ski labs, planned Ski Lab tools kept separate, the proposed Ski wording and hooks, the proposed cinder-peak.md rows and kit additions, finals as drafted, and every other open question at its drafted default.'
previous: curriculum/ski-research/ski-physics-u4-work-energy-and-power.md
lab: halfpipe
---

# Lesson specification: Halfpipe Energy Ledger

**Mathlete Ski · Physics · Unit 4: Work, Energy, and Power**

> Built from the approved research brief (`previous` above). Gate A was approved 2026-12-17 ("approve all 11 concepts, use Cinder Peak"): the recommended concept, Halfpipe Energy Ledger, with the runner-up's skin-track material as the last lesson, set at Cinder Peak (`curriculum/ski-research/cinder-peak.md`).
>
> **Rules:**
> - Follow `curriculum/mathlete-philosophy.md`, `curriculum/teaching-framework.md`, the physics rules in `product-specs/physicsCourseBlueprint.md` §3 (units in answers, g = 9.8, tolerance checking, stated models, no experiments on snow), and the Ski limits in `curriculum/ski-research/README.md`: no terrain or snow-safety decisions, no equipment settings (no DIN, wax, tuning or boot advice), no speed or technique advice; real resorts, events and studies are context only.
> - Every answer is computed and checked (§A10).
> - Real-world claims come only from the brief's verified facts, cited by ID (F1–F21). Every simplification cites an assumption (A1–A12). **Snowboard and skateboard research is labelled as such** wherever it is used (F5–F14).
>
> **Part A is the educational content and Part B is the software requirements.** Educators review Part A; the implementer builds both.
>
> **Authoring decisions** (the owner can overrule any at Gate B):
> - **The lessons follow the course map's order:** Work → Forms of Energy → Conservation (with pumping) → Power and Efficiency. It's also the story's order: the drop-in and the pipe's floor, the energy a skier carries in and above the pipe, the ledger hit by hit, then the hike back up and a ski-mountaineering race.
> - **One pipe carries all four lessons** (A5): the fictional **Cinder Peak superpipe**, built to the FIS's published World Cup measurements (F1): 6.7 m walls, an 18° pitch, 150 m of ridable wall, 20 m coping to coping. One test skier: **75 kg** (70 kg + 5 kg of skis and boots), the same as Soft Landings (A1).
> - **The skier's airtime is the measuring tool.** Height above the coping comes from airtime, h = g t²/8 (A3), a free-fall measurement the MTB lab never uses. The classroom hit is **1.2 s** (near F11's 1.24 s mean): 1.76 m above the coping, 8.46 m above the flat, higher than the 6.7 m drop-in.
> - **The ledger is balanced from measurements, the way an analyst would do it.** The model computes what it can (gravity along the pitch, the legs' pumping work, snow friction on a 25 m path), and the steady 1.2 s airtimes say the energy at the flat is the same every hit. So "the rest" (the landing, air drag, and the extra friction where the transitions push harder than the weight) is *found*: about 4,030 J a hit. The brief's alternative, "given the losses, find what the legs must add", appears as a bar-chart item (`co-bars`) and in the final (`f-co-bars`).
> - **Pumping is modeled as work the legs add** (A8), made concrete from the motion F7 (snowboard research) and F14 (skateboard research) describe: crouch across the flat, where the snow pushes with about 700 N, and extend 0.40 m up the curve, where it pushes with 1,600 N: (1600 − 700) × 0.40 = **360 J a hit**. The forces and the extension are labelled fictional classroom numbers, not technique. The model shows the legs are a small share of the energy in (about 7%) but a large share of the height above the coping (without them the next hit drops from 1.76 m to about 1.27 m).
> - **The elastic-energy spring is the crew's gear sled's springy bumper** (the brief's least equipment-like option, §11.3, and the caller's instruction): fictional stiffness **40,000 N/m**, labelled "not a setting". The brief's example spring (20,000 N/m, 5 cm) is not used.
> - **Lesson 4 keeps the brief's two climbs:** the hike back up the pipe (46.35 m, A12; 10–20 times a training day, F9) and a published ski-mountaineering race (532 m in 27:15 for the elite group, F18), compared with the 3.1 W/kg and 12–17% efficiency measured in another race (F19). F18's climb is **532 m** (its Methods; its abstract says 523 m, brief §11).
> - **Units are SI, and every quantity answer carries its unit**, as in Speed Without Pedals and Soft Landings. `quantity.js` already has every kind this lab needs (energy J/kJ/MJ, force, length, velocity, time, angle, power, power per mass, stiffness). Efficiency is a percent (a number box marked %). Ratios are plain numbers.
> - **Number answers are accepted within ±1%** (at least ±0.01), and prompts ask for three significant figures. Every key's three-figure rounding lands inside its window (A10).
> - **The final has 16 items covering all 14 skills** (power and efficiency twice), as in Speed Without Pedals. Pass: **13 of 16** on the first try (81%).
> - **Lessons learned from the Soft Landings review are built in:** every comparative claim in a prompt or option is checked numerically in A10; worked examples use numbers no guided item uses (A10 checks it); no bench shows a guided item's answer before it's answered (B3); no tricks are drawn (the skier is drawn upright, flying straight up and down); prompts use "an" before 8, 11 and 18 ("an 18° pitch", "an 80 kg skier", "an 8.0-minute hike").

---

# PART A: EDUCATIONAL CONTENT

## A1. Metadata

| Field | Value |
|---|---|
| Sport | Mathlete Ski (`ski`) |
| Course | Physics (`phys1`) |
| Unit | 4: Work, Energy, and Power |
| Lessons | 1. The Drop-In (`phys1.work-energy-theorem`) · 2. Energy in the Pipe (`phys1.energy-and-gravitation`) · 3. Hit by Hit (`phys1.conservation-of-energy`) · 4. The Hike and the Skin Track (`phys1.work-and-power`) |
| Module name | **Halfpipe Energy Ledger.** Lab id `halfpipe` (given). Checked 2026-12-17: no lab, lesson or file in `content/`, `learning-lab/`, `curriculum/lesson-library/`, `docs/` or `lesson-specifications/` uses "Halfpipe Energy Ledger", "Drop-in Board" or "Hit by Hit", and no folder `learning-lab/halfpipe/` exists. "halfpipe" appears only as wording in `content/classes/` (Geometry hooks, the Ski hook for Conservation of Energy). The nearest lab id is `halfturn` (Geometry U5): different. |
| Student role | Energy analyst for the park crew at **Cinder Peak Terrain Park** (fictional). **Marlo Senn** (fictional; they/them), the crew lead from Soft Landings, asks the questions. The skier is "the crew's test skier" and isn't named. |
| The pipe | **The Cinder Peak superpipe** (fictional, FIS World Cup dimensions, A5). |
| Artifact | **Drop-in Board:** a one-page "Where does the energy come from, and where does it go?" board for the superpipe's drop-in, built from the student's saved answers (A9). (Not "Energy Ledger", the MTB lab's artifact.) |
| Estimated time | About 35 minutes per lesson (4 lessons), 20 minutes for the final and 10 for the Drop-in Board: about 2¾ hours |
| Levels | Foundation · Application · Challenge (stored as beginner, intermediate, advanced) |

## A2. Standards and learning objectives

**What was confirmed, and where:** the same standards as the MTB spec for this unit (`lesson-specifications/approved/physics/physics-u4-work-energy-and-power.md` A2), confirmed there from the official sources on 2026-12-11 (and HSA-CED.A.4 and HSG-SRT.C.8 on 2026-12-08 for Frame by Frame and Soft Landings). **They were not re-read for this draft** (no web access was used); the codes and wording are copied from those confirmed specs.
- **AP Physics 1:** the course page (https://apcentral.collegeboard.org/courses/ap-physics-1/course) lists **"Unit 3: Work, Energy, and Power"**. No topic number is cited; the unit is benchmarked to AP Unit 3 as a whole.
- **NGSS:** [HS-PS3-1](https://www.nextgenscience.org/pe/hs-ps3-1-energy) ("Create a computational model to calculate the change in the energy of one component in a system when the change in energy of the other component(s) and energy flows in and out of the system are known.") and [HS-PS3-2](https://www.nextgenscience.org/pe/hs-ps3-2-energy) (energy "as a combination of energy associated with the motion of particles (objects) and energy associated with the relative positions of particles (objects)"). HS-PS3-3 is not claimed (a design-and-build expectation).
- **Common Core mathematics:** [HSN-Q.A.1](https://www.thecorestandards.org/Math/Content/HSN/Q/) (units in multi-step problems), [HSA-CED.A.4](https://www.thecorestandards.org/Math/Content/HSA/CED/) (rearrange formulas), [HSG-SRT.C.8](https://www.thecorestandards.org/Math/Content/HSG/SRT/) (trigonometric ratios in applied problems: the 18° pitch).

| Lesson | Skill id | Objective (student-facing) | Standard |
|---|---|---|---|
| 1 | `phys1.work-energy-theorem.work` | I can calculate the work a force does with W = Fd cos θ, including gravity on a pitched slope. | AP Physics 1 Unit 3; [HSN-Q.A.1](https://www.thecorestandards.org/Math/Content/HSN/Q/); [HSG-SRT.C.8](https://www.thecorestandards.org/Math/Content/HSG/SRT/) |
| 1 | `phys1.work-energy-theorem.sign-of-work` | I can tell whether gravity, snow friction or the snow's push does positive, negative or zero work on a skier, from the angle between the force and the motion. | AP Physics 1 Unit 3 |
| 1 | `phys1.work-energy-theorem.work-energy` | I can use W_net = ΔKE to find a skier's speed after a drop-in, or the force that slowed them. | AP Physics 1 Unit 3; [HSA-CED.A.4](https://www.thecorestandards.org/Math/Content/HSA/CED/) |
| 2 | `phys1.energy-and-gravitation.kinetic-energy` | I can calculate a skier's kinetic energy and explain why doubling the speed quadruples it. | AP Physics 1 Unit 3; [HS-PS3-2](https://www.nextgenscience.org/pe/hs-ps3-2-energy) |
| 2 | `phys1.energy-and-gravitation.potential-energy` | I can find a height above the coping from an airtime, calculate gravitational potential energy from a zero level I choose, and show the change doesn't depend on that choice. | AP Physics 1 Unit 3; [HS-PS3-2](https://www.nextgenscience.org/pe/hs-ps3-2-energy); [HSN-Q.A.1](https://www.thecorestandards.org/Math/Content/HSN/Q/) |
| 2 | `phys1.energy-and-gravitation.elastic-energy` | I can calculate the energy stored in a compressed springy bumper with ½kx², in metres. | AP Physics 1 Unit 3; [HSN-Q.A.1](https://www.thecorestandards.org/Math/Content/HSN/Q/) |
| 3 | `phys1.conservation-of-energy.bar-charts` | I can read and complete an energy bar chart for a drop-in or a hit: energy before, work in and out, energy after. | [HS-PS3-1](https://www.nextgenscience.org/pe/hs-ps3-1-energy); AP Physics 1 Unit 3 |
| 3 | `phys1.conservation-of-energy.conservation` | I can use conservation of energy to find the speed a skier needs at the flat to fly a given height above the coping. | [HS-PS3-1](https://www.nextgenscience.org/pe/hs-ps3-1-energy); AP Physics 1 Unit 3; [HSA-CED.A.4](https://www.thecorestandards.org/Math/Content/HSA/CED/) |
| 3 | `phys1.conservation-of-energy.energy-losses` | I can account for the energy snow friction turns into heat, and find the rest of a hit's losses from its measured height. | [HS-PS3-1](https://www.nextgenscience.org/pe/hs-ps3-1-energy); [HS-PS3-2](https://www.nextgenscience.org/pe/hs-ps3-2-energy) |
| 3 | `phys1.conservation-of-energy.pumping` | I can explain, with work, how a skier's legs can add energy in a halfpipe without pushing with poles. | [HS-PS3-1](https://www.nextgenscience.org/pe/hs-ps3-1-energy); AP Physics 1 Unit 3 |
| 4 | `phys1.work-and-power.power` | I can calculate average power as W ÷ t and as F × v. | AP Physics 1 Unit 3; [HSN-Q.A.1](https://www.thecorestandards.org/Math/Content/HSN/Q/) |
| 4 | `phys1.work-and-power.climbing-power` | I can calculate the power needed to climb at a steady rate, mg × v_up, from a hike or a race's climb and time. | AP Physics 1 Unit 3; [HSA-CED.A.4](https://www.thecorestandards.org/Math/Content/HSA/CED/) |
| 4 | `phys1.work-and-power.power-to-weight` | I can compare skiers climbing uphill by watts per kilogram and explain why it decides who climbs faster. | AP Physics 1 Unit 3 |
| 4 | `phys1.work-and-power.efficiency` | I can calculate an efficiency, use it to find the energy a body really uses, and compare a textbook value with a measured one. | AP Physics 1 Unit 3; [HS-PS3-1](https://www.nextgenscience.org/pe/hs-ps3-1-energy) |

All 14 skills of the unit appear (course map, Unit 4).

## A3. Prerequisite knowledge

| Needed | Taught in | How Halfpipe Energy Ledger helps a student who lacks it |
|---|---|---|
| Weight = mg, the normal force, friction = μ × the normal force | Physics Unit 3 (`phys1.free-body-diagrams`, the course map's prerequisite; `phys1.applications-of-newtons-laws`, Ski title "Friction on Snow"; MTB lesson Newton's Laws) | Lesson 1 draws the skier's three forces on the pitched floor (gravity, the snow's push, snow friction) before any work is computed, and gives "friction = μ × the snow's push" with its numbers. |
| Sine and cosine; components on a slope | Physics Unit 2 (`phys1.vectors`); Physics Unit 3 (`phys1.inclines`); Geometry Unit 3 (Panel Point) | The work bench shades F cos θ along the motion; "cos θ is the share of the force along the motion" and the pitch triangle (20 m along, 20 sin 18° down) are on the workbench. |
| Free fall: up and down take equal times | Physics Unit 2 (`phys1.free-fall`, `phys1.projectile-motion`; MTB lab Frame by Frame) | Lesson 2 derives h = g t²/8 on the workbench in two lines (up takes t/2; h = ½ g (t/2)²) and every airtime item's first hint says so. |
| Squares and square roots; rearranging a formula | Algebra 1 (Units 2 and 7) | Every speed-from-energy item has "v = √(2 KE ÷ m)" on the workbench, and its first hint names the formula. |
| Percent | middle-school math | Lesson 4 shows "efficiency = useful out ÷ total in × 100%" with one worked example before any item. |

## A4. Real-world sport context

**The scenario.** Cinder Peak Terrain Park's crew (fictional) is opening a World-Cup-sized superpipe. Marlo Senn (fictional), the crew lead, wants a board at the drop-in that answers the question every skier asks: *you drop in 6.7 m, then fly higher than the wall itself, hit after hit, with no poles and no pushing. Where does that energy come from, and where does it go?* The student follows the crew's test skier through one run and keeps the ledger: the work on the drop-in and the pitched floor, the energy in speed, height and the gear sled's bumper, the hit-by-hit balance with the legs' pumping, and finally the watts it takes to hike back up, compared with a ski-mountaineering race.

**What's real (from the brief):**
- **The pipe's size.** The FIS's World Cup halfpipe measurements: "Height of walls: 22ft wall = 6.7 meters"; pitch "18° ± 1°" through the fall line of the flat; "Length of ridable wall >150 meters"; "Width from coping to coping 19-21m" (F1). Decks are at the same height, copings straight and parallel, and the flat "has to have a round shape" (F2). The same pipe is used by freestyle skiers and snowboarders: World Cup venues ask for "15 experienced skiers minimum (ideally 10 skiers and 5 snowboarders)" to slip the pipe, and a "HP-preparation machine (with winch)" (F3). A Chief of Halfpipe "is responsible for all technical aspects and working procedures on the field of play" (F4).
- **A run.** In snowboard halfpipe (a peer-reviewed review), "Competitive 'runs' take around 20-30 seconds and involve 6-8 'hits'"; the rider drops in and the wall is vertical at the top (F5). Pipes "usually have a fall line gradient of 15-20°" (F8). An average training day "may consist of 10-20 runs down and hikes up the pipe" (F9).
- **Height and airtime.** Amplitude was judged as "the distance measured from the lip of the pipe to the rider's center of mass" (F6, a 2006 snowboard manual quoted in the review), and is "determined by the vertical velocity of the CoM at take off" (F7). Eight elite snowboarders' 626 tricks had "1.24 ± 0.19 s (max: 1.91 s ; min: 0.4 s ) airtime", measured with body-worn sensors in superpipes at Kitzsteinhorn and Laax (F11); the authors refer to world-class mean airtimes of 2.1 s (F12). *These are snowboard data*; no ski-specific halfpipe dataset was found (brief §11).
- **Pumping.** In snowboard halfpipe, "To increase propulsive forces into and out of the ET the rider will 'pump' the snow similar to a BMX rider", with "forceful lower limb extension when ground reaction forces (GRF) increase" (F7). Skateboard research models pumping on a halfpipe mechanically (F13, a preprint), described as "crouching down as the skateboard travels across the flat bit of the halfpipe" and "pushing up from the board during the curved ascent of the ramp" (F14). *Snowboard and skateboard research, used only for the mechanism.*
- **Landing.** "HP riders often attain amplitudes of more than several metres above the lip, so that if landing some distance from the lip, they may fall a distance in excess of 3 metres"; an optimal landing is "high on the ET wall" (F10). Used only as an energy loss; the landing's force belongs to Unit 5 (Soft Landings).
- **Snow friction.** Measured friction coefficients for freestyle skis "ranged from 0.023 ± 0.006 ... to 0.139 ± 0.018", from more than 200 straight gliding runs on groomed tracks at Davos (F15). Not measured in a halfpipe.
- **The body as an engine.** A physics textbook gives the efficiency of "Cycling and climbing" as 20% (F16), and about 20 kJ of energy per litre of oxygen used (F17).
- **Ski mountaineering.** In a published simulated race (2,710 m long, 532 m of climbing, "labelled as a red ski run"), the elite group finished in 27:15 ± 1:16 and the sub-elite in 32:31 ± 2:13 (F18). In the Patrouille des Glaciers (53 km, 4,386 m of ascent), the winning team's athlete #1 "developed 3.1 Watt/kg while climbing on his skis", climbed at up to 1,228 m/h, and had a gross efficiency mostly of 12–17% by climb section (F19). Races range from about 80 m of climbing in a sprint to about 2,000 m (F20); the Milan Cortina 2026 sprint has about 70 m of gain (F21, the U.S. broadcaster's page).
- Named organizations, venues, events and studies are context, never affiliation.

**Modeling assumptions (from the brief, A1–A12, as the spec uses them):**
- **A1:** the skier with skis and boots is one 75 kg point (70 kg + 5 kg).
- **A2:** g = 9.8 m/s²; no air drag in flight.
- **A3:** height above the coping from airtime: the skier leaves the coping straight up and comes back to coping height, so the launch speed is g t/2 and h = g t²/8. *Spec's reading of A3:* the ledger follows the skier's motion across the pipe (up, down and across); their speed along the pipe is taken as the same at every hit, so it cancels from the ledger.
- **A4:** two quarter-circle transitions, 6.7 m high and vertical at the coping, with a 6.6 m flat between (2 × 6.7 + 6.6 = 20 m coping to coping, inside F1's 19–21 m). The transition radius (6.7 m) is a classroom number.
- **A5:** snow friction = μ × the snow's push, μ = 0.05 (inside F15's 0.023–0.139). On the pitched floor the push is mg cos 18°; on the drop-in's curve the model takes it as the weight. *The model underestimates friction in the curve:* in the model's own frictionless drop-in the real push totals 3mgr, about 1.9 times the weight × the arc (A10).
- **A6:** the skier moves 20 m down the pipe between hits, so the pitch lowers them 20 sin 18° ≈ 6.18 m a hit (150 m ÷ 7 hits ≈ 21 m; F1, F5).
- **A7:** landing loses some kinetic energy into the legs and snow; here it is part of "the rest", found from the measured heights.
- **A8:** pumping is work the legs add each hit: crouching across the flat against 700 N and extending 0.40 m up the curve against 1,600 N (fictional classroom numbers): (1600 − 700) × 0.40 = 360 J.
- **A9:** air drag is left out of Lessons 1–2 and is part of "the rest" in Lesson 3.
- **A10:** the elastic energy is the crew's gear sled's springy bumper: fictional, 40,000 N/m, not a setting.
- **A11:** climbing power P = m g v_up; body efficiency 20% (textbook, F16) against 12–17% measured on skis (F19).
- **A12:** the hike back up is 150 m of wall on its 18° pitch: 46.35 m of climbing.

**Careers** (brief §8): the FIS's event roles: a **Chief of Halfpipe** ("responsible for all technical aspects ... on the field of play", F4) and an **experienced halfpipe shaper** and snowcat drivers (F3), who build pipes to 6.7 m walls and an 18° pitch; and **exercise physiologists**, who "develop fitness and exercise programs to help people improve their health" (BLS, https://www.bls.gov/ooh/healthcare/exercise-physiologists.htm), the field behind F18 and F19. Shown on Lesson 4's completion screen. The brief's terrain-park-worker listing has expired, so it isn't used (open question 7).

**Fictional elements:** Cinder Peak, its park, the superpipe (its FIS-sized dimensions are real measurements, the pipe is not), the crew, Marlo Senn, the test skier and their mass, the 1.2 s classroom hit, the leg forces and extension, the friction path per hit, the 8.0-minute hike, the crew's gear sled and its bumper's stiffness, Skiers A and B, and the efficiency example in Lesson 4.

**Disclaimers** (word for word; B6):
1. Safety (Soft Landings' shared park wording, as `cinder-peak.md` requires): "This lesson is physics, not instruction or safety advice. Real terrain-park features are designed, built and inspected by trained park crews. Never test a landing, a speed or a trick because of a calculation here."
2. Numbers (brief §10.2): "The heights and speeds here are model outputs, not targets. The airtimes come from published studies of elite riders."
3. Fiction (brief §7, in the Cinder Peak form): "Cinder Peak and its park are made up for this lesson. The superpipe's size follows the FIS's published World Cup measurements, and the airtimes come from published research on elite riders; every other number is a classroom number."
4. Snowboard data (brief §10.4): "Some of the research here measured snowboarders. The pipe and the physics are the same for skiers."
5. Spring and power (brief §10.5): "The spring stiffness and power numbers are classroom numbers, not equipment settings or training plans. Skis and bindings are set up by qualified technicians."
6. Ski mountaineering (brief §10.6, Lesson 4): "Ski mountaineering happens in the mountains. Nothing here is advice about where, when or how to climb; that takes training and avalanche education."
7. Model note (the physics rules' "stated model"): "The model follows the skier as one 75 kg point moving across the pipe, with snow friction of 0.05 × the snow's push, pumping as work the legs add each hit, no air drag in flight, and g = 9.8 m/s². Real runs are messier."

## A5. The central model

**The Cinder Peak superpipe** (fictional; FIS World Cup dimensions, F1; g = 9.8 m/s²). Heights are measured up from the flat unless a prompt sets another zero.

| Part | Model | Numbers |
|---|---|---|
| Skier | one point (A1) | 70 kg + 5 kg of skis and boots = **75 kg**; weight **735 N** |
| Walls | quarter-circle transitions, vertical at the coping (A4; F1, F5) | **6.7 m** high; radius 6.7 m; curved path ≈ **10.5 m** (π/2 × 6.7 = 10.52 m) |
| Width | coping to coping (F1: 19–21 m) | **20 m** = 6.7 + 6.6 m flat + 6.7 |
| Pitch | the fall line of the flat (F1) | **18°**; gravity on the floor's fall line is at **72°** to the motion |
| Length | ridable wall (F1: > 150 m) | **150 m**: 7 hits **20 m** apart (A6; F5: 6–8 hits) |
| Drop per hit | 20 sin 18° (A6) | **6.18 m**: gravity adds 735 × 6.18 ≈ **4540 J** a hit (= 735 × 20 × cos 72°) |
| Snow friction | μ × the snow's push (A5; F15) | μ = 0.05; on the floor 0.05 × 735 × cos 18° = **35.0 N** (34.95); **699 J** per 20 m; **874 J** over a hit's 25 m of snow |
| Drop-in | from rest at the coping to the flat | gravity +**4924.5 J**; the model's friction 0.05 × 735 × 10.5 = **386 J**; **11.0 m/s** at the flat (11.46 m/s frictionless) |
| Classroom hit | airtime **1.2 s** (A3) | launch 5.88 m/s straight up; **1.76 m** above the coping (8.46 m above the flat); energy at the flat **6221 J**, so **12.9 m/s** across the flat |
| Pumping | the legs' work each hit (A8) | (1600 − 700) N × 0.40 m = **360 J** |
| The rest | landing, air drag, the extra friction in the curves (A7, A9), found from steady 1.2 s hits | 4540 + 360 − 874 ≈ **4030 J** a hit |
| Gear sled | Soft Landings' 25 kg sled; its springy bumper (A10) | **40,000 N/m**, not a setting; stops the sled from 2.4 m/s in **6.0 cm** (72 J) |
| The hike back | 150 m of wall on the pitch (A12) | **46.35 m** up; **34,100 J** (34,069); in 8.0 minutes **71.0 W** |
| The skin track | F18's elite group, for the test skier (A11) | 532 m in 27:15 → **0.325 m/s** up; 75 kg → **239 W**; **3.42 W/kg** of the 70 kg body |

**The ledger for one hit** (flat to flat; computed in A10):

| | Joules |
|---|---|
| Before: KE across the pipe at the flat (a 1.2 s hit) | 6221 |
| In: gravity along the pitch (20 m down the pipe) | +4543 |
| In: the legs (pumping) | +360 |
| Out: snow friction on the floor's 25 m | −874 |
| Out: the rest (landing, air drag, extra friction in the curves), found | −4029 |
| After: KE at the next flat (the next hit is also 1.2 s) | 6221 |

**Key values (each checked in A10):**
- **The puzzle's answer:** the drop-in alone gives at most 4924.5 J (4538.6 J after its friction), less than the 6221 J a 1.2 s hit needs. Every hit, gravity along the 18° pitch adds about 4540 J and the legs 360 J; snow friction and the rest take the same back.
- **The legs are small in the ledger but big for the height:** 360 J is about 7% of the energy in, but the top of the hit (above the coping) holds only about 1300 J of the 6221 J. Without pumping (same losses), the next hit reaches about **1.27 m** above the coping (airtime **1.02 s**) instead of 1.76 m. With 600 J of pumping instead of 360 J, about **2.09 m**.
- **Airtimes from the research** (snowboard data, F11, F12): 1.24 s → 1.88 m; 1.91 s → 4.47 m; 2.1 s → 5.40 m; 0.4 s → 0.20 m above the coping.
- **The drop-in's friction:** the model's 386 J takes the snow's push as the weight. In the curve the real push is smaller near the top and much bigger near the bottom; in the model's own frictionless drop-in it totals about 1.9 times the weight × the arc, so the real loss is bigger (A5).
- **The hike:** 10 to 20 hikes a day (F9) is 464 to 927 m of climbing; 15 hikes is 511 kJ of work. At 20% (F16), one hike's food energy is 170 kJ.
- **The skin track:** F18's elite average, 0.325 m/s, is about 1171 m/h, below F19's fastest climb (1,228 m/h). For the 75 kg test skier, 239 W, 3.42 W/kg of body mass, against F19's 3.1 W/kg (one athlete in one race; open question 5 on what that figure divides by). Its 391 kJ of climbing work would take the body 1.96 MJ at the textbook's 20% (F16), or 2.61 MJ at 15% (inside F19's 12–17%).

**What's physically meaningful:** masses, heights, speeds, times, powers and efficiencies are positive; work and changes in energy carry signs; GPE can be negative below the zero. Airtimes stay between 0.4 and 2.1 s (F11, F12). Efficiency is between 0 and 100%.

**What the model leaves out** (said beside the pipe): air drag in flight; the skier's speed along the pipe (taken as constant); the real shape of the transitions and their bigger push; the body moving about its center of mass; every detail of real pumping technique; and how real landings feel.

## A6. Lessons: progressive teaching sequence

Every lesson ends with a written reflection, saved for the tutor and printed on the Drop-in Board.

### Lesson 1: The Drop-In (`phys1.work-energy-theorem`)

1. **Hook:** "Marlo stands on the deck at the top of the superpipe. 'Three things act on our test skier the moment they drop in: gravity, the snow's push and snow friction. Which ones give the skier energy, which take it away, and which do nothing at all?'"
2. **Objectives:** `work`, `sign-of-work`, `work-energy`.
3. **Concepts and explanations:**
   - **Work.**
     - *Simple:* a force does work when it moves something along. W = F d cos θ, where θ is the angle between the force and the motion. The unit is the joule: 1 J = 1 N·m.
     - *Advanced:* only the force's component along the motion counts, F cos θ. On the pipe's 18° floor, gravity (straight down) and the motion (18° below horizontal) are 72° apart; the same work is mg × the height lost (20 m along the floor is 20 sin 18° = 6.18 m down).
     - *Common errors:* leaving out cos θ (`no-cos`); using the pitch, 18°, as θ (`pitch-for-theta`); sin for cos (`sin-cos-swap`); the path for the height (`path-not-height`); the weight for the snow's push on a slope (`weight-not-normal`); forgetting g (`forgot-g`).
   - **The sign of work.**
     - *Simple:* positive when the force has a part along the motion (θ < 90°), negative when against it (θ > 90°), zero when it's square to it (θ = 90°).
     - *Advanced:* the snow's push is always square to the snow, so it does no work, however big. Snow friction always points back along the snow: negative. Gravity is positive going down (the drop-in, the floor) and negative going up (the hike back).
     - *Common errors:* dropping the sign (`sign-dropped`); thinking a big force must do work (`big-force-does-work`); an angle past 90° for a downhill motion (`angle-past-90`).
   - **Net work and kinetic energy.**
     - *Simple:* the total work of all the forces equals the change in kinetic energy: W_net = ΔKE = ½mv² − ½mv₀².
     - *Advanced:* to find a speed, add W_net to the KE, then v = √(2 KE ÷ m). To find a force, divide the change in KE by the distance.
     - *Common errors:* W ÷ m for a speed (`linear-in-v`); no square root (`no-sqrt`); the work for the force (`work-for-force`); counting one force (`one-force`); adding a loss (`loss-added`); not squaring the speeds (`no-square`); dropping the 2 in √(2 KE ÷ m) (`no-half`).
4. **Predict first:** "On the pipe's floor the snow pushes on the skier with about 700 N, almost their whole weight. As they slide 20 m, how much work does that push do: about as much as gravity, about half as much, or none?" (None.) It's revealed on the work bench.
5. **Worked example: the gear sled on the deck.** (Numbers no item uses.)
   - **Given:** a crew member drags the 25 kg gear sled 10 m along the level deck, pulling the rope with 40 N at 30° above horizontal; the snow's drag on the runners is 30 N (a classroom number).
   - **The pull:** W = 40 × 10 × cos 30° ≈ 346 J. **The drag:** W = 30 × 10 × cos 180° = −300 J. **Gravity and the snow's push:** both square to the level motion: 0 J.
   - **Net work:** 346 − 300 ≈ 46.4 J. From rest, KE = 46.4 J, so v = √(2 × 46.4 ÷ 25) ≈ 1.93 m/s.
   - **In context:** most of the pull's work goes straight back out through the runners. Only the net work changes the speed.
6. **Interactive activity: the work bench.**
   - A side view of the pipe's floor (or the level deck) with a force arrow and a motion arrow: force size (0–1000 N), distance (0–30 m) and the angle between them (0–180°).
   - It shades F cos θ along the motion arrow and shows the work with its sign, and the words positive, negative or zero.
   - Presets: the sled pull (the worked example); the snow's push on the floor (90°); snow friction on 10 m of floor (35.0 N, 180°); gravity on the hike, 10 m back up the floor. **Gravity on the floor** (72°) unlocks after `wk-angle` is answered (B3).
   - **Discovery:** the sign is set by the angle alone; at 90° there's no work however big the force.
7. **Guided practice:** `wk-dropin`, `wk-angle`, `wk-pitch`, `wk-drop`, `wk-fric-force`, `wk-normal`, `wk-fric`, `wk-sign`, `we-dropin`, `we-net`, `we-force`, `wk-write` (A7).
8. **Knowledge check:** `kc-wk-1`, `kc-wk-2`, `kc-wk-3`.
9. **Independent practice:** **"New force"** (`p-wk`): a force of 50–300 N (steps of 50) over 5–30 m (steps of 5) at 0°, 30°, 60°, 120°, 150° or 180° gives the work, with its sign. 216 sheets.
10. **Completion:** badge **Drop-in Analyst**.

### Lesson 2: Energy in the Pipe (`phys1.energy-and-gravitation`)

1. **Hook:** "Marlo holds up the session's sensor log. 'Every hit has an airtime. From it we can tell how high the skier flew above the coping. So at any moment the skier's energy is in their speed and their height, and over by the deck our gear sled has some squeezed into its springy bumper. How much is in each, and where should we put zero?'"
2. **Objectives:** `kinetic-energy`, `potential-energy`, `elastic-energy`.
3. **Concepts and explanations:**
   - **Kinetic energy.**
     - *Simple:* KE = ½mv², in joules.
     - *Advanced:* speed is squared, so double the speed and KE is four times bigger.
     - *Common errors:* mv, the momentum (`momentum-for-energy`); no ½ (`no-half`); doubling instead of quadrupling (`linear-ke`).
   - **Height from airtime.**
     - *Simple:* flying straight up and back to the coping, the skier spends half the airtime going up. So the launch speed is g t/2 and the height above the coping is h = g t²/8 (A3).
     - *Advanced:* h = ½ g (t/2)². The research measures airtime with body-worn sensors (F11, snowboard data); height goes with the square of the airtime.
     - *Common errors:* using the whole airtime for the way up (`full-flight`); giving the launch speed for the height (`speed-for-height`); the mean for the maximum (`mean-for-max`).
   - **Gravitational potential energy.**
     - *Simple:* GPE = mgh, where h is the height above a zero level you choose: the flat, or the deck at the coping's height.
     - *Advanced:* the choice of zero changes every GPE, but never a change in GPE. Below the zero, GPE is negative: with the zero at the deck, the flat is at −6.7 m.
     - *Common errors:* forgetting g (`forgot-g`); halving (`half-mgh`); keeping the old zero (`old-zero`); dropping the sign below zero (`sign-dropped`); giving a level for a change (`level-not-change`); adding the levels instead of subtracting (`added-levels`).
   - **Elastic energy: the sled's springy bumper.**
     - *Simple:* a spring compressed by x stores ½kx². Use k in N/m and x in metres.
     - *Advanced:* F = kx, so k = F ÷ x. Double the compression and the energy is four times bigger. A spring that stops a moving object takes all its KE at the biggest squeeze: ½kx² = ½mv². (The bumper's stiffness is fictional and isn't a setting: disclaimer 5.)
     - *Common errors:* centimetres in the formula (`cm-not-m`); no ½ (`no-half`); no square (`no-square`); doubling (`linear-spring`); F × x for k (`multiplied`); forgetting the square root (`no-sqrt`).
4. **Predict first:** "One hit's airtime is twice another's. How many times higher above the coping does it go: twice, four times, or eight times?" (Four times.) It's revealed on the energy bench (0.8 s and 1.6 s).
5. **Worked example: three energies at one moment.** (Numbers no item uses.)
   - **Given:** the skier is 3.0 m up the wall moving at 8.0 m/s; the sled's bumper (40,000 N/m) is squeezed 2.0 cm.
   - **KE:** ½ × 75 × 8.0² = 2400 J. **GPE, zero at the flat:** 75 × 9.8 × 3.0 = 2205 J. **GPE, zero at the deck:** 75 × 9.8 × (3.0 − 6.7) = −2719.5 J. **Bumper:** ½ × 40,000 × 0.020² = 8 J.
   - **In context:** the two GPEs differ by exactly 75 × 9.8 × 6.7 = 4924.5 J, the same shift at every height. The bumper's energy is tiny next to the skier's.
6. **Interactive activity: the energy bench.**
   - A cross-section of the pipe (deck, coping, transitions, flat) with the skier as a dot. Move the skier up a wall (slider or arrow keys, 0–6.7 m) or into the air with an airtime slider (0.4–2.0 s, step 0.1); a speed slider (0–15 m/s, step 0.5); a zero picker (flat / deck); the sled's bumper squeeze (0–8 cm, step 0.5).
   - Three bars: KE, GPE (which can go below zero) and the bumper's energy; the height above the coping for an airtime.
   - Presets: the worked example; a 0.8 s hit and a 1.6 s hit (the predict).
   - **Discovery:** moving the zero shifts every GPE bar by the same amount; the difference between two places doesn't move.
7. **Guided practice:** `en-ke`, `en-ke-x`, `en-air`, `en-air-max`, `en-gpe`, `en-zero-peak`, `en-zero-flat`, `en-zero-d`, `en-zero-c`, `en-spring`, `en-spring-x`, `en-spring-k`, `en-spring-stop`, `en-write` (in that order: `en-zero-d` before `en-zero-c`, whose options name its answer).
8. **Knowledge check:** `kc-en-1`, `kc-en-2`, `kc-en-3`.
9. **Independent practice:**
   - **"New skier"** (`p-ke`): 50–90 kg (steps of 5) at 4–14 m/s (steps of 1) gives the KE. 99 sheets.
   - **"New hit"** (`p-air`): a 50, 60, 70, 80 or 90 kg skier with an airtime of 0.8–2.0 s (steps of 0.2) gives the GPE gained from the coping to the peak. 35 sheets.
   - **"New bumper"** (`p-spring`): k = 20,000–60,000 N/m (steps of 10,000) squeezed 1–8 cm gives the stored energy. 40 sheets.
10. **Completion:** badge **Energy Spotter**.

### Lesson 3: Hit by Hit (`phys1.conservation-of-energy`)

1. **Hook:** "Marlo reads the log. 'Hit after hit, 1.2 seconds of airtime: about 1.76 m above the coping. That's 8.46 m above the flat, higher than the 6.7 m the skier dropped in, and no poles, no pushing. Where does the energy come from, and where does it go?'"
2. **Objectives:** `bar-charts`, `conservation`, `energy-losses`, `pumping`.
3. **Concepts and explanations:**
   - **Energy bar charts.**
     - *Simple:* bars for KE and GPE before, the work done on the skier from outside (in or out), and KE and GPE after. Before + work in − work out = after.
     - *Advanced:* the system is the skier's motion. Gravity along the pitch puts energy in each hit (the skier ends each hit 6.18 m lower); snow friction takes it out as heat; the legs' work comes from the body's chemical energy, counted here as an input from outside the ledger.
     - *Common errors:* adding a loss (`loss-added`); ignoring a loss (`ignored-loss`); forgetting the legs (`pump-ignored`); giving the energy before for a change (`before-not-change`).
   - **Conservation.**
     - *Simple:* with no losses, KE + GPE stays the same. To fly h above the coping, the skier needs mg(6.7 + h) of energy at the flat.
     - *Advanced:* the mass cancels for a speed: v² = v_launch² + 2g × 6.7. Speeds don't add; energies do.
     - *Common errors:* only the height above the coping (`coping-only`); only the wall (`wall-only`); adding speeds (`added-speeds`); the launch speed for the flat speed (`launch-only`); measuring height from the flat when the question asks from the coping (`wall-included`); no square root (`no-sqrt`); dropping the 2 (`no-half`, `no-two`); no square (`no-square`).
   - **Losses.**
     - *Simple:* snow friction (35.0 N on the floor) turns energy into heat: 874 J over a hit's 25 m of snow.
     - *Advanced:* the energy isn't destroyed; it leaves the mechanical bars. When the measured height stays the same, in = out, so the losses the model can't compute (the landing, air drag, the extra friction where the transitions push harder than the weight) can be found.
     - *Common errors:* the force for the work (`force-not-work`); the weight for the push on a slope (`weight-not-normal`); thinking energy is destroyed (`energy-destroyed`).
   - **Pumping.**
     - *Simple:* the skier's legs push on the snow. Across the flat the snow pushes back with about the weight's share into the snow, 700 N; up the curve it pushes much harder (Unit 6 explains why). Crouch where it pushes less and extend where it pushes more, and the legs do more positive work than negative (F7, snowboard research; F14, skateboard research).
     - *Advanced:* net leg work per hit = (F_curve − F_flat) × extension. It's a small share of the energy in, but the height above the coping is only the top of the hit's energy, so it changes that height a lot. Real pumping is far more detailed (F13), and none of this is technique (disclaimer 1).
     - *Common errors:* adding the two pushes (`added-strokes`); counting only the extension (`extend-only`); thinking the energy comes from the snow or from nowhere (`energy-from-nowhere`).
4. **Predict first:** "If the test skier stopped pumping and every loss stayed the same, the next hit would be: about as high; a few centimetres lower; or about half a metre lower?" (About half a metre lower.) It's revealed on the hit-by-hit ledger (as a drawing to scale; the airtime's number waits for `pu-coast`, B3).
5. **Worked example: what a 1.0 s hit needs.** (Numbers no item uses.)
   - **Height:** h = 9.8 × 1.0² ÷ 8 = 1.225 m above the coping.
   - **Energy at the flat** (zero at the flat): 735 × (6.7 + 1.225) = 735 × 7.925 ≈ 5825 J, as a bar chart: KE 5825 J at the flat → GPE 4924.5 J + KE 900 J at the coping → GPE 5825 J at the peak.
   - **Speed across the flat:** √(2 × 5825 ÷ 75) ≈ 12.5 m/s.
   - **In context:** that's more than the 4924.5 J the drop-in can give, so every hit needs energy from somewhere else.
6. **Interactive activity: the hit-by-hit ledger.** (The signature interactive.)
   - The pipe in side view (down its length) and in cross-section; the skier steps through 7 hits, each 20 m further down the pipe and 6.18 m lower.
   - Controls: the first hit's airtime (0.8–1.6 s); a "Pump" switch (pump / no pump); the leg forces (curve 800–2000 N, flat 500–900 N) and extension (0.20–0.50 m), which set the legs' work per hit; μ (0.023–0.139, F15's measured range, 0.05 marked "the model's value"); "the rest" per hit (0–5000 J).
   - At each hit, an energy bar chart: KE at the flat before; in: gravity along the pitch, the legs; out: snow friction, the rest; KE at the next flat. Each hit's height above the coping is drawn to scale, with its airtime.
   - **Discovery:** with the steady-height settings the bars balance hit after hit; switch pumping off and the hits shrink; the pitch is the biggest input, but the legs make the difference to the height.
7. **Guided practice:** `co-free`, `co-bars-dropin`, `co-need`, `co-need-v`, `co-fric-hit`, `co-where`, `co-pitch`, `pu-net`, `pu-when`, `co-missing`, `pu-coast`, `pu-share`, `co-bars`, `co-next-h`, `pu-write`.
8. **Knowledge check:** `kc-co-1`, `kc-co-2`, `kc-co-3`.
9. **Independent practice:** **"New hit"** (`p-hit`): an airtime of 0.60–2.00 s (steps of 0.05) gives the speed across the flat needed to fly it (no losses up the wall). 29 sheets.
10. **Completion:** badge **Ledger Balancer**.

### Lesson 4: The Hike and the Skin Track (`phys1.work-and-power`)

1. **Hook:** "The session's over, and the test skier hikes back up the pipe with their skis, as riders do 10 to 20 times on a training day (F9). Marlo asks: 'How many watts is that? How does it compare with a ski-mountaineering racer climbing on skins? And how much food does it burn?'"
2. **Objectives:** `power`, `climbing-power`, `power-to-weight`, `efficiency`.
3. **Concepts and explanations:**
   - **Power.**
     - *Simple:* power is work per second: P = W ÷ t, in watts (1 W = 1 J/s). For a steady force at a steady speed, P = F × v.
     - *Advanced:* the same work done faster needs more power. Convert minutes to seconds before dividing.
     - *Common errors:* multiplying for dividing (`multiplied`); dividing for multiplying (`divided`); time ÷ work (`inverted-rate`); the weight for the friction (`weight-not-friction`); minutes as seconds (`minutes-not-seconds`); joules for kilojoules (`j-not-kj`).
   - **Climbing power.**
     - *Simple:* climbing h metres takes mgh of work. At a steady climbing rate v_up, the power is m g v_up.
     - *Advanced:* m is the skier with their gear (A11 ignores every other loss on the climb, so real climbs need more). The height of a hike up the pipe is the wall's length × sin 18°.
     - *Common errors:* forgetting g (`forgot-g`); leaving out the gear (`forgot-gear`); the path for the height (`path-not-height`); sin and cos swapped (`sin-cos-swap`); one hike for a day of them (`one-hike`).
   - **Power-to-weight.**
     - *Simple:* watts per kilogram, P ÷ m. In this lab, W/kg divides by the skier's body mass (70 kg for the test skier).
     - *Advanced:* the climbing rate is P ÷ (m_total g). A lighter skier with fewer watts can climb faster if their watts per kilogram are higher.
     - *Common errors:* dividing by body + gear (`total-mass`); kilograms per watt (`inverted-rate`); thinking more watts always climbs faster (`watts-not-wkg`).
   - **Efficiency.**
     - *Simple:* efficiency = useful energy out ÷ energy in × 100%. A textbook gives 20% for cycling and climbing (F16).
     - *Advanced:* energy in = useful out ÷ efficiency. A study on skis measured 12–17% (F19), lower than the textbook's 20%, so the body uses more than the textbook figure suggests.
     - *Common errors:* in ÷ out (`inverted-rate`); a decimal for a percent (`decimal-not-percent`); multiplying by the efficiency (`multiplied-eff`); ignoring it (`ignored-eff`); the output or the input for the heat (`output-not-heat`, `input-not-heat`); the textbook's 20% where a measured value is given (`textbook-eff`).
4. **Predict first:** "Skier A (60 kg body) climbs at 200 W; Skier B (80 kg body) at 240 W. Each carries 5 kg of gear up the same skin track. Who climbs faster?" (A / B / The same.) It's revealed on the climb bench.
5. **Worked example: Marlo carries tools up beside the pipe.** (Numbers no item uses.)
   - **Given:** Marlo (64 kg) with a 16 kg tool bag, 80 kg in all, climbs 20.0 m in 5.0 minutes.
   - **Work:** 80 × 9.8 × 20.0 = 15,680 J. **Power:** 15,680 ÷ 300 ≈ 52.3 W. **Per kilogram of Marlo:** 52.3 ÷ 64 ≈ 0.817 W/kg.
   - **Food energy:** at 20% (F16), 15,680 ÷ 0.20 = 78,400 J ≈ 78.4 kJ.
   - **In context:** the watts are modest; the body's real cost is five times the work.
6. **Interactive activity: the climb bench.**
   - Sliders: body mass (45–100 kg), gear (0–15 kg), power (50–400 W), climb (10–600 m), efficiency (10–25%).
   - It shows the climbing rate (m/s and m/h), the time to the top, W/kg and the food energy, with two reference lines: F19's 3.1 W/kg ("one athlete's climbing average in one race") and F18's elite time for 532 m.
   - Presets: the worked example; Skiers A and B; F18's race (532 m).
   - **Discovery:** for the same climb, time depends on watts per total kilogram, not on watts alone.
7. **Guided practice:** `cl-height`, `cl-work`, `cl-power`, `pw-wkg`, `cl-day`, `pw-avg`, `pw-fv`, `sk-rate`, `sk-power`, `sk-wkg`, `pw-compare`, `ef-calc`, `ef-heat`, `ef-food`, `ef-food-sk`, `pw-write`.
8. **Knowledge check:** `kc-pw-1`, `kc-pw-2`, `kc-pw-3`.
9. **Independent practice:** **"New climb"** (`p-cl`): skier and gear 60–95 kg (steps of 5), 20–100 m up (steps of 20), in 120–600 s (steps of 120) gives the climbing power. 200 sheets.
10. **Completion:** badge **Watt Counter**, with the careers card (A4).

## A7. Question bank (every question)

- **Quantity answers** are typed with their unit ("4920 J", "35.0 N", "11.0 m/s", "1.88 m", "6.0 cm", "71.0 W", "1.01 W/kg", "30 000 N/m", "511 kJ", "2.61 MJ", "72°"). They're accepted within ±1% (at least ±0.01) in any unit of the right kind: 6.0 cm and 0.060 m are the same; 511 kJ and 511 000 J are the same. Prompts ask for three significant figures where the answer isn't exact.
- **Plain numbers** (`en-ke-x`, `en-spring-x`) and **percents** (`ef-calc`, `kc-pw-3`, the final's `f-pw-eff`, a box marked %) have the same window.
- **Missing units** get "Add the unit (for example J)." and aren't counted as a try. **A unit of the wrong kind** is wrong, with code `wrong-unit`.
- **Signs:** work and changes of energy carry their sign; the prompt says "with its sign".
- **Rounded values:** where a prompt shows a rounded model value (35.0 N, 4540 J, 1.88 m, 6220 J, 71.0 W), the key is computed from the value shown, and A10 checks it's within the window of the exact one.
- Every drawing or chart an item refers to is on screen with it. Snowboard and skateboard data are labelled in the prompts that use them.

### Lesson 1: The Drop-In

| ID | Skill | Level | Type | Prompt | Answer | Hints (1 → 3) | Solution | Traps (value → code → feedback) |
|---|---|---|---|---|---|---|---|---|
| `wk-dropin` | work | Foundation | quantity | The test skier (70 kg, with 5 kg of skis and boots) drops in from the coping to the flat, 6.7 m lower. Work done by gravity? | 4920 J (4924.5) | 1. Gravity's work depends on the height lost. 2. W = mgh. 3. 75 × 9.8 × 6.7. | 75 × 9.8 × 6.7 = 4924.5 J ≈ 4920 J. | 503 → `forgot-g` → "Use the weight, m × g." · 7720 → `path-not-height` → "Gravity's work depends on the 6.7 m drop, not the 10.5 m curved path." · −4920 → `sign-dropped` → "Gravity points down and the skier moves down: positive." |
| `wk-angle` | work | Foundation | quantity (deg) | On the pipe's floor the skier slides straight down the fall line, pitched 18° below horizontal (F1). Gravity points straight down. What angle does gravity make with the motion? | 72° | 1. Draw the floor's line and a vertical arrow. 2. Straight down is 90° from horizontal. 3. 90° − 18°. | 90° − 18° = 72°. | 18 → `pitch-for-theta` → "18° is between the floor and the horizontal. θ is between the force and the motion." · 108 → `angle-past-90` → "The skier moves partly downward, the same way as gravity: θ is under 90°." |
| `wk-pitch` | work | Application | quantity | Gravity on the skier is 735 N. The work it does over 20 m down the floor's fall line, at 72° to the motion? | 4540 J (4542.5) | 1. W = Fd cos θ. 2. cos 72° ≈ 0.309. 3. 735 × 20 × cos 72°. | 735 × 20 × cos 72° ≈ 4540 J. | 14 700 → `no-cos` → "Only the part of gravity along the motion counts: × cos 72°." · 14 000 → `pitch-for-theta` → "Use θ = 72°, the angle between the force and the motion." |
| `wk-drop` | work | Application | quantity | How much height does the skier lose over those 20 m of the 18° floor? | 6.18 m (6.180) | 1. The 20 m is the slope's long side. 2. The height is opposite the 18°. 3. 20 sin 18°. | 20 sin 18° ≈ 6.18 m. Check: 735 × 6.18 ≈ 4540 J, the same work as Fd cos 72°. | 19.0 → `sin-cos-swap` → "Opposite the angle: sin." · 6.50 → `tan-for-sin` → "The 20 m is along the slope, not level: sin, not tan." |
| `wk-fric-force` | work | Application | quantity | Snow friction is μ × the snow's push. On the 18° floor the snow pushes with mg cos 18°. With μ = 0.05 (inside the 0.023–0.139 measured for freestyle skis, F15), how big is snow friction? | 35.0 N (34.95) | 1. The push: 735 × cos 18°. 2. About 699 N. 3. × 0.05. | 0.05 × 735 × cos 18° ≈ 35.0 N. | 36.8 → `weight-not-normal` → "On a slope the snow carries only mg cos 18°." · 3.57 → `forgot-g` · 11.4 → `sin-cos-swap` → "Into the floor is next to the 18°: cos." |
| `wk-normal` | sign-of-work | Foundation | choice | As the skier slides 20 m down the floor, the snow's push (about 699 N, square to the floor) does how much work? Options: zero: it's perpendicular to the motion; positive: it holds the skier up; negative: it pushes against the skis; it depends on the speed. | zero: it's perpendicular to the motion | 1. The angle between the push and the motion? 2. 90°. 3. cos 90° = 0. | W = 699 × 20 × cos 90° = 0. | positive / negative / depends → `big-force-does-work` → "A big force at 90° does no work." |
| `wk-fric` | sign-of-work | Application | quantity | Snow friction (35.0 N) points back up the floor. Its work over the 20 m, with its sign? | −700 J (−699) | 1. Friction points against the motion. 2. θ = 180°, cos = −1. 3. 35.0 × 20 × (−1). | −700 J. | +700 → `sign-dropped` → "It points against the motion: negative." · −735 → `weight-not-normal` |
| `wk-sign` | sign-of-work | Foundation | choice | After the session the skier hikes back up the pipe. Gravity's work on them is… Options: negative: gravity points down and the skier moves up; positive: gravity pulls on the skier the whole way; zero: the hike is slow and steady; it depends on the path up. | negative … | 1. Which way does gravity point? 2. Which way does the skier go? 3. θ > 90°. | Negative: −mgh for the height gained. | positive → `sign-dropped` · zero → `big-force-does-work` · path → `path-not-height` → "Gravity's work depends only on the height." |
| `we-dropin` | work-energy | Application | quantity | The skier drops in from rest at the coping. Gravity does +4924.5 J; the model's snow friction over the 10.5 m curved wall does −386 J (0.05 × 735 N × 10.5 m, A5). Speed reaching the flat? | 11.0 m/s (11.001) | 1. W_net = ΔKE, starting from 0. 2. KE = 4924.5 − 386. 3. v = √(2 KE ÷ m). | √(2 × 4538.5 ÷ 75) ≈ 11.0 m/s. | 121 → `no-sqrt` → "That's v². Take the square root." · 60.5 → `linear-in-v` → "Work changes the energy; then find v from KE." · 11.9 → `loss-added` → "Friction takes energy: subtract it." |
| `we-net` | work-energy | Challenge | quantity | Over those 20 m of floor: gravity +4540 J, snow friction −700 J, the snow's push 0 J. Net work? | +3840 J | 1. Add every force's work with its sign. 2. 4540 − 700 + 0. 3. J. | +3840 J. | 4540 → `one-force` → "Add every force's work." · 5240 → `loss-added` → "Friction's work is negative." |
| `we-force` | work-energy | Application | quantity | Past the end of the pipe, on the level finish area, the skier glides from 11.0 m/s down to 9.0 m/s over 40 m. Average backward force (snow friction and air together)? | 37.5 N | 1. ΔKE = ½ × 75 × (9.0² − 11.0²). 2. That's −1500 J. 3. F = 1500 ÷ 40. | 37.5 N. | 1500 → `work-for-force` → "That's the work in J. Divide by the distance." · 1.88 → `no-square` → "Square the speeds before subtracting." |
| `wk-write` | sign-of-work | Application | written | Marlo asks: "Gravity does positive work on the drop-in and negative work on the hike back up. Snow friction does negative work everywhere. And the snow's push, which holds the skier up, does none at all. Why?" Explain with the angle between each force and the motion. Then reflect: where else in skiing does a big force do no work? | — (rubric: the sign comes from θ; gravity is along the motion going down, against it going up; friction always points back; the push is at 90°) | 1. Draw each force and the motion. 2. Under, over or at 90°? 3. cos θ. | A model answer is shown after submitting. | — |
| `kc-wk-1` | work | Foundation | quantity | A crew member drags a sled with a 300 N pull at 60° to the motion, for 4.0 m. Work? | 600 J | 1. Fd cos θ. 2. cos 60° = 0.5. 3. 300 × 4.0 × 0.5. | 600 J. | 1200 → `no-cos` · 1040 → `sin-cos-swap` |
| `kc-wk-2` | sign-of-work | Foundation | choice | Which force does zero work on a skier gliding across level snow? Options: the snow's normal force; snow friction; air drag; a crew member's push from behind. | the snow's normal force | 1. Which is at 90° to the motion? 2. … 3. … | The normal force is square to the motion. | others → `big-force-does-work` |
| `kc-wk-3` | work-energy | Application | quantity | A 75 kg skier at 8.0 m/s has −600 J of net work done on them. New speed? | 6.93 m/s (6.928) | 1. KE = 2400 J. 2. 2400 − 600. 3. √(2 × 1800 ÷ 75). | ≈ 6.93 m/s. | 48 → `no-sqrt` · 4.90 → `no-half` → "v = √(2 KE ÷ m): keep the 2." |

### Lesson 2: Energy in the Pipe

| ID | Skill | Level | Type | Prompt | Answer | Hints (1 → 3) | Solution | Traps (value → code → feedback) |
|---|---|---|---|---|---|---|---|---|
| `en-ke` | kinetic-energy | Foundation | quantity | The test skier (75 kg) crosses the flat at 12.0 m/s. Kinetic energy? | 5400 J | 1. ½mv². 2. 12.0² = 144. 3. ½ × 75 × 144. | 5400 J. | 900 → `momentum-for-energy` → "That's mv. KE is ½mv²." · 10 800 → `no-half` |
| `en-ke-x` | kinetic-energy | Application | number | At 12.0 m/s instead of 6.0 m/s, how many times the kinetic energy? | 4 | 1. v is squared. 2. 2² = 4. 3. Check: 5400 ÷ 1350. | 4 times. | 2 → `linear-ke` → "Speed is squared in KE." |
| `en-air` | potential-energy | Application | quantity | The mean airtime measured for eight elite snowboarders was 1.24 s (F11; snowboard data). Flying straight up from the coping and back, how high above the coping does the center of mass rise? | 1.88 m (1.884) | 1. Up takes half the airtime: 0.62 s. 2. h = ½ g (t/2)² = g t²/8. 3. 9.8 × 1.24² ÷ 8. | 9.8 × 1.5376 ÷ 8 ≈ 1.88 m. | 7.53 → `full-flight` → "Up takes only half the airtime: use t/2." · 6.08 → `speed-for-height` → "That's the launch speed, g t/2, in m/s." |
| `en-air-max` | potential-energy | Application | quantity | The longest airtime in that study was 1.91 s (F11). Height above the coping? | 4.47 m (4.469) | 1. Same method. 2. g t²/8. 3. 9.8 × 1.91² ÷ 8. | ≈ 4.47 m: about 2.4 times the mean hit's height for about 1.5 times the airtime. | 17.9 → `full-flight` · 1.88 → `mean-for-max` → "Use the longest airtime, 1.91 s." |
| `en-gpe` | potential-energy | Foundation | quantity | Zero at the flat. The skier's GPE at the coping, 6.7 m up? | 4920 J (4924.5) | 1. mgh. 2. 75 × 9.8 × 6.7. 3. J. | ≈ 4920 J. | 503 → `forgot-g` · 2460 → `half-mgh` → "GPE has no ½." |
| `en-zero-peak` | potential-energy | Application | quantity | Now put the zero at the deck, level with the coping. GPE at the peak of the 1.24 s hit, 1.88 m above the coping? | 1380 J (1381.8) | 1. How high above the new zero? 2. 1.88 m. 3. 75 × 9.8 × 1.88. | ≈ 1380 J. | 6310 → `old-zero` → "Measure from the new zero, the deck." · 141 → `forgot-g` |
| `en-zero-flat` | potential-energy | Challenge | quantity | With the zero still at the deck: the skier's GPE down on the flat? | −4920 J (−4924.5) | 1. The flat is 6.7 m below the zero. 2. h = −6.7 m. 3. 75 × 9.8 × (−6.7). | ≈ −4920 J. | +4920 → `sign-dropped` → "Below the zero, GPE is negative." |
| `en-zero-d` | potential-energy | Challenge | quantity | With the zero at the deck: the change in GPE from the flat to that peak? | +6310 J (6306) | 1. Change = after − before. 2. 1381.8 − (−4924.5). 3. Subtracting a negative adds. | ≈ +6310 J, the same as 75 × 9.8 × (6.7 + 1.88) with the zero at the flat. | 1380 → `level-not-change` → "That's the peak's GPE. Subtract the flat's." · −3540 → `added-levels` → "After − before: subtracting −4924.5 adds it." |
| `en-zero-c` | potential-energy | Foundation | choice | So does the choice of zero change how much GPE the skier gains from the flat to the peak? Options: the change is the same, about 6310 J, wherever zero is; the change depends on where zero is; the change is 1380 J with the zero at the deck; the change is 0 J if the zero is at the peak. | the change is the same … | 1. Compare both ways. 2. … 3. … | Only changes matter. | depends → `old-zero` · 1380 J / 0 J → `level-not-change` |
| `en-spring` | elastic-energy | Application | quantity | The crew's gear sled has a springy bumper (fictional, 40 000 N/m; not a setting). Squeezed 3.0 cm, how much energy does it store? | 18 J | 1. ½kx². 2. x in metres: 0.030. 3. ½ × 40 000 × 0.030². | 18 J. | 180 000 → `cm-not-m` → "Use metres: 3.0 cm = 0.030 m." · 36 → `no-half` · 600 → `no-square` |
| `en-spring-x` | elastic-energy | Application | number | Squeezed 6.0 cm instead, how many times the energy? | 4 | 1. x is squared. 2. 2² = 4. 3. 72 J ÷ 18 J. | 4 times. | 2 → `linear-spring` → "x is squared: 4 times." |
| `en-spring-k` | elastic-energy | Challenge | quantity | Another (fictional) bumper pushes back with 1500 N when squeezed 5.0 cm. Its stiffness k, in N/m? | 30 000 N/m | 1. F = kx. 2. k = F ÷ x. 3. 1500 ÷ 0.050. | 30 000 N/m. | 300 → `cm-not-m` → "That's N per cm. In N/m, divide by 0.050 m." · 75 → `multiplied` → "k = F ÷ x." |
| `en-spring-stop` | elastic-energy | Challenge | quantity | The 25 kg sled slides at 2.4 m/s into a post, and the 40 000 N/m bumper takes all of its kinetic energy (no friction). How far does the bumper squeeze? | 6.0 cm (0.060 m) | 1. KE = ½ × 25 × 2.4² = 72 J. 2. ½kx² = 72. 3. x = √(2 × 72 ÷ 40 000). | 0.060 m = 6.0 cm. | 0.0036 m → `no-sqrt` → "That's x². Take the square root." · 8.5 cm → `no-half` → "Keep the ½ in both KE and ½kx²." |
| `en-write` | potential-energy | Application | written | Marlo asks: "A visitor says the drop-in gives skiers all the energy they need. The 1.24 s hit flies 8.58 m above the flat, and the drop-in is 6.7 m. Using GPE and a zero level, explain what the drop-in can and can't give." Then reflect: where on a ski run have you felt height turn into speed? | — (rubric: the drop-in can give at most mgh = 4920 J from the coping to the flat; the peak is 6310 J above the flat; the difference must come from somewhere else; only changes in height matter) | 1. Where is the zero? 2. Compare 6.7 m and 8.58 m. 3. … | A model answer is shown after submitting. | — |
| `kc-en-1` | kinetic-energy | Foundation | quantity | A 60 kg skier at 10 m/s. KE? | 3000 J | 1. ½mv². 2. 100. 3. ½ × 60 × 100. | 3000 J. | 600 → `momentum-for-energy` · 6000 → `no-half` |
| `kc-en-2` | potential-energy | Foundation | quantity | An 80 kg skier 2.5 m above the zero. GPE? | 1960 J | 1. mgh. 2. 80 × 9.8 × 2.5. 3. J. | 1960 J. | 200 → `forgot-g` · 980 → `half-mgh` |
| `kc-en-3` | elastic-energy | Foundation | quantity | k = 50 000 N/m, squeezed 4.0 cm. Energy? | 40 J | 1. ½kx². 2. 0.040 m. 3. ½ × 50 000 × 0.0016. | 40 J. | 80 → `no-half` · 1000 → `no-square` |

### Lesson 3: Hit by Hit

| ID | Skill | Level | Type | Prompt | Answer | Hints (1 → 3) | Solution | Traps (value → code → feedback) |
|---|---|---|---|---|---|---|---|---|
| `co-free` | conservation | Foundation | quantity | With no friction at all, the skier drops in from rest at the coping, 6.7 m above the flat. Speed at the flat? | 11.5 m/s (11.459) | 1. mgh becomes ½mv². 2. v = √(2gh). 3. √(2 × 9.8 × 6.7). | ≈ 11.5 m/s. | 131 → `no-sqrt` · 8.10 → `no-half` → "v = √(2gh): keep the 2." |
| `co-bars-dropin` | bar-charts | Application | quantity | The drop-in as a bar chart (zero at the flat): before, GPE 4924.5 J and KE 0; work out, snow friction 386 J; after, GPE 0. KE after? | 4540 J (4538.5) | 1. Before − out = after. 2. 4924.5 − 386. 3. All of what's left is KE. | 4538.5 J ≈ 4540 J. | 5310 → `loss-added` · 4920 → `ignored-loss` → "Friction took 386 J out." |
| `co-need` | conservation | Application | quantity | The classroom hit has 1.2 s of airtime: 1.76 m above the coping. With no losses up the wall, how much energy (zero at the flat) must the skier have on the flat? | 6220 J (6218) | 1. At the peak it's all GPE. 2. The peak is 6.7 + 1.76 m above the flat. 3. 735 × 8.46. | ≈ 6220 J. | 1290 → `coping-only` → "Count the wall too: the peak is 8.46 m above the flat." · 4920 → `wall-only` → "Add the 1.76 m above the coping." |
| `co-need-v` | conservation | Application | quantity | So how fast must the skier cross the flat (75 kg, 6220 J)? | 12.9 m/s (12.88) | 1. KE = 6220 J. 2. v = √(2 KE ÷ m). 3. √(2 × 6220 ÷ 75). | ≈ 12.9 m/s. | 17.3 → `added-speeds` → "Energies add, speeds don't: 11.5 + 5.88 is too much." · 5.88 → `launch-only` → "That's the speed leaving the coping." |
| `co-fric-hit` | energy-losses | Foundation | quantity | Snow friction is 35.0 N, and one hit covers about 25 m of snow (A5). Energy turned into heat? | 875 J (874) | 1. Work = force × distance. 2. 35.0 × 25. 3. J. | 875 J. | 35 → `force-not-work` → "That's the force. × 25 m." · 919 → `weight-not-normal` |
| `co-where` | energy-losses | Foundation | choice | Where did that 875 J go? Options: into heat (and a little sound) in the snow and the skis; it's destroyed; into gravitational energy further down the pipe; into the skier's legs, stored for the next hit. | into heat … | 1. Energy isn't destroyed. 2. What does friction do? 3. … | It leaves the mechanical bars as heat. | destroyed → `energy-destroyed` → "Energy changes form; it's never destroyed." · GPE → `ignored-loss` · legs → `energy-from-nowhere` |
| `co-pitch` | bar-charts | Foundation | choice | In the ledger, what does the 18° pitch do each hit? Options: gravity does positive work as the skier moves down the pipe, about 4540 J a hit; nothing: the walls give back what they take; it takes energy, because the skier must climb the walls; it only makes the pipe drain. | gravity does positive work … | 1. Each hit, the skier is 6.18 m lower. 2. Gravity's work = mgh. 3. Lesson 1. | 735 × 6.18 ≈ 4540 J in, every hit. | walls → `gravity-not-counted` → "The walls give back what they take, but the floor drops 6.18 m a hit." · others → `gravity-not-counted` |
| `pu-net` | pumping | Application | quantity | Crossing the flat, the skier crouches 0.40 m while the snow pushes back with 700 N; up the curve they extend 0.40 m while it pushes with 1600 N (fictional classroom numbers). Net work by the legs per hit? | 360 J | 1. Up the curve: +1600 × 0.40. 2. On the flat: −700 × 0.40. 3. Add. | 640 − 280 = 360 J. | 920 → `added-strokes` → "Crouching against the push is negative work." · 640 → `extend-only` → "Subtract the crouch's −280 J." |
| `pu-when` | pumping | Foundation | choice | In this model, which timing makes the legs' net work positive? Options: extend the legs in the curve, where the snow pushes hardest, and crouch on the flat, where it pushes less; extend on the flat and crouch in the curve; push the same everywhere: the total push is what counts; extend only in the air, where nothing pushes back. | extend in the curve … | 1. Extending against a push = positive work. 2. Crouching against a push = negative. 3. Big push out, small push in. | (F_curve − F_flat) × extension > 0 only if the curve's push is bigger. | flat/curve swapped → `extend-only` → "Then the legs would do net negative work." · same → `added-strokes` → "Equal pushes cancel." · air → `energy-from-nowhere` → "In the air nothing pushes back, so extending there does no work on the skier." |
| `co-missing` | energy-losses | Challenge | quantity | The next hit is also 1.2 s, so the KE at the next flat is 6220 J again. In: gravity along the pitch +4540 J, the legs +360 J. Out: snow friction −875 J and the rest (the landing, air drag, the extra friction where the curves push harder). How big is the rest? | 4030 J (4025) | 1. Before + in − out = after. 2. Before = after, so in = out. 3. 4540 + 360 − 875. | 4025 J ≈ 4030 J. | 3670 → `pump-ignored` → "Include the legs' 360 J." · 5780 → `loss-added` → "Friction is out, not in." · 10 200 → `before-not-change` → "Before and after are both 6220 J: they cancel." |
| `pu-coast` | pumping | Challenge | quantity | If the skier didn't pump on that hit and every loss stayed the same, the next flat would have 6220 − 360 = 5860 J. Next airtime? | 1.02 s (1.019) | 1. Height above the flat: 5860 ÷ 735. 2. Above the coping: − 6.7 = 1.27 m. 3. t = √(8h ÷ g). | 7.97 − 6.7 = 1.27 m; √(8 × 1.27 ÷ 9.8) ≈ 1.02 s. | 1.2 → `pump-ignored` → "Without the 360 J the hit is lower." · 2.55 → `wall-included` → "Measure the height above the coping, not the flat." |
| `pu-share` | pumping | Application | choice | The legs add only 360 J, about 7% of the energy in. Why do they make such a difference to the height? Options: the height above the coping is only the top 1300 J of the 6220 J, so a few hundred joules changes it a lot; the legs' energy goes only into height, never into speed; pumping makes the skier lighter in the air; it doesn't: 360 J changes the height by less than 1 cm. | the height above the coping … | 1. How much of 6220 J is above the coping? 2. 735 × 1.76. 3. Compare with 360. | 1.76 m becomes 1.27 m without them: a 0.49 m drop. | others → `energy-from-nowhere` · "less than 1 cm" → `pump-ignored` → "It's about half a metre (`pu-coast`)." |
| `co-bars` | bar-charts | Application | quantity | Another hit's bar chart: before, KE at the flat 6220 J; in, the pitch +4540 J and the legs +600 J; out, snow friction −875 J and the rest −4025 J. KE at the next flat? | 6460 J | 1. Before + in − out. 2. 6220 + 4540 + 600 − 875 − 4025. 3. J. | 6460 J. | 5860 → `pump-ignored` · 16 300 → `loss-added` |
| `co-next-h` | conservation | Challenge | quantity | So how high above the coping does that next hit fly? | 2.09 m (2.089) | 1. Height above the flat: 6460 ÷ 735. 2. 8.79 m. 3. − 6.7. | 8.79 − 6.7 ≈ 2.09 m. | 8.79 → `wall-included` → "Subtract the 6.7 m wall." |
| `pu-write` | pumping | Application | written | Marlo asks: "A visitor says the skier makes energy out of nothing by pumping. Where does a hit's energy really come from, and where does it all go?" Explain with the ledger. Then reflect: what does this model leave out that the research models (F13, skateboard; F7, snowboard) include? | — (rubric: in: gravity along the pitch (most), the legs' work from the body's chemical energy; out: friction to heat, the landing, air drag; same height means in = out; the model counts only work, not body motion or timing) | 1. What's in the "in" column? 2. Whose energy is the legs'? 3. … | A model answer is shown after submitting. | — |
| `kc-co-1` | conservation | Foundation | quantity | A skier leaves the coping straight up at 7.0 m/s. Height above the coping (no air drag)? | 2.5 m | 1. ½mv² = mgh. 2. h = v² ÷ 2g. 3. 49 ÷ 19.6. | 2.5 m. | 5 → `no-two` → "Divide by 2g." · 0.357 → `no-square` |
| `kc-co-2` | energy-losses | Foundation | quantity | Snow friction of 30 N over 40 m. Energy turned into heat? | 1200 J | 1. F × d. 2. 30 × 40. 3. J. | 1200 J. | 30 → `force-not-work` · 0.75 → `divided` |
| `kc-co-3` | pumping | Foundation | choice | Where does the energy the legs add come from? Options: the skier's body: chemical energy from food; the snow, which stores it; the air in the pipe; nowhere: the motion creates it. | the skier's body … | 1. Whose muscles? 2. … 3. … | The body's chemical energy, turned into motion by the legs. | others → `energy-from-nowhere` |

### Lesson 4: The Hike and the Skin Track

| ID | Skill | Level | Type | Prompt | Answer | Hints (1 → 3) | Solution | Traps (value → code → feedback) |
|---|---|---|---|---|---|---|---|---|
| `cl-height` | climbing-power | Foundation | quantity | The pipe's ridable wall is 150 m long on its 18° pitch (F1). How much height does one hike back to the top gain? | 46.4 m (46.35) | 1. The 150 m is along the slope. 2. Height is opposite the 18°. 3. 150 sin 18°. | ≈ 46.4 m (46.35). | 143 → `sin-cos-swap` · 150 → `path-not-height` → "The height is 150 sin 18°." |
| `cl-work` | climbing-power | Foundation | quantity | Work against gravity for one hike: the 75 kg skier (with skis and boots) up 46.35 m? | 34 100 J (34 069) | 1. W = mgh. 2. 75 × 9.8 × 46.35. 3. J. | ≈ 34 100 J. | 3480 → `forgot-g` · 31 800 → `forgot-gear` → "The skis and boots climb too: 75 kg." |
| `cl-power` | climbing-power | Application | quantity | The hike takes 8.0 minutes. Average climbing power? | 71.0 W (70.98) | 1. P = W ÷ t. 2. t = 480 s. 3. 34 069 ÷ 480. | ≈ 71.0 W. | 4260 → `minutes-not-seconds` → "Convert minutes to seconds." · 0.0141 → `inverted-rate` |
| `pw-wkg` | power-to-weight | Foundation | quantity | 71.0 W from a skier whose body is 70 kg. Power-to-weight? | 1.01 W/kg (1.014) | 1. P ÷ body mass. 2. 71.0 ÷ 70. 3. W/kg. | ≈ 1.01 W/kg. | 0.947 → `total-mass` → "In this lab, W/kg divides by the body's mass." · 0.986 → `inverted-rate` |
| `cl-day` | climbing-power | Application | quantity | A training day may have 10 to 20 hikes (F9). The work against gravity of 15 hikes, in kJ? | 511 kJ (511.0) | 1. 15 × one hike. 2. 15 × 34 069 J. 3. ÷ 1000. | ≈ 511 kJ. | 511 000 kJ → `j-not-kj` → "That's in joules; ÷ 1000 for kJ." · 34.1 → `one-hike` → "Fifteen hikes." |
| `pw-avg` | power | Foundation | quantity | The legs add 360 J a hit, and a hit takes about 3.6 s (a 25 s run with 7 hits, inside F5's 20–30 s and 6–8 hits; snowboard data). Average pumping power? | 100 W | 1. P = W ÷ t. 2. 360 ÷ 3.6. 3. W. | 100 W. | 1300 → `multiplied` · 0.01 → `inverted-rate` |
| `pw-fv` | power | Application | quantity | Crossing the floor at 12.0 m/s, snow friction (35.0 N) takes energy at what rate? | 420 W | 1. P = F × v. 2. 35.0 × 12.0. 3. W. | 420 W. | 2.92 → `divided` · 8820 → `weight-not-friction` → "Friction is 35.0 N, not the weight." |
| `sk-rate` | climbing-power | Application | quantity | In a published simulated ski-mountaineering race, the elite group climbed 532 m in 27 min 15 s on average (F18). Average climbing rate, in m/s? | 0.325 m/s (0.3254) | 1. Rate = height ÷ time. 2. 27 min 15 s = 1635 s. 3. 532 ÷ 1635. | ≈ 0.325 m/s (about 1170 m an hour). | 19.5 → `minutes-not-seconds` · 3.07 → `inverted-rate` |
| `sk-power` | climbing-power | Challenge | quantity | If the crew's 75 kg test skier (with gear) climbed at 0.325 m/s, what power would gravity alone need? | 239 W (238.9) | 1. P = m g v_up. 2. 75 × 9.8 × 0.325. 3. W. | ≈ 239 W. | 24.4 → `forgot-g` · 223 → `forgot-gear` |
| `sk-wkg` | power-to-weight | Application | quantity | That's 239 W for a 70 kg body. Power-to-weight? | 3.41 W/kg (3.414) | 1. P ÷ body mass. 2. 239 ÷ 70. 3. W/kg. | ≈ 3.41 W/kg, above the 3.1 W/kg one athlete averaged while climbing in a much longer race (F19). | 3.19 → `total-mass` |
| `pw-compare` | power-to-weight | Application | choice | Skier A (60 kg body, 200 W) and Skier B (80 kg body, 240 W) each carry 5 kg of gear up the same skin track. Why does A climb faster? Options: Skier A: more watts per kilogram, so more power for each kilogram to lift; Skier B: more watts always climbs faster; they climb at the same rate; it can't be told without the climb's length. | Skier A: more watts per kilogram … | 1. Rate = P ÷ (m_total g). 2. A: 200 ÷ (65 × 9.8). 3. B: 240 ÷ (85 × 9.8). | A climbs at 0.314 m/s, B at 0.288 m/s; A has 3.33 W/kg, B 3.00. | B → `watts-not-wkg` → "More watts, but more mass to lift." · same / can't tell → `watts-not-wkg` |
| `ef-calc` | efficiency | Foundation | number (%) | Researchers measure efficiency on skis from mechanical power and the body's energy use (F19). A skier's body uses 1500 W while delivering 240 W of climbing power. Efficiency? | 16 % | 1. Out ÷ in × 100. 2. 240 ÷ 1500. 3. × 100. | 16%, inside the 12–17% measured on skis (F19). | 625 → `inverted-rate` · 0.16 → `decimal-not-percent` → "× 100 for a percent." |
| `ef-heat` | efficiency | Application | quantity | Power turned into heat in that skier's body? | 1260 W | 1. In − useful out. 2. 1500 − 240. 3. W. | 1260 W, as body heat. | 240 → `output-not-heat` · 1500 → `input-not-heat` |
| `ef-food` | efficiency | Application | quantity | One hike is 34 069 J of work. At the textbook's 20% (F16), how much food energy does the body use, in kJ? | 170 kJ (170.3) | 1. In = out ÷ efficiency. 2. 34 069 ÷ 0.20. 3. ÷ 1000. | ≈ 170 kJ. | 6.81 → `multiplied-eff` → "Divide by the efficiency: the body uses more than it delivers." · 34.1 → `ignored-eff` |
| `ef-food-sk` | efficiency | Challenge | quantity | The 532 m skin-track climb is 75 × 9.8 × 532 = 391 020 J of work for the test skier. At 15% (inside the 12–17% measured on skis, F19), how much energy does the body use, in MJ? | 2.61 MJ (2.607) | 1. In = out ÷ efficiency. 2. 391 020 ÷ 0.15. 3. ÷ 1 000 000. | ≈ 2.61 MJ, more than the 1.96 MJ the textbook's 20% would give. | 1.96 → `textbook-eff` → "Use the 15% given, not 20%." · 0.0587 → `multiplied-eff` · 0.391 → `ignored-eff` |
| `pw-write` | power-to-weight | Application | written | Marlo asks: "Why do ski mountaineers talk about watts per kilogram rather than watts? And the textbook says 20%, but the race study measured 12–17%: what does that change about the food a climb takes?" Then reflect: why might a climb on skins cost more than our model's mgh? | — (rubric: rate = P ÷ (m_total g); higher W/kg climbs faster; lower efficiency means more energy in for the same work; the model leaves out friction on the skins, the gear's motion, the body's other costs) | 1. What does climbing cost per kg? 2. In = out ÷ efficiency. 3. … | A model answer is shown after submitting. | — |
| `kc-pw-1` | power | Foundation | quantity | 2400 J in 30 s. Power? | 80 W | 1. W ÷ t. 2. 2400 ÷ 30. 3. W. | 80 W. | 72 000 → `multiplied` |
| `kc-pw-2` | climbing-power | Foundation | quantity | 60 kg climbing at 0.40 m/s up. Power? | 235 W (235.2) | 1. m g v_up. 2. 60 × 9.8 × 0.40. 3. W. | 235.2 W. | 24 → `forgot-g` |
| `kc-pw-3` | efficiency | Foundation | number (%) | 120 J out for 800 J in. Efficiency? | 15 % | 1. Out ÷ in. 2. 0.15. 3. × 100. | 15%. | 667 → `inverted-rate` · 0.15 → `decimal-not-percent` |

### Final certification (16 items; four rounds, A to D, the same items with new numbers)

| ID | Lesson | Skill | Level | Prompt (round numbers in braces) | Answer | Traps |
|---|---|---|---|---|---|---|
| `f-wk-work` | 1 | `work` | Foundation | A crew member pulls the gear sled with {F} N at {θ}° to the motion for {d} m. Work? | {Fd cos θ} J | Fd → `no-cos` · Fd sin θ → `sin-cos-swap` |
| `f-wk-sign` | 1 | `sign-of-work` | Foundation | (choice) The work done by {force, situation} is… Options: positive; negative; zero. | {see rounds} | the other two → `sign-dropped` / `big-force-does-work` |
| `f-wk-we` | 1 | `work-energy` | Application | A 75 kg skier at {v} m/s has {W} J of net work done on them. New speed? | {√(v² + 2W/m)} m/s | v + W/m → `linear-in-v` · v² + 2W/m → `no-sqrt` |
| `f-en-ke` | 2 | `kinetic-energy` | Foundation | A {m} kg skier at {v} m/s. KE? | {½mv²} J | mv → `momentum-for-energy` · mv² → `no-half` |
| `f-en-gpe` | 2 | `potential-energy` | Foundation | A {m} kg skier {h} m up the wall, zero at the flat. GPE? | {mgh} J | mh → `forgot-g` · mgh/2 → `half-mgh` |
| `f-en-spring` | 2 | `elastic-energy` | Application | A bumper with k = {k} N/m squeezed {x} m. Energy? | {½kx²} J | kx² → `no-half` · ½kx → `no-square` |
| `f-co-bars` | 3 | `bar-charts` | Application | Bar chart: KE at the flat before {E} J; work in {in} J; work out {out} J; GPE the same before and after. KE after? | {E + in − out} J | E − out → `pump-ignored` · E + in + out → `loss-added` |
| `f-co-cons` | 3 | `conservation` | Application | A skier leaves the coping straight up at {v} m/s. Height above the coping (no air drag)? | {v²/2g} m | v²/g → `no-two` · v/2g → `no-square` |
| `f-co-loss` | 3 | `energy-losses` | Application | μ = 0.05; a {m} kg skier glides {d} m on level snow. Energy turned into heat? | {0.05 m g d} J | 0.05mg → `force-not-work` · 0.05md → `forgot-g` |
| `f-co-pump` | 3 | `pumping` | Application | The snow pushes {a} N in the curve and {b} N on the flat; the legs extend and crouch {s} m. Net leg work per hit? | {(a − b)s} J | (a + b)s → `added-strokes` · as → `extend-only` |
| `f-pw-p` | 4 | `power` | Foundation | {W} J in {t} s. Power? | {W/t} W | Wt → `multiplied` |
| `f-pw-fv` | 4 | `power` | Application | A steady {F} N force at {v} m/s. Power? | {Fv} W | F/v → `divided` |
| `f-cl-power` | 4 | `climbing-power` | Application | A {m} kg skier with gear climbs {h} m in {t} s. Power? | {mgh/t} W | mh/t → `forgot-g` · mght → `multiplied` |
| `f-pw-wkg` | 4 | `power-to-weight` | Foundation | {P} W from a skier with a {m} kg body. Power-to-weight? | {P/m} W/kg | m/P → `inverted-rate` |
| `f-pw-eff` | 4 | `efficiency` | Foundation | {out} W out for {in} W in. Efficiency, in %? | {out/in × 100} | in/out → `inverted-rate` · out/in → `decimal-not-percent` |
| `f-pw-food` | 4 | `efficiency` | Application | {W} kJ of work at {e}% efficiency. Energy the body uses, in kJ? | {W/e} kJ | W × e → `multiplied-eff` · W → `ignored-eff` |

**Rounds** (A10 computes every value; "an" before 8, 11 and 18 in every generated prompt):

| Item | A | B | C | D |
|---|---|---|---|---|
| `f-wk-work` | 50 N, 30°, 12 m → 520 (519.6) | 70, 25°, 10 → 634 | 45, 40°, 20 → 689 | 60, 35°, 15 → 737 |
| `f-wk-sign` | gravity, on the hike back up the pipe → negative | the snow's normal force, on the pipe's floor → zero | gravity, on the drop-in → positive | snow friction, on the drop-in → negative |
| `f-wk-we` | 6 m/s, +600 J → 7.21 | 8, −750 → 6.63 | 5, +600 → 6.40 | 10, −1200 → 8.25 |
| `f-en-ke` | 65 kg, 9 m/s → 2630 (2632.5) | 80, 7.5 → 2250 | 55, 11 → 3330 (3327.5) | 90, 6 → 1620 |
| `f-en-gpe` | 70 kg, 4.0 m → 2740 (2744) | 80, 3.0 → 2350 (2352) | 60, 5.5 → 3230 (3234) | 85, 2.5 → 2080 (2082.5) |
| `f-en-spring` | 30 000 N/m, 0.05 m → 37.5 | 50 000, 0.03 → 22.5 | 20 000, 0.08 → 64 | 60 000, 0.04 → 48 |
| `f-co-bars` | 5000, +4500, −4200 → 5300 | 6000, +4600, −4900 → 5700 | 5500, +4800, −4500 → 5800 | 7000, +4400, −4600 → 6800 |
| `f-co-cons` | 6.0 m/s → 1.84 | 5.0 → 1.28 | 7.5 → 2.87 | 6.5 → 2.16 |
| `f-co-loss` | 75 kg, 30 m → 1100 (1102.5) | 70, 40 → 1370 (1372) | 80, 25 → 980 | 65, 50 → 1590 (1592.5) |
| `f-co-pump` | 1500, 700, 0.40 → 320 | 1800, 800, 0.35 → 350 | 1400, 650, 0.40 → 300 | 1700, 750, 0.30 → 285 |
| `f-pw-p` | 2700 J, 30 s → 90 | 4200, 35 → 120 | 3300, 30 → 110 | 5600, 40 → 140 |
| `f-pw-fv` | 30 N, 11 m/s → 330 | 40, 9 → 360 | 25, 13 → 325 | 35, 10 → 350 |
| `f-cl-power` | 75 kg, 40 m, 400 s → 73.5 | 70, 46, 360 → 87.7 | 80, 30, 300 → 78.4 | 65, 50, 250 → 127 (127.4) |
| `f-pw-wkg` | 210 W, 60 kg → 3.5 | 240, 75 → 3.2 | 180, 72 → 2.5 | 260, 65 → 4 |
| `f-pw-eff` | 180 W, 1500 W → 12 | 245, 1750 → 14 | 255, 1500 → 17 | 234, 1800 → 13 |
| `f-pw-food` | 30 kJ, 20% → 150 | 45, 15% → 300 | 24, 12% → 200 | 39, 15% → 260 |

`wk-write`, `en-write`, `pu-write` and `pw-write` are the unit's written answers, kept for the Drop-in Board.

## A8. Misconceptions

| Code | Misconception | Where it shows up | Feedback that fixes it |
|---|---|---|---|
| `no-cos` | Leaves out cos θ | L1, final | "Only the part of the force along the motion counts." |
| `pitch-for-theta` | Uses the slope's angle (18°) as θ | L1 | "θ is between the force and the motion: 72° here." |
| `angle-past-90` | Gives an angle over 90° for a force with the motion | L1 | "Going downhill, gravity is partly along the motion: under 90°." |
| `sin-cos-swap` | Uses sin for cos (or the other way) | L1, L4, final | "Next to the angle: cos. Opposite: sin." |
| `tan-for-sin` | Uses tan where the slope length is given | L1 | "The 20 m is along the slope: sin." |
| `forgot-g` | Uses the mass where the weight (mg) is needed | L1–L4, final | "Weight is m × g, with g = 9.8 m/s²." |
| `weight-not-normal` | Uses the whole weight for the snow's push on a slope | L1, L3 | "On a slope the snow carries only mg cos θ." |
| `path-not-height` | Uses a path length for gravity's work or a climb's height | L1, L4 | "Gravity's work depends only on the height change." |
| `sign-dropped` | Drops the sign of work or of GPE below zero | L1, L2, final | "Against the motion (or below the zero) is negative." |
| `big-force-does-work` | Thinks a large perpendicular force does work | L1, final | "At 90°, cos θ = 0: no work, however big." |
| `linear-in-v` | Takes W ÷ m for a speed | L1, final | "Work changes KE; then find v from KE." |
| `no-sqrt` | Forgets a square root | L1–L3, final | "That's the square. Take the root." |
| `no-half` | Leaves out a ½ (or the 2 in √(2 KE ÷ m), √(2gh)) | L1–L3, final | "Keep the ½ (and the 2)." |
| `no-two` | Divides by g, not 2g | L3, final | "h = v² ÷ 2g." |
| `no-square` | Forgets to square (speeds, compressions) | L1–L3, final | "Square first." |
| `work-for-force` | Gives the work for a force | L1 | "Divide the work by the distance." |
| `one-force` | Counts one force in the net work | L1 | "Add every force's work, with signs." |
| `loss-added` | Adds a loss instead of subtracting it | L1, L3, final | "Friction and the rest take energy out." |
| `momentum-for-energy` | Computes mv for KE | L2, final | "KE is ½mv²." |
| `linear-ke` | Thinks KE doubles when speed doubles | L2 | "Speed is squared: 4 times." |
| `full-flight` | Uses the whole airtime for the way up | L2 | "Up takes half the airtime: h = g t²/8." |
| `speed-for-height` | Gives the launch speed for the height | L2 | "g t/2 is a speed; the height is g t²/8." |
| `mean-for-max` | Uses the mean airtime for the maximum | L2 | "Use the longest airtime." |
| `half-mgh` | Puts a ½ in mgh | L2, final | "GPE is mgh, no ½." |
| `old-zero` | Keeps the old zero level | L2 | "Measure from the new zero." |
| `level-not-change` | Gives a GPE level for a change | L2 | "Change = after − before." |
| `added-levels` | Adds GPE levels instead of subtracting | L2 | "Subtracting a negative adds." |
| `cm-not-m` | Uses centimetres with N/m (or gives N/cm for N/m) | L2 | "Compressions in metres, k in N/m." |
| `linear-spring` | Thinks spring energy doubles with x | L2 | "x is squared: 4 times." |
| `multiplied` | Multiplies where the rule divides | L2, L4, final | "k = F ÷ x; P = W ÷ t." |
| `ignored-loss` | Ignores a loss | L3 | "Take the loss off." |
| `coping-only` | Counts only the height above the coping | L3 | "The peak is 6.7 m + h above the flat." |
| `wall-only` | Counts only the wall | L3 | "Add the height above the coping." |
| `added-speeds` | Adds speeds | L3 | "Energies add; speeds don't." |
| `launch-only` | Gives the launch speed for the flat speed | L3 | "The skier also climbs 6.7 m of wall." |
| `wall-included` | Measures from the flat where the question asks from the coping | L3 | "Subtract the 6.7 m wall." |
| `force-not-work` | Gives the force for the energy lost | L3, final | "Work = force × distance." |
| `energy-destroyed` | Thinks lost energy is destroyed | L3 | "It changes form: heat and sound." |
| `gravity-not-counted` | Thinks the pitch adds nothing | L3 | "The floor drops 6.18 m a hit: +mgh." |
| `pump-ignored` | Leaves out the legs' work | L3, final | "Include the work the legs put in." |
| `before-not-change` | Uses the energy before where it cancels | L3 | "Before and after are equal: they cancel." |
| `added-strokes` | Adds the extension and the crouch | L3, final | "Crouching against a push is negative work." |
| `extend-only` | Counts only the extension | L3, final | "Subtract the crouch's work." |
| `energy-from-nowhere` | Thinks the energy comes from the snow, the air or nothing | L3 | "It comes from gravity and the skier's legs." |
| `divided` | Divides where the rule multiplies | L3, L4, final | "P = F × v; heat = F × d." |
| `inverted-rate` | Divides the wrong way round | L4, final | "Check which goes on top." |
| `minutes-not-seconds` | Uses minutes as seconds | L4 | "× 60 for seconds." |
| `j-not-kj` | Gives joules for kilojoules | L4 | "÷ 1000 for kJ." |
| `one-hike` | Gives one hike for many | L4 | "Multiply by the number of hikes." |
| `forgot-gear` | Leaves out the skis and boots | L4 | "The gear climbs too." |
| `weight-not-friction` | Uses the weight for the friction force | L4 | "Friction is 35.0 N here." |
| `total-mass` | Divides by body + gear for W/kg | L4 | "In this lab, W/kg uses the body's mass." |
| `watts-not-wkg` | Thinks more watts always climbs faster | L4 | "Watts per total kilogram decides the climb." |
| `decimal-not-percent` | Gives a decimal for a percent | L4, final | "× 100." |
| `output-not-heat` | Gives the useful output for the heat | L4 | "Heat = in − out." |
| `input-not-heat` | Gives the input for the heat | L4 | "Subtract the useful output." |
| `multiplied-eff` | Multiplies by the efficiency for the input | L4, final | "In = out ÷ efficiency." |
| `ignored-eff` | Ignores the efficiency | L4, final | "The body uses more than it delivers." |
| `textbook-eff` | Uses the textbook's 20% where a measured value is given | L4 | "Use the efficiency given." |
| `wrong-unit` | Types a unit of the wrong kind | every quantity item | "That's a unit of {kind}. This answer is {kind}." |
| `no-unit` | Types no unit (explained, not counted) | every quantity item | "Add the unit (for example J)." |

## A9. Assessment and mastery

- **Final certification:** 16 questions, as listed in A7: 3 from Lesson 1, 3 from Lesson 2, 4 from Lesson 3 and 6 from Lesson 4, covering all 14 skills.
  - Four rounds, A to D, with new numbers (and, for `f-wk-sign`, a new situation). A student who fails a round gets the next.
  - **Pass: 13 of 16** right on the first try, without the solution shown (81%).
  - Every value can be found by hand with a calculator. No final answer sits inside the window of a same-kind answer from its own lesson, and within each round no two same-kind answers share a window (A10).
- **Mastery:**
  - a lesson is complete when every guided, check and practice question in it is answered (badge)
  - the unit is complete when all four badges are earned and the final is passed (**Superpipe Energy Analyst**)
  - like every Mathlete lab, it shows practice, first tries, hints and slips, and makes no mastery claim
- **The artifact: Drop-in Board.** One printable Letter page in black, from saved work with no recalculation, laid out as the crew's board at the drop-in, "Where does the energy come from, and where does it go?":
  - **The pipe:** a cross-section and a side view of the superpipe with its FIS-sized numbers (F1), the test skier's 1.2 s hit drawn to scale, and disclaimers 1, 3 and 4
  - **The drop-in:** gravity's work and the pitch (`wk-dropin`, `wk-pitch`), friction's sign (`wk-fric`), the speed at the flat (`we-dropin`)
  - **The energies:** the height from an airtime (`en-air`), the zero-level result (`en-zero-d`), the bumper (`en-spring-stop`)
  - **The ledger:** what a hit needs (`co-need`, `co-need-v`), one hit's bars (`co-fric-hit`, `pu-net`, `co-missing`), and pumping's effect (`pu-coast`), with disclaimer 2
  - **The climbs:** the hike (`cl-work`, `cl-power`, `pw-wkg`, `ef-food`) and the skin track (`sk-power`, `sk-wkg`, `ef-food-sk`), with disclaimers 5 and 6
  - **The analyst's notes:** the student's four written answers
  - **Sources:** F1–F21 as cited

## A10. Answer keys (verified)

Every value in this spec was computed by the script in A10.1, run on 2026-12-17 from the repository root. The script:
- imports the kit's `kinematics.js` (`G`, `fallSpeed`, `peakHeight`, `airtime`), `quantity.js` (`windowOf`) and `energybars.js` (`ledger`)
- implements the planned kit addition (B2) as scratch functions, `heightFromAirtime(t) = g t²/8` and `launchFromAirtime(t) = g t/2`, and checks them against the kit's `peakHeight` and `airtime`
- builds the superpipe model and the hit ledger, and checks every comparative claim the prompts and options make
- computes every key in A7, every worked example, every practice sheet and every final round, and applies `quantity.js`'s window (±1%, at least 0.01)

```
export PATH=~/.nvm/versions/node/v20.20.2/bin:$PATH
node /private/tmp/claude-501/s/105793505876/scratchpad/skiphys/author/ski-physics-u4-work-energy-and-power/halfpipe-keys.mjs "$PWD"   # exit 0
Checks: 1164 passed, 0 failed.
```

**The script checks:**
- **The kit addition:** for airtimes 0.4, 1.0, 1.2, 1.24, 1.91 and 2.1 s, `heightFromAirtime(t)` equals `peakHeight(launchFromAirtime(t))`, and `airtime(launchFromAirtime(t))` returns t.
- **The model:** 75 kg and 735 N; 20 m = 6.7 + 6.6 + 6.7 inside F1's 19–21 m; 20 sin 18° = 6.18 m and mg × 6.18 = 735 × 20 × cos 72°; 7 hits fit in 150 m (F5's 6–8); μ inside F15's range; friction 34.95 N, 699 J per 20 m, 873.8 J per hit; the drop-in arc 10.52 m; the real push in the curve totals 3mgr, 1.91 times the model's weight × arc (so the model underestimates, as A5 says); the legs' 360 J; `energybars.ledger` balances the steady hit.
- **Every comparative claim:** the pitch adds more than ten times the legs' work, and the legs are about 7% of the in-column; without pumping the next hit is about 1.27 m (1.02 s), a 0.49 m drop, not under 1 cm; the top of the hit holds about 1300 J (360 J is 28% of it); the drop-in (4924.5 J, or 4538.6 J after friction) is less than the 6221 J a 1.2 s hit needs; F18's elite rate (1171 m/h) is below F19's 1228 m/h; at 15% the body uses more than at 20%; the bumper stops the sled from 2.4 m/s in 6.0 cm; Soft Landings' springy bump would squeeze this bumper 5.2 cm (no clash); in `pw-compare`, A climbs faster (0.314 vs 0.288 m/s) with more W/kg (3.33 vs 3.00) though B has more watts.
- **Every number answer:** its value, its window, that its three-figure rounding lands in the window, that every trap is outside it and distinct, that the key from the shown rounded numbers is in the exact key's window, and that **no answer equals a worked-example value of its own lesson** (the Soft Landings review's I1).
- **Every choice item:** exactly one right option, distinct options, and the physics behind the right one.
- **The practice spaces:** all six sheet counts (at least 10 each), every key finite and nonzero, every rounding in its window, and the main trap (no cos, no ½, full flight, no ½ in a spring, added speeds, forgot g) never inside the window (except p-wk at 0°, where cos 0° = 1 makes the no-cos trap the answer, by design).
- **Every final round:** 16 items covering all 14 skills; each value positive; each trap outside its window; no final answer in the window of a same-kind answer from its own lesson (compared in SI, so kJ and J are compared properly); no two same-kind answers in a round sharing a window; each round's `f-wk-sign` situation has the sign given.

**The brief's classroom numbers, recomputed** (brief §6): all agree.

| Brief | Recomputed |
|---|---|
| drop-in frictionless: 11.46 m/s, mgh ≈ 4925 J | 11.4595 m/s; 4924.5 J |
| quarter-circle drop-in, μ 0.05, N = mg: arc ≈ 10.5 m, friction ≈ 387 J, v ≈ 11.0 m/s | 10.5243 m; 386.77 J; 11.0 m/s (the spec uses the shown 10.5 m: 385.9 J ≈ 386 J) |
| 1.24 s: h ≈ 1.88 m, launch ≈ 6.08 m/s, flat ≈ 12.97 m/s | 1.8836 m; 6.076 m/s; 12.9707 m/s |
| 1.91 s / 2.1 s: 4.47 m / 5.40 m | 4.4689 m; 5.4023 m |
| 1.2 s: h ≈ 1.76 m, KE needed ≈ 6221 J | 1.764 m; 6221.04 J |
| pitch drop 20 m: 6.18 m, 4543 J | 6.1803 m; 4542.55 J |
| friction per hit (25 m): ≈ 874 J; hike 46.35 m, 34 069 J | 873.78 J; 46.3525 m, 34 069.12 J |
| hike in 8 min ≈ 71 W, ≈ 1.0 W/kg (70 kg) | 70.977 W; 1.014 W/kg |
| skin track: 0.325 m/s ≈ 1171 m/h; ≈ 3.19 W/kg (223 W for 70 kg) | 0.32538 m/s, 1171.38 m/h; 3.1887 W/kg, 223.21 W |
| 1228 m/h → ≈ 3.34 W/kg (body alone); food for 532 m at 20% (75 kg) ≈ 1.96 MJ | 3.3429 W/kg; 1.9551 MJ |

**Numbers the spec adds or changes:**

| Brief | Spec uses | Why |
|---|---|---|
| "the author sets the loss and pumping numbers so one hit balances" | legs (1600 − 700) N × 0.40 m = **360 J**; friction over **25 m** = 874 J; **the rest found** from the steady 1.2 s airtimes: ≈ 4030 J | balancing from measurements makes the ledger an analyst's inference, and every claim about it is checked |
| a fictional spring, k = 20 000 N/m at 5 cm → 25 J | the gear sled's bumper, **40 000 N/m**; 3.0 cm → 18 J; stops the 25 kg sled from 2.4 m/s in **6.0 cm** | the caller's instruction (the brief's option b); 2.4 m/s echoes Soft Landings' run-out speed |
| skin track for a 70 kg body alone: 223 W, 3.19 W/kg | the 75 kg test skier with gear: **239 W**, **3.41 W/kg** of the 70 kg body (key from the shown 239 W; the model's 3.42 is inside the window) | keeps one skier through the unit, and gives W/kg by body mass, as the hike does |
| F18: 532 m (Methods) or 523 m (abstract) | **532 m** | the brief's classroom numbers use the Methods; open question 4 |
| hike time "8 min" | **8.0 minutes** (fictional) | as the brief |
| (none) | a hit takes **3.6 s** (25 s ÷ 7 hits, inside F5's ranges) | for `pw-avg` |

**Items checked by review rather than the script:** the written items, and the wording of the choice items' wrong options as named misconceptions.

### A10.1 The script

Saved as `halfpipe-keys.mjs` (the implementer copies it into `scripts/` as the seed of `test-halfpipe.mjs`, replacing the scratch `heightFromAirtime` and `launchFromAirtime` with the kit's).

```js
// Answer keys for the Ski Physics Unit 4 spec (ski-physics-u4-work-energy-and-power, "Halfpipe Energy Ledger", lab id halfpipe).
// Run from the repository root:  node <path>/halfpipe-keys.mjs "$PWD"
// Uses the kit's kinematics.js (G, fallSpeed, peakHeight, launch), quantity.js (windowOf) and energybars.js (ledger).
// The planned kit addition (B2) is implemented here as a scratch function and checked against the kit:
//   heightFromAirtime(t, g) = g t² / 8   and   launchFromAirtime(t, g) = g t / 2   (straight up and back to launch height).
// Where a prompt shows a rounded model value, the key is computed from the value the student sees and checked
// against the exact one.
const root = process.argv[2] || process.cwd();
const K = await import(root + '/learning-lab/lesson-kit/kinematics.js');
const QY = await import(root + '/learning-lab/lesson-kit/quantity.js');
const EB = await import(root + '/learning-lab/lesson-kit/energybars.js');
const g = K.G;                                        // 9.8
const RAD = Math.PI / 180, deg = r => r / RAD;
const cosd = d => Math.cos(d * RAD), sind = d => Math.sin(d * RAD);
let pass = 0, fail = 0;
const ok = (name, cond, detail) => { cond ? pass++ : fail++; if (!cond) console.log('FAIL  ' + name + (detail !== undefined ? '  -> ' + JSON.stringify(detail) : '')); };
const win = QY.windowOf;                              // max(0.01, |a| × 1%)
const inWin = (x, a) => Math.abs(x - a) <= win(a) + 1e-9;
const sig3 = x => Number(x.toPrecision(3));
const near = (a, b, t = 1e-9) => Math.abs(a - b) <= t;
const ke = (m, v) => 0.5 * m * v * v, vOf = (m, E) => Math.sqrt(2 * E / m);

// ---------------- planned kit addition (B2): airtime → height, straight up and down ----------------
const heightFromAirtime = (t, gg = g) => gg * t * t / 8;
const launchFromAirtime = (t, gg = g) => gg * t / 2;
for (const t of [0.4, 1.0, 1.2, 1.24, 1.91, 2.1]) {
  const v = launchFromAirtime(t);
  ok(`kit: heightFromAirtime(${t}) = peakHeight(launch speed)`, near(heightFromAirtime(t), K.peakHeight(v, g), 1e-12));
  ok(`kit: airtime(launchFromAirtime(${t})) = ${t}`, near(K.airtime(v, g, 0), t, 1e-12));
}

// ---------------- the model (A5): Cinder Peak's superpipe (fictional, FIS World Cup dimensions) ----------------
const P = {
  mBody: 70, mGear: 5,             // kg (A1, as Soft Landings)
  H: 6.7,                          // wall height (F1: "22ft wall = 6.7 meters")
  pitch: 18,                       // degrees (F1: 18° ± 1°)
  length: 150,                     // ridable wall (F1: > 150 m), used for the hike (A12)
  width: 20,                       // coping to coping (F1: 19–21 m)
  spacing: 20,                     // metres down the pipe between hits (A6)
  mu: 0.05,                        // snow friction (A5; inside F15's 0.023–0.139)
  hitPath: 25,                     // metres of snow per hit, for friction (A5, the brief's classroom number)
  arcShown: 10.5,                  // the drop-in's curved path as the prompt shows it
  pump: { curve: 1600, flat: 700, stroke: 0.40 },   // fictional leg forces (N) and extension (m) (A8)
  tHit: 1.2,                       // the test skier's classroom airtime per hit (s), near F11's 1.24 s mean
  hitTime: 3.6,                    // s per hit: a 25 s run with 7 hits (inside F5's 20–30 s and 6–8 hits)
  hikeMin: 8.0,                    // minutes per hike back up (fictional)
  sled: 25, bumperK: 40000,        // the crew's gear sled (Soft Landings) and its springy bumper (fictional, A10)
  eff: 0.20                        // textbook body efficiency for climbing (F16)
};
P.M = P.mBody + P.mGear;                              // 75 kg
P.W = P.M * g;                                        // 735 N
P.flat = P.width - 2 * P.H;                           // 6.6 m flat between quarter-circle transitions of radius 6.7 m (A4)
P.arc = Math.PI / 2 * P.H;                            // 10.52 m
P.drop = P.spacing * sind(P.pitch);                   // 6.18 m lower per hit
P.Wpitch = P.W * P.spacing * cosd(90 - P.pitch);      // gravity's work along 20 m of the floor (θ = 72°)
P.Ffr = P.mu * P.W * cosd(P.pitch);                   // 34.95 N on the pitched floor
P.Wfr20 = P.Ffr * P.spacing;                          // 699 J over 20 m
P.WfrHit = P.Ffr * P.hitPath;                         // 873.8 J per hit
P.mgH = P.W * P.H;                                    // 4924.5 J
P.dropFric = P.mu * P.W * P.arcShown;                 // 385.9 J (model: the snow's push taken as the weight)
P.pumpJ = (P.pump.curve - P.pump.flat) * P.pump.stroke;   // 360 J per hit
const hHit = heightFromAirtime(P.tHit), vLaunch = launchFromAirtime(P.tHit);
P.Ehit = P.W * (P.H + hHit);                          // energy at the flat for a 1.2 s hit (zero at the flat)
P.vHit = vOf(P.M, P.Ehit);
P.rest = P.Wpitch + P.pumpJ - P.WfrHit;               // everything else per hit, when the height stays the same
const nextAir = E => { const h = E / P.W - P.H; return { h, t: Math.sqrt(8 * h / g) }; };
const noPump = nextAir(P.Ehit - P.pumpJ);
const pump600 = nextAir(P.Ehit + (600 - P.pumpJ));
// the real snow push in a frictionless quarter-circle drop-in from rest (v² = 2 g r sin φ, N = mg sin φ + m v²/r): ∫N ds = 3 m g r
let intN = 0; for (let i = 0, N = 200000; i < N; i++) { const ph = (i + 0.5) * (Math.PI / 2) / N, v2 = 2 * g * P.H * Math.sin(ph); intN += (P.M * g * Math.sin(ph) + P.M * v2 / P.H) * P.H * (Math.PI / 2) / N; }
const hike = P.length * sind(P.pitch), Whike = P.W * hike, Phike = Whike / (P.hikeMin * 60);
const sk = { gain: 532, t: 27 * 60 + 15 };            // F18 (Methods: 532 m; elite 27:15)
sk.rate = sk.gain / sk.t; sk.P = P.W * sk.rate; sk.wkg = sk.P / P.mBody; sk.mh = sk.rate * 3600; sk.W = P.W * sk.gain;

ok('model: M = 75 kg (70 + 5), weight 735 N', P.M === 75 && near(P.W, 735));
ok('model: 20 m coping to coping = 2 × 6.7 m transitions + 6.6 m flat (F1: 19–21 m)', near(P.flat, 6.6, 1e-12) && P.width >= 19 && P.width <= 21);
ok('model: the pitch drops 20 sin 18° = 6.18 m per hit; mg × 6.18 equals W = mg d cos 72°', near(P.drop, 6.1803, 1e-4) && near(P.W * P.drop, P.Wpitch, 1e-9));
ok('model: 150 m of wall ÷ 20 m per hit gives 7 hits with room, inside F5’s 6–8', Math.floor(P.length / P.spacing) === 7);
ok('model: μ = 0.05 is inside F15’s 0.023–0.139', P.mu > 0.023 && P.mu < 0.139);
ok('model: snow friction on the floor 34.95 N; 699 J per 20 m; 873.8 J per hit', near(P.Ffr, 34.951, 1e-3) && near(P.WfrHit, 873.78, 1e-2));
ok('model: drop-in arc = π/2 × 6.7 ≈ 10.5 m', near(P.arc, 10.524, 1e-3) && Math.abs(P.arc - P.arcShown) < 0.03);
ok('model: the real snow push in the curve totals 3 m g r, about 1.9 × the model’s weight × arc, so the model underestimates the drop-in’s friction', near(intN, 3 * P.W * P.H, 1e-3) && intN / (P.W * P.arc) > 1.8);
ok('model: legs 360 J per hit', near(P.pumpJ, 360));
ok('model: a 1.2 s hit rises 1.764 m above the coping, 8.464 m above the flat (higher than the 6.7 m drop-in)', near(hHit, 1.764, 1e-12) && P.H + hHit > P.H);
ok('model: ledger in = out for a steady 1.2 s hit (energybars.ledger balances)', EB.ledger({ before: { KE: P.Ehit }, in: [{ label: 'pitch', J: P.Wpitch }, { label: 'legs', J: P.pumpJ }], out: [{ label: 'friction', J: P.WfrHit }, { label: 'rest', J: P.rest }], after: { KE: P.Ehit } }).balanced);
ok('claim: the pitch adds more energy per hit than the legs (4540 vs 360 J); the legs are about 7% of the in-column', P.Wpitch > 10 * P.pumpJ && near(P.pumpJ / (P.pumpJ + P.Wpitch), 0.0734, 1e-3));
ok('claim: without pumping (same losses) the next hit is noticeably lower: about 1.27 m above the coping, 1.02 s', near(noPump.h, 1.274, 1e-3) && near(noPump.t, 1.0199, 1e-3));
ok('claim: the 360 J changes the height above the coping by about 0.49 m, not under 1 cm', near(hHit - noPump.h, 0.4898, 1e-3));
ok('claim: the top of the hit (above the coping) holds 1297 J of the 6221 J, so 360 J is about 28% of it', near(P.W * hHit, 1296.54, 1e-2) && near(P.pumpJ / (P.W * hHit), 0.2777, 1e-3));
ok('claim: the drop-in alone (4924.5 J, or 4538.6 J after friction) is less than the 6221 J a 1.2 s hit needs', P.mgH < P.Ehit && P.mgH - P.dropFric < P.Ehit);
ok('claim: F18’s elite average climbing rate (1171 m/h) is below F19’s fastest climb (1228 m/h)', sk.mh < 1228 && near(sk.mh, 1171.4, 0.1));
ok('claim: at 15% the body uses more energy than at 20% (2.61 vs 1.96 MJ)', sk.W / 0.15 > sk.W / 0.20);
ok('claim: the bumper (40 000 N/m) stops the 25 kg sled from 2.4 m/s in 6.0 cm (72 J)', near(ke(P.sled, 2.4), 72, 1e-9) && near(Math.sqrt(2 * 72 / P.bumperK), 0.06, 1e-12));
ok('claim (en-air-max): the longest airtime flies about 2.4 times as high as the mean, for about 1.5 times the airtime', near(heightFromAirtime(1.91) / heightFromAirtime(1.24), 2.37, 0.01) && near(1.91 / 1.24, 1.54, 0.01));
ok('claim (en-write): the 1.24 s hit peaks 8.58 m above the flat, about 6310 J', near(P.H + heightFromAirtime(1.24), 8.584, 1e-3) && near(sig3(P.W * (P.H + heightFromAirtime(1.24))), 6310));
ok('claim (sk-wkg): 3.41 W/kg is above F19’s 3.1 W/kg; F19’s race (53 km) is much longer than F18’s (2.71 km)', sig3(239 / 70) > 3.1 && 53 > 10 * 2.71);
ok('claim (L3 worked example): a 1.0 s hit needs 5825 J; 900 J of it is KE at the coping', near(P.W * (P.H + heightFromAirtime(1.0)) - P.mgH, ke(P.M, launchFromAirtime(1.0)), 1e-9) && near(ke(P.M, 4.9), 900.375, 1e-9));
ok('claim (L1 predict): the snow’s push on the floor (699 N) is almost the whole weight (735 N)', P.W * cosd(18) / P.W > 0.95);
ok('consistency: Soft Landings’ springy bump stores 54 J at its squeeze; with this bumper that is 5.2 cm (< 6 cm)', near(Math.sqrt(2 * 54 / P.bumperK), 0.05196, 1e-4));
console.log('== The model (A5) ==');
const f = x => +x.toFixed(4);
console.log(JSON.stringify({ M: P.M, W: P.W, flat: f(P.flat), arc: f(P.arc), drop: f(P.drop), Wpitch: f(P.Wpitch), Ffr: f(P.Ffr), Wfr20: f(P.Wfr20), WfrHit: f(P.WfrHit), mgH: f(P.mgH), dropFric: f(P.dropFric), vDropFric: f(vOf(P.M, P.mgH - P.dropFric)), vDropFree: f(K.fallSpeed(P.H)), realPushRatio: f(intN / (P.W * P.arc)), pumpJ: P.pumpJ, hHit: f(hHit), vLaunch: f(vLaunch), Ehit: f(P.Ehit), vHit: f(P.vHit), rest: f(P.rest), noPump: { h: f(noPump.h), t: f(noPump.t) }, pump600: { h: f(pump600.h), t: f(pump600.t) } }));
console.log('airtimes (F11 mean 1.24, max 1.91, min 0.4; F12 2.1):', [0.4, 1.0, 1.2, 1.24, 1.91, 2.1].map(t => `${t} s → ${heightFromAirtime(t).toFixed(3)} m, launch ${launchFromAirtime(t).toFixed(3)} m/s, flat ${vOf(P.M, P.W * (P.H + heightFromAirtime(t))).toFixed(3)} m/s`).join(' | '));
console.log('hike:', JSON.stringify({ h: f(hike), W: f(Whike), P: f(Phike), wkg: f(Phike / P.mBody), day10: f(10 * hike), day20: f(20 * hike), food: f(Whike / P.eff) }));
console.log('skin track:', JSON.stringify({ rate: f(sk.rate), mh: f(sk.mh), P: f(sk.P), wkg: f(sk.wkg), P70: f(P.mBody * g * sk.rate), wkg70: f(P.mBody * g * sk.rate / P.mBody), W: f(sk.W), food20: f(sk.W / 0.2), food15: f(sk.W / 0.15) }));

// Rounded values the prompts show.
const D = { pitchJ: sig3(P.Wpitch), fr: sig3(P.Ffr), frHit: sig3(sig3(P.Ffr) * P.hitPath), h124: sig3(heightFromAirtime(1.24)), hHit: sig3(hHit), Ehit: sig3(P.Ehit), hike: 46.35, Whike: Whike, Phike: sig3(Phike), skRate: sig3(sk.rate) };
D.rest = D.Ehit + D.pitchJ + P.pumpJ - D.frHit - D.Ehit;         // "the rest", from the shown numbers
D.restShown = 4025;                                              // as later prompts show it
console.log('displayed:', JSON.stringify(D));

// ---------------- worked examples (A6): their numbers differ from every guided item's ----------------
const WE = {
  L1: { pull: 40 * 10 * cosd(30), fric: -30 * 10, net: 40 * 10 * cosd(30) - 300, v: vOf(25, 40 * 10 * cosd(30) - 300) },
  L2: { KE: ke(75, 8), GPEflat: Wt0 => Wt0 * 3.0, GPEdeck: Wt0 => Wt0 * (3.0 - 6.7), EPE: 0.5 * 40000 * 0.02 ** 2 },
  L3: { h: heightFromAirtime(1.0), E: 735 * (6.7 + heightFromAirtime(1.0)), v: vOf(75, 735 * (6.7 + heightFromAirtime(1.0))) },
  L4: { W: 80 * g * 20, P: 80 * g * 20 / 300, wkg: 80 * g * 20 / 300 / 64, food: 80 * g * 20 / 0.2 }
};
console.log('worked examples:', JSON.stringify({ L1: WE.L1, L2: { KE: WE.L2.KE, GPEflat: WE.L2.GPEflat(735), GPEdeck: WE.L2.GPEdeck(735), EPE: WE.L2.EPE }, L3: WE.L3, L4: WE.L4 }));
const weVals = [[1, 'energy', WE.L1.pull], [1, 'energy', WE.L1.net], [1, 'velocity', WE.L1.v], [2, 'energy', WE.L2.KE], [2, 'energy', WE.L2.GPEflat(735)], [2, 'energy', WE.L2.GPEdeck(735)], [2, 'energy', WE.L2.EPE], [3, 'length', WE.L3.h], [3, 'energy', WE.L3.E], [3, 'velocity', WE.L3.v], [4, 'energy', WE.L4.W], [4, 'power', WE.L4.P], [4, 'ppm', WE.L4.wkg], [4, 'energy', WE.L4.food]];

// ---------------- the question bank: number items ----------------
// q(id, L, skill, level, value, unit, traps [[value, code]], exact?)  unit: J, kJ, MJ, N, m, cm, m/s, W, W/kg, N/m, deg, s, '' (plain), '%'
const SI = { kJ: 1000, MJ: 1e6, cm: 0.01 };
const KIND = { J: 'energy', kJ: 'energy', MJ: 'energy', N: 'force', m: 'length', cm: 'length', 'm/s': 'velocity', W: 'power', 'W/kg': 'ppm', 'N/m': 'stiffness', deg: 'angle', s: 'time', '': 'plain', '%': 'percent' };
const si = (v, u) => v * (SI[u] || 1);
const Q = [];
const q = (id, L, skill, level, value, unit, traps = [], exact) => Q.push({ id, L, skill, level, value, unit, traps, exact });
const M = P.M, Wt = P.W;
// Lesson 1: The Drop-In
q('wk-dropin', 1, 'work', 'Foundation', Wt * P.H, 'J', [[M * P.H, 'forgot-g'], [Wt * P.arcShown, 'path-not-height'], [-Wt * P.H, 'sign-dropped']]);
q('wk-angle', 1, 'work', 'Foundation', 90 - P.pitch, 'deg', [[P.pitch, 'pitch-for-theta'], [90 + P.pitch, 'angle-past-90']]);
q('wk-pitch', 1, 'work', 'Application', Wt * 20 * cosd(72), 'J', [[Wt * 20, 'no-cos'], [Wt * 20 * cosd(18), 'pitch-for-theta']]);
q('wk-drop', 1, 'work', 'Application', 20 * sind(18), 'm', [[20 * cosd(18), 'sin-cos-swap'], [20 * Math.tan(18 * RAD), 'tan-for-sin']]);
q('wk-fric-force', 1, 'work', 'Application', P.mu * Wt * cosd(18), 'N', [[P.mu * Wt, 'weight-not-normal'], [P.mu * M * cosd(18), 'forgot-g'], [P.mu * Wt * sind(18), 'sin-cos-swap']]);
q('wk-fric', 1, 'sign-of-work', 'Application', -D.fr * 20, 'J', [[D.fr * 20, 'sign-dropped'], [-P.mu * Wt * 20, 'weight-not-normal']], -P.Wfr20);
q('we-dropin', 1, 'work-energy', 'Application', vOf(M, 4924.5 - 386), 'm/s', [[2 * (4924.5 - 386) / M, 'no-sqrt'], [(4924.5 - 386) / M, 'linear-in-v'], [vOf(M, 4924.5 + 386), 'loss-added']], vOf(M, P.mgH - P.dropFric));
q('we-net', 1, 'work-energy', 'Challenge', D.pitchJ - 700, 'J', [[D.pitchJ, 'one-force'], [D.pitchJ + 700, 'loss-added']], P.Wpitch - P.Wfr20);
q('we-force', 1, 'work-energy', 'Application', (ke(M, 11) - ke(M, 9)) / 40, 'N', [[ke(M, 11) - ke(M, 9), 'work-for-force'], [0.5 * M * (11 - 9) / 40, 'no-square']]);
q('kc-wk-1', 1, 'work', 'Foundation', 300 * 4 * cosd(60), 'J', [[300 * 4, 'no-cos'], [300 * 4 * sind(60), 'sin-cos-swap']]);
q('kc-wk-3', 1, 'work-energy', 'Application', vOf(M, ke(M, 8) - 600), 'm/s', [[2 * (ke(M, 8) - 600) / M, 'no-sqrt'], [Math.sqrt((ke(M, 8) - 600) / M), 'no-half']]);
// Lesson 2: Energy in the Pipe
q('en-ke', 2, 'kinetic-energy', 'Foundation', ke(M, 12), 'J', [[M * 12, 'momentum-for-energy'], [M * 144, 'no-half']]);
q('en-ke-x', 2, 'kinetic-energy', 'Application', ke(M, 12) / ke(M, 6), '', [[2, 'linear-ke']]);
q('en-air', 2, 'potential-energy', 'Application', heightFromAirtime(1.24), 'm', [[g * 1.24 ** 2 / 2, 'full-flight'], [launchFromAirtime(1.24), 'speed-for-height']]);
q('en-air-max', 2, 'potential-energy', 'Application', heightFromAirtime(1.91), 'm', [[g * 1.91 ** 2 / 2, 'full-flight'], [heightFromAirtime(1.24), 'mean-for-max']]);
q('en-gpe', 2, 'potential-energy', 'Foundation', Wt * P.H, 'J', [[M * P.H, 'forgot-g'], [Wt * P.H / 2, 'half-mgh']]);
q('en-zero-peak', 2, 'potential-energy', 'Application', Wt * D.h124, 'J', [[Wt * (P.H + D.h124), 'old-zero'], [M * D.h124, 'forgot-g']], Wt * heightFromAirtime(1.24));
q('en-zero-flat', 2, 'potential-energy', 'Challenge', -Wt * P.H, 'J', [[Wt * P.H, 'sign-dropped']]);
q('en-zero-d', 2, 'potential-energy', 'Challenge', Wt * D.h124 - (-Wt * P.H), 'J', [[Wt * D.h124, 'level-not-change'], [Wt * D.h124 + (-Wt * P.H), 'added-levels']], Wt * (P.H + heightFromAirtime(1.24)));
q('en-spring', 2, 'elastic-energy', 'Application', 0.5 * P.bumperK * 0.03 ** 2, 'J', [[0.5 * P.bumperK * 3 ** 2, 'cm-not-m'], [P.bumperK * 0.03 ** 2, 'no-half'], [0.5 * P.bumperK * 0.03, 'no-square']]);
q('en-spring-x', 2, 'elastic-energy', 'Application', (0.06 / 0.03) ** 2, '', [[2, 'linear-spring']]);
q('en-spring-k', 2, 'elastic-energy', 'Challenge', 1500 / 0.05, 'N/m', [[1500 / 5, 'cm-not-m'], [1500 * 0.05, 'multiplied']]);
q('en-spring-stop', 2, 'elastic-energy', 'Challenge', Math.sqrt(2 * ke(P.sled, 2.4) / P.bumperK), 'm', [[2 * ke(P.sled, 2.4) / P.bumperK, 'no-sqrt'], [Math.sqrt(2 * P.sled * 2.4 ** 2 / P.bumperK), 'no-half']]);
q('kc-en-1', 2, 'kinetic-energy', 'Foundation', ke(60, 10), 'J', [[600, 'momentum-for-energy'], [6000, 'no-half']]);
q('kc-en-2', 2, 'potential-energy', 'Foundation', 80 * g * 2.5, 'J', [[80 * 2.5, 'forgot-g'], [80 * g * 2.5 / 2, 'half-mgh']]);
q('kc-en-3', 2, 'elastic-energy', 'Foundation', 0.5 * 50000 * 0.04 ** 2, 'J', [[50000 * 0.04 ** 2, 'no-half'], [0.5 * 50000 * 0.04, 'no-square']]);
// Lesson 3: Hit by Hit
q('co-free', 3, 'conservation', 'Foundation', K.fallSpeed(P.H), 'm/s', [[2 * g * P.H, 'no-sqrt'], [Math.sqrt(g * P.H), 'no-half']]);
q('co-bars-dropin', 3, 'bar-charts', 'Application', 4924.5 - 386, 'J', [[4924.5 + 386, 'loss-added'], [4924.5, 'ignored-loss']], P.mgH - P.dropFric);
q('co-need', 3, 'conservation', 'Application', Wt * (P.H + D.hHit), 'J', [[Wt * D.hHit, 'coping-only'], [Wt * P.H, 'wall-only']], P.Ehit);
q('co-need-v', 3, 'conservation', 'Application', vOf(M, D.Ehit), 'm/s', [[K.fallSpeed(P.H) + launchFromAirtime(P.tHit), 'added-speeds'], [launchFromAirtime(P.tHit), 'launch-only']], P.vHit);
q('co-fric-hit', 3, 'energy-losses', 'Foundation', D.fr * P.hitPath, 'J', [[D.fr, 'force-not-work'], [P.mu * Wt * P.hitPath, 'weight-not-normal']], P.WfrHit);
q('co-missing', 3, 'energy-losses', 'Challenge', D.Ehit + D.pitchJ + P.pumpJ - D.frHit - D.Ehit, 'J', [[D.pitchJ - D.frHit, 'pump-ignored'], [D.pitchJ + P.pumpJ + D.frHit, 'loss-added'], [D.Ehit + D.pitchJ + P.pumpJ - D.frHit, 'before-not-change']], P.rest);
q('co-bars', 3, 'bar-charts', 'Application', D.Ehit + D.pitchJ + 600 - D.frHit - D.restShown, 'J', [[D.Ehit + D.pitchJ - D.frHit - D.restShown, 'pump-ignored'], [D.Ehit + D.pitchJ + 600 + D.frHit + D.restShown, 'loss-added']], P.Ehit + 600 - P.pumpJ);
q('co-next-h', 3, 'conservation', 'Challenge', (D.Ehit + D.pitchJ + 600 - D.frHit - D.restShown) / Wt - P.H, 'm', [[(D.Ehit + D.pitchJ + 600 - D.frHit - D.restShown) / Wt, 'wall-included']], pump600.h);
q('pu-net', 3, 'pumping', 'Application', P.pumpJ, 'J', [[(P.pump.curve + P.pump.flat) * P.pump.stroke, 'added-strokes'], [P.pump.curve * P.pump.stroke, 'extend-only']]);
q('pu-coast', 3, 'pumping', 'Challenge', Math.sqrt(8 * ((D.Ehit - P.pumpJ) / Wt - P.H) / g), 's', [[P.tHit, 'pump-ignored'], [Math.sqrt(8 * ((D.Ehit - P.pumpJ) / Wt) / g), 'wall-included']], noPump.t);
q('kc-co-1', 3, 'conservation', 'Foundation', 7 ** 2 / (2 * g), 'm', [[49 / g, 'no-two'], [7 / (2 * g), 'no-square']]);
q('kc-co-2', 3, 'energy-losses', 'Foundation', 30 * 40, 'J', [[30, 'force-not-work'], [30 / 40, 'divided']]);
// Lesson 4: The Hike and the Skin Track
q('cl-height', 4, 'climbing-power', 'Foundation', P.length * sind(18), 'm', [[P.length * cosd(18), 'sin-cos-swap'], [P.length, 'path-not-height']]);
q('cl-work', 4, 'climbing-power', 'Foundation', Wt * D.hike, 'J', [[M * D.hike, 'forgot-g'], [P.mBody * g * D.hike, 'forgot-gear']], Whike);
q('cl-power', 4, 'climbing-power', 'Application', Whike / 480, 'W', [[Whike / 8, 'minutes-not-seconds'], [480 / Whike, 'inverted-rate']]);
q('pw-wkg', 4, 'power-to-weight', 'Foundation', D.Phike / P.mBody, 'W/kg', [[D.Phike / M, 'total-mass'], [P.mBody / D.Phike, 'inverted-rate']], Phike / P.mBody);
q('cl-day', 4, 'climbing-power', 'Application', 15 * Whike / 1000, 'kJ', [[15 * Whike, 'j-not-kj'], [Whike / 1000, 'one-hike']]);
q('pw-avg', 4, 'power', 'Foundation', P.pumpJ / P.hitTime, 'W', [[P.pumpJ * P.hitTime, 'multiplied'], [P.hitTime / P.pumpJ, 'inverted-rate']]);
q('pw-fv', 4, 'power', 'Application', D.fr * 12, 'W', [[D.fr / 12, 'divided'], [Wt * 12, 'weight-not-friction']], P.Ffr * 12);
q('sk-rate', 4, 'climbing-power', 'Application', sk.rate, 'm/s', [[sk.gain / 27.25, 'minutes-not-seconds'], [sk.t / sk.gain, 'inverted-rate']]);
q('sk-power', 4, 'climbing-power', 'Challenge', Wt * D.skRate, 'W', [[M * D.skRate, 'forgot-g'], [P.mBody * g * D.skRate, 'forgot-gear']], sk.P);
q('sk-wkg', 4, 'power-to-weight', 'Application', sig3(sk.P) / P.mBody, 'W/kg', [[sig3(sk.P) / M, 'total-mass']], sk.wkg);
q('ef-calc', 4, 'efficiency', 'Foundation', 240 / 1500 * 100, '%', [[1500 / 240 * 100, 'inverted-rate'], [240 / 1500, 'decimal-not-percent']]);
q('ef-heat', 4, 'efficiency', 'Application', 1500 - 240, 'W', [[240, 'output-not-heat'], [1500, 'input-not-heat']]);
q('ef-food', 4, 'efficiency', 'Application', Whike / 0.20 / 1000, 'kJ', [[Whike * 0.20 / 1000, 'multiplied-eff'], [Whike / 1000, 'ignored-eff']]);
q('ef-food-sk', 4, 'efficiency', 'Challenge', sk.W / 0.15 / 1e6, 'MJ', [[sk.W / 0.20 / 1e6, 'textbook-eff'], [sk.W * 0.15 / 1e6, 'multiplied-eff'], [sk.W / 1e6, 'ignored-eff']]);
q('kc-pw-1', 4, 'power', 'Foundation', 2400 / 30, 'W', [[2400 * 30, 'multiplied']]);
q('kc-pw-2', 4, 'climbing-power', 'Foundation', 60 * g * 0.4, 'W', [[60 * 0.4, 'forgot-g']]);
q('kc-pw-3', 4, 'efficiency', 'Foundation', 120 / 800 * 100, '%', [[800 / 120 * 100, 'inverted-rate'], [0.15, 'decimal-not-percent']]);

console.log('\n== Question bank keys (number items) ==');
for (const it of Q) {
  ok(`${it.id}: value finite and nonzero`, isFinite(it.value) && it.value !== 0);
  ok(`${it.id}: its 3-figure rounding is in its window`, inWin(sig3(it.value), it.value), [it.value, sig3(it.value)]);
  if (it.exact !== undefined) ok(`${it.id}: the key from the shown (rounded) numbers is in the exact key's window`, inWin(it.value, it.exact), [it.value, it.exact]);
  for (const [tv, code] of it.traps) ok(`${it.id}: trap ${code} (${tv}) outside the window`, !inWin(tv, it.value) && !inWin(it.value, tv), [tv, it.value]);
  ok(`${it.id}: traps distinct`, new Set(it.traps.map(t => sig3(t[0]))).size === it.traps.length);
  console.log(`${it.id.padEnd(15)} L${it.L} ${it.skill.padEnd(17)} ${String(sig3(it.value)).padStart(9)} ${it.unit.padEnd(5)} exact ${+it.value.toFixed(5)}${it.exact !== undefined ? ' (model ' + +it.exact.toFixed(5) + ')' : ''}  traps: ${it.traps.map(([v, c]) => c + '=' + sig3(v)).join(', ')}`);
}
for (const it of Q) for (const [L, kind, w] of weVals) if (L === it.L && KIND[it.unit] === kind) ok(`${it.id}: answer differs from its lesson's worked-example values`, !inWin(si(it.value, it.unit), w) && !inWin(w, si(it.value, it.unit)), [it.value, w]);
const ids = Q.map(i => i.id); ok('bank: ids unique and lowercase', new Set(ids).size === ids.length && ids.every(i => i === i.toLowerCase()));
// within each lesson, no two different same-kind answers share a window (so one typed value can't satisfy two items by accident is fine, but flag near-duplicates)
for (const L of [1, 2, 3, 4]) { const items = Q.filter(i => i.L === L); for (let a = 0; a < items.length; a++) for (let b = a + 1; b < items.length; b++) { const A = items[a], B = items[b]; if (KIND[A.unit] === KIND[B.unit] && inWin(si(A.value, A.unit), si(B.value, B.unit)) && Math.abs(si(A.value, A.unit) - si(B.value, B.unit)) > 1e-9) console.log(`note: L${L} ${A.id} and ${B.id} are within a window of each other`); } }

// ---------------- choice items: exactly one right option, and the physics behind it ----------------
const C = {
  'wk-normal': { right: 'zero: it’s perpendicular to the motion', options: ['zero: it’s perpendicular to the motion', 'positive: it holds the skier up', 'negative: it pushes against the skis', 'it depends on the speed'], check: () => near(cosd(90) * 699 * 20, 0, 1e-9) },
  'wk-sign': { right: 'negative: gravity points down and the skier moves up', options: ['negative: gravity points down and the skier moves up', 'positive: gravity pulls on the skier the whole way', 'zero: the hike is slow and steady', 'it depends on the path up'], check: () => -Wt * hike < 0 },
  'kc-wk-2': { right: 'the snow’s normal force', options: ['the snow’s normal force', 'snow friction', 'air drag', 'a crew member’s push from behind'], check: () => true },
  'en-zero-c': { right: 'the change is the same, about 6310 J, wherever zero is', options: ['the change is the same, about 6310 J, wherever zero is', 'the change depends on where zero is', 'the change is 1380 J with the zero at the deck', 'the change is 0 J if the zero is at the peak'], check: () => near(Wt * (D.h124 - (-P.H)), Wt * (P.H + D.h124) - 0, 1e-9) },
  'co-where': { right: 'into heat (and a little sound) in the snow and the skis', options: ['into heat (and a little sound) in the snow and the skis', 'it’s destroyed', 'into gravitational energy further down the pipe', 'into the skier’s legs, stored for the next hit'], check: () => true },
  'co-pitch': { right: 'gravity does positive work as the skier moves down the pipe, about 4540 J a hit', options: ['gravity does positive work as the skier moves down the pipe, about 4540 J a hit', 'nothing: the walls give back what they take', 'it takes energy, because the skier must climb the walls', 'it only makes the pipe drain'], check: () => P.Wpitch > 0 && near(sig3(P.Wpitch), 4540) },
  'pu-when': { right: 'extend the legs in the curve, where the snow pushes hardest, and crouch on the flat, where it pushes less', options: ['extend the legs in the curve, where the snow pushes hardest, and crouch on the flat, where it pushes less', 'extend on the flat and crouch in the curve', 'push the same everywhere: the total push is what counts', 'extend only in the air, where nothing pushes back'], check: () => (P.pump.curve - P.pump.flat) * P.pump.stroke > 0 && (P.pump.flat - P.pump.curve) * P.pump.stroke < 0 },
  'pu-share': { right: 'the height above the coping is only the top 1300 J of the 6220 J, so a few hundred joules changes it a lot', options: ['the height above the coping is only the top 1300 J of the 6220 J, so a few hundred joules changes it a lot', 'the legs’ energy goes only into height, never into speed', 'pumping makes the skier lighter in the air', 'it doesn’t matter: 360 J changes the height by less than 1 cm'], check: () => hHit - noPump.h > 0.4 && near(sig3(P.W * hHit), 1300) },
  'kc-co-3': { right: 'the skier’s body: chemical energy from food', options: ['the skier’s body: chemical energy from food', 'the snow, which stores it', 'the air in the pipe', 'nowhere: the motion creates it'], check: () => true },
  'pw-compare': { right: 'Skier A: more watts per kilogram, so more power for each kilogram to lift', options: ['Skier A: more watts per kilogram, so more power for each kilogram to lift', 'Skier B: more watts always climbs faster', 'they climb at the same rate', 'it can’t be told without the climb’s length'],
    check: () => { const a = 200 / (65 * g), b = 240 / (85 * g); console.log(`pw-compare: A ${a.toFixed(4)} m/s up (${(200 / 60).toFixed(2)} W/kg), B ${b.toFixed(4)} m/s up (${(240 / 80).toFixed(2)} W/kg)`); return a > b && 200 / 60 > 240 / 80 && 240 > 200; } }
};
for (const [id, c] of Object.entries(C)) {
  ok(`${id}: exactly one right option, options distinct`, c.options.filter(o => o === c.right).length === 1 && new Set(c.options).size === c.options.length);
  ok(`${id}: the physics behind the right option`, c.check());
}

// ---------------- practice sheets ----------------
const range = (a, b, s) => { const r = []; for (let x = a; x <= b + 1e-9; x += s) r.push(+x.toFixed(4)); return r; };
const sheets = { 'p-wk': [], 'p-ke': [], 'p-air': [], 'p-spring': [], 'p-hit': [], 'p-cl': [] };
for (const F of range(50, 300, 50)) for (const d of range(5, 30, 5)) for (const th of [0, 30, 60, 120, 150, 180]) sheets['p-wk'].push({ F, d, th, key: F * d * cosd(th), trap: F * d });
for (const m of range(50, 90, 5)) for (const v of range(4, 14, 1)) sheets['p-ke'].push({ m, v, key: ke(m, v), trap: m * v * v });
for (const m of [50, 60, 70, 80, 90]) for (const t of range(0.8, 2.0, 0.2)) sheets['p-air'].push({ m, t, key: m * g * heightFromAirtime(t), trap: m * g * g * t * t / 2 });
for (const k of range(20000, 60000, 10000)) for (const x of range(1, 8, 1)) sheets['p-spring'].push({ k, x, key: 0.5 * k * (x / 100) ** 2, trap: k * (x / 100) ** 2 });
for (const t of range(0.6, 2.0, 0.05)) sheets['p-hit'].push({ t, key: vOf(M, Wt * (P.H + heightFromAirtime(t))), trap: K.fallSpeed(P.H) + launchFromAirtime(t) });
for (const m of range(60, 95, 5)) for (const h of range(20, 100, 20)) for (const t of range(120, 600, 120)) sheets['p-cl'].push({ m, h, t, key: m * g * h / t, trap: m * h / t });
for (const [k, list] of Object.entries(sheets)) {
  ok(`${k}: at least 10 sheets`, list.length >= 10, list.length);
  ok(`${k}: every key finite and nonzero (p-wk: 90° excluded)`, list.every(s => isFinite(s.key) && Math.abs(s.key) > 1e-9));
  ok(`${k}: three-figure rounding in the window`, list.every(s => inWin(sig3(s.key), s.key)));
  ok(`${k}: the main trap never lands in the window`, list.every(s => !inWin(s.trap, s.key) || (k === 'p-wk' && (s.th === 0))), list.filter(s => inWin(s.trap, s.key) && !(k === 'p-wk' && s.th === 0)).slice(0, 3));
  console.log(`${k}: ${list.length} sheets; e.g. ${JSON.stringify(list[Math.floor(list.length / 2)])}`);
}

// ---------------- the final: 16 items, 4 rounds ----------------
const FINAL = [
  { id: 'f-wk-work', L: 1, skill: 'work', unit: 'J', rounds: [[50, 30, 12], [70, 25, 10], [45, 40, 20], [60, 35, 15]], key: ([F, th, d]) => F * d * cosd(th), traps: ([F, th, d]) => [[F * d, 'no-cos'], [F * d * sind(th), 'sin-cos-swap']] },
  { id: 'f-wk-we', L: 1, skill: 'work-energy', unit: 'm/s', rounds: [[6, 600], [8, -750], [5, 600], [10, -1200]], key: ([v, W]) => Math.sqrt(v * v + 2 * W / M), traps: ([v, W]) => [[v + W / M, 'linear-in-v'], [v * v + 2 * W / M, 'no-sqrt']] },
  { id: 'f-en-ke', L: 2, skill: 'kinetic-energy', unit: 'J', rounds: [[65, 9], [80, 7.5], [55, 11], [90, 6]], key: ([m, v]) => ke(m, v), traps: ([m, v]) => [[m * v, 'momentum-for-energy'], [m * v * v, 'no-half']] },
  { id: 'f-en-gpe', L: 2, skill: 'potential-energy', unit: 'J', rounds: [[70, 4.0], [80, 3.0], [60, 5.5], [85, 2.5]], key: ([m, h]) => m * g * h, traps: ([m, h]) => [[m * h, 'forgot-g'], [m * g * h / 2, 'half-mgh']] },
  { id: 'f-en-spring', L: 2, skill: 'elastic-energy', unit: 'J', rounds: [[30000, 0.05], [50000, 0.03], [20000, 0.08], [60000, 0.04]], key: ([k, x]) => 0.5 * k * x * x, traps: ([k, x]) => [[k * x * x, 'no-half'], [0.5 * k * x, 'no-square']] },
  { id: 'f-co-bars', L: 3, skill: 'bar-charts', unit: 'J', rounds: [[5000, 4500, 4200], [6000, 4600, 4900], [5500, 4800, 4500], [7000, 4400, 4600]], key: ([E, i, o]) => E + i - o, traps: ([E, i, o]) => [[E - o, 'pump-ignored'], [E + i + o, 'loss-added']] },
  { id: 'f-co-cons', L: 3, skill: 'conservation', unit: 'm', rounds: [[6.0], [5.0], [7.5], [6.5]], key: ([v]) => v * v / (2 * g), traps: ([v]) => [[v * v / g, 'no-two'], [v / (2 * g), 'no-square']] },
  { id: 'f-co-loss', L: 3, skill: 'energy-losses', unit: 'J', rounds: [[75, 30], [70, 40], [80, 25], [65, 50]], key: ([m, d]) => 0.05 * m * g * d, traps: ([m, d]) => [[0.05 * m * g, 'force-not-work'], [0.05 * m * d, 'forgot-g']] },
  { id: 'f-co-pump', L: 3, skill: 'pumping', unit: 'J', rounds: [[1500, 700, 0.40], [1800, 800, 0.35], [1400, 650, 0.40], [1700, 750, 0.30]], key: ([a, b, s]) => (a - b) * s, traps: ([a, b, s]) => [[(a + b) * s, 'added-strokes'], [a * s, 'extend-only']] },
  { id: 'f-pw-p', L: 4, skill: 'power', unit: 'W', rounds: [[2700, 30], [4200, 35], [3300, 30], [5600, 40]], key: ([W, t]) => W / t, traps: ([W, t]) => [[W * t, 'multiplied']] },
  { id: 'f-pw-fv', L: 4, skill: 'power', unit: 'W', rounds: [[30, 11], [40, 9], [25, 13], [35, 10]], key: ([F, v]) => F * v, traps: ([F, v]) => [[F / v, 'divided']] },
  { id: 'f-cl-power', L: 4, skill: 'climbing-power', unit: 'W', rounds: [[75, 40, 400], [70, 46, 360], [80, 30, 300], [65, 50, 250]], key: ([m, h, t]) => m * g * h / t, traps: ([m, h, t]) => [[m * h / t, 'forgot-g'], [m * g * h * t, 'multiplied']] },
  { id: 'f-pw-wkg', L: 4, skill: 'power-to-weight', unit: 'W/kg', rounds: [[210, 60], [240, 75], [180, 72], [260, 65]], key: ([Pw, m]) => Pw / m, traps: ([Pw, m]) => [[m / Pw, 'inverted-rate']] },
  { id: 'f-pw-eff', L: 4, skill: 'efficiency', unit: '%', rounds: [[180, 1500], [245, 1750], [255, 1500], [234, 1800]], key: ([o, i]) => o / i * 100, traps: ([o, i]) => [[i / o * 100, 'inverted-rate'], [o / i, 'decimal-not-percent']] },
  { id: 'f-pw-food', L: 4, skill: 'efficiency', unit: 'kJ', rounds: [[30, 20], [45, 15], [24, 12], [39, 15]], key: ([W, e]) => W / (e / 100), traps: ([W, e]) => [[W * e / 100, 'multiplied-eff'], [W, 'ignored-eff']] }
];
const SIGN_ROUNDS = [
  { scenario: 'gravity, on the hike back up the pipe', right: 'negative', check: () => -Wt * hike < 0 },
  { scenario: 'the snow’s normal force, on the pipe’s floor', right: 'zero', check: () => near(Math.cos(Math.PI / 2), 0, 1e-12) },
  { scenario: 'gravity, on the drop-in', right: 'positive', check: () => Wt * P.H > 0 },
  { scenario: 'snow friction, on the drop-in', right: 'negative', check: () => Math.cos(Math.PI) < 0 }
];
SIGN_ROUNDS.forEach((s, r) => ok(`round ${'ABCD'[r]} f-wk-sign: ${s.scenario} → ${s.right}`, s.check()));
console.log('\n== Final rounds ==');
ok('final: 16 items (15 + f-wk-sign): 3, 3, 4 and 6 per lesson', FINAL.length + 1 === 16 && [3, 3, 4, 6].every((n, i) => FINAL.filter(it => it.L === i + 1).length + (i === 0 ? 1 : 0) === n));
const finalSkills = new Set([...FINAL.map(i => i.skill), 'sign-of-work']);
ok('final: all 14 skills', finalSkills.size === 14, [...finalSkills]);
for (let r = 0; r < 4; r++) {
  const keys = FINAL.map(it => ({ id: it.id, L: it.L, unit: it.unit, v: it.key(it.rounds[r]), traps: it.traps(it.rounds[r]) }));
  console.log(`Round ${'ABCD'[r]}: ` + keys.map(k => `${k.id}=${sig3(k.v)}`).join('  ') + `  f-wk-sign=${SIGN_ROUNDS[r].right}`);
  for (const k of keys) {
    ok(`round ${'ABCD'[r]} ${k.id}: rounding in window`, inWin(sig3(k.v), k.v));
    ok(`round ${'ABCD'[r]} ${k.id}: value positive and finite`, isFinite(k.v) && k.v > 0);
    for (const [tv, code] of k.traps) ok(`round ${'ABCD'[r]} ${k.id}: trap ${code} outside`, !inWin(tv, k.v) && !inWin(k.v, tv), [tv, k.v]);
    for (const b of Q.filter(b => b.L === k.L && KIND[b.unit] === KIND[k.unit])) { const x = si(k.v, k.unit), y = si(b.value, b.unit); ok(`round ${'ABCD'[r]} ${k.id}: not in the window of lesson answer ${b.id}`, !inWin(x, y) && !inWin(y, x), [x, y]); }
  }
  for (let i = 0; i < keys.length; i++) for (let j = i + 1; j < keys.length; j++)
    if (KIND[keys[i].unit] === KIND[keys[j].unit]) { const x = si(keys[i].v, keys[i].unit), y = si(keys[j].v, keys[j].unit); ok(`round ${'ABCD'[r]}: ${keys[i].id} and ${keys[j].id} don't share a window`, !inWin(x, y) && !inWin(y, x), [x, y]); }
}

// ---------------- the brief's classroom numbers (brief §6), recomputed ----------------
console.log('\n== The brief’s classroom numbers ==');
const B = [
  ['drop-in frictionless: v (11.46) and mgh (4925)', K.fallSpeed(P.H), 11.46, P.mgH, 4925],
  ['drop-in, quarter circle, μ 0.05, N = mg: arc 10.5, friction 387, v 11.0', P.arc, 10.5, P.mu * Wt * P.arc, 387],
  ['airtime 1.24 s: h 1.88, launch 6.08, flat 12.97', heightFromAirtime(1.24), 1.88, vOf(M, Wt * (P.H + heightFromAirtime(1.24))), 12.97],
  ['airtime 1.91 / 2.1 s: h 4.47 / 5.40', heightFromAirtime(1.91), 4.47, heightFromAirtime(2.1), 5.40],
  ['1.2 s hit: h 1.76, KE needed 6221', hHit, 1.76, P.Ehit, 6221],
  ['pitch drop 20 m: 6.18 m, 4543 J', P.drop, 6.18, P.Wpitch, 4543],
  ['friction per hit (25 m): 874 J; hike 46.35 m, 34 069 J', P.WfrHit, 874, Whike, 34069],
  ['hike in 8 min: 71 W, ≈ 1.0 W/kg (70 kg; the brief gives 2 figures)', Phike, 71, sig3(Phike / 70) > 0.95 && sig3(Phike / 70) < 1.05 ? 1.01 : 0, 1.01],
  ['skin track F18: 0.325 m/s, 1171 m/h', sk.rate, 0.325, sk.mh, 1171],
  ['skin track: 3.19 W/kg, 223 W for 70 kg', P.mBody * g * sk.rate / P.mBody, 3.19, P.mBody * g * sk.rate, 223],
  ['F19 1228 m/h → 3.34 W/kg (body alone); food 532 m at 20% (75 kg) 1.96 MJ', g * 1228 / 3600, 3.34, sk.W / 0.2 / 1e6, 1.96],
  ['brief spring: k 20 000 N/m, 5 cm → 25 J', 0.5 * 20000 * 0.05 ** 2, 25, 0, 0]
];
for (const [name, a, ea, b, eb] of B) { const okA = Math.abs(a - ea) <= Math.max(0.011 * Math.abs(ea), 0.006), okB = Math.abs(b - eb) <= Math.max(0.011 * Math.abs(eb), 0.006); ok('brief: ' + name, okA && okB, [a, b]); console.log(`${name}: ${+a.toFixed(4)}, ${+b.toFixed(4)}`); }

console.log(`\nChecks: ${pass} passed, ${fail} failed.`);
process.exit(fail ? 1 : 0);
```

### A10.2 The script's output (2026-12-17, in full)

```
== The model (A5) ==
{"M":75,"W":735,"flat":6.6,"arc":10.5243,"drop":6.1803,"Wpitch":4542.5498,"Ffr":34.9513,"Wfr20":699.0265,"WfrHit":873.7832,"mgH":4924.5,"dropFric":385.875,"vDropFric":11.0014,"vDropFree":11.4595,"realPushRatio":1.9099,"pumpJ":360,"hHit":1.764,"vLaunch":5.88,"Ehit":6221.04,"vHit":12.88,"rest":4028.7666,"noPump":{"h":1.2742,"t":1.0199},"pump600":{"h":2.0905,"t":1.3064}}
airtimes (F11 mean 1.24, max 1.91, min 0.4; F12 2.1): 0.4 s → 0.196 m, launch 1.960 m/s, flat 11.626 m/s | 1 s → 1.225 m, launch 4.900 m/s, flat 12.463 m/s | 1.2 s → 1.764 m, launch 5.880 m/s, flat 12.880 m/s | 1.24 s → 1.884 m, launch 6.076 m/s, flat 12.971 m/s | 1.91 s → 4.469 m, launch 9.359 m/s, flat 14.796 m/s | 2.1 s → 5.402 m, launch 10.290 m/s, flat 15.401 m/s
hike: {"h":46.3525,"W":34069.1236,"P":70.9773,"wkg":1.014,"day10":463.5255,"day20":927.051,"food":170345.6181}
skin track: {"rate":0.3254,"mh":1171.3761,"P":239.156,"wkg":3.4165,"P70":223.2122,"wkg70":3.1887,"W":391020,"food20":1955100,"food15":2606800}
displayed: {"pitchJ":4540,"fr":35,"frHit":875,"h124":1.88,"hHit":1.76,"Ehit":6220,"hike":46.35,"Whike":34069.12362983795,"Phike":71,"skRate":0.325,"rest":4025,"restShown":4025}
worked examples: {"L1":{"pull":346.4101615137755,"fric":-300,"net":46.410161513775506,"v":1.9268660880045714},"L2":{"KE":2400,"GPEflat":2205,"GPEdeck":-2719.5,"EPE":8},"L3":{"h":1.225,"E":5824.875000000001,"v":12.463145670335399},"L4":{"W":15680,"P":52.266666666666666,"wkg":0.8166666666666667,"food":78400}}

== Question bank keys (number items) ==
wk-dropin       L1 work                   4920 J     exact 4924.5  traps: forgot-g=503, path-not-height=7720, sign-dropped=-4920
wk-angle        L1 work                     72 deg   exact 72  traps: pitch-for-theta=18, angle-past-90=108
wk-pitch        L1 work                   4540 J     exact 4542.54982  traps: no-cos=14700, pitch-for-theta=14000
wk-drop         L1 work                   6.18 m     exact 6.18034  traps: sin-cos-swap=19, tan-for-sin=6.5
wk-fric-force   L1 work                     35 N     exact 34.95133  traps: weight-not-normal=36.8, forgot-g=3.57, sin-cos-swap=11.4
wk-fric         L1 sign-of-work           -700 J     exact -700 (model -699.02654)  traps: sign-dropped=700, weight-not-normal=-735
we-dropin       L1 work-energy              11 m/s   exact 11.00121 (model 11.00136)  traps: no-sqrt=121, linear-in-v=60.5, loss-added=11.9
we-net          L1 work-energy            3840 J     exact 3840 (model 3843.52328)  traps: one-force=4540, loss-added=5240
we-force        L1 work-energy            37.5 N     exact 37.5  traps: work-for-force=1500, no-square=1.88
kc-wk-1         L1 work                    600 J     exact 600  traps: no-cos=1200, sin-cos-swap=1040
kc-wk-3         L1 work-energy            6.93 m/s   exact 6.9282  traps: no-sqrt=48, no-half=4.9
en-ke           L2 kinetic-energy         5400 J     exact 5400  traps: momentum-for-energy=900, no-half=10800
en-ke-x         L2 kinetic-energy            4       exact 4  traps: linear-ke=2
en-air          L2 potential-energy       1.88 m     exact 1.88356  traps: full-flight=7.53, speed-for-height=6.08
en-air-max      L2 potential-energy       4.47 m     exact 4.46892  traps: full-flight=17.9, mean-for-max=1.88
en-gpe          L2 potential-energy       4920 J     exact 4924.5  traps: forgot-g=503, half-mgh=2460
en-zero-peak    L2 potential-energy       1380 J     exact 1381.8 (model 1384.4166)  traps: old-zero=6310, forgot-g=141
en-zero-flat    L2 potential-energy      -4920 J     exact -4924.5  traps: sign-dropped=4920
en-zero-d       L2 potential-energy       6310 J     exact 6306.3 (model 6308.9166)  traps: level-not-change=1380, added-levels=-3540
en-spring       L2 elastic-energy           18 J     exact 18  traps: cm-not-m=180000, no-half=36, no-square=600
en-spring-x     L2 elastic-energy            4       exact 4  traps: linear-spring=2
en-spring-k     L2 elastic-energy        30000 N/m   exact 30000  traps: cm-not-m=300, multiplied=75
en-spring-stop  L2 elastic-energy         0.06 m     exact 0.06  traps: no-sqrt=0.0036, no-half=0.0849
kc-en-1         L2 kinetic-energy         3000 J     exact 3000  traps: momentum-for-energy=600, no-half=6000
kc-en-2         L2 potential-energy       1960 J     exact 1960  traps: forgot-g=200, half-mgh=980
kc-en-3         L2 elastic-energy           40 J     exact 40  traps: no-half=80, no-square=1000
co-free         L3 conservation           11.5 m/s   exact 11.45949  traps: no-sqrt=131, no-half=8.1
co-bars-dropin  L3 bar-charts             4540 J     exact 4538.5 (model 4538.625)  traps: loss-added=5310, ignored-loss=4920
co-need         L3 conservation           6220 J     exact 6218.1 (model 6221.04)  traps: coping-only=1290, wall-only=4920
co-need-v       L3 conservation           12.9 m/s   exact 12.87892 (model 12.88)  traps: added-speeds=17.3, launch-only=5.88
co-fric-hit     L3 energy-losses           875 J     exact 875 (model 873.78317)  traps: force-not-work=35, weight-not-normal=919
co-missing      L3 energy-losses          4030 J     exact 4025 (model 4028.76664)  traps: pump-ignored=3670, loss-added=5780, before-not-change=10200
co-bars         L3 bar-charts             6460 J     exact 6460 (model 6461.04)  traps: pump-ignored=5860, loss-added=16300
co-next-h       L3 conservation           2.09 m     exact 2.08912 (model 2.09053)  traps: wall-included=8.79
pu-net          L3 pumping                 360 J     exact 360  traps: added-strokes=920, extend-only=640
pu-coast        L3 pumping                1.02 s     exact 1.01932 (model 1.01989)  traps: pump-ignored=1.2, wall-included=2.55
kc-co-1         L3 conservation            2.5 m     exact 2.5  traps: no-two=5, no-square=0.357
kc-co-2         L3 energy-losses          1200 J     exact 1200  traps: force-not-work=30, divided=0.75
cl-height       L4 climbing-power         46.4 m     exact 46.35255  traps: sin-cos-swap=143, path-not-height=150
cl-work         L4 climbing-power        34100 J     exact 34067.25 (model 34069.12363)  traps: forgot-g=3480, forgot-gear=31800
cl-power        L4 climbing-power           71 W     exact 70.97734  traps: minutes-not-seconds=4260, inverted-rate=0.0141
pw-wkg          L4 power-to-weight        1.01 W/kg  exact 1.01429 (model 1.01396)  traps: total-mass=0.947, inverted-rate=0.986
cl-day          L4 climbing-power          511 kJ    exact 511.03685  traps: j-not-kj=511000, one-hike=34.1
pw-avg          L4 power                   100 W     exact 100  traps: multiplied=1300, inverted-rate=0.01
pw-fv           L4 power                   420 W     exact 420 (model 419.41592)  traps: divided=2.92, weight-not-friction=8820
sk-rate         L4 climbing-power        0.325 m/s   exact 0.32538  traps: minutes-not-seconds=19.5, inverted-rate=3.07
sk-power        L4 climbing-power          239 W     exact 238.875 (model 239.15596)  traps: forgot-g=24.4, forgot-gear=223
sk-wkg          L4 power-to-weight        3.41 W/kg  exact 3.41429 (model 3.41651)  traps: total-mass=3.19
ef-calc         L4 efficiency               16 %     exact 16  traps: inverted-rate=625, decimal-not-percent=0.16
ef-heat         L4 efficiency             1260 W     exact 1260  traps: output-not-heat=240, input-not-heat=1500
ef-food         L4 efficiency              170 kJ    exact 170.34562  traps: multiplied-eff=6.81, ignored-eff=34.1
ef-food-sk      L4 efficiency             2.61 MJ    exact 2.6068  traps: textbook-eff=1.96, multiplied-eff=0.0587, ignored-eff=0.391
kc-pw-1         L4 power                    80 W     exact 80  traps: multiplied=72000
kc-pw-2         L4 climbing-power          235 W     exact 235.2  traps: forgot-g=24
kc-pw-3         L4 efficiency               15 %     exact 15  traps: inverted-rate=667, decimal-not-percent=0.15
pw-compare: A 0.3140 m/s up (3.33 W/kg), B 0.2881 m/s up (3.00 W/kg)
p-wk: 216 sheets; e.g. {"F":200,"d":5,"th":0,"key":1000,"trap":1000}
p-ke: 99 sheets; e.g. {"m":70,"v":9,"key":2835,"trap":5670}
p-air: 35 sheets; e.g. {"m":70,"t":1.4,"key":1647.0859999999998,"trap":6588.344}
p-spring: 40 sheets; e.g. {"k":40000,"x":5,"key":50.00000000000001,"trap":100.00000000000001}
p-hit: 29 sheets; e.g. {"t":1.3,"key":13.110945808750794,"trap":17.82949388062143}
p-cl: 200 sheets; e.g. {"m":80,"h":20,"t":120,"key":130.66666666666666,"trap":13.333333333333334}

== Final rounds ==
Round A: f-wk-work=520  f-wk-we=7.21  f-en-ke=2630  f-en-gpe=2740  f-en-spring=37.5  f-co-bars=5300  f-co-cons=1.84  f-co-loss=1100  f-co-pump=320  f-pw-p=90  f-pw-fv=330  f-cl-power=73.5  f-pw-wkg=3.5  f-pw-eff=12  f-pw-food=150  f-wk-sign=negative
Round B: f-wk-work=634  f-wk-we=6.63  f-en-ke=2250  f-en-gpe=2350  f-en-spring=22.5  f-co-bars=5700  f-co-cons=1.28  f-co-loss=1370  f-co-pump=350  f-pw-p=120  f-pw-fv=360  f-cl-power=87.7  f-pw-wkg=3.2  f-pw-eff=14  f-pw-food=300  f-wk-sign=zero
Round C: f-wk-work=689  f-wk-we=6.4  f-en-ke=3330  f-en-gpe=3230  f-en-spring=64  f-co-bars=5800  f-co-cons=2.87  f-co-loss=980  f-co-pump=300  f-pw-p=110  f-pw-fv=325  f-cl-power=78.4  f-pw-wkg=2.5  f-pw-eff=17  f-pw-food=200  f-wk-sign=positive
Round D: f-wk-work=737  f-wk-we=8.25  f-en-ke=1620  f-en-gpe=2080  f-en-spring=48  f-co-bars=6800  f-co-cons=2.16  f-co-loss=1590  f-co-pump=285  f-pw-p=140  f-pw-fv=350  f-cl-power=127  f-pw-wkg=4  f-pw-eff=13  f-pw-food=260  f-wk-sign=negative

== The brief’s classroom numbers ==
drop-in frictionless: v (11.46) and mgh (4925): 11.4595, 4924.5
drop-in, quarter circle, μ 0.05, N = mg: arc 10.5, friction 387, v 11.0: 10.5243, 386.7693
airtime 1.24 s: h 1.88, launch 6.08, flat 12.97: 1.8836, 12.9707
airtime 1.91 / 2.1 s: h 4.47 / 5.40: 4.4689, 5.4023
1.2 s hit: h 1.76, KE needed 6221: 1.764, 6221.04
pitch drop 20 m: 6.18 m, 4543 J: 6.1803, 4542.5498
friction per hit (25 m): 874 J; hike 46.35 m, 34 069 J: 873.7832, 34069.1236
hike in 8 min: 71 W, ≈ 1.0 W/kg (70 kg; the brief gives 2 figures): 70.9773, 1.01
skin track F18: 0.325 m/s, 1171 m/h: 0.3254, 1171.3761
skin track: 3.19 W/kg, 223 W for 70 kg: 3.1887, 223.2122
F19 1228 m/h → 3.34 W/kg (body alone); food 532 m at 20% (75 kg) 1.96 MJ: 3.3429, 1.9551
brief spring: k 20 000 N/m, 5 cm → 25 J: 25, 0

Checks: 1164 passed, 0 failed.
```

## A11. Sources

The brief's verified facts used here (all accessed 2026-12-16):

| # | Used for | Source |
|---|---|---|
| F1–F4 | the pipe's size, building principles, the same pipe for skiers and snowboarders, event roles (A4, A5; `wk-angle`, `cl-height`; careers) | FIS, *World Cup Halfpipe (HP) Venue Requirements*: https://assets.fis-ski.com/f/252177/83cfe3584c/hp-venue-requirements.pdf |
| F5–F10 | runs and hits, amplitude, pumping (snowboard), the pitch range, training days, landing high (A4; `pw-avg`, `cl-day`, Lesson 3's pumping concept) | Turnbull, Keogh & Kilding 2011, *The Open Sports Medicine Journal* 5:1–11: https://benthamopenarchives.com/contents/pdf/TOSMJ/TOSMJ-5-1.pdf |
| F11, F12 | measured airtimes (snowboard) (`en-air`, `en-air-max`; A5's airtime list) | Gorges et al. 2024, *Sensors* 24(21):6773: https://www.mdpi.com/1424-8220/24/21/6773 |
| F13, F14 | the pumping mechanism (skateboard) (Lesson 3) | Kogelbauer et al., arXiv:2312.17671: https://arxiv.org/abs/2312.17671; *Physics World*, 9 Aug 2024: https://physicsworld.com/a/pumping-on-a-half-pipe-physicists-model-a-skateboarding-skill/ |
| F15 | the snow-friction range (A5; `wk-fric-force`; the ledger's μ slider) | Wolfsperger, Meyer & Gilgien 2021, *Frontiers in Mechanical Engineering* 7: https://www.frontiersin.org/journals/mechanical-engineering/articles/10.3389/fmech.2021.728722/full |
| F16, F17 | textbook efficiency, energy per litre of oxygen (Lesson 4) | OpenStax *College Physics 2e* §7.6 and §7.8: https://openstax.org/books/college-physics-2e/pages/7-6-conservation-of-energy and https://openstax.org/books/college-physics-2e/pages/7-8-work-energy-and-power-in-humans |
| F18 | the simulated race's climb and times (`sk-rate`, `sk-power`, `ef-food-sk`) | Lasshofer et al. 2021, *J Sports Sci Med* 20:250–257: https://jssm.org/jssm-20-250.xml-Fulltext |
| F19 | 3.1 W/kg, 1,228 m/h, 12–17% (`sk-wkg`, `ef-calc`, `ef-food-sk`; the climb bench's reference line) | Kayser & Mariani 2022, *Front Sports Act Living* 4:854614: https://www.frontiersin.org/articles/10.3389/fspor.2022.854614/full |
| F20, F21 | the range of race climbs (context on the climb bench, said once) | Sunde et al. 2022: https://pmc.ncbi.nlm.nih.gov/articles/PMC8841821/; NBC Olympics: https://www.nbcolympics.com/post/304866 |
| careers | exercise physiologist | BLS OOH: https://www.bls.gov/ooh/healthcare/exercise-physiologists.htm |

**Standards:** as A2 (AP Physics 1 course page; NGSS HS-PS3-1, HS-PS3-2; CCSS HSN-Q, HSA-CED, HSG-SRT), confirmed for the MTB and Soft Landings specs, not re-read for this draft.

**Reference text for the lab's `REFS`:** OpenStax *College Physics 2e*, chapter 7 (Work, Energy, and Energy Resources), with the section links for 7.1–7.8 (as Speed Without Pedals cites them).

---

# PART B: IMPLEMENTATION REQUIREMENTS

## B1. Placement

- **Lab:** id `halfpipe`, route `learning-lab/halfpipe/`, on the kit's mission shell (`mountMissions`). Root class `.hpl` (unused today). Ski styling (`body.lab--ski`, as Soft Landings, Carve Lab and Lift Line).
- **Sport:** `sport: 'ski'` in `activities.mjs`. It's listed first on the four Ski Physics topic pages for Unit 4 (`ski/classes/physics/…`), and under "Also in Skiing" on the MTB ones (Speed Without Pedals stays first there, and appears under "Also in Mountain Biking" on the Ski pages, as now).
- **Home topic:** `phys1.conservation-of-energy` (the signature lesson; the Ski hook for this topic already names the halfpipe drop-in).
- **Each topic → its lesson route:**

| Topic | Route |
|---|---|
| `phys1.work-energy-theorem` | `learning-lab/halfpipe/#dropin` |
| `phys1.energy-and-gravitation` | `#energy` |
| `phys1.conservation-of-energy` | `#hits` |
| `phys1.work-and-power` | `#climb` |

- **Back link:** `main.js` accepts `?from=ski/classes/…` (and `classes/…`), as Soft Landings does (check-site tests it).
- **Topic hooks:** unchanged (the course map's Ski hooks already fit).
- **Ski wording (`content/classes/sport-text.mjs`):** **no change needed.** The two bike-worded skills this unit practises already have Ski wording: `phys1.conservation-of-energy.pumping` ("Explain how a skier's legs can add energy in a halfpipe or over rollers without pushing with poles") and `phys1.work-and-power.power-to-weight` ("Compare skiers climbing uphill using power-to-weight ratio"). The other twelve skills and the four topic descriptions are sport-neutral; the unit's Ski description ("Where does a skier's energy come from, and where does it go?") is already there.
- **Nothing else changes:** no other lab is replaced or unlisted; the planned Ski Lab tool "Kicker Air Time" isn't built here (open question 8).

## B2. Reuse

- **The kit, as it is:** the mission shell (`missions.js`), `ask.js` question types (quantity, number, choice, written), hints, practice sheets, the final, the artifact and the report; **`energybars.js`** (`ledger`, `energyLedgerChart`) for every bar chart (Lesson 3's drop-in and hit charts; GPE below zero in Lesson 2); `kinematics.js` for g, `fallSpeed`, `peakHeight` and `airtime`; `quantity.js` (every kind this lab needs already exists: energy J/kJ/MJ, force, length m/cm, velocity, time incl. min, angle, power, power per mass, stiffness); `plot.js` if any graph is drawn; `controls.js`; `dom.js` (`el()`, `svg()`); the floating calculator; Lock In; Fresh start; video spaces (B5).
- **One kit addition: `kinematics.js` gains two pure functions** (no lab names; `test-kinematics.mjs` grows):
  - `heightFromAirtime(t, g = G)` → g t²/8: the height reached by an object that leaves a level straight up and comes back to it after time t
  - `launchFromAirtime(t, g = G)` → g t/2: its launch speed
  - Tests: `heightFromAirtime(t) === peakHeight(launchFromAirtime(t), g)` and `airtime(launchFromAirtime(t), g, 0) === t`, for several t; `heightFromAirtime(1.24)` ≈ 1.8836.
  - The header comment's "Projectiles" list gains both lines.
- **No new engine for the physics:** W = Fd cos θ, KE, GPE from a chosen zero, ½kx², the hit ledger and the power formulas are one-line formulas in the lab's `logic/model.js`, as in Speed Without Pedals.
- **Percent answers:** a `number` item with a visible "%" after the box (as Speed Without Pedals); no new ask type.
- **Generated prompts** use an `an(n)` helper ("an 18° pitch", "an 80 kg skier", "an 8.0-minute hike", "an 11 m/s skier"), as Soft Landings' fix N1 added.
- **Reference labs:** Speed Without Pedals (`learning-lab/speed-without-pedals/`) for the unit's architecture, the energy bars and percent boxes; Soft Landings (`learning-lab/soft-landings/`) for Ski styling, the Ski back link, Cinder Peak's notes and the gear sled.

## B3. Interactive activity requirements

**A rule for every bench (from the Soft Landings review, I1):** no bench, preset, readout, announcement or drawing description shows the value an unanswered guided item asks for. Where a bench state matches an item's inputs, its bar or readout is drawn to scale but its number shows "?" until that item is answered; presets never use an item's numbers. The implementer lists, per bench, the item inputs it can reach, and `test-halfpipe.mjs` checks the rule for each.

| Interactive | Controls (and keyboard) | Live updates | Computed from the model | Presets | Hidden until answered | Graded? | Reduced motion |
|---|---|---|---|---|---|---|---|
| **Work bench** (L1) | force 0–1000 N, distance 0–30 m, angle 0–180° (sliders with typed boxes; step 5 for N and degrees, 1 for m); scene: pipe floor / level deck | force and motion arrows on the scene; the F cos θ shading; W with its sign and the words positive / negative / zero | W = Fd cos θ | the sled pull (worked example); the snow's push on the floor (699 N, 90°); snow friction on 10 m (35.0 N, 180°); gravity on 10 m of the hike (108°); **gravity on the floor (72°) unlocks after `wk-angle`** | the 72° preset (until `wk-angle`); W for 735 N, 20 m, 72° (`wk-pitch`); 35.0 N, 20 m, 180° (`wk-fric`) | no | static |
| **Energy bench** (L2) | the skier's height on a wall (0–6.7 m, slider and arrow keys) or an airtime (0.4–2.0 s, step 0.1); speed 0–15 m/s (step 0.5); zero level (flat / deck); the bumper's squeeze 0–8 cm (step 0.5) | the pipe's cross-section with the skier and the zero line; bars for KE, GPE (below zero allowed) and the bumper's energy, with values; the height above the coping for an airtime | ½mv², mgh from the chosen zero, ½kx² (k = 40 000 N/m), `heightFromAirtime` | the worked example (3.0 m, 8.0 m/s, 2.0 cm); 0.8 s and 1.6 s hits (the predict) | KE at 12.0 m/s (`en-ke`); GPE at 6.7 m (`en-gpe`); the flat's GPE with the zero at the deck (`en-zero-flat`); the bumper at 3.0 and 6.0 cm (`en-spring`, `en-spring-stop`). (The slider can't reach 1.24 or 1.91 s.) | no | static |
| **Hit-by-hit ledger** (L3) | first hit's airtime 0.8–1.6 s (step 0.1); Pump switch; curve push 800–2000 N, flat push 500–900 N (step 50), extension 0.20–0.50 m (step 0.05); μ 0.023–0.139 (step 0.001; 0.05 marked "the model's value", the ends "F15's measured range"); the rest 0–5000 J (step 25); step back / forward through 7 hits (buttons and arrow keys); Run | the pipe side-on (7 hits, 20 m apart, each 6.18 m lower) and in cross-section; at the chosen hit an `energybars.js` chart (before: KE at the flat; in: gravity along the pitch, the legs; out: snow friction, the rest; after); each hit's height above the coping and airtime, drawn to scale | the A5 ledger: pitch mg × 20 sin 18°; legs (F_curve − F_flat) × extension; friction μ mg cos 18° × 25 m; the next hit's height from the KE left | steady hits (1.2 s, pumping 360 J, the rest set so the hits stay 1.2 s); no pump; "big pump" (1800/700/0.40 = 440 J) | the rest's value in the steady preset (`co-missing`, until answered); the no-pump hit's airtime and height (`pu-coast`); a 600 J pump's next height (`co-next-h`); the flat KE for 1.2 s (`co-need`) | no | Run steps without animation |
| **Climb bench** (L4) | body mass 45–100 kg, gear 0–15 kg, power 50–400 W, climb 10–600 m, efficiency 10–25% | climbing rate (m/s and m/h), time to the top, W/kg, food energy; reference lines: 3.1 W/kg (F19, "one athlete's climbing average in one race") and 532 m in 27:15 (F18, "the elite group's average in one simulated race") | P = m g v_up; t = mgh ÷ P; W/kg by body mass; energy in = out ÷ efficiency | the worked example (64 + 16 kg, 20.0 m, 5.0 min); Skiers A and B; F18's 532 m | the hike's W/kg and food (`pw-wkg`, `ef-food`); 239 W for 75 kg (`sk-wkg`); 1500 W in / 240 W out (`ef-calc`, `ef-heat`) | no | static |

- **No drawn tricks.** The skier is drawn upright, flying straight up from the coping and back (A3). No spins, flips or grabs (the Soft Landings review's I2).
- Every drawing is from the model, and no drawing decides a result. Each interactive states its model beside it (disclaimer 7).

## B4. Progress, XP and reporting

- **Question kinds** (`halfpipe:<kind>`, lowercase): every id in A7, the practice kinds `p-wk`, `p-ke`, `p-air`, `p-spring`, `p-hit` and `p-cl`, and the 16 final ids.
- **Skills:** each kind maps to the full skill id of its A7 "Skill" column (`phys1.<topic>.<skill>`). Practice kinds: `p-wk` → work and sign-of-work; `p-ke` → kinetic-energy; `p-air` → potential-energy; `p-spring` → elastic-energy; `p-hit` → conservation; `p-cl` → climbing-power.
- **Practice keys:** generated sheets get a question key so new numbers count as new questions.
- **`content/classes/activities.mjs`:** a `HALFPIPE` map and the activity entry (type `lab`, status `live`, access `public`, `sport: 'ski'`, home `phys1.conservation-of-energy`, the four routes, summary, objectives, tracking `{ gameId: 'halfpipe', questions: HALFPIPE }`). Then `build-classes.mjs` and `build-catalog.mjs`.
- **`supabase/rewards.sql`:** a `reward_activities` row for `halfpipe` ('Halfpipe Energy Ledger', 'lab', 'phys1', in the same form as Soft Landings'), and `('halfpipe.final', 'halfpipe', 'Halfpipe Energy Ledger: Superpipe Energy Analyst', array[the 16 final ids])` in `reward_assessments`.
- **`supabase/mistakes.sql`:** the plain name of every new misconception code (`build-mistakes.mjs`).
- **`scripts/check-site.mjs`:** the `LABS` entry (`course: 'phys1'`, the Ski sport), the B6 disclaimers, the topic → lesson link check for all four routes (Ski topic pages), and the kit-coupling list.
- **Knowledge base:** `build-knowledge-base.mjs`, and a row in `curriculum/ski-research/used-concepts.md`: "Halfpipe energy: the superpipe's drop-in and pitched floor (work), height from airtime, the gear sled's bumper (elastic energy), the hit-by-hit ledger with pumping, the hike back up and a ski-mountaineering race (power, W/kg, efficiency) | Halfpipe Energy Ledger (Physics, Unit 4)". Move "ski jumping and halfpipe geometry" in "Not yet used" to note the halfpipe's energy angle is used.
- **`curriculum/ski-research/cinder-peak.md`** (proposed; this spec doesn't edit it): add to "The mountain" the superpipe's fixed numbers (6.7 m walls, 18° pitch, 150 m, 20 m coping to coping, quarter-circle transitions of radius 6.7 m with a 6.6 m flat, hits 20 m apart), and to "Shared numbers" a row "Gear sled bumper | 40 000 N/m (fictional, not a setting) | U4 | U5 (Soft Landings' springy bumper) | this spec A10". Soft Landings' springy bump (54 J at the squeeze) would compress it 5.2 cm, so nothing in Soft Landings changes.
- **The report:** accuracy by lesson, slips by misconception (grouped: work, angles and signs · speeds from energy · airtime and heights · zero levels · springs · bar charts and losses · pumping · power and W/kg · efficiency · units), the written answers, and buttons to revisit.

## B5. Visual and accessibility requirements

- **Palette:** the site's dark lab palette with the Ski styling.
- **Art:** an original line drawing of the superpipe, in cross-section (deck, coping, two quarter-circle transitions, the flat) and side-on down its length (the 18° pitch, 7 hit marks), with a simple upright skier figure and the crew's gear sled by the deck. No photos, so no licensing question.
- **Charts:** energy bar charts by `energybars.js` (description and table alternative built in); any graph by `plot.js`, with labels and units.
- **Signs and directions:** positive and negative work and below-zero GPE are written with "+" and "−" and words, never colour alone. Work in and work out differ by position, label and outline (the kit's solid/dashed), not colour alone. A "+" arrow shows the positive direction on the work bench.
- **Units in answer boxes:** each quantity box shows the expected kind; percent boxes show "%".
- **Video spaces** (`docs/VIDEO-SPACES.md`; proposed, since Soft Landings has none): one per lesson, added to `learning-lab/video-spaces/spaces.js` with `onPage: videoSpaces('halfpipe')` in `main.js`:
  - `#dropin`: "A skier drops into a halfpipe. Watch for: where do they speed up, and where does the wall stop pushing them along?"
  - `#energy`: "A straight air above the coping, filmed side-on with a timer. Watch for: count the airtime; how high does that make the hit?"
  - `#hits`: "A full run, filmed from the deck. Watch for: the crouch across the flat and the extension up the wall."
  - `#climb`: "A hike up the pipe (or a skin track), timed between two markers. Watch for: how long does each metre of height take?"
  - Film ideas only; no real athlete is named, and nothing invites students to film themselves riding a pipe.
- Everything else per `teaching-framework.md` §5: keyboard, labels, `aria-live` feedback, reduced motion, 390 px with no sideways scroll, 44 px targets.

## B6. Disclaimers to enforce

check-site must find all seven strings, word for word, in the lab:
1. "This lesson is physics, not instruction or safety advice. Real terrain-park features are designed, built and inspected by trained park crews. Never test a landing, a speed or a trick because of a calculation here."
2. "The heights and speeds here are model outputs, not targets. The airtimes come from published studies of elite riders."
3. "Cinder Peak and its park are made up for this lesson. The superpipe's size follows the FIS's published World Cup measurements, and the airtimes come from published research on elite riders; every other number is a classroom number."
4. "Some of the research here measured snowboarders. The pipe and the physics are the same for skiers."
5. "The spring stiffness and power numbers are classroom numbers, not equipment settings or training plans. Skis and bindings are set up by qualified technicians."
6. "Ski mountaineering happens in the mountains. Nothing here is advice about where, when or how to climb; that takes training and avalanche education."
7. "The model follows the skier as one 75 kg point moving across the pipe, with snow friction of 0.05 × the snow's push, pumping as work the legs add each hit, no air drag in flight, and g = 9.8 m/s². Real runs are messier."

Disclaimer 1 shows on every mission and on the Drop-in Board. Disclaimer 2 is beside every airtime, height or speed from research (the energy bench, the ledger, Lesson 2's airtime concept) and on the board. Disclaimer 3 is on the opening screen and the board. Disclaimer 4 is beside every item and concept that uses F5–F12 data, and on the board. Disclaimer 5 is beside the bumper (Lesson 2) and the climb bench, and on the board. Disclaimer 6 is on Lesson 4 and beside the board's skin-track block. Disclaimer 7 is beside every interactive.

## B7. Acceptance criteria

1. Every A10 value is recomputed by `scripts/test-halfpipe.mjs` from the lab's model (through `kinematics.js`, including the new `heightFromAirtime` and `launchFromAirtime`, and `energybars.js`), and matches.
2. Every question in every lesson, practice sheet and final round is well formed: it accepts its own answer (typed with a unit, and at its three-figure rounding), rejects every trap with the right code, and no trap sits in the answer's window.
3. `kinematics.js`'s two new functions pass their tests, and every existing kit suite still passes; the kit names no lab.
4. Signs: −700 J is accepted for `wk-fric` and +700 isn't; `en-zero-flat` accepts −4920 J; `en-spring-stop` accepts 6.0 cm and 0.060 m.
5. All 14 unit skills are tracked: `questionKinds()` covers every skill in A2, and `activities.mjs` maps every kind.
6. The four Ski topic pages link to the four routes, with Halfpipe Energy Ledger listed first; the MTB topic pages list it under "Also in Skiing".
7. The hit-by-hit ledger matches A5: the steady preset keeps 1.2 s hits (in = out with `energybars.ledger` balanced); with no pumping the next hit is 1.27 m above the coping (1.02 s); with 600 J it's 2.09 m.
8. The B3 rule holds: for each bench, every reachable state that matches an unanswered guided item's inputs shows "?" for that value (tested).
9. The seven disclaimers appear where B6 says, and check-site enforces them.
10. The final: 16 items, four rounds with A10's numbers, pass at 13 of 16 first tries; the `halfpipe.final` assessment row lists the 16 ids.
11. The Drop-in Board prints on one Letter page in black from saved answers, with no recalculation.
12. Generated prompts use "an" before 8, 11 and 18 (tested over every practice sheet and final round).
13. `node scripts/check-site.mjs` and every offline suite pass, including `test-sports` (Ski coverage) and `test-video-spaces` if the spaces are added.
14. Accessibility: every interactive works by keyboard; charts have descriptions and tables; feedback is announced; reduced motion shows static frames; no sideways scroll at 390 px; touch targets ≥ 44 px.

## B8. Non-goals

- **Not technique or speed advice:** the pumping model counts work; it doesn't teach how or when to pump, and its forces are labelled fictional. No speeds, heights or tricks are recommended; the heights are model outputs (disclaimer 2).
- **Not park building:** the pipe's numbers are the FIS's published measurements, used as context; nothing here sizes, shapes or judges a real pipe (F2 and F3 are context only).
- **Not equipment advice:** the bumper's stiffness is fictional and belongs to a gear sled; no ski, binding, wax or boot settings.
- **Not training or mountain advice:** watts, W/kg and food energy compare physics, not fitness targets; no route, timing or avalanche decisions (disclaimer 6).
- **Not the landing's force:** the landing is only part of "the rest"; impact, impulse and equivalent fall height are Unit 5 (Soft Landings).
- **Not projectile motion:** the flight is only straight up and down, to turn an airtime into a height; trajectories and landing zones are Unit 2 and the planned "Kicker Air Time" tool.
- **Not circular motion:** why the snow pushes harder in the curve is said in words; the numbers are Unit 6's.
- **No air drag** in any calculation; it is part of "the rest".

---

## Open questions for the owner (Gate B)

1. **The ledger's method.** The spec *finds* "the rest" of a hit's losses (≈ 4030 J: the landing, air drag, the extra friction in the curves) from the steady 1.2 s airtimes, so the student infers it like an analyst. The brief's version, "given every loss, find what the legs must add", is kept as `co-bars` and the final's `f-co-bars`. Keep this (the default), or make the brief's version the main one?
2. **The pumping numbers.** (1600 − 700) N × 0.40 m = 360 J a hit, fictional, from F7 (snowboard) and F14 (skateboard). Its structure (push out hard, crouch against a smaller push) is the same physics as Speed Without Pedals' pump; the halfpipe's differences are the pitch, the flight and the airtime measurement (brief §4). OK?
3. **The bumper's stiffness, 40 000 N/m** (the brief suggested 20 000 N/m at 5 cm). Approve it as a Cinder Peak shared number owned by this unit (B4 proposes the `cinder-peak.md` rows)?
4. **F18's climb: 532 m** (its Methods) rather than 523 m (its abstract). Keep 532 m (the default)?
5. **Needs research:** whether F19's "3.1 Watt/kg" divides by the athlete's body mass (69 kg) or by body + gear. The spec only shows it as a reference line and compares W/kg values; it never converts 3.1 W/kg to watts. Research could settle it before the lab ships.
6. **Video spaces for a Ski lab.** Soft Landings has none; the physics course's rule asks for at least one per unit. The spec proposes four (B5). Do you have, or want, halfpipe and skin-track clips, or should Ski labs stay without spaces?
7. **Careers.** The brief's terrain-park-worker listing has expired, so the careers card uses the FIS event roles (F3, F4) and BLS's exercise physiologist. **Needs research** if you want a live park-crew or snowcat-operator listing.
8. **Kicker Air Time** (brief §11.5). The lab uses airtime only to get a height (straight up and down). Keep that, with "Kicker Air Time" kept separate (the default)?
9. **Disclaimer 1** uses Soft Landings' shared park wording word for word (as `cinder-peak.md` asks), not the brief's halfpipe-specific sentence ("Halfpipes are built and maintained by trained park crews. Never try a drop-in, a height or a trick…"). OK?
10. **Standards** were copied from the confirmed MTB and Soft Landings specs and not re-read for this draft. Re-read them at implementation, or accept as confirmed?
