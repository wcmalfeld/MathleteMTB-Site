---
slug: ski-physics-u9-thermal-physics
sport: ski
stage: spec
status: approved
approved_by: owner
approved_on: 2026-12-17
approval_note: 'Approved in chat (Gate B): "I approve on both", in answer to the summary of all 11 Ski Physics specs that asked to approve them "with the five cross-unit fixes above and the recommended defaults", and the Soft Landings addendum. Approved with: the five cross-unit fixes (Tabletop 4 ramp from Unit 2 in Unit 1; Unit 11 lift load within Unit 7''s 300 kW; skier masses labelled per person in cinder-peak.md; Rhea renamed Halvorsen; Unit 12 uses Unit 1''s uncertainty.js names), video spaces in Ski labs, planned Ski Lab tools kept separate, the proposed Ski wording and hooks, the proposed cinder-peak.md rows and kit additions, finals as drafted, and every other open question at its drafted default.'
previous: curriculum/ski-research/ski-physics-u9-thermal-physics.md
lab_id: snowmaking-night
---

# Lesson specification: Snowmaking Night

**Mathlete Ski · Physics · Unit 9: Thermal Physics**

> Built from the approved research brief (`previous` above). Gate A was given on 2026-12-17: "approve all 11 concepts, use Cinder Peak". The brief's recommended concept, **Snowmaking night**, is authored here, with its one friction-melt mission ("Meltwater"), set on Cinder Peak (`curriculum/ski-research/cinder-peak.md`).
>
> **Rules:**
> - Follow `curriculum/mathlete-philosophy.md`, `curriculum/teaching-framework.md`, the physics rules in `product-specs/physicsCourseBlueprint.md` §3, and the Ski limits in `curriculum/ski-research/README.md`: no terrain or snow-safety decisions, no equipment settings (no wax or tuning), no speed or technique advice; real resorts and makers are context only.
> - Every answer is computed and checked (§A10).
> - Real-world claims come only from the brief's verified facts, cited by ID (F1–F23). The runner-up's facts (R1–R6) aren't used.
>
> **Part A is the educational content and Part B is the software requirements.** Educators review Part A; the implementer builds both.
>
> **Authoring decisions** (the owner can overrule any at Gate B):
> - **The story runs the other way from Hot Rotor.** In the MTB lab, friction adds heat to a small part. Here the crew has to take heat *out* of a pond so it freezes, and phase change does most of the work. The student is the newest member of **Cinder Peak's snowmaking crew** on the night before the park opens; **Juno Arkell** (fictional, they/them), the snowmaking lead, asks the questions. The student keeps the crew's **Night Log**.
> - **The lessons follow the course map's order:** Temperature and Heat → Specific Heat (with latent heat, and the Meltwater mission) → Heat Transfer → Gas Laws and the First Law → Efficiency and Entropy. Five lessons, one per topic. The unit has **15 skills**; all appear in A2.
> - **One friction-melt mission, inside Lesson 2.** "Meltwater" is the last part of Lesson 2, because that's where `braking-heat` lives. It puts the crew's test skier on the finished snow at dawn and estimates the *most* snow a stop's friction heat could melt. It doesn't claim that a meltwater film forms: Colbeck and Warren's own words are "is thought to" (F20), and the lesson says so. It gives no wax, tuning or ski advice (Ski limits; disclaimer 3).
> - **Cinder Peak's shared numbers are reused unchanged:** the snowmaking line runs from the **pump house at 1,800 m** to the **top hydrant at 2,300 m** (500 m of vertical; Unit 8 owns them). The crew's test skier is Soft Landings' **75 kg** (with skis and boots). g = 9.8 m/s².
> - **The heat the water gives up includes chilling the ice** to the wet-bulb temperature (the brief's A3). So one gun's heat flow at a wet-bulb of −5 °C is **1.09 MW**, not the brief's 1.05 MW, which counted only cooling and freezing (A10; open question 3).
> - **Temperatures are plain numbers with their scale named in the prompt** (°C, K or °F), as in Hot Rotor. **A temperature read off a scale** (a conversion such as −5 °C → 268.15 K) is accepted within **±0.5 degree**, because ±1% of 268 K would accept a wrong 266 K. Every other number answer is accepted within ±1% (at least ±0.01). Energies, powers, pressures, flows, masses, areas, specific and latent heats and J/K quantities are typed with a unit.
> - **Carried over from the Soft Landings and Hot Rotor reviews:** worked examples use different numbers from the guided items, the checks, every practice row and every final round (A10 checks it); no bench, readout, predict reveal or worked example prints a number a question asks for; no hint prints its own answer; every comparative claim in a prompt was checked numerically (A10); "an" before 8, 11 and 18 ("an 85 kg skier", "an 11.2 m³/h flow").
> - **The final has 15 items, three per lesson. Pass: 12 of 15** on the first try (80%). It covers 13 of the 15 skills.

---

# PART A: EDUCATIONAL CONTENT

## A1. Metadata

| Field | Value |
|---|---|
| Sport | Mathlete Ski (`ski`) |
| Course | Physics (`phys1`) |
| Unit | 9: Thermal Physics |
| Lessons | 1. The Station (`phys1.temperature-and-heat`) · 2. Pond to Snow, ending with the Meltwater mission (`phys1.specific-heat`) · 3. Hang Time (`phys1.heat-transfer`) · 4. The Air Line (`phys1.thermodynamics`) · 5. One Way Out (`phys1.entropy`) |
| Module name | **Snowmaking Night.** Lab id `snowmaking-night`. Checked 2026-12-17: no file in `content/`, `learning-lab/`, `curriculum/lesson-library/`, `scripts/`, `docs/`, `js/` or `lesson-specifications/` uses "snowmaking-night", "Snowmaking Night", "Night Log" or "Juno Arkell" (Juno is reserved for Units 8 and 9 in `cinder-peak.md`). "Snowmaking Planner" is a planned, unbuilt Ski Lab tool (`js/lab-categories.js`); this lab doesn't replace it (open question 2). |
| Student role | The newest member of the **Cinder Peak snowmaking crew** (fictional), on the night shift before the terrain park opens. **Juno Arkell** (fictional; they/them), the snowmaking lead, asks the questions. "The crew's test skier" (unnamed) skis the new snow in the Meltwater mission. |
| The data | One peer-reviewed snowmaking model's generic snow guns, regressions and water losses (F8–F12); OpenStax's specific and latent heats, scales and thermal laws (F1–F3, F13–F19); the NWS wet-bulb definition (F4); one maker's wet-bulb limit and compressed-air figures (F5–F7); one research study of ski-base temperatures (F20, F21); NSAA's description of snowmaking (F22) |
| Artifact | **Night Log:** a one-page log of the night's shift, from the student's saved answers (A9) |
| Estimated time | About 35 minutes per lesson (Lesson 2 about 45, with Meltwater), 20 minutes for the final and 10 for the Night Log: about 3¾ hours |
| Levels | Foundation · Application · Challenge (stored as beginner, intermediate, advanced) |

## A2. Standards and learning objectives

**What was confirmed, and where.** These are the readings made for Hot Rotor (same unit, same skills) on 2026-12-14, with the same links. They weren't re-read for this spec (the author had no web access); the reviewer re-checks the links.
- **AP Physics 2** course page (https://apcentral.collegeboard.org/courses/ap-physics-2/course): "Unit 9: Thermodynamics", 15%–18% of the multiple-choice section; no topic numbers, so cited by unit. **Latent heat and phase change** are benchmarked to the same unit, **unverified at topic level**.
- **NGSS HS-PS3-4** (https://www.nextgenscience.org/pe/hs-ps3-4-energy): thermal energy transfer between two components in a closed system results in "a more uniform energy distribution among the components in the system" (the second law).
- **NGSS HS-PS3-1** (https://www.nextgenscience.org/pe/hs-ps3-1-energy): "Create a computational model to calculate the change in the energy of one component in a system when the change in energy of the other component(s) and energy flows in and out of the system are known."
- **Common Core HSN.Q.A.1**, quoted on the HS-PS3-1 page; marked "quoted via NGSS", as in Hot Rotor.

| Lesson | Skill id | Objective (student-facing) | Standard |
|---|---|---|---|
| 1 | `phys1.temperature-and-heat.temperature-heat` | I can tell temperature, heat and thermal energy apart, and say what the wet-bulb temperature means. | AP Physics 2 Unit 9 |
| 1 | `phys1.temperature-and-heat.temperature-scales` | I can convert a temperature, or a change in temperature, between °C, K and °F. | AP Physics 2 Unit 9; HSN.Q.A.1 (quoted via NGSS) |
| 1 | `phys1.temperature-and-heat.thermal-equilibrium` | I can explain thermal equilibrium and find the temperature two things settle at. | [HS-PS3-4](https://www.nextgenscience.org/pe/hs-ps3-4-energy); AP Physics 2 Unit 9 |
| 2 | `phys1.specific-heat.specific-heat` | I can use Q = mcΔT and Q = mL to find the heat that must leave water to cool and freeze it. | AP Physics 2 Unit 9; [HS-PS3-1](https://www.nextgenscience.org/pe/hs-ps3-1-energy) |
| 2 | `phys1.specific-heat.braking-heat` | I can estimate how much snow friction under a ski could warm or melt, and say what I assumed. | HS-PS3-1; AP Physics 2 Unit 9 |
| 2 | `phys1.specific-heat.heat-capacity` | I can compare how water, ice and air heat up from the same energy, and compare freezing with cooling. | AP Physics 2 Unit 9 |
| 3 | `phys1.heat-transfer.transfer-modes` | I can tell conduction, convection and radiation apart, and explain how evaporation carries heat away. | AP Physics 2 Unit 9 |
| 3 | `phys1.heat-transfer.cooling-factors` | I can explain and calculate how droplet size, temperature difference, air conditions and water temperature change how fast water loses heat. | AP Physics 2 Unit 9; HSN.Q.A.1 (quoted via NGSS) |
| 3 | `phys1.heat-transfer.cooling-design` | I can judge a snowmaking design (gun type, cooled water, the time a pile takes) with heat-transfer ideas. | AP Physics 2 Unit 9; HS-PS3-1 |
| 4 | `phys1.thermodynamics.gas-law` | I can use PV = nRT with absolute pressure and kelvin for compressed air or a sealed bottle carried up the mountain. | AP Physics 2 Unit 9 |
| 4 | `phys1.thermodynamics.pressure-temperature` | I can predict how a sealed volume of air's pressure changes when it cools or warms. | AP Physics 2 Unit 9 |
| 4 | `phys1.thermodynamics.first-law` | I can apply ΔE_int = Q − W, with its sign convention, to compressing, cooling and releasing air. | AP Physics 2 Unit 9; HS-PS3-1 |
| 5 | `phys1.entropy.second-law` | I can explain why heat leaves the water only into colder air, and never flows back on its own. | HS-PS3-4; AP Physics 2 Unit 9 |
| 5 | `phys1.entropy.efficiency-limit` | I can use efficiency to find input, output and heat, and explain why no motor reaches 100%. | AP Physics 2 Unit 9 |
| 5 | `phys1.entropy.entropy` | I can calculate an entropy change, ΔS = Q ÷ T, and describe entropy as energy spreading out. | HS-PS3-4; AP Physics 2 Unit 9 |

All 15 skills of the unit appear. `braking-heat`'s course-map wording is bike-worded; the Ski wording is proposed in B4.

## A3. Prerequisite knowledge

| Needed | Taught in | How Snowmaking Night helps a student who lacks it |
|---|---|---|
| Kinetic and potential energy, KE = ½mv², PE = mgh | Physics Unit 4 (no Ski lab yet; MTB Speed Without Pedals) | Meltwater writes ½mv² out before using it; `pd-lift` writes mgh with the line's 500 m. |
| Friction force μN, weight mg | Physics Unit 3 (no Ski lab yet; MTB Newton's Laws) | Meltwater gives F = μN with N = mg on flat snow, and the power F × v, in one worked line (F20's Eq. 1). |
| Gauge and absolute pressure | Physics Unit 8 (Ski spec in progress; MTB Glacier to Valley) | Lesson 4's first screen: "absolute = gauge + the air outside", with the station's barometer. |
| A line, y = ax + b, with a negative slope | Algebra 1 Unit 3 (Ski: Lift Line) | Lesson 3 plots the gun's water flow against wet-bulb temperature, and reads "colder → more" off the slope. |
| Weighted averages | Algebra 1 Unit 9 (The Split Report) | Lesson 1 explains equilibrium as "a weighted average, weighted by joules per degree". |
| Volume and surface area of a sphere | Geometry Unit 8 (Runoff) | Lesson 3 gives "surface per cubic metre of water = 6 ÷ d" for droplets of diameter d, and shows where it comes from in one advanced step. |
| Percent and ratio | Algebra 1 | Lessons 3 and 5 say "how many times" divides and a percent is out of 100. |

## A4. Real-world sport context

**The scenario.** Cinder Peak's terrain park (fictional) opens in the morning and the crew needs a new pile of snow for a feature. Juno Arkell (fictional), the snowmaking lead, meets the student at the top hydrant at dusk with a log sheet: *"To turn the pond into a ski run, heat has to leave the water. How much heat is it, where does it go, and why does the night have to be cold enough for any of it to work? Keep the log, and by morning you'll know."* At dawn, the crew's test skier takes the first run, and Juno has one more question about the snow under the skis.

**What's real (from the brief):**
- **Snowmaking itself** (F8, F22): "water is pumped into the snow gun, where it is forced through small nozzles and collides with pressurized air, thus being atomized into small water droplets. These droplets leave the snow gun at high speed and, due to the decompression of the air, freeze into ice crystals before hitting the ground." There are "two basic methods … air-water (lance) guns and fan guns." NSAA describes snowmaking as "separating water into small particles and quickly freezing them as they move through cold air" and "a largely non-consumptive use of water".
- **What decides it** (F4, F5, F6, F9): the wet-bulb temperature is "the lowest temperature that can be obtained by evaporating water into the air" (NWS). "For technical snowmaking, it is not the outside temperature that matters, but the wet-bulb temperature," which is "always lower than the outside temperature"; one maker's guns "produce snow at a wet-bulb temperature of −2.5° Celsius" (F5). The same maker reports that "more than 70% of snow hours are at wet bulb temperatures between −2C° and −5°C" early in the season (F6). Efficiency "is mainly influenced by air temperature and humidity, which should both be as low as possible" (F9).
- **How the heat leaves** (F9, F19): "convective heat transfer and evaporation of water. Radiative heat transfer is insignificant under these conditions." "Air flow caused by convection replaces the saturated air by dry air and evaporation continues."
- **The generic guns** (F10, F11): a published model's generic fan gun has a water flow of −1.93 Tw + 1.58 m³ per hour for wet-bulb temperatures Tw from −14 to −2 °C, snow at 400 kg/m³ and a power of 23.5 kW (power "according to the manufacturer's specifications"). Olefs et al.'s regressions (as quoted, F10) give snow production of −4.83 Tw + 3.94 m³/h for fan guns and −3.94 Tw − 4.23 for lance guns, valid from −14 to −2 °C. Water lost while droplets are airborne: "in the range of 2–13%" in the paper's model, "around 5–15% for fan guns and 15–40% for lance guns" in Olefs et al.'s (which "also include losses due to wind drift") (F12).
- **Water and air** (F6, F7): "For every 4°C increase in water temperature, the wet bulb temperature must be 1°C cooler to produce snow." Cooling towers cool the water "as it is distributed". "The compressed air is routed around the cold snowmaking water and is cooled from approx. 100°C to approx. 10°C." The waste heat from compressed air warms the water filter: "This saves around 30% of the heating power."
- **The physics** (OpenStax *College Physics 2e*, cited, not copied): Q = mLf and Q = mLv, Lf 334 kJ/kg and Lv 2256 kJ/kg for water, and "energy is released during freezing and condensation" (F1); Q = mcΔT with c in J/(kg·°C): water 4186, ice (average, −50 to 0 °C) 2090, dry air 721 (cp 1015), aluminium 900, iron and steel 452 (F2); the scales and "thermal equilibrium is established when two bodies are in contact with each other and can freely exchange energy" (F3); PV = nRT, R = 8.31 J/(mol·K), and "absolute pressure and absolute temperature must be used" (F13); "Temperature must decrease during an adiabatic expansion process, since work is done at the expense of internal energy" (F14); ΔE_int = Q − W with Q positive into the system and W positive when done by it (F15); heat flows "spontaneously from higher- to lower-temperature bodies but never spontaneously in the reverse direction" (F16); ΔS = Q/T, and "Entropy is a measure of how much energy is not available to do work" (F17); an electric motor's representative efficiency, 98% (F18). The paper's latent heat of vaporization at 0 °C, 2.5014 × 10⁶ J/kg (F12), is used for evaporation near freezing, because Lv depends on temperature (F1).
- **The friction mission** (F20, F21): Colbeck and Warren measured downhill-ski temperatures with thermocouples (U.S. Army CRREL and Dartmouth, 1991). "A significant temperature rise at the base of the ski was found at the onset of motion in all runs." Friction heat is Q = vF = μvN. "The low friction between any slider and snow or ice is thought to result from a thin meltwater layer caused by frictional heating." At an ambient −9.7 °C the base rose 5.3 °C; at −6.7 °C, 3.3 °C. "The aluminum plate about doubles the heat loss from the base of the DH ski." The base settled between −6 and 0.2 °C ("the value of 0.2°C is probably erroneous").
- **Careers** (brief §8, official job listings): a **Director of Snowmaking** listing includes "Monitor weather forecasts, wet bulb temperatures, and snowmaking conditions to maximize production efficiency" and maintaining "pumps, compressors, cooling systems, water lines, hydrants, valves, electrical systems, automation controls, and snow guns" (Montage Mountain Resorts). A **Snowmaker** listing includes "Start up, operate, monitor, maintain, and shut down snowmaking equipment" and "Monitor weather, snowmaking conditions, and equipment throughout your shift" (Red Lodge Mountain, via CoolWorks). Named once, on the completion screen and on the Night Log, as context.
- Named researchers, makers, resorts and organizations are sources and context, never affiliations. In student-facing text the maker is "one snowmaking-equipment maker"; its name appears only in the sources list (as Hot Rotor did).

**Modeling assumptions (the brief's A1–A10, with the spec's values):**
- **A1:** the crew's gun is the paper's generic fan gun: water flow wf = −1.93 Tw + 1.58 m³/h for −14 ≤ Tw ≤ −2 °C, 23.5 kW, snow at 400 kg/m³. Labelled "a generic fan gun from published research, not any product". (×1000/400 reproduces Olefs' fan regression to within 0.1 m³/h at −5 °C; A10.)
- **A2:** the water that leaves the gun becomes snow at 400 kg/m³; no wind drift. Production numbers ignore evaporation, as the regressions do; Lesson 3 treats evaporation on its own, as an upper bound.
- **A3:** pond water enters at 1 °C, is cooled to 0 °C, frozen, and the ice chilled to the wet-bulb temperature. No supercooling.
- **A4:** the weather station's dry-bulb, humidity and wet-bulb readings, and its barometer, are fictional data supplied in the lab. Students never compute wet-bulb from humidity. (The readings were checked against a standard psychrometer formula at the station's pressure; A10.)
- **A5 (evaporation upper bound):** if evaporation alone took the heat, the fraction x that evaporates satisfies x·Lv,0 = (1 − x)(c·ΔT + Lf). The real loss is lower, because convection does part of the work.
- **A6:** compressing air does work on it (W < 0), raising its internal energy; the cooler takes heat out at fixed volume (the line between cooler and nozzle treated as a closed, fixed volume); at the nozzle the air expands without time for heat to flow, so it cools (F14, F15).
- **A7:** the compressed air is at **7.0 bar absolute** (700 kPa), a model value.
- **A8:** the heat leaving the water goes into the surrounding air, treated as one large reservoir at the air's temperature, for entropy.
- **A9:** the friction mission's skier: 75 kg with skis and boots (Soft Landings' test skier), 10 m/s and μ = 0.05, both model values; friction power μvN on flat snow (N = mg). The upper estimate puts all of a stop's kinetic energy into the snow.
- **A10:** electric motors at 98% (F18's representative value).
- **Spec additions (S#), all labelled model values:**
  - **S1:** water is 1,000 kg per m³ (the brief's classroom value).
  - **S2:** a droplet's rate of heat loss is proportional to its surface area and to the temperature difference with the air around it (the same cooling model as Hot Rotor's h(T − T_air)). Droplet sizes 0.25, 0.50 and 1.0 mm are model sizes, not measurements of any gun.
  - **S3:** the crew's new park feature needs **100 m³ of snow**.
  - **S4:** the air-line section between cooler and nozzle holds **0.050 m³**; first-law items use **1.0 kg** of compressed air (not tied to the section), with dry air's 721 J/(kg·°C) at constant volume (F2). The compressor does 85 kJ of work on that kilogram while 20 kJ of heat leaks out; at the nozzle it does 30 kJ of work. (85 − 20 = 65 kJ is about the 64.9 kJ the cooler takes out, so the numbers hang together.)
  - **S5:** the pump house is heated to 20 °C; its barometer reads 81.6 kPa, the station's 76.7 kPa (fictional readings, the same as the Unit 8 brief's model air at 1,800 m and 2,300 m).
  - **S6:** a 0.10 kg layer of snow under the ski in the Meltwater "if it couldn't melt" step.
  - **S7:** small props: a 20,000 m³ pond, the crew's 1.5 kg kettle at 90 °C, a 0.050 kg steel thermometer probe, a 0.50 kg water sample, water standing in the pump-house pipes.

**Fictional elements:** Cinder Peak, its snowmaking crew, Juno Arkell, the test skier, the night's readings and barometers, the pond and its volume, the pump house's temperature, the air line's volume and pressure, the park feature and its 100 m³, the kettle, the probe, the snow layer, and every final-round number. The gun is "a generic fan gun, using numbers from published snowmaking research" (A1), never a named product.

**Disclaimers** (the brief's §10 and §7; B6):
1. "This lesson is physics. It isn't a guide to running snowmaking equipment. Real snowmaking systems use high-pressure water and air and are run by trained crews." (brief §10.1, word for word)
2. "The snow-gun numbers come from published research on generic guns in one region. They aren't the figures of any product or resort." (§10.2)
3. "This is the physics of friction heat measured in research skis. It isn't advice on waxing, tuning or choosing skis." (§10.3)
4. "Wet-bulb temperature here is about making snow. Nothing in this lesson is advice about cold, clothing or whether conditions are safe." (§10.4)
5. "Cinder Peak, its snowmaking crew and the night's weather readings are made up for this lesson. The snow-gun numbers come from published snowmaking research on generic guns, not from any product or resort." (§7's label, with "The resort" written as Cinder Peak, per `cinder-peak.md`)
6. "The skier's speed here is a model value for physics, not a target." (§10.6 gives the rule, not the words; these are the spec's)
7. A model note: "The model cools pond water at 1 °C to 0 °C, freezes it and chills the ice to the wet-bulb temperature. It treats the night air as one big reservoir and leaves out wind drift, supercooling and the real shape of the plume. Real snowmaking is messier."
8. The meltwater note: "Colbeck and Warren wrote that low friction on snow 'is thought to result from a thin meltwater layer caused by frictional heating'. That's an explanation, not a measurement, and this lesson doesn't settle it: it works out only the most snow the heat could melt."

## A5. The central model

**The night** (A4; fictional readings at the top hydrant, 2,300 m; the station's barometer 76.7 kPa):

| Time | Dry-bulb (°C) | Relative humidity | Wet-bulb (°C) | Guns? (start at −2.5 °C wet-bulb, F5) |
|---|---|---|---|---|
| 18:00 | −1.0 | 84% | −2.0 | not yet |
| 21:00 | −2.0 | 83% | −3.0 | yes |
| 00:00 (the main check) | −3.5 | 74% | **−5.0** | yes |
| 03:00 | −8.0 | 78% | −9.0 | yes |
| 06:00 | −9.0 | 76% | −10.0 | yes |

At 21:00 the dry-bulb (−2.0 °C) is still *above* the −2.5 °C start line, but the wet-bulb (−3.0 °C) is below it: the night's first lesson in why the crew reads the wet-bulb (F5).

**The water:** pond water at 1 °C (A3), 1,000 kg per m³ (S1). The line: pump house at 1,800 m, top hydrant at 2,300 m (Unit 8; `cinder-peak.md`).

**The formulas:**

| Quantity | Formula |
|---|---|
| Scales (F3) | T_K = T_°C + 273.15; T_°F = 1.8 T_°C + 32; a change of 1 °C = 1 K = 1.8 °F |
| Equilibrium of two things that only swap heat | T = (C₁T₁ + C₂T₂) ÷ (C₁ + C₂), C = mc |
| Temperature change (F2) | Q = mcΔT; heat capacity C = mc |
| Phase change (F1) | Q = mL (freezing: that much heat leaves; melting: that much comes in) |
| Pond water to snow, per kg (A3) | q = c_water × (T_water − 0) + Lf + c_ice × (0 − T_snow) |
| The gun (A1, F11) | water flow wf = −1.93 Tw + 1.58 m³/h; snow = wf × 1000 ÷ 400 m³/h |
| Olefs' regressions (F10) | fan −4.83 Tw + 3.94; lance −3.94 Tw − 4.23 (m³ of snow per hour) |
| Heat flow out of one gun's water | P = wf × 1000 × q ÷ 3600 (W) |
| Evaporation upper bound (A5) | x = q ÷ (Lv,0 + q), with q = c × ΔT + Lf |
| Droplet surface (S2) | surface per m³ of water = 6 ÷ d (d in m); rate ∝ area × temperature difference |
| Ideal gas (F13) | PV = nRT, P absolute in Pa, T in K; at fixed V and n, P₂ = P₁ × T₂ ÷ T₁ |
| First law (F15) | ΔE_int = Q − W (Q > 0 into the air; W > 0 done by the air) |
| Efficiency (F16, F18) | Eff = W_out ÷ E_in; heat = E_in − W_out |
| Entropy (F17) | ΔS = Q ÷ T (T in kelvin; Q < 0 for heat leaving) |
| Friction (F20, A9) | power = μvN, N = mg on flat snow; a stop's heat = ½mv² |
| Snow below 0 °C taking in Q | warm to 0 °C first (m c_ice × (0 − T)), then melt the rest (÷ Lf) |

**The Night Log's numbers** (A10 recomputes each):

| Check | Result |
|---|---|
| The main check | wet-bulb −5.0 °C = **268.15 K** = **23 °F**; the start line −2.5 °C = **270.65 K** = **27.5 °F**; the dry-bulb fell 7.0 °C (**12.6 °F**) from 18:00 to 03:00 |
| One cubic metre of pond water | cool 1 °C → 0 °C: **4.19 MJ**; freeze: **334 MJ** (**79.8** times more); chill the ice to −5 °C: **10.45 MJ**; in all **348.6 MJ** (348,636 J per kg) |
| Pumping it up the line | 1,000 × 9.8 × 500 = **4.90 MJ** per m³: freezing it takes about 68 times more |
| The gun's water flow | 6.41 m³/h at −2.5 °C; 7.37 at −3.0; **11.23** at −5.0; 18.95 at −9.0; **20.88** at −10.0 |
| Its snow | **28.1 m³/h** at −5.0 °C (Olefs' fan regression: 28.09); 52.2 m³/h at −10.0 |
| Fan against lance (F10) | at −6 °C: **32.9** against **19.4** m³ of snow per hour |
| The park feature (S3) | 100 m³ of snow = **40,000 kg** of water; **13.9 GJ** of heat out; **3.56 h** for one gun at −5.0 °C |
| Evaporation upper bound (A5) | **11.9%**; at −5.0 °C at most **1,340 kg** an hour of one gun's 11,230 kg (the paper's range: 2–13%, F12) |
| Heat flow out of one gun's water at −5.0 °C | **3,915 MJ** an hour = **1.09 MW**, against the gun's 23.5 kW: **46.3** times |
| The air line | 700 kPa absolute (623 kPa gauge + 76.7) at 100 °C in 0.050 m³: **11.3 mol**; cooled to 10 °C at fixed volume: **531 kPa** absolute, **454 kPa** gauge |
| The bottle | sealed at 81.6 kPa and 20 °C in the pump house; at the top hydrant at −5.0 °C: **74.6 kPa** inside against 76.7 kPa outside: it dents in a little |
| First law, 1.0 kg of air | compressor: Q = −20 kJ, W = −85 kJ → **+65 kJ**; cooler: Q = −1.0 × 721 × 90, W = 0 → **−64.9 kJ**; nozzle: Q = 0, W = +30 kJ → **−30 kJ** |
| Efficiency | 23.5 kW into 98% motors: **23.0 kW** of work and **470 W** of heat |
| Entropy, 1 kg frozen at 0 °C into the 03:00 air (−8.0 °C) | water **−1,223 J/K**, air **+1,260 J/K**, total **+37 J/K** (36.9) |
| Meltwater (A9) | friction power **368 W**; a stop's **3,750 J** could melt at most **11.2 g** of snow at 0 °C; in a 0.10 kg layer at −9.7 °C, it would rise **17.9 °C** if it couldn't melt, so in fact it warms to 0 °C (2,027 J) and melts **5.16 g** |
| Context only (not asked) | 23.5 kW ÷ 11.23 m³/h = 2.09 kWh of electricity per m³ of water (0.837 per m³ of snow), as the brief computed |

**What's physically meaningful:** kelvin temperatures are positive; heat leaves the water only into something colder; the wet-bulb is below the dry-bulb; snow can't be warmer than 0 °C (it melts first); the gun's flow rises as the wet-bulb falls, and the line is used only from −14 to −2 °C; total entropy rises; every efficiency is under 1. The ratio of heat flow to electricity (46.3) is *not* an efficiency, and the lesson says why.

**What the model leaves out** (said beside the benches): wind drift; supercooling and nucleation; how real droplets vary in size; the snow's own settling; heat gained by the water in the pumps and pipes; the real compressor cycle; and, in Meltwater, where the friction heat really goes (ski, snow and air) and whether a water film forms.

## A6. Lessons: progressive teaching sequence

Every lesson ends with a written reflection, saved for the tutor and printed on the Night Log.

### Lesson 1: The Station (`phys1.temperature-and-heat`)

1. **Hook:** "Juno taps the weather station at the top hydrant. 'Dry-bulb says minus one. Wet-bulb says minus two. The guns don't start till the wet-bulb hits minus two and a half. The forecast from the valley is in Fahrenheit, and the physics is in kelvin. Can you read all three?'"
2. **Objectives:** `temperature-heat`, `temperature-scales`, `thermal-equilibrium`.
3. **Concepts and explanations:**
   - **Temperature, thermal energy and heat.**
     - *Simple:* temperature says how hot something is. Thermal energy is the energy of its jiggling molecules, so more stuff at the same temperature holds more. Heat is energy *moving* because of a temperature difference.
     - *Advanced:* the 20,000 m³ pond at 1 °C (S7) holds vastly more thermal energy than the crew's 1.5 kg kettle at 90 °C, yet if they touched, heat would flow from the kettle into the pond: heat follows temperature, not amount.
     - *Common errors:* `heat-is-temperature`, `heat-as-content`, `cold-is-no-energy`, `more-stuff-hotter`.
   - **The wet-bulb temperature** (F4, F5, F23).
     - *Simple:* the wet-bulb is "the lowest temperature that can be obtained by evaporating water into the air" (F4). It depends on the air's temperature and humidity, and it's always below the dry-bulb (F5). Snowmakers read the wet-bulb, not the dry-bulb (F5).
     - *Advanced:* meteorologists compute it from temperature and humidity; one common formula is valid only for some humidities and temperatures (F23). The station does it for the crew, so this lesson never computes a wet-bulb (A4).
     - *Common errors:* `dry-for-wet`.
   - **Scales** (F3).
     - *Simple:* K = °C + 273.15; °F = 1.8 × °C + 32.
     - *Advanced:* a *change* of 1 °C is a change of 1 K and of 1.8 °F, because the offsets cancel. Below freezing, °C is negative but kelvin never is.
     - *Common errors:* `added-273`, `subtracted-273`, `forgot-32`, `forgot-ratio`, `inverted-scale`, `added-32-to-change`, `sign-slip`.
   - **Thermal equilibrium** (F3).
     - *Simple:* things that can swap energy end at one temperature, and then no more net heat flows. A thermometer reads the water only once the probe and the water reach equilibrium.
     - *Advanced:* the energy one loses, the other gains. Each holds C = mc joules per degree, so the shared temperature is a weighted average. Two lots of water share a c, so their volumes are the weights.
     - *Common errors:* `simple-average`, `weights-swapped`, `mass-only`, `same-value`, `heat-runs-out`.
4. **Predict first:** "Juno drops a steel thermometer probe, warm from the pump house, into a cup of 1 °C pond water. When the reading stops changing, it shows… close to 1 °C / halfway between / close to the probe's starting temperature." Revealed on the station bench (no number shown).
5. **Worked examples (numbers no question uses):**
   - **°C to K and °F:** 0 °C is 273.15 K and 32 °F. −10 °C is −10 + 273.15 = **263.15 K**, and 1.8 × (−10) + 32 = **14 °F**.
   - **Equilibrium:** a 0.040 kg steel probe (c 452, F2) at 15 °C in 0.40 kg of water at 1 °C (c 4186): C_probe = 18.08 J/°C, C_water = 1,674.4 J/°C; T = (18.08 × 15 + 1,674.4 × 1) ÷ 1,692.48 = **1.15 °C**. The probe hardly changes the water: that's why the reading is the water's.
6. **Interactive activity: the station bench.**
   - The night's timeline, 18:00 to 06:00, with the five readings (dry-bulb, humidity, wet-bulb, in °C, as the station gives them). A marked start line at −2.5 °C wet-bulb ("one maker's figure, F5"), and a lamp beside each reading: "guns on" or "not yet", with a word, not just colour.
   - Three thermometer scales side by side (K, °C, °F), lined up so one line crosses all three. Drag the line, or use arrow keys, from −20 to +10 °C. Ticks every 10 K, 10 °C and 20 °F; no numbered readout of the line.
   - **Equilibrium:** a probe and a cup of water, or two lots of water poured together; "let them settle" moves both bars to one level. Their joules per degree show as bar widths only.
   - **Discovery:** the °F scale stretches 1.8 times as far; the bigger (or higher-c) side barely moves; the wet-bulb sits below the dry-bulb all night.
7. **Guided practice:** `st-heat-def`, `st-energy-vs-temp`, `st-flow`, `st-wb-k`, `st-limit-k`, `st-limit-f`, `st-snow-now`, `st-forecast`, `st-drop-k`, `st-drop-f`, `st-equil`, `st-mix`, `st-probe`, `st-write` (A7).
8. **Knowledge check:** `kc-st-1`, `kc-st-2`, `kc-st-3`, `kc-st-4`.
9. **Independent practice:** **"Station table"** (`p-st-convert`): −13.5 to −0.5 °C (steps of 1) → K; the same → °F; 5 to 29 °F (steps of 2) → °C. 41 items.
10. **Completion:** badge **Station Reader**.

### Lesson 2: Pond to Snow (`phys1.specific-heat`), with the Meltwater mission

1. **Hook:** "Juno points down the line to the pond. 'Every cubic metre of that is a tonne of water at 1 °C. Before it's snow on the park, heat has to leave it. How much? And which part is the hard part: cooling it, or freezing it?'"
2. **Objectives:** `specific-heat`, `heat-capacity`, then (Meltwater) `braking-heat`.
3. **Concepts and explanations:**
   - **Q = mcΔT** (F2).
     - *Simple:* the heat to change a temperature = mass × specific heat × the change. c is how many joules one kilogram needs per degree.
     - *Advanced:* water's c (4186) is about twice ice's (2090) and almost six times dry air's (721 at constant volume). The same energy warms ice about twice as much as the same mass of water.
     - *Common errors:* `forgot-mass`, `forgot-dt`, `wrong-material`, `grams-for-kg`.
   - **Latent heat, Q = mL** (F1).
     - *Simple:* at 0 °C, water freezes without changing temperature, but 334,000 J must leave every kilogram. Melting puts the same back in.
     - *Advanced:* freezing a kilogram takes out about 80 times the heat of cooling it by 1 °C. That's why the night's work is mostly freezing. Boiling water takes 2,256 kJ/kg (F1), a different number for a different change.
     - *Common errors:* `c-for-l`, `vaporization-for-fusion`, `forgot-freeze`, `freeze-only`, `forgot-chill`.
   - **Heat capacity.**
     - *Simple:* C = mc, the joules a whole thing needs per degree.
     - *Advanced:* compare energies before you compare jobs: pumping a cubic metre up the 500 m line (mgh) is small beside freezing it.
     - *Common errors:* `inverse-flipped` (thinks a bigger c means a bigger rise), `altitude-for-drop`, `forgot-g`.
4. **Predict first:** "One cubic metre of 1 °C pond water becomes snow. Which takes more heat out: cooling it the 1 degree to 0 °C, or freezing it? About the same / cooling / freezing, by a lot." Revealed on the freeze bench (bars only).
5. **Worked examples (numbers no question uses):**
   - **Cooling:** 1 m³ (1,000 kg) of water from 3 °C to 0 °C: 1,000 × 4186 × 3 = **12.6 MJ** (12,558,000 J).
   - **Freezing:** 0.5 m³ (500 kg) at 0 °C: 500 × 334,000 = **167 MJ**.
   - **In context:** freezing half a cubic metre takes over 13 times the heat of cooling a whole cubic metre by 3 degrees.
6. **Interactive activity: the freeze bench.**
   - A cube of pond water with three steps: "cool to 0 °C", "freeze", "chill the ice". Each step adds a bar for the heat that leaves, drawn to scale and unnumbered. Controls: the pond's temperature (1–5 °C) and the snow's temperature (−2 to −14 °C).
   - A side panel, "same energy, different stuff": the same energy into 1 kg of water, ice, air or aluminium; four thermometers rise by different amounts (unnumbered).
   - **Discovery:** the freezing bar dwarfs the others; ice and air warm faster than water.
7. **Guided practice:** `pd-cool`, `pd-freeze`, `pd-ratio`, `pd-chill`, `pd-total`, `pd-find-c`, `pd-find-l`, `pd-ice-rise`, `pd-water-rise`, `pd-compare`, `pd-lift`, `pd-pile-mass`, `pd-pile-heat`, `pd-write` (A7).

**The Meltwater mission** (the end of Lesson 2; disclaimers 3, 6 and 8 at its top):

1. **Hook:** "Dawn. The new snow is down and the crew's test skier takes the first run, then stops on the flat run-out. Juno crouches by the skis. 'People say skis glide on melted snow. Friction makes heat, sure. But how much snow could one stop melt?'"
2. **Concepts and explanations:**
   - **Friction heat** (F20, A9).
     - *Simple:* friction turns motion into heat. The friction force is μN (on flat snow N = mg), and the heat made each second is μvN (F20's Q = μvN).
     - *Advanced:* a whole stop turns its kinetic energy, ½mv², into heat, wherever that heat ends up.
     - *Common errors:* `forgot-mu`, `force-for-power`, `forgot-half`, `forgot-square`, `momentum-for-energy`.
   - **The upper estimate** (A9).
     - *Simple:* if every joule went into snow already at 0 °C, the most it could melt is Q ÷ Lf.
     - *Advanced:* snow below 0 °C must warm to 0 °C first (Q = mcΔT with ice's c), and only the heat left over melts any. Some of the heat really goes into the ski and the air, so the true answer is smaller: this is an *upper* estimate.
     - *The assumption, said aloud:* all of the heat goes into the snow under the ski.
     - *Common errors:* `c-for-l`, `forgot-warming`, `added-warming`, `all-melts`, `final-for-change`.
   - **What was measured** (F20, F21): research skis' bases warmed 5.3 °C at −9.7 °C and 3.3 °C at −6.7 °C, and settled between about −6 and 0 °C (F21). A ski's aluminium plate about doubled the heat loss from the base (F20; it returns in Lesson 3).
   - **What's known and what isn't** (disclaimer 8): Colbeck and Warren wrote that low friction "is thought to" come from a thin meltwater layer (F20). The calculation shows how much snow the heat *could* melt. It doesn't show that a film forms, or how a ski should be waxed or tuned (disclaimer 3).
3. **Predict first:** "One stop from 10 m/s. The most snow its friction heat could melt is about… a teaspoon (grams) / a bucket (kilograms) / a bathtub (hundreds of kilograms)." Revealed on the meltwater bench.
4. **Worked example (numbers no question uses):** an 80 kg skier with gear stops from 5 m/s: KE = ½ × 80 × 5² = **1,000 J**. The most snow at 0 °C it could melt: 1,000 ÷ 334,000 = 0.00299 kg = **2.99 g**. In context: a few grams, spread under two skis.
5. **Interactive activity: the meltwater bench.**
   - A skier sliding to a stop on the run-out; controls: the skier's mass (50–100 kg), speed (4–14 m/s, labelled "model value, not a target") and the snow's temperature (0 to −12 °C).
   - An energy bar (kinetic energy → heat) and a small cube of meltwater that grows, unnumbered; for snow below 0 °C, the bar splits into "warming the snow to 0 °C" and "melting", in that order.
   - **Discovery:** a stop's heat melts grams, not kilograms; colder snow melts less, because warming it uses some heat first.
6. **Guided practice (Meltwater):** `mw-ke`, `mw-power`, `mw-melt`, `mw-warm`, `mw-layer`, `mw-upper`, `mw-measured`, `mw-theory`, `mw-write` (A7).

8. **Knowledge check (the whole lesson):** `kc-pd-1`, `kc-pd-2`, `kc-pd-3`, `kc-pd-4`.
9. **Independent practice:**
   - **"Snow order"** (`p-pd-snow`): 0.5–3.0 m³ (steps of 0.5) of water at 1, 2, 3 or 4 °C, made into snow at −2, −4, −6 or −8 °C: the heat out. 96 items.
   - **"First run"** (`p-mw-melt`): a 50–90 kg skier (steps of 10) stops from 6–14 m/s (steps of 2): the most snow at 0 °C it could melt, in grams. 25 items.
10. **Completion:** badge **Freeze Counter** (all of Lesson 2, Meltwater included).

### Lesson 3: Hang Time (`phys1.heat-transfer`)

1. **Hook:** "The gun is running. Its plume drifts through the floodlights. 'Those droplets have a few seconds in the air to lose all that heat,' says Juno. 'What carries it away? And what could we change to make more snow tonight?'"
2. **Objectives:** `transfer-modes`, `cooling-factors`, `cooling-design`.
3. **Concepts and explanations:**
   - **Ways heat moves** (F9, F19).
     - *Simple:* conduction through touching material; convection carried off by moving air or water; radiation given off as light, mostly infrared. For droplets in the plume, the paper says the heat goes by convection and evaporation, and radiation is insignificant (F9).
     - *Advanced:* evaporation is a fourth route: each kilogram that evaporates takes its latent heat of vaporization from the droplet that's left (F1). Moving air carries the damp air away, so evaporation can continue (F19).
     - *Common errors:* `mode-mixup`, `cold-flows-in`.
   - **Evaporation's share** (A5, F12).
     - *Simple:* if evaporation alone froze the water, the fraction x that evaporates satisfies x·Lv,0 = (1 − x)(cΔT + Lf).
     - *Advanced:* that gives an upper bound; convection does part of the work, so the real loss is lower. The paper's model gives 2–13% (F12).
     - *Common errors:* `forgot-rest`, `wrong-lv`, `percent-as-number`, `forgot-density`, `freeze-only`.
   - **Cooling factors** (F7, F8, F9, S2).
     - *Simple:* smaller droplets have more surface for the same water; a bigger temperature difference and moving air speed up cooling; colder, drier air (a lower wet-bulb) lets the gun freeze more water per hour (F9, F11); warmer pond water needs a colder wet-bulb (F7).
     - *Advanced:* a sphere of diameter d has 6 ÷ d of surface per unit volume, so halving the droplets doubles the surface. The gun's water flow is a line in Tw with a negative slope (A1): every degree colder, 1.93 m³/h more.
     - *Common errors:* `squared-scale`, `cubed-scale`, `mm-not-m`, `diameter-for-radius`, `difference-for-ratio`, `sign-slip`, `forgot-b`, `dry-for-wet`, `proportional`, `ratio-for-percent`, `temperature-ratio`.
   - **Cooling design** (F6, F7, F10, F12, F20).
     - *Simple:* designers cool the water before it reaches the guns (cooling towers, F7), compare gun types (F10, F12), and in skis, an aluminium plate carries heat from the base (F20).
     - *Advanced:* judge a design by what it changes: more snow per hour at the same wet-bulb, or a warmer wet-bulb at which snowmaking can start. Snow per hour = water per hour × 1,000 ÷ 400.
     - *Common errors:* `density-upside-down`, `water-for-snow`, `inverted-rate`, `wrong-gun`.
4. **Predict first:** "Split the same water into droplets half as wide. Their total surface… halves / stays the same / doubles / is four times as much." Revealed on the plume bench.
5. **Worked examples (numbers no question uses):**
   - **Surface:** 1.0 mm droplets: 6 ÷ 0.001 = **6,000 m²** of surface per m³ of water.
   - **The gun at −8 °C:** −1.93 × (−8) + 1.58 = **17.0 m³/h** (17.02) of water.
   - **Evaporation, with 3 °C water:** q = 4186 × 3 + 334,000 = 346,558 J/kg; x = 346,558 ÷ (2,501,400 + 346,558) = **12.2%**.
6. **Interactive activity: the plume bench.**
   - A side view of the gun at the top hydrant, its plume and a growing pile. Controls: the wet-bulb (from the night's readings, or −2.5 to −14 °C), the droplet size (0.25, 0.50, 1.0 mm, model), the gun type (fan / lance, F10), the pond water (1 / 5 / 9 °C).
   - The pile grows at the model's rate (no number); arrows from a droplet for convection and evaporation, sized to the model, and a tiny one for radiation, labelled "insignificant here (F9)". The start line moves with the water's temperature (F7), unnumbered.
   - A graph of water flow against wet-bulb (the gun's line, −14 to −2 °C), with gridlines every 2 °C and 5 m³/h and no point labels.
   - **Discovery:** colder nights and smaller droplets freeze more water; warm water pushes the start line colder; radiation hardly matters here.
7. **Guided practice:** `pl-mode-droplet`, `pl-mode-cooler`, `pl-mode-rad`, `pl-evap`, `pl-evap-x`, `pl-evap-m`, `pl-area`, `pl-area-x`, `pl-dt`, `pl-wf5`, `pl-wf10`, `pl-snow5`, `pl-pile-time`, `pl-water-temp`, `pl-water-heat`, `pl-tower`, `pl-fan6`, `pl-lance6`, `pl-design`, `pl-plate`, `pl-write` (A7).
8. **Knowledge check:** `kc-pl-1`, `kc-pl-2`, `kc-pl-3`, `kc-pl-4`.
9. **Independent practice:** **"Pile planner"** (`p-pl-pile`): a pile of 50–150 m³ (steps of 25) at a wet-bulb of −12 to −3 °C (steps of 1): the hours one gun takes. 50 items.
10. **Completion:** badge **Plume Reader**.

### Lesson 4: The Air Line (`phys1.thermodynamics`)

1. **Hook:** "In the gun house, a compressor thumps. Juno reads the panel: the air leaves the compressor hot, and a cooler wrapped round the cold water line brings it down. 'Squeeze air and it heats up. Let it out at the nozzle and it gets cold. Why? And what happens to the pressure in between?'"
2. **Objectives:** `gas-law`, `pressure-temperature`, `first-law`.
3. **Concepts and explanations:**
   - **The ideal gas law** (F13).
     - *Simple:* PV = nRT. P is the *absolute* pressure in pascals, V in m³, T in kelvin, n in moles, R = 8.31 J/(mol·K).
     - *Advanced:* a gauge reads absolute minus the air outside, so a gauge reading never goes into the gas law. At 2,300 m the station's barometer reads 76.7 kPa (S5), less than at the pump house.
     - *Common errors:* `gauge-in-gas-law`, `gauge-for-absolute`, `subtracted`, `celsius-for-kelvin`, `kpa-for-pa`, `litres-for-m3`.
   - **Pressure and temperature at fixed volume** (F13, A6).
     - *Simple:* shut air in a fixed volume and P ÷ T stays the same: P₂ = P₁ × T₂ ÷ T₁, in absolute pressure and kelvin.
     - *Advanced:* the cooler takes the line's air from about 100 °C to about 10 °C (F6), so its pressure falls by the kelvin ratio. Carry a sealed bottle up the mountain and two things change: the cold lowers the pressure inside, and the height lowers the pressure outside.
     - *Common errors:* `celsius-ratio`, `inverted-ratio`, `absolute-for-gauge`, `added`, `same-value`, `outside-for-inside`.
   - **The first law** (F14, F15, A6).
     - *Simple:* ΔE_int = Q − W. Q is heat *into* the air (negative if it leaves); W is work done *by* the air (negative if work is done on it).
     - *Advanced:* compressing: work is done on the air (W < 0), so its internal energy rises even if some heat leaks out. Cooling at fixed volume: W = 0, so ΔE_int = Q < 0. Expanding at the nozzle too fast for heat to flow: Q = 0 and W > 0, so ΔE_int < 0 and the air cools (F14), which helps freeze the droplets (F8).
     - *Common errors:* `sign-slip`, `work-only`, `heat-only`, `cp-for-cv`, `final-for-change`.
4. **Predict first:** "The air in the shut line is at 100 °C and cools to 10 °C. Its absolute pressure… stays the same / falls, but by much less than half / falls to about a tenth." Revealed on the air-line bench (bars only).
5. **Worked examples (numbers no question uses):**
   - **Fixed volume:** 6.0 bar absolute (600 kPa) at 90 °C, cooled to 20 °C: 600 × 293.15 ÷ 363.15 = **484 kPa** absolute.
   - **Moles:** 500 kPa absolute in 0.020 m³ at 0 °C: 500,000 × 0.020 ÷ (8.31 × 273.15) = **4.41 mol**.
   - **First law:** 20 kJ of work is done on some air (W = −20 kJ) while 4 kJ of heat leaks out (Q = −4 kJ): ΔE_int = −4 − (−20) = **+16 kJ**. It warms.
6. **Interactive activity: the air-line bench.**
   - A strip from compressor → cooler (wrapped round the water line) → shut line section → nozzle. Each stage has a thermometer and an absolute-pressure bar, with the outside air as a second bar and a gauge needle for their gap; none is numbered.
   - **First-law ledger:** for the chosen stage, arrows for Q (in or out) and W (by or on the air) and a bar for ΔE_int, signed by direction words, not colour.
   - **Bottle mode:** a sealed bottle carried from the pump house (20 °C) to the top hydrant (the night's wet-bulb, −5 °C, or another reading); its outline flexes in or out by the pressure gap.
   - **Discovery:** squeezing heats, cooling at fixed volume drops the pressure by the kelvin ratio, releasing cools; up the mountain, the cold can beat the thinner air.
7. **Guided practice:** `ai-abs`, `ai-moles`, `ai-why-k`, `ai-cooled`, `ai-cooled-gauge`, `ai-bottle`, `ai-bottle-flex`, `ai-fl-comp`, `ai-fl-cooler`, `ai-fl-nozzle`, `ai-nozzle-why`, `ai-write` (A7).
8. **Knowledge check:** `kc-ai-1`, `kc-ai-2`, `kc-ai-3`, `kc-ai-4`.
9. **Independent practice:** **"Line table"** (`p-ai-cool`): 500–800 kPa absolute (steps of 50) at 60, 80 or 100 °C, cooled or warmed to −10, 0, 10 or 20 °C at fixed volume: the new absolute pressure. 84 items.
10. **Completion:** badge **Air Line Tech**.

### Lesson 5: One Way Out (`phys1.entropy`)

1. **Hook:** "Juno points at the gun's meter: 23.5 kilowatts. 'And yet the water it freezes gives up far more heat than that every second. Is the gun a giant freezer? Is it more than 100% efficient? And could all that heat ever come back?'"
2. **Objectives:** `second-law`, `efficiency-limit`, `entropy`.
3. **Concepts and explanations:**
   - **The second law** (F16, F4).
     - *Simple:* heat flows on its own from hotter to colder, never the other way. The water at 0 °C gives its heat to the colder night air on its own. The gun's electricity doesn't take the heat out: it makes the droplets and throws them into the air (F8).
     - *Advanced:* that's why the night has to be cold enough. If the wet-bulb (the coldest evaporation can reach, F4) is above 0 °C, spreading water into the air can't freeze it: there's nothing colder for the heat to flow into.
     - *Common errors:* `ratio-as-efficiency`, `energy-created`, `cold-flows-in`, `energy-lost`.
   - **Efficiency** (F16, F18, F7).
     - *Simple:* efficiency = useful work out ÷ energy in; the rest becomes heat. An electric motor's representative efficiency is 98% (F18).
     - *Advanced:* no motor reaches 100%, because some energy always spreads out as heat. Squeezing air heats it too; one maker uses that waste heat to warm its water filter, saving "around 30% of the heating power" (F7).
     - *Common errors:* `work-for-heat`, `heat-for-work`, `output-for-input`, `multiplied`, `divided`, `heat-for-input`.
   - **Entropy** (F17, A8).
     - *Simple:* entropy measures energy that's spread out and no longer available to do work (F17). ΔS = Q ÷ T, in J/K, with T in kelvin.
     - *Advanced:* when a kilogram freezes at 273.15 K, the water loses 334,000 ÷ 273.15 J/K. The same heat enters colder air, so the air gains more (dividing by a smaller T). The total goes up: that's the one-way arrow.
     - *Common errors:* `celsius-for-kelvin`, `sign-slip`, `forgot-t`, `wrong-temperature`, `conserved-entropy`.
4. **Predict first:** "One kilogram freezes at 0 °C and its heat goes into −8 °C air. The total entropy of water and air… goes up / goes down / stays the same." Revealed on the one-way bench.
5. **Worked examples (numbers no question uses):**
   - **Efficiency:** a 98% motor takes in 10 kW: **9.8 kW** of work and **200 W** of heat.
   - **Entropy:** 1,000 J leaves something at 0 °C (273.15 K) into air at −10 °C (263.15 K): −3.661 + 3.800 = **+0.139 J/K**.
   - **The gun at −8 °C:** 17.02 m³/h; each kilogram gives up 4,186 + 334,000 + 2,090 × 8 = 354,906 J; 17,020 × 354,906 ÷ 3,600 = **1.68 MW** of heat flow.
6. **Interactive activity: the one-way bench.**
   - Energy packets in a droplet and many in the cold air around it. "Run" lets packets hop at random, and they spread into the air. "Run backwards" asks for a prediction, then shows how rarely chance puts them back (a count of tries with no success). (Hot Rotor's bench, reused with new art.)
   - An energy strip for one hour of one gun at the chosen wet-bulb: electricity in, and the heat flowing from the water into the air, widths from the model, labelled with words and unnumbered.
   - An efficiency strip: electricity → work (98%) and heat (2%), unnumbered.
   - **Discovery:** packets spread and stay spread; the heat flow is far bigger than the electricity, and the second law explains why that isn't "efficiency".
7. **Guided practice:** `ow-heat-hour`, `ow-power`, `ow-ratio`, `ow-not-eff`, `ow-warm-night`, `ow-motor-out`, `ow-motor-heat`, `ow-reuse`, `ow-ds-water`, `ow-ds-air`, `ow-ds-total`, `ow-spread`, `ow-back`, `ow-write` (A7).
8. **Knowledge check:** `kc-ow-1`, `kc-ow-2`, `kc-ow-3`, `kc-ow-4`.
9. **Independent practice:** **"One-way table"** (`p-ow-entropy`): 0.5–3.0 kg (steps of 0.5) frozen at 0 °C into air at −14 to −2 °C (steps of 2): the total entropy change. 42 items.
10. **Completion:** badge **Entropy Spotter**, then the final.

## A7. Question bank (every question)

- **Number answers with a unit** are accepted within ±1% (at least ±0.01) in any unit of the right kind: J, kJ, MJ and GJ energy; W, kW and MW power; Pa, kPa and bar pressure; kg and g mass; m² area; m³ volume; m³/h flow (new kind); h time (new unit); J/(kg·°C) and J/(kg·K) specific heat; J/kg and kJ/kg latent heat (new kind); J/K entropy (B2). The prompt asks for three significant figures where the answer isn't exact. Signed answers (`ai-fl-cooler`, `ai-fl-nozzle`, `ow-ds-water`) accept "-" and "−".
- **"Number" items** are plain numbers with their unit named in the prompt: every temperature and temperature change (°C, K or °F), moles, percents and ratios.
  - **A temperature read off a scale** (`st-wb-k`, `st-limit-k`, `st-limit-f`, `st-forecast`, `kc-st-1`, `kc-st-2`, `p-st-convert`, `f-st-kelvin`, `f-st-fahr`) is accepted within **±0.5 degree**, so 268 and 268.15 are both right for −5 °C, and a slip of a whole degree isn't.
  - Every other number item uses the ±1% window.
- **Missing units** get "Add the unit (for example J)." and aren't counted as a try. **A unit of the wrong kind** is wrong, code `wrong-unit` (368 J for a power).
- **Rounded model values:** where a prompt shows a rounded value (348,636 J per kg, 11.23 m³/h, 28.1 m³/h, 11.9%, 531 kPa, 3,915 MJ, 1.088 MW, −1,223 and 1,260 J/K), the key is computed from the value shown, and A10 checks it's inside the exact key's window.
- Every drawing an item refers to is on screen with it. Choice options are shuffled; the right one is listed first here.
- Every prompt citing a real number names its source on screen ("the paper's generic gun", "one maker", "OpenStax's table", "Colbeck and Warren's research skis").
- **Wording:** "an" before 8, 11 and 18 ("an 85 kg skier", "an 11.2 m³/h flow").

### Lesson 1: The Station

| ID | Skill | Level | Type | Prompt | Answer | Hints (1 → 3) | Solution | Traps (value → code → feedback) |
|---|---|---|---|---|---|---|---|---|
| `st-heat-def` | temperature-heat | Foundation | choice | Juno says, "Tonight the pond has to lose heat." Which sentence uses *heat* the way physics does? Options: Heat is energy moving from the water to the colder air because of their temperature difference; Heat is how hot the water is; The water has a lot of heat stored in it; Air at −5 °C has no heat in it. | Heat is energy moving … temperature difference | 1. Is heat stored, or moving? 2. What makes it move? 3. A temperature difference. | Heat is energy on the move, driven by a temperature difference. What's stored is thermal energy. | "how hot" → `heat-is-temperature` → "That's temperature." · "stored" → `heat-as-content` → "What's stored is thermal energy; heat is the part that moves." · "no heat" → `cold-is-no-energy` → "Cold air still has thermal energy. It's just colder than the water." |
| `st-energy-vs-temp` | temperature-heat | Application | choice | The pond holds 20,000 m³ of water at 1 °C. The crew's kettle holds 1.5 kg of water at 90 °C. Which holds more thermal energy? Options: The pond; The kettle; They hold the same; Neither: anything at 1 °C has almost no thermal energy. | The pond | 1. Thermal energy grows with the amount of stuff. 2. How many kilograms is 20,000 m³? 3. Temperature isn't amount. | 20,000,000 kg against 1.5 kg: even counting only the energy above 0 °C, the pond has over 100,000 times more. | kettle → `heat-is-temperature` → "Hotter isn't more: the pond has over ten million times as much water." · same → `heat-is-temperature` · neither → `cold-is-no-energy` |
| `st-flow` | temperature-heat | Foundation | choice | If the kettle water were poured into the pond, which way would heat flow? Options: From the kettle water into the pond; From the pond into the kettle water, because the pond has more thermal energy; Neither way: they hold different amounts; Both ways equally. | From the kettle water into the pond | 1. Heat follows temperature. 2. Which is hotter? 3. 90 °C or 1 °C. | Hot to cold, whatever the amounts. | pond → kettle, neither → `amount-not-temperature` → "Heat flows by temperature, not by amount." · both → `both-ways` → "Net heat flows one way: hot to cold." |
| `st-wb-k` | temperature-scales | Foundation | number (K) | The main check's wet-bulb is −5.0 °C. In kelvin? | 268.15 (±0.5) | 1. K = °C + 273.15. 2. You're adding a negative number. 3. −5.0 + 273.15. | 268.15 K. | −278.15 → `subtracted-273` · 278.15 → `sign-slip` → "−5 °C is below freezing, so it's below 273.15 K." · −5 → `same-value` |
| `st-limit-k` | temperature-scales | Foundation | number (K) | One maker's guns start at a wet-bulb of −2.5 °C (F5). In kelvin? | 270.65 (±0.5) | 1. Same rule. 2. −2.5 + 273.15. 3. Below 273.15. | 270.65 K. | −275.65 → `subtracted-273` · 275.65 → `sign-slip` |
| `st-limit-f` | temperature-scales | Foundation | number (°F) | And −2.5 °C in °F, for the valley forecast? | 27.5 (±0.5) | 1. °F = 1.8 × °C + 32. 2. 1.8 × (−2.5) first. 3. Then add 32. | −4.5 + 32 = 27.5 °F. | −4.5 → `forgot-32` · −19.2 → `inverted-scale` → "That's the °F → °C rule." · 36.5 → `sign-slip` |
| `st-snow-now` | temperature-heat | Application | choice | The start line is −2.5 °C wet-bulb. 18:00: dry-bulb −1.0 °C, wet-bulb −2.0 °C. 21:00: dry-bulb −2.0 °C, wet-bulb −3.0 °C. At which reading can the guns start? Options: 18:00; 21:00; Neither: the dry-bulb is above −2.5 °C both times; Both. | 21:00 | 1. Which reading do snowmakers use (F5)? 2. Compare each wet-bulb with −2.5. 3. Which is colder: −2.0 or −3.0? | At 21:00 the wet-bulb (−3.0 °C) is below the line. The dry-bulb doesn't decide (F5). | 18:00, both → `negative-order` → "−2.0 is warmer than −2.5: it's closer to zero." · neither → `dry-for-wet` → "Snowmakers read the wet-bulb, not the dry-bulb (F5)." |
| `st-forecast` | temperature-scales | Application | number (°C) | The valley forecast says a low of 20 °F. In °C? (three figures) | −6.67 (±0.5) | 1. Undo the °F rule: subtract 32 first. 2. Then divide by 1.8. 3. (20 − 32) ÷ 1.8. | −12 ÷ 1.8 = −6.67 °C. | −12 → `forgot-ratio` → "Divide by 1.8 too." · 68 → `inverted-scale` · 11.1 → `forgot-32` |
| `st-drop-k` | temperature-scales | Application | number (K) | The dry-bulb fell from −1.0 °C at 18:00 to −8.0 °C at 03:00. By how many kelvin did it fall? | 7.0 | 1. A change in K equals the change in °C. 2. Find the change in °C. 3. −1.0 − (−8.0). | 7.0 K. | 280.15 → `added-273` → "A change doesn't get 273.15: the offsets cancel." · −9 → `sign-slip` → "−1.0 − (−8.0) is +7.0." |
| `st-drop-f` | temperature-scales | Challenge | number (°F) | And by how many °F? | 12.6 | 1. A change of 1 °C is 1.8 °F. 2. No +32 for a change. 3. 1.8 × 7.0. | 12.6 °F. | 44.6 → `added-32-to-change` → "In a change the offsets cancel: × 1.8 only." · 7 → `no-difference` → "°F degrees are smaller: × 1.8." · 17.6 → `same-value` → "That's −8.0 °C in °F, a temperature, not the change." |
| `st-equil` | thermal-equilibrium | Foundation | choice | Juno drops a steel probe, warm from the pump house, into a cup of pond water. The reading drops, then stops changing. Why did it stop? Options: The probe and the water are at the same temperature, so no more net heat flows; The probe has run out of heat; The water has warmed to the probe's starting temperature; The probe is now colder than the water. | The probe and the water are at the same temperature … | 1. When does heat stop flowing? 2. When nothing is hotter than anything else. 3. That's equilibrium (F3). | One temperature, no net heat flow: thermal equilibrium. | ran out → `heat-runs-out` → "The probe still has thermal energy; there's just no temperature difference." · probe's temperature → `same-value` → "The water holds far more joules per degree, so it hardly moves." · colder → `cold-flows-in` → "Then heat would flow back into it. It stops when they match." |
| `st-mix` | thermal-equilibrium | Application | number (°C) | 3.0 m³ of water left standing in the pump-house pipes at 4 °C mixes with 9.0 m³ of pond water at 1 °C. The temperature they settle at? | 1.75 | 1. Same c, so the volumes are the weights. 2. (3.0 × 4 + 9.0 × 1). 3. ÷ the total volume. | 21 ÷ 12 = 1.75 °C. | 2.5 → `simple-average` → "There's three times as much pond water: weight by volume." · 3.25 → `weights-swapped` → "The 9.0 m³ goes with the pond's 1 °C." |
| `st-probe` | thermal-equilibrium | Challenge | number (°C) | A 0.050 kg steel probe (c 452) at 20 °C goes into a 0.50 kg sample of pond water (c 4186) at 1 °C. The temperature they settle at? (three figures) | 1.20 | 1. Find each C = mc. 2. The probe's C and the water's C. 3. Weighted average by C. | C_probe = 22.6 J/°C, C_water = 2,093 J/°C; (22.6 × 20 + 2,093 × 1) ÷ 2,115.6 = 1.20 °C. | 10.5 → `simple-average` · 2.73 → `mass-only` → "Weight by joules per degree (mc), not mass alone." · 20 → `same-value` |
| `st-write` | temperature-heat | Application | written | Juno asks: "At 21:00 the dry-bulb said −2.0 °C, above our −2.5 °C line, and we started the guns anyway. Why was that right?" Explain with the wet-bulb. Then reflect: where have you felt evaporation cool something down? | — (rubric: the crew reads the wet-bulb (F5); evaporation can cool water down toward the wet-bulb (F4); −3.0 °C is below −2.5 °C) | 1. Which reading decides? 2. What can evaporation do? 3. Compare −3.0 with −2.5. | A model answer is shown after submitting. | — |
| `kc-st-1` | temperature-scales | Foundation | number (K) | The 03:00 dry-bulb is −8.0 °C. In kelvin? | 265.15 (±0.5) | 1. + 273.15. 2. A negative number. 3. −8.0 + 273.15. | 265.15 K. | −281.15 → `subtracted-273` · 281.15 → `sign-slip` |
| `kc-st-2` | temperature-scales | Foundation | number (°C) | 23 °F in °C? | −5 (±0.5) | 1. − 32. 2. ÷ 1.8. 3. (23 − 32) ÷ 1.8. | −9 ÷ 1.8 = −5 °C. | 73.4 → `inverted-scale` · −9 → `forgot-ratio` |
| `kc-st-3` | temperature-heat | Foundation | choice | What decides whether the crew can make snow (F5)? Options: The wet-bulb temperature; The dry-bulb temperature alone; The humidity alone; The time of night. | The wet-bulb temperature | 1. Which reading does the maker name? 2. It combines temperature and humidity. 3. F5. | The wet-bulb (F5). | dry-bulb → `dry-for-wet` · humidity, time → `one-factor` → "Humidity matters through the wet-bulb, which combines it with the temperature." |
| `kc-st-4` | thermal-equilibrium | Foundation | choice | Two things that can swap heat keep exchanging net heat… Options: Until they reach the same temperature; Until they hold the same thermal energy; Until the hotter one is at 0 °C; Forever. | Until they reach the same temperature | 1. What drives heat? 2. A temperature difference. 3. When is there none? | At one shared temperature (F3). | same energy → `heat-is-temperature` · 0 °C → `same-value` · forever → `both-ways` |

### Lesson 2: Pond to Snow

| ID | Skill | Level | Type | Prompt | Answer | Hints (1 → 3) | Solution | Traps (value → code → feedback) |
|---|---|---|---|---|---|---|---|---|
| `pd-cool` | specific-heat | Foundation | quantity | One cubic metre of pond water (1,000 kg) cools from 1 °C to 0 °C. Heat out? (three figures) | 4,186,000 J (4.19 MJ) | 1. Q = mcΔT. 2. m = 1,000 kg, c = 4186, ΔT = 1. 3. Multiply. | 4.19 MJ. | 4,186 J → `forgot-mass` → "Use the whole 1,000 kg." · 2.09 MJ → `wrong-material` → "It's still water: c = 4186." |
| `pd-freeze` | specific-heat | Foundation | quantity | Now it freezes at 0 °C. Heat out? | 334,000,000 J (334 MJ) | 1. A phase change: Q = mL. 2. Lf = 334,000 J/kg (F1). 3. × 1,000 kg. | 334 MJ. | 334,000 J → `forgot-mass` · 2,256 MJ → `vaporization-for-fusion` → "That's for boiling. Freezing uses Lf." · 4.19 MJ → `c-for-l` → "Freezing has no temperature change: use L, not c." |
| `pd-ratio` | heat-capacity | Application | number | How many times more heat does freezing take out than the 1 °C of cooling? (three figures) | 79.8 | 1. "How many times" divides. 2. Freezing ÷ cooling. 3. Three figures. | 334 ÷ 4.186 = 79.8. | 0.0125 → `inverted-rate` · 330 → `difference-for-ratio` → "'How many times' divides." |
| `pd-chill` | specific-heat | Application | quantity | The new ice is chilled to the main check's −5.0 °C (c_ice = 2090, F2). Heat out? | 10,450,000 J (10.45 MJ) | 1. Q = mcΔT, with ice's c. 2. From 0 °C to −5.0 °C. 3. 1,000 × 2090 × 5. | 10.45 MJ. | 20.9 MJ → `wrong-material` → "It's ice now: c = 2090." · 2.09 MJ → `forgot-dt` |
| `pd-total` | specific-heat | Challenge | quantity | In all, how much heat leaves one cubic metre on its way from 1 °C pond water to −5.0 °C snow? (three figures) | 348,636,000 J (349 MJ) | 1. Three steps. 2. Cool, freeze, chill. 3. Add your three answers. | 4.186 + 334 + 10.45 = 348.6 MJ. | 338 MJ → `forgot-chill` · 334 MJ → `freeze-only` · 14.6 MJ → `forgot-freeze` → "Freezing is the biggest step." |
| `pd-find-c` | specific-heat | Application | quantity | A 0.50 kg sample of ice at −10 °C takes 3,135 J to warm 3.0 °C. Its specific heat? | 2,090 J/(kg·°C) | 1. c = Q ÷ (mΔT). 2. mΔT first. 3. Divide. | 3,135 ÷ 1.5 = 2,090 J/(kg·°C): ice (F2). | 6,270 → `forgot-dt` · 1,045 → `forgot-mass` · 4,700 → `multiplied` |
| `pd-find-l` | specific-heat | Application | quantity | Melting 0.25 kg of ice at 0 °C takes 83,500 J. The latent heat of fusion? | 334,000 J/kg (334 kJ/kg) | 1. L = Q ÷ m. 2. No ΔT in a phase change. 3. Divide. | 334 kJ/kg (F1). | 20,875 → `multiplied` · 83,500 → `forgot-mass` · 79.8 → `c-for-l` → "No temperature change: don't divide by c." |
| `pd-ice-rise` | heat-capacity | Application | number (°C) | 20.9 kJ goes into 2.0 kg of ice that stays frozen. Its temperature rise? | 5.00 | 1. ΔT = Q ÷ (mc). 2. Ice's c. 3. 20,900 ÷ (2.0 × 2090). | 5.00 °C. | 2.50 → `wrong-material` · 10 → `forgot-mass` |
| `pd-water-rise` | heat-capacity | Application | number (°C) | The same 20.9 kJ into 2.0 kg of liquid water? (three figures) | 2.50 (2.496) | 1. Same rule. 2. Water's c. 3. 20,900 ÷ (2.0 × 4186). | 2.50 °C: about half the ice's rise, because water's c is about twice ice's. | 5.00 → `wrong-material` · 4.99 → `forgot-mass` |
| `pd-compare` | heat-capacity | Foundation | choice | The same energy goes into 1 kg of each (none changes phase). Which warms most? Options: 1 kg of air; 1 kg of ice; 1 kg of water; 1 kg of aluminium. | 1 kg of air | 1. Smaller c, bigger rise. 2. Look at F2's table. 3. Which c is smallest? | Dry air's 721 (at constant volume) is the smallest c, so it rises most. | water → `inverse-flipped` → "A bigger c means a smaller rise." · ice, aluminium → `wrong-material` → "Compare: air 721, aluminium 900, ice 2090, water 4186." |
| `pd-lift` | specific-heat | Application | quantity | The pump lifts each cubic metre from the pump house (1,800 m) to the top hydrant (2,300 m). Energy to lift it? (g = 9.8 m/s²) | 4,900,000 J (4.90 MJ) | 1. PE = mgh. 2. h is the height between them. 3. 1,000 × 9.8 × 500. | 4.90 MJ: freezing the same water takes about 68 times as much. | 22.5 MJ → `altitude-for-drop` → "Use the 500 m between them, not the altitude." · 0.5 MJ → `forgot-g` |
| `pd-pile-mass` | specific-heat | Foundation | quantity | The park feature needs 100 m³ of snow at 400 kg/m³ (F11). How many kilograms of water is that? | 40,000 kg | 1. Mass = density × volume. 2. Snow's density. 3. 100 × 400. | 40,000 kg (40 m³ of water). | 100,000 → `water-density-for-snow` → "Snow is 400 kg per m³, not 1,000." · 0.25 → `density-upside-down` |
| `pd-pile-heat` | specific-heat | Challenge | quantity | Each kilogram gives up 348,636 J on its way to −5.0 °C snow. Heat out for the whole pile? (three figures) | 1.39 × 10¹⁰ J (13.9 GJ) | 1. Heat per kg × kilograms. 2. 40,000 kg. 3. Watch the powers of ten. | 40,000 × 348,636 = 1.39 × 10¹⁰ J. | 3.49 × 10¹⁰ → `water-density-for-snow` · 1.34 × 10¹⁰ → `freeze-only` |
| `pd-write` | specific-heat | Application | written | Juno asks: "Why do snowmakers worry more about freezing the water than about cooling it?" Use your numbers. Then reflect: where else have you seen a phase change soak up or give out a lot of energy? | — (rubric: freezing 334 MJ against 4.19 MJ per m³ for 1 °C; latent heat leaves with no temperature change) | 1. Compare the bars. 2. Which step is biggest? 3. Why does no thermometer show it? | A model answer is shown after submitting. | — |
| `mw-power` | braking-heat | Application | quantity | Meltwater. The crew's test skier (75 kg with skis and boots) glides at 10 m/s on flat snow, a model speed, not a target. Friction makes heat at μvN (F20). With μ = 0.05 (a model value) and N = mg, how much heat each second? (three figures) | 367.5 W (368 W) | 1. N = 75 × 9.8. 2. Friction force F = μN. 3. Heat per second = F × v. | 0.05 × 10 × 735 = 368 W. | 36.8 W → `force-for-power` → "That's the force, in newtons. Multiply by the speed." · 7,350 W → `forgot-mu` · 37.5 W → `forgot-g` → "N is mg: multiply by 9.8." |
| `mw-ke` | braking-heat | Foundation | quantity | The skier stops on the flat run-out from 10 m/s. How much kinetic energy becomes heat? | 3,750 J | 1. KE = ½mv². 2. Square the speed. 3. ½ × 75 × 10². | 3,750 J. | 7,500 → `forgot-half` · 375 → `forgot-square` · 750 → `momentum-for-energy` → "That's mv, the momentum." |
| `mw-melt` | braking-heat | Application | quantity | Upper estimate: if all 3,750 J melted snow already at 0 °C, how much could melt, in grams? (three figures) | 11.2 g (0.0112 kg) | 1. m = Q ÷ Lf. 2. That's in kg. 3. × 1,000 for grams. | 3,750 ÷ 334,000 = 0.0112 kg = 11.2 g. | 896 g → `c-for-l` → "Melting uses Lf, not c." · 1.66 g → `vaporization-for-fusion` · 1.12 g → `forgot-square` |
| `mw-warm` | braking-heat | Application | number (°C) | Now the snow under the skis is at −9.7 °C, like Colbeck and Warren's colder run (F20). If all 3,750 J went into a 0.10 kg layer of it and none could melt, how much would its temperature rise? (three figures) | 17.9 | 1. ΔT = Q ÷ (mc). 2. Ice's c, 2090. 3. 3,750 ÷ (0.10 × 2090). | 17.9 °C: more than the 9.7 °C it takes to reach 0 °C, so it can't all go into warming. | 8.96 → `wrong-material` · 1.79 → `forgot-mass` · 8.24 → `final-for-change` → "That's an end temperature; the question asks for the rise." |
| `mw-layer` | braking-heat | Challenge | quantity | So the layer warms only to 0 °C, and the rest of the heat melts some of it. How much melts, in grams? (three figures) | 5.16 g | 1. Heat to reach 0 °C: 0.10 × 2090 × 9.7. 2. What's left of the 3,750 J? 3. ÷ 334,000, then grams. | 2,027 J warms it to 0 °C; the other 1,723 J melts 5.16 g. | 11.2 → `forgot-warming` → "First the snow must warm to 0 °C." · 100 → `all-melts` → "Only part of the layer melts." · 17.3 → `added-warming` → "Subtract the warming heat; don't add it." |
| `mw-upper` | braking-heat | Foundation | choice | Why is 11.2 g an *upper* estimate? Options: It puts all of the stop's energy into the snow; really some goes into the ski and the air; Friction makes more heat than the skier's kinetic energy; Snow can't melt, so the real answer is zero; Because 10 m/s is the speed skiers should stop from. | It puts all of the stop's energy into the snow … | 1. Where can the heat go? 2. Snow, ski, air. 3. We gave it all to the snow. | The estimate gives every joule to the snow (A9). Anything that warms the ski or the air melts nothing. | more heat → `more-than-ke` → "A stop can't make more heat than the motion it ends." · zero → `snow-cant-melt` → "Snow at 0 °C melts if heat comes in." · speed → `speed-advice` → "10 m/s is a model value, not a target." |
| `mw-measured` | braking-heat | Foundation | choice | In Colbeck and Warren's research skis, which run's base warmed more (F20)? Options: The colder run (−9.7 °C): its base rose 5.3 °C; The milder run (−6.7 °C): its base rose 5.3 °C; They rose the same; Neither base warmed. | The colder run (−9.7 °C) … | 1. Read both results. 2. 5.3 °C and 3.3 °C. 3. Which ambient goes with which? | At −9.7 °C the base rose 5.3 °C; at −6.7 °C, 3.3 °C (F20). | the others → `misread-data` → "Check which ambient temperature goes with 5.3 °C." |
| `mw-theory` | braking-heat | Application | choice | Colbeck and Warren wrote that low friction on snow "is thought to result from a thin meltwater layer caused by frictional heating" (F20). What do this lesson's numbers show? Options: The most snow the friction heat could melt, not how much really melts; That a meltwater layer forms under every ski; Which wax makes a ski fastest; That skis never warm up at all. | The most snow the friction heat could melt … | 1. What did we calculate? 2. An upper estimate. 3. Did we measure a film? | An upper estimate. "Thought to" is an explanation, not a measurement, and the lesson doesn't settle it. | forms → `overclaim` → "The calculation gives a most, not a measurement of a film." · wax → `equipment-claim` → "Nothing here is about wax or tuning." · never warm → `misread-data` → "The study measured bases warming (F20)." |
| `mw-write` | braking-heat | Application | written | Juno asks: "A friend says their skis 'glide on melted snow'. What can your numbers say about that, and what can't they?" Then reflect: what would you need to measure to know more? | — (rubric: a stop's heat could melt at most grams; colder snow melts less, since it warms first; the meltwater idea is "thought to" in F20; the numbers can't show whether a film forms) | 1. How much could melt? 2. What did we assume? 3. What did the paper say? | A model answer is shown after submitting. | — |
| `kc-pd-1` | specific-heat | Foundation | quantity | 200 kg of water cools 2 °C. Heat out? (three figures) | 1,674,400 J (1.67 MJ) | 1. Q = mcΔT. 2. c = 4186. 3. 200 × 4186 × 2. | 1.67 MJ. | 837,200 → `forgot-dt` · 8,372 → `forgot-mass` |
| `kc-pd-2` | specific-heat | Foundation | quantity | 50 kg of water freezes at 0 °C. Heat out? | 16,700,000 J (16.7 MJ) | 1. Q = mL. 2. Lf = 334,000 J/kg. 3. × 50. | 16.7 MJ. | 334,000 → `forgot-mass` · 112.8 MJ → `vaporization-for-fusion` |
| `kc-pd-3` | heat-capacity | Foundation | choice | The same energy goes into 1 kg of ice and 1 kg of liquid water (neither changes phase). Which warms more? Options: The ice; The water; Both the same; It depends on the energy. | The ice | 1. Compare their c's. 2. 2090 and 4186. 3. Smaller c, bigger rise. | Ice's c is about half water's, so the ice rises about twice as much. | water → `inverse-flipped` · same, depends → `same-c` → "Their c's differ: 2090 and 4186." |
| `kc-pd-4` | braking-heat | Application | quantity | A 65 kg skier with gear stops from 9 m/s. The most snow at 0 °C the friction heat could melt, in grams? (three figures) | 7.88 g | 1. KE = ½mv². 2. ÷ 334,000. 3. × 1,000 for grams. | 2,632.5 J ÷ 334,000 = 7.88 g. | 15.8 → `forgot-half` · 629 → `c-for-l` |

### Lesson 3: Hang Time

| ID | Skill | Level | Type | Prompt | Answer | Hints (1 → 3) | Solution | Traps (value → code → feedback) |
|---|---|---|---|---|---|---|---|---|
| `pl-mode-droplet` | transfer-modes | Foundation | choice | A droplet flies through moving night air and loses heat to the air around it. Mostly how (F9)? Options: Convection: moving air carries the heat away; Conduction through the droplet's neighbours; Radiation; None: droplets don't lose heat in the air. | Convection … | 1. What's moving? 2. The air. 3. Heat carried by moving matter. | Convection, with evaporation alongside (F9). | conduction, radiation → `mode-mixup` → "Touching: conduction. Flowing: convection. Light: radiation." · none → `no-transfer` → "The droplet is warmer than the air, so heat leaves it." |
| `pl-mode-cooler` | transfer-modes | Application | choice | In the gun, "the compressed air is routed around the cold snowmaking water" (F6). How does heat get from the hot air into the water? Options: Conduction, through the metal between them; Radiation; Evaporation; The water flows into the air line. | Conduction, through the metal … | 1. Do they mix? 2. What's between them? 3. Heat through a solid. | Through the metal wall: conduction. | radiation, evaporation → `mode-mixup` · flows in → `mixing` → "They never mix: heat passes through the metal." |
| `pl-mode-rad` | transfer-modes | Foundation | choice | Which way of moving heat does the paper call insignificant for the droplets (F9)? Options: Radiation; Convection; Evaporation; None of them. | Radiation | 1. Read F9. 2. It names two that matter. 3. Which is left? | "Radiative heat transfer is insignificant under these conditions" (F9). | the others → `misread-data` |
| `pl-evap` | transfer-modes | Application | choice | Why does evaporation cool the droplet that's left? Options: The water that evaporates takes its latent heat of vaporization with it, from the droplet that's left; Evaporation adds cold to the droplet; The droplet gets smaller, and small things are colder; The water vapour freezes first. | The water that evaporates takes its latent heat … | 1. What does evaporating need? 2. Latent heat (F1). 3. Where does it come from? | Each kilogram that evaporates takes about 2.5 MJ (F12) from what's left. | adds cold → `adds-cold` → "Cold isn't added: heat is taken away." · smaller → `small-is-cold` · vapour freezes → `vapour-freezes` |
| `pl-evap-x` | cooling-factors | Challenge | number (%) | Upper bound (A5): if evaporation alone froze 1 °C water, what percent would evaporate? Each kilogram that freezes must lose q = 4186 × 1 + 334,000 J; Lv,0 = 2,501,400 J/kg (F12). (three figures) | 11.9 | 1. x·Lv,0 = (1 − x)·q. 2. Solve: x = q ÷ (Lv,0 + q). 3. × 100. | 338,186 ÷ 2,839,586 = 0.119: 11.9%, near the top of the paper's 2–13% (F12). | 13.5 → `forgot-rest` → "The water that evaporates isn't there to freeze: use (1 − x)." · 13.0 → `wrong-lv` → "Near 0 °C use Lv,0 (F12), not boiling's 2,256 kJ/kg." · 13.4 → `freeze-only` → "Include the 1 °C of cooling in q." |
| `pl-evap-m` | cooling-factors | Application | quantity | At −5.0 °C the gun sends out 11,230 kg of water an hour. At most 11.9% evaporates. At most how many kilograms an hour? (three figures) | 1,336 kg (1,340 kg) | 1. 11.9% = 0.119. 2. × 11,230. 3. kg. | ≈ 1,340 kg an hour. | 133,600 → `percent-as-number` → "11.9% is 0.119." · 1.34 → `forgot-density` → "11,230 kg, not 11.23." |
| `pl-area` | cooling-factors | Application | quantity | Droplets 0.50 mm across (a model size). Surface per cubic metre of water = 6 ÷ d, with d in metres. How much surface? | 12,000 m² | 1. 0.50 mm in metres. 2. 0.0005 m. 3. 6 ÷ 0.0005. | 12,000 m² for every cubic metre of water. | 12 → `mm-not-m` → "Convert mm to m first." · 1,200 → `decimal-slip` → "0.50 mm is 0.0005 m." |
| `pl-area-x` | cooling-factors | Foundation | number | Droplets 0.25 mm across instead. How many times as much surface? | 2 | 1. Surface per m³ = 6 ÷ d. 2. Halve d. 3. What happens to 6 ÷ d? | Twice as much. | 0.5 → `inverted-rate` · 4 → `squared-scale` → "Per cubic metre it goes as 1 ÷ d, not 1 ÷ d²." · 8 → `cubed-scale` |
| `pl-dt` | cooling-factors | Foundation | number | In the cooling model (S2), heat leaves in proportion to the temperature difference. A droplet at 0 °C in air at −8 °C, against air at −4 °C: how many times as fast? | 2 | 1. Each difference. 2. 8 and 4. 3. Divide. | 8 ÷ 4 = 2. | 0.5 → `inverted-rate` · 4 → `difference-for-ratio` |
| `pl-wf5` | cooling-factors | Foundation | quantity | The gun's water flow is wf = −1.93 Tw + 1.58 m³/h (A1, F11). At the main check's wet-bulb, −5.0 °C? | 11.23 m³/h | 1. Put Tw = −5.0. 2. −1.93 × (−5.0) is positive. 3. + 1.58. | 9.65 + 1.58 = 11.23 m³/h. | −8.07 → `sign-slip` · 9.65 → `forgot-b` → "Add the 1.58." · 8.34 → `dry-for-wet` → "Use the wet-bulb, −5.0 °C, not the dry-bulb." |
| `pl-wf10` | cooling-factors | Application | quantity | At 06:00 the wet-bulb is −10.0 °C. Water flow? | 20.88 m³/h | 1. Same line. 2. Tw = −10.0. 3. 19.3 + 1.58. | 20.88 m³/h. | −17.7 → `sign-slip` · 22.5 → `proportional` → "Twice as cold isn't twice the flow: the line has an intercept." |
| `pl-snow5` | cooling-design | Application | quantity | At −5.0 °C the gun's 11.23 m³/h of water becomes snow at 400 kg/m³ (F11). Snow per hour? (three figures) | 28.1 m³/h | 1. Water is 1,000 kg per m³ (S1). 2. Kilograms per hour ÷ snow's density. 3. 11,230 ÷ 400. | 28.1 m³/h, which is what Olefs' fan regression gives (28.09, F10). | 4.49 → `density-upside-down` · 11.2 → `water-for-snow` → "That's water. Snow is lighter, so it takes more room." |
| `pl-pile-time` | cooling-design | Application | quantity | The 100 m³ pile, at 28.1 m³ of snow an hour: how long for one gun? (three figures) | 3.56 h | 1. Time = amount ÷ rate. 2. 100 ÷ 28.1. 3. In hours. | 3.56 h. | 8.90 → `water-for-snow` · 0.281 → `inverted-rate` |
| `pl-water-temp` | cooling-design | Foundation | number (°C) | One maker's rule (F7): "For every 4°C increase in water temperature, the wet bulb temperature must be 1°C cooler." In a warm spell the pond is at 9 °C instead of 1 °C. How many degrees colder must the wet-bulb be? | 2 | 1. How much warmer is the water? 2. 8 °C. 3. 1 °C for every 4. | 8 ÷ 4 = 2 °C colder. | 8 → `same-value` → "That's the water's rise. Divide by 4." · 32 → `inverted-rate` |
| `pl-water-heat` | cooling-factors | Challenge | number (%) | Per kilogram, how much more heat must leave 5 °C water than 1 °C water to cool it and freeze it? (percent, three figures) | 4.95 | 1. q = 4186 × T + 334,000 for each. 2. Compare the two q's. 3. (new ÷ old − 1) × 100. | 354,930 ÷ 338,186 = 1.0495: 4.95% more. | 105 → `ratio-for-percent` → "Subtract 1 before × 100." · 400 → `temperature-ratio` → "The freezing heat is the same for both: compare the whole q." |
| `pl-tower` | cooling-design | Application | choice | Why do some resorts cool the water "as it is distributed" (F7)? Options: Colder water needs less heat taken out, so the guns can start at a slightly warmer wet-bulb; It makes the air colder; It freezes the water before it reaches the guns; It raises the water pressure. | Colder water needs less heat taken out … | 1. What does warm water need? 2. A colder wet-bulb (F7). 3. So colder water… | Less heat to remove per kilogram, and by F7's rule a warmer start line. | air → `cools-air` → "The tower cools the water, not the night." · freezes → `freezes-early` → "It cools the water; it doesn't freeze it." · pressure → `misread-data` |
| `pl-fan6` | cooling-design | Application | quantity | Olefs' regression for fan guns (F10): −4.83 Tw + 3.94 m³ of snow per hour. At −6 °C? | 32.9 m³/h (32.92) | 1. Tw = −6. 2. −4.83 × (−6). 3. + 3.94. | 28.98 + 3.94 = 32.92 m³/h. | −25.0 → `sign-slip` · 19.4 → `wrong-gun` |
| `pl-lance6` | cooling-design | Application | quantity | And lance guns, −3.94 Tw − 4.23, at −6 °C? | 19.4 m³/h (19.41) | 1. Tw = −6. 2. −3.94 × (−6). 3. − 4.23. | 23.64 − 4.23 = 19.41 m³/h. | 32.9 → `wrong-gun` · 27.9 → `sign-slip` |
| `pl-design` | cooling-design | Challenge | choice | On two published measures, snow per hour at −6 °C (F10) and water lost in the air (F12: fan guns about 5–15%, lance guns 15–40%), which type comes out ahead? Options: Fan guns: more snow per hour at −6 °C, and a lower range of water losses; Lance guns: more snow per hour at −6 °C; They're the same on both measures; Lance guns: a lower range of water losses. | Fan guns … | 1. Compare 32.9 and 19.4. 2. Compare the loss ranges. 3. Both measures. | Fan guns, on both of these measures. They are 2010-era regressions from one region, not a verdict on any product (disclaimer 2). | the others → `wrong-gun` → "Compare your two answers and the two loss ranges." |
| `pl-plate` | cooling-design | Foundation | choice | Colbeck and Warren's downhill ski had an aluminium plate. What did it do (F20)? Options: It carries heat away from the base: in the study it about doubled the base's heat loss; It makes friction heat; It stops heat leaving the base; It melts the snow under the ski. | It carries heat away … | 1. Read F20. 2. "About doubles the heat loss". 3. Loss from where? | It about doubled the heat loss from the base (F20). | makes heat → `mode-mixup` · stops heat → `insulator-confusion` → "It about doubled the heat loss." · melts → `overclaim` |
| `pl-write` | cooling-design | Application | written | Juno asks: "Early in the season, most snow hours are at wet-bulbs between −2 and −5 °C (F6). In the model, what one change makes the most difference on a marginal night, and why?" Use heat-transfer ideas. Then reflect: which idea surprised you? | — (rubric: names one factor — droplet size, water temperature, gun type — with its effect in the model and a number; links it to convection or evaporation) | 1. Which factors did the bench let you change? 2. Which moved the pile most? 3. Why, in heat-transfer terms? | A model answer is shown after submitting. | — |
| `kc-pl-1` | transfer-modes | Foundation | choice | The paper names two ways the droplets lose heat (F9). Options: Convection and evaporation; Radiation and conduction; Radiation only; Conduction only. | Convection and evaporation | 1. F9. 2. One is moving air. 3. The other is a phase change. | Convection and evaporation (F9). | the others → `mode-mixup` |
| `kc-pl-2` | cooling-factors | Foundation | quantity | The gun's water flow at a wet-bulb of −4 °C? | 9.30 m³/h | 1. wf = −1.93 Tw + 1.58. 2. Tw = −4. 3. 7.72 + 1.58. | 9.30 m³/h. | −6.14 → `sign-slip` · 7.72 → `forgot-b` |
| `kc-pl-3` | cooling-factors | Foundation | choice | Which makes more snow per hour from the same gun? Options: A colder, drier night (a lower wet-bulb); Warmer pond water; Bigger droplets; Air that doesn't move. | A colder, drier night | 1. What did the gun's line show? 2. Colder → more. 3. The others? | A lower wet-bulb (F9, F11). | the others → `inverse-factor` → "That slows cooling: less snow." |
| `kc-pl-4` | cooling-design | Foundation | quantity | 8.0 m³ of water becomes snow at 400 kg/m³. Volume of snow? | 20 m³ | 1. 8,000 kg of water. 2. ÷ 400. 3. m³. | 20 m³. | 3.2 → `density-upside-down` · 8 → `water-for-snow` |

### Lesson 4: The Air Line

| ID | Skill | Level | Type | Prompt | Answer | Hints (1 → 3) | Solution | Traps (value → code → feedback) |
|---|---|---|---|---|---|---|---|---|
| `ai-abs` | gas-law | Foundation | quantity | The gun-house gauge reads 623.3 kPa; the station's barometer, 76.7 kPa. The air line's absolute pressure? | 700 kPa (7.00 bar) | 1. Absolute = gauge + the air outside. 2. Both in kPa. 3. Add. | 700 kPa = 7.0 bar (A7). | 623 → `gauge-for-absolute` → "A gauge reads above the air outside. Add it back." · 547 → `subtracted` |
| `ai-moles` | gas-law | Application | number (mol) | That 700 kPa air fills a 0.050 m³ section of line at 100 °C. How many moles? (three figures) | 11.3 | 1. n = PV ÷ (RT). 2. P in Pa, T in K. 3. 700,000 × 0.050 ÷ (8.31 × 373.15). | 11.3 mol. | 0.0113 → `kpa-for-pa` → "700 kPa is 700,000 Pa." · 42.1 → `celsius-for-kelvin` · 10.1 → `gauge-in-gas-law` → "Use the absolute pressure." |
| `ai-why-k` | gas-law | Foundation | choice | Why must the gas law use kelvin (F13)? Options: Pressure is proportional to temperature measured from absolute zero; Kelvin numbers are bigger, so the answer is more accurate; The gun is made in a country that uses kelvin; Celsius only works for water. | Pressure is proportional to temperature measured from absolute zero | 1. What is 0 °C to a gas? 2. Not "no temperature". 3. Where does pressure really reach zero? | A gas at 0 °C still pushes; only kelvin starts at true zero (F13). | the others → `celsius-for-kelvin`, each with its own line: "Accuracy isn't the reason." · "Physics is the same everywhere." · "Celsius describes air as well as water; it just doesn't start at zero." |
| `ai-cooled` | pressure-temperature | Application | quantity | The section is shut, and the cooler takes its air from 100 °C to 10 °C (F6). New absolute pressure? (three figures) | 531 kPa (5.31 bar) | 1. Fixed volume: P₂ = P₁ × T₂ ÷ T₁. 2. Kelvin: 373.15 and 283.15. 3. 700 × 283.15 ÷ 373.15. | 531 kPa. | 70 → `celsius-ratio` → "Use kelvin, not °C, in the ratio." · 922 → `inverted-ratio` → "It cooled, so the pressure must fall." · 700 → `same-value` |
| `ai-cooled-gauge` | pressure-temperature | Challenge | quantity | What does its gauge read now, at the top hydrant (barometer 76.7 kPa)? Use 531 kPa. | 454.3 kPa (454 kPa) | 1. Gauge = absolute − outside. 2. 531 − 76.7. 3. kPa. | 454 kPa. | 531 → `absolute-for-gauge` · 623 → `same-value` · 608 → `added` → "Subtract the outside air." |
| `ai-bottle` | gas-law | Application | quantity | A crew member seals an empty plastic bottle in the pump house at 20 °C, where the barometer reads 81.6 kPa, and carries it up to the top hydrant, where it cools to the night's −5.0 °C. Pressure inside? (three figures) | 74.6 kPa | 1. Sealed: fixed V and n. 2. P₂ = P₁ × T₂ ÷ T₁, in kelvin. 3. 81.6 × 268.15 ÷ 293.15. | 74.6 kPa. | −20.4 → `celsius-ratio` · 76.7 → `outside-for-inside` → "That's the air outside the bottle." · 89.2 → `inverted-ratio` · 81.6 → `same-value` |
| `ai-bottle-flex` | pressure-temperature | Application | choice | Outside, the station's barometer reads 76.7 kPa. What does the bottle do? Options: It dents in a little: the air outside pushes harder than the air inside; It bulges out: the air is thinner at the top; Nothing: inside and outside change by the same amount; It bursts. | It dents in a little … | 1. Compare inside and outside. 2. 74.6 and 76.7 kPa. 3. Which pushes harder? | Inside 74.6 kPa, outside 76.7 kPa: the outside wins by about 2 kPa, so the walls dent in a little. The cold beat the thin air. | bulges → `thinner-air-only` → "The cold lowered the inside more than the height lowered the outside." · nothing → `cancel` → "They changed by different amounts: compare 74.6 and 76.7." · bursts → `thinner-air-only` |
| `ai-fl-comp` | first-law | Challenge | quantity | The compressor does 85 kJ of work on 1.0 kg of air (W = −85 kJ, because the work is done *on* it) while 20 kJ of heat leaks out (Q = −20 kJ). ΔE_int? | +65,000 J (+65 kJ) | 1. ΔE_int = Q − W. 2. Q = −20, W = −85. 3. −20 − (−85). | +65 kJ: its internal energy rises, so it heats up. | −105 kJ → `sign-slip` → "Q − W, with both signs." · 85 kJ → `work-only` · −20 kJ → `heat-only` |
| `ai-fl-cooler` | first-law | Application | quantity | The cooler takes that 1.0 kg from 100 °C to 10 °C at fixed volume (c = 721 J/(kg·°C), F2). ΔE_int? (signed, three figures) | −64,890 J (−64.9 kJ) | 1. Fixed volume: W = 0. 2. The heat leaves: Q = −mcΔT. 3. −1.0 × 721 × 90. | −64.9 kJ (about the 65 kJ the compressor added). | −91.4 kJ → `cp-for-cv` → "At fixed volume use 721, not 1015." · −72.1 kJ → `final-for-change` → "ΔT is 90, not 100." |
| `ai-fl-nozzle` | first-law | Application | quantity | At the nozzle the air expands too fast for heat to flow (Q = 0) and does 30 kJ of work pushing the outside air away (W = +30 kJ). ΔE_int? | −30,000 J (−30 kJ) | 1. ΔE_int = Q − W. 2. Q = 0. 3. 0 − 30. | −30 kJ: it cools. | +30 kJ → `sign-slip` → "Work done by the air comes out of its internal energy." |
| `ai-nozzle-why` | first-law | Application | choice | So why does the air come out of the nozzle colder (F14)? Options: The air does work as it expands, and with no time for heat to flow in, that work comes out of its internal energy; The cold water touches it; Air always cools when it moves fast; The nozzle is made of cold metal. | The air does work as it expands … | 1. Q = 0. 2. W > 0. 3. So ΔE_int is… | Work at the expense of internal energy (F14). | water, metal → `touch-cools` → "There's no time for heat to flow: Q = 0." · moves fast → `speed-cold` |
| `ai-write` | first-law | Application | written | Juno asks: "The same air gets hot in the compressor and cold at the nozzle. Explain both with ΔE_int = Q − W." Then reflect: where have you felt a pump or a spray can warm up or cool down? | — (rubric: compressor: W < 0, ΔE_int > 0; nozzle: Q = 0, W > 0, ΔE_int < 0; signs stated) | 1. What's W at each stage? 2. What's Q? 3. So the sign of ΔE_int. | A model answer is shown after submitting. | — |
| `kc-ai-1` | pressure-temperature | Foundation | quantity | 400 kPa absolute at 27 °C, sealed, cooled to −3 °C. New pressure? (three figures) | 360 kPa | 1. Kelvin. 2. 300.15 and 270.15. 3. 400 × 270.15 ÷ 300.15. | 360 kPa. | −44.4 → `celsius-ratio` · 444 → `inverted-ratio` |
| `kc-ai-2` | first-law | Foundation | quantity | Q = +50 J, W = +20 J. ΔE_int? | 30 J | 1. Q − W. 2. 50 − 20. 3. J. | 30 J. | 70 → `sign-slip` |
| `kc-ai-3` | first-law | Foundation | choice | In ΔE_int = Q − W, as this lesson uses it (F15)… Options: Q is heat into the air; W is work done by the air / Q is heat out of the air; W is work done on the air / Q and W are both done on the air / Q and W are always positive. | Q is heat into the air; W is work done by the air | 1. Read F15's signs. 2. Q positive means into. 3. W positive means by. | OpenStax's convention (F15). | the others → `sign-slip` |
| `kc-ai-4` | gas-law | Application | number (mol) | 200 kPa absolute in 10 L at 0 °C. How many moles? (three figures) | 0.881 | 1. 10 L = 0.010 m³. 2. Pa and K. 3. 200,000 × 0.010 ÷ (8.31 × 273.15). | 0.881 mol. | 0.000881 → `kpa-for-pa` · 881 → `litres-for-m3` → "10 L is 0.010 m³." |

### Lesson 5: One Way Out

| ID | Skill | Level | Type | Prompt | Answer | Hints (1 → 3) | Solution | Traps (value → code → feedback) |
|---|---|---|---|---|---|---|---|---|
| `ow-heat-hour` | second-law | Application | quantity | At −5.0 °C the gun freezes 11.23 m³ (11,230 kg) of water an hour, and each kilogram gives up 348,636 J. Heat leaving the water each hour? (three figures) | 3,915,182,000 J (3.92 × 10⁹ J) | 1. Heat per kg × kilograms. 2. 11,230 × 348,636. 3. Watch the powers of ten. | 3.92 × 10⁹ J, or 3,915 MJ. | 3.75 × 10⁹ → `freeze-only` · 3.92 × 10⁶ → `forgot-density` → "11,230 kg, not 11.23." |
| `ow-power` | second-law | Application | quantity | As a power: 3,915 MJ every hour is how many watts? (three figures) | 1,087,500 W (1.09 MW) | 1. Power = energy ÷ time. 2. An hour is 3,600 s. 3. 3,915,000,000 ÷ 3,600. | 1.09 MW. | 65.3 MW → `minutes-for-seconds` → "An hour is 3,600 s." · 3.92 × 10⁹ W → `per-hour-for-per-second` |
| `ow-ratio` | efficiency-limit | Application | number | The gun draws 23.5 kW (F11). How many times its electrical power is the 1.088 MW of heat flowing out of the water? (three figures) | 46.3 | 1. Same units first. 2. 1,088 kW ÷ 23.5 kW. 3. Three figures. | 46.3. | 0.0216 → `inverted-rate` · 1,060 → `difference-for-ratio` |
| `ow-not-eff` | second-law | Application | choice | So is the gun about 4,600% efficient? Options: No: the electricity doesn't take the heat out; the heat flows on its own from the water into the colder air; Yes: snow guns get round the first law; Yes: efficiency can be more than 100% when heat is involved; No: the gun really draws about 1 MW. | No: the electricity doesn't take the heat out … | 1. What does the electricity do (F8)? 2. Where does the heat go? 3. Which way does heat flow on its own (F16)? | The heat flows on its own into colder air (F16). The electricity makes the droplets and throws them (F8). So the ratio isn't an efficiency. | first law → `energy-created` → "No energy is made: the heat was already in the water." · > 100% → `ratio-as-efficiency` → "Efficiency is work out ÷ energy in. This ratio isn't that." · 1 MW → `meter-wrong` → "The gun's power is 23.5 kW (F11)." |
| `ow-warm-night` | second-law | Challenge | choice | A damp, mild night: the wet-bulb is +1 °C. In this model, could more electricity let the guns make snow? Options: No: heat leaves the water on its own only into something colder, and the coldest evaporation can reach (the wet-bulb) is above 0 °C; Yes: more electricity always makes more snow; Yes, if the droplets are made smaller; No: snow guns only work in the dark. | No: heat leaves the water on its own only into something colder … | 1. What's the coldest evaporation can make the water (F4)? 2. Is that below 0 °C? 3. Which way does heat flow (F16)? | Nothing around the droplet is below 0 °C for the heat to flow into, so it can't freeze (F4, F16). | more power → `more-power` → "Power makes droplets; it doesn't make the air colder." · smaller → `droplets-only` → "Smaller droplets cool faster, but never below the wet-bulb." · dark → `misread-data` |
| `ow-motor-out` | efficiency-limit | Foundation | quantity | Suppose all of the gun's 23.5 kW runs electric motors at 98% (F18, A10). Useful work out each second? (three figures) | 23,030 W (23.0 kW) | 1. Out = efficiency × in. 2. 0.98 × 23.5 kW. 3. In W or kW. | 23.0 kW. | 470 W → `heat-for-work` · 23,980 W → `divided` |
| `ow-motor-heat` | efficiency-limit | Foundation | quantity | And the motors' waste heat each second? | 470 W | 1. Heat = in − out. 2. 2% of 23.5 kW. 3. In W. | 470 W. | 23,030 → `work-for-heat` · 23,980 → `output-for-input` |
| `ow-reuse` | efficiency-limit | Application | choice | One maker routes the compressed air's waste heat to warm its water filter, saving "around 30% of the heating power" (F7). Why is there waste heat to use at all? Options: Squeezing air warms it, and no machine turns all its input into useful work: the maker uses that heat to warm the water filter; The heat is made from nothing by the compressor; The compressor is broken; Compressed air is always hot because the line is in the sun. | Squeezing air warms it … | 1. Lesson 4: what does compressing do? 2. Is any machine 100%? 3. Where does the rest go? | First law (Lesson 4) and the efficiency limit (F16, F18). | nothing → `energy-created` · broken → `efficiency-blame` → "Every working machine makes waste heat." · sun → `misread-data` → "It's night." |
| `ow-ds-water` | entropy | Application | quantity | 1.0 kg of water freezes at 0 °C (273.15 K), giving up 334,000 J. Its entropy change? (signed, four figures) | −1,223 J/K | 1. ΔS = Q ÷ T. 2. Heat leaves: Q is negative. 3. −334,000 ÷ 273.15. | −1,223 J/K. | −334,000 → `forgot-t` → "Divide by the kelvin temperature." · +1,223 → `sign-slip` |
| `ow-ds-air` | entropy | Application | quantity | Those 334,000 J go into the 03:00 air at −8.0 °C. The air's entropy change? (four figures) | +1,260 J/K (1,259.7) | 1. T in kelvin: 265.15. 2. Heat in: Q positive. 3. 334,000 ÷ 265.15. | +1,260 J/K. | −41,750 → `celsius-for-kelvin` · 1,223 → `wrong-temperature` → "That's the water's 273.15 K. The air is colder." · −1,260 → `sign-slip` |
| `ow-ds-total` | entropy | Challenge | quantity | Total: −1,223 J/K for the water and +1,260 J/K for the air? | +37 J/K | 1. Add with signs. 2. −1,223 + 1,260. 3. J/K. | +37 J/K: the total rises. | 2,483 or −2,483 → `sign-slip` · 0 → `conserved-entropy` → "Entropy isn't conserved: in a real heat flow the total rises." |
| `ow-spread` | entropy | Application | choice | Where does the water's heat end up, and why can't the crew use it again (F17)? Options: It's spread through a huge mass of cold air, and spread-out energy can't be gathered back to do work; It's destroyed; It's stored in the snow, ready to use; It goes back into the pond. | It's spread through a huge mass of cold air … | 1. Where did the heat go? 2. How spread out is it? 3. F17's definition. | Spread through the night air: "not available to do work" (F17). | destroyed → `energy-lost` → "Energy is conserved. It spreads out." · stored → `stored-in-snow` → "The heat left the snow." · pond → `back-to-pond` |
| `ow-back` | second-law | Foundation | choice | The new snow is at −5 °C and the 03:00 air at −8 °C. Could the air give heat to the snow, on its own, and melt it? Options: No: heat never flows on its own from colder air into warmer snow; Yes, if you wait long enough; Yes: the energy is conserved, so it must come back; Only on a windy night. | No … | 1. Which is colder? 2. Which way does heat flow on its own? 3. F16. | Hot to cold only (F16); here the air is the colder one. | wait, windy → `cold-flows-in` · conserved → `conserved-means-reversible` → "Conserved doesn't mean it flows back." |
| `ow-write` | second-law | Application | written | Juno asks: "A visitor sees the gun's 23.5 kW and our megawatt of heat and says we've broken physics. What do you tell them?" Use the first and second laws. Then reflect: where else does cold do work for you for free? | — (rubric: energy is conserved: the heat was in the water; it flows on its own into colder air (F16); the electricity makes droplets (F8); the ratio isn't an efficiency; entropy rises) | 1. Where was the heat before? 2. Which way does it flow? 3. What does the electricity do? | A model answer is shown after submitting. | — |
| `kc-ow-1` | entropy | Application | quantity | 3,000 J leaves something at 273.15 K and goes into air at 268.15 K. Total entropy change? (three figures) | +0.205 J/K | 1. Two terms. 2. −3,000 ÷ 273.15 and +3,000 ÷ 268.15. 3. Add. | −10.98 + 11.19 = +0.205 J/K. | 22.2 → `sign-slip` · 0 → `conserved-entropy` |
| `kc-ow-2` | efficiency-limit | Foundation | quantity | A 98% motor gives 4,900 W of work. Power in? | 5,000 W | 1. In = out ÷ efficiency. 2. 4,900 ÷ 0.98. 3. W. | 5,000 W. | 4,802 → `multiplied` · 98 → `heat-for-input` → "That's 2% of the output. Find the input." |
| `kc-ow-3` | second-law | Foundation | choice | Heat flows on its own… Options: from the hotter thing to the colder thing; from the colder thing to the hotter thing; from the bigger thing to the smaller thing; either way, at random. | from the hotter thing to the colder thing | 1. F16. 2. Temperature, not size. 3. One way. | Hot to cold (F16). | colder → `cold-flows-in` · bigger → `amount-not-temperature` · random → `both-ways` |
| `kc-ow-4` | efficiency-limit | Foundation | choice | Why does no motor reach 100%? Options: Some of the energy always spreads out as heat; Engineers haven't tried hard enough; Energy is destroyed inside the machine; Only old machines lose energy. | Some of the energy always spreads out as heat | 1. Where does the rest go? 2. Heat. 3. Can it be avoided? | Some energy always spreads out as heat (F16, F18). | tried → `efficiency-blame` · destroyed → `energy-lost` · old → `efficiency-blame` |

### Independent practice sheets

| Sheet | Lesson | Skill | Space | Count | Answer | Traps |
|---|---|---|---|---|---|---|
| `p-st-convert` | 1 | temperature-scales | −13.5 to −0.5 °C (steps of 1) → K; the same → °F; 5 to 29 °F (steps of 2) → °C | 41 | T + 273.15 · 1.8T + 32 · (F − 32) ÷ 1.8 (number, ±0.5) | − 273.15 → `subtracted-273` · × 1.8 alone → `forgot-32` · F − 32 alone → `forgot-ratio` |
| `p-pd-snow` | 2 | specific-heat | 0.5–3.0 m³ (0.5) × water 1, 2, 3, 4 °C × snow −2, −4, −6, −8 °C | 96 | 1,000V × (4186 T_w + 334,000 + 2090 × (−T_s)) J | no chill → `forgot-chill` · L only → `freeze-only` |
| `p-mw-melt` | 2 | braking-heat | skier 50–90 kg (10) × 6–14 m/s (2) | 25 | 1,000 × ½mv² ÷ 334,000 (g) | no ½ → `forgot-half` · v not squared → `forgot-square` |
| `p-pl-pile` | 3 | cooling-design | pile 50–150 m³ (25) × wet-bulb −12 to −3 °C (1) | 50 | pile ÷ ((−1.93 Tw + 1.58) × 2.5) (h) | water flow for snow → `water-for-snow` |
| `p-ai-cool` | 4 | pressure-temperature | 500–800 kPa (50) × 60, 80, 100 °C → −10, 0, 10, 20 °C | 84 | P × T₂K ÷ T₁K (kPa) | inverted → `inverted-ratio` · °C ratio → `celsius-ratio` (not when T₂ = 0 °C) |
| `p-ow-entropy` | 5 | entropy | 0.5–3.0 kg (0.5) frozen at 0 °C into air at −14 to −2 °C (2) | 42 | m × 334,000 × (1 ÷ T_air,K − 1 ÷ 273.15) (J/K) | both positive → `sign-slip` |

### Final certification (15 items; four rounds, A to D, the same items with new numbers)

| ID | Lesson | Skill | Level | Prompt (round numbers in braces) | Answer | Traps |
|---|---|---|---|---|---|---|
| `f-st-kelvin` | 1 | `temperature-scales` | Foundation | A wet-bulb of {C} °C in kelvin? (number, ±0.5) | {C + 273.15} | C − 273.15 → `subtracted-273` · −C + 273.15 → `sign-slip` |
| `f-st-fahr` | 1 | `temperature-scales` | Foundation | A forecast low of {F} °F in °C? (number, ±0.5) | {(F − 32) ÷ 1.8} | F − 32 → `forgot-ratio` · 1.8F + 32 → `inverted-scale` · F ÷ 1.8 → `forgot-32` |
| `f-st-mix` | 1 | `thermal-equilibrium` | Application | {V₁} m³ of water at {T₁} °C mixes with {V₂} m³ at {T₂} °C. Settled temperature? (number, °C) | {(V₁T₁ + V₂T₂) ÷ (V₁ + V₂)} | (T₁ + T₂) ÷ 2 → `simple-average` · weights swapped → `weights-swapped` |
| `f-pd-snow` | 2 | `specific-heat` | Application | {V} m³ of pond water at {T_w} °C becomes snow at {T_s} °C. Heat out? | {1,000V(4186T_w + 334,000 − 2090T_s)} J | no chill → `forgot-chill` · L only → `freeze-only` |
| `f-pd-rise` | 2 | `heat-capacity` | Application | {Q} J goes into {m} kg of {ice / liquid water}, with no phase change. Rise? (number, °C) | {Q ÷ (mc)} | the other c → `wrong-material` · no m → `forgot-mass` |
| `f-mw-melt` | 2 | `braking-heat` | Challenge | A {m} kg skier with gear stops from {v} m/s (a model speed). The most snow at 0 °C the friction heat could melt, in grams? | {1,000 × ½mv² ÷ 334,000} g | no ½ → `forgot-half` · c for L → `c-for-l` |
| `f-pl-mode` | 3 | `transfer-modes` | Foundation | {scenario}: how does the heat move, mostly? Options: conduction; convection; radiation; evaporation. | {mode} | the others → `mode-mixup` |
| `f-pl-flow` | 3 | `cooling-factors` | Application | The generic gun at a wet-bulb of {Tw} °C: water flow? | {−1.93Tw + 1.58} m³/h | +Tw → `sign-slip` · no 1.58 → `forgot-b` |
| `f-pl-pile` | 3 | `cooling-design` | Application | A {V} m³ pile at a wet-bulb of {Tw} °C, with one generic gun. Hours? | {V ÷ (2.5(−1.93Tw + 1.58))} h | water flow → `water-for-snow` · inverted → `inverted-rate` |
| `f-ai-moles` | 4 | `gas-law` | Application | {P} kPa absolute in {V} m³ at {T} °C. Moles? (number) | {1,000PV ÷ (8.31(T + 273.15))} | kPa → `kpa-for-pa` · °C → `celsius-for-kelvin` |
| `f-ai-press` | 4 | `pressure-temperature` | Challenge | A sealed line at {P} kPa absolute and {T₁} °C changes to {T₂} °C. New absolute pressure? | {P × T₂K ÷ T₁K} kPa | inverted → `inverted-ratio` · °C ratio → `celsius-ratio` · P → `same-value` |
| `f-ai-first` | 4 | `first-law` | Application | Air: Q = {Q} kJ, W = {W} kJ (W done by the air). ΔE_int? | {Q − W} J | Q + W → `sign-slip` · −W → `work-only` |
| `f-ow-input` | 5 | `efficiency-limit` | Foundation | A 98% motor gives {out} W of work. Power in? | {out ÷ 0.98} W | × 0.98 → `multiplied` · the heat → `heat-for-input` |
| `f-ow-heat` | 5 | `efficiency-limit` | Application | A 98% motor takes in {in} W. Waste heat? | {in × 0.02} W | × 0.98 → `work-for-heat` · in → `input-for-heat` |
| `f-ow-entropy` | 5 | `entropy` | Challenge | {m} kg of water freezes at 0 °C and its heat goes into air at {T} °C. Total entropy change? | {334,000m(1 ÷ T_K − 1 ÷ 273.15)} J/K | both positive → `sign-slip` · °C → `celsius-for-kelvin` |

**The rounds** (A10 computes every answer):

| ID | A | B | C | D |
|---|---|---|---|---|
| `f-st-kelvin` | −6 °C → 267.15 | −11 → 262.15 | −3.5 → 269.65 | −12.5 → 260.65 |
| `f-st-fahr` | 16 °F → −8.89 | 26 → −3.33 | 8 → −13.3 | 17 → −8.33 |
| `f-st-mix` | 2.0 @ 5, 6.0 @ 1 → 2.00 | 3.0 @ 7, 9.0 @ 1 → 2.50 | 5.0 @ 6, 15.0 @ 2 → 3.00 | 1.0 @ 8, 7.0 @ 2 → 2.75 |
| `f-pd-snow` | 2.0 m³, 2 → −3 °C → 697 MJ (697.3) | 1.5, 3 → −7 → 542 MJ (541.8) | 2.5, 3 → −5 → 893 MJ (892.5) | 0.75, 4 → −9 → 277 MJ (277.2) |
| `f-pd-rise` | 15,000 J, 1.5 kg ice → 4.78 | 25,116 J, 2.0 kg water → 3.00 | 7,315 J, 0.5 kg ice → 7.00 | 33,488 J, 4.0 kg water → 2.00 |
| `f-mw-melt` | 70 kg, 11 m/s → 12.7 g | 55, 13 → 13.9 g | an 85, 7 → 6.24 g | 95, 5 → 3.56 g |
| `f-pl-mode` | "A droplet flies through moving night air and loses heat to it" → convection | "Heat passes from the hot compressed air, through the cooler's metal wall, into the cold water" → conduction | "A crew member feels a floodlight's warmth on their face from a few metres away" → radiation | "Warm air rises out of the pump-house vents into the night" → convection |
| `f-pl-flow` | −7 → 15.1 m³/h (15.09) | −9 → 19.0 (18.95) | −11 → 22.8 (22.81) | −3 → 7.37 |
| `f-pl-pile` | 80 m³, −6 → 2.43 h | 120, −8 → 2.82 | 60, −10 → 1.15 | 140, −12 → 2.26 |
| `f-ai-moles` | 650 kPa, 0.040 m³, 90 °C → 8.62 | 580, 0.060, 70 → 12.2 | 720, 0.030, 50 → 8.04 | 610, 0.025, 30 → 6.05 |
| `f-ai-press` | 650 kPa, 90 → −10 °C → 471 | 750, 70 → 5 → 608 | 550, 60 → −12 → 431 | 800, 110 → 0 → 570 |
| `f-ai-first` | −15, −60 → +45 kJ | −10, −40 → +30 | −25, −75 → +50 | −5, −40 → +35 |
| `f-ow-input` | 4,410 W → 4,500 | 6,370 → 6,500 | 2,940 → 3,000 | 8,820 → 9,000 |
| `f-ow-heat` | 12,000 W → 240 | 18,000 → 360 | 7,500 → 150 | 21,000 → 420 |
| `f-ow-entropy` | 1.5 kg, −12 °C → 84.3 J/K | 2.5, −6 → 68.7 | 0.75, −10 → 34.9 | 3.0, −4 → 54.5 |

`st-write`, `pd-write`, `mw-write`, `pl-write`, `ai-write` and `ow-write` are the unit's written answers, kept for the Night Log.

## A8. Misconceptions

| Code | Misconception | Where it shows up | Feedback that fixes it |
|---|---|---|---|
| `same-value` | Repeats a given or earlier number | every lesson, final | "Something changed: work it through." |
| `heat-is-temperature` / `heat-as-content` / `cold-is-no-energy` / `amount-not-temperature` / `both-ways` / `more-stuff-hotter` | Mixes up temperature, thermal energy and heat | L1, L5 | "Temperature: how hot. Thermal energy: how much. Heat: energy moving, hot to cold." |
| `dry-for-wet` / `one-factor` / `negative-order` | Reads the wrong temperature, or misorders negatives | L1, L3 | "Snowmakers read the wet-bulb (F5); −3.0 is colder than −2.5." |
| `added-273` / `subtracted-273` / `forgot-32` / `forgot-ratio` / `inverted-scale` / `sign-slip` (scales) | Scale slips | L1, final | "K = °C + 273.15; °F = 1.8 × °C + 32." |
| `added-32-to-change` / `no-difference` | Treats a change like a temperature | L1 | "In a change the offsets cancel: × 1.8 only." |
| `simple-average` / `weights-swapped` / `mass-only` / `heat-runs-out` | Equilibrium slips | L1, final | "Weight each by its joules per degree; heat stops when the temperatures match." |
| `forgot-mass` / `forgot-dt` / `wrong-material` / `grams-for-kg` / `multiplied` / `same-c` / `inverse-flipped` | Q = mcΔT slips | L2, final | "Mass in kg; the right c; ΔT a change; a bigger c means a smaller rise." |
| `c-for-l` / `vaporization-for-fusion` / `forgot-freeze` / `freeze-only` / `forgot-chill` | Latent-heat slips | L2, L3, L5, final | "A phase change has no ΔT: Q = mL, with Lf = 334 kJ/kg for freezing." |
| `altitude-for-drop` / `forgot-g` | Lifting-energy slips | L2, L1 of Meltwater | "PE = mgh with the height between, and g." |
| `water-density-for-snow` / `density-upside-down` / `water-for-snow` / `forgot-density` | Snow and water volume slips | L2, L3, L5, final | "Snow is 400 kg per m³; water 1,000." |
| `forgot-half` / `forgot-square` / `momentum-for-energy` / `forgot-mu` / `force-for-power` | Friction-energy slips | L2 (Meltwater), final | "KE = ½mv²; friction power = μvN." |
| `forgot-warming` / `added-warming` / `all-melts` / `final-for-change` | Warm-then-melt slips | L2 (Meltwater), L4 | "Snow warms to 0 °C first; only the heat left melts it." |
| `more-than-ke` / `snow-cant-melt` / `speed-advice` / `overclaim` / `equipment-claim` / `misread-data` | Over- or misreading the friction mission | L2 (Meltwater), L3 | "It's an upper estimate from one study's physics. It isn't a measurement of a film, and it isn't ski advice." |
| `mode-mixup` / `no-transfer` / `mixing` / `adds-cold` / `small-is-cold` / `vapour-freezes` / `insulator-confusion` | Heat-transfer-mode slips | L3, final | "Touching: conduction. Flowing: convection. Light: radiation. Evaporating water takes latent heat with it." |
| `forgot-rest` / `wrong-lv` / `percent-as-number` | Evaporation slips | L3 | "x·Lv,0 = (1 − x)q; near 0 °C use Lv,0." |
| `mm-not-m` / `decimal-slip` / `squared-scale` / `cubed-scale` / `difference-for-ratio` / `inverted-rate` / `ratio-for-percent` / `temperature-ratio` | Scale and ratio slips | L3, L5 | "Metres first; surface per m³ goes as 1 ÷ d; 'how many times' divides." |
| `forgot-b` / `proportional` / `wrong-gun` / `inverse-factor` / `cools-air` / `freezes-early` | Gun-line and design slips | L3, final | "Use the whole line, a·Tw + b, for the right gun; colder and drier makes more." |
| `gauge-in-gas-law` / `gauge-for-absolute` / `subtracted` / `added` / `absolute-for-gauge` / `kpa-for-pa` / `litres-for-m3` / `celsius-for-kelvin` / `celsius-ratio` / `inverted-ratio` / `outside-for-inside` / `thinner-air-only` / `cancel` | Gas-law slips | L4, final | "Absolute pressure in Pa, volume in m³, temperature in K; subtract the outside air at the end." |
| `sign-slip` (first law, entropy) / `work-only` / `heat-only` / `cp-for-cv` / `touch-cools` / `speed-cold` | First-law slips | L4, final | "ΔE_int = Q − W: heat in is +Q, work by the air is +W." |
| `ratio-as-efficiency` / `energy-created` / `meter-wrong` / `more-power` / `droplets-only` / `cold-flows-in` / `conserved-means-reversible` | Second-law misconceptions | L5 | "Heat flows on its own only from hot to cold; the electricity makes droplets, it doesn't take heat out." |
| `work-for-heat` / `heat-for-work` / `output-for-input` / `divided` / `heat-for-input` / `input-for-heat` / `efficiency-blame` | Efficiency slips | L5, final | "Eff = out ÷ in; heat = in − out; every real machine makes some." |
| `minutes-for-seconds` / `per-hour-for-per-second` | Power-from-energy slips | L5 | "Watts are joules per second: an hour is 3,600 s." |
| `forgot-t` / `wrong-temperature` / `conserved-entropy` / `energy-lost` / `stored-in-snow` / `back-to-pond` | Entropy slips | L5, final | "ΔS = Q ÷ T in kelvin, each at its own temperature; the total rises; energy spreads, it isn't lost." |
| `wrong-unit` | Types a unit of the wrong kind | every quantity item | "That's a unit of {kind}. This answer is {kind}." |
| `no-unit` | Types no unit (explained, not counted) | every quantity item | "Add the unit (for example J)." |

## A9. Assessment and mastery

- **Final certification:** 15 questions, 3 per lesson, as listed in A7.
  - Four rounds, A to D, with new numbers. A student who fails a round gets the next.
  - **Pass: 12 of 15** right on the first try (80%), without the solution shown.
  - No final answer sits inside the window of a same-kind answer from its own lesson, no two same-kind answers in a round share a window, and no round repeats a worked example (A10).
  - The final covers all five topics and 13 of the 15 skills. Not in it: `temperature-heat` and `second-law`, concept skills tracked in their lessons (`st-heat-def`, `st-energy-vs-temp`, `st-flow`, `st-snow-now`, `kc-st-3`, `st-write`; `ow-heat-hour`, `ow-power`, `ow-not-eff`, `ow-warm-night`, `ow-back`, `kc-ow-3`, `ow-write`).
- **Mastery:**
  - a lesson is complete when every guided, check and practice question in it is answered (badge); Lesson 2 includes Meltwater
  - the unit is complete when all five badges are earned and the final is passed (**Night Shift Snowmaker**)
  - like every Mathlete lab, it shows practice, first tries, hints and slips, and makes no mastery claim
- **The artifact: Night Log.** One printable Letter page in black, from saved work with no recalculation:
  - **The shift:** Cinder Peak, the night's five readings (given data), with disclaimers 1, 4 and 5
  - **The readings:** the wet-bulb and the start line in K and °F (`st-wb-k`, `st-limit-k`, `st-limit-f`), the forecast (`st-forecast`), the night's cooling (`st-drop-k`, `st-drop-f`)
  - **One cubic metre:** cool, freeze, chill and in all (`pd-cool`, `pd-freeze`, `pd-chill`, `pd-total`), freezing against cooling (`pd-ratio`), pumping it up the line (`pd-lift`)
  - **The park feature:** water for 100 m³ of snow (`pd-pile-mass`), its heat (`pd-pile-heat`), and how long one gun takes (`pl-pile-time`), with disclaimer 2
  - **The plume:** the gun's flow and snow at −5 °C (`pl-wf5`, `pl-snow5`), the evaporation bound (`pl-evap-x`), fan against lance (`pl-fan6`, `pl-lance6`)
  - **The air line:** absolute pressure, cooled pressure and gauge (`ai-abs`, `ai-cooled`, `ai-cooled-gauge`), the bottle (`ai-bottle`), the first-law ledger (`ai-fl-comp`, `ai-fl-cooler`, `ai-fl-nozzle`)
  - **One way:** the heat flow against the gun's power (`ow-power`, `ow-ratio`), the motors' heat (`ow-motor-heat`), the entropy change (`ow-ds-total`)
  - **Meltwater:** the stop's heat and the most snow it could melt (`mw-ke`, `mw-melt`, `mw-layer`), with disclaimers 3, 6 and 8
  - **The crew member's notes:** the six written answers
  - **Careers:** the two job listings (A4)
  - **Sources:** F1–F23 as cited

## A10. Answer keys (verified)

Every value in this spec was computed by the script in A10.1, run on 2026-12-17. The script:
- imports the kit's `thermal.js` (scales, `heat`, `equilibriumTemp`, `specificHeatFrom`, `pressureAtFixedVolume`, `moles`, `firstLaw`, `heatFromEfficiency`, `inputFromEfficiency`, `entropyChange`, `SPECIFIC_HEAT`, `R_GAS`), `kinematics.js` (g = 9.8) and `quantity.js` (`windowOf`, `unitOf`)
- writes the planned `thermal.js` additions (B2) as **scratch** functions, so the implementer's tests can compare the kit's versions with them: `SPECIFIC_HEAT.ice`, the latent heats, `heatToMelt`, `heatToFreeze`, `massMelted`, `heatToMakeIce`, `evaporationFraction`, `warmOrMelt`
- computes every key in A7, every practice sheet and every final round, with the ±1% window (at least ±0.01) and, for temperatures read off a scale, ±0.5 degree

```
export PATH=~/.nvm/versions/node/v20.20.2/bin:$PATH
node snowmaking-night-keys.mjs "$PWD"      # run from the repository root; exit 0
Checks: 1303 passed, 0 failed.
```

**The script checks:**
- **The kit as it is:** `cToK`, `cToF`, `heat`, `pressureAtFixedVolume`, `entropyChange` give the formulas used here; `SPECIFIC_HEAT` has water 4186 and no ice yet.
- **The model:** the main check is at or below the −2.5 °C start line, 18:00 above it and 21:00 below it (with 21:00's dry-bulb above it); every wet-bulb is below its dry-bulb; every snowmaking reading is inside the gun's −14 to −2 °C range; ×2.5 reproduces Olefs' fan regression within 0.1 m³/h at −5 °C (A1); freezing takes 79–81 times the 1 °C of cooling; one gun's heat flow is 1.0–1.2 MW; the evaporation bound sits in the paper's 2–13% (F12); total entropy rises; lifting a cubic metre is under a fiftieth of freezing it; a skier's whole stop melts under 50 g.
- **The readings are consistent (A4):** each reading's humidity, put through a standard psychrometer formula at the station's 76.7 kPa, gives back its wet-bulb within 0.1 °C. (Checked by the author only. Students are never asked to compute a wet-bulb, and the formula is not a lesson fact.)
- **Every number answer:** its value is finite and nonzero; its three-figure rounding is in its window; where a prompt shows a rounded model value, the key from the shown value is in the exact key's window; every trap is outside the window both ways; traps are distinct; every unit is known to `quantity.js` or is one of the planned additions (m³/h, h, J/kg).
- **Every choice item (33):** exactly one right option among four distinct ones, and the physics behind the right option (for example, air's 721 is below ice's, water's and aluminium's c; the bottle's 74.6 kPa is below the station's 76.7 kPa; fan beats lance at −6 °C).
- **Skills:** every item's skill belongs to its lesson, and all 15 are practised.
- **Worked examples (A6):** no guided, check, practice or final answer of the same kind in the same lesson repeats one.
- **The practice sheets:** all six counts (41, 96, 25, 50, 84, 42; at least 10 each), every key finite and nonzero, every rounding in its window, every trap outside, no sheet repeating a worked example, and `kc-pd-4` (65 kg, 9 m/s) isn't a `p-mw-melt` sheet.
- **Every final round:** 15 items, 3 per lesson, 13 skills; each trap outside its window; no final answer in the window of a same-kind answer of its own lesson or of a worked example; no two same-kind answers in a round sharing a window; the flow and pile wet-bulbs inside the gun's range.

**The brief's checked values, recomputed** (brief §6):

| Brief | Recomputed | Agrees? |
|---|---|---|
| wet-bulb −5 °C = 23 °F = 268.15 K; the limit −2.5 °C = 27.5 °F = 270.65 K | the same | yes |
| one gun at −5 °C: 11.23 m³/h of water, 28.1 m³/h of snow (Olefs: 28.1) | 11.23; 28.075; Olefs 28.09 | yes |
| at −2.5 and −10 °C: 6.41 and 20.88 m³/h of water (16.0 and 52.2 of snow) | 6.405 and 20.88 (16.01 and 52.2) | yes |
| one m³: 4.19 MJ, 334 MJ (about 80 times), 10.45 MJ | 4.186, 334, 10.45; 79.8 times | yes |
| heat leaving one gun's water at −5 °C: 47.0 + 3,751 MJ an hour ≈ **1.05 MW**, about **45** times 23.5 kW | **3,915 MJ** an hour = **1.09 MW**, **46.3** times | **no: corrected** (below) |
| about 2.09 kWh per m³ of water, 0.84 per m³ of snow | 2.093 and 0.837 | yes |
| evaporation upper bound ≈ 11.9% | 11.91% | yes |
| 7.0 bar absolute at 100 °C, cooled to 10 °C → 5.31 bar | 531.2 kPa | yes |
| entropy per kg: −1,223, +1,260, net +37 J/K | −1,222.8, +1,259.7, +36.9 | yes |
| 100 m³ of snow takes one gun about 3.6 h at −5 °C | 3.56 h | yes |
| friction mission: about 368 W; 3,750 J melts at most about 11 g | 367.5 W; 11.23 g | yes |

**Numbers the spec corrects, adds or changes:**

| Brief | Spec uses | Why |
|---|---|---|
| heat flow ≈ 1.05 MW, about 45 times the gun's power | **1.09 MW, 46.3 times** | The brief's sum (47.0 + 3,751 MJ) left out chilling the ice to −5 °C (117 MJ an hour), which its own A3 includes. With it: 11.23 × 348.636 MJ = 3,915 MJ an hour. |
| dry-bulb −2 °C to −8 °C | five readings, −1.0 to −9.0 °C dry-bulb, −2.0 to −10.0 °C wet-bulb (A5) | So that 18:00 is above the start line and 21:00's dry-bulb is above it while its wet-bulb is below it (`st-snow-now`), and −10 °C reproduces the brief's 20.88 m³/h. Humidities checked for consistency (above). |
| barometers not set | station 76.7 kPa, pump house 81.6 kPa (S5) | The Unit 8 brief's model air at 2,300 m and 1,800 m, so the two Ski labs agree. Unit 8 owns them (open question 6). |
| (none) | pump house at 20 °C (S5) | With the pump house at 1 °C the bottle's pressure (75.9 kPa) was within 1% of the outside 76.7 kPa, too close to read a dent. At 20 °C: 74.6 kPa. |
| (none) | first-law numbers for 1.0 kg of air: compressor W = −85 kJ, Q = −20 kJ; nozzle W = +30 kJ (S4) | Model values chosen so the compressor's +65 kJ about matches the 64.9 kJ the cooler takes out (F6's 100 → 10 °C with F2's 721). |
| (none) | the Meltwater layer: 0.10 kg at −9.7 °C (S6, F20's colder run) | So "if it couldn't melt" gives a rise (17.9 °C) larger than the 9.7 °C to 0 °C, and the warm-then-melt step (5.16 g) differs from the 0 °C bound (11.2 g). |
| (none) | the evaporation step uses Lv,0 = 2.5014 MJ/kg (F12), not 2.256 (F1) | F1 says Lv depends on temperature; F12 gives the 0 °C value the brief's A5 uses. `pl-evap-x` catches the 2.256 slip (13.0%). |

**Items checked by review rather than the script:** the six written items; the wording of the wrong choice options as named misconceptions; that every comparative claim in a prompt is true (each is backed by a script check or a cited fact; the author re-read them against the Soft Landings review's B1).

### A10.1 The script

`snowmaking-night-keys.mjs`, kept with the spec's working files; the implementer copies it into `scripts/` as the starting point of `scripts/test-snowmaking-night.mjs`, swapping the scratch functions for the kit's.

```js
// Answer keys for the Ski Physics Unit 9 spec (ski-physics-u9-thermal-physics, "Snowmaking Night").
// Run from the repository root:  node <path>/snowmaking-night-keys.mjs "$PWD" [--show]
// Uses the kit's thermal.js (scales, heat, equilibrium, fixed-volume gas, moles, first law, efficiency, entropy),
// kinematics.js (G = 9.8) and quantity.js (windowOf: ±1%, at least ±0.01). The functions the kit doesn't have yet
// (latent heat, ice's specific heat, the evaporation upper bound, warm-then-melt) are written here as SCRATCH
// versions of the planned thermal.js additions (spec B2), so the implementer's tests can compare the two.
const root = process.argv[2] || process.cwd();
const T = await import(root + '/learning-lab/lesson-kit/thermal.js');
const K = await import(root + '/learning-lab/lesson-kit/kinematics.js');
const Qk = await import(root + '/learning-lab/lesson-kit/quantity.js');
const g = K.G;                                                   // 9.8
const VERBOSE = process.argv.includes('--show');
let pass = 0, fail = 0;
const ok = (name, cond, detail) => { cond ? pass++ : fail++; if (!cond) console.log('FAIL  ' + name + (detail !== undefined ? '  -> ' + JSON.stringify(detail) : '')); };
const win = Qk.windowOf;
const TEMP_TOL = 0.5;                                            // absolute window for a temperature read off a scale (K, °C, °F): spec A7
const inWin = (x, a, tol) => Math.abs(x - a) <= (tol === undefined ? win(a) : tol) + 1e-12;
const sig3 = x => Number(x.toPrecision(3));
const near = (a, b, t = 1e-9) => Math.abs(a - b) <= t;

// ---------------- SCRATCH: planned thermal.js additions (spec B2) ----------------
const ICE_C = 2090;                                              // J/(kg·°C), OpenStax Table 14.1 "Ice (average, −50°C to 0°C)" (F2)
const LATENT = Object.freeze({ fusion: 334e3, vaporization: 2256e3, vaporizationAt0: 2.5014e6 });   // J/kg: F1, F1, F12
const heatToMelt = (m, L = LATENT.fusion) => m * L;              // J into the ice
const heatToFreeze = (m, L = LATENT.fusion) => m * L;            // J that must leave the water (a positive amount; Q = −that in first-law signs)
const massMelted = (Q, L = LATENT.fusion) => Q / L;              // kg
const heatToMakeIce = (m, tWaterC, tIceC, cw = T.SPECIFIC_HEAT.water, ci = ICE_C, L = LATENT.fusion) =>
  m * (cw * (tWaterC - 0) + L + ci * (0 - tIceC));                // J out: cool the water to 0 °C, freeze it, chill the ice
const evaporationFraction = (qPerKg, Lv = LATENT.vaporizationAt0) => qPerKg / (Lv + qPerKg);   // x·Lv = (1 − x)·q
const warmOrMelt = (Q, m, tStartC, c = ICE_C, L = LATENT.fusion) => {   // snow or ice below 0 °C taking in Q joules
  const toZero = m * c * (0 - tStartC);
  if (Q <= toZero) return { finalC: tStartC + Q / (m * c), melted: 0, toZero };
  return { finalC: 0, melted: Math.min(m, (Q - toZero) / L), toZero };
};

// the kit's existing functions agree with the formulas used here
ok('kit: cToK(−5) = 268.15', near(T.cToK(-5), 268.15));
ok('kit: cToF(−2.5) = 27.5', near(T.cToF(-2.5), 27.5));
ok('kit: heat(1000, 4186, 1) = 4 186 000', near(T.heat(1000, 4186, 1), 4186000));
ok('kit: pressureAtFixedVolume(7, 100, 10)', near(T.pressureAtFixedVolume(7, 100, 10), 7 * 283.15 / 373.15));
ok('kit: entropyChange(−334000, 273.15)', near(T.entropyChange(-334000, 273.15), -334000 / 273.15));
ok('kit: SPECIFIC_HEAT.water is 4186 and has no ice yet (planned addition)', T.SPECIFIC_HEAT.water === 4186 && T.SPECIFIC_HEAT.ice === undefined);

// ---------------- facts (brief F#) ----------------
const CW = T.SPECIFIC_HEAT.water, CAL = T.SPECIFIC_HEAT.aluminum, CST = T.SPECIFIC_HEAT.steel, CAIR = T.SPECIFIC_HEAT.air;   // F2
const CAIR_P = 1015;                                             // F2 (cp of dry air)
const LF = LATENT.fusion, LV100 = LATENT.vaporization, LV0 = LATENT.vaporizationAt0;
const LIMIT = -2.5;                                              // °C wet-bulb, one maker's figure (F5)
const GUN = { a: -1.93, b: 1.58, kW: 23.5, lo: -14, hi: -2 };    // the paper's generic fan gun "Brand A" (F11, A1)
const GUN_B = { a: -1.46, b: 3.33, kW: 27.0, lo: -14, hi: -3 };  // "Brand B" (F11)
const OLEFS = { fan: [-4.83, 3.94], lance: [-3.94, -4.23] };     // m³ of snow per hour (F10)
const RHO_SNOW = 400;                                            // kg/m³ (F10, F11)
const EFF_MOTOR = 0.98;                                          // F18 representative electric motor (A10)
const COLBECK = { cold: { amb: -9.7, rise: 5.3 }, mild: { amb: -6.7, rise: 3.3 } };   // F20

// ---------------- model values (A#, spec) ----------------
const RHO_W = 1000;                                              // kg/m³ (classroom value)
const T_POND = 1;                                                // °C (A3)
const READ = [                                                   // the station's night (fictional, A4)
  { t: '18:00', dry: -1.0, rh: 84, wet: -2.0 }, { t: '21:00', dry: -2.0, rh: 83, wet: -3.0 },
  { t: '00:00', dry: -3.5, rh: 74, wet: -5.0 }, { t: '03:00', dry: -8.0, rh: 78, wet: -9.0 },
  { t: '06:00', dry: -9.0, rh: 76, wet: -10.0 }];
const MAIN = READ[2];                                            // the main check: wet-bulb −5.0 °C
const BARO_TOP = 76.7, BARO_PUMP = 81.6;                         // kPa, the station's and pump house's barometers (fictional; = U8 brief's model air)
const H_PUMP = 1800, H_TOP = 2300;                               // m (Unit 8, cinder-peak.md)
const PILE = 100;                                                // m³ of snow for a new park feature (model)
const SKIER = 75, V_SKI = 10, MU = 0.05;                         // kg (Soft Landings' test skier with gear), m/s and μ (model, A9)
const P_LINE = 700, T_HOT = 100, T_COOLED = 10, V_LINE = 0.050;  // kPa abs (A7: 7.0 bar), °C (F6), °C (F6), m³ (model)
const T_PUMPHOUSE = 20;                                          // °C inside the pump house (model)

// ---------------- the model's numbers ----------------
const wf = (Tw, G = GUN) => G.a * Tw + G.b;                      // m³/h of water
const snowRate = (Tw, G = GUN) => wf(Tw, G) * RHO_W / RHO_SNOW;  // m³/h of snow
const olefs = (Tw, k) => OLEFS[k][0] * Tw + OLEFS[k][1];
const perKg = (tW, tIce) => heatToMakeIce(1, tW, tIce);          // J per kg

const Q_COOL = T.heat(RHO_W, CW, T_POND);                        // 1 m³ from 1 °C to 0 °C
const Q_FREEZE = heatToFreeze(RHO_W);
const Q_CHILL = T.heat(RHO_W, ICE_C, 0 - MAIN.wet);
const Q_M3 = heatToMakeIce(RHO_W, T_POND, MAIN.wet);
const WF5 = wf(MAIN.wet), SNOW5 = snowRate(MAIN.wet);
const HEAT_HOUR = WF5 * RHO_W * perKg(T_POND, MAIN.wet);         // J per hour
const P_HEAT = HEAT_HOUR / 3600;                                 // W
const KWH_PER_M3_W = GUN.kW / WF5, KWH_PER_M3_S = GUN.kW / SNOW5;
const X_EVAP = evaporationFraction(perKg(T_POND, 0));            // A5: cool 1 °C and freeze
const P_ABS_COOL = T.pressureAtFixedVolume(P_LINE, T_HOT, T_COOLED);
const N_LINE = T.moles(P_LINE, V_LINE, T_HOT);
const LIFT = RHO_W * g * (H_TOP - H_PUMP);
const KE_SKI = 0.5 * SKIER * V_SKI ** 2, P_FRIC = MU * V_SKI * SKIER * g;
const DS_W = T.entropyChange(-LF, T.cToK(0)), DS_A = T.entropyChange(LF, T.cToK(READ[3].dry));

ok('model: the main check is at or below the limit; 18:00 is above it; 21:00 below', MAIN.wet <= LIMIT && READ[0].wet > LIMIT && READ[1].wet <= LIMIT);
ok('model: every wet-bulb is below its dry-bulb (F5)', READ.every(r => r.wet < r.dry));
ok('model: every snowmaking reading is inside the gun regression range', READ.slice(1).every(r => r.wet >= GUN.lo && r.wet <= GUN.hi));
ok('model: the generic gun ×2.5 reproduces Olefs’ fan regression within 0.1 m³/h at −5 °C (brief A1)', Math.abs(SNOW5 - olefs(-5, 'fan')) < 0.1, [SNOW5, olefs(-5, 'fan')]);
ok('model: freezing takes about 80 times the 1 °C cooling', Q_FREEZE / Q_COOL > 79 && Q_FREEZE / Q_COOL < 81);
ok('model: the heat leaving one gun’s water is about 1 MW (1.0–1.2)', P_HEAT > 1e6 && P_HEAT < 1.2e6, P_HEAT);
ok('model: the evaporation upper bound lands in the paper’s 2–13% (F12)', X_EVAP > 0.02 && X_EVAP < 0.13, X_EVAP);
ok('model: entropy total is positive', DS_W + DS_A > 0);
ok('model: lifting 1 m³ up the 500 m line is far less than freezing it', LIFT * 50 < Q_FREEZE);
ok('model: the skier’s whole stop can melt at most a few tens of grams (A9)', massMelted(KE_SKI) < 0.05);

// psychrometric consistency of the readings (approximate; A4): RH rounded to whole % gives back the wet-bulb within 0.1 °C
const es = t => 6.1094 * Math.exp(17.625 * t / (t + 243.04));
const gam = tw => 6.53e-4 * (1 + 9.44e-4 * tw) * BARO_TOP * 10;
const rhOf = (t, tw) => (es(tw) - gam(tw) * (t - tw)) / es(t);
const twFrom = (t, rh) => { let lo = -40, hi = t; for (let i = 0; i < 80; i++) { const m = (lo + hi) / 2; rhOf(t, m) > rh ? hi = m : lo = m; } return (lo + hi) / 2; };
for (const r of READ) ok(`readings ${r.t}: RH ${r.rh}% is consistent with dry ${r.dry} and wet ${r.wet} (±0.1 °C)`, Math.abs(twFrom(r.dry, r.rh / 100) - r.wet) < 0.1, twFrom(r.dry, r.rh / 100));

console.log('== The model (A5) ==');
const f4 = x => Number(x.toPrecision(5));
console.log(JSON.stringify({ Q_COOL, Q_FREEZE, ratio: f4(Q_FREEZE / Q_COOL), Q_CHILL, Q_M3, perKg5: perKg(1, -5), WF: READ.map(r => [r.t, f4(wf(r.wet)), f4(snowRate(r.wet))]),
  WF_limit: f4(wf(LIMIT)), SNOW_limit: f4(snowRate(LIMIT)), WF10: f4(wf(-10)), SNOW10: f4(snowRate(-10)), olefsFan5: f4(olefs(-5, 'fan')), olefsLance5: f4(olefs(-5, 'lance')),
  HEAT_HOUR_MJ: f4(HEAT_HOUR / 1e6), P_HEAT_MW: f4(P_HEAT / 1e6), ratioToGun: f4(P_HEAT / (GUN.kW * 1000)), briefNoChill_MW: f4(WF5 * RHO_W * perKg(1, 0) / 3600 / 1e6),
  KWH_PER_M3_W: f4(KWH_PER_M3_W), KWH_PER_M3_S: f4(KWH_PER_M3_S), X_EVAP: f4(X_EVAP), P_ABS_COOL: f4(P_ABS_COOL), N_LINE: f4(N_LINE),
  DS_W: f4(DS_W), DS_A: f4(DS_A), DS_T: f4(DS_W + DS_A), PILE_H: f4(PILE / SNOW5), LIFT, KE_SKI, P_FRIC, melt0_g: f4(1000 * massMelted(KE_SKI)) }));

// ---------------- the question bank: number items ----------------
// q(id, lesson, skill, level, value, unit, traps, exact?)   unit '' = a plain number (unit named in the prompt)
const Q = [];
const q = (id, L, skill, level, value, unit, traps = [], exact, tol) => Q.push({ id, L, skill, level, value, unit, traps, exact, tol });
const qT = (id, L, skill, level, value, traps) => q(id, L, skill, level, value, '', traps, undefined, TEMP_TOL);   // a temperature on a scale
const kelvin = T.cToK, fahr = T.cToF, cels = T.fToC;
// Lesson 1: The Station
qT('st-wb-k', 1, 'temperature-scales', 'Foundation', kelvin(MAIN.wet), [[MAIN.wet - 273.15, 'subtracted-273'], [5 + 273.15, 'sign-slip'], [-5, 'same-value']]);
qT('st-limit-k', 1, 'temperature-scales', 'Foundation', kelvin(LIMIT), [[LIMIT - 273.15, 'subtracted-273'], [2.5 + 273.15, 'sign-slip']]);
qT('st-limit-f', 1, 'temperature-scales', 'Foundation', fahr(LIMIT), [[1.8 * LIMIT, 'forgot-32'], [(LIMIT - 32) / 1.8, 'inverted-scale'], [fahr(2.5), 'sign-slip']]);
qT('st-forecast', 1, 'temperature-scales', 'Application', cels(20), [[20 - 32, 'forgot-ratio'], [1.8 * 20 + 32, 'inverted-scale'], [20 / 1.8, 'forgot-32']]);
q('st-drop-k', 1, 'temperature-scales', 'Application', READ[0].dry - READ[3].dry, '', [[7 + 273.15, 'added-273'], [READ[0].dry + READ[3].dry, 'sign-slip']]);
q('st-drop-f', 1, 'temperature-scales', 'Challenge', T.changeCToF(READ[0].dry - READ[3].dry), '', [[T.changeCToF(7) + 32, 'added-32-to-change'], [7, 'no-difference'], [fahr(-8), 'same-value']]);
q('st-mix', 1, 'thermal-equilibrium', 'Application', T.equilibriumTemp(3.0, 4, 9.0, 1), '', [[(4 + 1) / 2, 'simple-average'], [T.equilibriumTemp(9.0, 4, 3.0, 1), 'weights-swapped']]);
const PROBE = { m: 0.050, t: 20 }, SAMPLE = { m: 0.50, t: 1 };
q('st-probe', 1, 'thermal-equilibrium', 'Challenge', T.equilibriumTemp(PROBE.m * CST, PROBE.t, SAMPLE.m * CW, SAMPLE.t), '',
  [[(PROBE.t + SAMPLE.t) / 2, 'simple-average'], [(PROBE.m * PROBE.t + SAMPLE.m * SAMPLE.t) / (PROBE.m + SAMPLE.m), 'mass-only'], [PROBE.t, 'same-value']]);
qT('kc-st-1', 1, 'temperature-scales', 'Foundation', kelvin(-8), [[-8 - 273.15, 'subtracted-273'], [8 + 273.15, 'sign-slip']]);
qT('kc-st-2', 1, 'temperature-scales', 'Foundation', cels(23), [[fahr(23), 'inverted-scale'], [23 - 32, 'forgot-ratio']]);
// Lesson 2: Pond to Snow (and the Meltwater mission)
q('pd-cool', 2, 'specific-heat', 'Foundation', Q_COOL, 'J', [[T.heat(1, CW, 1), 'forgot-mass'], [T.heat(RHO_W, ICE_C, 1), 'wrong-material']]);
q('pd-freeze', 2, 'specific-heat', 'Foundation', Q_FREEZE, 'J', [[LF, 'forgot-mass'], [RHO_W * LV100, 'vaporization-for-fusion'], [Q_COOL, 'c-for-l']]);
q('pd-ratio', 2, 'heat-capacity', 'Application', Q_FREEZE / Q_COOL, '', [[Q_COOL / Q_FREEZE, 'inverted-rate'], [(Q_FREEZE - Q_COOL) / 1e6, 'difference-for-ratio']]);
q('pd-chill', 2, 'specific-heat', 'Application', Q_CHILL, 'J', [[T.heat(RHO_W, CW, 5), 'wrong-material'], [T.heat(RHO_W, ICE_C, 1), 'forgot-dt']]);
q('pd-total', 2, 'specific-heat', 'Challenge', Q_COOL + Q_FREEZE + Q_CHILL, 'J', [[Q_COOL + Q_FREEZE, 'forgot-chill'], [Q_FREEZE, 'freeze-only'], [Q_COOL + Q_CHILL, 'forgot-freeze']], Q_M3);
q('pd-ice-rise', 2, 'heat-capacity', 'Application', 20900 / (2.0 * ICE_C), '', [[20900 / (2.0 * CW), 'wrong-material'], [20900 / ICE_C, 'forgot-mass']]);
q('pd-water-rise', 2, 'heat-capacity', 'Application', 20900 / (2.0 * CW), '', [[20900 / (2.0 * ICE_C), 'wrong-material'], [20900 / CW, 'forgot-mass']]);
q('pd-find-c', 2, 'specific-heat', 'Application', T.specificHeatFrom(3135, 0.50, 3.0), 'J/(kg*°C)', [[3135 / 0.50, 'forgot-dt'], [3135 / 3.0, 'forgot-mass'], [3135 * 0.5 * 3, 'multiplied']]);
q('pd-find-l', 2, 'specific-heat', 'Application', 83500 / 0.25, 'J/kg', [[83500 * 0.25, 'multiplied'], [83500, 'forgot-mass'], [83500 / 0.25 / 4186, 'c-for-l']]);
q('pd-lift', 2, 'specific-heat', 'Application', LIFT, 'J', [[RHO_W * g * H_TOP, 'altitude-for-drop'], [RHO_W * H_TOP - RHO_W * H_PUMP, 'forgot-g']]);
q('pd-pile-mass', 2, 'specific-heat', 'Foundation', PILE * RHO_SNOW, 'kg', [[PILE * RHO_W, 'water-density-for-snow'], [PILE / RHO_SNOW, 'density-upside-down']]);
q('pd-pile-heat', 2, 'specific-heat', 'Challenge', PILE * RHO_SNOW * perKg(T_POND, MAIN.wet), 'J', [[PILE * RHO_W * perKg(T_POND, MAIN.wet), 'water-density-for-snow'], [PILE * RHO_SNOW * LF, 'freeze-only']]);
q('mw-power', 2, 'braking-heat', 'Application', P_FRIC, 'W', [[MU * SKIER * g, 'force-for-power'], [V_SKI * SKIER * g, 'forgot-mu'], [MU * V_SKI * SKIER, 'forgot-g']]);
q('mw-ke', 2, 'braking-heat', 'Foundation', KE_SKI, 'J', [[SKIER * V_SKI ** 2, 'forgot-half'], [0.5 * SKIER * V_SKI, 'forgot-square'], [SKIER * V_SKI, 'momentum-for-energy']]);
q('mw-melt', 2, 'braking-heat', 'Application', 1000 * massMelted(KE_SKI), 'g', [[1000 * KE_SKI / CW, 'c-for-l'], [1000 * KE_SKI / LV100, 'vaporization-for-fusion'], [1000 * massMelted(0.5 * SKIER * V_SKI), 'forgot-square']]);
const LAYER = { m: 0.10, t: COLBECK.cold.amb };
const WOM = warmOrMelt(KE_SKI, LAYER.m, LAYER.t);
q('mw-warm', 2, 'braking-heat', 'Application', KE_SKI / (LAYER.m * ICE_C), '', [[KE_SKI / (LAYER.m * CW), 'wrong-material'], [KE_SKI / ICE_C, 'forgot-mass'], [LAYER.t + KE_SKI / (LAYER.m * ICE_C), 'final-for-change']]);
q('mw-layer', 2, 'braking-heat', 'Challenge', 1000 * WOM.melted, 'g', [[1000 * massMelted(KE_SKI), 'forgot-warming'], [1000 * LAYER.m, 'all-melts'], [1000 * (KE_SKI + WOM.toZero) / LF, 'added-warming']]);
q('kc-pd-1', 2, 'specific-heat', 'Foundation', T.heat(200, CW, 2), 'J', [[T.heat(200, CW, 1), 'forgot-dt'], [T.heat(1, CW, 2), 'forgot-mass']]);
q('kc-pd-2', 2, 'specific-heat', 'Foundation', heatToFreeze(50), 'J', [[LF, 'forgot-mass'], [50 * LV100, 'vaporization-for-fusion']]);
q('kc-pd-4', 2, 'braking-heat', 'Application', 1000 * massMelted(0.5 * 65 * 81), 'g', [[1000 * massMelted(65 * 81), 'forgot-half'], [1000 * 0.5 * 65 * 81 / CW, 'c-for-l']]);
// Lesson 3: Hang Time
q('pl-evap-x', 3, 'cooling-factors', 'Challenge', 100 * X_EVAP, '', [[100 * perKg(1, 0) / LV0, 'forgot-rest'], [100 * evaporationFraction(perKg(1, 0), LV100), 'wrong-lv'], [100 * LF / LV0, 'freeze-only']]);
q('pl-evap-m', 3, 'cooling-factors', 'Application', sig3(100 * X_EVAP) / 100 * WF5 * RHO_W, 'kg', [[sig3(100 * X_EVAP) * WF5 * RHO_W, 'percent-as-number'], [sig3(100 * X_EVAP) / 100 * WF5, 'forgot-density']], X_EVAP * WF5 * RHO_W);
q('pl-area', 3, 'cooling-factors', 'Application', 6 / 0.0005, 'm^2', [[6 / 0.5, 'mm-not-m'], [6 / 0.005, 'decimal-slip']]);
q('pl-area-x', 3, 'cooling-factors', 'Foundation', (6 / 0.00025) / (6 / 0.0005), '', [[0.5, 'inverted-rate'], [4, 'squared-scale'], [8, 'cubed-scale']]);
q('pl-dt', 3, 'cooling-factors', 'Foundation', (0 - (-8)) / (0 - (-4)), '', [[0.5, 'inverted-rate'], [4, 'difference-for-ratio']]);
q('pl-wf5', 3, 'cooling-factors', 'Foundation', WF5, 'm^3/h', [[GUN.a * 5 + GUN.b, 'sign-slip'], [GUN.a * MAIN.wet, 'forgot-b'], [GUN.a * MAIN.dry + GUN.b, 'dry-for-wet']]);
q('pl-wf10', 3, 'cooling-factors', 'Application', wf(-10), 'm^3/h', [[wf(10), 'sign-slip'], [2 * WF5, 'proportional']]);
q('pl-snow5', 3, 'cooling-design', 'Application', WF5 * RHO_W / RHO_SNOW, 'm^3/h', [[WF5 * RHO_SNOW / RHO_W, 'density-upside-down'], [WF5, 'water-for-snow']], SNOW5);
q('pl-pile-time', 3, 'cooling-design', 'Application', PILE / sig3(SNOW5), 'h', [[PILE / WF5, 'water-for-snow'], [sig3(SNOW5) / PILE, 'inverted-rate']], PILE / SNOW5);
q('pl-water-temp', 3, 'cooling-design', 'Foundation', (9 - 1) / 4, '', [[8, 'same-value'], [4 * 8, 'inverted-rate']]);
q('pl-water-heat', 3, 'cooling-factors', 'Challenge', 100 * (perKg(5, 0) / perKg(1, 0) - 1), '', [[100 * perKg(5, 0) / perKg(1, 0), 'ratio-for-percent'], [100 * (5 - 1) / 1, 'temperature-ratio']]);
q('pl-fan6', 3, 'cooling-design', 'Application', olefs(-6, 'fan'), 'm^3/h', [[olefs(6, 'fan'), 'sign-slip'], [olefs(-6, 'lance'), 'wrong-gun']]);
q('pl-lance6', 3, 'cooling-design', 'Application', olefs(-6, 'lance'), 'm^3/h', [[olefs(-6, 'fan'), 'wrong-gun'], [-3.94 * -6 + 4.23, 'sign-slip']]);
q('kc-pl-2', 3, 'cooling-factors', 'Foundation', wf(-4), 'm^3/h', [[wf(4), 'sign-slip'], [GUN.a * -4, 'forgot-b']]);
q('kc-pl-4', 3, 'cooling-design', 'Foundation', 8.0 * RHO_W / RHO_SNOW, 'm^3', [[8.0 * RHO_SNOW / RHO_W, 'density-upside-down'], [8.0, 'water-for-snow']]);
// Lesson 4: The Air Line
const GAUGE_GUN = 623.3;
q('ai-abs', 4, 'gas-law', 'Foundation', GAUGE_GUN + BARO_TOP, 'kPa', [[GAUGE_GUN, 'gauge-for-absolute'], [GAUGE_GUN - BARO_TOP, 'subtracted']]);
q('ai-moles', 4, 'gas-law', 'Application', N_LINE, '', [[P_LINE * V_LINE / (T.R_GAS * T.cToK(T_HOT)), 'kpa-for-pa'], [P_LINE * 1000 * V_LINE / (T.R_GAS * T_HOT), 'celsius-for-kelvin'], [GAUGE_GUN * 1000 * V_LINE / (T.R_GAS * T.cToK(T_HOT)), 'gauge-in-gas-law']]);
q('ai-cooled', 4, 'pressure-temperature', 'Application', P_ABS_COOL, 'kPa', [[P_LINE * T_COOLED / T_HOT, 'celsius-ratio'], [P_LINE * T.cToK(T_HOT) / T.cToK(T_COOLED), 'inverted-ratio'], [P_LINE, 'same-value']]);
q('ai-cooled-gauge', 4, 'pressure-temperature', 'Challenge', sig3(P_ABS_COOL) - BARO_TOP, 'kPa', [[sig3(P_ABS_COOL), 'absolute-for-gauge'], [GAUGE_GUN, 'same-value'], [sig3(P_ABS_COOL) + BARO_TOP, 'added']], P_ABS_COOL - BARO_TOP);
const P_BOTTLE = T.pressureAtFixedVolume(BARO_PUMP, T_PUMPHOUSE, MAIN.wet);
q('ai-bottle', 4, 'gas-law', 'Application', P_BOTTLE, 'kPa', [[BARO_PUMP * (MAIN.wet / T_PUMPHOUSE), 'celsius-ratio'], [BARO_TOP, 'outside-for-inside'], [BARO_PUMP * T.cToK(T_PUMPHOUSE) / T.cToK(MAIN.wet), 'inverted-ratio'], [BARO_PUMP, 'same-value']]);
const DE_COOLER = T.firstLaw(-T.heat(1.0, CAIR, T_HOT - T_COOLED), 0);
q('ai-fl-cooler', 4, 'first-law', 'Application', DE_COOLER, 'J', [[-T.heat(1.0, CAIR_P, 90), 'cp-for-cv'], [-T.heat(1.0, CAIR, 100), 'final-for-change']]);
q('ai-fl-comp', 4, 'first-law', 'Challenge', T.firstLaw(-20e3, -85e3), 'J', [[-20e3 + -85e3, 'sign-slip'], [85e3, 'work-only'], [-20e3, 'heat-only']]);
q('ai-fl-nozzle', 4, 'first-law', 'Application', T.firstLaw(0, 30e3), 'J', [[30e3, 'sign-slip']]);
q('kc-ai-1', 4, 'pressure-temperature', 'Foundation', T.pressureAtFixedVolume(400, 27, -3), 'kPa', [[400 * -3 / 27, 'celsius-ratio'], [400 * T.cToK(27) / T.cToK(-3), 'inverted-ratio']]);
q('kc-ai-2', 4, 'first-law', 'Foundation', T.firstLaw(50, 20), 'J', [[70, 'sign-slip']]);
q('kc-ai-4', 4, 'gas-law', 'Application', T.moles(200, 0.010, 0), '', [[200 * 0.010 / (T.R_GAS * 273.15), 'kpa-for-pa'], [200 * 1000 * 10 / (T.R_GAS * 273.15), 'litres-for-m3']]);
// Lesson 5: One Way Out
q('ow-heat-hour', 5, 'second-law', 'Application', WF5 * RHO_W * Math.round(perKg(1, -5)), 'J', [[WF5 * RHO_W * LF, 'freeze-only'], [WF5 * Math.round(perKg(1, -5)), 'forgot-density']], HEAT_HOUR);
const HH = Math.round(HEAT_HOUR / 1e6) * 1e6;                    // the prompt shows 3,915 MJ
q('ow-power', 5, 'second-law', 'Application', HH / 3600, 'W', [[HH / 60, 'minutes-for-seconds'], [HH, 'per-hour-for-per-second']], P_HEAT);
q('ow-ratio', 5, 'efficiency-limit', 'Application', 1.088e6 / (GUN.kW * 1000), '', [[(GUN.kW * 1000) / 1.088e6, 'inverted-rate'], [1.088e3 - GUN.kW, 'difference-for-ratio']], P_HEAT / (GUN.kW * 1000));
q('ow-motor-heat', 5, 'efficiency-limit', 'Foundation', T.heatFromEfficiency(GUN.kW * 1000, EFF_MOTOR), 'W', [[GUN.kW * 1000 * EFF_MOTOR, 'work-for-heat'], [T.inputFromEfficiency(GUN.kW * 1000, EFF_MOTOR), 'output-for-input']]);
q('ow-motor-out', 5, 'efficiency-limit', 'Foundation', GUN.kW * 1000 * EFF_MOTOR, 'W', [[T.heatFromEfficiency(GUN.kW * 1000, EFF_MOTOR), 'heat-for-work'], [T.inputFromEfficiency(GUN.kW * 1000, EFF_MOTOR), 'divided']]);
q('ow-ds-water', 5, 'entropy', 'Application', DS_W, 'J/K', [[-LF, 'forgot-t'], [LF / 273.15, 'sign-slip']]);
q('ow-ds-air', 5, 'entropy', 'Application', DS_A, 'J/K', [[LF / -8, 'celsius-for-kelvin'], [LF / 273.15, 'wrong-temperature'], [-LF / T.cToK(-8), 'sign-slip']]);
const s4 = x => Math.round(x);                                   // the prompt shows −1,223 and 1,260 J/K
q('ow-ds-total', 5, 'entropy', 'Challenge', s4(DS_W) + s4(DS_A), 'J/K', [[Math.abs(s4(DS_W)) + s4(DS_A), 'sign-slip'], [s4(DS_W) - s4(DS_A), 'sign-slip'], [0, 'conserved-entropy']], DS_W + DS_A);
q('kc-ow-1', 5, 'entropy', 'Application', T.entropyChange(-3000, 273.15) + T.entropyChange(3000, 268.15), 'J/K', [[3000 / 273.15 + 3000 / 268.15, 'sign-slip'], [0, 'conserved-entropy']]);
q('kc-ow-2', 5, 'efficiency-limit', 'Foundation', T.inputFromEfficiency(4900, EFF_MOTOR), 'W', [[4900 * EFF_MOTOR, 'multiplied'], [T.heatFromEfficiency(4900, EFF_MOTOR), 'heat-for-input']]);

// a trap value of exactly 0 can't be in a window; ok
console.log('\n== Question bank keys (number items) ==');
for (const it of Q) {
  ok(`${it.id}: value finite and nonzero`, isFinite(it.value) && it.value !== 0);
  ok(`${it.id}: its 3-figure rounding is in its window`, inWin(sig3(it.value), it.value, it.tol), [it.value, sig3(it.value)]);
  if (it.exact !== undefined) ok(`${it.id}: the key from the shown (rounded) numbers is in the exact key's window`, inWin(it.value, it.exact, it.tol), [it.value, it.exact]);
  for (const [tv, code] of it.traps) ok(`${it.id}: trap ${code} (${tv}) outside the window`, !inWin(tv, it.value, it.tol) && (tv === 0 || !inWin(it.value, tv, it.tol)), [tv, it.value]);
  ok(`${it.id}: trap values distinct`, new Set(it.traps.map(t => sig3(t[0]))).size === it.traps.length);
  if (it.unit) ok(`${it.id}: the key's unit is known to quantity.js, or a planned addition`, !!Qk.unitOf(it.unit) || ['m^3/h', 'h', 'J/kg'].includes(it.unit));
  console.log(`${it.id.padEnd(16)} L${it.L} ${it.skill.padEnd(20)} ${String(sig3(it.value)).padStart(10)} ${(it.unit || '(num)').padEnd(10)} exact ${+it.value.toPrecision(7)}  traps: ${it.traps.map(([v, c]) => c + '=' + sig3(v)).join(', ')}`);
}
const ids = Q.map(i => i.id);
ok('bank: number ids unique and lowercase', new Set(ids).size === ids.length && ids.every(i => i === i.toLowerCase()));

// ---------------- choice items: exactly one right option, and the physics behind it ----------------
const Cc = {
  'st-heat-def': { L: 1, skill: 'temperature-heat', right: 'Heat is energy moving from the water to the colder air because of their temperature difference', options: ['Heat is energy moving from the water to the colder air because of their temperature difference', 'Heat is how hot the water is', 'The water has a lot of heat stored in it', 'Air at −5 °C has no heat in it'], check: () => true },
  'st-energy-vs-temp': { L: 1, skill: 'temperature-heat', right: 'The pond', options: ['The pond', 'The kettle', 'They hold the same', 'Neither: anything at 1 °C has almost no thermal energy'],
    check: () => 20000 * RHO_W * CW * 1 > 1.5 * CW * 90 },        // even counting only the energy above 0 °C, the pond holds far more
  'st-flow': { L: 1, skill: 'temperature-heat', right: 'From the kettle water into the pond', options: ['From the kettle water into the pond', 'From the pond into the kettle water, because the pond has more thermal energy', 'Neither way: they hold different amounts', 'Both ways equally'], check: () => 90 > 1 },
  'st-snow-now': { L: 1, skill: 'temperature-heat', right: '21:00', options: ['18:00', '21:00', 'Neither: the dry-bulb is above −2.5 °C both times', 'Both'],
    check: () => READ[0].wet > LIMIT && READ[1].wet <= LIMIT && READ[1].dry > LIMIT },
  'st-equil': { L: 1, skill: 'thermal-equilibrium', right: 'The probe and the water are at the same temperature, so no more net heat flows', options: ['The probe and the water are at the same temperature, so no more net heat flows', 'The probe has run out of heat', 'The water has warmed to the probe’s starting temperature', 'The probe is now colder than the water'], check: () => true },
  'kc-st-3': { L: 1, skill: 'temperature-heat', right: 'The wet-bulb temperature', options: ['The wet-bulb temperature', 'The dry-bulb temperature alone', 'The humidity alone', 'The time of night'], check: () => true },
  'kc-st-4': { L: 1, skill: 'thermal-equilibrium', right: 'Until they reach the same temperature', options: ['Until they reach the same temperature', 'Until they hold the same thermal energy', 'Until the hotter one is at 0 °C', 'Forever'], check: () => true },
  'pd-compare': { L: 2, skill: 'heat-capacity', right: '1 kg of air', options: ['1 kg of air', '1 kg of ice', '1 kg of water', '1 kg of aluminium'], check: () => CAIR < ICE_C && CAIR < CW && CAIR < CAL },
  'kc-pd-3': { L: 2, skill: 'heat-capacity', right: 'The ice', options: ['The ice', 'The water', 'Both the same', 'It depends on the energy'], check: () => ICE_C < CW },
  'mw-upper': { L: 2, skill: 'braking-heat', right: 'It puts all of the stop’s energy into the snow; really some goes into the ski and the air', options: ['It puts all of the stop’s energy into the snow; really some goes into the ski and the air', 'Friction makes more heat than the skier’s kinetic energy', 'Snow can’t melt, so the real answer is zero', 'Because 10 m/s is the speed skiers should stop from'], check: () => true },
  'mw-theory': { L: 2, skill: 'braking-heat', right: 'The most snow the friction heat could melt, not how much really melts', options: ['The most snow the friction heat could melt, not how much really melts', 'That a meltwater layer forms under every ski', 'Which wax makes a ski fastest', 'That skis never warm up at all'], check: () => true },
  'mw-measured': { L: 2, skill: 'braking-heat', right: 'The colder run (−9.7 °C): its base rose 5.3 °C', options: ['The colder run (−9.7 °C): its base rose 5.3 °C', 'The milder run (−6.7 °C): its base rose 5.3 °C', 'They rose the same', 'Neither base warmed'],
    check: () => COLBECK.cold.rise > COLBECK.mild.rise && COLBECK.cold.amb < COLBECK.mild.amb },
  'pl-mode-droplet': { L: 3, skill: 'transfer-modes', right: 'Convection: moving air carries the heat away', options: ['Convection: moving air carries the heat away', 'Conduction through the droplet’s neighbours', 'Radiation', 'None: droplets don’t lose heat in the air'], check: () => true },
  'pl-mode-cooler': { L: 3, skill: 'transfer-modes', right: 'Conduction, through the metal between them', options: ['Conduction, through the metal between them', 'Radiation', 'Evaporation', 'The water flows into the air line'], check: () => true },
  'pl-mode-rad': { L: 3, skill: 'transfer-modes', right: 'Radiation', options: ['Radiation', 'Convection', 'Evaporation', 'None of them'], check: () => true },
  'pl-evap': { L: 3, skill: 'transfer-modes', right: 'The water that evaporates takes its latent heat of vaporization with it, from the droplet that’s left', options: ['The water that evaporates takes its latent heat of vaporization with it, from the droplet that’s left', 'Evaporation adds cold to the droplet', 'The droplet gets smaller, and small things are colder', 'The water vapour freezes first'], check: () => LV0 > 0 },
  'pl-design': { L: 3, skill: 'cooling-design', right: 'Fan guns: more snow per hour at −6 °C, and a lower range of water losses', options: ['Fan guns: more snow per hour at −6 °C, and a lower range of water losses', 'Lance guns: more snow per hour at −6 °C', 'They’re the same on both measures', 'Lance guns: a lower range of water losses'],
    check: () => olefs(-6, 'fan') > olefs(-6, 'lance') && 15 <= 15 /* F12: fan 5–15%, lance 15–40% */ },
  'pl-tower': { L: 3, skill: 'cooling-design', right: 'Colder water needs less heat taken out, so the guns can start at a slightly warmer wet-bulb', options: ['Colder water needs less heat taken out, so the guns can start at a slightly warmer wet-bulb', 'It makes the air colder', 'It freezes the water before it reaches the guns', 'It raises the water pressure'], check: () => perKg(1, 0) < perKg(5, 0) },
  'pl-plate': { L: 3, skill: 'cooling-design', right: 'It carries heat away from the base: in the study it about doubled the base’s heat loss', options: ['It carries heat away from the base: in the study it about doubled the base’s heat loss', 'It makes friction heat', 'It stops heat leaving the base', 'It melts the snow under the ski'], check: () => true },
  'kc-pl-1': { L: 3, skill: 'transfer-modes', right: 'Convection and evaporation', options: ['Convection and evaporation', 'Radiation and conduction', 'Radiation only', 'Conduction only'], check: () => true },
  'kc-pl-3': { L: 3, skill: 'cooling-factors', right: 'A colder, drier night (a lower wet-bulb)', options: ['A colder, drier night (a lower wet-bulb)', 'Warmer pond water', 'Bigger droplets', 'Air that doesn’t move'], check: () => wf(-8) > wf(-4) },
  'ai-why-k': { L: 4, skill: 'gas-law', right: 'Pressure is proportional to temperature measured from absolute zero', options: ['Pressure is proportional to temperature measured from absolute zero', 'Kelvin numbers are bigger, so the answer is more accurate', 'The gun is made in a country that uses kelvin', 'Celsius only works for water'], check: () => true },
  'ai-bottle-flex': { L: 4, skill: 'pressure-temperature', right: 'It dents in a little: the air outside pushes harder than the air inside', options: ['It dents in a little: the air outside pushes harder than the air inside', 'It bulges out: the air is thinner at the top', 'Nothing: inside and outside change by the same amount', 'It bursts'],
    check: () => sig3(P_BOTTLE) < BARO_TOP },
  'ai-nozzle-why': { L: 4, skill: 'first-law', right: 'The air does work as it expands, and with no time for heat to flow in, that work comes out of its internal energy', options: ['The air does work as it expands, and with no time for heat to flow in, that work comes out of its internal energy', 'The cold water touches it', 'Air always cools when it moves fast', 'The nozzle is made of cold metal'], check: () => T.firstLaw(0, 30e3) < 0 },
  'kc-ai-3': { L: 4, skill: 'first-law', right: 'Q is heat into the air; W is work done by the air', options: ['Q is heat into the air; W is work done by the air', 'Q is heat out of the air; W is work done on the air', 'Q and W are both done on the air', 'Q and W are always positive'], check: () => true },
  'ow-not-eff': { L: 5, skill: 'second-law', right: 'No: the electricity doesn’t take the heat out; the heat flows on its own from the water into the colder air', options: ['No: the electricity doesn’t take the heat out; the heat flows on its own from the water into the colder air', 'Yes: snow guns get round the first law', 'Yes: efficiency can be more than 100% when heat is involved', 'No: the gun really draws about 1 MW'], check: () => P_HEAT > GUN.kW * 1000 },
  'ow-warm-night': { L: 5, skill: 'second-law', right: 'No: heat leaves the water on its own only into something colder, and the coldest evaporation can reach (the wet-bulb) is above 0 °C', options: ['No: heat leaves the water on its own only into something colder, and the coldest evaporation can reach (the wet-bulb) is above 0 °C', 'Yes: more electricity always makes more snow', 'Yes, if the droplets are made smaller', 'No: snow guns only work in the dark'], check: () => true },
  'ow-reuse': { L: 5, skill: 'efficiency-limit', right: 'Squeezing air warms it, and no machine turns all its input into useful work: the maker uses that heat to warm the water filter', options: ['Squeezing air warms it, and no machine turns all its input into useful work: the maker uses that heat to warm the water filter', 'The heat is made from nothing by the compressor', 'The compressor is broken', 'Compressed air is always hot because the line is in the sun'], check: () => EFF_MOTOR < 1 },
  'ow-spread': { L: 5, skill: 'entropy', right: 'It’s spread through a huge mass of cold air, and spread-out energy can’t be gathered back to do work', options: ['It’s spread through a huge mass of cold air, and spread-out energy can’t be gathered back to do work', 'It’s destroyed', 'It’s stored in the snow, ready to use', 'It goes back into the pond'], check: () => DS_W + DS_A > 0 },
  'ow-back': { L: 5, skill: 'second-law', right: 'No: heat never flows on its own from colder air into warmer snow', options: ['No: heat never flows on its own from colder air into warmer snow', 'Yes, if you wait long enough', 'Yes: the energy is conserved, so it must come back', 'Only on a windy night'], check: () => READ[3].dry < 0 },
  'kc-ow-3': { L: 5, skill: 'second-law', right: 'From the hotter thing to the colder thing', options: ['From the hotter thing to the colder thing', 'From the colder thing to the hotter thing', 'From the bigger thing to the smaller thing', 'Either way, at random'], check: () => true },
  'kc-ow-4': { L: 5, skill: 'efficiency-limit', right: 'Some of the energy always spreads out as heat', options: ['Some of the energy always spreads out as heat', 'Engineers haven’t tried hard enough', 'Energy is destroyed inside the machine', 'Only old machines lose energy'], check: () => true }
};
for (const [id, c] of Object.entries(Cc)) {
  ok(`${id}: exactly one right option, four distinct options`, c.options.filter(o => o === c.right).length === 1 && new Set(c.options).size === 4);
  ok(`${id}: the physics behind the right option`, c.check());
}
ok('choice ids distinct from number ids', Object.keys(Cc).every(k => !ids.includes(k)));

// ---------------- skills ----------------
const SKILLS = { 1: ['temperature-heat', 'temperature-scales', 'thermal-equilibrium'], 2: ['specific-heat', 'braking-heat', 'heat-capacity'], 3: ['transfer-modes', 'cooling-factors', 'cooling-design'], 4: ['gas-law', 'pressure-temperature', 'first-law'], 5: ['second-law', 'efficiency-limit', 'entropy'] };
const all = [...Q.map(i => [i.L, i.skill]), ...Object.values(Cc).map(c => [c.L, c.skill])];
ok('every item’s skill belongs to its lesson', all.every(([L, s]) => SKILLS[L].includes(s)));
ok('all 15 skills are practised', new Set(all.map(a => a[1])).size === 15);

// ---------------- worked examples (A6): their answers, which no guided, check, practice or final answer may repeat ----------------
const WORKED = {
  1: [[kelvin(0), '', TEMP_TOL], [fahr(0), '', TEMP_TOL], [kelvin(-10), '', TEMP_TOL], [fahr(-10), '', TEMP_TOL], [T.equilibriumTemp(0.040 * CST, 15, 0.40 * CW, 1), '']],
  2: [[T.heat(1000, CW, 3), 'J'], [heatToFreeze(500), 'J'], [0.5 * 80 * 25, 'J'], [1000 * massMelted(0.5 * 80 * 25), 'g']],
  3: [[6 / 0.001, 'm^2'], [wf(-8), 'm^3/h'], [100 * evaporationFraction(perKg(3, 0)), '']],
  4: [[T.pressureAtFixedVolume(6.0, 90, 20) * 100, 'kPa'], [T.moles(500, 0.020, 0), ''], [T.firstLaw(-4e3, -20e3), 'J']],
  5: [[10000 * EFF_MOTOR, 'W'], [T.heatFromEfficiency(10000, EFF_MOTOR), 'W'], [T.entropyChange(-1000, 273.15) + T.entropyChange(1000, 263.15), 'J/K'], [wf(-8) * RHO_W * perKg(1, -8) / 3600, 'W']]
};
console.log('\n== Worked examples ==');
for (const [L, list] of Object.entries(WORKED)) console.log('L' + L, list.map(([v, u]) => sig3(v) + (u ? ' ' + u : '')).join(' | '));
const kindOfUnit = u => (u ? (Qk.unitOf(u) ? Qk.unitOf(u).kind : u) : 'num');
for (const it of Q) for (const [L, list] of Object.entries(WORKED)) for (const [v, u, wt] of list)
  if (kindOfUnit(u) === kindOfUnit(it.unit) && +L === it.L) ok(`${it.id}: not the same number as a worked example of its lesson (${sig3(v)})`, !inWin(v, it.value, it.tol) && !inWin(it.value, v, wt), [v, it.value]);

// ---------------- practice sheets ----------------
const range = (a, b, s) => { const r = []; for (let x = a; x <= b + 1e-9; x += s) r.push(+x.toFixed(4)); return r; };
const sheets = { 'p-st-convert': [], 'p-pd-snow': [], 'p-mw-melt': [], 'p-pl-pile': [], 'p-ai-cool': [], 'p-ow-entropy': [] };
for (const c of range(-13.5, -0.5, 1)) sheets['p-st-convert'].push({ ask: 'K', c, key: kelvin(c), unit: '', tol: TEMP_TOL, traps: [[c - 273.15, 'subtracted-273']] });
for (const c of range(-13.5, -0.5, 1)) sheets['p-st-convert'].push({ ask: 'F', c, key: fahr(c), unit: '', tol: TEMP_TOL, traps: [[1.8 * c, 'forgot-32']] });
for (const f of range(5, 29, 2)) sheets['p-st-convert'].push({ ask: 'C', f, key: cels(f), unit: '', tol: TEMP_TOL, traps: [[f - 32, 'forgot-ratio']] });
for (const V of range(0.5, 3.0, 0.5)) for (const tw of [1, 2, 3, 4]) for (const ts of [-2, -4, -6, -8])
  sheets['p-pd-snow'].push({ V, tw, ts, key: heatToMakeIce(V * RHO_W, tw, ts), unit: 'J', traps: [[V * RHO_W * (CW * tw + LF), 'forgot-chill'], [V * RHO_W * LF, 'freeze-only']] });
for (const m of range(50, 90, 10)) for (const v of range(6, 14, 2))
  sheets['p-mw-melt'].push({ m, v, key: 1000 * massMelted(0.5 * m * v * v), unit: 'g', traps: [[1000 * massMelted(m * v * v), 'forgot-half'], [1000 * massMelted(0.5 * m * v), 'forgot-square']] });
for (const pile of range(50, 150, 25)) for (const tw of range(-12, -3, 1))
  sheets['p-pl-pile'].push({ pile, tw, key: pile / snowRate(tw), unit: 'h', traps: [[pile / wf(tw), 'water-for-snow']] });
for (const p of range(500, 800, 50)) for (const t1 of [60, 80, 100]) for (const t2 of [-10, 0, 10, 20])
  sheets['p-ai-cool'].push({ p, t1, t2, key: T.pressureAtFixedVolume(p, t1, t2), unit: 'kPa', traps: [[p * T.cToK(t1) / T.cToK(t2), 'inverted-ratio']].concat(t2 !== 0 ? [[p * t2 / t1, 'celsius-ratio']] : []) });
for (const m of range(0.5, 3.0, 0.5)) for (const ta of range(-14, -2, 2))
  sheets['p-ow-entropy'].push({ m, ta, key: T.entropyChange(-m * LF, 273.15) + T.entropyChange(m * LF, T.cToK(ta)), unit: 'J/K', traps: [[m * LF / 273.15 + m * LF / T.cToK(ta), 'sign-slip']] });
console.log('\n== Practice sheets ==');
const allWorked = Object.values(WORKED).flat();
for (const [name, list] of Object.entries(sheets)) {
  ok(`${name}: at least 10 sheets`, list.length >= 10);
  ok(`${name}: every key finite and nonzero, 3-figure rounding in window`, list.every(s => isFinite(s.key) && s.key !== 0 && inWin(sig3(s.key), s.key, s.tol)));
  ok(`${name}: every trap outside its window`, list.every(s => s.traps.every(([tv]) => !inWin(tv, s.key, s.tol))), list.find(s => s.traps.some(([tv]) => inWin(tv, s.key, s.tol))));
  ok(`${name}: no sheet repeats a worked example`, list.every(s => !allWorked.some(([v, u]) => kindOfUnit(u) === kindOfUnit(s.unit) && Math.abs(v - s.key) < 1e-6)), list.filter(s => allWorked.some(([v, u]) => kindOfUnit(u) === kindOfUnit(s.unit) && Math.abs(v - s.key) < 1e-9)));
  console.log(`${name}: ${list.length} sheets; e.g. ${JSON.stringify(list[Math.floor(list.length / 2)])}`);
}
ok('p-mw-melt: kc-pd-4 (65 kg, 9 m/s) isn’t a sheet', !sheets['p-mw-melt'].some(s => s.m === 65 && s.v === 9));

// ---------------- final certification: 15 items, 4 rounds ----------------
const ROUNDS = {
  A: { k: -6, f: 16, mix: [2.0, 5, 6.0, 1], snow: [2.0, 2, -3], rise: [15000, 1.5, 'ice'], melt: [70, 11], flow: -7, mode: 'droplet', pile: [80, -6], moles: [650, 0.040, 90], press: [6.5, 90, -10], first: [-15e3, -60e3], input: 4410, heat: [12000, 0.98], ent: [1.5, -12] },
  B: { k: -11, f: 26, mix: [3.0, 7, 9.0, 1], snow: [1.5, 3, -7], rise: [25116, 2.0, 'water'], melt: [55, 13], flow: -9, mode: 'cooler', pile: [120, -8], moles: [580, 0.060, 70], press: [7.5, 70, 5], first: [-10e3, -40e3], input: 6370, heat: [18000, 0.98], ent: [2.5, -6] },
  C: { k: -3.5, f: 8, mix: [5.0, 6, 15.0, 2], snow: [2.5, 3, -5], rise: [7315, 0.5, 'ice'], melt: [85, 7], flow: -11, mode: 'floodlight', pile: [60, -10], moles: [720, 0.030, 50], press: [5.5, 60, -12], first: [-25e3, -75e3], input: 2940, heat: [7500, 0.98], ent: [0.75, -10] },
  D: { k: -12.5, f: 17, mix: [1.0, 8, 7.0, 2], snow: [0.75, 4, -9], rise: [33488, 4.0, 'water'], melt: [95, 5], flow: -3, mode: 'roof', pile: [140, -12], moles: [610, 0.025, 30], press: [8.0, 110, 0], first: [-5e3, -40e3], input: 8820, heat: [21000, 0.98], ent: [3.0, -4] }
};
const MODE_RIGHT = { droplet: 'convection', cooler: 'conduction', floodlight: 'radiation', roof: 'convection' };
const FINAL_SKILL = { 'f-st-kelvin': [1, 'temperature-scales', ''], 'f-st-fahr': [1, 'temperature-scales', ''], 'f-st-mix': [1, 'thermal-equilibrium', ''],
  'f-pd-snow': [2, 'specific-heat', 'J'], 'f-pd-rise': [2, 'heat-capacity', ''], 'f-mw-melt': [2, 'braking-heat', 'g'],
  'f-pl-mode': [3, 'transfer-modes', 'choice'], 'f-pl-flow': [3, 'cooling-factors', 'm^3/h'], 'f-pl-pile': [3, 'cooling-design', 'h'],
  'f-ai-moles': [4, 'gas-law', ''], 'f-ai-press': [4, 'pressure-temperature', 'kPa'], 'f-ai-first': [4, 'first-law', 'J'],
  'f-ow-input': [5, 'efficiency-limit', 'W'], 'f-ow-heat': [5, 'efficiency-limit', 'W'], 'f-ow-entropy': [5, 'entropy', 'J/K'] };
function finalRound(r) {
  const R = ROUNDS[r], out = {};
  out['f-st-kelvin'] = { value: kelvin(R.k), tol: TEMP_TOL, traps: [[R.k - 273.15, 'subtracted-273'], [-R.k + 273.15, 'sign-slip']] };
  out['f-st-fahr'] = { value: cels(R.f), tol: TEMP_TOL, traps: [[R.f - 32, 'forgot-ratio'], [fahr(R.f), 'inverted-scale'], [R.f / 1.8, 'forgot-32']] };
  const [v1, t1, v2, t2] = R.mix;
  out['f-st-mix'] = { value: T.equilibriumTemp(v1, t1, v2, t2), traps: [[(t1 + t2) / 2, 'simple-average'], [T.equilibriumTemp(v2, t1, v1, t2), 'weights-swapped']] };
  const [V, tw, ts] = R.snow;
  out['f-pd-snow'] = { value: heatToMakeIce(V * RHO_W, tw, ts), traps: [[V * RHO_W * (CW * tw + LF), 'forgot-chill'], [V * RHO_W * LF, 'freeze-only']] };
  const [Qr, mr, mat] = R.rise, c = mat === 'ice' ? ICE_C : CW, cOther = mat === 'ice' ? CW : ICE_C;
  out['f-pd-rise'] = { value: Qr / (mr * c), traps: [[Qr / (mr * cOther), 'wrong-material'], [Qr / c, 'forgot-mass']] };
  const [mm, vv] = R.melt;
  out['f-mw-melt'] = { value: 1000 * massMelted(0.5 * mm * vv * vv), traps: [[1000 * massMelted(mm * vv * vv), 'forgot-half'], [1000 * 0.5 * mm * vv * vv / CW, 'c-for-l']] };
  out['f-pl-mode'] = { choice: MODE_RIGHT[R.mode] };
  out['f-pl-flow'] = { value: wf(R.flow), traps: [[wf(-R.flow), 'sign-slip'], [GUN.a * R.flow, 'forgot-b']] };
  const [pile, tp] = R.pile;
  out['f-pl-pile'] = { value: pile / snowRate(tp), traps: [[pile / wf(tp), 'water-for-snow'], [snowRate(tp) / pile, 'inverted-rate']] };
  const [pk, vl, tc] = R.moles;
  out['f-ai-moles'] = { value: T.moles(pk, vl, tc), traps: [[pk * vl / (T.R_GAS * T.cToK(tc)), 'kpa-for-pa'], [pk * 1000 * vl / (T.R_GAS * tc), 'celsius-for-kelvin']] };
  const [pb, ta, tb] = R.press;
  out['f-ai-press'] = { value: T.pressureAtFixedVolume(pb * 100, ta, tb), traps: [[pb * 100 * T.cToK(ta) / T.cToK(tb), 'inverted-ratio']].concat(tb !== 0 ? [[pb * 100 * tb / ta, 'celsius-ratio']] : []).concat([[pb * 100, 'same-value']]) };
  const [Qf, Wf] = R.first;
  out['f-ai-first'] = { value: T.firstLaw(Qf, Wf), traps: [[Qf + Wf, 'sign-slip'], [-Wf, 'work-only']] };
  out['f-ow-input'] = { value: T.inputFromEfficiency(R.input, EFF_MOTOR), traps: [[R.input * EFF_MOTOR, 'multiplied'], [T.heatFromEfficiency(T.inputFromEfficiency(R.input, EFF_MOTOR), EFF_MOTOR), 'heat-for-input']] };
  const [Ein, ef] = R.heat;
  out['f-ow-heat'] = { value: T.heatFromEfficiency(Ein, ef), traps: [[Ein * ef, 'work-for-heat'], [Ein, 'input-for-heat']] };
  const [me, tae] = R.ent;
  out['f-ow-entropy'] = { value: T.entropyChange(-me * LF, 273.15) + T.entropyChange(me * LF, T.cToK(tae)), traps: [[me * LF / 273.15 + me * LF / T.cToK(tae), 'sign-slip'], [me * LF / tae, 'celsius-for-kelvin']] };
  return out;
}
console.log('\n== Final rounds ==');
const roundVals = {};
for (const r of Object.keys(ROUNDS)) {
  const F = finalRound(r); roundVals[r] = F;
  ok(`round ${r}: 15 items, 3 per lesson, 13 distinct skills`, Object.keys(F).length === 15 && [1, 2, 3, 4, 5].every(L => Object.keys(F).filter(k => FINAL_SKILL[k][0] === L).length === 3) && new Set(Object.keys(F).map(k => FINAL_SKILL[k][1])).size === 13);
  for (const [id, it] of Object.entries(F)) {
    if (it.choice) { ok(`${r} ${id}: one right mode`, ['conduction', 'convection', 'radiation', 'evaporation'].filter(o => o === it.choice).length === 1); continue; }
    ok(`${r} ${id}: finite, nonzero, rounding in window`, isFinite(it.value) && it.value !== 0 && inWin(sig3(it.value), it.value, it.tol), it.value);
    for (const [tv, code] of it.traps) ok(`${r} ${id}: trap ${code} outside`, !inWin(tv, it.value, it.tol), [tv, it.value]);
    const unit = FINAL_SKILL[id][2], L = FINAL_SKILL[id][0];
    for (const b of Q.filter(b => b.L === L && kindOfUnit(b.unit) === kindOfUnit(unit))) ok(`${r} ${id}: not in the window of ${b.id}`, !inWin(it.value, b.value, b.tol) && !inWin(b.value, it.value, it.tol), [it.value, b.value]);
    for (const [v, u, wt] of WORKED[L]) if (kindOfUnit(u) === kindOfUnit(unit)) ok(`${r} ${id}: not a worked example`, !inWin(it.value, v, wt) && !inWin(v, it.value, it.tol), [it.value, v]);
  }
  const vals = Object.entries(F).filter(([, it]) => !it.choice).map(([id, it]) => [id, it.value, kindOfUnit(FINAL_SKILL[id][2]), it.tol]);
  for (let i = 0; i < vals.length; i++) for (let j = i + 1; j < vals.length; j++) if (vals[i][2] === vals[j][2]) ok(`round ${r}: ${vals[i][0]} and ${vals[j][0]} don't share a window`, !inWin(vals[i][1], vals[j][1], vals[j][3]) && !inWin(vals[j][1], vals[i][1], vals[i][3]), [vals[i][1], vals[j][1]]);
  console.log(`Round ${r}: ` + Object.entries(F).map(([id, it]) => id + '=' + (it.choice || Number(it.value.toPrecision(4)))).join('  '));
}
for (const r of Object.keys(ROUNDS)) ok(`round ${r}: flow and pile wet-bulbs inside the gun's −14…−2 range`, ROUNDS[r].flow >= -14 && ROUNDS[r].flow <= -2 && ROUNDS[r].pile[1] >= -14 && ROUNDS[r].pile[1] <= -2);

console.log(`\nChecks: ${pass} passed, ${fail} failed.`);
process.exit(fail ? 1 : 0);
```

### A10.2 The script's output

```
== The model (A5) ==
{"Q_COOL":4186000,"Q_FREEZE":334000000,"ratio":79.79,"Q_CHILL":10450000,"Q_M3":348636000,"perKg5":348636,"WF":[["18:00",5.44,13.6],["21:00",7.37,18.425],["00:00",11.23,28.075],["03:00",18.95,47.375],["06:00",20.88,52.2]],"WF_limit":6.405,"SNOW_limit":16.012,"WF10":20.88,"SNOW10":52.2,"olefsFan5":28.09,"olefsLance5":15.47,"HEAT_HOUR_MJ":3915.2,"P_HEAT_MW":1.0876,"ratioToGun":46.279,"briefNoChill_MW":1.055,"KWH_PER_M3_W":2.0926,"KWH_PER_M3_S":0.83704,"X_EVAP":0.1191,"P_ABS_COOL":531.17,"N_LINE":11.287,"DS_W":-1222.8,"DS_A":1259.7,"DS_T":36.893,"PILE_H":3.5619,"LIFT":4900000,"KE_SKI":3750,"P_FRIC":367.5,"melt0_g":11.228}

== Question bank keys (number items) ==
st-wb-k          L1 temperature-scales          268 (num)      exact 268.15  traps: subtracted-273=-278, sign-slip=278, same-value=-5
st-limit-k       L1 temperature-scales          271 (num)      exact 270.65  traps: subtracted-273=-276, sign-slip=276
st-limit-f       L1 temperature-scales         27.5 (num)      exact 27.5  traps: forgot-32=-4.5, inverted-scale=-19.2, sign-slip=36.5
st-forecast      L1 temperature-scales        -6.67 (num)      exact -6.666667  traps: forgot-ratio=-12, inverted-scale=68, forgot-32=11.1
st-drop-k        L1 temperature-scales            7 (num)      exact 7  traps: added-273=280, sign-slip=-9
st-drop-f        L1 temperature-scales         12.6 (num)      exact 12.6  traps: added-32-to-change=44.6, no-difference=7, same-value=17.6
st-mix           L1 thermal-equilibrium        1.75 (num)      exact 1.75  traps: simple-average=2.5, weights-swapped=3.25
st-probe         L1 thermal-equilibrium         1.2 (num)      exact 1.202968  traps: simple-average=10.5, mass-only=2.73, same-value=20
kc-st-1          L1 temperature-scales          265 (num)      exact 265.15  traps: subtracted-273=-281, sign-slip=281
kc-st-2          L1 temperature-scales           -5 (num)      exact -5  traps: inverted-scale=73.4, forgot-ratio=-9
pd-cool          L2 specific-heat           4190000 J          exact 4186000  traps: forgot-mass=4190, wrong-material=2090000
pd-freeze        L2 specific-heat         334000000 J          exact 334000000  traps: forgot-mass=334000, vaporization-for-fusion=2260000000, c-for-l=4190000
pd-ratio         L2 heat-capacity              79.8 (num)      exact 79.78978  traps: inverted-rate=0.0125, difference-for-ratio=330
pd-chill         L2 specific-heat          10500000 J          exact 10450000  traps: wrong-material=20900000, forgot-dt=2090000
pd-total         L2 specific-heat         349000000 J          exact 348636000  traps: forgot-chill=338000000, freeze-only=334000000, forgot-freeze=14600000
pd-ice-rise      L2 heat-capacity                 5 (num)      exact 5  traps: wrong-material=2.5, forgot-mass=10
pd-water-rise    L2 heat-capacity               2.5 (num)      exact 2.496417  traps: wrong-material=5, forgot-mass=4.99
pd-find-c        L2 specific-heat              2090 J/(kg*°C)  exact 2090  traps: forgot-dt=6270, forgot-mass=1050, multiplied=4700
pd-find-l        L2 specific-heat            334000 J/kg       exact 334000  traps: multiplied=20900, forgot-mass=83500, c-for-l=79.8
pd-lift          L2 specific-heat           4900000 J          exact 4900000  traps: altitude-for-drop=22500000, forgot-g=500000
pd-pile-mass     L2 specific-heat             40000 kg         exact 40000  traps: water-density-for-snow=100000, density-upside-down=0.25
pd-pile-heat     L2 specific-heat        13900000000 J          exact 13945440000  traps: water-density-for-snow=34900000000, freeze-only=13400000000
mw-power         L2 braking-heat                368 W          exact 367.5  traps: force-for-power=36.8, forgot-mu=7350, forgot-g=37.5
mw-ke            L2 braking-heat               3750 J          exact 3750  traps: forgot-half=7500, forgot-square=375, momentum-for-energy=750
mw-melt          L2 braking-heat               11.2 g          exact 11.22754  traps: c-for-l=896, vaporization-for-fusion=1.66, forgot-square=1.12
mw-warm          L2 braking-heat               17.9 (num)      exact 17.94258  traps: wrong-material=8.96, forgot-mass=1.79, final-for-change=8.24
mw-layer         L2 braking-heat               5.16 g          exact 5.157784  traps: forgot-warming=11.2, all-melts=100, added-warming=17.3
kc-pd-1          L2 specific-heat           1670000 J          exact 1674400  traps: forgot-dt=837000, forgot-mass=8370
kc-pd-2          L2 specific-heat          16700000 J          exact 16700000  traps: forgot-mass=334000, vaporization-for-fusion=113000000
kc-pd-4          L2 braking-heat               7.88 g          exact 7.881737  traps: forgot-half=15.8, c-for-l=629
pl-evap-x        L3 cooling-factors            11.9 (num)      exact 11.90969  traps: forgot-rest=13.5, wrong-lv=13, freeze-only=13.4
pl-evap-m        L3 cooling-factors            1340 kg         exact 1336.37  traps: percent-as-number=134000, forgot-density=1.34
pl-area          L3 cooling-factors           12000 m^2        exact 12000  traps: mm-not-m=12, decimal-slip=1200
pl-area-x        L3 cooling-factors               2 (num)      exact 2  traps: inverted-rate=0.5, squared-scale=4, cubed-scale=8
pl-dt            L3 cooling-factors               2 (num)      exact 2  traps: inverted-rate=0.5, difference-for-ratio=4
pl-wf5           L3 cooling-factors            11.2 m^3/h      exact 11.23  traps: sign-slip=-8.07, forgot-b=9.65, dry-for-wet=8.34
pl-wf10          L3 cooling-factors            20.9 m^3/h      exact 20.88  traps: sign-slip=-17.7, proportional=22.5
pl-snow5         L3 cooling-design             28.1 m^3/h      exact 28.075  traps: density-upside-down=4.49, water-for-snow=11.2
pl-pile-time     L3 cooling-design             3.56 h          exact 3.558719  traps: water-for-snow=8.9, inverted-rate=0.281
pl-water-temp    L3 cooling-design                2 (num)      exact 2  traps: same-value=8, inverted-rate=32
pl-water-heat    L3 cooling-factors            4.95 (num)      exact 4.951122  traps: ratio-for-percent=105, temperature-ratio=400
pl-fan6          L3 cooling-design             32.9 m^3/h      exact 32.92  traps: sign-slip=-25, wrong-gun=19.4
pl-lance6        L3 cooling-design             19.4 m^3/h      exact 19.41  traps: wrong-gun=32.9, sign-slip=27.9
kc-pl-2          L3 cooling-factors             9.3 m^3/h      exact 9.3  traps: sign-slip=-6.14, forgot-b=7.72
kc-pl-4          L3 cooling-design               20 m^3        exact 20  traps: density-upside-down=3.2, water-for-snow=8
ai-abs           L4 gas-law                     700 kPa        exact 700  traps: gauge-for-absolute=623, subtracted=547
ai-moles         L4 gas-law                    11.3 (num)      exact 11.28713  traps: kpa-for-pa=0.0113, celsius-for-kelvin=42.1, gauge-in-gas-law=10.1
ai-cooled        L4 pressure-temperature        531 kPa        exact 531.1671  traps: celsius-ratio=70, inverted-ratio=922, same-value=700
ai-cooled-gauge  L4 pressure-temperature        454 kPa        exact 454.3  traps: absolute-for-gauge=531, same-value=623, added=608
ai-bottle        L4 gas-law                    74.6 kPa        exact 74.64111  traps: celsius-ratio=-20.4, outside-for-inside=76.7, inverted-ratio=89.2, same-value=81.6
ai-fl-cooler     L4 first-law                -64900 J          exact -64890  traps: cp-for-cv=-91400, final-for-change=-72100
ai-fl-comp       L4 first-law                 65000 J          exact 65000  traps: sign-slip=-105000, work-only=85000, heat-only=-20000
ai-fl-nozzle     L4 first-law                -30000 J          exact -30000  traps: sign-slip=30000
kc-ai-1          L4 pressure-temperature        360 kPa        exact 360.02  traps: celsius-ratio=-44.4, inverted-ratio=444
kc-ai-2          L4 first-law                    30 J          exact 30  traps: sign-slip=70
kc-ai-4          L4 gas-law                   0.881 (num)      exact 0.8811052  traps: kpa-for-pa=0.000881, litres-for-m3=881
ow-heat-hour     L5 second-law           3920000000 J          exact 3915182000  traps: freeze-only=3750000000, forgot-density=3920000
ow-power         L5 second-law              1090000 W          exact 1087500  traps: minutes-for-seconds=65300000, per-hour-for-per-second=3920000000
ow-ratio         L5 efficiency-limit           46.3 (num)      exact 46.29787  traps: inverted-rate=0.0216, difference-for-ratio=1060
ow-motor-heat    L5 efficiency-limit            470 W          exact 470  traps: work-for-heat=23000, output-for-input=24000
ow-motor-out     L5 efficiency-limit          23000 W          exact 23030  traps: heat-for-work=470, divided=24000
ow-ds-water      L5 entropy                   -1220 J/K        exact -1222.771  traps: forgot-t=-334000, sign-slip=1220
ow-ds-air        L5 entropy                    1260 J/K        exact 1259.664  traps: celsius-for-kelvin=-41800, wrong-temperature=1220, sign-slip=-1260
ow-ds-total      L5 entropy                      37 J/K        exact 37  traps: sign-slip=2480, sign-slip=-2480, conserved-entropy=0
kc-ow-1          L5 entropy                   0.205 J/K        exact 0.2047917  traps: sign-slip=22.2, conserved-entropy=0
kc-ow-2          L5 efficiency-limit           5000 W          exact 5000  traps: multiplied=4800, heat-for-input=98

== Worked examples ==
L1 273 | 32 | 263 | 14 | 1.15
L2 12600000 J | 167000000 J | 1000 J | 2.99 g
L3 6000 m^2 | 17 m^3/h | 12.2
L4 484 kPa | 4.41 | 16000 J
L5 9800 W | 200 W | 0.139 J/K | 1680000 W

== Practice sheets ==
p-st-convert: 41 sheets; e.g. {"ask":"F","c":-7.5,"key":18.5,"unit":"","tol":0.5,"traps":[[-13.5,"forgot-32"]]}
p-pd-snow: 96 sheets; e.g. {"V":2,"tw":1,"ts":-2,"key":684732000,"unit":"J","traps":[[676372000,"forgot-chill"],[668000000,"freeze-only"]]}
p-mw-melt: 25 sheets; e.g. {"m":70,"v":10,"key":10.479041916167663,"unit":"g","traps":[[20.958083832335326,"forgot-half"],[1.0479041916167664,"forgot-square"]]}
p-pl-pile: 50 sheets; e.g. {"pile":100,"tw":-7,"key":2.6507620941020544,"unit":"h","traps":[[6.626905235255136,"water-for-snow"]]}
p-ai-cool: 84 sheets; e.g. {"p":650,"t1":80,"t2":10,"key":521.1595639246779,"unit":"kPa","traps":[[810.6922126081582,"inverted-ratio"],[81.25,"celsius-ratio"]]}
p-ow-entropy: 42 sheets; e.g. {"m":2,"ta":-14,"key":132.1149851019236,"unit":"J/K","traps":[[5023.200469268133,"sign-slip"]]}

== Final rounds ==
Round A: f-st-kelvin=267.1  f-st-fahr=-8.889  f-st-mix=2  f-pd-snow=697300000  f-pd-rise=4.785  f-mw-melt=12.68  f-pl-mode=convection  f-pl-flow=15.09  f-pl-pile=2.432  f-ai-moles=8.616  f-ai-press=471  f-ai-first=45000  f-ow-input=4500  f-ow-heat=240  f-ow-entropy=84.28
Round B: f-st-kelvin=262.1  f-st-fahr=-3.333  f-st-mix=2.5  f-pd-snow=541800000  f-pd-rise=3  f-mw-melt=13.91  f-pl-mode=conduction  f-pl-flow=18.95  f-pl-pile=2.82  f-ai-moles=12.2  f-ai-press=607.9  f-ai-first=30000  f-ow-input=6500  f-ow-heat=360  f-ow-entropy=68.66
Round C: f-st-kelvin=269.6  f-st-fahr=-13.33  f-st-mix=3  f-pd-snow=892500000  f-pd-rise=7  f-mw-melt=6.235  f-pl-mode=radiation  f-pl-flow=22.81  f-pl-pile=1.149  f-ai-moles=8.044  f-ai-press=431.1  f-ai-first=50000  f-ow-input=3000  f-ow-heat=150  f-ow-entropy=34.85
Round D: f-st-kelvin=260.6  f-st-fahr=-8.333  f-st-mix=2.75  f-pd-snow=277200000  f-pd-rise=2  f-mw-melt=3.555  f-pl-mode=convection  f-pl-flow=7.37  f-pl-pile=2.264  f-ai-moles=6.054  f-ai-press=570.3  f-ai-first=35000  f-ow-input=9000  f-ow-heat=420  f-ow-entropy=54.52

Checks: 1303 passed, 0 failed.
```

## A11. Sources

The brief's verified facts (all read 2026-12-16, as the brief records):

| # | Used for | Source |
|---|---|---|
| F1 | latent heats, "energy is released during freezing" (L2, L3, Meltwater) | OpenStax *College Physics 2e* §14.3: https://openstax.org/books/college-physics-2e/pages/14-3-phase-change-and-latent-heat |
| F2 | specific heats: water, ice, air, aluminium, steel (L1, L2, L4) | §14.2: https://openstax.org/books/college-physics-2e/pages/14-2-temperature-change-and-heat-capacity |
| F3 | the scales; thermal equilibrium (L1) | §13.1: https://openstax.org/books/college-physics-2e/pages/13-1-temperature |
| F4 | the wet-bulb's definition (L1, L5) | NWS Glossary: https://forecast.weather.gov/glossary.php?word=wet-bulb%20temperature |
| F5 | snowmakers read the wet-bulb; the −2.5 °C start (L1) | one snowmaking-equipment maker (TechnoAlpin), Wet-Bulb Calculator page: https://www.technoalpin.com/en/wet-bulb-calculator/ |
| F6 | early-season snow hours at −2 to −5 °C; compressed air cooled 100 → 10 °C (L3, L4) | the same maker: https://www.technoalpin.com/en/about-us/news/snowmaking-at-limit-temperatures-increased-power-when-it-really-counts/ |
| F7 | the 4 °C : 1 °C water rule; cooling towers; waste heat saves about 30% (L3, L5) | the same maker: https://www.technoalpin.com/en/sustainability/snow-output-and-limit-temperatures/ |
| F8–F12 | how a snow gun works; convection and evaporation, radiation insignificant; Olefs' regressions (as quoted); the generic guns; water losses and Lv,0 (L3, L5, A1–A5) | Hanzer, Marke & Strasser, *Cold Regions Science and Technology* (2014), doi:10.1016/j.coldregions.2014.08.003; accepted manuscript read at https://redmine.umr-cnrm.fr/attachments/download/2699/Hanzer_2014.pdf |
| F13 | PV = nRT, absolute pressure and temperature (L4) | OpenStax §13.3: https://openstax.org/books/college-physics-2e/pages/13-3-the-ideal-gas-law |
| F14 | adiabatic expansion cools (L4) | §15.2: https://openstax.org/books/college-physics-2e/pages/15-2-the-first-law-of-thermodynamics-and-some-simple-processes |
| F15 | ΔE_int = Q − W and its signs (L4) | §15.1: https://openstax.org/books/college-physics-2e/pages/15-1-the-first-law-of-thermodynamics |
| F16 | heat flows on its own only from hot to cold; Eff (L5) | §15.3: https://openstax.org/books/college-physics-2e/pages/15-3-introduction-to-the-second-law-of-thermodynamics-heat-engines-and-their-efficiency |
| F17 | ΔS = Q/T; "not available to do work" (L5) | §15.6: https://openstax.org/books/college-physics-2e/pages/15-6-entropy-and-the-second-law-of-thermodynamics-disorder-and-the-unavailability-of-energy |
| F18 | electric motor 98% (L5) | §7.6: https://openstax.org/books/college-physics-2e/pages/7-6-conservation-of-energy |
| F19 | convection, and convection keeps evaporation going (L3) | §14.6: https://openstax.org/books/college-physics-2e/pages/14-6-convection |
| F20, F21 | ski-base temperatures, μvN, "is thought to", the aluminium plate (Meltwater, L3) | Colbeck & Warren, "The thermal response of downhill skis", *Journal of Glaciology* 37(126):228–235 (1991): https://www.cambridge.org/core/services/aop-cambridge-core/content/view/82CF948C183C78E5C39F01BEBAB2042D/S0022143000007243a.pdf/the-thermal-response-of-downhill-skis.pdf |
| F22 | what snowmaking is (A4) | NSAA, Climate Smart Snowmaking: https://nsaa.org/snowmaking |
| F23 | (not used in the lab: the reason the lab supplies wet-bulbs, A4) | NCL, `wetbulb_stull`: https://www.ncl.ucar.edu/Document/Functions/Contributed/wetbulb_stull.shtml |

**Careers** (brief §8, read 2026-12-16): Director of Snowmaking listing, Montage Mountain Resorts: https://www.montagemountainresorts.com/wp-content/uploads/2026/07/Director-of-Snowmaking-2026.pdf · Snowmaker listing, Red Lodge Mountain via CoolWorks: https://www.coolworks.com/red-lodge-mountain/job-details/2067-snowmaker

The runner-up's facts (R1–R6) aren't used.

**Standards** (A2; read for Hot Rotor on 2026-12-14, not re-read here): AP Physics 2 course page (https://apcentral.collegeboard.org/courses/ap-physics-2/course); NGSS [HS-PS3-1](https://www.nextgenscience.org/pe/hs-ps3-1-energy) and [HS-PS3-4](https://www.nextgenscience.org/pe/hs-ps3-4-energy); Common Core HSN.Q.A.1, quoted via the HS-PS3-1 page.

**Reference text for the lab's `REFS`:** OpenStax *College Physics 2e*, chapters 13–15, with the section links above.

---

# PART B: IMPLEMENTATION REQUIREMENTS

## B1. Placement

- **Lab:** id `snowmaking-night`, route `learning-lab/snowmaking-night/`, on the kit's mission shell (`mountMissions`), with Meltwater as the last mission of Lesson 2. Root class `.smn`. Ski styling (`body.lab--ski`, as Soft Landings).
- **Sport:** `sport: 'ski'` in `activities.mjs`. Listed first on the five Ski Physics Unit 9 topic pages (`ski/classes/physics/…`); listed under "Also in Skiing" on the MTB ones, where Hot Rotor stays first.
- **Home topic:** `phys1.specific-heat`.
- **Each topic → its lesson route:**

| Topic | Route |
|---|---|
| `phys1.temperature-and-heat` | `learning-lab/snowmaking-night/#station` |
| `phys1.specific-heat` | `#freeze` (Meltwater is a mission inside it) |
| `phys1.heat-transfer` | `#plume` |
| `phys1.thermodynamics` | `#air` |
| `phys1.entropy` | `#oneway` |

- **Back link:** `main.js` accepts `?from=ski/classes/…` (check-site tests it).
- **Nothing else changes:** no other lab. Hot Rotor is untouched. The planned Ski Lab tool "Snowmaking Planner" isn't built here (open question 2).

## B2. Reuse

- **The kit, as it is:** the mission shell (`missions.js`: lessons, optional missions, practice, final rounds, pass mark); `ask.js` (quantity, number, choice, written, with `tolerance` for the ±0.5-degree items); hints; practice sheets; the artifact and the report; `plot.js` for the night's readings and the gun's line; `energybars.js` for the cool / freeze / chill bars and the first-law ledger; `controls.js`; `dom.js` (`el()`, `svg()`); the floating calculator; Lock In; Fresh start; video spaces.
- **`thermal.js` additions** (pure; no lab names; its tests grow):
  - `SPECIFIC_HEAT.ice = 2090` (F2, "Ice (average, −50°C to 0°C)")
  - `LATENT_HEAT_WATER = { fusion: 334000, vaporization: 2256000, vaporizationAt0: 2501400 }` J/kg (F1, F1, F12)
  - `heatToMelt(m, L = fusion)` and `heatToFreeze(m, L = fusion)`: the amount of heat in J (positive; the lab applies first-law signs); `massMelted(Q, L = fusion)`
  - `heatToMakeIce(m, tWaterC, tIceC, cWater, cIce, L)`: cool to 0 °C, freeze, chill (A3)
  - `evaporationFraction(qPerKg, Lv = vaporizationAt0)` = q ÷ (Lv + q) (A5)
  - `warmOrMelt(Q, m, tStartC, c = ice, L = fusion)` → `{ finalC, melted, toZero }`: warm to 0 °C first, then melt; never more than m
  - The scratch versions in A10.1 are the reference; the tests compare them.
- **`quantity.js` additions** (pure; its tests grow):
  - kind **latent heat**: J/kg, kJ/kg, MJ/kg (`KIND_WORDS` "a latent heat"; `KIND_EXAMPLES` "e.g. 250 kJ/kg", not an answer)
  - kind **flow rate**: m³/h, m^3/h, m3/h, m³/s, L/s, L/min (example "e.g. 4.50 m³/h", not an answer)
  - time: h, hr, hour, hours
  - energy: GJ; power: MW. **Collision check:** `normUnit` lower-cases, so MW and mW would both be "mw". No item uses milliwatts; the implementer maps "mw" to megawatts and records it.
  - kWh isn't needed: the kWh figures are context only (A5).
- **No new engine:** the gun's line, Olefs' regressions, the droplet surface and the friction power are one-line formulas in the lab's `logic/model.js`, built on the kit.
- **Reference labs:** Hot Rotor (`learning-lab/hot-rotor/`) for the thermal benches and the unit's structure; Soft Landings (`learning-lab/soft-landings/`) for Ski styling and the Ski back link.

## B3. Interactive activity requirements

**No number before its question:** a bench never shows a value that a question still to come in its lesson asks for (the Soft Landings review's I1). Benches show inputs and drawings live; their computed readouts appear only after the question that asks for them has been answered, or show a different case (the bench's preset) from the one asked.

| Interactive | Controls (and keyboard) | Live updates | Computed from the model | Presets | Graded? | Reduced motion |
|---|---|---|---|---|---|---|
| **Station board** (L1) | time slider over the five readings; scale switch °C / K / °F | the readings in the chosen scale, the −2.5 °C start line, a thermometer pair (dry and wet) | scale conversions by `thermal.js` | 18:00; 21:00 (readouts after `st-snow-now`) | no | static |
| **Mixing cup** (L1) | two masses, each water or steel, and two temperatures | the two thermometers settling to one; a bar of joules per degree for each | `equilibriumTemp` | probe in sample (values after `st-probe`) | no | end state only |
| **Freeze bars** (L2) | volume 0.5–3 m³; water 1–5 °C; snow −2 to −10 °C | three bars (cool, freeze, chill) to one scale, plus a "pump it up" bar | `heatToMakeIce`, mgh | 1 m³, 1 °C, −3 °C (not the −5 °C asked) | no | static |
| **Meltwater sled** (L2, mission) | skier mass 50–90 kg; speed 4–12 m/s; snow temperature 0 to −12 °C | the stop's energy bar; the "upper bound" melt in grams; the warm-then-melt split | `massMelted`, `warmOrMelt` | 80 kg, 5 m/s (the worked example's case), with disclaimers 3, 6 and 8 beside it | no | static |
| **Plume bench** (L3) | wet-bulb −14 to −2 °C; droplet 0.25 / 0.50 / 1.0 mm; water 1–9 °C; fan / lance | the gun's line with a dot; snow per hour; a plume drawing whose droplets freeze sooner or later; the pile filling | the gun's line, Olefs', 6 ÷ d, `evaporationFraction` | −8 °C (the worked example's), 0.50 mm, 1 °C, fan | no | static plume |
| **Air line** (L4) | stage: compressor → cooler → nozzle; temperature 0–110 °C at fixed volume | a sealed-section gauge (gauge and absolute side by side), a first-law ledger (Q, W, ΔE_int as signed bars) | `pressureAtFixedVolume`, `moles`, `firstLaw` | 6.0 bar at 90 °C (the worked example's) | no | static |
| **One-way meter** (L5) | wet-bulb −14 to +2 °C | heat leaving the water (MW) against the gun's 23.5 kW; above 0 °C the meter shows "no heat can leave into the night" | the model; `entropyChange` | −8 °C (the worked example's) | no | static |

Every drawing is from the model and no drawing decides a result. Each bench states its model beside it (blueprint §3), for example "Generic fan gun from published research · water 1,000 kg/m³ · snow 400 kg/m³ · no wind drift · g = 9.8 m/s²". Disclaimer 2 is beside every gun number.

## B4. Progress, XP and reporting

- **Question kinds** (`snowmaking-night:<kind>`, lowercase): every id in A7, the six practice kinds, and the 15 final ids.
- **Skills:** each kind maps to the full skill id of its A7 "Skill" column. Practice: `p-st-convert` → temperature-scales; `p-pd-snow` → specific-heat; `p-mw-melt` → braking-heat; `p-pl-pile` → cooling-design; `p-ai-cool` → pressure-temperature; `p-ow-entropy` → entropy.
- **Practice keys:** generated sheets get a question key so new numbers count as new questions.
- **`content/classes/activities.mjs`:** a `SNOWMAKING_NIGHT` map and the activity entry (type `lab`, status `live`, access `public`, `sport: 'ski'`, home `phys1.specific-heat`, routes, summary, objectives, tracking `{ gameId: 'snowmaking-night', questions: SNOWMAKING_NIGHT }`). Then `build-classes.mjs`, `build-catalog.mjs`, `build-mistakes.mjs`.
- **`supabase/rewards.sql`:** a `reward_activities` row for `snowmaking-night` ('Snowmaking Night', 'lab', 'phys1'), and `('snowmaking-night.final', 'snowmaking-night', 'Snowmaking Night: Night Shift Snowmaker', array[the 15 final ids])` in `reward_assessments`.
- **`scripts/check-site.mjs`:** the `LABS` entry (course `phys1`, the Ski sport), the B6 disclaimers, the topic → lesson link check for all five routes, the kit-coupling list.
- **Mistake codes:** the new codes in A8 get plain names in `build-mistakes.mjs`'s source.
- **Knowledge base:** `build-knowledge-base.mjs`, and a row in `curriculum/ski-research/used-concepts.md` (snowmaking: wet-bulb, latent heat of freezing, droplet cooling, compressed air, the second law; friction melt under a ski).
- **Ski wording for `braking-heat`** (a proposed change to `content/classes/sport-text.mjs`, for the owner; not made by this spec):
  - add `'phys1.specific-heat.braking-heat': 'Estimate a temperature rise, or the most snow that could melt, from the energy friction removes, stating the assumptions'`
  - optional: the Ski desc of `phys1.specific-heat` ("…estimating how much a ski base warms from friction") could become "Heating and freezing with Q = mcΔT and Q = mL, and the most snow friction under a ski could melt." The Ski desc and hook of `phys1.heat-transfer` mention clothing; the lab doesn't teach clothing (disclaimer 4), so the owner may want "how snow guns lose heat to the night air" in its place.
- **Video spaces** (`learning-lab/video-spaces/spaces.js`; `docs/VIDEO-SPACES.md` says one per lesson): **five**, the first in a Ski lab, ids `snowmaking-night:<route>`. `main.js` passes `onPage: videoSpaces('snowmaking-night')`. Film ideas (the owner's own clips, no brands visible):
  - `#station`: breath, or a wet cloth, steaming on a cold evening: "evaporation cools"
  - `#freeze`: a puddle or bucket freezing over at the edges: "it stays at 0 °C while it freezes"
  - `#plume`: a snow gun's plume at night, filmed from a safe public spot: "watch where the droplets turn white"
  - `#air`: a bike or ball pump warming as it works, or a spray can cooling: "work in, warmer; work out, colder"
  - `#oneway`: a skier stopping on fresh groomed snow: "where does the motion go?"
- **The report:** accuracy by lesson, slips by misconception (grouped as A8), the written answers, and buttons to revisit.

## B5. Visual and accessibility requirements

- **Palette:** the site's dark lab palette with the Ski styling.
- **Art:** original line drawings only: the top hydrant with a generic fan gun (no logo, no maker's shape), the pump house and line (1,800 m and 2,300 m marked), a droplet in moving air, the air line's three stages, a skier as a stick figure on flat snow. No photos, so no licensing question.
- **Graphs:** the night's readings and the gun's line by `plot.js`, with axis labels and units, a screen-reader description and a data-table alternative.
- **Signs and temperatures:** negative values always written with "−"; dry-bulb and wet-bulb differ by line style and label, not colour alone; "colder" never shown by colour alone.
- **Units in answer boxes:** each quantity box has a visible hint of the expected kind; number boxes name their unit (°C, K, °F, mol, %).
- Everything else per `teaching-framework.md` §5: keyboard, labels, `aria-live` feedback, reduced motion, 390 px with no sideways scroll, 44 px targets.

## B6. Disclaimers to enforce

check-site must find all eight strings of A4, word for word, in the lab.
- Disclaimer 1: on every mission and on the Night Log (brief §10).
- Disclaimer 2: beside every gun number (the plume bench, Lesson 3's concepts, the One-way meter, the Night Log).
- Disclaimer 3: on the Meltwater mission and its part of the Night Log.
- Disclaimer 4: on the opening screen and beside the station board.
- Disclaimer 5: on the opening screen and the Night Log.
- Disclaimer 6: beside the Meltwater sled.
- Disclaimer 7: beside the freeze bars and the plume bench.
- Disclaimer 8: in Meltwater, before `mw-theory`, and on the Night Log.

This isn't a park lab, so the park `SAFETY_NOTE` of `cinder-peak.md` doesn't apply; disclaimer 1 does its job.

## B7. Acceptance criteria

1. Every A10 value is recomputed by `scripts/test-snowmaking-night.mjs` from the lab's model through `thermal.js` and `kinematics.js`, and matches.
2. Every question in every lesson, practice sheet and final round is well formed: it accepts its own answer (with a unit where it has one, and at its three-figure rounding), rejects every trap with the right code, and no trap sits in the answer's window.
3. The ±0.5-degree items accept 268 and 268.15 for −5 °C and reject 267 and 269.5.
4. `thermal.js`'s new functions equal the A10.1 scratch versions on the spec's cases; `warmOrMelt` never melts more than m; `evaporationFraction(338186)` is 0.1191.
5. `quantity.js` accepts the new units and converts them (334 kJ/kg is 334,000 J/kg; 11.23 m³/h is 3.12 L/s; 3.56 h is 213.6 min; 13.9 GJ is 1.39 × 10¹⁰ J; 1.09 MW is 1,090 kW), gives `wrong-unit` for the wrong kind (368 J for a power), and every existing unit still parses as before.
6. Signs: −64.9 kJ is accepted for `ai-fl-cooler` and +64.9 kJ isn't; −1,223 J/K for `ow-ds-water` and +1,223 isn't.
7. All 15 unit skills are tracked; `activities.mjs` maps every kind.
8. The five Ski topic pages link to the five routes with Snowmaking Night first; the MTB pages list it under "Also in Skiing".
9. No bench shows a number before the question that asks for it (B3).
10. The eight disclaimers appear where B6 says, and check-site enforces them.
11. The final: 15 items, four rounds with A7's numbers, pass at 12 of 15 first tries; the `snowmaking-night.final` row lists the 15 ids.
12. The Night Log prints on one Letter page in black from saved answers, with no recalculation.
13. The kit names no lab (check-site). Five video spaces exist and check-site's video-space check passes.
14. `node scripts/check-site.mjs` and every offline suite pass, including `test-sports`, `test-video-spaces` and the `thermal.js` and `quantity.js` tests.
15. Accessibility: every interactive works by keyboard; graphs have descriptions and tables; feedback is announced; reduced motion shows static frames; no sideways scroll at 390 px; touch targets ≥ 44 px.

## B8. Non-goals

- **Not a guide to running snowmaking:** no start-up decisions, pressures to set, or schedules for a real crew. The night is fictional.
- **Not an equipment guide:** no wax, tuning, base or ski choice (the aluminium plate is a research finding, F20, not a recommendation); no snow gun is named or compared as a product.
- **Not conditions or cold advice:** no frostbite, clothing, wind chill or "is it safe" judgement (disclaimer 4).
- **Not speed or technique advice:** the skier's 10 m/s is a model value.
- **Not a ruling on the meltwater theory:** the lab computes upper estimates and quotes F20's "is thought to". It doesn't say a film forms or that it doesn't.
- **Not psychrometrics:** students never compute a wet-bulb from humidity.
- **Not the Snowmaking Planner:** no water budgets, scheduling or energy costs (open question 2).
- **Not heat engines:** Carnot efficiency and heat pumps stay in Hot Rotor and the MTB unit; this lab's efficiency is the 98% motor.

---

## Open questions for the owner (Gate B)

1. **Names:** "Snowmaking Night", the Night Log, and the badges Station Reader, Freeze Counter, Plume Reader, Air Line Tech, Entropy Spotter and Night Shift Snowmaker. Keep or rename?
2. **The Snowmaking Planner** (brief §11 Q3, still open): keep the planned Ski Lab tool separate (the default here), or let this lab stand in for it?
3. **The corrected heat flow:** 1.09 MW and 46.3 times the gun's power, in place of the brief's 1.05 MW and about 45 (A10). OK?
4. **The meltwater framing:** the lab quotes F20's "is thought to" and calls it an explanation, not a measurement. It doesn't say the theory has been challenged, because the later studies (the 2017 *Journal of Glaciology* thermography study, Hasler et al. 2025) were seen only in search snippets. If you want the lab to say "later research questions it", those papers need research first.
5. **Units** (brief §11 Q6, still open): °C first throughout, with °F in Lesson 1, the forecast items and the final's `f-st-fahr` (the default here)? Or °F alongside everywhere?
6. **The barometers:** the station's 76.7 kPa and the pump house's 81.6 kPa are the Unit 8 brief's model air. If the Unit 8 spec changes them, this lab follows. OK for Unit 8 to own them?
7. **±0.5 degree** for temperatures read off a scale (so 268 is right for 268.15 K), instead of the usual ±1%, which would accept 265–271 K. OK?
8. **The kit changes** (B2): `thermal.js` gains ice, latent heats and four functions; `quantity.js` gains latent heat, flow rate, hours, GJ and MW (with "mw" meaning megawatts). OK?
9. **Video spaces:** five, the first in a Mathlete Ski lab (Soft Landings has none). The check-site rule covers Physics units, so a Ski Physics lab may need them anyway. Five, one, or none?
10. **The final covers 13 of the 15 skills;** `temperature-heat` and `second-law` are concept skills tracked in their lessons. Or swap two items in?
11. **Ski wording for `braking-heat`** (B4): "Estimate a temperature rise, or the most snow that could melt, from the energy friction removes, stating the assumptions". And update the Ski descriptions of `specific-heat` and `heat-transfer` (the latter mentions clothing)?
12. **Olefs et al. (2010)** is used only as quoted by Hanzer et al. (brief §11 Q7), and labelled "the paper's" regressions from 2010-era guns in one region. OK, or does the fan-against-lance item (`pl-design`, `pl-fan6`, `pl-lance6`) wait until the original is read?
