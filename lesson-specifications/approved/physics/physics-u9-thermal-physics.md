---
slug: physics-u9-thermal-physics
sport: mtb
stage: spec
status: approved
approved_by: owner
approved_on: 2026-12-14
approval_note: 'Gate B in chat: "approve Hot Rotor spec with all defaults". Approved as written; the six open questions keep their drafted defaults (the name Hot Rotor, Heat Sheet and Heat Mechanic; the new model values; the 268 °C plateau with DOT 4 as context only; the quantity.js specific-heat and heat-capacity kinds and lesson-kit/thermal.js; a 15-item final passing at 12, covering 13 skills; the Unit 9 card and the Glacier to Valley link).'
previous: curriculum/mtb-research/physics-u9-thermal-physics.md
addendum_1: 'Review fixes approved in chat 2026-12-14: "approve all fixes, B1 option (a)" (reports/physics-u9-thermal-physics-review.md). The changed text is marked *(Addendum 1)* and listed at the end.'
---

# Lesson specification: Hot Rotor

**Mathlete MTB · Physics · Unit 9: Thermal Physics**

> Built from the approved research brief (`previous` above). Gate A was given on 2026-12-14: "approve brake heat, sequel to Glacier to Valley". The brief's Concept 1, brake heat on a long descent, was approved as a sequel to Unit 8: same team, same race.
>
> **Rules:**
> - Follow `curriculum/mathlete-philosophy.md`, `curriculum/teaching-framework.md`, the physics rules in `product-specs/physicsCourseBlueprint.md` §3, and the MTB limits in `curriculum/mtb-research/README.md`: no riding, setup, trail-building or training advice.
> - Every answer is computed and checked (§A10).
> - Real-world claims come only from the brief's verified facts, cited by ID (F1–F20).
>
> **Part A is the educational content and Part B is the software requirements.** Educators review Part A; the implementer builds both.
>
> **Authoring decisions** (the owner can overrule any at Gate B):
> - **It's a sequel.** Glacier to Valley followed every *fluid* on Inès's bike from the glacier to the valley, and said outright that it left out the summit's cold and brake heat. Hot Rotor follows the *energy*: *the descent's 2.58 MJ has to go somewhere, so where does it go, how hot does it make the brakes, and what keeps them working?* The student is again Ardoise Racing's mechanic, and fills in the team's **Heat Sheet**.
> - **The race is named as context only** (the Megavalanche, F17). The team, the rider and the bike are fictional.
> - **The real anchor is one published study** (F1–F4): researchers measured a bicycle disc brake's temperature on a 1.6 km descent and stopped their bench tests at about 550 K "to prevent boiling of the brake fluid". That 550 K is the limit students work against. FMVSS 116's DOT minimums (F9) are context only, and the lab says plainly that many MTB brakes use other fluids.
> - **The lessons follow the course map's order:** Temperature and Heat → Specific Heat → Heat Transfer → Gas Laws and the First Law → Efficiency and Entropy. Five lessons, one per topic.
> - **The unit has 15 skills.** All 15 appear in A2.
> - **Temperatures are plain numbers with their scale named in the prompt** (°C, K or °F), because temperature scales have offsets and can't be converted by a factor. Energies, powers, pressures, speeds, specific heats and J/K quantities are typed with a unit.
> - **Number answers are accepted within ±1%** (at least ±0.01), and the lesson asks for three significant figures. Every key's three-figure rounding lands in its window (A10).
> - **Numbers this spec adds** (all labelled model values): the aluminium centre's 0.046 kg (F7's 146 g less the model ring's 100 g), a cooling coefficient that rises with speed, an emissivity of 0.50, the braking band's size, the conduction path to the centre, a 7.0 L tire, and every final-round number.
> - **The final has 15 items, three per lesson. Pass: 12 of 15** on the first try (80%). It covers 13 of the 15 skills.
> - **Carried over from the Unit 8 review:** the guided items use different numbers from the worked examples; no final round repeats a worked example; no bench prints a number a question asks for; no hint prints its own answer; no lesson route is a shell route.

---

# PART A: EDUCATIONAL CONTENT

## A1. Metadata

| Field | Value |
|---|---|
| Sport | Mathlete MTB (`mtb`) |
| Course | Physics (`phys1`) |
| Unit | 9: Thermal Physics |
| Lessons | 1. The Readout (`phys1.temperature-and-heat`) · 2. One Hard Stop (`phys1.specific-heat`) · 3. Cool Down (`phys1.heat-transfer`) · 4. Cold Start (`phys1.thermodynamics`) · 5. One Way Down (`phys1.entropy`) |
| Module name | **Hot Rotor.** Lab id `hot-rotor`. Checked 2026-12-14: no lab, lesson or file in `content/`, `learning-lab/`, `scripts/`, `docs/`, `js/` or `curriculum/lesson-library/` uses "hot-rotor", "Heat Sheet" or "Heat Mechanic". "A hot rotor" appears only in Unit 9's topic hook in `content/classes/physics.mjs`. |
| Student role | Team mechanic for **Ardoise Racing** (fictional), as in Glacier to Valley. **Sacha Vidal** (fictional; they/them), the team manager, asks the questions. **Inès** (fictional; she/her) is the team's rider. |
| The data | A peer-reviewed study of bicycle disc-brake temperatures (F1–F4); OpenStax's specific heats, conductivities and thermal laws (F5, F6, F8, F10–F16); one maker's two-part rotor (F7); FMVSS 116's brake-fluid minimums (F9); the race's altitudes and NASA's temperatures, reused from Unit 8 (F17) |
| Artifact | **Heat Sheet:** a one-page team sheet from the student's saved answers (A9) |
| Estimated time | About 35 minutes per lesson, 20 minutes for the final and 10 for the Heat Sheet: about 3½ hours |
| Levels | Foundation · Application · Challenge (stored as beginner, intermediate, advanced) |

## A2. Standards and learning objectives

**What was confirmed, and where** (all read 2026-12-14):
- **AP Physics 2** course page (https://apcentral.collegeboard.org/courses/ap-physics-2/course) lists "Unit 9: Thermodynamics", 15%–18% of the multiple-choice section. The page gives no topic numbers, so it's cited by unit.
- **NGSS HS-PS3-4** (https://www.nextgenscience.org/pe/hs-ps3-4-energy): "Plan and conduct an investigation to provide evidence that the transfer of thermal energy…" when two components at different temperatures are combined in a closed system results in "a more uniform energy distribution among the components in the system" (the second law). Its clarification names mathematical thinking about energy changes.
- **NGSS HS-PS3-1** (https://www.nextgenscience.org/pe/hs-ps3-1-energy): "Create a computational model to calculate the change in the energy of one component in a system when the change in energy of the other component(s) and energy flows in and out of the system are known."
- **Common Core HSN.Q.A.1**, quoted on the HS-PS3-1 page as read for Unit 7 (2026-12-12); marked "quoted via NGSS".

| Lesson | Skill id | Objective (student-facing) | Standard |
|---|---|---|---|
| 1 | `phys1.temperature-and-heat.temperature-heat` | I can tell temperature, heat and thermal energy apart. | AP Physics 2 Unit 9 |
| 1 | `phys1.temperature-and-heat.temperature-scales` | I can convert a temperature, or a change in temperature, between °C, K and °F. | AP Physics 2 Unit 9; HSN.Q.A.1 (quoted via NGSS) |
| 1 | `phys1.temperature-and-heat.thermal-equilibrium` | I can explain thermal equilibrium and find the temperature two parts settle at. | [HS-PS3-4](https://www.nextgenscience.org/pe/hs-ps3-4-energy); AP Physics 2 Unit 9 |
| 2 | `phys1.specific-heat.specific-heat` | I can use Q = mcΔT to find an energy, a temperature change or a specific heat. | AP Physics 2 Unit 9; [HS-PS3-1](https://www.nextgenscience.org/pe/hs-ps3-1-energy) |
| 2 | `phys1.specific-heat.braking-heat` | I can estimate how much a brake rotor heats up from the energy braking removes, and say what I assumed. | HS-PS3-1; AP Physics 2 Unit 9 |
| 2 | `phys1.specific-heat.heat-capacity` | I can compare how different materials and masses heat up from the same energy. | AP Physics 2 Unit 9 |
| 3 | `phys1.heat-transfer.transfer-modes` | I can tell conduction, convection and radiation apart, and find a radiated power. | AP Physics 2 Unit 9 |
| 3 | `phys1.heat-transfer.cooling-factors` | I can explain and calculate how area, temperature difference, material and airflow change a cooling rate. | AP Physics 2 Unit 9; HSN.Q.A.1 (quoted via NGSS) |
| 3 | `phys1.heat-transfer.cooling-design` | I can judge a cooling design by the temperature it settles at. | AP Physics 2 Unit 9; HS-PS3-1 |
| 4 | `phys1.thermodynamics.gas-law` | I can use PV = nRT with absolute pressure and kelvin for a tire's air. | AP Physics 2 Unit 9 |
| 4 | `phys1.thermodynamics.pressure-temperature` | I can predict how a sealed tire's pressure changes with temperature. | AP Physics 2 Unit 9 |
| 4 | `phys1.thermodynamics.first-law` | I can apply ΔE_int = Q − W, with its sign convention. | AP Physics 2 Unit 9; HS-PS3-1 |
| 5 | `phys1.entropy.second-law` | I can explain why heat flows from hot to cold, and never back on its own. | HS-PS3-4; AP Physics 2 Unit 9 |
| 5 | `phys1.entropy.efficiency-limit` | I can use efficiency to find input, output and heat, and explain why no engine, motor or body reaches 100%. | AP Physics 2 Unit 9 |
| 5 | `phys1.entropy.entropy` | I can calculate an entropy change, ΔS = Q ÷ T, and describe entropy as energy spreading out. | HS-PS3-4; AP Physics 2 Unit 9 |

All 15 skills of the unit appear.

## A3. Prerequisite knowledge

| Needed | Taught in | How Hot Rotor helps a student who lacks it |
|---|---|---|
| Kinetic and potential energy, KE = ½mv², PE = mgh | Physics Unit 4 (Speed Without Pedals) | Lesson 2 starts from Inès's KE before any heat appears; Lesson 5 from the descent's PE. |
| Power as energy per second, P = E ÷ t | Physics Units 4, 7 | Lesson 2 writes "joules every second" beside every watt. |
| Air drag, ½ρC_dAv² | Physics Unit 3 | Lesson 2 gives the formula, and the drag power ½ρC_dAv³ is one step further, worked once. |
| Gauge and absolute pressure; the air at the start and in the valley | Physics Unit 8 (Glacier to Valley) | Lesson 4 recaps the Unit 8 numbers (93.28 and 67.31 kPa) and the gauge rule on its first screen. |
| Area of a ring, π(R² − r²) | Geometry Unit 7 (Wheel Bench) | Lesson 3 gives the band's area; one guided step shows where it comes from. |
| Weighted averages | Algebra 1 Unit 9 (The Split Report) | Lesson 1 explains equilibrium as "a weighted average, weighted by joules per degree". |
| Powers on a calculator (T⁴) | Algebra 1 (Project Evolve) | Lesson 3 works T⁴ one step at a time, in kelvin. |

## A4. Real-world sport context

**The scenario.** The morning after Glacier to Valley, Sacha Vidal (fictional) brings the student, Ardoise Racing's mechanic, a second blank team sheet: *"Inès drops about 2,600 m from the glacier to the valley. All the energy that drop gives her has to go somewhere, and a lot of it goes into two small steel rings on her brakes. Fill in the Heat Sheet: how hot they get, what cools them, what the cold does to her tires, and why none of that energy ever comes back."*

**What's real (from the brief):**
- **The study** (F1–F4): researchers measured a bicycle disc brake on a dynamometer and on a real bike. In the field trial, "the 1.6 km course had 80.8 m of elevation decrease from start to finish (5% grade)"; the rider coasted and used the front brake; bicycle and rider were 90.7 kg; the rotor's temperature was measured with a sliding thermocouple (F1). The dynamometer delivered "approximately 350 W" per test, up to 400 W (F2). "All pads showed a peak friction coefficient between 406 K and 410 K"; the friction fits cover 300–550 K (F2). "Tests were halted at approximately 550 K in order to prevent boiling of the brake fluid." (F3). Their energy balance counted potential, kinetic, rotational, rolling, air-drag and braking terms, with C_dA = 0.357 m² (F4). Their thermal model says "the majority of heat dissipation is from the brake disk surfaces, followed next by the disc spokes…, and then followed by the brake pads and caliper", and matched the field data "within 4.9 K on average" (F4). The researchers are named as the source of the data, never as an affiliation.
- **The physics** (OpenStax *College Physics 2e*, cited, not copied): Q = mcΔT, with c in J/(kg·°C): aluminum 900, iron and steel 452, copper 387, water 4186 (F5). T_°F = (9/5)T_°C + 32 and T_K = T_°C + 273.15; "thermal equilibrium is established when two bodies are in contact with each other and can freely exchange energy" (F6). PV = nRT with R = 8.31 J/(mol·K), and the textbook's own tire example, 7.00×10⁵ Pa at 18.0 °C becoming 7.41×10⁵ Pa at 35.0 °C with no leaks or volume change (F8). Conduction Q/t = kA(T₂ − T₁)/d, with k for aluminum 220, iron and steel 80, stainless steel 14 (F10). Convection "is driven by large-scale flow of matter"; radiation Q/t = σeAT⁴, σ = 5.67×10⁻⁸ (F11). Efficiency = W_out ÷ E_in, with representative values for cycling and climbing 20%, gasoline engines 30%, diesel 35%, electric motors 98% (F12). The first law ΔE_int = Q − W, where Q is positive for heat into the system and W is positive for work done by the system (F14). Heat "occurs spontaneously from higher- to lower-temperature bodies but never spontaneously in the reverse direction" (F15). Entropy "is a measure of how much energy is not available to do work"; ΔS = Q/T (F16).
- **The rotor:** one maker's two-part MTB rotor has an "aluminium centre and stainless steel braking surface"; the maker says the "aluminium centre acts as heat sink keeping disc temperatures lower"; it's 1.8 mm thick, and the 180 mm size weighs 146 g in all (F7). No maker is named in the lab.
- **Brake fluid, as context:** FMVSS 116, a US motor-vehicle standard, sets minimum boiling points: DOT 3 205 °C, DOT 4 230 °C, DOT 5 260 °C, and when wet DOT 3 140 °C, DOT 4 155 °C, DOT 5 180 °C (F9). Many MTB brakes use mineral oil, for which it sets no boiling-point minimum, and the lab says so. *(Addendum 1)*
- **The race and the air:** the Megavalanche's start at 3,330 m on the Sarenne glacier and its finish at Allemond, 700 m; NASA's model temperature T = 15.04 − 0.00649h (F17), as in Unit 8.

**Modeling assumptions (from the brief, with the spec's values):**
- **A1:** in one hard stop, all the front brake's energy goes into the steel ring at first. That makes every one-stop temperature an **upper estimate**, and the lesson says so.
- **A2:** the steel braking ring is 0.100 kg (model; less than F7's 146 g for the whole rotor). Its c is steel's 452 (F5): the textbook lists steel, not stainless, and the lesson says so. The aluminium centre is the rest of F7's 146 g, 0.046 kg (spec model value).
- **A3:** the front brake does 60% of the braking and the rear 40% (model value, never advice).
- **A4:** on a steady steep section, brake power = the rate of PE loss − air-drag power. Rolling losses are left out, which makes the brake power an upper estimate (spec simplification of F4's balance).
- **A5:** cooling by moving air = h × (T_ring − T_air), with a model cooling coefficient h that rises with speed: 0.8 W/°C standing, 2.4 at 5 m/s, 4.0 at 10 m/s, 5.6 at 15 m/s. Radiation uses σeAT⁴ with a model emissivity of 0.50. Both are labelled model values.
- **A6:** the tire is sealed and its volume fixed (7.0 L, model value); its air follows PV = nRT with absolute pressure and kelvin.
- **A7:** the rider's efficiency is 20% (F12's representative value).
- **A8:** NASA's average-day temperatures at the start (−6.57 °C) and in the valley (10.5 °C), as in Unit 8.
- **Also:** rider and bike 100 kg and g = 9.8 m/s² (Unit 8's values); air density 1.15 kg/m³ (Unit 8); the tire set to 180 kPa gauge (Unit 8's 1.80 bar) in a 20 °C team tent in the valley.

**Careers** (brief §8, O*NET):
- **Mechanical engineers:** "Perform engineering duties in planning and designing tools, engines, machines, and other mechanically functioning equipment"; task: "Design test control apparatus or equipment or develop procedures for testing products." (F18)
- **Materials engineers:** "Evaluate materials and develop machinery and processes to manufacture materials for use in products…"; task: "…recommendations for material selection, based on design objectives such as strength, weight, heat resistance…" (F19)
- **Bicycle repairers:** "Repair and service bicycles"; "Install and adjust brakes and brake pads" (F20).
- Named once, on the completion screen and on the Heat Sheet.

**Fictional elements:** Ardoise Racing, Sacha Vidal, Inès, the team bike, the Heat Sheet, the mechanic role, the steep section, the ring and centre masses, the brake split, the cooling coefficients, the emissivity, the conduction path, the tire's volume and every final-round number. The label students see: "The team and its people are fictional. Rotor masses, brake splits and cooling numbers are model values for physics, not measurements of any product." (brief §7)

**Disclaimers** (the brief's §10, word for word where it gives words; B6):
1. "This lab works out where braking energy goes and how hot parts get. It isn't advice on how to brake or ride, and it never asks you to touch a brake after use."
2. "Never open, bleed or adjust a real brake from this lab; brake service belongs to a trained mechanic following the maker's instructions."
3. "Rotor masses, brake splits, cooling rates and tire pressures here are model numbers for physics. They aren't measurements of any product or recommended settings."
4. "The brake temperatures come from one published study on one bike and course. Real brakes, pads and fluids differ."
5. "The Megavalanche is a real race, named only to set the scene; the team and rider are fictional, and the lab has no connection to the race."
6. "The rider's efficiency here is a textbook's representative value, used for physics. It isn't training or health advice."

## A5. The central model

**The bike and rider:** 100 kg; g = 9.8 m/s².

**The front rotor** (A2, F7): a 0.100 kg steel ring (c = 452) holding **45.2 J per °C**, on a 0.046 kg aluminium centre (c = 900) holding **41.4 J per °C**. The braking band runs from 70 to 90 mm radius, both faces: **0.0201 m²**. The ring reaches the centre through six arms with 60 mm² of cross-section in all, 15 mm long (model).

**The temperatures:** the valley air 10.5 °C and the start −6.57 °C (F17, A8); the team tent 20 °C; the study's halt at 550 K = **276.85 °C** (F3); the pads' peak friction near 408 K = 134.85 °C (F2).

**The steep section** (A4): a 20% grade (1 m down per 5 m along) at a steady 10 m/s for 20 s.

**The formulas:**

| Quantity | Formula |
|---|---|
| Scales (F6) | T_K = T_°C + 273.15; T_°F = 1.8 T_°C + 32; a change of 1 °C = 1 K = 1.8 °F |
| Equilibrium of two parts | T = (C₁T₁ + C₂T₂) ÷ (C₁ + C₂), where C = mc in J/°C (energy lost = energy gained) |
| Heat (F5) | Q = mcΔT; heat capacity C = mc |
| One stop (A1, A3) | Q_front = 0.6 × ½Mv²; ΔT = Q_front ÷ (m_ring c) |
| Steep section (A4) | P_PE = Mg × (height lost per second); P_drag = ½ρC_dAv³; P_brake = P_PE − P_drag |
| Conduction (F10) | Q/t = kAΔT ÷ d (A in m², d in m) |
| Convection (A5, model) | P = h(T − T_air) |
| Radiation (F11) | P = σeAT⁴ (T in kelvin) |
| Steady temperature (A5) | heat in = heat out: T = T_air + P_in ÷ h |
| Cooling rate | (°C per second) = P_out ÷ C |
| Ideal gas (F8, A6) | PV = nRT, P absolute in Pa, T in K; at fixed V and n, P₂ = P₁ × T₂ ÷ T₁ |
| First law (F14) | ΔE_int = Q − W (Q > 0 into the system; W > 0 done by the system) |
| Efficiency (F12) | Eff = W_out ÷ E_in; heat = E_in − W_out |
| Entropy (F16) | ΔS = Q ÷ T (T in kelvin; Q negative for heat leaving) |

**The Heat Sheet's numbers** (A10 recomputes each):

| Check | Result |
|---|---|
| The limit | 550 K = **276.85 °C** (530 °F); the pads' peak ≈ 408 K = 134.85 °C; DOT 4's dry minimum 230 °C = 503 K = 446 °F (context) |
| One hard stop from 15 m/s | KE **11,250 J**; front **6,750 J**; ring ΔT **149 °C** (an upper estimate); from 10.5 °C to **160 °C**; rear ring **99.6 °C** |
| Same 6,750 J into 0.100 kg of… | aluminium **75.0 °C**; water **16.1 °C** |
| Heat capacities | ring **45.2 J/°C**, centre **41.4 J/°C**: the centre is under half the mass but holds nearly as much per degree |
| To reach the halt from 10.5 °C | **12.0 kJ** in the ring: one stop from **20.0 m/s** |
| The steep section | drop 1.96 m/s; PE **1,922 W**; drag **205 W**; brakes **1,717 W** (1.72 kW); the front ring **1,030 W**; 20 s with no cooling: **+456 °C** |
| Conduction to the centre (ΔT 100 °C) | aluminium arms **88.0 W**; stainless arms **5.60 W**; ratio **15.7** |
| Radiation at 550 K | **52.2 W** (e 0.50, 0.0201 m²): small beside 1,030 W |
| Convection at 200 °C | **758 W** at 10 m/s; **455 W** at 5 m/s; cooling at 250 °C: **21.2 °C per second** |
| Steady temperature on the section | 10.5 + 1,030 ÷ 4.0 = **268 °C**, just under the 550 K halt; with h = 5.0: **217 °C** |
| The tire | 180 kPa gauge + 93.28 = **273.3 kPa** absolute at 20 °C; **0.785 mol** in 7.0 L; at the −6.57 °C start **248.5 kPa** absolute, reading **181 kPa** gauge (Unit 8 said 206.0 kPa, ignoring the cold); warmed to 35 °C in the valley: **194 kPa** gauge |
| First law | ring **+6,750 J**; cooling for a second **−958 J**; an air spring squeezed with 40.0 J of work while 10.0 J of heat leaves: **+30.0 J** |
| The descent's energy | 100 × 9.8 × 2,630 = **2.58 MJ**; pedalling that up at 20%: **12.9 MJ** of food energy, **10.3 MJ** of it heat |
| Efficiency | 250 W at the cranks: **1,250 W** in, **1,000 W** heat; a 98% motor giving 250 W: **5.10 W** heat |
| Entropy (1,000 J from the ring at 250 °C to air at 10.5 °C) | ring **−1.91 J/K**, air **+3.53 J/K**, total **+1.61 J/K** |

**What's physically meaningful:** kelvin temperatures are always positive; heat flows from the hotter part; every steady temperature is above the air's; a cooling coefficient, area or conductivity that rises lowers the steady temperature; the ring's mass changes how fast it heats, not where it settles. The total entropy change of a real cooling is positive.

**What the model leaves out** (said beside the benches): the heat that reaches the pads, caliper and fluid (F4 says most leaves from the disc), rolling losses, radiation absorbed from the surroundings, how h really depends on the rotor's shape, heat flowing between the ring and the centre during a stop, the tire's own warming from the road, and weather. **The ring's temperature is not the fluid's:** heat reaches the fluid through the pads, pistons and caliper, and the model doesn't follow it.

## A6. Lessons: progressive teaching sequence

Every lesson ends with a written reflection, saved for the tutor and printed on the Heat Sheet.

### Lesson 1: The Readout (`phys1.temperature-and-heat`)

1. **Hook:** "Sacha holds up a printout. 'A research team stuck a sensor on a bike's brake rotor and rode it down a hill. Their numbers are in kelvin. They stopped their tests at about 550 K so the brake fluid wouldn't boil. Is that hot? How hot is that in °C? In °F, for the team's US sponsor?'"
2. **Objectives:** `temperature-heat`, `temperature-scales`, `thermal-equilibrium`.
3. **Concepts and explanations:**
   - **Temperature, thermal energy and heat.**
     - *Simple:* temperature says how hot something is. Thermal energy is the energy of its jiggling atoms, so more stuff at the same temperature holds more of it. Heat is energy *moving* because of a temperature difference.
     - *Advanced:* a small rotor at 200 °C has a high temperature but little thermal energy; a lake at 20 °C has a low temperature and an enormous amount. Heat flows between them by temperature, not by amount.
     - *Common errors:* `heat-is-temperature`, `more-stuff-hotter`.
   - **Scales** (F6).
     - *Simple:* K = °C + 273.15; °F = 1.8 × °C + 32.
     - *Advanced:* a *change* of 1 °C is a change of 1 K and of 1.8 °F: the offsets cancel. 0 K is the coldest there is, so kelvin never goes negative.
     - *Common errors:* `added-273`, `subtracted-273`, `forgot-32`, `inverted-scale`, `added-32-to-change`, `sign-slip`.
   - **Thermal equilibrium** (F6).
     - *Simple:* parts that can swap energy end at one temperature, and then no more net heat flows.
     - *Advanced:* the energy one part loses, the other gains. Each part holds C joules per degree, so the shared temperature is a weighted average, weighted by C.
     - *Common errors:* `simple-average`, `same-value`.
4. **Predict first:** "Park the bike after the descent, with the rotor hot. A long time later, the rotor is… hotter than the air / at the air's temperature / colder than the air." Revealed on the equilibrium bench.
5. **Worked examples: different numbers.**
   - **Kelvin to °C:** 350 K − 273.15 = **76.85 °C** (≈ 76.9 °C).
   - **°C to °F:** 25 °C × 1.8 + 32 = **77 °F**. *(Addendum 1)*
   - **Equilibrium:** two equal parts, 50 J/°C each, at 100 °C and 20 °C → **60 °C**. Then unequal: 30 J/°C at 100 °C and 10 J/°C at 20 °C → (3,000 + 200) ÷ 40 = **80 °C**, nearer the part that holds more per degree.
6. **Interactive activity: the readout bench.**
   - A rotor drawn above three thermometer scales side by side (K, °C, °F), lined up so one horizontal line crosses all three. Drag the line (or arrow keys) from 250 to 600 K. The scales have ticks every 50 K, 50 °C and 100 °F, with no numbered readout of the line.
   - Landmarks on the scale (named, not numbered): "the pads grip best (about 408 K, the study)", "the study stopped here (about 550 K)", "water boils", "the start's air".
   - **Equilibrium:** a hot ring and a cool centre (or the air) joined by a heat arrow; press "let them swap" to watch both bars move until they match. The ring's and the centre's "joules per degree" are shown as bar widths only.
   - **Discovery:** the °F scale stretches 1.8 times as far; the bigger part moves less.
7. **Guided practice:** `rd-heat-def`, `rd-energy-vs-temp`, `rd-k-c`, `rd-peak`, `rd-c-k`, `rd-c-f`, `rd-start-k`, `rd-start-f`, `rd-diff-k`, `rd-diff-f`, `rd-equil`, `rd-equil-num`, `rd-write` (A7).
8. **Knowledge check:** `kc-rd-1`, `kc-rd-2`, `kc-rd-3`, `kc-rd-4`.
9. **Independent practice:** **"Scale table"** (`p-rd-convert`): 0–300 °C → K, 300–600 K → °C, and 0–300 °C → °F, in steps of 20. 48 items.
10. **Completion:** badge **Scale Reader**.

### Lesson 2: One Hard Stop (`phys1.specific-heat`)

1. **Hook:** "Sacha weighs the rotor in one hand. 'About as heavy as an apple. Inès stops hard from 15 metres per second, and all that speed has to go somewhere. How hot does this get?'"
2. **Objectives:** `specific-heat`, `braking-heat`, `heat-capacity`.
3. **Concepts and explanations:**
   - **Q = mcΔT** (F5).
     - *Simple:* the energy to warm something = its mass × its specific heat × the temperature rise. c is how many joules one kilogram needs per degree.
     - *Advanced:* steel's c (452) is about half aluminium's (900), and water's (4186) is more than nine times steel's. The same energy warms a steel ring about twice as much as the same mass of aluminium.
     - *Common errors:* `grams-for-kg`, `wrong-material`, `forgot-dt`, `forgot-mass`, `forgot-start`.
   - **Heat capacity.**
     - *Simple:* C = mc, the joules a whole part needs per degree.
     - *Advanced:* the rotor's aluminium centre is under half the ring's mass but holds nearly as much per degree, because aluminium's c is twice steel's. That's one reason the maker calls it a heat sink (F7).
     - *Common errors:* `forgot-mass`, `inverse-flipped`.
   - **Braking heat** (A1, A3, A4).
     - *Simple:* a stop turns kinetic energy into heat at the brakes. With 60% at the front, the front ring gets 0.6 × ½Mv².
     - *Advanced:* on a long steady section, speed doesn't change, so the brakes take the potential energy lost each second, less what drag takes: P_brake = P_PE − P_drag. The study balanced the same terms (F4).
     - *The assumption, said aloud:* putting all the energy in the ring at first ignores what flows to the centre, pads and air during the stop (A1). Every one-stop answer is an **upper estimate**.
     - *Common errors:* `forgot-half`, `forgot-square`, `whole-energy`, `swapped-brakes`, `forgot-drag`, `forgot-time`.
4. **Predict first:** "The same stop, with the same energy, into a ring of aluminium instead of steel (same mass). The temperature rise is… bigger / smaller / the same." Revealed on the stop bench.
5. **Worked examples: different numbers.**
   - **One stop from 13 m/s:** KE = ½ × 100 × 13² = 8,450 J; front 60% = 5,070 J; ΔT = 5,070 ÷ (0.100 × 452) = **112.2 °C**. *(Addendum 1)*
   - **Find c:** a 0.050 kg sample takes 1,350 J to warm 30 °C: c = 1,350 ÷ (0.050 × 30) = **900 J/(kg·°C)**: aluminium (F5).
   - **Drag power:** ½ × 1.15 × 0.357 × 8³ = **105 W** at 8 m/s (in the explanation, not asked).
6. **Interactive activity: the stop bench.**
   - Controls: speed before the stop (5–20 m/s), the ring's material (steel / aluminium / copper, same mass), the ring's mass (0.060–0.150 kg) and the front share (50–70%, "model value"). "Stop" (button or Space).
   - An energy bar (KE → front ring / rear ring) and a thermometer on the ring that rises; marks on the thermometer for "the study stopped here" and "the pads grip best", unnumbered. The rise isn't printed.
   - A second tab, **the steep section:** a slope at 20%, a steady 10 m/s; per-second bars for "PE lost", "drag" and "brakes"; a timer runs and the ring's thermometer climbs past the halt mark in about 12 s, with "no cooling yet: Lesson 3".
   - **Discovery:** double the speed and the rise is four times bigger; a lighter ring or a lower c rises faster.
7. **Guided practice:** `sp-ke`, `sp-front`, `sp-dt`, `sp-final`, `sp-rear`, `sp-al`, `sp-water`, `sp-cap-ring`, `sp-cap-ctr`, `sp-compare`, `sp-find-c`, `sp-which`, `sp-to-halt`, `sp-speed`, `sp-drop`, `sp-drag`, `sp-brake-p`, `sp-section`, `sp-write` (A7).
8. **Knowledge check:** `kc-sp-1`, `kc-sp-2`, `kc-sp-3`, `kc-sp-4`.
9. **Independent practice:** **"Stop table"** (`p-sp-stop`): speed 8–18 m/s (steps of 2) × ring 0.080, 0.100, 0.120 kg × front share 0.5, 0.6, 0.7: the ring's rise in °C. 54 items.
10. **Completion:** badge **Heat Counter**.

### Lesson 3: Cool Down (`phys1.heat-transfer`)

1. **Hook:** "'Twenty seconds on that steep section and your numbers say the ring passes 400 degrees,' says Sacha. 'Riders do whole descents. So something is taking the heat away. What, and how fast?'"
2. **Objectives:** `transfer-modes`, `cooling-factors`, `cooling-design`.
3. **Concepts and explanations:**
   - **Three ways heat moves** (F10, F11).
     - *Simple:* conduction through touching material (the ring into the centre and the pads); convection carried off by moving air; radiation given off as light, mostly infrared, even through empty space.
     - *Advanced:* F4's model found most of the heat leaves from the disc's surfaces, then the spokes, then the pads and caliper.
     - *Common errors:* `mode-mixup`.
   - **Conduction:** Q/t = kAΔT ÷ d. A good conductor (aluminium, 220) moves heat about 16 times faster than stainless steel (14) through the same path (F10). That's the "heat sink" idea (F7).
     - *Common errors:* `mm2-not-m2`, `mm-not-m`, `wrong-material`.
   - **Convection (model):** P = h(T − T_air). h rises with speed (A5); the bigger the temperature difference, the faster the cooling.
     - *Common errors:* `forgot-air`, `added-air`, `wrong-speed`, `power-for-rate`.
   - **Radiation:** P = σeAT⁴, with T in kelvin. Double the kelvin temperature and it's 16 times as much. At 550 K it's still only about 52 W here: small beside convection.
     - *Common errors:* `celsius-for-kelvin`, `forgot-e`, `linear-t4`, `squared-t4`.
   - **The steady temperature.**
     - *Simple:* on a long section, the ring heats until it loses heat as fast as the brakes make it: P_in = h(T − T_air), so T = T_air + P_in ÷ h.
     - *Advanced:* the ring's mass decides how fast it gets there, not where it settles. Only more cooling (a bigger h: more area, more airflow, a better conductor to a bigger surface) lowers the steady temperature.
     - *Common errors:* `forgot-air`, `multiplied`, `mass-sets-steady`.
4. **Predict first:** "Two rings, the same shape, one twice as heavy, on the same long section. In the end, the heavier one settles… hotter / cooler / at the same temperature." Revealed on the cooling bench.
5. **Worked examples: different numbers.**
   - **Conduction:** aluminium, 1.0 × 10⁻⁴ m², ΔT 50 °C, 0.010 m: 220 × 1.0 × 10⁻⁴ × 50 ÷ 0.010 = **110 W**.
   - **Convection:** h = 2.0 W/°C, ring 160 °C, air 10 °C: 2.0 × 150 = **300 W**.
   - **Steady temperature:** 600 W in, h = 3.0 W/°C, air 15 °C: 15 + 600 ÷ 3.0 = **215 °C**.
6. **Interactive activity: the cooling bench.**
   - The steep section again, now with cooling. Controls: airflow past the rotor (0, 5, 10, 15 m/s, setting h only; with the brake on, the brake power is held at the steep section's 10 m/s value, and the bench says so; at 0 m/s the brake is off) *(Addendum 1)*, the centre's material (aluminium / stainless steel), the ring's mass (0.060–0.150 kg), "more fin area" on/off (h × 1.25, model), and "brake" on/off.
   - A temperature-time graph traces the ring as it climbs and flattens; gridlines every 50 °C and 10 s, with the 550 K halt as a dashed, labelled line. Three arrows from the ring, sized to the model's conduction, convection and radiation powers, unnumbered.
   - **Discovery:** the curve flattens where heat out = heat in; mass changes the climb, not the plateau; aluminium arms draw more heat to the centre.
7. **Guided practice:** `ht-mode-pads`, `ht-mode-air`, `ht-mode-glow`, `ht-cond-al`, `ht-cond-ss`, `ht-cond-ratio`, `ht-rad`, `ht-rad-double`, `ht-conv`, `ht-conv-slow`, `ht-rate`, `ht-steady`, `ht-steady-big`, `ht-heavier`, `ht-write` (A7).
8. **Knowledge check:** `kc-ht-1`, `kc-ht-2`, `kc-ht-3`, `kc-ht-4`.
9. **Independent practice:** **"Plateau table"** (`p-ht-steady`): heat in 400–1,200 W (steps of 100) × h 2.4, 3.2, 4.0, 4.8 W/°C × air 0, 10, 20 °C: the steady temperature. 108 items.
10. **Completion:** badge **Cooling Designer**.

### Lesson 4: Cold Start (`phys1.thermodynamics`)

1. **Hook:** "'In Glacier to Valley you said the tire would read 2.06 bar at the top, because the air outside is thinner,' says Sacha. 'But it's minus six up there. Inès's tire was set in a warm tent. Which wins, the thin air or the cold?'"
2. **Objectives:** `gas-law`, `pressure-temperature`, `first-law`.
3. **Concepts and explanations:**
   - **The ideal gas law** (F8).
     - *Simple:* PV = nRT. P is the *absolute* pressure in pascals, V in m³, T in kelvin, n the amount of gas in moles, R = 8.31 J/(mol·K).
     - *Advanced:* a gauge reads absolute minus the air outside (Unit 8), so the gauge pressure never goes into the gas law. Kelvin, because a gas at 0 °C still has pressure.
     - *Common errors:* `gauge-in-gas-law`, `celsius-for-kelvin`, `kpa-for-pa`.
   - **Pressure and temperature at fixed volume** (A6).
     - *Simple:* a sealed tire keeps its n and V, so P ÷ T stays fixed: P₂ = P₁ × T₂ ÷ T₁, in absolute pressure and kelvin. OpenStax's tire example: 7.00 × 10⁵ Pa at 18.0 °C becomes 7.41 × 10⁵ Pa at 35.0 °C (F8).
     - *Advanced:* then subtract the air outside *where the tire is now* to get the gauge reading. Going up, the cold lowers the absolute pressure and the thin air raises the gauge: here they nearly cancel.
     - *Common errors:* `celsius-ratio`, `inverted-ratio`, `absolute-for-gauge`, `forgot-cold`.
   - **The first law** (F14).
     - *Simple:* ΔE_int = Q − W. Q is heat *into* the system (negative if heat leaves); W is work done *by* the system (negative if work is done on it).
     - *Advanced:* the brake ring does no work, so its ΔE_int = Q: heat in raises its internal energy. A fork's air spring squeezed fast has work done on it (W negative), so its air warms even as some heat leaks out.
     - *Common errors:* `sign-slip`.
4. **Predict first:** "The tire, set to 180 kPa gauge in the 20 °C tent, rides the lift to the −6.6 °C start. Its gauge now reads… more than 180 / about 180 / much less than 180." Revealed on the lift bench.
5. **Worked examples: different numbers.**
   - **Fixed volume:** 250 kPa absolute at 10 °C, warmed to 30 °C: 250 × 303.15 ÷ 283.15 = **268 kPa** (267.7) absolute.
   - **Moles:** 200 kPa absolute in 5.0 L at 27 °C: 200,000 × 0.0050 ÷ (8.31 × 300.15) = **0.401 mol**.
   - **First law:** 200 J of heat in, 50 J of work done by the gas: ΔE_int = 200 − 50 = **150 J**.
6. **Interactive activity: the lift bench.**
   - The cable car from Unit 8, now with a thermometer. Controls: the altitude (valley / mid-station / start, or arrow keys) and the tire's temperature (−10 to 45 °C).
   - Two bars: the tire's absolute pressure and the outside air; the gauge dial shows their difference, unnumbered. A ghost needle shows "Unit 8's answer (no cold)".
   - **First-law ledger:** for the ring or the air spring, arrows for Q in or out and W by or on, and a bar for ΔE_int, signed by direction words, not colour.
   - **Discovery:** cold drops the absolute bar; altitude drops the outside bar; the gauge is the gap.
7. **Guided practice:** `gl-abs`, `gl-moles`, `gl-why-k`, `gl-top-abs`, `gl-top-gauge`, `gl-warm`, `fl-ring`, `fl-cool`, `fl-spring`, `fl-tire`, `gl-write` (A7).
8. **Knowledge check:** `kc-gl-1`, `kc-gl-2`, `kc-gl-3`, `kc-gl-4`.
9. **Independent practice:** **"Tent to trail table"** (`p-gl-gauge`): set 150–230 kPa gauge (steps of 20) at 15, 20 or 25 °C, now at −10, −5, 0, 35 or 45 °C, in the same valley air (93.28 kPa): the new gauge reading. 75 items.
10. **Completion:** badge **Gas Law Mechanic**.

### Lesson 5: One Way Down (`phys1.entropy`)

1. **Hook:** "'2,630 metres of drop,' says Sacha. 'Millions of joules, and most of it ended up as warm air behind her. Could we get it back? Could a hot rotor ever push her back up the hill?'"
2. **Objectives:** `second-law`, `efficiency-limit`, `entropy`.
3. **Concepts and explanations:**
   - **The second law** (F15).
     - *Simple:* heat flows from hot to cold on its own, never the other way.
     - *Advanced:* energy is conserved (first law), but once it's spread out as warm air it can't all come back together to do work. A hot rotor's heat never turns itself back into wheel speed. *(Addendum 1)*
     - *Common errors:* `cold-flows-in`, `energy-lost`.
   - **Efficiency** (F12).
     - *Simple:* efficiency = useful work out ÷ energy in. The rest becomes heat.
     - *Advanced:* representative values: cycling and climbing 20%, gasoline engines 30%, diesels 35%, electric motors 98% (F12). None reaches 100%, because some energy always spreads out as heat.
     - *Common errors:* `multiplied`, `input-for-heat`, `heat-of-output`, `work-for-heat`.
   - **Entropy** (F16).
     - *Simple:* entropy measures energy that's spread out and no longer available to do work. ΔS = Q ÷ T, in J/K, with T in kelvin.
     - *Advanced:* when 1,000 J leaves a 523 K ring and enters 284 K air, the ring loses less entropy than the air gains, because the same Q is divided by a smaller T. The total goes up: that's the one-way arrow.
     - *Common errors:* `celsius-for-kelvin`, `sign-slip`, `conserved-entropy`.
4. **Predict first:** "1,000 J of heat leaves the hot ring and warms the air. The total entropy of ring and air… goes up / goes down / stays the same." Revealed on the one-way bench.
5. **Worked examples: different numbers.**
   - **Efficiency:** a 30% gasoline engine burns 1,000 J of fuel: **300 J** of work and **700 J** of heat.
   - **Entropy:** 500 J from a part at 400 K into air at 300 K: −500 ÷ 400 + 500 ÷ 300 = −1.25 + 1.67 = **+0.417 J/K**.
6. **Interactive activity: the one-way bench.**
   - A ring of dots (energy packets) in the hot rotor and many in the cool air. "Run" lets packets hop at random; they spread into the air. "Run backwards" asks the student to predict, then shows how rarely chance puts them back (a count of tries with no success).
   - An energy-flow strip for the descent: PE at the top → drag and brakes (rolling left out, A4) → heat in the air, widths from the model's steep-section numbers, labelled with words.
   - An efficiency strip for "pedalling up instead": food energy → work (20%) and heat (80%), and the same for a 98% motor.
   - **Discovery:** packets spread and stay spread; the hot part loses less entropy than the cold part gains.
7. **Guided practice:** `en-pe`, `en-food`, `en-heat`, `en-input`, `en-body-heat`, `en-motor-heat`, `en-why`, `en-flow`, `en-back`, `en-ds-ring`, `en-ds-air`, `en-ds-total`, `en-spread`, `en-write` (A7).
8. **Knowledge check:** `kc-en-1`, `kc-en-2`, `kc-en-3`, `kc-en-4`.
9. **Independent practice:** **"One-way table"** (`p-en-entropy`): heat 200–1,000 J (steps of 200) from 400, 450, 500 or 550 K into 270, 280 or 290 K: the total entropy change. 60 items.
10. **Completion:** badge **One-Way Thinker**, then the final.

## A7. Question bank (every question)

- **Number answers with a unit** are accepted within ±1% (at least ±0.01) in any unit of the right kind: J, kJ, MJ and N·m energy; W and kW power; Pa, kPa and bar pressure; m/s and km/h velocity; J/(kg·°C), J/(kg·K) and kJ/(kg·K) specific heat (new kind); J/K, J/°C and kJ/K heat capacity, used for entropy too (new kind; B2). The prompt asks for three significant figures where the answer isn't exact. Signed answers (`fl-cool`, `en-ds-ring`) accept "-" and "−".
- **"Number" items** are plain numbers with their unit named in the prompt: every temperature and temperature change (°C, K or °F), the cooling rate (°C per second), the amount of gas (mol) and the ratios (`ht-cond-ratio`, `ht-rad-double`).
- **Missing units** get "Add the unit (for example J)." and aren't counted as a try. **A unit of the wrong kind** is wrong, code `wrong-unit` (6,750 W for an energy).
- **Rounded model values:** where a prompt shows a rounded value (45.2 and 41.4 J/°C, 10.5 °C, −6.57 °C, 276.85 °C, 12,000 J, 1.96 m/s, 1,922 W, 205 W, 1,717 W, 1,030 W, 958 W, 273.3 kPa, 248.5 kPa, 2.577 MJ), the key is computed from the value shown, and A10 checks it's inside the exact key's window.
- Every drawing an item refers to is on screen with it. Choice options are shuffled; the right one is listed first here.
- Every prompt citing a real number names its source on screen ("the study", "OpenStax's table", "one maker's rotor", "the US brake-fluid standard").

### Lesson 1: The Readout

| ID | Skill | Level | Type | Prompt | Answer | Hints 1 → 3 | Solution | Traps (value → code → feedback) |
|---|---|---|---|---|---|---|---|---|
| `rd-heat-def` | temperature-heat | Foundation | choice | In physics, *heat* is… | energy moving from a hotter thing to a colder one | 1. Is heat something an object *has*? 2. Or something that *flows*? 3. What makes it flow? | Heat is energy in transfer, driven by a temperature difference. | how hot something is / the energy stored in an object / a kind of fuel → `heat-is-temperature` → "That's temperature (or thermal energy). Heat is energy on the move." |
| `rd-energy-vs-temp` | temperature-heat | Application | choice | A 0.100 kg rotor at 200 °C and the team's 50 kg water tank at 20 °C. Which holds more thermal energy? | the water tank: far more stuff, even though it's cooler | 1. Temperature isn't the amount. 2. Thermal energy grows with mass. 3. 500 times the mass. | Thermal energy depends on how much there is, not just how hot. | the rotor, because it's hotter / the same / neither has any → `more-stuff-hotter` → "Hotter isn't more energy. Count the mass too." |
| `rd-k-c` | temperature-scales | Foundation | number | The study stopped at about 550 K (F3). In °C? | 276.85 (277) | 1. K = °C + 273.15. 2. Go the other way. 3. Subtract 273.15. | 550 − 273.15 = 276.85 °C. | 823 → `added-273` → "Kelvin numbers are bigger: subtract to get °C." · 550 → `same-value` |
| `rd-peak` | temperature-scales | Foundation | number | The study's pads gripped best near 408 K (F2: between 406 and 410 K). In °C? | 134.85 (135) | 1. Same rule as before. 2. K → °C: subtract. 3. 408 − 273.15. | 134.85 °C. | 681 → `added-273` · 408 → `same-value` |
| `rd-c-k` | temperature-scales | Foundation | number | The US standard's DOT 4 fluid must boil no lower than 230 °C (F9). In K? | 503.15 (503) | 1. °C → K. 2. Add. 3. + 273.15. | 230 + 273.15 = 503.15 K. | −43.15 → `subtracted-273` → "Kelvin is the bigger number: add." · 230 → `same-value` |
| `rd-c-f` | temperature-scales | Application | number | 230 °C in °F, for the US sponsor? | 446 | 1. °F = 1.8 × °C + 32. 2. Multiply first. 3. Then add 32. | 1.8 × 230 + 32 = 446 °F (F9 lists 446 °F). | 414 → `forgot-32` → "Add the 32." · 160 or 110 → `inverted-scale` → "From °C to °F: × 1.8, then + 32." |
| `rd-start-k` | temperature-scales | Application | number | NASA's model puts the start's air at −6.57 °C (F17). In K? | 266.58 (267) | 1. Add 273.15. 2. Adding a negative is subtracting. 3. 273.15 − 6.57. | 266.58 K. | 279.7 → `sign-slip` → "−6.57 is below zero: the kelvin value is below 273.15." · −279.7 → `subtracted-273` |
| `rd-start-f` | temperature-scales | Application | number | −6.57 °C in °F? | 20.17 (20.2) | 1. × 1.8 first. 2. −6.57 × 1.8 is negative. 3. Then + 32. | −11.83 + 32 = 20.17 °F. | −11.8 → `forgot-32` · 28.4 → `inverted-scale` |
| `rd-diff-k` | temperature-scales | Application | number | One hard stop warms the ring by 150 °C. By how many kelvin? | 150 | 1. Is this a temperature or a change? 2. A kelvin is the same size as a degree Celsius. 3. Offsets cancel in a change. | A change of 150 °C is a change of 150 K. | 423 → `added-273` → "That's for a temperature, not a change." |
| `rd-diff-f` | temperature-scales | Challenge | number | …and by how many °F? | 270 | 1. A change, not a temperature. 2. The + 32 cancels. 3. × 1.8 only. | 150 × 1.8 = 270 °F. | 302 → `added-32-to-change` → "The 32 cancels in a change." · 150 → `same-value` |
| `rd-equil` | thermal-equilibrium | Foundation | choice | The bike is parked in the valley after the descent. Much later, the rotor is… | at the air's temperature, and no more net heat flows | 1. Which way does heat flow? 2. Until when? 3. What's left to drive it? | Heat flows until the temperatures match: thermal equilibrium (F6). | a little hotter than the air, forever / colder than the air / still at its descent temperature → `same-value` → "Heat keeps flowing while there's a difference." |
| `rd-equil-num` | thermal-equilibrium | Challenge | number | Just after a stop the ring (45.2 J per °C) is at 150 °C and its centre (41.4 J per °C) at 20 °C. Pretend no heat leaves the rotor (model). What temperature do they settle at, in °C? | 87.85 (87.9) | 1. What one loses, the other gains. 2. Weight each temperature by its J per °C. 3. (45.2 × 150 + 41.4 × 20) ÷ (45.2 + 41.4). | 7,608 ÷ 86.6 = 87.85 °C. | 85 → `simple-average` → "They don't hold the same per degree: weight them." · 150 → `same-value` |
| `rd-write` | temperature-heat | Application | written | Explain to Sacha the difference between the ring's temperature, the thermal energy in it and the heat that flowed into it during the stop. | (written; saved) | 1. Which one is "how hot"? 2. Which one is "how much"? 3. Which one is "moving"? | A good answer names all three and uses the ring as the example. | — |
| `kc-rd-1` | temperature-scales | Foundation | number | 300 K in °C? | 26.85 (26.9) | 1. Subtract. 2. 273.15. 3. 300 − 273.15. | 26.85 °C. | 573 → `added-273` |
| `kc-rd-2` | temperature-heat | Foundation | choice | Heat flows between two things when… | they are at different temperatures | 1. What drives heat? 2. Not the amount of energy. 3. A difference. | Heat flows from hotter to colder. | one has more thermal energy / they touch at all / one is heavier → `heat-is-temperature` |
| `kc-rd-3` | temperature-scales | Application | number | 68 °F in °C? | 20 | 1. Undo the + 32 first. 2. Then ÷ 1.8. 3. (68 − 32) ÷ 1.8. | 36 ÷ 1.8 = 20 °C. | 154 → `inverted-scale` · 36 → `forgot-ratio` → "Now divide by 1.8." |
| `kc-rd-4` | thermal-equilibrium | Foundation | choice | Two parts that can swap energy are at the same temperature. Then… | no net heat flows between them | 1. What drives heat? 2. Is there a difference? 3. No difference, no net flow. | That's thermal equilibrium. | the heavier one heats the lighter / they keep swapping more each way / heat flows to the colder room only → `same-value` |

### Lesson 2: One Hard Stop

| ID | Skill | Level | Type | Prompt | Answer | Hints 1 → 3 | Solution | Traps (value → code → feedback) |
|---|---|---|---|---|---|---|---|---|
| `sp-ke` | braking-heat | Foundation | quantity | Inès and the bike, 100 kg (model), at 15 m/s. Kinetic energy? | 11,250 J | 1. KE = ½mv². 2. Square the speed first. 3. ½ × 100 × 225. | 11,250 J. | 750 J → `forgot-square` → "Square the speed." · 22,500 J → `forgot-half` → "Don't forget the ½." |
| `sp-front` | braking-heat | Foundation | quantity | She stops; the front brake does 60% (model). Energy into the front brake? | 6,750 J | 1. 60% of the KE. 2. × 0.6. 3. 11,250 × 0.6. | 6,750 J. | 4,500 J → `swapped-brakes` → "That's the rear's 40%." · 11,250 J → `whole-energy` |
| `sp-dt` | specific-heat | Application | number | All 6,750 J into the 0.100 kg steel ring at first (c = 452 J/(kg·°C), OpenStax). Its rise, in °C? | 149.3 (149) | 1. Q = mcΔT, so ΔT = Q ÷ (mc). 2. mc for the ring. 3. 6,750 ÷ (0.100 × 452). | 6,750 ÷ 45.2 = 149.3 °C (an upper estimate). | 0.149 → `grams-for-kg` → "Mass in kg: 0.100." · 249 → `whole-energy` → "Only the front's share." · 75.0 → `wrong-material` → "Steel's c is 452." |
| `sp-final` | specific-heat | Foundation | number | The ring started at the valley air's 10.5 °C. Its temperature after the stop, in °C? | 159.8 (160) | 1. A rise adds to the start. 2. Start + ΔT. 3. 10.5 + 149.3. | 159.8 °C. | 149 → `forgot-start` → "That's the rise. Add it to where it started." · 139 → `subtracted-start` |
| `sp-rear` | braking-heat | Application | number | The rear ring, also 0.100 kg of steel, takes the other 40%. Its rise, in °C? | 99.56 (99.6) | 1. Rear energy: 40% of 11,250. 2. 4,500 J. 3. ÷ 45.2. | 4,500 ÷ 45.2 = 99.6 °C. | 149 → `swapped-brakes` |
| `sp-al` | heat-capacity | Application | number | The same 6,750 J into 0.100 kg of aluminium (c = 900). Its rise, in °C? | 75.0 | 1. Same formula. 2. Different c. 3. 6,750 ÷ (0.100 × 900). | 75.0 °C: half steel's rise. | 149 → `same-value` · 297 → `inverse-flipped` → "A bigger c means a smaller rise." |
| `sp-water` | heat-capacity | Application | number | …into 0.100 kg of water (c = 4186)? | 16.13 (16.1) | 1. Same formula. 2. Water's c. 3. 6,750 ÷ 418.6. | 16.1 °C. | 149 → `same-value` |
| `sp-cap-ring` | heat-capacity | Foundation | quantity | The ring's heat capacity, C = mc: joules per degree for the whole 0.100 kg ring? | 45.2 J/°C | 1. C = m × c. 2. kg × J/(kg·°C). 3. 0.100 × 452. | 45.2 J/°C. | 452 → `forgot-mass` → "That's per kilogram. Multiply by the mass." · 45,200 → `grams-for-kg` |
| `sp-cap-ctr` | heat-capacity | Application | quantity | One maker's 180 mm two-part rotor weighs 146 g in all (F7). If the ring is 100 g, the aluminium centre is 46 g. Its heat capacity? | 41.4 J/°C | 1. C = mc. 2. 0.046 kg. 3. Aluminium's 900. | 0.046 × 900 = 41.4 J/°C. | 900 → `forgot-mass` · 20.8 → `wrong-material` → "The centre is aluminium." |
| `sp-compare` | heat-capacity | Challenge | choice | The centre is under half the ring's mass, but its heat capacity is nearly the same. Why? | aluminium's c is about twice steel's | 1. C = mc. 2. Smaller m… 3. …bigger c. | 0.046 × 900 ≈ 0.100 × 452. | it's hotter / it's bigger / aluminium conducts better → `inverse-flipped` → "Heat capacity is m × c, not conductivity." |
| `sp-find-c` | specific-heat | Application | quantity | A 0.250 kg sample of rotor metal takes 5,650 J to warm 50.0 °C. Its specific heat? | 452 J/(kg·°C) | 1. c = Q ÷ (mΔT). 2. m × ΔT first. 3. 5,650 ÷ 12.5. | 452 J/(kg·°C). | 22,600 → `forgot-dt` · 70,600 → `multiplied` |
| `sp-which` | specific-heat | Foundation | choice | Which material, from OpenStax's table (F5)? | iron or steel | 1. Look up 452. 2. In the table. 3. Iron, steel. | 452 = iron, steel. | aluminium / copper / water → `wrong-material` |
| `sp-to-halt` | specific-heat | Challenge | quantity | Energy to take the ring from 10.5 °C to the study's halt, 276.85 °C? Three figures, in kJ or J. | 12.0 kJ (12,039 J) | 1. ΔT first. 2. 276.85 − 10.5. 3. × 45.2. | 45.2 × 266.35 = 12,039 J ≈ 12.0 kJ. | 12.5 kJ → `forgot-start` · 24.4 kJ → `kelvin-minus-celsius` → "Use one scale for both temperatures." |
| `sp-speed` | braking-heat | Challenge | quantity | One stop puts 60% of ½ × 100 × v² into that ring. What speed would give it 12,000 J? | 20.0 m/s | 1. 0.6 × ½ × 100 × v² = 12,000. 2. 30v² = 12,000. 3. v² = 400. | v = 20.0 m/s. | 15.5 m/s → `whole-energy` · 400 → `forgot-root` → "That's v². Take the square root." |
| `sp-drop` | braking-heat | Application | quantity | The steep section: 20% grade at a steady 10 m/s. She drops 1.96 m every second. PE lost per second? | 1,921 W (1.92 kW) | 1. PE = mgh, per second. 2. h = 1.96 m each second. 3. 100 × 9.8 × 1.96. | 1,921 J each second = 1.92 kW. | 196 W → `forgot-g` · 9,800 W → `whole-speed` → "Only the drop counts, not the whole 10 m/s." |
| `sp-drag` | braking-heat | Application | quantity | Drag takes energy too: P = ½ρC_dAv³, with C_dA = 0.357 m² (the study, F4) and air at 1.15 kg/m³. At 10 m/s? | 205 W | 1. v³ = 1,000. 2. ½ × 1.15 × 0.357. 3. × 1,000. | 205.3 W. | 411 W → `forgot-half` · 20.5 W → `v-squared` → "Power is force × speed: v³." |
| `sp-brake-p` | braking-heat | Application | quantity | Speed isn't changing, so the brakes take the rest (rolling left out, A4). PE 1,922 W, drag 205 W. Brake power? | 1,717 W (1.72 kW) | 1. What's left after drag? 2. Subtract. 3. 1,922 − 205. | 1,717 W. | 1,922 W → `forgot-drag` · 2,127 W → `added-drag` → "Drag takes some away from the brakes." |
| `sp-section` | braking-heat | Challenge | number | 60% of 1,717 W into the front ring for 20 s, with no cooling at all. Its rise, in °C? | 455.8 (456) | 1. Energy = power × time. 2. 0.6 × 1,717 × 20. 3. ÷ 45.2. | 20,604 ÷ 45.2 = 456 °C: past the study's halt. Something must cool it (Lesson 3). | 760 → `whole-energy` · 22.8 → `forgot-time` → "Power is per second: × 20 s." |
| `sp-write` | braking-heat | Application | written | Why does a light steel ring heat so fast? And why is your one-stop answer an upper estimate? | (written; saved) | 1. Look at m and c. 2. Where else could heat go during the stop? 3. Name A1. | A good answer names small m and small c, and the heat that goes to the centre, pads and air. | — |
| `kc-sp-1` | specific-heat | Foundation | quantity | Energy to warm 0.50 kg of water by 10 °C? | 20,930 J (20.9 kJ) | 1. Q = mcΔT. 2. 4186. 3. 0.50 × 4186 × 10. | 20,930 J. | 20.9 MJ → `grams-for-kg` |
| `kc-sp-2` | heat-capacity | Foundation | choice | The same energy into equal masses of steel and aluminium. Which warms more? | steel, because its c is smaller | 1. ΔT = Q ÷ (mc). 2. Smaller c… 3. …bigger ΔT. | Steel (452) warms about twice as much as aluminium (900). | aluminium / the same / it depends on the colour → `inverse-flipped` |
| `kc-sp-3` | specific-heat | Application | number | 3,000 J into a 0.080 kg steel ring. Its rise, in °C? | 82.96 (83.0) | 1. ΔT = Q ÷ (mc). 2. 0.080 × 452 = 36.16. 3. 3,000 ÷ 36.16. | 83.0 °C. | 0.083 → `grams-for-kg` |
| `kc-sp-4` | braking-heat | Application | choice | Assuming all the stop's energy stays in the ring makes the answer… | an upper estimate: some heat leaves during the stop | 1. Where else could heat go? 2. Pads, centre, air. 3. So the real rise is… | Less heat stays, so the real rise is smaller (A1). | exact / a lower estimate / random → `whole-energy` |

### Lesson 3: Cool Down

| ID | Skill | Level | Type | Prompt | Answer | Hints 1 → 3 | Solution | Traps (value → code → feedback) |
|---|---|---|---|---|---|---|---|---|
| `ht-mode-pads` | transfer-modes | Foundation | choice | Heat passes from the hot ring into the pads pressed against it. That's… | conduction | 1. Are they touching? 2. Does anything flow? 3. Through the material. | Conduction (F10). | convection / radiation → `mode-mixup` → "Touching solids: conduction." |
| `ht-mode-air` | transfer-modes | Foundation | choice | Air streaming past the spinning ring carries heat away. That's… | convection | 1. What moves? 2. The air itself. 3. Flow of matter. | Convection (F11). | conduction / radiation → `mode-mixup` |
| `ht-mode-glow` | transfer-modes | Foundation | choice | A hot ring would lose heat even in a vacuum. That's… | radiation | 1. No air, no contact. 2. What's left? 3. Light, mostly infrared. | Radiation (F11). | conduction / convection → `mode-mixup` |
| `ht-cond-al` | cooling-factors | Application | quantity | Six aluminium arms (k = 220) join the ring to the centre: 60 mm² of cross-section in all, 15 mm long (model). With the ring 100 °C hotter than the centre, conduction rate? | 88.0 W | 1. Q/t = kAΔT ÷ d. 2. 60 mm² = 6.0 × 10⁻⁵ m²; 15 mm = 0.015 m. 3. 220 × 6.0 × 10⁻⁵ × 100 ÷ 0.015. | 88.0 W. | 88 MW → `mm2-not-m2` → "1 mm² = 10⁻⁶ m²." · 0.088 W → `mm-not-m` → "Length in metres." |
| `ht-cond-ss` | cooling-factors | Foundation | quantity | Same arms in stainless steel (k = 14)? | 5.60 W | 1. Same formula. 2. Different k. 3. 14 instead of 220. | 5.60 W. | 88 W → `wrong-material` |
| `ht-cond-ratio` | cooling-design | Application | number | How many times faster do aluminium arms carry the heat? | 15.7 | 1. Only k changed. 2. Ratio of k. 3. 220 ÷ 14. | 15.7 times: the "heat sink" idea (F7). | 0.064 → `ratio-upside-down` |
| `ht-rad` | transfer-modes | Challenge | quantity | At the study's 550 K, the ring's two faces (0.0201 m², model) radiate with e = 0.50 (model). P = σeAT⁴, σ = 5.67 × 10⁻⁸. Power? | 52.2 W | 1. T in kelvin. 2. 550⁴ = 9.15 × 10¹⁰. 3. × 5.67 × 10⁻⁸ × 0.50 × 0.0201. | 52.2 W: small beside the 1,030 W going in. | 3.35 W → `celsius-for-kelvin` → "Radiation needs kelvin." · 104 W → `forgot-e` |
| `ht-rad-double` | cooling-factors | Application | number | If the kelvin temperature doubled, the radiated power would be how many times as much? | 16 | 1. T⁴. 2. 2⁴. 3. 2 × 2 × 2 × 2. | 16 times. | 2 → `linear-t4` · 4 → `squared-t4` |
| `ht-conv` | cooling-factors | Application | quantity | At 10 m/s the model cooling coefficient is 4.0 W/°C (A5). The ring is at 200 °C, the air 10.5 °C. Convection power? | 758 W | 1. P = h(T − T_air). 2. The difference first. 3. 4.0 × 189.5. | 758 W. | 800 W → `forgot-air` → "Use the difference from the air." · 842 W → `added-air` |
| `ht-conv-slow` | cooling-factors | Application | quantity | Same ring at 5 m/s, where h = 2.4 W/°C? | 455 W | 1. Same difference. 2. Smaller h. 3. 2.4 × 189.5. | 454.8 W. | 758 W → `wrong-speed` |
| `ht-rate` | cooling-factors | Challenge | number | Off the brakes at 10 m/s, the ring at 250 °C loses 958 W (4.0 × 239.5). How fast does its temperature fall, in °C per second? | 21.19 (21.2) | 1. Each second it loses 958 J. 2. It holds 45.2 J per °C. 3. 958 ÷ 45.2. | 21.2 °C each second. | 958 → `power-for-rate` → "That's joules per second. Divide by J per °C." · 22.1 → `forgot-air` |
| `ht-steady` | cooling-design | Application | number | Back on the steep section: 1,030 W into the front ring (60% of 1,717), h = 4.0 W/°C, air 10.5 °C, convection only. Where does it settle, in °C? | 268.05 (268) | 1. In = out. 2. 1,030 = 4.0 × (T − 10.5). 3. T = 10.5 + 1,030 ÷ 4.0. | 268 °C: just under the study's 550 K (277 °C). | 258 → `forgot-air` · 4,131 → `multiplied` |
| `ht-steady-big` | cooling-design | Application | number | A design with more cooling area gives h = 5.0 W/°C. Where does it settle? | 216.5 (217) | 1. Same balance. 2. Bigger h. 3. 10.5 + 1,030 ÷ 5.0. | 216.5 °C: 52 °C cooler. | 268 → `same-value` · 206 → `forgot-air` |
| `ht-heavier` | cooling-design | Challenge | choice | A ring twice as heavy, same shape and h, on the same long section. In the end it settles… | at the same temperature, but gets there more slowly | 1. What sets the plateau? 2. T = T_air + P ÷ h. 3. Is mass in it? | Mass slows the climb; only h (and P) set the plateau. | cooler / hotter / it never settles → `mass-sets-steady` → "Mass isn't in T_air + P ÷ h." |
| `ht-write` | cooling-design | Application | written | Sacha has two rotors to compare: one heavier, one with an aluminium centre and more area. Which model design settles cooler on the model section, and why? Use your numbers. *(Addendum 1)* | (written; saved) | 1. What sets the plateau? 2. What sets the climb? 3. Use 268 and 217. | A good answer uses h for the plateau and mass for the climb. | — |
| `kc-ht-1` | transfer-modes | Foundation | choice | Which way of moving heat needs no material at all? | radiation | 1. Think of sunlight. 2. Through space. 3. Light. | Radiation. | conduction / convection → `mode-mixup` |
| `kc-ht-2` | cooling-factors | Foundation | quantity | h = 3.0 W/°C, a part at 160 °C, air 10 °C. Convection power? | 450 W | 1. Difference first. 2. 150 °C. 3. × 3.0. | 450 W. | 480 W → `forgot-air` |
| `kc-ht-3` | cooling-factors | Foundation | choice | Which change would *not* make a ring cool faster? | painting a number on it | 1. What's in each formula? 2. Area, ΔT, h, k. 3. Which is none of these? | Area, airflow and a bigger difference all help; a label doesn't. | more area / faster air / hotter ring → `mode-mixup` |
| `kc-ht-4` | cooling-factors | Application | quantity | Steel (k = 80), 1.0 × 10⁻⁴ m², ΔT 50 °C, 0.020 m long. Conduction rate? | 20.0 W | 1. kAΔT ÷ d. 2. Metres. 3. 80 × 1.0 × 10⁻⁴ × 50 ÷ 0.020. | 20.0 W. | 0.020 W → `mm-not-m` |

### Lesson 4: Cold Start

| ID | Skill | Level | Type | Prompt | Answer | Hints 1 → 3 | Solution | Traps (value → code → feedback) |
|---|---|---|---|---|---|---|---|---|
| `gl-abs` | gas-law | Foundation | quantity | The tire reads 180 kPa gauge in the valley tent, where the air is 93.28 kPa (Glacier to Valley). Absolute pressure? | 273.3 kPa | 1. Absolute = gauge + outside. 2. Unit 8's rule. 3. 180 + 93.28. | 273.28 kPa. | 180 → `same-value` · 86.7 → `subtracted` |
| `gl-moles` | gas-law | Application | number | The tire holds 7.0 L (0.0070 m³, model) at 273.3 kPa absolute and 20 °C. Moles of air? PV = nRT, R = 8.31. | 0.7853 (0.785) | 1. n = PV ÷ RT. 2. Pa and K: 273,300 Pa; 293.15 K. 3. 273,300 × 0.0070 ÷ (8.31 × 293.15). | 0.785 mol. | 0.000785 → `kpa-for-pa` · 11.5 → `celsius-for-kelvin` · 0.517 → `gauge-in-gas-law` → "The gas law needs absolute pressure." |
| `gl-why-k` | gas-law | Foundation | choice | Why must T be in kelvin in PV = nRT? | air at 0 °C still has pressure: only at 0 K would it have none | 1. What happens at 0 °C? 2. Does the pressure vanish? 3. Where does it start from zero? | The law is proportional from absolute zero. | °C is only for Europe / it gives bigger numbers / it doesn't matter → `celsius-for-kelvin` |
| `gl-top-abs` | pressure-temperature | Application | quantity | Sealed, it rides the lift from 20 °C to the start's −6.57 °C. Its absolute pressure there? | 248.5 kPa | 1. P₂ = P₁ × T₂ ÷ T₁. 2. Both in K: 293.15 and 266.58. 3. 273.3 × 266.58 ÷ 293.15. | 248.5 kPa absolute. | −89.8 → `celsius-ratio` → "°C ratios break at zero. Use kelvin." · 300.5 → `inverted-ratio` → "Colder: smaller." |
| `gl-top-gauge` | pressure-temperature | Challenge | quantity | The start's air is 67.31 kPa (Glacier to Valley). What does the gauge read now? | 181.2 kPa | 1. Gauge = absolute − outside. 2. 248.5 − 67.31. 3. Compare with 180. | 181.2 kPa: the cold nearly cancels the thin air. | 206 → `forgot-cold` → "That's Unit 8's answer, without the cold." · 248.5 → `absolute-for-gauge` · 164 → `gauge-in-gas-law` |
| `gl-warm` | pressure-temperature | Challenge | quantity | Back in the valley (93.28 kPa air), the tire's air is now 35 °C (model). Starting from the tent's 273.3 kPa at 20 °C, the gauge reads? | 194.0 kPa | 1. Absolute first: 273.3 × 308.15 ÷ 293.15. 2. 287.3 kPa. 3. − 93.28. | 194.0 kPa. | 189 → `gauge-in-gas-law` · 385 → `celsius-ratio` · 287 → `absolute-for-gauge` |
| `fl-ring` | first-law | Foundation | quantity | The ring takes in 6,750 J of heat in the stop and does no work. ΔE_int? | +6,750 J | 1. ΔE = Q − W. 2. Q = +6,750 (in). 3. W = 0. | +6,750 J. | −6,750 → `sign-slip` → "Heat in is positive Q." |
| `fl-cool` | first-law | Application | quantity | Off the brakes, the ring loses 958 J of heat in one second, with no work. ΔE_int? | −958 J | 1. Heat out: Q is negative. 2. W = 0. 3. ΔE = Q. | −958 J. | +958 → `sign-slip` |
| `fl-spring` | first-law | Challenge | quantity | The fork's air spring is squeezed: the fork does 40.0 J of work on the air, and 10.0 J of heat leaks out. ΔE_int of the air? | +30.0 J | 1. W is work *by* the air: −40.0 J. 2. Q = −10.0 J. 3. ΔE = −10.0 − (−40.0). | +30.0 J: the air warms. | −50 / +50 / −30 → `sign-slip` → "Work done on the gas is negative W." |
| `fl-tire` | first-law | Application | choice | The tire's air warms in the sun at fixed volume. In ΔE_int = Q − W… | W = 0, so all the heat raises its internal energy | 1. Does the volume change? 2. No push, no work. 3. ΔE = Q. | W = 0 at fixed volume. | Q = 0 / ΔE = 0 / W = Q → `sign-slip` |
| `gl-write` | pressure-temperature | Application | written | Sacha asks: "So which wins at the top, the thin air or the cold?" Answer with your numbers. | (written; saved) | 1. Thin air: gauge up. 2. Cold: absolute down. 3. 206 vs 181. | A good answer names both effects and the near-cancel. | — |
| `kc-gl-1` | pressure-temperature | Foundation | choice | A sealed, rigid tank of air goes from 300 K to 600 K. Its absolute pressure… | doubles | 1. P ÷ T fixed. 2. T doubles. 3. So does P. | Doubles. | halves / stays the same / rises by 300 kPa → `inverted-ratio` |
| `kc-gl-2` | pressure-temperature | Application | quantity | 200 kPa absolute at 300 K, warmed to 330 K at fixed volume. Pressure? | 220 kPa | 1. × T₂ ÷ T₁. 2. 330 ÷ 300 = 1.1. 3. 200 × 1.1. | 220 kPa. | 182 → `inverted-ratio` |
| `kc-gl-3` | first-law | Application | quantity | Q = +500 J, W = +200 J (work done by the system). ΔE_int? | 300 J | 1. Q − W. 2. 500 − 200. 3. — | 300 J. | 700 → `sign-slip` |
| `kc-gl-4` | gas-law | Foundation | choice | Which pressure goes into PV = nRT? | absolute pressure | 1. Gauge reads a difference. 2. The gas pushes with all of it. 3. Absolute. | Absolute. | gauge pressure / either / the outside air's → `gauge-in-gas-law` |

### Lesson 5: One Way Down

| ID | Skill | Level | Type | Prompt | Answer | Hints 1 → 3 | Solution | Traps (value → code → feedback) |
|---|---|---|---|---|---|---|---|---|
| `en-pe` | efficiency-limit | Foundation | quantity | 100 kg from 3,330 m to 700 m (F17). PE released? | 2.58 MJ (2,577,400 J) | 1. mgh. 2. h = 3,330 − 700. 3. 100 × 9.8 × 2,630. | 2.58 MJ. | 263 kJ → `forgot-g` · 3.26 MJ → `wrong-height` → "Use the drop, not the altitude." |
| `en-food` | efficiency-limit | Application | quantity | If Inès pedalled that 2.577 MJ back up at 20% efficiency (OpenStax's representative value, F12), how much food energy would her body use? | 12.9 MJ | 1. Eff = out ÷ in. 2. In = out ÷ Eff. 3. 2.577 ÷ 0.20. | 12.9 MJ. | 0.515 MJ → `multiplied` → "Input is bigger than output: divide." |
| `en-heat` | efficiency-limit | Application | quantity | How much of that becomes heat? | 10.3 MJ | 1. In − useful out. 2. 12.885 − 2.577. 3. — | 10.3 MJ. | 12.9 → `input-for-heat` |
| `en-input` | efficiency-limit | Foundation | quantity | 250 W at the cranks, at 20%. Power her body uses? | 1,250 W | 1. ÷ 0.20. 2. — 3. — | 1,250 W. | 50 W → `multiplied` |
| `en-body-heat` | efficiency-limit | Application | quantity | And the heat her body makes each second? | 1,000 W | 1. In − out. 2. 1,250 − 250. 3. — | 1,000 W. | 1,250 → `input-for-heat` · 200 → `heat-of-output` → "80% of the *input*, not the output." |
| `en-motor-heat` | efficiency-limit | Challenge | quantity | A 98% electric motor (F12) giving the same 250 W. Heat it makes? | 5.10 W | 1. In = 250 ÷ 0.98. 2. 255.1 W. 3. − 250. | 5.10 W. | 5.00 W → `heat-of-output` · 255 W → `input-for-heat` |
| `en-why` | efficiency-limit | Foundation | choice | Why does no engine, motor or body reach 100%? | some energy always spreads out as heat | 1. Where does the rest go? 2. Can it all be collected? 3. The second law. | Some heat always leaves to the surroundings. | engineers haven't tried / energy is destroyed / it's only friction → `energy-lost` → "Energy isn't destroyed. It spreads out." |
| `en-flow` | second-law | Foundation | choice | The ring is at 250 °C, the air 10.5 °C. Heat flows… | from the ring to the air, until they match | 1. Which is hotter? 2. Which way does heat go on its own? 3. Hot to cold, until they match. *(Addendum 1)* | Hot to cold, until equal (F15). | from the air to the ring / both ways equally / not at all → `cold-flows-in` → "Never cold to hot on its own." |
| `en-back` | second-law | Challenge | choice | Could the ring's heat ever, on its own, spin the wheel and push Inès back up the hill? | no: the energy is still there, but spread out as heat it can't all turn back into work | 1. Is energy conserved? 2. Is it still useful? 3. Which way does nature go? | Energy is conserved, but spread-out heat can't all do work again (F15, F16). | yes, energy is conserved / yes, if the rotor is hot enough / no, because the energy was destroyed → `energy-lost` |
| `en-ds-ring` | entropy | Application | quantity | 1,000 J leaves the ring at 250 °C (523.15 K). The ring's entropy change? ΔS = Q ÷ T. | −1.91 J/K | 1. Heat out: Q negative. 2. Kelvin. 3. −1,000 ÷ 523.15. | −1.91 J/K. | +1.91 → `sign-slip` · −4.00 → `celsius-for-kelvin` |
| `en-ds-air` | entropy | Application | quantity | The same 1,000 J enters the air at 10.5 °C (283.65 K). The air's entropy change? | +3.53 J/K | 1. Heat in: positive. 2. Kelvin. 3. 1,000 ÷ 283.65. | +3.53 J/K. | 95.2 → `celsius-for-kelvin` · −3.53 → `sign-slip` |
| `en-ds-total` | entropy | Challenge | quantity | The total, ring plus air? | +1.61 J/K | 1. Add the two. 2. Keep the signs. 3. 3.525 − 1.911. | +1.61 J/K: it went up. | 5.44 → `sign-slip` · 0 → `conserved-entropy` → "Energy is conserved; entropy isn't." |
| `en-spread` | entropy | Foundation | choice | Entropy is best described as… | how spread out energy is, and so how little of it is available to do work | 1. F16's words. 2. Think of the descent's energy, spread through the valley air. 3. Spread out, and less able to do work. *(Addendum 1)* | Entropy measures energy no longer available to do work (F16). | the total energy / how hot something is / a kind of friction → `conserved-entropy` |
| `en-write` | second-law | Application | written | For the Heat Sheet: where did the descent's 2.58 MJ go, and why can't it come back to push Inès up? | (written; saved) | 1. Brakes, drag, rolling. 2. Into the air as heat. 3. Use the second law. | A good answer traces the energy to warm air and names the one-way direction. | — |
| `kc-en-1` | efficiency-limit | Foundation | quantity | A 30% engine (F12) burns 600 J of fuel. Useful work? | 180 J | 1. × 0.30. 2. — 3. — | 180 J. | 2,000 J → `inverted-rate` |
| `kc-en-2` | entropy | Foundation | choice | When heat flows from hot to cold, total entropy… | goes up | 1. The cold side divides by a smaller T. 2. Gains more. 3. Up. | It increases. | goes down / stays the same / depends on the material → `conserved-entropy` |
| `kc-en-3` | entropy | Application | quantity | 600 J enters something at 300 K. Its entropy change? | 2.00 J/K | 1. Q ÷ T. 2. — 3. — | 2.00 J/K. | 180,000 → `multiplied` |
| `kc-en-4` | second-law | Foundation | choice | Which happens on its own? | a hot ring warming cool air | 1. In each, which is hotter? 2. Which way does heat go on its own? 3. Hot to cold, never the reverse. *(Addendum 1)* | Only hot to cold. | cool air heating a hot ring / a warm ring getting colder than the air / heat collecting back into the ring → `cold-flows-in` |

### Independent practice sheets

| Sheet | Lesson | Skill | Space | Count | Answer | Traps |
|---|---|---|---|---|---|---|
| `p-rd-convert` | 1 | temperature-scales | 0–300 °C → K; 300–600 K → °C; 0–300 °C → °F (steps of 20) | 48 | T + 273.15 · T − 273.15 · 1.8T + 32 (number) | subtracted / added 273 · ×1.8 alone → `forgot-32` |
| `p-sp-stop` | 2 | braking-heat | v 8–18 m/s (2) × ring 0.080, 0.100, 0.120 kg × front 0.5, 0.6, 0.7 | 54 | s × ½ × 100 × v² ÷ (452m) (°C) | no share → `whole-energy` · v not squared → `forgot-square` |
| `p-ht-steady` | 3 | cooling-design | P 400–1,200 W (100) × h 2.4, 3.2, 4.0, 4.8 × air 0, 10, 20 °C | 108 | T_air + P ÷ h (°C) | P ÷ h → `forgot-air` · T_air + Ph → `multiplied` |
| `p-gl-gauge` | 4 | pressure-temperature | set 150–230 kPa (20) at 15, 20, 25 °C → −10, −5, 0, 35, 45 °C; air 93.28 kPa | 75 | (s + 93.28) × T₂ ÷ T₁ − 93.28 (kPa, kelvin ratio) | s × T₂ ÷ T₁ → `gauge-in-gas-law` · s → `same-value` |
| `p-en-entropy` | 5 | entropy | Q 200–1,000 J (200) × T_hot 400, 450, 500, 550 K × T_cold 270, 280, 290 K | 60 | Q ÷ T_cold − Q ÷ T_hot (J/K) | sum → `sign-slip` · reversed → `sign-slip` |

### Final certification (15 items; four rounds, A to D, the same items with new numbers)

| ID | Lesson | Skill | Level | Prompt (round numbers in braces) | Answer | Traps |
|---|---|---|---|---|---|---|
| `f-rd-kelvin` | 1 | `temperature-scales` | Foundation | A rotor reads {K} K. In °C? (number) | {K − 273.15} | K + 273.15 → `added-273` |
| `f-rd-fahr` | 1 | `temperature-scales` | Foundation | {C} °C in °F? (number) | {1.8C + 32} | 1.8C → `forgot-32` · (C − 32) ÷ 1.8 → `inverted-scale` |
| `f-rd-equil` | 1 | `thermal-equilibrium` | Challenge | A ring ({C₁} J/°C) at {T₁} °C and a centre ({C₂} J/°C) at {T₂} °C settle, with no heat lost. Temperature? (number, °C) | {(C₁T₁ + C₂T₂) ÷ (C₁ + C₂)} | (T₁ + T₂) ÷ 2 → `simple-average` |
| `f-sp-c` | 2 | `specific-heat` | Application | {m} kg of a metal takes {Q} J to warm {ΔT} °C. Its specific heat? | {Q ÷ (mΔT)} J/(kg·°C) | Q ÷ m → `forgot-dt` · Q ÷ ΔT → `forgot-mass` |
| `f-sp-dt` | 2 | `heat-capacity` | Application | {Q} J into {m} kg of {material}. Its rise? (number, °C) | {Q ÷ (mc)} | grams → `grams-for-kg` · steel ↔ aluminium c → `wrong-material` |
| `f-sp-stop` | 2 | `braking-heat` | Challenge | 100 kg stops from {v} m/s; the front takes {s}; its steel ring is {m} kg. Upper-estimate rise? (number, °C) | {s × ½ × 100v² ÷ (452m)} | no share → `whole-energy` · no ½ → `forgot-half` |
| `f-ht-cond` | 3 | `cooling-factors` | Application | {material} (k from F10), {A} mm², ΔT {ΔT} °C, {d} mm long. Conduction rate? | {kAΔT ÷ d} W | d in mm → `mm-not-m` · × d → `multiplied` |
| `f-ht-rad` | 3 | `transfer-modes` | Application | e = {e}, A = {A} m², T = {T} K. Radiated power? | {σeAT⁴} W | T in °C → `celsius-for-kelvin` · e = 1 → `forgot-e` |
| `f-ht-steady` | 3 | `cooling-design` | Application | {P} W in, h = {h} W/°C, air {T_a} °C. Steady temperature? (number, °C) | {T_a + P ÷ h} | P ÷ h → `forgot-air` · T_a + Ph → `multiplied` |
| `f-gl-press` | 4 | `pressure-temperature` | Challenge | Set to {s} kPa gauge at {T₁} °C; now {T₂} °C, same place (air 93.28 kPa). Gauge? | {(s + 93.28) × T₂K ÷ T₁K − 93.28} kPa | gauge ratio → `gauge-in-gas-law` · no subtraction → `absolute-for-gauge` · s → `same-value` |
| `f-gl-moles` | 4 | `gas-law` | Application | {P} kPa absolute, {V} L, {T} °C. Moles? (number) | {PV ÷ RT} (Pa, m³, K) | kPa → `kpa-for-pa` · °C → `celsius-for-kelvin` |
| `f-gl-first` | 4 | `first-law` | Application | Q = {Q} J, W = {W} J (by the system). ΔE_int? | {Q − W} J | Q + W → `sign-slip` |
| `f-en-input` | 5 | `efficiency-limit` | Foundation | A rider gives {W} W at the cranks at 20%. Power used? | {W ÷ 0.20} W | × 0.20 → `multiplied` · the heat → `heat-for-input` |
| `f-en-heat` | 5 | `efficiency-limit` | Application | A {device} (F12) takes in {E} J. Heat? | {E(1 − Eff)} J | E × Eff → `work-for-heat` |
| `f-en-entropy` | 5 | `entropy` | Challenge | {Q} J flows from {T_h} K into {T_c} K. Total entropy change? | {Q ÷ T_c − Q ÷ T_h} J/K | sum → `sign-slip` · 0 → `conserved-entropy` |

**The rounds** (A10 computes every answer):

| ID | A | B | C | D |
|---|---|---|---|---|
| `f-rd-kelvin` | 520 K → 246.85 | 480 → 206.85 | 600 → 326.85 | 450 → 176.85 |
| `f-rd-fahr` | 180 °C → 356 | 120 → 248 | 250 → 482 | 95 → 203 |
| `f-rd-equil` | 45.2 @ 180, 41.4 @ 20 → 103.5 | 36.2 @ 160, 27.6 @ 15 → 97.27 | 54.2 @ 130, 45.0 @ 25 → 82.37 | 40.0 @ 200, 60.0 @ 20 → 92.0 |
| `f-sp-c` | 0.150 kg, 3,390 J, 50 °C → 452 | 0.080, 2,160, 30 → 900 | 0.200, 1,935, 25 → 387 | 0.050, 4,186, 20 → 4,186 |
| `f-sp-dt` | 5,000 J, 0.090 kg steel → 122.9 | 8,000, 0.120 steel → 147.5 | 4,000, 0.080 aluminium → 55.56 | 6,000, 0.110 copper → 140.9 |
| `f-sp-stop` | 14 m/s, 0.6, 0.100 kg → 130.1 | 16, 0.6, 0.120 → 141.6 | 10, 0.7, 0.080 → 96.79 | 18, 0.5, 0.110 → 162.9 |
| `f-ht-cond` | aluminium 50 mm², 80 °C, 20 mm → 44.0 W | steel 100, 120, 15 → 64.0 | aluminium 40, 150, 25 → 52.8 | stainless 200, 100, 10 → 28.0 |
| `f-ht-rad` | 0.5, 0.020, 500 K → 35.4 W | 0.6, 0.015, 600 → 66.1 | 0.4, 0.025, 450 → 23.3 | 0.5, 0.018, 550 → 46.7 |
| `f-ht-steady` | 900 W, 4.0, 10 °C → 235 | 700, 3.2, 5 → 223.8 | 1,200, 4.8, 15 → 265 | 600, 2.4, 0 → 250 |
| `f-gl-press` | 210 kPa, 20 → −5 °C → 184.1 | 160, 25 → 40 → 172.7 | 220, 18 → 35 → 238.3 | 180, 22 → 45 → 201.3 |
| `f-gl-moles` | 250 kPa, 6.0 L, 20 °C → 0.616 | 280, 7.5, 10 → 0.893 | 300, 5.0, 25 → 0.605 | 260, 8.0, 0 → 0.916 |
| `f-gl-first` | Q −120, W −300 → +180 J | +500, +150 → +350 | −200, −50 → −150 | +60, −110 → +170 |
| `f-en-input` | 220 W → 1,100 | 300 → 1,500 | 170 → 850 | 260 → 1,300 |
| `f-en-heat` | gasoline, 5,000 J → 3,500 | diesel, 4,000 → 2,600 | motor, 2,000 → 40.0 | rider, 3,000 → 2,400 |
| `f-en-entropy` | 800 J, 500 → 290 K → 1.16 J/K | 600, 450 → 280 → 0.810 | 1,200, 550 → 285 → 2.03 | 400, 400 → 270 → 0.481 |

`f-sp-c`'s answers are table values of c (F5), so they match the lesson's `sp-find-c` (452) and the worked example (900) by design; its numbers differ from both, and A10 exempts only it from those two checks. `rd-write`, `sp-write`, `ht-write`, `gl-write` and `en-write` are the unit's written answers, kept for the Heat Sheet.

## A8. Misconceptions

| Code | Misconception | Where it shows up | Feedback that fixes it |
|---|---|---|---|
| `same-value` | Repeats a given or earlier number | every lesson, final | "Something changed: work it through." |
| `heat-is-temperature` / `more-stuff-hotter` | Mixes up temperature, thermal energy and heat | L1 | "Temperature: how hot. Thermal energy: how much. Heat: energy moving." |
| `added-273` / `subtracted-273` / `forgot-32` / `inverted-scale` / `forgot-ratio` / `sign-slip` (scales) | Scale slips | L1, final | "K = °C + 273.15; °F = 1.8 × °C + 32." |
| `added-32-to-change` | Adds the offset to a temperature change | L1 | "In a change the offsets cancel: × 1.8 only." |
| `simple-average` | Averages temperatures without weighting | L1, final | "Weight each by its joules per degree." |
| `grams-for-kg` / `forgot-mass` / `forgot-dt` / `wrong-material` / `forgot-start` / `subtracted-start` / `kelvin-minus-celsius` | Q = mcΔT slips | L2, final | "Mass in kg; the right c; ΔT is a change; one scale throughout." |
| `inverse-flipped` | Thinks a bigger c means a bigger rise | L2 | "Bigger c, smaller rise for the same energy." |
| `forgot-half` / `forgot-square` / `forgot-root` | Kinetic-energy slips | L2, final | "KE = ½mv²." |
| `whole-energy` / `swapped-brakes` | Gives the whole energy to one brake, or the wrong share | L2, final | "Front 60%, rear 40% (model)." |
| `forgot-g` / `whole-speed` / `v-squared` / `forgot-drag` / `added-drag` / `forgot-time` | Steep-section slips | L2, L5 | "PE per second = mg × drop per second; drag power ½ρC_dAv³; brakes get what's left; energy = power × time." |
| `mode-mixup` | Confuses conduction, convection and radiation | L3 | "Touching: conduction. Flowing: convection. Light: radiation." |
| `mm2-not-m2` / `mm-not-m` / `ratio-upside-down` / `multiplied` | Conduction slips | L3, final | "Area in m², length in m; Q/t = kAΔT ÷ d." |
| `celsius-for-kelvin` / `forgot-e` / `linear-t4` / `squared-t4` | Radiation slips | L3, final | "Kelvin, to the fourth power, times e." |
| `forgot-air` / `added-air` / `wrong-speed` / `power-for-rate` | Convection and cooling-rate slips | L3, final | "Use T − T_air; the h for that speed; °C per second = W ÷ (J per °C)." |
| `mass-sets-steady` | Thinks a heavier ring settles cooler | L3 | "Mass slows the climb. Only h and P set the plateau." |
| `gauge-in-gas-law` / `kpa-for-pa` / `celsius-ratio` / `inverted-ratio` / `absolute-for-gauge` / `subtracted` / `forgot-cold` | Gas-law slips | L4, final | "Absolute pressure in Pa, temperature in K; subtract the outside air at the end." |
| `sign-slip` (first law, entropy) | Gets Q or W's sign wrong | L4, L5, final | "Heat in is +Q; work by the system is +W; heat leaving gives a negative ΔS." |
| `multiplied` / `inverted-rate` / `input-for-heat` / `heat-of-output` / `work-for-heat` / `heat-for-input` | Efficiency slips | L5, final | "Eff = out ÷ in; heat = in − out." |
| `wrong-height` | Uses an altitude for a drop | L5 | "Use the drop, 3,330 − 700." |
| `energy-lost` / `cold-flows-in` / `conserved-entropy` | Second-law misconceptions | L5, final | "Energy is conserved; it spreads out, heat flows hot to cold, and total entropy rises." |
| `wrong-unit` | Types a unit of the wrong kind | every quantity item | "That's a unit of {kind}. This answer is {kind}." |
| `no-unit` | Types no unit (explained, not counted) | every quantity item | "Add the unit (for example J)." |

## A9. Assessment and mastery

- **Final certification:** 15 questions, 3 per lesson, as listed in A7.
  - Four rounds, A to D, with new numbers. A student who fails a round gets the next.
  - **Pass: 12 of 15** right on the first try (80%), without the solution shown.
  - No final answer sits inside the window of a same-kind answer from its own lesson, no two same-kind answers in a round share a window, and no round repeats a worked example (A10; `f-sp-c` is exempt as noted in A7).
  - The final covers all five topics and 13 of the 15 skills. Not in it: `temperature-heat` and `second-law`, which are concept skills their lessons track (`rd-heat-def`, `rd-energy-vs-temp`, `rd-write`, `kc-rd-2`; `en-flow`, `en-back`, `en-write`, `kc-en-4`).
- **Mastery:**
  - a lesson is complete when every guided, check and practice question in it is answered (badge)
  - the unit is complete when all five badges are earned and the final is passed (**Heat Mechanic**)
  - like every Mathlete lab, it shows practice, first tries, hints and slips, and makes no mastery claim
- **The artifact: Heat Sheet.** One printable Letter page in black, from saved work with no recalculation:
  - **The race and the question,** with disclaimers 1, 3 and 5
  - **The limit:** the study's halt in °C and °F (`rd-k-c`), the pads' best grip (`rd-peak`), DOT 4 as context (`rd-c-k`, `rd-c-f`), with disclaimers 2 and 4
  - **One hard stop:** front energy (`sp-front`), ring rise and temperature (`sp-dt`, `sp-final`), steel vs aluminium vs water (`sp-al`, `sp-water`), the speed that reaches the halt (`sp-speed`)
  - **The steep section:** brake power (`sp-brake-p`), 20 s with no cooling (`sp-section`), the plateau and the bigger-area design (`ht-steady`, `ht-steady-big`), aluminium vs stainless arms (`ht-cond-ratio`)
  - **The tires:** at the start (`gl-top-gauge`) beside Unit 8's 206.0 kPa, and warm in the valley (`gl-warm`)
  - **One way:** the descent's energy (`en-pe`), what pedalling it up would cost (`en-food`, `en-heat`), the entropy change (`en-ds-total`), with disclaimer 6
  - **The mechanic's notes:** the five written answers
  - **Careers:** the three O*NET occupations (A4)
  - **Sources:** F1–F20 as cited

## A10. Answer keys (verified)

Every value in this spec was computed by the script in A10.1, run on 2026-12-14. The script:
- takes g from the kit's `kinematics.js` (`G` = 9.8) and the answer window from `quantity.js` (`windowOf`: ±1%, at least ±0.01)
- writes every formula out itself, independently of the kit module B2 asks for, so the implementer's tests can compare the two
- computes every key in A7, every practice sheet and every final round

```
node hot-rotor-keys.mjs "$PWD"          # run from the repository root; exit 0
Checks: 3337 passed, 0 failed.
```

**The script checks:**
- **The model:** KE 11,250 J; one stop warms the ring 149.3 °C; the centre holds 85–100% of the ring's J per °C; the steep section's brake power is 1,717 W; 20 s with no cooling passes the 550 K halt; the steady temperature is under the halt by less than 15 °C (and above DOT 4's dry minimum, which the lesson treats as context, A5); radiation at 550 K is under 10% of the front brake's power; the cold nearly cancels the altitude for the tire (within 5 kPa of 180); the start is below 0 °C; one stop from about 20 m/s reaches the halt.
- **Every number answer:** its value, that its three-figure rounding lands in its window, that every trap is outside it, and that each value a prompt shows rounded is within 1% of the exact value and gives a key inside the exact key's window.
- **The skills:** all 15 are practised, each item's skill belongs to its lesson's topic, the ids are unique and lowercase, and none is a shell route.
- **The practice spaces:** all five counts (at least 10), every value finite and positive, every rounding in its window, no trap in its window.
- **Every final round:** 15 items, 3 per lesson, 13 distinct skills; traps outside; no worked example repeated; no final answer in the window of a same-kind answer of its own lesson; no two same-kind answers in a round sharing a window.

**The brief's classroom numbers, recomputed:** KE 11,250 J and ΔT 149.3 °C (brief: ≈ 149); PE rate 1,922 W, drag 205 W, brakes 1,717 W (brief: 1.92 kW, 0.21 kW, about 1.7 kW); 550 K = 276.85 °C; the start at −6.57 °C and 67.31 kPa; 250 W → 1,250 W metabolic, 1,000 W heat. All agree.

**Numbers the spec adds or changes:**

| Brief | Spec uses | Why |
|---|---|---|
| "The spec computes it" (the tire at the start) | 248.5 kPa absolute, 181.2 kPa gauge | computed here; it corrects Unit 8's 206.0 kPa, which left out the cold (as Unit 8 said it would) |
| A2: the centre "modelled separately" | 0.046 kg of aluminium (41.4 J/°C) | F7's 146 g less the 100 g model ring |
| A5: "a model coefficient that rises with speed" | h = 0.8, 2.4, 4.0, 5.6 W/°C at 0, 5, 10, 15 m/s | chosen so the steep section settles just under 550 K; labelled a model value |
| A5: "a stated emissivity" | e = 0.50; the band 70–90 mm radius, both faces, 0.0201 m² | model values; no verified emissivity was in the brief |
| A4: rolling losses | left out | no rolling coefficient in the brief; leaving it out makes the brake power an upper estimate, and the lesson says so |
| (none) | the conduction path: 60 mm², 15 mm | model value |
| (none) | a 7.0 L tire; the valley's air 35 °C after the descent; final-round numbers | model values |

**Items checked by review rather than the script:** the written items and the wording of the choice items' wrong options (the script checks each choice id exists and practises its skill).

### A10.1 The script

```js
// Answer keys for the Physics Unit 9 spec (physics-u9-thermal-physics, "Hot Rotor").
// Run from the repository root:  node <path>/hot-rotor-keys.mjs "$PWD" [--show]
// Uses the kit's kinematics.js (G = 9.8) and quantity.js (windowOf: ±1%, at least ±0.01). Every thermal formula
// is written out here, independently of the kit module the spec asks for (B2), so the implementer's tests can
// compare the two.
const root = process.argv[2] || process.cwd();
const K = await import(root + '/learning-lab/lesson-kit/kinematics.js');
const Qk = await import(root + '/learning-lab/lesson-kit/quantity.js');
const g = K.G;                                                  // 9.8
let pass = 0, fail = 0;
const ok = (name, cond, detail) => { cond ? pass++ : fail++; if (!cond) console.log('FAIL  ' + name + (detail !== undefined ? '  -> ' + JSON.stringify(detail) : '')); };
const win = Qk.windowOf;
const inWin = (x, a) => Math.abs(x - a) <= win(a) + 1e-12;
const sig3 = x => Number(x.toPrecision(3));
const show = x => Number(x.toPrecision(4));
const VERBOSE = process.argv.includes('--show');

// ---------------- facts (brief F#) ----------------
const C = { steel: 452, al: 900, cu: 387, water: 4186 };        // J/(kg·°C) (F5)
const KC = { al: 220, steel: 80, stainless: 14 };               // W/(m·°C) (F10)
const SIGMA = 5.67e-8;                                          // (F11)
const R = 8.31;                                                 // J/(mol·K) (F8)
const ABS0 = 273.15;                                            // (F6)
const EFF = { rider: 0.20, gasoline: 0.30, diesel: 0.35, motor: 0.98 };   // (F12)
const CDA = 0.357;                                              // m² (F4)
const T_HALT_K = 550, T_PEAK_K = 408, DOT4_DRY = 230, DOT4_WET = 155;      // F2, F3, F9
const H_VAL = 700, H_TOP = 3330;                                // m (F17)
const P_VAL = 93.28, P_TOP = 67.31;                             // kPa, Glacier to Valley's NASA values (F17), shown to students

// ---------------- model values (A#) ----------------
const M = 100;                                                  // rider and bike, kg
const SPLIT = 0.6;                                              // front share (A3)
const M_RING = 0.100, M_CTR = 0.046;                            // kg steel ring (A2); aluminium centre (spec: 146 g − 100 g, F7)
const V_STOP = 15;                                              // m/s
const GRADE = 0.20, V_SEC = 10, T_SEC = 20;                     // the steep section (A4)
const RHO_AIR = 1.15;                                           // kg/m³ (U8)
const H_COOL = { 0: 0.8, 5: 2.4, 10: 4.0, 15: 5.6 };            // W/°C, the model cooling coefficient (A5)
const E_RING = 0.50;                                            // emissivity, model value (A5)
const R_OUT = 0.090, R_IN = 0.070;                              // m, the braking band (model)
const A_ARMS = 60e-6, D_ARMS = 0.015;                           // m², m: the conduction path to the centre (model)
const T_TENT = 20, SET = 180, V_TIRE = 0.0070, T_WARM = 35;     // °C, kPa gauge, m³ (7.0 L), °C (A6, model)

// ---------------- formulas (A5) ----------------
const cToK = c => c + ABS0, kToC = k => k - ABS0;
const cToF = c => 1.8 * c + 32, fToC = f => (f - 32) / 1.8;
const nasaT = h => 15.04 - 0.00649 * h;                          // °C (F17)
const heatQ = (m, c, dT) => m * c * dT;
const riseOf = (Q, m, c) => Q / (m * c);
const ke = (m, v) => 0.5 * m * v * v;
const mix = (C1, T1, C2, T2) => (C1 * T1 + C2 * T2) / (C1 + C2);
const sinOfGrade = gr => gr / Math.sqrt(1 + gr * gr);
const dragP = v => 0.5 * RHO_AIR * CDA * v ** 3;
const conduction = (k, A, dT, d) => k * A * dT / d;
const radiation = (e, A, Tk) => SIGMA * e * A * Tk ** 4;
const convection = (h, T, Tair) => h * (T - Tair);
const steady = (P, h, Tair) => Tair + P / h;
const atFixedV = (Pabs, T1c, T2c) => Pabs * cToK(T2c) / cToK(T1c);
const moles = (PkPa, Vm3, Tc) => PkPa * 1000 * Vm3 / (R * cToK(Tc));
const firstLaw = (Q, W) => Q - W;
const dS = (Q, Tk) => Q / Tk;

// ---------------- the model's numbers ----------------
const T_VAL = nasaT(H_VAL), T_TOP = nasaT(H_TOP);
const KE = ke(M, V_STOP), Q_FRONT = SPLIT * KE, Q_REAR = (1 - SPLIT) * KE;
const C_RING = M_RING * C.steel, C_CTR = M_CTR * C.al;
const DT_STOP = riseOf(Q_FRONT, M_RING, C.steel);
const sinT = sinOfGrade(GRADE), DROP = V_SEC * sinT;
const P_PE = M * g * DROP, P_DRAG = dragP(V_SEC), P_BRAKE = P_PE - P_DRAG, P_FRONT = SPLIT * P_BRAKE;
const Q_SEC = P_FRONT * T_SEC, DT_SEC = Q_SEC / C_RING;
const T_HALT_C = kToC(T_HALT_K);
const Q_TO_HALT = heatQ(M_RING, C.steel, T_HALT_C - T_VAL);
const V_TO_HALT = Math.sqrt(2 * Q_TO_HALT / (SPLIT * M));
const A_RING = 2 * Math.PI * (R_OUT ** 2 - R_IN ** 2);
const RAD_HALT = radiation(E_RING, A_RING, T_HALT_K);
const STEADY = steady(P_FRONT, H_COOL[10], T_VAL);
const P_ABS_TENT = SET + P_VAL, P_ABS_TOP = atFixedV(P_ABS_TENT, T_TENT, T_TOP), GAUGE_TOP = P_ABS_TOP - P_TOP;
const N_TIRE = moles(P_ABS_TENT, V_TIRE, T_TENT);
const GAUGE_WARM = atFixedV(P_ABS_TENT, T_TENT, T_WARM) - P_VAL;
const PE_DROP = M * g * (H_TOP - H_VAL);

ok('model: KE 11 250 J', Math.abs(KE - 11250) < 1e-9);
ok('model: one stop warms the ring about 149 °C', Math.abs(DT_STOP - 149.34) < 0.01, DT_STOP);
ok('model: the ring and centre hold similar energy per degree', C_CTR / C_RING > 0.85 && C_CTR < C_RING);
ok('model: steep section brake power about 1.72 kW', Math.abs(P_BRAKE - 1716.7) < 1, P_BRAKE);
ok('model: 20 s with no cooling passes the 550 K halt', T_VAL + DT_SEC > T_HALT_C);
ok('model: steady temperature just under the 550 K halt', STEADY < T_HALT_C && STEADY > T_HALT_C - 15, STEADY);
ok('model: steady temperature above DOT 4 dry minimum (context)', STEADY > DOT4_DRY);
ok('model: radiation small beside the brake power at 550 K', RAD_HALT < 0.1 * P_FRONT, RAD_HALT);
ok('model: cold nearly cancels the altitude for the tire', Math.abs(GAUGE_TOP - SET) < 5, GAUGE_TOP);
ok('model: the start is colder than the tent', T_TOP < 0 && T_TOP > -7);
ok('model: one-stop speed to the halt about 20 m/s', Math.abs(V_TO_HALT - 20.03) < 0.01, V_TO_HALT);

// ---------------- the question bank (A7): [id, lesson, skill, kind, key, traps, shown] ----------------
const Q = [];
const q = (id, lesson, skill, kind, key, traps = [], shown) => Q.push({ id, lesson, skill, kind, key, traps, shown });
const ch = (id, lesson, skill) => Q.push({ id, lesson, skill, kind: 'choice' });
const wr = (id, lesson, skill) => Q.push({ id, lesson, skill, kind: 'written' });

// Lesson 1: The Readout (temperature-and-heat)
q('rd-k-c', 1, 'temperature-scales', 'number', kToC(T_HALT_K), [[T_HALT_K + ABS0, 'added-273'], [T_HALT_K, 'same-value']]);
q('rd-peak', 1, 'temperature-scales', 'number', kToC(T_PEAK_K), [[T_PEAK_K + ABS0, 'added-273'], [T_PEAK_K, 'same-value']]);
q('rd-c-k', 1, 'temperature-scales', 'number', cToK(DOT4_DRY), [[DOT4_DRY - ABS0, 'subtracted-273'], [DOT4_DRY, 'same-value']]);
q('rd-c-f', 1, 'temperature-scales', 'number', cToF(DOT4_DRY), [[1.8 * DOT4_DRY, 'forgot-32'], [DOT4_DRY * 5 / 9 + 32, 'inverted-scale'], [fToC(DOT4_DRY), 'inverted-scale']]);
q('rd-start-k', 1, 'temperature-scales', 'number', cToK(T_TOP), [[ABS0 - T_TOP, 'sign-slip'], [T_TOP - ABS0, 'subtracted-273']], -6.57);
q('rd-start-f', 1, 'temperature-scales', 'number', cToF(-6.57), [[1.8 * -6.57, 'forgot-32'], [-6.57 * 5 / 9 + 32, 'inverted-scale']]);
q('rd-diff-k', 1, 'temperature-scales', 'number', 150, [[150 + ABS0, 'added-273']]);
q('rd-diff-f', 1, 'temperature-scales', 'number', 1.8 * 150, [[1.8 * 150 + 32, 'added-32-to-change'], [150, 'same-value']]);
ch('rd-heat-def', 1, 'temperature-heat');
ch('rd-energy-vs-temp', 1, 'temperature-heat');
ch('rd-equil', 1, 'thermal-equilibrium');
q('rd-equil-num', 1, 'thermal-equilibrium', 'number', mix(45.2, 150, 41.4, 20), [[(150 + 20) / 2, 'simple-average'], [150, 'same-value']]);
wr('rd-write', 1, 'temperature-heat');
q('kc-rd-1', 1, 'temperature-scales', 'number', kToC(300), [[300 + ABS0, 'added-273']]);
ch('kc-rd-2', 1, 'temperature-heat');
q('kc-rd-3', 1, 'temperature-scales', 'number', fToC(68), [[68 * 1.8 + 32, 'inverted-scale'], [68 - 32, 'forgot-ratio']]);
ch('kc-rd-4', 1, 'thermal-equilibrium');

// Lesson 2: One Hard Stop (specific-heat)
q('sp-ke', 2, 'braking-heat', 'energy', KE, [[0.5 * M * V_STOP, 'forgot-square'], [M * V_STOP ** 2, 'forgot-half']]);
q('sp-front', 2, 'braking-heat', 'energy', Q_FRONT, [[Q_REAR, 'swapped-brakes'], [KE, 'whole-energy']]);
q('sp-dt', 2, 'specific-heat', 'number', DT_STOP, [[Q_FRONT / (100 * C.steel), 'grams-for-kg'], [KE / C_RING, 'whole-energy'], [riseOf(Q_FRONT, M_RING, C.al), 'wrong-material']]);
q('sp-final', 2, 'specific-heat', 'number', 10.5 + DT_STOP, [[DT_STOP, 'forgot-start'], [DT_STOP - 10.5, 'subtracted-start']]);
q('sp-rear', 2, 'braking-heat', 'number', riseOf(Q_REAR, M_RING, C.steel), [[DT_STOP, 'swapped-brakes']]);
q('sp-al', 2, 'heat-capacity', 'number', riseOf(Q_FRONT, M_RING, C.al), [[DT_STOP, 'same-value'], [riseOf(Q_FRONT, M_RING, C.steel) * 900 / 452, 'inverse-flipped']]);
q('sp-water', 2, 'heat-capacity', 'number', riseOf(Q_FRONT, M_RING, C.water), [[DT_STOP, 'same-value']]);
q('sp-cap-ring', 2, 'heat-capacity', 'heat capacity', C_RING, [[C.steel, 'forgot-mass'], [M_RING * 1000 * C.steel, 'grams-for-kg']]);
q('sp-cap-ctr', 2, 'heat-capacity', 'heat capacity', C_CTR, [[C.al, 'forgot-mass'], [M_CTR * C.steel, 'wrong-material']]);
ch('sp-compare', 2, 'heat-capacity');
q('sp-find-c', 2, 'specific-heat', 'specific heat', 5650 / (0.250 * 50.0), [[5650 / 0.250, 'forgot-dt'], [5650 * 0.250 * 50, 'multiplied']]);
ch('sp-which', 2, 'specific-heat');
q('sp-to-halt', 2, 'specific-heat', 'energy', heatQ(M_RING, C.steel, T_HALT_C - 10.5), [[heatQ(M_RING, C.steel, T_HALT_C), 'forgot-start'], [heatQ(M_RING, C.steel, T_HALT_K - 10.5), 'kelvin-minus-celsius']], undefined);
q('sp-speed', 2, 'braking-heat', 'velocity', Math.sqrt(2 * 12000 / (SPLIT * M)), [[Math.sqrt(2 * 12000 / M), 'whole-energy'], [2 * 12000 / (SPLIT * M), 'forgot-root']]);
q('sp-drop', 2, 'braking-heat', 'power', M * g * 1.96, [[M * 1.96, 'forgot-g'], [M * g * V_SEC, 'whole-speed']]);
q('sp-drag', 2, 'braking-heat', 'power', P_DRAG, [[RHO_AIR * CDA * V_SEC ** 3, 'forgot-half'], [0.5 * RHO_AIR * CDA * V_SEC ** 2, 'v-squared']]);
q('sp-brake-p', 2, 'braking-heat', 'power', 1922 - 205, [[1922, 'forgot-drag'], [1922 + 205, 'added-drag']]);
q('sp-section', 2, 'braking-heat', 'number', SPLIT * 1717 * T_SEC / C_RING, [[1717 * T_SEC / C_RING, 'whole-energy'], [SPLIT * 1717 / C_RING, 'forgot-time']]);
wr('sp-write', 2, 'braking-heat');
q('kc-sp-1', 2, 'specific-heat', 'energy', heatQ(0.5, C.water, 10), [[heatQ(500, C.water, 10), 'grams-for-kg']]);
ch('kc-sp-2', 2, 'heat-capacity');
q('kc-sp-3', 2, 'specific-heat', 'number', riseOf(3000, 0.080, C.steel), [[3000 / (80 * C.steel), 'grams-for-kg']]);
ch('kc-sp-4', 2, 'braking-heat');

// Lesson 3: Cool Down (heat-transfer)
ch('ht-mode-pads', 3, 'transfer-modes');
ch('ht-mode-air', 3, 'transfer-modes');
ch('ht-mode-glow', 3, 'transfer-modes');
q('ht-cond-al', 3, 'cooling-factors', 'power', conduction(KC.al, A_ARMS, 100, D_ARMS), [[conduction(KC.al, 60, 100, D_ARMS), 'mm2-not-m2'], [conduction(KC.al, A_ARMS, 100, 15), 'mm-not-m']]);
q('ht-cond-ss', 3, 'cooling-factors', 'power', conduction(KC.stainless, A_ARMS, 100, D_ARMS), [[conduction(KC.al, A_ARMS, 100, D_ARMS), 'wrong-material']]);
q('ht-cond-ratio', 3, 'cooling-design', 'number', KC.al / KC.stainless, [[KC.stainless / KC.al, 'ratio-upside-down']]);
q('ht-rad', 3, 'transfer-modes', 'power', radiation(E_RING, A_RING, T_HALT_K), [[radiation(E_RING, A_RING, T_HALT_C), 'celsius-for-kelvin'], [radiation(1, A_RING, T_HALT_K), 'forgot-e']]);
q('ht-rad-double', 3, 'cooling-factors', 'number', 16, [[2, 'linear-t4'], [4, 'squared-t4']]);
q('ht-conv', 3, 'cooling-factors', 'power', convection(4.0, 200, 10.5), [[4.0 * 200, 'forgot-air'], [4.0 * (200 + 10.5), 'added-air']]);
q('ht-conv-slow', 3, 'cooling-factors', 'power', convection(2.4, 200, 10.5), [[convection(4.0, 200, 10.5), 'wrong-speed']]);
q('ht-rate', 3, 'cooling-factors', 'number', convection(4.0, 250, 10.5) / C_RING, [[convection(4.0, 250, 10.5), 'power-for-rate'], [4.0 * 250 / C_RING, 'forgot-air']]);
q('ht-steady', 3, 'cooling-design', 'number', steady(1030, 4.0, 10.5), [[1030 / 4.0, 'forgot-air'], [10.5 + 1030 * 4.0, 'multiplied']]);
q('ht-steady-big', 3, 'cooling-design', 'number', steady(1030, 5.0, 10.5), [[steady(1030, 4.0, 10.5), 'same-value'], [1030 / 5.0, 'forgot-air']]);
ch('ht-heavier', 3, 'cooling-design');
wr('ht-write', 3, 'cooling-design');
ch('kc-ht-1', 3, 'transfer-modes');
q('kc-ht-2', 3, 'cooling-factors', 'power', convection(3.0, 160, 10), [[3.0 * 160, 'forgot-air']]);
ch('kc-ht-3', 3, 'cooling-factors');
q('kc-ht-4', 3, 'cooling-factors', 'power', conduction(KC.steel, 1.0e-4, 50, 0.020), [[conduction(KC.steel, 1.0e-4, 50, 20), 'mm-not-m']]);

// Lesson 4: Cold Start (thermodynamics)
q('gl-abs', 4, 'gas-law', 'pressure', P_ABS_TENT, [[SET, 'same-value'], [SET - P_VAL, 'subtracted']]);
q('gl-moles', 4, 'gas-law', 'number', moles(273.3, V_TIRE, T_TENT), [[moles(273.3, V_TIRE, T_TENT) / 1000, 'kpa-for-pa'], [273.3e3 * V_TIRE / (R * T_TENT), 'celsius-for-kelvin'], [moles(SET, V_TIRE, T_TENT), 'gauge-in-gas-law']]);
q('gl-top-abs', 4, 'pressure-temperature', 'pressure', atFixedV(273.3, T_TENT, -6.57), [[273.3 * -6.57 / T_TENT, 'celsius-ratio'], [273.3 * cToK(T_TENT) / cToK(-6.57), 'inverted-ratio']]);
q('gl-top-gauge', 4, 'pressure-temperature', 'pressure', 248.5 - P_TOP, [[206.0, 'forgot-cold'], [248.5, 'absolute-for-gauge'], [SET * cToK(-6.57) / cToK(T_TENT), 'gauge-in-gas-law']]);
q('gl-warm', 4, 'pressure-temperature', 'pressure', atFixedV(273.3, T_TENT, T_WARM) - P_VAL, [[SET * cToK(T_WARM) / cToK(T_TENT), 'gauge-in-gas-law'], [273.3 * T_WARM / T_TENT - P_VAL, 'celsius-ratio'], [atFixedV(273.3, T_TENT, T_WARM), 'absolute-for-gauge']]);
ch('gl-why-k', 4, 'gas-law');
q('fl-ring', 4, 'first-law', 'energy', firstLaw(6750, 0), [[-6750, 'sign-slip']]);
q('fl-cool', 4, 'first-law', 'energy', firstLaw(-958, 0), [[958, 'sign-slip']]);
q('fl-spring', 4, 'first-law', 'energy', firstLaw(-10, -40), [[-50, 'sign-slip'], [50, 'sign-slip'], [-30, 'sign-slip']]);
ch('fl-tire', 4, 'first-law');
wr('gl-write', 4, 'pressure-temperature');
ch('kc-gl-1', 4, 'pressure-temperature');
q('kc-gl-2', 4, 'pressure-temperature', 'pressure', 200 * 330 / 300, [[200 * 300 / 330, 'inverted-ratio']]);
q('kc-gl-3', 4, 'first-law', 'energy', firstLaw(500, 200), [[700, 'sign-slip']]);
ch('kc-gl-4', 4, 'gas-law');

// Lesson 5: One Way Down (entropy)
q('en-pe', 5, 'efficiency-limit', 'energy', PE_DROP, [[M * (H_TOP - H_VAL), 'forgot-g'], [M * g * H_TOP, 'wrong-height']]);
q('en-food', 5, 'efficiency-limit', 'energy', 2.577e6 / EFF.rider, [[2.577e6 * EFF.rider, 'multiplied']]);
q('en-heat', 5, 'efficiency-limit', 'energy', 2.577e6 / EFF.rider - 2.577e6, [[2.577e6 / EFF.rider, 'input-for-heat']]);
q('en-input', 5, 'efficiency-limit', 'power', 250 / EFF.rider, [[250 * EFF.rider, 'multiplied']]);
q('en-body-heat', 5, 'efficiency-limit', 'power', 250 / EFF.rider - 250, [[250 / EFF.rider, 'input-for-heat'], [250 * 0.8, 'heat-of-output']]);
q('en-motor-heat', 5, 'efficiency-limit', 'power', 250 / EFF.motor - 250, [[250 * 0.02, 'heat-of-output'], [250 / EFF.motor, 'input-for-heat']]);
ch('en-why', 5, 'efficiency-limit');
ch('en-flow', 5, 'second-law');
ch('en-back', 5, 'second-law');
q('en-ds-ring', 5, 'entropy', 'heat capacity', dS(-1000, cToK(250)), [[1000 / cToK(250), 'sign-slip'], [-1000 / 250, 'celsius-for-kelvin']]);
q('en-ds-air', 5, 'entropy', 'heat capacity', dS(1000, cToK(10.5)), [[1000 / 10.5, 'celsius-for-kelvin'], [-1000 / cToK(10.5), 'sign-slip']]);
q('en-ds-total', 5, 'entropy', 'heat capacity', dS(1000, cToK(10.5)) - dS(1000, cToK(250)), [[dS(1000, cToK(10.5)) + dS(1000, cToK(250)), 'sign-slip'], [0, 'conserved-entropy']]);
ch('en-spread', 5, 'entropy');
wr('en-write', 5, 'second-law');
q('kc-en-1', 5, 'efficiency-limit', 'energy', 600 * EFF.gasoline, [[600 / EFF.gasoline, 'inverted-rate']]);
ch('kc-en-2', 5, 'entropy');
q('kc-en-3', 5, 'entropy', 'heat capacity', 600 / 300, [[600 * 300, 'multiplied']]);
ch('kc-en-4', 5, 'second-law');

// rounded values a prompt shows: [label, shown, exact]
const SHOWN = [['rd-start-k: −6.57 °C', -6.57, T_TOP], ['rd-equil-num: 45.2 J/°C', 45.2, C_RING], ['rd-equil-num: 41.4 J/°C', 41.4, C_CTR],
  ['sp-final: 10.5 °C', 10.5, T_VAL], ['sp-to-halt: 276.85 °C', 276.85, T_HALT_C], ['sp-speed: 12 000 J', 12000, Q_TO_HALT],
  ['sp-drop: 1.96 m/s', 1.96, DROP], ['sp-brake-p: 1922 W', 1922, P_PE], ['sp-brake-p: 205 W', 205, P_DRAG], ['sp-section: 1717 W', 1717, P_BRAKE],
  ['ht-steady: 1030 W', 1030, P_FRONT], ['ht-rate/fl-cool: 958 W', 958, convection(4.0, 250, T_VAL)],
  ['gl-moles: 273.3 kPa', 273.3, P_ABS_TENT], ['gl-top-gauge: 248.5 kPa', 248.5, P_ABS_TOP], ['en-food: 2.577 MJ', 2.577e6, PE_DROP],
  ['fl-ring: 6750 J', 6750, Q_FRONT]];
for (const [label, s, x] of SHOWN) ok('shown value within 1% of exact: ' + label, Math.abs(s - x) <= Math.abs(x) * 0.01 + 0.005, [s, x]);
// keys computed from shown values stay inside the exact key's window
const exactKeys = {
  'rd-start-k': cToK(T_TOP), 'sp-final': T_VAL + DT_STOP, 'sp-speed': V_TO_HALT, 'sp-drop': P_PE, 'sp-brake-p': P_BRAKE, 'sp-section': DT_SEC,
  'ht-steady': STEADY, 'gl-moles': N_TIRE, 'gl-top-abs': P_ABS_TOP, 'gl-top-gauge': GAUGE_TOP, 'gl-warm': GAUGE_WARM,
  'en-food': PE_DROP / EFF.rider, 'en-heat': PE_DROP / EFF.rider - PE_DROP, 'rd-equil-num': mix(C_RING, 150, C_CTR, 20),
  'sp-to-halt': Q_TO_HALT, 'fl-cool': -convection(4.0, 250, T_VAL),
};
for (const [id, x] of Object.entries(exactKeys)) { const it = Q.find(i => i.id === id); ok('shown-value key inside exact window: ' + id, inWin(it.key, x), [it.key, x]); }

const LESSON_TOPIC = { 1: ['temperature-heat', 'temperature-scales', 'thermal-equilibrium'], 2: ['specific-heat', 'braking-heat', 'heat-capacity'], 3: ['transfer-modes', 'cooling-factors', 'cooling-design'], 4: ['gas-law', 'pressure-temperature', 'first-law'], 5: ['second-law', 'efficiency-limit', 'entropy'] };
const ALL_SKILLS = Object.values(LESSON_TOPIC).flat();
ok('15 skills', ALL_SKILLS.length === 15);
for (const s of ALL_SKILLS) ok('skill practised: ' + s, Q.some(i => i.skill === s));
const ids = new Set();
for (const it of Q) {
  ok('id unique: ' + it.id, !ids.has(it.id)); ids.add(it.id);
  ok('id lowercase: ' + it.id, it.id === it.id.toLowerCase() && /^[a-z0-9-]+$/.test(it.id));
  ok('skill in lesson topic: ' + it.id, LESSON_TOPIC[it.lesson].includes(it.skill));
  ok('id is not a shell route: ' + it.id, !['start', 'board', 'missions', 'final', 'extension', 'report'].includes(it.id));
  if (it.key === undefined) continue;
  ok('finite key: ' + it.id, Number.isFinite(it.key));
  ok('3-figure rounding in window: ' + it.id, inWin(sig3(it.key), it.key), [sig3(it.key), it.key]);
  for (const [t, code] of it.traps) ok('trap outside window: ' + it.id + ' ' + code, !inWin(t, it.key), [t, it.key]);
}

// ---------------- practice sheets ----------------
const range = (a, b, s) => { const r = []; for (let x = a; x <= b + 1e-9; x += s) r.push(Math.round(x * 1000) / 1000); return r; };
const sheets = {};
sheets['p-rd-convert'] = [];
for (const c of range(0, 300, 20)) sheets['p-rd-convert'].push({ ask: `${c} °C → K`, key: cToK(c), traps: [[c - ABS0, 'subtracted-273']] });
for (const k of range(300, 600, 20)) sheets['p-rd-convert'].push({ ask: `${k} K → °C`, key: kToC(k), traps: [[k + ABS0, 'added-273']] });
for (const c of range(0, 300, 20)) sheets['p-rd-convert'].push({ ask: `${c} °C → °F`, key: cToF(c), traps: c ? [[1.8 * c, 'forgot-32']] : [] });
sheets['p-sp-stop'] = [];
for (const v of range(8, 18, 2)) for (const m of [0.080, 0.100, 0.120]) for (const s of [0.5, 0.6, 0.7])
  sheets['p-sp-stop'].push({ ask: `${v} m/s, ring ${m} kg, front ${s}`, key: s * ke(M, v) / (m * C.steel), traps: [[ke(M, v) / (m * C.steel), 'whole-energy'], [s * 0.5 * M * v / (m * C.steel), 'forgot-square']] });
sheets['p-ht-steady'] = [];
for (const P of range(400, 1200, 100)) for (const h of [2.4, 3.2, 4.0, 4.8]) for (const Ta of [0, 10, 20])
  sheets['p-ht-steady'].push({ ask: `${P} W, ${h} W/°C, air ${Ta} °C`, key: steady(P, h, Ta), traps: Ta ? [[P / h, 'forgot-air']] : [[Ta + P * h, 'multiplied']] });
sheets['p-gl-gauge'] = [];
for (const s of range(150, 230, 20)) for (const T1 of [15, 20, 25]) for (const T2 of [-10, -5, 0, 35, 45])
  sheets['p-gl-gauge'].push({ ask: `${s} kPa at ${T1} °C → ${T2} °C`, key: atFixedV(s + P_VAL, T1, T2) - P_VAL, traps: [[s * cToK(T2) / cToK(T1), 'gauge-in-gas-law'], [s, 'same-value']] });
sheets['p-en-entropy'] = [];
for (const Qh of range(200, 1000, 200)) for (const Th of [400, 450, 500, 550]) for (const Tc of [270, 280, 290])
  sheets['p-en-entropy'].push({ ask: `${Qh} J, ${Th} K → ${Tc} K`, key: Qh / Tc - Qh / Th, traps: [[Qh / Tc + Qh / Th, 'sign-slip'], [Qh / Th - Qh / Tc, 'sign-slip']] });
for (const [name, items] of Object.entries(sheets)) {
  ok('sheet count >= 10: ' + name, items.length >= 10, items.length);
  for (const it of items) {
    ok(name + ' finite: ' + it.ask, Number.isFinite(it.key) && it.key > 0, it.key);
    ok(name + ' rounding in window: ' + it.ask, inWin(sig3(it.key), it.key));
    for (const [t, code] of it.traps) ok(name + ' trap outside: ' + it.ask + ' ' + code, !inWin(t, it.key), [t, it.key]);
  }
}

// ---------------- final rounds ----------------
const F = [
  ['f-rd-kelvin', 1, 'temperature-scales', 'number', [520, 480, 600, 450].map(k => ({ given: `${k} K`, key: kToC(k), traps: [[k + ABS0, 'added-273']] }))],
  ['f-rd-fahr', 1, 'temperature-scales', 'number', [180, 120, 250, 95].map(c => ({ given: `${c} °C`, key: cToF(c), traps: [[1.8 * c, 'forgot-32'], [(c - 32) / 1.8, 'inverted-scale']] }))],
  ['f-rd-equil', 1, 'thermal-equilibrium', 'number', [[45.2, 180, 41.4, 20], [36.2, 160, 27.6, 15], [54.2, 130, 45.0, 25], [40.0, 200, 60.0, 20]].map(([a, b, c, d]) => ({ given: `${a} J/°C at ${b} °C + ${c} J/°C at ${d} °C`, key: mix(a, b, c, d), traps: [[(b + d) / 2, 'simple-average']] }))],
  ['f-sp-c', 2, 'specific-heat', 'specific heat', [[0.150, 3390, 50], [0.080, 2160, 30], [0.200, 1935, 25], [0.050, 4186, 20]].map(([m, Qq, dT]) => ({ given: `${m} kg, ${Qq} J, ${dT} °C`, key: Qq / (m * dT), traps: [[Qq / m, 'forgot-dt'], [Qq / dT, 'forgot-mass']] }))],
  ['f-sp-dt', 2, 'heat-capacity', 'number', [[5000, 0.090, 'steel'], [8000, 0.120, 'steel'], [4000, 0.080, 'al'], [6000, 0.110, 'cu']].map(([Qq, m, mat]) => ({ given: `${Qq} J, ${m} kg ${mat}`, key: riseOf(Qq, m, C[mat]), traps: [[Qq / (m * 1000 * C[mat]), 'grams-for-kg'], [riseOf(Qq, m, mat === 'steel' ? C.al : C.steel), 'wrong-material']] }))],
  ['f-sp-stop', 2, 'braking-heat', 'number', [[14, 0.6, 0.100], [16, 0.6, 0.120], [10, 0.7, 0.080], [18, 0.5, 0.110]].map(([v, s, m]) => ({ given: `${v} m/s, ${s}, ${m} kg`, key: s * ke(M, v) / (m * C.steel), traps: [[ke(M, v) / (m * C.steel), 'whole-energy'], [s * M * v * v / (m * C.steel), 'forgot-half']] }))],
  ['f-ht-cond', 3, 'cooling-factors', 'power', [['al', 50, 80, 20], ['steel', 100, 120, 15], ['al', 40, 150, 25], ['stainless', 200, 100, 10]].map(([mat, Amm, dT, dmm]) => ({ given: `${mat} ${Amm} mm², ${dT} °C, ${dmm} mm`, key: conduction(KC[mat], Amm * 1e-6, dT, dmm / 1000), traps: [[conduction(KC[mat], Amm * 1e-6, dT, dmm), 'mm-not-m'], [KC[mat] * Amm * 1e-6 * dT * dmm / 1000, 'multiplied']] }))],
  ['f-ht-rad', 3, 'transfer-modes', 'power', [[0.5, 0.020, 500], [0.6, 0.015, 600], [0.4, 0.025, 450], [0.5, 0.018, 550]].map(([e, A, T]) => ({ given: `e ${e}, ${A} m², ${T} K`, key: radiation(e, A, T), traps: [[radiation(e, A, kToC(T)), 'celsius-for-kelvin'], [radiation(1, A, T), 'forgot-e']] }))],
  ['f-ht-steady', 3, 'cooling-design', 'number', [[900, 4.0, 10], [700, 3.2, 5], [1200, 4.8, 15], [600, 2.4, 0]].map(([P, h, Ta]) => ({ given: `${P} W, ${h} W/°C, air ${Ta} °C`, key: steady(P, h, Ta), traps: Ta ? [[P / h, 'forgot-air'], [Ta + P * h, 'multiplied']] : [[Ta + P * h, 'multiplied']] }))],
  ['f-gl-press', 4, 'pressure-temperature', 'pressure', [[210, 20, -5], [160, 25, 40], [220, 18, 35], [180, 22, 45]].map(([s, T1, T2]) => ({ given: `${s} kPa gauge at ${T1} °C → ${T2} °C, air 93.28 kPa`, key: atFixedV(s + P_VAL, T1, T2) - P_VAL, traps: [[s * cToK(T2) / cToK(T1), 'gauge-in-gas-law'], [atFixedV(s + P_VAL, T1, T2), 'absolute-for-gauge'], [s, 'same-value']] }))],
  ['f-gl-moles', 4, 'gas-law', 'number', [[250, 6.0, 20], [280, 7.5, 10], [300, 5.0, 25], [260, 8.0, 0]].map(([P, L, T]) => ({ given: `${P} kPa abs, ${L} L, ${T} °C`, key: moles(P, L / 1000, T), traps: [[moles(P, L / 1000, T) / 1000, 'kpa-for-pa']].concat(T ? [[P * 1000 * L / 1000 / (R * T), 'celsius-for-kelvin']] : []) }))],
  ['f-gl-first', 4, 'first-law', 'energy', [[-120, -300], [500, 150], [-200, -50], [60, -110]].map(([Qq, W]) => ({ given: `Q ${Qq} J, W ${W} J`, key: firstLaw(Qq, W), traps: [[Qq + W, 'sign-slip']] }))],
  ['f-en-input', 5, 'efficiency-limit', 'power', [220, 300, 170, 260].map(W => ({ given: `${W} W at 20%`, key: W / EFF.rider, traps: [[W * EFF.rider, 'multiplied'], [W / EFF.rider - W, 'heat-for-input']] }))],
  ['f-en-heat', 5, 'efficiency-limit', 'energy', [['gasoline', 5000], ['diesel', 4000], ['motor', 2000], ['rider', 3000]].map(([d, E]) => ({ given: `${d} ${E} J`, key: E * (1 - EFF[d]), traps: [[E * EFF[d], 'work-for-heat']] }))],
  ['f-en-entropy', 5, 'entropy', 'heat capacity', [[800, 500, 290], [600, 450, 280], [1200, 550, 285], [400, 400, 270]].map(([Qq, Th, Tc]) => ({ given: `${Qq} J, ${Th} K → ${Tc} K`, key: Qq / Tc - Qq / Th, traps: [[Qq / Tc + Qq / Th, 'sign-slip'], [0, 'conserved-entropy']] }))],
];
// worked examples (A6), which no final round may repeat
const WORKED = ['350 K', '25 °C', '1350 J', '5070 J', '110 W', '300 W', '215 °C', '267.7 kPa', '0.401 mol', '150 J', '0.417 J/K'];
const workedKeys = [kToC(350), cToF(25), 1350 / (0.050 * 30), riseOf(5070, 0.1, C.steel), conduction(KC.al, 1e-4, 50, 0.010), convection(2.0, 160, 10), steady(600, 3.0, 15), atFixedV(250, 10, 30), moles(200, 0.005, 27), firstLaw(200, 50), 500 / 300 - 500 / 400, 0.3 * 1000];
ok('F covers 15 items, 3 per lesson', F.length === 15 && [1, 2, 3, 4, 5].every(l => F.filter(f => f[1] === l).length === 3));
ok('final covers 13 distinct skills', new Set(F.map(f => f[2])).size === 13, [...new Set(F.map(f => f[2]))].length);
for (let r = 0; r < 4; r++) {
  const round = F.map(([id, lesson, skill, kind, rows]) => ({ id, lesson, skill, kind, ...rows[r] }));
  const TABLE_ANSWER = ["f-sp-c"];  // its answer is a table value of c (F5): the numbers differ from every lesson item
  for (const it of round) {
    ok(`round ${'ABCD'[r]} ${it.id} finite`, Number.isFinite(it.key));
    ok(`round ${'ABCD'[r]} ${it.id} rounding`, inWin(sig3(it.key), it.key));
    for (const [t, code] of it.traps) ok(`round ${'ABCD'[r]} ${it.id} trap ${code}`, !inWin(t, it.key), [t, it.key]);
    if (!TABLE_ANSWER.includes(it.id)) for (const w of workedKeys) ok(`round ${'ABCD'[r]} ${it.id} not a worked example`, !inWin(w, it.key), [w, it.key]);
    if (!TABLE_ANSWER.includes(it.id))
      for (const other of Q.filter(o => o.lesson === it.lesson && o.kind === it.kind && o.key !== undefined))
      ok(`round ${'ABCD'[r]} ${it.id} not in window of ${other.id}`, !inWin(it.key, other.key) && !inWin(other.key, it.key), [it.key, other.key]);
  }
  for (const a of round) for (const b of round) if (a !== b && a.kind === b.kind)
    ok(`round ${'ABCD'[r]} ${a.id} vs ${b.id} windows apart`, !inWin(a.key, b.key), [a.key, b.key]);
}

if (VERBOSE) {
  console.log('MODEL');
  for (const [k, v] of Object.entries({ T_VAL, T_TOP, KE, Q_FRONT, Q_REAR, C_RING, C_CTR, DT_STOP, sinT, DROP, P_PE, P_DRAG, P_BRAKE, P_FRONT, Q_SEC, DT_SEC, T_HALT_C, Q_TO_HALT, V_TO_HALT, A_RING, RAD_HALT, STEADY, P_ABS_TENT, P_ABS_TOP, GAUGE_TOP, N_TIRE, GAUGE_WARM, PE_DROP })) console.log('  ' + k + ' = ' + show(v));
  console.log('BANK');
  for (const it of Q) if (it.key !== undefined) console.log(`  ${it.id}  ${show(it.key)}  (3 s.f. ${sig3(it.key)})` + (it.traps.length ? '  traps: ' + it.traps.map(([t, c]) => `${show(t)} ${c}`).join(' · ') : ''));
  console.log('WORKED');
  console.log('  ' + WORKED.map((w, i) => w + ' -> ' + show(workedKeys[i])).join(' | '));
  console.log('SHEETS');
  for (const [n, items] of Object.entries(sheets)) console.log(`  ${n}: ${items.length} items; first ${items[0].ask} = ${show(items[0].key)}; last ${items.at(-1).ask} = ${show(items.at(-1).key)}`);
  console.log('FINAL');
  for (const [id, , , , rows] of F) console.log(`  ${id}: ` + rows.map((x, r) => `${'ABCD'[r]} ${x.given} -> ${show(x.key)}`).join(' | '));
}
console.log(`Checks: ${pass} passed, ${fail} failed.`);
process.exit(fail ? 1 : 0);
```

### A10.2 The script's output

Run with `--show`, which also prints the model, every key with its traps, the worked examples, the sheets and the final rounds:

```
MODEL
  T_VAL = 10.5
  T_TOP = -6.572
  KE = 11250
  Q_FRONT = 6750
  Q_REAR = 4500
  C_RING = 45.2
  C_CTR = 41.4
  DT_STOP = 149.3
  sinT = 0.1961
  DROP = 1.961
  P_PE = 1922
  P_DRAG = 205.3
  P_BRAKE = 1717
  P_FRONT = 1030
  Q_SEC = 20600
  DT_SEC = 455.8
  T_HALT_C = 276.9
  Q_TO_HALT = 12040
  V_TO_HALT = 20.03
  A_RING = 0.02011
  RAD_HALT = 52.16
  STEADY = 268
  P_ABS_TENT = 273.3
  P_ABS_TOP = 248.5
  GAUGE_TOP = 181.2
  N_TIRE = 0.7853
  GAUGE_WARM = 194
  PE_DROP = 2577000
BANK
  rd-k-c  276.9  (3 s.f. 277)  traps: 823.1 added-273 · 550 same-value
  rd-peak  134.9  (3 s.f. 135)  traps: 681.1 added-273 · 408 same-value
  rd-c-k  503.1  (3 s.f. 503)  traps: -43.15 subtracted-273 · 230 same-value
  rd-c-f  446  (3 s.f. 446)  traps: 414 forgot-32 · 159.8 inverted-scale · 110 inverted-scale
  rd-start-k  266.6  (3 s.f. 267)  traps: 279.7 sign-slip · -279.7 subtracted-273
  rd-start-f  20.17  (3 s.f. 20.2)  traps: -11.83 forgot-32 · 28.35 inverted-scale
  rd-diff-k  150  (3 s.f. 150)  traps: 423.1 added-273
  rd-diff-f  270  (3 s.f. 270)  traps: 302 added-32-to-change · 150 same-value
  rd-equil-num  87.85  (3 s.f. 87.9)  traps: 85 simple-average · 150 same-value
  kc-rd-1  26.85  (3 s.f. 26.9)  traps: 573.1 added-273
  kc-rd-3  20  (3 s.f. 20)  traps: 154.4 inverted-scale · 36 forgot-ratio
  sp-ke  11250  (3 s.f. 11300)  traps: 750 forgot-square · 22500 forgot-half
  sp-front  6750  (3 s.f. 6750)  traps: 4500 swapped-brakes · 11250 whole-energy
  sp-dt  149.3  (3 s.f. 149)  traps: 0.1493 grams-for-kg · 248.9 whole-energy · 75 wrong-material
  sp-final  159.8  (3 s.f. 160)  traps: 149.3 forgot-start · 138.8 subtracted-start
  sp-rear  99.56  (3 s.f. 99.6)  traps: 149.3 swapped-brakes
  sp-al  75  (3 s.f. 75)  traps: 149.3 same-value · 297.4 inverse-flipped
  sp-water  16.13  (3 s.f. 16.1)  traps: 149.3 same-value
  sp-cap-ring  45.2  (3 s.f. 45.2)  traps: 452 forgot-mass · 45200 grams-for-kg
  sp-cap-ctr  41.4  (3 s.f. 41.4)  traps: 900 forgot-mass · 20.79 wrong-material
  sp-find-c  452  (3 s.f. 452)  traps: 22600 forgot-dt · 70630 multiplied
  sp-to-halt  12040  (3 s.f. 12000)  traps: 12510 forgot-start · 24390 kelvin-minus-celsius
  sp-speed  20  (3 s.f. 20)  traps: 15.49 whole-energy · 400 forgot-root
  sp-drop  1921  (3 s.f. 1920)  traps: 196 forgot-g · 9800 whole-speed
  sp-drag  205.3  (3 s.f. 205)  traps: 410.5 forgot-half · 20.53 v-squared
  sp-brake-p  1717  (3 s.f. 1720)  traps: 1922 forgot-drag · 2127 added-drag
  sp-section  455.8  (3 s.f. 456)  traps: 759.7 whole-energy · 22.79 forgot-time
  kc-sp-1  20930  (3 s.f. 20900)  traps: 20930000 grams-for-kg
  kc-sp-3  82.96  (3 s.f. 83)  traps: 0.08296 grams-for-kg
  ht-cond-al  88  (3 s.f. 88)  traps: 88000000 mm2-not-m2 · 0.088 mm-not-m
  ht-cond-ss  5.6  (3 s.f. 5.6)  traps: 88 wrong-material
  ht-cond-ratio  15.71  (3 s.f. 15.7)  traps: 0.06364 ratio-upside-down
  ht-rad  52.16  (3 s.f. 52.2)  traps: 3.349 celsius-for-kelvin · 104.3 forgot-e
  ht-rad-double  16  (3 s.f. 16)  traps: 2 linear-t4 · 4 squared-t4
  ht-conv  758  (3 s.f. 758)  traps: 800 forgot-air · 842 added-air
  ht-conv-slow  454.8  (3 s.f. 455)  traps: 758 wrong-speed
  ht-rate  21.19  (3 s.f. 21.2)  traps: 958 power-for-rate · 22.12 forgot-air
  ht-steady  268  (3 s.f. 268)  traps: 257.5 forgot-air · 4131 multiplied
  ht-steady-big  216.5  (3 s.f. 217)  traps: 268 same-value · 206 forgot-air
  kc-ht-2  450  (3 s.f. 450)  traps: 480 forgot-air
  kc-ht-4  20  (3 s.f. 20)  traps: 0.02 mm-not-m
  gl-abs  273.3  (3 s.f. 273)  traps: 180 same-value · 86.72 subtracted
  gl-moles  0.7853  (3 s.f. 0.785)  traps: 0.0007853 kpa-for-pa · 11.51 celsius-for-kelvin · 0.5172 gauge-in-gas-law
  gl-top-abs  248.5  (3 s.f. 249)  traps: -89.78 celsius-ratio · 300.5 inverted-ratio
  gl-top-gauge  181.2  (3 s.f. 181)  traps: 206 forgot-cold · 248.5 absolute-for-gauge · 163.7 gauge-in-gas-law
  gl-warm  194  (3 s.f. 194)  traps: 189.2 gauge-in-gas-law · 385 celsius-ratio · 287.3 absolute-for-gauge
  fl-ring  6750  (3 s.f. 6750)  traps: -6750 sign-slip
  fl-cool  -958  (3 s.f. -958)  traps: 958 sign-slip
  fl-spring  30  (3 s.f. 30)  traps: -50 sign-slip · 50 sign-slip · -30 sign-slip
  kc-gl-2  220  (3 s.f. 220)  traps: 181.8 inverted-ratio
  kc-gl-3  300  (3 s.f. 300)  traps: 700 sign-slip
  en-pe  2577000  (3 s.f. 2580000)  traps: 263000 forgot-g · 3263000 wrong-height
  en-food  12890000  (3 s.f. 12900000)  traps: 515400 multiplied
  en-heat  10310000  (3 s.f. 10300000)  traps: 12890000 input-for-heat
  en-input  1250  (3 s.f. 1250)  traps: 50 multiplied
  en-body-heat  1000  (3 s.f. 1000)  traps: 1250 input-for-heat · 200 heat-of-output
  en-motor-heat  5.102  (3 s.f. 5.1)  traps: 5 heat-of-output · 255.1 input-for-heat
  en-ds-ring  -1.911  (3 s.f. -1.91)  traps: 1.911 sign-slip · -4 celsius-for-kelvin
  en-ds-air  3.525  (3 s.f. 3.53)  traps: 95.24 celsius-for-kelvin · -3.525 sign-slip
  en-ds-total  1.614  (3 s.f. 1.61)  traps: 5.437 sign-slip · 0 conserved-entropy
  kc-en-1  180  (3 s.f. 180)  traps: 2000 inverted-rate
  kc-en-3  2  (3 s.f. 2)  traps: 180000 multiplied
WORKED
  350 K -> 76.85 | 25 °C -> 77 | 1350 J -> 900 | 5070 J -> 112.2 | 110 W -> 110 | 300 W -> 300 | 215 °C -> 215 | 267.7 kPa -> 267.7 | 0.401 mol -> 0.4009 | 150 J -> 150 | 0.417 J/K -> 0.4167
SHEETS
  p-rd-convert: 48 items; first 0 °C → K = 273.1; last 300 °C → °F = 572
  p-sp-stop: 54 items; first 8 m/s, ring 0.08 kg, front 0.5 = 44.25; last 18 m/s, ring 0.12 kg, front 0.7 = 209.1
  p-ht-steady: 108 items; first 400 W, 2.4 W/°C, air 0 °C = 166.7; last 1200 W, 4.8 W/°C, air 20 °C = 270
  p-gl-gauge: 75 items; first 150 kPa at 15 °C → -10 °C = 128.9; last 230 kPa at 25 °C → 45 °C = 251.7
  p-en-entropy: 60 items; first 200 J, 400 K → 270 K = 0.2407; last 1000 J, 550 K → 290 K = 1.63
FINAL
  f-rd-kelvin: A 520 K -> 246.9 | B 480 K -> 206.9 | C 600 K -> 326.9 | D 450 K -> 176.9
  f-rd-fahr: A 180 °C -> 356 | B 120 °C -> 248 | C 250 °C -> 482 | D 95 °C -> 203
  f-rd-equil: A 45.2 J/°C at 180 °C + 41.4 J/°C at 20 °C -> 103.5 | B 36.2 J/°C at 160 °C + 27.6 J/°C at 15 °C -> 97.27 | C 54.2 J/°C at 130 °C + 45 J/°C at 25 °C -> 82.37 | D 40 J/°C at 200 °C + 60 J/°C at 20 °C -> 92
  f-sp-c: A 0.15 kg, 3390 J, 50 °C -> 452 | B 0.08 kg, 2160 J, 30 °C -> 900 | C 0.2 kg, 1935 J, 25 °C -> 387 | D 0.05 kg, 4186 J, 20 °C -> 4186
  f-sp-dt: A 5000 J, 0.09 kg steel -> 122.9 | B 8000 J, 0.12 kg steel -> 147.5 | C 4000 J, 0.08 kg al -> 55.56 | D 6000 J, 0.11 kg cu -> 140.9
  f-sp-stop: A 14 m/s, 0.6, 0.1 kg -> 130.1 | B 16 m/s, 0.6, 0.12 kg -> 141.6 | C 10 m/s, 0.7, 0.08 kg -> 96.79 | D 18 m/s, 0.5, 0.11 kg -> 162.9
  f-ht-cond: A al 50 mm², 80 °C, 20 mm -> 44 | B steel 100 mm², 120 °C, 15 mm -> 64 | C al 40 mm², 150 °C, 25 mm -> 52.8 | D stainless 200 mm², 100 °C, 10 mm -> 28
  f-ht-rad: A e 0.5, 0.02 m², 500 K -> 35.44 | B e 0.6, 0.015 m², 600 K -> 66.13 | C e 0.4, 0.025 m², 450 K -> 23.25 | D e 0.5, 0.018 m², 550 K -> 46.7
  f-ht-steady: A 900 W, 4 W/°C, air 10 °C -> 235 | B 700 W, 3.2 W/°C, air 5 °C -> 223.8 | C 1200 W, 4.8 W/°C, air 15 °C -> 265 | D 600 W, 2.4 W/°C, air 0 °C -> 250
  f-gl-press: A 210 kPa gauge at 20 °C → -5 °C, air 93.28 kPa -> 184.1 | B 160 kPa gauge at 25 °C → 40 °C, air 93.28 kPa -> 172.7 | C 220 kPa gauge at 18 °C → 35 °C, air 93.28 kPa -> 238.3 | D 180 kPa gauge at 22 °C → 45 °C, air 93.28 kPa -> 201.3
  f-gl-moles: A 250 kPa abs, 6 L, 20 °C -> 0.6157 | B 280 kPa abs, 7.5 L, 10 °C -> 0.8925 | C 300 kPa abs, 5 L, 25 °C -> 0.6054 | D 260 kPa abs, 8 L, 0 °C -> 0.9163
  f-gl-first: A Q -120 J, W -300 J -> 180 | B Q 500 J, W 150 J -> 350 | C Q -200 J, W -50 J -> -150 | D Q 60 J, W -110 J -> 170
  f-en-input: A 220 W at 20% -> 1100 | B 300 W at 20% -> 1500 | C 170 W at 20% -> 850 | D 260 W at 20% -> 1300
  f-en-heat: A gasoline 5000 J -> 3500 | B diesel 4000 J -> 2600 | C motor 2000 J -> 40 | D rider 3000 J -> 2400
  f-en-entropy: A 800 J, 500 K → 290 K -> 1.159 | B 600 J, 450 K → 280 K -> 0.8095 | C 1200 J, 550 K → 285 K -> 2.029 | D 400 J, 400 K → 270 K -> 0.4815
Checks: 3337 passed, 0 failed.
```

## A11. Sources

The brief's verified facts used here (accessed 2026-12-14 unless shown):

| # | Used for | Source |
|---|---|---|
| F1–F4 | the study: its course, its 350–400 W tests, the 406–410 K peak, the 550 K halt, C_dA 0.357 m², where the heat leaves (every lesson) | I. Feier, J. Way, R. Redfield, "Bicycle Disc Brake Thermal Performance: Combining Dynamometer Tests, Bicycle Experiments, and Modeling", *Proceedings* 2020, 49(1), 100, MDPI: https://doi.org/10.3390/proceedings2020049100 (CC BY 4.0) |
| F5 | Q = mcΔT and specific heats (Lessons 1, 2) | OpenStax, *College Physics 2e*, §14.2: https://openstax.org/books/college-physics-2e/pages/14-2-temperature-change-and-heat-capacity |
| F6 | scales and thermal equilibrium (Lesson 1) | OpenStax, *College Physics 2e*, §13.1: https://openstax.org/books/college-physics-2e/pages/13-1-temperature |
| F7 | the two-part rotor (Lessons 2, 3) | one maker's floating 6-bolt rotor page: https://www.hopetech.com/products/brakes/discs/floating-6-bolt-rotor/ (no maker named in the lab) |
| F8 | the ideal gas law and the tire example (Lesson 4) | OpenStax, *College Physics 2e*, §13.3: https://openstax.org/books/college-physics-2e/pages/13-3-the-ideal-gas-law |
| F9 | DOT fluid minimum boiling points, as context (Lesson 1, Heat Sheet) | 49 CFR 571.116 (FMVSS No. 116), 2023 CFR, govinfo: https://www.govinfo.gov/content/pkg/CFR-2023-title49-vol6/xml/CFR-2023-title49-vol6-sec571-116.xml |
| F10 | conduction and conductivities (Lesson 3) | OpenStax, *College Physics 2e*, §14.5: https://openstax.org/books/college-physics-2e/pages/14-5-conduction |
| F11 | convection and radiation (Lesson 3) | OpenStax, *College Physics 2e*, §14.6: https://openstax.org/books/college-physics-2e/pages/14-6-convection ; §14.7: https://openstax.org/books/college-physics-2e/pages/14-7-radiation |
| F12 | efficiencies (Lesson 5) | OpenStax, *College Physics 2e*, §7.6: https://openstax.org/books/college-physics-2e/pages/7-6-conservation-of-energy |
| F14 | the first law (Lesson 4) | OpenStax, *College Physics 2e*, §15.1: https://openstax.org/books/college-physics-2e/pages/15-1-the-first-law-of-thermodynamics |
| F15 | the second law (Lesson 5) | OpenStax, *College Physics 2e*, §15.3: https://openstax.org/books/college-physics-2e/pages/15-3-introduction-to-the-second-law-of-thermodynamics-heat-engines-and-their-efficiency |
| F16 | entropy (Lesson 5) | OpenStax, *College Physics 2e*, §15.6: https://openstax.org/books/college-physics-2e/pages/15-6-entropy-and-the-second-law-of-thermodynamics-disorder-and-the-unavailability-of-energy |
| F17 | the race's altitudes, NASA's temperatures and Unit 8's air pressures (Lessons 1, 4, 5) | as recorded in `physics-u8-fluids-pressure-and-hydraulics.md` (F1–F3), accessed 2026-12-13 |
| F18–F20 | careers | O*NET OnLine: [17-2141.00](https://www.onetonline.org/link/summary/17-2141.00), [17-2131.00](https://www.onetonline.org/link/summary/17-2131.00), [49-3091.00](https://www.onetonline.org/link/summary/49-3091.00) |

F13 (OpenStax's Table 7.5, cycling power use) is the runner-up's fact and isn't used.

**Standards:** AP Physics 2 course page (https://apcentral.collegeboard.org/courses/ap-physics-2/course), NGSS [HS-PS3-4](https://www.nextgenscience.org/pe/hs-ps3-4-energy) and [HS-PS3-1](https://www.nextgenscience.org/pe/hs-ps3-1-energy), all read 2026-12-14.

**Reference text for the lab's `REFS`:** OpenStax *College Physics 2e*, chapters 13 (Temperature, Kinetic Theory, and the Gas Laws), 14 (Heat and Heat Transfer Methods) and 15 (Thermodynamics), cited only (CC BY-NC-SA 4.0: no text or figures copied), plus the Feier, Way and Redfield study. The implementer records the section links.

---

# PART B: IMPLEMENTATION REQUIREMENTS

## B1. Placement

- **Lab:** id `hot-rotor`, route `learning-lab/hot-rotor/`, on the kit's mission shell (`mountMissions`). Root class `.hr`. MTB styling.
- **Sport:** MTB (no `sport` field). It's listed first on the five MTB Physics Unit 9 topic pages and becomes the Unit 9 card on the Physics course page.
- **Home topic:** `phys1.specific-heat` (the brake-heat estimate is the unit's signature).
- **Each topic → its lesson route** (none is a shell route: `start`, `board`, `missions`, `final`, `extension`, `report`):

| Topic | Route |
|---|---|
| `phys1.temperature-and-heat` | `learning-lab/hot-rotor/#readout` |
| `phys1.specific-heat` | `#stop` |
| `phys1.heat-transfer` | `#cool` |
| `phys1.thermodynamics` | `#cold` |
| `phys1.entropy` | `#oneway` |

- **Topic hooks:** unchanged.
- **Glacier to Valley:** its report's "left for Unit 9" note links to Hot Rotor. Nothing else in it changes.

## B2. Reuse

- **The kit:** the mission shell (`missions.js`), `ask.js` question types (quantity, number, choice, written), hints, practice sheets, the final, the artifact and the report; `kinematics.js` (`G`); `controls.js`; `dom.js` (`el()`, `svg()`); `energybars.js` for the energy strips; the floating calculator; Lock In; Fresh start.
- **Kit change 1, `quantity.js`:** two new kinds; existing kinds, units and tests don't change.
  - **specific heat:** J/(kg·°C), J/(kg·K), J/kg/°C, J/kg/K, J kg⁻¹ K⁻¹, kJ/(kg·K)
  - **heat capacity:** J/K, J/°C, kJ/K, also used for entropy changes; KIND_WORDS "a heat capacity or entropy change (J/K)"
  - each gets a `KIND_WORDS` entry and a `KIND_EXAMPLES` entry that equals no lab's answer
  - "°C" and "K" on their own stay unknown units, so a temperature typed into a quantity box is `wrong-unit`; temperatures are number items (A7)
- **Kit change 2, a new pure module `lesson-kit/thermal.js`:**
  - constants: `ABS_ZERO_C` (−273.15), `SIGMA`, `R_GAS`, and OpenStax's `SPECIFIC_HEAT` and `CONDUCTIVITY` tables (F5, F10) as frozen objects
  - `cToK`, `kToC`, `cToF`, `fToC`, `changeCToF`, `heat` (Q = mcΔT), `riseFrom`, `specificHeatFrom`, `heatCapacity`, `equilibriumTemp`, `conductionRate`, `radiationPower`, `convectionPower`, `steadyTemp`, `coolingRate`, `pressureAtFixedVolume`, `moles`, `firstLaw`, `efficiency`, `heatFromEfficiency`, `entropyChange`
  - it names no lab (check-site) and gets its own unit test (`scripts/test-thermal.mjs`)
- **Lab-only logic (`logic/`):** the team bike's numbers (the ring, the centre, the split, the cooling coefficients, the tire), the steep section, the energy-packet simulation and the question bank. Glacier to Valley's NASA numbers are imported from `fluids.js` (`nasaTemperature`, `nasaPressure`), not copied.
- **Reference labs:** Glacier to Valley (the same team, mission shell, quantity kinds, the say() helper's narrow-space fix) and Speed Without Pedals (energy strips).

## B3. Interactive activity requirements

| Interactive | Controls (and keyboard) | Live updates | Computed from the model | Presets | Graded? | Reduced motion |
|---|---|---|---|---|---|---|
| **Readout bench** (L1) | a line across K / °C / °F scales, 250–600 K (drag, or arrow keys in 5 K steps); "let them swap" | the line crosses all three scales; landmarks named; two bars settling to one level | `thermal.js` | the study's halt; the pads' best grip; the start's air | no | static, with the end state drawn |
| **Stop bench** (L2) | speed 5–20 m/s; ring material; ring mass 0.060–0.150 kg; front share 50–70%; "stop" (button or Space); a "steep section" tab with a timer | energy bars; the ring's thermometer (unnumbered, with named marks) | `thermal.js` | 15 m/s steel 0.100 kg 60%; the steep section | no | static before/after |
| **Cooling bench** (L3) | airflow past the rotor 0 / 5 / 10 / 15 m/s (sets h only; brake power held at the section's 10 m/s value; brake off at 0) *(Addendum 1)*; centre aluminium / stainless; ring mass; "more fin area"; brake on/off | a temperature-time trace (gridlines every 50 °C and 10 s, the 550 K line dashed and named); three heat arrows sized to the model, unnumbered | `thermal.js` | the steep section at 10 m/s; the bigger-area design | no | the finished trace, drawn at once |
| **Lift bench** (L4) | altitude (valley / mid-station / start, or arrow keys); tire temperature −10 to 45 °C; first-law ledger: pick "ring" or "air spring" | absolute and outside bars; an unnumbered gauge needle and a ghost needle for "Unit 8's answer"; Q, W and ΔE arrows with direction words | `thermal.js`, `fluids.js` | tent; the start; back in the valley warm | no | static |
| **One-way bench** (L5) | "run", "run backwards", reset (buttons or Space) | packets spreading; a tries counter for "backwards"; the descent's energy strip; the efficiency strips | lab `logic/` (seeded random), `thermal.js` | 40 packets in the ring | no | a before/after pair, no animation |

Every drawing is from the model, and no drawing decides a result. **No bench prints a number a question asks for:** thermometers, bars, arrows and needles have no value labels; the readout bench shows ticks every 50 K, 50 °C and 100 °F only; the cooling trace's gridlines are every 50 °C and 10 s. Each bench states its model beside it, e.g. "Model rider and bike 100 kg · front 60% · steel ring 0.100 kg · cooling coefficient 4.0 W/°C at 10 m/s, a model value · all braking heat into the ring at first (an upper estimate) · g = 9.8 m/s²".

## B4. Progress, XP and reporting

- **Question kinds** (`hot-rotor:<kind>`, lowercase): every id in A7, the practice kinds `p-rd-convert`, `p-sp-stop`, `p-ht-steady`, `p-gl-gauge`, `p-en-entropy`, and the 15 final ids.
- **Skills:** each kind maps to the full skill id of its A7 "Skill" column (`phys1.<topic>.<skill>`).
- **Practice keys:** generated sheets get a question key (their numbers), so new numbers count as new questions.
- **`content/classes/activities.mjs`:** a `HOT_ROTOR` map and the activity entry (type `lab`, status `live`, access `public`, home `phys1.specific-heat`, route, summary, objectives, stages for the five routes, minutes '3½ hours (5 lessons)', tracking `{ gameId: 'hot-rotor', questions: HOT_ROTOR }`). Then `build-classes.mjs` and `build-catalog.mjs`.
- **`supabase/rewards.sql`:** a `reward_activities` row for `hot-rotor` ('Hot Rotor', 'lab', 'phys1'), and `('hot-rotor.final', 'hot-rotor', 'Hot Rotor: Heat Mechanic', array[the 15 final ids])` in `reward_assessments`.
- **`scripts/check-site.mjs`:** the `LABS` entry (`course: 'phys1'`), the B6 disclaimers, the topic → lesson link check for all five routes, the kit-coupling list, and `thermal.js` in the kit list.
- **Knowledge base:** `build-knowledge-base.mjs`, and a row in `curriculum/mtb-research/used-concepts.md` (brake heat on a long descent; the tire's cold start at the glacier; a descent's energy and the second law), marking Unit 9 covered.
- **The report:** accuracy by lesson, slips by misconception (grouped: scales · heat and Q = mcΔT · braking energy · conduction and radiation · convection and plateaus · gas law · first law · efficiency and entropy), the written answers, and buttons to revisit. Slips appear once, grouped.

## B5. Visual and accessibility requirements

- **Palette:** the site's dark lab palette. Heat is shown with words and shapes ("hotter", "cooler", arrow direction and size), never colour alone; any warm-to-cool gradient has labels at both ends.
- **Art:** original line drawings: a two-part rotor (ring, arms, centre), three thermometer scales, a slope with a rider silhouette, the cable car from Glacier to Valley, a tire, a fork's air spring, a box of energy packets. No photos and no brand names, so no licensing question.
- **Units in answer boxes:** each quantity box has a visible hint of the expected kind ("an energy, e.g. …"); each number box names its unit beside it ("°C", "K", "°F", "mol", "°C per second").
- Everything else per `teaching-framework.md` §5: keyboard, labels, `aria-live` feedback, reduced motion, 390 px with no sideways scroll (wide drawings scroll inside their own box, as in Glacier to Valley), 44 px targets, drawing labels at least 13 px at 390 px; each bench has a text description.

## B6. Disclaimers to enforce

check-site must find all six strings, word for word, in the lab (straight apostrophes):
1. "This lab works out where braking energy goes and how hot parts get. It isn't advice on how to brake or ride, and it never asks you to touch a brake after use."
2. "Never open, bleed or adjust a real brake from this lab; brake service belongs to a trained mechanic following the maker's instructions."
3. "Rotor masses, brake splits, cooling rates and tire pressures here are model numbers for physics. They aren't measurements of any product or recommended settings."
4. "The brake temperatures come from one published study on one bike and course. Real brakes, pads and fluids differ."
5. "The Megavalanche is a real race, named only to set the scene; the team and rider are fictional, and the lab has no connection to the race."
6. "The rider's efficiency here is a textbook's representative value, used for physics. It isn't training or health advice."

**Where:**
- Disclaimer 1: the opening screen, Lessons 2 and 3, and the Heat Sheet.
- Disclaimer 2: Lesson 1 (beside the brake-fluid items), Lesson 3 and the Heat Sheet.
- Disclaimer 3: the stop, cooling and lift benches, and the Heat Sheet.
- Disclaimer 4: Lesson 1, the cooling bench and the Heat Sheet; beside it, wherever DOT fluids appear: "The DOT numbers are a US motor-vehicle standard, used as context. Many mountain-bike brakes use mineral oil, for which it sets no boiling-point minimum." *(Addendum 1)*
- Disclaimer 5: the opening screen and the Heat Sheet.
- Disclaimer 6: Lesson 5 and the Heat Sheet.

## B7. Acceptance criteria

1. Every A10 value is recomputed by `scripts/test-hot-rotor.mjs` from the lab's model through `thermal.js`, and matches the A10.1 script's independent formulas.
2. Every question in every lesson, practice sheet and final round is well formed: it accepts its own answer (typed with a unit where it has one, and at its three-figure rounding), rejects every trap with the right code, and no trap sits in the answer's window.
3. Units: `sp-find-c` accepts 452 J/(kg·°C), 452 J/(kg·K) and 0.452 kJ/(kg·K); `sp-cap-ring` accepts 45.2 J/°C and 45.2 J/K; `en-ds-total` accepts 1.61 J/K; `sp-to-halt` accepts 12.0 kJ and 12 040 J; `en-pe` accepts 2.58 MJ; `fl-cool` accepts −958 J and -958 J; "149 °C" in a quantity box is `wrong-unit`. Every existing kind still parses as before ("6 mm" a length, "70 000 N/m" a stiffness).
4. `quantity.js`'s new kinds and `thermal.js` have unit tests, and every existing kit suite still passes.
5. All 15 unit skills are tracked: `questionKinds()` covers every skill in A2, and `activities.mjs` maps every kind.
6. The five MTB topic pages link to the five routes, Hot Rotor first; the Physics course page's Unit 9 card is Hot Rotor.
7. No bench shows a number a question asks for (B3), and no hint prints its own answer.
8. The six disclaimers and the DOT note appear where B6 says, and check-site enforces them.
9. The final: 15 items, four rounds with A10's numbers, pass at 12 of 15 first tries; the `hot-rotor.final` row lists the 15 ids.
10. The Heat Sheet prints on one Letter page in black from saved answers, with no recalculation.
11. The kit names no lab (check-site); no brand name appears anywhere in the lab, and the race and the study are named only as context and source.
12. `node scripts/check-site.mjs` and every offline suite pass.
13. Accessibility: every interactive works by keyboard; feedback is announced; reduced motion shows static frames; no sideways page scroll at 390 px; touch targets ≥ 44 px.

## B8. Non-goals

- **Not riding advice:** no braking technique, no "how long can you drag a brake", no target temperatures (disclaimer 1). The steep section is physics, never a recommendation.
- **Not mechanical advice:** no bleeding, fluid choice, pad choice or rotor choice; the DOT numbers are context, and no MTB fluid's boiling point is given (disclaimer 2; brief §11).
- **Not product claims:** no rotor, pad or fluid is rated or compared by name; the 146 g is one product's weight, used as a number (disclaimer 3).
- **Not training or health advice:** the rider's 20% is a textbook value (disclaimer 6).
- **Not about the race:** no results, times or tips for it; the team is fictional (disclaimer 5).
- **No heat engines' Carnot limit, phase changes or latent heat:** they're outside this unit's skills.
- **No hydraulic force chain or rotor geometry** (Glacier to Valley; Halfturn).

---

## Open questions for the owner (Gate B)

1. **The name:** "Hot Rotor", with the **Heat Sheet** artifact and the **Heat Mechanic** final badge. OK?
2. **New model values:** a 0.046 kg aluminium centre; cooling coefficients of 0.8, 2.4, 4.0 and 5.6 W/°C at 0, 5, 10 and 15 m/s; emissivity 0.50; a 60 mm², 15 mm conduction path; a 7.0 L tire. OK? (The coefficient was chosen so the steep section settles at 268 °C, just under the study's 550 K.)
3. **The steady temperature is above DOT 4's 230 °C dry minimum.** The lesson says that the ring isn't the fluid, and that the DOT standard is context only. OK, or should the model settle lower?
4. **The kit changes:** specific-heat and heat-capacity kinds in `quantity.js`, and a new `lesson-kit/thermal.js`. OK?
5. **The final covers 13 of 15 skills,** 3 per lesson, with a pass of 12 of 15. `temperature-heat` and `second-law` are concept skills, tracked in their lessons. OK?
6. **The Unit 9 card** on the Physics course page becomes Hot Rotor, and Glacier to Valley's "left for Unit 9" note links to it. OK?

---

## Addendum 1: review fixes (approved 2026-12-14)

**Approved in chat:** "approve all fixes, B1 option (a)". The fixes come from `lesson-specifications/reports/physics-u9-thermal-physics-review.md`.

The changed text above is marked *(Addendum 1)*.

**Spec changes:**

| Review # | Section | Change |
|---|---|---|
| B1 | A6 L3, B3 | The cooling bench's "speed" control becomes **airflow past the rotor** (0, 5, 10, 15 m/s). It sets h only. With the brake on, the brake power is held at the steep section's 10 m/s value, and the bench says so beside the control, so it isn't read as "ride faster to cool the brakes". At 0 m/s (no airflow: the bike is stopped) the brake is off. |
| I2 | A6 L5 | "A hot rotor never cools down by spinning the wheel faster" → "A hot rotor's heat never turns itself back into wheel speed." |
| I4 | A7 `en-flow`, `kc-en-4`, `en-spread` | Hints 1–2 no longer state the answer. |
| N1 | A6 L1, L2; A10.1 | The worked examples become 25 °C → 77 °F and a stop from 13 m/s (8,450 J, 5,070 J, 112.2 °C), so they no longer reuse `kc-rd-3` or a `p-sp-stop` row. A10.1's `WORKED` list was updated to match. A10.2 was re-run: one line changed, still `Checks: 3337 passed, 0 failed.` |
| N2 | A7 `ht-write` | The prompt asks which model design settles cooler on the model section, not which rotor to pick. |
| N4 | A4, B6 | DOT note: "…mineral oil, for which it sets no boiling-point minimum." (49 CFR 571.116 mentions mineral oil, but sets no boiling point for it.) |
| I3, N10 | A8 | **New codes:** `no-difference` (Scales), `capacity-mixup` (Heat), `estimate-direction` (Braking) and `cooling-factor-missed` (Convection and plateaus). They are used by `rd-equil`, `kc-rd-4`, `sp-compare`, `kc-sp-4` and `kc-ht-3`. |
| I3, N10 | A7 | **Per-option feedback** where the code's general message didn't fit: `kc-rd-4`, `kc-sp-4`, `rd-energy-vs-temp`, `gl-why-k`, `fl-tire`, `kc-gl-1` and `en-spread`. |
| N10 | A6 L5 | The second-law example avoids phase change: "A hot drink left on the table cools to the room; the room never heats it back up on its own." |
| N10 | A7 `gl-write` | The sample's last line is clearer. |

**Build-only fixes (no spec text changes):**

- **I1:** `en-motor-heat`'s hint 2 is restored to the spec's "255.1 W". Its 5.00 W trap gets its own feedback.
- **N3:** assumption codes in student text are replaced with words.
- **N5:** F7 is listed on the board, and F17's two sources are linked separately.
- **N6:** "An electric motor".
- **N7:** the Heat Sheet's labels say °C, and long digit runs are grouped for display.
- **N8:** the kit reads "J/kg°C", "J/kgK" and "per".
- **N9:** a scroll cue on the readout bench on phones.
- **N11:** "dry air 721 at constant volume".
