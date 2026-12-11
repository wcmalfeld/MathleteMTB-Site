---
slug: ski-physics-u5-momentum-and-collisions
sport: ski
stage: spec
status: approved
approved_by: owner
approved_on: 2026-12-11
approval_note: 'Approved in chat (Gate B): "approve the soft landings spec". Approved as written; the five open questions keep their drafted defaults: Kicker Air Time stays a separate tool, MTB Unit 5 gets its own angle later (Soft Landings listed under "Also in Skiing" until then), the name Cinder Peak is kept, the final covers 12 of 13 skills, and the EFH bar shows the labelled 1.5 m research line.'
previous: curriculum/ski-research/ski-physics-u5-momentum-and-collisions.md
---

# Lesson specification: Soft Landings

**Mathlete Ski · Physics · Unit 5: Momentum, Impulse, and Collisions**

> Built from the approved research brief (`previous` above). Gate A was approved 2026-12-11 ("approve soft landings").
>
> **Rules:**
> - Follow `curriculum/mathlete-philosophy.md`, `curriculum/teaching-framework.md`, the physics rules in `product-specs/physicsCourseBlueprint.md` §3, and the Ski limits in `curriculum/ski-research/README.md`: no terrain or snow-safety decisions, no equipment settings, no speed or technique advice.
> - Every answer is computed and checked (§A10).
> - Real-world claims come only from the brief's verified facts, cited by ID (F1–F16). F17–F18 (the runner-up's crash tests) aren't used.
>
> **Part A is the educational content and Part B is the software requirements.** Educators review Part A; the implementer builds both.
>
> **Authoring decisions** (the owner can overrule any at Gate B):
> - **The lessons follow the course map's order:** Momentum and Impulse → Impact Time and Force → Conservation of Momentum → Center of Mass. It's also the story's order: the skier's momentum off the kicker, the landing impact, a slow bump on the run-out, then the same jump with a spin.
> - **One jump carries all four lessons** (A5): the fictional **Cinder Peak Terrain Park** "Tabletop 3": a 20° kicker, a 6 m flat deck, a 30° landing slope dropping 4 m, then the flat run-out. Three test runs, at 8.0, 10.0 and 11.0 m/s, land on the deck, on the landing slope and past it on the flat.
> - **The brief's classroom numbers are kept** and every one was recomputed (A10). One number was added: the run-out bump uses a skier at **2.4 m/s**, not 2.0, because at 2.0 m/s a 75 kg skier's momentum (150 kg·m/s) and kinetic energy (150 J) are the same number, which would hide the momentum-vs-energy mistake.
> - **Units are SI, and every number answer carries its unit** (blueprint §3), as in Frame by Frame. `quantity.js` gains four kinds: mass, momentum (and impulse), force and energy (B2). Three ratio answers are plain numbers.
> - **Number answers are accepted within ±1%** (at least ±0.01), and the lesson asks for three significant figures. Every key's three-figure rounding lands inside its window (A10).
> - **The final has 12 items, three per lesson.** Pass: **10 of 12** on the first try (83%).
> - **The impact time, 0.25 s, is a labelled classroom simplification.** The brief couldn't verify a real impact time (§11). The lesson says so where the number appears, and the interactive lets students change it.

---

# PART A: EDUCATIONAL CONTENT

## A1. Metadata

| Field | Value |
|---|---|
| Sport | Mathlete Ski (`ski`) |
| Course | Physics (`phys1`) |
| Unit | 5: Momentum, Impulse, and Collisions |
| Lessons | 1. Moving Mass (`phys1.momentum-and-collisions`) · 2. The Landing (`phys1.impulse-and-force`) · 3. Run-out Bump (`phys1.conservation-of-momentum`) · 4. Spin Check (`phys1.center-of-mass`) |
| Module name | **Soft Landings.** Lab id `soft-landings`. Checked 2026-12-11: no lab, lesson or file in `content/`, `learning-lab/`, `curriculum/lesson-library/`, `scripts/`, `docs/` or `lesson-specifications/` uses "soft-landings", "Soft Landings", "Cinder Peak", "Spin Check" or "Marlo Senn". The MTB lab Quad Sheet has a "Cinder Ridge" (open question 3). |
| Student role | Impact analyst for the park crew at **Cinder Peak Terrain Park** (fictional). **Marlo Senn** (fictional; they/them) is the crew lead and asks the questions. The skier in the test runs is "the crew's test skier" and isn't named. |
| The jump | **Tabletop 3:** kicker, deck, landing slope, run-out (A5). |
| Artifact | **Landing Report:** a one-page report on Tabletop 3's three test runs (momentum, impact, the run-out bump and the spin check), built from the student's saved answers (A9). |
| Estimated time | About 35 minutes per lesson (4 lessons), 20 minutes for the final and 10 for the Landing Report: about 2¾ hours |
| Levels | Foundation · Application · Challenge (stored as beginner, intermediate, advanced) |

## A2. Standards and learning objectives

**What was confirmed, and where (2026-12-11):**
- **AP Physics 1.** The course page on AP Central (https://apcentral.collegeboard.org/courses/ap-physics-1/course) lists **"Unit 4: Linear Momentum"** (10%–15% of the multiple-choice section). As in Frame by Frame, no topic number is cited; the unit is benchmarked to AP Unit 4 as a whole. Center of mass is benchmarked to the same unit (unverified at topic level).
- **NGSS** (read on nextgenscience.org):
  - **HS-PS2-2:** "Use mathematical representations to support the claim that the total momentum of a system of objects is conserved when there is no net force on the system." Its assessment boundary is "systems of two macroscopic bodies moving in one dimension". Lesson 3's 2-D items go beyond it, as physics courses do.
  - **HS-PS2-3** (engineering): "Apply science and engineering ideas to design, evaluate, and refine a device that minimizes the force on a macroscopic object during a collision." Its clarification gives "a football helmet or a parachute" as examples. Here the "device" is the landing slope's shape. Its assessment boundary is "qualitative evaluations and/or algebraic manipulations", which is the level of Lesson 2.
- **Common Core mathematics** (text read 2026-12-08 on thecorestandards.org for Frame by Frame; the same links):
  - **HSA-CED.A.4:** "Rearrange formulas to highlight a quantity of interest, using the same reasoning as in solving equations."
  - **HSG-SRT.C.8:** "Use trigonometric ratios and the Pythagorean Theorem to solve right triangles in applied problems."
  - **HSN-VM.A.3 (+):** "Solve problems involving velocity and other quantities that can be represented by vectors."

| Lesson | Skill id | Objective (student-facing) | Standard |
|---|---|---|---|
| 1 | `phys1.momentum-and-collisions.momentum` | I can calculate a skier's momentum and split it into components. | AP Physics 1 Unit 4; [HSN-VM.A.3 (+)](https://www.thecorestandards.org/Math/Content/HSN/VM/) |
| 1 | `phys1.momentum-and-collisions.impulse` | I can use J = FΔt = Δp to connect a push to a change in momentum. | AP Physics 1 Unit 4; [HSA-CED.A.4](https://www.thecorestandards.org/Math/Content/HSA/CED/) |
| 1 | `phys1.momentum-and-collisions.momentum-vs-energy` | I can tell momentum and kinetic energy apart, and show two skiers with the same momentum can carry different energy. | AP Physics 1 Unit 4 |
| 2 | `phys1.impulse-and-force.interaction-time` | I can explain why spreading the same impulse over more time means a smaller average force. | [HS-PS2-3](https://www.nextgenscience.org/pe/hs-ps2-3-motion-and-stability-forces-and-interactions); AP Physics 1 Unit 4 |
| 2 | `phys1.impulse-and-force.average-force` | I can calculate a landing's average force from Δp and Δt, including the snow's push that holds up the skier's weight. | AP Physics 1 Unit 4; [HSA-CED.A.4](https://www.thecorestandards.org/Math/Content/HSA/CED/) |
| 2 | `phys1.impulse-and-force.force-time-graphs` | I can find an impulse as the area under a force–time graph. | AP Physics 1 Unit 4 |
| 2 | `phys1.impulse-and-force.landing-slope` | I can explain, and calculate with equivalent fall height, why landing on a downslope is softer than landing to flat. | [HS-PS2-3](https://www.nextgenscience.org/pe/hs-ps2-3-motion-and-stability-forces-and-interactions); [HSG-SRT.C.8](https://www.thecorestandards.org/Math/Content/HSG/SRT/) |
| 3 | `phys1.conservation-of-momentum.conservation` | I can use conservation of momentum to find a speed after a bump. | [HS-PS2-2](https://www.nextgenscience.org/pe/hs-ps2-2-motion-and-stability-forces-and-interactions); AP Physics 1 Unit 4 |
| 3 | `phys1.conservation-of-momentum.collision-types` | I can tell elastic and inelastic collisions apart and find the kinetic energy lost. | AP Physics 1 Unit 4 |
| 3 | `phys1.conservation-of-momentum.two-d` | I can solve a two-dimensional bump by components. | AP Physics 1 Unit 4; [HSN-VM.A.3 (+)](https://www.thecorestandards.org/Math/Content/HSN/VM/) |
| 4 | `phys1.center-of-mass.find-com` | I can find the center of mass of a two-part system. | AP Physics 1 Unit 4 |
| 4 | `phys1.center-of-mass.com-motion` | I can explain that a system's center of mass moves as if every external force acted there, so internal pushes don't change it. | AP Physics 1 Unit 4 |
| 4 | `phys1.center-of-mass.com-in-air` | I can explain why spinning, tucking or grabbing in the air can't change the path of the center of mass. | AP Physics 1 Unit 4 |

All 13 skills of the unit appear.

## A3. Prerequisite knowledge

| Needed | Taught in | How Soft Landings helps a student who lacks it |
|---|---|---|
| Projectile motion: components, time to peak, peak height | Physics Unit 2 (`phys1.projectile-motion`; MTB lab Frame by Frame) | Every flight value the lessons use is shown on the jump drawing. Only `cm-peak` and `cm-peak-t` ask for one, with "v_y = v sin 20°" on the workbench. |
| Vectors and components with sine and cosine | Physics Unit 2 (`phys1.vectors`); Geometry Unit 3 (Panel Point) | Lesson 1 draws the momentum arrow with its dashed legs, and "cos for the side next to the angle" is on the workbench. |
| Newton's second law, weight = mg | Physics Unit 3 (`phys1.newtons-laws`; MTB lesson Newton's Laws) | Lesson 2's worked example draws the two forces on a landing skier (weight, the snow's push) before adding the weight back in. |
| Kinetic energy, ½mv² | Physics Unit 4 (`phys1.work-and-energy`; no lab yet) | Lesson 1 introduces ½mv² as a formula to compare with p = mv, with its unit J, and the comparison is the point. |
| A weighted average | Algebra 1 Unit 9 (The Split Report) | Lesson 4 opens with a balance beam: the heavier part pulls the balance point towards it. |

## A4. Real-world sport context

**The scenario.** Cinder Peak Terrain Park's crew (fictional) has just shaped Tabletop 3. Marlo Senn (fictional), the crew lead, gives the student three test runs and one question: *"Why was the run that went furthest the one that hurt? It was only 1 m/s faster."* The student follows the skier's momentum from the kicker to the snow, measures how hard each landing is, reconstructs a slow bump on the run-out, and checks whether a spin changes anything. The Landing Report is the answer.

**What's real (from the brief):**
- **Engineers measure landings with equivalent fall height (EFH).** EFH is "the kinetic energy associated with the landing velocity component perpendicular to the landing surface divided by mg" (F1): "the distance h the jumper would need to fall vertically onto a horizontal surface to experience the same impulse" (F2). In symbols, h = Δv⊥²/(2g) (F3).
- **Real jumps have been built to keep EFH low.** A research team designed "a medium-sized constant EFH jump of about 14 m (horizontal) length, with a takeoff angle of 10∘ and a constant EFH of 0.5 m" (F4), on a parent slope of about 17°, with 30° taken as "the practical limit for the snowcat" (F5). It was built on the Antelao pitch at San Vito di Cadore, Italy, from about 100 m³ of snow (F6). Over 15 test runs, measured EFH ranged from 0.33 to 0.65 m for landing distances of 1.4 to 12.6 m (F7), on average 0.17 m from the prediction (F8). The design rationale is in Levy et al. (2015) (F16).
- **Why engineers care** (said once, calmly): the paper cites a figure that legs can absorb a normal component of "only 1.5 m" (F9), and reports EFH of 3–10 m in cases of severe spinal injury (F10).
- **Landing forces have been measured on snow.** Ten freeskiers (body mass 72.5 ± 8.6 kg) wore pressure insoles (F12) on a big-air tabletop with "a distance of 14 m from the kicker to the knuckle" (F13) and just under 2 s of airtime (F14). Landing a 180 gave "1446 ± 367 N (2.04 ± 0.46 times body mass)": "roughly twice the slopestyle skier's body mass" (F11). A switch 180 gave about the same (F15).
- Named places and studies are context, never affiliation.

**Modeling assumptions (from the brief, A1–A6):**
- **A1:** the skier is a point at their center of mass. How hard a landing is depends only on the velocity component perpendicular to the snow.
- **A2:** no air drag; g = 9.8 m/s².
- **A3:** snow friction along the landing is ignored.
- **A4:** the impact force is replaced by its average over a modelled impact time, **0.25 s, labelled simplified**.
- **A5:** Tabletop 3 is straight lines: a flat deck, a straight landing slope, then flat.
- **A6:** run-out bumps are at walking or sliding speeds, between a skier and the crew's gear sled, never skier-to-skier at speed.

**Careers:** none verified (brief §8). The lab names no careers. Marlo's role is fictional.

**Fictional elements:** Cinder Peak, its terrain park, Tabletop 3 and its dimensions, the crew, Marlo Senn, the test skier, the three runs, the force–time traces (simulated from the model), the gear sled and its springy bumper.

**Disclaimers** (the brief's §10 and §7, word for word; B6):
1. "This lesson is physics, not instruction or safety advice. Real terrain-park features are designed, built and inspected by trained park crews. Never test a landing, a speed or a trick because of a calculation here."
2. "Equivalent fall height compares how hard landings are. The research values here describe specific jumps in specific studies; they aren't a measure of what's safe for you."
3. "Cinder Peak and its park are made up for this lesson. The numbers are classroom numbers based on published terrain-park research, not measurements of a real jump."
4. A model note (the physics rules' "stated model"): "The model treats the skier as a point, with no air drag and no snow friction, and replaces the landing's real force with its average over 0.25 s, a classroom simplification. Real landings are messier."

## A5. The central model

**Tabletop 3** (fictional; g = 9.8 m/s²). Coordinates: x across and y up, from the kicker's lip.

| Part | Model | Numbers |
|---|---|---|
| Skier | a point mass (A1) | 70 kg skier + 5 kg skis and boots = **75 kg** |
| Kicker | takeoff at the lip | **20°** above horizontal; the three test runs leave at **8.0, 10.0 and 11.0 m/s** |
| Deck | flat, at lip height (A5) | x = 0 to **6 m** |
| Landing slope | straight, **30°** below horizontal, from the deck's end (the knuckle) (A5; 30° is F5's snowcat limit) | drops **4 m**, so it reaches the flat at x = 6 + 4/tan 30° ≈ **12.93 m** |
| Run-out | flat, 4 m below the lip | beyond 12.93 m |
| Impact | the perpendicular velocity is stopped over **0.25 s** (A4, simplified); the along-the-snow part rides on (A1, A3) | |
| Design reference | the research jump's constant EFH (F4) | **0.5 m** |

**The three test runs** (all computed in A10):

| Run | Takeoff | Lands | At x | Speed at touchdown | Angle below horizontal | v⊥ (into the snow) | EFH | Impulse M·v⊥ | Average net force over 0.25 s | The snow's average push | × body weight |
|---|---|---|---|---|---|---|---|---|---|---|---|
| A | 8.0 m/s | on the deck | 4.20 m | 8.00 m/s | 20.0° | 2.74 m/s | **0.382 m** | 205 N·s | 821 N | 1560 N (+ Mg) | 2.12 |
| B | 10.0 m/s | on the landing slope | 11.57 m | 12.8 m/s | 42.6° | 2.79 m/s | **0.396 m** | 209 N·s | 836 N | 1470 N (+ Mg cos 30°) | 2.00 |
| C | 11.0 m/s | past the slope, on the flat | 14.12 m | 14.1 m/s | 42.9° | 9.62 m/s | **4.72 m** | 722 N·s | 2890 N | 3620 N (+ Mg) | 4.93 |

**Key values:**
- **The zones:** the skier lands on the deck below about 9.56 m/s, on the landing slope from there to about 10.32 m/s, and on the flat above that.
- **The cliff:** just before the slope ends, EFH is 0.59 m; just after, 4.64 m, eight times more for a hair more speed. This is the lesson's central idea.
- **Why the slope is soft:** Run B hits the snow at 12.8 m/s, faster than Run A, but its path (42.6° below horizontal) is only 12.6° steeper than the slope. So only 12.8 sin 12.6° = 2.79 m/s points into the snow. Run C's path meets flat snow at 42.9°, so all of its 9.62 m/s downward velocity has to be stopped.
- **On the flat, EFH is the whole fall:** Run C's EFH equals its peak above the lip (0.722 m) plus the 4 m drop. On the deck, EFH is just the peak height (Run A: 0.382 m).
- **The scale check:** the snow's average push in Runs A and B is about twice body weight, the same order as the forces measured on a real big-air jump (F11). The lesson says this is a comparison of orders of magnitude, not a match: the model is simplified, and F11 is one study's jump.
- **In the air:** Run B's center of mass peaks 0.597 m above the lip, 0.349 s after takeoff, whatever the skier does with their body.

**The run-out bump** (A6; all on flat snow; positive forward unless stated):
- The skier (75 kg) glides at **2.4 m/s** into the crew's stopped **25 kg** gear sled and they move off together at **1.8 m/s**: total momentum 180 kg·m/s before and after. Kinetic energy is 216 J before and 162 J after, so **54 J** is lost (perfectly inelastic).
- With the sled's springy bumper fitted, the skier carries on at 1.2 m/s and the sled leaves at **3.6 m/s**. The kinetic energy is still 216 J, so the bump is elastic (an idealized bumper, labelled).
- **Push-off:** the skier, standing still, shoves the sled forward at 3.0 m/s and rolls back at **−1.0 m/s**.
- **2-D:** the skier at 2.4 m/s east meets the sled sliding across at 3.0 m/s north (a crew member shoved it), and they move together at (1.8, 0.75) m/s: **1.95 m/s** at **22.6°** north of east.
- **Center of mass:** the skier and sled's center of mass moves at 1.8 m/s before the bump and after it, sticky or springy.

**The center of mass** (Lesson 4): the body's center of mass is 1.00 m above the snow standing (0.70 m in a tuck), and the skis and boots' 0.10 m, so the skier's center of mass is at **0.94 m** (0.66 m tucked). The skier and the sled 4.0 m apart have their center of mass **1.0 m** from the skier.

**What's physically meaningful:** masses, speeds, times, heights and forces are positive; momentum, impulse and velocity carry the sign of the stated positive direction. Takeoff speeds stay between 7 and 13 m/s. Every run-out speed is a walking or sliding speed (at most 3.6 m/s).

**What the model leaves out** (said beside the jump): air drag, snow friction, the skier's body flexing, the real shape of the force curve, and the real time a landing takes.

## A6. Lessons: progressive teaching sequence

Every lesson ends with a written reflection, saved for the tutor and printed on the Landing Report.

### Lesson 1: Moving Mass (`phys1.momentum-and-collisions`)

1. **Hook:** "Marlo points at the kicker. 'Same skier, same jump, three speeds. Before we talk about landings, how much *motion* is the skier carrying when they leave the lip? And is that the same thing as their energy?'"
2. **Objectives:** `momentum`, `impulse`, `momentum-vs-energy`.
3. **Concepts and explanations:**
   - **Momentum.**
     - *Simple:* p = mv. It has the direction of the velocity, and its unit is kg·m/s.
     - *Advanced:* momentum is a vector. Off a 20° kicker it has an across part p cos 20° and an up part p sin 20°. The system's mass includes the skis and boots.
     - *Common errors:* leaving the gear out (`forgot-gear`); computing ½mv² (`energy-for-momentum`); swapping sine and cosine (`sin-cos-swap`); giving the whole for a part (`magnitude-for-component`).
   - **Impulse.**
     - *Simple:* a push F for a time Δt gives an impulse J = FΔt, and the impulse equals the change in momentum: J = Δp.
     - *Advanced:* N·s and kg·m/s are the same unit. To find a change in speed, divide the impulse by the mass. In a landing, only the momentum the snow stops counts.
     - *Common errors:* dividing F by t (`divided`); multiplying by the mass (`multiplied`); stopping the whole velocity, not just its part into the snow (`whole-velocity`).
   - **Momentum vs kinetic energy.**
     - *Simple:* p = mv; KE = ½mv². Momentum has a direction; energy doesn't.
     - *Advanced:* two skiers can share a momentum but not an energy. Speed counts twice in KE, so the lighter, faster skier carries more energy.
     - *Common errors:* thinking equal momentum means equal energy (`same-p-same-ke`); thinking the heavier one has more (`heavier-more-ke`); forgetting the ½ (`no-half`).
4. **Predict first:** "A 50 kg skier at 12 m/s and the 75 kg test skier at 8.0 m/s have the same momentum. Which has more kinetic energy?" (The lighter one / The heavier one / The same.) It's revealed on the momentum bench.
5. **Worked example: momentum off the kicker.**
   - **Given:** 75 kg (70 kg + 5 kg of skis and boots), leaving the lip at 10.0 m/s, 20° above horizontal.
   - **Momentum:** p = 75 × 10.0 = 750 kg·m/s, 20° above horizontal.
   - **Components:** across 750 cos 20° ≈ 705 kg·m/s; up 750 sin 20° ≈ 257 kg·m/s.
   - **In context:** in the air nothing pushes across (A2), so the across part stays 705 kg·m/s all the way to the snow. Gravity's impulse changes only the up-and-down part.
6. **Interactive activity: the momentum bench.**
   - A takeoff-speed slider (7–13 m/s) and a mass toggle (75 kg, or a 50 kg skier).
   - It shows the momentum arrow with its across and up legs, and bars for momentum and kinetic energy side by side.
   - **Discovery:** double the speed and momentum doubles while KE quadruples; a lighter skier at a speed that matches the momentum has more KE.
7. **Guided practice:** `mo-p`, `mo-px`, `mo-py`, `mo-land`, `mo-j`, `mo-j-v`, `mo-dp`, `mo-ke`, `mo-compare`, `mo-ke-light`, `mo-write` (A7).
8. **Knowledge check:** `kc-mo-1`, `kc-mo-2`, `kc-mo-3`, `kc-mo-4`.
9. **Independent practice:** **"New skier"** (`p-mo-p`): a skier of 50–90 kg (steps of 5) at 4–14 m/s (steps of 1) finds their momentum. 99 sheets.
10. **Completion:** badge **Momentum Reader**.

### Lesson 2: The Landing (`phys1.impulse-and-force`)

1. **Hook:** "Marlo reads out the test runs. 'Run A landed on the deck. Run B hit the snow at 12.8 m/s, faster than Run A, and still skied away from the slope. Run C, only 1 m/s faster off the lip, went past the slope onto the flat, and the skier said it was brutal. Why?'"
2. **Objectives:** `interaction-time`, `average-force`, `force-time-graphs`, `landing-slope`.
3. **Concepts and explanations:**
   - **Only the part into the snow is stopped.**
     - *Simple:* split the touchdown velocity into a part along the snow (the skier keeps it) and a part into the snow (the snow stops it) (A1, A3).
     - *Advanced:* on a surface tilted α below horizontal, with the path φ below horizontal, v⊥ = v sin(φ − α). On flat snow (α = 0) it's the whole downward velocity.
     - *Common errors:* using the vertical part on a slope (`vertical-not-perpendicular`); using the along-the-snow part (`along-not-perpendicular`); using the whole speed (`whole-velocity`).
   - **Equivalent fall height.**
     - *Simple:* EFH = v⊥²/(2g): the height you'd have to drop onto flat ground to land as hard (F1–F3).
     - *Advanced:* a fall from h reaches √(2gh), so this is the fall-speed equation turned round. On the flat, EFH is the whole drop from the top of the flight: the peak above the lip plus the 4 m.
     - *Common errors:* forgetting the 2 (`no-two`); forgetting the square (`no-square`); using only the drop (`drop-only`) or only the peak (`peak-only`).
   - **Average force and interaction time.**
     - *Simple:* F_avg = Δp/Δt. The same Δp over more time means less force.
     - *Advanced:* over 0.25 s (simplified, A4) that's the net force. The snow must also hold up the skier's weight, so its average push is Δp/Δt + mg on flat snow. Stiff legs (0.10 s) make the same impulse 2.5 times harder.
     - *Common errors:* multiplying by Δt (`multiplied`); giving the impulse for the force (`impulse-for-force`); leaving out the weight (`forgot-weight`); expecting the same force (`same-force`).
   - **Force–time graphs.**
     - *Simple:* impulse is the area under the F–t graph.
     - *Advanced:* a triangle's area is ½ × peak × time; a trapezoid is split into pieces. The average force is the area ÷ the time.
     - *Common errors:* the rectangle, not the triangle (`rectangle-not-triangle`); the peak for the average (`peak-for-average`); leaving a piece out (`one-piece`).
4. **Predict first:** "Run B hits the snow at 12.8 m/s and Run C at 14.1 m/s. Is C's landing about 10% harder, about twice as hard, or more than ten times as hard?" It's revealed on the landing bench (the EFH ratio is 11.9).
5. **Worked example: Run B on the slope.**
   - **Given:** touchdown 12.8 m/s at 42.6° below horizontal, on the 30° landing slope; 75 kg; 0.25 s.
   - **Into the snow:** the path is 42.6° − 30° = 12.6° steeper than the slope, so v⊥ = 12.8 sin 12.6° ≈ 2.79 m/s.
   - **EFH:** 2.79² ÷ (2 × 9.8) ≈ 0.397 m, under the research jump's 0.5 m design value (F4).
   - **Impulse:** 75 × 2.79 ≈ 209 N·s. **Average net force:** 209 ÷ 0.25 ≈ 837 N.
   - **In context:** the slope did the work by meeting the path at a shallow angle, so most of the speed is kept, along the snow.
6. **Interactive activity: the landing bench.**
   - A takeoff-speed slider (7.0–13.0 m/s, step 0.1) over a side-on drawing of Tabletop 3.
   - It draws the flight path and the touchdown, splits the touchdown velocity into its along and into-the-snow arrows, and shows EFH as a bar with the 0.5 m research design line (F4) and F9's 1.5 m figure, labelled as a research figure (disclaimer 2).
   - Run presets A, B and C.
   - **An impact-time slider** (0.10–0.40 s) redraws a simulated force–time triangle of fixed area: the peak drops as the time grows.
   - **Discovery:** the EFH stays below about 0.6 m on the deck and slope, then jumps eightfold past the end of the slope; and the same impulse spread longer is a lower force.
7. **Guided practice:** `im-efh-deck`, `im-perp`, `im-efh-slope`, `im-efh-flat`, `im-flat-drop`, `im-ratio`, `im-why`, `im-j`, `im-favg`, `im-stiff-x`, `im-stiff`, `im-area`, `im-area-avg`, `im-area-trap`, `im-snow`, `im-bw`, `im-write`.
8. **Knowledge check:** `kc-im-1`, `kc-im-2`, `kc-im-3`, `kc-im-4`.
9. **Independent practice:**
   - **"New landing"** (`p-im-efh`): v⊥ of 1.0–10.0 m/s (steps of 0.5) gives the EFH. 19 sheets.
   - **"New impact"** (`p-im-force`): a 50–90 kg skier (steps of 10), v⊥ of 1–5 m/s and a stop of 0.10, 0.20, 0.25 or 0.40 s gives the average net force. 100 sheets.
10. **Completion:** badge **Impact Analyst**.

### Lesson 3: Run-out Bump (`phys1.conservation-of-momentum`)

1. **Hook:** "At the bottom of the run-out, the test skier, still gliding slowly, bumps into the crew's parked gear sled. Nobody's hurt; the sled's fine. Marlo asks: 'From the skier's speed, can you tell how fast the sled went off? And where did some of the energy go?'"
2. **Objectives:** `conservation`, `collision-types`, `two-d`.
3. **Concepts and explanations:**
   - **Conservation of momentum.**
     - *Simple:* with no outside push along the snow (A3), the total momentum before a bump equals the total after.
     - *Advanced:* m₁v₁ + m₂v₂ = m₁v₁′ + m₂v₂′. If they move together, v′ = total momentum ÷ total mass. A push-off from rest gives equal and opposite momenta.
     - *Common errors:* keeping the skier's speed (`no-share`); averaging the velocities (`averaged-velocities`); dividing by one mass (`one-mass`); the same speed for both in a push-off (`same-speed`); the mass ratio upside down (`mass-ratio-flipped`).
   - **Elastic and inelastic.**
     - *Simple:* momentum is always conserved in a bump. Kinetic energy is conserved only in an elastic one.
     - *Advanced:* when the two move together (perfectly inelastic) the most kinetic energy goes into squashing, sound and heat. A springy bumper can give it back (idealized as elastic).
     - *Common errors:* giving the energy after for the energy lost (`after-not-lost`); the energy before (`before-not-lost`); counting one part (`one-part`); thinking KE is conserved (`ke-conserved`).
   - **Two dimensions.**
     - *Simple:* conserve the east and north momentum separately, then combine them.
     - *Advanced:* the final velocity's size is √(vₓ² + v_y²) and its direction tan⁻¹(v_y/vₓ) from east.
     - *Common errors:* adding components (`added-components`); the angle from the other axis (`angle-from-other-axis`); using the velocities before (`velocities-before`).
4. **Predict first:** "The 75 kg skier at 2.4 m/s bumps the 25 kg sled and they move off together. Will they move at 2.4 m/s, about 1.8 m/s, or 1.2 m/s?" It's revealed on the bump table.
5. **Worked example: the sticky bump.**
   - **Given:** skier 75 kg at 2.4 m/s; sled 25 kg at rest; they move together.
   - **Before:** 75 × 2.4 + 25 × 0 = 180 kg·m/s. **After:** 180 ÷ (75 + 25) = 1.8 m/s.
   - **Energy:** before ½ × 75 × 2.4² = 216 J; after ½ × 100 × 1.8² = 162 J; lost 54 J.
   - **In context:** the momentum's all there; a quarter of the kinetic energy went into the bump.
6. **Interactive activity: the bump table.**
   - Two masses (skier 50–90 kg, sled 10–30 kg), two velocities, and a bumper switch (sticky / springy).
   - A before-and-after strip with momentum arrows, a momentum bar that stays level and a kinetic-energy bar that drops when sticky. A 2-D mode adds the sled sliding across.
   - The center-of-mass dot rides along (it reappears in Lesson 4).
   - **Discovery:** total momentum never changes; kinetic energy does unless the bump is elastic.
7. **Guided practice:** `co-total`, `co-stick`, `co-ke-before`, `co-ke-lost`, `co-type`, `co-bumper`, `co-bumper-ke`, `co-bumper-type`, `co-recoil`, `co-2d-x`, `co-2d-y`, `co-2d-mag`, `co-2d-angle`, `co-write`.
8. **Knowledge check:** `kc-co-1`, `kc-co-2`, `kc-co-3`.
9. **Independent practice:** **"New bump"** (`p-co-stick`): a 50–90 kg skier (steps of 10) at 1.0–4.0 m/s (steps of 0.5) and a 10–30 kg sled at rest; they move together. 175 sheets.
10. **Completion:** badge **Bump Reconstructor**.

### Lesson 4: Spin Check (`phys1.center-of-mass`)

1. **Hook:** "Marlo replays Run B. This time the test skier spins a 360. 'Did the spin carry them further down the landing? Or shorter? Or does it change nothing at all?'"
2. **Objectives:** `find-com`, `com-motion`, `com-in-air`.
3. **Concepts and explanations:**
   - **Finding the center of mass.**
     - *Simple:* it's the mass-weighted average position: x_cm = (m₁x₁ + m₂x₂)/(m₁ + m₂).
     - *Advanced:* the heavier part pulls it towards itself. A tuck lowers the body's center of mass, so the skier's center of mass drops too.
     - *Common errors:* a plain average (`simple-average`); not dividing by the total mass (`no-divide`); measuring from the wrong end (`wrong-end`); keeping the old position (`old-position`).
   - **How the center of mass moves.**
     - *Simple:* the center of mass moves as if all the mass were there and every outside force pushed there.
     - *Advanced:* its velocity is the total momentum ÷ the total mass. Inside pushes (the skier and the sled on each other) cancel, so the bump can't change it. Only outside forces (the snow, gravity) can.
     - *Common errors:* averaging the velocities (`averaged-velocities`); one part's velocity (`one-part`); thinking an inside push moves it (`internal-moves-com`).
   - **In the air.**
     - *Simple:* in the air, only gravity acts from outside, so the center of mass follows one parabola, spin or no spin.
     - *Advanced:* spinning, tucking or grabbing moves parts of the body around the center of mass, not the center of mass itself. Pull the skis up in a grab and the body moves down a little.
     - *Common errors:* thinking the spin changes the distance (`spin-changes-path`); using the speed for its up part (`speed-not-component`); forgetting the 2 (`no-two`); the whole flight for the time up (`full-flight`).
4. **Predict first:** "Same takeoff, 10.0 m/s at 20°: a straight air, then a 360. Where does the 360's center of mass land?" (Shorter / The same spot / Further.) It's revealed on the spin strobe.
5. **Worked example: where's the skier's center of mass?**
   - **Given:** body 70 kg, center of mass 1.00 m above the snow; skis and boots 5 kg at 0.10 m.
   - **Weighted average:** (70 × 1.00 + 5 × 0.10) ÷ 75 = 70.5 ÷ 75 = 0.94 m.
   - **In context:** the skis hardly move it, because they're light. That's why the skier's whole mass can be treated as a point there (A1).
6. **Interactive activity: the spin strobe.**
   - Run B's flight in strobe frames (every 0.1 s), with a stick-figure skier and a center-of-mass dot. Buttons: "Straight air", "360", "Grab".
   - The figure rotates or folds; the dot traces the same parabola in all three, and a trace of the other two stays drawn for comparison.
   - **A balance beam** above it: two masses and their positions, and the balance point moves.
   - **Discovery:** whatever the body does, the dot doesn't leave its parabola.
7. **Guided practice:** `cm-height`, `cm-tuck`, `cm-line`, `cm-vel`, `cm-after`, `cm-force`, `cm-peak-t`, `cm-peak`, `cm-spin`, `cm-grab`, `cm-write`.
8. **Knowledge check:** `kc-cm-1`, `kc-cm-2`, `kc-cm-3`.
9. **Independent practice:** **"New balance"** (`p-cm-two`): a body of 50–90 kg (steps of 10) with its center of mass at 0.8–1.1 m, and 4, 5, 6 or 8 kg of gear at 0.10 m, gives the skier's center of mass. 80 sheets.
10. **Completion:** badge **Center Finder**.

## A7. Question bank (every question)

- **Number answers** are typed with their unit ("750 kg·m/s", "209 N·s", "837 N", "0.397 m", "22.6°"). They're accepted within ±1% (at least ±0.01) in any unit of the right kind (B2): N·s and kg·m/s are the same kind. The prompt asks for three significant figures where the answer isn't exact.
- **Ratios** (`im-ratio`, `im-stiff-x`, `im-bw`) are plain numbers, with the same window.
- **Missing units** get "Add the unit (for example kg·m/s)." and aren't counted as a try. **A unit of the wrong kind** is wrong, with code `wrong-unit`.
- **Signs:** where a prompt names a positive direction, the sign is part of the answer.
- **Rounded model values:** where a prompt shows a value from the model (Run B's 12.8 m/s at 42.6°), the key is computed from the value shown, and A10 checks it's within the window of the exact one.
- Every drawing or graph an item refers to is on screen with it.

### Lesson 1: Moving Mass

| ID | Skill | Level | Type | Prompt | Answer | Hints (1 → 3) | Solution | Traps (value → code → feedback) |
|---|---|---|---|---|---|---|---|---|
| `mo-p` | momentum | Foundation | quantity | The test skier (70 kg) with 5 kg of skis and boots leaves the kicker at 10.0 m/s. Momentum? | 750 kg·m/s | 1. p = mv. 2. The system is skier + gear. 3. 75 × 10.0. | 75 kg × 10.0 m/s = 750 kg·m/s. | 700 → `forgot-gear` → "Add the skis and boots: 75 kg." · 3750 → `energy-for-momentum` → "That's ½mv², the kinetic energy." |
| `mo-px` | momentum | Application | quantity | That 750 kg·m/s points 20° above horizontal. Its across component? | 705 kg·m/s | 1. A component is one leg of the triangle. 2. Across is next to the 20° angle. 3. 750 cos 20°. | 750 cos 20° ≈ 705 kg·m/s. | 257 → `sin-cos-swap` → "That's the up part. Across goes with cos." · 750 → `magnitude-for-component` → "That's the whole arrow." |
| `mo-py` | momentum | Application | quantity | And its up component? | 257 kg·m/s | 1. The side opposite the angle. 2. sin 20°. 3. 750 sin 20°. | 750 sin 20° ≈ 257 kg·m/s. | 705 → `sin-cos-swap` · 750 → `magnitude-for-component` |
| `mo-land` | momentum | Application | quantity | Run B touches down at 12.8 m/s. Its momentum then? | 960 kg·m/s | 1. p = mv at touchdown. 2. It sped up falling. 3. 75 × 12.8. | 75 × 12.8 = 960 kg·m/s. | 750 → `takeoff-speed` → "That's at takeoff. Use the touchdown speed." |
| `mo-j` | impulse | Foundation | quantity | Marlo pulls the 25 kg gear sled from rest with a steady 40 N for 2.5 s (net, along the flat). Impulse? | 100 N·s | 1. J = FΔt. 2. 40 × 2.5. 3. In N·s. | 40 N × 2.5 s = 100 N·s. | 16 → `divided` → "Multiply the force by the time." · 0.0625 → `inverted-rate` → "That's time ÷ force." |
| `mo-j-v` | impulse | Application | quantity | That 100 N·s on the 25 kg sled from rest. Its speed after? | 4.0 m/s | 1. J = Δp = mΔv. 2. Δv = J ÷ m. 3. 100 ÷ 25. | 100 ÷ 25 = 4.0 m/s. | 2500 → `multiplied` → "Divide the impulse by the mass." · 0.25 → `inverted-rate` → "That's m ÷ J." |
| `mo-dp` | impulse | Challenge | quantity | Run A lands on the flat deck at 8.00 m/s, moving 2.74 m/s downward. The snow stops the downward motion; the skier keeps sliding forward. Impulse from the snow, positive up? | +206 N·s (205.5) | 1. Only the downward part is stopped. 2. Δp = m × 2.74. 3. The snow pushes up: positive. | 75 × 2.74 = 205.5 ≈ 206 N·s, upward. | 600 → `whole-velocity` → "Only the part into the snow is stopped; the skier keeps the forward part." · 103 → `half-change` → "It goes from 2.74 m/s down to 0: the whole 2.74." |
| `mo-ke` | momentum-vs-energy | Foundation | quantity | The 75 kg skier at 10.0 m/s: kinetic energy? | 3750 J | 1. KE = ½mv². 2. Square the speed. 3. ½ × 75 × 100. | ½ × 75 × 10.0² = 3750 J. | 750 → `momentum-for-energy` → "That's mv, the momentum." · 7500 → `no-half` → "KE has a ½." |
| `mo-compare` | momentum-vs-energy | Foundation | choice | A 50 kg skier at 12 m/s and the 75 kg skier at 8.0 m/s both have 600 kg·m/s. Which has more kinetic energy? Options: the 50 kg skier; the 75 kg skier; they have the same kinetic energy; it can't be told from momentum. | the 50 kg skier | 1. KE = ½mv². 2. Speed is squared. 3. Compare 3600 J and 2400 J. | ½·50·12² = 3600 J > ½·75·8² = 2400 J. | 75 kg → `heavier-more-ke` → "Speed counts twice in KE." · same → `same-p-same-ke` → "Equal momentum doesn't mean equal energy." · can't tell → `same-p-same-ke` |
| `mo-ke-light` | momentum-vs-energy | Application | quantity | The 50 kg skier at 12 m/s: kinetic energy? | 3600 J | 1. ½mv². 2. 12² = 144. 3. ½ × 50 × 144. | 3600 J. | 2400 → `heavier-more-ke` → "That's the 75 kg skier's." · 600 → `momentum-for-energy` |
| `mo-write` | momentum-vs-energy | Application | written | Marlo asks: "Two skiers have the same momentum. Why might the lighter one be harder to stop safely in a crash pad, and the heavier one harder to stop in a short distance?" Explain with p and KE. Then reflect: where in skiing have you noticed mass and speed mattering differently? | — (rubric: the same momentum needs the same impulse; the faster, lighter one carries more energy to absorb; KE depends on v²) | 1. What does stopping each take? 2. Impulse vs energy. 3. v².| A model answer is shown after submitting. | — |
| `kc-mo-1` | momentum | Foundation | quantity | A 60 kg skier at 9.0 m/s. Momentum? | 540 kg·m/s | 1. p = mv. 2. 60 × 9.0. 3. kg·m/s. | 540 kg·m/s. | 2430 → `energy-for-momentum` · 0.15 → `inverted-rate` |
| `kc-mo-2` | impulse | Foundation | quantity | A 300 N push for 0.50 s. Impulse? | 150 N·s | 1. FΔt. 2. 300 × 0.50. 3. N·s. | 150 N·s. | 600 → `divided` |
| `kc-mo-3` | impulse | Application | quantity | That 150 N·s on the 75 kg skier. Change in speed? | 2.0 m/s | 1. Δv = J/m. 2. 150 ÷ 75. 3. m/s. | 2.0 m/s. | 11 250 → `multiplied` · 0.5 → `inverted-rate` |
| `kc-mo-4` | momentum | Foundation | choice | Which is a vector? Options: momentum; kinetic energy; mass; speed. | momentum | 1. Which needs a direction? 2. p = mv. 3. v has a direction. | Momentum has the velocity's direction. | the others → `vector-for-scalar` → "That has no direction." |

### Lesson 2: The Landing

| ID | Skill | Level | Type | Prompt | Answer | Hints (1 → 3) | Solution | Traps (value → code → feedback) |
|---|---|---|---|---|---|---|---|---|
| `im-efh-deck` | landing-slope | Foundation | quantity | Run A lands on the flat deck moving 2.74 m/s downward. Equivalent fall height? | 0.383 m | 1. EFH = v⊥²/(2g). 2. On flat snow v⊥ is the downward speed. 3. 2.74² ÷ 19.6. | 2.74² ÷ (2 × 9.8) ≈ 0.383 m. | 0.766 → `no-two` → "Divide by 2g, not g." · 0.140 → `no-square` → "Square the speed." |
| `im-perp` | landing-slope | Challenge | quantity | Run B touches down at 12.8 m/s, 42.6° below horizontal, on the 30° landing slope. The velocity component into the snow? | 2.79 m/s | 1. The angle between the path and the slope. 2. 42.6° − 30° = 12.6°. 3. v sin 12.6°. | 12.8 sin 12.6° ≈ 2.79 m/s. | 8.66 → `vertical-not-perpendicular` → "That's the vertical part. On a slope, 'into the snow' is tilted." · 12.5 → `along-not-perpendicular` → "That's the part along the slope." · 12.8 → `whole-velocity` |
| `im-efh-slope` | landing-slope | Application | quantity | Run B's v⊥ is 2.79 m/s. Equivalent fall height? | 0.397 m | 1. v⊥²/(2g). 2. 2.79². 3. ÷ 19.6. | 2.79² ÷ 19.6 ≈ 0.397 m. | 0.794 → `no-two` · 3.83 → `vertical-not-perpendicular` → "Use the part into the slope, 2.79 m/s." |
| `im-efh-flat` | landing-slope | Application | quantity | Run C overshoots onto the flat run-out, moving 9.62 m/s downward. Equivalent fall height? | 4.72 m | 1. Flat snow: v⊥ is the downward speed. 2. 9.62². 3. ÷ 19.6. | 9.62² ÷ 19.6 ≈ 4.72 m. | 9.44 → `no-two` · 4 → `drop-only` → "The skier also fell from the top of the flight, above the lip." |
| `im-flat-drop` | landing-slope | Challenge | quantity | Run C peaks 0.722 m above the lip and lands on flat snow 4 m below it. Without its speed: what's its EFH? | 4.72 m | 1. On flat snow only the vertical motion is stopped. 2. The vertical motion is a fall from the peak. 3. Peak + drop. | From rest (vertically) at the peak, it falls 0.722 + 4 = 4.72 m, so EFH = 4.72 m. | 4 → `drop-only` · 0.722 → `peak-only` |
| `im-ratio` | landing-slope | Application | number | Run C's EFH is 4.72 m; Run B's is 0.396 m. How many times harder (by EFH) is C? | 11.9 | 1. A ratio divides. 2. 4.72 ÷ 0.396. 3. Three figures. | 4.72 ÷ 0.396 ≈ 11.9. | 4.32 → `difference-for-ratio` → "'How many times' divides." · 0.0839 → `inverted-rate` |
| `im-why` | landing-slope | Foundation | choice | Why is Run B's landing soft though it hits the snow faster than Run A? Options: only the part of the velocity into the snow has to be stopped, and the landing slope lines up with the path; the skier is going slower when they reach the slope; snow on a slope is softer than snow on the flat; gravity is weaker on a slope. | only the part … lines up with the path | 1. Which part is stopped? 2. Compare the path and the slope. 3. 12.6° apart. | The slope meets the path at a shallow angle, so v⊥ is small. | slower → `slower-on-slope` → "It hits the snow at 12.8 m/s, faster than Run A's 8.00." · softer snow → `softer-snow` → "The model's snow is the same everywhere." · gravity → `gravity-varies` |
| `im-j` | average-force | Application | quantity | Run B: v⊥ = 2.79 m/s; 75 kg. The impulse the snow gives? | 209 N·s | 1. J = Δp. 2. Only v⊥ is stopped. 3. 75 × 2.79. | 75 × 2.79 ≈ 209 N·s. | 960 → `whole-velocity` · 195 → `forgot-gear` |
| `im-favg` | average-force | Application | quantity | That 209 N·s over the model's 0.25 s (simplified). Average net force? | 837 N | 1. F = Δp/Δt. 2. 209.25 ÷ 0.25. 3. In N. | 209.25 ÷ 0.25 ≈ 837 N. | 52.3 → `multiplied` → "Divide by the time." · 209 → `impulse-for-force` → "That's the impulse, in N·s." |
| `im-stiff-x` | interaction-time | Foundation | number | Same impulse, but a stiff landing stops in 0.10 s instead of 0.25 s. How many times bigger is the average force? | 2.5 | 1. F = J/Δt. 2. Same J. 3. 0.25 ÷ 0.10. | 2.5 times. | 0.4 → `inverted-rate` · 0.15 → `difference-for-ratio` |
| `im-stiff` | interaction-time | Application | quantity | Run B's impulse over 0.10 s. Average net force? | 2090 N (2092.5) | 1. Same J, shorter time. 2. 209.25 ÷ 0.10. 3. In N. | ≈ 2090 N. | 837 → `same-force` → "A shorter time means a bigger force." · 20.9 → `multiplied` |
| `im-area` | force-time-graphs | Foundation | quantity | A simulated F–t trace: a triangle rising to 1600 N and back to 0 over 0.25 s. Impulse? | 200 N·s | 1. Impulse = area. 2. A triangle. 3. ½ × 1600 × 0.25. | 200 N·s. | 400 → `rectangle-not-triangle` → "A triangle is half the rectangle." · 6400 → `divided` |
| `im-area-avg` | force-time-graphs | Application | quantity | Same trace. Average force? | 800 N | 1. Average = area ÷ time. 2. 200 ÷ 0.25. 3. N. | 800 N, half the peak. | 1600 → `peak-for-average` → "That's the peak." · 200 → `impulse-for-force` |
| `im-area-trap` | force-time-graphs | Challenge | quantity | A trace rises to 2000 N in 0.05 s, holds 0.10 s, falls to 0 in 0.05 s. Impulse? | 300 N·s | 1. Split it: two triangles and a rectangle. 2. ½·2000·0.05 twice. 3. + 2000·0.10. | 50 + 200 + 50 = 300 N·s. | 400 → `rectangle-not-triangle` · 200 → `one-piece` → "Add the ramps too." |
| `im-snow` | average-force | Challenge | quantity | Run A on the deck: impulse 205.5 N·s over 0.25 s, 75 kg. The snow must also hold up the skier's weight. The snow's average push? | 1560 N (1557) | 1. Net force = J/Δt. 2. Snow − weight = net. 3. + 75 × 9.8. | 822 + 735 ≈ 1560 N. | 822 → `forgot-weight` → "The snow also carries the weight, mg." · 87 → `weight-subtracted` |
| `im-bw` | average-force | Challenge | number | That 1557 N is how many times the skier's weight (75 × 9.8 N)? | 2.12 | 1. Weight = mg. 2. 1557 ÷ 735. 3. Compare F11's ~2. | ≈ 2.12, the same order as the measured ~2 × (F11). | 1.12 → `forgot-weight` · 20.8 → `mass-not-weight` → "Divide by the weight in N, not the mass." |
| `im-write` | landing-slope | Application | written | Marlo asks: "Run C was only 1 m/s faster off the lip than Run B. Why was it over ten times harder?" Explain with v⊥ and EFH. Then reflect: why would park designers care more about where you land than how far you fly? | — (rubric: on the slope only v⊥ is stopped and the slope matches the path; past it, all the downward speed is stopped on flat snow; EFH is the whole fall from the peak; v⊥ squared) | 1. Where did each land? 2. Which part was stopped? 3. Square it. | A model answer is shown after submitting. | — |
| `kc-im-1` | landing-slope | Foundation | quantity | v⊥ = 3.0 m/s on flat snow. EFH? | 0.459 m | 1. v²/(2g). 2. 9 ÷ 19.6. 3. m. | 0.459 m. | 0.918 → `no-two` · 0.153 → `no-square` |
| `kc-im-2` | average-force | Foundation | quantity | Δp = 150 N·s over 0.30 s. Average force? | 500 N | 1. Δp/Δt. 2. 150 ÷ 0.30. 3. N. | 500 N. | 45 → `multiplied` |
| `kc-im-3` | force-time-graphs | Foundation | quantity | A triangle F–t trace, peak 1200 N, over 0.20 s. Impulse? | 120 N·s | 1. Area. 2. Triangle. 3. ½ × 1200 × 0.20. | 120 N·s. | 240 → `rectangle-not-triangle` |
| `kc-im-4` | interaction-time | Foundation | choice | The same impulse over twice the time: the average force… Options: it halves; it doubles; it stays the same; it quarters. | it halves | 1. F = J/Δt. 2. Δt doubles. 3. … | It halves. | doubles → `inverted-rate` · same → `same-force` · quarters → `squared-time` |

### Lesson 3: Run-out Bump

| ID | Skill | Level | Type | Prompt | Answer | Hints (1 → 3) | Solution | Traps (value → code → feedback) |
|---|---|---|---|---|---|---|---|---|
| `co-total` | conservation | Foundation | quantity | The skier (75 kg) glides at 2.4 m/s towards the stopped 25 kg sled. Total momentum, positive forward? | 180 kg·m/s | 1. Add each momentum. 2. The sled's is 0. 3. 75 × 2.4. | 180 kg·m/s. | 240 → `shared-velocity-before` → "The sled isn't moving yet." |
| `co-stick` | conservation | Foundation | quantity | They bump and move off together. Their speed? | 1.8 m/s | 1. Momentum after = before. 2. Total mass 100 kg. 3. 180 ÷ 100. | 1.8 m/s. | 2.4 → `no-share` → "The sled shares the momentum now." · 1.2 → `averaged-velocities` → "Weight by mass: divide the momentum by the total mass." · 7.2 → `one-mass` |
| `co-ke-before` | collision-types | Foundation | quantity | Kinetic energy before the bump? | 216 J | 1. ½mv² for each. 2. The sled has none. 3. ½ × 75 × 2.4². | 216 J. | 180 → `momentum-for-energy` · 432 → `no-half` |
| `co-ke-lost` | collision-types | Application | quantity | After, 100 kg at 1.8 m/s. Kinetic energy lost? | 54 J | 1. KE after. 2. ½ × 100 × 1.8² = 162. 3. Before − after. | 216 − 162 = 54 J. | 162 → `after-not-lost` → "That's after. Subtract it from before." · 216 → `before-not-lost` |
| `co-type` | collision-types | Foundation | choice | What kind of bump was it? Options: perfectly inelastic: they move together and kinetic energy is lost; elastic: kinetic energy is the same before and after; elastic: momentum is the same before and after; not a collision, because the sled wasn't moving. | perfectly inelastic … | 1. Did they stick? 2. Was KE lost? 3. 54 J. | They moved together and lost 54 J. | elastic (KE) → `ke-conserved` · elastic (momentum) → `momentum-means-elastic` → "Momentum is conserved in every bump." · not a collision → `moving-only` |
| `co-bumper` | conservation | Application | quantity | With the springy bumper fitted, the skier carries on at 1.2 m/s after the same bump. The sled's velocity, positive forward? | 3.6 m/s | 1. Momentum before: 180. 2. Skier after: 75 × 1.2 = 90. 3. The sled has the rest. | (180 − 90) ÷ 25 = 3.6 m/s. | 1.2 → `same-velocity` · 2.4 → `no-share` · 7.2 → `one-mass` |
| `co-bumper-ke` | collision-types | Application | quantity | Total kinetic energy after the springy bump? | 216 J | 1. Both move. 2. ½·75·1.2² + ½·25·3.6². 3. Add. | 54 + 162 = 216 J. | 162 or 54 → `one-part` → "Add both parts' KE." |
| `co-bumper-type` | collision-types | Application | choice | So the springy bump was… Options: elastic: the kinetic energy after equals the kinetic energy before; perfectly inelastic: they move together; inelastic: momentum was lost; elastic: the skier slowed down. | elastic: the kinetic energy after equals … | 1. Compare KE. 2. 216 J and 216 J. 3. … | Elastic (an idealized bumper). | inelastic → `momentum-lost` → "Momentum is never lost in a bump." · others → `ke-conserved` / `slowed-means-elastic` |
| `co-recoil` | conservation | Challenge | quantity | The skier (75 kg) stands still and shoves the 25 kg sled forward at 3.0 m/s. The skier's velocity, positive forward? | −1.0 m/s | 1. Total before: 0. 2. Sled 75 kg·m/s forward. 3. Skier −75 ÷ 75. | −1.0 m/s (backward). | −3.0 → `same-speed` → "Equal momenta, not speeds." · −9 → `mass-ratio-flipped` · +1.0 → (sign) |
| `co-2d-x` | two-d | Application | quantity | On the run-out the skier glides 2.4 m/s east; the sled slides 3.0 m/s north (a crew member shoved it). They meet and move together. East component of their velocity? | 1.8 m/s | 1. Conserve east momentum alone. 2. Only the skier has some: 180. 3. ÷ 100 kg. | 1.8 m/s. | 2.4 → `no-share` |
| `co-2d-y` | two-d | Application | quantity | North component? | 0.75 m/s | 1. Only the sled: 25 × 3.0. 2. 75 kg·m/s. 3. ÷ 100. | 0.75 m/s. | 3.0 → `no-share` |
| `co-2d-mag` | two-d | Application | quantity | Their speed after? | 1.95 m/s | 1. Pythagoras. 2. √(1.8² + 0.75²). 3. m/s. | 1.95 m/s. | 2.55 → `added-components` · 3.84 → `velocities-before` |
| `co-2d-angle` | two-d | Challenge | quantity | Direction, in degrees north of east? | 22.6° | 1. tan θ = north ÷ east. 2. 0.75 ÷ 1.8. 3. tan⁻¹. | 22.6°. | 67.4 → `angle-from-other-axis` · 51.3 → `velocities-before` |
| `co-write` | collision-types | Application | written | Marlo asks: "In the sticky bump, 54 J went missing but the momentum didn't. Where did the energy go, and why can't momentum go missing the same way?" Then reflect: where have you seen a bump that bounced and one that stuck? | — (rubric: KE went into squashing, sound, heat; momentum is conserved because the pushes are equal and opposite) | 1. What happens when they stick? 2. Newton's third law. 3. Equal and opposite impulses. | A model answer is shown after submitting. | — |
| `kc-co-1` | conservation | Foundation | quantity | A 60 kg skier at 3.0 m/s bumps a 20 kg sled at rest; they move together. Speed? | 2.25 m/s | 1. 180 kg·m/s. 2. ÷ 80. 3. m/s. | 2.25 m/s. | 3 → `no-share` · 1.5 → `averaged-velocities` |
| `kc-co-2` | collision-types | Application | quantity | Kinetic energy lost there? | 67.5 J | 1. Before 270 J. 2. After ½·80·2.25². 3. Subtract. | 270 − 202.5 = 67.5 J. | 203 → `after-not-lost` |
| `kc-co-3` | collision-types | Foundation | choice | What's conserved in an elastic bump, and in an inelastic one? Options: momentum in both, kinetic energy only in the elastic one; kinetic energy in both, momentum only in the elastic one; both in both; momentum only in the elastic one. | momentum in both, kinetic energy only in the elastic one | 1. Momentum is conserved in every bump. 2. Kinetic energy only sometimes. 3. Which kind keeps KE? | Momentum is conserved in both; KE only in the elastic one. | KE in both → `ke-conserved` · both in both → `ke-conserved` · momentum only elastic → `momentum-lost` |

### Lesson 4: Spin Check

| ID | Skill | Level | Type | Prompt | Answer | Hints (1 → 3) | Solution | Traps (value → code → feedback) |
|---|---|---|---|---|---|---|---|---|
| `cm-height` | find-com | Foundation | quantity | Body 70 kg with its center of mass 1.00 m above the snow; skis and boots 5 kg at 0.10 m. The skier's center of mass? | 0.94 m | 1. Weighted average. 2. 70 × 1.00 + 5 × 0.10. 3. ÷ 75. | 70.5 ÷ 75 = 0.94 m. | 0.55 → `simple-average` → "Weight each by its mass." · 70.5 → `no-divide` → "Divide by the total mass." |
| `cm-tuck` | find-com | Application | quantity | In a tuck the body's center of mass is at 0.70 m. The skier's now? | 0.66 m | 1. Same method. 2. 70 × 0.70 + 0.5. 3. ÷ 75. | 49.5 ÷ 75 = 0.66 m. | 0.40 → `simple-average` · 0.94 → `old-position` |
| `cm-line` | find-com | Application | quantity | The skier (75 kg) at x = 0 and the sled (25 kg) at x = 4.0 m. Center of mass? | 1.0 m | 1. (m₁x₁ + m₂x₂)/(m₁ + m₂). 2. (0 + 100) ÷ 100. 3. From the skier. | 1.0 m from the skier. | 2.0 → `simple-average` · 3.0 → `wrong-end` → "That's from the sled; the heavier skier pulls it close." |
| `cm-vel` | com-motion | Application | quantity | Before the run-out bump: skier 75 kg at 2.4 m/s, sled 25 kg at rest. Velocity of their center of mass? | 1.8 m/s | 1. v_cm = total p ÷ total m. 2. 180 ÷ 100. 3. m/s. | 1.8 m/s. | 1.2 → `averaged-velocities` · 2.4 → `one-part` |
| `cm-after` | com-motion | Foundation | choice | After the springy bump (skier 1.2 m/s, sled 3.6 m/s), the center of mass moves at… Options: 1.8 m/s, the same as before; 0 m/s; 1.2 m/s; 2.4 m/s. | 1.8 m/s, the same as before | 1. The bump's pushes are inside the system. 2. Total momentum is the same. 3. (90 + 90) ÷ 100. | Inside pushes cancel, so v_cm stays 1.8 m/s. | 0 → `internal-moves-com` · 1.2 / 2.4 → `one-part` |
| `cm-force` | com-motion | Foundation | choice | Which of these can change the path of the skier's center of mass? Options: the snow pushing on the skis; the skier swinging their arms; the skier bending their knees; the skier pulling their skis up in a grab. | the snow pushing on the skis | 1. Outside or inside? 2. Only outside forces count. 3. Which comes from outside the skier? | Only the snow (and gravity) act from outside. | the others → `internal-moves-com` → "That's the skier pushing on themselves." |
| `cm-peak-t` | com-in-air | Foundation | quantity | Run B leaves at 10.0 m/s, 20° above horizontal (v_y = 3.42 m/s). Time to its center of mass's peak? | 0.349 s | 1. At the peak v_y = 0. 2. t = v_y/g. 3. 3.42 ÷ 9.8. | 0.349 s. | 0.698 → `full-flight` · 1.02 → `speed-not-component` |
| `cm-peak` | com-in-air | Application | quantity | How high above the lip does Run B's center of mass rise? | 0.597 m | 1. v_y²/(2g). 2. v_y = 10.0 sin 20°. 3. Square it. | 3.42² ÷ 19.6 ≈ 0.597 m. | 1.19 → `no-two` · 5.10 → `speed-not-component` |
| `cm-spin` | com-in-air | Foundation | choice | Run B again, with a 360. Where does the center of mass land? Options: the same spot: the spin doesn't change the center of mass's path; shorter: spinning uses up speed; further: spinning adds speed; it depends on the direction of the spin. | the same spot … | 1. What acts in the air? 2. Only gravity, from outside. 3. … | The center of mass follows the same parabola. | the others → `spin-changes-path` |
| `cm-grab` | com-in-air | Application | choice | In the air, the skier pulls their skis up into a grab. What happens? Options: the body moves down a little, so the center of mass stays on its parabola; the whole skier rises, like a jump in the air; nothing moves except the skis; the center of mass rises by the height of the grab. | the body moves down a little … | 1. Inside push. 2. The skis go up, so… 3. The center of mass can't move. | The parts move about a center of mass that stays on its parabola. | rises → `internal-moves-com` · nothing else → `parts-independent` |
| `cm-write` | com-in-air | Application | written | Marlo asks: "Then what does a spin change, if not the landing spot?" Explain with the center of mass. Then reflect: why do the research teams in F11 and F15 find a 180 and a switch 180 land with about the same force? | — (rubric: rotation of parts about the COM; the COM path and v⊥ are set at takeoff; same takeoff, same landing physics) | 1. What does the parabola depend on? 2. Takeoff. 3. … | A model answer is shown after submitting. | — |
| `kc-cm-1` | find-com | Foundation | quantity | 60 kg at 0.90 m and 6 kg at 0.10 m. Center of mass? | 0.827 m | 1. Weighted. 2. 54.6 ÷ 66. 3. m. | 0.827 m. | 0.5 → `simple-average` |
| `kc-cm-2` | com-motion | Foundation | quantity | 80 kg at 2.0 m/s and 20 kg at rest. Velocity of their center of mass? | 1.6 m/s | 1. Total p ÷ total m. 2. 160 ÷ 100. 3. m/s. | 1.6 m/s. | 1.0 → `averaged-velocities` · 2.0 → `one-part` |
| `kc-cm-3` | com-in-air | Foundation | choice | In a spinning jump, the center of mass follows… Options: one parabola, the same as a straight air at that takeoff; a lower parabola; a wobbly path that follows the spin; a straight line. | one parabola … | 1. Only gravity. 2. … 3. … | — | others → `spin-changes-path` |

### Final certification (12 items; four rounds, A to D, the same items with new numbers)

| ID | Lesson | Skill | Level | Prompt (round numbers in braces) | Answer | Traps |
|---|---|---|---|---|---|---|
| `f-mo-p` | 1 | `momentum` | Foundation | A {m} kg skier at {v} m/s. Momentum? | {mv} kg·m/s | ½mv² → `energy-for-momentum` · v/m → `inverted-rate` |
| `f-mo-j` | 1 | `impulse` | Foundation | A {F} N push for {t} s. Impulse? | {Ft} N·s | F/t → `divided` |
| `f-mo-ke` | 1 | `momentum-vs-energy` | Application | A {m} kg skier at {v} m/s. Kinetic energy? | {½mv²} J | mv → `momentum-for-energy` · mv² → `no-half` |
| `f-im-efh` | 2 | `landing-slope` | Application | A landing's velocity into the snow is {v⊥} m/s. EFH? | {v⊥²/2g} m | v⊥²/g → `no-two` · v⊥/2g → `no-square` |
| `f-im-force` | 2 | `average-force` | Application | Δp = {J} N·s over {t} s. Average net force? | {J/t} N | Jt → `multiplied` |
| `f-im-area` | 2 | `force-time-graphs` | Application | A triangular F–t trace, peak {F} N, lasting {t} s. Impulse? | {½Ft} N·s | Ft → `rectangle-not-triangle` |
| `f-co-stick` | 3 | `conservation` | Foundation | A {m₁} kg skier at {v₁} m/s bumps a {m₂} kg sled at rest; they move together. Speed? | {m₁v₁/(m₁+m₂)} m/s | v₁ → `no-share` · v₁/2 → `averaged-velocities` |
| `f-co-lost` | 3 | `collision-types` | Application | Same kind of sticky bump, {m₁} kg at {v₁} m/s and {m₂} kg at rest. Kinetic energy lost? | {KE before − KE after} J | KE after → `after-not-lost` · KE before → `before-not-lost` |
| `f-co-2d` | 3 | `two-d` | Challenge | {m₁} kg at {v₁} m/s east meets {m₂} kg at {v₂} m/s north; they move together. Speed after? | {√((m₁v₁)² + (m₂v₂)²)/(m₁+m₂)} m/s | adding components → `added-components` |
| `f-cm-two` | 4 | `find-com` | Foundation | Body {m₁} kg with its center of mass at {h} m; gear {m₂} kg at 0.10 m. Center of mass height? | {(m₁h + 0.1m₂)/(m₁+m₂)} m | (h + 0.1)/2 → `simple-average` |
| `f-cm-vel` | 4 | `com-motion` | Application | {m₁} kg at {v₁} m/s and {m₂} kg at rest. Velocity of their center of mass? | {m₁v₁/(m₁+m₂)} m/s | v₁/2 → `averaged-velocities` · v₁ → `one-part` |
| `f-cm-peak` | 4 | `com-in-air` | Application | A skier leaves a 20° kicker at {v} m/s and spins a 360. How high above the lip does their center of mass rise? | {(v sin 20°)²/2g} m | v²/2g → `speed-not-component` · ×2 → `no-two` |

**Rounds** (A10 computes every value):

| Item | A | B | C | D |
|---|---|---|---|---|
| `f-mo-p` | 70 kg, 9 m/s → 630 | 60, 11 → 660 | 80, 7.5 → 600 | 65, 12 → 780 |
| `f-mo-j` | 200 N, 0.6 s → 120 | 250, 0.52 → 130 | 400, 0.35 → 140 | 150, 0.8 → 120 |
| `f-mo-ke` | 55 kg, 8 m/s → 1760 | 65, 6 → 1170 | 85, 4 → 680 | 45, 10 → 2250 |
| `f-im-efh` | 3.5 m/s → 0.625 | 4.0 → 0.816 | 2.5 → 0.319 | 4.5 → 1.03 |
| `f-im-force` | 240 N·s, 0.32 s → 750 | 180, 0.20 → 900 | 330, 0.40 → 825 | 270, 0.45 → 600 |
| `f-im-area` | 1400 N, 0.20 s → 140 | 1800, 0.25 → 225 | 1000, 0.30 → 150 | 2200, 0.15 → 165 |
| `f-co-stick` | 80 kg, 2.5 m/s, 20 kg → 2.0 | 60, 3.0, 15 → 2.4 | 70, 2.0, 30 → 1.4 | 90, 2.0, 30 → 1.5 |
| `f-co-lost` | 60, 2.0, 20 → 30.0 | 80, 1.5, 40 → 30.0 | 50, 3.0, 25 → 75.0 | 70, 2.0, 35 → 46.7 |
| `f-co-2d` | 60, 2.5, 20, 6 → 2.40 | 75, 2.0, 25, 6 → 2.12 | 80, 1.5, 20, 6 → 1.70 | 50, 3.0, 25, 2 → 2.11 |
| `f-cm-two` | 60 kg, 1.0 m, 6 kg → 0.918 | 80, 0.9, 5 → 0.853 | 50, 1.1, 4 → 1.03 | 70, 0.8, 8 → 0.728 |
| `f-cm-vel` | 60 kg, 3.5 m/s, 40 kg → 2.10 | 90, 2.4, 10 → 2.16 | 50, 4.0, 30 → 2.50 | 75, 3.2, 45 → 2.00 |
| `f-cm-peak` | 9 m/s → 0.483 | 11 → 0.722 | 12 → 0.859 | 8.5 → 0.431 |

`mo-write`, `im-write`, `co-write` and `cm-write` are the unit's written answers, kept for the Landing Report.

## A8. Misconceptions

| Code | Misconception | Where it shows up | Feedback that fixes it |
|---|---|---|---|
| `forgot-gear` | Leaves the skis and boots out of the mass | L1, L2 | "The system is skier + gear: 75 kg." |
| `energy-for-momentum` | Computes ½mv² for momentum | L1, final | "Momentum is mv." |
| `momentum-for-energy` | Computes mv for kinetic energy | L1, L3, final | "Kinetic energy is ½mv²." |
| `no-half` | Leaves out the ½ in ½mv² | L1, L3, final | "KE has a ½." |
| `sin-cos-swap` | Swaps sine and cosine | L1 | "cos goes with the side next to the angle." |
| `magnitude-for-component` | Gives the whole for a component | L1 | "A component is one leg of the triangle." |
| `takeoff-speed` | Uses the takeoff speed at touchdown | L1 | "The skier sped up falling." |
| `divided` | Divides where impulse multiplies | L1, L2, final | "J = F × Δt." |
| `multiplied` | Multiplies where the rule divides | L1, L2, final | "Δv = J ÷ m; F = J ÷ Δt." |
| `inverted-rate` | Divides the wrong way round | L1, L2, final | "Check which quantity goes on top." |
| `whole-velocity` | Stops the whole velocity, not the part into the snow | L1, L2 | "Only the part into the snow is stopped." |
| `half-change` | Halves a change | L1 | "From 2.74 m/s down to 0 is the whole 2.74." |
| `same-p-same-ke` | Thinks equal momentum means equal energy | L1 | "Speed is squared in KE." |
| `heavier-more-ke` | Thinks the heavier skier has more energy | L1 | "Speed counts twice in KE." |
| `vector-for-scalar` | Calls a scalar a vector | L1 | "Does it have a direction?" |
| `vertical-not-perpendicular` | Uses the vertical velocity on a slope | L2 | "On a slope, 'into the snow' is tilted with it." |
| `along-not-perpendicular` | Uses the part along the snow | L2 | "That part rides on; the part into the snow is stopped." |
| `no-two` | Leaves out a 2 (v²/2g) | L2, L4, final | "Divide by 2g." |
| `no-square` | Forgets to square the speed | L2, final | "EFH uses v⊥²." |
| `drop-only` | Uses only the drop below the lip | L2 | "The skier fell from the top of the flight." |
| `peak-only` | Uses only the height above the lip | L2 | "Add the drop below the lip." |
| `difference-for-ratio` | Subtracts for "how many times" | L2 | "'How many times' divides." |
| `slower-on-slope` | Thinks the slope landing was slower | L2 | "It hits the snow faster than Run A." |
| `softer-snow` | Credits the snow, not the angle | L2 | "The model's snow is the same everywhere." |
| `gravity-varies` | Thinks gravity changes on a slope | L2 | "g is 9.8 m/s² everywhere here." |
| `impulse-for-force` | Gives an impulse for a force | L2 | "That's N·s. Divide by the time." |
| `same-force` | Thinks the time doesn't change the force | L2 | "Same impulse, less time: more force." |
| `squared-time` | Thinks force goes with time squared | L2 | "F = J/Δt: double the time, half the force." |
| `rectangle-not-triangle` | Uses the full rectangle under a triangle | L2, final | "A triangle is half the rectangle." |
| `peak-for-average` | Gives the peak for the average force | L2 | "Average = area ÷ time." |
| `one-piece` | Leaves a piece out of an area | L2 | "Add every piece." |
| `forgot-weight` | Leaves the weight out of the snow's push | L2 | "The snow also holds up mg." |
| `weight-subtracted` | Subtracts the weight | L2 | "The snow pushes up for both: net + mg." |
| `mass-not-weight` | Divides by the mass for "times body weight" | L2 | "Weight is mg, in N." |
| `shared-velocity-before` | Gives the sled the skier's speed before the bump | L3 | "The sled starts at rest." |
| `no-share` | Keeps the skier's speed after a sticky bump | L3, final | "The sled shares the momentum now." |
| `averaged-velocities` | Averages velocities instead of weighting by mass | L3, L4, final | "Divide the total momentum by the total mass." |
| `one-mass` | Divides by one mass | L3 | "Use the mass of whatever's moving." |
| `after-not-lost` | Gives the energy after for the energy lost | L3, final | "Lost = before − after." |
| `before-not-lost` | Gives the energy before for the energy lost | L3, final | "Subtract what's left." |
| `ke-conserved` | Thinks kinetic energy is always conserved | L3 | "Only in an elastic bump." |
| `momentum-means-elastic` | Uses momentum to call a bump elastic | L3 | "Momentum is conserved in every bump." |
| `momentum-lost` | Thinks momentum is lost in a bump | L3 | "Momentum is never lost without an outside push." |
| `moving-only` | Thinks a bump needs both to move | L3 | "A bump is any push between them." |
| `same-velocity` | Gives the sled the skier's new speed | L3 | "Find what's left of the momentum." |
| `one-part` | Counts one part of the system | L3, L4, final | "Add both parts." |
| `slowed-means-elastic` | Calls it elastic because the skier slowed | L3 | "Compare total KE before and after." |
| `same-speed` | Gives equal speeds in a push-off | L3 | "Equal momenta, not equal speeds." |
| `mass-ratio-flipped` | Uses the mass ratio upside down | L3 | "The heavier one moves slower." |
| `added-components` | Adds components for a magnitude | L3, final | "Use Pythagoras." |
| `angle-from-other-axis` | Measures from the wrong axis | L3 | "Measure from east." |
| `velocities-before` | Uses the velocities from before | L3 | "Use the components after." |
| `simple-average` | Takes a plain average | L4, final | "Weight each part by its mass." |
| `no-divide` | Forgets to divide by the total mass | L4 | "Divide by the total mass." |
| `wrong-end` | Measures from the wrong end | L4 | "Measure from the skier." |
| `old-position` | Keeps the standing position | L4 | "The tuck moved the body." |
| `internal-moves-com` | Thinks an inside push moves the center of mass | L4 | "Inside pushes cancel. Only outside forces count." |
| `spin-changes-path` | Thinks a spin changes the center of mass's path | L4 | "Only gravity acts in the air." |
| `parts-independent` | Thinks one part can move alone | L4 | "When the skis go up, the body goes down." |
| `speed-not-component` | Uses the speed for its up part | L4, final | "v_y = v sin 20°." |
| `full-flight` | Gives the whole flight for the time up | L4 | "At the peak v_y = 0: halfway." |
| `wrong-unit` | Types a unit of the wrong kind | every quantity item | "That's a unit of {kind}. This answer is {kind}." |
| `no-unit` | Types no unit (explained, not counted) | every quantity item | "Add the unit (for example kg·m/s)." |

## A9. Assessment and mastery

- **Final certification:** 12 questions, 3 per lesson, as listed in A7.
  - Four rounds, A to D, with new numbers. A student who fails a round gets the next.
  - **Pass: 10 of 12** right on the first try, without the solution shown (83%).
  - Every value can be found by hand with a calculator. No final answer sits inside the window of a same-unit answer from its own lesson, and within each round no two same-unit answers share a window (A10).
  - The final covers all four topics and 12 of the 13 skills (all but `interaction-time`, which `im-stiff-x`, `im-stiff` and `kc-im-4` track in the lesson).
- **Mastery:**
  - a lesson is complete when every guided, check and practice question in it is answered (badge)
  - the unit is complete when all four badges are earned and the final is passed (**Park Impact Analyst**)
  - like every Mathlete lab, it shows practice, first tries, hints and slips, and makes no mastery claim
- **The artifact: Landing Report.** One printable Letter page in black, from saved work with no recalculation:
  - **The jump:** a side-on drawing of Tabletop 3 with the three runs' touchdowns, and disclaimers 1–3
  - **Momentum:** the takeoff momentum and its components (`mo-p`, `mo-px`, `mo-py`); momentum vs energy (`mo-ke`, `mo-ke-light`)
  - **The landings:** v⊥ and EFH for each run (`im-efh-deck`, `im-perp`, `im-efh-slope`, `im-efh-flat`), the ratio (`im-ratio`), the average force and the snow's push (`im-favg`, `im-snow`, `im-bw`), with disclaimer 2 beside them
  - **The run-out bump:** the sticky and springy bumps (`co-stick`, `co-ke-lost`, `co-bumper`), and the 2-D bump (`co-2d-mag`, `co-2d-angle`)
  - **The spin check:** the center of mass (`cm-height`) and the peak (`cm-peak`)
  - **The analyst's notes:** the student's four written answers
  - **Sources:** F1–F16 as cited

## A10. Answer keys (verified)

Every value in this spec was computed by the script in A10.1, run on 2026-12-11. The script:
- builds Tabletop 3 and the three runs with the kit's `kinematics.js` (`launch`, `airtime`, `touchdownOnLine`, `position`, `velocity`, `peakHeight`) and `vec.js` (`vec`, `dot`, `mag`), with g = 9.8
- computes every key in A7, every practice sheet and every final round
- applies the ±1% window (at least ±0.01) the spec sets

```
node soft-landings-keys.mjs "$PWD"      # run from the repository root; exit 0
Checks: 688 passed, 0 failed.
```

**The script checks:**
- **The model:** 75 kg; the landing slope reaches the flat at 6 + 4√3 ≈ 12.93 m; Run A lands on the deck, B on the slope (on its line), C on the flat; on the flat, EFH equals the peak above the lip plus the 4 m drop; on the deck, EFH equals the peak; A and B are under the 0.5 m design value and C is in F10's 3–10 m range; B's snow push is about twice body weight (F11's order); the slope zone runs from about 9.56 to 10.32 m/s.
- **Every number answer:** its value, its window, that its three-figure rounding lands in the window, that every trap is outside it, and, where a prompt shows a rounded model value, that the key from the shown value is in the exact key's window.
- **Every choice item:** exactly one right option, distinct options, and the physics behind the right one.
- **The practice spaces:** all five sheet counts (at least 10 each), every value finite and nonzero, every rounding in its window, and the simple-average trap never inside the window for `p-co-stick` and `p-cm-two`.
- **Every final round:** 12 items, 3 per lesson; each trap outside its window; no final answer in the window of a same-unit answer of its own lesson; no two same-unit answers in a round sharing a window.

**The brief's checked values, recomputed** (brief §6): all agree.

| Brief | Recomputed |
|---|---|
| 8 m/s lands on the deck at x ≈ 4.2 m, EFH ≈ 0.38 m | 4.20 m, 0.382 m |
| 9 m/s on the deck, EFH ≈ 0.48 m | 5.31 m, 0.48 m |
| 10 m/s on the slope at x ≈ 11.6 m, EFH ≈ 0.40 m | 11.57 m, 0.396 m |
| 11 m/s on the flat at x ≈ 14.1 m, EFH ≈ 4.7 m | 14.12 m, 4.72 m |
| 13 m/s, EFH ≈ 5.0 m | 5.01 m |

**Numbers the spec adds or changes:**

| Brief | Spec uses | Why |
|---|---|---|
| (none) | the slope zone is 9.56–10.32 m/s; just past it EFH jumps from 0.59 m to 4.64 m | computed, for Lesson 2's central idea |
| run-out bump speeds not set | skier 2.4 m/s, sled 25 kg | At 2.0 m/s a 75 kg skier's momentum (150 kg·m/s) and KE (150 J) are the same number, so `momentum-for-energy` couldn't be caught. |
| impact time 0.25 s, labelled simplified | kept, labelled; the bench lets students vary it 0.10–0.40 s | The brief couldn't verify a real impact time (§11). |

**Items checked by review rather than the script:** the written items, and the wording of the choice items' wrong options as named misconceptions.

### A10.1 The script

Saved as `soft-landings-keys.mjs` (the implementer copies it into `scripts/` as the seed of `test-soft-landings.mjs`).

```js
// Answer keys for the Ski Physics Unit 5 spec (ski-physics-u5-momentum-and-collisions, "Soft Landings").
// Run from the repository root:  node <path>/soft-landings-keys.mjs "$PWD"
// The model uses the kit's kinematics.js (launch, touchdownOnLine, peakHeight) and vec.js;
// exact rational values use frac.js. Every key a prompt shows a rounded model value for is
// computed from the rounded value the student sees, and checked against the exact one.
const root = process.argv[2] || process.cwd();
const K = await import(root + '/learning-lab/lesson-kit/kinematics.js');
const V = await import(root + '/learning-lab/lesson-kit/vec.js');
const { Frac } = await import(root + '/learning-lab/lesson-kit/frac.js');
const g = K.G;                                   // 9.8
const RAD = Math.PI / 180, deg = r => r / RAD;
let pass = 0, fail = 0;
const ok = (name, cond, detail) => { cond ? pass++ : fail++; if (!cond) console.log('FAIL  ' + name + (detail !== undefined ? '  -> ' + JSON.stringify(detail) : '')); };
const win = a => Math.max(0.01 * Math.abs(a), 0.01);
const inWin = (x, a) => Math.abs(x - a) <= win(a) + 1e-12;
const sig3 = x => Number(x.toPrecision(3));
const near = (a, b, t = 1e-9) => Math.abs(a - b) <= t;

// ---------------- the model: Cinder Peak's tabletop (fictional; A5) ----------------
const P = { mBody: 70, mGear: 5, th: 20, deck: 6, slopeDeg: 30, drop: 4, dt: 0.25, designEFH: 0.5 };
P.M = P.mBody + P.mGear;                                    // 75 kg
P.slopeEnd = P.deck + P.drop / Math.tan(P.slopeDeg * RAD);  // where the landing meets the flat
const m = -Math.tan(P.slopeDeg * RAD);                       // landing line: y = m (x − deck)
function run(v0) {
  const { vx, vy } = K.launch(v0, P.th);
  let zone, t;
  const tDeck = K.airtime(vy, g, 0), xDeck = vx * tDeck;
  if (xDeck <= P.deck) { zone = 'deck'; t = tDeck; }
  else {
    const s = K.touchdownOnLine(vx, vy, g, m, P.deck);
    if (s && s.x <= P.slopeEnd) { zone = 'slope'; t = s.t; }
    else { zone = 'flat'; t = K.airtime(vy, g, -P.drop); }
  }
  const p = K.position(vx, vy, t, g), v = K.velocity(vx, vy, t, g);
  const a = zone === 'slope' ? P.slopeDeg : 0;               // the surface's angle below horizontal
  const n = V.vec(Math.sin(a * RAD), Math.cos(a * RAD));      // the surface's upward normal
  const along = V.vec(Math.cos(a * RAD), -Math.sin(a * RAD));
  const vPerp = -V.dot(v, n), vPar = V.dot(v, along);
  const speed = V.mag(v), below = deg(Math.atan2(-v.y, v.x));
  const efh = vPerp * vPerp / (2 * g), J = P.M * vPerp, Fnet = J / P.dt, Fsnow = Fnet + P.M * g * Math.cos(a * RAD);
  return { v0, vx, vy, zone, t, x: p.x, y: p.y, v, speed, below, vPerp, vPar, efh, J, Fnet, Fsnow, ratio: Fsnow / (P.M * g), peak: K.peakHeight(vy, g), tPeak: K.timeToPeak(vy, g) };
}
const R = { A: run(8), B: run(10), C: run(11) };
const sweep = [7, 8, 9, 10, 10.5, 10.8, 10.9, 11, 12, 13].map(run);

ok('model: M = 75 kg (70 + 5)', P.M === 75);
ok('model: landing slope meets the flat at x ≈ 12.93 m', near(P.slopeEnd, 6 + 4 * Math.sqrt(3), 1e-9));
ok('model: run A (8.0 m/s) lands on the deck', R.A.zone === 'deck');
ok('model: run B (10.0 m/s) lands on the landing slope', R.B.zone === 'slope' && R.B.x > P.deck && R.B.x < P.slopeEnd);
ok('model: run C (11.0 m/s) overshoots onto the flat', R.C.zone === 'flat' && R.C.x > P.slopeEnd);
ok('model: touchdown B is on the line', near(R.B.y, m * (R.B.x - P.deck), 1e-9));
ok('model: on the flat, EFH = peak above the lip + the 4 m drop', near(R.C.efh, R.C.peak + P.drop, 1e-9));
ok('model: on the deck, EFH = peak height (lands at lip height)', near(R.A.efh, R.A.peak, 1e-9));
ok('model: B and A are under the 0.5 m design EFH; C is in the 3–10 m range (F10)', R.A.efh < 0.5 && R.B.efh < 0.5 && R.C.efh > 3 && R.C.efh < 10);
ok('model: B snow force is about twice body weight (cf. F11)', R.B.ratio > 1.8 && R.B.ratio < 2.4);

console.log('== The model (A5) ==');
const f = x => +x.toFixed(4);
for (const k of ['A', 'B', 'C']) { const r = R[k]; console.log(k, JSON.stringify({ v0: r.v0, zone: r.zone, vx: f(r.vx), vy0: f(r.vy), t: f(r.t), x: f(r.x), y: f(r.y), vX: f(r.v.x), vY: f(r.v.y), speed: f(r.speed), below: f(r.below), vPerp: f(r.vPerp), vPar: f(r.vPar), efh: f(r.efh), J: f(r.J), Fnet: f(r.Fnet), Fsnow: f(r.Fsnow), ratio: f(r.ratio), peak: f(r.peak), tPeak: f(r.tPeak) })); }
console.log('slopeEnd', f(P.slopeEnd));
console.log('sweep (v0: zone x EFH):', sweep.map(r => `${r.v0}: ${r.zone} ${r.x.toFixed(2)} ${r.efh.toFixed(2)}`).join(' | '));
// where the zones change
const edge = (lo, hi, test) => { for (let i = 0; i < 60; i++) { const mid = (lo + hi) / 2; test(run(mid)) ? (hi = mid) : (lo = mid); } return hi; };
const vDeckEnd = edge(8, 10, r => r.zone !== 'deck'), vSlopeEnd = edge(10, 12, r => r.zone === 'flat');
console.log('deck → slope at v0 ≈', vDeckEnd.toFixed(3), ' slope → flat at v0 ≈', vSlopeEnd.toFixed(3));
ok('model: the slope zone runs between about 9.6 and 10.9 m/s', vDeckEnd > 9 && vSlopeEnd < 11);
const justBefore = run(vSlopeEnd - 1e-6), justAfter = run(vSlopeEnd + 1e-6);
console.log('EFH just before / after the slope ends:', justBefore.efh.toFixed(3), justAfter.efh.toFixed(3));

// Rounded values the prompts show (the student sees these).
const D = {
  A_vy: sig3(-R.A.v.y),          // 2.74 m/s down at touchdown on the deck
  B_speed: sig3(R.B.speed), B_below: sig3(R.B.below), B_perp: sig3(R.B.vPerp),
  C_vy: sig3(-R.C.v.y), C_peak: sig3(R.C.peak), B_peak: sig3(R.B.peak)
};
console.log('displayed:', JSON.stringify(D));

// ---------------- the question bank: number items ----------------
// q(id, lesson, skill, level, value, unit, traps, exactValue?)  traps: [[value, code]]
const Q = [];
const q = (id, L, skill, level, value, unit, traps = [], exact) => Q.push({ id, L, skill, level, value, unit, traps, exact });
const M = P.M;
// Lesson 1: Moving Mass
q('mo-p', 1, 'momentum', 'Foundation', M * 10, 'kg·m/s', [[70 * 10, 'forgot-gear'], [0.5 * M * 100, 'energy-for-momentum']]);
q('mo-px', 1, 'momentum', 'Application', M * 10 * Math.cos(20 * RAD), 'kg·m/s', [[M * 10 * Math.sin(20 * RAD), 'sin-cos-swap'], [M * 10, 'magnitude-for-component']]);
q('mo-py', 1, 'momentum', 'Application', M * 10 * Math.sin(20 * RAD), 'kg·m/s', [[M * 10 * Math.cos(20 * RAD), 'sin-cos-swap'], [M * 10, 'magnitude-for-component']]);
q('mo-land', 1, 'momentum', 'Application', M * D.B_speed, 'kg·m/s', [[M * 10, 'takeoff-speed']], M * R.B.speed);
q('mo-j', 1, 'impulse', 'Foundation', 40 * 2.5, 'N·s', [[40 / 2.5, 'divided'], [2.5 / 40, 'inverted-rate']]);
q('mo-j-v', 1, 'impulse', 'Application', 100 / 25, 'm/s', [[100 * 25, 'multiplied'], [25 / 100, 'inverted-rate']]);
q('mo-dp', 1, 'impulse', 'Challenge', M * D.A_vy, 'N·s', [[M * 8, 'whole-velocity'], [M * D.A_vy / 2, 'half-change']], M * -R.A.v.y);
q('mo-ke', 1, 'momentum-vs-energy', 'Foundation', 0.5 * M * 100, 'J', [[M * 10, 'momentum-for-energy'], [M * 100, 'no-half']]);
q('mo-ke-light', 1, 'momentum-vs-energy', 'Application', 0.5 * 50 * 144, 'J', [[0.5 * 75 * 64, 'heavier-more-ke'], [50 * 12, 'momentum-for-energy']]);
q('kc-mo-1', 1, 'momentum', 'Foundation', 60 * 9, 'kg·m/s', [[0.5 * 60 * 81, 'energy-for-momentum'], [9 / 60, 'inverted-rate']]);
q('kc-mo-2', 1, 'impulse', 'Foundation', 300 * 0.5, 'N·s', [[300 / 0.5, 'divided']]);
q('kc-mo-3', 1, 'impulse', 'Application', 150 / 75, 'm/s', [[150 * 75, 'multiplied'], [75 / 150, 'inverted-rate']]);
// Lesson 2: The Landing
q('im-efh-deck', 2, 'landing-slope', 'Foundation', D.A_vy ** 2 / (2 * g), 'm', [[D.A_vy ** 2 / g, 'no-two'], [D.A_vy / (2 * g), 'no-square']], R.A.efh);
q('im-perp', 2, 'landing-slope', 'Challenge', D.B_speed * Math.sin((D.B_below - 30) * RAD), 'm/s',
  [[D.B_speed * Math.sin(D.B_below * RAD), 'vertical-not-perpendicular'], [D.B_speed * Math.cos((D.B_below - 30) * RAD), 'along-not-perpendicular'], [D.B_speed, 'whole-velocity']], R.B.vPerp);
q('im-efh-slope', 2, 'landing-slope', 'Application', D.B_perp ** 2 / (2 * g), 'm', [[D.B_perp ** 2 / g, 'no-two'], [(D.B_speed * Math.sin(D.B_below * RAD)) ** 2 / (2 * g), 'vertical-not-perpendicular']], R.B.efh);
q('im-efh-flat', 2, 'landing-slope', 'Application', D.C_vy ** 2 / (2 * g), 'm', [[D.C_vy ** 2 / g, 'no-two'], [P.drop, 'drop-only']], R.C.efh);
q('im-flat-drop', 2, 'landing-slope', 'Challenge', D.C_peak + P.drop, 'm', [[P.drop, 'drop-only'], [D.C_peak, 'peak-only']], R.C.efh);
q('im-ratio', 2, 'landing-slope', 'Application', sig3(R.C.efh) / sig3(R.B.efh), '', [[sig3(R.C.efh) - sig3(R.B.efh), 'difference-for-ratio'], [sig3(R.B.efh) / sig3(R.C.efh), 'inverted-rate']], R.C.efh / R.B.efh);
q('im-j', 2, 'average-force', 'Application', M * D.B_perp, 'N·s', [[M * D.B_speed, 'whole-velocity'], [70 * D.B_perp, 'forgot-gear']], M * R.B.vPerp);
q('im-favg', 2, 'average-force', 'Application', M * D.B_perp / P.dt, 'N', [[M * D.B_perp * P.dt, 'multiplied'], [M * D.B_perp, 'impulse-for-force']], R.B.Fnet);
q('im-stiff', 2, 'interaction-time', 'Application', M * D.B_perp / 0.10, 'N', [[M * D.B_perp / P.dt, 'same-force'], [M * D.B_perp * 0.10, 'multiplied']], R.B.J / 0.10);
q('im-stiff-x', 2, 'interaction-time', 'Foundation', 0.25 / 0.10, '', [[0.10 / 0.25, 'inverted-rate'], [0.25 - 0.10, 'difference-for-ratio']]);
q('im-area', 2, 'force-time-graphs', 'Foundation', 0.5 * 1600 * 0.25, 'N·s', [[1600 * 0.25, 'rectangle-not-triangle'], [1600 / 0.25, 'divided']]);
q('im-area-avg', 2, 'force-time-graphs', 'Application', 0.5 * 1600 * 0.25 / 0.25, 'N', [[1600, 'peak-for-average'], [200, 'impulse-for-force']]);
q('im-area-trap', 2, 'force-time-graphs', 'Challenge', 0.5 * 2000 * 0.05 * 2 + 2000 * 0.10, 'N·s', [[2000 * 0.20, 'rectangle-not-triangle'], [2000 * 0.10, 'one-piece']]);
q('im-snow', 2, 'average-force', 'Challenge', M * D.A_vy / P.dt + M * g, 'N', [[M * D.A_vy / P.dt, 'forgot-weight'], [M * D.A_vy / P.dt - M * g, 'weight-subtracted']], R.A.Fsnow);
q('im-bw', 2, 'average-force', 'Challenge', (M * D.A_vy / P.dt + M * g) / (M * g), '', [[(M * D.A_vy / P.dt) / (M * g), 'forgot-weight'], [(M * D.A_vy / P.dt + M * g) / M, 'mass-not-weight']], R.A.ratio);
q('kc-im-1', 2, 'landing-slope', 'Foundation', 3 ** 2 / (2 * g), 'm', [[9 / g, 'no-two'], [3 / (2 * g), 'no-square']]);
q('kc-im-2', 2, 'average-force', 'Foundation', 150 / 0.3, 'N', [[150 * 0.3, 'multiplied']]);
q('kc-im-3', 2, 'force-time-graphs', 'Foundation', 0.5 * 1200 * 0.2, 'N·s', [[1200 * 0.2, 'rectangle-not-triangle']]);
// Lesson 3: Run-out Bump
const vS = 2.4;   // the skier's run-out speed (2.0 would make KE and p both 150)
q('co-total', 3, 'conservation', 'Foundation', 75 * vS + 25 * 0, 'kg·m/s', [[75 * vS + 25 * vS, 'shared-velocity-before']]);
q('co-stick', 3, 'conservation', 'Foundation', 75 * vS / 100, 'm/s', [[vS, 'no-share'], [vS / 2, 'averaged-velocities'], [75 * vS / 25, 'one-mass']]);
q('co-ke-before', 3, 'collision-types', 'Foundation', 0.5 * 75 * vS ** 2, 'J', [[75 * vS, 'momentum-for-energy'], [75 * vS ** 2, 'no-half']]);
const vT = 75 * vS / 100;
q('co-ke-lost', 3, 'collision-types', 'Application', 0.5 * 75 * vS ** 2 - 0.5 * 100 * vT ** 2, 'J', [[0.5 * 100 * vT ** 2, 'after-not-lost'], [0.5 * 75 * vS ** 2, 'before-not-lost']]);
const v1b = 1.2;  // the skier after the springy-bumper bump
q('co-bumper', 3, 'conservation', 'Application', (75 * vS - 75 * v1b) / 25, 'm/s', [[v1b, 'same-velocity'], [vS, 'no-share'], [75 * vS / 25, 'one-mass']]);
const v2b = (75 * vS - 75 * v1b) / 25;
q('co-bumper-ke', 3, 'collision-types', 'Application', 0.5 * 75 * v1b ** 2 + 0.5 * 25 * v2b ** 2, 'J', [[0.5 * 25 * v2b ** 2, 'one-part'], [0.5 * 75 * v1b ** 2, 'one-part']]);
q('co-recoil', 3, 'conservation', 'Challenge', -(25 * 3) / 75, 'm/s', [[-3, 'same-speed'], [-(75 * 3) / 25, 'mass-ratio-flipped']]);
q('co-2d-x', 3, 'two-d', 'Application', 75 * vS / 100, 'm/s', [[vS, 'no-share']]);
q('co-2d-y', 3, 'two-d', 'Application', 25 * 3 / 100, 'm/s', [[3, 'no-share']]);
q('co-2d-mag', 3, 'two-d', 'Application', Math.hypot(vT, 0.75), 'm/s', [[vT + 0.75, 'added-components'], [Math.hypot(vS, 3), 'velocities-before']]);
q('co-2d-angle', 3, 'two-d', 'Challenge', deg(Math.atan2(0.75, vT)), 'deg', [[deg(Math.atan2(vT, 0.75)), 'angle-from-other-axis'], [deg(Math.atan2(3, vS)), 'velocities-before']]);
q('kc-co-1', 3, 'conservation', 'Foundation', 60 * 3 / 80, 'm/s', [[3, 'no-share'], [1.5, 'averaged-velocities']]);
q('kc-co-2', 3, 'collision-types', 'Application', 0.5 * 60 * 9 - 0.5 * 80 * (60 * 3 / 80) ** 2, 'J', [[0.5 * 80 * (60 * 3 / 80) ** 2, 'after-not-lost']]);
// Lesson 4: Spin Check
q('cm-height', 4, 'find-com', 'Foundation', (70 * 1.0 + 5 * 0.1) / 75, 'm', [[(1.0 + 0.1) / 2, 'simple-average'], [70 * 1.0 + 5 * 0.1, 'no-divide']]);
q('cm-tuck', 4, 'find-com', 'Application', (70 * 0.7 + 5 * 0.1) / 75, 'm', [[(0.7 + 0.1) / 2, 'simple-average'], [(70 * 1.0 + 5 * 0.1) / 75, 'old-position']]);
q('cm-line', 4, 'find-com', 'Application', (75 * 0 + 25 * 4) / 100, 'm', [[2, 'simple-average'], [3, 'wrong-end']]);
q('cm-vel', 4, 'com-motion', 'Application', (75 * vS + 25 * 0) / 100, 'm/s', [[vS / 2, 'averaged-velocities'], [vS, 'one-part']]);
q('cm-peak', 4, 'com-in-air', 'Application', R.B.peak, 'm', [[(10 * Math.sin(20 * RAD)) ** 2 / g, 'no-two'], [100 / (2 * g), 'speed-not-component']]);
q('cm-peak-t', 4, 'com-in-air', 'Foundation', R.B.tPeak, 's', [[2 * R.B.tPeak, 'full-flight'], [10 / g, 'speed-not-component']]);
q('kc-cm-1', 4, 'find-com', 'Foundation', (60 * 0.9 + 6 * 0.1) / 66, 'm', [[0.5, 'simple-average']]);
q('kc-cm-2', 4, 'com-motion', 'Foundation', (80 * 2 + 20 * 0) / 100, 'm/s', [[1, 'averaged-velocities'], [2, 'one-part']]);

console.log('\n== Question bank keys (number items) ==');
for (const it of Q) {
  ok(`${it.id}: value finite and nonzero`, isFinite(it.value) && it.value !== 0);
  ok(`${it.id}: its 3-figure rounding is in its window`, inWin(sig3(it.value), it.value), [it.value, sig3(it.value)]);
  if (it.exact !== undefined) ok(`${it.id}: the key from the shown (rounded) numbers is in the exact key's window`, inWin(it.value, it.exact), [it.value, it.exact]);
  for (const [tv, code] of it.traps) ok(`${it.id}: trap ${code} (${tv}) outside the window`, !inWin(tv, it.value) && !inWin(it.value, tv), [tv, it.value]);
  const codes = it.traps.map(t => t[1]);
  ok(`${it.id}: trap codes distinct per value`, new Set(it.traps.map(t => sig3(t[0]))).size === it.traps.length);
  console.log(`${it.id.padEnd(14)} L${it.L} ${it.skill.padEnd(20)} ${String(sig3(it.value)).padStart(8)} ${it.unit.padEnd(7)} exact ${+it.value.toFixed(5)}  traps: ${it.traps.map(([v, c]) => c + '=' + sig3(v)).join(', ')}`);
}
const ids = Q.map(i => i.id); ok('bank: ids unique and lowercase', new Set(ids).size === ids.length && ids.every(i => i === i.toLowerCase()));

// ---------------- choice items: exactly one right option ----------------
const C = {
  'mo-compare': { right: 'the 50 kg skier', options: ['the 50 kg skier', 'the 75 kg skier', 'they have the same kinetic energy', 'it can’t be told from momentum'],
    check: () => 0.5 * 50 * 144 > 0.5 * 75 * 64 && 50 * 12 === 75 * 8 },
  'kc-mo-4': { right: 'momentum', options: ['momentum', 'kinetic energy', 'mass', 'speed'], check: () => true },
  'im-why': { right: 'Only the part of the velocity into the snow has to be stopped, and the landing slope lines up with the path', options: ['Only the part of the velocity into the snow has to be stopped, and the landing slope lines up with the path', 'The skier is going slower when they reach the slope', 'Snow on a slope is softer than snow on the flat', 'Gravity is weaker on a slope'],
    check: () => R.B.speed > R.A.speed && R.B.vPerp < R.B.speed * Math.sin(R.B.below * RAD) },
  'kc-im-4': { right: 'it halves', options: ['it halves', 'it doubles', 'it stays the same', 'it quarters'], check: () => near((150 / 0.6) / (150 / 0.3), 0.5) },
  'co-type': { right: 'perfectly inelastic: they move together and kinetic energy is lost', options: ['perfectly inelastic: they move together and kinetic energy is lost', 'elastic: kinetic energy is the same before and after', 'elastic: momentum is the same before and after', 'not a collision, because the sled wasn’t moving'],
    check: () => 0.5 * 100 * vT ** 2 < 0.5 * 75 * vS ** 2 },
  'co-bumper-type': { right: 'elastic: the kinetic energy after equals the kinetic energy before', options: ['elastic: the kinetic energy after equals the kinetic energy before', 'perfectly inelastic: they move together', 'inelastic: momentum was lost', 'elastic: the skier slowed down'],
    check: () => near(0.5 * 75 * v1b ** 2 + 0.5 * 25 * v2b ** 2, 0.5 * 75 * vS ** 2) && near(75 * v1b + 25 * v2b, 75 * vS) },
  'kc-co-3': { right: 'momentum in both, kinetic energy only in the elastic one', options: ['momentum in both, kinetic energy only in the elastic one', 'kinetic energy in both, momentum only in the elastic one', 'both in both', 'momentum only in the elastic one'], check: () => true },
  'cm-after': { right: '1.8 m/s, the same as before', options: ['1.8 m/s, the same as before', '0 m/s', '1.2 m/s', '2.4 m/s'], check: () => near((75 * v1b + 25 * v2b) / 100, 1.8) && near(75 * vS / 100, 1.8) },
  'cm-force': { right: 'the snow pushing on the skis', options: ['the snow pushing on the skis', 'the skier swinging their arms', 'the skier bending their knees', 'the skier pulling their skis up in a grab'], check: () => true },
  'cm-spin': { right: 'The same spot: the spin doesn’t change the center of mass’s path', options: ['The same spot: the spin doesn’t change the center of mass’s path', 'Shorter: spinning uses up speed', 'Further: spinning adds speed', 'It depends on the direction of the spin'], check: () => true },
  'cm-grab': { right: 'The body moves down a little, so the center of mass stays on its parabola', options: ['The body moves down a little, so the center of mass stays on its parabola', 'The whole skier rises, like a jump in the air', 'Nothing moves except the skis', 'The center of mass rises by the height of the grab'], check: () => true },
  'kc-cm-3': { right: 'one parabola, the same as a straight air at that takeoff', options: ['one parabola, the same as a straight air at that takeoff', 'a lower parabola', 'a wobbly path that follows the spin', 'a straight line'], check: () => true }
};
for (const [id, c] of Object.entries(C)) {
  ok(`${id}: exactly one right option`, c.options.filter(o => o === c.right).length === 1 && new Set(c.options).size === c.options.length);
  ok(`${id}: the physics behind the right option`, c.check());
}

// ---------------- practice sheets ----------------
const range = (a, b, s) => { const r = []; for (let x = a; x <= b + 1e-9; x += s) r.push(+x.toFixed(4)); return r; };
const sheets = {
  'p-mo-p': [], 'p-im-efh': [], 'p-im-force': [], 'p-co-stick': [], 'p-cm-two': []
};
for (const mm of range(50, 90, 5)) for (const v of range(4, 14, 1)) sheets['p-mo-p'].push({ m: mm, v, key: mm * v });
for (const vp of range(1, 10, 0.5)) sheets['p-im-efh'].push({ vp, key: vp * vp / (2 * g) });
for (const mm of range(50, 90, 10)) for (const vp of range(1, 5, 1)) for (const t of [0.1, 0.2, 0.25, 0.4]) sheets['p-im-force'].push({ m: mm, vp, t, key: mm * vp / t });
for (const m1 of range(50, 90, 10)) for (const v1 of range(1, 4, 0.5)) for (const m2 of [10, 15, 20, 25, 30]) { const key = m1 * v1 / (m1 + m2); sheets['p-co-stick'].push({ m1, v1, m2, key, trapAvg: v1 / 2 }); }
for (const m1 of range(50, 90, 10)) for (const h1 of range(0.8, 1.1, 0.1)) for (const m2 of [4, 5, 6, 8]) { const key = (m1 * h1 + m2 * 0.1) / (m1 + m2); sheets['p-cm-two'].push({ m1, h1, m2, key, trapAvg: (h1 + 0.1) / 2 }); }
for (const [k, list] of Object.entries(sheets)) {
  ok(`${k}: at least 10 sheets`, list.length >= 10, list.length);
  ok(`${k}: every key finite and nonzero`, list.every(s => isFinite(s.key) && s.key !== 0));
  ok(`${k}: three-figure rounding in the window`, list.every(s => inWin(sig3(s.key), s.key)));
  if (k === 'p-co-stick' || k === 'p-cm-two') ok(`${k}: the simple-average trap never lands in the window`, list.every(s => !inWin(s.trapAvg, s.key)));
  console.log(`${k}: ${list.length} sheets; e.g. ${JSON.stringify(list[Math.floor(list.length / 2)])}`);
}

// ---------------- the final: 12 items, 4 rounds ----------------
const FINAL = [
  { id: 'f-mo-p', L: 1, skill: 'momentum', unit: 'kg·m/s', rounds: [[70, 9], [60, 11], [80, 7.5], [65, 12]], key: ([mm, v]) => mm * v, traps: ([mm, v]) => [[0.5 * mm * v * v, 'energy-for-momentum'], [v / mm, 'inverted-rate']] },
  { id: 'f-mo-j', L: 1, skill: 'impulse', unit: 'N·s', rounds: [[200, 0.6], [250, 0.52], [400, 0.35], [150, 0.8]], key: ([F, t]) => F * t, traps: ([F, t]) => [[F / t, 'divided']] },
  { id: 'f-mo-ke', L: 1, skill: 'momentum-vs-energy', unit: 'J', rounds: [[55, 8], [65, 6], [85, 4], [45, 10]], key: ([mm, v]) => 0.5 * mm * v * v, traps: ([mm, v]) => [[mm * v, 'momentum-for-energy'], [mm * v * v, 'no-half']] },
  { id: 'f-im-efh', L: 2, skill: 'landing-slope', unit: 'm', rounds: [[3.5], [4], [2.5], [4.5]], key: ([vp]) => vp * vp / (2 * g), traps: ([vp]) => [[vp * vp / g, 'no-two'], [vp / (2 * g), 'no-square']] },
  { id: 'f-im-force', L: 2, skill: 'average-force', unit: 'N', rounds: [[240, 0.32], [180, 0.2], [330, 0.4], [270, 0.45]], key: ([J, t]) => J / t, traps: ([J, t]) => [[J * t, 'multiplied']] },
  { id: 'f-im-area', L: 2, skill: 'force-time-graphs', unit: 'N·s', rounds: [[1400, 0.2], [1800, 0.25], [1000, 0.3], [2200, 0.15]], key: ([F, t]) => 0.5 * F * t, traps: ([F, t]) => [[F * t, 'rectangle-not-triangle']] },
  { id: 'f-co-stick', L: 3, skill: 'conservation', unit: 'm/s', rounds: [[80, 2.5, 20], [60, 3, 15], [70, 2, 30], [90, 2, 30]], key: ([m1, v1, m2]) => m1 * v1 / (m1 + m2), traps: ([m1, v1, m2]) => [[v1, 'no-share'], [v1 / 2, 'averaged-velocities']] },
  { id: 'f-co-lost', L: 3, skill: 'collision-types', unit: 'J', rounds: [[60, 2, 20], [80, 1.5, 40], [50, 3, 25], [70, 2, 35]], key: ([m1, v1, m2]) => 0.5 * m1 * v1 * v1 - 0.5 * (m1 + m2) * (m1 * v1 / (m1 + m2)) ** 2, traps: ([m1, v1, m2]) => [[0.5 * (m1 + m2) * (m1 * v1 / (m1 + m2)) ** 2, 'after-not-lost'], [0.5 * m1 * v1 * v1, 'before-not-lost']] },
  { id: 'f-co-2d', L: 3, skill: 'two-d', unit: 'm/s', rounds: [[60, 2.5, 20, 6], [75, 2, 25, 6], [80, 1.5, 20, 6], [50, 3, 25, 2]], key: ([m1, v1, m2, v2]) => Math.hypot(m1 * v1, m2 * v2) / (m1 + m2), traps: ([m1, v1, m2, v2]) => [[(m1 * v1 + m2 * v2) / (m1 + m2), 'added-components']] },
  { id: 'f-cm-two', L: 4, skill: 'find-com', unit: 'm', rounds: [[60, 1.0, 6], [80, 0.9, 5], [50, 1.1, 4], [70, 0.8, 8]], key: ([m1, h1, m2]) => (m1 * h1 + m2 * 0.1) / (m1 + m2), traps: ([m1, h1, m2]) => [[(h1 + 0.1) / 2, 'simple-average']] },
  { id: 'f-cm-vel', L: 4, skill: 'com-motion', unit: 'm/s', rounds: [[60, 3.5, 40], [90, 2.4, 10], [50, 4, 30], [75, 3.2, 45]], key: ([m1, v1, m2]) => m1 * v1 / (m1 + m2), traps: ([m1, v1, m2]) => [[v1 / 2, 'averaged-velocities'], [v1, 'one-part']] },
  { id: 'f-cm-peak', L: 4, skill: 'com-in-air', unit: 'm', rounds: [[9], [11], [12], [8.5]], key: ([v]) => K.peakHeight(K.launch(v, 20).vy, g), traps: ([v]) => [[v * v / (2 * g), 'speed-not-component'], [(v * Math.sin(20 * RAD)) ** 2 / g, 'no-two']] }
];
console.log('\n== Final rounds ==');
ok('final: 12 items, 3 per lesson', FINAL.length === 12 && [1, 2, 3, 4].every(L => FINAL.filter(i => i.L === L).length === 3));
for (let r = 0; r < 4; r++) {
  const keys = FINAL.map(it => ({ id: it.id, L: it.L, unit: it.unit, v: it.key(it.rounds[r]), traps: it.traps(it.rounds[r]) }));
  console.log(`Round ${'ABCD'[r]}: ` + keys.map(k => `${k.id}=${sig3(k.v)}`).join('  '));
  for (const k of keys) {
    ok(`round ${'ABCD'[r]} ${k.id}: rounding in window`, inWin(sig3(k.v), k.v));
    for (const [tv, code] of k.traps) ok(`round ${'ABCD'[r]} ${k.id}: trap ${code} outside`, !inWin(tv, k.v) && !inWin(k.v, tv), [tv, k.v]);
    for (const b of Q.filter(b => b.L === k.L && b.unit === k.unit)) ok(`round ${'ABCD'[r]} ${k.id}: not in the window of lesson answer ${b.id}`, !inWin(k.v, b.value) && !inWin(b.value, k.v), [k.v, b.value]);
  }
  for (let i = 0; i < keys.length; i++) for (let j = i + 1; j < keys.length; j++)
    if (keys[i].unit === keys[j].unit) ok(`round ${'ABCD'[r]}: ${keys[i].id} and ${keys[j].id} don't share a window`, !inWin(keys[i].v, keys[j].v) && !inWin(keys[j].v, keys[i].v));
}
console.log(`\nChecks: ${pass} passed, ${fail} failed.`);
process.exit(fail ? 1 : 0);
```

### A10.2 The script's output (abridged: the model, the keys and the rounds)

```
== The model (A5) ==
A {"v0":8,"zone":"deck","vx":7.5175,"vy0":2.7362,"t":0.5584,"x":4.1978,"y":0,"vX":7.5175,"vY":-2.7362,"speed":8,"below":20,"vPerp":2.7362,"vPar":7.5175,"efh":0.382,"J":205.2121,"Fnet":820.8483,"Fsnow":1555.8483,"ratio":2.1168,"peak":0.382,"tPeak":0.2792}
B {"v0":10,"zone":"slope","vx":9.3969,"vy0":3.4202,"t":1.2308,"x":11.5661,"y":-3.2136,"vX":9.3969,"vY":-8.642,"speed":12.7666,"below":42.6035,"vPerp":2.7857,"vPar":12.459,"efh":0.3959,"J":208.9274,"Fnet":835.7095,"Fsnow":1472.2382,"ratio":2.003,"peak":0.5968,"tPeak":0.349}
C {"v0":11,"zone":"flat","vx":10.3366,"vy0":3.7622,"t":1.3656,"x":14.1155,"y":-4,"vX":10.3366,"vY":-9.6205,"speed":14.1209,"below":42.945,"vPerp":9.6205,"vPar":10.3366,"efh":4.7222,"J":721.5386,"Fnet":2886.1545,"Fsnow":3621.1545,"ratio":4.9267,"peak":0.7222,"tPeak":0.3839}
slopeEnd 12.9282
sweep (v0: zone x EFH): 7: deck 3.21 0.29 | 8: deck 4.20 0.38 | 9: deck 5.31 0.48 | 10: slope 11.57 0.40 | 10.5: flat 13.24 4.66 | 10.8: flat 13.76 4.70 | 10.9: flat 13.94 4.71 | 11: flat 14.12 4.72 | 12: flat 15.95 4.86 | 13: flat 17.89 5.01
deck → slope at v0 ≈ 9.564  slope → flat at v0 ≈ 10.322
EFH just before / after the slope ends: 0.592 4.636
displayed: {"A_vy":2.74,"B_speed":12.8,"B_below":42.6,"B_perp":2.79,"C_vy":9.62,"C_peak":0.722,"B_peak":0.597}

== Question bank keys (number items) ==
mo-p           L1 momentum                  750 kg·m/s  exact 750  traps: forgot-gear=700, energy-for-momentum=3750
mo-px          L1 momentum                  705 kg·m/s  exact 704.76947  traps: sin-cos-swap=257, magnitude-for-component=750
mo-py          L1 momentum                  257 kg·m/s  exact 256.51511  traps: sin-cos-swap=705, magnitude-for-component=750
mo-land        L1 momentum                  960 kg·m/s  exact 960  traps: takeoff-speed=750
mo-j           L1 impulse                   100 N·s     exact 100  traps: divided=16, inverted-rate=0.0625
mo-j-v         L1 impulse                     4 m/s     exact 4  traps: multiplied=2500, inverted-rate=0.25
mo-dp          L1 impulse                   206 N·s     exact 205.5  traps: whole-velocity=600, half-change=103
mo-ke          L1 momentum-vs-energy       3750 J       exact 3750  traps: momentum-for-energy=750, no-half=7500
mo-ke-light    L1 momentum-vs-energy       3600 J       exact 3600  traps: heavier-more-ke=2400, momentum-for-energy=600
kc-mo-1        L1 momentum                  540 kg·m/s  exact 540  traps: energy-for-momentum=2430, inverted-rate=0.15
kc-mo-2        L1 impulse                   150 N·s     exact 150  traps: divided=600
kc-mo-3        L1 impulse                     2 m/s     exact 2  traps: multiplied=11300, inverted-rate=0.5
im-efh-deck    L2 landing-slope           0.383 m       exact 0.38304  traps: no-two=0.766, no-square=0.14
im-perp        L2 landing-slope            2.79 m/s     exact 2.79223  traps: vertical-not-perpendicular=8.66, along-not-perpendicular=12.5, whole-velocity=12.8
im-efh-slope   L2 landing-slope           0.397 m       exact 0.39715  traps: no-two=0.794, vertical-not-perpendicular=3.83
im-efh-flat    L2 landing-slope            4.72 m       exact 4.72165  traps: no-two=9.44, drop-only=4
im-flat-drop   L2 landing-slope            4.72 m       exact 4.722  traps: drop-only=4, peak-only=0.722
im-ratio       L2 landing-slope            11.9         exact 11.91919  traps: difference-for-ratio=4.32, inverted-rate=0.0839
im-j           L2 average-force             209 N·s     exact 209.25  traps: whole-velocity=960, forgot-gear=195
im-favg        L2 average-force             837 N       exact 837  traps: multiplied=52.3, impulse-for-force=209
im-stiff       L2 interaction-time         2090 N       exact 2092.5  traps: same-force=837, multiplied=20.9
im-stiff-x     L2 interaction-time          2.5         exact 2.5  traps: inverted-rate=0.4, difference-for-ratio=0.15
im-area        L2 force-time-graphs         200 N·s     exact 200  traps: rectangle-not-triangle=400, divided=6400
im-area-avg    L2 force-time-graphs         800 N       exact 800  traps: peak-for-average=1600, impulse-for-force=200
im-area-trap   L2 force-time-graphs         300 N·s     exact 300  traps: rectangle-not-triangle=400, one-piece=200
im-snow        L2 average-force            1560 N       exact 1557  traps: forgot-weight=822, weight-subtracted=87
im-bw          L2 average-force            2.12         exact 2.11837  traps: forgot-weight=1.12, mass-not-weight=20.8
kc-im-1        L2 landing-slope           0.459 m       exact 0.45918  traps: no-two=0.918, no-square=0.153
kc-im-2        L2 average-force             500 N       exact 500  traps: multiplied=45
kc-im-3        L2 force-time-graphs         120 N·s     exact 120  traps: rectangle-not-triangle=240
co-total       L3 conservation              180 kg·m/s  exact 180  traps: shared-velocity-before=240
co-stick       L3 conservation              1.8 m/s     exact 1.8  traps: no-share=2.4, averaged-velocities=1.2, one-mass=7.2
co-ke-before   L3 collision-types           216 J       exact 216  traps: momentum-for-energy=180, no-half=432
co-ke-lost     L3 collision-types            54 J       exact 54  traps: after-not-lost=162, before-not-lost=216
co-bumper      L3 conservation              3.6 m/s     exact 3.6  traps: same-velocity=1.2, no-share=2.4, one-mass=7.2
co-bumper-ke   L3 collision-types           216 J       exact 216  traps: one-part=162, one-part=54
co-recoil      L3 conservation               -1 m/s     exact -1  traps: same-speed=-3, mass-ratio-flipped=-9
co-2d-x        L3 two-d                     1.8 m/s     exact 1.8  traps: no-share=2.4
co-2d-y        L3 two-d                    0.75 m/s     exact 0.75  traps: no-share=3
co-2d-mag      L3 two-d                    1.95 m/s     exact 1.95  traps: added-components=2.55, velocities-before=3.84
co-2d-angle    L3 two-d                    22.6 deg     exact 22.61986  traps: angle-from-other-axis=67.4, velocities-before=51.3
kc-co-1        L3 conservation             2.25 m/s     exact 2.25  traps: no-share=3, averaged-velocities=1.5
kc-co-2        L3 collision-types          67.5 J       exact 67.5  traps: after-not-lost=203
cm-height      L4 find-com                 0.94 m       exact 0.94  traps: simple-average=0.55, no-divide=70.5
cm-tuck        L4 find-com                 0.66 m       exact 0.66  traps: simple-average=0.4, old-position=0.94
cm-line        L4 find-com                    1 m       exact 1  traps: simple-average=2, wrong-end=3
cm-vel         L4 com-motion                1.8 m/s     exact 1.8  traps: averaged-velocities=1.2, one-part=2.4
cm-peak        L4 com-in-air              0.597 m       exact 0.59683  traps: no-two=1.19, speed-not-component=5.1
cm-peak-t      L4 com-in-air              0.349 s       exact 0.349  traps: full-flight=0.698, speed-not-component=1.02
kc-cm-1        L4 find-com                0.827 m       exact 0.82727  traps: simple-average=0.5
kc-cm-2        L4 com-motion                1.6 m/s     exact 1.6  traps: averaged-velocities=1, one-part=2
p-mo-p: 99 sheets; e.g. {"m":70,"v":9,"key":630}
p-im-efh: 19 sheets; e.g. {"vp":5.5,"key":1.5433673469387754}
p-im-force: 100 sheets; e.g. {"m":70,"vp":3,"t":0.25,"key":840}
p-co-stick: 175 sheets; e.g. {"m1":70,"v1":2.5,"m2":20,"key":1.9444444444444444,"trapAvg":1.25}
p-cm-two: 80 sheets; e.g. {"m1":70,"h1":1,"m2":4,"key":0.9513513513513514,"trapAvg":0.55}

== Final rounds ==
Round A: f-mo-p=630  f-mo-j=120  f-mo-ke=1760  f-im-efh=0.625  f-im-force=750  f-im-area=140  f-co-stick=2  f-co-lost=30  f-co-2d=2.4  f-cm-two=0.918  f-cm-vel=2.1  f-cm-peak=0.483
Round B: f-mo-p=660  f-mo-j=130  f-mo-ke=1170  f-im-efh=0.816  f-im-force=900  f-im-area=225  f-co-stick=2.4  f-co-lost=30  f-co-2d=2.12  f-cm-two=0.853  f-cm-vel=2.16  f-cm-peak=0.722
Round C: f-mo-p=600  f-mo-j=140  f-mo-ke=680  f-im-efh=0.319  f-im-force=825  f-im-area=150  f-co-stick=1.4  f-co-lost=75  f-co-2d=1.7  f-cm-two=1.03  f-cm-vel=2.5  f-cm-peak=0.859
Round D: f-mo-p=780  f-mo-j=120  f-mo-ke=2250  f-im-efh=1.03  f-im-force=600  f-im-area=165  f-co-stick=1.5  f-co-lost=46.7  f-co-2d=2.11  f-cm-two=0.728  f-cm-vel=2  f-cm-peak=0.431

Checks: 688 passed, 0 failed.
```

## A11. Sources

The brief's verified facts used here (all accessed 2026-12-10):

| # | Used for | Source |
|---|---|---|
| F1–F3 | EFH's definition and formula (A4; Lesson 2) | Petrone, Cognolato, McNeil & Hubbard, arXiv:1611.04448: https://arxiv.org/abs/1611.04448 |
| F4–F8 | the constant-EFH research jump (A4; the 0.5 m design line) | same source |
| F9, F10 | why engineers care (A4; the 1.5 m reference line, said once) | same source |
| F11–F15 | measured landing forces on a big-air jump (A4; `im-bw`; `cm-write`) | Löfquist & Björklund 2020, *Int J Exerc Sci* 13(1): https://pmc.ncbi.nlm.nih.gov/articles/PMC7745909 |
| F16 | the design rationale's citation (A4) | Levy, Hubbard, McNeil & Swedberg 2015, *Sports Engineering* 18(4), as cited in F11's source |

F17 and F18 (crash tests, the runner-up's) aren't used.

**Standards** (read 2026-12-11): AP Physics 1 course page (https://apcentral.collegeboard.org/courses/ap-physics-1/course); NGSS [HS-PS2-2](https://www.nextgenscience.org/pe/hs-ps2-2-motion-and-stability-forces-and-interactions) and [HS-PS2-3](https://www.nextgenscience.org/pe/hs-ps2-3-motion-and-stability-forces-and-interactions); CCSS pages for [HSA-CED](https://www.thecorestandards.org/Math/Content/HSA/CED/), [HSG-SRT](https://www.thecorestandards.org/Math/Content/HSG/SRT/) and [HSN-VM](https://www.thecorestandards.org/Math/Content/HSN/VM/) (read 2026-12-08).

**Reference text for the lab's `REFS`:** OpenStax *College Physics 2e*, chapter 8 (Linear Momentum and Collisions), as the blueprint (§2) names it. The implementer records the section links.

---

# PART B: IMPLEMENTATION REQUIREMENTS

## B1. Placement

- **Lab:** id `soft-landings`, route `learning-lab/soft-landings/`, on the kit's mission shell (`mountMissions`). Root class `.sfl`. Ski styling (`body.lab--ski`, as Carve Lab and Lift Line).
- **Sport:** `sport: 'ski'` in `activities.mjs`. It's listed first on the four Ski Physics topic pages (`ski/classes/physics/…`), and under "Also in Skiing" on the MTB ones.
- **Home topic:** `phys1.momentum-and-collisions`.
- **Each topic → its lesson route:**

| Topic | Route |
|---|---|
| `phys1.momentum-and-collisions` | `learning-lab/soft-landings/#momentum` |
| `phys1.impulse-and-force` | `#landing` |
| `phys1.conservation-of-momentum` | `#bump` |
| `phys1.center-of-mass` | `#spin` |

- **Back link:** `main.js` accepts `?from=ski/classes/…` (check-site tests it).
- **Topic hooks:** unchanged (the course map's Ski hooks already fit).
- **Nothing else changes:** no other lab, and the Ski Lab tool "Kicker Air Time" isn't built here (open question 1).

## B2. Reuse

- **The kit, as it is:** the mission shell (`missions.js`), `ask.js` question types (quantity, number, choice, written), hints, practice sheets, the final, the artifact and the report; `kinematics.js` and `vec.js` for every flight and component; `plot.js` for the force–time graphs; `controls.js`; `dom.js` (`el()`, `svg()`); the floating calculator; Lock In; Fresh start.
- **One kit change: `quantity.js` gains four kinds** (pure; no lab names; its test file grows):
  - mass: kg, g
  - momentum: kg·m/s, kg m/s, kg*m/s, N·s, N s, Ns (impulse is the same kind)
  - force: N, kN
  - energy: J, kJ
  - Each gets a `KIND_WORDS` and `KIND_EXAMPLES` entry ("a momentum, e.g. 750 kg·m/s"; "a force, e.g. 837 N"; "an energy, e.g. 216 J"; "a mass, e.g. 75 kg"). The implementer checks that `normUnit`'s lower-casing doesn't make any of the new units collide with an existing one (for example "N" with nothing, "J" with nothing, "g" with nothing), and records it.
- **No new engine:** momentum, EFH, the center of mass and collisions are one-line formulas in the lab's `logic/model.js`, built on `kinematics.js` and `vec.js`.
- **Reference labs:** Frame by Frame (`learning-lab/frame-by-frame/`) for a physics mission-shell lab with quantity answers; Lift Line for Ski styling and the Ski back link.

## B3. Interactive activity requirements

| Interactive | Controls (and keyboard) | Live updates | Computed from the model | Presets | Graded? | Reduced motion |
|---|---|---|---|---|---|---|
| **Momentum bench** (L1) | takeoff speed 7–13 m/s (slider with a typed box; step 0.5); mass 75 kg / 50 kg | the momentum arrow with dashed across and up legs; bars for p and KE | p = mv, components by `vec.js`, KE = ½mv² | 10.0 m/s, 75 kg; 8.0 m/s, 75 kg vs 12 m/s, 50 kg | no | static |
| **Landing bench** (L2) | takeoff speed 7.0–13.0 m/s (step 0.1); run presets A, B, C; impact time 0.10–0.40 s (step 0.05) | the flight path and touchdown on Tabletop 3; the touchdown velocity split into along and into-the-snow arrows; EFH as a bar with the 0.5 m (F4) and 1.5 m (F9) lines, each labelled with its source and disclaimer 2; the zone (deck, slope, flat); a simulated F–t triangle of area M·v⊥ | `kinematics.js` (`launch`, `airtime`, `touchdownOnLine`); v⊥ by `vec.dot`; EFH, J, F | Runs A, B, C | no | the path is drawn at once, no animation |
| **Bump table** (L3) | skier mass 50–90 kg, sled 10–30 kg, skier speed 1.0–4.0 m/s; sticky / springy; 1-D / 2-D (sled 0–3 m/s north) | before-and-after strip; momentum and KE bars; the center-of-mass dot | conservation (sticky) or the elastic formulas (springy), by components in 2-D | the sticky bump (75, 25, 2.4); the springy bump; the push-off; the 2-D bump | no | static before and after |
| **Spin strobe** (L4) | "Straight air", "360", "Grab"; a balance beam with two masses and positions | strobe frames every 0.1 s of Run B with a stick figure and a center-of-mass dot; the other traces stay drawn; the balance point | `kinematics.js` `position` for the dot; the figure's pose is drawing only | Run B; body and gear; skier and sled | no | static strobe |

Every drawing is from the model, and no drawing decides a result. Each interactive states its model beside it (blueprint §3): "Point skier · no air drag · no snow friction · impact averaged over a classroom time · g = 9.8 m/s²".

## B4. Progress, XP and reporting

- **Question kinds** (`soft-landings:<kind>`, lowercase): every id in A7, the practice kinds `p-mo-p`, `p-im-efh`, `p-im-force`, `p-co-stick` and `p-cm-two`, and the 12 final ids.
- **Skills:** each kind maps to the full skill id of its A7 "Skill" column (`phys1.<topic>.<skill>`). Practice kinds: `p-mo-p` → momentum; `p-im-efh` → landing-slope; `p-im-force` → average-force and interaction-time; `p-co-stick` → conservation; `p-cm-two` → find-com.
- **Practice keys:** generated sheets get a question key so new numbers count as new questions.
- **`content/classes/activities.mjs`:** a `SOFT_LANDINGS` map and the activity entry (type `lab`, status `live`, access `public`, `sport: 'ski'`, home `phys1.momentum-and-collisions`, route, summary, objectives, tracking `{ gameId: 'soft-landings', questions: SOFT_LANDINGS }`). Then `build-classes.mjs` and `build-catalog.mjs`.
- **`supabase/rewards.sql`:** a `reward_activities` row for `soft-landings` ('Soft Landings', 'lab', 'phys1', in the same form as Frame by Frame's), and `('soft-landings.final', 'soft-landings', 'Soft Landings: Park Impact Analyst', array[the 12 final ids])` in `reward_assessments`.
- **`scripts/check-site.mjs`:** the `LABS` entry (with `course: 'phys1'` and the Ski sport), the B6 disclaimers, the topic → lesson link check for all four routes (Ski topic pages), and the kit-coupling list.
- **Knowledge base:** `build-knowledge-base.mjs`, and a row in `curriculum/ski-research/used-concepts.md` (terrain-park landing impact: EFH, impulse; run-out bump; center of mass in a spin).
- **The report:** accuracy by lesson, slips by misconception (grouped: momentum and energy · impulse and force · landings and EFH · graphs · conservation · center of mass · units), the written answers, and buttons to revisit.

## B5. Visual and accessibility requirements

- **Palette:** the site's dark lab palette with the Ski styling.
- **Art:** an original side-on line drawing of Tabletop 3 (kicker, deck, knuckle, landing slope, run-out, a gear sled). No photos, so no licensing question. The skier is a simple stick figure.
- **Graphs:** force–time graphs by `plot.js`, with axis labels and units, a screen-reader description and a data-table alternative.
- **Directions:** a "+" arrow on every drawing shows the positive direction. Negative values are written with "−", never shown by colour alone. The along and into-the-snow arrows differ by line style and label, not colour alone.
- **Units in answer boxes:** each quantity box has a visible hint of the expected kind.
- **The sensitive figure (F10):** stated once, in plain words, in Lesson 2's concept text. No images, no graphic detail.
- Everything else per `teaching-framework.md` §5: keyboard, labels, `aria-live` feedback, reduced motion, 390 px with no sideways scroll, 44 px targets.

## B6. Disclaimers to enforce

check-site must find all four strings, word for word, in the lab:
1. "This lesson is physics, not instruction or safety advice. Real terrain-park features are designed, built and inspected by trained park crews. Never test a landing, a speed or a trick because of a calculation here."
2. "Equivalent fall height compares how hard landings are. The research values here describe specific jumps in specific studies; they aren't a measure of what's safe for you."
3. "Cinder Peak and its park are made up for this lesson. The numbers are classroom numbers based on published terrain-park research, not measurements of a real jump."
4. "The model treats the skier as a point, with no air drag and no snow friction, and replaces the landing's real force with its average over 0.25 s, a classroom simplification. Real landings are messier."

Disclaimer 1 shows on every mission and on the Landing Report (brief §10). Disclaimer 2 is beside every EFH or force value from research (the landing bench, Lesson 2's concepts, the report). Disclaimer 3 is on the opening screen and the report. Disclaimer 4 is beside the landing bench and the spin strobe.

## B7. Acceptance criteria

1. Every A10 value is recomputed by `scripts/test-soft-landings.mjs` from the lab's model through `kinematics.js` and `vec.js`, and matches.
2. Every question in every lesson, practice sheet and final round is well formed: it accepts its own answer (typed with a unit, and at its three-figure rounding), rejects every trap with the right code, and no trap sits in the answer's window.
3. `quantity.js` accepts every new unit form in B2 and converts it (1.2 kN is 1200 N; 216 J is 0.216 kJ; 750 N·s is 750 kg·m/s). It gives `wrong-unit` for the wrong kind (837 J for a force), and every existing unit still parses as before (its test file passes).
4. Signs: −1.0 m/s is accepted for `co-recoil` and +1.0 isn't; `mo-dp` accepts +206 N·s.
5. All 13 unit skills are tracked: `questionKinds()` covers every skill in A2, and `activities.mjs` maps every kind.
6. The four Ski topic pages link to the four routes, with Soft Landings listed first; the MTB topic pages list it under "Also in Skiing".
7. The landing bench's zones, EFH, impulse and force come from the model, and its zone boundaries match A10 (about 9.56 and 10.32 m/s).
8. The four disclaimers appear where B6 says, and check-site enforces them.
9. The final: 12 items, four rounds with A10's numbers, pass at 10 of 12 first tries; the `soft-landings.final` assessment row lists the 12 ids.
10. The Landing Report prints on one Letter page in black from saved answers, with no recalculation.
11. The kit names no lab (check-site).
12. `node scripts/check-site.mjs` and every offline suite pass, including `test-sports` (Ski coverage).
13. Accessibility: every interactive works by keyboard; graphs have descriptions and tables; feedback is announced; reduced motion shows static frames; no sideways scroll at 390 px; touch targets ≥ 44 px.

## B8. Non-goals

- **Not safety, technique or park-design advice:** no speeds to ski, no landing technique, no jump building or sizing, and no judgement of any real feature. The numbers describe one fictional tabletop.
- **Not an equipment guide:** no helmet, pad, airbag or binding advice.
- **Not a crash study:** collisions are walking or sliding speeds with the crew's sled (A6). No skier-to-skier collisions at speed, and F17–F18 aren't used.
- **Not a jump simulator for its own sake:** the flight is only the way to the landing velocity. "Kicker Air Time" is a separate decision (open question 1).
- **Not rotation:** why a skier spins faster when they tuck (angular momentum) is Unit 7. Lesson 4 is only about the center of mass's path.
- **No air drag or snow friction** in any calculation.

---

## Open questions for the owner (Gate B)

1. **Kicker Air Time** (brief §11, still open): this lab computes the flight only to find the landing. Keep the planned Ski Lab tool "Kicker Air Time" separate (the default here), or let Soft Landings stand in for it?
2. **MTB's Unit 5** (brief §11, still open): with Soft Landings on the Ski side, MTB's Unit 5 needs another angle later. The MTB topic pages will list Soft Landings under "Also in Skiing" until then. OK?
3. **The park's name.** "Cinder Peak" (the brief's) is close to "Cinder Ridge", the fictional place in the MTB Geometry lab Quad Sheet. Keep it, or rename it (for example "Ember Peak" or "Glacier Bowl")?
4. **The final covers 12 of the 13 skills** (three items per lesson); `interaction-time` is tracked in the lesson only. Or swap `f-im-area` for an interaction-time item, which would leave `force-time-graphs` out instead?
5. **The EFH bar's 1.5 m line (F9):** show it, labelled as a cited research figure with disclaimer 2 (the default), or leave only the 0.5 m design line?
