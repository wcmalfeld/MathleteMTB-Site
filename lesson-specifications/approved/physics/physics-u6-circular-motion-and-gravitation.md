---
slug: physics-u6-circular-motion-and-gravitation
sport: mtb
stage: spec
status: approved
approved_by: owner
approved_on: 2026-12-12
approval_note: 'Approved in chat (Gate B): "approve the Speed by Design spec". Approved as written; the five open questions keep their drafted defaults: Berm Lab linked out (stays live and listed), μ = 0.6 as a labelled model value (0.3 wet), the kit change (quantity.js frequency and angular velocity kinds, new lesson-kit/circular.js), the final covers 15 of 16 skills, and the Unit 6 card becomes Speed by Design.'
addendum_1: 'Review fixes approved in chat 2026-12-12: "approve the fixes and accept the deviations" (reports/physics-u6-circular-motion-and-gravitation-review.md). The changed text is marked *(Addendum 1)* and listed at the end.'
previous: curriculum/mtb-research/physics-u6-circular-motion-and-gravitation.md
---

# Lesson specification: Speed by Design

**Mathlete MTB · Physics · Unit 6: Circular Motion and Gravitation**

> Built from the approved research brief (`previous` above). Gate A was approved 2026-12-12 ("approve Speed by Design").
>
> **Rules:**
> - Follow `curriculum/mathlete-philosophy.md`, `curriculum/teaching-framework.md`, the physics rules in `product-specs/physicsCourseBlueprint.md` §3, and the MTB limits in `curriculum/mtb-research/README.md`: no riding, setup, trail-building or training advice.
> - Every answer is computed and checked (§A10).
> - Real-world claims come only from the brief's verified facts, cited by ID (F1–F17). R1–R2 (the runner-up's pump-track guide) aren't used.
>
> **Part A is the educational content and Part B is the software requirements.** Educators review Part A; the implementer builds both.
>
> **Authoring decisions** (the owner can overrule any at Gate B):
> - **The lessons follow the course map's order:** Uniform Circular Motion → Flat Turns and Friction → Banked Turns and Berms → Crests and Compressions → Universal Gravitation. The story answers one question in that order: *published trail guidance says turns and dips manage riders' speed (F1, F10, F11). What speed does each feature actually allow, and why?*
> - **Berm Lab is linked, not rebuilt** (the brief's open question 2, its default). Lesson 3 has its own small bank cross-section on the mission shell, and an "Open Berm Lab" link for the full simulator, as Frame by Frame links to Jump Lab. Berm Lab isn't changed. The berm in the review (radius 3.4 m, 35°) is set up so a student can reproduce it there.
> - **The brief's classroom numbers are kept:** switchback radius 2.4 m (8 ft, F3), the wide turn 5.0 m (F4), the bike-park berm 3.4 m (a 22 ft diameter, F6), a 9% inslope (F6), grip μ = 0.6 (A2), 85 kg (A3), crest 6 m and dip 4 m (A5), wheel 2.326 m (F13), g = 9.8 / 3.73 / 1.62 m/s² (A1). Every one was recomputed (A10).
> - **Numbers this spec adds** (all labelled model values, none from the brief's facts): the review speed, 3.0 m/s through the switchback and 4.0 m/s over the crest and dip (inside the brief's 3–8 m/s, A6); the berm's model angle, 35° (inside the brief's 30–40°, A4); an "abrupt" crest of radius 2.0 m for the F9 comparison; and a wet-grip comparison at μ = 0.3.
> - **Units are SI, and every number answer carries its unit** (blueprint §3). **`quantity.js` needs two new kinds** (B2): *frequency* (Hz, rev/s, rpm) and *angular velocity* (rad/s). Ratios are plain numbers.
> - **Number answers are accepted within ±1%** (at least ±0.01), and the lesson asks for three significant figures. Every key's three-figure rounding lands inside its window (A10).
> - **The final has 15 items, three per lesson.** Pass: **12 of 15** on the first try (80%). It covers 15 of the 16 skills; `speed-and-radius` is tracked in Lesson 1.
> - **The guided items use different numbers from the worked examples, no final round repeats a worked example, and no bench prints a number a question asks for** (the Soft Landings and Two Bodies reviews).

---

# PART A: EDUCATIONAL CONTENT

## A1. Metadata

| Field | Value |
|---|---|
| Sport | Mathlete MTB (`mtb`) |
| Course | Physics (`phys1`) |
| Unit | 6: Circular Motion and Gravitation |
| Lessons | 1. The Turn as a Circle (`phys1.uniform-circular-motion`) · 2. Grip Limit (`phys1.flat-turns`) · 3. Inslope and Berm (`phys1.banked-turns`) · 4. Over the Reversal (`phys1.vertical-circles`) · 5. The Same Trail on Mars (`phys1.gravitation`) |
| Module name | **Speed by Design.** Lab id `speed-by-design`. Checked 2026-12-12: no lab, lesson or file in `content/`, `learning-lab/`, `scripts/` or `docs/` uses "speed-by-design", "Speed by Design", "Wren Hollow", "Corvid" or "Teo Varga" (only the brief does). |
| Student role | Physics analyst for the trail team at **Wren Hollow State Park** (fictional). **Teo Varga** (fictional; they/them), the team's trail planner, asks the questions. The proposed trail is **the Corvid Line** (fictional). |
| The data | Published turn radii, inslopes and grade reversals from California State Parks, the USDA Forest Service and IMBA Canada (F1–F12), a 29er's circumference (F13), and G and planet data from NIST and NASA (F14–F17). |
| Artifact | **Line Review:** a one-page review of the Corvid Line from the student's saved answers (A9). |
| Estimated time | About 35 minutes per lesson (5 lessons), 20 minutes for the final and 10 for the Line Review: about 3¼ hours |
| Levels | Foundation · Application · Challenge (stored as beginner, intermediate, advanced) |

## A2. Standards and learning objectives

**What was confirmed, and where** (read 2026-12-12):
- **AP Physics 1.** The course page on AP Central (https://apcentral.collegeboard.org/courses/ap-physics-1/course) lists "Unit 2: Force and Translational Dynamics". The page doesn't name circular motion or gravitation as topics, so the unit is cited as **AP Physics 1 Unit 2 (topic placement unverified)**.
- **NGSS:**
  - **HS-PS2-4:** "Use mathematical representations of Newton's Law of Gravitation and Coulomb's Law to describe and predict the gravitational and electrostatic forces between objects." Clarification: "Emphasis is on both quantitative and conceptual descriptions of gravitational and electric fields." Assessment boundary: "Assessment is limited to systems with two objects." Lesson 5 fits it: a planet and a rider.
  - **HS-PS2-1** ("Analyze data to support the claim that Newton's second law of motion describes the mathematical relationship among the net force on a macroscopic object, its mass, and its acceleration") is context only: its boundary limits assessment to one-dimensional motion, and a turn is two-dimensional.
- **Common Core mathematics** (read 2026-12-08 on thecorestandards.org):
  - **HSA-CED.A.4:** "Rearrange formulas to highlight a quantity of interest, using the same reasoning as in solving equations."
  - **HSG-SRT.C.8:** "Use trigonometric ratios and the Pythagorean Theorem to solve right triangles in applied problems."

| Lesson | Skill id | Objective (student-facing) | Standard |
|---|---|---|---|
| 1 | `phys1.uniform-circular-motion.period-frequency` | I can find the period and frequency of a turn or a wheel, and switch between them. | AP Physics 1 Unit 2 (unverified) |
| 1 | `phys1.uniform-circular-motion.angular-velocity` | I can use v = ωr to relate a rider's or a wheel's speed, angular velocity and radius. | AP Physics 1 Unit 2 (unverified); [HSA-CED.A.4](https://www.thecorestandards.org/Math/Content/HSA/CED/) |
| 1 | `phys1.uniform-circular-motion.centripetal-acceleration` | I can calculate a rider's centripetal acceleration in a turn with a = v²/r and say which way it points. | AP Physics 1 Unit 2 (unverified) |
| 1 | `phys1.uniform-circular-motion.speed-and-radius` | I can explain how doubling the speed or the radius changes what a turn demands. | AP Physics 1 Unit 2 (unverified) |
| 2 | `phys1.flat-turns.centripetal-force` | I can name what supplies the inward force on a flat turn and calculate how big it must be. | AP Physics 1 Unit 2 (unverified) |
| 2 | `phys1.flat-turns.max-speed` | I can find the fastest speed grip allows on a flat turn, v = √(μgr), and explain why mass cancels. | AP Physics 1 Unit 2 (unverified); [HSA-CED.A.4](https://www.thecorestandards.org/Math/Content/HSA/CED/) |
| 2 | `phys1.flat-turns.lean-angle` | I can find a rider's lean angle from tan θ = v²/(rg). | [HSG-SRT.C.8](https://www.thecorestandards.org/Math/Content/HSG/SRT/); AP Physics 1 Unit 2 (unverified) |
| 3 | `phys1.banked-turns.banking` | I can turn a published inslope into a bank angle, and find the bank angle that matches a speed. | [HSG-SRT.C.8](https://www.thecorestandards.org/Math/Content/HSG/SRT/); AP Physics 1 Unit 2 (unverified) |
| 3 | `phys1.banked-turns.design-speed` | I can find a bank's design speed, v = √(gr tan θ), where no friction is needed. | AP Physics 1 Unit 2 (unverified); [HSA-CED.A.4](https://www.thecorestandards.org/Math/Content/HSA/CED/) |
| 3 | `phys1.banked-turns.off-design` | I can say which way friction must act above and below the design speed, and find how much. | AP Physics 1 Unit 2 (unverified) |
| 4 | `phys1.vertical-circles.crest-normal` | I can find the normal force at the top of a crest, N = m(g − v²/r). | AP Physics 1 Unit 2 (unverified) |
| 4 | `phys1.vertical-circles.compression-normal` | I can find the normal force at the bottom of a dip, N = m(g + v²/r). | AP Physics 1 Unit 2 (unverified) |
| 4 | `phys1.vertical-circles.leave-ground` | I can find the speed at which a rider's wheels go light over a crest, v = √(gr). | AP Physics 1 Unit 2 (unverified); [HSA-CED.A.4](https://www.thecorestandards.org/Math/Content/HSA/CED/) |
| 5 | `phys1.gravitation.law-of-gravitation` | I can use F = Gm₁m₂/r² to find the pull between a planet and a rider. | [HS-PS2-4](https://www.nextgenscience.org/pe/hs-ps2-4-motion-and-stability-forces-and-interactions); AP Physics 1 Unit 2 (unverified) |
| 5 | `phys1.gravitation.surface-gravity` | I can find g on Earth, Mars and the Moon from g = GM/R², and use it in the trail's speed limits. | [HS-PS2-4](https://www.nextgenscience.org/pe/hs-ps2-4-motion-and-stability-forces-and-interactions) |
| 5 | `phys1.gravitation.inverse-square` | I can explain and calculate how the pull changes with distance from a planet's center. | [HS-PS2-4](https://www.nextgenscience.org/pe/hs-ps2-4-motion-and-stability-forces-and-interactions) |

All 16 skills of the unit appear.

## A3. Prerequisite knowledge

| Needed | Taught in | How Speed by Design helps a student who lacks it |
|---|---|---|
| Speed, distance and time; a circle's circumference 2πr | Physics Unit 1; Geometry Unit 7 (Wheel Bench) | Lesson 1's worked example writes out T = 2πr/v from "distance ÷ speed", with the circle drawn. |
| Newton's second law, ΣF = ma; weight = mg; the normal force | Physics Unit 3 (Newton's Laws of Motion) | Lessons 2 and 4 draw the free-body diagram first and write ΣF = ma toward the center. |
| Friction, f ≤ μN | Physics Unit 3 (Forces in Action) | Lesson 2 restates it beside the grip bench, with N = mg on flat ground. |
| Vectors and components with sine and cosine | Physics Unit 2 (`phys1.vectors`) | Lesson 3 splits the normal force and friction into "toward the center" and "up" parts on the cross-section. |
| Inverse tangent; percent grade | Geometry (right triangles); Algebra 1 Unit 3 (slope as rise ÷ run) | Lesson 3 draws a 9% grade as a 9-up, 100-across triangle before tan⁻¹. |
| Scientific notation | Algebra 1 (Project Evolve) | Lesson 5's worked example shows each power of ten step on the workbench. |

## A4. Real-world sport context

**The scenario.** Wren Hollow State Park (fictional) plans a new descending mountain-bike trail, the Corvid Line. Its trail planner, Teo Varga (fictional), has drawn it from published guidance: switchbacks, a wide climbing-style turn, a switchberm, a bike-park-style berm, and grade reversals and dips. Teo asks the student, the team's physics analyst: *"The handbooks say these turns and dips manage riders' speed. I want the physics: what speed does each one actually allow, and why?"* The Line Review is the answer.

**What's real (from the brief):**
- **Designing for speed:** California State Parks' handbook says "an important element in mountain bike trail design is reducing the speed of cyclists", and lists techniques including "Increasing trail sinuosity" and "Avoiding flat ground" (F1). Where riders brake hard into a curve, the skids leave "a berm on the outside edge" (F2).
- **Turn radii:** "The minimum radius of a switchback is 8 feet and a climbing turn is 6 feet" (F3). The Forest Service notebook describes climbing turns of "a wider radius turn of 4 to 6 meters (13 to 20 feet)" and switchbacks with "a smooth radius ranging from 1.5 to 3 meters (5 to 10 feet)" on a platform "no more than a 5-percent grade" (F4).
- **Inslope:** IMBA Canada's switchberm is "slightly bermed (insloped 6%-9%)" with a turning diameter of 14–18 ft, and turns for one-way bike traffic "with higher speeds" have "a diameter of 22 feet or more" (F6). The Forest Service says off-highway-vehicle trails "often use insloped, or banked turns so that riders can keep up enough speed for control" (F5; quoted as about off-highway vehicles). IMBA Canada: "Insloped turns, usually called berms by mountain bikers, help riders carry momentum through corners", "The faster a rider enters the corner, the taller, longer, and wider the berm should be", and "A series of two or three insloped turns … work well to slow riders smoothly" (F10). On a concave inside turn, "the hillside helps keep the rider on the trail by providing a berm" (F11).
- **Crests and dips:** a grade reversal reverses the trail's grade "for about 3 to 5 meters (10 to 15 feet), then 'rolled' back over to resume the descent" (F7). A rolling grade dip has "a long ramp about 4 1/2 meters (15 feet)" (F8). California asks for drain dips that "avoid abrupt grade changes" (F9; its reason is wear and erosion: the rider physics is this lab's own model). IMBA Canada says ups and downs "help manage rider speed" (F11) and suggests "short uphill sections of about 20 to 100 feet" on downhill trails (F12).
- **The wheel:** a 29er has a "622mm bead seat diameter", and a speed sensor's chart gives 2,326 mm around for a 29 × 2.3 tire (F13).
- **Gravity:** G = 6.674 30 × 10⁻¹¹ m³ kg⁻¹ s⁻² (NIST, 2022 CODATA, F14). Earth: 5.9722 × 10²⁴ kg, mean radius 6371.000 km, mean surface gravity 9.820 m/s² (F15). The Moon: 0.07346 × 10²⁴ kg, 1737.4 km, 1.62 m/s² (F16). Mars: 0.64169 × 10²⁴ kg, 3389.5 km, 3.73 m/s², 0.380 of Earth's gravity (F17).
- California State Parks, the USDA Forest Service and IMBA Canada are named only as the sources of their published guidance; NASA and NIST as data sources. None is a partner, and Wren Hollow isn't any of their parks.

**Modeling assumptions (from the brief, A1–A8):**
- **A1:** g = 9.8 m/s² on Earth; 3.73 on Mars and 1.62 on the Moon (the fact sheets' values).
- **A2:** tire grip as one friction coefficient, **μ = 0.6, a model value** (no published value for MTB tires on dirt was found). Students vary it; a wet-grip comparison uses 0.3.
- **A3:** rider and bike as one 85 kg point mass on a circle of the turn's radius.
- **A4:** an inslope as a bank angle, θ = tan⁻¹(grade): 9% is 5.14°. The bike-park berm's angle is a **model value, 35°**.
- **A5:** grade reversals and dips as circular arcs: a crest of radius 6.0 m and a dip of 4.0 m (model values fitted to F7 and F8's lengths), and an "abrupt" crest of 2.0 m for comparison.
- **A6:** steady speeds of 3–8 m/s chosen by the lab: 3.0 m/s through the switchback, 4.0 m/s over the crest and dip. Not measured or recommended.
- **A7:** the wheel rolls without slipping, 2.326 m per turn.
- **A8:** on Mars and the Moon, the same trail, grip and radii; only g changes. A thought experiment.

**Careers** (brief §8, O*NET):
- **Civil engineers:** "Compute load and grade requirements, water flow rates, or material stress factors to determine design specifications."
- **Landscape architects:** plan land areas for projects such as "parks and other recreational facilities".
- **Astronomers:** "Calculate orbits and determine sizes, shapes, brightness, and motions of different celestial bodies."
- Named once, on the completion screen and in the Line Review.

**Fictional elements:** Wren Hollow State Park, the Corvid Line and its features in order, Teo Varga, the analyst role, the grip value, the berm angle, the crest and dip radii, and every speed.

**Disclaimers** (the brief's §10, word for word; B6):
1. "This lab works out what physics says about turns and dips. It isn't advice on how fast to ride any corner. Real grip changes with dirt, weather and tires: never use a number here to pick a speed."
2. "The turn radii and inslopes are published guidance quoted for their physics. This isn't a guide to designing or building a trail."
3. "The grip value, berm angle, crest and dip radii and speeds are model values, not measurements."
4. "The park, its trail and its team are fictional; the guidance and planet data are real and credited."
5. "The Mars and Moon comparisons change only gravity. They're a thought experiment."

## A5. The central model

**The rider** (A3): rider and bike, **85 kg**, one point mass; weight 85 × 9.8 = **833 N**. Grip **μ = 0.6** (A2).

**The Corvid Line's features** (fictional order; radii from the facts where marked):

| Feature | Radius | Ground | From |
|---|---|---|---|
| Switchback 1 | **2.4 m** | flat (≤ 5% platform, treated as level) | F3 (8 ft = 2.44 m), F4 |
| The wide turn | **5.0 m** | flat | F4 (4–6 m) |
| The switchberm | **2.4 m** | **9% inslope = 5.14°** | F6, A4 |
| The berm | **3.4 m** | **35°** (model) | F6 (22 ft diameter = 3.35 m radius), A4 |
| The crest (a grade reversal rolling over) | **6.0 m** | vertical arc | F7, A5 |
| The dip (a rolling grade dip) | **4.0 m** | vertical arc | F8, A5 |
| The "abrupt" crest | **2.0 m** | vertical arc | F9, A5 |

**The formulas** (one rider on a circle of radius r at a steady speed v):

| Quantity | Formula |
|---|---|
| Centripetal acceleration (toward the center) | a = v²/r |
| Period, frequency, angular velocity | T = 2πr/v · f = 1/T · ω = v/r = 2πf |
| Flat turn: inward force (all from friction); grip limit | F = mv²/r ≤ μmg → v_max = √(μgr) |
| Lean angle (from vertical) | tan θ = v²/(rg) |
| Bank angle from a grade | θ = tan⁻¹(grade) |
| Design speed (no friction needed) | v_d = √(gr tan θ) |
| Friction on a bank (positive = down the slope, toward the inside) | f = m(a cos θ − g sin θ); N = m(g cos θ + a sin θ) |
| Grip limit on a bank | v_max = √(rg (tan θ + μ)/(1 − μ tan θ)) |
| Crest (top) and dip (bottom) | N = m(g − v²/r) · N = m(g + v²/r) |
| Wheels go light on a crest | N = 0 at v = √(gr) |
| Gravitation | F = GMm/R² · g = GM/R² · F ∝ 1/d² |

**The review's numbers** (A10 recomputes each):

| Feature | Result |
|---|---|
| Switchback 1 at 3.0 m/s | a = **3.75 m/s²** (0.383 g); T = **5.03 s**, f = **0.199 Hz**, ω = **1.25 rad/s**; inward force **319 N**, needs μ ≥ 0.383 |
| The wheel at 4.0 m/s | **1.72 rev/s**, ω = **10.8 rad/s**, wheel radius 0.370 m |
| Flat-turn grip limits (μ = 0.6) | switchback (2.4 m) **3.76 m/s**; berm radius on flat (3.4 m) 4.47 m/s; wide turn (5.0 m) **5.42 m/s**. Wet (μ = 0.3) switchback **2.66 m/s** |
| Lean | at 3.0 m/s in the switchback **20.9°**; at the grip limit, tan θ = μ: **31.0°** |
| The switchberm (9%) | bank **5.14°**; design speed **1.45 m/s**: below any riding speed, so friction still does most of the work |
| The berm (3.4 m, 35°) | design speed **4.83 m/s**; N at the design speed **1017 N**; at 6.0 m/s friction **259 N down the slope** (needs μ ≥ 0.216); at 3.0 m/s friction **294 N up the slope**; grip limit **8.64 m/s**, about twice the flat turn's 4.47 |
| The crest (6.0 m) at 4.0 m/s | N = **606 N**, **0.728 × weight**; wheels go light at **7.67 m/s** |
| The dip (4.0 m) at 4.0 m/s | N = **1173 N**, **1.41 × weight** |
| The abrupt crest (2.0 m) | wheels go light at **4.43 m/s**; at 4.0 m/s N = **153 N** |
| g from G, M, R | Earth **9.82**, Mars **3.73**, the Moon **1.62 m/s²** (each within 0.3% of NASA's value) |
| On Mars | every speed limit × √(3.73/9.8) = **0.617**: the switchback's 3.76 → **2.32 m/s**; the crest's 7.67 → **4.73 m/s**; the rider weighs **317 N** |

**What's physically meaningful:** radii, speeds, periods, frequencies and forces are positive. The friction on a bank carries a direction, stated in words (up or down the slope) rather than a sign. A crest's N can't be negative: past √(gr) the wheels leave the ground and the model stops.

**What the model leaves out** (said beside the benches): the rider's line and body position, speed changing within a turn, the berm's curved face, tire deformation, real grip's dependence on dirt and weather, the trail's slope along the turn, air drag, and Mars's soil and air.

## A6. Lessons: progressive teaching sequence

Every lesson ends with a written reflection, saved for the tutor and printed on the Line Review.

### Lesson 1: The Turn as a Circle (`phys1.uniform-circular-motion`)

1. **Hook:** "Teo spreads the plan on the table. 'Switchback 1 has an 8 ft radius, the minimum the handbook allows. A rider rolls through it at a steady 3 m/s. Steady speed, so no acceleration, right?' The student's first job: show it isn't."
2. **Objectives:** `period-frequency`, `angular-velocity`, `centripetal-acceleration`, `speed-and-radius`.
3. **Concepts and explanations:**
   - **Turning is accelerating.**
     - *Simple:* velocity has a direction. In a turn the direction keeps changing, so the rider accelerates even at a steady speed. The acceleration points to the center of the turn: a = v²/r.
     - *Advanced:* in a short time Δt the velocity turns through an angle vΔt/r, so its change is v × (vΔt/r), toward the center: a = v²/r. Dividing by g (a ÷ 9.8) gives it in "g".
     - *Common errors:* leaving v unsquared (`no-square`); multiplying by r (`multiplied`); pointing it forward or outward (the choice items).
   - **Period, frequency, angular velocity.**
     - *Simple:* a full circle is 2πr long, so one lap takes T = 2πr/v. Frequency f = 1/T counts laps (or wheel turns) per second, in Hz. Angular velocity ω = v/r is the angle turned per second, in rad/s.
     - *Advanced:* ω = 2πf = 2π/T, so v = ωr. A wheel rolling without slipping turns once per circumference: f = v/C.
     - *Common errors:* the half circle for the period (`half-circle`); r for 2πr (`radius-for-circumference`); T and f swapped (`frequency-for-period`, `period-for-frequency`); rev/s given for rad/s (`rev-for-rad`) and back (`rad-for-rev`); the diameter for the radius (`diameter-for-radius`).
   - **Speed and radius.**
     - *Simple:* a = v²/r: double the speed and the acceleration is four times as big; double the radius and it halves.
     - *Advanced:* the speed is squared, so it matters more than the radius. This is why a tight turn at speed is so demanding.
     - *Common errors:* "double the speed, double the acceleration" (`linear-not-square`).
4. **Predict first:** "A rider takes switchback 1 at 3 m/s, then at 6 m/s. How does the acceleration change?" (Twice as big / Four times as big / The same.) It's revealed on the turn bench.
5. **Worked example: a different turn.**
   - **Given:** a turn of radius 4.0 m at 2.5 m/s.
   - **Acceleration:** a = 2.5² ÷ 4.0 = 1.5625 ≈ 1.56 m/s², toward the center.
   - **Period:** one full circle would take 2π × 4.0 ÷ 2.5 ≈ 10.05 s; the frequency is 1 ÷ 10.05 ≈ 0.0995 Hz.
   - **Angular velocity:** ω = 2.5 ÷ 4.0 = 0.625 rad/s.
   - **In context:** the rider never rides the full circle, but the period says how fast the direction is changing.
6. **Interactive activity: the turn bench.**
   - Top view of a turn. Sliders: speed (2–8 m/s) and radius (1.5–8 m), with presets for switchback 1 and the wide turn.
   - A dot rides the arc; its velocity arrow (along the path) and acceleration arrow (to the center) are drawn to scale, unlabelled. A spinning 29er wheel beside it turns at the matching rate.
   - **Discovery:** the acceleration arrow grows four times when the speed doubles, and shrinks as the radius grows.
7. **Guided practice:** `uc-dir`, `uc-acc`, `uc-period`, `uc-freq`, `uc-omega`, `uc-half`, `uc-wide`, `uc-x2v`, `uc-biggest`, `uc-g`, `uc-wheel-f`, `uc-wheel-w`, `uc-wheel-r`, `uc-write` (A7).
8. **Knowledge check:** `kc-uc-1`, `kc-uc-2`, `kc-uc-3`, `kc-uc-4`.
9. **Independent practice:** **"Turn table"** (`p-uc-acc`): a speed of 2.0–6.0 m/s (steps of 0.5) through a radius of 2.0–8.0 m (steps of 0.5): the centripetal acceleration. 117 sheets.
10. **Completion:** badge **Circle Reader**.

### Lesson 2: Grip Limit (`phys1.flat-turns`)

1. **Hook:** "Teo points at the handbook: riders who come into a curve too fast 'apply their brakes hard', skid, and build 'a berm on the outside edge' (F2). 'On a flat turn, what's holding a rider on the circle at all? And how fast is too fast?'"
2. **Objectives:** `centripetal-force`, `max-speed`, `lean-angle`.
3. **Concepts and explanations:**
   - **What supplies the inward force.**
     - *Simple:* to move on a circle, something must push the rider toward the center with F = mv²/r. On a flat turn, the only sideways push is friction from the ground on the tires. There's no "centrifugal force" pushing out.
     - *Advanced:* free-body diagram: weight down, the ground's normal force up (N = mg on the flat), friction toward the center. ΣF toward the center = ma.
     - *Common errors:* giving the acceleration for the force (`acc-for-force`); the weight for the force (`weight-for-force`); naming a centrifugal force (choice items).
   - **The grip limit.**
     - *Simple:* friction can be at most μN = μmg. Set mv²/r = μmg and the mass cancels: v_max = √(μgr).
     - *Advanced:* the limit grows with √r, not r: double the radius and the limit grows √2 ≈ 1.41 times. Halve the grip and it falls to 0.71 times. This is the physics under F1's "increasing trail sinuosity": tighter curves mean lower speeds.
     - *Common errors:* forgetting the square root (`no-root`); leaving out g (`forgot-g`) or μ (`forgot-mu`); μmg's g missing (`forgot-g`); weight for friction (`weight-for-friction`); dividing by μ (`divided-by-mu`); "twice the radius, twice the speed" (`linear-not-root`); "heavier riders can go faster" (choice item).
   - **The lean angle.**
     - *Simple:* a rider leans so the ground's push (normal plus friction) points through their center of mass. tan θ = v²/(rg), measured from vertical.
     - *Advanced:* at the grip limit tan θ = μ, so μ = 0.6 allows a lean of up to tan⁻¹ 0.6 = 31.0°.
     - *Common errors:* the angle from the ground (`angle-from-other-axis`); forgetting tan⁻¹ (`no-inverse`); v for v² (`no-square`).
4. **Predict first:** "The wide turn's radius is about twice switchback 1's. Its grip limit is…" (About twice as fast / About 1.4 times as fast / The same.) It's revealed on the grip bench.
5. **Worked example: a different turn.**
   - **Given:** a flat turn of radius 3.0 m with a grip of μ = 0.5.
   - **The limit:** v_max = √(0.5 × 9.8 × 3.0) = √14.7 ≈ 3.83 m/s.
   - **A lean:** at 3.0 m/s, tan θ = 3.0² ÷ (3.0 × 9.8) = 0.306, so θ ≈ 17.0° from vertical.
   - **In context:** 3.0 m/s is under the limit, so friction can supply the turn.
6. **Interactive activity: the grip bench.**
   - Top view of a flat turn with a rider figure seen from behind beside it. Presets: switchback 1, the wide turn, the berm's radius on flat ground. Sliders: speed (2–8 m/s), grip μ (0.2–0.8, labelled "model value").
   - Two bars: "friction needed" and "friction available", unnumbered. When needed passes available, the path straightens off the turn (a drawn line, no crash animation) and the bar turns hatched. The rider figure leans to the matching angle.
   - **Discovery:** the speed where the bars meet rises with the radius, but slower than the radius does; changing the rider's mass changes both bars equally.
7. **Guided practice:** `ft-source`, `ft-force`, `ft-fmax`, `ft-ok`, `ft-vmax`, `ft-vmax-wide`, `ft-ratio`, `ft-mass`, `ft-lean`, `ft-lean-max`, `ft-wet`, `ft-design`, `ft-write` (A7).
8. **Knowledge check:** `kc-ft-1`, `kc-ft-2`, `kc-ft-3`, `kc-ft-4`.
9. **Independent practice:** **"Grip table"** (`p-ft-vmax`): a grip of 0.30–0.80 (steps of 0.05) on a radius of 2.0–8.0 m (steps of 0.5): the flat-turn grip limit. 143 sheets.
10. **Completion:** badge **Grip Limiter**.

### Lesson 3: Inslope and Berm (`phys1.banked-turns`)

1. **Hook:** "IMBA Canada says insloped turns 'help riders carry momentum through corners' (F10). Teo's plan has two: a switchberm insloped 9%, and a bike-park berm with a 22 ft diameter. 'How much does tilting the ground actually help?'"
2. **Objectives:** `banking`, `design-speed`, `off-design`.
3. **Concepts and explanations:**
   - **Inslope as a bank angle.**
     - *Simple:* a 9% inslope rises 9 for every 100 across: θ = tan⁻¹(0.09) = 5.14°. A gentle inslope is only a few degrees.
     - *Advanced:* the matched bank angle for a speed is tan θ = v²/(rg): the same formula as the lean angle. A bank lets the ground's push lean the way a rider does.
     - *Common errors:* the percent as degrees (`percent-for-degrees`); the angle from vertical (`angle-from-other-axis`); radians for degrees (`radians-for-degrees`); forgetting tan⁻¹ (`no-inverse`).
   - **The design speed.**
     - *Simple:* on a bank, the normal force tilts, and part of it points to the center. At one speed, that part is exactly enough: v_d = √(gr tan θ). There, no friction is needed.
     - *Advanced:* the switchberm's design speed is only 1.45 m/s, so on it friction still does most of the work. The 35° berm's is 4.83 m/s. With friction too, the berm's grip limit is 8.64 m/s, about twice a flat turn of the same radius.
     - *Common errors:* forgetting the root (`no-root`); sin for tan (`sine-for-tangent`); giving the flat-turn limit (`flat-limit-for-design`); giving the design speed as the top speed (`design-for-max`).
   - **Off the design speed.**
     - *Simple:* faster than v_d, friction must act **down the slope** (toward the inside). Slower, it acts **up the slope**, or the rider slides down the bank.
     - *Advanced:* along the slope, f = m(a cos θ − g sin θ); across it, N = m(g cos θ + a sin θ). The grip needed is f ÷ N.
     - *Common errors:* the whole mv²/r as the friction (`centripetal-for-friction`); the normal force as the friction (`normal-for-friction`); the weight for N (`weight-for-normal`); cos for 1/cos (`cos-for-sec`); the available grip for the needed (`available-for-needed`); only the weight's slope part (`gravity-part-for-friction`).
4. **Predict first:** "The switchberm is insloped 9%. Its design speed, where no friction is needed, is…" (Below 2 m/s / About 4 m/s / Above 6 m/s.) It's revealed on the bank cross-section.
5. **Worked example: a different berm.**
   - **Given:** a berm of radius 4.0 m banked at 30°.
   - **Design speed:** v_d = √(9.8 × 4.0 × tan 30°) = √22.6 ≈ 4.76 m/s.
   - **Above it:** at 6 m/s the needed inward force is more than the tilted normal force gives, so friction acts down the slope.
   - **In context:** a bigger, steeper berm has a higher design speed: IMBA Canada's "the faster a rider enters the corner, the taller, longer, and wider the berm should be" (F10).
6. **Interactive activity: the bank cross-section.**
   - A cross-section of the turn's tread, with a bank-angle slider (0–45°), a radius preset (switchberm 2.4 m, berm 3.4 m) and a speed slider (1–9 m/s).
   - Weight, normal force and friction arrows, to scale and unlabelled by value; friction flips between "up the slope" and "down the slope" with a text label; it vanishes at the design speed. A "grip needed" bar against the 0.6 line.
   - **"Open Berm Lab"** links to `learning-lab/berm-lab/` in a new tab for the full simulator (B3), with the review's berm settings written beside the link.
   - **Discovery:** at one speed the friction arrow disappears; above it, it points into the turn.
7. **Guided practice:** `bk-angle`, `bk-design-sb`, `bk-sb-dir`, `bk-design`, `bk-match`, `bk-normal`, `bk-why`, `bk-fast-f`, `bk-fast-mu`, `bk-slow-dir`, `bk-slow-f`, `bk-vmax`, `bk-write` (A7).
8. **Knowledge check:** `kc-bk-1`, `kc-bk-2`, `kc-bk-3`, `kc-bk-4`.
9. **Independent practice:** **"Bank table"** (`p-bk-design`): a radius of 3.0–6.0 m (steps of 0.5) banked at 15–45° (steps of 5): the design speed. 49 sheets.
10. **Completion:** badge **Berm Checker**.

### Lesson 4: Over the Reversal (`phys1.vertical-circles`)

1. **Hook:** "The Corvid Line rolls over grade reversals and through rolling dips (F7, F8). 'Riders say they go light over the top and get squashed in the dips. Is that real? And the handbook says avoid abrupt grade changes (F9). What does abrupt do to a rider?'"
2. **Objectives:** `crest-normal`, `compression-normal`, `leave-ground`.
3. **Concepts and explanations:**
   - **The crest.**
     - *Simple:* over a crest, the center of the circle is below the rider. Net force down = mv²/r, so mg − N = mv²/r and N = m(g − v²/r): less than the weight. The rider feels lighter.
     - *Advanced:* "× weight" is N ÷ mg = 1 − v²/(gr). Part of gravity is used to bend the path down, so the ground needs to push less.
     - *Common errors:* ignoring the curve (`no-curve`); adding at a crest (`crest-adds`); giving mv²/r as N (`centripetal-for-normal`); mass for weight (`mass-for-weight`).
   - **The dip.**
     - *Simple:* at the bottom of a dip, the center is above. N − mg = mv²/r, so N = m(g + v²/r): more than the weight.
     - *Advanced:* the tighter the dip or the faster the rider, the bigger the squash.
     - *Common errors:* subtracting at a dip (`dip-subtracts`); `no-curve`; `centripetal-for-normal`.
   - **Going light.**
     - *Simple:* N can't go below 0. It reaches 0 when v²/r = g: v = √(gr). Faster than that, the wheels leave the ground.
     - *Advanced:* a tighter crest lets a rider go light at a lower speed: √r. A 2 m "abrupt" crest does it at 4.43 m/s; the 6 m crest at 7.67 m/s. The physics behind avoiding abrupt grade changes (F9), added by this lab.
     - *Common errors:* forgetting the root (`no-root`); √(g/r) (`inverted-rate`); half of gr (`half-gr`); thinking every crest has the same limit (`same-limit`); doubling r for a dip (`double-r`).
4. **Predict first:** "At the same 4 m/s, over a 6 m crest and over a 2 m crest. Where is the rider lighter?" (The 2 m crest / The 6 m crest / The same.) It's revealed on the profile bench.
5. **Worked example: a different rider.**
   - **Given:** a 70 kg rider and bike over a crest of radius 8.0 m at 5.0 m/s.
   - **Normal force:** N = 70 × (9.8 − 5.0² ÷ 8.0) = 70 × 6.675 ≈ 467 N, against a weight of 686 N.
   - **Going light:** v = √(9.8 × 8.0) ≈ 8.85 m/s.
   - **In context:** at 5 m/s the wheels still press down with about two thirds of the weight.
6. **Interactive activity: the profile bench.**
   - A side profile of a reversal: a crest and a dip, with radius sliders (1.5–10 m each) and a speed slider (1–9 m/s); presets for the Corvid Line's crest, dip and the abrupt crest.
   - A dot rolls the profile; at the top and bottom, the weight and normal-force arrows are drawn to scale, and an unnumbered "× weight" bar shows heavier or lighter. When N would go below 0, a "wheels light" marker shows and the dot leaves the profile on a dashed path (drawn only, not an answer).
   - **Discovery:** the tighter crest goes light at a lower speed.
7. **Guided practice:** `cr-weight`, `cr-crest`, `cr-crest-x`, `cr-why`, `cr-dip`, `cr-dip-x`, `cr-leave`, `cr-abrupt`, `cr-abrupt-n`, `cr-dip-2`, `cr-write` (A7).
8. **Knowledge check:** `kc-cr-1`, `kc-cr-2`, `kc-cr-3`, `kc-cr-4`.
9. **Independent practice:** **"Crest table"** (`p-cr-crest`): a rider and bike of 70–95 kg (steps of 5) over a crest of 4–10 m (steps of 1) at 2.0–5.0 m/s (steps of 0.5), keeping only cases where v² < 0.8gr (wheels well down): the normal force. 294 sheets.
10. **Completion:** badge **Crest Gauge**.

### Lesson 5: The Same Trail on Mars (`phys1.gravitation`)

1. **Hook:** "Every speed limit in the review has g in it. Teo grins: 'So where does g come from? And what if we built the Corvid Line on Mars?'"
2. **Objectives:** `law-of-gravitation`, `surface-gravity`, `inverse-square`.
3. **Concepts and explanations:**
   - **The law of gravitation.**
     - *Simple:* every two masses pull on each other: F = Gm₁m₂/d², with G = 6.674 30 × 10⁻¹¹ m³ kg⁻¹ s⁻² (F14) and d the distance between their centers.
     - *Advanced:* for a rider on a planet, d is the planet's radius. F = GMm/R² is the rider's weight.
     - *Common errors:* forgetting to square d (`not-squared`); leaving out the rider's mass (`forgot-mass`); mass for weight (`mass-for-weight`).
   - **Surface gravity.**
     - *Simple:* the weight is mg, so g = GM/R². From NASA's masses and radii: Earth 9.82, Mars 3.73, the Moon 1.62 m/s² (F15–F17).
     - *Advanced:* the course's 9.8 m/s² is within 0.3% of NASA's 9.820. On Mars, every speed limit has √g in it, so it's √(3.73/9.8) = 0.617 of Earth's, not 0.38.
     - *Common errors:* using Earth's g everywhere (`same-g`); taking g's ratio for the speed's (`linear-not-root`).
   - **The inverse square.**
     - *Simple:* double the distance from a planet's center and the pull is a quarter; triple it, a ninth.
     - *Advanced:* F₂/F₁ = (d₁/d₂)². A rider 2 R from Earth's center would weigh a quarter of their weight.
     - *Common errors:* halving for twice the distance (`inverse-not-square`); quadrupling (`inverse-square-flipped`).
4. **Predict first:** "On Mars, gravity is 0.38 of Earth's. Switchback 1's grip limit on Mars is…" (0.38 of Earth's / About 0.62 of Earth's / The same.) It's revealed by the planet switch.
5. **Worked example: the Moon.**
   - **Given:** the Moon's mass 7.346 × 10²² kg and radius 1.7374 × 10⁶ m (F16).
   - **g:** 6.6743 × 10⁻¹¹ × 7.346 × 10²² ÷ (1.7374 × 10⁶)² ≈ 1.62 m/s², matching NASA's 1.62.
   - **Weight:** an 85 kg rider and bike there weigh 85 × 1.62 ≈ 138 N.
   - **In context:** the same 85 kg, one sixth of the weight.
6. **Interactive activity: the planet switch.**
   - Earth / Mars / Moon buttons re-run every bench's grip bars and crest profile with that planet's g; a "distance from the center" slider (1–5 R) shrinks the weight arrow by 1/d², with a 1/d² curve drawn beside it (unnumbered).
   - **Discovery:** on Mars the grip bars meet at a lower speed, and the crest goes light sooner; doubling the distance quarters the arrow.
7. **Guided practice:** `gv-earth`, `gv-mars`, `gv-moon`, `gv-force`, `gv-same-mass`, `gv-weight-mars`, `gv-inv-2`, `gv-inv-3`, `gv-mars-vmax`, `gv-mars-ratio`, `gv-mars-crest`, `gv-write` (A7).
8. **Knowledge check:** `kc-gv-1`, `kc-gv-2`, `kc-gv-3`.
9. **Independent practice:** **"Far away"** (`p-gv-inv`): on Earth, Mars or the Moon, at 1.5, 2, 2.5, 3, 4 or 5 times the radius from the center: g there (g_surface ÷ k²). 18 sheets.
10. **Completion:** badge **Planet Hopper**.

## A7. Question bank (every question)

- **Number answers** are typed with their unit ("3.75 m/s²", "5.03 s", "0.199 Hz", "1.25 rad/s", "319 N", "20.9°"). They're accepted within ±1% (at least ±0.01) in any unit of the right kind: Hz and rev/s are the same kind (and rpm, ÷ 60). The prompt asks for three significant figures where the answer isn't exact.
- **Ratios** (`uc-x2v`, `uc-g`, `ft-ratio`, `bk-fast-mu`, `cr-crest-x`, `cr-dip-x`, `gv-inv-2`, `gv-inv-3`, `gv-mars-ratio`, `kc-gv-2`) are plain numbers, with the same window.
- **Missing units** get "Add the unit (for example m/s²)." and aren't counted as a try. **A unit of the wrong kind** is wrong, with code `wrong-unit` (1.72 rad/s for a frequency is `wrong-unit`; 10.8 Hz for an angular velocity too).
- **Directions** (friction up or down the slope; the acceleration's direction) are choice items, never signs.
- **Rounded model values:** where a prompt shows a rounded value (5.03 s, 1.72 rev/s, 3.76 and 5.42 m/s, 259 N and 1199 N, 606 N, 1173 N, 833 N, tan θ = 0.09), the key is computed from the value shown, and A10 checks it's within the window of the exact one.
- Every drawing an item refers to is on screen with it. Choice options are shuffled; A10 lists the right one first.
- **Articles:** generated prompts use "an" before a number read with a vowel sound ("an 80 kg rider", "an 8.0 m crest").

### Lesson 1: The Turn as a Circle

| ID | Skill | Level | Type | Prompt | Answer | Hints 1 → 3 | Solution | Traps (value → code → feedback) |
|---|---|---|---|---|---|---|---|---|
| `uc-dir` | centripetal-acceleration | Foundation | choice | A rider rolls through switchback 1 at a steady 3.0 m/s. Which way does their acceleration point? | toward the center of the turn | 1. Is the velocity changing? 2. Its direction is. 3. The change points into the turn. | The direction keeps bending toward the center, so a points to the center. | forward → "Steady speed: no forward acceleration." · outward → "Nothing pulls outward; the path bends in." · none → "Changing direction is accelerating." |
| `uc-acc` | centripetal-acceleration | Foundation | quantity | Switchback 1 has a radius of 2.4 m (F3). At a steady 3.0 m/s, the rider's centripetal acceleration? | 3.75 m/s² | 1. a = v²/r. 2. Square the speed first. 3. 9.0 ÷ 2.4. | 3.0² ÷ 2.4 = 3.75 m/s². | 1.25 → `no-square` → "Square the speed." · 7.2 → `multiplied` → "Divide by the radius." |
| `uc-period` | period-frequency | Foundation | quantity | If the rider kept going around switchback 1's full circle at 3.0 m/s, how long would one lap take? | 5.03 s | 1. Distance ÷ speed. 2. A full circle is 2πr. 3. 2π × 2.4 ÷ 3.0. | 15.08 m ÷ 3.0 m/s ≈ 5.03 s. | 2.51 → `half-circle` → "A full lap is 2πr, not πr." · 0.8 → `radius-for-circumference` → "The distance is 2πr, not r." · 0.199 → `frequency-for-period` → "That's laps per second. The period is seconds per lap." |
| `uc-freq` | period-frequency | Foundation | quantity | The period is 5.03 s. The frequency? | 0.199 Hz | 1. f = 1/T. 2. Laps per second. 3. 1 ÷ 5.03. | 1 ÷ 5.03 ≈ 0.199 Hz. | 5.03 → `period-for-frequency` → "That's the period. Take 1 over it." · 1.25 → `omega-for-frequency` → "That's ω in rad/s. f = ω/2π." |
| `uc-omega` | angular-velocity | Foundation | quantity | The rider's angular velocity around the turn's center? | 1.25 rad/s | 1. v = ωr. 2. ω = v/r. 3. 3.0 ÷ 2.4. | 3.0 ÷ 2.4 = 1.25 rad/s. | 7.2 → `multiplied` → "ω = v ÷ r." · 0.8 → `inverted-rate` → "Speed over radius, not radius over speed." · 3.75 → `acc-for-omega` → "That's a = v²/r." |
| `uc-half` | period-frequency | Application | quantity | A switchback turns the rider through 180°: half a circle. At 3.0 m/s, how long in the turn? (The period is 5.03 s.) | 2.51 s | 1. Half a circle. 2. Half the period. 3. 5.03 ÷ 2. | 5.03 ÷ 2 ≈ 2.51 s. | 5.03 → `full-circle` → "180° is half a lap." · 1.25 → `omega-for-time` → "That's ω, not a time." |
| `uc-wide` | centripetal-acceleration | Application | quantity | The wide turn has a radius of 5.0 m (F4). At the same 3.0 m/s, the acceleration? | 1.80 m/s² | 1. a = v²/r. 2. A bigger r. 3. 9.0 ÷ 5.0. | 9.0 ÷ 5.0 = 1.80 m/s². | 3.75 → `same-acc` → "The radius changed." · 0.6 → `no-square` |
| `uc-x2v` | speed-and-radius | Application | number | In switchback 1 at 6.0 m/s instead of 3.0 m/s, how many times as big is the acceleration? | 4 | 1. a = v²/r. 2. The speed doubles. 3. 2². | (6/3)² = 4. | 2 → `linear-not-square` → "a has v², so doubling v gives 4 ×." · 0.5 → `inverted-rate` |
| `uc-biggest` | speed-and-radius | Application | choice | Which needs the biggest acceleration? | 6.0 m/s on a 5.0 m radius | 1. Compute v²/r for each. 2. The speed is squared. 3. 36 ÷ 5. | 7.2, 3.75, 3.2 and 3.13 m/s². | each wrong option → "Compute v²/r: the speed counts twice." |
| `uc-g` | centripetal-acceleration | Application | number | Switchback 1's 3.75 m/s² is how many g? (g = 9.8 m/s²) | 0.383 | 1. Divide by g. 2. 3.75 ÷ 9.8. 3. Under 1. | 3.75 ÷ 9.8 ≈ 0.383. | 36.75 → `multiplied` → "Divide by 9.8." · 2.61 → `inverted-rate` |
| `uc-wheel-f` | period-frequency | Application | quantity | A 29er's tire is 2.326 m around (F13). At 4.0 m/s, how many turns does the wheel make per second? | 1.72 rev/s (Hz) | 1. One turn rolls one circumference. 2. Speed ÷ circumference. 3. 4.0 ÷ 2.326. | 4.0 ÷ 2.326 ≈ 1.72 rev/s. | 9.30 → `multiplied` → "Divide the speed by the circumference." · 0.582 → `period-for-frequency` → "That's seconds per turn." · 10.8 → `rad-for-rev` → "That's rad/s. Count turns." |
| `uc-wheel-w` | angular-velocity | Application | quantity | The wheel turns 1.72 times a second. Its angular velocity in rad/s? | 10.8 rad/s | 1. One turn is 2π rad. 2. ω = 2πf. 3. 2π × 1.72. | 2π × 1.72 ≈ 10.8 rad/s. | 1.72 → `rev-for-rad` → "That's turns per second. ×2π." · 5.40 → `pi-not-2pi` → "A full turn is 2π rad." |
| `uc-wheel-r` | angular-velocity | Challenge | quantity | From its 2.326 m circumference, the wheel's radius (to use in v = ωr)? | 0.370 m | 1. C = 2πr. 2. r = C ÷ 2π. 3. 2.326 ÷ 6.283. | 0.370 m; check: 10.8 × 0.370 ≈ 4.0 m/s. | 0.740 → `diameter-for-radius` → "That's the diameter." · 1.16 → `half-circumference` → "Divide by 2π, not 2." |
| `uc-write` | speed-and-radius | Application | written | Teo asked: "steady speed, so no acceleration?" Answer them, and say which matters more in a turn, speed or radius. | — (model answer: the direction changes, so the rider accelerates toward the center; a = v²/r, so speed counts squared) | — | — | — |
| `kc-uc-1` | centripetal-acceleration | Foundation | quantity | 5.0 m/s on a 10 m radius. Acceleration? | 2.50 m/s² | | 25 ÷ 10. | 0.5 → `no-square` · 50 → `multiplied` |
| `kc-uc-2` | period-frequency | Foundation | quantity | A wheel turns at 2.0 Hz. Its period? | 0.500 s | | 1 ÷ 2.0. | 2 → `frequency-for-period` |
| `kc-uc-3` | angular-velocity | Foundation | quantity | 6.0 m/s on a 3.0 m radius. Angular velocity? | 2.00 rad/s | | 6.0 ÷ 3.0. | 18 → `multiplied` · 0.5 → `inverted-rate` |
| `kc-uc-4` | speed-and-radius | Application | choice | Same speed, double the radius. The acceleration… | halves | | a = v²/r. | doubles / stays the same / quarters → "r is on the bottom, once." |

### Lesson 2: Grip Limit

| ID | Skill | Level | Type | Prompt | Answer | Hints 1 → 3 | Solution | Traps |
|---|---|---|---|---|---|---|---|---|
| `ft-source` | centripetal-force | Foundation | choice | On a flat turn, what pushes the rider toward the center? | friction from the ground on the tires | 1. Which forces act? 2. Weight and normal are vertical. 3. The only sideways one. | Friction is the only sideways force. | centrifugal → `centrifugal` → "Nothing pushes out; something must push in." · leaning / gravity → "Gravity and the normal force are vertical on the flat." |
| `ft-force` | centripetal-force | Foundation | quantity | The 85 kg rider and bike at 3.0 m/s in switchback 1 (2.4 m). Inward force needed? | 319 N | 1. F = ma. 2. a = v²/r = 3.75. 3. 85 × 3.75. | 85 × 3.75 ≈ 319 N. | 3.75 → `acc-for-force` → "That's a. Multiply by the mass." · 106 → `no-square` · 833 → `weight-for-force` → "That's the weight." |
| `ft-fmax` | centripetal-force | Application | quantity | With grip μ = 0.6 (a model value), the most friction the tires can give on the flat? | 500 N (499.8) | 1. f ≤ μN. 2. On the flat N = mg. 3. 0.6 × 85 × 9.8. | 0.6 × 833 ≈ 500 N. | 51 → `forgot-g` → "N = mg: ×9.8." · 833 → `weight-for-friction` → "×μ." · 1388 → `divided-by-mu` → "Multiply by μ." |
| `ft-ok` | centripetal-force | Application | choice | Can friction hold the 3.0 m/s turn? | yes: it needs about 319 N and the model grip allows about 500 N | 1. Compare needed and available. | 319 < 500. | each wrong option → "Compare 319 N needed with 500 N available." |
| `ft-vmax` | max-speed | Application | quantity | Switchback 1's grip limit at μ = 0.6? | 3.76 m/s | 1. μmg = mv²/r. 2. The mass cancels: v = √(μgr). 3. √(0.6 × 9.8 × 2.4). | √14.11 ≈ 3.76 m/s. | 14.1 → `no-root` → "Take the square root." · 1.2 → `forgot-g` · 4.85 → `forgot-mu` → "Grip is μ, not 1." |
| `ft-vmax-wide` | max-speed | Application | quantity | The wide turn (5.0 m), same grip? | 5.42 m/s | 1. v = √(μgr). 2. r = 5.0. 3. √29.4. | ≈ 5.42 m/s. | 29.4 → `no-root` · 3.76 → `same-limit` → "Use the wide turn's radius." |
| `ft-ratio` | max-speed | Challenge | number | 5.42 m/s ÷ 3.76 m/s: how many times faster can the wide turn be taken? | 1.44 | 1. Divide. 2. Compare with 5.0 ÷ 2.4. 3. It's √ of that. | 5.42 ÷ 3.76 ≈ 1.44 = √2.08. | 2.08 → `linear-not-root` → "v grows with √r." · 0.694 → `inverted-rate` |
| `ft-mass` | max-speed | Application | choice | A heavier rider and bike on switchback 1, same tires and dirt. Their grip limit is… | the same: mass cancels from v = √(μgr) | 1. Write μmg = mv²/r. 2. Divide by m. | Both sides have m. | lower / higher / zero → "Mass is on both sides." |
| `ft-lean` | lean-angle | Application | quantity | At 3.0 m/s in switchback 1, the rider's lean from vertical? | 20.9° | 1. tan θ = v²/(rg). 2. 9.0 ÷ 23.52. 3. tan⁻¹ 0.383. | tan⁻¹(0.383) ≈ 20.9°. | 69.1 → `angle-from-other-axis` → "Measure from vertical." · 0.383 → `no-inverse` → "That's tan θ. Take tan⁻¹." · 7.27 → `no-square` |
| `ft-lean-max` | lean-angle | Challenge | quantity | At the grip limit, tan θ = μ. The biggest lean μ = 0.6 allows? | 31.0° | 1. tan θ = 0.6. 2. tan⁻¹. | tan⁻¹ 0.6 ≈ 31.0°. | 59.0 → `angle-from-other-axis` · 0.6 → `no-inverse` |
| `ft-wet` | max-speed | Application | quantity | Wet dirt, modelled as μ = 0.3. Switchback 1's limit? | 2.66 m/s | 1. v = √(μgr). 2. μ = 0.3. 3. √7.06. | ≈ 2.66 m/s. | 1.88 → `linear-not-root` → "Half the grip isn't half the speed." · 3.76 → `same-limit` |
| `ft-design` | max-speed | Application | choice | Why does a tight radius help with "reducing the speed of cyclists" (F1)? *(Addendum 1)* | a tighter radius lowers the speed that grip allows, so riders slow down for it | 1. v_max = √(μgr). | Smaller r, smaller v_max. | each wrong option → "Look at what r does in √(μgr)." |
| `ft-write` | centripetal-force | Application | written | Explain to Teo why riders who arrive too fast skid into a curve (F2), using friction and v = √(μgr). | — (model: friction can't supply mv²/r above √(μgr)) | — | — | — |
| `kc-ft-1` | max-speed | Foundation | quantity | Flat turn, r = 4.0 m, μ = 0.5. Grip limit? | 4.43 m/s | | √19.6. | 19.6 → `no-root` · 6.26 → `forgot-mu` |
| `kc-ft-2` | centripetal-force | Foundation | quantity | 70 kg at 4.0 m/s on a 5.0 m turn. Inward force? | 224 N | | 70 × 16 ÷ 5. | 56 → `no-square` · 3.2 → `acc-for-force` |
| `kc-ft-3` | lean-angle | Application | quantity | 4.0 m/s on a 5.0 m turn. Lean from vertical? | 18.1° | | tan⁻¹(16 ÷ 49). | 71.9 → `angle-from-other-axis` · 0.327 → `no-inverse` |
| `kc-ft-4` | centripetal-force | Foundation | choice | On a flat turn the inward force comes from… | friction from the ground | | | centrifugal force / handlebars / air → "Only friction acts sideways." |

### Lesson 3: Inslope and Berm

| ID | Skill | Level | Type | Prompt | Answer | Hints 1 → 3 | Solution | Traps |
|---|---|---|---|---|---|---|---|---|
| `bk-angle` | banking | Foundation | quantity | The switchberm is insloped 9% (F6). Its bank angle in degrees? | 5.14° | 1. 9% = 9 up per 100 across. 2. tan θ = 0.09. 3. tan⁻¹. | tan⁻¹ 0.09 ≈ 5.14°. | 9 → `percent-for-degrees` → "Percent isn't degrees." · 84.9 → `angle-from-other-axis` · 0.0898 → `radians-for-degrees` → "Set the calculator to degrees." |
| `bk-design-sb` | design-speed | Application | quantity | The switchberm: radius 2.4 m, tan θ = 0.09. Its design speed? | 1.45 m/s | 1. v = √(gr tan θ). 2. 9.8 × 2.4 × 0.09. 3. √2.12. | ≈ 1.45 m/s. | 2.12 → `no-root` · 3.76 → `flat-limit-for-design` → "That's the flat grip limit, with μ." |
| `bk-sb-dir` | off-design | Application | choice | At 3.0 m/s on the switchberm (design 1.45 m/s), which way must friction act? | down the slope, toward the inside of the turn | 1. Faster or slower than design? 2. Faster: the bank isn't enough. | 3.0 > 1.45, so friction adds inward push. | up / none / down like gravity → "Above the design speed friction helps push inward." |
| `bk-design` | design-speed | Application | quantity | The berm: radius 3.4 m (a 22 ft diameter, F6), banked 35° (a model value). Design speed? | 4.83 m/s | 1. v = √(gr tan θ). 2. tan 35° = 0.700. 3. √23.3. | ≈ 4.83 m/s. | 23.3 → `no-root` · 4.47 → `flat-limit-for-design` · 4.37 → `sine-for-tangent` → "Use tan θ." |
| `bk-match` | banking | Application | quantity | What bank angle would match 4.0 m/s on the 3.4 m berm? | 25.6° | 1. tan θ = v²/(rg). 2. 16 ÷ 33.3. 3. tan⁻¹. | tan⁻¹ 0.480 ≈ 25.6°. | 64.4 → `angle-from-other-axis` · 0.480 → `no-inverse` |
| `bk-normal` | design-speed | Challenge | quantity | At the berm's design speed, no friction acts. The normal force? (N cos θ = mg) | 1017 N | 1. Vertical: N cos θ = mg. 2. N = mg ÷ cos 35°. 3. 833 ÷ 0.819. | ≈ 1017 N. | 833 → `weight-for-normal` → "On a bank N > mg." · 682 → `cos-for-sec` → "Divide by cos θ." |
| `bk-why` | banking | Application | choice | Why do berms help riders "carry momentum through corners" (F10)? | the bank tilts the ground's push, so part of the normal force points to the center | 1. Draw N on the bank. | N has an inward part. | each wrong option → "Draw the normal force on the tilted ground." |
| `bk-fast-f` | off-design | Challenge | quantity | At 6.0 m/s on the berm, the friction needed (down the slope)? f = m(a cos θ − g sin θ) | 259 N | 1. a = 36 ÷ 3.4 = 10.6. 2. 85(10.6 × 0.819 − 9.8 × 0.574). 3. 85 × 3.05. | ≈ 259 N. | 900 → `centripetal-for-friction` → "The bank supplies part of mv²/r." · 1199 → `normal-for-friction` → "That's N." |
| `bk-fast-mu` | off-design | Challenge | number | It needs 259 N of friction with N = 1199 N. The grip needed (f ÷ N)? | 0.216 | 1. μ_needed = f ÷ N. 2. 259 ÷ 1199. | ≈ 0.216, under the model 0.6. | 0.6 → `available-for-needed` · 0.311 → `weight-for-normal` → "Use N, not mg." |
| `bk-slow-dir` | off-design | Application | choice | At 3.0 m/s on the berm (design 4.83 m/s), friction must act… | up the slope, toward the outside | 1. Slower than design. 2. The bank pushes in too much. | Without friction the rider slides down. | down / none / forward → "Below the design speed the rider would slide down the bank." |
| `bk-slow-f` | off-design | Challenge | quantity | How much friction at 3.0 m/s (up the slope)? f = m(g sin θ − a cos θ) | 294 N | 1. a = 9 ÷ 3.4 = 2.65. 2. 85(5.62 − 2.17). | ≈ 294 N. | 225 → `centripetal-for-friction` · 478 → `gravity-part-for-friction` → "Take off the inward part." |
| `bk-vmax` | off-design | Challenge | quantity | The berm's grip limit with μ = 0.6: v = √(rg (tan θ + μ)/(1 − μ tan θ))? | 8.64 m/s | 1. tan 35° = 0.700. 2. (0.7 + 0.6)/(1 − 0.42). 3. √(33.3 × 2.24). | ≈ 8.64 m/s, about twice the flat 4.47. | 4.47 → `flat-limit-for-design` · 4.83 → `design-for-max` → "That's where no friction is needed." |
| `bk-write` | banking | Application | written | Teo asks whether the 9% switchberm "does much". Answer with its design speed and what friction does at 3 m/s. | — (model: design speed only 1.45 m/s; friction still does most of the work) | — | — | — |
| `kc-bk-1` | design-speed | Foundation | quantity | A berm of radius 6.0 m banked 25°. Design speed? | 5.24 m/s | | √(9.8 × 6 × tan 25°). | 27.4 → `no-root` · 4.99 → `sine-for-tangent` |
| `kc-bk-2` | banking | Application | quantity | Bank angle to match 5.0 m/s on a 5.0 m turn? | 27.0° | | tan⁻¹(25 ÷ 49). | 63.0 → `angle-from-other-axis` · 0.510 → `no-inverse` |
| `kc-bk-3` | banking | Foundation | quantity | A 12% inslope in degrees? | 6.84° | | tan⁻¹ 0.12. | 12 → `percent-for-degrees` · 83.2 → `angle-from-other-axis` |
| `kc-bk-4` | off-design | Application | choice | 7.0 m/s on a 4.0 m, 30° berm (design 4.76 m/s). Friction acts… | down the slope | | Above design. | up / none / depends on mass → "Faster than design: friction points in." |

### Lesson 4: Over the Reversal

| ID | Skill | Level | Type | Prompt | Answer | Hints 1 → 3 | Solution | Traps |
|---|---|---|---|---|---|---|---|---|
| `cr-weight` | crest-normal | Foundation | quantity | The 85 kg rider and bike's weight? | 833 N | 1. W = mg. 2. 85 × 9.8. | 833 N. | 85 → `mass-for-weight` → "Weight is mg, in N." · 8.67 → `divided` |
| `cr-crest` | crest-normal | Application | quantity | Over the 6.0 m crest at 4.0 m/s, the normal force? N = m(g − v²/r) | 606 N | 1. v²/r = 16 ÷ 6 = 2.67. 2. 9.8 − 2.67. 3. × 85. | 85 × 7.13 ≈ 606 N. | 833 → `no-curve` → "The path curves: subtract mv²/r." · 1060 → `crest-adds` → "At a crest the center is below: subtract." · 227 → `centripetal-for-normal` |
| `cr-crest-x` | crest-normal | Application | number | 606 N ÷ 833 N: the rider's "× weight" over the crest? | 0.728 | 1. Divide. | ≈ 0.728: they feel lighter. | 1.27 → `crest-adds` · 0.272 → `centripetal-for-normal` |
| `cr-why` | crest-normal | Application | choice | Why does the ground push less over a crest? | part of gravity is used to bend the path downward, so the ground needs to push up less | 1. Net force points to the center: down. | mg − N = mv²/r. | each wrong option → "The rider's mass and weight don't change." |
| `cr-dip` | compression-normal | Application | quantity | Through the 4.0 m dip at 4.0 m/s? N = m(g + v²/r) | 1173 N | 1. v²/r = 4.0. 2. 9.8 + 4.0. 3. × 85. | 85 × 13.8 = 1173 N. | 833 → `no-curve` · 493 → `dip-subtracts` → "At a dip the center is above: add." · 340 → `centripetal-for-normal` |
| `cr-dip-x` | compression-normal | Application | number | 1173 N ÷ 833 N? | 1.41 | | ≈ 1.41 × weight. | 0.592 → `dip-subtracts` · 0.408 → `centripetal-for-normal` |
| `cr-leave` | leave-ground | Application | quantity | At what speed would the wheels go light over the 6.0 m crest? | 7.67 m/s | 1. N = 0. 2. g = v²/r. 3. √(9.8 × 6). | √58.8 ≈ 7.67 m/s. | 58.8 → `no-root` · 1.28 → `inverted-rate` → "√(gr), not √(g/r)." · 5.42 → `half-gr` |
| `cr-abrupt` | leave-ground | Application | quantity | An "abrupt" crest of radius 2.0 m (a model value; F9 asks to avoid abrupt grade changes). Its go-light speed? | 4.43 m/s | | √19.6. | 19.6 → `no-root` · 7.67 → `same-limit` → "Use this crest's radius." |
| `cr-abrupt-n` | crest-normal | Challenge | quantity | At 4.0 m/s over the 2.0 m crest, the normal force? | 153 N | 1. v²/r = 8.0. 2. 9.8 − 8.0. | 85 × 1.8 = 153 N: nearly light. | 1513 → `crest-adds` · 680 → `centripetal-for-normal` |
| `cr-dip-2` | compression-normal | Challenge | quantity | At what speed would the 4.0 m dip push with twice the weight? | 6.26 m/s | 1. N = 2mg. 2. So v²/r = g. 3. √(9.8 × 4). | ≈ 6.26 m/s. | 39.2 → `no-root` · 8.85 → `double-r` |
| `cr-write` | leave-ground | Application | written | Explain to Teo, with v = √(gr), why an abrupt grade change does something to riders, not just the dirt. | — (model: a smaller r means the wheels go light at a lower speed, and dips squash harder) | — | — | — |
| `kc-cr-1` | crest-normal | Foundation | quantity | 70 kg over a 10 m crest at 5.0 m/s. N? | 511 N | | 70(9.8 − 2.5). | 861 → `crest-adds` · 686 → `no-curve` |
| `kc-cr-2` | compression-normal | Foundation | quantity | 70 kg through a 5.0 m dip at 5.0 m/s. N? | 1036 N | | 70(9.8 + 5). | 336 → `dip-subtracts` · 686 → `no-curve` |
| `kc-cr-3` | leave-ground | Application | quantity | Go-light speed over a 9.0 m crest? | 9.39 m/s | | √88.2. | 88.2 → `no-root` · 1.04 → `inverted-rate` |
| `kc-cr-4` | compression-normal | Foundation | choice | Where is the normal force biggest? | at the bottom of a compression | | N = m(g + v²/r). | crest / flat / same → "In a dip the ground adds the inward push." |

### Lesson 5: The Same Trail on Mars

| ID | Skill | Level | Type | Prompt | Answer | Hints 1 → 3 | Solution | Traps |
|---|---|---|---|---|---|---|---|---|
| `gv-earth` | surface-gravity | Application | quantity | From G = 6.6743 × 10⁻¹¹ (F14), Earth's mass 5.9722 × 10²⁴ kg and radius 6.371 × 10⁶ m (F15): g = GM/R²? | 9.82 m/s² | 1. Square R first. 2. GM = 3.986 × 10¹⁴. 3. ÷ 4.059 × 10¹³. | ≈ 9.82 m/s², NASA's mean (F15). | 6.26 × 10⁷ → `not-squared` → "Square the radius." · 9.82 × 10⁶ → `km-not-m` → "Use metres." |
| `gv-mars` | surface-gravity | Application | quantity | Mars: 6.4169 × 10²³ kg, 3.3895 × 10⁶ m (F17). g? | 3.73 m/s² | 1. g = GM/R². | ≈ 3.73 m/s² (F17). | GM/R → `not-squared` · km → `km-not-m` · 9.82 → `same-g` |
| `gv-moon` | surface-gravity | Foundation | quantity | On the Moon, g = 1.62 m/s² (F16). A 70 kg rider and bike weigh? | 113 N | 1. W = mg. 2. The Moon's g. | 70 × 1.62 ≈ 113 N. | 70 → `mass-for-weight` · 686 → `same-g` → "Use the Moon's g." |
| `gv-force` | law-of-gravitation | Application | quantity | With F = GMm/R², Earth's pull on the 85 kg rider and bike? | 835 N | 1. g × m. 2. Or the whole formula. | ≈ 835 N, the weight. | 9.82 → `forgot-mass` → "Multiply by the 85 kg." · GMm/R → `not-squared` |
| `gv-same-mass` | surface-gravity | Foundation | choice | On Mars the rider and bike's mass is… | the same 85 kg; only the weight changes | | Mass is the stuff; weight is the pull. | each wrong option → "Mass doesn't depend on the planet." |
| `gv-weight-mars` | surface-gravity | Foundation | quantity | Their weight on Mars (g = 3.73)? | 317 N | | 85 × 3.73. | 85 → `mass-for-weight` · 833 → `same-g` |
| `gv-inv-2` | inverse-square | Application | number | Twice as far from Earth's center. What fraction of the pull is left? | 0.25 | 1. F ∝ 1/d². 2. (1/2)². | 1/4. | 0.5 → `inverse-not-square` → "Square the distance ratio." · 4 → `inverse-square-flipped` |
| `gv-inv-3` | inverse-square | Application | number | Three times as far? | 0.111 | | 1/9. | 0.333 → `inverse-not-square` · 9 → `inverse-square-flipped` |
| `gv-mars-vmax` | surface-gravity | Challenge | quantity | Switchback 1 on Mars, same μ = 0.6 and 2.4 m. Grip limit? | 2.32 m/s | 1. v = √(μgr) with g = 3.73. | √5.37 ≈ 2.32 m/s. | 3.76 → `same-g` · 1.43 → `linear-not-root` → "g is under the root." |
| `gv-mars-ratio` | surface-gravity | Challenge | number | Every speed limit on Mars is √(3.73 ÷ 9.8) of Earth's. That's? | 0.617 | | √0.381. | 0.381 → `linear-not-root` · 2.63 → `inverted-rate` |
| `gv-mars-crest` | surface-gravity | Challenge | quantity | The 6.0 m crest on Mars: go-light speed? | 4.73 m/s | | √(3.73 × 6). | 22.4 → `no-root` · 7.67 → `same-g` |
| `gv-write` | law-of-gravitation | Application | written | Explain to Teo where g comes from and why the Corvid Line on Mars would feel "slower" everywhere. | — (model: g = GM/R²; every limit has √g) | — | — | — |
| `kc-gv-1` | surface-gravity | Foundation | quantity | A 95 kg rider and bike on Mars weigh? | 354 N | | 95 × 3.73. | 931 → `same-g` · 95 → `mass-for-weight` |
| `kc-gv-2` | inverse-square | Application | number | Four times as far from the center: fraction of the pull? | 0.0625 | | 1/16. | 0.25 → `inverse-not-square` |
| `kc-gv-3` | surface-gravity | Foundation | choice | A planet's surface gravity depends on… | g = GM/R²: the planet's mass and radius | | | air / spin only / rider's mass → "g = GM/R²." |

### Independent practice sheets

| Sheet | Lesson | Skill | Space | Count | Answer | Traps |
|---|---|---|---|---|---|---|
| `p-uc-acc` | 1 | centripetal-acceleration | v 2.0–6.0 m/s (0.5) × r 2.0–8.0 m (0.5) | 117 | v²/r | v/r → `no-square` · v²r → `multiplied` |
| `p-ft-vmax` | 2 | max-speed | μ 0.30–0.80 (0.05) × r 2.0–8.0 m (0.5) | 143 | √(μgr) | μgr → `no-root` · √(gr) → `forgot-mu` |
| `p-bk-design` | 3 | design-speed | r 3.0–6.0 m (0.5) × θ 15–45° (5) | 49 | √(gr tan θ) | gr tan θ → `no-root` · √(gr sin θ) → `sine-for-tangent` |
| `p-cr-crest` | 4 | crest-normal | m 70–95 kg (5) × r 4–10 m (1) × v 2.0–5.0 m/s (0.5), v² < 0.8gr | 294 | m(g − v²/r) | mg → `no-curve` · m(g + v²/r) → `crest-adds` |
| `p-gv-inv` | 5 | inverse-square | Earth 9.8 / Mars 3.73 / Moon 1.62 × k = 1.5, 2, 2.5, 3, 4, 5 | 18 | g ÷ k² (m/s²) | g ÷ k → `inverse-not-square` · g k² → `inverse-square-flipped` |

### Final certification (15 items; four rounds, A to D, the same items with new numbers)

| ID | Lesson | Skill | Level | Prompt (round numbers in braces) | Answer | Traps |
|---|---|---|---|---|---|---|
| `f-uc-acc` | 1 | `centripetal-acceleration` | Foundation | {v} m/s on a {r} m turn. Centripetal acceleration? | {v²/r} m/s² | v/r → `no-square` · v²r → `multiplied` |
| `f-uc-omega` | 1 | `angular-velocity` | Foundation | The same rider and turn. Angular velocity? | {v/r} rad/s | vr → `multiplied` · r/v → `inverted-rate` |
| `f-uc-wheel` | 1 | `period-frequency` | Application | A 29er wheel, 2.326 m around, at {v} m/s. Turns per second? | {v/2.326} rev/s | 2.326v → `multiplied` · 2.326/v → `period-for-frequency` |
| `f-ft-force` | 2 | `centripetal-force` | Foundation | {m} kg at {v} m/s on a flat {r} m turn. Inward force? | {mv²/r} N | v²/r → `acc-for-force` · mv/r → `no-square` |
| `f-ft-vmax` | 2 | `max-speed` | Application | A flat {r} m turn with μ = {μ}. Grip limit? | {√(μgr)} m/s | μgr → `no-root` · √(gr) → `forgot-mu` |
| `f-ft-lean` | 2 | `lean-angle` | Application | {v} m/s on a flat {r} m turn. Lean from vertical? | {tan⁻¹(v²/rg)}° | 90° − θ → `angle-from-other-axis` · tan θ → `no-inverse` |
| `f-bk-angle` | 3 | `banking` | Foundation | An inslope of {p}%. Bank angle? | {tan⁻¹(p/100)}° | p → `percent-for-degrees` · 90° − θ → `angle-from-other-axis` |
| `f-bk-design` | 3 | `design-speed` | Application | A berm of {r} m banked {θ}°. Design speed? | {√(gr tan θ)} m/s | gr tan θ → `no-root` · √(gr sin θ) → `sine-for-tangent` |
| `f-bk-off` | 3 | `off-design` | Application | On that berm at {v} m/s, friction acts… (up the slope / down the slope / not at all / along the path) | {down if v > v_d, else up} | the other direction → `off-design-direction` |
| `f-cr-crest` | 4 | `crest-normal` | Application | {m} kg over a {r} m crest at {v} m/s. N? | {m(g − v²/r)} N | mg → `no-curve` · m(g + v²/r) → `crest-adds` |
| `f-cr-dip` | 4 | `compression-normal` | Application | {m} kg through a {r} m dip at {v} m/s. N? | {m(g + v²/r)} N | mg → `no-curve` · m(g − v²/r) → `dip-subtracts` |
| `f-cr-leave` | 4 | `leave-ground` | Application | A crest of radius {r} m. Go-light speed? | {√(gr)} m/s | gr → `no-root` · √(g/r) → `inverted-rate` |
| `f-gv-force` | 5 | `law-of-gravitation` | Application | {m} kg on {body} (mass and radius given from F15–F17). F = GMm/R²? | {GMm/R²} N | GM/R² → `forgot-mass` · GMm/R → `not-squared` |
| `f-gv-surface` | 5 | `surface-gravity` | Challenge | A flat {r} m turn with μ = {μ} on {body} (g = {g}). Grip limit? | {√(μ g r)} m/s | Earth's √(μ 9.8 r) → `same-g` · μgr → `no-root` |
| `f-gv-inv` | 5 | `inverse-square` | Application | {k} times as far from a planet's center. Fraction of the pull left? | {1/k²} | 1/k → `inverse-not-square` · k² → `inverse-square-flipped` |

**Rounds** (A10 computes every value; answers to three figures):

| Item | A | B | C | D |
|---|---|---|---|---|
| `f-uc-acc` | 4.0 m/s, 5.0 m → 3.20 | 5.0, 3.0 → 8.33 | 3.0, 2.0 → 4.50 | 6.0, 9.0 → 4.00 |
| `f-uc-omega` | 4.0, 5.0 → 0.800 | 5.0, 3.0 → 1.67 | 3.0, 2.0 → 1.50 | 6.0, 9.0 → 0.667 |
| `f-uc-wheel` | 4.5 m/s → 1.93 | 5.0 → 2.15 | 3.0 → 1.29 | 6.0 → 2.58 |
| `f-ft-force` | 80 kg, 4.0, 5.0 → 256 | 90, 3.0, 3.0 → 270 | 75, 5.0, 6.0 → 313 | 85, 4.0, 4.0 → 340 |
| `f-ft-vmax` | μ 0.5, 5.0 m → 4.95 | 0.7, 3.0 → 4.54 | 0.4, 6.0 → 4.85 | 0.6, 4.0 → 4.85 |
| `f-ft-lean` | 4.5, 5.0 → 22.4° | 5.0, 4.0 → 32.5° | 3.0, 3.0 → 17.0° | 6.0, 8.0 → 24.7° |
| `f-bk-angle` | 10% → 5.71° | 8% → 4.57° | 14% → 7.97° | 6% → 3.43° |
| `f-bk-design` | 4.5 m, 30° → 5.05 | 3.0, 40° → 4.97 | 5.0, 30° → 5.32 | 3.5, 40° → 5.37 |
| `f-bk-off` | 6.0 m/s → down | 3.0 → up | 7.0 → down | 3.5 → up |
| `f-cr-crest` | 80 kg, 4.0 m/s, 8.0 m → 624 | 90, 5.0, 10 → 657 | 75, 3.0, 5.0 → 600 | 70, 4.0, 8.0 → 546 |
| `f-cr-dip` | 80, 4.5, 5.0 → 1108 | 90, 3.0, 4.0 → 1085 | 75, 5.0, 6.0 → 1048 | 70, 4.0, 4.0 → 966 |
| `f-cr-leave` | 7.0 m → 8.28 | 5.0 → 7.00 | 10 → 9.90 | 3.5 → 5.86 |
| `f-gv-force` | Earth, 80 kg → 786 | Mars, 90 → 336 | Moon, 75 → 122 | Earth, 95 → 933 |
| `f-gv-surface` | μ 0.6, 3.0 m, Mars → 2.59 | 0.5, 4.0, Moon → 1.80 | 0.7, 3.0, Mars → 2.80 | 0.4, 5.0, Moon → 1.80 |
| `f-gv-inv` | k = 5 → 0.0400 | 1.5 → 0.444 | 2.5 → 0.160 | 1.25 → 0.640 |

`uc-write`, `ft-write`, `bk-write`, `cr-write` and `gv-write` are the unit's written answers, kept for the Line Review.

## A8. Misconceptions

| Code | Misconception | Where it shows up | Feedback that fixes it |
|---|---|---|---|
| `no-square` | Leaves v unsquared in v²/r | L1, L2, final | "a = v²/r: square the speed." |
| `multiplied` | Multiplies where it should divide | L1, final | "Divide by the radius." |
| `inverted-rate` | Flips a ratio (r/v, √(g/r), r/C) | L1, L2, L4, L5, final | "Check which goes on top." |
| `linear-not-square` | Doubles the effect when the speed doubles | L1 | "a has v²: double v, four times a." |
| `half-circle` / `full-circle` | Uses πr for a lap, or 2πr for a half turn | L1 | "A lap is 2πr; a 180° turn is half." |
| `radius-for-circumference` | Uses r for the distance around | L1 | "Around is 2πr." |
| `frequency-for-period` / `period-for-frequency` | Swaps T and f | L1, final | "f = 1/T." |
| `omega-for-frequency` / `omega-for-time` / `acc-for-omega` | Uses ω as the wrong quantity | L1 | "ω is rad/s; f is turns/s." |
| `rad-for-rev` / `rev-for-rad` / `pi-not-2pi` | Confuses turns and radians | L1 | "One turn = 2π rad." |
| `diameter-for-radius` / `half-circumference` | Gets the wheel's radius wrong | L1 | "r = C ÷ 2π." |
| `same-acc` / `same-limit` / `same-g` | Reuses a value after the radius or planet changed | L1, L2, L4, L5, final | "Something changed: use the new value." |
| `centrifugal` | Names an outward force | L2 | "Nothing pushes out; friction pulls in." |
| `acc-for-force` / `weight-for-force` | Gives a or mg for the inward force | L2, final | "F = mv²/r." |
| `forgot-g` / `forgot-mu` / `divided-by-mu` / `weight-for-friction` | Builds μmg wrongly | L2, final | "f_max = μmg." |
| `no-root` | Forgets a square root | L2–L5, final | "v = √(…)." |
| `linear-not-root` | Scales a speed like r or g, not √ | L2, L5 | "Speed goes with √r and √g." |
| `angle-from-other-axis` / `no-inverse` / `radians-for-degrees` / `percent-for-degrees` | Angle slips | L2, L3, final | "Use tan⁻¹ in degrees, from vertical (lean) or horizontal (bank)." |
| `sine-for-tangent` / `cos-for-sec` | Wrong trig function on the bank | L3, final | "Design speed uses tan θ; N = mg ÷ cos θ." |
| `flat-limit-for-design` / `design-for-max` | Mixes up the grip limit and the design speed | L3 | "The design speed needs no friction; the limit uses all of it." |
| `centripetal-for-friction` / `normal-for-friction` / `gravity-part-for-friction` / `weight-for-normal` / `available-for-needed` | Off-design force slips | L3 | "Split the forces along and across the slope." |
| `off-design-direction` | Picks the wrong friction direction | L3, final | "Faster than design: down the slope. Slower: up." |
| `no-curve` / `crest-adds` / `dip-subtracts` / `centripetal-for-normal` | Vertical-circle sign slips | L4, final | "Crest: N = m(g − v²/r). Dip: N = m(g + v²/r)." |
| `half-gr` / `double-r` | Uses the wrong radius or factor for going light | L4 | "N = 0 at v = √(gr)." |
| `mass-for-weight` / `forgot-mass` | Uses kg for N | L4, L5, final | "Weight = mg, in newtons." |
| `not-squared` / `km-not-m` | Gravitation formula slips | L5, final | "R², in metres." |
| `inverse-not-square` / `inverse-square-flipped` | Gets 1/d² wrong | L5, final | "Twice as far: a quarter." |
| `divided` | Divides instead of multiplying | L4 | "W = m × g." |
| `wrong-unit` | Types a unit of the wrong kind | every quantity item | "That's a unit of {kind}. This answer is {kind}." |
| `no-unit` | Types no unit (explained, not counted) | every quantity item | "Add the unit (for example m/s)." |

## A9. Assessment and mastery

- **Final certification:** 15 questions, 3 per lesson, as listed in A7.
  - Four rounds, A to D, with new numbers. A student who fails a round gets the next.
  - **Pass: 12 of 15** right on the first try, without the solution shown (80%).
  - No final answer sits inside the window of a same-kind answer from its own lesson, no two same-kind answers in a round share a window, and no round repeats a worked example (A10). `f-bk-off` has "down" in rounds A and C, "up" in B and D.
  - The final covers all five topics and 15 of the 16 skills (all but `speed-and-radius`, which `uc-x2v`, `uc-biggest`, `kc-uc-4` and `uc-write` track in Lesson 1).
- **Mastery:**
  - a lesson is complete when every guided, check and practice question in it is answered (badge)
  - the unit is complete when all five badges are earned and the final is passed (**Line Reviewer**)
  - like every Mathlete lab, it shows practice, first tries, hints and slips, and makes no mastery claim
- **The artifact: Line Review.** One printable Letter page in black, from saved work with no recalculation:
  - **The question** and the Corvid Line's features in order, with disclaimers 1, 2 and 4
  - **Turn table:** for switchback 1, the wide turn and the berm: radius (given), a at 3.0 m/s (`uc-acc`, `uc-wide`), the flat grip limit (`ft-vmax`, `ft-vmax-wide`), and the Mars limit (`gv-mars-vmax`)
  - **Inslope and berm:** the switchberm's angle and design speed (`bk-angle`, `bk-design-sb`), the berm's design speed and grip limit (`bk-design`, `bk-vmax`), with disclaimer 3
  - **Crests and dips:** N and × weight over the crest and through the dip (`cr-crest`, `cr-crest-x`, `cr-dip`, `cr-dip-x`), go-light speeds (`cr-leave`, `cr-abrupt`)
  - **Gravity row:** g on Earth, Mars and the Moon (`gv-earth`, `gv-mars`, the Moon's 1.62 given), with disclaimer 5
  - **The analyst's notes:** the five written answers
  - **Careers:** the three O*NET occupations (A4)
  - **Sources:** F1–F17 as cited

## A10. Answer keys (verified)

Every value in this spec was computed by the script in A10.1, run on 2026-12-12. The script:
- takes g from the kit's `kinematics.js` (`G` = 9.8) and the answer window from `quantity.js` (`windowOf`: ±1%, at least ±0.01)
- writes the circular-motion and gravitation formulas out itself, independently of the kit module B2 asks for, so the implementer's tests can compare the two
- computes every key in A7, every practice sheet and every final round

```
node speed-by-design-keys.mjs "$PWD"      # run from the repository root; exit 0
Checks: 768 passed, 0 failed.
```

**The script checks:**
- **The model:** 8 ft = 2.44 m (switchback 2.4 m) and 22 ft diameter = 3.35 m radius (berm 3.4 m); the wide turn's 5.0 m is inside F4's 4–6 m; 6–9% inslopes are 3.4–5.1°; at the grip limit tan(lean) = μ; the grip a bank needs is tan(β − θ) (Berm Lab's identity); at the design speed the bank needs no friction; a crest's N is 0 exactly at √(gr); g from G, M and R agrees with NASA within 0.3% for Earth, Mars and the Moon; Mars/Earth gravity ≈ 0.380 (F17); the wheel's radius from 2.326 m matches a 29 in tire within 1 cm.
- **Every number answer:** its value, that its three-figure rounding lands in its window, that every trap is outside it, and that each value a prompt shows rounded gives a key inside the exact key's window.
- **Directions:** at 6.0 m/s on the berm friction points down the slope, at 3.0 m/s up; the switchberm at 3.0 m/s is above its design speed; the berm's grip limit is about twice the flat turn's (F10's "carry momentum").
- **Every choice item:** four distinct options, one right, and the physics behind it (the biggest v²/r, a halving, 319 N < 500 N, mass cancelling, the dip's N largest, friction down above the design speed).
- **The worked examples and predictions:** each worked example's numbers, each prediction's reveal, and that the Moon's g is computed only in the worked example.
- **The practice spaces:** all five counts (at least 10 each), every value finite and positive, every rounding in its window, no trap in its window.
- **Every final round:** 15 items, 3 per lesson, 15 distinct skills; traps outside; no final answer in the window of a same-kind answer of its own lesson; no two same-kind answers in a round sharing a window; no worked example repeated; `f-bk-off` has both directions.

**The brief's checked values, recomputed** (brief §6): the flat-turn limits at μ = 0.6, "about 3.8 m/s (switchback), 4.5 m/s (bike-park turn) and 5.4 m/s (climbing turn)", are 3.76, 4.47 and 5.42 m/s; "on Mars, each is about 0.62 times that": 0.617. All agree.

**Numbers the spec adds or changes:**

| Brief | Spec uses | Why |
|---|---|---|
| speeds "3–8 m/s" (A6) | 3.0 m/s in the turns, 4.0 m/s over the crest and dip; 6.0 and 3.0 m/s on the berm | under every grip limit, and on both sides of the berm's 4.83 m/s design speed |
| berm angle "30–40°" (A4) | 35° | design speed 4.83 m/s, between the review speeds |
| switchback radius 8 ft | 2.4 m (8 ft = 2.44 m) | the brief's classroom rounding; inside F4's 1.5–3 m |
| (none) | an "abrupt" crest of 2.0 m | a number for F9's "abrupt grade changes": goes light at 4.43 m/s |
| μ "for example 0.6" (A2) | 0.6, and 0.3 for wet | one model value, and a comparison showing √ scaling |
| (none) | 70 kg and 95 kg riders in checks and rounds | new numbers for the knowledge checks and the final |

**Items checked by review rather than the script:** the written items, and the wording of the choice items' wrong options as named misconceptions.

### A10.1 The script

Saved as `speed-by-design-keys.mjs` (the implementer copies it into `scripts/` as the seed of `test-speed-by-design.mjs`).

```js
// Answer keys for the Physics Unit 6 spec (physics-u6-circular-motion-and-gravitation, "Speed by Design").
// Run from the repository root:  node <path>/speed-by-design-keys.mjs "$PWD"
// Uses the kit's kinematics.js (G = 9.8) and quantity.js (windowOf: the ±1%, at least ±0.01, window the
// lab marks with). The circular-motion and gravitation formulas are written out here, independently of
// the kit module the spec asks for (B2), so the implementer's tests can compare the two.
const root = process.argv[2] || process.cwd();
const K = await import(root + '/learning-lab/lesson-kit/kinematics.js');
const Qk = await import(root + '/learning-lab/lesson-kit/quantity.js');
const g = K.G;                                              // 9.8 (A1)
const RAD = Math.PI / 180, deg = r => r / RAD;
let pass = 0, fail = 0;
const ok = (name, cond, detail) => { cond ? pass++ : fail++; if (!cond) console.log('FAIL  ' + name + (detail !== undefined ? '  -> ' + JSON.stringify(detail) : '')); };
const win = Qk.windowOf;
const inWin = (x, a) => Math.abs(x - a) <= win(a) + 1e-12;
const sig3 = x => Number(x.toPrecision(3));
const near = (a, b, t = 1e-9) => Math.abs(a - b) <= t;
const show = x => Number(x.toPrecision(4));

// ---------------- formulas (A5) ----------------
const accC = (v, r) => v * v / r;                           // a = v²/r
const period = (v, r) => 2 * Math.PI * r / v;               // T = 2πr/v
const omega = (v, r) => v / r;                              // ω = v/r
const flatMax = (mu, r, gg = g) => Math.sqrt(mu * gg * r);  // v = √(μgr)
const lean = (v, r, gg = g) => deg(Math.atan(v * v / (r * gg)));
const bankOfGrade = pct => deg(Math.atan(pct / 100));
const design = (r, th, gg = g) => Math.sqrt(gg * r * Math.tan(th * RAD));
const matched = (v, r) => deg(Math.atan(v * v / (r * g)));
// Banked turn, friction positive DOWN the slope (inward): f = m(a cosθ − g sinθ), N = m(g cosθ + a sinθ)
const bank = (m, v, r, th) => { const a = accC(v, r), c = Math.cos(th * RAD), s = Math.sin(th * RAD); return { f: m * (a * c - g * s), N: m * (g * c + a * s) }; };
const bankMax = (mu, r, th) => { const t = Math.tan(th * RAD); return Math.sqrt(r * g * (t + mu) / (1 - mu * t)); };
const crestN = (m, v, r, gg = g) => m * (gg - v * v / r);
const dipN = (m, v, r, gg = g) => m * (gg + v * v / r);
const leave = (r, gg = g) => Math.sqrt(gg * r);
// Gravitation (F14–F17): G, and each body's mass (kg) and volumetric mean radius (m)
const Gc = 6.67430e-11;
const BODY = { Earth: { M: 5.9722e24, R: 6371.000e3, gNASA: 9.820 }, Mars: { M: 0.64169e24, R: 3389.5e3, gNASA: 3.73 }, Moon: { M: 0.07346e24, R: 1737.4e3, gNASA: 1.62 } };
const gOf = b => Gc * BODY[b].M / BODY[b].R ** 2;
const gFact = { Earth: 9.8, Mars: 3.73, Moon: 1.62 };        // A1: the course's 9.8, and the fact sheets' values

// ---------------- the model (A5) ----------------
const m = 85, mu = 0.6;                                     // A3, A2
const T = { t1: { r: 2.4, name: 'Switchback 1 (flat)' }, t2: { r: 5.0, name: 'the wide turn (flat)' }, t3: { r: 2.4, grade: 9, name: 'the switchberm (9% inslope)' }, t4: { r: 3.4, th: 35, name: 'the berm (35°, Berm Lab)' } };
const crest = { r: 6.0 }, dip = { r: 4.0 }, abrupt = { r: 2.0 }, C29 = 2.326;
const th3 = bankOfGrade(9);
ok('model: 8 ft = 2.44 m, the switchback radius 2.4 m is the classroom rounding (F3)', near(8 * 0.3048, 2.4384, 1e-4));
ok('model: 22 ft diameter = 3.35 m radius; the berm uses 3.4 m (F6)', near(11 * 0.3048, 3.3528, 1e-4));
ok('model: the wide turn 5.0 m is inside the USFS 4–6 m (F4)', T.t2.r >= 4 && T.t2.r <= 6);
ok('model: 6–9% inslope is 3.4–5.1° (F6, A4)', near(bankOfGrade(6), 3.434, 1e-3) && near(th3, 5.143, 1e-3));
ok('model: at the grip limit, tan(lean) = μ', near(Math.tan(lean(flatMax(mu, 2.4), 2.4) * RAD), mu, 1e-12));
ok('model: grip needed on a bank = tan(β − θ), tan β = a/g (Berm Lab identity)', (() => { const b = bank(m, 6.0, 3.4, 35), beta = deg(Math.atan(accC(6, 3.4) / g)); return near(b.f / b.N, Math.tan((beta - 35) * RAD), 1e-12); })());
ok('model: at the design speed the bank needs no friction', near(bank(m, design(3.4, 35), 3.4, 35).f, 0, 1e-9));
ok('model: crest N reaches 0 exactly at √(gr)', near(crestN(m, leave(6), 6), 0, 1e-9));
ok('model: g from G, M, R agrees with NASA within 0.3% (Earth, Mars, Moon)', Object.keys(BODY).every(b => Math.abs(gOf(b) - BODY[b].gNASA) / BODY[b].gNASA < 0.003), Object.keys(BODY).map(b => gOf(b)));
ok('model: Mars/Earth gravity ratio from the fact sheet values ≈ 0.380 (F17)', Math.abs(3.73 / 9.82 - 0.380) < 0.001);
ok('model: the wheel radius from 2.326 m is 0.370 m (29 in ≈ 0.737 m diameter, F13)', near(C29 / (2 * Math.PI), 0.3702, 1e-4) && Math.abs(2 * C29 / (2 * Math.PI) - 29 * 0.0254) < 0.01);

// ---------------- the items (A7) ----------------
// [id, lesson, kind, key, traps {value: code}, shownValue?]  (shownValue: a rounded model value shown in the prompt)
const I = [];
const it = (id, L, kind, key, traps = {}) => I.push({ id, L, kind, key, traps });
// Lesson 1: uniform circular motion
it('uc-acc', 1, 'acceleration', accC(3.0, 2.4), { 1.25: 'no-square', 7.2: 'multiplied' });
it('uc-period', 1, 'time', period(3.0, 2.4), { 2.513: 'half-circle', 0.8: 'radius-for-circumference', 0.1989: 'frequency-for-period' });
it('uc-freq', 1, 'frequency', 1 / period(3.0, 2.4), { 5.027: 'period-for-frequency', 1.25: 'omega-for-frequency' });
it('uc-omega', 1, 'angular velocity', omega(3.0, 2.4), { 7.2: 'multiplied', 0.8: 'inverted-rate', 3.75: 'acc-for-omega' });
it('uc-half', 1, 'time', period(3.0, 2.4) / 2, { 5.027: 'full-circle', 1.25: 'omega-for-time' });
it('uc-wide', 1, 'acceleration', accC(3.0, 5.0), { 3.75: 'same-acc', 0.6: 'no-square' });
it('uc-x2v', 1, 'number', 4, { 2: 'linear-not-square', 0.5: 'inverted-rate' });
it('uc-g', 1, 'number', accC(3.0, 2.4) / g, { 36.75: 'multiplied', 2.613: 'inverted-rate' });
it('uc-wheel-f', 1, 'frequency', 4.0 / C29, { 9.304: 'multiplied', 0.5815: 'period-for-frequency', 10.8: 'rad-for-rev' });
it('uc-wheel-w', 1, 'angular velocity', 2 * Math.PI * 4.0 / C29, { 1.72: 'rev-for-rad', 5.403: 'pi-not-2pi' });
it('uc-wheel-r', 1, 'length', C29 / (2 * Math.PI), { 0.7404: 'diameter-for-radius', 1.163: 'half-circumference' });
it('kc-uc-1', 1, 'acceleration', accC(5.0, 10), { 0.5: 'no-square', 50: 'multiplied' });
it('kc-uc-2', 1, 'time', 1 / 2.0, { 2: 'frequency-for-period' });
it('kc-uc-3', 1, 'angular velocity', omega(6.0, 3.0), { 18: 'multiplied', 0.5: 'inverted-rate' });
// Lesson 2: flat turns
const F1 = m * accC(3.0, 2.4), Fmax = mu * m * g;
it('ft-force', 2, 'force', F1, { 3.75: 'acc-for-force', 106.25: 'no-square', 833: 'weight-for-force' });
it('ft-fmax', 2, 'force', Fmax, { 51: 'forgot-g', 833: 'weight-for-friction', 1388: 'divided-by-mu' });
it('ft-vmax', 2, 'velocity', flatMax(mu, 2.4), { 14.11: 'no-root', 1.2: 'forgot-g', 4.85: 'forgot-mu' });
it('ft-vmax-wide', 2, 'velocity', flatMax(mu, 5.0), { 29.4: 'no-root', 3.757: 'same-limit' });
it('ft-ratio', 2, 'number', flatMax(mu, 5.0) / flatMax(mu, 2.4), { 2.083: 'linear-not-root', 0.6928: 'inverted-rate' });
it('ft-lean', 2, 'angle', lean(3.0, 2.4), { 69.06: 'angle-from-other-axis', 0.3827: 'no-inverse', [deg(Math.atan(3.0 / (2.4 * g)))]: 'no-square' });
it('ft-lean-max', 2, 'angle', deg(Math.atan(mu)), { 59.04: 'angle-from-other-axis', 0.6: 'no-inverse' });
it('ft-wet', 2, 'velocity', flatMax(0.3, 2.4), { 1.878: 'linear-not-root', 3.757: 'same-limit' });
it('kc-ft-1', 2, 'velocity', flatMax(0.5, 4.0), { 19.6: 'no-root', 6.261: 'forgot-mu' });
it('kc-ft-2', 2, 'force', 70 * accC(4.0, 5.0), { 56: 'no-square', 3.2: 'acc-for-force' });
it('kc-ft-3', 2, 'angle', lean(4.0, 5.0), { 71.92: 'angle-from-other-axis', 0.3265: 'no-inverse' });
// Lesson 3: banked turns
const fast = bank(m, 6.0, 3.4, 35), slow = bank(m, 3.0, 3.4, 35);
it('bk-angle', 3, 'angle', th3, { 9: 'percent-for-degrees', 84.86: 'angle-from-other-axis', 0.08976: 'radians-for-degrees' });
it('bk-design-sb', 3, 'velocity', Math.sqrt(g * 2.4 * 0.09), { 2.117: 'no-root', 3.757: 'flat-limit-for-design' });
it('bk-design', 3, 'velocity', design(3.4, 35), { 23.33: 'no-root', 4.471: 'flat-limit-for-design', [Math.sqrt(g * 3.4 * Math.sin(35 * RAD))]: 'sine-for-tangent' });
it('bk-match', 3, 'angle', matched(4.0, 3.4), { 64.35: 'angle-from-other-axis', 0.4802: 'no-inverse' });
it('bk-normal', 3, 'force', m * g / Math.cos(35 * RAD), { 833: 'weight-for-normal', 682.4: 'cos-for-sec' });
it('bk-fast-f', 3, 'force', fast.f, { 900: 'centripetal-for-friction', 1199: 'normal-for-friction' });
it('bk-fast-mu', 3, 'number', fast.f / fast.N, { 0.6: 'available-for-needed', 0.3115: 'weight-for-normal' });
it('bk-slow-f', 3, 'force', -slow.f, { 225: 'centripetal-for-friction', [m * g * Math.sin(35 * RAD)]: 'gravity-part-for-friction' });
it('bk-vmax', 3, 'velocity', bankMax(mu, 3.4, 35), { 4.471: 'flat-limit-for-design', 4.83: 'design-for-max' });
it('kc-bk-1', 3, 'velocity', design(6.0, 25), { [g * 6.0 * Math.tan(25 * RAD)]: 'no-root', [Math.sqrt(g * 6.0 * Math.sin(25 * RAD))]: 'sine-for-tangent' });
it('kc-bk-2', 3, 'angle', matched(5.0, 5.0), { 62.97: 'angle-from-other-axis', 0.5102: 'no-inverse' });
it('kc-bk-3', 3, 'angle', bankOfGrade(12), { 12: 'percent-for-degrees', 83.16: 'angle-from-other-axis' });
// Lesson 4: crests and compressions
it('cr-weight', 4, 'force', m * g, { 85: 'mass-for-weight', 8.673: 'divided' });
it('cr-crest', 4, 'force', crestN(m, 4.0, 6.0), { 833: 'no-curve', 1060: 'crest-adds', 226.7: 'centripetal-for-normal' });
it('cr-crest-x', 4, 'number', crestN(m, 4.0, 6.0) / (m * g), { 1.272: 'crest-adds', 0.2721: 'centripetal-for-normal' });
it('cr-dip', 4, 'force', dipN(m, 4.0, 4.0), { 833: 'no-curve', 493: 'dip-subtracts', 340: 'centripetal-for-normal' });
it('cr-dip-x', 4, 'number', dipN(m, 4.0, 4.0) / (m * g), { 0.5918: 'dip-subtracts', 0.4082: 'centripetal-for-normal' });
it('cr-leave', 4, 'velocity', leave(6.0), { 58.8: 'no-root', 1.278: 'inverted-rate', [Math.sqrt(g * 6.0 / 2)]: 'half-gr' });
it('cr-abrupt', 4, 'velocity', leave(2.0), { 19.6: 'no-root', 7.668: 'same-limit' });
it('cr-abrupt-n', 4, 'force', crestN(m, 4.0, 2.0), { 1513: 'crest-adds', 680: 'centripetal-for-normal' });
it('cr-dip-2', 4, 'velocity', Math.sqrt(g * 4.0), { 39.2: 'no-root', 8.854: 'double-r' });
it('kc-cr-1', 4, 'force', crestN(70, 5.0, 10), { 861: 'crest-adds', 686: 'no-curve' });
it('kc-cr-2', 4, 'force', dipN(70, 5.0, 5.0), { 336: 'dip-subtracts', 686: 'no-curve' });
it('kc-cr-3', 4, 'velocity', leave(9.0), { 88.2: 'no-root', 1.044: 'inverted-rate' });
// Lesson 5: gravitation
const notSq = b => Gc * BODY[b].M / BODY[b].R, kmR = b => Gc * BODY[b].M / (BODY[b].R / 1000) ** 2;
it('gv-earth', 5, 'acceleration', gOf('Earth'), { [notSq('Earth')]: 'not-squared', [kmR('Earth')]: 'km-not-m' });
it('gv-mars', 5, 'acceleration', gOf('Mars'), { [notSq('Mars')]: 'not-squared', [kmR('Mars')]: 'km-not-m', 9.82: 'same-g' });
it('gv-moon', 5, 'force', 70 * 1.62, { 70: 'mass-for-weight', 686: 'same-g' });
it('gv-force', 5, 'force', Gc * BODY.Earth.M * m / BODY.Earth.R ** 2, { [gOf('Earth')]: 'forgot-mass', [notSq('Earth') * m]: 'not-squared' });
it('gv-weight-mars', 5, 'force', m * 3.73, { 85: 'mass-for-weight', 833: 'same-g' });
it('gv-inv-2', 5, 'number', 1 / 4, { 0.5: 'inverse-not-square', 4: 'inverse-square-flipped' });
it('gv-inv-3', 5, 'number', 1 / 9, { 0.3333: 'inverse-not-square', 9: 'inverse-square-flipped' });
it('gv-mars-vmax', 5, 'velocity', flatMax(mu, 2.4, 3.73), { 3.757: 'same-g', 1.43: 'linear-not-root' });
it('gv-mars-ratio', 5, 'number', Math.sqrt(3.73 / 9.8), { 0.3806: 'linear-not-root', 2.627: 'inverted-rate' });
it('gv-mars-crest', 5, 'velocity', leave(6.0, 3.73), { 22.38: 'no-root', 7.668: 'same-g' });
it('kc-gv-1', 5, 'force', 95 * 3.73, { 931: 'same-g', 95: 'mass-for-weight' });
it('kc-gv-2', 5, 'number', 1 / 16, { 0.25: 'inverse-not-square' });

const KEY = Object.fromEntries(I.map(q => [q.id, q.key]));
for (const q of I) {
  ok(q.id + ': finite, nonzero key', Number.isFinite(q.key) && q.key !== 0, q.key);
  ok(q.id + ': three-figure rounding lands in the window', inWin(sig3(q.key), q.key), [q.key, sig3(q.key)]);
  for (const [t, code] of Object.entries(q.traps)) ok(q.id + ': trap ' + t + ' (' + code + ') is outside the window', !inWin(+t, q.key), [q.key, +t]);
}
// Rounded model values shown in prompts: the key from the shown value lands in the exact key's window.
const shownChecks = [
  ['ft-ratio from the shown 5.42 and 3.76', 5.42 / 3.76, KEY['ft-ratio']],
  ['bk-fast-mu from the shown 259 N and 1199 N', 259 / 1199, KEY['bk-fast-mu']],
  ['bk-design-sb from the shown tan θ = 0.09', Math.sqrt(9.8 * 2.4 * 0.09), Math.sqrt(g * 2.4 * Math.tan(th3 * RAD))],
  ['cr-crest-x from the shown 606 N and 833 N', 606 / 833, KEY['cr-crest-x']],
  ['cr-dip-x from the shown 1173 N and 833 N', 1173 / 833, KEY['cr-dip-x']],
  ['gv-weight-mars uses the fact sheet 3.73', 85 * 3.73, KEY['gv-weight-mars']],
  ['uc-wheel-w from the shown 1.72 rev/s', 2 * Math.PI * 1.72, KEY['uc-wheel-w']],
  ['uc-half from the shown 5.03 s', 5.03 / 2, KEY['uc-half']],
  ['uc-freq from the shown 5.03 s', 1 / 5.03, KEY['uc-freq']],
];
for (const [n, a, b] of shownChecks) ok('shown value: ' + n, inWin(a, b), [a, b]);
// Signs and directions (A5): above the design speed friction points down the slope; below it, up.
ok('direction: at 6.0 m/s on the 35° berm friction points down the slope (f > 0)', fast.f > 0);
ok('direction: at 3.0 m/s on the 35° berm friction points up the slope (f < 0)', slow.f < 0);
ok('direction: at 3.0 m/s the 9% switchberm is above its design speed (friction down the slope)', bank(m, 3.0, 2.4, th3).f > 0);
ok('grip: 6.0 m/s on the berm needs μ ≈ 0.216 < 0.6 (holds)', fast.f / fast.N < mu);
ok('grip: 3.0 m/s on switchback 1 needs 319 N < 500 N available (holds)', F1 < Fmax);
ok('berm carries speed: its grip limit 8.64 m/s is about twice the flat 4.47 m/s at the same radius (F10)', bankMax(mu, 3.4, 35) / flatMax(mu, 3.4) > 1.9);

// ---------------- choice items ----------------
const CH = {
  'uc-dir': ['toward the center of the turn', 'forward, along the path', 'outward, away from the center', 'there is none at a steady speed'],
  'uc-biggest': ['6.0 m/s on a 5.0 m radius', '3.0 m/s on a 2.4 m radius', '4.0 m/s on a 5.0 m radius', '5.0 m/s on an 8.0 m radius'],
  'kc-uc-4': ['it halves', 'it doubles', 'it stays the same', 'it quarters'],
  'ft-source': ['friction from the ground on the tires', 'a centrifugal force', 'the rider leaning', 'gravity'],
  'ft-ok': ['yes: it needs about 319 N and the model grip allows about 500 N', 'no: 319 N is more than the rider weighs', 'no: any turn needs the full 500 N', 'we can’t tell without the rider’s speed limit'],
  'ft-mass': ['the same: mass cancels from v = √(μgr)', 'lower: a heavier rider slides out sooner', 'higher: more weight means more grip, and more speed', 'zero: heavy riders can’t corner'],
  'ft-design': ['a tighter radius lowers the speed that grip allows, so riders slow down for it', 'tight turns are shorter, so they take less time', 'a tight turn adds friction to the tire', 'tight turns make gravity pull harder'],
  'kc-ft-4': ['friction from the ground', 'centrifugal force', 'the handlebars', 'air resistance'],
  'bk-sb-dir': ['down the slope, toward the inside of the turn', 'up the slope, toward the outside', 'none: the inslope does it all', 'straight down, like gravity'],
  'bk-slow-dir': ['up the slope, toward the outside', 'down the slope, toward the inside', 'none: the bank does it all', 'forward, along the path'],
  'bk-why': ['the bank tilts the ground’s push, so part of the normal force points to the center', 'a berm adds friction to the tire', 'a berm makes gravity point sideways', 'the berm slows the rider down'],
  'kc-bk-4': ['down the slope', 'up the slope', 'no friction is needed', 'it depends on the rider’s mass'],
  'cr-why': ['part of gravity is used to bend the path downward, so the ground needs to push up less', 'the rider weighs less at the top', 'the air lifts the rider over the crest', 'the suspension pushes the rider up'],
  'kc-cr-4': ['at the bottom of a compression', 'at the top of a crest', 'on a flat straight', 'the same everywhere'],
  'gv-same-mass': ['the same 85 kg; only the weight changes', 'less, because gravity is weaker', 'more, because Mars is closer to the Sun', 'zero, because there’s no air'],
  'kc-gv-3': ['g = GM/R²: the planet’s mass and radius', 'the planet’s air pressure', 'how fast the planet spins, only', 'the rider’s own mass'],
};
const RIGHT = { 'uc-dir': 0, 'uc-biggest': 0, 'kc-uc-4': 0, 'ft-source': 0, 'ft-ok': 0, 'ft-mass': 0, 'ft-design': 0, 'kc-ft-4': 0, 'bk-sb-dir': 0, 'bk-slow-dir': 0, 'bk-why': 0, 'kc-bk-4': 0, 'cr-why': 0, 'kc-cr-4': 0, 'gv-same-mass': 0, 'kc-gv-3': 0 };
for (const [id, opts] of Object.entries(CH)) ok(id + ': four distinct options, one right', opts.length === 4 && new Set(opts).size === 4 && RIGHT[id] === 0);
const big = [[6.0, 5.0], [3.0, 2.4], [4.0, 5.0], [5.0, 8.0]].map(([v, r]) => accC(v, r));
ok('uc-biggest: 6.0 m/s on 5.0 m has the biggest a, by more than the window', big.every((a, i) => i === 0 || big[0] > a + win(big[0])), big);
ok('kc-uc-4: doubling the radius at the same speed halves a', near(accC(4, 10) / accC(4, 5), 0.5));
ok('ft-ok: 319 N needed < 500 N available', F1 < Fmax);
ok('ft-mass: mass cancels (85 kg and 60 kg give the same limit)', near(Math.sqrt(mu * 60 * g * 2.4 / 60), Math.sqrt(mu * 85 * g * 2.4 / 85)));
ok('kc-cr-4: the dip has the biggest normal force', dipN(m, 4, 4) > m * g && m * g > crestN(m, 4, 6));
ok('kc-bk-4: above the design speed friction points down the slope', bank(70, 7.0, 4.0, 30).f > 0 && 7.0 > design(4.0, 30));
ok('worked L5: the Moon is the worked example only (no guided item recomputes Moon g)', !I.some(q => q.id !== 'gv-moon' && near(q.key, gOf('Moon'), 0.01)));

// ---------------- worked examples and predictions ----------------
ok('worked L1: r 4.0 m at 2.5 m/s: a 1.5625, T 10.05 s, ω 0.625', near(accC(2.5, 4), 1.5625) && near(period(2.5, 4), 10.053, 1e-3) && near(omega(2.5, 4), 0.625));
ok('worked L2: r 3.0, μ 0.5: v_max 3.83; lean at 3.0 m/s 17.0°', near(flatMax(0.5, 3.0), 3.834, 1e-3) && near(lean(3.0, 3.0), 17.02, 1e-2));
ok('worked L3: r 4.0, 30°: design 4.76 m/s', near(design(4.0, 30), 4.757, 1e-3));
ok('worked L4: 70 kg, crest r 8.0 at 5.0 m/s: N 467 N; leaves at 8.85 m/s', near(crestN(70, 5, 8), 467.25) && near(leave(8), 8.854, 1e-3));
ok('worked L5: Moon g from G, M, R ≈ 1.62; 85 kg weighs 138 N there', near(gOf('Moon'), 1.624, 1e-3) && near(85 * 1.62, 137.7, 1e-9));
ok('predict L1: double speed, same radius → 4 × a', near(accC(6, 2.4) / accC(3, 2.4), 4));
ok('predict L2: double radius → √2 ≈ 1.41 × the speed limit, not 2 ×', near(flatMax(mu, 4.8) / flatMax(mu, 2.4), Math.SQRT2, 1e-12));
ok('predict L3: the 9% switchberm’s design speed (1.45 m/s) is below a walking-pace-plus 2 m/s, so it barely helps', Math.sqrt(g * 2.4 * 0.09) < 2);
ok('predict L4: at the same speed the tighter crest (2 m) leaves the rider lighter than the 6 m one', crestN(m, 4, 2) < crestN(m, 4, 6));
ok('predict L5: on Mars every speed limit is √(3.73/9.8) ≈ 0.62 of Earth’s, not 0.38', near(flatMax(mu, 3, 3.73) / flatMax(mu, 3), Math.sqrt(3.73 / 9.8), 1e-12));

// ---------------- practice sheets ----------------
const range = (a, b, s) => { const out = []; for (let x = a; x <= b + 1e-9; x += s) out.push(Math.round(x * 1e6) / 1e6); return out; };
const SHEETS = {
  'p-uc-acc': range(2.0, 6.0, 0.5).flatMap(v => range(2.0, 8.0, 0.5).map(r => ({ key: accC(v, r), traps: [v / r, v * v * r] }))),
  'p-ft-vmax': range(0.3, 0.8, 0.05).flatMap(u => range(2.0, 8.0, 0.5).map(r => ({ key: flatMax(u, r), traps: [u * g * r, Math.sqrt(g * r)] }))),
  'p-bk-design': range(3.0, 6.0, 0.5).flatMap(r => range(15, 45, 5).map(th => ({ key: design(r, th), traps: [g * r * Math.tan(th * RAD), Math.sqrt(g * r * Math.sin(th * RAD))] }))),
  'p-cr-crest': range(70, 95, 5).flatMap(mm => range(4, 10, 1).flatMap(r => range(2.0, 5.0, 0.5).filter(v => v * v < 0.8 * g * r).map(v => ({ key: crestN(mm, v, r), traps: [mm * g, dipN(mm, v, r)] })))),
  'p-gv-inv': ['Earth', 'Mars', 'Moon'].flatMap(b => [1.5, 2, 2.5, 3, 4, 5].map(k => ({ key: gFact[b] / (k * k), traps: [gFact[b] / k, gFact[b] * k * k] }))),
};
for (const [id, sp] of Object.entries(SHEETS)) {
  ok(id + ': at least 10 sheets', sp.length >= 10, sp.length);
  ok(id + ': every key finite, positive and rounding into its window', sp.every(s => Number.isFinite(s.key) && s.key > 0 && inWin(sig3(s.key), s.key)));
  ok(id + ': no trap in its sheet’s window', sp.every(s => s.traps.every(t => !inWin(t, s.key))), sp.filter(s => s.traps.some(t => inWin(t, s.key))).slice(0, 3));
}

// ---------------- final rounds ----------------
const R4 = ['A', 'B', 'C', 'D'];
const FIN = {
  'f-uc-acc': { L: 1, skill: 'centripetal-acceleration', kind: 'acceleration', p: [[4.0, 5.0], [5.0, 3.0], [3.0, 2.0], [6.0, 9.0]], f: ([v, r]) => accC(v, r), t: ([v, r]) => [v / r, v * v * r] },
  'f-uc-omega': { L: 1, skill: 'angular-velocity', kind: 'angular velocity', p: [[4.0, 5.0], [5.0, 3.0], [3.0, 2.0], [6.0, 9.0]], f: ([v, r]) => v / r, t: ([v, r]) => [v * r, r / v] },
  'f-uc-wheel': { L: 1, skill: 'period-frequency', kind: 'frequency', p: [[4.5], [5.0], [3.0], [6.0]], f: ([v]) => v / C29, t: ([v]) => [v * C29, C29 / v] },
  'f-ft-force': { L: 2, skill: 'centripetal-force', kind: 'force', p: [[80, 4.0, 5.0], [90, 3.0, 3.0], [75, 5.0, 6.0], [85, 4.0, 4.0]], f: ([mm, v, r]) => mm * v * v / r, t: ([mm, v, r]) => [v * v / r, mm * v / r] },
  'f-ft-vmax': { L: 2, skill: 'max-speed', kind: 'velocity', p: [[0.5, 5.0], [0.7, 3.0], [0.4, 6.0], [0.6, 4.0]], f: ([u, r]) => flatMax(u, r), t: ([u, r]) => [u * g * r, Math.sqrt(g * r)] },
  'f-ft-lean': { L: 2, skill: 'lean-angle', kind: 'angle', p: [[4.5, 5.0], [5.0, 4.0], [3.0, 3.0], [6.0, 8.0]], f: ([v, r]) => lean(v, r), t: ([v, r]) => [90 - lean(v, r), v * v / (r * g)] },
  'f-bk-angle': { L: 3, skill: 'banking', kind: 'angle', p: [[10], [8], [14], [6]], f: ([pc]) => bankOfGrade(pc), t: ([pc]) => [pc, 90 - bankOfGrade(pc)] },
  'f-bk-design': { L: 3, skill: 'design-speed', kind: 'velocity', p: [[4.5, 30], [3.0, 40], [5.0, 30], [3.5, 40]], f: ([r, th]) => design(r, th), t: ([r, th]) => [g * r * Math.tan(th * RAD), Math.sqrt(g * r * Math.sin(th * RAD))] },
  'f-bk-off': { L: 3, skill: 'off-design', kind: 'choice', p: [[4.5, 30, 6.0], [3.0, 40, 3.0], [5.0, 30, 7.0], [3.5, 40, 3.5]], f: ([r, th, v]) => (bank(80, v, r, th).f > 0 ? 'down' : 'up'), t: () => [] },
  'f-cr-crest': { L: 4, skill: 'crest-normal', kind: 'force', p: [[80, 4.0, 8.0], [90, 5.0, 10], [75, 3.0, 5.0], [70, 4.0, 8.0]], f: ([mm, v, r]) => crestN(mm, v, r), t: ([mm, v, r]) => [mm * g, dipN(mm, v, r)] },
  'f-cr-dip': { L: 4, skill: 'compression-normal', kind: 'force', p: [[80, 4.5, 5.0], [90, 3.0, 4.0], [75, 5.0, 6.0], [70, 4.0, 4.0]], f: ([mm, v, r]) => dipN(mm, v, r), t: ([mm, v, r]) => [mm * g, crestN(mm, v, r)] },
  'f-cr-leave': { L: 4, skill: 'leave-ground', kind: 'velocity', p: [[7.0], [5.0], [10], [3.5]], f: ([r]) => leave(r), t: ([r]) => [g * r, Math.sqrt(g / r)] },
  'f-gv-force': { L: 5, skill: 'law-of-gravitation', kind: 'force', p: [['Earth', 80], ['Mars', 90], ['Moon', 75], ['Earth', 95]], f: ([b, mm]) => Gc * BODY[b].M * mm / BODY[b].R ** 2, t: ([b, mm]) => [Gc * BODY[b].M / BODY[b].R ** 2, Gc * BODY[b].M * mm / BODY[b].R] },
  'f-gv-surface': { L: 5, skill: 'surface-gravity', kind: 'velocity', p: [[0.6, 3.0, 'Mars'], [0.5, 4.0, 'Moon'], [0.7, 3.0, 'Mars'], [0.4, 5.0, 'Moon']], f: ([u, r, b]) => flatMax(u, r, gFact[b]), t: ([u, r, b]) => [flatMax(u, r), u * gFact[b] * r] },
  'f-gv-inv': { L: 5, skill: 'inverse-square', kind: 'number', p: [[5], [1.5], [2.5], [1.25]], f: ([k]) => 1 / (k * k), t: ([k]) => [1 / k, k * k] },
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
// No final round repeats a worked example's numbers.
const WORKED = { 'f-uc-acc': [[2.5, 4.0]], 'f-ft-vmax': [[0.5, 3.0]], 'f-bk-design': [[4.0, 30]], 'f-cr-crest': [[70, 5.0, 8.0]], 'f-cr-leave': [[8.0]] };
for (const [id, ws] of Object.entries(WORKED)) ok('final: ' + id + ' never repeats a worked example', FIN[id].p.every(p => ws.every(w => JSON.stringify(w) !== JSON.stringify(p))));
// The off-design rounds include both directions.
const dirs = ROUNDS.map(rd => rd['f-bk-off'].key);
ok('final: f-bk-off rounds include both "down" and "up"', dirs.includes('down') && dirs.includes('up'), dirs);

// ---------------- output ----------------
console.log('Model:');
console.log('  switchback 1 (r 2.4 m) at 3.0 m/s: a = ' + show(accC(3, 2.4)) + ' m/s², T = ' + show(period(3, 2.4)) + ' s, f = ' + show(1 / period(3, 2.4)) + ' Hz, ω = ' + show(omega(3, 2.4)) + ' rad/s');
console.log('  wheel (2.326 m) at 4.0 m/s: ' + show(4 / C29) + ' rev/s, ω = ' + show(2 * Math.PI * 4 / C29) + ' rad/s, r = ' + show(C29 / (2 * Math.PI)) + ' m');
console.log('  flat limits at μ 0.6: r 2.4 → ' + show(flatMax(mu, 2.4)) + ', r 3.4 → ' + show(flatMax(mu, 3.4)) + ', r 5.0 → ' + show(flatMax(mu, 5)) + ' m/s; μ 0.3 at 2.4 → ' + show(flatMax(0.3, 2.4)));
console.log('  9% inslope: ' + show(th3) + '°, design speed at 2.4 m ' + show(Math.sqrt(g * 2.4 * 0.09)) + ' m/s');
console.log('  berm r 3.4, 35°: design ' + show(design(3.4, 35)) + ' m/s; at 6.0 m/s f = ' + show(fast.f) + ' N down, N = ' + show(fast.N) + ' N, μ needed ' + show(fast.f / fast.N) + '; at 3.0 m/s f = ' + show(-slow.f) + ' N up; grip limit ' + show(bankMax(mu, 3.4, 35)) + ' m/s; N at design ' + show(m * g / Math.cos(35 * RAD)) + ' N');
console.log('  crest r 6 at 4.0: N = ' + show(crestN(m, 4, 6)) + ' N (' + show(crestN(m, 4, 6) / (m * g)) + ' × weight); dip r 4 at 4.0: ' + show(dipN(m, 4, 4)) + ' N (' + show(dipN(m, 4, 4) / (m * g)) + ' ×); leave r 6 ' + show(leave(6)) + ', r 2 ' + show(leave(2)) + ' m/s; N on r 2 at 4.0: ' + show(crestN(m, 4, 2)) + ' N');
console.log('  g from G, M, R: Earth ' + show(gOf('Earth')) + ', Mars ' + show(gOf('Mars')) + ', Moon ' + show(gOf('Moon')) + ' m/s²; Earth pull on 85 kg ' + show(Gc * BODY.Earth.M * 85 / BODY.Earth.R ** 2) + ' N');
console.log('  Mars: switchback limit ' + show(flatMax(mu, 2.4, 3.73)) + ' m/s (× ' + show(Math.sqrt(3.73 / 9.8)) + '), crest r 6 leave ' + show(leave(6, 3.73)) + ' m/s, weight ' + show(85 * 3.73) + ' N');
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
  switchback 1 (r 2.4 m) at 3.0 m/s: a = 3.75 m/s², T = 5.027 s, f = 0.1989 Hz, ω = 1.25 rad/s
  wheel (2.326 m) at 4.0 m/s: 1.72 rev/s, ω = 10.81 rad/s, r = 0.3702 m
  flat limits at μ 0.6: r 2.4 → 3.757, r 3.4 → 4.471, r 5.0 → 5.422 m/s; μ 0.3 at 2.4 → 2.656
  9% inslope: 5.143°, design speed at 2.4 m 1.455 m/s
  berm r 3.4, 35°: design 4.83 m/s; at 6.0 m/s f = 259.4 N down, N = 1199 N, μ needed 0.2165; at 3.0 m/s f = 293.5 N up; grip limit 8.644 m/s; N at design 1017 N
  crest r 6 at 4.0: N = 606.3 N (0.7279 × weight); dip r 4 at 4.0: 1173 N (1.408 ×); leave r 6 7.668, r 2 4.427 m/s; N on r 2 at 4.0: 153 N
  g from G, M, R: Earth 9.82, Mars 3.728, Moon 1.624 m/s²; Earth pull on 85 kg 834.7 N
  Mars: switchback limit 2.318 m/s (× 0.6169), crest r 6 leave 4.731 m/s, weight 317.1 N
Items:
  uc-acc         3.75  (acceleration)
  uc-period      5.027  (time)
  uc-freq        0.1989  (frequency)
  uc-omega       1.25  (angular velocity)
  uc-half        2.513  (time)
  uc-wide        1.8  (acceleration)
  uc-x2v         4  (number)
  uc-g           0.3827  (number)
  uc-wheel-f     1.72  (frequency)
  uc-wheel-w     10.81  (angular velocity)
  uc-wheel-r     0.3702  (length)
  kc-uc-1        2.5  (acceleration)
  kc-uc-2        0.5  (time)
  kc-uc-3        2  (angular velocity)
  ft-force       318.8  (force)
  ft-fmax        499.8  (force)
  ft-vmax        3.757  (velocity)
  ft-vmax-wide   5.422  (velocity)
  ft-ratio       1.443  (number)
  ft-lean        20.94  (angle)
  ft-lean-max    30.96  (angle)
  ft-wet         2.656  (velocity)
  kc-ft-1        4.427  (velocity)
  kc-ft-2        224  (force)
  kc-ft-3        18.08  (angle)
  bk-angle       5.143  (angle)
  bk-design-sb   1.455  (velocity)
  bk-design      4.83  (velocity)
  bk-match       25.65  (angle)
  bk-normal      1017  (force)
  bk-fast-f      259.4  (force)
  bk-fast-mu     0.2165  (number)
  bk-slow-f      293.5  (force)
  bk-vmax        8.644  (velocity)
  kc-bk-1        5.236  (velocity)
  kc-bk-2        27.03  (angle)
  kc-bk-3        6.843  (angle)
  cr-weight      833  (force)
  cr-crest       606.3  (force)
  cr-crest-x     0.7279  (number)
  cr-dip         1173  (force)
  cr-dip-x       1.408  (number)
  cr-leave       7.668  (velocity)
  cr-abrupt      4.427  (velocity)
  cr-abrupt-n    153  (force)
  cr-dip-2       6.261  (velocity)
  kc-cr-1        511  (force)
  kc-cr-2        1036  (force)
  kc-cr-3        9.391  (velocity)
  gv-earth       9.82  (acceleration)
  gv-mars        3.728  (acceleration)
  gv-moon        113.4  (force)
  gv-force       834.7  (force)
  gv-weight-mars 317.1  (force)
  gv-inv-2       0.25  (number)
  gv-inv-3       0.1111  (number)
  gv-mars-vmax   2.318  (velocity)
  gv-mars-ratio  0.6169  (number)
  gv-mars-crest  4.731  (velocity)
  kc-gv-1        354.4  (force)
  kc-gv-2        0.0625  (number)
Practice sheets: p-uc-acc 117, p-ft-vmax 143, p-bk-design 49, p-cr-crest 294, p-gv-inv 18
Final rounds:
  f-uc-acc      A 3.2 | B 8.333 | C 4.5 | D 4
  f-uc-omega    A 0.8 | B 1.667 | C 1.5 | D 0.6667
  f-uc-wheel    A 1.935 | B 2.15 | C 1.29 | D 2.58
  f-ft-force    A 256 | B 270 | C 312.5 | D 340
  f-ft-vmax     A 4.95 | B 4.537 | C 4.85 | D 4.85
  f-ft-lean     A 22.45 | B 32.53 | C 17.02 | D 24.66
  f-bk-angle    A 5.711 | B 4.574 | C 7.97 | D 3.434
  f-bk-design   A 5.046 | B 4.967 | C 5.319 | D 5.365
  f-bk-off      A down | B up | C down | D up
  f-cr-crest    A 624 | B 657 | C 600 | D 546
  f-cr-dip      A 1108 | B 1085 | C 1048 | D 966
  f-cr-leave    A 8.283 | B 7 | C 9.899 | D 5.857
  f-gv-force    A 785.6 | B 335.5 | C 121.8 | D 932.9
  f-gv-surface  A 2.591 | B 1.8 | C 2.799 | D 1.8
  f-gv-inv      A 0.04 | B 0.4444 | C 0.16 | D 0.64
Checks: 768 passed, 0 failed.
```

## A11. Sources

The brief's verified facts used here (all accessed 2026-12-12):

| # | Used for | Source |
|---|---|---|
| F1–F3, F9 | designing to reduce speed; skids and berms; minimum radii; drain dips (A4, A5; Lessons 1, 2, 4) | California State Parks, *Trails Handbook*, Chapter 6, "Mountain Bike Trail Design": https://www.parks.ca.gov/pages/1324/files/Chapter%206%20-%20Mountain%20Bike%20Trail%20Design.FINAL.02.04.19.pdf |
| F4, F5 | turn radii; insloped turns (Lessons 1–3) | USDA Forest Service, *Trail Construction and Maintenance Notebook* (0723-2806-MTDC), page 12: https://www.fs.usda.gov/t-d/pubs/htmlpubs/htm07232806/page12.htm |
| F7, F8 | grade reversals; rolling grade dips (Lesson 4) | same notebook, page 6: https://www.fs.usda.gov/t-d/pubs/htmlpubs/htm07232806/page06.htm |
| F6 | switchberm inslope and diameters; bike-park turns (Lesson 3) | IMBA Canada, "Advanced trail building: introducing the switchberm": https://imbacanada.com/advanced-trail-building-introducing-the-switchberm/ |
| F10, F12 | berms carry momentum and slow riders; short uphills (Lessons 3, 4) | IMBA Canada, "Building Excellent Downhill Trails": https://imbacanada.com/?p=74696 |
| F11 | concave turns; ups and downs manage speed (Lessons 3, 4) | IMBA Canada, "Build Twists and Turns": https://imbacanada.com/build-twists-and-turns/ |
| F13 | the 29er wheel (Lesson 1) | Michelin, "Bike Tire Sizes explained": https://www.michelinman.com/bicycle/bicycle-tips-and-advice/bike-tire-basics/bike-tire-sizes; Garmin Edge 830 manual, "Wheel Size and Circumference": https://www8.garmin.com/manuals/webhelp/edge830/EN-US/GUID-DB0BC20A-DADF-41EB-A61C-14BEC158B43C.html |
| F14 | G (Lesson 5) | NIST CODATA: https://physics.nist.gov/cgi-bin/cuu/Value?bg |
| F15–F17 | Earth, Moon, Mars (Lesson 5) | NASA NSSDC fact sheets: https://nssdc.gsfc.nasa.gov/planetary/factsheet/earthfact.html, …/moonfact.html, …/marsfact.html |
| Careers | the three occupations (A4) | O*NET OnLine: [17-2051.00](https://www.onetonline.org/link/summary/17-2051.00), [17-1012.00](https://www.onetonline.org/link/summary/17-1012.00), [19-2011.00](https://www.onetonline.org/link/summary/19-2011.00) |

R1–R2 (the UCI Pump Track Guide, the runner-up's) aren't used.

**Standards** (read 2026-12-12): AP Physics 1 course page (https://apcentral.collegeboard.org/courses/ap-physics-1/course); NGSS [HS-PS2-4](https://www.nextgenscience.org/pe/hs-ps2-4-motion-and-stability-forces-and-interactions) and [HS-PS2-1](https://www.nextgenscience.org/pe/hs-ps2-1-motion-and-stability-forces-and-interactions); CCSS [HSA-CED](https://www.thecorestandards.org/Math/Content/HSA/CED/) and [HSG-SRT](https://www.thecorestandards.org/Math/Content/HSG/SRT/) (read 2026-12-08).

**Reference text for the lab's `REFS`:** OpenStax *College Physics 2e*, chapter 6 (Uniform Circular Motion and Gravitation), as the blueprint (§2) names it. The implementer records the section links.

---

# PART B: IMPLEMENTATION REQUIREMENTS

## B1. Placement

- **Lab:** id `speed-by-design`, route `learning-lab/speed-by-design/`, on the kit's mission shell (`mountMissions`). Root class `.sbd`. MTB styling.
- **Sport:** MTB (no `sport` field). It's listed first on the five MTB Physics Unit 6 topic pages and becomes the Unit 6 card on the Physics course page. **Berm Lab stays live and listed** ("Also practise with Berm Lab" on the card and topic pages); its own home topic and skills map don't change.
- **Home topic:** `phys1.uniform-circular-motion`.
- **Each topic → its lesson route:**

| Topic | Route |
|---|---|
| `phys1.uniform-circular-motion` | `learning-lab/speed-by-design/#circle` |
| `phys1.flat-turns` | `#grip` |
| `phys1.banked-turns` | `#berm` |
| `phys1.vertical-circles` | `#crest` |
| `phys1.gravitation` | `#mars` |

- **Topic hooks:** unchanged.
- **Nothing else changes:** Berm Lab's code isn't touched.

## B2. Reuse

- **The kit:** the mission shell (`missions.js`), `ask.js` question types (quantity, number, choice, written), hints, practice sheets, the final, the artifact and the report; `kinematics.js` (`G`); `vec.js` for force components; `controls.js`; `dom.js` (`el()`, `svg()`); the floating calculator; Lock In; Fresh start.
- **Kit change 1, `quantity.js`:** two new kinds, **frequency** (Hz, rev/s = Hz, rpm = Hz ÷ 60; also "1/s") and **angular velocity** (rad/s; rpm is *not* accepted here, to keep `rev-for-rad` visible). Existing kinds and tests don't change.
- **Kit change 2, a new pure module `lesson-kit/circular.js`:** `centripetalAcc`, `period`, `frequency`, `angularVelocity`, `flatGripLimit`, `leanAngle`, `bankAngleOfGrade`, `designSpeed`, `bankForces` (friction along, normal across), `bankGripLimit`, `crestNormal`, `dipNormal`, `goLightSpeed`, `surfaceGravity`, `gravityForce`, taking g as a parameter (default `G`). It names no lab (check-site), and gets its own unit test.
- **Reference labs:** Two Bodies and Speed Without Pedals (MTB physics on the shell with quantity answers); Frame by Frame for linking to an older tool (Jump Lab).

## B3. Interactive activity requirements

| Interactive | Controls (and keyboard) | Live updates | Computed from the model | Presets | Graded? | Reduced motion |
|---|---|---|---|---|---|---|
| **Turn bench** (L1) | speed 2–8 m/s, radius 1.5–8 m (sliders with typed boxes) | top view: a dot on the arc, a velocity arrow (along) and an acceleration arrow (to the center) to scale, unlabelled; a 29er wheel spinning at v ÷ 2.326 | `circular.js` | switchback 1, the wide turn | no | static arrows, no spin |
| **Grip bench** (L2) | the three radii; μ 0.2–0.8 ("model value"); speed 2–8 m/s; mass 60–100 kg | "friction needed" vs "available" bars (unnumbered); past the limit, a straight dashed path off the turn and a hatched bar; a rider figure from behind at the lean angle | `circular.js` | switchback 1 at 3.0 m/s | no | static |
| **Bank cross-section** (L3) | bank 0–45°; radius switchberm / berm; speed 1–9 m/s | weight, normal and friction arrows to scale; friction's text label "up the slope" / "down the slope" / "none needed"; a grip-needed bar against the μ line; **"Open Berm Lab"** (new tab, with "radius 3.4 m, bank 35°" written beside it) | `circular.js`, `vec.js` | the switchberm (9%), the berm (35°) | no | static |
| **Profile bench** (L4) | crest radius and dip radius 1.5–10 m; speed 1–9 m/s | side profile; weight and normal arrows at the top and bottom; an unnumbered "× weight" bar; a "wheels light" marker and dashed leave path when N would go below 0 | `circular.js` | the Corvid crest (6 m), dip (4 m), abrupt crest (2 m) | no | static |
| **Planet switch** (L5) | Earth / Mars / Moon; distance 1–5 R | re-draws the grip bars and the profile with that g; the weight arrow shrinking as 1/d², beside an unnumbered 1/d² curve | `circular.js` with the planet's g | the three planets | no | static |

Every drawing is from the model, and no drawing decides a result. **No bench prints a number a question asks for:** bars and arrows have no value labels, and no speed limit, design speed, angle or force is shown as a number. Each interactive states its model beside it: "One point mass · steady speed · μ is a model value · arcs are model shapes · g = 9.8 m/s² (Earth)".

## B4. Progress, XP and reporting

- **Question kinds** (`speed-by-design:<kind>`, lowercase): every id in A7, the practice kinds `p-uc-acc`, `p-ft-vmax`, `p-bk-design`, `p-cr-crest` and `p-gv-inv`, and the 15 final ids.
- **Skills:** each kind maps to the full skill id of its A7 "Skill" column (`phys1.<topic>.<skill>`). Practice kinds map as their A7 row.
- **Practice keys:** generated sheets get a question key so new numbers count as new questions.
- **`content/classes/activities.mjs`:** a `SPEED_BY_DESIGN` map and the activity entry (type `lab`, status `live`, access `public`, home `phys1.uniform-circular-motion`, route, summary, objectives, stages for the five routes, tracking `{ gameId: 'speed-by-design', questions: SPEED_BY_DESIGN }`). Then `build-classes.mjs` and `build-catalog.mjs`.
- **`supabase/rewards.sql`:** a `reward_activities` row for `speed-by-design` ('Speed by Design', 'lab', 'phys1'), and `('speed-by-design.final', 'speed-by-design', 'Speed by Design: Line Reviewer', array[the 15 final ids])` in `reward_assessments`.
- **`scripts/check-site.mjs`:** the `LABS` entry (`course: 'phys1'`), the B6 disclaimers, the topic → lesson link check for all five routes, the kit-coupling list, and `circular.js` in the kit list.
- **Knowledge base:** `build-knowledge-base.mjs`, and a row in `curriculum/mtb-research/used-concepts.md` (a trail designer's turns, inslopes and grade reversals as speed controls; the same trail on Mars).
- **The report:** accuracy by lesson, slips by misconception (grouped: circles and rates · forces in turns · angles · banks · crests and dips · gravity · units), the written answers, and buttons to revisit. Slips appear once, grouped.

## B5. Visual and accessibility requirements

- **Palette:** the site's dark lab palette.
- **Art:** original line drawings: a trail plan (top view) with the Corvid Line's features, a turn cross-section, a side profile, a stick-figure rider and a simple bike, a planet disc. No photos and no brand names, so no licensing question.
- **Directions:** "up the slope" and "down the slope" are words on the arrows, not colour alone. Light/heavy is a bar with a 1 × weight mark and text.
- **Units in answer boxes:** each quantity box has a visible hint of the expected kind ("a frequency, e.g. Hz").
- Everything else per `teaching-framework.md` §5: keyboard, labels, `aria-live` feedback, reduced motion, 390 px with no sideways scroll, 44 px targets; each bench has a text description.

## B6. Disclaimers to enforce

check-site must find all five strings, word for word, in the lab:
1. "This lab works out what physics says about turns and dips. It isn't advice on how fast to ride any corner. Real grip changes with dirt, weather and tires: never use a number here to pick a speed."
2. "The turn radii and inslopes are published guidance quoted for their physics. This isn't a guide to designing or building a trail."
3. "The grip value, berm angle, crest and dip radii and speeds are model values, not measurements."
4. "The park, its trail and its team are fictional; the guidance and planet data are real and credited."
5. "The Mars and Moon comparisons change only gravity. They're a thought experiment."

**Where:**
- Disclaimer 1: every mission and the Line Review.
- Disclaimer 2: beside every published radius or inslope (Lessons 1–4) and on the Line Review.
- Disclaimer 3: beside the grip bench, bank cross-section and profile bench, and on the Line Review.
- Disclaimer 4: the opening screen and the Line Review.
- Disclaimer 5: Lesson 5, the planet switch, and the Line Review's gravity row.

## B7. Acceptance criteria

1. Every A10 value is recomputed by `scripts/test-speed-by-design.mjs` from the lab's model through `circular.js`, and matches the A10.1 script's independent formulas.
2. Every question in every lesson, practice sheet and final round is well formed: it accepts its own answer (typed with a unit, and at its three-figure rounding), rejects every trap with the right code, and no trap sits in the answer's window.
3. Units: 1.72 Hz, 1.72 rev/s and 103 rpm are all accepted for `uc-wheel-f`; 1.72 rad/s is `wrong-unit`. 10.8 rad/s for `uc-wheel-w`; 10.8 Hz is `wrong-unit`. 0.500 s for `kc-uc-2`.
4. `quantity.js`'s new kinds have unit tests, and every existing kit suite still passes.
5. All 16 unit skills are tracked: `questionKinds()` covers every skill in A2, and `activities.mjs` maps every kind.
6. The five MTB topic pages link to the five routes, Speed by Design first and Berm Lab still listed; the Physics course page's Unit 6 card is Speed by Design.
7. No bench shows a number a question asks for (B3).
8. The five disclaimers appear where B6 says, and check-site enforces them.
9. The final: 15 items, four rounds with A10's numbers, pass at 12 of 15 first tries; the `speed-by-design.final` row lists the 15 ids.
10. The Line Review prints on one Letter page in black from saved answers, with no recalculation.
11. The kit names no lab (check-site).
12. `node scripts/check-site.mjs` and every offline suite pass.
13. Accessibility: every interactive works by keyboard; feedback is announced; reduced motion shows static frames; no sideways scroll at 390 px; touch targets ≥ 44 px.

## B8. Non-goals

- **Not riding advice:** no speeds to ride, no cornering or pumping technique. The lean angle is physics, not instruction.
- **Not trail building:** no construction steps, materials, tools or crew; the guidance is quoted for its physics only (disclaimer 2).
- **Not Berm Lab rebuilt:** Berm Lab is linked, not changed or replaced.
- **No changing speed within a turn, no braking in turns, no slope along the turn, no air drag.**
- **No orbits or satellites** (beyond the inverse square); no tire grip data presented as real.
- **Not the runner-up:** the pump-track berm lab (brief R1–R2) isn't built here.

---

## Open questions for the owner (Gate B)

1. **Berm Lab: link out** (drafted) rather than rebuild it on the mission shell. Lesson 3 has its own small bank cross-section, and Berm Lab stays live and listed. OK?
2. **Grip μ = 0.6 as a labelled model value** (no published coefficient for MTB tires on dirt was found), with 0.3 as "wet". OK?
3. **The kit change:** `quantity.js` gains *frequency* and *angular velocity*, and a new `lesson-kit/circular.js` holds the formulas. OK, or keep the formulas in the lab's own `logic/` and change only `quantity.js`?
4. **The final covers 15 of 16 skills**, 3 per lesson; `speed-and-radius` is tracked in Lesson 1 only. OK, or swap `f-uc-omega` for a speed-and-radius item (leaving `angular-velocity` out of the final)?
5. **The Unit 6 card on the Physics course page** changes from Berm Lab to Speed by Design (Berm Lab moves to "Also practise with"). OK?

---

## Addendum 1: review fixes (approved 2026-12-12)

The owner approved the review's fixes and accepted its deviations (`lesson-specifications/reports/physics-u6-circular-motion-and-gravitation-review.md`) in chat: "approve the fixes and accept the deviations". The changed text is marked *(Addendum 1)* above. No key, trap or window changed, so A10's checks stand.

| Finding | Part A change | Part B / build change |
|---|---|---|
| **I1** (a misquote of F1) | A7 `ft-design`: the prompt quotes the handbook word for word, "reducing the speed of cyclists" (checked in the handbook's text). | `logic/questions.js`: the same prompt. |
| **N1** (last-figure errata) | The printed values below are corrected to the exact computation. Each stays inside its ±1% window, and each key was already computed exactly, so nothing a student sees as right or wrong changes. | None. |
| **N2** (force display) | — | Model solutions show forces of 1000 N and more to the whole newton: `bk-normal` "≈ 1017 N"; `f-cr-dip` rounds B and C "1085 N" and "1048 N". The change is in the lab's own `Q()` helper; the kit is unchanged. |

**Errata (N1):**

| Where | Printed | Exact | Correct reading |
|---|---|---|---|
| A5 (the berm at 3.0 m/s) and A7 `bk-slow-f` | 294 N | 85 × (9.8 sin 35° − (9 ÷ 3.4) cos 35°) = 293.48 N | **293 N** (294 came from rounded intermediate steps). |
| A7 `uc-half` | 2.51 s | the shown period 5.03 s ÷ 2 = 2.515 s | **2.52 s** (2.51 from the exact 5.027 s ÷ 2 is also inside the window). |
| A7 final `f-ft-lean`, round A | 22.4° | tan⁻¹(4.5² ÷ (5.0 × 9.8)) = 22.45° | **22.5°** |
| A7 final `f-bk-design`, round D | 5.37 m/s | √(9.8 × 3.5 × tan 40°) = 5.365 m/s | **5.36 m/s** |

**Deviations accepted as built:**

| Spec text | As built | Why it's accepted |
|---|---|---|
| A6 Lesson 4: "A dot rolls the profile" | The profile bench draws a still dot at the crest's top and at the dip's bottom. Everything else is built: both radius sliders, the speed slider, the three presets, the × weight bars and the "wheels light" path. | B3's table doesn't require motion, and the forces are read at those two points. |
| B2: `vec.js` for force components | The bank forces come from `circular.js`'s trigonometry (`bankForces`). | The result is the same, and `circular.js` has its own tests. |
| B3: bank 0–45° | The bank slider moves in whole degrees, and the typed box takes any value. The switchberm preset is 5°, labelled "to the nearest degree". | The exact 5.14° stays a question (`bk-angle`). |

