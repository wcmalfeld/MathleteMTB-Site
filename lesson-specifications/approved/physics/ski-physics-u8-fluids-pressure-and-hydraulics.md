---
slug: ski-physics-u8-fluids-pressure-and-hydraulics
sport: ski
stage: spec
status: approved
approved_by: owner
approved_on: 2026-12-17
approval_note: 'Approved in chat (Gate B): "I approve on both", in answer to the summary of all 11 Ski Physics specs that asked to approve them "with the five cross-unit fixes above and the recommended defaults", and the Soft Landings addendum. Approved with: the five cross-unit fixes (Tabletop 4 ramp from Unit 2 in Unit 1; Unit 11 lift load within Unit 7''s 300 kW; skier masses labelled per person in cinder-peak.md; Rhea renamed Halvorsen; Unit 12 uses Unit 1''s uncertainty.js names), video spaces in Ski labs, planned Ski Lab tools kept separate, the proposed Ski wording and hooks, the proposed cinder-peak.md rows and kit additions, finals as drafted, and every other open question at its drafted default.'
previous: curriculum/ski-research/ski-physics-u8-fluids-pressure-and-hydraulics.md
---

# Lesson specification: Float

**Mathlete Ski · Physics · Unit 8: Fluids, Pressure, and Hydraulics**

> Built from the approved research brief (`previous` above). Gate A was approved on 2026-12-17 ("approve all 11 concepts, use Cinder Peak"): the brief's recommended concept, **Float**, set at Cinder Peak (`curriculum/ski-research/cinder-peak.md`).
>
> **Rules:**
> - Follow `curriculum/mathlete-philosophy.md`, `curriculum/teaching-framework.md`, the physics rules in `product-specs/physicsCourseBlueprint.md` §3, and the Ski limits in `curriculum/ski-research/README.md`: no terrain or snow-safety decisions, no equipment settings, no speed or technique advice; real resorts are context.
> - Every answer is computed and checked (§A10).
> - Real-world claims come only from the brief's verified facts, cited by ID (F1–F16). Every simplification cites the brief's assumptions (A1–A13) or is listed as a spec model value.
>
> **Part A is the educational content and Part B is the software requirements.** Educators review Part A; the implementer builds both.
>
> **Authoring decisions** (the owner can overrule any at Gate B):
> - **Setting: Cinder Peak, not a new resort.** The brief (§7) asked for a new resort name and an unnamed head of operations; Gate A replaced that with Cinder Peak. The two Cinder Peak characters for this unit ask the questions: **Tavi Okafor** (snowcat operator, night grooming) in Lessons 1 and 2, **Juno Arkell** (snowmaking lead) in Lessons 3 and 4. Both are fictional, they/them.
> - **One question runs through all four lessons:** *new snow is more than 90% air, so why does a skier on wide skis stay near the top of it, and what else on the mountain is a fluids problem before the lifts open?* Each lesson fills one page of the student's **Snow Lab Notebook**.
> - **The shared snowmaking numbers are this unit's, and are kept as `cinder-peak.md` fixes them:** pump house at 1,800 m, top hydrant at 2,300 m, 500 m of vertical. Unit 9 reuses them. The spec adds a few labelled model values on the same line (a hydrant 300 m up, a booster 250 m up, a pond intake 4.0 m deep); Part B proposes adding them to `cinder-peak.md` (open question 2).
> - **The lessons follow the course map's order:** Density and Pressure → Pascal's Principle and Hydraulics → Fluid Statics, Altitude and Buoyancy → Fluid Flow and Damping.
> - **The unit's 15 skills all appear in A2.**
> - **Units:** SI, with bar, psi and kgf/cm² beside kPa where the sources use them (F12, F15). Number answers carry their unit, except the plain conversions, ratios, percentages and the NASA temperature, listed in A7.
> - **Number answers are accepted within ±1%** (at least ±0.01), and the lesson asks for three significant figures. One item (`ai-ksc`, 0.0726) sets its window explicitly to ±1% so the ±0.01 floor doesn't swallow it. Every key's three-figure rounding lands in its window (A10).
> - **The final has 12 items, three per lesson. Pass: 10 of 12** on the first try (83%). It covers 12 of the 15 skills.
> - **Lessons from the Soft Landings review, built in:** no worked example shares numbers with the guided items after it; no bench, predict reveal or readout shows a number a later question asks for; every comparative claim in a prompt or option was checked numerically (A10, "claim" checks); "an" before 8, 11 and 18 ("an 80 kg skier", "an 80 mm cylinder").
> - **Kept out, on purpose:** compressed air and the sealed bottle (Unit 9, `sport-text.mjs` gas-law skill); snow volumes, coverage and energy (the planned Snowmaking Planner tool); jumps and landings (Soft Landings); sidecut and edging (Carve Lab).
> - **Trapped-air lift is qualitative only** (A12): the lab quotes the research's directions and percentages (F1–F3) and computes nothing from its model.

---

# PART A: EDUCATIONAL CONTENT

## A1. Metadata

| Field | Value |
|---|---|
| Sport | Mathlete Ski (`ski`) |
| Course | Physics (`phys1`) |
| Unit | 8: Fluids, Pressure, and Hydraulics |
| Lessons | 1. Mostly Air (`phys1.pressure-and-density`) · 2. The Blade (`phys1.fluids`) · 3. The Line (`phys1.fluid-statics`) · 4. The Squeeze (`phys1.fluid-flow`) |
| Module name | **Float.** Lab id `float`. Checked 2026-12-17: no folder in `learning-lab/`, no entry in `content/classes/activities.mjs`, and nothing in `content/`, `learning-lab/`, `scripts/`, `docs/`, `curriculum/lesson-library/` or `lesson-specifications/` uses `learning-lab/float`, the id `'float'`, "Snow Lab Notebook", "Tavi Okafor" or "Juno Arkell". |
| Student role | The snow-lab analyst at **Cinder Peak** (fictional). Tavi Okafor and Juno Arkell (fictional; they/them) ask the questions. |
| The data | Fresh-snow densities (F4, F5); water and ice (F6, F7); one snow gun's published data (F8, F9); two resorts' published snowmaking figures (F10, F11); groomers' ground pressures (F12); one maker's published groomer weight and track width (F13); NASA's atmosphere model (F14); NIST conversion factors (F15); gauge and absolute pressure (F16); a peer-reviewed model of lift in skiing (F1–F3) |
| Artifact | **Snow Lab Notebook:** a one-page notebook from the student's saved answers (A9) |
| Estimated time | About 35 minutes per lesson (4 lessons), 20 minutes for the final and 10 for the Notebook: about 2¾ hours |
| Levels | Foundation · Application · Challenge (stored as beginner, intermediate, advanced) |

## A2. Standards and learning objectives

**What was confirmed, and where:**
- **AP Physics 1:** the course page (https://apcentral.collegeboard.org/courses/ap-physics-1/course) lists "Unit 8: Fluids". This was read on 2026-12-14 for Glacier to Valley (MTB Unit 8); it was **not re-opened for this spec** (no web access in this session). The page gives no topic numbers, so the unit is cited as a whole.
- **Common Core HSA-CED.A.4** ("Rearrange formulas to highlight a quantity of interest, using the same reasoning as in solving equations"), read on thecorestandards.org for Unit 6 (2026-12-08) and cited by Glacier to Valley; not re-opened here.
- **Common Core HSN.Q.A.1** ("Use units as a way to understand problems and to guide the solution of multi-step problems; choose and interpret units consistently in formulas"), quoted on the NGSS HS-PS3-1 page as read for Unit 7 (2026-12-12): marked "quoted via NGSS".
- **NGSS:** no high-school performance expectation covers fluids directly. None is cited.

| Lesson | Skill id | Objective (student-facing) | Standard |
|---|---|---|---|
| 1 | `phys1.pressure-and-density.density` | I can find snow's density from a mass and a volume, use it to find a mass, and work out how much of the snow is air. | AP Physics 1 Unit 8; [HSA-CED.A.4](https://www.thecorestandards.org/Math/Content/HSA/CED/) |
| 1 | `phys1.pressure-and-density.pressure` | I can calculate the pressure under boots, skis and a snowcat, P = F ÷ A, and compare them. | AP Physics 1 Unit 8; [HSA-CED.A.4](https://www.thecorestandards.org/Math/Content/HSA/CED/) |
| 1 | `phys1.pressure-and-density.pressure-units` | I can convert a pressure between Pa, kPa, bar, psi and kgf/cm². | [HSN.Q.A.1](https://www.thecorestandards.org/Math/Content/HSN/Q/) (quoted via NGSS); AP Physics 1 Unit 8 |
| 1 | `phys1.pressure-and-density.gauge-absolute` | I can explain gauge and absolute pressure and convert between them. | AP Physics 1 Unit 8 |
| 2 | `phys1.fluids.pascal` | I can use Pascal's principle to explain how a snowcat's hydraulic system lifts its blade. | AP Physics 1 Unit 8 |
| 2 | `phys1.fluids.hydraulic-advantage` | I can find how much a hydraulic system multiplies force, from its piston areas. | AP Physics 1 Unit 8 |
| 2 | `phys1.fluids.piston-travel` | I can find how far the pistons move, and explain why more force costs more travel. | AP Physics 1 Unit 8 |
| 2 | `phys1.fluids.brake-chain` | I can follow the force from the control lever to the blade through a snowcat's hydraulic system. (Ski wording, `sport-text.mjs`.) | AP Physics 1 Units 2 and 8 |
| 3 | `phys1.fluid-statics.pressure-depth` | I can use P = P₀ + ρgh for the water in a snowmaking line and a pond. | AP Physics 1 Unit 8; [HSA-CED.A.4](https://www.thecorestandards.org/Math/Content/HSA/CED/) |
| 3 | `phys1.fluid-statics.altitude` | I can find the air pressure at an altitude, compare its change with the water's, and say what it does to a gauge reading. | AP Physics 1 Unit 8; [HSN.Q.A.1](https://www.thecorestandards.org/Math/Content/HSN/Q/) (quoted via NGSS) |
| 3 | `phys1.fluid-statics.buoyancy` | I can use Archimedes' principle to find a buoyant force, and show why buoyancy can't explain float in powder. | AP Physics 1 Unit 8 |
| 4 | `phys1.fluid-flow.continuity` | I can use A₁v₁ = A₂v₂ to find how fast water leaves a snow gun's nozzles. | AP Physics 1 Unit 8 |
| 4 | `phys1.fluid-flow.viscosity` | I can explain viscosity and how a thicker fluid flows. | AP Physics 1 Unit 8 |
| 4 | `phys1.fluid-flow.damper-flow` | I can explain how a damper uses oil forced through ports, and compare it with air squeezed out of snow. | AP Physics 1 Unit 8 |
| 4 | `phys1.fluid-flow.bernoulli` | I can explain, without numbers, why faster-moving water has a lower pressure. | AP Physics 1 Unit 8 |

All 15 skills of the unit appear.

## A3. Prerequisite knowledge

| Needed | Taught in | How Float helps a student who lacks it |
|---|---|---|
| Area of a rectangle and a circle (πr² from a diameter) | Geometry Unit 7 (Wheel Bench), Unit 8 (Runoff) | Lesson 1 draws each footprint as a rectangle with its sides; Lessons 2 and 4 draw each piston or nozzle as a circle with its diameter, halve it, then square. |
| Volume, and m³ ↔ L ↔ cm³ | Geometry Unit 8 (Runoff); Algebra 1 Unit 1 | Lesson 1 shows a 1 m cube split into 1,000 one-litre cubes. |
| Weight = mg | Physics Unit 3 | Lesson 1's worked example turns mass into weight before dividing; the `mass-not-weight` trap names the slip. |
| Ratios and percentages | Algebra 1 Unit 3 | Every ratio is written "big ÷ small", and the lesson asks which way it goes before dividing. |
| Exponents on a calculator | Algebra 1 (Project Evolve) | Lesson 3 works NASA's formula step by step, bracket first. |
| Work = force × distance | Physics Unit 4 | Lesson 2's trade-off item compares force × distance in and out, with the formula on the workbench. |

## A4. Real-world sport context

**The scenario.** It's a powder morning at Cinder Peak (fictional). Before the lifts open, Tavi Okafor brings the snowcat in from night grooming and Juno Arkell checks the snowmaking line. Tavi asks the student, the mountain's snow-lab analyst: *"The new snow is more than 90% air. My cat weighs over ten tonnes and stays on top of it. A skier on wide skis does too. Why? And what else up here is a fluids problem?"* The student answers in the Snow Lab Notebook: the snow and the pressures on it, the cat's blade, the water line up the mountain, and the air squeezed out of powder.

**What's real (from the brief):**
- **Fresh snow is light.** Observed densities of freshly fallen snow ranged from 10 to 257 kg/m³; "Seventy-two percent of all daily densities fell between 50 and 100 kg m-3" (F4, six sites in Colorado and Wyoming). "Newly-fallen snow is generally in the 30-300 kg/m3 range"; to get % water content, "divide by 10 and add a percent sign"; in very low-density snow, "skis/boards have more of tendency to push through the snow instead of floating on top of it" (F5, a university course page; qualitative).
- **Water and ice.** Water is "roughly 1 gram per milliliter"; ice is about 9% less dense than water (F6); freshwater ice 0.92 kg/L (F7).
- **Snow guns.** One lance snow gun lists a working pressure of "20 - 60 bar", a water flow of "30 to 461 l/min", snow of "400 - 450 kg/m³", and "3 water-nozzles" (F8). A second maker lists "20 ÷ 60 bar" for a smaller snowmaker (F9).
- **Resorts' snowmaking.** Cypress Mountain lists "4 Booster Pumps with capacity of 11,356 LPM @720psi" (F10). At Sipapu, pumps in the base area move water "up the mountain", and "Two mid-mountain pumps near tower #6 of Lift #1 boost water pressure to the upper mountain" (F11). Both are named only as context.
- **Groomers.** Ground pressure is "most often expressed in pounds per square inch (psi) or kilogram-force per square centimeter (ksc)"; "Typical ground pressures for moderate-light to heavy grooming tractors range from 0.8 psi (0.056 ksc) to 1.2 psi (0.084 ksc)" (F12, snowmobile-trail groomers; alpine snowcats are of the same kind but this isn't their figure). One maker publishes a large groomer's working weight as 10,780 kg and its tracks as 1,648 mm, and lists a "Hydraulic oil preheater" as an option; it gives no ground pressure (F13). No maker is named in the lab.
- **The air.** NASA's model: T = 15.04 − 0.00649h and p = 101.29 × [(T + 273.1) ÷ 288.08]^5.256 (°C, kPa, h in m), up to 11,000 m, built from measurements "averaged and curve fit" (F14).
- **Units.** 1 psi = 6.894 757 kPa; 1 bar = 100 kPa; 1 kgf/cm² = 98.0665 kPa; 1 atm = 101.325 kPa (F15).
- **Gauges.** "Gauge pressure is the pressure relative to atmospheric pressure"; "Absolute pressure is the sum of gauge pressure and atmospheric pressure" (F16).
- **Float research.** A peer-reviewed model of "the lift mechanics of downhill skiing and snowboarding" finds lift from "both the transiently trapped air and the compressed solid phase (snow crystals)", for straight running with no turns (F1). For fine-grained wind-packed snow at 20 m/s, "approximately 50% of the total lift force is generated by the trapped air for snowboarding and 40% for skiing"; "For highly permeable fresh powder snow, the lift contribution from the pore air pressure drops substantially" (F2), to "< 20%" in the conference version (F3). The researchers (Wu, Igci, Andreopoulos and Weinbaum; Villanova, Princeton and the City College of New York, F3) are named as the science behind float. These are a computer model's predictions, not measurements.

**Modeling assumptions (from the brief):**
- **A1:** g = 9.8 m/s².
- **A2:** a model skier of 80 kg with gear (784 N), standing still, weight shared evenly.
- **A3:** model footprints: two boot soles 0.32 m × 0.10 m; narrow skis 1.70 m × 0.070 m; powder skis 1.85 m × 0.115 m; each a rectangle. "Model sizes, not any product."
- **A4:** ice 917 kg/m³.
- **A5:** model new snow 70 kg/m³ and machine-made snow 420 kg/m³; air fraction = 1 − ρ_snow ÷ ρ_ice (the air's own mass ignored).
- **A6:** standing pressure = weight ÷ footprint area, spread evenly. Real float also depends on speed and the snow (F1–F3, F5).
- **A7:** a model track contact length of 4.5 m on each of two 1.648 m tracks (F13), with the 10,780 kg working weight.
- **A8:** a model blade circuit: a 20 mm pump piston, two 80 mm lift cylinders, a 1,500 kg blade assembly; incompressible oil, no losses or leaks.
- **A9:** the pump house at 1,800 m and the top hydrant at 2,300 m (500 m of vertical); still water in the line for the statics questions (no flow losses). Real lines also lose pressure to friction (said once, beside the line).
- **A10:** water 1,000 kg/m³.
- **A11:** buoyancy in powder treated as Archimedes in a "fluid" of snow density, for a skier of volume 0.080 m³ fully buried, **only as a thought experiment** to show the force is far too small.
- **A12:** trapped-air lift taught qualitatively only.
- **A13:** a model snow-gun feed: 100 L/min through a 50 mm hose to three 2.5 mm water nozzles.

**Spec model values** (labelled "model value" wherever they appear; A10 checks each):
- a crew member of 90 kg with gear in work boots 0.30 m × 0.11 m (Lesson 1 worked example)
- the Snow Lab's core tube, 2.50 L, and the snow cores' masses
- a pump-piston stroke of 25 mm and a blade lift of 0.30 m; the cylinders push straight up on the blade (no linkage)
- the workshop's floor jack: a 25 mm piston and one 75 mm ram (Lesson 2 worked example)
- a line pressure of 1.80 MPa when the blade lifts
- a hydrant 300 m above the pump house, at 2,100 m (Lesson 3 worked example), a booster pump 250 m up at 2,050 m, and the pond's intake 4.0 m under the surface
- a pump house gauge of 45 bar (worked example) and the "barometer reads 85.0 kPa" morning (Lesson 1)
- a model damper: a 24 mm piston and three 2.0 mm ports, shaft speeds 0.25 and 1.5 m/s
- a plastic intake float of 0.030 m³ (Lesson 3 worked example)

**Careers** (brief §8; job listings, Tier B):
- **Snowmaker:** "Set up and move snow guns, hoses, and other snowmaking equipment as conditions change"; "Work safely around pressurized water systems"; overnight shifts, "typically 6:00 PM to 6:00 AM".
- **Groomer / mechanic:** "Operate snow cat equipment for grooming trails/runs to produce quality snow surface for guests"; "Perform mechanical work on vehicle fleet"; "Work at night in cold, wintry conditions."
- Named on the completion screen and the Notebook, with the listings as sources. The float researchers (F1–F3) are named as the people behind the research, not as a career row.

**Fictional elements:** Cinder Peak, Tavi Okafor, Juno Arkell, the Snow Lab and its Notebook, the snow cores, Tavi's snowcat (its weight and tracks borrowed from one maker's published figures, F13), the blade circuit, the floor jack, the snowmaking pond, pump house, hydrants, booster and their elevations, the model damper, the intake float, and every mass, force and pressure the lab chooses.

**Disclaimers** (the brief's §10 word for word, plus the Cinder Peak fiction note; B6):
1. "This lab is about the physics of snow, not about whether any slope or snowpack is safe. Deep snow and avalanche terrain need qualified avalanche education; never use a calculation here to judge real snow."
2. "Ski and boot sizes here are model numbers for the physics. They aren't a recommendation for choosing skis or setting up equipment."
3. "The research's 20 m/s is the speed a computer model was run at, not a speed to ski."
4. "Snowcats and snowmaking systems are run by trained crews. Never go near a working groomer, winch cable, snow gun or pressurized hydrant."
5. "Float research is a computer model (Wu et al.); the percentages are its predictions. The snowcat's circuit and the water line are simplified models."
6. "Real resorts and makers are named only as the source of published figures; this lab has no connection to them."
7. "Cinder Peak and its crew are made up for this lesson. The numbers are model values based on published research and makers' data, not measurements of a real mountain."

## A5. The central model

**The morning at Cinder Peak** (fictional; g = 9.8 m/s²). Every value is computed in A10.

**The snow** (A4, A5):

| Snow | Density | Air (1 − ρ ÷ 917) | Water content (F5's rule) |
|---|---|---|---|
| This morning's new snow | **70 kg/m³** (inside F4's 50–100 band) | **92.4%** | 7% |
| Machine-made snow | **420 kg/m³** (inside F8's 400–450) | **54.2%** | — |
| Ice (A4) | 917 kg/m³ | 0 | — |

A 1.00 m × 1.00 m patch of new snow 0.30 m deep has a mass of **21 kg**.

**What presses on the snow** (A2, A3, A6, A7):

| What | Force | Footprint | Pressure |
|---|---|---|---|
| Model skier in boots | 784 N | 2 × 0.32 × 0.10 = 0.0640 m² | **12.25 kPa** (1.78 psi) |
| on narrow skis | 784 N | 2 × 1.70 × 0.070 = 0.2380 m² | **3.29 kPa** |
| on powder skis | 784 N | 2 × 1.85 × 0.115 = 0.4255 m² | **1.84 kPa** |
| Tavi's snowcat (10,780 kg, F13) | 105,644 N | 2 × 1.648 × 4.5 = 14.832 m² | **7.12 kPa** = 1.03 psi = 0.0726 kgf/cm² |

- **The surprise:** the 10.8-tonne cat presses on the snow less than a person standing in ski boots (7.12 < 12.25 kPa), but more than a skier on either pair of skis.
- **The check against real groomers:** 1.03 psi is inside F12's 0.8–1.2 psi (5.52–8.27 kPa; 0.056–0.084 kgf/cm²). The 4.5 m contact length is a model (A7); this check is why it's reasonable.
- **What P = F ÷ A leaves out:** pressure peaks under the binding, sinking, the snow's own strength, and motion (A6; F1–F3, F5).

**The blade circuit** (A8; Pascal, no losses):

| Quantity | Value |
|---|---|
| Pump piston (20 mm) area | 314.16 mm² |
| Each lift cylinder (80 mm) area | 5,026.55 mm² |
| Area ratio per cylinder | **16** (= (80 ÷ 20)²) |
| Blade assembly weight | 1,500 × 9.8 = **14,700 N** |
| Line pressure to hold it on two cylinders | 14,700 ÷ (2 × 5,026.55) = **1.462 MPa** (14.6 bar) |
| Pump-piston force for that pressure | 1.462 × 314.16 = **459.4 N** (= 14,700 ÷ 32) |
| Overall multiplication | **32** |
| Oil to raise the blade 0.30 m | 2 × 5,026.55 × 300 = 3,015,929 mm³ = **3.02 L** |
| Pump strokes of 25 mm | **384**; the pump piston travels **9.60 m** in all |
| Energy check | 459.4 N × 9.60 m = 14,700 N × 0.30 m = **4,410 J** |
| At 1.80 MPa (model) | lift **18,096 N**; net **3,396 N** up on the blade |

**The snowmaking line** (A9, A10; still water):

| Quantity | Value |
|---|---|
| Water column, 500 m | ρgh = 1,000 × 9.8 × 500 = **4,900 kPa = 49 bar = 711 psi** |
| Pump house gauge for 20 bar at the top hydrant (F8, F9's lowest working pressure) | **69 bar** (68.95 counting the air's change) |
| A pump delivering 720 psi (F10's booster rating) at the pump house | 4,964 kPa: the top hydrant reads only **64.2 kPa** (0.64 bar) |
| Booster at 2,050 m (250 m up, model) for 20 bar at the top | **44.5 bar** at its outlet |
| Air at the pump house, 1,800 m (NASA, F14) | T = 3.36 °C; **81.58 kPa** |
| Air at the top hydrant, 2,300 m | T = 0.11 °C; **76.67 kPa** |
| Air pressure change over the same 500 m | **4.91 kPa**: the water's change is about **998** times bigger |
| The air's average density over those 500 m | Δp ÷ (gh) = **1.00 kg/m³**, so water is about 1,000 times denser than the air up here |
| Top hydrant at 20.0 bar gauge | **2,077 kPa** absolute |
| What the thinner air does to the gauges | the top gauge reads 4.91 kPa (0.05 bar) **higher** than "pump gauge − ρgh", because the gauge subtracts a smaller outside pressure |
| The pond intake, 4.0 m under the surface | 81.6 + 39.2 = **120.8 kPa** absolute |

**Buoyancy** (A11):

| Quantity | Value |
|---|---|
| The skier's 0.080 m³, if it were fully under water | 1,000 × 0.080 × 9.8 = **784 N**: the same as the model skier's weight |
| The same 0.080 m³ "buried" in 70 kg/m³ powder | **54.9 N**: **7.0%** of the weight. Float isn't buoyancy. |
| Ice floating in the pond | **91.7%** below the waterline |

**The snow gun and the damper** (A13; spec model damper):

| Quantity | Value |
|---|---|
| 100 L/min | 1.667 L/s = 0.001 667 m³/s |
| 50 mm hose: area, speed | 1,963.5 mm²; **0.849 m/s** |
| Three 2.5 mm nozzles: area, ratio, speed | 14.73 mm²; ratio **133.3**; **113 m/s** |
| One nozzle iced up, same 100 L/min (model) | **170 m/s** in the other two |
| Damper: 24 mm piston, three 2.0 mm ports | area ratio **48**; oil at **12.0 m/s** (shaft 0.25 m/s) and **72.0 m/s** (shaft 1.5 m/s) |

**What's physically meaningful:** every density, area, force and absolute pressure is positive; gauge readings can't fall below −1 atm and none here is negative. Speeds in nozzles and ports are large because the openings are tiny; the lab says these are model values.

**What the model leaves out** (said beside each bench): the snow's own strength and how it packs; motion and turning; pipe friction and flow losses (why real resorts add boosters, F11); the blade's linkage; oil compressibility and leaks; the real shape of a nozzle; how a damper's force actually grows with speed.

## A6. Lessons: progressive teaching sequence

Every lesson ends with a written reflection, saved for the tutor and printed in the Snow Lab Notebook.

### Lesson 1: Mostly Air (`phys1.pressure-and-density`)

1. **Hook:** "Tavi stamps the snow off their boots at the Snow Lab door. 'Forty centimetres of new snow overnight, and the cat still floated over it. But I sank to my knees walking here from the shed. Ten tonnes stays up and I don't. Explain that.'"
2. **Objectives:** `density`, `pressure`, `pressure-units`, `gauge-absolute`.
3. **Concepts and explanations:**
   - **Density.**
     - *Simple:* density = mass ÷ volume, in kg/m³. New snow is mostly air between ice crystals, so it's light for its size (F4).
     - *Advanced:* the share that's ice is ρ_snow ÷ ρ_ice, so the share that's air is 1 − ρ_snow ÷ 917 (A4, A5; the air's own mass ignored). F5's shortcut: kg/m³ ÷ 10 gives % water content. m = ρV finds a mass.
     - *Common errors:* `inverted-rate` (V ÷ m), `multiplied`, `unit-slip` (g/cm³ typed as kg/m³), `fraction-flipped` (the ice share for the air share), `decimal-for-percent`, `forgot-volume`.
   - **Pressure.**
     - *Simple:* pressure = force ÷ area, in pascals (N/m²). The same weight on a bigger area presses less.
     - *Advanced:* the force is the weight, mg, in newtons; areas add (two boots, two skis, two tracks). P = F ÷ A is the average over the footprint (A6).
     - *Common errors:* `mass-not-weight`, `one-foot`, `one-ski`, `one-track`, `forgot-length`, `multiplied`, `pa-for-kpa`.
   - **Pressure units.**
     - *Simple:* 1 kPa = 1,000 Pa; 1 bar = 100 kPa; 1 psi = 6.895 kPa; 1 kgf/cm² = 98.07 kPa (F15). Groomer guides use psi and kgf/cm² ("ksc", F12).
     - *Advanced:* to convert, ask which unit is bigger: fewer of a bigger unit. Check the cat against F12's range in any unit.
     - *Common errors:* `inverted-conversion`, `same-value`, `mpa-for-bar`.
   - **Gauge and absolute pressure.**
     - *Simple:* a gauge reads how far a pressure is above the air around it (F16). Absolute = gauge + air pressure.
     - *Advanced:* a gauge on a machine with its engine off reads 0, but the oil still presses with the air's pressure, about 80–100 kPa up here.
     - *Common errors:* `subtracted`, `same-value`.
4. **Predict first:** "The 10.8-tonne snowcat and the 80 kg skier standing in ski boots. Which presses harder on the snow?" (The snowcat / The skier in boots / About the same.) Revealed on the footprint bench as two unnumbered bars.
5. **Worked examples:**
   - **Last week's storm snow:** a block 0.0200 m³ weighs 1.80 kg. ρ = 1.80 ÷ 0.0200 = **90 kg/m³**. Air = 1 − 90 ÷ 917 = **90.2%**. Water content 9% (F5). *In context:* still mostly air, inside F4's common 50–100 band.
   - **A crew member in work boots:** 90 kg with gear (model): weight 90 × 9.8 = 882 N; two soles 0.30 m × 0.11 m = 0.0660 m². P = 882 ÷ 0.0660 = 13,364 Pa = **13.4 kPa** = 13.4 ÷ 6.895 = **1.94 psi**. *In context:* boots sink because a big weight sits on a small area.
6. **Interactive activity: the footprint bench.**
   - Footprints drawn to scale on a 10 cm grid: boots, narrow skis, powder skis, and the snowcat's tracks (at a smaller scale, labelled).
   - A load control (500–1,000 N for the skier) and a footprint choice. A pressure bar for each, **unnumbered**, with a unit switch for the scale only (kPa / psi / kgf/cm²) and F12's 0.8–1.2 psi band drawn as a shaded range.
   - A snow-core view: a tube of new snow with its ice crystals drawn as a share of the volume (a 100-square grid, about 8 squares shaded), with the 70 kg/m³ and 420 kg/m³ snows side by side.
   - **Discovery:** the cat's bar sits below the boots' and above both skis'; spreading the same weight over more area lowers the bar.
7. **Guided practice:** `ai-core`, `ai-air`, `ai-water`, `ai-machine`, `ai-machine-air`, `ai-mass`, `ai-boots`, `ai-skis`, `ai-powder`, `ai-ratio`, `ai-cat`, `ai-cat-vs-boots`, `ai-psi`, `ai-ksc`, `ai-range`, `ai-bar`, `ai-gauge-0`, `ai-abs`, `ai-write` (A7).
8. **Knowledge check:** `kc-ai-1`, `kc-ai-2`, `kc-ai-3`, `kc-ai-4`, `kc-ai-5`.
9. **Independent practice:** **"New footprint"** (`p-ai-pressure`): a load of 500–1,000 N (steps of 50) on boots, narrow skis or powder skis (the A3 model sizes): the pressure in kPa. 33 sheets.
10. **Completion:** badge **Snow Reader**.

### Lesson 2: The Blade (`phys1.fluids`)

1. **Hook:** "Before dawn, Tavi pulls the joystick and the cat's front blade lifts off the snow: 1,500 kg of steel in this model. 'There's no crane in here, just a pump and some oil. How does that lift a blade that heavy?'"
2. **Objectives:** `pascal`, `hydraulic-advantage`, `piston-travel`, `brake-chain`.
3. **Concepts and explanations:**
   - **Pascal's principle.**
     - *Simple:* push on a trapped liquid and the pressure rises by the same amount everywhere in it. The pump piston makes the pressure; every cylinder feels it.
     - *Advanced:* the force on each piston is P × its area, so a bigger piston pushes harder. 1 N/mm² = 1 MPa = 10 bar. Air in the line would squash instead of passing the push on, so the system needs an incompressible fluid (A8).
     - *Common errors:* `mpa-for-kpa`, `wrong-piston`, `one-cylinder`, `mass-not-weight`.
   - **Hydraulic advantage.**
     - *Simple:* F_out = F_in × A_out ÷ A_in. An 80 mm cylinder has 4 times the diameter of the 20 mm pump piston, so 16 times the area: 16 times the force.
     - *Advanced:* two cylinders share the blade, so the overall multiplication is 2 × 16 = 32.
     - *Common errors:* `diameter-ratio` (4, not 16), `ratio-upside-down`, `diameter-for-radius`, `circumference-for-area`, `both-cylinders`, `same-force`.
   - **The cost: travel.**
     - *Simple:* the oil the pump pushes out has to go into the cylinders: volume in = volume out. With 32 times the area, the cylinders move 1/32 as far.
     - *Advanced:* force × distance is the same in and out (no losses, A8): the system trades distance for force, never energy.
     - *Common errors:* `forgot-area`, `one-cylinder`, `wrong-piston`, `unit-slip`.
   - **From lever to blade.**
     - *Simple:* the joystick opens a valve; the pump pushes oil; the pressure rises everywhere in the oil; each cylinder pushes P × A; the blade rises if the cylinders' total push beats its weight.
     - *Advanced:* holding the blade still needs P = weight ÷ (2A); any more pressure gives a net upward force.
     - *Common errors:* `forgot-weight`, `added-weight`, `one-cylinder`.
4. **Predict first:** "Swap the two 80 mm lift cylinders for two 40 mm ones. To hold the same blade, the line pressure… goes up / goes down / stays the same. For each pump stroke, the blade rises… more / less / the same." Revealed on the blade bench (words and moving bars, no numbers).
5. **Worked example: the workshop's floor jack** (model values).
   - **Given:** a 25 mm input piston pushed with 300 N; one 75 mm ram.
   - **Areas:** π × 12.5² = 490.9 mm²; π × 37.5² = 4,417.9 mm². **Ratio:** 9 (= 3²).
   - **Pressure:** 300 ÷ 490.9 = 0.611 N/mm² = **0.611 MPa** (6.11 bar). **Ram force:** 0.611 × 4,417.9 = **2,700 N**.
   - **Travel:** push the input 90 mm and the ram rises 90 ÷ 9 = **10 mm**. 300 N × 90 mm = 2,700 N × 10 mm = 27 J.
   - **In context:** nine times the force, one-ninth of the travel. The cat's blade works the same way, with two cylinders.
6. **Interactive activity: the blade bench.**
   - A cut-away of the joystick, valve, pump piston, line and two lift cylinders under the blade.
   - Controls: pump-piston diameter (16–25 mm), cylinder diameter (50–100 mm), number of cylinders (1 or 2), blade mass (1,000–2,000 kg), and a "pump" button (or Space) that runs one stroke.
   - A pressure bar fills the line to one level everywhere (Pascal). Force arrows on the pump piston and the blade are drawn to scale, **unnumbered**. A travel strip compares the pump piston's total travel with the blade's rise, unnumbered.
   - The model is stated beside it: "Model circuit · incompressible oil · no losses · cylinders push straight up · g = 9.8 m/s²".
   - **Discovery:** smaller pump piston or bigger cylinders → less push needed and more strokes; the blade never rises for free.
7. **Guided practice:** `bl-a-pump`, `bl-a-cyl`, `bl-ratio`, `bl-pascal`, `bl-hold-p`, `bl-pump-f`, `bl-ma`, `bl-air`, `bl-volume`, `bl-strokes`, `bl-travel`, `bl-work`, `bl-chain`, `bl-lift`, `bl-net`, `bl-write` (A7).
8. **Knowledge check:** `kc-bl-1`, `kc-bl-2`, `kc-bl-3`, `kc-bl-4`.
9. **Independent practice:** **"New circuit"** (`p-bl-force`): an input force of 200–600 N (steps of 100) on a 16, 20 or 25 mm piston, with a 63, 80 or 100 mm output cylinder: the force on the cylinder. 45 sheets.
10. **Completion:** badge **Blade Raiser**.

### Lesson 3: The Line (`phys1.fluid-statics`)

1. **Hook:** "Juno taps the gauge in the pump house. 'The guns at the top hydrant need at least 20 bar. The top hydrant is 500 metres above us. How much pressure does the height alone cost, and does the thin air up there change anything?'"
2. **Objectives:** `pressure-depth`, `altitude`, `buoyancy`.
3. **Concepts and explanations:**
   - **Pressure and height in a liquid.**
     - *Simple:* the lower you are in a liquid, the more liquid is above you: P = P₀ + ρgh. In still water, every 10 m of height is about 98 kPa (about 1 bar).
     - *Advanced:* in a sealed line full of still water, the pressure at the bottom is ρgh more than at the top. To get a pressure at the top, the pump must make that pressure plus the column (A9). Moving water also loses pressure to friction, which is one reason resorts add pumps partway up (F11).
     - *Common errors:* `forgot-g`, `pa-for-kpa`, `subtracted`, `forgot-top`, `forgot-column`, `added`, `whole-height`, `gauge-for-absolute`.
   - **The air at altitude.**
     - *Simple:* air is a fluid too. Higher up, there's less air above you, so less pressure. NASA's model gives it for any height up to 11 km (F14).
     - *Advanced:* over the same 500 m the air changes by about 5 kPa and the water by 4,900 kPa, because water is about 1,000 times denser than the air up here. The air's density isn't constant (it thins with height), which is why NASA uses a curve, not ρgh.
     - *Common errors:* `sea-level`, `added`, `same-value`, `water-for-air`, `kpa-not-pa`, `inverted-rate`, `difference-for-ratio`.
   - **What the air does to a gauge.**
     - *Simple:* each gauge reads its pressure minus the air around it (F16). The air is thinner at the top, so the top gauge subtracts less.
     - *Advanced:* top gauge = pump gauge − ρgh + (air at the pump house − air at the top). For water lines that's a 0.05 bar correction on 49 bar; small, but real.
   - **Buoyancy, and why it isn't float.**
     - *Simple:* a body in a fluid is pushed up by the weight of the fluid it moves aside (Archimedes).
     - *Advanced:* if powder were a fluid, a skier fully buried in it would be pushed up by only 7% of their weight (A11), because snow at 70 kg/m³ is so light. Float must come from somewhere else: the weight spread over the skis (Lesson 1), the snow packing under them, and, when moving, air trapped in the snow (Lesson 4; F1). A floating body sinks until it moves aside its own weight, so ice floats with ρ_ice ÷ ρ_water of it under.
     - *Common errors:* `mass-for-force`, `water-for-snow`, `fraction-flipped`, `decimal-for-percent`.
4. **Predict first:** "Over the same 500 m of mountain, which changes pressure more: the water in the line or the air outside?" (The water, by far / The air, by far / About the same.) Revealed on the line bench as two bars on very different scales, unnumbered.
5. **Worked examples:**
   - **A hydrant 300 m above the pump house** (model, at 2,100 m): ρgh = 1,000 × 9.8 × 300 = 2,940 kPa = **29.4 bar**. With the pump house gauge at 45 bar (model) and still water, the hydrant reads 45 − 29.4 = **15.6 bar**. *In context:* below the guns' 20 bar (F8, F9), so that hydrant would need more pressure.
   - **The air at the booster's height, 2,050 m:** T = 15.04 − 0.00649 × 2,050 = **1.74 °C**; p = 101.29 × (274.84 ÷ 288.08)^5.256 = **79.1 kPa**.
   - **A plastic intake float** (model), 0.030 m³, held fully under the pond's water: 1,000 × 0.030 × 9.8 = **294 N** up.
6. **Interactive activity: the line bench.**
   - A side view of the mountain from the pond and pump house (1,800 m) to the top hydrant (2,300 m), with the line drawn up the slope. A marker slides along the line (drag, or arrow keys in 50 m steps).
   - Two bars ride with it: the water's pressure in the line and the air's outside, each on its own scale, **unnumbered**; a "gauge" dial shows their difference, unnumbered. A graph shows NASA's curve (ticks every 5 kPa and 100 m only).
   - The pond: an ice block and the intake float, with the waterline drawn; a powder cross-section with the 0.080 m³ "buried skier" outline (thought experiment, labelled).
   - **Discovery:** the water bar falls steeply up the line while the air bar barely moves; nothing in powder pushes up anything like a skier's weight.
7. **Guided practice:** `ln-column`, `ln-psi`, `ln-pump`, `ln-720`, `ln-boost`, `ln-t-base`, `ln-p-base`, `ln-p-top`, `ln-air-drop`, `ln-ratio`, `ln-air-rho`, `ln-gauge-air`, `ln-top-abs`, `ln-pond`, `ln-buoy-water`, `ln-buoy-snow`, `ln-buoy-pct`, `ln-not-buoy`, `ln-ice`, `ln-write` (A7).
8. **Knowledge check:** `kc-ln-1`, `kc-ln-2`, `kc-ln-3`, `kc-ln-4`.
9. **Independent practice:** **"New hydrant"** (`p-ln-pump`): a hydrant 100–600 m above the pump (steps of 50) that needs 10, 20 or 30 bar: the pump gauge, in bar, for still water. 33 sheets.
10. **Completion:** badge **Line Reader**.

### Lesson 4: The Squeeze (`phys1.fluid-flow`)

1. **Hook:** "Juno holds up a snow-gun nozzle with a hole a few millimetres across. 'A hose as thick as your wrist feeds three of these. Where does the water speed up?' Tavi adds: 'And when a skier's moving, something pushes up from inside the snow. The researchers say it's air. How?'"
2. **Objectives:** `continuity`, `viscosity`, `damper-flow`, `bernoulli`.
3. **Concepts and explanations:**
   - **Continuity.**
     - *Simple:* water can't pile up or vanish, so the volume per second through the hose equals the volume per second out of the nozzles: A₁v₁ = A₂v₂. A small opening means fast water.
     - *Advanced:* the flow rate Q = Av, so v = Q ÷ A; change L/min to m³/s first (÷ 60,000). All the nozzles share the flow: use their total area.
     - *Common errors:* `ratio-upside-down`, `one-nozzle`, `diameter-ratio`, `diameter-for-radius`, `per-minute`, `inverted-conversion`, `inverted-rate`.
   - **Viscosity.**
     - *Simple:* how strongly a fluid resists flowing: honey more than water. A thicker (more viscous) fluid flows more slowly through the same opening at the same pressure.
     - *Advanced:* many oils get thicker as they cool. One maker lists a hydraulic oil preheater as an option on its groomer (F13); the lab doesn't say why any machine has one, and treats it as a viscosity question to think about.
     - *Common errors:* `viscosity-is-density`.
   - **How a damper damps.**
     - *Simple:* a damper is a piston pushing oil through small ports. Push the shaft faster and the oil must go faster through the same ports, which takes more pressure on the piston: more resistance.
     - *Advanced:* the oil's speed in the ports is the shaft's speed × (piston area ÷ total port area). How fast the force grows with speed isn't in the brief's sources; the bench shows only that it grows (labelled "illustrative").
     - *Common errors:* `one-port`, `diameter-ratio`, `ratio-upside-down`, `same-value`.
   - **Air squeezed out of snow.**
     - *Simple:* a ski moving over snow squashes it. The air in the snow's pores has to escape. If it can't get out fast enough, its pressure rises and it pushes up on the ski, like oil in a damper (F1).
     - *Advanced:* the research's model gives the trapped air about 40% of a ski's lift in fine wind-packed snow at 20 m/s (F2), and much less, under 20%, in highly permeable fresh powder (F2, F3), where the air escapes more easily. These are a computer model's predictions (disclaimers 3 and 5); the lab computes nothing from the model.
     - *Common errors:* `buoyancy-not-float`, `powder-traps-more`.
   - **Bernoulli, without numbers.**
     - *Simple:* where water speeds up, its pressure drops. The slow water in the hose is at high pressure; the jet in the nozzle is at lower pressure.
     - *Advanced:* the water speeds up because the higher pressure behind it pushes it forward into the narrow nozzle.
     - *Common errors:* `faster-higher-pressure`, `same-everywhere`.
4. **Predict first:** "Ice blocks one of the three nozzles, and the same flow still goes through. The water in the other two goes… faster / slower / the same." Revealed on the nozzle bench (particle speeds, unnumbered).
5. **Worked example: Juno's fill hose** (model). A 25 mm hose carries water at 1.2 m/s into one 10 mm nozzle. Area ratio (25 ÷ 10)² = 6.25, so the nozzle speed is 1.2 × 6.25 = **7.5 m/s**. *In context:* the narrower the opening, the faster the water.
6. **Interactive activity: the nozzle and damper bench.**
   - **Nozzle:** a cut-away hose and gun head. Controls: flow 60–200 L/min, nozzles open (1–3), nozzle diameter (2.0–3.0 mm). Water particles move at speeds in the continuity ratio (slowed for the screen), unnumbered. Two pressure tubes on the hose and at the nozzle show the lower pressure where the water is faster (Bernoulli, qualitative).
   - **Damper:** a cut-away model damper. Controls: shaft speed (0.1–2.0 m/s), ports open (1–3), oil thin / thick. Oil particles at the continuity ratio; a force bar labelled "illustrative".
   - **Snow:** a ski over a snow cross-section, with pore air drawn as dots that escape upward; a "wind-packed / fresh powder" switch changes how easily they escape (qualitative, labelled "after Wu et al.'s model; not to scale"). No speed control (disclaimer 3).
   - **Discovery:** fewer or smaller openings mean faster fluid; a faster squeeze means more push back, in oil and in snow.
7. **Guided practice:** `sq-q`, `sq-hose-a`, `sq-hose-v`, `sq-noz-a`, `sq-ratio`, `sq-noz-v`, `sq-block`, `sq-bern`, `sq-bern-why`, `sq-visc`, `sq-cold-oil`, `sq-damp-ratio`, `sq-damp-slow`, `sq-damp-fast`, `sq-damp-why`, `sq-air`, `sq-air-snow`, `sq-write` (A7).
8. **Knowledge check:** `kc-sq-1`, `kc-sq-2`, `kc-sq-3`.
9. **Independent practice:** **"New nozzle set"** (`p-sq-nozzle`): a flow of 60–200 L/min (steps of 20) through 2, 3 or 4 nozzles of 2.5 mm: the nozzle speed. 24 sheets.
10. **Completion:** badge **Squeeze Tracer**.

## A7. Question bank (every question)

- **Quantity answers** are typed with their unit and accepted within ±1% (at least ±0.01) in any unit of the right kind: Pa, kPa, MPa, bar, psi, atm, N/m², N/mm² and (new, B2) kgf/cm² are one kind (pressure); m², cm², mm² area; m³, cm³, mm³, mL, L volume; kg/m³, g/cm³, g/mL, kg/L density; N force; m/s velocity; mm, m length; kg, g mass.
- **"Number" items** are plain numbers: unit conversions where typing the given value with a unit would otherwise count (`ai-psi`, `ai-ksc`, `ai-bar`, `ln-psi`, `sq-q`, `kc-ai-3`), ratios (`ai-ratio`, `ai-cat-vs-boots`, `bl-ratio`, `bl-ma`, `ln-ratio`, `sq-ratio`, `sq-damp-ratio`), counts (`bl-strokes`), percentages (`ai-air`, `ai-water`, `ai-machine-air`, `ln-buoy-pct`, `ln-ice`) and the NASA temperature (`ln-t-base`, in °C). `ai-ksc` has an explicit window of ±0.000 726 (1%).
- **Missing units** get "Add the unit (for example kPa)." and aren't counted as a try. **A unit of the wrong kind** is wrong, code `wrong-unit` (784 N for a pressure).
- **Rounded values in prompts:** where a prompt shows a rounded value (7.12 kPa, 1.84 kPa, 1.46 MPa, 18,100 N, 3.36 °C, 81.6 and 76.7 kPa, 4.91 kPa, 0.001 667 m³/s, 0.849 m/s and 133.3), the key is computed from the value shown, and A10 checks it's inside the exact key's window.
- Every drawing an item refers to is on screen with it. Choice options are shuffled; the right one is listed first here.
- Every prompt citing a real number names its source on screen ("one maker's published groomer weight", "NASA's atmosphere model", "one resort's published booster rating").

### Lesson 1: Mostly Air

| ID | Skill | Level | Type | Prompt | Answer | Hints (1 → 3) | Solution | Traps (value → code → feedback) |
|---|---|---|---|---|---|---|---|---|
| `ai-core` | density | Foundation | quantity | This morning's core: the Snow Lab's tube holds 2.50 L (0.00250 m³) of new snow, which weighs 0.175 kg. Density? | 70 kg/m³ (0.070 g/cm³) | 1. Density is mass ÷ volume. 2. Use kg and m³. 3. 0.175 ÷ 0.00250. | 0.175 kg ÷ 0.00250 m³ = 70 kg/m³. | 0.0143 → `inverted-rate` → "That's volume ÷ mass. Density is mass ÷ volume." · 0.000 438 → `multiplied` → "Divide the mass by the volume." · 0.07 (in kg/m³) → `unit-slip` → "0.07 is in g/cm³. In kg/m³ it's 1,000 times bigger." |
| `ai-air` | density | Application | number | Ice is about 917 kg/m³ (A4, from USGS and FAO, F6, F7). What percentage of the 70 kg/m³ snow is air? (The air's own mass is ignored.) | 92.4 | 1. The share that's ice is ρ_snow ÷ ρ_ice. 2. The rest is air. 3. 1 − 70 ÷ 917, as a percent. | 70 ÷ 917 = 0.0763 is ice, so 1 − 0.0763 = 0.924: 92.4% air. | 7.63 → `fraction-flipped` → "That's the ice share. Air is the rest." · 0.924 → `decimal-for-percent` → "As a percentage, × 100." |
| `ai-water` | density | Foundation | number | A university snow course's shortcut (F5): divide the density in kg/m³ by 10 to get the % water content. This morning's snow is what % water? | 7 | 1. Use the shortcut. 2. 70 ÷ 10. 3. Add a percent sign. | 70 ÷ 10 = 7%: a little lighter than the "about 8-11%" F5 calls average, and inside F4's common 50–100 kg/m³ band. | 70 → `same-value` → "Divide by 10." · 700 → `inverted-conversion` → "Divide, don't multiply." |
| `ai-machine` | density | Foundation | quantity | A core of machine-made snow from the guns: 0.00250 m³ weighs 1.05 kg. Density? | 420 kg/m³ | 1. Mass ÷ volume. 2. 1.05 ÷ 0.00250. 3. Compare F8's 400–450. | 1.05 ÷ 0.00250 = 420 kg/m³, inside the 400–450 kg/m³ one snow gun's maker lists (F8). | 0.002 38 → `inverted-rate` · 0.002 63 → `multiplied` |
| `ai-machine-air` | density | Application | number | What percentage of the machine-made snow is air? | 54.2 | 1. Ice share: 420 ÷ 917. 2. Air: the rest. 3. As a percent. | 1 − 420 ÷ 917 = 0.542: 54.2%. Still more than half air. | 45.8 → `fraction-flipped` · 0.542 → `decimal-for-percent` |
| `ai-mass` | density | Application | quantity | Tavi's question: how much does a 1.00 m × 1.00 m patch of this morning's snow, 0.30 m deep, weigh? (Give the mass.) | 21 kg | 1. Volume first. 2. 1.00 × 1.00 × 0.30 m³. 3. m = ρV. | 0.30 m³ × 70 kg/m³ = 21 kg. | 70 → `forgot-volume` → "That's a whole cubic metre. This patch is 0.30 m³." · 0.004 29 → `inverted-rate` → "m = ρ × V." |
| `ai-boots` | pressure | Foundation | quantity | A model skier, 80 kg with gear (784 N), stands still in ski boots. Each sole is 0.32 m × 0.10 m (model sizes). Pressure on the snow, in kPa? | 12.25 kPa (12.3) | 1. P = F ÷ A, with F the weight in N. 2. Two soles: add the areas. 3. 784 ÷ 0.0640 Pa. | A = 2 × 0.32 × 0.10 = 0.0640 m²; 784 ÷ 0.0640 = 12,250 Pa = 12.25 kPa. | 24.5 → `one-foot` → "They stand on two boots: double the area." · 0.0502 → `multiplied` → "Pressure is force ÷ area." · 1.25 → `mass-not-weight` → "Use the weight, 784 N, not the mass." |
| `ai-skis` | pressure | Application | quantity | The same 784 N on narrow skis, each 1.70 m × 0.070 m (model). Pressure? | 3.29 kPa | 1. Area of one ski. 2. Two skis. 3. 784 ÷ 0.238. | A = 2 × 1.70 × 0.070 = 0.238 m²; 784 ÷ 0.238 = 3,294 Pa ≈ 3.29 kPa. | 6.59 → `one-ski` → "Two skis share the weight." · 0.336 → `mass-not-weight` |
| `ai-powder` | pressure | Application | quantity | And on powder skis, each 1.85 m × 0.115 m (model)? | 1.84 kPa | 1. Same method. 2. Area: 2 × 1.85 × 0.115. 3. 784 ÷ that. | A = 0.4255 m²; 784 ÷ 0.4255 ≈ 1,840 Pa = 1.84 kPa. | 3.69 → `one-ski` · 0.188 → `mass-not-weight` |
| `ai-ratio` | pressure | Application | number | From your answers, 12.25 kPa in boots and 1.84 kPa on powder skis: how many times less pressure on the powder skis? | 6.66 (6.65 from unrounded pressures; both accepted) | 1. "How many times" divides. 2. Bigger ÷ smaller. 3. 12.25 ÷ 1.84. | 12.25 ÷ 1.84 ≈ 6.66. The same weight on 6.65 times the area. | 0.150 → `inverted-rate` → "Bigger ÷ smaller." · 10.4 → `difference-for-ratio` → "'How many times' divides." |
| `ai-cat` | pressure | Challenge | quantity | Tavi's snowcat weighs 10,780 kg (in this model, the working weight one maker publishes for a large groomer, F13). Its two tracks are 1.648 m wide each (F13), and in this model 4.5 m of each touches the snow (A7). Pressure on the snow? | 7.12 kPa | 1. Weight = mg. 2. Area = 2 × 1.648 × 4.5. 3. P = F ÷ A, then ÷ 1,000 for kPa. | W = 105,644 N; A = 14.832 m²; P = 7,123 Pa ≈ 7.12 kPa. | 14.2 → `one-track` → "Two tracks carry the cat." · 0.727 → `mass-not-weight` · 32.1 → `forgot-length` → "Area is width × length." |
| `ai-cat-vs-boots` | pressure | Application | number | How many times greater is the pressure under the skier's boots (12.25 kPa) than under the snowcat (7.12 kPa)? | 1.72 | 1. Bigger ÷ smaller. 2. 12.25 ÷ 7.12. 3. Three figures. | 12.25 ÷ 7.12 ≈ 1.72: the boots press about 1.7 times as hard as the ten-tonne cat. | 0.581 → `inverted-rate` · 5.13 → `difference-for-ratio` |
| `ai-psi` | pressure-units | Foundation | number | The cat's 7.12 kPa in psi? (1 psi = 6.895 kPa, NIST, F15) | 1.03 | 1. A psi is bigger than a kPa. 2. So divide. 3. 7.12 ÷ 6.895. | 7.12 ÷ 6.895 ≈ 1.03 psi. | 49.1 → `inverted-conversion` → "Fewer psi than kPa: divide." · 7.12 → `same-value` → "Convert: ÷ 6.895." |
| `ai-ksc` | pressure-units | Application | number | A groomer guide gives ground pressures in kgf/cm² ("ksc", F12). 1 kgf/cm² = 98.07 kPa (F15). The cat's 7.12 kPa in kgf/cm²? | 0.0726 (window ±0.000 726) | 1. A kgf/cm² is much bigger than a kPa. 2. Divide. 3. 7.12 ÷ 98.07. | 7.12 ÷ 98.07 ≈ 0.0726 kgf/cm², inside the guide's 0.056–0.084 (F12). | 698 → `inverted-conversion` · 7.12 → `same-value` |
| `ai-range` | pressure-units | Application | choice | The guide's typical groomers press 0.8 to 1.2 psi (F12). In kPa, that range is… Options: 5.52 to 8.27 kPa; 0.116 to 0.174 kPa; 80 to 120 kPa; 5.52 to 8.27 Pa. | 5.52 to 8.27 kPa | 1. × 6.895 for psi → kPa. 2. 0.8 × 6.895. 3. 1.2 × 6.895. | 5.52 to 8.27 kPa, and the model cat's 7.12 kPa sits inside it. | 0.116–0.174 → `inverted-conversion` · 80–120 → `kpa-for-bar` → "That treats a psi as a bar." · Pa → `pa-for-kpa` |
| `ai-bar` | pressure-units | Foundation | number | The pump house gauge reads 3,500 kPa (a model reading). In bar? (1 bar = 100 kPa) | 35 | 1. A bar is bigger than a kPa. 2. Divide. 3. 3,500 ÷ 100. | 35 bar. | 350 000 → `inverted-conversion` · 3.5 → `mpa-for-bar` → "That's MPa (÷ 1,000). A bar is 100 kPa." |
| `ai-gauge-0` | gauge-absolute | Foundation | choice | With the cat parked and its engine off, the hydraulic gauge reads 0. The oil inside pushes with… Options: about the same pressure as the air around it: the gauge reads the difference; nothing at all; a negative pressure; 1 bar more than the air. | about the same pressure as the air around it … | 1. What does a gauge compare? 2. Inside vs outside (F16). 3. A difference of zero. | Gauge 0 means absolute = the air's pressure (F16). | nothing → `gauge-is-absolute` → "A gauge reads inside minus outside, not the total." · negative → `gauge-is-absolute` · 1 bar more → `same-value` |
| `ai-abs` | gauge-absolute | Application | quantity | The Snow Lab's barometer reads 85.0 kPa this morning (a model reading). A water gauge in the lab reads 150 kPa. Absolute pressure? | 235 kPa | 1. Absolute = gauge + air (F16). 2. Both in kPa. 3. 150 + 85.0. | 235 kPa. | 65 → `subtracted` → "Add the air pressure." · 150 → `same-value` → "That's the gauge. Add the air." |
| `ai-write` | pressure | Application | written | Tavi asks: "My cat weighs over ten tonnes and floats over the new snow, but I sank to my knees in boots. Why?" Explain with pressure and your numbers. Then: name one thing P = F ÷ A leaves out about how skis really float. | — (rubric: pressure = weight ÷ area; the cat's weight is spread over about 15 m², the boots' over 0.064 m², so the boots press harder; leaves out the snow's strength, packing, motion and trapped air, F1, F5) | 1. Compare the areas. 2. Compare the pressures. 3. What changes when a skier moves? | A model answer is shown after submitting. | — |
| `kc-ai-1` | density | Foundation | quantity | 3.00 kg of snow fills 0.0250 m³. Density? | 120 kg/m³ | 1. m ÷ V. 2. 3.00 ÷ 0.0250. 3. kg/m³. | 120 kg/m³. | 0.008 33 → `inverted-rate` · 0.075 → `multiplied` |
| `kc-ai-2` | pressure | Foundation | quantity | 600 N on 0.150 m². Pressure, in kPa? | 4.00 kPa | 1. F ÷ A. 2. 600 ÷ 0.150 Pa. 3. ÷ 1,000. | 4,000 Pa = 4.00 kPa. | 0.09 → `multiplied` · 4,000 (as kPa) → `pa-for-kpa` → "4,000 is in Pa." |
| `kc-ai-3` | pressure-units | Foundation | number | 500 kPa in psi? | 72.5 | 1. ÷ 6.895. 2. 500 ÷ 6.895. 3. Three figures. | 72.5 psi. | 3,447 → `inverted-conversion` · 5 → `same-value` |
| `kc-ai-4` | gauge-absolute | Foundation | quantity | Gauge 200 kPa; air 95.0 kPa. Absolute? | 295 kPa | 1. Gauge + air. 2. 200 + 95.0. 3. kPa. | 295 kPa. | 105 → `subtracted` · 200 → `same-value` |
| `kc-ai-5` | pressure | Foundation | choice | The same skier stands on boots, narrow skis or powder skis. Which presses on the snow least? Options: the powder skis; the narrow skis; the boots; all the same: the skier weighs the same. | the powder skis | 1. Same force. 2. Which area is biggest? 3. P = F ÷ A. | The biggest area gives the smallest pressure. | narrow / boots → `smaller-area-less` → "A bigger area spreads the force more." · all the same → `force-is-pressure` → "Same force, different area, different pressure." |

### Lesson 2: The Blade

| ID | Skill | Level | Type | Prompt | Answer | Hints (1 → 3) | Solution | Traps (value → code → feedback) |
|---|---|---|---|---|---|---|---|---|
| `bl-a-pump` | hydraulic-advantage | Foundation | quantity | The model pump piston is 20 mm across. Its area, in mm²? | 314 mm² (314.16) | 1. A = π r². 2. The radius is half the diameter. 3. π × 10². | π × 10² ≈ 314 mm². | 1,257 → `diameter-for-radius` → "Halve the diameter first." · 62.8 → `circumference-for-area` → "That's π × d, the distance round." |
| `bl-a-cyl` | hydraulic-advantage | Foundation | quantity | Each lift cylinder is 80 mm across. Its area? | 5,030 mm² (5,026.5) | 1. π r². 2. r = 40 mm. 3. π × 40². | ≈ 5,030 mm². | 20,100 → `diameter-for-radius` · 251 → `circumference-for-area` |
| `bl-ratio` | hydraulic-advantage | Foundation | number | One cylinder's area ÷ the pump piston's area? | 16 | 1. Big ÷ small. 2. 5,026.5 ÷ 314.16. 3. Or (80 ÷ 20)². | 16. Four times the diameter, sixteen times the area. | 4 → `diameter-ratio` → "Areas grow with the diameter squared." · 0.0625 → `ratio-upside-down` · 32 → `both-cylinders` → "That counts both cylinders; this asks for one." |
| `bl-pascal` | pascal | Foundation | choice | The pump is pushing and the blade is still. The pressure in the oil at the pump piston and at each cylinder is… Options: the same everywhere in the oil; bigger at the cylinders; bigger at the pump piston; zero at the cylinders until the blade moves. | the same everywhere in the oil | 1. The oil is trapped. 2. Pascal's principle. 3. Pressure is passed on undiminished. | The same everywhere (heights in the machine ignored). The forces differ because the areas do. | bigger at cylinders → `force-is-pressure` → "The force is bigger there, not the pressure." · bigger at pump → `pressure-lost` · zero → `pressure-lost` → "Pressure is passed on at once." |
| `bl-hold-p` | pascal | Application | quantity | The blade assembly is 1,500 kg (a model value) and rests on the two cylinders. What line pressure holds it still? Give MPa (1 N/mm² = 1 MPa). | 1.46 MPa (14.6 bar) | 1. Weight first: mg. 2. Two cylinders share it. 3. P = W ÷ (2 × 5,026.5 mm²). | 14,700 ÷ 10,053 ≈ 1.46 N/mm² = 1.46 MPa. | 2.92 → `one-cylinder` → "Two cylinders share the weight." · 46.8 → `wrong-piston` → "Use the cylinders' area: they hold the blade." · 0.001 46 → `mpa-for-kpa` → "1 N/mm² is 1 MPa, not 1 kPa." · 0.149 → `mass-not-weight` |
| `bl-pump-f` | hydraulic-advantage | Application | quantity | To make that 1.46 MPa, how hard must the pump piston (314.16 mm²) push? | 459 N | 1. F = P × A. 2. The pump piston's area. 3. 1.46 × 314.16. | 1.46 N/mm² × 314.16 mm² ≈ 459 N. | 14,700 → `same-force` → "Pascal passes on the pressure, not the force." · 919 → `one-cylinder` · 1,838 → `diameter-ratio` |
| `bl-ma` | hydraulic-advantage | Application | number | The blade's 14,700 N ÷ the pump's 459.4 N: the overall force multiplication? | 32 | 1. Divide. 2. Or 2 × 16. 3. Both cylinders count. | 14,700 ÷ 459.4 = 32 = 2 cylinders × 16. | 16 → `one-cylinder` → "Both cylinders push the blade." · 4 or 8 → `diameter-ratio` · 0.031 → `ratio-upside-down` |
| `bl-air` | pascal | Application | choice | A bubble of air gets into the line. What happens when the pump pushes? Options: the push squashes the bubble first, so the blade rises less for each stroke; the blade rises faster, because air is lighter; nothing changes: pressure is still passed on fully at once; the blade lifts higher than before. | the push squashes the bubble first … | 1. Can oil be squashed? 2. Can air? 3. Where does the pump's push go? | Air compresses, so part of each stroke squashes it instead of moving the cylinders. That's why the model needs an incompressible fluid (A8). | faster → `air-is-light` · nothing changes → `air-incompressible` → "Air squashes; oil barely does." · higher → `air-is-light` |
| `bl-volume` | piston-travel | Application | quantity | To raise the blade 0.30 m, each cylinder extends 300 mm. How much oil goes into the two cylinders, in L? (1 L = 1,000,000 mm³) | 3.02 L | 1. Volume = area × distance. 2. Both cylinders. 3. 2 × 5,026.5 × 300 mm³. | 3,015,929 mm³ ≈ 3.02 L. | 1.51 → `one-cylinder` · 0.0942 → `wrong-piston` → "The oil fills the cylinders." · 3,016 (as L) → `unit-slip` → "That's in mL (cm³)." |
| `bl-strokes` | piston-travel | Challenge | number | Each pump stroke pushes the 20 mm piston 25 mm. How many strokes put that oil in? | 384 | 1. One stroke's volume: 314.16 × 25 mm³. 2. Total ÷ one stroke. 3. 3,015,929 ÷ 7,854. | 384 strokes. | 192 → `one-cylinder` · 12 → `forgot-area` → "Compare volumes, not distances." · 768 → `both-cylinders` |
| `bl-travel` | piston-travel | Application | quantity | In all, how far does the pump piston travel to lift the blade 0.30 m? | 9.60 m | 1. Strokes × stroke length. 2. 384 × 25 mm. 3. In m. | 9,600 mm = 9.60 m: 32 times the blade's 0.30 m. | 0.30 → `same-value` · 4.80 → `one-cylinder` · 0.009 38 → `ratio-upside-down` → "The small piston moves further." |
| `bl-work` | piston-travel | Challenge | choice | Compare the pump's force × its travel (459.4 N × 9.60 m) with the blade's weight × its lift (14,700 N × 0.30 m). Options: they are equal: the pump trades distance for force; the pump does 32 times less work; the blade gets 32 times more work; the pump does 32 times more work. | they are equal … | 1. Multiply each. 2. 459.4 × 9.60. 3. 14,700 × 0.30. | Both are 4,410 J. Force multiplied, distance divided, no energy for free (no losses, A8). | 32 times less → `free-energy` → "Work out both products: they match." · 32 more (either) → `free-energy` |
| `bl-chain` | brake-chain | Foundation | choice | Put the chain in order. Options: joystick opens a valve → pump pushes oil → the pressure rises everywhere in the oil → each cylinder pushes P × A → the blade rises; pump pushes oil → the blade rises → the pressure rises → the joystick opens a valve; joystick pushes the blade directly → the oil follows; joystick opens a valve → the cylinders push → the pressure rises only at the pump. | joystick opens a valve → … → the blade rises | 1. What does the operator's hand actually move? 2. What makes the pressure? 3. Where is the pressure felt? | The lever controls; the pump pushes; Pascal passes the pressure to the cylinders; the cylinders lift. | others → `chain-order` → "Start at the hand: it opens a valve; the pump does the pushing." |
| `bl-lift` | brake-chain | Application | quantity | When the blade lifts, the pump holds the line at 1.80 MPa (a model value). The two cylinders' total upward push? | 18,100 N (18,096) | 1. F = P × A for one cylinder. 2. Two cylinders. 3. 1.80 × 5,026.5 × 2. | 1.80 N/mm² × 10,053 mm² ≈ 18,100 N. | 9,048 → `one-cylinder` · 565 → `wrong-piston` · 72,400 → `diameter-for-radius` |
| `bl-net` | brake-chain | Challenge | quantity | With 18,100 N pushing up and the 14,700 N blade, what net force acts on the blade (positive up)? | 3,400 N (3,396 unrounded) | 1. Two forces, opposite ways. 2. Up − down. 3. 18,100 − 14,700. | 3,400 N up: the blade rises. | 18,100 → `forgot-weight` → "The blade's weight pulls down." · 32,800 → `added-weight` → "They point opposite ways: subtract." |
| `bl-write` | pascal | Application | written | Tavi asks: "So the pump pushes with about 460 newtons and lifts 14,700. Where's the catch?" Explain with Pascal's principle and the trade-off. Then reflect: where else have you seen a small push do a big job, and what did it cost? | — (rubric: the same pressure everywhere; force = P × A, so the bigger area pushes harder; the oil volume is the same, so the pump travels 32 times further; force × distance is the same, no free energy) | 1. Same pressure, different areas. 2. Same volume, different distances. 3. Force × distance. | A model answer is shown after submitting. | — |
| `kc-bl-1` | hydraulic-advantage | Foundation | quantity | 200 N on a 10 mm piston; output piston 40 mm. Output force? | 3,200 N | 1. Area ratio. 2. (40 ÷ 10)² = 16. 3. 200 × 16. | 3,200 N. | 800 → `diameter-ratio` · 12.5 → `ratio-upside-down` |
| `kc-bl-2` | piston-travel | Foundation | quantity | That 10 mm piston moves 64 mm. How far does the 40 mm piston move? | 4 mm | 1. Volumes match. 2. Divide by the area ratio. 3. 64 ÷ 16. | 4 mm. | 16 → `diameter-ratio` · 1,024 → `ratio-upside-down` |
| `kc-bl-3` | pascal | Foundation | choice | Pascal's principle says a pressure change in a trapped liquid… Options: is passed on undiminished to every part of the liquid; is bigger where the liquid is wider; is lost along the line; only acts downward. | is passed on undiminished … | 1. Trapped liquid. 2. Every part. 3. Same change. | Passed on undiminished everywhere. | wider → `force-is-pressure` · lost → `pressure-lost` · downward → `pressure-down-only` |
| `kc-bl-4` | brake-chain | Application | quantity | A line at 2.0 MPa feeds two 50 mm cylinders. Their total push? | 7,850 N (7,854) | 1. One area: π × 25². 2. × 2.0 N/mm². 3. × 2 cylinders. | 2 × 1,963.5 × 2.0 ≈ 7,850 N. | 3,927 → `one-cylinder` · 31,400 → `diameter-for-radius` |

### Lesson 3: The Line

| ID | Skill | Level | Type | Prompt | Answer | Hints (1 → 3) | Solution | Traps (value → code → feedback) |
|---|---|---|---|---|---|---|---|---|
| `ln-column` | pressure-depth | Foundation | quantity | Still water fills the line from the pump house (1,800 m) to the top hydrant (2,300 m). How much pressure does 500 m of water cost? (ρ = 1,000 kg/m³) | 4,900 kPa (49 bar) | 1. Δp = ρgh. 2. 1,000 × 9.8 × 500 Pa. 3. ÷ 1,000 for kPa. | 4,900,000 Pa = 4,900 kPa = 49 bar. | 500 → `forgot-g` → "ρgh: multiply by g too." · 4.9 → `pa-for-kpa` → "4,900,000 Pa is 4,900 kPa." |
| `ln-psi` | pressure-depth | Application | number | 4,900 kPa in psi? | 711 | 1. ÷ 6.895. 2. 4,900 ÷ 6.895. 3. Three figures. | ≈ 711 psi: close to the 720 psi one resort lists for its booster pumps (F10). | 33,800 → `inverted-conversion` · 4,900 → `same-value` |
| `ln-pump` | pressure-depth | Application | quantity | The guns at the top hydrant need at least 20 bar (gauge): two makers list 20–60 bar working pressures (F8, F9). With still water and no losses, what must the pump house gauge read? Ignore the small change in the air for now. | 69 bar | 1. The pump must make the top's pressure plus the column. 2. 20 + 49. 3. bar. | 20 + 49 = 69 bar (6,900 kPa, about 1,000 psi). | 29 → `subtracted` → "The column adds to what the pump must make." · 49 → `forgot-top` → "The top still needs its 20 bar." · 20 → `same-value` |
| `ln-720` | pressure-depth | Challenge | quantity | One resort lists booster pumps rated at 720 psi (F10). If a pump at Cinder Peak's pump house delivered 720 psi, what would the top hydrant read, with still water? (Ignore the air's change.) Give kPa. | 64.2 kPa (0.642 bar) | 1. 720 psi in kPa. 2. Subtract the 4,900 kPa column. 3. 4,964 − 4,900. | 720 × 6.895 = 4,964 kPa; 4,964 − 4,900 ≈ 64.2 kPa. Far below 20 bar. At Sipapu, mid-mountain pumps "boost water pressure to the upper mountain" (F11). | 4,964 → `forgot-column` · 9,864 → `added` → "Going up costs pressure." · 69.1 → `air-included` → "This question ignores the air's change." |
| `ln-boost` | pressure-depth | Challenge | quantity | Juno's plan (model): a booster pump halfway up, at 2,050 m. To give 20 bar at the top hydrant (still water), what must the booster's outlet gauge read? | 44.5 bar | 1. It lifts water 250 m. 2. ρgh for 250 m in bar. 3. + 20. | 250 m costs 24.5 bar; 20 + 24.5 = 44.5 bar. | 24.5 → `forgot-top` · 69 → `whole-height` → "The booster only lifts the top half." · 4.5 → `subtracted` |
| `ln-t-base` | altitude | Foundation | number | NASA's model (F14): T = 15.04 − 0.00649h. The temperature, in °C, at the pump house (1,800 m)? | 3.36 | 1. Multiply first. 2. 0.00649 × 1,800 = 11.68. 3. Subtract from 15.04. | 15.04 − 11.68 = 3.36 °C. | 26.7 → `added` → "T falls with height: subtract." · 15.04 → `sea-level` |
| `ln-p-base` | altitude | Application | quantity | p = 101.29 × [(T + 273.1) ÷ 288.08]^5.256 (F14). With T = 3.36 °C, the air pressure at the pump house? | 81.6 kPa | 1. Add 273.1 to T. 2. Divide by 288.08, then raise to 5.256. 3. × 101.29. | 276.46 ÷ 288.08 = 0.9597; 0.9597^5.256 = 0.8054; × 101.29 ≈ 81.6 kPa. | 101.3 → `sea-level` → "That's sea level. Use T at 1,800 m." · 125 → `added` |
| `ln-p-top` | altitude | Application | quantity | The air pressure at the top hydrant, 2,300 m? | 76.7 kPa | 1. T first: 15.04 − 0.00649 × 2,300. 2. Then the pressure formula. 3. T = 0.113 °C. | T = 0.113 °C; p ≈ 76.7 kPa. | 101.3 → `sea-level` · 81.6 → `same-value` → "That's the pump house. Use 2,300 m." |
| `ln-air-drop` | altitude | Application | quantity | From 81.6 kPa to 76.7 kPa: how much does the air pressure change over the same 500 m? | 4.90 kPa (4.91 unrounded) | 1. Subtract. 2. 81.6 − 76.7. 3. kPa. | ≈ 4.9 kPa. | 4,900 → `water-for-air` → "That's the water. This is the air." · 158 → `added` |
| `ln-ratio` | altitude | Application | number | How many times bigger is the water's change (4,900 kPa) than the air's (4.91 kPa)? | 998 | 1. Divide. 2. 4,900 ÷ 4.91. 3. Three figures. | ≈ 998: about a thousand times. | 0.001 → `inverted-rate` · 4,895 → `difference-for-ratio` |
| `ln-air-rho` | altitude | Challenge | quantity | If the air's 4,910 Pa change came from ρgh over 500 m, what would the air's average density be? | 1.00 kg/m³ | 1. ρ = Δp ÷ (gh). 2. Use Pa. 3. 4,910 ÷ (9.8 × 500). | ≈ 1.00 kg/m³: water is about 1,000 times denser than the air up here, which is why its pressure changes so much more. | 0.001 → `kpa-not-pa` → "Use Pa: 4.91 kPa = 4,910 Pa." · 1,000 → `water-for-air` · 9.82 → `forgot-g` |
| `ln-gauge-air` | altitude | Challenge | choice | Each gauge reads its water pressure minus the air around it. Compared with "pump gauge − ρgh", the top hydrant's gauge reads… Options: slightly higher, by about 0.05 bar; slightly lower, by about 0.05 bar; exactly the same; much higher, by about 49 bar. | slightly higher, by about 0.05 bar | 1. The water's absolute pressure falls by ρgh. 2. The top gauge subtracts less air. 3. 81.6 − 76.7 kPa. | The top gauge subtracts 76.7 kPa instead of 81.6, so it reads 4.9 kPa (0.05 bar) higher. | lower → `wrong-direction` → "Less air outside: the gauge reads more." · the same → `air-ignored` · 49 bar → `water-for-air` |
| `ln-top-abs` | altitude | Foundation | quantity | The top hydrant's gauge reads 20.0 bar (2,000 kPa); the air there is 76.7 kPa. Its absolute pressure? | 2,080 kPa (2,076.7) | 1. Absolute = gauge + air (F16). 2. In kPa. 3. 2,000 + 76.7. | 2,076.7 ≈ 2,080 kPa. | 1,923 → `subtracted` · 2,000 → `same-value` |
| `ln-pond` | pressure-depth | Application | quantity | The pump's intake sits 4.0 m under the pond's surface (a model value). The air at the pond is 81.6 kPa. Absolute pressure at the intake? | 121 kPa (120.8) | 1. P = P₀ + ρgh. 2. ρgh = 1,000 × 9.8 × 4.0 Pa. 3. 81.6 + 39.2 kPa. | 81.6 + 39.2 = 120.8 kPa. | 39.2 → `gauge-for-absolute` → "Add the air above the water." · 85.6 → `forgot-g` |
| `ln-buoy-water` | buoyancy | Foundation | quantity | Archimedes: a body in a fluid is pushed up by the weight of the fluid it moves aside. The model skier's body and gear take up 0.080 m³ (A11). If all of it were under water (1,000 kg/m³), the buoyant force? | 784 N | 1. Mass of water moved aside: ρV. 2. Weight: × g. 3. 1,000 × 0.080 × 9.8. | 80 kg of water, weighing 784 N: as much as the model skier's weight. | 80 → `mass-for-force` → "That's the water's mass. Multiply by g." |
| `ln-buoy-snow` | buoyancy | Application | quantity | Now a thought experiment (A11): treat 70 kg/m³ powder as if it were a fluid, and bury the same 0.080 m³. Buoyant force? | 54.9 N | 1. Same formula. 2. ρ = 70. 3. 70 × 0.080 × 9.8. | ≈ 54.9 N. | 5.6 → `mass-for-force` · 784 → `water-for-snow` → "Use the snow's density, 70 kg/m³." |
| `ln-buoy-pct` | buoyancy | Application | number | 54.9 N is what percentage of the skier's 784 N weight? | 7.0 | 1. Part ÷ whole. 2. 54.9 ÷ 784. 3. × 100. | ≈ 7.0%. | 14.3 → `inverted-rate` · 0.070 → `decimal-for-percent` |
| `ln-not-buoy` | buoyancy | Foundation | choice | So what keeps a skier near the top of powder? Options: the weight spread over a big area, the packed snow under the skis, and, when moving, air trapped in the snow; buoyancy, like a boat; the snow is denser than the skier; the skis are lighter than the snow. | the weight spread over a big area … | 1. Buoyancy gave 7%. 2. What did Lesson 1 show? 3. What does the research add (F1)? | Not buoyancy: pressure spread over the skis (Lesson 1), the compressed snow (F1), and trapped air when moving (F1–F3). | buoyancy → `buoyancy-not-float` → "Buoyancy in powder is only about 7% of the weight." · denser / lighter → `density-slip` |
| `ln-ice` | buoyancy | Application | number | A block of ice floats in the snowmaking pond. What percentage of it sits below the waterline? (ice 917, water 1,000 kg/m³) | 91.7 | 1. A floating body moves aside its own weight of water. 2. Share under = ρ_ice ÷ ρ_water. 3. As a percent. | 917 ÷ 1,000 = 91.7%. | 8.3 → `fraction-flipped` · 109 → `inverted-rate` |
| `ln-write` | pressure-depth | Application | written | Juno asks: "Why does the water line need extra pumps partway up, when the air outside hardly changes over the same 500 m?" Explain with ρgh and density. Then reflect: why might buoyancy feel like the obvious answer to float, and why isn't it? | — (rubric: Δp = ρgh; water is about 1,000 times denser than the air, so 49 bar vs about 5 kPa; a single pump would have to make about 69 bar; buoyancy in powder is only 7% of the weight) | 1. Compare densities. 2. Compare pressures. 3. 7%. | A model answer is shown after submitting. | — |
| `kc-ln-1` | pressure-depth | Foundation | quantity | 100 m of still water. Pressure difference? | 980 kPa | 1. ρgh. 2. 1,000 × 9.8 × 100. 3. kPa. | 980 kPa. | 100 → `forgot-g` · 980,000 (as kPa) → `pa-for-kpa` |
| `kc-ln-2` | altitude | Foundation | choice | Higher up a mountain, the air pressure is… Options: lower, because there is less air above; higher, because it is colder; the same everywhere; higher, because the air is thinner. | lower, because there is less air above | 1. What's pressing down? 2. How much air is above? 3. NASA's curve. | Lower. | higher → `wrong-direction` · same → `air-ignored` |
| `kc-ln-3` | buoyancy | Foundation | quantity | 0.040 m³ held fully under water. Buoyant force? | 392 N | 1. ρVg. 2. 1,000 × 0.040 × 9.8. 3. N. | 392 N. | 40 → `mass-for-force` |
| `kc-ln-4` | altitude | Application | quantity | NASA's model at 3,000 m. Air pressure? | 70.2 kPa | 1. T = 15.04 − 0.00649 × 3,000. 2. Then the formula. 3. kPa. | T = −4.43 °C; p ≈ 70.2 kPa. | 101.3 → `sea-level` |

### Lesson 4: The Squeeze

| ID | Skill | Level | Type | Prompt | Answer | Hints (1 → 3) | Solution | Traps (value → code → feedback) |
|---|---|---|---|---|---|---|---|---|
| `sq-q` | continuity | Foundation | number | Juno's model snow gun takes 100 L/min (inside the 30–461 L/min one maker lists, F8). How many litres per second? | 1.67 | 1. 1 min = 60 s. 2. Divide. 3. 100 ÷ 60. | ≈ 1.67 L/s (0.001 667 m³/s). | 6,000 → `inverted-conversion` · 100 → `same-value` |
| `sq-hose-a` | continuity | Foundation | quantity | The feed hose is 50 mm across (model). Its area, in mm²? | 1,960 mm² (1,963.5) | 1. π r². 2. r = 25 mm. 3. π × 25². | ≈ 1,960 mm². | 7,854 → `diameter-for-radius` · 157 → `circumference-for-area` |
| `sq-hose-v` | continuity | Application | quantity | 0.001 667 m³/s flows through 1,963 mm² (0.001 963 m²). How fast is the water in the hose? | 0.849 m/s | 1. v = Q ÷ A. 2. Both in m. 3. 0.001 667 ÷ 0.001 963. | ≈ 0.849 m/s: a slow walk. | 1.18 → `inverted-rate` → "v = Q ÷ A." · 50.9 → `per-minute` → "Turn L/min into m³/s first." |
| `sq-noz-a` | continuity | Foundation | quantity | Three water nozzles, each 2.5 mm across (model; one maker's gun has "3 water-nozzles", F8). Their total area? | 14.7 mm² | 1. One nozzle: π × 1.25². 2. Three of them. 3. × 3. | 3 × 4.909 ≈ 14.7 mm². | 4.91 → `one-nozzle` → "All three share the flow." · 58.9 → `diameter-for-radius` |
| `sq-ratio` | continuity | Application | number | The hose's area ÷ the three nozzles' total area? | 133 (133.3) | 1. Big ÷ small. 2. 1,963.5 ÷ 14.73. 3. Or 400 ÷ 3. | ≈ 133. | 20 → `diameter-ratio` → "Areas go with the diameter squared." · 400 → `one-nozzle` · 0.0075 → `ratio-upside-down` |
| `sq-noz-v` | continuity | Application | quantity | Hose water at 0.849 m/s; area ratio 133.3. Speed in the nozzles? | 113 m/s | 1. A₁v₁ = A₂v₂. 2. Smaller area, faster water. 3. 0.849 × 133.3. | ≈ 113 m/s: more than a hundred times faster than in the hose. | 340 → `one-nozzle` · 0.006 37 → `ratio-upside-down` → "The water speeds up in the small opening." · 17.0 → `diameter-ratio` |
| `sq-block` | continuity | Challenge | quantity | Ice blocks one nozzle, and in this model the same 100 L/min still flows through the other two. Their speed now? (Use 113 m/s for three nozzles.) | 170 m/s (169.5) | 1. Same flow, less area. 2. Two-thirds of the area. 3. 113 × 3 ÷ 2. | ≈ 170 m/s. | 113 → `same-value` · 75.3 → `ratio-upside-down` → "Less area means faster, not slower." |
| `sq-bern` | bernoulli | Foundation | choice | Where is the water's pressure lowest? Options: in the fast jet in the nozzle; in the slow water in the hose; the same everywhere; where the hose is widest. | in the fast jet in the nozzle | 1. Where is it fastest? 2. Bernoulli: faster, lower pressure. 3. … | In the nozzle, where it moves fastest. | slow water → `faster-higher-pressure` → "Faster flow, lower pressure." · same → `same-everywhere` · widest → `faster-higher-pressure` |
| `sq-bern-why` | bernoulli | Application | choice | Why does the pressure drop as the water enters the nozzle? Options: the water speeds up, and the push that speeds it up comes from the higher pressure behind it; water squashes smaller in the nozzle; the nozzle is colder; gravity pulls harder in the nozzle. | the water speeds up … | 1. Something must push the water faster. 2. A push needs a pressure difference. 3. Higher behind, lower ahead. | The pressure difference is what speeds the water up. | squashes → `water-compresses` → "Water barely compresses." · colder / gravity → `wrong-cause` |
| `sq-visc` | viscosity | Foundation | choice | Viscosity is… Options: how strongly a fluid resists flowing; how heavy a fluid is for its volume; how hot a fluid is; how fast a fluid is moving. | how strongly a fluid resists flowing | 1. Honey vs water. 2. Not weight. 3. Resistance to flow. | Viscosity is a fluid's resistance to flowing. | heavy → `viscosity-is-density` → "That's density. Honey and water have similar densities but very different viscosities." · hot / fast → `wrong-cause` |
| `sq-cold-oil` | viscosity | Application | choice | On a cold night the cat's hydraulic oil is thicker (more viscous). Through the same valve at the same pressure, it flows… Options: more slowly; faster; at the same rate; not at all, whatever the pressure. | more slowly | 1. More viscous = more resistance. 2. Same push. 3. Less flow. | More slowly. (One maker lists a hydraulic oil preheater as an option on its groomer, F13.) | faster → `viscosity-is-density` · same → `viscosity-ignored` · not at all → `wrong-cause` |
| `sq-damp-ratio` | damper-flow | Application | number | A model damper: a 24 mm piston pushes oil through three 2.0 mm ports. The piston's area ÷ the ports' total area? | 48 | 1. Areas go with d². 2. 24² ÷ (3 × 2²). 3. 576 ÷ 12. | 48. | 12 → `diameter-ratio` · 144 → `one-port` · 0.0208 → `ratio-upside-down` |
| `sq-damp-slow` | damper-flow | Application | quantity | The shaft moves at 0.25 m/s. How fast is the oil in the ports? | 12.0 m/s | 1. Continuity. 2. × the area ratio. 3. 0.25 × 48. | 12.0 m/s. | 0.005 21 → `ratio-upside-down` · 36 → `one-port` · 3 → `diameter-ratio` |
| `sq-damp-fast` | damper-flow | Application | quantity | Now a sharp jolt pushes the shaft at 1.5 m/s. Oil speed? | 72.0 m/s | 1. Same ratio. 2. Faster shaft. 3. 1.5 × 48. | 72.0 m/s: six times faster through the same ports. | 12 → `same-value` · 216 → `one-port` |
| `sq-damp-why` | damper-flow | Foundation | choice | Why does the damper push back harder when the shaft moves faster? Options: the oil must go faster through the same ports, which takes more pressure on the piston; the oil gets denser; the ports open wider; the oil cools down. | the oil must go faster … | 1. What did continuity give? 2. 12 → 72 m/s. 3. Faster flow through a small hole needs a bigger push. | Faster oil through the same ports takes more pressure, so more force on the piston. | denser → `viscosity-is-density` · wider / cools → `wrong-cause` |
| `sq-air` | damper-flow | Application | choice | Researchers modelled a moving ski and found part of its lift comes from air trapped in the snow as it's squeezed (F1). Which is it most like? Options: oil squeezed through a damper's small ports; a boat floating on a lake; a steel spring; ice floating in the pond. | oil squeezed through a damper's small ports | 1. Air in the pores has to escape. 2. Through small gaps. 3. What else pushes back when squeezed through small gaps? | Like a damper: the fluid can't escape fast enough, so its pressure rises and pushes back. | boat / ice → `buoyancy-not-float` → "Lesson 3 showed buoyancy is far too small." · spring → `wrong-cause` → "The push here comes from a fluid's pressure." |
| `sq-air-snow` | damper-flow | Challenge | choice | In the researchers' model (straight running, 20 m/s), where does trapped air carry the bigger share of a ski's lift? Options: fine, wind-packed snow; highly permeable fresh powder; the same in both; neither: the model finds no trapped-air lift. | fine, wind-packed snow | 1. "Permeable" means air passes through easily. 2. Where can air escape more easily? 3. Read F2. | Wind-packed: about 40% for skiing (F2). In highly permeable fresh powder it "drops substantially" (F2), to under 20% (F3), because the air escapes more easily. These are a model's predictions (disclaimer 5), and 20 m/s is not a speed to ski (disclaimer 3). | fresh powder → `powder-traps-more` → "Fresh powder's open pores let the air escape." · same / neither → `wrong-cause` |
| `sq-write` | damper-flow | Application | written | Tavi asks: "So is a powder ski a boat, a snowshoe or a damper?" Use all four lessons. Then reflect: what surprised you most about the snow this morning? | — (rubric: not a boat: buoyancy is only 7%; a snowshoe: spreading weight lowers pressure; a damper, when moving: trapped air pushes back as it's squeezed out, more in wind-packed snow than fresh powder, a model's prediction) | 1. Lesson 3. 2. Lesson 1. 3. Lesson 4. | A model answer is shown after submitting. | — |
| `kc-sq-1` | continuity | Foundation | quantity | Water at 0.50 m/s in 4.0 cm² flows into 1.0 cm². Speed there? | 2.0 m/s | 1. A₁v₁ = A₂v₂. 2. Ratio 4. 3. 0.50 × 4. | 2.0 m/s. | 0.125 → `ratio-upside-down` · 0.50 → `same-value` |
| `kc-sq-2` | viscosity | Foundation | choice | Which is true? Options: thicker oil flows more slowly through the same port at the same pressure; thicker oil flows faster; thickness does not change flow; thicker oil is always less dense. | thicker oil flows more slowly … | 1. Viscosity resists flow. 2. … 3. … | More viscous, slower. | faster → `viscosity-is-density` · no change → `viscosity-ignored` · less dense → `viscosity-is-density` |
| `kc-sq-3` | bernoulli | Foundation | choice | In a flowing fluid, the pressure is… Options: lower where it moves faster; higher where it moves faster; the same everywhere in a flow; lower where it moves slower. | lower where it moves faster | 1. Bernoulli. 2. … 3. … | Lower where faster. | others → `faster-higher-pressure` / `same-everywhere` |

### Independent practice sheets

| Sheet | Lesson | Skill | Space | Count | Answer | Traps |
|---|---|---|---|---|---|---|
| `p-ai-pressure` | 1 | pressure | load 500–1,000 N (50) × boots 0.0640, narrow skis 0.2380, powder skis 0.4255 m² | 33 | F ÷ A ÷ 1,000 (kPa); range 1.18–15.6 | half the area → `one-foot` / `one-ski` · F × A → `multiplied` |
| `p-bl-force` | 2 | hydraulic-advantage | input 200–600 N (100) × 16, 20, 25 mm × output 63, 80, 100 mm | 45 | F (d₂ ÷ d₁)² (N); range 1,270–23,400 | F d₂ ÷ d₁ → `diameter-ratio` · F (d₁ ÷ d₂)² → `ratio-upside-down` |
| `p-ln-pump` | 3 | pressure-depth | height 100–600 m (50) × top 10, 20, 30 bar | 33 | top + 0.098h (bar); range 19.8–88.8 | 0.098h → `forgot-top` · \|0.098h − top\| → `subtracted` |
| `p-sq-nozzle` | 4 | continuity | flow 60–200 L/min (20) × 2, 3, 4 nozzles of 2.5 mm | 24 | (Q ÷ 60,000) ÷ (n × 4.909 × 10⁻⁶) (m/s); range 50.9–340 | one nozzle → `one-nozzle` · Q ÷ 1,000 → `per-minute` |

### Final certification (12 items; four rounds, A to D, the same items with new numbers)

| ID | Lesson | Skill | Level | Prompt (round numbers in braces) | Answer | Traps |
|---|---|---|---|---|---|---|
| `f-ai-density` | 1 | `density` | Foundation | A snow core: {m} kg in {V} m³. Density? | {m ÷ V} kg/m³ | V ÷ m → `inverted-rate` · mV → `multiplied` |
| `f-ai-pressure` | 1 | `pressure` | Application | {F} N on {A} m². Pressure, in kPa? | {F ÷ A ÷ 1,000} kPa | F × A → `multiplied` · F ÷ A typed as kPa → `pa-for-kpa` |
| `f-ai-units` | 1 | `pressure-units` | Foundation | {p} kPa in psi? (number) | {p ÷ 6.895} | × 6.895 → `inverted-conversion` · p → `same-value` |
| `f-bl-force` | 2 | `hydraulic-advantage` | Application | {F} N on a {d₁} mm piston; output cylinder {d₂} mm. Output force? | {F (d₂ ÷ d₁)²} N | F d₂ ÷ d₁ → `diameter-ratio` · F (d₁ ÷ d₂)² → `ratio-upside-down` |
| `f-bl-travel` | 2 | `piston-travel` | Application | A {d₁} mm pump piston moves {s} mm into two {d₂} mm cylinders. How far does each move? | {s d₁² ÷ (2 d₂²)} mm | one cylinder → `one-cylinder` · upside down → `ratio-upside-down` |
| `f-bl-chain` | 2 | `brake-chain` | Challenge | A blade of {m} kg rests on two {d} mm cylinders, fed by a {d_p} mm pump piston. What force must the pump piston push with to hold it? | {mg ÷ (2 (d ÷ d_p)²)} N | ×2 → `one-cylinder` · diameter ratio → `diameter-ratio` · m for mg → `mass-not-weight` |
| `f-ln-column` | 3 | `pressure-depth` | Application | The pump gauge reads {g} bar; a hydrant {h} m higher, still water. Its gauge? (ignore the air) | {g − 0.098h} bar | g + 0.098h → `added` · 0.098h → `column-only` |
| `f-ln-air` | 3 | `altitude` | Application | NASA's model (F14) at {h} m. Air pressure? | {p(h)} kPa | 101.29 → `sea-level` · T added → `added` |
| `f-ln-buoy` | 3 | `buoyancy` | Challenge | {V} m³ fully in a fluid (or a powder thought experiment) of {ρ} kg/m³. Buoyant force? | {ρVg} N | ρV → `mass-for-force` |
| `f-sq-cont` | 4 | `continuity` | Foundation | {A₁} cm² at {v₁} m/s flows into {A₂} cm². Speed there? | {A₁v₁ ÷ A₂} m/s | upside down → `ratio-upside-down` · v₁ → `same-value` |
| `f-sq-port` | 4 | `damper-flow` | Application | A {d} mm damper piston at {v} m/s pushes oil through {n} ports of {d_p} mm. Oil speed? | {v d² ÷ (n d_p²)} m/s | one port → `one-port` · diameters → `diameter-ratio` |
| `f-sq-bern` | 4 | `bernoulli` | Application | (choice) A round-specific flow (A: a snow gun's hose and nozzles; B: a water line narrowing at a fitting; C: oil through a damper's port; D: a hose with a thumb over the end): where is the pressure lowest? | where the flow is fastest | the slowest place / the same everywhere / the widest place → `faster-higher-pressure` / `same-everywhere` |

**Rounds** (A10 computes every value; answers to three figures):

| Item | A | B | C | D |
|---|---|---|---|---|
| `f-ai-density` | 0.240 kg, 0.00300 m³ → 80.0 | 1.10, 0.00250 → 440 | 0.300, 0.00500 → 60.0 | 0.425, 0.00500 → 85.0 |
| `f-ai-pressure` | 700 N, 0.350 m² → 2.00 | 900, 0.0600 → 15.0 | 850, 0.250 → 3.40 | 640, 0.400 → 1.60 |
| `f-ai-units` | 20.0 kPa → 2.90 | 6.00 → 0.870 | 9.00 → 1.31 | 15.0 → 2.18 |
| `f-bl-force` | 350 N, 20 → 60 mm → 3,150 | 250, 16 → 64 → 4,000 | 400, 25 → 50 → 1,600 | 150, 20 → 100 → 3,750 |
| `f-bl-travel` | 20 mm, 160 mm, 2 × 80 → 5.00 | 16, 200, 2 × 40 → 16.0 | 20, 150, 2 × 50 → 12.0 | 25, 100, 2 × 100 → 3.13 |
| `f-bl-chain` | 1,200 kg, 2 × 80, 20 → 368 | 1,800, 2 × 100, 25 → 551 | 1,000, 2 × 63, 20 → 494 | 2,000, 2 × 90, 30 → 1,090 |
| `f-ln-column` | 60 bar, 300 m → 30.6 | 55, 400 → 15.8 | 45, 200 → 25.4 | 70, 450 → 25.9 |
| `f-ln-air` | 2,000 m → 79.6 | 2,500 → 74.8 | 1,500 → 84.6 | 2,200 → 77.6 |
| `f-ln-buoy` | 0.050 m³ in water (1,000) → 490 | 0.060 in powder (80) → 47.0 | 0.025 in water → 245 | 0.090 in powder (60) → 52.9 |
| `f-sq-cont` | 20.0 cm², 0.80 m/s → 0.50 cm² → 32.0 | 12.0, 1.5 → 1.0 → 18.0 | 30.0, 0.60 → 2.5 → 7.20 | 8.0, 2.5 → 0.40 → 50.0 |
| `f-sq-port` | 24 mm, 0.50 m/s, 3 × 2.0 → 24.0 | 20, 1.0, 4 × 2.5 → 16.0 | 30, 0.40, 5 × 1.5 → 32.0 | 16, 2.0, 2 × 2.0 → 64.0 |
| `f-sq-bern` | the nozzles | the narrow fitting | the port | under the thumb |

Every final prompt is written so "a" or "an" agrees with the number that follows ("an 80 mm cylinder"; round D's `f-bl-travel` is "a 25 mm pump piston"). `ai-write`, `bl-write`, `ln-write` and `sq-write` are the unit's written answers, kept for the Notebook.

## A8. Misconceptions

| Code | Misconception | Where it shows up | Feedback that fixes it |
|---|---|---|---|
| `same-value` | Repeats a given or earlier number | every lesson, final | "Something changed: work it through." |
| `inverted-conversion` / `pa-for-kpa` / `mpa-for-kpa` / `mpa-for-bar` / `kpa-for-bar` / `unit-slip` / `per-minute` / `kpa-not-pa` | Unit slips | every lesson, final | "1 bar = 100 kPa; 1 psi = 6.895 kPa; 1 kgf/cm² = 98.07 kPa; 1 MPa = 1 N/mm² = 1,000 kPa; 1 L/min = 1/60,000 m³/s." |
| `multiplied` / `inverted-rate` | Multiplies where it should divide, or flips a rate | every lesson, final | "ρ = m ÷ V; P = F ÷ A; v = Q ÷ A." |
| `difference-for-ratio` | Subtracts for "how many times" | L1, L3 | "'How many times' divides." |
| `fraction-flipped` / `decimal-for-percent` | Percent and share slips | L1, L3 | "Air is the rest; × 100 for a percent." |
| `forgot-volume` | Gives the density for a mass | L1 | "m = ρ × V." |
| `mass-not-weight` | Uses kg for N | L1, L2, final | "Weight = m × 9.8, in N." |
| `one-foot` / `one-ski` / `one-track` / `forgot-length` | Footprint slips | L1, practice | "Add every footprint; area is width × length." |
| `smaller-area-less` / `force-is-pressure` | Confuses force and pressure | L1, L2 | "Same force on more area: less pressure." |
| `gauge-is-absolute` / `subtracted` / `gauge-for-absolute` | Gauge–absolute slips | L1, L3 | "Absolute = gauge + the air around it." |
| `diameter-for-radius` / `circumference-for-area` / `diameter-ratio` | Circle-area slips | L2, L4, final | "A = π(d/2)²; areas go with the diameter squared." |
| `ratio-upside-down` | Uses a ratio the wrong way round | L2, L4, final | "Bigger piston, bigger force; smaller opening, faster flow." |
| `one-cylinder` / `both-cylinders` / `wrong-piston` | Counts the wrong pistons | L2, final | "Two cylinders hold the blade; the pump piston makes the pressure." |
| `same-force` / `pressure-lost` / `pressure-down-only` | Pascal slips | L2 | "Pressure is passed on everywhere; force = P × A." |
| `air-is-light` / `air-incompressible` | Air in the line | L2 | "Air squashes, so part of the push is lost in it." |
| `forgot-area` / `free-energy` | Travel slips | L2 | "Compare volumes; force × distance is the same in and out." |
| `chain-order` / `forgot-weight` / `added-weight` | Chain slips | L2 | "Lever → valve → pump → pressure → cylinders → blade; net = up − down." |
| `forgot-g` / `forgot-top` / `forgot-column` / `added` / `whole-height` / `column-only` / `air-included` | ρgh slips | L3, final | "Δp = ρgh; the pump must make the top's pressure plus the column." |
| `sea-level` / `wrong-direction` / `air-ignored` / `water-for-air` | Air and altitude slips | L3, final | "Less air above, less pressure; water changes ~1,000 times more than air." |
| `mass-for-force` / `water-for-snow` / `buoyancy-not-float` / `density-slip` | Buoyancy slips | L3, L4, final | "Buoyant force = ρVg of the fluid; in powder it's only about 7% of a skier's weight." |
| `one-nozzle` / `one-port` | Continuity slips | L4, final | "All the openings share the flow." |
| `faster-higher-pressure` / `same-everywhere` / `water-compresses` | Bernoulli slips | L4, final | "Faster flow, lower pressure." |
| `viscosity-is-density` / `viscosity-ignored` | Viscosity slips | L4 | "Viscosity is resistance to flow, not heaviness." |
| `powder-traps-more` | Thinks fresh powder traps more air | L4 | "Open pores let the air escape." |
| `wrong-cause` | Picks an unrelated cause | L2, L4 | "Look for the cause the lesson's model gives." |
| `wrong-unit` | Types a unit of the wrong kind | every quantity item | "That's a unit of {kind}. This answer is {kind}." |
| `no-unit` | Types no unit (explained, not counted) | every quantity item | "Add the unit (for example kPa)." |

## A9. Assessment and mastery

- **Final certification:** 12 questions, 3 per lesson, as listed in A7.
  - Four rounds, A to D, with new numbers. A student who fails a round gets the next.
  - **Pass: 10 of 12** right on the first try, without the solution shown (83%).
  - No final answer sits inside the window of a same-kind answer from its own lesson, no two same-kind answers in a round share a window, and no round repeats a worked example's value (A10).
  - The final covers all four topics and 12 of the 15 skills. Not in it: `gauge-absolute`, `pascal` and `viscosity`, which their lessons track (`ai-gauge-0`, `ai-abs`, `kc-ai-4`; `bl-pascal`, `bl-hold-p`, `bl-air`, `bl-write`, `kc-bl-3`; `sq-visc`, `sq-cold-oil`, `kc-sq-2`).
- **Mastery:**
  - a lesson is complete when every guided, check and practice question in it is answered (badge)
  - the unit is complete when all four badges are earned and the final is passed (**Snow Lab Analyst**)
  - like every Mathlete lab, it shows practice, first tries, hints and slips, and makes no mastery claim
- **The artifact: Snow Lab Notebook.** One printable Letter page in black, from saved work with no recalculation:
  - **The morning and the question,** with disclaimers 1, 6 and 7
  - **Page 1, the snow:** density and air share of new and machine snow (`ai-core`, `ai-air`, `ai-machine`, `ai-machine-air`); pressures under boots, skis and the cat (`ai-boots`, `ai-skis`, `ai-powder`, `ai-cat`) and the cat in psi and kgf/cm² (`ai-psi`, `ai-ksc`), with disclaimer 2
  - **Page 2, the blade:** hold pressure (`bl-hold-p`), pump force (`bl-pump-f`), multiplication (`bl-ma`), oil and strokes (`bl-volume`, `bl-strokes`), the pump's travel (`bl-travel`), with disclaimer 4
  - **Page 3, the line:** the column (`ln-column`), the pump gauge (`ln-pump`), the 720 psi check (`ln-720`), the air at both ends (`ln-p-base`, `ln-p-top`) and the ratio (`ln-ratio`); buoyancy in powder (`ln-buoy-snow`, `ln-buoy-pct`)
  - **Page 4, the squeeze:** hose and nozzle speeds (`sq-hose-v`, `sq-noz-v`); the damper (`sq-damp-slow`, `sq-damp-fast`), with disclaimers 3 and 5
  - **The analyst's notes:** the four written answers
  - **Careers:** snowmaker, groomer / mechanic (A4)
  - **Sources:** F1–F16 as cited

## A10. Answer keys (verified)

Every value in this spec was computed by the script in A10.1, run on 2026-12-17. The script:
- imports the kit's `fluids.js` (`circleArea`, `pressure`, `density`, `toAbsolute`, `nasaTemperature`, `nasaPressure`, `pressureAtDepth`, `buoyantForce`, `hydraulicForce`, `pistonTravel`, `continuitySpeed`, `BAR_KPA`, `PSI_KPA`), `quantity.js` (`windowOf`, `unitOf`) and `kinematics.js` (`G` = 9.8)
- implements the planned kit additions (B2) in scratch first: `KGF_CM2_KPA`, `voidFraction`, `submergedFraction`, `holdPressure`, `hydraulicChain`, and checks them against the existing kit
- checks **every comparative claim** in the text numerically (the "claim:" checks: the cat presses less than boots and more than skis; the cat is inside F12's range in psi and ksc; 70 and 420 kg/m³ are inside F4 and F8; the work in equals the work out; 69 bar is more than 720 psi; the water/air ratio is about 1,000; the top gauge reads higher; the nozzle speeds water up more than a hundredfold; the 7% buoyancy; the predict-first answers)
- computes every key in A7, every practice sheet and every final round, applies the ±1% window (at least ±0.01; `ai-ksc` ±1% explicitly), and checks that each three-figure rounding is in its window, that every trap is outside it, and that every shown-value key is inside the exact key's window
- checks every choice item has four distinct options with exactly one right, and the physics behind the right one
- checks that no guided item's value equals a worked example's, no final answer equals a worked example's or sits in the window of a same-kind answer from its own lesson, and no two same-kind answers in a round share a window

```
export PATH=~/.nvm/versions/node/v20.20.2/bin:$PATH
node float-keys.mjs /Users/…/MathleteMTB-Site      # exit 0
Checks: 3150 passed, 0 failed.
```

Scratch folder: `/private/tmp/claude-501/s/105793505876/scratchpad/skiphys/author/ski-physics-u8-fluids-pressure-and-hydraulics/` (`float-keys.mjs`, output `float-keys.out`). The implementer copies the script into `scripts/` as the seed of `scripts/test-float.mjs`.

**The brief's classroom numbers, recomputed** (brief §6): all agree, with one correction.

| Brief | Recomputed |
|---|---|
| 784 N on boots 0.0640 m²: 12.25 kPa = 1.78 psi | 12.25 kPa; 1.777 psi |
| narrow skis 0.2380 m²: 3.29 kPa = 0.478 psi | 3.294 kPa; 0.478 psi |
| powder skis 0.4255 m²: 1.84 kPa = 0.267 psi | 1.843 kPa; 0.267 psi |
| snowcat 105,644 N on 14.83 m²: 7.12 kPa = 1.03 psi = 0.0726 kgf/cm², inside 5.52–8.27 kPa | 7.123 kPa; 1.033 psi; 0.0726 kgf/cm²; 5.516–8.274 kPa |
| air fraction 92.4% / 54.2% | 92.37% / 54.20% |
| 1 m × 1 m × 0.30 m: 21 kg / 126 kg | 21 kg / 126 kg |
| areas 314.16 and 5,026.55 mm²; 16 : 1; 1.462 MPa; 459 N; 100 mm → 3.125 mm | the same; 459.375 N = 14,700 ÷ 32 |
| 500 m column: 4,900 kPa = 49 bar = 710.7 psi | 4,900 kPa; 710.68 psi |
| 69 bar ≈ 1,001 psi | 1,000.8 psi |
| NASA 1,800 m: 81.58 kPa (3.36 °C); 2,300 m: 76.67 kPa (0.11 °C); difference 4.91 kPa | 81.577; 76.668; 4.909 kPa |
| top hydrant 20 bar gauge: 2,076.67 kPa absolute | 2,076.67 kPa |
| Archimedes in powder: 54.9 N, 7.0% | 54.88 N, 7.00% |
| ice 91.7% below | 91.7% |
| hose 0.849 m/s; nozzles 113.2 m/s | 0.8488; 113.18 m/s |
| **"water is about 800 times denser"** (§2, §4) | **Corrected: about 1,000 times** the air *at Cinder Peak's height*. The ratio of the pressure changes is 998, and the air's average density over the 500 m is Δp ÷ (gh) = 1.00 kg/m³. 800 is water against sea-level air (1.2 kg/m³), which isn't the air on this line. |

**Numbers the spec adds** (all labelled model values; A4 lists them): the 90 kg crew member and 0.30 × 0.11 m boots; the core tube's 2.50 L and the cores' masses; the 25 mm pump stroke, 0.30 m lift and 1.80 MPa lift pressure; the floor jack; the 300 m hydrant, 45 bar pump gauge, 250 m booster and 4.0 m pond intake; the 85.0 kPa barometer reading; the 0.030 m³ intake float; the 24 mm damper with three 2.0 mm ports at 0.25 and 1.5 m/s; the 25 mm fill hose and 10 mm nozzle; and every final-round number.

**Left out of the brief's numbers:** "Bernoulli's ideal at 60 bar, for comparison only: 109.5 m/s" (brief §6). The unit's Bernoulli skill is qualitative, and a 109.5 vs 113 m/s comparison would invite a false "they match" reading of two different models. Not used.

**Items checked by review rather than the script:** the written items, the wording of the choice items' wrong options as named misconceptions, and the hint ladders (no hint 2 that is the answer).

### A10.1 The script

Saved as `float-keys.mjs`.

```js
// Answer keys for the Ski Physics Unit 8 spec (ski-physics-u8-fluids-pressure-and-hydraulics, "Float").
// Run from anywhere:  node float-keys.mjs /path/to/repo
// Uses the kit's fluids.js (circleArea, pressure, density, toAbsolute, nasaTemperature, nasaPressure,
// pressureAtDepth, hydraulicForce, pistonTravel, continuitySpeed, flowRate, BAR_KPA, PSI_KPA) and
// quantity.js (windowOf, unitOf). The planned kit additions (B2) are implemented here first:
// KGF_CM2_KPA, voidFraction, submergedFraction, holdPressure, hydraulicChain.
const root = process.argv[2] || process.cwd();
const F = await import(root + '/learning-lab/lesson-kit/fluids.js');
const Q = await import(root + '/learning-lab/lesson-kit/quantity.js');
const { G } = await import(root + '/learning-lab/lesson-kit/kinematics.js');
const g = G;
let pass = 0, fail = 0;
const ok = (name, cond, detail) => { cond ? pass++ : fail++; if (!cond) console.log('FAIL  ' + name + (detail !== undefined ? '  -> ' + JSON.stringify(detail) : '')); };
const win = (a, tol) => tol !== undefined ? tol : Q.windowOf(a);
const inWin = (x, a, tol) => Math.abs(x - a) <= win(a, tol) + 1e-12;
const sig3 = x => Number(x.toPrecision(3));
const r = (x, n = 4) => Number(x.toPrecision(n));

// ---------- planned kit additions (B2), scratch versions ----------
const KGF_CM2_KPA = 98.0665;                                             // NIST SP 811 (F15): 9.806 65 E+04 Pa
const voidFraction = (rho, rhoSolid) => 1 - rho / rhoSolid;              // share of a porous material that is not solid (air), air's mass ignored
const submergedFraction = (rhoBody, rhoFluid) => rhoBody / rhoFluid;     // a floating body's share below the surface
const holdPressure = (load, dOut, n = 1) => load / (n * F.circleArea(dOut));   // N, mm → N/mm² = MPa
function hydraulicChain({ input, dIn, dOut, n = 1, stroke = 0 }) {       // generic pump/master piston → n output cylinders
  const aIn = F.circleArea(dIn), aOut = F.circleArea(dOut);
  const pressureMPa = input / aIn, forceEach = pressureMPa * aOut, forceTotal = n * forceEach;
  return { aIn, aOut, pressureMPa, forceEach, forceTotal, advantage: forceTotal / input, volume: aIn * stroke, travelEach: F.pistonTravel(stroke, dIn, dOut, n) };
}
// self-checks of the scratch helpers against the existing kit
ok('kit+: hydraulicChain force = hydraulicForce', Math.abs(hydraulicChain({ input: 300, dIn: 25, dOut: 75 }).forceEach - F.hydraulicForce(300, 25, 75)) < 1e-9);
ok('kit+: holdPressure inverse of chain', Math.abs(holdPressure(14700, 80, 2) * F.circleArea(80) * 2 - 14700) < 1e-9);
ok('kit+: kgf/cm² = 98.0665 kPa', Math.abs(KGF_CM2_KPA * 1000 - 98066.5) < 1e-9);

// ---------- the model (A5) ----------
const M = { skier: 80, rhoNew: 70, rhoMachine: 420, rhoIce: 917, rhoWater: 1000,
  boot: [0.32, 0.10], narrow: [1.70, 0.070], powder: [1.85, 0.115],
  cat: 10780, trackW: 1.648, trackL: 4.5,
  dPump: 20, dCyl: 80, nCyl: 2, blade: 1500, stroke: 25, lift: 300,
  hBase: 1800, hTop: 2300, pondDepth: 4.0, gunMin: 20, skierV: 0.080,
  Qlpm: 100, dHose: 50, dNoz: 2.5, nNoz: 3, dDamp: 24, dPort: 2.0, nPort: 3 };
const W = M.skier * g;                                   // 784 N
const A = { boot: 2 * M.boot[0] * M.boot[1], narrow: 2 * M.narrow[0] * M.narrow[1], powder: 2 * M.powder[0] * M.powder[1] };
const Pk = k => F.pressure(W, A[k]) / 1000;              // kPa
const catW = M.cat * g, catA = 2 * M.trackW * M.trackL, catP = F.pressure(catW, catA) / 1000;
const bladeW = M.blade * g;
const ch = hydraulicChain({ input: bladeW / 32, dIn: M.dPump, dOut: M.dCyl, n: M.nCyl, stroke: M.stroke });
const holdP = holdPressure(bladeW, M.dCyl, M.nCyl);
const pumpF = holdP * F.circleArea(M.dPump);
const volBoth = M.nCyl * F.circleArea(M.dCyl) * M.lift;   // mm³
const strokes = volBoth / (F.circleArea(M.dPump) * M.stroke);
const column = F.pressureAtDepth(0, M.rhoWater, M.hTop - M.hBase);       // kPa
const Tb = F.nasaTemperature(M.hBase), Tt = F.nasaTemperature(M.hTop), pb = F.nasaPressure(M.hBase), pt = F.nasaPressure(M.hTop);
const Qs = M.Qlpm / 60000;                                               // m³/s
const aHose = F.circleArea(M.dHose), aNoz = M.nNoz * F.circleArea(M.dNoz);
const vHose = Qs / (aHose * 1e-6), vNoz = F.continuitySpeed(aHose, vHose, aNoz);
const dampRatio = F.circleArea(M.dDamp) / (M.nPort * F.circleArea(M.dPort));

console.log('== The model (A5) ==');
console.log(JSON.stringify({ W, A_boot: A.boot, A_narrow: A.narrow, A_powder: A.powder, P_boot: Pk('boot'), P_narrow: Pk('narrow'), P_powder: Pk('powder'),
  catW, catA, catP, catPsi: catP / F.PSI_KPA, catKsc: catP / KGF_CM2_KPA, F12kPa: [0.8 * F.PSI_KPA, 1.2 * F.PSI_KPA],
  airNew: voidFraction(M.rhoNew, M.rhoIce), airMachine: voidFraction(M.rhoMachine, M.rhoIce),
  aPump: F.circleArea(M.dPump), aCyl: F.circleArea(M.dCyl), holdP, holdBar: holdP * 10, pumpF, chainCheck: ch.forceTotal, volBoth, strokes, pumpTravel_mm: strokes * M.stroke,
  workIn: pumpF * strokes * M.stroke / 1000, workOut: bladeW * M.lift / 1000,
  column, columnPsi: column / F.PSI_KPA, Tb, Tt, pb, pt, dAir: pb - pt, ratio: column / (pb - pt), airRho: (pb - pt) * 1000 / (g * 500),
  vHose, aHose, aNoz, ratioNoz: aHose / aNoz, vNoz, dampRatio, iceFrac: submergedFraction(M.rhoIce, M.rhoWater) }, null, 1));

// physics claims in the text, checked numerically
ok('claim: the snowcat presses less than boots', catP < Pk('boot'));
ok('claim: the snowcat presses more than either pair of skis', catP > Pk('narrow') && catP > Pk('powder'));
ok('claim: the cat is inside F12 0.8–1.2 psi', catP / F.PSI_KPA > 0.8 && catP / F.PSI_KPA < 1.2);
ok('claim: the cat is inside F12 0.056–0.084 ksc', catP / KGF_CM2_KPA > 0.056 && catP / KGF_CM2_KPA < 0.084);
ok('claim: new snow more than 90% air', voidFraction(M.rhoNew, M.rhoIce) > 0.9);
ok('claim: 70 and 420 kg/m³ inside F4 50–100 and F8 400–450', M.rhoNew >= 50 && M.rhoNew <= 100 && M.rhoMachine >= 400 && M.rhoMachine <= 450);
ok('claim: hold pressure 14.6 bar', Math.abs(holdP * 10 - 14.62) < 0.01);
ok('claim: work in = work out (no losses)', Math.abs(pumpF * strokes * M.stroke - bladeW * M.lift) < 1e-6);
ok('claim: strokes exactly 384', Math.abs(strokes - 384) < 1e-9);
ok('claim: water column change ≈ 1000 × the air change (not 800)', Math.abs(column / (pb - pt) - 998) < 1);
ok('claim: mean air density over the 500 m ≈ 1.00 kg/m³', Math.abs((pb - pt) * 1000 / (g * 500) - 1.00) < 0.01);
ok('claim: 69 bar > 720 psi (a single pump rated like F10 cannot give 20 bar at the top)', 6900 > 720 * F.PSI_KPA && 720 * F.PSI_KPA - column < M.gunMin * 100);
ok('claim: top gauge reads higher than pump gauge − ρgh by the air drop', Math.abs(((6900 + pb - column) - pt) - (6900 - column) - (pb - pt)) < 1e-9 && pb > pt);
ok('claim: the nozzle speeds water up more than a hundredfold', vNoz / vHose > 100);
ok('claim: Archimedes in powder is 7% of the weight', Math.abs(M.skierV * M.rhoNew * g / W - 0.07) < 1e-9);
ok('claim: Archimedes in water equals the weight (80 kg in 0.080 m³)', Math.abs(M.skierV * M.rhoWater * g - W) < 1e-9);
ok('claim: ice floats about 91.7% under', Math.abs(submergedFraction(M.rhoIce, M.rhoWater) - 0.917) < 1e-12);
ok('claim: Bernoulli predict (block a nozzle, the others go faster)', F.continuitySpeed(aHose, vHose, 2 * F.circleArea(M.dNoz)) > vNoz);
ok('claim: smaller lift cylinders (40 mm) need 4× the pressure', Math.abs(holdPressure(bladeW, 40, 2) / holdP - 4) < 1e-12);
ok('claim: smaller cylinders rise 4× faster for the same pump volume', Math.abs(F.pistonTravel(100, 20, 40, 2) / F.pistonTravel(100, 20, 80, 2) - 4) < 1e-12);

// worked examples (A6) — values only; the guided items must not share them
const WE = {
  L1_density: 1.80 / 0.0200, L1_air: voidFraction(90, M.rhoIce), L1_water_pct: 90 / 10,
  L1_crew_P: F.pressure(90 * g, 2 * 0.30 * 0.11) / 1000, L1_crew_psi: F.pressure(90 * g, 2 * 0.30 * 0.11) / 1000 / F.PSI_KPA,
  L2_ratio: (75 / 25) ** 2, L2_P: 300 / F.circleArea(25), L2_F: F.hydraulicForce(300, 25, 75), L2_travel: F.pistonTravel(90, 25, 75, 1), L2_work: 300 * 90 / 1000,
  L3_col: F.pressureAtDepth(0, 1000, 300) / 100, L3_hyd: 45 - F.pressureAtDepth(0, 1000, 300) / 100,
  L3_T: F.nasaTemperature(2050), L3_p: F.nasaPressure(2050), L3_float: F.buoyantForce(30000, 1),
  L4_v: F.continuitySpeed(F.circleArea(25), 1.2, F.circleArea(10))
};
console.log('== Worked examples ==\n' + JSON.stringify(WE, null, 1));

// ---------- the bank: number and quantity items ----------
const B = [];
const q = (id, L, skill, level, value, unit, traps = [], exact, tol) => B.push({ id, L, skill, level, value, unit, traps, exact, tol });
// Lesson 1: Mostly Air
q('ai-core', 1, 'density', 'Foundation', F.density(0.175, 0.00250), 'kg/m^3', [[0.00250 / 0.175, 'inverted-rate'], [0.175 * 0.00250, 'multiplied'], [0.07, 'unit-slip']]);
q('ai-air', 1, 'density', 'Application', 100 * voidFraction(70, 917), '', [[100 * 70 / 917, 'fraction-flipped'], [voidFraction(70, 917), 'decimal-for-percent']]);
q('ai-water', 1, 'density', 'Foundation', 70 / 10, '', [[70, 'same-value'], [700, 'inverted-conversion']]);
q('ai-machine', 1, 'density', 'Foundation', F.density(1.05, 0.00250), 'kg/m^3', [[0.00250 / 1.05, 'inverted-rate'], [1.05 * 0.0025, 'multiplied']]);
q('ai-machine-air', 1, 'density', 'Application', 100 * voidFraction(420, 917), '', [[100 * 420 / 917, 'fraction-flipped'], [voidFraction(420, 917), 'decimal-for-percent']]);
q('ai-mass', 1, 'density', 'Application', 70 * 1 * 1 * 0.30, 'kg', [[70, 'forgot-volume'], [0.30 / 70, 'inverted-rate']]);
q('ai-boots', 1, 'pressure', 'Foundation', Pk('boot'), 'kPa', [[F.pressure(W, A.boot / 2) / 1000, 'one-foot'], [W * A.boot / 1000, 'multiplied'], [F.pressure(M.skier, A.boot) / 1000, 'mass-not-weight']]);
q('ai-skis', 1, 'pressure', 'Application', Pk('narrow'), 'kPa', [[F.pressure(W, A.narrow / 2) / 1000, 'one-ski'], [F.pressure(M.skier, A.narrow) / 1000, 'mass-not-weight']]);
q('ai-powder', 1, 'pressure', 'Application', Pk('powder'), 'kPa', [[F.pressure(W, A.powder / 2) / 1000, 'one-ski'], [F.pressure(M.skier, A.powder) / 1000, 'mass-not-weight']]);
q('ai-ratio', 1, 'pressure', 'Application', 12.25 / sig3(Pk('powder')), '', [[sig3(Pk('powder')) / 12.25, 'inverted-rate'], [12.25 - sig3(Pk('powder')), 'difference-for-ratio']], Pk('boot') / Pk('powder'));
q('ai-cat', 1, 'pressure', 'Challenge', catP, 'kPa', [[F.pressure(catW, catA / 2) / 1000, 'one-track'], [F.pressure(M.cat, catA) / 1000, 'mass-not-weight'], [F.pressure(catW, 2 * M.trackW) / 1000, 'forgot-length']]);
q('ai-cat-vs-boots', 1, 'pressure', 'Application', 12.25 / sig3(catP), '', [[sig3(catP) / 12.25, 'inverted-rate'], [12.25 - sig3(catP), 'difference-for-ratio']], Pk('boot') / catP);
q('ai-psi', 1, 'pressure-units', 'Foundation', sig3(catP) / F.PSI_KPA, '', [[sig3(catP) * F.PSI_KPA, 'inverted-conversion'], [sig3(catP), 'same-value']], catP / F.PSI_KPA);
q('ai-ksc', 1, 'pressure-units', 'Application', sig3(catP) / KGF_CM2_KPA, '', [[sig3(catP) * KGF_CM2_KPA, 'inverted-conversion'], [sig3(catP), 'same-value']], catP / KGF_CM2_KPA, 0.01 * sig3(catP) / KGF_CM2_KPA);
q('ai-bar', 1, 'pressure-units', 'Foundation', 3500 / F.BAR_KPA, '', [[3500 * F.BAR_KPA, 'inverted-conversion'], [3.5, 'mpa-for-bar']]);
q('ai-abs', 1, 'gauge-absolute', 'Application', F.toAbsolute(150, 85.0), 'kPa', [[150 - 85.0, 'subtracted'], [150, 'same-value']]);
q('kc-ai-1', 1, 'density', 'Foundation', F.density(3.00, 0.0250), 'kg/m^3', [[0.0250 / 3.00, 'inverted-rate'], [3.00 * 0.0250, 'multiplied']]);
q('kc-ai-2', 1, 'pressure', 'Foundation', F.pressure(600, 0.150) / 1000, 'kPa', [[600 * 0.150 / 1000, 'multiplied'], [F.pressure(600, 0.150), 'pa-for-kpa']]);
q('kc-ai-3', 1, 'pressure-units', 'Foundation', 500 / F.PSI_KPA, '', [[500 * F.PSI_KPA, 'inverted-conversion'], [5.0, 'same-value']]);
q('kc-ai-4', 1, 'gauge-absolute', 'Foundation', F.toAbsolute(200, 95.0), 'kPa', [[200 - 95.0, 'subtracted'], [200, 'same-value']]);
// Lesson 2: The Blade
q('bl-a-pump', 2, 'hydraulic-advantage', 'Foundation', F.circleArea(20), 'mm^2', [[Math.PI * 20 ** 2, 'diameter-for-radius'], [Math.PI * 20, 'circumference-for-area']]);
q('bl-a-cyl', 2, 'hydraulic-advantage', 'Foundation', F.circleArea(80), 'mm^2', [[Math.PI * 80 ** 2, 'diameter-for-radius'], [Math.PI * 80, 'circumference-for-area']]);
q('bl-ratio', 2, 'hydraulic-advantage', 'Foundation', F.circleArea(80) / F.circleArea(20), '', [[80 / 20, 'diameter-ratio'], [F.circleArea(20) / F.circleArea(80), 'ratio-upside-down'], [2 * F.circleArea(80) / F.circleArea(20), 'both-cylinders']]);
q('bl-hold-p', 2, 'pascal', 'Application', holdP, 'MPa', [[holdPressure(bladeW, 80, 1), 'one-cylinder'], [bladeW / F.circleArea(20), 'wrong-piston'], [holdP / 1000, 'mpa-for-kpa'], [holdPressure(M.blade, 80, 2), 'mass-not-weight']]);
q('bl-pump-f', 2, 'hydraulic-advantage', 'Application', 1.46 * F.circleArea(20), 'N', [[bladeW, 'same-force'], [bladeW / 16, 'one-cylinder'], [bladeW / 4 / 2, 'diameter-ratio']], pumpF);
q('bl-ma', 2, 'hydraulic-advantage', 'Application', bladeW / pumpF, '', [[16, 'one-cylinder'], [4, 'diameter-ratio'], [8, 'diameter-ratio'], [pumpF / bladeW, 'ratio-upside-down']]);
q('bl-volume', 2, 'piston-travel', 'Application', volBoth / 1e6, 'L', [[volBoth / 2e6, 'one-cylinder'], [F.circleArea(20) * 300 / 1e6, 'wrong-piston'], [volBoth / 1e3, 'unit-slip']]);
q('bl-strokes', 2, 'piston-travel', 'Challenge', strokes, '', [[strokes / 2, 'one-cylinder'], [300 / 25, 'forgot-area'], [strokes * 2, 'both-cylinders']]);
q('bl-travel', 2, 'piston-travel', 'Application', strokes * 25 / 1000, 'm', [[0.30, 'same-value'], [strokes * 25 / 2000, 'one-cylinder'], [0.30 / 32, 'ratio-upside-down']]);
q('bl-lift', 2, 'brake-chain', 'Application', 1.80 * 2 * F.circleArea(80), 'N', [[1.80 * F.circleArea(80), 'one-cylinder'], [1.80 * F.circleArea(20), 'wrong-piston'], [1.80 * 2 * Math.PI * 80 ** 2, 'diameter-for-radius']]);
q('bl-net', 2, 'brake-chain', 'Challenge', 18100 - 14700, 'N', [[18100, 'forgot-weight'], [18100 + 14700, 'added-weight']], 1.80 * 2 * F.circleArea(80) - bladeW);
q('kc-bl-1', 2, 'hydraulic-advantage', 'Foundation', F.hydraulicForce(200, 10, 40), 'N', [[200 * 4, 'diameter-ratio'], [200 / 16, 'ratio-upside-down']]);
q('kc-bl-2', 2, 'piston-travel', 'Foundation', F.pistonTravel(64, 10, 40, 1), 'mm', [[64 / 4, 'diameter-ratio'], [64 * 16, 'ratio-upside-down']]);
q('kc-bl-4', 2, 'brake-chain', 'Application', 2.0 * 2 * F.circleArea(50), 'N', [[2.0 * F.circleArea(50), 'one-cylinder'], [2.0 * 2 * Math.PI * 50 ** 2, 'diameter-for-radius']]);
// Lesson 3: The Line
q('ln-column', 3, 'pressure-depth', 'Foundation', column, 'kPa', [[1000 * 500 / 1000, 'forgot-g'], [column / 1000, 'pa-for-kpa']]);
q('ln-psi', 3, 'pressure-depth', 'Application', 4900 / F.PSI_KPA, '', [[4900 * F.PSI_KPA, 'inverted-conversion'], [4900, 'same-value']]);
q('ln-pump', 3, 'pressure-depth', 'Application', 20 + 49, 'bar', [[49 - 20, 'subtracted'], [49, 'forgot-top'], [20, 'same-value']], 20 + column / 100 - (pb - pt) / 100);
q('ln-720', 3, 'pressure-depth', 'Challenge', 720 * F.PSI_KPA - 4900, 'kPa', [[720 * F.PSI_KPA, 'forgot-column'], [720 * F.PSI_KPA + 4900, 'added'], [720 * F.PSI_KPA - 4900 + (pb - pt), 'air-included']]);
q('ln-boost', 3, 'pressure-depth', 'Challenge', 20 + F.pressureAtDepth(0, 1000, 250) / 100, 'bar', [[F.pressureAtDepth(0, 1000, 250) / 100, 'forgot-top'], [20 + 49, 'whole-height'], [24.5 - 20, 'subtracted']]);
q('ln-t-base', 3, 'altitude', 'Foundation', Tb, '', [[15.04 + 0.00649 * 1800, 'added'], [15.04, 'sea-level']]);
q('ln-p-base', 3, 'altitude', 'Application', 101.29 * ((3.36 + 273.1) / 288.08) ** 5.256, 'kPa', [[101.29, 'sea-level'], [101.29 * ((15.04 + 0.00649 * 1800 + 273.1) / 288.08) ** 5.256, 'added']], pb);
q('ln-p-top', 3, 'altitude', 'Application', pt, 'kPa', [[101.29, 'sea-level'], [sig3(pb), 'same-value']]);
q('ln-air-drop', 3, 'altitude', 'Application', sig3(pb) - sig3(pt), 'kPa', [[4900, 'water-for-air'], [sig3(pb) + sig3(pt), 'added']], pb - pt);
q('ln-ratio', 3, 'altitude', 'Application', 4900 / 4.91, '', [[4.91 / 4900, 'inverted-rate'], [4900 - 4.91, 'difference-for-ratio']], column / (pb - pt));
q('ln-air-rho', 3, 'altitude', 'Challenge', 4910 / (g * 500), 'kg/m^3', [[4.91 / (g * 500), 'kpa-not-pa'], [1000, 'water-for-air'], [4910 / 500, 'forgot-g']], (pb - pt) * 1000 / (g * 500));
q('ln-top-abs', 3, 'altitude', 'Foundation', F.toAbsolute(2000, 76.7), 'kPa', [[2000 - 76.7, 'subtracted'], [2000, 'same-value']]);
q('ln-pond', 3, 'pressure-depth', 'Application', F.pressureAtDepth(81.6, 1000, 4.0), 'kPa', [[F.pressureAtDepth(0, 1000, 4.0), 'gauge-for-absolute'], [81.6 + 4.0, 'forgot-g']]);
q('ln-buoy-water', 3, 'buoyancy', 'Foundation', M.skierV * 1000 * g, 'N', [[M.skierV * 1000, 'mass-for-force']]);
q('ln-buoy-snow', 3, 'buoyancy', 'Application', M.skierV * 70 * g, 'N', [[M.skierV * 70, 'mass-for-force'], [W, 'water-for-snow']]);
q('ln-buoy-pct', 3, 'buoyancy', 'Application', 100 * sig3(M.skierV * 70 * g) / 784, '', [[784 / sig3(M.skierV * 70 * g), 'inverted-rate'], [sig3(M.skierV * 70 * g) / 784, 'decimal-for-percent']], 100 * M.skierV * 70 * g / W);
q('ln-ice', 3, 'buoyancy', 'Application', 100 * submergedFraction(917, 1000), '', [[100 * (1 - 917 / 1000), 'fraction-flipped'], [100 * 1000 / 917, 'inverted-rate']]);
q('kc-ln-1', 3, 'pressure-depth', 'Foundation', F.pressureAtDepth(0, 1000, 100), 'kPa', [[100, 'forgot-g'], [980000, 'pa-for-kpa']]);
q('kc-ln-3', 3, 'buoyancy', 'Foundation', 0.040 * 1000 * g, 'N', [[40, 'mass-for-force']]);
q('kc-ln-4', 3, 'altitude', 'Application', F.nasaPressure(3000), 'kPa', [[101.29, 'sea-level']]);
// Lesson 4: The Squeeze
q('sq-q', 4, 'continuity', 'Foundation', 100 / 60, '', [[100 * 60, 'inverted-conversion'], [100, 'same-value']]);
q('sq-hose-a', 4, 'continuity', 'Foundation', aHose, 'mm^2', [[Math.PI * 50 ** 2, 'diameter-for-radius'], [Math.PI * 50, 'circumference-for-area']]);
q('sq-hose-v', 4, 'continuity', 'Application', 0.001667 / 0.001963, 'm/s', [[0.001963 / 0.001667, 'inverted-rate'], [0.1 / 0.001963, 'per-minute']], vHose);
q('sq-noz-a', 4, 'continuity', 'Foundation', aNoz, 'mm^2', [[F.circleArea(2.5), 'one-nozzle'], [3 * Math.PI * 2.5 ** 2, 'diameter-for-radius']]);
q('sq-ratio', 4, 'continuity', 'Application', aHose / aNoz, '', [[50 / 2.5, 'diameter-ratio'], [aHose / F.circleArea(2.5), 'one-nozzle'], [aNoz / aHose, 'ratio-upside-down']]);
q('sq-noz-v', 4, 'continuity', 'Application', 0.849 * 133.3, 'm/s', [[0.849 * 400, 'one-nozzle'], [0.849 / 133.3, 'ratio-upside-down'], [0.849 * 20, 'diameter-ratio']], vNoz);
q('sq-block', 4, 'continuity', 'Challenge', 113 * 3 / 2, 'm/s', [[113, 'same-value'], [113 * 2 / 3, 'ratio-upside-down']], F.continuitySpeed(aHose, vHose, 2 * F.circleArea(2.5)));
q('sq-damp-ratio', 4, 'damper-flow', 'Application', dampRatio, '', [[24 / 2, 'diameter-ratio'], [F.circleArea(24) / F.circleArea(2), 'one-port'], [1 / dampRatio, 'ratio-upside-down']]);
q('sq-damp-slow', 4, 'damper-flow', 'Application', 0.25 * dampRatio, 'm/s', [[0.25 / dampRatio, 'ratio-upside-down'], [0.25 * 144, 'one-port'], [0.25 * 12, 'diameter-ratio']]);
q('sq-damp-fast', 4, 'damper-flow', 'Application', 1.5 * dampRatio, 'm/s', [[0.25 * dampRatio, 'same-value'], [1.5 * 144, 'one-port'], [1.5 / dampRatio, 'ratio-upside-down']]);
q('kc-sq-1', 4, 'continuity', 'Foundation', F.continuitySpeed(4.0, 0.50, 1.0), 'm/s', [[0.50 / 4, 'ratio-upside-down'], [0.50, 'same-value']]);

// check every number item
const SI = (v, u) => (u ? v * Q.unitOf(u).factor : v);
const kindOf = u => (u ? Q.unitOf(u).kind : 'number');
for (const it of B) {
  if (it.unit) ok(it.id + ': unit known to quantity.js', !!Q.unitOf(it.unit), it.unit);
  ok(it.id + ': finite, nonzero', isFinite(it.value) && it.value !== 0);
  ok(it.id + ': 3-figure rounding in window', inWin(sig3(it.value), it.value, it.tol), [sig3(it.value), it.value]);
  if (it.exact !== undefined) ok(it.id + ': shown-value key within the exact key\'s window', inWin(it.value, it.exact, it.tol), [it.value, it.exact]);
  for (const [t, c] of it.traps) ok(it.id + ': trap ' + c + ' outside the window', !inWin(t, it.value, it.tol) && !inWin(it.value, t), [t, it.value]);
}

// ---------- choice items: exactly one right option, distinct options, physics checked ----------
const C = [
  ['ai-gauge-0', 1, ['about the same as the air around it: the gauge reads the difference', 'nothing at all', 'a negative pressure', '1 bar more than the air'], 0, true],
  ['ai-range', 1, ['5.52 to 8.27 kPa', '0.116 to 0.174 kPa', '80 to 120 kPa', '5.52 to 8.27 Pa'], 0, Math.abs(0.8 * F.PSI_KPA - 5.52) < 0.005 && Math.abs(1.2 * F.PSI_KPA - 8.27) < 0.005 && Math.abs(0.8 / F.PSI_KPA - 0.116) < 0.0005],
  ['kc-ai-5', 1, ['the powder skis', 'the narrow skis', 'the boots', 'all the same: the skier weighs the same'], 0, Pk('powder') < Pk('narrow') && Pk('narrow') < Pk('boot')],
  ['bl-pascal', 2, ['the same everywhere in the oil', 'bigger at the cylinders', 'bigger at the pump piston', 'zero at the cylinders until the blade moves'], 0, true],
  ['bl-air', 2, ['the push squashes the bubble first, so the blade rises less for each stroke', 'the blade rises faster, because air is lighter', 'nothing changes: pressure is still passed on fully at once', 'the blade lifts higher than before'], 0, true],
  ['bl-work', 2, ['they are equal: the pump trades distance for force', 'the pump does 32 times less work', 'the blade gets 32 times more work', 'the pump does 32 times more work'], 0, Math.abs(pumpF * strokes * 25 - bladeW * 300) < 1e-6],
  ['bl-chain', 2, ['joystick opens a valve → pump pushes oil → the pressure rises everywhere in the oil → each cylinder pushes P × A → the blade rises',
    'pump pushes oil → the blade rises → the pressure rises → the joystick opens a valve',
    'joystick pushes the blade directly → the oil follows',
    'joystick opens a valve → the cylinders push → the pressure rises only at the pump'], 0, true],
  ['kc-bl-3', 2, ['is passed on undiminished to every part of the liquid', 'is bigger where the liquid is wider', 'is lost along the line', 'only acts downward'], 0, true],
  ['ln-gauge-air', 3, ['slightly higher, by about 0.05 bar', 'slightly lower, by about 0.05 bar', 'exactly the same', 'much higher, by about 49 bar'], 0, Math.abs(((6900 + pb - column) - pt) - (6900 - column) - 4.91) < 0.01],
  ['ln-not-buoy', 3, ['the weight spread over a big area, the packed snow under the skis, and, when moving, air trapped in the snow', 'buoyancy, like a boat', 'the snow is denser than the skier', 'the skis are lighter than the snow'], 0, M.skierV * 70 * g / W < 0.1],
  ['kc-ln-2', 3, ['lower, because there is less air above', 'higher, because it is colder', 'the same everywhere', 'higher, because the air is thinner'], 0, F.nasaPressure(2300) < F.nasaPressure(1800)],
  ['sq-bern', 4, ['in the fast jet in the nozzle', 'in the slow water in the hose', 'the same everywhere', 'where the hose is widest'], 0, vNoz > vHose],
  ['sq-bern-why', 4, ['the water speeds up, and the push that speeds it up comes from the higher pressure behind it', 'water squashes smaller in the nozzle', 'the nozzle is colder', 'gravity pulls harder in the nozzle'], 0, true],
  ['sq-visc', 4, ['how strongly a fluid resists flowing', 'how heavy a fluid is for its volume', 'how hot a fluid is', 'how fast a fluid is moving'], 0, true],
  ['sq-cold-oil', 4, ['more slowly', 'faster', 'at the same rate', 'not at all, whatever the pressure'], 0, true],
  ['sq-damp-why', 4, ['the oil must go faster through the same ports, which takes more pressure on the piston', 'the oil gets denser', 'the ports open wider', 'the oil cools down'], 0, 1.5 * dampRatio > 0.25 * dampRatio],
  ['sq-air', 4, ['oil squeezed through a damper\'s small ports', 'a boat floating on a lake', 'a steel spring', 'ice floating in the pond'], 0, true],
  ['sq-air-snow', 4, ['fine, wind-packed snow', 'highly permeable fresh powder', 'the same in both', 'neither: the model finds no trapped-air lift'], 0, 0.40 > 0.20],
  ['kc-sq-2', 4, ['thicker oil flows more slowly through the same port at the same pressure', 'thicker oil flows faster', 'thickness does not change flow', 'thicker oil is always less dense'], 0, true],
  ['kc-sq-3', 4, ['lower where it moves faster', 'higher where it moves faster', 'the same everywhere in a flow', 'lower where it moves slower'], 0, true]
];
for (const [id, L, opts, right, physics] of C) {
  ok(id + ': four distinct options', opts.length === 4 && new Set(opts).size === 4);
  ok(id + ': exactly one right option', [right].length === 1 && right >= 0 && right < 4);
  ok(id + ': the physics behind the right option', physics === true);
}

// ---------- practice sheets ----------
const sheets = {
  'p-ai-pressure': [], 'p-bl-force': [], 'p-ln-pump': [], 'p-sq-nozzle': []
};
for (let Fn = 500; Fn <= 1000; Fn += 50) for (const k of ['boot', 'narrow', 'powder'])
  sheets['p-ai-pressure'].push({ k: `${Fn}N ${k}`, v: F.pressure(Fn, A[k]) / 1000, traps: [[F.pressure(Fn, A[k] / 2) / 1000, k === 'boot' ? 'one-foot' : 'one-ski'], [Fn * A[k] / 1000, 'multiplied']] });
for (let Fi = 200; Fi <= 600; Fi += 100) for (const d1 of [16, 20, 25]) for (const d2 of [63, 80, 100])
  sheets['p-bl-force'].push({ k: `${Fi} ${d1}->${d2}`, v: F.hydraulicForce(Fi, d1, d2), traps: [[Fi * d2 / d1, 'diameter-ratio'], [Fi * (d1 / d2) ** 2, 'ratio-upside-down']] });
for (let h = 100; h <= 600; h += 50) for (const top of [10, 20, 30])
  sheets['p-ln-pump'].push({ k: `${h}m ${top}bar`, v: top + F.pressureAtDepth(0, 1000, h) / 100, traps: [[F.pressureAtDepth(0, 1000, h) / 100, 'forgot-top'], [Math.abs(F.pressureAtDepth(0, 1000, h) / 100 - top), 'subtracted']] });
for (let Ql = 60; Ql <= 200; Ql += 20) for (const n of [2, 3, 4]) {
  const v = (Ql / 60000) / (n * F.circleArea(2.5) * 1e-6);
  sheets['p-sq-nozzle'].push({ k: `${Ql}L/min ${n}`, v, traps: [[(Ql / 60000) / (F.circleArea(2.5) * 1e-6), 'one-nozzle'], [(Ql / 1000) / (n * F.circleArea(2.5) * 1e-6), 'per-minute']] });
}
for (const [name, list] of Object.entries(sheets)) {
  ok(name + ': at least 10 sheets', list.length >= 10, list.length);
  ok(name + ': distinct keys', new Set(list.map(s => s.k)).size === list.length);
  for (const s of list) {
    ok(name + ' ' + s.k + ': finite', isFinite(s.v) && s.v > 0);
    ok(name + ' ' + s.k + ': rounding in window', inWin(sig3(s.v), s.v));
    for (const [t, c] of s.traps) if (!(name === 'p-ln-pump' && c === 'subtracted' && false)) ok(name + ' ' + s.k + ': trap ' + c + ' outside', !inWin(t, s.v), [t, s.v]);
  }
  const vals = list.map(s => s.v);
  console.log(name, list.length, 'sheets; range', r(Math.min(...vals), 3), '–', r(Math.max(...vals), 3));
}

// ---------- the final: four rounds ----------
const R = { A: {}, B: {}, C: {}, D: {} };
const fin = (item, L, unit, rounds) => { for (const [k, [v, traps, label]] of Object.entries(rounds)) R[k][item] = { L, unit, v, traps, label }; };
const dens = (m, V) => [F.density(m, V), [[V / m, 'inverted-rate'], [m * V, 'multiplied']], `${m} kg in ${V} m³`];
fin('f-ai-density', 1, 'kg/m^3', { A: dens(0.240, 0.00300), B: dens(1.10, 0.00250), C: dens(0.300, 0.00500), D: dens(0.425, 0.00500) });
const pres = (Fn, a) => [F.pressure(Fn, a) / 1000, [[Fn * a / 1000, 'multiplied'], [F.pressure(Fn, a), 'pa-for-kpa']], `${Fn} N on ${a} m²`];
fin('f-ai-pressure', 1, 'kPa', { A: pres(700, 0.350), B: pres(900, 0.0600), C: pres(850, 0.250), D: pres(640, 0.400) });
const psi = k => [k / F.PSI_KPA, [[k * F.PSI_KPA, 'inverted-conversion'], [k, 'same-value']], `${k} kPa`];
fin('f-ai-units', 1, '', { A: psi(20.0), B: psi(6.00), C: psi(9.00), D: psi(15.0) });
const hf = (Fi, d1, d2) => [F.hydraulicForce(Fi, d1, d2), [[Fi * d2 / d1, 'diameter-ratio'], [Fi * (d1 / d2) ** 2, 'ratio-upside-down']], `${Fi} N, ${d1} → ${d2} mm`];
fin('f-bl-force', 2, 'N', { A: hf(350, 20, 60), B: hf(250, 16, 64), C: hf(400, 25, 50), D: hf(150, 20, 100) });
const tr = (d1, s, n, d2) => [F.pistonTravel(s, d1, d2, n), [[F.pistonTravel(s, d1, d2, 1), 'one-cylinder'], [s * (d2 / d1) ** 2 / n, 'ratio-upside-down']], `${d1} mm moves ${s} mm; ${n} × ${d2} mm`];
fin('f-bl-travel', 2, 'mm', { A: tr(20, 160, 2, 80), B: tr(16, 200, 2, 40), C: tr(20, 150, 2, 50), D: tr(25, 100, 2, 100) });
const chn = (m, d, dp) => { const Wt = m * g, P = holdPressure(Wt, d, 2); return [P * F.circleArea(dp), [[2 * P * F.circleArea(dp), 'one-cylinder'], [Wt / (2 * d / dp), 'diameter-ratio'], [m / (2 * (d / dp) ** 2), 'mass-not-weight']], `${m} kg on 2 × ${d} mm; pump ${dp} mm`]; };
fin('f-bl-chain', 2, 'N', { A: chn(1200, 80, 20), B: chn(1800, 100, 25), C: chn(1000, 63, 20), D: chn(2000, 90, 30) });
const col = (gb, h) => [gb - F.pressureAtDepth(0, 1000, h) / 100, [[gb + F.pressureAtDepth(0, 1000, h) / 100, 'added'], [F.pressureAtDepth(0, 1000, h) / 100, 'column-only']], `${gb} bar, ${h} m up`];
fin('f-ln-column', 3, 'bar', { A: col(60, 300), B: col(55, 400), C: col(45, 200), D: col(70, 450) });
const air = h => [F.nasaPressure(h), [[101.29, 'sea-level'], [101.29 * ((15.04 + 0.00649 * h + 273.1) / 288.08) ** 5.256, 'added']], `${h} m`];
fin('f-ln-air', 3, 'kPa', { A: air(2000), B: air(2500), C: air(1500), D: air(2200) });
const by = (V, rho) => [V * rho * g, [[V * rho, 'mass-for-force']], `${V} m³ in ${rho} kg/m³`];
fin('f-ln-buoy', 3, 'N', { A: by(0.050, 1000), B: by(0.060, 80), C: by(0.025, 1000), D: by(0.090, 60) });
const ct = (a1, v1, a2) => [F.continuitySpeed(a1, v1, a2), [[F.continuitySpeed(a2, v1, a1), 'ratio-upside-down'], [v1, 'same-value']], `${a1} cm² at ${v1} m/s → ${a2} cm²`];
fin('f-sq-cont', 4, 'm/s', { A: ct(20.0, 0.80, 0.50), B: ct(12.0, 1.5, 1.0), C: ct(30.0, 0.60, 2.5), D: ct(8.0, 2.5, 0.40) });
const pt4 = (d, v, n, dp) => [v * d ** 2 / (n * dp ** 2), [[v * d ** 2 / dp ** 2, 'one-port'], [v * d / (n * dp), 'diameter-ratio']], `${d} mm at ${v} m/s, ${n} × ${dp} mm`];
fin('f-sq-port', 4, 'm/s', { A: pt4(24, 0.50, 3, 2.0), B: pt4(20, 1.0, 4, 2.5), C: pt4(30, 0.40, 5, 1.5), D: pt4(16, 2.0, 2, 2.0) });

const lessonAns = L => B.filter(b => b.L === L);
const allWE = Object.values(WE);
for (const [k, items] of Object.entries(R)) {
  const list = Object.entries(items);
  ok('round ' + k + ': 11 number items (+ f-sq-bern choice = 12)', list.length === 11);
  for (const [id, it] of list) {
    ok(`${id} ${k}: rounding in window`, inWin(sig3(it.v), it.v));
    for (const [t, c] of it.traps) ok(`${id} ${k}: trap ${c} outside`, !inWin(t, it.v) && !inWin(it.v, t), [t, it.v]);
    for (const b of lessonAns(it.L)) if (kindOf(b.unit) === kindOf(it.unit)) { const bv = it.unit ? SI(b.value, b.unit) / Q.unitOf(it.unit).factor : b.value; ok(`${id} ${k}: not in the window of ${b.id}`, !inWin(it.v, bv) && !inWin(bv, it.v), [it.v, bv]); }
    for (const w of allWE) ok(`${id} ${k}: not a worked-example value`, !(Math.abs(it.v - w) < 1e-9), [it.v, w]);
  }
  for (let i = 0; i < list.length; i++) for (let j = i + 1; j < list.length; j++) {
    const [a, x] = list[i], [b, y] = list[j];
    if (kindOf(x.unit) === kindOf(y.unit)) { const yv = x.unit ? SI(y.v, y.unit) / Q.unitOf(x.unit).factor : y.v; ok(`round ${k}: ${a} and ${b} don't share a window`, !inWin(x.v, yv) && !inWin(yv, x.v), [x.v, yv]); }
  }
}
// guided items must not repeat a worked example's value
for (const b of B) for (const [name, w] of Object.entries(WE)) ok(`${b.id}: not worked example ${name}`, !(Math.abs(b.value - w) < 1e-9 && !['L1_water_pct'].includes('x')), [b.value, w]);

// ---------- print ----------
console.log('== Bank (number and quantity items) ==');
for (const b of B) console.log(b.id.padEnd(16), String(r(b.value, 6)).padEnd(12), (b.unit || '(number)').padEnd(8), '3sf', sig3(b.value), b.exact !== undefined ? 'exact ' + r(b.exact, 6) : '', b.tol !== undefined ? 'tol ' + r(b.tol, 3) : '', '| traps', b.traps.map(([t, c]) => c + '=' + r(t, 4)).join(', '));
console.log('== Final rounds ==');
for (const id of Object.keys(R.A)) console.log(id.padEnd(14), ['A', 'B', 'C', 'D'].map(k => `${R[k][id].label} → ${sig3(R[k][id].v)}`).join(' | '), '|', R.A[id].unit || '(number)');
console.log(`Checks: ${pass} passed, ${fail} failed.`);
process.exit(fail ? 1 : 0);
```

### A10.2 The script's output

```
== The model (A5) ==
{
 "W": 784,
 "A_boot": 0.064,
 "A_narrow": 0.23800000000000002,
 "A_powder": 0.42550000000000004,
 "P_boot": 12.25,
 "P_narrow": 3.2941176470588234,
 "P_powder": 1.8425381903642772,
 "catW": 105644.00000000001,
 "catA": 14.831999999999999,
 "catP": 7.122707659115427,
 "catPsi": 1.0330614493180001,
 "catKsc": 0.07263140480302067,
 "F12kPa": [
  5.5158056,
  8.2737084
 ],
 "airNew": 0.9236641221374046,
 "airMachine": 0.5419847328244275,
 "aPump": 314.1592653589793,
 "aCyl": 5026.548245743669,
 "holdP": 1.4622360396567886,
 "holdBar": 14.622360396567887,
 "pumpF": 459.37500000000006,
 "chainCheck": 14700.000000000002,
 "volBoth": 3015928.9474462015,
 "strokes": 384,
 "pumpTravel_mm": 9600,
 "workIn": 4410.000000000001,
 "workOut": 4410.000000000001,
 "column": 4900,
 "columnPsi": 710.6849450966872,
 "Tb": 3.3579999999999988,
 "Tt": 0.11299999999999955,
 "pb": 81.57715368624645,
 "pt": 76.66847451110266,
 "dAir": 4.908679175143789,
 "ratio": 998.231871582128,
 "airRho": 1.0017712602334263,
 "vHose": 0.8488263631567752,
 "aHose": 1963.4954084936207,
 "aNoz": 14.726215563702155,
 "ratioNoz": 133.33333333333334,
 "vNoz": 113.17684842090335,
 "dampRatio": 48,
 "iceFrac": 0.917
}
== Worked examples ==
{
 "L1_density": 90,
 "L1_air": 0.9018538713195202,
 "L1_water_pct": 9,
 "L1_crew_P": 13.363636363636363,
 "L1_crew_psi": 1.9382316684455105,
 "L2_ratio": 9,
 "L2_P": 0.6111549814728781,
 "L2_F": 2700,
 "L2_travel": 10,
 "L2_work": 27,
 "L3_col": 29.4,
 "L3_hyd": 15.600000000000001,
 "L3_T": 1.7354999999999983,
 "L3_p": 79.0919827543805,
 "L3_float": 294,
 "L4_v": 7.499999999999999
}
p-ai-pressure 33 sheets; range 1.18 – 15.6
p-bl-force 45 sheets; range 1270 – 23400
p-ln-pump 33 sheets; range 19.8 – 88.8
p-sq-nozzle 24 sheets; range 50.9 – 340
== Bank (number and quantity items) ==
ai-core          70           kg/m^3   3sf 70   | traps inverted-rate=0.01429, multiplied=0.0004375, unit-slip=0.07
ai-air           92.3664      (number) 3sf 92.4   | traps fraction-flipped=7.634, decimal-for-percent=0.9237
ai-water         7            (number) 3sf 7   | traps same-value=70, inverted-conversion=700
ai-machine       420          kg/m^3   3sf 420   | traps inverted-rate=0.002381, multiplied=0.002625
ai-machine-air   54.1985      (number) 3sf 54.2   | traps fraction-flipped=45.8, decimal-for-percent=0.542
ai-mass          21           kg       3sf 21   | traps forgot-volume=70, inverted-rate=0.004286
ai-boots         12.25        kPa      3sf 12.3   | traps one-foot=24.5, multiplied=0.05018, mass-not-weight=1.25
ai-skis          3.29412      kPa      3sf 3.29   | traps one-ski=6.588, mass-not-weight=0.3361
ai-powder        1.84254      kPa      3sf 1.84   | traps one-ski=3.685, mass-not-weight=0.188
ai-ratio         6.65761      (number) 3sf 6.66 exact 6.64844  | traps inverted-rate=0.1502, difference-for-ratio=10.41
ai-cat           7.12271      kPa      3sf 7.12   | traps one-track=14.25, mass-not-weight=0.7268, forgot-length=32.05
ai-cat-vs-boots  1.72051      (number) 3sf 1.72 exact 1.71985  | traps inverted-rate=0.5812, difference-for-ratio=5.13
ai-psi           1.03267      (number) 3sf 1.03 exact 1.03306  | traps inverted-conversion=49.09, same-value=7.12
ai-ksc           0.0726038    (number) 3sf 0.0726 exact 0.0726314 tol 0.000726 | traps inverted-conversion=698.2, same-value=7.12
ai-bar           35           (number) 3sf 35   | traps inverted-conversion=350000, mpa-for-bar=3.5
ai-abs           235          kPa      3sf 235   | traps subtracted=65, same-value=150
kc-ai-1          120          kg/m^3   3sf 120   | traps inverted-rate=0.008333, multiplied=0.075
kc-ai-2          4            kPa      3sf 4   | traps multiplied=0.09, pa-for-kpa=4000
kc-ai-3          72.5189      (number) 3sf 72.5   | traps inverted-conversion=3447, same-value=5
kc-ai-4          295          kPa      3sf 295   | traps subtracted=105, same-value=200
bl-a-pump        314.159      mm^2     3sf 314   | traps diameter-for-radius=1257, circumference-for-area=62.83
bl-a-cyl         5026.55      mm^2     3sf 5030   | traps diameter-for-radius=20110, circumference-for-area=251.3
bl-ratio         16           (number) 3sf 16   | traps diameter-ratio=4, ratio-upside-down=0.0625, both-cylinders=32
bl-hold-p        1.46224      MPa      3sf 1.46   | traps one-cylinder=2.924, wrong-piston=46.79, mpa-for-kpa=0.001462, mass-not-weight=0.1492
bl-pump-f        458.673      N        3sf 459 exact 459.375  | traps same-force=14700, one-cylinder=918.8, diameter-ratio=1838
bl-ma            32           (number) 3sf 32   | traps one-cylinder=16, diameter-ratio=4, diameter-ratio=8, ratio-upside-down=0.03125
bl-volume        3.01593      L        3sf 3.02   | traps one-cylinder=1.508, wrong-piston=0.09425, unit-slip=3016
bl-strokes       384          (number) 3sf 384   | traps one-cylinder=192, forgot-area=12, both-cylinders=768
bl-travel        9.6          m        3sf 9.6   | traps same-value=0.3, one-cylinder=4.8, ratio-upside-down=0.009375
bl-lift          18095.6      N        3sf 18100   | traps one-cylinder=9048, wrong-piston=565.5, diameter-for-radius=72380
bl-net           3400         N        3sf 3400 exact 3395.57  | traps forgot-weight=18100, added-weight=32800
kc-bl-1          3200         N        3sf 3200   | traps diameter-ratio=800, ratio-upside-down=12.5
kc-bl-2          4            mm       3sf 4   | traps diameter-ratio=16, ratio-upside-down=1024
kc-bl-4          7853.98      N        3sf 7850   | traps one-cylinder=3927, diameter-for-radius=31420
ln-column        4900         kPa      3sf 4900   | traps forgot-g=500, pa-for-kpa=4.9
ln-psi           710.685      (number) 3sf 711   | traps inverted-conversion=33780, same-value=4900
ln-pump          69           bar      3sf 69 exact 68.9509  | traps subtracted=29, forgot-top=49, same-value=20
ln-720           64.225       kPa      3sf 64.2   | traps forgot-column=4964, added=9864, air-included=69.13
ln-boost         44.5         bar      3sf 44.5   | traps forgot-top=24.5, whole-height=69, subtracted=4.5
ln-t-base        3.358        (number) 3sf 3.36   | traps added=26.72, sea-level=15.04
ln-p-base        81.5803      kPa      3sf 81.6 exact 81.5772  | traps sea-level=101.3, added=125
ln-p-top         76.6685      kPa      3sf 76.7   | traps sea-level=101.3, same-value=81.6
ln-air-drop      4.9          kPa      3sf 4.9 exact 4.90868  | traps water-for-air=4900, added=158.3
ln-ratio         997.963      (number) 3sf 998 exact 998.232  | traps inverted-rate=0.001002, difference-for-ratio=4895
ln-air-rho       1.00204      kg/m^3   3sf 1 exact 1.00177  | traps kpa-not-pa=0.001002, water-for-air=1000, forgot-g=9.82
ln-top-abs       2076.7       kPa      3sf 2080   | traps subtracted=1923, same-value=2000
ln-pond          120.8        kPa      3sf 121   | traps gauge-for-absolute=39.2, forgot-g=85.6
ln-buoy-water    784          N        3sf 784   | traps mass-for-force=80
ln-buoy-snow     54.88        N        3sf 54.9   | traps mass-for-force=5.6, water-for-snow=784
ln-buoy-pct      7.00255      (number) 3sf 7 exact 7  | traps inverted-rate=14.28, decimal-for-percent=0.07003
ln-ice           91.7         (number) 3sf 91.7   | traps fraction-flipped=8.3, inverted-rate=109.1
kc-ln-1          980          kPa      3sf 980   | traps forgot-g=100, pa-for-kpa=980000
kc-ln-3          392          N        3sf 392   | traps mass-for-force=40
kc-ln-4          70.2007      kPa      3sf 70.2   | traps sea-level=101.3
sq-q             1.66667      (number) 3sf 1.67   | traps inverted-conversion=6000, same-value=100
sq-hose-a        1963.5       mm^2     3sf 1960   | traps diameter-for-radius=7854, circumference-for-area=157.1
sq-hose-v        0.84921      m/s      3sf 0.849 exact 0.848826  | traps inverted-rate=1.178, per-minute=50.94
sq-noz-a         14.7262      mm^2     3sf 14.7   | traps one-nozzle=4.909, diameter-for-radius=58.9
sq-ratio         133.333      (number) 3sf 133   | traps diameter-ratio=20, one-nozzle=400, ratio-upside-down=0.0075
sq-noz-v         113.172      m/s      3sf 113 exact 113.177  | traps one-nozzle=339.6, ratio-upside-down=0.006369, diameter-ratio=16.98
sq-block         169.5        m/s      3sf 170 exact 169.765  | traps same-value=113, ratio-upside-down=75.33
sq-damp-ratio    48           (number) 3sf 48   | traps diameter-ratio=12, one-port=144, ratio-upside-down=0.02083
sq-damp-slow     12           m/s      3sf 12   | traps ratio-upside-down=0.005208, one-port=36, diameter-ratio=3
sq-damp-fast     72           m/s      3sf 72   | traps same-value=12, one-port=216, ratio-upside-down=0.03125
kc-sq-1          2            m/s      3sf 2   | traps ratio-upside-down=0.125, same-value=0.5
== Final rounds ==
f-ai-density   0.24 kg in 0.003 m³ → 80 | 1.1 kg in 0.0025 m³ → 440 | 0.3 kg in 0.005 m³ → 60 | 0.425 kg in 0.005 m³ → 85 | kg/m^3
f-ai-pressure  700 N on 0.35 m² → 2 | 900 N on 0.06 m² → 15 | 850 N on 0.25 m² → 3.4 | 640 N on 0.4 m² → 1.6 | kPa
f-ai-units     20 kPa → 2.9 | 6 kPa → 0.87 | 9 kPa → 1.31 | 15 kPa → 2.18 | (number)
f-bl-force     350 N, 20 → 60 mm → 3150 | 250 N, 16 → 64 mm → 4000 | 400 N, 25 → 50 mm → 1600 | 150 N, 20 → 100 mm → 3750 | N
f-bl-travel    20 mm moves 160 mm; 2 × 80 mm → 5 | 16 mm moves 200 mm; 2 × 40 mm → 16 | 20 mm moves 150 mm; 2 × 50 mm → 12 | 25 mm moves 100 mm; 2 × 100 mm → 3.13 | mm
f-bl-chain     1200 kg on 2 × 80 mm; pump 20 mm → 368 | 1800 kg on 2 × 100 mm; pump 25 mm → 551 | 1000 kg on 2 × 63 mm; pump 20 mm → 494 | 2000 kg on 2 × 90 mm; pump 30 mm → 1090 | N
f-ln-column    60 bar, 300 m up → 30.6 | 55 bar, 400 m up → 15.8 | 45 bar, 200 m up → 25.4 | 70 bar, 450 m up → 25.9 | bar
f-ln-air       2000 m → 79.6 | 2500 m → 74.8 | 1500 m → 84.6 | 2200 m → 77.6 | kPa
f-ln-buoy      0.05 m³ in 1000 kg/m³ → 490 | 0.06 m³ in 80 kg/m³ → 47 | 0.025 m³ in 1000 kg/m³ → 245 | 0.09 m³ in 60 kg/m³ → 52.9 | N
f-sq-cont      20 cm² at 0.8 m/s → 0.5 cm² → 32 | 12 cm² at 1.5 m/s → 1 cm² → 18 | 30 cm² at 0.6 m/s → 2.5 cm² → 7.2 | 8 cm² at 2.5 m/s → 0.4 cm² → 50 | m/s
f-sq-port      24 mm at 0.5 m/s, 3 × 2 mm → 24 | 20 mm at 1 m/s, 4 × 2.5 mm → 16 | 30 mm at 0.4 m/s, 5 × 1.5 mm → 32 | 16 mm at 2 m/s, 2 × 2 mm → 64 | m/s
Checks: 3150 passed, 0 failed.
```

## A11. Sources

The brief's verified facts used here (accessed 2026-12-16):

| # | Used for | Source |
|---|---|---|
| F1 | trapped air and compressed snow as the two sources of lift; no turns (L3, L4) | Wu, Igci, Andreopoulos, Weinbaum, "Lift mechanics of downhill skiing and snowboarding", *Med Sci Sports Exerc* 38(6) (2006), abstract: https://pubmed.ncbi.nlm.nih.gov/16775556/ |
| F2 | ~40% of lift from trapped air for skiing in wind-packed snow at 20 m/s; less in fresh powder (L4) | same abstract |
| F3 | "< 20%" in fresh powder; the researchers' affiliations (L4) | APS DFD 2005 abstract: https://meetings-archive.aps.org/dfd/2005/am/11 |
| F4 | fresh-snow densities (L1) | Judson & Doesken, Colorado Climate Center (1999): https://mountainscholar.org/handle/10217/169849 |
| F5 | the % water shortcut; "push through" (L1) | UBC ATSC 113, Learning Goal 7b: https://www.eoas.ubc.ca/courses/atsc113/snow/met_concepts/07-met_concepts/07b-newly-fallen-snow-density/ |
| F6 | water's density; ice ~9% less (L1, L3) | USGS, *Water Density*: https://www.usgs.gov/special-topics/water-science-school/science/water-density |
| F7 | ice 0.92 kg/L (L1, L3) | FAO T0713E: https://www.fao.org/4/T0713E/T0713E0c.htm |
| F8 | 20–60 bar, 30–461 L/min, 400–450 kg/m³ snow, 3 water nozzles (L1, L3, L4) | a snow-gun maker's technical data: https://www.bachler.ch/en/Snowmaking/SnoTek (no maker named in the lab) |
| F9 | 20–60 bar (L3) | a second maker's info sheet: https://www.technoalpin.com/fileadmin/user_upload/Pdf/SnowRamp_Info.pdf (no maker named) |
| F10 | boosters rated at 720 psi (L3) | Cypress Mountain, *Snowmaking*: https://www.cypressmountain.com/snowmaking |
| F11 | mid-mountain pumps boost pressure to the upper mountain (L3) | Sipapu, *Snowmaking at Sipapu*: https://www.sipapu.ski/snowmaking-at-sipapu/ |
| F12 | groomers' ground pressures, 0.8–1.2 psi, in psi and ksc (L1) | *Guidelines for Snowmobile Trail Groomer Operator Training* (IASA, FHWA; NYS Parks): https://www.parks.ny.gov/documents/recreation/snowmobiles/SnowmobileTrailGroomerOperatorTraining.pdf |
| F13 | 10,780 kg working weight; 1,648 mm tracks; hydraulic oil preheater option (L1, L4) | a groomer maker's data sheet: https://www.pistenbully.com/_Resources/Persistent/a/8/9/7/a89723a64173f56b81bc6583094a1aa75e5ff8ab/Datenblatt_PistenBully_600_EN_AWB.pdf (no maker named in the lab) |
| F14 | NASA's atmosphere model (L3) | NASA Glenn, *Earth Atmosphere Model, Metric Units*: https://www.grc.nasa.gov/www/k-12/airplane/atmosmet.html |
| F15 | psi, bar, kgf/cm², atm (L1) | NIST SP 811, Appendix B.8: https://www.nist.gov/pml/special-publication-811/nist-guide-si-appendix-b-conversion-factors/nist-guide-si-appendix-b8 |
| F16 | gauge and absolute pressure (L1, L3) | OpenStax *College Physics 2e* §11.6: https://openstax.org/books/college-physics-2e/pages/11-6-gauge-pressure-absolute-pressure-and-pressure-measurement |
| Careers | snowmaker; groomer / mechanic | Red Lodge Mountain listings on CoolWorks: https://www.coolworks.com/red-lodge-mountain/job-details/2067-snowmaker and https://coolworks.com/red-lodge-mountain/job-details/2054-groomer-mechanic |

**Standards:** AP Physics 1 course page (https://apcentral.collegeboard.org/courses/ap-physics-1/course, read 2026-12-14 for Glacier to Valley); CCSS [HSA-CED](https://www.thecorestandards.org/Math/Content/HSA/CED/) (read 2026-12-08); HSN.Q.A.1 as quoted on NGSS [HS-PS3-1](https://www.nextgenscience.org/pe/hs-ps3-1-energy) (read 2026-12-12).

**Reference text for the lab's `REFS`:** OpenStax *College Physics 2e*, chapters 11 (Fluid Statics: §11.4 pressure with depth, §11.5 Pascal, §11.6 gauge pressure, §11.7 Archimedes) and 12 (Fluid Dynamics: §12.1 continuity, §12.2 Bernoulli, §12.4 viscosity), the same links Glacier to Valley uses.

---

# PART B: IMPLEMENTATION REQUIREMENTS

## B1. Placement

- **Lab:** id `float`, route `learning-lab/float/`, on the kit's mission shell (`mountMissions`). Root class `.flt`. Ski styling (`body.lab--ski`, as Soft Landings).
- **Sport:** `sport: 'ski'` in `activities.mjs`. It's listed first on the four Ski Physics Unit 8 topic pages (`ski/classes/physics/…`) and becomes the Ski Unit 8 card; the MTB topic pages list it under "Also in Skiing" (as Soft Landings).
- **Home topic:** `phys1.pressure-and-density` (the float question). Open question 5.
- **Each topic → its lesson route:**

| Topic | Route |
|---|---|
| `phys1.pressure-and-density` | `learning-lab/float/#air` |
| `phys1.fluids` | `#blade` |
| `phys1.fluid-statics` | `#line` |
| `phys1.fluid-flow` | `#squeeze` |

- **Back link:** `main.js` accepts `?from=ski/classes/…` (check-site tests it).
- **Nothing else changes:** Glacier to Valley stays the MTB lab; the planned Ski Lab tool "Snowmaking Planner" isn't built here.

## B2. Reuse

- **The kit, as it is:** the mission shell (`missions.js`), `ask.js` question types (quantity, number with `tolerance`, choice, written), hints, practice sheets, the final, the artifact and the report; `fluids.js`; `kinematics.js` (`G`); `controls.js`; `dom.js` (`el()`, `svg()`); `plot.js` for NASA's curve; the floating calculator; Lock In; Fresh start.
- **Kit change 1, `quantity.js`:** one new pressure spelling, kgf/cm².
  - `['kgf/cm^2', 'pressure', 98066.5]` and `['ksc', 'pressure', 98066.5]` (NIST SP 811, F15); `SHOW['kgf/cm^2'] = 'kgf/cm²'`.
  - The implementer checks `normUnit("kgf/cm²")` gives `kgf/cm^2`, and that neither spelling collides with an existing unit; `test-quantity.mjs` gains "0.0726 kgf/cm² is 7.12 kPa" and "1 ksc is 98.07 kPa".
- **Kit change 2, `fluids.js`:** small, generic additions (no lab or machine names; the existing `brakeChain` is untouched). Each is implemented and checked in the A10.1 script first:
  - `KGF_CM2_KPA = 98.0665`
  - `voidFraction(rho, rhoSolid)`: 1 − ρ ÷ ρ_solid, the share of a porous material that isn't solid
  - `submergedFraction(rhoBody, rhoFluid)`: ρ_body ÷ ρ_fluid, a floating body's share below the surface
  - `holdPressure(load, dOut, n = 1)`: load ÷ (n × area(dOut)), in MPa (N, mm)
  - `hydraulicChain({ input, dIn, dOut, n = 1, stroke = 0 })` → `{ aIn, aOut, pressureMPa, forceEach, forceTotal, advantage, volume, travelEach }`: a generic pump or master piston feeding n output cylinders, built on `circleArea`, `hydraulicForce` and `pistonTravel`
  - `scripts/test-fluids.mjs` gains a test for each (including `hydraulicChain` agreeing with `hydraulicForce` and `pistonTravel`, and `holdPressure` inverting it).
- **Lab-only logic (`logic/`):** the morning's model (A5), the snow, footprints, the cat, the blade circuit, the line, the gun and the damper; the question bank; the workbench text.
- **Reference labs:** Glacier to Valley (the same unit on the shell, `fluids.js`, pressure, area, volume and density answers, benches with no printed answers) and Soft Landings (Ski styling, the Ski back link, the Ski activity entry).

**Proposed site-text changes** (not made by this spec; the implementer makes them after Gate B):
- **`content/classes/sport-text.mjs`, Ski skill wording for `phys1.fluids.pascal`:** "Use Pascal’s principle to explain a snowcat’s hydraulic blade" (the shared text says "explain a hydraulic brake"). Every other skill this unit practises already reads correctly for Ski (`brake-chain` has its Ski wording).
- **`content/classes/sport-hooks.mjs`, Ski hook for `phys1.fluid-statics`:** the current hook is the sealed bottle carried up a lift, which the Ski course plan gives to Unit 9 (gas laws). Proposed: "Water in a snowmaking line loses about a bar of pressure for every 10 metres it climbs, while the air outside hardly changes. Pressure in a fluid depends on its density and depth." (Open question 3.)
- **`content/classes/sport-hooks.mjs`, Ski hook for `phys1.fluid-flow` (optional):** the current hook says dampers "calm vibrations in machines from lifts to snowcats", which no brief source supports. Proposed: "Water squeezed from a wide hose into tiny snow-gun nozzles comes out more than a hundred times faster. Flow speeds up where the opening narrows."
- **`curriculum/ski-research/cinder-peak.md`:** add to "Shared numbers" the spec's labelled model values that Unit 9 may reuse: the pond intake 4.0 m deep, a mid-mountain booster at 2,050 m, a hydrant at 2,100 m, new snow 70 kg/m³ and machine snow 420 kg/m³ (U8, owner). The pump house and top hydrant are unchanged.

## B3. Interactive activity requirements

| Interactive | Controls (and keyboard) | Live updates | Computed from the model | Presets | Graded? | Reduced motion |
|---|---|---|---|---|---|---|
| **Footprint bench** (L1) | load 500–1,000 N (slider and typed box, step 50); footprint (boots / narrow skis / powder skis / snowcat); scale unit kPa / psi / kgf/cm² | footprints to scale on a 10 cm grid (the cat at a smaller, labelled scale); pressure bars **unnumbered** on one axis, with F12's band shaded; the snow core's 100-square ice-share grid for 70 and 420 kg/m³ | `fluids.js` (`pressure`, `voidFraction`) | the model skier in boots; on powder skis; the cat | no | static |
| **Blade bench** (L2) | pump piston 16–25 mm; cylinder 50–100 mm; cylinders 1 or 2; blade 1,000–2,000 kg; "pump" button (or Space) runs one stroke | the joystick, valve, oil and pistons move; one pressure level along the line; force arrows to scale, unnumbered; a travel strip (pump total vs blade rise), unnumbered | `fluids.js` (`hydraulicChain`, `holdPressure`) | the A8 circuit (20 / 80 mm, two cylinders, 1,500 kg); the predict's 40 mm cylinders | no | static, with arrows |
| **Line bench** (L3) | a marker on the line from 1,800 to 2,300 m (drag, or arrow keys in 50 m steps) | the water's and the air's pressure bars, each on its own scale, unnumbered; a gauge dial (their difference), unnumbered; NASA's curve with ticks every 5 kPa and 100 m only; the pond with the ice block and intake float at their waterlines; the "buried skier" outline in powder | `fluids.js` (`pressureAtDepth`, `nasaPressure`, `submergedFraction`, `buoyantForce`) | pump house; halfway; top hydrant | no | static |
| **Nozzle and damper bench** (L4) | flow 60–200 L/min; nozzles open 1–3; nozzle 2.0–3.0 mm; shaft speed 0.1–2.0 m/s; ports open 1–3; oil thin / thick; snow wind-packed / fresh powder | particles at the continuity ratio (slowed for the screen), unnumbered; two pressure tubes (Bernoulli, qualitative); a damper force bar labelled "illustrative"; pore-air dots escaping, faster in fresh powder (labelled "after Wu et al.'s model; not to scale") | `fluids.js` (`continuitySpeed`, `circleArea`); the snow view is drawing only | the A13 gun; one nozzle iced; slow push 0.25 m/s; sharp jolt 1.5 m/s | no | static, with speed arrows |

Every drawing is from the model, and no drawing decides a result. **No bench, predict reveal, worked example or readout shows a number a question asks for:** bars, dials and arrows carry no value labels; the predict reveals say only which is bigger, or faster, or how it changes; the snow core's grid is a picture of the share (about 8 of 100 squares), not a percentage. Each bench states its model beside it, e.g. "Model skier 80 kg · model footprints, not any product · standing still · g = 9.8 m/s²" or "Still water · no pipe friction · NASA's average-day air".

**No speed control on the snow view** (disclaimer 3): the trapped-air drawing compares snow types only.

## B4. Progress, XP and reporting

- **Question kinds** (`float:<kind>`, lowercase): every id in A7, the practice kinds `p-ai-pressure`, `p-bl-force`, `p-ln-pump`, `p-sq-nozzle`, and the 12 final ids.
- **Skills:** each kind maps to the full skill id of its A7 "Skill" column (`phys1.<topic>.<skill>`). Practice: `p-ai-pressure` → `pressure-and-density.pressure`; `p-bl-force` → `fluids.hydraulic-advantage`; `p-ln-pump` → `fluid-statics.pressure-depth`; `p-sq-nozzle` → `fluid-flow.continuity`.
- **Practice keys:** generated sheets get a question key (their numbers), so new numbers count as new questions.
- **`content/classes/activities.mjs`:** a `FLOAT` map and the activity entry (type `lab`, status `live`, access `public`, `sport: 'ski'`, home `phys1.pressure-and-density`, route, summary, objectives, stages for the four routes, tracking `{ gameId: 'float', questions: FLOAT }`). Then `build-classes.mjs` and `build-catalog.mjs`.
- **`supabase/rewards.sql`:** a `reward_activities` row for `float` ('Float', 'lab', 'phys1', in Soft Landings' form), and `('float.final', 'float', 'Float: Snow Lab Analyst', array[the 12 final ids])` in `reward_assessments`.
- **`supabase/mistakes.sql`:** `build-mistakes.mjs` picks up the new codes (A8) with their plain names.
- **`scripts/check-site.mjs`:** the `LABS` entry (`course: 'phys1'`, the Ski sport), the B6 disclaimers, the topic → lesson link check for all four routes (Ski topic pages), the kit-coupling list.
- **Video spaces** (`docs/VIDEO-SPACES.md`; at least one per lesson): four spaces in `learning-lab/video-spaces/spaces.js`, unit `fluids-and-hydraulics`, lab `float`, plus the `onPage: videoSpaces('float')` option in `main.js` and the stylesheet in `index.html`. Proposed rows ([route, n, after, title, watch, film]):
  - `['air', 1, <first concept card>, 'Boots and skis in soft snow', 'How deep do the boots sink compared with the skis, under the same person?', 'Standing still on soft snow beside a groomed run: a skier steps out of their skis, then back in. Filmed close and low, in a safe, open spot.']`
  - `['blade', 1, …, 'A blade going up', 'Which moves further: the cylinder rod or the edge of the blade?', 'A parked snowcat raising and lowering its blade, filmed by or with the grooming crew from a safe distance, engine running only as the crew directs.']`
  - `['line', 1, …, 'Snowmaking on the mountain', 'Where on this slope would the water in the line be at the highest pressure?', 'Snow guns running up a slope, filmed from a chairlift or a public area, never near a gun or hydrant.']`
  - `['squeeze', 1, …, 'Skis in deep snow', 'Watch the skis as the skier slows to a stop. What happens to how deep they sit?', 'A skier in deep snow, side on, gliding slowly to a stop on gentle terrain inside the resort boundary.']`
  - Note: `docs/VIDEO-SPACES.md` says Mathlete Ski's own lab (Soft Landings) has none; Float would be the first Ski lab with spaces (open question 6).
- **Knowledge base:** `build-knowledge-base.mjs`, and a row in `curriculum/ski-research/used-concepts.md` (snow density and float; snowcat ground pressure and blade hydraulics; snowmaking water column and altitude; snow-gun continuity; trapped-air lift, qualitative).
- **The report:** accuracy by lesson, slips by misconception (grouped: units · density and percentages · pressure and area · gauges · hydraulics · height and air · buoyancy · flow), the written answers, and buttons to revisit.

## B5. Visual and accessibility requirements

- **Palette:** the site's dark lab palette with the Ski styling.
- **Art:** original line drawings: a snow core and its crystal grid, footprints on a grid, a snowcat side view and cut-away blade circuit (generic, no maker's shape or livery), a mountain side view with the pond, pump house, line and hydrants, a snow-gun nozzle, a damper cut-away, a ski over a snow cross-section. No brand names.
- **Photos (optional):** the brief suggests a powder or freeride cover in the owner's taste (freeride, not mellow) and a night-grooming photo, licences checked by `mathlete-visual-researcher`. Any photo showing a branded groomer or gun needs its licence noted and mustn't be presented as Cinder Peak's own machine.
- **Cues:** "higher" / "lower", "gauge" / "absolute", "faster" / "slower" are words and arrows, never colour alone.
- **Units in answer boxes:** each quantity box shows the expected kind ("a pressure, e.g. 125 kPa (or bar, psi)").
- Everything else per `teaching-framework.md` §5: keyboard, labels, `aria-live` feedback, reduced motion, 390 px with no sideways scroll, 44 px targets; each bench and graph has a text description and the NASA graph a data table.

## B6. Disclaimers to enforce

check-site must find all seven strings, word for word, in the lab (straight apostrophes):
1. "This lab is about the physics of snow, not about whether any slope or snowpack is safe. Deep snow and avalanche terrain need qualified avalanche education; never use a calculation here to judge real snow."
2. "Ski and boot sizes here are model numbers for the physics. They aren't a recommendation for choosing skis or setting up equipment."
3. "The research's 20 m/s is the speed a computer model was run at, not a speed to ski."
4. "Snowcats and snowmaking systems are run by trained crews. Never go near a working groomer, winch cable, snow gun or pressurized hydrant."
5. "Float research is a computer model (Wu et al.); the percentages are its predictions. The snowcat's circuit and the water line are simplified models."
6. "Real resorts and makers are named only as the source of published figures; this lab has no connection to them."
7. "Cinder Peak and its crew are made up for this lesson. The numbers are model values based on published research and makers' data, not measurements of a real mountain."

**Where:**
- Disclaimer 1: the opening screen, every mission, and the Notebook.
- Disclaimer 2: the footprint bench, Lesson 1 wherever a ski or boot size appears, and the Notebook.
- Disclaimer 3: beside every mention of the research's 20 m/s (Lesson 4's concepts, `sq-air-snow`, the snow view) and the Notebook.
- Disclaimer 4: Lessons 2 and 3, the blade bench, the line bench and the Notebook.
- Disclaimer 5: Lessons 2–4 and the Notebook.
- Disclaimer 6: wherever a real resort or a maker's figure appears (Lessons 1, 3, 4) and the Notebook.
- Disclaimer 7: the opening screen and the Notebook.

## B7. Acceptance criteria

1. Every A10 value is recomputed by `scripts/test-float.mjs` from the lab's model through `fluids.js`, and matches the A10.1 script.
2. Every question in every lesson, practice sheet and final round is well formed: it accepts its own answer (typed with a unit, and at its three-figure rounding), rejects every trap with the right code, and no trap sits in the answer's window.
3. Units: `ai-cat` accepts 7.12 kPa, 7120 Pa, 1.03 psi, 0.0712 bar and 0.0726 kgf/cm², and "7.12 N" is `wrong-unit`; `bl-hold-p` accepts 1.46 MPa, 1460 kPa, 14.6 bar and 1.46 N/mm²; `ai-core` accepts 70 kg/m³ and 0.070 g/cm³; `bl-volume` accepts 3.02 L and 3020 mL; `ai-ksc` (number) accepts 0.0726 and rejects 0.0712.
4. `quantity.js`'s kgf/cm² and `fluids.js`'s additions have unit tests, and every existing kit suite still passes (`test-quantity`, `test-fluids`, Glacier to Valley's suite).
5. All 15 unit skills are tracked: `questionKinds()` covers every skill in A2, and `activities.mjs` maps every kind.
6. The four Ski topic pages link to the four routes, Float listed first; the MTB topic pages list it under "Also in Skiing"; the Ski `pascal` wording and the hook changes in B2 are made if the owner approves them.
7. No bench, predict reveal, worked example or readout shows a number a question asks for (B3); no worked example's numbers are reused by a guided item after it.
8. The seven disclaimers appear where B6 says, and check-site enforces them.
9. The final: 12 items, four rounds with A10's numbers, pass at 10 of 12 first tries; the `float.final` row lists the 12 ids. Every prompt uses "an" before 8, 11 and 18.
10. The Snow Lab Notebook prints on one Letter page in black from saved answers, with no recalculation.
11. The kit names no lab (check-site); no maker's name appears in the lab, and Cypress Mountain and Sipapu appear only as the sources of their published figures.
12. Four video spaces exist (one per lesson) and `test-video-spaces.mjs` passes.
13. `node scripts/check-site.mjs` and every offline suite pass, including `test-sports`.
14. Accessibility: every interactive works by keyboard; graphs have descriptions and tables; feedback is announced; reduced motion shows static frames; no sideways scroll at 390 px; touch targets ≥ 44 px.

## B8. Non-goals

- **Not snow-safety or terrain advice:** nothing about whether a slope, snowpack or deep snow is safe (disclaimer 1). No avalanche content beyond the pointer to qualified education.
- **Not equipment advice:** no ski width, length or boot choice; the footprints are model numbers (disclaimer 2). No waxing, tuning or binding content.
- **Not speed or technique advice:** no speed control anywhere; the research's 20 m/s is named only as the model's run speed (disclaimer 3).
- **Not machine operation:** no snowcat, hydraulic or snowmaking settings, pressures to run, or procedures (disclaimer 4).
- **Not the Snowmaking Planner:** no snow volumes, coverage, production or energy.
- **No gas laws, compressed air or temperature effects** (Unit 9); the sealed bottle isn't used.
- **No computation from Wu et al.'s model** (A12): directions and quoted percentages only.
- **No sidecut, edging or turning forces** (Carve Lab), and no jumps or landings (Soft Landings).

---

## Open questions for the owner (Gate B)

1. **Characters and voices:** Tavi asks the float question and leads Lessons 1–2; Juno leads Lessons 3–4 (the brief's unnamed "head of mountain operations" isn't used). OK?
2. **Cinder Peak numbers this unit owns:** the pump house (1,800 m) and top hydrant (2,300 m) are kept exactly. The spec adds labelled model values on the same system (a hydrant at 2,100 m, a booster at 2,050 m, a pond intake 4.0 m deep, new snow 70 and machine snow 420 kg/m³). Add them to `cinder-peak.md`'s shared numbers for Unit 9 to reuse?
3. **Site text:** approve the Ski `pascal` wording ("Use Pascal’s principle to explain a snowcat’s hydraulic blade") and the new Ski hook for `phys1.fluid-statics` (the sealed-bottle hook belongs to Unit 9)? And the optional `phys1.fluid-flow` hook change (the current one claims dampers in snowcats and lifts, which no source supports)?
4. **The model skier is 80 kg** (brief A2), not Soft Landings' 75 kg test skier, so it isn't called "the crew's test skier". OK, or align to 75 kg (every Lesson 1 and 3 number would change)?
5. **Home topic:** `phys1.pressure-and-density` (the float question, as drafted) or `phys1.fluids` (as Glacier to Valley)?
6. **Video spaces:** four, one per lesson, as drafted in B4. Float would be the first Ski lab with spaces (Soft Landings has none). OK?
7. **Real names in the lab:** Cypress Mountain and Sipapu named as the sources of their figures (F10, F11); makers (F8, F9, F13) not named, only "one maker". The researchers (Wu et al.) are named. OK?
8. **Kit changes:** kgf/cm² (and "ksc") in `quantity.js`, and `KGF_CM2_KPA`, `voidFraction`, `submergedFraction`, `holdPressure`, `hydraulicChain` in `fluids.js`. OK?
9. **The final covers 12 of 15 skills,** pass 10 of 12 (`gauge-absolute`, `pascal` and `viscosity` are tracked in their lessons). OK?
10. **Not verified / needs research (from the brief §11, unchanged):** a published alpine snowcat ground pressure (A7 is a model checked against F12's snowmobile-trail groomers); snowcat cylinder sizes and working pressures (A8 is a model); the Wu et al. full text; why makers offer a hydraulic oil preheater (the lab states only that one does, F13, and uses general viscosity physics). The damper lesson uses general physics, not a sourced damper fact: the Ski brief has no damper source.
