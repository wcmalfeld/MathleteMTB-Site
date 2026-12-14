---
slug: physics-u8-fluids-pressure-and-hydraulics
sport: mtb
stage: spec
status: approved
approved_by: owner
approved_on: 2026-12-14
approval_note: 'Gate B given in advance on 2026-12-13: "I want you to do research, implement, and review (based on your own recommendations) the next physics unit. … I approve all of your recommendations. … run with it." Approved as written under that instruction; the six open questions keep their drafted defaults (the Megavalanche named as context, the new model values, the quantity.js kinds and lesson-kit/fluids.js, a 12-item final passing at 10, the sixth disclaimer, and the Unit 8 card). The owner can still overrule any of them on return.'
previous: curriculum/mtb-research/physics-u8-fluids-pressure-and-hydraulics.md
---

# Lesson specification: Glacier to Valley

**Mathlete MTB · Physics · Unit 8: Fluids, Pressure, and Hydraulics**

> Built from the approved research brief (`previous` above). Gate A was given in advance on 2026-12-13: "I want you to do research, implement, and review (based on your own recommendations) the next physics unit. … I approve all of your recommendations. Find the most interesting mtb concept to tie in to the next unit that you can, and run with it." The brief's #1, Glacier to Valley, was approved under that instruction.
>
> **Rules:**
> - Follow `curriculum/mathlete-philosophy.md`, `curriculum/teaching-framework.md`, the physics rules in `product-specs/physicsCourseBlueprint.md` §3, and the MTB limits in `curriculum/mtb-research/README.md`: no riding, setup, trail-building or training advice.
> - Every answer is computed and checked (§A10).
> - Real-world claims come only from the brief's verified facts, cited by ID (F1–F15).
>
> **Part A is the educational content and Part B is the software requirements.** Educators review Part A; the implementer builds both.
>
> **Authoring decisions** (the owner can overrule any at Gate B):
> - **One question runs through all four lessons:** *what happens to every fluid on the bike between a glacier start at 3,330 m and a valley finish about 2,600 m below?* The tire's air, the brake's oil, the air outside and the fork's oil each get a section of the **Pressure Sheet**.
> - **The race is named as context only** (the Megavalanche, F1, F2). The team, its rider and its bike are fictional.
> - **The blueprint's brake lab lives on as Lesson 2** (the blueprint's "Hydraulic Brake Lab: Squeeze to Stop"), with one maker's published piston sizes (F8). No brake is presented as the lab's own product, and the lab names no maker.
> - **Units:** SI, with bar and psi beside kPa wherever a gauge appears (F5). Every number answer carries its unit, except the plain conversions and ratios listed in A7.
> - **The lessons follow the course map's order:** Density and Pressure → Pascal's Principle and Hydraulic Brakes → Fluid Statics, Altitude and Buoyancy → Fluid Flow and Damping.
> - **The unit has 15 skills.** All 15 appear in A2.
> - **Numbers this spec adds** (all labelled model values): a model mineral oil of 0.850 g/mL (no verified oil density was found, brief §11), the parts-box bolts' masses, a pit water tank 0.30 m deep, a 220 mm rotor's effective radius of 100 mm, and every final-round number.
> - **Number answers are accepted within ±1%** (at least ±0.01), and the lesson asks for three significant figures. Every key's three-figure rounding lands in its window (A10).
> - **The final has 12 items, three per lesson. Pass: 10 of 12** on the first try (83%, the nearest above 80%). It covers 12 of the 15 skills.
> - **The guided items use different numbers from the worked examples, no final round repeats a worked example, and no bench prints a number a question asks for** (the Soft Landings, Two Bodies and Speed by Design reviews).

---

# PART A: EDUCATIONAL CONTENT

## A1. Metadata

| Field | Value |
|---|---|
| Sport | Mathlete MTB (`mtb`) |
| Course | Physics (`phys1`) |
| Unit | 8: Fluids, Pressure, and Hydraulics |
| Lessons | 1. Start Gate (`phys1.pressure-and-density`) · 2. The Squeeze (`phys1.fluids`) · 3. The Lift (`phys1.fluid-statics`) · 4. The Fork (`phys1.fluid-flow`) |
| Module name | **Glacier to Valley.** Lab id `glacier-to-valley`. Checked 2026-12-14: no lab, lesson or file in `content/`, `learning-lab/`, `scripts/`, `docs/` or `js/` uses "glacier-to-valley", "Glacier to Valley", "Pressure Sheet", "Ardoise", "Vidal", "Sacha" or "Inès". |
| Student role | Team mechanic for **Ardoise Racing**, a fictional privateer team entering a real glacier-to-valley race. **Sacha Vidal** (fictional; they/them), the team manager, asks the questions. **Inès** (fictional; she/her) is the team's rider. |
| The data | NASA's atmosphere model (F3); gauge and absolute pressure (F4); NIST conversion factors and densities (F5, F6); water's density (F7); one maker's published brake sizes (F8); rotor sizes (F9); two suspension makers' explanations of damping (F10, F11); a contact-patch study (F12); a 29er's circumference (F13); NIST's pitch-over figure (F14); the race's altitudes (F1, F2) |
| Artifact | **Pressure Sheet:** a one-page team sheet from the student's saved answers (A9) |
| Estimated time | About 35 minutes per lesson, 20 minutes for the final and 10 for the Pressure Sheet: about 2¾ hours |
| Levels | Foundation · Application · Challenge (stored as beginner, intermediate, advanced) |

## A2. Standards and learning objectives

**What was confirmed, and where:**
- **AP Physics 1** course page (https://apcentral.collegeboard.org/courses/ap-physics-1/course), read 2026-12-14, lists "Unit 8: Fluids" (10%–15% of the multiple-choice section). The page gives no topic numbers, so it's cited by unit.
- **Common Core HSN.Q.A.1** ("Use units as a way to understand problems and to guide the solution of multi-step problems; choose and interpret units consistently in formulas"), quoted on the NGSS HS-PS3-1 page as read for Unit 7 (2026-12-12); marked "quoted via NGSS".
- **Common Core HSA-CED.A.4** ("Rearrange formulas to highlight a quantity of interest…"), as read for Unit 6 (2026-12-08).

| Lesson | Skill id | Objective (student-facing) | Standard |
|---|---|---|---|
| 1 | `phys1.pressure-and-density.density` | I can find a density from a mass and a volume, and use it to find either one. | AP Physics 1 Unit 8; [HSA-CED.A.4](https://www.thecorestandards.org/Math/Content/HSA/CED/) |
| 1 | `phys1.pressure-and-density.pressure` | I can calculate a pressure, P = F ÷ A, and use it to estimate a tire's contact patch. | AP Physics 1 Unit 8; HSA-CED.A.4 |
| 1 | `phys1.pressure-and-density.pressure-units` | I can convert a pressure between Pa, kPa, bar and psi. | HSN.Q.A.1 (quoted via NGSS); AP Physics 1 Unit 8 |
| 1 | `phys1.pressure-and-density.gauge-absolute` | I can explain gauge and absolute pressure and convert between them. | AP Physics 1 Unit 8 |
| 2 | `phys1.fluids.pascal` | I can use Pascal's principle to explain how a hydraulic brake works. | AP Physics 1 Unit 8 |
| 2 | `phys1.fluids.hydraulic-advantage` | I can find how much a hydraulic system multiplies force, from its piston areas. | AP Physics 1 Unit 8 |
| 2 | `phys1.fluids.piston-travel` | I can find how far the output pistons move, and explain the force–travel trade-off. | AP Physics 1 Unit 8 |
| 2 | `phys1.fluids.brake-chain` | I can follow a brake from the lever to the pads, the rotor and the tire. | AP Physics 1 Units 2, 5 and 8 |
| 3 | `phys1.fluid-statics.pressure-depth` | I can use P = P₀ + ρgh and say when it works. | AP Physics 1 Unit 8; HSA-CED.A.4 |
| 3 | `phys1.fluid-statics.altitude` | I can find the air pressure at an altitude and what it does to a tire gauge. | AP Physics 1 Unit 8; HSN.Q.A.1 (quoted via NGSS) |
| 3 | `phys1.fluid-statics.buoyancy` | I can use Archimedes' principle to find a part's volume and density. | AP Physics 1 Unit 8 |
| 4 | `phys1.fluid-flow.continuity` | I can use A₁v₁ = A₂v₂ to find how fast a fluid moves through a narrow opening. | AP Physics 1 Unit 8 |
| 4 | `phys1.fluid-flow.viscosity` | I can explain viscosity and how it changes a fluid's flow. | AP Physics 1 Unit 8 |
| 4 | `phys1.fluid-flow.damper-flow` | I can explain how a damper uses oil flowing through ports, and why its force rises with shaft speed. | AP Physics 1 Unit 8 |
| 4 | `phys1.fluid-flow.bernoulli` | I can explain, without numbers, why a faster-moving fluid has a lower pressure. | AP Physics 1 Unit 8 |

All 15 skills of the unit appear.

## A3. Prerequisite knowledge

| Needed | Taught in | How Glacier to Valley helps a student who lacks it |
|---|---|---|
| Area of a circle, πr², from a diameter | Geometry Unit 7 (Wheel Bench), Unit 8 (Runoff) | Lessons 2 and 4 draw the piston as a circle with its diameter, halve it, then square. |
| Volume and unit conversions (cm², m², cm³, mL) | Geometry Unit 8 (Runoff); Algebra 1 Unit 1 | Lesson 1 shows a 1 m square split into 100 × 100 cm squares, and 1 cm³ = 1 mL. |
| Force, weight = mg, ΣF = ma | Physics Unit 3 | Lessons 1 and 2 draw the free-body diagram first. |
| Torque, τ = rF; force at the tire = τ ÷ r | Physics Unit 7 (Assist Mode) | Lesson 2 draws the rotor, the pads and the tire as levers about the hub. |
| Ratios and proportional reasoning | Algebra 1 Unit 3 | Lessons 2 and 4 write every ratio as "big ÷ small" and ask which way it goes before multiplying. |
| Exponents on a calculator | Algebra 1 (Project Evolve) | Lesson 3 works the NASA formula step by step, bracket first. |

## A4. Real-world sport context

**The scenario.** Ardoise Racing (fictional) has entered a real glacier-to-valley race. Its team manager, Sacha Vidal (fictional), hands the student, the new team mechanic, a blank team sheet: *"Inès starts on a glacier at 3,330 m and finishes about 2,600 m lower. Everything on her bike that's full of air or oil changes on the way. Fill in the Pressure Sheet: what the tires, the brakes, the air and the fork are doing, top to bottom."*

**What's real (from the brief):**
- **The race:** "Since 1995, thousands of riders have taken to the Pic Blanc every year, in all weathers! With a Mass Start at 3330 metres above sea level on the Sarenne glacier, and a finish at Allemond 2600 metres below, this DH Marathon is the longest and craziest race in the world." (F1). "The Pic Blanc cable car runs to the starting point at the mountain station at 3,330 metres and ends in Allemond at an altitude of 700 metres"; the snow section "measures between three and four kilometres"; the first race in 1995 had "400 downhill racers taking part in a spectacular mass start", and today "between 1,500 and 2,000 cyclists take part … every year" (F2). The race is the Megavalanche at Alpe d'Huez, named only as context.
- **The air:** NASA's model, T = 15.04 − 0.00649h and p = 101.29 × [(T + 273.1) ÷ 288.08]^5.256 (kPa, °C, h in m), for the troposphere up to 11,000 m, "developed from atmospheric measurements that were averaged and curve fit" (F3).
- **Gauges:** "Gauge pressure is the pressure relative to atmospheric pressure"; "Absolute pressure is the sum of gauge pressure and atmospheric pressure"; "If your tire gauge reads 34 psi … the absolute pressure is 34 psi plus 14.7 psi … or 48.7 psi" (F4).
- **Units and densities:** 1 bar = 100 kPa and 1 atm = 101.325 kPa exactly; 1 psi = 6.894 757 kPa; 1 g/cm³ = 1000 kg/m³ (F5). Aluminium 2.699, titanium 4.540 and iron 7.874 g/cm³ (F6); water "roughly 1 gram per milliliter" (F7).
- **The brake:** one maker's mountain-bike brake has "a 65 mm lever and a 9 mm floating piston, a configuration developed to efficiently convert lever force into hydraulic pressure"; "The four 18 mm pistons provide high braking force"; its rotors are 200 and 220 mm (F8). Published rotor sizes run from 140 to 220 mm (F9). No maker is named in the lab.
- **The fork:** "the size of the orifice directly affects how much oil can get through at a given pressure"; "As you increase Velocity, you also increase Force" (F10). "High speed and low speed refers to how fast the shaft of the damper inside your fork or shock is moving"; low-speed damping is "usually controlled by using an orifice valve", and high-speed damping "controls oil flow through shims that block ports on the piston" (F11).
- **The tire's footprint:** a study of bicycle tires found "significant impacts of tire type, width, inflation pressure and vertical load on the contact patch shape" (F12). A 29 × 2.3 tire is 2,326 mm around (F13).
- **Pitch-over:** NIST's 1975 test bicycles pitched over at about 0.70 g (F14).
- NASA, NIST, USGS, OpenStax, the researchers and the race are named only as sources or context.

**Modeling assumptions (from the brief):**
- **A1:** g = 9.8 m/s².
- **A2:** contact patch ≈ load ÷ gauge pressure, a simplification; the lesson says so and quotes F12.
- **A3:** rider and bike 100 kg (980 N), 40 / 60 front / rear standing still.
- **A4:** a tire reading of 1.80 bar set in the valley, "a number for the physics, not a recommended pressure".
- **A5:** NASA's average day; weather ignored.
- **A6:** valley 700 m, start 3,330 m; "about 2,600 m below" in words.
- **A7:** the tire's volume and temperature stay the same on the lift, so its absolute pressure doesn't change. Temperature is Unit 9's.
- **A8:** air density near the valley 1.15 kg/m³.
- **A9:** the bolts treated as pure titanium or iron; water 1.00 g/cm³.
- **A10:** lever ratio 4 : 1; a model finger force of 100 N.
- **A11:** pad friction μ = 0.4, two pads, effective radius 90 mm on a 200 mm rotor.
- **A12:** incompressible oil, no losses or flex.
- **A13:** a model damper: a 16 mm piston, four 1.5 mm ports, shaft speeds 0.2 and 2 m/s.
- **A14:** tire radius 2.326 ÷ 2π = 0.370 m.
- **Spec model values (A10):** a model mineral oil 0.850 g/mL; a 220 mm rotor's effective radius 100 mm; a pit water tank 0.30 m deep; the parts-box bolts.

**Careers** (brief §8, O*NET):
- **Bicycle repairers:** "Repair and service bicycles"; "Install and adjust brakes and brake pads" (F15).
- **Mechanical engineers:** "Perform engineering duties in planning and designing tools, engines, machines, and other mechanically functioning equipment".
- Named once, on the completion screen and on the Pressure Sheet.

**Fictional elements:** Ardoise Racing, Sacha Vidal, Inès, the team bike, the Pressure Sheet, the mechanic role, the parts-box bolts and spacer, the model oil, the pit tank, the model damper, and every mass, force and pressure the lab chooses.

**Disclaimers** (the brief's §10 word for word, plus a sixth for the fictional team and the brake sizes; B6):
1. "Tire pressures, lever forces and damper sizes here are numbers for physics. They aren't recommended settings for any bike."
2. "This lab works out what physics says about braking. It isn't advice on how to brake or ride. Never test how hard a bike can stop."
3. "Never open, bleed or adjust a real brake or damper from this lab; brake and suspension service belongs to a trained mechanic following the maker's instructions."
4. "The Megavalanche is a real race, named only to set the scene; the team and rider are fictional, and the lab has no connection to the race."
5. "The tire's contact patch here is a simplified estimate; real patches depend on the tire too. The air pressures are NASA's average-day model."
6. "The brake's piston sizes come from one maker's published brake and are used as numbers; the oil, the bolts and the damper are model values."

## A5. The central model

**The bike and rider** (A3, A14): 100 kg, weight 980 N; front 392 N, rear 588 N. Tire radius 0.370 m.

**The tire** (A4, A7): set to 1.80 bar = 180 kPa gauge in the valley.

**The air** (F3, A5, A6): valley 700 m, start 3,330 m; mid-station 1,860 m (worked example only).

**The brake** (F8, A10–A12): finger 100 N × lever 4 = 400 N on a 9 mm master piston; two 18 mm caliper pistons per side (four in all); μ = 0.4 on two pads at 90 mm on a 200 mm rotor.

**The damper** (A13): a 16 mm piston, four 1.5 mm ports.

**The formulas:**

| Quantity | Formula |
|---|---|
| Density | ρ = m ÷ V; 1 g/cm³ = 1 g/mL = 1000 kg/m³ |
| Pressure | P = F ÷ A; 1 Pa = 1 N/m²; 1 N/mm² = 1 MPa |
| Units | 1 bar = 100 kPa; 1 psi = 6.895 kPa; 1 atm = 101.325 kPa (F5) |
| Contact patch (model) | A ≈ load ÷ gauge pressure (A2) |
| Gauge and absolute | P_abs = P_gauge + P_atm (F4) |
| Air at altitude (F3) | T = 15.04 − 0.00649h; p = 101.29 × [(T + 273.1) ÷ 288.08]^5.256 kPa |
| A sealed tire moved (A7) | P_abs fixed, so gauge₂ = gauge₁ + p_atm,1 − p_atm,2 |
| Depth | P = P₀ + ρgh (ρ constant) |
| Pascal | the same pressure everywhere in a still, enclosed fluid; F_out = F_in × A_out ÷ A_in |
| Piston travel | volume in = volume out: s_out = s_in × A_in ÷ (total A_out) |
| Brake chain | clamp = P × A per side; pad friction = 2μ × clamp; rotor torque = friction × r_pad; tire force = torque ÷ r_tire; a = F ÷ m |
| Buoyancy | F_b = ρ_fluid V g; V = (mass in air − apparent mass in water) ÷ ρ_water |
| Continuity | A₁v₁ = A₂v₂; flow rate Q = Av |
| Bernoulli (qualitative) | along a flow, where the fluid moves faster its pressure is lower |

**The Pressure Sheet's numbers** (A10 recomputes each):

| Check | Result |
|---|---|
| Air, valley (700 m) | 10.50 °C, **93.28 kPa** |
| Air, start (3,330 m) | −6.57 °C, **67.31 kPa**; difference **25.97 kPa** (3.77 psi) |
| Air, mid-station (1,860 m; worked example) | 2.97 °C, 80.98 kPa |
| The tire on the lift | 180 kPa gauge + 93.28 = **273.3 kPa absolute**; at the top it reads **206.0 kPa = 2.06 bar** |
| Contact patches at 180 kPa | rear **32.7 cm²**, front **21.8 cm²** |
| ρgh in air (ρ 1.15) | **1.13 kPa per 100 m** (NASA's model: 1.12 kPa between 700 and 800 m); over 2,630 m **29.6 kPa** vs the model's 26.0 |
| Brake areas | master **63.6 mm²**, each caliper piston **254 mm²**; ratio 4 per piston, 8 per side, 16 for all four |
| Brake chain | 400 N → **6.29 MPa** (62.9 bar) → 1,600 N per piston → **3,200 N clamp per side** → **2,560 N** pad friction → **230 N·m** → **622 N** at the tire → **6.22 m/s²** (0.635 g), under F14's 0.70 g |
| Travel | 8.0 mm of master stroke pushes 509 mm³; each caliper piston moves **0.500 mm** (1 mm per 16 mm) |
| Buoyancy | a 90.80 g bolt reading 70.80 g in water: 20.0 cm³, **4.54 g/cm³** (titanium); a 157.5 g bolt reading 137.5 g: **7.88 g/cm³** (iron/steel) |
| Damper | piston 201 mm², ports 7.07 mm², ratio **28.4**; oil at **5.69 m/s** (shaft 0.20 m/s) and **56.9 m/s** (2.0 m/s) |

**What's physically meaningful:** every pressure, area, force and speed is positive; a gauge can read below zero only if the tire is below the air around it (no item goes there). The ρgh line and NASA's curve agree near the valley and part company as the air thins.

**What the model leaves out** (said beside the benches): the tire's casing and tread (F12), the summit's cold (Unit 9), weather, oil compressing, hoses swelling, seal drag, pad wear, brake heat, the damper's shims and valves, and how real damping force grows with speed (F10 says only that it does).

## A6. Lessons: progressive teaching sequence

Every lesson ends with a written reflection, saved for the tutor and printed on the Pressure Sheet.

### Lesson 1: Start Gate (`phys1.pressure-and-density`)

1. **Hook:** "Sacha points at the tire gauge. '1.80 bar. A rider from the US team says 26 psi. The French timer says 180 kPa. Same thing? And how much rubber is actually touching the snow?' The student's first job: the tire's numbers."
2. **Objectives:** `density`, `pressure`, `pressure-units`, `gauge-absolute`.
3. **Concepts and explanations:**
   - **Pressure is force spread over area.**
     - *Simple:* P = F ÷ A, in pascals (N/m²). A kilopascal is 1000 Pa.
     - *Advanced:* the same force on a smaller area is a bigger pressure. That's why a knife cuts and a wide tire floats.
     - *Common errors:* `multiplied`, `cm2-not-m2` (cm² used as m²), `units-skipped`.
   - **The contact patch, a first estimate.**
     - *Simple:* a tire at gauge pressure P carrying a load F touches the ground over about F ÷ P (A2): the air pushes the ground with about the same force that the load pushes down.
     - *Advanced:* real patches also depend on the tire type, width and casing (F12). This is a first estimate, and the lesson says so.
     - *Common errors:* `swapped-wheels`, `whole-weight`.
   - **Units of pressure.**
     - *Simple:* 1 bar = 100 kPa; 1 psi = 6.895 kPa; 1 atm = 101.325 kPa (F5).
     - *Common errors:* `inverted-conversion`, `same-value`, `pa-for-kpa`, `kpa-for-bar`.
   - **Gauge and absolute.**
     - *Simple:* a gauge reads how far the inside is above the air outside. Absolute = gauge + air pressure (F4: 34 psi + 14.7 = 48.7 psi).
     - *Advanced:* a flat tire reads 0 on a gauge, but the air inside still pushes at about 1 atm.
     - *Common errors:* `subtracted`, `same-value`.
   - **Density.**
     - *Simple:* ρ = m ÷ V, in g/cm³ (= g/mL) or kg/m³. Aluminium 2.70, titanium 4.54, iron 7.87 g/cm³ (F6); water about 1 (F7).
     - *Common errors:* `inverted-rate`, `multiplied`.
4. **Predict first:** "Let some air out of a tire carrying the same load. The contact patch gets… bigger / smaller / stays the same." Revealed on the patch bench.
5. **Worked examples: a different bike.**
   - **Patch:** 770 N at 220 kPa gauge → 770 ÷ 220 000 = 0.003 50 m² = **35.0 cm²**.
   - **Units:** 2.2 bar = 220 kPa → 220 ÷ 6.895 = **31.9 psi**.
   - **Density:** a 22.4 g part of 8.00 cm³ → **2.80 g/cm³**.
6. **Interactive activity: the patch bench.**
   - A side view of a tire on the ground and a top view of its footprint. Controls: load (300–800 N, "model value") and gauge pressure (1.2–2.6 bar, "a number for the physics"), with a kPa / bar / psi switch for the dial's scale.
   - The footprint is drawn to scale with a 1 cm grid behind it; the grid has no total printed.
   - A "gauge vs absolute" toggle adds the outside air as a second bar beside the gauge bar.
   - **Discovery:** halve the pressure and the footprint doubles; add load and it grows.
7. **Guided practice:** `sg-bar-kpa`, `sg-psi`, `sg-psi-bar`, `sg-pressure`, `sg-patch`, `sg-patch-front`, `sg-wide`, `sg-flat`, `sg-abs`, `sg-oil`, `sg-al`, `sg-kgm3`, `sg-ti-mass`, `sg-write` (A7).
8. **Knowledge check:** `kc-sg-1`, `kc-sg-2`, `kc-sg-3`, `kc-sg-4`.
9. **Independent practice:** **"Patch table"** (`p-sg-patch`): load 400–700 N (steps of 50) × gauge 140–240 kPa (steps of 20): the patch in cm². 42 sheets.
10. **Completion:** badge **Gauge Reader**.

### Lesson 2: The Squeeze (`phys1.fluids`)

1. **Hook:** "Sacha squeezes the brake lever with two fingers. 'That's about 100 newtons of finger. 2,600 metres of descent, and this is what slows her down. How does a squeeze that small stop a rider and a bike?'"
2. **Objectives:** `pascal`, `hydraulic-advantage`, `piston-travel`, `brake-chain`.
3. **Concepts and explanations:**
   - **Pascal's principle.**
     - *Simple:* push on a trapped liquid and the pressure rises by the same amount everywhere in it. The master piston makes the pressure; every caliper piston feels it.
     - *Advanced:* the pressure is the same, but the force on each piston is P × its area, so bigger pistons push harder.
     - *Common errors:* `mpa-for-kpa` (1 N/mm² read as 1 kPa), `diameter-for-radius`, `circumference-for-area`.
   - **Hydraulic advantage.**
     - *Simple:* F_out = F_in × A_out ÷ A_in. The published brake's pistons (9 mm master, 18 mm caliper, F8) have twice the diameter, so four times the area: each caliper piston pushes 4 × as hard.
     - *Advanced:* two pistons per side push one pad, so the clamp per side is 8 × the master force; with the 4 : 1 lever (A10), 32 × the finger.
     - *Common errors:* `diameter-ratio` (2, not 4), `ratio-upside-down`, `one-piston`, `both-sides`, `forgot-lever`.
   - **There's no free lunch: travel.**
     - *Simple:* the oil the master piston pushes out has to go somewhere: volume in = volume out. With 16 × the area in all, the caliper pistons move 1/16 as far.
     - *Advanced:* force × distance is the same in and out (no losses, A12): the brake trades travel for force. Air in the line would squash instead of passing the push on, so the model needs an incompressible fluid.
     - *Common errors:* `forgot-distance`, `wrong-piston`, `one-piston`, `ratio-upside-down`.
   - **From pads to tire.**
     - *Simple:* the pads squeeze the rotor; friction = μ × clamp on each of two pads (A11). That friction, at the pads' radius, is a torque on the wheel; the tire's force = torque ÷ the tire's radius.
     - *Advanced:* the rotor's pad radius is smaller than the tire's, so the chain gives back some force at the end: the bike's deceleration is a = F ÷ m.
     - *Common errors:* `one-pad`, `divided`, `circumference-for-radius`, `g-for-ms2`, `rotor-edge`.
4. **Predict first:** "Swap the master piston for a smaller one. The clamp force… goes up / goes down / stays the same. The lever's travel to clamp the pads… goes up / goes down / stays the same." Revealed on the brake bench.
5. **Worked example: a different brake.**
   - **Given:** a model finger force of 80 N, a 5 : 1 lever, a 10 mm master piston, two 25 mm caliper pistons per side.
   - **Push:** 80 × 5 = 400 N. **Master area:** π × 5² = 78.5 mm². **Pressure:** 400 ÷ 78.5 = **5.09 N/mm² = 5.09 MPa**.
   - **Each caliper piston:** π × 12.5² = 491 mm²; 400 × 491 ÷ 78.5 = **2,500 N** (area ratio 6.25 = 2.5²).
   - **In context:** the force grew 6.25 times; the pistons move 1/6.25 as far for each piston (and less again, shared between two).
6. **Interactive activity: the brake bench.**
   - A cut-away of lever, hose and caliper. Controls: finger force (50–150 N, "model value"), lever ratio (3 : 1 to 5 : 1), master piston (8–12 mm), caliper piston (14–22 mm).
   - Squeezing animates the lever, the oil and the pistons. Force arrows are drawn to scale, unnumbered; a pressure bar fills the hose the same height everywhere (Pascal).
   - A travel strip shows the master stroke and the pad's movement magnified 10 ×, unnumbered.
   - The model is stated beside it: "Sizes from one maker's published brake · lever 4 : 1 and finger 100 N are model values · no losses".
   - **Discovery:** bigger caliper pistons or a smaller master piston mean more force and less pad travel.
7. **Guided practice:** `sq-push`, `sq-master-area`, `sq-pressure`, `sq-pascal`, `sq-caliper-area`, `sq-ratio`, `sq-piston-f`, `sq-clamp`, `sq-ma`, `sq-air`, `sq-volume`, `sq-travel`, `sq-friction`, `sq-torque`, `sq-tire`, `sq-decel`, `sq-po`, `sq-220`, `sq-write` (A7).
8. **Knowledge check:** `kc-sq-1`, `kc-sq-2`, `kc-sq-3`, `kc-sq-4`.
9. **Independent practice:** **"Clamp table"** (`p-sq-clamp`): finger 60–140 N (steps of 20) × lever 3, 4, 5 × master 8, 9, 10 mm, with two 18 mm caliper pistons per side: the clamp per side. 45 sheets.
10. **Completion:** badge **Force Multiplier**.

### Lesson 3: The Lift (`phys1.fluid-statics`)

1. **Hook:** "Inès rides the cable car up with her bike. At the top, Sacha checks the tire: '2.06 bar? I set it to 1.80 in the valley, and nobody touched it.' Which is right, the gauge or Sacha?"
2. **Objectives:** `pressure-depth`, `altitude`, `buoyancy`.
3. **Concepts and explanations:**
   - **Pressure under a fluid.**
     - *Simple:* the deeper you are in a fluid, the more fluid is above you: P = P₀ + ρgh. In water, 10 m adds about 98 kPa.
     - *Advanced:* the formula needs a constant density. Water barely compresses, so it works for water at any depth here. Air thins as you go up, so for air it only works over a short height.
     - *Common errors:* `forgot-g`, `pa-for-kpa`, `gauge-for-absolute`.
   - **The air at altitude.**
     - *Simple:* we live at the bottom of an ocean of air. Climb, and there's less air above you, so less pressure. NASA's model (F3) gives it for any height up to 11 km.
     - *Advanced:* ρgh in air (A8) matches the model over 100 m but overshoots over the whole 2,630 m, because the air at the top is thinner: a model's limits, seen in numbers.
     - *Common errors:* `sea-level`, `added`, `forgot-start`, `model-for-rhogh`, `wrong-height`.
   - **What the tire gauge does on the lift.**
     - *Simple:* the tire is sealed, so its absolute pressure stays the same (A7). The air outside drops, so the gauge, which reads the difference, goes up.
     - *Advanced:* the summit is about 17 °C colder in NASA's model, which would lower the tire's pressure a little: that's gas laws, Unit 9, and this lesson holds temperature fixed.
     - *Common errors:* `wrong-direction`, `absolute-for-gauge`, `same-value`, `kpa-for-bar`.
   - **Archimedes and the parts box.**
     - *Simple:* a part under water is pushed up by the weight of the water it moves aside. Weigh it in air, then hanging in water: the difference is the water's mass, and water is 1.00 g/cm³ (A9), so it's the part's volume.
     - *Advanced:* mass ÷ volume gives the density, and F6's table names the metal.
     - *Common errors:* `air-mass`, `apparent-mass`, `inverted-rate`, `mass-for-force`, `g-not-kg`.
4. **Predict first:** "A tire set in the valley rides the lift to 3,330 m. At the top, its gauge reads… higher / lower / the same." Revealed on the lift ride.
5. **Worked examples:**
   - **The mid-station (1,860 m):** T = 15.04 − 0.00649 × 1860 = 2.97 °C; p = 101.29 × (276.07 ÷ 288.08)^5.256 = **81.0 kPa**. A tire set to 200 kPa gauge at the valley (93.28 kPa) reads 200 + 93.28 − 80.98 = **212 kPa** there.
   - **A plastic clip:** 14.0 g in air, 4.0 g hanging in water → 10.0 g of water moved aside = 10.0 cm³ → **1.40 g/cm³**.
6. **Interactive activity: the lift ride.**
   - A mountain profile from 700 m to 3,330 m with a cable car. Control: the car's altitude (drag, or arrow keys in 100 m steps).
   - Two dials ride with it: the outside air and the tire's gauge, both unnumbered. A graph shows NASA's curve and the ρgh straight line from the valley; they part as the car climbs.
   - **Parts box:** three bolts and a spring scale. "Weigh in air" and "lower into water" show the scale's reading (the given data); the student does the rest.
   - **Discovery:** the gauge climbs as the air drops, while the absolute bar stays put.
7. **Guided practice:** `lf-t-valley`, `lf-p-valley`, `lf-p-top`, `lf-drop`, `lf-why`, `lf-abs`, `lf-top-gauge`, `lf-top-bar`, `lf-cold`, `lf-rhogh`, `lf-rhogh-long`, `lf-limit`, `lf-tank`, `lf-tank-abs`, `lf-buoy-v`, `lf-buoy-rho`, `lf-which`, `lf-buoy-f`, `lf-steel`, `lf-write` (A7).
8. **Knowledge check:** `kc-lf-1`, `kc-lf-2`, `kc-lf-3`, `kc-lf-4`.
9. **Independent practice:** **"Lift table"** (`p-lf-gauge`): a gauge set at 1.4–2.4 bar (steps of 0.2) at 500, 700 or 900 m, read at 2,000, 2,500 or 3,330 m (NASA's model): the new gauge in bar. 54 sheets.
10. **Completion:** badge **Summit Reader**.

### Lesson 4: The Fork (`phys1.fluid-flow`)

1. **Hook:** "Sacha holds up a model damper, cut in half. 'Hit a rock at speed and the fork's piston shoves oil through holes smaller than a pencil lead. How fast is that oil going, and why does a faster hit push back harder?'"
2. **Objectives:** `continuity`, `viscosity`, `damper-flow`, `bernoulli`.
3. **Concepts and explanations:**
   - **Continuity.**
     - *Simple:* oil can't pile up or vanish, so the volume per second through the piston equals the volume per second through the ports: A₁v₁ = A₂v₂. A small opening means fast oil.
     - *Advanced:* the flow rate Q = Av, in m³/s or cm³/s.
     - *Common errors:* `ratio-upside-down`, `one-port`, `diameter-ratio`, `diameter-for-radius`, `unit-slip`.
   - **Viscosity.**
     - *Simple:* how much a fluid resists flowing: honey more than water. A more viscous oil needs more push to move through the same port at the same speed.
     - *Common errors:* treating viscosity as density.
   - **How a damper damps.**
     - *Simple:* the orifice's size sets how much oil gets through at a given pressure (F10). Push the shaft faster and the oil must go faster through the same ports, which takes more pressure: "As you increase Velocity, you also increase Force" (F10).
     - *Advanced:* "high speed" and "low speed" mean the shaft's speed, not the bike's (F11); low speed is controlled by an orifice, high speed by shims over ports (F11). How fast the force grows isn't in the sources; the bench shows only that it does.
   - **Bernoulli, without numbers.**
     - *Simple:* where a flowing fluid speeds up, its pressure drops. The oil racing through a port is at a lower pressure than the slow oil above the piston.
4. **Predict first:** "Close one of the four ports. At the same shaft speed, the oil in the other three goes… faster / slower / the same." Revealed on the damper bench.
5. **Worked example: a different damper.** A 20 mm piston at 1.0 m/s pushes oil through two 2.0 mm ports: area ratio 314.2 ÷ 6.28 = 50 → **50.0 m/s**.
6. **Interactive activity: the damper bench.**
   - A cut-away damper. Controls: shaft speed (0.1–3.0 m/s, "model"), ports open (1–4), oil thin / thick.
   - Oil particles move at speeds in the continuity ratio (slowed for the screen), unnumbered. A force bar grows with speed (labelled "illustrative: F10 says the force rises with speed; the bar's shape is not measured").
   - A side panel with two pressure tubes on a pipe that narrows shows the lower pressure where the flow is faster (Bernoulli, qualitative).
   - **Discovery:** fewer ports or a faster shaft both make faster oil; thicker oil needs more force.
7. **Guided practice:** `fk-piston-a`, `fk-port-a`, `fk-ratio`, `fk-slow`, `fk-fast`, `fk-q`, `fk-three`, `fk-viscosity`, `fk-thick`, `fk-force`, `fk-shaft`, `fk-orifice`, `fk-bernoulli`, `fk-write` (A7).
8. **Knowledge check:** `kc-fk-1`, `kc-fk-2`, `kc-fk-3`.
9. **Independent practice:** **"Port table"** (`p-fk-flow`): a 14, 16 or 18 mm piston × 3, 4 or 5 ports of 1.5 mm × shaft speed 0.5–3.0 m/s (steps of 0.5): the oil's speed. 54 sheets.
10. **Completion:** badge **Flow Tracer**.

## A7. Question bank (every question)

- **Number answers** are typed with their unit. They're accepted within ±1% (at least ±0.01) in any unit of the right kind: Pa, kPa, MPa, bar, psi, atm, N/m² and N/mm² are one kind (pressure); m², cm² and mm² area; m³, cm³, mm³, mL and L volume; g/cm³, g/mL, kg/m³ and kg/L density; N force; N·m torque; m/s and km/h velocity; m/s² acceleration; mm and m length; g and kg mass (B2). The prompt asks for three significant figures where the answer isn't exact.
- **"Number" items** are plain numbers: unit conversions where typing the given value with a unit would otherwise be "right" (`sg-bar-kpa`, `sg-psi`, `sg-psi-bar`, `sg-kgm3`, `lf-top-bar`, `kc-sg-2`), ratios (`sq-ratio`, `sq-ma`, `fk-ratio`, `kc-sq-2`), a temperature (`lf-t-valley`, in °C) and a flow rate (`fk-q`, in cm³/s).
- **Missing units** get "Add the unit (for example kPa)." and aren't counted as a try. **A unit of the wrong kind** is wrong, code `wrong-unit` (180 N for a pressure).
- **Rounded model values:** where a prompt shows a rounded value (63.6 mm², 230.4 N·m, 622 N, 93.28 kPa, 273.3 kPa, 2.94 kPa, 28.4), the key is computed from the value shown, and A10 checks it's inside the exact key's window.
- Every drawing an item refers to is on screen with it. Choice options are shuffled; the right one is listed first here.
- Every prompt citing a real number names its source on screen ("NASA's atmosphere model", "one maker's published brake").

### Lesson 1: Start Gate

| ID | Skill | Level | Type | Prompt | Answer | Hints 1 → 3 | Solution | Traps (value → code → feedback) |
|---|---|---|---|---|---|---|---|---|
| `sg-bar-kpa` | pressure-units | Foundation | number | Sacha's gauge reads 1.80 bar (a number for the physics, not a setting). 1 bar = 100 kPa (F5). How many kPa? | 180 | 1. One bar is 100 kPa. 2. Multiply. 3. 1.80 × 100. | 1.80 × 100 = 180 kPa. | 1.8 → `same-value` → "Convert: × 100." · 0.018 → `inverted-conversion` → "Bar to kPa is × 100, not ÷." · 180000 → `pa-for-kpa` → "That's pascals. The question asks for kPa." |
| `sg-psi` | pressure-units | Foundation | number | 180 kPa in psi? 1 psi = 6.895 kPa (F5). | 26.1 | 1. A psi is bigger than a kPa. 2. Divide by 6.895. 3. 180 ÷ 6.895. | 180 ÷ 6.895 ≈ 26.1 psi. | 1241 → `inverted-conversion` → "Fewer psi than kPa: divide." · 180 → `same-value` |
| `sg-psi-bar` | pressure-units | Application | number | A rider's gauge reads 30 psi. In bar? | 2.07 | 1. psi → kPa first. 2. 30 × 6.895 kPa. 3. ÷ 100 for bar. | 30 × 6.895 = 206.8 kPa = 2.07 bar. | 4.35 → `inverted-conversion` · 207 → `kpa-for-bar` → "That's kPa. ÷ 100 for bar." |
| `sg-pressure` | pressure | Foundation | quantity | Inès and the bike put 588 N on the rear tire (60% of a model 980 N). If that sat on 30.0 cm² of ground, the average pressure? | 196 kPa | 1. P = F ÷ A. 2. 30.0 cm² = 0.003 00 m². 3. 588 ÷ 0.003 00 Pa. | 588 ÷ 0.003 00 = 196 000 Pa = 196 kPa. | 17.6 kPa → `multiplied` → "Pressure is force ÷ area." · 0.0196 kPa → `cm2-not-m2` → "Turn cm² into m² first (÷ 10 000)." |
| `sg-patch` | pressure | Application | quantity | The model patch: area ≈ load ÷ gauge pressure (A2). 588 N at 180 kPa. The rear patch, in cm²? | 32.7 cm² | 1. A = F ÷ P. 2. 180 kPa = 180 000 Pa. 3. m² × 10 000 = cm². | 588 ÷ 180 000 = 0.003 27 m² = 32.7 cm². | 3.27 → `units-skipped` → "Pressure in Pa (× 1000), area from m² to cm² (× 10 000)." · 106 → `multiplied` |
| `sg-patch-front` | pressure | Application | quantity | The front tire carries the other 40%, 392 N, at the same 180 kPa. Its patch? | 21.8 cm² | 1. Front load: 980 − 588. 2. A = F ÷ P. 3. 392 ÷ 180 000 m². | 0.002 18 m² = 21.8 cm². | 32.7 → `swapped-wheels` → "That's the rear." · 54.4 → `whole-weight` → "Only the front's share." |
| `sg-wide` | pressure | Foundation | choice | Same load, lower gauge pressure. The model's patch is… | bigger: A = F ÷ P | 1. Look at A = F ÷ P. 2. P is in the bottom. 3. Smaller bottom, bigger answer. | Lower P → bigger A. | smaller / the same / it depends only on the load → "A = F ÷ P: lower P, bigger A." |
| `sg-flat` | gauge-absolute | Foundation | choice | A tire with its valve open reads 0 on the gauge. The air inside pushes with… | about the air pressure outside, roughly 1 atm | 1. What does a gauge measure? 2. The difference from outside. 3. Zero difference. | Gauge 0 means absolute = atmospheric (F4). | nothing at all / 1.80 bar / a negative pressure → "A gauge reads inside minus outside." |
| `sg-abs` | gauge-absolute | Foundation | quantity | At sea level (101.325 kPa), a gauge reads 200 kPa. The absolute pressure? | 301 kPa | 1. Absolute = gauge + air. 2. 200 + 101.325. 3. kPa. | 301.3 kPa (F4). | 98.7 → `subtracted` → "Add the air pressure." · 200 → `same-value` |
| `sg-oil` | density | Foundation | quantity | A model mineral oil: 20.0 mL weighs 17.0 g. Its density? | 0.850 g/cm³ | 1. ρ = m ÷ V. 2. 17.0 ÷ 20.0. 3. 1 mL = 1 cm³. | 0.850 g/mL = 0.850 g/cm³ (a model value). | 1.18 → `inverted-rate` → "Mass ÷ volume." · 340 → `multiplied` |
| `sg-al` | density | Foundation | quantity | An aluminium spacer from the parts box: 54.0 g, 20.0 cm³. Its density? | 2.70 g/cm³ | 1. m ÷ V. 2. 54.0 ÷ 20.0. 3. Compare F6: 2.699. | 2.70 g/cm³, matching F6. | 0.370 → `inverted-rate` · 1080 → `multiplied` |
| `sg-kgm3` | density | Foundation | number | 2.70 g/cm³ in kg/m³? (1 g/cm³ = 1000 kg/m³, F5) | 2700 | 1. × 1000. 2. 2.70 × 1000. 3. kg/m³. | 2700 kg/m³. | 2.7 → `same-value` · 0.0027 → `inverted-conversion` |
| `sg-ti-mass` | density | Application | quantity | Titanium is 4.54 g/cm³ (F6). A 2.50 cm³ titanium bolt's mass? | 11.35 g (11.3 or 11.4) | 1. m = ρV. 2. 4.54 × 2.50. 3. grams. | 11.35 g. | 0.551 → `inverted-rate` → "m = ρ × V." · 4.54 → `same-value` |
| `sg-write` | gauge-absolute | Application | written | Sacha asks: "The gauge says 1.80 bar. Is that how hard the air inside pushes?" Explain gauge and absolute pressure, and one thing the patch estimate leaves out. | — (model answer: the gauge reads the difference from the outside air; the air inside pushes 1.80 bar plus the outside's roughly 1 bar; the estimate ignores the tire's casing, type and width, F12) | — | — | — |
| `kc-sg-1` | pressure | Foundation | quantity | 500 N on 25.0 cm². Pressure? | 200 kPa | | 500 ÷ 0.0025. | 12.5 → `multiplied` |
| `kc-sg-2` | pressure-units | Foundation | number | 2.50 bar in kPa? | 250 | | 2.50 × 100. | 0.025 → `inverted-conversion` |
| `kc-sg-3` | gauge-absolute | Foundation | quantity | Gauge 150 kPa, air 101.3 kPa. Absolute? | 251 kPa | | 150 + 101.3. | 48.7 → `subtracted` |
| `kc-sg-4` | density | Foundation | quantity | 60.0 g in 50.0 cm³. Density? | 1.20 g/cm³ | | 60 ÷ 50. | 0.833 → `inverted-rate` |

### Lesson 2: The Squeeze

| ID | Skill | Level | Type | Prompt | Answer | Hints 1 → 3 | Solution | Traps |
|---|---|---|---|---|---|---|---|---|
| `sq-push` | brake-chain | Foundation | quantity | The lever multiplies the finger's force 4 times (model, A10). A 100 N squeeze (model) pushes the master piston with what force? | 400 N | 1. The lever multiplies. 2. 100 × 4. 3. newtons. | 400 N. | 25 → `divided` → "The lever multiplies." · 100 → `same-value` |
| `sq-master-area` | pascal | Foundation | quantity | The master piston is 9 mm across (F8). Its area in mm²? | 63.6 mm² | 1. A = πr². 2. r = 4.5 mm. 3. π × 4.5². | 63.6 mm². | 254 → `diameter-for-radius` → "Halve the diameter first." · 28.3 → `circumference-for-area` → "That's πd, the distance round." |
| `sq-pressure` | pascal | Application | quantity | 400 N on 63.6 mm². The line pressure? (1 N/mm² = 1 MPa) | 6.29 MPa (6290 kPa, 62.9 bar) | 1. P = F ÷ A. 2. 400 ÷ 63.6 N/mm². 3. N/mm² = MPa. | 6.29 MPa. | 25.4 kPa → `multiplied` · 6.29 kPa → `mpa-for-kpa` → "1 N/mm² is 1 MPa, a thousand kPa." |
| `sq-pascal` | pascal | Foundation | choice | With the oil still (A12), the pressure at the caliper compared with at the master piston is… | the same | 1. Pascal: pressure passes everywhere. 2. It's the force that changes. 3. Same pressure, different areas. | Equal pressure throughout. | bigger / smaller / zero → "Pascal: the pressure is the same everywhere in a still, enclosed fluid." |
| `sq-caliper-area` | hydraulic-advantage | Foundation | quantity | Each caliper piston is 18 mm across (F8). Its area? | 254 mm² | 1. r = 9 mm. 2. π × 9². 3. mm². | 254.5 mm². | 1018 → `diameter-for-radius` · 56.5 → `circumference-for-area` |
| `sq-ratio` | hydraulic-advantage | Application | number | Caliper piston area ÷ master piston area? | 4.00 | 1. 254.5 ÷ 63.6. 2. Or (18 ÷ 9)². 3. Twice the diameter. | (18/9)² = 4. | 2 → `diameter-ratio` → "Area goes with diameter squared." · 0.25 → `ratio-upside-down` |
| `sq-piston-f` | hydraulic-advantage | Application | quantity | The force on one caliper piston? | 1600 N | 1. F = P × A. 2. Or 400 × 4. 3. newtons. | 6.29 MPa × 254.5 mm² = 1600 N. | 400 → `same-value` → "Same pressure, bigger area: more force." · 800 → `diameter-ratio` · 100 → `ratio-upside-down` |
| `sq-clamp` | hydraulic-advantage | Application | quantity | Two pistons push each pad (F8: four in all, two per side). The clamp force on each side? | 3200 N | 1. Two pistons per side. 2. 2 × 1600. 3. One side. | 3200 N. | 1600 → `one-piston` · 6400 → `both-sides` → "One side's pad." |
| `sq-ma` | hydraulic-advantage | Challenge | number | Finger 100 N → clamp 3200 N per side. By how many times did the force grow? | 32 | 1. Clamp ÷ finger. 2. Lever 4 × pistons 8. 3. 3200 ÷ 100. | 32. | 8 → `forgot-lever` → "Count the lever too." · 4 → `one-piston` |
| `sq-air` | piston-travel | Application | choice | Why does the model need an oil that doesn't squash (A12)? | Air would squash, so the lever would move without pushing the pistons out as far | 1. What does volume in = volume out need? 2. A gas changes volume. 3. Squashed volume isn't passed on. | The push is passed on only if the fluid keeps its volume. | oil is heavier than air / air would boil / air would make more force → "Volume in = volume out works only if the fluid doesn't squash." |
| `sq-volume` | piston-travel | Foundation | quantity | The master piston (63.6 mm²) moves 8.0 mm. Volume of oil pushed? | 509 mm³ | 1. V = A × distance. 2. 63.6 × 8.0. 3. mm³. | 509 mm³ (0.509 mL). | 63.6 → `forgot-distance` · 2040 → `wrong-piston` → "Use the master piston's area." |
| `sq-travel` | piston-travel | Application | quantity | That 509 mm³ shares among the four caliper pistons (254.5 mm² each). How far does each move? | 0.500 mm | 1. Total caliper area: 4 × 254.5. 2. distance = V ÷ area. 3. 509 ÷ 1018. | 0.500 mm: 1/16 of the stroke. | 2.00 → `one-piston` → "Four pistons share the oil." · 128 → `ratio-upside-down` · 8.00 → `same-value` |
| `sq-friction` | brake-chain | Foundation | quantity | Pad friction μ = 0.4 (model, A11), two pads, clamp 3200 N. Total friction on the rotor? | 2560 N | 1. One pad: μ × clamp. 2. Two pads. 3. 2 × 0.4 × 3200. | 2560 N. | 1280 → `one-pad` · 8000 → `divided` |
| `sq-torque` | brake-chain | Application | quantity | That friction acts 90 mm from the hub (A11, on a 200 mm rotor, F8). The braking torque? | 230 N·m | 1. τ = rF. 2. 90 mm = 0.090 m. 3. 0.090 × 2560. | 230.4 N·m. | 512 → `diameter-for-radius` · 28400 → `divided` |
| `sq-tire` | brake-chain | Application | quantity | 230.4 N·m on a wheel of tire radius 0.370 m (F13). The force at the tire? | 622 N | 1. F = τ ÷ r. 2. 230.4 ÷ 0.370. 3. newtons. | 622 N. | 85.3 → `multiplied` · 99.1 → `circumference-for-radius` → "Use the radius, 0.370 m." |
| `sq-decel` | brake-chain | Application | quantity | 622 N slows 100 kg (model). Its deceleration? | 6.22 m/s² | 1. a = F ÷ m. 2. 622 ÷ 100. 3. m/s². | 6.22 m/s² (0.635 g). | 0.635 → `g-for-ms2` → "That's in g's. The question asks m/s²." · 62.2 → `multiplied` |
| `sq-po` | brake-chain | Challenge | choice | 6.22 m/s² is 0.635 g. NIST's 1975 test bicycles pitched over at about 0.70 g (F14). What does that say about the brake? | The hydraulics can make more force than the rider's balance can use: the limit is pitch-over or grip, not the brake | 1. Compare 0.635 and 0.70. 2. A harder squeeze makes more force. 3. What stops the bike first? | Force multiplication isn't the limit. | the brake is too weak to stop a bike / 0.70 g is a target / bigger pistons always stop faster → "The brake can out-squeeze the tire and the balance." |
| `sq-220` | brake-chain | Challenge | quantity | Same 2560 N of friction on a 220 mm rotor (F8, F9), pads 100 mm from the hub (model). Force at the tire? | 692 N | 1. τ = 0.100 × 2560. 2. ÷ 0.370. 3. N. | 256 N·m → 692 N. | 622 → `same-value` · 761 → `rotor-edge` → "Use the pads' radius, 100 mm, not the rotor's edge." |
| `sq-write` | pascal | Application | written | Sacha asked: "How does a two-finger squeeze stop a rider and a bike?" Follow the force from finger to tire, and say what the brake gives up for that force. | — (model answer: lever 4 ×, pressure the same everywhere, pistons 4 × the area each and two per side, friction, torque, tire; it gives up travel: the pads move 1/16 as far) | — | — | — |
| `kc-sq-1` | hydraulic-advantage | Foundation | quantity | 50 N on a 10 cm² piston; the output piston is 40 cm². Output force? | 200 N | | 50 × 40 ÷ 10. | 12.5 → `ratio-upside-down` |
| `kc-sq-2` | hydraulic-advantage | Foundation | number | The output piston is 3 × the diameter of the input. Area ratio? | 9 | | 3². | 3 → `diameter-ratio` |
| `kc-sq-3` | pascal | Foundation | quantity | 300 N on 50 mm². Pressure? | 6.00 MPa | | 6 N/mm². | 15 kPa → `multiplied` |
| `kc-sq-4` | piston-travel | Foundation | quantity | The master piston moves 12 mm; the caliper pistons have 6 × its area in all. Each moves… | 2.00 mm | | 12 ÷ 6. | 72 → `ratio-upside-down` |

### Lesson 3: The Lift

| ID | Skill | Level | Type | Prompt | Answer | Hints 1 → 3 | Solution | Traps |
|---|---|---|---|---|---|---|---|---|
| `lf-t-valley` | altitude | Foundation | number | NASA's model: T = 15.04 − 0.00649h (F3). The temperature at the valley, 700 m, in °C? | 10.5 | 1. h = 700. 2. 0.00649 × 700 = 4.54. 3. Subtract. | 15.04 − 4.543 = 10.5 °C. | 19.6 → `added` → "Higher is colder: subtract." · 4.54 → `forgot-start` → "Start from 15.04." |
| `lf-p-valley` | altitude | Application | quantity | p = 101.29 × [(T + 273.1) ÷ 288.08]^5.256 kPa (F3). At 700 m (T = 10.50 °C)? | 93.3 kPa | 1. T + 273.1 = 283.6. 2. ÷ 288.08, then ^5.256. 3. × 101.29. | 93.28 kPa. | 101.3 → `sea-level` → "That's sea level." |
| `lf-p-top` | altitude | Application | quantity | The same at the start, 3,330 m? | 67.3 kPa | 1. T first: 15.04 − 0.00649 × 3330. 2. −6.57 °C. 3. Then p. | 67.31 kPa. | 93.3 → `same-value` · 101.3 → `sea-level` |
| `lf-drop` | altitude | Foundation | quantity | How much lower is the air pressure at the start than at the valley? | 26.0 kPa | 1. Subtract. 2. 93.28 − 67.31. 3. kPa. | 25.97 kPa (3.77 psi). | 161 → `added` |
| `lf-why` | altitude | Foundation | choice | Why is the air pressure lower at the start? | There's less air above, pushing down | 1. What makes air pressure? 2. The weight of air above. 3. Higher: less above. | Less air above. | it's colder / the glacier pulls air down / the wind is faster → "Air pressure is the weight of the air above." |
| `lf-abs` | altitude | Application | quantity | The tire is set to 180 kPa gauge in the valley, where the air is 93.28 kPa. The absolute pressure inside? | 273 kPa | 1. Absolute = gauge + air. 2. 180 + 93.28. 3. kPa. | 273.3 kPa. | 86.7 → `subtracted` · 180 → `same-value` |
| `lf-top-gauge` | altitude | Challenge | quantity | On the lift the tire's absolute pressure stays 273.3 kPa (A7). At the top the air is 67.31 kPa. What does the gauge read? | 206 kPa | 1. Gauge = absolute − air. 2. 273.3 − 67.31. 3. kPa. | 206.0 kPa. | 180 → `same-value` → "The air outside changed." · 154 → `wrong-direction` → "Less air outside means a higher gauge." · 273 → `absolute-for-gauge` |
| `lf-top-bar` | altitude | Application | number | 206.0 kPa in bar? | 2.06 | 1. ÷ 100. 2. 206.0 ÷ 100. 3. bar. | 2.06 bar: Sacha's reading. | 206 → `kpa-for-bar` · 1.8 → `same-value` |
| `lf-cold` | altitude | Challenge | choice | NASA's model puts the start about 17 °C colder than the valley. What does this lesson's model leave out? | Cooling would lower the tire's pressure a little; this model holds the temperature fixed (gas laws, Unit 9) | 1. Look at A7. 2. What does cold do to trapped air? 3. It's next unit's topic. | Temperature is held fixed. | the cold has no effect on air / the cold makes the gauge read 0 / the tire freezes solid → "The model holds temperature fixed; Unit 9 adds it." |
| `lf-rhogh` | pressure-depth | Application | quantity | Air near the valley is about 1.15 kg/m³ (A8). By ρgh, how much does the pressure change over 100 m? | 1.13 kPa | 1. ρgh in Pa. 2. 1.15 × 9.8 × 100. 3. ÷ 1000 for kPa. | 1127 Pa = 1.13 kPa (NASA's model: 1.12). | 0.115 → `forgot-g` · 1127 kPa → `pa-for-kpa` |
| `lf-rhogh-long` | pressure-depth | Challenge | quantity | The same ρgh over the whole 2,630 m from the valley to the start? | 29.6 kPa | 1. h = 3330 − 700. 2. 1.15 × 9.8 × 2630. 3. kPa. | 29.6 kPa, more than the model's 26.0. | 26.0 → `model-for-rhogh` → "That's NASA's model. Use ρgh." · 37.5 → `wrong-height` → "Use the climb, 2,630 m." |
| `lf-limit` | pressure-depth | Challenge | choice | ρgh overshoots NASA's model across the whole climb. Why? | The air thins as you go up, so ρ isn't constant | 1. Which number in ρgh did we hold fixed? 2. Is the air at 3,330 m as dense? 3. Less dense: less pressure per metre. | ρ isn't constant in air. | g changes a lot / the glacier is cold / ρgh only works upward → "ρgh needs a constant density." |
| `lf-tank` | pressure-depth | Foundation | quantity | The team's pit water tank is 0.30 m deep (model; water 1000 kg/m³). The water's pressure at the bottom? | 2.94 kPa | 1. ρgh. 2. 1000 × 9.8 × 0.30. 3. Pa → kPa. | 2940 Pa = 2.94 kPa. | 0.300 → `forgot-g` · 2940 kPa → `pa-for-kpa` |
| `lf-tank-abs` | pressure-depth | Application | quantity | At the valley (93.28 kPa), the absolute pressure at the bottom of the tank? | 96.2 kPa | 1. P = P₀ + ρgh. 2. 93.28 + 2.94. 3. kPa. | 96.22 kPa. | 2.94 → `gauge-for-absolute` → "Add the air above the water." · 104 → `sea-level` → "Use the valley's air." |
| `lf-buoy-v` | buoyancy | Foundation | quantity | A bolt from the parts box weighs 90.80 g in air and 70.80 g hanging in water. Water is 1.00 g/cm³ (A9). The bolt's volume? | 20.0 cm³ | 1. The difference is the water moved aside. 2. 90.80 − 70.80 g. 3. 1 g of water = 1 cm³. | 20.0 cm³. | 90.8 → `air-mass` · 70.8 → `apparent-mass` |
| `lf-buoy-rho` | buoyancy | Application | quantity | The bolt's density? | 4.54 g/cm³ | 1. Mass in air ÷ volume. 2. 90.80 ÷ 20.0. 3. g/cm³. | 4.54 g/cm³. | 3.54 → `apparent-mass` → "Use the mass in air." · 0.220 → `inverted-rate` |
| `lf-which` | buoyancy | Foundation | choice | NIST's table (F6): aluminium 2.699, titanium 4.540, iron 7.874 g/cm³. The bolt is… | titanium | 1. Compare 4.54. 2. Nearest value. 3. F6. | Titanium (A9 treats it as pure). | aluminium / iron / can't tell → "4.54 matches titanium." |
| `lf-buoy-f` | buoyancy | Application | quantity | The bolt moves 20.0 cm³ (20.0 g) of water aside. The buoyant force? | 0.196 N | 1. F = weight of the water. 2. 0.0200 kg × 9.8. 3. newtons. | 0.196 N. | 0.020 → `mass-for-force` → "× g for a force." · 196 → `g-not-kg` → "20.0 g = 0.0200 kg." |
| `lf-steel` | buoyancy | Challenge | quantity | A second bolt: 157.5 g in air, 137.5 g in water. Its density? | 7.88 g/cm³ | 1. Volume = 157.5 − 137.5. 2. 20.0 cm³. 3. 157.5 ÷ 20.0. | 7.88 g/cm³: iron or steel (F6). | 6.88 → `apparent-mass` · 0.127 → `inverted-rate` |
| `lf-write` | altitude | Application | written | Sacha asked: "2.06 bar at the top, and nobody touched it. Which is right, the gauge or me?" Explain. | — (model answer: both: the tire's absolute pressure didn't change, but the gauge reads inside minus outside, and the outside air is 26 kPa lower at the top) | — | — | — |
| `kc-lf-1` | altitude | Foundation | quantity | Gauge 150 kPa where the air is 80.0 kPa. Absolute? | 230 kPa | | 150 + 80. | 70 → `subtracted` |
| `kc-lf-2` | pressure-depth | Foundation | quantity | 2.0 m of water (1000 kg/m³). ρgh? | 19.6 kPa | | 1000 × 9.8 × 2.0. | 2.0 → `forgot-g` |
| `kc-lf-3` | buoyancy | Foundation | quantity | A part moves 50.0 g of water aside. Buoyant force? | 0.490 N | | 0.050 × 9.8. | 0.050 → `mass-for-force` |
| `kc-lf-4` | altitude | Foundation | choice | A tire set at the start is ridden down to the valley. Its gauge reads… | lower at the bottom | | The outside air rises; gauge = inside − outside. | higher / the same / zero → "More air outside: a lower gauge." |

### Lesson 4: The Fork

| ID | Skill | Level | Type | Prompt | Answer | Hints 1 → 3 | Solution | Traps |
|---|---|---|---|---|---|---|---|---|
| `fk-piston-a` | continuity | Foundation | quantity | The model damper's piston is 16 mm across (A13). Its area? | 201 mm² | 1. r = 8 mm. 2. π × 8². 3. mm². | 201.1 mm². | 804 → `diameter-for-radius` · 50.3 → `circumference-for-area` |
| `fk-port-a` | continuity | Foundation | quantity | Oil leaves through four ports, each 1.5 mm across. Their total area? | 7.07 mm² | 1. One port: π × 0.75². 2. Four of them. 3. mm². | 4 × 1.767 = 7.07 mm². | 1.77 → `one-port` · 28.3 → `diameter-for-radius` |
| `fk-ratio` | continuity | Application | number | Piston area ÷ total port area? | 28.4 | 1. 201.1 ÷ 7.07. 2. Big ÷ small. 3. About 28. | 28.4. | 0.0352 → `ratio-upside-down` · 10.7 → `diameter-ratio` → "Areas, not diameters." |
| `fk-slow` | damper-flow | Application | quantity | The shaft moves at 0.20 m/s (a slow push, model). How fast does the oil go through the ports? (ratio 28.4) | 5.68 m/s | 1. A₁v₁ = A₂v₂. 2. v₂ = v₁ × 28.4. 3. m/s. | 0.20 × 28.4 = 5.68 m/s (5.69 with the unrounded ratio). | 0.00703 → `ratio-upside-down` · 0.20 → `same-value` |
| `fk-fast` | damper-flow | Application | quantity | A hard hit: 2.0 m/s at the shaft. The oil's speed in the ports? | 56.8 m/s | 1. Same ratio. 2. 2.0 × 28.4. 3. m/s. | 2.0 × 28.4 = 56.8 m/s, about 205 km/h (56.9 unrounded). | 0.0703 → `ratio-upside-down` · 228 → `one-port` → "All four ports share the flow." |
| `fk-q` | continuity | Challenge | number | At 2.0 m/s, how much oil does the 201.1 mm² piston push per second, in cm³/s? | 402 | 1. Q = Av. 2. 201.1 mm² × 2000 mm/s. 3. 1 cm³ = 1000 mm³. | 402 cm³/s. | 402 000 → `unit-slip` → "That's mm³/s." · 14.1 → `wrong-area` → "Use the piston's area with the piston's speed." · 1610 → `diameter-for-radius` |
| `fk-three` | damper-flow | Challenge | quantity | One port is blocked; three stay open. At 2.0 m/s, the oil's speed now? | 75.9 m/s | 1. Port area: 3 × 1.767. 2. Ratio 201.1 ÷ 5.30. 3. × 2.0. | 75.9 m/s. | 56.9 → `same-value` · 42.7 → `inverse-flipped` → "Less area, faster oil." |
| `fk-viscosity` | viscosity | Foundation | choice | Viscosity is a fluid's… | resistance to flowing | 1. Honey vs water. 2. Which pours slower? 3. Not how heavy. | Resistance to flow. | density / temperature / pressure → "Viscosity is how much a fluid resists flowing." |
| `fk-thick` | viscosity | Application | choice | Two oils, one much more viscous, through the same port at the same speed. Which needs more pressure behind it? | the more viscous oil | 1. Viscous: resists flow. 2. More resistance needs more push. 3. Same speed, same port. | The more viscous one. | the thinner oil / the same / neither needs any → "More resistance to flow takes more push." |
| `fk-force` | damper-flow | Application | choice | F10: "As you increase Velocity, you also increase Force." Why? | A faster shaft forces the oil faster through the same ports, which takes more pressure | 1. Continuity: faster shaft, faster oil. 2. Faster oil through a small hole needs more push. 3. Pressure × piston area = force. | The ports resist faster flow more. | the oil gets heavier / the ports grow / the spring is stiffer → "Faster oil through the same ports takes more pressure." |
| `fk-shaft` | damper-flow | Foundation | choice | In a damper, "high speed" means (F11)… | the damper shaft moving fast | 1. F11 defines it. 2. Not the bike. 3. The shaft. | The shaft's speed. | the bike going fast / the oil being hot / a fast lap → "High and low speed refer to the shaft." |
| `fk-orifice` | damper-flow | Foundation | choice | A smaller orifice, at the same pressure, lets through… (F10) | less oil | 1. F10. 2. Smaller hole. 3. Less gets through. | Less oil. | more oil / the same / no oil at all → "The orifice's size sets how much oil gets through." |
| `fk-bernoulli` | bernoulli | Application | choice | Where the oil speeds up through a port, its pressure is… | lower than in the slow oil | 1. Bernoulli. 2. Fast flow, low pressure. 3. Along the flow. | Lower. | higher / the same / zero → "Faster fluid, lower pressure." |
| `fk-write` | bernoulli | Application | written | Sacha asked: "Why does a faster hit push back harder?" Explain with continuity, and say where the oil's pressure is lowest. | — (model answer: the shaft pushes oil through ports with 1/28 of the area, so the oil goes 28 × faster; faster through the same ports takes more pressure, so more force (F10); the pressure is lowest where the oil is fastest, in the ports) | — | — | — |
| `kc-fk-1` | continuity | Foundation | quantity | 4.0 cm² at 1.5 m/s into 1.0 cm². Speed? | 6.00 m/s | | 4 × 1.5 ÷ 1. | 0.375 → `ratio-upside-down` |
| `kc-fk-2` | viscosity | Foundation | choice | Which flows more slowly: a liquid with high viscosity or low? | high viscosity | | | low / the same / depends only on density → "High viscosity resists flow." |
| `kc-fk-3` | continuity | Foundation | quantity | 300 mm² at 0.50 m/s through 10.0 mm². Speed? | 15.0 m/s | | 300 × 0.5 ÷ 10. | 0.0167 → `ratio-upside-down` |

(`fk-slow` and `fk-fast` show the ratio rounded to 28.4, so their keys are 5.68 and 56.8, inside the exact 5.69 and 56.9's windows; A10.)

### Independent practice sheets

| Sheet | Lesson | Skill | Space | Count | Answer | Traps |
|---|---|---|---|---|---|---|
| `p-sg-patch` | 1 | pressure | F 400–700 N (50) × P 140–240 kPa (20) | 42 | F ÷ (1000P) × 10 000 (cm²) | F ÷ P → `units-skipped` · F ÷ 1000P → `m2-for-cm2` |
| `p-sq-clamp` | 2 | hydraulic-advantage | finger 60–140 N (20) × lever 3, 4, 5 × master 8, 9, 10 mm; caliper 2 × 18 mm per side | 45 | 2 × (f × L ÷ A_m) × A_c (N) | one piston → `one-piston` · diameter ratio → `diameter-ratio` · no lever → `forgot-lever` |
| `p-lf-gauge` | 3 | altitude | set 1.4–2.4 bar (0.2) × from 500, 700, 900 m × to 2000, 2500, 3330 m | 54 | (100 s + p(h₁) − p(h₂)) ÷ 100 (bar) | minus the change → `wrong-direction` · s → `same-value` |
| `p-fk-flow` | 4 | continuity | piston 14, 16, 18 mm × 3, 4, 5 ports of 1.5 mm × v 0.5–3.0 m/s (0.5) | 54 | v × A_p ÷ (n A_port) (m/s) | v ÷ ratio → `ratio-upside-down` · one port → `one-port` |

### Final certification (12 items; four rounds, A to D, the same items with new numbers)

| ID | Lesson | Skill | Level | Prompt (round numbers in braces) | Answer | Traps |
|---|---|---|---|---|---|---|
| `f-sg-units` | 1 | `pressure-units` | Foundation | A gauge reads {b} bar. In psi? (number) | {100b ÷ 6.895} | × 6.895 → `inverted-conversion` · 100b → `kpa-for-psi` |
| `f-sg-patch` | 1 | `pressure` | Application | {F} N at {P} kPa gauge. Model patch? | {F ÷ 1000P × 10⁴} cm² | F ÷ P → `units-skipped` · FP/1000 → `multiplied` |
| `f-sg-density` | 1 | `density` | Foundation | {m} g, {V} cm³. Density? | {m ÷ V} g/cm³ | V ÷ m → `inverted-rate` · mV → `multiplied` |
| `f-sq-force` | 2 | `hydraulic-advantage` | Application | {F} N on a {d₁} mm piston; output piston {d₂} mm. Output force? | {F (d₂/d₁)²} N | F d₂/d₁ → `diameter-ratio` · F (d₁/d₂)² → `ratio-upside-down` |
| `f-sq-travel` | 2 | `piston-travel` | Application | A {d₁} mm master moves {s} mm; {n} caliper pistons of {d₂} mm. Each moves? | {s d₁² ÷ (n d₂²)} mm | one piston → `one-piston` · upside down → `ratio-upside-down` |
| `f-sq-chain` | 2 | `brake-chain` | Challenge | Clamp {C} N per side, μ 0.4, two pads at {r} mm, tire radius 0.370 m. Force at the tire? | {2 × 0.4 × C × r/1000 ÷ 0.370} N | one pad → `one-pad` · × 0.370 → `multiplied` |
| `f-lf-gauge` | 3 | `altitude` | Application | Set to {g} kPa gauge where the air is {p₁} kPa; read where it's {p₂} kPa. Gauge? | {g + p₁ − p₂} kPa | g − p₁ + p₂ → `wrong-direction` · g + p₁ → `absolute-for-gauge` |
| `f-lf-depth` | 3 | `pressure-depth` | Application | {h} m of water under air at {p₀} kPa. Absolute pressure at the bottom? | {p₀ + 9.8h} kPa | 9.8h → `gauge-for-absolute` · p₀ + h → `forgot-g` |
| `f-lf-buoy` | 3 | `buoyancy` | Challenge | A part: {m} g in air, {m₂} g in water. Density? | {m ÷ (m − m₂)} g/cm³ | m₂ ÷ (m − m₂) → `apparent-mass` · upside down → `inverted-rate` |
| `f-fk-cont` | 4 | `continuity` | Foundation | {A₁} cm² at {v₁} m/s into {A₂} cm². Speed? | {A₁v₁ ÷ A₂} m/s | upside down → `ratio-upside-down` · v₁ → `same-value` |
| `f-fk-port` | 4 | `damper-flow` | Application | A {d} mm piston at {v} m/s, {n} ports of {d_p} mm. Oil speed? | {v d² ÷ (n d_p²)} m/s | one port → `one-port` · diameters → `diameter-ratio` |
| `f-fk-bern` | 4 | `bernoulli` | Application | (choice) A round-specific flow (A: the damper's port; B: a hose narrowing at a fitting; C: air over a rider's back; D: a pit water hose with a thumb over the end): where is the pressure lowest? | where the flow is fastest | the slowest place / the same everywhere / the widest place → "Faster fluid, lower pressure." |

**Rounds** (A10 computes every value; answers to three figures):

| Item | A | B | C | D |
|---|---|---|---|---|
| `f-sg-units` | 2.00 bar → 29.0 | 1.60 → 23.2 | 2.40 → 34.8 | 1.20 → 17.4 |
| `f-sg-patch` | 600 N, 200 kPa → 30.0 | 450, 160 → 28.1 | 700, 220 → 31.8 | 520, 140 → 37.1 |
| `f-sg-density` | 44.5 g, 5.00 cm³ → 8.90 | 22.7, 5.00 → 4.54 | 39.4, 5.00 → 7.88 | 27.6, 30.0 → 0.920 |
| `f-sq-force` | 300 N, 10 → 20 mm → 1200 | 450, 9 → 18 → 1800 | 350, 8 → 16 → 1400 | 200, 10 → 25 → 1250 |
| `f-sq-travel` | 10 mm, 9.0 mm, 4 × 15 mm → 1.00 | 9, 6.0, 4 × 18 → 0.375 | 10, 12, 2 × 20 → 1.50 | 8, 10, 4 × 16 → 0.625 |
| `f-sq-chain` | 3000 N, 80 mm → 519 | 2500, 90 → 486 | 3500, 100 → 756 | 2000, 70 → 303 |
| `f-lf-gauge` | 200, 95.0 → 70.0 → 225 | 150, 90.0 → 75.0 → 165 | 250, 100.0 → 80.0 → 270 | 200, 70.0 → 93.0 → 177 |
| `f-lf-depth` | 1.50 m, 93.0 → 108 | 0.80, 101.3 → 109 | 2.50, 80.0 → 105 | 4.00, 67.3 → 107 |
| `f-lf-buoy` | 52.8, 32.8 → 2.64 | 89.6, 79.6 → 8.96 | 27.0, 17.0 → 2.70 | 63.0, 53.0 → 6.30 |
| `f-fk-cont` | 5.0 cm², 1.2 m/s → 2.0 cm² → 3.00 | 3.0, 0.80 → 0.50 → 4.80 | 8.0, 0.50 → 1.0 → 4.00 | 6.0, 2.0 → 1.5 → 8.00 |
| `f-fk-port` | 14 mm, 1.0 m/s, 3 × 1.2 mm → 45.4 | 16, 0.50, 4 × 1.5 → 14.2 | 18, 1.5, 5 × 1.6 → 38.0 | 12, 2.0, 2 × 1.0 → 144 |

Round D's `f-lf-gauge` goes downhill (the air rises from 70.0 to 93.0 kPa, so the gauge drops). `sg-write`, `sq-write`, `lf-write` and `fk-write` are the unit's written answers, kept for the Pressure Sheet.

## A8. Misconceptions

| Code | Misconception | Where it shows up | Feedback that fixes it |
|---|---|---|---|
| `same-value` | Repeats a given or earlier number | every lesson, final | "Something changed: work it through." |
| `inverted-conversion` / `pa-for-kpa` / `kpa-for-bar` / `kpa-for-psi` / `mpa-for-kpa` | Pressure-unit slips | L1–L3, final | "1 bar = 100 kPa; 1 psi = 6.895 kPa; 1 N/mm² = 1 MPa = 1000 kPa." |
| `multiplied` / `divided` / `inverted-rate` | Multiplies where it should divide, or flips a rate | every lesson, final | "Check the formula: P = F ÷ A, ρ = m ÷ V, a = F ÷ m." |
| `cm2-not-m2` / `units-skipped` / `m2-for-cm2` | Area-unit slips | L1, final | "1 m² = 10 000 cm²; pressures in Pa for N ÷ m²." |
| `swapped-wheels` / `whole-weight` | Wrong wheel's load | L1 | "Front 40%, rear 60% (model)." |
| `subtracted` / `gauge-for-absolute` / `absolute-for-gauge` | Gauge–absolute slips | L1, L3, final | "Absolute = gauge + air outside." |
| `diameter-for-radius` / `circumference-for-area` / `diameter-ratio` | Circle-area slips | L2, L4, final | "A = π(d/2)²; areas scale with diameter squared." |
| `ratio-upside-down` / `inverse-flipped` | Uses a ratio the wrong way round | L2, L4, final | "Bigger piston, bigger force; smaller opening, faster flow." |
| `one-piston` / `both-sides` / `forgot-lever` | Counts the wrong number of pistons or stages | L2, final | "Two pistons per side; count the lever too." |
| `forgot-distance` / `wrong-piston` | Volume slips | L2 | "Volume = the master piston's area × its stroke." |
| `one-pad` / `rotor-edge` / `circumference-for-radius` / `g-for-ms2` | Brake-chain slips | L2, final | "Two pads; the pads' radius; F = τ ÷ r_tire; m/s², not g." |
| `added` / `forgot-start` / `sea-level` | NASA-model slips | L3 | "T = 15.04 − 0.00649h; use the right altitude." |
| `wrong-direction` | Moves the gauge the wrong way | L3, final | "Less air outside, higher gauge." |
| `forgot-g` / `model-for-rhogh` / `wrong-height` | ρgh slips | L3, final | "ρ × g × h, with h the height change." |
| `air-mass` / `apparent-mass` / `mass-for-force` / `g-not-kg` | Buoyancy slips | L3, final | "Volume = mass lost in water ÷ 1.00 g/cm³; density uses the mass in air; force = kg × g." |
| `one-port` / `unit-slip` / `wrong-area` | Continuity slips | L4, final | "All the ports share the flow; Q = A × v, in matching units." |
| `wrong-unit` | Types a unit of the wrong kind | every quantity item | "That's a unit of {kind}. This answer is {kind}." |
| `no-unit` | Types no unit (explained, not counted) | every quantity item | "Add the unit (for example kPa)." |

## A9. Assessment and mastery

- **Final certification:** 12 questions, 3 per lesson, as listed in A7.
  - Four rounds, A to D, with new numbers. A student who fails a round gets the next.
  - **Pass: 10 of 12** right on the first try, without the solution shown.
  - No final answer sits inside the window of a same-kind answer from its own lesson, no two same-kind answers in a round share a window, and no round repeats a worked example (A10).
  - The final covers all four topics and 12 of the 15 skills. Not in it: `gauge-absolute`, `pascal` and `viscosity`, which their lessons track (`sg-flat`, `sg-abs`, `sg-write`, `kc-sg-3`; `sq-master-area`, `sq-pressure`, `sq-pascal`, `sq-write`, `kc-sq-3`; `fk-viscosity`, `fk-thick`, `kc-fk-2`). Gauge and absolute pressure come back in `f-lf-gauge`.
- **Mastery:**
  - a lesson is complete when every guided, check and practice question in it is answered (badge)
  - the unit is complete when all four badges are earned and the final is passed (**Glacier Mechanic**)
  - like every Mathlete lab, it shows practice, first tries, hints and slips, and makes no mastery claim
- **The artifact: Pressure Sheet.** One printable Letter page in black, from saved work with no recalculation:
  - **The race and the question,** with disclaimers 1, 4 and 6
  - **Tires:** the gauge in kPa and psi (`sg-bar-kpa`, `sg-psi`); the patches (`sg-patch`, `sg-patch-front`), with disclaimer 5
  - **Brakes:** line pressure (`sq-pressure`), clamp (`sq-clamp`), multiplication (`sq-ma`), pad travel (`sq-travel`), force at the tire and deceleration (`sq-tire`, `sq-decel`), with disclaimers 2 and 3
  - **Air:** valley and start pressures (`lf-p-valley`, `lf-p-top`), the tire at the top (`lf-top-gauge`, `lf-top-bar`), ρgh vs the model (`lf-rhogh-long`)
  - **Parts box:** the two bolts' densities (`lf-buoy-rho`, `lf-steel`)
  - **Fork:** the area ratio and oil speeds (`fk-ratio`, `fk-slow`, `fk-fast`)
  - **The mechanic's notes:** the four written answers
  - **Careers:** the two O*NET occupations (A4)
  - **Sources:** F1–F15 as cited

## A10. Answer keys (verified)

Every value in this spec was computed by the script in A10.1, run on 2026-12-14. The script:
- takes g from the kit's `kinematics.js` (`G` = 9.8) and the answer window from `quantity.js` (`windowOf`: ±1%, at least ±0.01)
- writes every formula out itself, independently of the kit module B2 asks for, so the implementer's tests can compare the two
- computes every key in A7, every practice sheet and every final round

```
node glacier-to-valley-keys.mjs "$PWD"      # run from the repository root; exit 0
Checks: 1325 passed, 0 failed.
```

**The script checks:**
- **The model:** NASA's pressures at 700, 3,330 and 1,860 m are 93.28, 67.31 and 80.98 kPa; the area ratios are 4, 8 and 16; the clamp is 3,200 N; the deceleration is between 0.6 g and F14's 0.70 g; the gauge rises on the lift; ρgh agrees with NASA's model over 100 m (within 0.02 kPa) and overshoots across the climb by more than 2 kPa; titanium, iron and aluminium are at least 10% apart; the summit is 17.07 °C colder.
- **Every number answer:** its value, that its three-figure rounding lands in its window, that every trap is outside it, and that each value a prompt shows rounded gives a key inside the exact key's window.
- **The skills:** all 15 are practised, each item's skill belongs to its lesson's topic, and the ids are unique and lowercase.
- **The practice spaces:** all four counts (at least 10), every value finite and positive, every rounding in its window, no trap in its window.
- **Every final round:** 12 items, 3 per lesson, 12 distinct skills; traps outside; no worked example repeated; no final answer in the window of a same-kind answer of its own lesson; no two same-kind answers in a round sharing a window.

**The brief's checked values, recomputed:** 93.28, 67.31 and 80.98 kPa; 25.97 kPa; 273.3 kPa absolute and 206.0 kPa at the top; 32.7 cm²; the brake chain (63.62 / 254.47 mm², 6.288 MPa, 3,200 N, 2,560 N, 230.4 N·m, 622 N, 6.22 m/s², 0.635 g); 1 mm of caliper travel per 16 mm of master; 4.54 g/cm³; the damper's 28.4, 56.9 and 5.69 m/s. All agree.

**Numbers the spec adds or changes:**

| Brief | Spec uses | Why |
|---|---|---|
| ρgh 1.12 kPa per 100 m, 29.5 kPa over 2,630 m (ρ = 1.146) | 1.13 and 29.6 kPa (ρ = 1.15, as shown to students) | the key comes from the value on screen; NASA's own 1.12 is quoted beside it |
| "a 78.74 g bolt … weighs 68.74 g in water" | 157.5 g and 137.5 g (20.0 cm³) | the same volume as the titanium bolt, so the two compare directly; 7.88 g/cm³ |
| (none) | a model oil, 17.0 g per 20.0 mL (0.850 g/mL) | no verified oil density (brief §11); labelled a model value |
| (none) | a 220 mm rotor's pads at 100 mm | the 200 mm rotor's 90 mm scaled; a model value |
| (none) | a pit tank 0.30 m deep; final-round numbers | new numbers for the checks and the final |

**Items checked by review rather than the script:** the written items and the wording of the choice items' wrong options (the script checks each choice id exists and practises its skill).

### A10.1 The script

```js
// Answer keys for the Physics Unit 8 spec (physics-u8-fluids-pressure-and-hydraulics, "Glacier to Valley").
// Run from the repository root:  node <path>/glacier-keys.mjs "$PWD"
// Uses the kit's kinematics.js (G = 9.8) and quantity.js (windowOf: ±1%, at least ±0.01). Every pressure,
// hydraulic, atmosphere, buoyancy and flow formula is written out here, independently of the kit module the
// spec asks for (B2), so the implementer's tests can compare the two.
const root = process.argv[2] || process.cwd();
const K = await import(root + '/learning-lab/lesson-kit/kinematics.js');
const Qk = await import(root + '/learning-lab/lesson-kit/quantity.js');
const g = K.G;                                               // 9.8 (A1)
let pass = 0, fail = 0;
const ok = (name, cond, detail) => { cond ? pass++ : fail++; if (!cond) console.log('FAIL  ' + name + (detail !== undefined ? '  -> ' + JSON.stringify(detail) : '')); };
const win = Qk.windowOf;
const inWin = (x, a) => Math.abs(x - a) <= win(a) + 1e-12;
const sig3 = x => Number(x.toPrecision(3));
const show = x => Number(x.toPrecision(4));
const VERBOSE = process.argv.includes('--show');

// ---------------- facts and model values ----------------
const BAR = 100, PSI = 6.894757, ATM = 101.325;               // kPa (F5)
const RHO = { Al: 2.699, Ti: 4.540, Fe: 7.874 };               // g/cm³ (F6)
const RHO_W = 1.00;                                            // g/cm³ (F7, A9)
const DM = 9, DC = 18, NC = 4;                                 // mm: master piston, caliper pistons (F8)
const LEVER = 4, FINGER = 100, MU = 0.4, R_PAD = 0.090;        // A10, A11 (model)
const C29 = 2.326, RW = C29 / (2 * Math.PI);                    // F13, A14
const M = 100, WT = M * g, REAR = 0.6;                         // A3 (model)
const SET = 180;                                               // kPa gauge at the valley (A4, model)
const H_VAL = 700, H_TOP = 3330, H_MID = 1860;                  // m (F1, F2, A6; mid-station: a worked example)
const RHO_AIR = 1.15;                                          // kg/m³, shown rounded (A8)
const D_PISTON = 16, N_PORT = 4, D_PORT = 1.5;                 // mm (A13, model)

// ---------------- formulas (A5) ----------------
const nasaT = h => 15.04 - 0.00649 * h;                              // °C (F3)
const nasaP = h => 101.29 * Math.pow((nasaT(h) + 273.1) / 288.08, 5.256);   // kPa (F3)
const circleArea = d => Math.PI * (d / 2) ** 2;                         // d in mm → mm²
const pressureKPa = (F, Am2) => F / Am2 / 1000;
const patchCm2 = (F, PkPa) => F / (PkPa * 1000) * 1e4;
const absolute = (gauge, atm) => gauge + atm;
const gaugeAfter = (gauge, atm1, atm2) => gauge + atm1 - atm2;          // A7: absolute unchanged
const pascalOut = (F, a1, a2) => F * a2 / a1;
const travelEach = (s, aMaster, aEach, n) => s * aMaster / (aEach * n);
const depthKPa = (rhoKgM3, h) => rhoKgM3 * g * h / 1000;
const continuity = (A1, v1, A2) => A1 * v1 / A2;

// ---------------- the model's numbers ----------------
const pVal = nasaP(H_VAL), pTop = nasaP(H_TOP), pMid = nasaP(H_MID);
const aM = circleArea(DM), aC = circleArea(DC);
const push = FINGER * LEVER, lineMPa = push / aM;                   // N/mm² = MPa
const pistonF = lineMPa * aC, clamp = 2 * pistonF;                  // two pistons per side
const padFriction = 2 * MU * clamp, rotorT = padFriction * R_PAD, tireF = rotorT / RW, decel = tireF / M;
const aP = circleArea(D_PISTON), aPorts = N_PORT * circleArea(D_PORT), flowRatio = aP / aPorts;

ok('model: valley pressure 93.28 kPa', Math.abs(pVal - 93.28) < 0.01, pVal);
ok('model: top pressure 67.31 kPa', Math.abs(pTop - 67.31) < 0.01, pTop);
ok('model: mid-station 80.98 kPa', Math.abs(pMid - 80.98) < 0.01, pMid);
ok('model: area ratio 4 per piston, 8 per side, 16 for all four', Math.abs(aC / aM - 4) < 1e-9 && Math.abs(2 * aC / aM - 8) < 1e-9 && Math.abs(NC * aC / aM - 16) < 1e-9);
ok('model: clamp 3200 N per side', Math.abs(clamp - 3200) < 1e-6, clamp);
ok('model: deceleration below F14 pitch-over 0.70 g', decel / g < 0.70 && decel / g > 0.6, decel / g);
ok('model: gauge rises on the lift', gaugeAfter(SET, pVal, pTop) > SET);
ok('model: rho g h matches the NASA model over 100 m', Math.abs(depthKPa(RHO_AIR, 100) - (pVal - nasaP(H_VAL + 100))) < 0.02);
ok('model: rho g h overshoots over the whole drop', depthKPa(RHO_AIR, H_TOP - H_VAL) > (pVal - pTop) + 2);
ok('model: titanium, iron, aluminium densities 10% apart or more', RHO.Ti / RHO.Al > 1.1 && RHO.Fe / RHO.Ti > 1.1);
ok('model: summit colder than the valley by about 17 °C', Math.abs(nasaT(H_VAL) - nasaT(H_TOP) - 17.07) < 0.01);

// ---------------- the question bank (A7): [id, lesson, skill, kind, key, traps[[value, code]]] ----------------
// kind: number | pressure (kPa) | area (cm² or mm², as the prompt asks) | volume | density (g/cm³) | force (N) | torque | accel | speed
const Q = [];
const q = (id, lesson, skill, kind, key, traps = [], shown) => Q.push({ id, lesson, skill, kind, key, traps, shown });
// Lesson 1: Start Gate (pressure-and-density)
q('sg-bar-kpa', 1, 'pressure-units', 'number', 1.80 * BAR, [[1.8, 'same-value'], [0.018, 'inverted-conversion'], [180000, 'pa-for-kpa']]);
q('sg-psi', 1, 'pressure-units', 'number', 180 / PSI, [[180 * PSI, 'inverted-conversion'], [180, 'same-value']]);
q('sg-psi-bar', 1, 'pressure-units', 'number', 30 * PSI / BAR, [[30 / PSI, 'inverted-conversion'], [30 * PSI, 'kpa-for-bar']]);
q('sg-pressure', 1, 'pressure', 'pressure', pressureKPa(WT * REAR, 30e-4), [[WT * REAR * 30 / 1000, 'multiplied'], [WT * REAR / 30 / 1000, 'cm2-not-m2']]);
q('sg-patch', 1, 'pressure', 'area', patchCm2(WT * REAR, SET), [[WT * REAR / SET, 'units-skipped'], [WT * REAR * SET * 1e4 / 1e7, 'multiplied']]);
q('sg-patch-front', 1, 'pressure', 'area', patchCm2(WT * (1 - REAR), SET), [[patchCm2(WT * REAR, SET), 'swapped-wheels'], [patchCm2(WT, SET), 'whole-weight']]);
q('sg-abs', 1, 'gauge-absolute', 'pressure', absolute(200, ATM), [[200 - ATM, 'subtracted'], [200, 'same-value']]);
q('sg-oil', 1, 'density', 'density', 17.0 / 20.0, [[20.0 / 17.0, 'inverted-rate'], [17.0 * 20.0, 'multiplied']]);
q('sg-al', 1, 'density', 'density', 54.0 / 20.0, [[20.0 / 54.0, 'inverted-rate'], [54.0 * 20.0, 'multiplied']]);
q('sg-kgm3', 1, 'density', 'number', 2.70 * 1000, [[2.7, 'same-value'], [0.0027, 'inverted-conversion']]);
q('sg-ti-mass', 1, 'density', 'mass', RHO.Ti * 2.50, [[2.50 / RHO.Ti, 'inverted-rate'], [RHO.Ti, 'same-value']]);
q('kc-sg-1', 1, 'pressure', 'pressure', pressureKPa(500, 25e-4), [[500 * 25 / 1000, 'multiplied']]);
q('kc-sg-2', 1, 'pressure-units', 'number', 2.5 * BAR, [[0.025, 'inverted-conversion']]);
q('kc-sg-3', 1, 'gauge-absolute', 'pressure', absolute(150, 101.3), [[150 - 101.3, 'subtracted']]);
q('kc-sg-4', 1, 'density', 'density', 60.0 / 50.0, [[50.0 / 60.0, 'inverted-rate']]);
// Lesson 2: The Squeeze (fluids)
q('sq-push', 2, 'brake-chain', 'force', push, [[FINGER / LEVER, 'divided'], [FINGER, 'same-value']]);
q('sq-master-area', 2, 'pascal', 'area', aM, [[circleArea(2 * DM), 'diameter-for-radius'], [Math.PI * DM, 'circumference-for-area']]);
q('sq-pressure', 2, 'pascal', 'pressure', lineMPa * 1000, [[push * aM / 1000, 'multiplied'], [lineMPa, 'mpa-for-kpa']], 63.6);
q('sq-caliper-area', 2, 'hydraulic-advantage', 'area', aC, [[circleArea(2 * DC), 'diameter-for-radius'], [Math.PI * DC, 'circumference-for-area']]);
q('sq-ratio', 2, 'hydraulic-advantage', 'number', aC / aM, [[DC / DM, 'diameter-ratio'], [aM / aC, 'ratio-upside-down']]);
q('sq-piston-f', 2, 'hydraulic-advantage', 'force', pistonF, [[push, 'same-value'], [push * DC / DM, 'diameter-ratio'], [push / 4, 'ratio-upside-down']]);
q('sq-clamp', 2, 'hydraulic-advantage', 'force', clamp, [[pistonF, 'one-piston'], [2 * clamp, 'both-sides']]);
q('sq-ma', 2, 'hydraulic-advantage', 'number', clamp / FINGER, [[clamp / push, 'forgot-lever'], [aC / aM, 'one-piston']]);
q('sq-friction', 2, 'brake-chain', 'force', padFriction, [[MU * clamp, 'one-pad'], [clamp / MU, 'divided']]);
q('sq-torque', 2, 'brake-chain', 'torque', rotorT, [[padFriction * 0.200, 'diameter-for-radius'], [padFriction / R_PAD, 'divided']]);
q('sq-tire', 2, 'brake-chain', 'force', tireF, [[rotorT * RW, 'multiplied'], [rotorT / C29, 'circumference-for-radius']], 230.4);
q('sq-decel', 2, 'brake-chain', 'accel', decel, [[decel / g, 'g-for-ms2'], [tireF * M / 1000, 'multiplied']], 622);
q('sq-volume', 2, 'piston-travel', 'volume-mm3', aM * 8.0, [[aM, 'forgot-distance'], [aC * 8.0, 'wrong-piston']]);
q('sq-travel', 2, 'piston-travel', 'length-mm', travelEach(8.0, aM, aC, NC), [[aM * 8.0 / aC, 'one-piston'], [8.0 * 16, 'ratio-upside-down'], [8.0, 'same-value']]);
q('sq-220', 2, 'brake-chain', 'force', padFriction * 0.100 / RW, [[tireF, 'same-value'], [padFriction * 0.110 / RW, 'rotor-edge']]);
q('kc-sq-1', 2, 'hydraulic-advantage', 'force', pascalOut(50, 10, 40), [[50 * 10 / 40, 'ratio-upside-down']]);
q('kc-sq-2', 2, 'hydraulic-advantage', 'number', 9, [[3, 'diameter-ratio']]);
q('kc-sq-3', 2, 'pascal', 'pressure', 300 / 50 * 1000, [[300 * 50 / 1000, 'multiplied']]);
q('kc-sq-4', 2, 'piston-travel', 'length-mm', 12.0 / 6, [[12.0 * 6, 'ratio-upside-down']]);
// Lesson 3: The Lift (fluid-statics)
q('lf-t-valley', 3, 'altitude', 'number', nasaT(H_VAL), [[15.04 + 0.00649 * H_VAL, 'added'], [0.00649 * H_VAL, 'forgot-start']]);
q('lf-p-valley', 3, 'altitude', 'pressure', pVal, [[101.29, 'sea-level'], [ATM, 'sea-level']]);
q('lf-p-top', 3, 'altitude', 'pressure', pTop, [[pVal, 'same-value'], [101.29, 'sea-level']]);
q('lf-drop', 3, 'altitude', 'pressure', pVal - pTop, [[pVal + pTop, 'added']]);
q('lf-abs', 3, 'altitude', 'pressure', absolute(SET, pVal), [[SET - pVal, 'subtracted'], [SET, 'same-value']], 93.28);
q('lf-top-gauge', 3, 'altitude', 'pressure', gaugeAfter(SET, pVal, pTop), [[SET, 'same-value'], [SET - (pVal - pTop), 'wrong-direction'], [absolute(SET, pVal), 'absolute-for-gauge']], 273.3);
q('lf-top-bar', 3, 'altitude', 'number', gaugeAfter(SET, pVal, pTop) / BAR, [[gaugeAfter(SET, pVal, pTop), 'kpa-for-bar'], [1.8, 'same-value']]);
q('lf-rhogh', 3, 'pressure-depth', 'pressure', depthKPa(RHO_AIR, 100), [[RHO_AIR * 100 / 1000, 'forgot-g'], [depthKPa(RHO_AIR, 100) * 1000, 'pa-for-kpa']]);
q('lf-rhogh-long', 3, 'pressure-depth', 'pressure', depthKPa(RHO_AIR, H_TOP - H_VAL), [[pVal - pTop, 'model-for-rhogh'], [depthKPa(RHO_AIR, H_TOP), 'wrong-height']]);
q('lf-tank', 3, 'pressure-depth', 'pressure', depthKPa(1000, 0.30), [[1000 * 0.30 / 1000, 'forgot-g'], [depthKPa(1000, 0.30) * 1000, 'pa-for-kpa']]);
q('lf-tank-abs', 3, 'pressure-depth', 'pressure', pVal + depthKPa(1000, 0.30), [[depthKPa(1000, 0.30), 'gauge-for-absolute'], [ATM + depthKPa(1000, 0.30), 'sea-level']], 2.94);
q('lf-buoy-v', 3, 'buoyancy', 'volume', (90.80 - 70.80) / RHO_W, [[90.80, 'air-mass'], [70.80, 'apparent-mass']]);
q('lf-buoy-rho', 3, 'buoyancy', 'density', 90.80 / 20.0, [[70.80 / 20.0, 'apparent-mass'], [20.0 / 90.80, 'inverted-rate']]);
q('lf-buoy-f', 3, 'buoyancy', 'force', 20.0 / 1000 * g, [[20.0 / 1000, 'mass-for-force'], [20.0 * g, 'g-not-kg']]);
q('lf-steel', 3, 'buoyancy', 'density', 157.5 / (157.5 - 137.5), [[137.5 / 20.0, 'apparent-mass'], [20.0 / 157.5, 'inverted-rate']]);
q('kc-lf-1', 3, 'altitude', 'pressure', absolute(150, 80.0), [[150 - 80.0, 'subtracted']]);
q('kc-lf-2', 3, 'pressure-depth', 'pressure', depthKPa(1000, 2.0), [[2.0, 'forgot-g']]);
q('kc-lf-3', 3, 'buoyancy', 'force', 50.0 / 1000 * g, [[0.050, 'mass-for-force']]);
// Lesson 4: The Fork (fluid-flow)
q('fk-piston-a', 4, 'continuity', 'area', aP, [[circleArea(2 * D_PISTON), 'diameter-for-radius'], [Math.PI * D_PISTON, 'circumference-for-area']]);
q('fk-port-a', 4, 'continuity', 'area', aPorts, [[circleArea(D_PORT), 'one-port'], [N_PORT * circleArea(2 * D_PORT), 'diameter-for-radius']]);
q('fk-ratio', 4, 'continuity', 'number', flowRatio, [[1 / flowRatio, 'ratio-upside-down'], [D_PISTON / D_PORT, 'diameter-ratio']]);
q('fk-slow', 4, 'damper-flow', 'speed', 0.20 * flowRatio, [[0.20 / flowRatio, 'ratio-upside-down'], [0.20, 'same-value']], 28.4);
q('fk-fast', 4, 'damper-flow', 'speed', 2.0 * flowRatio, [[2.0 / flowRatio, 'ratio-upside-down'], [2.0 * flowRatio * N_PORT, 'one-port']], 28.4);
q('fk-q', 4, 'continuity', 'number', aP * 1e-6 * 2.0 * 1e6, [[aP * 2.0 * 1000, 'unit-slip'], [aPorts * 2.0, 'wrong-area'], [circleArea(2 * D_PISTON) * 2.0, 'diameter-for-radius']]);
q('fk-three', 4, 'damper-flow', 'speed', 2.0 * aP / (3 * circleArea(D_PORT)), [[2.0 * flowRatio, 'same-value'], [2.0 * flowRatio * 3 / 4, 'inverse-flipped']]);
q('kc-fk-1', 4, 'continuity', 'speed', continuity(4.0, 1.5, 1.0), [[1.5 / 4, 'ratio-upside-down']]);
q('kc-fk-3', 4, 'continuity', 'speed', continuity(300, 0.50, 10.0), [[0.50 * 10 / 300, 'ratio-upside-down']]);

// The written and choice items (no number key): checked for presence and skill only.
const CHOICE = [['sg-flat', 1, 'gauge-absolute'], ['sg-wide', 1, 'pressure'], ['sq-pascal', 2, 'pascal'], ['sq-air', 2, 'piston-travel'], ['sq-po', 2, 'brake-chain'],
  ['lf-why', 3, 'altitude'], ['lf-cold', 3, 'altitude'], ['lf-limit', 3, 'pressure-depth'], ['lf-which', 3, 'buoyancy'], ['kc-lf-4', 3, 'altitude'],
  ['fk-viscosity', 4, 'viscosity'], ['fk-thick', 4, 'viscosity'], ['fk-force', 4, 'damper-flow'], ['fk-shaft', 4, 'damper-flow'], ['fk-orifice', 4, 'damper-flow'], ['fk-bernoulli', 4, 'bernoulli'], ['kc-fk-2', 4, 'viscosity'],
  ['sg-write', 1, 'gauge-absolute'], ['sq-write', 2, 'pascal'], ['lf-write', 3, 'altitude'], ['fk-write', 4, 'bernoulli']];

for (const it of Q) {
  ok(it.id + ': finite and positive', Number.isFinite(it.key) && it.key > 0, it.key);
  ok(it.id + ': 3-figure rounding in its window', inWin(sig3(it.key), it.key), [it.key, sig3(it.key)]);
  for (const [v, code] of it.traps) ok(`${it.id}: trap ${code} outside the window`, !inWin(v, it.key), [v, it.key]);
}
// Keys computed from a rounded value shown in the prompt stay inside the exact key's window.
const shownChecks = [
  ['sq-pressure', 400 / 63.6 * 1000], ['sq-tire', 230.4 / RW], ['sq-decel', 622 / M], ['lf-abs', SET + 93.28], ['lf-top-gauge', 273.3 - pTop],
  ['lf-tank-abs', pVal + 2.94], ['fk-slow', 0.20 * 28.4], ['fk-fast', 2.0 * 28.4]];
for (const [id, v] of shownChecks) { const it = Q.find(x => x.id === id); ok(`${id}: key from the shown value inside the exact window`, inWin(v, it.key), [v, it.key]); }

// Ids unique and lowercase; every skill practised.
const ids = [...Q.map(x => x.id), ...CHOICE.map(x => x[0])];
ok('ids unique', new Set(ids).size === ids.length);
ok('ids lowercase', ids.every(x => x === x.toLowerCase()));
const SKILLS = {
  'pressure-and-density': ['density', 'pressure', 'pressure-units', 'gauge-absolute'],
  'fluids': ['pascal', 'hydraulic-advantage', 'piston-travel', 'brake-chain'],
  'fluid-statics': ['pressure-depth', 'altitude', 'buoyancy'],
  'fluid-flow': ['continuity', 'viscosity', 'damper-flow', 'bernoulli']
};
const LESSON_TOPIC = { 1: 'pressure-and-density', 2: 'fluids', 3: 'fluid-statics', 4: 'fluid-flow' };
const practised = new Set([...Q.map(x => LESSON_TOPIC[x.lesson] + '.' + x.skill), ...CHOICE.map(x => LESSON_TOPIC[x[1]] + '.' + x[2])]);
const allSkills = Object.entries(SKILLS).flatMap(([t, s]) => s.map(x => t + '.' + x));
ok('all 15 skills practised', allSkills.length === 15 && allSkills.every(s => practised.has(s)), allSkills.filter(s => !practised.has(s)));
ok('every item skill belongs to its lesson topic', [...Q.map(x => [x.lesson, x.skill]), ...CHOICE.map(x => [x[1], x[2]])].every(([l, s]) => SKILLS[LESSON_TOPIC[l]].includes(s)));

// ---------------- practice sheets ----------------
const range = (a, b, s) => { const o = []; for (let x = a; x <= b + 1e-9; x += s) o.push(Math.round(x * 1e6) / 1e6); return o; };
const SHEETS = {
  'p-sg-patch': { lesson: 1, skill: 'pressure', items: range(400, 700, 50).flatMap(F => range(140, 240, 20).map(P => ({ key: patchCm2(F, P), traps: [[F / P, 'units-skipped'], [F / (P * 1000), 'm2-for-cm2']] }))) },
  'p-sq-clamp': { lesson: 2, skill: 'hydraulic-advantage', items: range(60, 140, 20).flatMap(f => [3, 4, 5].flatMap(L => [8, 9, 10].map(d => { const p = f * L / circleArea(d); return { key: 2 * p * aC, traps: [[p * aC, 'one-piston'], [2 * f * L * DC / d, 'diameter-ratio'], [2 * f * aC / circleArea(d), 'forgot-lever']] }; }))) },
  'p-lf-gauge': { lesson: 3, skill: 'altitude', items: range(1.4, 2.4, 0.2).flatMap(s => [500, 700, 900].flatMap(h1 => [2000, 2500, 3330].map(h2 => ({ key: gaugeAfter(s * BAR, nasaP(h1), nasaP(h2)) / BAR, traps: [[(s * BAR - (nasaP(h1) - nasaP(h2))) / BAR, 'wrong-direction'], [s, 'same-value']] })))) },
  'p-fk-flow': { lesson: 4, skill: 'continuity', items: [14, 16, 18].flatMap(d => [3, 4, 5].flatMap(n => range(0.5, 3.0, 0.5).map(v => { const r = circleArea(d) / (n * circleArea(1.5)); return { key: v * r, traps: [[v / r, 'ratio-upside-down'], [v * r * n, 'one-port']] }; }))) }
};
for (const [name, sh] of Object.entries(SHEETS)) {
  ok(`${name}: at least 10 items`, sh.items.length >= 10, sh.items.length);
  for (const [i, it] of sh.items.entries()) {
    ok(`${name}[${i}] finite, positive, rounding in window`, Number.isFinite(it.key) && it.key > 0 && inWin(sig3(it.key), it.key), it.key);
    for (const [v, code] of it.traps) ok(`${name}[${i}] trap ${code} outside`, !inWin(v, it.key), [v, it.key]);
  }
}

// ---------------- final certification ----------------
const FINAL = [
  ['f-sg-units', 1, 'pressure-units', 'number', r => r.bar * BAR / PSI, r => [[r.bar * BAR * PSI, 'inverted-conversion'], [r.bar * BAR, 'kpa-for-psi']]],
  ['f-sg-patch', 1, 'pressure', 'area', r => patchCm2(r.F, r.P), r => [[r.F / r.P, 'units-skipped'], [r.F * r.P / 1000, 'multiplied']]],
  ['f-sg-density', 1, 'density', 'density', r => r.m / r.V, r => [[r.V / r.m, 'inverted-rate'], [r.m * r.V, 'multiplied']]],
  ['f-sq-force', 2, 'hydraulic-advantage', 'force', r => r.F * (r.dc / r.dm) ** 2, r => [[r.F * r.dc / r.dm, 'diameter-ratio'], [r.F * (r.dm / r.dc) ** 2, 'ratio-upside-down']]],
  ['f-sq-travel', 2, 'piston-travel', 'length-mm', r => r.s * r.dm ** 2 / (r.n * r.dc ** 2), r => [[r.s * r.dm ** 2 / r.dc ** 2, 'one-piston'], [r.s * r.n * r.dc ** 2 / r.dm ** 2, 'ratio-upside-down']]],
  ['f-sq-chain', 2, 'brake-chain', 'force', r => 2 * MU * r.C * r.r / 1000 / RW, r => [[MU * r.C * r.r / 1000 / RW, 'one-pad'], [2 * MU * r.C * r.r / 1000 * RW, 'multiplied']]],
  ['f-lf-gauge', 3, 'altitude', 'pressure', r => gaugeAfter(r.g, r.p1, r.p2), r => [[r.g - r.p1 + r.p2, 'wrong-direction'], [r.g + r.p1, 'absolute-for-gauge']]],
  ['f-lf-depth', 3, 'pressure-depth', 'pressure', r => r.p0 + depthKPa(1000, r.h), r => [[depthKPa(1000, r.h), 'gauge-for-absolute'], [r.p0 + r.h, 'forgot-g']]],
  ['f-lf-buoy', 3, 'buoyancy', 'density', r => r.m / (r.m - r.m2), r => [[r.m2 / (r.m - r.m2), 'apparent-mass'], [(r.m - r.m2) / r.m, 'inverted-rate']]],
  ['f-fk-cont', 4, 'continuity', 'speed', r => continuity(r.A1, r.v1, r.A2), r => [[r.v1 * r.A2 / r.A1, 'ratio-upside-down'], [r.v1, 'same-value']]],
  ['f-fk-port', 4, 'damper-flow', 'speed', r => r.v * r.d ** 2 / (r.n * r.dp ** 2), r => [[r.v * r.d ** 2 / r.dp ** 2, 'one-port'], [r.v * r.d / (r.n * r.dp), 'diameter-ratio']]],
  ['f-fk-bern', 4, 'bernoulli', 'choice', null, null]
];
const ROUNDS = {
  A: { 'f-sg-units': { bar: 2.00 }, 'f-sg-patch': { F: 600, P: 200 }, 'f-sg-density': { m: 44.5, V: 5.00 }, 'f-sq-force': { F: 300, dm: 10, dc: 20 }, 'f-sq-travel': { s: 9.0, dm: 10, n: 4, dc: 15 }, 'f-sq-chain': { C: 3000, r: 80 }, 'f-lf-gauge': { g: 200, p1: 95.0, p2: 70.0 }, 'f-lf-depth': { h: 1.50, p0: 93.0 }, 'f-lf-buoy': { m: 52.8, m2: 32.8 }, 'f-fk-cont': { A1: 5.0, v1: 1.2, A2: 2.0 }, 'f-fk-port': { d: 14, v: 1.0, n: 3, dp: 1.2 } },
  B: { 'f-sg-units': { bar: 1.60 }, 'f-sg-patch': { F: 450, P: 160 }, 'f-sg-density': { m: 22.7, V: 5.00 }, 'f-sq-force': { F: 450, dm: 9, dc: 18 }, 'f-sq-travel': { s: 6.0, dm: 9, n: 4, dc: 18 }, 'f-sq-chain': { C: 2500, r: 90 }, 'f-lf-gauge': { g: 150, p1: 90.0, p2: 75.0 }, 'f-lf-depth': { h: 0.80, p0: 101.3 }, 'f-lf-buoy': { m: 89.6, m2: 79.6 }, 'f-fk-cont': { A1: 3.0, v1: 0.80, A2: 0.50 }, 'f-fk-port': { d: 16, v: 0.50, n: 4, dp: 1.5 } },
  C: { 'f-sg-units': { bar: 2.40 }, 'f-sg-patch': { F: 700, P: 220 }, 'f-sg-density': { m: 39.4, V: 5.00 }, 'f-sq-force': { F: 350, dm: 8, dc: 16 }, 'f-sq-travel': { s: 12, dm: 10, n: 2, dc: 20 }, 'f-sq-chain': { C: 3500, r: 100 }, 'f-lf-gauge': { g: 250, p1: 100.0, p2: 80.0 }, 'f-lf-depth': { h: 2.50, p0: 80.0 }, 'f-lf-buoy': { m: 27.0, m2: 17.0 }, 'f-fk-cont': { A1: 8.0, v1: 0.50, A2: 1.0 }, 'f-fk-port': { d: 18, v: 1.5, n: 5, dp: 1.6 } },
  D: { 'f-sg-units': { bar: 1.20 }, 'f-sg-patch': { F: 520, P: 140 }, 'f-sg-density': { m: 27.6, V: 30.0 }, 'f-sq-force': { F: 200, dm: 10, dc: 25 }, 'f-sq-travel': { s: 10, dm: 8, n: 4, dc: 16 }, 'f-sq-chain': { C: 2000, r: 70 }, 'f-lf-gauge': { g: 200, p1: 70.0, p2: 93.0 }, 'f-lf-depth': { h: 4.00, p0: 67.3 }, 'f-lf-buoy': { m: 63.0, m2: 53.0 }, 'f-fk-cont': { A1: 6.0, v1: 2.0, A2: 1.5 }, 'f-fk-port': { d: 12, v: 2.0, n: 2, dp: 1.0 } }
};
// Worked examples (A6): no final round may repeat one.
const WORKED = [{ id: 'f-sg-patch', F: 770, P: 220 }, { id: 'f-sg-units', bar: 2.2 }, { id: 'f-sg-density', m: 22.4, V: 8.0 }, { id: 'f-sq-force', F: 400, dm: 10, dc: 25 }, { id: 'f-lf-buoy', m: 14.0, m2: 4.0 }];
const finalTable = {};
ok('final: 12 items, 3 per lesson, 12 distinct skills', FINAL.length === 12 && [1, 2, 3, 4].every(l => FINAL.filter(f => f[1] === l).length === 3) && new Set(FINAL.map(f => f[2])).size === 12);
for (const [rk, R] of Object.entries(ROUNDS)) {
  finalTable[rk] = {};
  const sameKind = {};
  for (const [id, lesson, skill, kind, keyFn, trapFn] of FINAL) {
    if (!keyFn) continue;
    const r = R[id], key = keyFn(r);
    finalTable[rk][id] = key;
    ok(`${rk} ${id}: finite positive, rounding in window`, Number.isFinite(key) && key > 0 && inWin(sig3(key), key), key);
    for (const [v, code] of trapFn(r)) ok(`${rk} ${id}: trap ${code} outside`, !inWin(v, key), [v, key]);
    ok(`${rk} ${id}: not a worked example`, !WORKED.some(w => w.id === id && Object.keys(r).every(k => r[k] === w[k])));
    // no final answer in the window of a same-kind answer from its own lesson
    for (const it of Q.filter(x => x.lesson === lesson && x.kind === kind)) ok(`${rk} ${id}: not in the window of ${it.id}`, !inWin(key, it.key) && !inWin(it.key, key), [key, it.key]);
    (sameKind[kind] = sameKind[kind] || []).push([id, key]);
  }
  for (const [kind, arr] of Object.entries(sameKind)) for (let i = 0; i < arr.length; i++) for (let j = i + 1; j < arr.length; j++)
    ok(`${rk}: ${arr[i][0]} and ${arr[j][0]} don't share a window`, !inWin(arr[i][1], arr[j][1]) && !inWin(arr[j][1], arr[i][1]), [arr[i], arr[j]]);
}

if (VERBOSE) {
  console.log('\nModel: pVal', show(pVal), 'pTop', show(pTop), 'pMid', show(pMid), 'T', show(nasaT(H_VAL)), show(nasaT(H_TOP)), show(nasaT(H_MID)));
  console.log('Brake: aM', show(aM), 'aC', show(aC), 'line MPa', show(lineMPa), 'piston', show(pistonF), 'clamp', show(clamp), 'friction', show(padFriction), 'torque', show(rotorT), 'tire', show(tireF), 'decel', show(decel), 'g', show(decel / g), 'RW', show(RW));
  console.log('Damper: aP', show(aP), 'aPorts', show(aPorts), 'ratio', show(flowRatio));
  console.log('\nKeys:'); for (const it of Q) console.log(' ', it.id.padEnd(16), show(it.key), '→', sig3(it.key), '| traps', it.traps.map(([v, c]) => `${show(v)} ${c}`).join(' · '));
  console.log('\nSheets:'); for (const [n, s] of Object.entries(SHEETS)) console.log(' ', n, s.items.length, 'items; e.g.', show(s.items[0].key), show(s.items[s.items.length - 1].key));
  console.log('\nFinal rounds:'); for (const [rk, t] of Object.entries(finalTable)) console.log(' ', rk, Object.entries(t).map(([k, v]) => `${k}=${sig3(v)}`).join('  '));
  console.log('\nWorked: 770 N @220 kPa', show(patchCm2(770, 220)), '| 2.2 bar', show(220 / PSI), 'psi | 22.4/8.0', show(22.4 / 8), '| 10/25 mm 400 N', show(pascalOut(400, circleArea(10), circleArea(25))), 'MPa', show(400 / circleArea(10)), '| mid gauge', show(gaugeAfter(200, pVal, pMid)), '| clip 14.0/4.0', show(14 / 10), '| 20 mm, 2×2 mm, 1 m/s', show(1.0 * 400 / (2 * 4)));
}
console.log(`\nChecks: ${pass} passed, ${fail} failed.`);
process.exit(fail ? 1 : 0);
```

### A10.2 The script's output

```

Model: pVal 93.28 pTop 67.31 pMid 80.98 T 10.5 -6.572 2.969
Brake: aM 63.62 aC 254.5 line MPa 6.288 piston 1600 clamp 3200 friction 2560 torque 230.4 tire 622.4 decel 6.224 g 0.6351 RW 0.3702
Damper: aP 201.1 aPorts 7.069 ratio 28.44

Keys:
  sg-bar-kpa       180 → 180 | traps 1.8 same-value · 0.018 inverted-conversion · 180000 pa-for-kpa
  sg-psi           26.11 → 26.1 | traps 1241 inverted-conversion · 180 same-value
  sg-psi-bar       2.068 → 2.07 | traps 4.351 inverted-conversion · 206.8 kpa-for-bar
  sg-pressure      196 → 196 | traps 17.64 multiplied · 0.0196 cm2-not-m2
  sg-patch         32.67 → 32.7 | traps 3.267 units-skipped · 105.8 multiplied
  sg-patch-front   21.78 → 21.8 | traps 32.67 swapped-wheels · 54.44 whole-weight
  sg-abs           301.3 → 301 | traps 98.67 subtracted · 200 same-value
  sg-oil           0.85 → 0.85 | traps 1.176 inverted-rate · 340 multiplied
  sg-al            2.7 → 2.7 | traps 0.3704 inverted-rate · 1080 multiplied
  sg-kgm3          2700 → 2700 | traps 2.7 same-value · 0.0027 inverted-conversion
  sg-ti-mass       11.35 → 11.3 | traps 0.5507 inverted-rate · 4.54 same-value
  kc-sg-1          200 → 200 | traps 12.5 multiplied
  kc-sg-2          250 → 250 | traps 0.025 inverted-conversion
  kc-sg-3          251.3 → 251 | traps 48.7 subtracted
  kc-sg-4          1.2 → 1.2 | traps 0.8333 inverted-rate
  sq-push          400 → 400 | traps 25 divided · 100 same-value
  sq-master-area   63.62 → 63.6 | traps 254.5 diameter-for-radius · 28.27 circumference-for-area
  sq-pressure      6288 → 6290 | traps 25.45 multiplied · 6.288 mpa-for-kpa
  sq-caliper-area  254.5 → 254 | traps 1018 diameter-for-radius · 56.55 circumference-for-area
  sq-ratio         4 → 4 | traps 2 diameter-ratio · 0.25 ratio-upside-down
  sq-piston-f      1600 → 1600 | traps 400 same-value · 800 diameter-ratio · 100 ratio-upside-down
  sq-clamp         3200 → 3200 | traps 1600 one-piston · 6400 both-sides
  sq-ma            32 → 32 | traps 8 forgot-lever · 4 one-piston
  sq-friction      2560 → 2560 | traps 1280 one-pad · 8000 divided
  sq-torque        230.4 → 230 | traps 512 diameter-for-radius · 28440 divided
  sq-tire          622.4 → 622 | traps 85.29 multiplied · 99.05 circumference-for-radius
  sq-decel         6.224 → 6.22 | traps 0.6351 g-for-ms2 · 62.24 multiplied
  sq-volume        508.9 → 509 | traps 63.62 forgot-distance · 2036 wrong-piston
  sq-travel        0.5 → 0.5 | traps 2 one-piston · 128 ratio-upside-down · 8 same-value
  sq-220           691.5 → 692 | traps 622.4 same-value · 760.7 rotor-edge
  kc-sq-1          200 → 200 | traps 12.5 ratio-upside-down
  kc-sq-2          9 → 9 | traps 3 diameter-ratio
  kc-sq-3          6000 → 6000 | traps 15 multiplied
  kc-sq-4          2 → 2 | traps 72 ratio-upside-down
  lf-t-valley      10.5 → 10.5 | traps 19.58 added · 4.543 forgot-start
  lf-p-valley      93.28 → 93.3 | traps 101.3 sea-level · 101.3 sea-level
  lf-p-top         67.31 → 67.3 | traps 93.28 same-value · 101.3 sea-level
  lf-drop          25.97 → 26 | traps 160.6 added
  lf-abs           273.3 → 273 | traps 86.72 subtracted · 180 same-value
  lf-top-gauge     206 → 206 | traps 180 same-value · 154 wrong-direction · 273.3 absolute-for-gauge
  lf-top-bar       2.06 → 2.06 | traps 206 kpa-for-bar · 1.8 same-value
  lf-rhogh         1.127 → 1.13 | traps 0.115 forgot-g · 1127 pa-for-kpa
  lf-rhogh-long    29.64 → 29.6 | traps 25.97 model-for-rhogh · 37.53 wrong-height
  lf-tank          2.94 → 2.94 | traps 0.3 forgot-g · 2940 pa-for-kpa
  lf-tank-abs      96.22 → 96.2 | traps 2.94 gauge-for-absolute · 104.3 sea-level
  lf-buoy-v        20 → 20 | traps 90.8 air-mass · 70.8 apparent-mass
  lf-buoy-rho      4.54 → 4.54 | traps 3.54 apparent-mass · 0.2203 inverted-rate
  lf-buoy-f        0.196 → 0.196 | traps 0.02 mass-for-force · 196 g-not-kg
  lf-steel         7.875 → 7.88 | traps 6.875 apparent-mass · 0.127 inverted-rate
  kc-lf-1          230 → 230 | traps 70 subtracted
  kc-lf-2          19.6 → 19.6 | traps 2 forgot-g
  kc-lf-3          0.49 → 0.49 | traps 0.05 mass-for-force
  fk-piston-a      201.1 → 201 | traps 804.2 diameter-for-radius · 50.27 circumference-for-area
  fk-port-a        7.069 → 7.07 | traps 1.767 one-port · 28.27 diameter-for-radius
  fk-ratio         28.44 → 28.4 | traps 0.03516 ratio-upside-down · 10.67 diameter-ratio
  fk-slow          5.689 → 5.69 | traps 0.007031 ratio-upside-down · 0.2 same-value
  fk-fast          56.89 → 56.9 | traps 0.07031 ratio-upside-down · 227.6 one-port
  fk-q             402.1 → 402 | traps 402100 unit-slip · 14.14 wrong-area · 1608 diameter-for-radius
  fk-three         75.85 → 75.9 | traps 56.89 same-value · 42.67 inverse-flipped
  kc-fk-1          6 → 6 | traps 0.375 ratio-upside-down
  kc-fk-3          15 → 15 | traps 0.01667 ratio-upside-down

Sheets:
  p-sg-patch 42 items; e.g. 28.57 29.17
  p-sq-clamp 45 items; e.g. 1823 4536
  p-lf-gauge 54 items; e.g. 1.56 2.637
  p-fk-flow 54 items; e.g. 14.52 86.4

Final rounds:
  A f-sg-units=29  f-sg-patch=30  f-sg-density=8.9  f-sq-force=1200  f-sq-travel=1  f-sq-chain=519  f-lf-gauge=225  f-lf-depth=108  f-lf-buoy=2.64  f-fk-cont=3  f-fk-port=45.4
  B f-sg-units=23.2  f-sg-patch=28.1  f-sg-density=4.54  f-sq-force=1800  f-sq-travel=0.375  f-sq-chain=486  f-lf-gauge=165  f-lf-depth=109  f-lf-buoy=8.96  f-fk-cont=4.8  f-fk-port=14.2
  C f-sg-units=34.8  f-sg-patch=31.8  f-sg-density=7.88  f-sq-force=1400  f-sq-travel=1.5  f-sq-chain=756  f-lf-gauge=270  f-lf-depth=105  f-lf-buoy=2.7  f-fk-cont=4  f-fk-port=38
  D f-sg-units=17.4  f-sg-patch=37.1  f-sg-density=0.92  f-sq-force=1250  f-sq-travel=0.625  f-sq-chain=303  f-lf-gauge=177  f-lf-depth=107  f-lf-buoy=6.3  f-fk-cont=8  f-fk-port=144

Worked: 770 N @220 kPa 35 | 2.2 bar 31.91 psi | 22.4/8.0 2.8 | 10/25 mm 400 N 2500 MPa 5.093 | mid gauge 212.3 | clip 14.0/4.0 1.4 | 20 mm, 2×2 mm, 1 m/s 50

Checks: 1325 passed, 0 failed.
```

## A11. Sources

The brief's verified facts used here (accessed 2026-12-13 unless shown):

| # | Used for | Source |
|---|---|---|
| F1 | the race's start, finish and drop (every lesson) | *Megavalanche*, Alpe d'Huez tourist office: https://www.alpedhuez.com/?p=51626 |
| F2 | 3,330 m and 700 m; the snow section; 1995 and today's field | BIKE magazine, *Legendary MTB Tours, Part 12*: https://www.bike-magazin.de/en/tours/france/legendary-mtb-tours-part-12-the-megavalanche-route-from-alpe-d-huez/ |
| F3 | the atmosphere model (Lesson 3) | NASA Glenn Research Center, *Earth Atmosphere Model, Metric Units*: https://www.grc.nasa.gov/www/k-12/airplane/atmosmet.html |
| F4 | gauge and absolute pressure (Lessons 1, 3) | OpenStax, *College Physics 2e*, §11.6: https://openstax.org/books/college-physics-2e/pages/11-6-gauge-pressure-absolute-pressure-and-pressure-measurement |
| F5 | conversion factors (Lesson 1) | NIST SP 811, Appendix B.8: https://www.nist.gov/pml/special-publication-811/nist-guide-si-appendix-b-conversion-factors/nist-guide-si-appendix-b8 |
| F6 | densities of Al, Ti, Fe (Lessons 1, 3) | NIST, *X-Ray Mass Attenuation Coefficients*, Table 1: https://physics.nist.gov/PhysRefData/XrayMassCoef/tab1.html |
| F7 | water's density (Lesson 3) | USGS, *Water Density*: https://www.usgs.gov/special-topics/water-science-school/science/water-density |
| F8 | the brake's piston and rotor sizes (Lesson 2) | a brake maker's FAQ: https://www.bremboparts.com/europe/en/support/bicycle/bicycle-faq/faqs-376818 (no brand named in the lab) |
| F9 | rotor sizes (Lesson 2; accessed 2026-12-04) | a component maker's mounting specifications: https://www.sram.com/globalassets/document-hierarchy/frame-fit-specifications/aftermarket/disc-brake-caliper-mounting-specifications.pdf (no brand named) |
| F10 | orifice and velocity (Lesson 4) | a suspension maker's damper page: https://www.sram.com/en/rockshox/rockshox-technology/charger-3 (no brand named) |
| F11 | high and low speed (Lesson 4) | a suspension maker's damper explainer: https://ca.ridefox.com/blogs/academy/fox-academy-video-series-grip2-damper-explained (no brand named) |
| F12 | what shapes a contact patch (Lesson 1) | K.H. Dijkman, MSc thesis, TU Delft, 2024 (abstract): https://repository.tudelft.nl/record/uuid:7d45c36f-5df4-46bf-a526-b3f28a4a9fab |
| F13 | the 29er's circumference (Lesson 2; accessed 2026-12-12) | Michelin and Garmin, as recorded in the brief |
| F14 | pitch-over at about 0.70 g (Lesson 2; accessed 2026-12-12) | L. Mordfin, NBSIR 75-786, NBS, 1975: https://nvlpubs.nist.gov/nistpubs/Legacy/IR/nbsir75-786.pdf (§10.5, p. 29) |
| F15, careers | the two occupations | O*NET OnLine: [49-3091.00](https://www.onetonline.org/link/summary/49-3091.00), [17-2141.00](https://www.onetonline.org/link/summary/17-2141.00) |

**Standards:** AP Physics 1 course page (https://apcentral.collegeboard.org/courses/ap-physics-1/course, read 2026-12-14); CCSS [HSA-CED](https://www.thecorestandards.org/Math/Content/HSA/CED/) (read 2026-12-08); HSN.Q.A.1 as quoted on NGSS [HS-PS3-1](https://www.nextgenscience.org/pe/hs-ps3-1-energy) (read 2026-12-12).

**Reference text for the lab's `REFS`:** OpenStax *College Physics 2e*, chapters 11 (Fluid Statics) and 12 (Fluid Dynamics), as the blueprint (§2) names it. The implementer records the section links.

---

# PART B: IMPLEMENTATION REQUIREMENTS

## B1. Placement

- **Lab:** id `glacier-to-valley`, route `learning-lab/glacier-to-valley/`, on the kit's mission shell (`mountMissions`). Root class `.gtv`. MTB styling.
- **Sport:** MTB (no `sport` field). It's listed first on the four MTB Physics Unit 8 topic pages and becomes the Unit 8 card on the Physics course page.
- **Home topic:** `phys1.fluids` (the blueprint's signature brake lab).
- **Each topic → its lesson route:**

| Topic | Route |
|---|---|
| `phys1.pressure-and-density` | `learning-lab/glacier-to-valley/#start` |
| `phys1.fluids` | `#squeeze` |
| `phys1.fluid-statics` | `#lift` |
| `phys1.fluid-flow` | `#fork` |

- **Topic hooks:** unchanged.

## B2. Reuse

- **The kit:** the mission shell (`missions.js`), `ask.js` question types (quantity, number, choice, written), hints, practice sheets, the final, the artifact and the report; `kinematics.js` (`G`); `controls.js`; `dom.js` (`el()`, `svg()`); the floating calculator; Lock In; Fresh start.
- **Kit change 1, `quantity.js`:** four new kinds; existing kinds, units and tests don't change.
  - **pressure:** Pa, kPa, MPa, bar, psi, atm, N/m², N/mm²
  - **area:** m², cm², mm²
  - **volume:** m³, cm³ (and cc), mm³, mL, L
  - **density:** kg/m³, g/cm³, g/mL, kg/L
  - each gets a `KIND_WORDS` entry and a `KIND_EXAMPLES` entry that equals no lab's answer
  - none clashes with an existing unit: "mm" stays a length and "N/mm" a stiffness; "mm²" and "N/mm²" are new spellings
- **Kit change 2, a new pure module `lesson-kit/fluids.js`:**
  - unit constants: `BAR_KPA`, `PSI_KPA`, `ATM_KPA`
  - `circleArea` (from a diameter), `pressure`, `contactPatch`, `toAbsolute`, `toGauge`, `gaugeAfterMove`, `nasaTemperature`, `nasaPressure`, `pressureAtDepth`, `hydraulicForce`, `pistonTravel`, `brakeChain`, `buoyantForce`, `densityFromWeighing`, `continuitySpeed`, `flowRate`
  - g is a parameter (default `G`)
  - it names no lab (check-site) and gets its own unit test (`scripts/test-fluids.mjs`)
- **Lab-only logic (`logic/`):** the team bike's numbers, the brake and damper models, the bolts, and the question bank.
- **Reference labs:** Assist Mode (MTB physics on the shell, `rotation.js`, quantity answers with a new kind) and Speed by Design (benches with no printed answers).

## B3. Interactive activity requirements

| Interactive | Controls (and keyboard) | Live updates | Computed from the model | Presets | Graded? | Reduced motion |
|---|---|---|---|---|---|---|
| **Patch bench** (L1) | load 300–800 N; gauge 1.2–2.6 bar; dial scale kPa / bar / psi; gauge / absolute toggle | footprint to scale on a 1 cm grid; tire side view squashing; gauge and absolute bars | `fluids.js` | 588 N at 1.80 bar; 392 N at 1.80 bar | no | static |
| **Brake bench** (L2) | finger 50–150 N; lever 3–5; master 8–12 mm; caliper 14–22 mm; "squeeze" (button or Space) | lever, oil and pistons move; force arrows to scale, unnumbered; one pressure level along the hose; a travel strip (× 10) | `fluids.js` | the published sizes (9 / 18 mm, lever 4, 100 N) | no | static, with arrows |
| **Lift ride** (L3) | the car's altitude (drag, or arrow keys in 100 m steps) | the air and tire-gauge dials (unnumbered); the absolute bar fixed; NASA's curve and the ρgh line on one graph | `fluids.js` | valley; mid-station; start | no | static |
| **Parts box** (L3) | pick a bolt; "weigh in air"; "lower into water" | the scale's reading (the item's given data) | lab `logic/` | the two bolts and the spacer | no | static |
| **Damper bench** (L4) | shaft speed 0.1–3.0 m/s; ports open 1–4; oil thin / thick | oil particles at the continuity ratio (slowed for the screen); a force bar labelled "illustrative"; a narrowing pipe with two pressure tubes | `fluids.js` | slow push 0.2 m/s; hard hit 2 m/s | no | static, with speed arrows |

Every drawing is from the model, and no drawing decides a result. **No bench prints a number a question asks for:** dials, bars and arrows have no value labels, the graph's ticks are every 20 kPa and 500 m only, and the parts box shows only the masses that the items give. Each bench states its model beside it, e.g. "Model rider and bike 100 kg · lever 4 : 1 and finger 100 N are model values · sizes from one maker's published brake · no losses · g = 9.8 m/s²".

## B4. Progress, XP and reporting

- **Question kinds** (`glacier-to-valley:<kind>`, lowercase): every id in A7, the practice kinds `p-sg-patch`, `p-sq-clamp`, `p-lf-gauge`, `p-fk-flow`, and the 12 final ids.
- **Skills:** each kind maps to the full skill id of its A7 "Skill" column (`phys1.<topic>.<skill>`).
- **Practice keys:** generated sheets get a question key (their numbers), so new numbers count as new questions.
- **`content/classes/activities.mjs`:** a `GLACIER_TO_VALLEY` map and the activity entry (type `lab`, status `live`, access `public`, home `phys1.fluids`, route, summary, objectives, stages for the four routes, tracking `{ gameId: 'glacier-to-valley', questions: GLACIER_TO_VALLEY }`). Then `build-classes.mjs` and `build-catalog.mjs`.
- **`supabase/rewards.sql`:** a `reward_activities` row for `glacier-to-valley` ('Glacier to Valley', 'lab', 'phys1'), and `('glacier-to-valley.final', 'glacier-to-valley', 'Glacier to Valley: Glacier Mechanic', array[the 12 final ids])` in `reward_assessments`.
- **`scripts/check-site.mjs`:** the `LABS` entry (`course: 'phys1'`), the B6 disclaimers, the topic → lesson link check for all four routes, the kit-coupling list, and `fluids.js` in the kit list.
- **Knowledge base:** `build-knowledge-base.mjs`, and a row in `curriculum/mtb-research/used-concepts.md` (a glacier-to-valley race as the setting; tire gauge vs absolute at altitude; the hydraulic brake's force chain; a damper's oil flow).
- **The report:** accuracy by lesson, slips by misconception (grouped: units · pressure and area · gauges · hydraulics · air and depth · buoyancy · flow), the written answers, and buttons to revisit. Slips appear once, grouped.

## B5. Visual and accessibility requirements

- **Palette:** the site's dark lab palette.
- **Art:** original line drawings: a mountain profile with a cable car, a tire and its footprint, a brake lever, hose and caliper cut-away, a damper cut-away, a spring scale and a water beaker. No photos and no brand names, so no licensing question.
- **Cues:** "higher" / "lower", "gauge" / "absolute", and the oil's speed are words and arrows, not colour alone.
- **Units in answer boxes:** each quantity box has a visible hint of the expected kind ("a pressure, e.g. …").
- Everything else per `teaching-framework.md` §5: keyboard, labels, `aria-live` feedback, reduced motion, 390 px with no sideways scroll, 44 px targets; each bench has a text description.

## B6. Disclaimers to enforce

check-site must find all six strings, word for word, in the lab (straight apostrophes):
1. "Tire pressures, lever forces and damper sizes here are numbers for physics. They aren't recommended settings for any bike."
2. "This lab works out what physics says about braking. It isn't advice on how to brake or ride. Never test how hard a bike can stop."
3. "Never open, bleed or adjust a real brake or damper from this lab; brake and suspension service belongs to a trained mechanic following the maker's instructions."
4. "The Megavalanche is a real race, named only to set the scene; the team and rider are fictional, and the lab has no connection to the race."
5. "The tire's contact patch here is a simplified estimate; real patches depend on the tire too. The air pressures are NASA's average-day model."
6. "The brake's piston sizes come from one maker's published brake and are used as numbers; the oil, the bolts and the damper are model values."

**Where:**
- Disclaimer 1: the patch bench, the brake bench, the damper bench, Lessons 1 and 3 wherever a tire pressure appears, and the Pressure Sheet.
- Disclaimer 2: Lesson 2 and the Pressure Sheet.
- Disclaimer 3: Lessons 2 and 4 and the Pressure Sheet.
- Disclaimer 4: the opening screen and the Pressure Sheet.
- Disclaimer 5: the patch bench, the lift ride and the Pressure Sheet.
- Disclaimer 6: the brake bench, the parts box, the damper bench and the Pressure Sheet.

## B7. Acceptance criteria

1. Every A10 value is recomputed by `scripts/test-glacier-to-valley.mjs` from the lab's model through `fluids.js`, and matches the A10.1 script's independent formulas.
2. Every question in every lesson, practice sheet and final round is well formed: it accepts its own answer (typed with a unit, and at its three-figure rounding), rejects every trap with the right code, and no trap sits in the answer's window.
3. Units: `sg-abs` accepts 301 kPa, 3.01 bar, 43.7 psi and 0.301 MPa, and "301 N" is `wrong-unit`; `sq-pressure` accepts 6.29 MPa, 6290 kPa, 62.9 bar and 6.29 N/mm²; `sg-patch` accepts 32.7 cm² and 0.003 27 m²; `lf-buoy-v` accepts 20 cm³, 20 mL and 20 cc; `sg-oil` accepts 0.85 g/cm³, 0.85 g/mL and 850 kg/m³. "6 mm" is still a length and "70 000 N/m" still a stiffness.
4. `quantity.js`'s new kinds and `fluids.js` have unit tests, and every existing kit suite still passes.
5. All 15 unit skills are tracked: `questionKinds()` covers every skill in A2, and `activities.mjs` maps every kind.
6. The four MTB topic pages link to the four routes, Glacier to Valley first; the Physics course page's Unit 8 card is Glacier to Valley.
7. No bench shows a number a question asks for (B3).
8. The six disclaimers appear where B6 says, and check-site enforces them.
9. The final: 12 items, four rounds with A10's numbers, pass at 10 of 12 first tries; the `glacier-to-valley.final` row lists the 12 ids.
10. The Pressure Sheet prints on one Letter page in black from saved answers, with no recalculation.
11. The kit names no lab (check-site); no brand name appears anywhere in the lab, and the race is named only as context.
12. `node scripts/check-site.mjs` and every offline suite pass.
13. Accessibility: every interactive works by keyboard; feedback is announced; reduced motion shows static frames; no sideways page scroll at 390 px; touch targets ≥ 44 px.

## B8. Non-goals

- **Not bike setup:** no recommended tire pressures, brake or damper settings, ever (disclaimer 1). The 1.80 bar is a number for the physics.
- **Not riding advice:** no braking technique; the pitch-over figure is physics, never a target (disclaimer 2).
- **Not mechanical advice:** no bleeding, servicing or adjusting brakes or dampers (disclaimer 3).
- **Not about the race:** no results, times, routes or tips for it; the team is fictional (disclaimer 4).
- **No gas laws or temperature effects** (Unit 9), beyond naming them as left out.
- **No brake heat or rotor geometry** (Halfturn; Unit 9).
- **No sag or damping curves as functions** (Suspension & Systems Lab).

---

## Open questions for the owner (Gate B)

1. **Naming the Megavalanche** as context (F1, F2), as drafted, or "a real glacier-to-valley race in the French Alps" instead?
2. **New model values:** a model oil of 0.850 g/mL, a pit tank 0.30 m deep, a 220 mm rotor's pads at 100 mm, and the parts-box bolts. OK?
3. **The kit changes:** pressure, area, volume and density kinds in `quantity.js`, and a new `lesson-kit/fluids.js`. OK?
4. **The final covers 12 of 15 skills,** 3 per lesson, with a pass of 10 of 12 (`gauge-absolute`, `pascal` and `viscosity` are tracked in their lessons). OK?
5. **A sixth disclaimer** (the brake's sizes and the model values) beside the brief's five. OK?
6. **The Unit 8 card** on the Physics course page becomes Glacier to Valley. OK?
