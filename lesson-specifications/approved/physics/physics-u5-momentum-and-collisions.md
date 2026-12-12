---
slug: physics-u5-momentum-and-collisions
sport: mtb
stage: spec
status: approved
approved_by: owner
approved_on: 2026-12-11
addendum_1: 'Review fixes approved in chat 2026-12-12: "approve fixes B1, I1, N1, N2, N3, N4, N5, N6, N7" (reports/physics-u5-momentum-and-collisions-review.md). The changed text is marked *(Addendum 1)* and listed at the end.'
approval_note: 'Approved in chat (Gate B): "approve the Two Bodies spec". Approved as written; the four open questions keep their drafted defaults: Two Bodies first on the MTB topic pages (Soft Landings under "Also in Skiing" there), the final covers 12 of 13 skills, Lesson 2 keeps the drop study''s 90.3 kg, and the cart bench test is kept.'
previous: curriculum/mtb-research/physics-u5-momentum-and-collisions.md
---

# Lesson specification: Two Bodies

**Mathlete MTB · Physics · Unit 5: Momentum, Impulse, and Collisions**

> Built from the approved research brief (`previous` above). Gate A was approved 2026-12-11 ("approve Two Bodies").
>
> **Rules:**
> - Follow `curriculum/mathlete-philosophy.md`, `curriculum/teaching-framework.md`, the physics rules in `product-specs/physicsCourseBlueprint.md` §3, and the MTB limits in `curriculum/mtb-research/README.md`: no riding, setup, trail-building or training advice.
> - Every answer is computed and checked (§A10).
> - Real-world claims come only from the brief's verified facts, cited by ID (F1–F15). R1–R6 (the runner-up's helmet tests) aren't used.
>
> **Part A is the educational content and Part B is the software requirements.** Educators review Part A; the implementer builds both.
>
> **Authoring decisions** (the owner can overrule any at Gate B):
> - **The lessons follow the course map's order:** Momentum and Impulse → Impact Time and Force → Conservation of Momentum → Center of Mass. The story builds the answer to one question in that order: *how does the bike clear a box the center of mass can't?*
> - **Two data sets carry the lab** (A5): the 1995 bunny-hop study (F1–F8) for Lessons 1, 3 and 4, and the 2015 drop-off study (F9–F15) for Lesson 2. Lesson 2 uses the drop study's own system (weight 884.8 N, F13), so its numbers are the study's, not the test pair's.
> - **The brief's classroom numbers are kept** (rider 75 kg, bike 12 kg, 4.6 m/s, airtime 0.48 s, box 0.33 m). Every one was recomputed (A10). **One change from the brief:** the in-air pull (Lesson 3) starts at the hop's own center-of-mass launch speed, 2.35 m/s, not a round 2.0 m/s. At 2.0 m/s the pair's momentum (174 kg·m/s) and kinetic energy (174 J) are the same number, which would hide the momentum-vs-energy mistake. The script caught this.
> - **A lab bench test** (fictional): to measure a pull without gravity in the way, the lab puts the rider and the bike on two low-friction carts. It gives Lessons 1 and 3 a clean one-dimensional pull before the in-air version.
> - **Lesson 2's stop time is a labelled model value** (0.12 s, and a 0.11 s triangle). The study published peaks, not force curves (F11). The brief's A5 shows a triangle with the study's peak lasts about 0.11 s, which agrees.
> - **Units are SI, and every number answer carries its unit** (blueprint §3). `quantity.js` already has every kind needed (mass, momentum and impulse, force, energy, velocity, length, time, angle), so **the kit doesn't change.** Five ratio answers are plain numbers.
> - **Number answers are accepted within ±1%** (at least ±0.01), and the lesson asks for three significant figures. Every key's three-figure rounding lands inside its window (A10).
> - **The final has 12 items, three per lesson.** Pass: **10 of 12** on the first try (83%). It covers 12 of the 13 skills; `interaction-time` is tracked in Lesson 2.
> - **The guided items use different numbers from the worked examples**, and no bench prints a number a question asks for. Both rules come from the Soft Landings review (its finding I1).

---

# PART A: EDUCATIONAL CONTENT

## A1. Metadata

| Field | Value |
|---|---|
| Sport | Mathlete MTB (`mtb`) |
| Course | Physics (`phys1`) |
| Unit | 5: Momentum, Impulse, and Collisions |
| Lessons | 1. Two Momenta (`phys1.momentum-and-collisions`) · 2. Drop Test (`phys1.impulse-and-force`) · 3. Push and Pull (`phys1.conservation-of-momentum`) · 4. Clear the Box (`phys1.center-of-mass`) |
| Module name | **Two Bodies.** Lab id `two-bodies`. Checked 2026-12-11: no lab, lesson or file in `content/`, `learning-lab/`, `curriculum/`, `scripts/`, `docs/` or `lesson-specifications/` uses "two-bodies", "Two Bodies", "Larch", "Larch Hill", "Tamsin" or "Oduya". ("Kestrel" and "Jules Arden" were considered and are taken.) |
| Student role | Data analyst at the **Larch Hill Ride Lab** (fictional). **Tamsin Oduya** (fictional; they/them) leads the lab and asks the questions. The rider in the test data is "the test rider", not named. |
| The data | A digitized bunny hop over a 33 cm box (F1–F8) and force-platform landings from three drop heights (F9–F15), both from published studies and credited where shown. |
| Artifact | **Hop Report:** a one-page report that answers the lab's question (how the bike clears the box) from the student's saved answers (A9). |
| Estimated time | About 35 minutes per lesson (4 lessons), 20 minutes for the final and 10 for the Hop Report: about 2¾ hours |
| Levels | Foundation · Application · Challenge (stored as beginner, intermediate, advanced) |

## A2. Standards and learning objectives

**What was confirmed, and where:** the same pages Soft Landings confirmed on 2026-12-11 for this unit's skills:
- **AP Physics 1.** The course page on AP Central (https://apcentral.collegeboard.org/courses/ap-physics-1/course) lists **"Unit 4: Linear Momentum"**. No topic number is cited; the unit is benchmarked to AP Unit 4 as a whole. Center of mass is benchmarked to the same unit (unverified at topic level).
- **NGSS:**
  - **HS-PS2-2:** "Use mathematical representations to support the claim that the total momentum of a system of objects is conserved when there is no net force on the system." Its assessment boundary is "systems of two macroscopic bodies moving in one dimension". The cart test and the in-air pull fit it exactly; Lesson 3's 2-D items go beyond it, as physics courses do.
  - **HS-PS2-3:** "Apply science and engineering ideas to design, evaluate, and refine a device that minimizes the force on a macroscopic object during a collision." Here: why a longer stop (suspension and legs, F14) and a downslope lower the force. Its assessment boundary is "qualitative evaluations and/or algebraic manipulations", which is Lesson 2's level.
- **Common Core mathematics** (read 2026-12-08 on thecorestandards.org):
  - **HSA-CED.A.4:** "Rearrange formulas to highlight a quantity of interest, using the same reasoning as in solving equations."
  - **HSG-SRT.C.8:** "Use trigonometric ratios and the Pythagorean Theorem to solve right triangles in applied problems."
  - **HSN-VM.A.3 (+):** "Solve problems involving velocity and other quantities that can be represented by vectors."

| Lesson | Skill id | Objective (student-facing) | Standard |
|---|---|---|---|
| 1 | `phys1.momentum-and-collisions.momentum` | I can calculate the momentum of a rider, a bike and the pair, with its direction. | AP Physics 1 Unit 4; [HSN-VM.A.3 (+)](https://www.thecorestandards.org/Math/Content/HSN/VM/) |
| 1 | `phys1.momentum-and-collisions.impulse` | I can use J = FΔt = Δp to find the speed a push gives a rider or a bike. | AP Physics 1 Unit 4; [HSA-CED.A.4](https://www.thecorestandards.org/Math/Content/HSA/CED/) |
| 1 | `phys1.momentum-and-collisions.momentum-vs-energy` | I can show that a rider and a bike given equal and opposite momentum get very different kinetic energies. | AP Physics 1 Unit 4 |
| 2 | `phys1.impulse-and-force.interaction-time` | I can explain why spreading the same stop over more time means a smaller average force. | [HS-PS2-3](https://www.nextgenscience.org/pe/hs-ps2-3-motion-and-stability-forces-and-interactions); AP Physics 1 Unit 4 |
| 2 | `phys1.impulse-and-force.average-force` | I can calculate a landing's average force from Δp and Δt, including the ground's push that holds up the weight, and compare it with measured peaks. | AP Physics 1 Unit 4; [HSA-CED.A.4](https://www.thecorestandards.org/Math/Content/HSA/CED/) |
| 2 | `phys1.impulse-and-force.force-time-graphs` | I can find an impulse as the area under a force–time graph. | AP Physics 1 Unit 4 |
| 2 | `phys1.impulse-and-force.landing-slope` | I can explain, and calculate, why landing on a downslope means less momentum to stop than landing to flat. | [HS-PS2-3](https://www.nextgenscience.org/pe/hs-ps2-3-motion-and-stability-forces-and-interactions); [HSG-SRT.C.8](https://www.thecorestandards.org/Math/Content/HSG/SRT/) |
| 3 | `phys1.conservation-of-momentum.conservation` | I can use conservation of momentum to find a rider's velocity after they push or pull the bike. | [HS-PS2-2](https://www.nextgenscience.org/pe/hs-ps2-2-motion-and-stability-forces-and-interactions); AP Physics 1 Unit 4 |
| 3 | `phys1.conservation-of-momentum.collision-types` | I can tell an explosion, an elastic and a perfectly inelastic interaction apart, and find the kinetic energy gained or lost. | AP Physics 1 Unit 4 |
| 3 | `phys1.conservation-of-momentum.two-d` | I can solve a two-dimensional push between rider and bike by components. | AP Physics 1 Unit 4; [HSN-VM.A.3 (+)](https://www.thecorestandards.org/Math/Content/HSN/VM/) |
| 4 | `phys1.center-of-mass.find-com` | I can find the center of mass of a rider and bike. | AP Physics 1 Unit 4 |
| 4 | `phys1.center-of-mass.com-motion` | I can explain that the pair's center of mass moves as if every external force acted there, so pushes between rider and bike don't change it. | AP Physics 1 Unit 4 |
| 4 | `phys1.center-of-mass.com-in-air` | I can explain why nothing a rider does in the air changes the path of the center of mass, and use that to explain how the bike clears the box. | AP Physics 1 Unit 4 |

All 13 skills of the unit appear.

## A3. Prerequisite knowledge

| Needed | Taught in | How Two Bodies helps a student who lacks it |
|---|---|---|
| Projectile motion: time to the peak, peak height | Physics Unit 2 (`phys1.projectile-motion`; Frame by Frame) | Lesson 4 needs only two equations, t_peak = t_air/2 and h = v²/2g, both on the workbench with the hop's airtime. |
| Free fall: speed after a drop, v = √(2gh) | Physics Unit 2 (Frame by Frame, Lesson 4) | Lesson 2's first item asks for it, with the equation on the workbench. |
| Vectors and components with sine and cosine | Physics Unit 2 (`phys1.vectors`) | Lesson 2's slope item draws the velocity's two parts against the slope, and Lesson 3's 2-D items draw both components. |
| Newton's second and third laws; weight = mg | Physics Unit 3 (Newton's Laws of Motion) | Lesson 2's worked example draws the two forces on a landing pair (weight, the ground's push). Lesson 3 starts from "equal and opposite pushes". |
| Kinetic energy, ½mv² | Physics Unit 4 (Speed Without Pedals) | Lesson 1 puts ½mv² beside p = mv, and the comparison is the point. |
| A weighted average | Algebra 1 Unit 9 (The Split Report) | Lesson 4 opens with a balance beam: the heavier part pulls the balance point towards it. |

## A4. Real-world sport context

**The scenario.** The Larch Hill Ride Lab (fictional) studies riding with published data. Its lead, Tamsin Oduya (fictional), gives the student one question: *"A bunny hop has no ramp. The rider and bike leave the ground together, and their center of mass rises only about 28 cm. So how did the bike clear a 33 cm box?"* The student works through momentum, the landings that end every hop and drop, the pushes between rider and bike, and the center of mass. The Hop Report is the answer.

**What's real (from the brief):**
- **A bunny hop has no ramp:** it's "a jump (usually over an obstacle) performed by a mountain biker riding a bicycle in which there is no ramp or other means of launching the cyclist" (F1).
- **The study:** one skilled rider, "21 years, 185 cm and 75 kg", hopped a 33 cm high box (F1) on a "12.0 kg" mountain bike (F2), filmed side-on and digitized. The airborne phase lasted 0.476 s, between a pre-jump phase of 0.578 s and a post-jump phase of 0.340 s (F3). The pair moved forward at an average 4.6 m/s, and the horizontal speed didn't change through the hop (F4). The front wheel left 0.034 s before the rear, and both landed together (F5).
- **Two bodies:** "The early airborne data show the greater upward displacement of the 12.0 kg bike compared to a lesser downward displacement of the upper portion of the bike-rider system which had more mass" (F6). The authors' conclusion: "a downward movement of the upper body causes upward movement of the rest of the bike-rider system. This downward movement must be done prior to the vertical peak of the system's center of gravity" (F7). They expected "transfer of momentum within an airborne system" to be "a key element" (F8, worded by the authors as a likelihood).
- **The drop study:** eight riders (mean 76.6 kg) rode off a platform and landed on three force platforms from 29, 48 and 67 cm (F9, F10). The mean summed peak vertical forces were 5442, 6800 and 7878 N (F11), with the rear tire taking more than the front at every height (F12). That's 6.1, 7.6 and 8.9 times the combined rider-and-bike weight of 884.8 N (F13). Forces are "absorbed through both the suspension system and the rider", and "it is unknown how much" each took (F14). The test bike had 130 mm of suspension travel at each end (F15), described once, as research detail (disclaimer 2).
- The two universities and the ISBS proceedings are credited as the research, never as partners.

**Modeling assumptions (from the brief, A1–A10):**
- **A1:** g = 9.8 m/s².
- **A2:** two bodies, the rider (75 kg) and the bike (12 kg), each treated as one rigid body.
- **A3:** in the air, the pair's center of mass is a projectile; takeoff and landing are at the same height. Airtime 0.48 s gives a launch speed of 2.35 m/s and a rise of 0.282 m.
- **A4:** a drop-off is a free fall from the drop height; the horizontal speed doesn't change.
- **A5:** the stop after touchdown has a modelled duration (0.12 s, labelled), or is a triangle with the study's peak (about 0.11 s).
- **A6:** a downslope landing (a fictional 25° transition) stops only the velocity component into the ground.
- **A7:** in the air, no horizontal external force acts (no air drag). During a short push or catch between rider and bike, gravity's impulse is left out.
- **A8:** a "catch", where the rider's legs stop the bike moving relative to the body, is a perfectly inelastic interaction.
- **A9:** the rider's center of mass is 1.00 m and the bike's 0.45 m above the ground (fictional classroom numbers).
- **A10:** classroom rounding (75 kg, 12 kg, 4.6 m/s, 0.48 s, the peaks to three figures).
- **The lab bench test (fictional, this spec):** to see a pull with no gravity in the way, the rider and the bike sit on two low-friction carts on a level floor. Cart masses and friction are left out.

**Careers** (brief §8):
- Bioengineers and biomedical engineers, which BLS says includes "biomechanics engineers": they "combine engineering principles with sciences to design and create equipment, devices, computer systems, and software."
- Mechanical engineers: they "design, develop, build, and test mechanical and thermal sensors and devices."
- Named once, on the completion screen and in the Hop Report.

**Fictional elements:** the Larch Hill Ride Lab, Tamsin Oduya, the test rider's name and look, the cart bench test, the 25° transition, the center-of-mass heights, the stop times, every in-air push and catch, and the force–time traces (simulated from the model).

**Disclaimers** (the brief's §10, word for word; B6):
1. "This lab studies published measurements of a bunny hop and of drop-off landings. It isn't a guide to doing either. Don't try a hop, a drop or a landing because of a number here."
2. "The study bikes' suspension and tire details describe the research, not settings to copy."
3. "The stop time, the downslope landing and the center-of-mass heights are model values, not measurements."
4. "One rider (the bunny hop) and eight riders (the drops): what they measured, not what every rider does."
5. "The lab and its analyst are fictional; the data come from two published studies."

## A5. The central model

**The test pair** (A2, A10; from F1, F2, F4): rider **75 kg**, bike **12 kg**, together **87 kg**, rolling at **4.6 m/s**.

**The hop** (A3; from F1, F3):

| Quantity | Value | How |
|---|---|---|
| Airtime | **0.48 s** | F3's 0.476 s, rounded |
| Time to the center of mass's peak | 0.24 s | half the airtime (equal heights, A3) |
| Center of mass launch speed (up) | **2.35 m/s** (2.352) | g × 0.24 |
| Center of mass rise | **0.282 m** | 2.352² ÷ 19.6 |
| Horizontal distance in the air | 2.21 m | 4.6 × 0.48 |
| Momentum at takeoff | 400 kg·m/s forward, 204 kg·m/s up: **27.0° above horizontal** | 87 × 4.6; 87 × 2.35 |
| The box | **0.33 m** (F1) | above the 0.282 m rise: the puzzle |

**Rider and bike, pushing on each other** (A7, A8):
- **The cart bench test** (fictional): rider and bike start at rest on carts. The rider pulls the bike, which rolls towards them at **2.0 m/s**. The rider rolls the other way at **−0.32 m/s**. Momentum before and after is 0. The kinetic energy gained, **27.8 J** (24 J + 3.84 J), comes from the rider's muscles: an explosion.
- **Lesson 1's pull** (equal and opposite impulses, 30 N·s): the bike gets 2.5 m/s (37.5 J), the rider −0.4 m/s (6.0 J).
- **The in-air pull** (vertical; A7): just after takeoff both rise at 2.35 m/s (total 204 kg·m/s up). The rider pulls the bike up to **5.0 m/s**; the rider's body slows to **1.93 m/s** (1.926). Then the rider's legs **catch** the bike (A8) and they rise together at 2.35 m/s again: kinetic energy 289 J before the catch, 240 J after, **48.9 J** lost.
- **2-D push:** both moving (4.6, 1.0) m/s (forward, up). The rider pushes the bike to (5.6, −1.5) m/s. The rider goes to **(4.44, 1.40) m/s: 4.66 m/s at 17.5° above horizontal.**

**The center of mass** (A9; Lesson 4):
- Rider 1.00 m, bike 0.45 m above the ground: the pair's center of mass is at **0.924 m**.
- The rider shifts their body 0.30 m back: the pair's center of mass moves **0.259 m** back.
- **The tuck:** the rider pulls the bike 0.25 m closer to their body. The tuck can't move the center of mass (only gravity acts from outside) *(Addendum 1)*, so the bike rises **0.216 m** relative to it and the body drops **0.0345 m**. The 12 kg bike moves more than the 75 kg body, as F6 found. The wheels then peak at 0.282 + 0.216 = **0.498 m**, above the 0.33 m box. To clear it at all, the bike needs at least **0.048 m** more than the center of mass's rise.

**The drop study** (Lesson 2; F9–F13, A4, A5):

| Drop | Touchdown speed √(2gh) | Δp = m × v (m = 884.8 ÷ 9.8 = 90.3 kg) | Measured summed peak (F11) | × weight (F13) | Triangle with that peak covering Δp + weight (A5) |
|---|---|---|---|---|---|
| 29 cm | 2.38 m/s | 215 N·s | 5442 N | 6.15 | 0.117 s |
| 48 cm | **3.07 m/s** | **277 N·s** | 6800 N | 7.68 | 0.110 s |
| 67 cm | 3.62 m/s | 327 N·s | 7878 N | 8.90 | 0.107 s |

- **The 48 cm landing:** stopped in a modelled 0.12 s, the average net force is **2310 N**, and the ground's average push is 2310 + 884.8 = **3190 N**. The measured peak is about twice that: forces rise and fall, so the peak is above the average.
- **A stiffer stop** (0.06 s): the same Δp needs **4620 N** net, twice as much.
- **The triangle:** a trace rising to 6800 N and back over 0.11 s has area **374 N·s**. Take off the weight's impulse (884.8 × 0.11 = 97.3 N·s) and **277 N·s** is left: the Δp to stop. The model and the measurement agree.
- **The downslope** (A6, fictional 25°): the same touchdown velocity, 4.6 m/s forward and 3.07 m/s down (5.53 m/s, 33.7° below horizontal), meets the slope only 8.7° steeper than itself. Only **0.838 m/s** points into the ground. The momentum to stop drops from 277 N·s to **75.7 N·s**, **3.66 times less**.
- **Peaks grow slower than height:** from 29 to 67 cm the height is 2.31 times, but Δp is only √2.31 = 1.52 times and the measured peak 1.45 times.

**What's physically meaningful:** masses, times, heights and forces are positive. Momentum, impulse and velocity carry the sign of the stated positive direction (forward and up are positive; the cart test's positive is the bike's direction). Every speed is between 0 and 6 m/s.

**What the model leaves out** (said beside the benches): air drag, how the body bends (two rigid bodies), the real shape of the force curves, the real stop times, and how the forces split between the bike and the rider (F14).

## A6. Lessons: progressive teaching sequence

Every lesson ends with a written reflection, saved for the tutor and printed on the Hop Report.

### Lesson 1: Two Momenta (`phys1.momentum-and-collisions`)

1. **Hook:** "Tamsin plays the hop clip. 'The rider weighs 75 kg; the bike 12 kg. They roll in together at 4.6 m/s. Before they leave the ground, how much motion does each carry? And when the rider yanks the bike up, who gets the bigger kick?'"
2. **Objectives:** `momentum`, `impulse`, `momentum-vs-energy`.
3. **Concepts and explanations:**
   - **Momentum.**
     - *Simple:* p = mv. It points the way the velocity does, and its unit is kg·m/s. A system's momentum is the sum of its parts'.
     - *Advanced:* momentum is a vector. At takeoff the pair has a forward part (87 × 4.6) and an up part (87 × 2.35); its direction is tan⁻¹(up ÷ forward).
     - *Common errors:* computing ½mv² (`energy-for-momentum`); leaving the bike out (`forgot-bike`); using the pair for one body (`system-for-part`); averaging the masses (`averaged-masses`); the forward part for the up part (`horizontal-for-vertical`); the angle from the vertical (`angle-from-other-axis`).
   - **Impulse.**
     - *Simple:* a push F for a time Δt is an impulse J = FΔt, and it equals the change in momentum: J = Δp.
     - *Advanced:* N·s and kg·m/s are the same unit. A push between rider and bike gives each an equal and opposite impulse, so the lighter one changes speed more: Δv = J ÷ m.
     - *Common errors:* dividing F by t (`divided`); multiplying by the mass (`multiplied`); dividing by the wrong mass (`whole-system`, `forgot-bike`); giving both the same speed (`same-speed`).
   - **Momentum vs kinetic energy.**
     - *Simple:* p = mv; KE = ½mv². Momentum has a direction; energy doesn't.
     - *Advanced:* KE = p²/2m. With equal and opposite momentum, the lighter body has more kinetic energy: 75 ÷ 12 = 6.25 times more here.
     - *Common errors:* giving mv for KE (`momentum-for-energy`); leaving out the ½ (`no-half`); thinking equal momentum means equal energy (`same-p-same-ke`).
4. **Predict first:** "On the lab's carts, the rider pulls the bike. Each gets the same size of momentum, in opposite directions. Who gets more kinetic energy?" (The bike / The rider / The same.) It's revealed on the momentum bench.
5. **Worked example: a different pair.**
   - **Given:** a 68 kg rider on a 14 kg bike at 5.2 m/s.
   - **Each:** rider 68 × 5.2 = 353.6 kg·m/s; bike 14 × 5.2 = 72.8 kg·m/s.
   - **Together:** 353.6 + 72.8 = 426.4 kg·m/s, which is also 82 × 5.2.
   - **An impulse:** if the rider gives that 14 kg bike a 25 N·s pull, its speed changes by 25 ÷ 14 ≈ 1.79 m/s.
   - **In context:** the bike carries a sixth of the pair's momentum, but the same pull changes its speed five times as much as the rider's.
6. **Interactive activity: the momentum bench.**
   - Mass sliders for the rider (50–90 kg) and the bike (10–16 kg), a speed slider (3–7 m/s), and an impulse slider (0–40 N·s) for a pull between them on the carts.
   - It shows a momentum arrow for each body and the pair, and bars for each body's momentum and kinetic energy after the pull.
   - **Discovery:** the momentum bars stay equal and opposite; the energy bars don't.
7. **Guided practice:** `mo-p-rider`, `mo-p-bike`, `mo-p-total`, `mo-p-up`, `mo-angle`, `mo-dir`, `mo-j`, `mo-j-v`, `mo-pull-bike`, `mo-pull-rider`, `mo-ke-bike`, `mo-ke-rider`, `mo-compare`, `mo-write` (A7).
8. **Knowledge check:** `kc-mo-1`, `kc-mo-2`, `kc-mo-3`, `kc-mo-4`.
9. **Independent practice:** **"New pair"** (`p-mo-p`): a rider of 50–90 kg (steps of 5) on a bike of 10–16 kg (steps of 2) at 3.0–7.0 m/s (steps of 0.5) finds the pair's momentum. 324 sheets.
10. **Completion:** badge **Momentum Mapper**.

### Lesson 2: Drop Test (`phys1.impulse-and-force`)

1. **Hook:** "Every hop ends in a landing. Tamsin pulls up a study where eight riders rode off a platform onto force plates. 'At 48 cm the plates read 6800 N, almost eight times the weight of rider and bike. Where does a force like that come from, and what makes it smaller?'"
2. **Objectives:** `interaction-time`, `average-force`, `force-time-graphs`, `landing-slope`.
3. **Concepts and explanations:**
   - **The momentum a landing has to stop.**
     - *Simple:* falling from h, the pair hits the ground at v = √(2gh) (A4). The ground has to take that downward momentum, mv, away.
     - *Advanced:* the study gives a weight (884.8 N, F13), so the mass is W ÷ g = 90.3 kg. Only the vertical motion is stopped on flat ground; the pair keeps rolling forward.
     - *Common errors:* forgetting the square root (`no-root`); √(gh) (`no-two`); multiplying the weight by g (`weight-times-g`); using the weight as a mass (`weight-for-mass`); halving the change (`half-change`).
   - **Average force and interaction time.**
     - *Simple:* F_avg = Δp ÷ Δt. The same Δp over more time means less force.
     - *Advanced:* that's the net force. The ground also holds up the weight, so its average push is Δp ÷ Δt + W. Suspension and bent legs lengthen the stop (F14); a stiff stop in half the time doubles the force.
     - *Common errors:* multiplying by Δt (`multiplied`); giving the impulse for the force (`impulse-for-force`); leaving out the weight (`forgot-weight`); subtracting it (`weight-subtracted`); expecting the same force (`same-force`); thinking force goes with time squared (`squared-time`); dividing by the mass for "times the weight" (`mass-not-weight`).
   - **Force–time graphs.**
     - *Simple:* impulse is the area under the F–t graph.
     - *Advanced:* a triangle's area is ½ × peak × time, so its average force is half the peak. The ground's area includes the weight's impulse, W × Δt; take it off to get the Δp.
     - *Common errors:* the rectangle, not the triangle (`rectangle-not-triangle`); the peak for the average (`peak-for-average`); forgetting the weight's share (`forgot-weight`).
   - **Landing on a downslope.**
     - *Simple:* split the touchdown velocity into a part along the ground (kept) and a part into it (stopped) (A6).
     - *Advanced:* on a slope α below horizontal, with the path φ below horizontal, v⊥ = v sin(φ − α) = v_down cos α − v_fwd sin α. On flat ground (α = 0) it's the whole downward velocity.
     - *Common errors:* using the vertical part on a slope (`vertical-not-perpendicular`); using the part along the ground (`along-not-perpendicular`); using the whole speed (`whole-velocity`); subtracting for "how many times" (`difference-for-ratio`).
4. **Predict first:** "From 29 cm to 67 cm the drop is 2.3 times higher. Is the measured peak force about 2.3 times bigger, about 1.5 times, or about the same?" It's revealed on the drop bench (1.45 times; Δp grows by √2.3 ≈ 1.52).
5. **Worked example: the 29 cm drop.**
   - **Given:** rider and bike weigh 884.8 N (F13), so m = 884.8 ÷ 9.8 = 90.3 kg; drop 0.29 m; stopped in a modelled 0.12 s (A5).
   - **Touchdown:** v = √(2 × 9.8 × 0.29) ≈ 2.38 m/s down.
   - **Δp:** 90.3 × 2.38 ≈ 215 N·s.
   - **Average net force:** 215 ÷ 0.12 ≈ 1790 N. **The ground's average push:** 1790 + 884.8 ≈ 2680 N.
   - **In context:** the force plates measured a peak of 5442 N (F11), about twice this average. The force rises and falls, so its peak is well above its average.
6. **Interactive activity: the drop bench.**
   - Drop presets 29, 48 and 67 cm (F9), a stop-time slider (0.05–0.20 s), and a flat / downslope (25°) toggle.
   - It draws the pair dropping off the platform, the touchdown velocity's two parts against the ground (dashed along, solid into), and a simulated force–time triangle with a fixed area (Δp + W·Δt). It shows the study's measured peak for that height as a labelled line (F11; disclaimer 4).
   - **Discovery:** the same Δp spread over more time has a lower peak; on the downslope most of the velocity is kept.
   - It shows no Δp, force or v⊥ readouts (the questions ask for them).
7. **Guided practice:** `im-mass` (asked right after the workbench, before the prediction and the worked example *(Addendum 1)*), then `im-v`, `im-dp`, `im-favg`, `im-ground`, `im-peak-x`, `im-why-peak`, `im-stiff-x`, `im-stiff`, `im-area`, `im-area-net`, `im-area-avg`, `im-perp`, `im-slope-dp`, `im-slope-x`, `im-why`, `im-write`.
8. **Knowledge check:** `kc-im-1`, `kc-im-2`, `kc-im-3`, `kc-im-4`.
9. **Independent practice:**
   - **"New drop"** (`p-im-drop`): a drop of 0.20–0.80 m (steps of 0.05) gives the touchdown speed. 13 sheets.
   - **"New stop"** (`p-im-force`): 80–100 kg (steps of 5), a downward speed of 2.0–4.0 m/s (steps of 0.5), and a stop of 0.08, 0.10, 0.12 or 0.15 s give the average net force. 100 sheets.
10. **Completion:** badge **Impact Reader**.

### Lesson 3: Push and Pull (`phys1.conservation-of-momentum`)

1. **Hook:** "Tamsin freezes the clip just after takeoff. 'Nothing outside is pushing them sideways, and gravity pulls on both the same way. So when the rider yanks the bike up, the body has to go somewhere. Where?'"
2. **Objectives:** `conservation`, `collision-types`, `two-d`.
3. **Concepts and explanations:**
   - **Conservation of momentum.**
     - *Simple:* when rider and bike push only on each other, the total momentum before equals the total after (A7). On the carts it starts at 0; in the air it's the pair's.
     - *Advanced:* m_R v_R + m_B v_B = m_R v_R′ + m_B v_B′. If they end up moving together, v′ = total momentum ÷ total mass. Gravity changes both bodies' vertical speeds equally, so over a short push it's left out (A7).
     - *Common errors:* keeping the old velocity (`no-share`); giving the change for the velocity (`change-for-velocity`); dividing by the wrong mass (`one-mass`); averaging velocities (`averaged-velocities`); equal speeds (`same-speed`); the mass ratio upside down (`mass-ratio-flipped`); leaving out the bike (`forgot-bike`).
   - **Explosions, elastic and inelastic.**
     - *Simple:* momentum is conserved every time. Kinetic energy is gained in an explosion (from rest, the bodies are set moving in opposite directions by the muscles) *(Addendum 1)*, kept in an elastic interaction, and lost in an inelastic one.
     - *Advanced:* the most kinetic energy is lost when the bodies end up moving together (perfectly inelastic). The pull and the catch are opposites: the pull's energy comes from the muscles, and the catch's goes into the legs.
     - *Common errors:* giving the energy after for the energy lost (`after-not-lost`); the energy before (`before-not-lost`); one body's energy (`one-part`); thinking kinetic energy is conserved (`ke-conserved`); thinking momentum is created or lost (`momentum-lost`).
   - **Two dimensions.**
     - *Simple:* conserve the forward and the up momentum separately, then combine them.
     - *Advanced:* the rider's velocity after has size √(vₓ² + v_y²) and direction tan⁻¹(v_y ÷ vₓ) above horizontal. A sign matters: a bike pushed down gives the rider up-momentum.
     - *Common errors:* adding components (`added-components`); the angle from the vertical (`angle-from-other-axis`); using the velocities before (`velocities-before`); dropping a sign (`sign-dropped`).
4. **Predict first:** "Both are rising at 2.35 m/s. The rider pulls the bike up faster. Does the rider's body rise faster, rise slower, or keep 2.35 m/s?" It's revealed on the pull table.
5. **Worked example: the cart test.**
   - **Given:** rider 75 kg and bike 12 kg on carts, at rest. The rider pulls; the bike rolls towards them at 1.5 m/s (positive is the bike's direction).
   - **Before:** 0. **After:** 12 × 1.5 + 75 × v_R = 0, so v_R = −18 ÷ 75 = −0.24 m/s.
   - **Energy:** ½ × 12 × 1.5² + ½ × 75 × 0.24² = 13.5 + 2.16 = 15.66 J, all from the rider's muscles.
   - **In context:** equal and opposite momenta, very unequal speeds. That's why, in the air, the bike moves a lot and the body only a little (F6).
6. **Interactive activity: the pull table.**
   - Rider 50–90 kg, bike 10–16 kg, and the bike's velocity after the pull. Modes: carts (from rest) / in the air (both start rising at 2.35 m/s) / 2-D (both moving forward and up).
   - A before-and-after strip with momentum arrows, a total-momentum bar that stays level, and a kinetic-energy bar that rises after a pull and drops after a catch. The center-of-mass dot rides along (it comes back in Lesson 4).
   - **Discovery:** total momentum never changes; kinetic energy does.
   - It shows the totals as bars without numbers.
7. **Guided practice:** `co-recoil`, `co-ke-cart`, `co-type-pull`, `co-total-up`, `co-rider-up`, `co-catch`, `co-ke-before`, `co-ke-lost`, `co-type-catch`, `co-2d-x`, `co-2d-y`, `co-2d-mag`, `co-2d-angle`, `co-write`.
8. **Knowledge check:** `kc-co-1`, `kc-co-2`, `kc-co-3`.
9. **Independent practice:** **"New pull"** (`p-co-recoil`): a rider of 50–90 kg (steps of 5) and a bike of 10–16 kg (steps of 2) on carts; the bike rolls at 1.0–3.0 m/s (steps of 0.5); find the rider's velocity. 180 sheets.
10. **Completion:** badge **Pull Reconstructor**.

### Lesson 4: Clear the Box (`phys1.center-of-mass`)

1. **Hook:** "Back to the question. 'The pair's center of mass doesn't rise as high as the 33 cm box *(Addendum 1)*. The bike went over it. Did the rider break physics?'"
2. **Objectives:** `find-com`, `com-motion`, `com-in-air`.
3. **Concepts and explanations:**
   - **Finding the center of mass.**
     - *Simple:* it's the mass-weighted average position: y_cm = (m_R y_R + m_B y_B) ÷ (m_R + m_B).
     - *Advanced:* the heavier part pulls it towards itself. If one part moves by d, the center of mass moves by its share of the mass times d.
     - *Common errors:* a plain average (`simple-average`); not dividing by the total mass (`no-divide`); giving the whole shift (`whole-shift`); using the other body's mass (`wrong-body`).
   - **How the center of mass moves.**
     - *Simple:* the center of mass moves as if all the mass were there and every outside force pushed there.
     - *Advanced:* its velocity is total momentum ÷ total mass. Pushes between rider and bike cancel, so a pull or a tuck can't change it; only the ground and gravity can. So when the rider pulls the bike 0.25 m closer, the bike rises and the body drops, and 12 × (bike's move) = 75 × (body's move).
     - *Common errors:* averaging velocities (`averaged-velocities`); one body's velocity (`one-part`); thinking a push between them moves it (`internal-moves-com`).
   - **In the air.**
     - *Simple:* in the air only gravity acts from outside, so the center of mass follows one parabola, set at takeoff.
     - *Advanced:* the rise is v_up² ÷ 2g, and the time to the peak is half the airtime (equal heights, A3). Both are set at takeoff by the center of mass's upward speed. (That the bike can still rise higher than the center of mass is the prediction's answer, so it's said only after the reveal, in the discovery below *(Addendum 1)*.)
     - *Common errors:* the whole flight for the time up (`full-flight`); forgetting the 2 (`no-two`); not squaring (`no-square`); using the center of mass's rise for the bike's (`com-for-bike`); using the whole box (`whole-box`); thinking the tuck changes the parabola (`tuck-changes-path`).
4. **Predict first:** "The pair's center of mass rises less than the 33 cm box. Can the bike's wheels rise higher than the center of mass does?" (Yes, if the body moves down / No, never / Only with more speed.) It comes after `cm-peak-t`, `cm-vup` and `cm-rise`, on its own card, and it's revealed on the hop strobe *(Addendum 1)*.
5. **Worked example: where's the middle?**
   - **Given:** a 68 kg rider with their center of mass 0.98 m up; a 14 kg bike at 0.45 m.
   - **Weighted average:** (68 × 0.98 + 14 × 0.45) ÷ 82 = (66.64 + 6.3) ÷ 82 ≈ 0.890 m.
   - **In context:** the bike is low and light, so it pulls the center of mass down only a little, from 0.98 to 0.89 m.
6. **Interactive activity: the hop strobe.**
   - The hop in strobe frames every 0.04 s (the dot; the figures every 0.08 s, *approved deviation 2026-12-12*), with a stick-figure rider, the bike and a center-of-mass dot over the 0.33 m box. Buttons: "No tuck", "Tuck" (the bike pulled 0.25 m closer before the peak).
   - The dot follows the same parabola in both; with "Tuck", the wheels pass over the box and the body dips slightly.
   - **A balance beam** above it: the two masses and their heights, and the balance point moves.
   - **Discovery:** whatever the rider does, the dot doesn't leave its parabola; the bike rises by moving relative to it. The bike can rise higher than the center of mass if the body moves down: the study's own conclusion (F7), which must happen before the center of mass peaks.
   - It shows no heights or times as numbers (the questions ask for them).
7. **Guided practice:** `cm-height`, `cm-back`, `cm-vel`, `cm-after`, `cm-force`, then `cm-peak-t`, `cm-vup`, `cm-rise` (their own card, before the prediction *(Addendum 1)*), then `cm-clear`, `cm-tuck`, `cm-in-air`, `cm-write`.
8. **Knowledge check:** `kc-cm-1`, `kc-cm-2`, `kc-cm-3`.
9. **Independent practice:** **"New pair, new middle"** (`p-cm-two`): a rider of 50–90 kg (steps of 5) with their center of mass at 0.90–1.10 m (steps of 0.05), and a 10–16 kg bike (steps of 2) at 0.45 m, give the pair's center of mass height. 180 sheets.
10. **Completion:** badge **Box Clearer**.

## A7. Question bank (every question)

- **Number answers** are typed with their unit ("345 kg·m/s", "277 N·s", "3190 N", "0.924 m", "17.5°"). They're accepted within ±1% (at least ±0.01) in any unit of the right kind: N·s and kg·m/s are the same kind. One exception: `cm-clear` (0.048 m) is accepted within ±0.002 m, because ±0.01 would be ±21% *(Addendum 1)*. The prompt asks for three significant figures where the answer isn't exact.
- **Ratios** (`im-peak-x`, `im-stiff-x`, `im-slope-x`) are plain numbers, with the same window.
- **Missing units** get "Add the unit (for example kg·m/s)." and aren't counted as a try. **A unit of the wrong kind** is wrong, with code `wrong-unit`.
- **Signs:** where a prompt names a positive direction, the sign is part of the answer.
- **Rounded model values:** where a prompt shows a rounded value (2.35 m/s, 3.07 m/s, 90.3 kg), the key is computed from the value shown, and A10 checks it's within the window of the exact one.
- Every drawing or graph an item refers to is on screen with it.
- **Articles:** generated prompts use "an" before a number read with a vowel sound ("an 80 kg rider", "an 18 kg bike"), including the final's `{m_R} kg` templates *(Addendum 1)*.

### Lesson 1: Two Momenta

| ID | Skill | Level | Type | Prompt | Answer | Hints (1 → 3) | Solution | Traps (value → code → feedback) |
|---|---|---|---|---|---|---|---|---|
| `mo-p-rider` | momentum | Foundation | quantity | The test rider (75 kg) rolls in at 4.6 m/s (F1, F4). The rider's momentum? | 345 kg·m/s | 1. p = mv. 2. Just the rider. 3. 75 × 4.6. | 75 × 4.6 = 345 kg·m/s. | 793.5 → `energy-for-momentum` → "That's ½mv², the kinetic energy." · 400.2 → `system-for-part` → "That's rider and bike together. Just the rider." · 16.3 → `inverted-rate` → "Multiply mass by speed." |
| `mo-p-bike` | momentum | Foundation | quantity | The 12 kg bike at the same 4.6 m/s (F2). Its momentum? | 55.2 kg·m/s | 1. p = mv. 2. The bike's mass. 3. 12 × 4.6. | 55.2 kg·m/s. | 345 → `wrong-body` → "That's the rider's. Use the bike's 12 kg." · 127 → `energy-for-momentum` |
| `mo-p-total` | momentum | Application | quantity | The pair's total momentum? | 400 kg·m/s (400.2) | 1. Add the two. 2. Or use the total mass. 3. 87 × 4.6. | 345 + 55.2 = 400.2 kg·m/s. | 345 → `forgot-bike` → "Add the bike's 55.2." · 200 → `averaged-masses` → "Add the masses; don't average them." |
| `mo-p-up` | momentum | Application | quantity | At takeoff the pair's center of mass is rising at 2.35 m/s. The pair's upward momentum? | 204 kg·m/s (204.45) | 1. Only the up part. 2. The whole pair rises. 3. 87 × 2.35. | 87 × 2.35 ≈ 204 kg·m/s. | 400 → `horizontal-for-vertical` → "That's the forward part. Use the 2.35 m/s up." · 176 → `forgot-bike` |
| `mo-angle` | momentum | Challenge | quantity | At takeoff the pair has 400 kg·m/s forward and 204 kg·m/s up. The momentum's direction, in degrees above horizontal? | 27.0° | 1. The two parts are legs of a right triangle. 2. tan θ = up ÷ forward. 3. tan⁻¹(204 ÷ 400). | tan⁻¹(204/400) ≈ 27.0°. | 63.0 → `angle-from-other-axis` → "That's from the vertical. Measure from the horizontal." |
| `mo-dir` | momentum | Foundation | choice | Which way does the pair's momentum point at takeoff? Options: up and forward, 27° above horizontal; straight up; straight forward; it has no direction. | up and forward, 27° above horizontal | 1. Momentum points like the velocity. 2. They move forward and up. 3. Use both parts. | Momentum is a vector; at takeoff it points 27° above horizontal. | straight up → `horizontal-for-vertical` → "They're still moving forward." · straight forward → `horizontal-for-vertical` → "They're rising too." · no direction → `vector-for-scalar` → "Momentum has a direction; energy doesn't." |
| `mo-j` | impulse | Foundation | quantity | In the final push before takeoff, the net upward force on the pair averages 680 N for 0.30 s (a model value). Impulse? | 204 N·s | 1. J = FΔt. 2. Multiply the average force by how long it pushes. 3. 680 × 0.30, in N·s. *(Addendum 1)* | 680 × 0.30 = 204 N·s. | 2270 → `divided` → "Multiply the force by the time." · 0.000441 → `inverted-rate` |
| `mo-j-v` | impulse | Application | quantity | That 204 N·s on the 87 kg pair, from no upward speed. Their upward speed after? | 2.34 m/s (2.345) | 1. J = Δp = mΔv. 2. Δv = J ÷ m. 3. 204 ÷ 87. | 204 ÷ 87 ≈ 2.34 m/s: the hop's launch speed, near enough. | 17 700 → `multiplied` → "Divide the impulse by the mass." · 2.72 → `forgot-bike` → "The whole pair rises: 87 kg." · 0.426 → `inverted-rate` |
| `mo-pull-bike` | impulse | Application | quantity | On the lab's carts, at rest, the rider gives the 12 kg bike a 30 N·s pull. The bike's speed after? | 2.5 m/s | 1. Δv = J ÷ m. 2. The bike's mass. 3. 30 ÷ 12. | 30 ÷ 12 = 2.5 m/s. | 360 → `multiplied` · 0.345 → `whole-system` → "Only the bike gets this impulse." |
| `mo-pull-rider` | impulse | Challenge | quantity | The bike pulls back on the rider with the same 30 N·s, the other way. The rider's velocity after, positive in the bike's direction? | −0.4 m/s | 1. Equal and opposite impulse: −30 N·s. 2. Divide by the rider's mass. 3. −30 ÷ 75. | −30 ÷ 75 = −0.4 m/s. | 2.5 / −2.5 → `same-speed` → "Equal impulses, not equal speeds: the rider is 75 kg." · +0.4 → (sign) |
| `mo-ke-bike` | momentum-vs-energy | Application | quantity | The bike at 2.5 m/s after the pull. Its kinetic energy? | 37.5 J | 1. KE = ½mv². 2. Square the speed first, then multiply by half the mass. 3. ½ × 12 × 2.5², in J. *(Addendum 1)* | ½ × 12 × 6.25 = 37.5 J. | 30 → `momentum-for-energy` → "That's mv, the momentum." · 75 → `no-half` → "KE has a ½." |
| `mo-ke-rider` | momentum-vs-energy | Application | quantity | The rider at 0.4 m/s the other way. Kinetic energy? | 6.0 J | 1. ½mv². 2. Speed squared; the sign doesn't matter. 3. ½ × 75 × 0.4². | ½ × 75 × 0.16 = 6.0 J. | 30 → `momentum-for-energy` · 37.5 → `same-p-same-ke` → "Same momentum, different energy." · 12 → `no-half` |
| `mo-compare` | momentum-vs-energy | Foundation | choice | After the pull, bike and rider have equal and opposite momentum. Which has more kinetic energy? Options: the bike: the same size momentum at a higher speed means more kinetic energy; the rider: more mass means more kinetic energy; the same: equal momentum means equal energy; neither has kinetic energy, because the momenta cancel. | the bike … | 1. KE = p² ÷ 2m. 2. Same p, smaller m. 3. 37.5 J vs 6.0 J. | The lighter bike has 6.25 times the energy. | rider → `heavier-more-ke` → "Speed counts twice in KE." · same → `same-p-same-ke` → "Equal momentum doesn't mean equal energy." · neither → `cancel-means-none` → "The momenta cancel; the energies add." |
| `mo-write` | momentum-vs-energy | Application | written | Tamsin asks: "When the rider and the bike push on each other, they get the same size of momentum. Why does the bike end up with most of the kinetic energy?" Explain with p = mv and KE = ½mv². Then reflect: where have you felt a light thing move a lot when you pushed against a heavy one? | — (rubric: equal and opposite impulses give equal and opposite Δp; the lighter bike's speed change is bigger, Δv = J/m; KE has v², so KE = p²/2m is bigger for the smaller mass) | 1. What's the same for both? 2. Whose speed changes more? 3. Square it. | A model answer is shown after submitting. | — |
| `kc-mo-1` | momentum | Foundation | quantity | An 80 kg rider at 5.5 m/s. Momentum? | 440 kg·m/s | 1. p = mv. 2. Multiply the mass by the speed. 3. 80 × 5.5, in kg·m/s. *(Addendum 1)* | 440 kg·m/s. | 1210 → `energy-for-momentum` · 14.5 → `inverted-rate` |
| `kc-mo-2` | impulse | Foundation | quantity | A 450 N push for 0.40 s. Impulse? | 180 N·s | 1. J = FΔt. 2. Multiply the force by the time. 3. 450 × 0.40, in N·s. *(Addendum 1)* | 180 N·s. | 1130 → `divided` |
| `kc-mo-3` | impulse | Application | quantity | That 180 N·s on 80 kg, from rest. Speed after? | 2.25 m/s | 1. Δv = J ÷ m. 2. Divide the impulse by the mass. 3. 180 ÷ 80, in m/s. *(Addendum 1)* | 2.25 m/s. | 14 400 → `multiplied` · 0.444 → `inverted-rate` |
| `kc-mo-4` | momentum | Foundation | choice | Which is a vector? Options: momentum; kinetic energy; mass; speed. | momentum | 1. Which needs a direction? 2. p = mv. 3. v has a direction. | Momentum has the velocity's direction. | the others → `vector-for-scalar` → "That has no direction." |

### Lesson 2: Drop Test

| ID | Skill | Level | Type | Prompt | Answer | Hints (1 → 3) | Solution | Traps (value → code → feedback) |
|---|---|---|---|---|---|---|---|---|
| `im-v` | average-force | Foundation | quantity | The middle drop is 48 cm (F9). Falling from rest, how fast is the pair moving down at touchdown? | 3.07 m/s (3.067) | 1. v = √(2gh). 2. 2 × 9.8 × 0.48. 3. Then the square root. | √(9.408) ≈ 3.07 m/s. | 9.41 → `no-root` → "That's v². Take the square root." · 2.17 → `no-two` → "It's √(2gh)." |
| `im-mass` | average-force | Foundation | quantity | The study's riders and bike weighed 884.8 N together (F13). Their mass? | 90.3 kg (90.29) | 1. W = mg. 2. m = W ÷ g. 3. 884.8 ÷ 9.8. | 884.8 ÷ 9.8 ≈ 90.3 kg. | 8670 → `weight-times-g` → "Divide the weight by g." · 884.8 → `weight-for-mass` → "That's the weight, in N." |
| `im-dp` | average-force | Application | quantity | 90.3 kg moving down at 3.07 m/s, stopped by the ground. Δp (the momentum the ground takes away)? | 277 N·s | 1. Δp = m × Δv. 2. From 3.07 m/s down to 0. 3. 90.3 × 3.07. | 90.3 × 3.07 ≈ 277 N·s. | 2720 → `weight-for-mass` → "Use the mass, 90.3 kg, not the weight." · 139 → `half-change` → "From 3.07 to 0 is the whole 3.07." |
| `im-favg` | average-force | Application | quantity | If that stop takes 0.12 s (a model value; disclaimer 3), what's the average net force? | 2310 N (2308) | 1. F = Δp ÷ Δt. 2. Divide the momentum stopped by the stop time. 3. 277 ÷ 0.12, in N. *(Addendum 1)* | 277 ÷ 0.12 ≈ 2310 N. | 33.2 → `multiplied` → "Divide by the time." · 277 → `impulse-for-force` → "That's the impulse, in N·s." |
| `im-ground` | average-force | Challenge | quantity | The ground also has to hold up the 884.8 N weight. Its average push? | 3190 N (3193) | 1. Net = ground − weight. 2. So ground = net + weight. 3. 2308 + 884.8. | ≈ 3190 N. | 2310 → `forgot-weight` → "The ground also holds up the weight." · 1420 → `weight-subtracted` → "Add the weight: the ground pushes up for both." |
| `im-peak-x` | average-force | Application | number | The study rounds this ratio to 7.6 (F13). Check it: the force plates measured a summed peak of 6800 N at 48 cm (F11). How many times the 884.8 N weight is that, to three significant figures? *(Addendum 1)* | 7.69 (7.685) | 1. A ratio divides. 2. Both in N. 3. 6800 ÷ 884.8. | ≈ 7.69, the study's "7.6" (F13). | 75.3 → `mass-not-weight` → "Divide by the weight in N, not the mass." · 5920 → `difference-for-ratio` → "'How many times' divides." · 0.13 → `inverted-rate` |
| `im-why-peak` | average-force | Foundation | choice | The measured peak (6800 N) is about twice the model's average push (3190 N). Why? Options: the force rises and falls during the stop, so its peak is higher than its average; the study measured a different rider, so the numbers can't be compared; the average leaves out the weight; the peak is the impulse, not a force. | the force rises and falls … | 1. Is the force steady? 2. What's an average? 3. Picture a triangle. | A force that rises and falls has a peak above its average. | different rider → `cant-compare` → "Same system, same drop: the study's own weight." · weight → `forgot-weight` → "The 3190 N already includes it." · impulse → `impulse-for-force` |
| `im-stiff-x` | interaction-time | Foundation | number | The same Δp stopped in 0.06 s instead of 0.12 s. How many times bigger is the average force? | 2 | 1. F = Δp ÷ Δt. 2. Same Δp. 3. 0.12 ÷ 0.06. | 2 times. | 0.5 → `inverted-rate` · 4 → `squared-time` → "F = Δp/Δt: half the time, twice the force." |
| `im-stiff` | interaction-time | Application | quantity | 277 N·s over 0.06 s. Average net force? | 4620 N (4617) | 1. Same Δp, less time. 2. Divide the same Δp by the shorter time. 3. 277 ÷ 0.06, in N. *(Addendum 1)* | ≈ 4620 N. | 2310 → `same-force` → "A shorter time means a bigger force." · 16.6 → `multiplied` |
| `im-area` | force-time-graphs | Foundation | quantity | A simulated trace of the ground's push: a triangle rising to 6800 N and back to 0 over 0.11 s. Impulse? | 374 N·s | 1. Impulse = area. 2. A triangle. 3. ½ × 6800 × 0.11. | 374 N·s. | 748 → `rectangle-not-triangle` → "A triangle is half the rectangle." · 61 800 → `divided` |
| `im-area-net` | force-time-graphs | Challenge | quantity | Part of that 374 N·s just held up the 884.8 N weight for the 0.11 s. What's left to stop the fall? | 277 N·s (276.7) | 1. The weight's impulse is W × Δt. 2. 884.8 × 0.11 = 97.3. 3. 374 − 97.3. | ≈ 277 N·s: the Δp the fall needed. | 374 → `forgot-weight` → "Take off the weight's share." · 651 → `rectangle-not-triangle` |
| `im-area-avg` | force-time-graphs | Application | quantity | The same triangle: its average force? | 3400 N | 1. Average = area ÷ time. 2. Divide the impulse you found by how long the push lasts. 3. 374 ÷ 0.11, in N. *(Addendum 1)* | 3400 N, half the peak. | 6800 → `peak-for-average` → "That's the peak." · 374 → `impulse-for-force` |
| `im-perp` | landing-slope | Challenge | quantity | Now the pair touches down on a 25° downslope (a model transition; disclaimer 3) moving 4.6 m/s forward and 3.07 m/s down. The velocity component into the ground? | 0.838 m/s | 1. Split against the slope. 2. Into the ground: v_down cos 25° − v_fwd sin 25°. 3. 3.07 cos 25° − 4.6 sin 25°. | 2.78 − 1.94 ≈ 0.838 m/s. | 3.07 → `vertical-not-perpendicular` → "That's the vertical part. On a slope, 'into the ground' is tilted." · 5.47 → `along-not-perpendicular` → "That's the part along the slope." · 5.53 → `whole-velocity` |
| `im-slope-dp` | landing-slope | Application | quantity | 90.3 kg, 0.838 m/s into the ground. The momentum the ground has to stop? | 75.7 N·s | 1. Only v⊥ is stopped. 2. Δp = m v⊥. 3. 90.3 × 0.838. | ≈ 75.7 N·s. | 277 → `vertical-not-perpendicular` · 499 → `whole-velocity` |
| `im-slope-x` | landing-slope | Application | number | Flat: 277 N·s to stop. Downslope: 75.7 N·s. How many times less on the slope? | 3.66 | 1. “How many times” divides. 2. Put the bigger momentum (flat) on top. 3. 277 ÷ 75.7, to three figures. *(Addendum 1)* | ≈ 3.66 times. | 201 → `difference-for-ratio` · 0.273 → `inverted-rate` |
| `im-why` | landing-slope | Foundation | choice | Why does the downslope landing stop less momentum, at the same touchdown velocity? Options: only the part of the velocity into the ground has to be stopped, and the downslope lines up with the path; the rider is going slower on a slope; dirt on a slope is softer; gravity is weaker on a slope. | only the part … | 1. Which part is stopped? 2. Compare the path and the slope. 3. 33.7° vs 25°. | The slope meets the path at only 8.7°, so v⊥ is small. | slower → `slower-on-slope` → "Same velocity in both cases." · softer → `softer-ground` → "The model's ground is the same." · gravity → `gravity-varies` |
| `im-write` | interaction-time | Application | written | Tamsin asks: "The study found the force rose with drop height, and that the forces go through both the suspension and the rider (F14). Using Δp and Δt, explain two ways a landing's force can be lower for the same drop." Then reflect: why can't a study like this tell anyone how to land? | — (rubric: a longer stop for the same Δp lowers the force (F = Δp/Δt); a downslope stops only v⊥, so less Δp; the study measured eight riders' peaks, not instructions; disclaimer 1) | 1. F = Δp/Δt. 2. What can change Δt? 3. What can change Δp? | A model answer is shown after submitting. | — |
| `kc-im-1` | average-force | Foundation | quantity | Δp = 240 N·s over 0.15 s. Average force? | 1600 N | 1. F = Δp ÷ Δt. 2. Divide the change in momentum by the time. 3. 240 ÷ 0.15, in N. *(Addendum 1)* | 1600 N. | 36 → `multiplied` · 240 → `impulse-for-force` |
| `kc-im-2` | force-time-graphs | Foundation | quantity | A triangle F–t trace, peak 4400 N, over 0.12 s. Impulse? | 264 N·s | 1. Area. 2. Triangle. 3. ½ × 4400 × 0.12. | 264 N·s. | 528 → `rectangle-not-triangle` |
| `kc-im-3` | average-force | Foundation | quantity | A 20 cm drop. Touchdown speed? | 1.98 m/s | 1. √(2gh). 2. 2 × 9.8 × 0.20. 3. Root. | √3.92 ≈ 1.98 m/s. | 3.92 → `no-root` · 1.40 → `no-two` |
| `kc-im-4` | interaction-time | Foundation | choice | The same Δp over twice the time: the average force… Options: it halves; it doubles; it stays the same; it quarters. | it halves | 1. F = Δp/Δt. 2. Δt doubles. 3. … | It halves. | doubles → `inverted-rate` · same → `same-force` · quarters → `squared-time` |

### Lesson 3: Push and Pull

| ID | Skill | Level | Type | Prompt | Answer | Hints (1 → 3) | Solution | Traps (value → code → feedback) |
|---|---|---|---|---|---|---|---|---|
| `co-recoil` | conservation | Foundation | quantity | On the carts, at rest: the rider (75 kg) pulls the bike (12 kg), which rolls towards them at 2.0 m/s. The rider's velocity, positive in the bike's direction? | −0.32 m/s | 1. Total before: 0. 2. Bike: 12 × 2.0 = 24 kg·m/s. 3. Rider: −24 ÷ 75. | −0.32 m/s. | −2.0 → `same-speed` → "Equal momenta, not speeds." · −12.5 → `mass-ratio-flipped` → "The heavier rider moves slower." · +0.32 → `sign` → "The rider moves the other way." |
| `co-ke-cart` | collision-types | Application | quantity | Total kinetic energy after that pull (it was 0 before)? | 27.8 J (27.84) | 1. Both move now. 2. ½·12·2.0² + ½·75·0.32². 3. Add. | 24 + 3.84 = 27.84 J. | 24 → `one-part` → "Add the rider's too." · 0 → `ke-conserved` → "Kinetic energy isn't conserved here: the muscles added it." |
| `co-type-pull` | collision-types | Foundation | choice | What kind of interaction was the cart pull? Options: an explosion: from rest, the two are set moving in opposite directions and kinetic energy is gained, from the rider's muscles *(Addendum 1)*; elastic: kinetic energy is the same before and after; perfectly inelastic: they move together; momentum was created by the pull. | an explosion … | 1. Compare KE before and after. 2. 0 → 27.8 J. 3. Where did it come from? | An explosion: momentum stays 0, KE goes up. | elastic → `ke-conserved` · inelastic → `moving-together` → "They moved in opposite directions, not at one speed." *(Addendum 1)* · created → `momentum-lost` → "Momentum stayed 0." |
| `co-total-up` | conservation | Foundation | quantity | Just after takeoff both rise at 2.35 m/s. Total upward momentum? | 204 kg·m/s (204.45) | 1. Add the two. 2. Same speed. 3. 87 × 2.35. | ≈ 204 kg·m/s. | 176 → `forgot-bike` · 240 → `energy-for-momentum` → "That's ½mv², the kinetic energy." |
| `co-rider-up` | conservation | Application | quantity | The rider pulls the bike up to 5.0 m/s. The rider's upward velocity now? | 1.93 m/s (1.926) | 1. The total stays 204.45. 2. The bike has 12 × 5.0 = 60. 3. (204.45 − 60) ÷ 75. | 144.45 ÷ 75 ≈ 1.93 m/s: still rising, but slower. | 2.35 → `no-share` → "The bike took some of the momentum." · −0.424 → `change-for-velocity` → "That's the change. Add it to 2.35." · 1.66 → `one-mass` → "Divide by the rider's mass." |
| `co-catch` | conservation | Application | quantity | Then the rider's legs catch the bike, and they rise together. Their velocity? | 2.35 m/s | 1. Total momentum: still 204.45. 2. Total mass 87. 3. ÷. | 2.35 m/s, as before the pull. | 3.46 → `averaged-velocities` → "Divide the total momentum by the total mass." · 5.0 → `no-share` |
| `co-ke-before` | collision-types | Application | quantity | Kinetic energy of the up motion just before the catch (bike 5.0 m/s, rider 1.926 m/s)? | 289 J | 1. ½mv² each. 2. 150 + 139.1. 3. Add. | ≈ 289 J. | 150 → `one-part` · 578 → `no-half` |
| `co-ke-lost` | collision-types | Challenge | quantity | After the catch: 87 kg rising at 2.35 m/s. Kinetic energy lost in the catch? | 48.9 J | 1. KE after: ½ × 87 × 2.35². 2. 240.2 J. 3. Before − after. | 289.1 − 240.2 ≈ 48.9 J. | 240 → `after-not-lost` → "That's after. Subtract it from before." · 289 → `before-not-lost` |
| `co-type-catch` | collision-types | Foundation | choice | What kind of interaction is the catch? Options: perfectly inelastic: they end up moving together and kinetic energy is lost; elastic: no kinetic energy is lost; an explosion: kinetic energy is gained; momentum is lost in the catch. | perfectly inelastic … | 1. Did they move together? 2. Was KE lost? 3. 48.9 J. | Perfectly inelastic: the legs took 48.9 J. | elastic → `ke-conserved` · explosion → `explosion-for-catch` → "Nothing pushed them apart." · momentum lost → `momentum-lost` |
| `co-2d-x` | two-d | Application | quantity | Both moving 4.6 m/s forward and 1.0 m/s up. The rider pushes the bike to 5.6 m/s forward and 1.5 m/s **down**. The rider's forward velocity after? | 4.44 m/s | 1. Forward momentum: 87 × 4.6 = 400.2. 2. The bike has 12 × 5.6 = 67.2. 3. (400.2 − 67.2) ÷ 75. | 333 ÷ 75 = 4.44 m/s. | 4.6 → `no-share` · 3.83 → `one-mass` |
| `co-2d-y` | two-d | Application | quantity | The rider's upward velocity after? | 1.40 m/s | 1. Up momentum: 87 × 1.0 = 87. 2. The bike's: 12 × (−1.5) = −18. 3. (87 + 18) ÷ 75. | 105 ÷ 75 = 1.40 m/s. | 1.0 → `no-share` · 0.92 → `sign-dropped` → "The bike's goes down: −18." |
| `co-2d-mag` | two-d | Application | quantity | The rider's speed after? | 4.66 m/s | 1. Pythagoras. 2. Square the two parts, add, then take the square root. 3. √(4.44² + 1.40²), in m/s. *(Addendum 1)* | ≈ 4.66 m/s. | 5.84 → `added-components` → "Use Pythagoras." · 4.71 → `velocities-before` → "Use the velocities after." |
| `co-2d-angle` | two-d | Challenge | quantity | Its direction, degrees above horizontal? | 17.5° | 1. tan θ = up ÷ forward. 2. 1.40 ÷ 4.44. 3. tan⁻¹. | ≈ 17.5°. | 72.5 → `angle-from-other-axis` · 12.3 → `velocities-before` |
| `co-write` | conservation | Application | written | Tamsin asks: "In the air, nothing outside pushes the pair sideways, and gravity pulls both the same way. So how can pulling the bike up change anything?" Explain with conservation of momentum. Then reflect: the study says the bike moved up more than the body moved down (F6). Why does that fit? | — (rubric: the pull is internal; total momentum is unchanged, so the bike's gain is the rider's loss; the 12 kg bike's speed changes far more than the 75 kg rider's; F6 matches the masses) | 1. Inside or outside push? 2. Total momentum. 3. Mass ratio. | A model answer is shown after submitting. | — |
| `kc-co-1` | conservation | Foundation | quantity | On carts at rest: a 60 kg rider pulls a 10 kg bike, which rolls at 3.0 m/s. The rider's velocity, positive in the bike's direction? | −0.5 m/s | 1. Total 0. 2. Bike 30 kg·m/s. 3. −30 ÷ 60. | −0.5 m/s. | −3.0 → `same-speed` · −18 → `mass-ratio-flipped` |
| `kc-co-2` | collision-types | Application | quantity | A 10 kg bike rising at 5.0 m/s and a 50 kg rider at 1.0 m/s; the legs catch it and they move together. Kinetic energy lost? | 66.7 J | 1. Together: 100 ÷ 60 = 1.667 m/s. 2. Before 150 J; after 83.3 J. 3. Subtract. | ≈ 66.7 J. | 83.3 → `after-not-lost` · 150 → `before-not-lost` |
| `kc-co-3` | collision-types | Foundation | choice | What's conserved? Options: momentum in every case; kinetic energy only in an elastic one; kinetic energy in every case; momentum only in an elastic one; both, in every case; neither, when the bodies stick. | momentum in every case; kinetic energy only in an elastic one | 1. Momentum: always, with no outside push. 2. Kinetic energy: sometimes. 3. When? | Momentum always; KE only in an elastic interaction. | KE every case → `ke-conserved` · both → `ke-conserved` · neither → `momentum-lost` |

### Lesson 4: Clear the Box

| ID | Skill | Level | Type | Prompt | Answer | Hints (1 → 3) | Solution | Traps (value → code → feedback) |
|---|---|---|---|---|---|---|---|---|
| `cm-height` | find-com | Foundation | quantity | The rider (75 kg) has their center of mass 1.00 m up; the bike (12 kg) has its at 0.45 m (model values). The pair's center of mass height? | 0.924 m | 1. Weighted average. 2. 75 × 1.00 + 12 × 0.45. 3. ÷ 87. | 80.4 ÷ 87 ≈ 0.924 m. | 0.725 → `simple-average` → "Weight each by its mass." · 80.4 → `no-divide` → "Divide by the total mass." |
| `cm-back` | find-com | Application | quantity | The rider shifts their body 0.30 m back; the bike stays put. How far back does the pair's center of mass move? | 0.259 m | 1. Only the rider moved. 2. Their share of the mass: 75 ÷ 87. 3. × 0.30. | 75 × 0.30 ÷ 87 ≈ 0.259 m. | 0.30 → `whole-shift` → "Only part of the mass moved." · 0.15 → `simple-average` · 0.0414 → `wrong-body` → "It's the rider's mass that moved." |
| `cm-vel` | com-motion | Application | quantity | After the in-air pull: bike rising at 5.0 m/s, rider at 1.926 m/s. The upward velocity of their center of mass? | 2.35 m/s | 1. v_cm = total p ÷ total m. 2. 60 + 144.45. 3. ÷ 87. | 2.35 m/s, unchanged. | 3.46 → `averaged-velocities` · 5.0 → `one-part` |
| `cm-after` | com-motion | Foundation | choice | Before the pull, the center of mass rose at 2.35 m/s. After it? Options: 2.35 m/s up, the same as before the pull; 5.0 m/s up, the bike's speed; 1.93 m/s up, the rider's speed; 3.46 m/s up, the average. | 2.35 m/s up … | 1. The pull is inside the system. 2. Total momentum is unchanged. 3. So is v_cm. | A push between rider and bike can't change it. | 5.0 / 1.93 → `one-part` · 3.46 → `averaged-velocities` |
| `cm-force` | com-motion | Foundation | choice | Which of these can change the path of the pair's center of mass? Options: the ground pushing up on the wheels; the rider pulling up on the handlebars; the rider tucking their knees; the rider pushing the bike forward. | the ground pushing up on the wheels | 1. Outside or inside? 2. Only outside forces count. 3. Which comes from outside the pair? | Only the ground (and gravity) act from outside. | the others → `internal-moves-com` → "That's the rider pushing on their own bike: inside the system." |
| `cm-peak-t` | com-in-air | Foundation | quantity | The hop's airtime is 0.48 s (F3), with takeoff and landing at the same height. Time to the center of mass's peak? | 0.24 s | 1. Up and down take equal times. 2. Half the airtime. 3. 0.48 ÷ 2. | 0.24 s. | 0.48 → `full-flight` → "That's up and down." |
| `cm-vup` | com-in-air | Application | quantity | Gravity slows the center of mass to 0 in 0.24 s. Its upward speed at takeoff? | 2.35 m/s (2.352) | 1. v = g t. 2. Multiply g by the time to the peak. 3. 9.8 × 0.24, in m/s. *(Addendum 1)* | ≈ 2.35 m/s. | 4.70 → `full-flight` · 0.0245 → `inverted-rate` |
| `cm-rise` | com-in-air | Application | quantity | How high does the center of mass rise? | 0.282 m | 1. h = v² ÷ 2g. 2. 2.35². 3. ÷ 19.6. | 5.52 ÷ 19.6 ≈ 0.282 m. | 0.564 → `no-two` · 0.120 → `no-square` |
| `cm-clear` | com-in-air | Challenge | quantity | The box is 0.33 m (F1). Using the center of mass's rise you found, at least how much higher than that rise must the bike lift to clear the box? *(Addendum 1)* | 0.048 m (±0.002 m) | 1. The wheels start on the ground. 2. They need 0.33 m; the center of mass gives them its rise. 3. 0.33 − 0.282. | 0.048 m more than the center of mass gives. | 0.282 → `com-for-bike` → "That's how far the center of mass rises." · 0.33 → `whole-box` → "The center of mass already gives 0.282 m." |
| `cm-tuck` | com-motion | Challenge | quantity | Before the peak, the rider pulls the bike 0.25 m closer to their body. The tuck can't move the center of mass *(Addendum 1)*. How far does the bike rise relative to it? | 0.216 m | 1. 12 × (bike's move) = 75 × (body's move). 2. The two moves add to 0.25. 3. Bike: 0.25 × 75 ÷ 87. | ≈ 0.216 m up; the body drops ≈ 0.0345 m. | 0.25 → `whole-shift` → "The body moves a little too." · 0.125 → `simple-average` · 0.0345 → `wrong-body` → "That's how far the body drops." |
| `cm-in-air` | com-in-air | Foundation | choice | With the tuck, the pair's center of mass follows… Options: the same parabola: the tuck moves the bike and the body about a center of mass that doesn't change; a higher parabola: the tuck lifts everything; a lower parabola: the tuck uses up energy; a straight line, because the bike is pulled up. | the same parabola … | 1. What acts from outside in the air? 2. Only gravity. 3. Set at takeoff. | One parabola; the parts move about it. | the others → `tuck-changes-path` → "Only gravity acts from outside in the air." |
| `cm-write` | com-in-air | Application | written | Tamsin asks the lab's question: "The center of mass rises less than the box *(Addendum 1)*. How did the bike clear a 0.33 m box?" Answer with the center of mass and the tuck. Then reflect: the study says the body's move "must be done prior to the vertical peak" (F7). Why might timing matter? | — (rubric: the center of mass's path is set at takeoff; pulling the bike closer moves the bike up and the body down about it; the light bike moves much more; the wheels peak at about 0.498 m; timing so the bike is highest as it passes the box) | 1. What can't change? 2. What can? 3. Mass ratio. | A model answer is shown after submitting. | — |
| `kc-cm-1` | find-com | Foundation | quantity | 60 kg at 1.0 m and 12 kg at 0.4 m. Center of mass height? | 0.900 m | 1. A weighted average. 2. Multiply each mass by its height, add, then divide by the total mass. 3. (60 × 1.0 + 12 × 0.4) ÷ 72, in m. *(Addendum 1)* | 0.900 m. | 0.70 → `simple-average` · 64.8 → `no-divide` |
| `kc-cm-2` | com-motion | Foundation | quantity | 20 kg at 3.0 m/s and 80 kg at 1.0 m/s. Velocity of their center of mass? | 1.40 m/s | 1. Total momentum ÷ total mass. 2. Multiply each mass by its velocity, add, then divide by the total mass. 3. (20 × 3.0 + 80 × 1.0) ÷ 100, in m/s. *(Addendum 1)* | 1.40 m/s. | 2.0 → `averaged-velocities` · 3.0 → `one-part` |
| `kc-cm-3` | com-in-air | Foundation | choice | In the air, the center of mass of rider and bike follows… Options: one parabola, set at takeoff; a path that rises when the rider tucks; a path that follows the bike; a straight line. | one parabola, set at takeoff | 1. Only gravity. 2. … 3. … | — | others → `tuck-changes-path` |

### Final certification (12 items; four rounds, A to D, the same items with new numbers)

| ID | Lesson | Skill | Level | Prompt (round numbers in braces) | Answer | Traps |
|---|---|---|---|---|---|---|
| `f-mo-p` | 1 | `momentum` | Foundation | A {m_R} kg rider on a {m_B} kg bike at {v} m/s. The pair's momentum? | {(m_R + m_B)v} kg·m/s | m_R v → `forgot-bike` · ½Mv² → `energy-for-momentum` |
| `f-mo-j` | 1 | `impulse` | Foundation | On the carts, a {J} N·s pull on a {m} kg bike at rest. Its speed after? | {J/m} m/s | Jm → `multiplied` · m/J → `inverted-rate` |
| `f-mo-ke` | 1 | `momentum-vs-energy` | Application | A {m} kg bike at {v} m/s. Kinetic energy? | {½mv²} J | mv → `momentum-for-energy` · mv² → `no-half` |
| `f-im-force` | 2 | `average-force` | Application | {m} kg moving down at {v} m/s is stopped in {Δt} s. Average net force? | {mv/Δt} N | mvΔt → `multiplied` · mv → `impulse-for-force` |
| `f-im-area` | 2 | `force-time-graphs` | Application | A triangular F–t trace, peak {F} N, lasting {t} s. Impulse? | {½Ft} N·s | Ft → `rectangle-not-triangle` · F/t → `divided` |
| `f-im-slope` | 2 | `landing-slope` | Challenge | Touching down at {v_f} m/s forward and {v_d} m/s down on a {α}° downslope. Velocity component into the ground? | {v_d cos α − v_f sin α} m/s | v_d → `vertical-not-perpendicular` · along → `along-not-perpendicular` · speed → `whole-velocity` |
| `f-co-recoil` | 3 | `conservation` | Foundation | On carts at rest, a {m_R} kg rider pulls a {m_B} kg bike, which rolls at {u} m/s. Rider's velocity, positive in the bike's direction? | {−m_B u/m_R} m/s | −u → `same-speed` · −u m_R/m_B → `mass-ratio-flipped` · + → `sign` |
| `f-co-lost` | 3 | `collision-types` | Application | A {m_B} kg bike rising at {v_B} m/s and a {m_R} kg rider at {v_R} m/s; the legs catch it. Kinetic energy lost? | {KE before − KE after} J | KE after → `after-not-lost` · KE before → `before-not-lost` |
| `f-co-2d` | 3 | `two-d` | Challenge | A {m_R} kg rider and {m_B} kg bike move at ({vx}, {vy}) m/s. The rider pushes the bike to ({bx}, {by}) m/s. The rider's speed after? | {|v_R′|} m/s | sum of components → `added-components` · speed before → `velocities-before` |
| `f-cm-two` | 4 | `find-com` | Foundation | A {m_R} kg rider with their center of mass at {h} m and a {m_B} kg bike at 0.45 m. The pair's center of mass height? | {(m_R h + 0.45 m_B)/(m_R + m_B)} m | (h + 0.45)/2 → `simple-average` |
| `f-cm-vel` | 4 | `com-motion` | Application | A {m_B} kg bike rising at {v_B} m/s and a {m_R} kg rider at {v_R} m/s. Velocity of their center of mass? | {(m_B v_B + m_R v_R)/(m_B + m_R)} m/s | average → `averaged-velocities` · v_B → `one-part` |
| `f-cm-rise` | 4 | `com-in-air` | Application | A hop's airtime is {t} s, taking off and landing at the same height. How high does the center of mass rise? | {g t²/8} m | g t²/2 → `full-flight` · g t²/4 → `no-two` |

**Rounds** (A10 computes every value; answers to three figures):

| Item | A | B | C | D |
|---|---|---|---|---|
| `f-mo-p` | 70 + 12 kg, 5.0 m/s → 410 | 80 + 14, 4.5 → 423 | 65 + 10, 6.0 → 450 | 90 + 16, 4.0 → 424 |
| `f-mo-j` | 36 N·s, 12 kg → 3.0 | 28, 14 → 2.0 | 30, 10 → 3.0 | 42, 14 → 3.0 |
| `f-mo-ke` | 12 kg, 3.0 m/s → 54 | 14, 2.5 → 43.8 | 10, 3.0 → 45 | 14, 3.0 → 63 |
| `f-im-force` | 90 kg, 3.0 m/s, 0.10 s → 2700 | 85, 2.4, 0.12 → 1700 | 95, 2.0, 0.08 → 2380 | 80, 3.5, 0.14 → 2000 |
| `f-im-area` | 6000 N, 0.10 s → 300 | 5400, 0.10 → 270 | 7000, 0.09 → 315 | 4800, 0.15 → 360 |
| `f-im-slope` | 4.0 fwd, 3.0 down, 20° → 1.45 | 5.0, 3.5, 25° → 1.06 | 4.5, 3.2, 15° → 1.93 | 5.5, 4.0, 30° → 0.714 |
| `f-co-recoil` | 75, 12, 2.5 → −0.4 | 80, 16, 2.0 → −0.4 | 50, 10, 3.0 → −0.6 | 90, 18, 3.0 → −0.6 |
| `f-co-lost` | 15 kg at 4.0, 60 kg at 1.5 → 37.5 | 12 at 5.0, 60 at 1.4 → 64.8 | 16 at 4.5, 64 at 1.5 → 57.6 | 14 at 5.0, 70 at 1.4 → 75.6 |
| `f-co-2d` | 75 + 12 at (4.0, 1.0), bike → (5.0, −1.0) → 4.06 | 60 + 12 at (5.0, 1.2), bike → (6.0, −1.0) → 5.07 | 80 + 16 at (4.5, 0.8), bike → (6.0, −1.2) → 4.37 | 70 + 14 at (4.0, 1.5), bike → (6.0, −1.5) → 4.17 |
| `f-cm-two` | 70 kg at 1.05 m, 12 kg → 0.962 | 80, 0.95, 14 → 0.876 | 60, 1.10, 10 → 1.01 | 90, 0.95, 16 → 0.875 |
| `f-cm-vel` | 12 kg at 5.0, 70 kg at 1.2 → 1.76 | 14 at 4.0, 70 at 1.8 → 2.17 | 10 at 5.5, 75 at 1.4 → 1.88 | 16 at 4.5, 80 at 1.2 → 1.75 |
| `f-cm-rise` | 0.50 s → 0.306 | 0.44 → 0.237 | 0.52 → 0.331 | 0.40 → 0.196 |

`mo-write`, `im-write`, `co-write` and `cm-write` are the unit's written answers, kept for the Hop Report.

## A8. Misconceptions

| Code | Misconception | Where it shows up | Feedback that fixes it |
|---|---|---|---|
| `energy-for-momentum` | Computes ½mv² for momentum | L1, L3, final | "Momentum is mv." |
| `momentum-for-energy` | Computes mv for kinetic energy | L1, final | "Kinetic energy is ½mv²." |
| `no-half` | Leaves out the ½ in ½mv² | L1, L3, final | "KE has a ½." |
| `forgot-bike` | Leaves the bike out of the pair | L1, L3, final | "The pair is rider + bike: 87 kg." |
| `system-for-part` | Uses the pair for one body | L1 | "Just the rider." |
| `wrong-body` | Uses the other body's mass | L1, L4 | "Check which body moved." |
| `averaged-masses` | Averages masses instead of adding | L1 | "Add the masses." |
| `horizontal-for-vertical` | Uses the forward part for the up part | L1 | "Use the 2.35 m/s up." |
| `angle-from-other-axis` | Measures from the wrong axis | L1, L3 | "Measure from the horizontal." |
| `vector-for-scalar` | Calls a scalar a vector, or a vector directionless | L1 | "Does it have a direction?" |
| `divided` | Divides where impulse multiplies | L1, L2, final | "J = F × Δt." |
| `multiplied` | Multiplies where the rule divides | L1, L2, final | "Δv = J ÷ m; F = Δp ÷ Δt." |
| `inverted-rate` | Divides the wrong way round | L1, L2, L4, final | "Check which quantity goes on top." |
| `whole-system` | Divides one body's impulse by the pair's mass | L1 | "Only the bike gets this impulse." |
| `same-speed` | Gives equal speeds for equal impulses | L1, L3, final | "Equal momenta, not equal speeds." |
| `same-p-same-ke` | Thinks equal momentum means equal energy | L1 | "KE = p²/2m: same p, smaller m, more KE." |
| `heavier-more-ke` | Thinks the heavier body has more energy | L1 | "Speed counts twice in KE." |
| `cancel-means-none` | Thinks cancelling momenta means no energy | L1 | "The momenta cancel; the energies add." |
| `no-root` | Forgets the square root in √(2gh) | L2, final | "That's v². Take the square root." |
| `no-two` | Leaves out a 2 (√(2gh), v²/2g, g t²/8) | L2, L4, final | "Check the 2." |
| `weight-times-g` | Multiplies a weight by g for a mass | L2 | "m = W ÷ g." |
| `weight-for-mass` | Uses the weight in N as a mass | L2 | "Use the mass in kg." |
| `half-change` | Halves a change | L2 | "From 3.07 m/s down to 0 is the whole 3.07." |
| `impulse-for-force` | Gives an impulse for a force | L2, final | "That's N·s. Divide by the time." |
| `forgot-weight` | Leaves the weight out of the ground's push, or its impulse | L2 | "The ground also holds up the weight." |
| `weight-subtracted` | Subtracts the weight | L2 | "Ground = net + weight." |
| `mass-not-weight` | Divides by the mass for "times the weight" | L2 | "Weight is mg, in N." |
| `difference-for-ratio` | Subtracts for "how many times" | L2 | "'How many times' divides." |
| `cant-compare` | Dismisses the model-vs-study comparison | L2 | "Same system and drop: the study's own weight." |
| `same-force` | Thinks the time doesn't change the force | L2 | "Same Δp, less time: more force." |
| `squared-time` | Thinks force goes with time squared | L2 | "F = Δp/Δt." |
| `rectangle-not-triangle` | Uses the full rectangle under a triangle | L2, final | "A triangle is half the rectangle." |
| `peak-for-average` | Gives the peak for the average | L2 | "Average = area ÷ time." |
| `vertical-not-perpendicular` | Uses the vertical velocity on a slope | L2, final | "On a slope, 'into the ground' is tilted with it." |
| `along-not-perpendicular` | Uses the part along the ground | L2, final | "That part is kept; the part into the ground is stopped." |
| `whole-velocity` | Stops the whole velocity | L2, final | "Only the part into the ground is stopped." |
| `slower-on-slope` | Thinks the slope landing was slower | L2 | "Same velocity in both cases." |
| `softer-ground` | Credits the ground, not the angle | L2 | "The model's ground is the same." |
| `gravity-varies` | Thinks gravity changes on a slope | L2 | "g is 9.8 m/s² everywhere here." |
| `sign` | Drops a direction's sign | L1, L3, final | "Which way did it move?" |
| `mass-ratio-flipped` | Uses the mass ratio upside down | L3, final | "The heavier one moves slower." |
| `ke-conserved` | Thinks kinetic energy is always conserved | L3 | "Only in an elastic interaction." |
| `one-part` | Counts one body of the pair | L3, L4, final | "Add both bodies." |
| `moving-together` | Calls bodies set moving in opposite directions "moving together" *(Addendum 1)* | L3 | "They moved in opposite directions, not at one speed." |
| `momentum-lost` | Thinks momentum is created or lost | L3 | "Momentum is conserved without an outside push." |
| `no-share` | Keeps the old velocity after a push or catch | L3 | "The other body shares the momentum now." |
| `change-for-velocity` | Gives the change for the new velocity | L3 | "Add the change to the old velocity." |
| `one-mass` | Divides by the wrong mass | L3 | "Divide by the mass of the body you want." |
| `averaged-velocities` | Averages velocities instead of weighting by mass | L3, L4, final | "Divide the total momentum by the total mass." |
| `after-not-lost` | Gives the energy after for the energy lost | L3, final | "Lost = before − after." |
| `before-not-lost` | Gives the energy before for the energy lost | L3, final | "Subtract what's left." |
| `explosion-for-catch` | Calls the catch an explosion | L3 | "Nothing pushed them apart." |
| `added-components` | Adds components for a magnitude | L3, final | "Use Pythagoras." |
| `velocities-before` | Uses the velocities from before | L3, final | "Use the components after." |
| `sign-dropped` | Drops a component's sign | L3 | "Down is negative." |
| `simple-average` | Takes a plain average | L4, final | "Weight each part by its mass." |
| `no-divide` | Forgets to divide by the total mass | L4 | "Divide by the total mass." |
| `whole-shift` | Moves the center of mass by the whole shift | L4 | "Only part of the mass moved." |
| `internal-moves-com` | Thinks a push between rider and bike moves the center of mass | L4 | "Inside pushes cancel. Only outside forces count." |
| `full-flight` | Gives the whole flight for the time up | L4, final | "At the peak the up speed is 0: halfway." |
| `no-square` | Forgets to square the speed | L4 | "h = v²/2g." |
| `com-for-bike` | Uses the center of mass's rise for the bike's | L4 | "That's the center of mass's rise." |
| `whole-box` | Ignores the rise the center of mass gives | L4 | "The center of mass already gives 0.282 m." |
| `tuck-changes-path` | Thinks a tuck changes the parabola | L4 | "Only gravity acts from outside in the air." |
| `wrong-unit` | Types a unit of the wrong kind | every quantity item | "That's a unit of {kind}. This answer is {kind}." |
| `no-unit` | Types no unit (explained, not counted) | every quantity item | "Add the unit (for example kg·m/s)." |

## A9. Assessment and mastery

- **Final certification:** 12 questions, 3 per lesson, as listed in A7.
  - Four rounds, A to D, with new numbers. A student who fails a round gets the next.
  - **Pass: 10 of 12** right on the first try, without the solution shown (83%).
  - Every value can be found by hand with a calculator. No final answer sits inside the window of a same-kind answer from its own lesson, and within each round no two same-kind answers share a window (A10).
  - The final covers all four topics and 12 of the 13 skills (all but `interaction-time`, which `im-stiff-x`, `im-stiff`, `kc-im-4` and `im-write` track in Lesson 2).
- **Mastery:**
  - a lesson is complete when every guided, check and practice question in it is answered (badge)
  - the unit is complete when all four badges are earned and the final is passed (**Two-Body Analyst**)
  - like every Mathlete lab, it shows practice, first tries, hints and slips, and makes no mastery claim
- **The artifact: Hop Report.** One printable Letter page in black, from saved work with no recalculation:
  - **The question:** the box, the center of mass's rise (`cm-rise`) and the gap (`cm-clear`), with disclaimers 1 and 5
  - **Two momenta:** the rider's, the bike's and the pair's (`mo-p-rider`, `mo-p-bike`, `mo-p-total`); the pull's energies (`mo-ke-bike`, `mo-ke-rider`)
  - **The landing:** Δp, the average and ground forces at 48 cm (`im-dp`, `im-favg`, `im-ground`), the study's peak ratio (`im-peak-x`), and the downslope (`im-perp`, `im-slope-x`), with disclaimers 3 and 4
  - **Push and pull:** the rider after the in-air pull (`co-rider-up`), the catch (`co-catch`, `co-ke-lost`), and the 2-D push (`co-2d-mag`, `co-2d-angle`)
  - **Clear the box:** the center of mass (`cm-height`) and the tuck (`cm-tuck`)
  - **The analyst's notes:** the four written answers
  - **Careers:** the two BLS occupations (A4)
  - **Sources:** F1–F15 as cited

## A10. Answer keys (verified)

Every value in this spec was computed by the script in A10.1, run on 2026-12-11. The script:
- builds the model with the kit's `kinematics.js` (`G`, `fallSpeed`, `timeToPeak`, `peakHeight`) and `vec.js` (`vec`, `dot`, `mag`), with g = 9.8
- computes every key in A7, every practice sheet and every final round
- applies the lab's own window, `quantity.js`'s `windowOf` (±1%, at least ±0.01)

```
node two-bodies-keys.mjs "$PWD"      # run from the repository root; exit 0
Checks: 783 passed, 0 failed.
```

**The script checks:**
- **The model:** 87 kg; the center of mass's rise is g t²/8 and below the 0.33 m box; with the tuck, the wheels peak above the box; the tuck leaves the center of mass where it was; v⊥ on the slope equals v sin(path − slope); the in-air pull starts at the hop's own 2.35 m/s; the drop study's rear and front peaks add to its summed peaks (F11, F12), and the summed peaks are 6.1, 7.6 and 8.9 times the weight (F13).
- **Every number answer:** its value, its window, that its three-figure rounding lands in the window, that every trap is outside it, and, where a prompt shows a rounded model value, that the key from the shown value is in the exact key's window. Signs: `mo-pull-rider` is −0.4 m/s and `co-recoil` is −0.32 m/s.
- **Every choice item:** four distinct options, exactly one right, and the physics behind the right one (the 27° direction; the bike's larger KE at equal momentum; the pull gains KE and the catch loses it; the center of mass's speed is 2.35 m/s before and after; the triangle's peak is twice its average).
- **The practice spaces:** all five sheet counts (at least 10 each), every value finite and nonzero, every rounding in its window, and no trap in its sheet's window.
- **Every final round:** 12 items, 3 per lesson, 12 distinct skills; each trap outside its window; no final answer in the window of a same-kind answer of its own lesson; no two same-kind answers in a round sharing a window.
- **The worked examples and predictions:** each worked example's numbers, and each prediction's reveal.

**The brief's checked values, recomputed** (brief §6): all agree.

| Brief | Recomputed |
|---|---|
| A3: rise g t²/8 ≈ 0.278 m, launch g t/2 ≈ 2.33 m/s (t = 0.476 s) | with the classroom 0.48 s: 0.282 m, 2.35 m/s |
| A4: 0.29 m → 2.38 m/s; 0.48 m → 3.07 m/s; 0.67 m → 3.62 m/s | 2.384, 3.067, 3.624 m/s |
| A5: a triangle peaking at 6799.6 N covering Δp + weight lasts about 0.10 s (with 87 kg) | 0.110 s with the study's own 90.3 kg (884.8 N); 0.117 and 0.107 s at the other heights |
| §11: 884.8 N less 76.6 kg × 9.8 suggests a bike of about 13.7 kg | not used; the bike is the hop study's 12.0 kg |

**Numbers the spec adds or changes:**

| Brief | Spec uses | Why |
|---|---|---|
| (none) | Lesson 2 uses the study's own mass, 884.8 ÷ 9.8 = 90.3 kg | keeps Lesson 2's numbers the study's own; `im-mass` makes it a step |
| (none) | the in-air pull starts at 2.35 m/s; the bike goes to 5.0 m/s | at a round 2.0 m/s the pair's momentum (174 kg·m/s) and KE (174 J) are the same number, hiding `energy-for-momentum` |
| stop time "a modelled duration" | 0.12 s (and 0.06 s stiff), labelled | gives `average-force` and `interaction-time` a number; the triangle check (0.110 s) shows it's the right size |
| a fictional transition "e.g. 25°" | 25° | v⊥ = 0.838 m/s, 3.66 times less Δp than flat |
| (none) | the cart bench test; the 2-D push (4.6, 1.0) → bike (5.6, −1.5) | a clean 1-D pull, and a 2-D push with simple components |

**Items checked by review rather than the script:** the written items, and the wording of the choice items' wrong options as named misconceptions.

### A10.1 The script

Saved as `two-bodies-keys.mjs` (the implementer copies it into `scripts/` as the seed of `test-two-bodies.mjs`).

```js
// Answer keys for the Physics Unit 5 spec (physics-u5-momentum-and-collisions, "Two Bodies").
// Run from the repository root:  node <path>/two-bodies-keys.mjs "$PWD"
// Uses the kit's kinematics.js (G, fallSpeed, timeToPeak, peakHeight), vec.js (vec, dot, mag)
// and quantity.js (windowOf, the ±1% window the lab marks with). Where a prompt shows a rounded
// model value, the key is computed from the shown value and checked against the exact one.
const root = process.argv[2] || process.cwd();
const K = await import(root + '/learning-lab/lesson-kit/kinematics.js');
const V = await import(root + '/learning-lab/lesson-kit/vec.js');
const Qk = await import(root + '/learning-lab/lesson-kit/quantity.js');
const g = K.G;                                            // 9.8
const RAD = Math.PI / 180, deg = r => r / RAD;
let pass = 0, fail = 0;
const ok = (name, cond, detail) => { cond ? pass++ : fail++; if (!cond) console.log('FAIL  ' + name + (detail !== undefined ? '  -> ' + JSON.stringify(detail) : '')); };
const win = Qk.windowOf;
const inWin = (x, a) => Math.abs(x - a) <= win(a) + 1e-12;
const sig3 = x => Number(x.toPrecision(3));
const near = (a, b, t = 1e-9) => Math.abs(a - b) <= t;

// ---------------- the model (A5) ----------------
// Two bodies (brief A2): the test rider 75 kg (F1) and the bike 12.0 kg (F2). Hop speed 4.6 m/s (F4), airtime 0.48 s (F3, rounded).
const P = { mR: 75, mB: 12, vx: 4.6, air: 0.48, box: 0.33, hR: 1.00, hB: 0.45 };
P.M = P.mR + P.mB;                                                     // 87 kg
const hop = { vUp: g * P.air / 2 };                                    // COM launch speed, equal heights (A3)
hop.tPeak = K.timeToPeak(hop.vUp, g); hop.rise = K.peakHeight(hop.vUp, g); hop.dx = P.vx * P.air;
hop.pUp = P.M * hop.vUp; hop.pX = P.M * P.vx; hop.angle = deg(Math.atan2(hop.pUp, hop.pX));
ok('model: M = 87 kg', P.M === 87);
ok('model: COM rise = g t²/8 and is below the 0.33 m box (the puzzle)', near(hop.rise, g * P.air ** 2 / 8, 1e-12) && hop.rise < P.box);
ok('model: time to peak is half the airtime', near(hop.tPeak, P.air / 2, 1e-12));
// The drop study (F9–F13): weight 884.8 N; drops 0.29, 0.48, 0.67 m; summed peaks.
const D = { W: 884.8, h: [0.29, 0.48, 0.67], peak: [5442.343, 6799.632, 7877.567], rear: [3358.254, 3867.732, 4424.670], front: [2084.089, 2931.900, 3452.896] };
D.m = D.W / g;                                                        // 90.29 kg
D.v = D.h.map(h => K.fallSpeed(h, g));                                // touchdown vertical speeds (A4)
D.dp = D.v.map(v => D.m * v);
D.x = D.peak.map(F => F / D.W);
D.h.forEach((h, i) => ok(`data: rear + front = summed peak at ${h} m (F11, F12)`, Math.abs(D.rear[i] + D.front[i] - D.peak[i]) < 0.01));
ok('data: peaks are 6.1, 7.6/7.7, 8.9 × weight (F13)', Math.floor(D.x[0] * 10) === 61 && Math.floor(D.x[1] * 10) === 76 && Math.floor(D.x[2] * 10) === 89, D.x);
// A triangle with the study's peak whose net area covers Δp (A5): ½ F t − W t = Δp
D.tri = D.peak.map((F, i) => D.dp[i] / (F / 2 - D.W));
// Downslope landing (A6): same touchdown velocity (4.6 forward, 3.07 down) on a 25° slope.
const slope = 25, vT = V.vec(4.6, -3.07);
const nUp = V.vec(Math.sin(slope * RAD), Math.cos(slope * RAD)), along = V.vec(Math.cos(slope * RAD), -Math.sin(slope * RAD));
const vPerp = -V.dot(vT, nUp), vAlong = V.dot(vT, along), vMag = V.mag(vT), below = deg(Math.atan2(3.07, 4.6));
ok('model: v⊥ on the slope = v sin(path − slope)', near(vPerp, vMag * Math.sin((below - slope) * RAD), 1e-9));
// Centre of mass heights (A9)
const ycm = (P.mR * P.hR + P.mB * P.hB) / P.M;
// The tuck: the bike comes 0.25 m closer to the body; the COM doesn't move: mB dB + mR dR = 0, dB − dR = 0.25
const tuck = 0.25, dB = tuck * P.mR / P.M, dR = -tuck * P.mB / P.M;
ok('model: the tuck leaves the COM where it was', near(P.mB * dB + P.mR * dR, 0, 1e-12) && near(dB - dR, tuck, 1e-12));
ok('model: with the tuck the wheels rise more than the box', hop.rise + dB > P.box);
// Conservation set-ups (A7, A8)
const cart = { u: 2.0 };  cart.vR = -P.mB * cart.u / P.mR;                            // the lab's cart test
cart.ke = 0.5 * P.mB * cart.u ** 2 + 0.5 * P.mR * cart.vR ** 2;
const pull = { v0: 2.35, vB: 5.0 }; pull.p = P.M * pull.v0; pull.vR = (pull.p - P.mB * pull.vB) / P.mR;   // in the air, vertical
pull.keB = 0.5 * P.mB * pull.vB ** 2 + 0.5 * P.mR * pull.vR ** 2; pull.vC = pull.p / P.M; pull.keA = 0.5 * P.M * pull.vC ** 2;
ok('model: the pull leaves the rider rising at about 1.93 m/s', inWin(1.93, pull.vR));
ok('model: the pull starts at the hop\'s own COM launch speed (2.35 m/s shown)', inWin(2.35, hop.vUp));
const twoD = { v0: V.vec(4.6, 1.0), bike: V.vec(5.6, -1.5) };
twoD.p = V.vec(P.M * 4.6, P.M * 1.0); twoD.r = V.vec((twoD.p.x - P.mB * 5.6) / P.mR, (twoD.p.y - P.mB * -1.5) / P.mR);
twoD.mag = V.mag(twoD.r); twoD.ang = deg(Math.atan2(twoD.r.y, twoD.r.x));
const L1pull = { J: 30 }; L1pull.vB = L1pull.J / P.mB; L1pull.vR = -L1pull.J / P.mR;
L1pull.keB = 0.5 * P.mB * L1pull.vB ** 2; L1pull.keR = 0.5 * P.mR * L1pull.vR ** 2;

const f4 = x => +x.toFixed(4);
console.log('== The model (A5) ==');
console.log('hop', JSON.stringify({ M: P.M, vUp: f4(hop.vUp), tPeak: f4(hop.tPeak), rise: f4(hop.rise), dx: f4(hop.dx), pX: f4(hop.pX), pUp: f4(hop.pUp), angle: f4(hop.angle) }));
console.log('drops', JSON.stringify({ m: f4(D.m), v: D.v.map(f4), dp: D.dp.map(f4), xWeight: D.x.map(f4), triangle_s: D.tri.map(f4), rearShare: D.rear.map((r, i) => f4(r / D.peak[i])) }));
console.log('slope', JSON.stringify({ vMag: f4(vMag), belowDeg: f4(below), vPerp: f4(vPerp), vAlong: f4(vAlong), dpFlat: f4(90.3 * 3.07), dpSlope: f4(90.3 * sig3(vPerp)) }));
console.log('com', JSON.stringify({ ycm: f4(ycm), tuckBikeUp: f4(dB), tuckRiderDown: f4(dR), wheelsPeak: f4(hop.rise + dB) }));
console.log('cart', JSON.stringify({ vR: f4(cart.vR), ke: f4(cart.ke) }), 'pull', JSON.stringify({ p: pull.p, vR: f4(pull.vR), keBefore: f4(pull.keB), vTogether: f4(pull.vC), keAfter: f4(pull.keA), lost: f4(pull.keB - pull.keA) }));
console.log('twoD', JSON.stringify({ p: [f4(twoD.p.x), f4(twoD.p.y)], rider: [f4(twoD.r.x), f4(twoD.r.y)], mag: f4(twoD.mag), ang: f4(twoD.ang) }), 'L1pull', JSON.stringify({ vB: L1pull.vB, vR: L1pull.vR, keB: L1pull.keB, keR: L1pull.keR }));

// ---------------- number items ----------------
// q(id, lesson, skill, level, value, unit, traps, exact)  traps: [[value, code]]
const Q = [];
const q = (id, L, skill, level, value, unit, traps = [], exact) => Q.push({ id, L, skill, level, value, unit, traps, exact });
const { mR, mB, M } = P;
// Lesson 1: Moving Mass
q('mo-p-rider', 1, 'momentum', 'Foundation', mR * 4.6, 'kg·m/s', [[0.5 * mR * 4.6 ** 2, 'energy-for-momentum'], [M * 4.6, 'system-for-part'], [mR / 4.6, 'inverted-rate']]);
q('mo-p-bike', 1, 'momentum', 'Foundation', mB * 4.6, 'kg·m/s', [[mR * 4.6, 'wrong-body'], [0.5 * mB * 4.6 ** 2, 'energy-for-momentum']]);
q('mo-p-total', 1, 'momentum', 'Application', M * 4.6, 'kg·m/s', [[mR * 4.6, 'forgot-bike'], [(mR + mB) / 2 * 4.6, 'averaged-masses']]);
q('mo-p-up', 1, 'momentum', 'Application', M * 2.35, 'kg·m/s', [[M * 4.6, 'horizontal-for-vertical'], [mR * 2.35, 'forgot-bike']], hop.pUp);
q('mo-angle', 1, 'momentum', 'Challenge', deg(Math.atan2(204, 400)), '°', [[90 - deg(Math.atan2(204, 400)), 'angle-from-other-axis']], hop.angle);
q('mo-j', 1, 'impulse', 'Foundation', 680 * 0.30, 'N·s', [[680 / 0.30, 'divided'], [0.30 / 680, 'inverted-rate']]);
q('mo-j-v', 1, 'impulse', 'Application', 204 / M, 'm/s', [[204 * M, 'multiplied'], [204 / mR, 'forgot-bike'], [M / 204, 'inverted-rate']]);
q('mo-pull-bike', 1, 'impulse', 'Application', L1pull.J / mB, 'm/s', [[L1pull.J * mB, 'multiplied'], [L1pull.J / M, 'whole-system']]);
q('mo-pull-rider', 1, 'impulse', 'Challenge', L1pull.vR, 'm/s', [[L1pull.J / mB, 'same-speed'], [-L1pull.J / mB, 'same-speed']]);
q('mo-ke-bike', 1, 'momentum-vs-energy', 'Application', L1pull.keB, 'J', [[L1pull.J, 'momentum-for-energy'], [mB * L1pull.vB ** 2, 'no-half']]);
q('mo-ke-rider', 1, 'momentum-vs-energy', 'Application', L1pull.keR, 'J', [[L1pull.J, 'momentum-for-energy'], [L1pull.keB, 'same-p-same-ke'], [mR * 0.4 ** 2, 'no-half']]);
q('kc-mo-1', 1, 'momentum', 'Foundation', 80 * 5.5, 'kg·m/s', [[0.5 * 80 * 5.5 ** 2, 'energy-for-momentum'], [80 / 5.5, 'inverted-rate']]);
q('kc-mo-2', 1, 'impulse', 'Foundation', 450 * 0.40, 'N·s', [[450 / 0.40, 'divided']]);
q('kc-mo-3', 1, 'impulse', 'Application', 180 / 80, 'm/s', [[180 * 80, 'multiplied'], [80 / 180, 'inverted-rate']]);
// Lesson 2: The Landing (the drop study's numbers)
q('im-v', 2, 'average-force', 'Foundation', K.fallSpeed(0.48, g), 'm/s', [[2 * g * 0.48, 'no-root'], [Math.sqrt(g * 0.48), 'no-two']]);
q('im-mass', 2, 'average-force', 'Foundation', D.W / g, 'kg', [[D.W * g, 'weight-times-g'], [D.W, 'weight-for-mass']]);
q('im-dp', 2, 'average-force', 'Application', 90.3 * 3.07, 'N·s', [[D.W * 3.07, 'weight-for-mass'], [90.3 * 3.07 / 2, 'half-change']], D.dp[1]);
q('im-favg', 2, 'average-force', 'Application', 277 / 0.12, 'N', [[277 * 0.12, 'multiplied'], [277, 'impulse-for-force']]);
q('im-ground', 2, 'average-force', 'Challenge', 277 / 0.12 + D.W, 'N', [[277 / 0.12, 'forgot-weight'], [277 / 0.12 - D.W, 'weight-subtracted']]);
q('im-peak-x', 2, 'average-force', 'Application', 6800 / D.W, '', [[6800 / 90.3, 'mass-not-weight'], [6800 - D.W, 'difference-for-ratio'], [D.W / 6800, 'inverted-rate']], D.x[1]);
q('im-stiff-x', 2, 'interaction-time', 'Foundation', 0.12 / 0.06, '', [[0.06 / 0.12, 'inverted-rate'], [4, 'squared-time']]);
q('im-stiff', 2, 'interaction-time', 'Application', 277 / 0.06, 'N', [[277 / 0.12, 'same-force'], [277 * 0.06, 'multiplied']]);
q('im-area', 2, 'force-time-graphs', 'Foundation', 0.5 * 6800 * 0.11, 'N·s', [[6800 * 0.11, 'rectangle-not-triangle'], [6800 / 0.11, 'divided']]);
q('im-area-net', 2, 'force-time-graphs', 'Challenge', 0.5 * 6800 * 0.11 - D.W * 0.11, 'N·s', [[0.5 * 6800 * 0.11, 'forgot-weight'], [6800 * 0.11 - D.W * 0.11, 'rectangle-not-triangle']]);
q('im-area-avg', 2, 'force-time-graphs', 'Application', 0.5 * 6800 * 0.11 / 0.11, 'N', [[6800, 'peak-for-average'], [0.5 * 6800 * 0.11, 'impulse-for-force']]);
q('im-perp', 2, 'landing-slope', 'Challenge', 3.07 * Math.cos(slope * RAD) - 4.6 * Math.sin(slope * RAD), 'm/s', [[3.07, 'vertical-not-perpendicular'], [vAlong, 'along-not-perpendicular'], [vMag, 'whole-velocity']], vPerp);
q('im-slope-dp', 2, 'landing-slope', 'Application', 90.3 * 0.838, 'N·s', [[90.3 * 3.07, 'vertical-not-perpendicular'], [90.3 * vMag, 'whole-velocity']]);
q('im-slope-x', 2, 'landing-slope', 'Application', 277 / 75.7, '', [[277 - 75.7, 'difference-for-ratio'], [75.7 / 277, 'inverted-rate']]);
q('kc-im-1', 2, 'average-force', 'Foundation', 240 / 0.15, 'N', [[240 * 0.15, 'multiplied'], [240, 'impulse-for-force']]);
q('kc-im-2', 2, 'force-time-graphs', 'Foundation', 0.5 * 4400 * 0.12, 'N·s', [[4400 * 0.12, 'rectangle-not-triangle']]);
q('kc-im-3', 2, 'average-force', 'Foundation', K.fallSpeed(0.20, g), 'm/s', [[2 * g * 0.20, 'no-root'], [Math.sqrt(g * 0.20), 'no-two']]);
// Lesson 3: Push and Pull
q('co-recoil', 3, 'conservation', 'Foundation', cart.vR, 'm/s', [[-cart.u, 'same-speed'], [-cart.u * mR / mB, 'mass-ratio-flipped'], [-cart.vR, 'sign']]);
q('co-ke-cart', 3, 'collision-types', 'Application', cart.ke, 'J', [[0.5 * mB * cart.u ** 2, 'one-part'], [0, 'ke-conserved']]);
q('co-total-up', 3, 'conservation', 'Foundation', pull.p, 'kg·m/s', [[mR * pull.v0, 'forgot-bike'], [0.5 * M * pull.v0 ** 2, 'energy-for-momentum']]);
q('co-rider-up', 3, 'conservation', 'Application', pull.vR, 'm/s', [[pull.v0, 'no-share'], [pull.vR - pull.v0, 'change-for-velocity'], [(pull.p - mB * pull.vB) / M, 'one-mass']]);
q('co-catch', 3, 'conservation', 'Application', pull.vC, 'm/s', [[(pull.vB + pull.vR) / 2, 'averaged-velocities'], [pull.vB, 'no-share']]);
q('co-ke-before', 3, 'collision-types', 'Application', pull.keB, 'J', [[0.5 * mB * pull.vB ** 2, 'one-part'], [mB * pull.vB ** 2 + mR * pull.vR ** 2, 'no-half']]);
q('co-ke-lost', 3, 'collision-types', 'Challenge', pull.keB - pull.keA, 'J', [[pull.keA, 'after-not-lost'], [pull.keB, 'before-not-lost']]);
q('co-2d-x', 3, 'two-d', 'Application', twoD.r.x, 'm/s', [[4.6, 'no-share'], [(twoD.p.x - mB * 5.6) / M, 'one-mass']]);
q('co-2d-y', 3, 'two-d', 'Application', twoD.r.y, 'm/s', [[1.0, 'no-share'], [(twoD.p.y - mB * 1.5) / mR, 'sign-dropped']]);
q('co-2d-mag', 3, 'two-d', 'Application', Math.hypot(4.44, 1.40), 'm/s', [[4.44 + 1.40, 'added-components'], [V.mag(twoD.v0), 'velocities-before']], twoD.mag);
q('co-2d-angle', 3, 'two-d', 'Challenge', deg(Math.atan2(1.40, 4.44)), '°', [[90 - deg(Math.atan2(1.40, 4.44)), 'angle-from-other-axis'], [deg(Math.atan2(1.0, 4.6)), 'velocities-before']], twoD.ang);
q('kc-co-1', 3, 'conservation', 'Foundation', -10 * 3.0 / 60, 'm/s', [[-3.0, 'same-speed'], [-3.0 * 60 / 10, 'mass-ratio-flipped']]);
q('kc-co-2', 3, 'collision-types', 'Application', 0.5 * 10 * 5 ** 2 + 0.5 * 50 * 1 ** 2 - 0.5 * 60 * (100 / 60) ** 2, 'J', [[0.5 * 60 * (100 / 60) ** 2, 'after-not-lost'], [0.5 * 10 * 25 + 0.5 * 50, 'before-not-lost']]);
// Lesson 4: Where's the Middle?
q('cm-height', 4, 'find-com', 'Foundation', ycm, 'm', [[(P.hR + P.hB) / 2, 'simple-average'], [mR * P.hR + mB * P.hB, 'no-divide']]);
q('cm-back', 4, 'find-com', 'Application', mR * 0.30 / M, 'm', [[0.30, 'whole-shift'], [0.15, 'simple-average'], [mB * 0.30 / M, 'wrong-body']]);
q('cm-vel', 4, 'com-motion', 'Application', (mB * pull.vB + mR * pull.vR) / M, 'm/s', [[(pull.vB + pull.vR) / 2, 'averaged-velocities'], [pull.vB, 'one-part']]);
q('cm-peak-t', 4, 'com-in-air', 'Foundation', P.air / 2, 's', [[P.air, 'full-flight']]);
q('cm-vup', 4, 'com-in-air', 'Application', g * 0.24, 'm/s', [[g * 0.48, 'full-flight'], [0.24 / g, 'inverted-rate']]);
q('cm-rise', 4, 'com-in-air', 'Application', 2.35 ** 2 / (2 * g), 'm', [[2.35 ** 2 / g, 'no-two'], [2.35 / (2 * g), 'no-square']], hop.rise);
q('cm-clear', 4, 'com-in-air', 'Challenge', P.box - 0.282, 'm', [[0.282, 'com-for-bike'], [P.box, 'whole-box']], P.box - hop.rise);
q('cm-tuck', 4, 'com-motion', 'Challenge', tuck * mR / M, 'm', [[tuck, 'whole-shift'], [tuck / 2, 'simple-average'], [tuck * mB / M, 'wrong-body']], dB);
q('kc-cm-1', 4, 'find-com', 'Foundation', (60 * 1.0 + 12 * 0.4) / 72, 'm', [[0.7, 'simple-average'], [64.8, 'no-divide']]);
q('kc-cm-2', 4, 'com-motion', 'Foundation', (20 * 3 + 80 * 1) / 100, 'm/s', [[2, 'averaged-velocities'], [3, 'one-part']]);

const unitOK = u => u === '' || u === '°' || !!Qk.unitOf(u);
for (const it of Q) {
  const r = sig3(it.value);
  ok(`${it.id}: unit "${it.unit}" is known to quantity.js`, unitOK(it.unit));
  ok(`${it.id}: finite`, Number.isFinite(it.value));
  ok(`${it.id}: its three-figure rounding ${r} lands in its window`, inWin(r, it.value));
  if (it.exact !== undefined) ok(`${it.id}: the key from shown values (${sig3(it.value)}) is in the exact key's window (${it.exact.toFixed(4)})`, inWin(it.value, it.exact), { key: it.value, exact: it.exact });
  for (const [t, code] of it.traps) ok(`${it.id}: trap ${sig3(t)} (${code}) is outside the window`, !inWin(t, it.value), { key: it.value, t });
}
// Signs: where a prompt names a positive direction
ok('mo-pull-rider is negative (−0.4 m/s)', near(Q.find(x => x.id === 'mo-pull-rider').value, -0.4, 1e-12));
ok('co-recoil is negative (−0.32 m/s)', near(cart.vR, -0.32, 1e-12));
console.log('== Number keys ==');
for (const it of Q) console.log(`${it.id.padEnd(14)} L${it.L} ${it.skill.padEnd(19)} ${String(sig3(it.value)).padStart(9)} ${it.unit.padEnd(7)} exact ${+it.value.toFixed(5)}  traps: ${it.traps.map(([t, c]) => c + '=' + sig3(t)).join(', ')}`);

// ---------------- choice items: exactly one right option, distinct options ----------------
const C = {
  'mo-dir': ['up and forward, 27° above horizontal', ['straight up', 'straight forward', 'it has no direction']],
  'mo-compare': ['the bike: the same size momentum at a higher speed means more kinetic energy', ['the rider: more mass means more kinetic energy', 'the same: equal momentum means equal energy', 'neither has kinetic energy, because the momenta cancel']],
  'kc-mo-4': ['momentum', ['kinetic energy', 'mass', 'speed']],
  'im-why-peak': ['the force rises and falls during the stop, so its peak is higher than its average', ['the study measured a different rider, so the numbers can’t be compared', 'the average leaves out the weight', 'the peak is the impulse, not a force']],
  'im-why': ['only the part of the velocity into the ground has to be stopped, and the downslope lines up with the path', ['the rider is going slower on a slope', 'dirt on a slope is softer', 'gravity is weaker on a slope']],
  'kc-im-4': ['it halves', ['it doubles', 'it stays the same', 'it quarters']],
  'co-type-pull': ['an explosion: from rest, the two are set moving in opposite directions and kinetic energy is gained, from the rider’s muscles', ['elastic: kinetic energy is the same before and after', 'perfectly inelastic: they move together', 'momentum was created by the pull']],
  'co-type-catch': ['perfectly inelastic: they end up moving together and kinetic energy is lost', ['elastic: no kinetic energy is lost', 'an explosion: kinetic energy is gained', 'momentum is lost in the catch']],
  'kc-co-3': ['momentum in every case; kinetic energy only in an elastic one', ['kinetic energy in every case; momentum only in an elastic one', 'both, in every case', 'neither, when the bodies stick']],
  'cm-after': ['2.35 m/s up, the same as before the pull', ['5.0 m/s up, the bike’s speed', '1.93 m/s up, the rider’s speed', '3.46 m/s up, the average']],
  'cm-force': ['the ground pushing up on the wheels', ['the rider pulling up on the handlebars', 'the rider tucking their knees', 'the rider pushing the bike forward']],
  'cm-in-air': ['the same parabola: the tuck moves the bike and the body about a center of mass that doesn’t change', ['a higher parabola: the tuck lifts everything', 'a lower parabola: the tuck uses up energy', 'a straight line, because the bike is pulled up']],
  'kc-cm-3': ['one parabola, set at takeoff', ['a path that rises when the rider tucks', 'a path that follows the bike', 'a straight line']]
};
for (const [id, [right, wrong]] of Object.entries(C)) {
  const all = [right, ...wrong];
  ok(`${id}: 4 distinct options, one right`, all.length === 4 && new Set(all).size === 4);
}
ok('mo-dir: the angle in its right option matches the model (27°)', Math.round(hop.angle) === 27);
ok('cm-after: the COM speed is 2.35 m/s before and after the pull', near(pull.vC, 2.35, 1e-12) && near((mB * pull.vB + mR * pull.vR) / M, 2.35, 1e-12));
ok('cm-after: its wrong options are the bike, the rider and the plain average', inWin(3.46, (pull.vB + pull.vR) / 2) && inWin(1.93, pull.vR));
ok('mo-compare: the bike has more KE at equal and opposite momentum', L1pull.keB > L1pull.keR && near(mB * L1pull.vB, -mR * L1pull.vR, 1e-12));
ok('co-type-pull: the cart pull gains KE; co-type-catch: the catch loses KE', cart.ke > 0 && pull.keB > pull.keA);
ok('im-why-peak: the triangle model peak is twice its average', near(0.5 * 6800 * 0.11 / 0.11, 3400, 1e-9));

// ---------------- practice spaces ----------------
const range = (a, b, s) => { const r = []; for (let x = a; x <= b + 1e-9; x += s) r.push(+x.toFixed(4)); return r; };
const S = {};
S['p-mo-p'] = []; for (const r of range(50, 90, 5)) for (const b of range(10, 16, 2)) for (const v of range(3.0, 7.0, 0.5)) S['p-mo-p'].push({ key: (r + b) * v, traps: [[r * v, 'forgot-bike'], [0.5 * (r + b) * v * v, 'energy-for-momentum']] });
S['p-im-drop'] = []; for (const h of range(0.20, 0.80, 0.05)) S['p-im-drop'].push({ key: K.fallSpeed(h, g), traps: [[2 * g * h, 'no-root'], [Math.sqrt(g * h), 'no-two']] });
S['p-im-force'] = []; for (const m of range(80, 100, 5)) for (const v of range(2.0, 4.0, 0.5)) for (const t of [0.08, 0.10, 0.12, 0.15]) S['p-im-force'].push({ key: m * v / t, traps: [[m * v * t, 'multiplied'], [m * v, 'impulse-for-force']] });
S['p-co-recoil'] = []; for (const r of range(50, 90, 5)) for (const b of range(10, 16, 2)) for (const u of range(1.0, 3.0, 0.5)) S['p-co-recoil'].push({ key: -b * u / r, traps: [[-u, 'same-speed'], [-u * r / b, 'mass-ratio-flipped'], [b * u / r, 'sign']] });
S['p-cm-two'] = []; for (const r of range(50, 90, 5)) for (const h of range(0.90, 1.10, 0.05)) for (const b of range(10, 16, 2)) S['p-cm-two'].push({ key: (r * h + b * 0.45) / (r + b), traps: [[(h + 0.45) / 2, 'simple-average']] });
for (const [k, sheets] of Object.entries(S)) {
  ok(`${k}: at least 10 sheets (${sheets.length})`, sheets.length >= 10);
  let bad = 0, trapIn = 0;
  for (const s of sheets) { if (!Number.isFinite(s.key) || s.key === 0 || !inWin(sig3(s.key), s.key)) bad++; for (const [t] of s.traps) if (inWin(t, s.key)) trapIn++; }
  ok(`${k}: every key finite, nonzero, its rounding in its window`, bad === 0, bad);
  ok(`${k}: no trap inside its sheet's window`, trapIn === 0, trapIn);
  console.log(`practice ${k}: ${sheets.length} sheets; e.g. ${sig3(sheets[0].key)} … ${sig3(sheets[sheets.length - 1].key)}`);
}

// ---------------- the final: 12 items, four rounds ----------------
const R4 = {
  A: { mo: [70, 12, 5.0], j: [36, 12], ke: [12, 3.0], fo: [90, 3.0, 0.10], ar: [6000, 0.10], sl: [4.0, 3.0, 20], rc: [75, 12, 2.5], lo: [15, 4.0, 60, 1.5], td: [75, 12, [4.0, 1.0], [5.0, -1.0]], ct: [70, 1.05, 12], cv: [12, 5.0, 70, 1.2], ri: 0.50 },
  B: { mo: [80, 14, 4.5], j: [28, 14], ke: [14, 2.5], fo: [85, 2.4, 0.12], ar: [5400, 0.10], sl: [5.0, 3.5, 25], rc: [80, 16, 2.0], lo: [12, 5.0, 60, 1.4], td: [60, 12, [5.0, 1.2], [6.0, -1.0]], ct: [80, 0.95, 14], cv: [14, 4.0, 70, 1.8], ri: 0.44 },
  C: { mo: [65, 10, 6.0], j: [30, 10], ke: [10, 3.0], fo: [95, 2.0, 0.08], ar: [7000, 0.09], sl: [4.5, 3.2, 15], rc: [50, 10, 3.0], lo: [16, 4.5, 64, 1.5], td: [80, 16, [4.5, 0.8], [6.0, -1.2]], ct: [60, 1.10, 10], cv: [10, 5.5, 75, 1.4], ri: 0.52 },
  D: { mo: [90, 16, 4.0], j: [42, 14], ke: [14, 3.0], fo: [80, 3.5, 0.14], ar: [4800, 0.15], sl: [5.5, 4.0, 30], rc: [90, 18, 3.0], lo: [14, 5.0, 70, 1.4], td: [70, 14, [4.0, 1.5], [6.0, -1.5]], ct: [90, 0.95, 16], cv: [16, 4.5, 80, 1.2], ri: 0.40 }
};
function finalRound(r) {
  const it = [];
  const add = (id, L, skill, unit, key, traps) => it.push({ id, L, skill, unit, key, traps });
  const [mr, mb, v] = r.mo; add('f-mo-p', 1, 'momentum', 'kg·m/s', (mr + mb) * v, [[mr * v, 'forgot-bike'], [0.5 * (mr + mb) * v * v, 'energy-for-momentum']]);
  const [J, m] = r.j; add('f-mo-j', 1, 'impulse', 'm/s', J / m, [[J * m, 'multiplied'], [m / J, 'inverted-rate']]);
  const [km, kv] = r.ke; add('f-mo-ke', 1, 'momentum-vs-energy', 'J', 0.5 * km * kv * kv, [[km * kv, 'momentum-for-energy'], [km * kv * kv, 'no-half']]);
  const [fm, fv, ft] = r.fo; add('f-im-force', 2, 'average-force', 'N', fm * fv / ft, [[fm * fv * ft, 'multiplied'], [fm * fv, 'impulse-for-force']]);
  const [aF, at] = r.ar; add('f-im-area', 2, 'force-time-graphs', 'N·s', 0.5 * aF * at, [[aF * at, 'rectangle-not-triangle'], [aF / at, 'divided']]);
  const [sx, sy, sa] = r.sl; const vp = sy * Math.cos(sa * RAD) - sx * Math.sin(sa * RAD);
  add('f-im-slope', 2, 'landing-slope', 'm/s', vp, [[sy, 'vertical-not-perpendicular'], [sx * Math.cos(sa * RAD) + sy * Math.sin(sa * RAD), 'along-not-perpendicular'], [Math.hypot(sx, sy), 'whole-velocity']]);
  const [rr, rb, ru] = r.rc; add('f-co-recoil', 3, 'conservation', 'm/s', -rb * ru / rr, [[-ru, 'same-speed'], [-ru * rr / rb, 'mass-ratio-flipped'], [rb * ru / rr, 'sign']]);
  const [lb, lvb, lr, lvr] = r.lo; const lp = lb * lvb + lr * lvr, lv = lp / (lb + lr), lk0 = 0.5 * lb * lvb ** 2 + 0.5 * lr * lvr ** 2, lk1 = 0.5 * (lb + lr) * lv ** 2;
  add('f-co-lost', 3, 'collision-types', 'J', lk0 - lk1, [[lk1, 'after-not-lost'], [lk0, 'before-not-lost']]);
  const [tm, tb, [vx0, vy0], [bx, by]] = r.td; const TM = tm + tb; const rx = (TM * vx0 - tb * bx) / tm, ry = (TM * vy0 - tb * by) / tm;
  add('f-co-2d', 3, 'two-d', 'm/s', Math.hypot(rx, ry), [[Math.abs(rx) + Math.abs(ry), 'added-components'], [Math.hypot(vx0, vy0), 'velocities-before']]);
  const [cm, ch, cb] = r.ct; add('f-cm-two', 4, 'find-com', 'm', (cm * ch + cb * 0.45) / (cm + cb), [[(ch + 0.45) / 2, 'simple-average']]);
  const [vb, vvb, vr, vvr] = r.cv; add('f-cm-vel', 4, 'com-motion', 'm/s', (vb * vvb + vr * vvr) / (vb + vr), [[(vvb + vvr) / 2, 'averaged-velocities'], [vvb, 'one-part']]);
  add('f-cm-rise', 4, 'com-in-air', 'm', g * r.ri ** 2 / 8, [[g * r.ri ** 2 / 2, 'full-flight'], [g * r.ri ** 2 / 4, 'no-two']]);
  return it;
}
console.log('== Final rounds ==');
const lessonKeys = Q.map(x => ({ L: x.L, unit: x.unit, v: x.value, id: x.id }));
const sameKind = (a, b) => (Qk.unitOf(a) || {}).kind === (Qk.unitOf(b) || {}).kind;
for (const [name, r] of Object.entries(R4)) {
  const it = finalRound(r);
  ok(`round ${name}: 12 items, 3 per lesson`, it.length === 12 && [1, 2, 3, 4].every(L => it.filter(x => x.L === L).length === 3));
  ok(`round ${name}: the final covers 12 distinct skills`, new Set(it.map(x => x.skill)).size === 12);
  for (const x of it) {
    ok(`round ${name} ${x.id}: finite, rounding in window`, Number.isFinite(x.key) && inWin(sig3(x.key), x.key));
    for (const [t, c] of x.traps) ok(`round ${name} ${x.id}: trap ${c} outside the window`, !inWin(t, x.key), { key: x.key, t });
    for (const l of lessonKeys) if (l.L === x.L && sameKind(l.unit, x.unit)) ok(`round ${name} ${x.id}: not in the window of lesson key ${l.id}`, !inWin(x.key, l.v) && !inWin(l.v, x.key), { key: x.key, lesson: l.v });
  }
  for (let i = 0; i < it.length; i++) for (let j = i + 1; j < it.length; j++) if (sameKind(it[i].unit, it[j].unit)) ok(`round ${name}: ${it[i].id} and ${it[j].id} don't share a window`, !inWin(it[i].key, it[j].key) && !inWin(it[j].key, it[i].key), [it[i].key, it[j].key]);
  console.log(name, it.map(x => `${x.id}=${sig3(x.key)}`).join(' | '));
}


// ---------------- worked examples and predictions (A6) ----------------
const WE = {};
WE.L1 = { pR: 68 * 5.2, pB: 14 * 5.2, p: 82 * 5.2, pullV: 25 / 14 };
WE.L2 = { v: K.fallSpeed(0.29, g) }; WE.L2.dp = D.m * WE.L2.v; WE.L2.net = WE.L2.dp / 0.12; WE.L2.ground = WE.L2.net + D.W; WE.L2.peakOverAvg = D.peak[0] / WE.L2.ground;
WE.L3 = { vR: -12 * 1.5 / 75 }; WE.L3.ke = 0.5 * 12 * 1.5 ** 2 + 0.5 * 75 * WE.L3.vR ** 2;
WE.L4 = { y: (68 * 0.98 + 14 * 0.45) / 82 };
const PR = { L2peakRatio: D.peak[2] / D.peak[0], L2dpRatio: Math.sqrt(0.67 / 0.29), L2hRatio: 0.67 / 0.29 };
ok('worked example L1: 68 kg + 14 kg at 5.2 m/s = 426.4 kg·m/s', near(WE.L1.p, 426.4, 1e-9) && near(WE.L1.pR + WE.L1.pB, WE.L1.p, 1e-9));
ok('worked example L2: ground push is the net force plus the weight; the study peak is about twice it', WE.L2.peakOverAvg > 1.9 && WE.L2.peakOverAvg < 2.1);
ok('worked example L3: the momenta are equal and opposite', near(12 * 1.5 + 75 * WE.L3.vR, 0, 1e-12));
ok('prediction L2: the peak ratio (≈1.45) is near the Δp ratio (≈1.52), far from the height ratio (≈2.31)', Math.abs(PR.L2peakRatio - 1.5) < 0.1 && PR.L2hRatio > 2.2);
ok('prediction L1: the bike gains 37.5 J, the rider 6.0 J', near(L1pull.keB, 37.5, 1e-9) && near(L1pull.keR, 6, 1e-9));
ok('prediction L4: the tucked wheels peak above the box (0.498 m > 0.33 m)', hop.rise + dB > P.box);
console.log('== Worked examples and predictions ==');
console.log(JSON.stringify({ L1: { pR: f4(WE.L1.pR), pB: f4(WE.L1.pB), p: f4(WE.L1.p), pullV: f4(WE.L1.pullV) }, L2: { v: f4(WE.L2.v), dp: f4(WE.L2.dp), net: f4(WE.L2.net), ground: f4(WE.L2.ground), peakOverAvg: f4(WE.L2.peakOverAvg) }, L3: { vR: f4(WE.L3.vR), ke: f4(WE.L3.ke) }, L4: { y: f4(WE.L4.y) }, predictions: { peakRatio: f4(PR.L2peakRatio), dpRatio: f4(PR.L2dpRatio), hRatio: f4(PR.L2hRatio) } }));

console.log(`Checks: ${pass} passed, ${fail} failed.`);
process.exit(fail ? 1 : 0);
```

### A10.2 The script's output

```
== The model (A5) ==
hop {"M":87,"vUp":2.352,"tPeak":0.24,"rise":0.2822,"dx":2.208,"pX":400.2,"pUp":204.624,"angle":27.0809}
drops {"m":90.2857,"v":[2.3841,3.0672,3.6238],"dp":[215.2514,276.9285,327.1783],"xWeight":[6.1509,7.6849,8.9032],"triangle_s":[0.1172,0.1101,0.1071],"rearShare":[0.6171,0.5688,0.5617]}
slope {"vMag":5.5304,"belowDeg":33.7188,"vPerp":0.8383,"vAlong":5.4665,"dpFlat":277.221,"dpSlope":75.6714}
com {"ycm":0.9241,"tuckBikeUp":0.2155,"tuckRiderDown":-0.0345,"wheelsPeak":0.4978}
cart {"vR":-0.32,"ke":27.84} pull {"p":204.45000000000002,"vR":1.926,"keBefore":289.1054,"vTogether":2.35,"keAfter":240.2288,"lost":48.8766}
twoD {"p":[400.2,87],"rider":[4.44,1.4],"mag":4.6555,"ang":17.5009} L1pull {"vB":2.5,"vR":-0.4,"keB":37.5,"keR":6.000000000000001}
== Number keys ==
mo-p-rider     L1 momentum                  345 kg·m/s  exact 345  traps: energy-for-momentum=793, system-for-part=400, inverted-rate=16.3
mo-p-bike      L1 momentum                 55.2 kg·m/s  exact 55.2  traps: wrong-body=345, energy-for-momentum=127
mo-p-total     L1 momentum                  400 kg·m/s  exact 400.2  traps: forgot-bike=345, averaged-masses=200
mo-p-up        L1 momentum                  204 kg·m/s  exact 204.45  traps: horizontal-for-vertical=400, forgot-bike=176
mo-angle       L1 momentum                   27 °       exact 27.02158  traps: angle-from-other-axis=63
mo-j           L1 impulse                   204 N·s     exact 204  traps: divided=2270, inverted-rate=0.000441
mo-j-v         L1 impulse                  2.34 m/s     exact 2.34483  traps: multiplied=17700, forgot-bike=2.72, inverted-rate=0.426
mo-pull-bike   L1 impulse                   2.5 m/s     exact 2.5  traps: multiplied=360, whole-system=0.345
mo-pull-rider  L1 impulse                  -0.4 m/s     exact -0.4  traps: same-speed=2.5, same-speed=-2.5
mo-ke-bike     L1 momentum-vs-energy       37.5 J       exact 37.5  traps: momentum-for-energy=30, no-half=75
mo-ke-rider    L1 momentum-vs-energy          6 J       exact 6  traps: momentum-for-energy=30, same-p-same-ke=37.5, no-half=12
kc-mo-1        L1 momentum                  440 kg·m/s  exact 440  traps: energy-for-momentum=1210, inverted-rate=14.5
kc-mo-2        L1 impulse                   180 N·s     exact 180  traps: divided=1130
kc-mo-3        L1 impulse                  2.25 m/s     exact 2.25  traps: multiplied=14400, inverted-rate=0.444
im-v           L2 average-force            3.07 m/s     exact 3.06725  traps: no-root=9.41, no-two=2.17
im-mass        L2 average-force            90.3 kg      exact 90.28571  traps: weight-times-g=8670, weight-for-mass=885
im-dp          L2 average-force             277 N·s     exact 277.221  traps: weight-for-mass=2720, half-change=139
im-favg        L2 average-force            2310 N       exact 2308.33333  traps: multiplied=33.2, impulse-for-force=277
im-ground      L2 average-force            3190 N       exact 3193.13333  traps: forgot-weight=2310, weight-subtracted=1420
im-peak-x      L2 average-force            7.69         exact 7.68535  traps: mass-not-weight=75.3, difference-for-ratio=5920, inverted-rate=0.13
im-stiff-x     L2 interaction-time            2         exact 2  traps: inverted-rate=0.5, squared-time=4
im-stiff       L2 interaction-time         4620 N       exact 4616.66667  traps: same-force=2310, multiplied=16.6
im-area        L2 force-time-graphs         374 N·s     exact 374  traps: rectangle-not-triangle=748, divided=61800
im-area-net    L2 force-time-graphs         277 N·s     exact 276.672  traps: forgot-weight=374, rectangle-not-triangle=651
im-area-avg    L2 force-time-graphs        3400 N       exact 3400  traps: peak-for-average=6800, impulse-for-force=374
im-perp        L2 landing-slope           0.838 m/s     exact 0.83832  traps: vertical-not-perpendicular=3.07, along-not-perpendicular=5.47, whole-velocity=5.53
im-slope-dp    L2 landing-slope            75.7 N·s     exact 75.6714  traps: vertical-not-perpendicular=277, whole-velocity=499
im-slope-x     L2 landing-slope            3.66         exact 3.65918  traps: difference-for-ratio=201, inverted-rate=0.273
kc-im-1        L2 average-force            1600 N       exact 1600  traps: multiplied=36, impulse-for-force=240
kc-im-2        L2 force-time-graphs         264 N·s     exact 264  traps: rectangle-not-triangle=528
kc-im-3        L2 average-force            1.98 m/s     exact 1.9799  traps: no-root=3.92, no-two=1.4
co-recoil      L3 conservation            -0.32 m/s     exact -0.32  traps: same-speed=-2, mass-ratio-flipped=-12.5, sign=0.32
co-ke-cart     L3 collision-types          27.8 J       exact 27.84  traps: one-part=24, ke-conserved=0
co-total-up    L3 conservation              204 kg·m/s  exact 204.45  traps: forgot-bike=176, energy-for-momentum=240
co-rider-up    L3 conservation             1.93 m/s     exact 1.926  traps: no-share=2.35, change-for-velocity=-0.424, one-mass=1.66
co-catch       L3 conservation             2.35 m/s     exact 2.35  traps: averaged-velocities=3.46, no-share=5
co-ke-before   L3 collision-types           289 J       exact 289.10535  traps: one-part=150, no-half=578
co-ke-lost     L3 collision-types          48.9 J       exact 48.8766  traps: after-not-lost=240, before-not-lost=289
co-2d-x        L3 two-d                    4.44 m/s     exact 4.44  traps: no-share=4.6, one-mass=3.83
co-2d-y        L3 two-d                     1.4 m/s     exact 1.4  traps: no-share=1, sign-dropped=0.92
co-2d-mag      L3 two-d                    4.66 m/s     exact 4.65549  traps: added-components=5.84, velocities-before=4.71
co-2d-angle    L3 two-d                    17.5 °       exact 17.50086  traps: angle-from-other-axis=72.5, velocities-before=12.3
kc-co-1        L3 conservation             -0.5 m/s     exact -0.5  traps: same-speed=-3, mass-ratio-flipped=-18
kc-co-2        L3 collision-types          66.7 J       exact 66.66667  traps: after-not-lost=83.3, before-not-lost=150
cm-height      L4 find-com                0.924 m       exact 0.92414  traps: simple-average=0.725, no-divide=80.4
cm-back        L4 find-com                0.259 m       exact 0.25862  traps: whole-shift=0.3, simple-average=0.15, wrong-body=0.0414
cm-vel         L4 com-motion               2.35 m/s     exact 2.35  traps: averaged-velocities=3.46, one-part=5
cm-peak-t      L4 com-in-air               0.24 s       exact 0.24  traps: full-flight=0.48
cm-vup         L4 com-in-air               2.35 m/s     exact 2.352  traps: full-flight=4.7, inverted-rate=0.0245
cm-rise        L4 com-in-air              0.282 m       exact 0.28176  traps: no-two=0.564, no-square=0.12
cm-clear       L4 com-in-air              0.048 m       exact 0.048  traps: com-for-bike=0.282, whole-box=0.33
cm-tuck        L4 com-motion              0.216 m       exact 0.21552  traps: whole-shift=0.25, simple-average=0.125, wrong-body=0.0345
kc-cm-1        L4 find-com                  0.9 m       exact 0.9  traps: simple-average=0.7, no-divide=64.8
kc-cm-2        L4 com-motion                1.4 m/s     exact 1.4  traps: averaged-velocities=2, one-part=3
practice p-mo-p: 324 sheets; e.g. 180 … 742
practice p-im-drop: 13 sheets; e.g. 1.98 … 3.96
practice p-im-force: 100 sheets; e.g. 2000 … 2670
practice p-co-recoil: 180 sheets; e.g. -0.2 … -0.533
practice p-cm-two: 180 sheets; e.g. 0.825 … 1
== Final rounds ==
A f-mo-p=410 | f-mo-j=3 | f-mo-ke=54 | f-im-force=2700 | f-im-area=300 | f-im-slope=1.45 | f-co-recoil=-0.4 | f-co-lost=37.5 | f-co-2d=4.06 | f-cm-two=0.962 | f-cm-vel=1.76 | f-cm-rise=0.306
B f-mo-p=423 | f-mo-j=2 | f-mo-ke=43.8 | f-im-force=1700 | f-im-area=270 | f-im-slope=1.06 | f-co-recoil=-0.4 | f-co-lost=64.8 | f-co-2d=5.07 | f-cm-two=0.876 | f-cm-vel=2.17 | f-cm-rise=0.237
C f-mo-p=450 | f-mo-j=3 | f-mo-ke=45 | f-im-force=2380 | f-im-area=315 | f-im-slope=1.93 | f-co-recoil=-0.6 | f-co-lost=57.6 | f-co-2d=4.37 | f-cm-two=1.01 | f-cm-vel=1.88 | f-cm-rise=0.331
D f-mo-p=424 | f-mo-j=3 | f-mo-ke=63 | f-im-force=2000 | f-im-area=360 | f-im-slope=0.714 | f-co-recoil=-0.6 | f-co-lost=75.6 | f-co-2d=4.17 | f-cm-two=0.875 | f-cm-vel=1.75 | f-cm-rise=0.196
== Worked examples and predictions ==
{"L1":{"pR":353.6,"pB":72.8,"p":426.4,"pullV":1.7857},"L2":{"v":2.3841,"dp":215.2514,"net":1793.762,"ground":2678.562,"peakOverAvg":2.0318},"L3":{"vR":-0.24,"ke":15.66},"L4":{"y":0.8895},"predictions":{"peakRatio":1.4475,"dpRatio":1.52,"hRatio":2.3103}}
Checks: 783 passed, 0 failed.
```

## A11. Sources

The brief's verified facts used here (all accessed 2026-12-11):

| # | Used for | Source |
|---|---|---|
| F1–F8 | the bunny hop: the rider, bike, box, phases, speed, and the two-body findings (A4, A5; Lessons 1, 3, 4) | P.J. Madigan & K.M. Barthels, "A two-dimensional kinematic analysis of a 'bunny hop' performed by a skilled mountain biker", ISBS 1995: https://ojs.ub.uni-konstanz.de/cpa/article/view/2920 |
| F9–F15 | the drop-off landings: riders, heights, force platforms, peaks, the weight ratio, absorption, the test bike (A4, A5; Lesson 2) | K.C. Phillips, M.A. Kilgas & R.L. Jensen, "The influence of drop height on ground reaction forces in mountain biking", ISBS 2015, pp. 1157–1160: https://ojs.ub.uni-konstanz.de/cpa/article/view/6619 |
| Careers | the two occupations (A4) | BLS Occupational Outlook Handbook: [bioengineers and biomedical engineers](https://www.bls.gov/ooh/architecture-and-engineering/biomedical-engineers.htm); [mechanical engineers](https://www.bls.gov/ooh/architecture-and-engineering/mechanical-engineers.htm) |

R1–R6 (the runner-up's helmet tests) aren't used.

**Standards** (read 2026-12-11 for Soft Landings, the same pages): AP Physics 1 course page (https://apcentral.collegeboard.org/courses/ap-physics-1/course); NGSS [HS-PS2-2](https://www.nextgenscience.org/pe/hs-ps2-2-motion-and-stability-forces-and-interactions) and [HS-PS2-3](https://www.nextgenscience.org/pe/hs-ps2-3-motion-and-stability-forces-and-interactions); CCSS pages for [HSA-CED](https://www.thecorestandards.org/Math/Content/HSA/CED/), [HSG-SRT](https://www.thecorestandards.org/Math/Content/HSG/SRT/) and [HSN-VM](https://www.thecorestandards.org/Math/Content/HSN/VM/) (read 2026-12-08).

**Reference text for the lab's `REFS`:** OpenStax *College Physics 2e*, chapter 8 (Linear Momentum and Collisions), as the blueprint (§2) names it. The implementer records the section links.

---

# PART B: IMPLEMENTATION REQUIREMENTS

## B1. Placement

- **Lab:** id `two-bodies`, route `learning-lab/two-bodies/`, on the kit's mission shell (`mountMissions`). Root class `.twb`. MTB styling.
- **Sport:** MTB (no `sport` field). It's listed first on the four MTB Physics topic pages (`classes/physics/…`), and under "Also in Mountain Biking" on the Ski ones. Soft Landings stays first on the Ski pages and moves to "Also in Skiing" on the MTB pages.
- **Home topic:** `phys1.momentum-and-collisions`.
- **Each topic → its lesson route:**

| Topic | Route |
|---|---|
| `phys1.momentum-and-collisions` | `learning-lab/two-bodies/#momentum` |
| `phys1.impulse-and-force` | `#landing` |
| `phys1.conservation-of-momentum` | `#pull` |
| `phys1.center-of-mass` | `#box` |

- **Topic hooks:** unchanged (the course map's MTB hooks already fit: "Landing a jump or hitting a root…", "Land stiff-legged…", "Riders talk about moving their weight around…").
- **Nothing else changes:** no other lab is altered.

## B2. Reuse

- **The kit, as it is:** the mission shell (`missions.js`), `ask.js` question types (quantity, number, choice, written), hints, practice sheets, the final, the artifact and the report; `kinematics.js` and `vec.js` for every fall, rise and component; `energybars.js` for the kinetic-energy bars (Lessons 1 and 3); `plot.js` for the force–time graphs; `controls.js`; `dom.js` (`el()`, `svg()`); the floating calculator; Lock In; Fresh start.
- **No kit change.** `quantity.js` already reads every unit the lab needs (kg, kg·m/s and N·s, N, J, m/s, m, s, °). The implementer confirms it with the A10 keys.
- **No new engine:** momentum, impulse, the center of mass and the pushes are one-line formulas in the lab's `logic/model.js`, built on `kinematics.js` and `vec.js`.
- **Reference labs:** Soft Landings (`learning-lab/soft-landings/`), the same unit's skills on the same shell; Speed Without Pedals for an MTB physics lab with quantity answers and energy bars.

## B3. Interactive activity requirements

| Interactive | Controls (and keyboard) | Live updates | Computed from the model | Presets | Graded? | Reduced motion |
|---|---|---|---|---|---|---|
| **Momentum bench** (L1) | rider 50–90 kg, bike 10–16 kg, speed 3–7 m/s (sliders with typed boxes); a pull impulse 0–40 N·s on the carts | a momentum arrow per body and for the pair; bars of each body's momentum and kinetic energy after the pull (no numbers) | p = mv; Δv = J/m; KE = ½mv² | the test pair at 4.6 m/s; the 30 N·s pull | no | static |
| **Drop bench** (L2) | drop 29 / 48 / 67 cm (F9); stop time 0.05–0.20 s (step 0.01); flat / 25° downslope | the pair's drop and touchdown; the velocity's along and into-the-ground arrows (dashed and solid, labelled); a simulated F–t triangle of area Δp + W·Δt whose peak falls as the time grows; the study's measured peak at that height as a labelled line (F11, disclaimer 4) | `kinematics.fallSpeed`; v⊥ by `vec.dot`; the triangle from the model | the three drops | no | drawn at once, no animation |
| **Pull table** (L3) | rider 50–90 kg, bike 10–16 kg; the bike's velocity after; modes: carts / in the air / 2-D | before-and-after strip with momentum arrows; a total-momentum bar that stays level; a KE bar (the lab's own, unnumbered: *approved deviation 2026-12-12*) that rises after a pull and falls after a catch; the center-of-mass dot | conservation by components | the cart pull (2.0 m/s); the in-air pull and catch; the 2-D push | no | static before and after |
| **Hop strobe** (L4) | "No tuck" / "Tuck"; a balance beam with two masses and heights | strobe frames every 0.04 s (figures every 0.08 s: *approved deviation 2026-12-12*) over the 0.33 m box with a stick-figure rider, the bike and a center-of-mass dot; with "Tuck", the bike rises relative to the dot and the body dips; the balance point | `kinematics` for the dot's parabola; the tuck's split from the mass ratio; the figure's pose is drawing only | the test pair; rider and bike heights | no | static strobe |

Every drawing is from the model, and no drawing decides a result. **No bench prints a number a question asks for** (Soft Landings review I1): bars and arrows have no value labels, and the strobe shows no heights or times. Each interactive states its model beside it (blueprint §3): "Two rigid bodies · no air drag · takeoff and landing at the same height · stop times are model values · g = 9.8 m/s²".

## B4. Progress, XP and reporting

- **Question kinds** (`two-bodies:<kind>`, lowercase): every id in A7, the practice kinds `p-mo-p`, `p-im-drop`, `p-im-force`, `p-co-recoil` and `p-cm-two`, and the 12 final ids.
- **Skills:** each kind maps to the full skill id of its A7 "Skill" column (`phys1.<topic>.<skill>`). Practice kinds: `p-mo-p` → momentum; `p-im-drop` → average-force; `p-im-force` → average-force and interaction-time; `p-co-recoil` → conservation; `p-cm-two` → find-com.
- **Practice keys:** generated sheets get a question key so new numbers count as new questions.
- **`content/classes/activities.mjs`:** a `TWO_BODIES` map and the activity entry (type `lab`, status `live`, access `public`, home `phys1.momentum-and-collisions`, route, summary, objectives, tracking `{ gameId: 'two-bodies', questions: TWO_BODIES }`). Then `build-classes.mjs` and `build-catalog.mjs`.
- **`supabase/rewards.sql`:** a `reward_activities` row for `two-bodies` ('Two Bodies', 'lab', 'phys1', in the same form as Speed Without Pedals'), and `('two-bodies.final', 'two-bodies', 'Two Bodies: Two-Body Analyst', array[the 12 final ids])` in `reward_assessments`.
- **`scripts/check-site.mjs`:** the `LABS` entry (with `course: 'phys1'`), the B6 disclaimers, the topic → lesson link check for all four routes, and the kit-coupling list.
- **Knowledge base:** `build-knowledge-base.mjs`, and a row in `curriculum/mtb-research/used-concepts.md` (rider and bike as two bodies: a bunny hop's momentum transfer and center of mass, drop-off landing forces from force platforms).
- **The report:** accuracy by lesson, slips by misconception (grouped: momentum and energy · impulse · landings and force · graphs · slopes · conservation · energy in interactions · center of mass · units), the written answers, and buttons to revisit. Slips appear once, grouped (Speed Without Pedals review N6).

## B5. Visual and accessibility requirements

- **Palette:** the site's dark lab palette.
- **Art:** original side-on line drawings: a platform drop, a 25° transition, a 0.33 m box, a stick-figure rider and a simple bike. No photos and no brand names (the studies' bike and suspension brands aren't shown), so no licensing question.
- **Graphs:** force–time graphs by `plot.js`, with axis labels and units, a screen-reader description and a data-table alternative.
- **Directions:** a "+" arrow on every drawing shows the positive direction. Negative values are written with "−", never shown by colour alone. The along and into-the-ground arrows differ by line style and label, not colour alone.
- **Units in answer boxes:** each quantity box has a visible hint of the expected kind.
- Everything else per `teaching-framework.md` §5: keyboard, labels, `aria-live` feedback, reduced motion, 390 px with no sideways scroll, 44 px targets.

## B6. Disclaimers to enforce

check-site must find all five strings, word for word, in the lab:
1. "This lab studies published measurements of a bunny hop and of drop-off landings. It isn't a guide to doing either. Don't try a hop, a drop or a landing because of a number here."
2. "The study bikes' suspension and tire details describe the research, not settings to copy."
3. "The stop time, the downslope landing and the center-of-mass heights are model values, not measurements."
4. "One rider (the bunny hop) and eight riders (the drops): what they measured, not what every rider does."
5. "The lab and its analyst are fictional; the data come from two published studies."

**Where:**
- Disclaimer 1: every mission and the Hop Report.
- Disclaimer 2: beside F15 in Lesson 2.
- Disclaimer 3: beside the drop bench and the hop strobe, and on the report.
- Disclaimer 4: beside every study value (Lessons 1–2's facts, the drop bench's peak line, the report).
- Disclaimer 5: the opening screen and the report.

## B7. Acceptance criteria

1. Every A10 value is recomputed by `scripts/test-two-bodies.mjs` from the lab's model through `kinematics.js` and `vec.js`, and matches.
2. Every question in every lesson, practice sheet and final round is well formed: it accepts its own answer (typed with a unit, and at its three-figure rounding), rejects every trap with the right code, and no trap sits in the answer's window.
3. Equivalent units are accepted: 277 N·s and 277 kg·m/s for `im-dp`; 3.19 kN for `im-ground`; 0.0375 kJ for `mo-ke-bike`. A unit of the wrong kind gives `wrong-unit` (277 J for an impulse).
4. Signs: −0.32 m/s is accepted for `co-recoil` and +0.32 isn't; −0.4 m/s for `mo-pull-rider`.
5. All 13 unit skills are tracked: `questionKinds()` covers every skill in A2, and `activities.mjs` maps every kind.
6. The four MTB topic pages link to the four routes, with Two Bodies listed first; Soft Landings is under "Also in Skiing" there, and Two Bodies under "Also in Mountain Biking" on the Ski pages.
7. No bench shows a number a question asks for (B3).
8. The five disclaimers appear where B6 says, and check-site enforces them.
9. The final: 12 items, four rounds with A10's numbers, pass at 10 of 12 first tries; the `two-bodies.final` assessment row lists the 12 ids.
10. The Hop Report prints on one Letter page in black from saved answers, with no recalculation.
11. The kit names no lab (check-site), and isn't changed.
12. `node scripts/check-site.mjs` and every offline suite pass, including `test-sports`.
13. Accessibility: every interactive works by keyboard; graphs have descriptions and tables; feedback is announced; reduced motion shows static frames; no sideways scroll at 390 px; touch targets ≥ 44 px.

## B8. Non-goals

- **Not riding advice:** no how-to for a bunny hop, a drop or a landing, and none of the 1995 paper's "Applications" instructions. The tuck is physics, not technique.
- **Not bike setup:** no suspension, tire or pressure values beyond describing the study's test bike once (disclaimer 2).
- **Not a crash study:** no falls, no injuries, and no rider-to-rider collisions. Every "collision" is between a rider and their own bike.
- **Not rotation:** the bike's tilt and the rider's rotation (angular momentum) are Unit 7. The hop keeps the bike level, as the study found (F5).
- **No air drag** in any calculation.
- **Not the runner-up:** the helmet test lab (brief R1–R6) isn't built here.

---

## Open questions for the owner (Gate B)

1. **Topic-page order:** Two Bodies goes first on the MTB topic pages, and Soft Landings moves to "Also in Skiing" there (B1). OK?
2. **The final covers 12 of 13 skills** (three per lesson), as in Soft Landings; `interaction-time` is tracked in the lesson only. Or swap `f-im-area` for an interaction-time item, which would leave `force-time-graphs` out of the final instead?
3. **Lesson 2's system:** it uses the drop study's own weight (884.8 N → 90.3 kg), not the test pair's 87 kg, so the study's peaks compare fairly (`im-peak-x`, the triangle check). The other three lessons use the hop pair. Keep the two systems, or use 87 kg everywhere and compare only the ×weight figures?
4. **The cart bench test** is a fictional lab setup added for a clean one-dimensional pull (Lessons 1 and 3). Keep it, or do every pull in the air?

---

## Addendum 1: review fixes (approved 2026-12-12)

The owner approved these fixes from the review (`lesson-specifications/reports/physics-u5-momentum-and-collisions-review.md`) in chat: "approve fixes B1, I1, N1, N2, N3, N4, N5, N6, N7". Changed text is marked *(Addendum 1)* above. No number, key or trap changed, so A10's values stand.

| Finding | Part A change | Part B / build change |
|---|---|---|
| **B1** (the cart pull isn't a push apart) | A6 L3, A7 `co-type-pull` (right option and the `moving-together` feedback), A8 `moving-together`, and the A10.1 script's option text: a pull from rest sets the two moving **in opposite directions, towards each other**; kinetic energy is gained from the muscles (an explosion-type interaction). | The pull table's carts stage draws the bike's cart on the left and the rider's on the right, arrows pointing towards each other, labelled "pulled towards each other". The workbench defines an explosion the same way. |
| **I1** (answers on screen before their question) | `im-mass` comes right after the Lesson 2 workbench, before the prediction and the worked example. The L4 hook, prediction and `cm-write` say "rises less than the box", not the rise. `cm-clear` uses "the rise you found". `cm-peak-t`, `cm-vup` and `cm-rise` get their own card before the prediction. `im-peak-x` checks the study's rounded 7.6, to three figures. | The Lesson 2 workbench card no longer prints the mass (90.3 kg) or its division. |
| **N1** | A7: "an" before numbers read with a vowel sound. | An `an()` helper in `logic/model.js`, used in every generated sentence. |
| **N2** | — | Hop Report: "Study weight (F13)". |
| **N3** | — | With the downslope on, the drop bench's line reads "measured peak at 48 cm, flat plates (F11)". |
| **N4** | A5 and A7 `cm-tuck`: "The tuck can't move the center of mass". | As Part A. |
| **N5** | A6 L4: the "bike can rise higher" sentence moves from the workbench (Advanced) to the discovery after the reveal. | Lesson 4's workbench card no longer answers the prediction. |
| **N6** | A7: 14 items' hints. Hint 2 names the step, and hint 3 has the arithmetic with its unit (`mo-j`, `mo-ke-bike`, `kc-mo-1`, `kc-mo-2`, `kc-mo-3`, `im-favg`, `im-stiff`, `im-area-avg`, `im-slope-x`, `kc-im-1`, `co-2d-mag`, `cm-vup`, `kc-cm-1`, `kc-cm-2`). | As Part A. |
| **N7** | A7: `cm-clear` accepted within ±0.002 m. | `qty()` takes a stated tolerance, and the unit test allows A7's stated window. |

**Not taken:** N8, the site-wide Whiteboard print rule, which is outside this lab.

**Deviations approved (2026-12-12):** the owner said "approve both deviations". (1) **B2/B3:** the lab draws its own unnumbered kinetic-energy bars instead of `energybars.js`, because that chart always prints values and B3 forbids numbers on the benches. (2) **Hop strobe:** the center-of-mass dot is drawn every 0.04 s and the rider and bike figures every 0.08 s, because figures every 0.04 s overlap into a smear. The B2 reuse line, the B3 pull-table and hop-strobe rows and A6 Lesson 4's interactive line are read with these two changes.

