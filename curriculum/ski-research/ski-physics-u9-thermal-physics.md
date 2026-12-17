---
slug: ski-physics-u9-thermal-physics
sport: ski
stage: research
status: approved
approved_by: owner
approved_on: 2026-12-17
approval_note: 'Approved in chat (Gate A): "approve all 11 concepts, use Cinder Peak", in answer to the summary listing the recommended concept for each unit. The recommended concept is approved, set at Cinder Peak (the fictional mountain and terrain park of Soft Landings).'
---

# Research brief: Mathlete Ski, Physics Unit 9, Thermal Physics

> Rules: `curriculum/workflow.md` (gates) and `curriculum/source-guidelines.md` (sources, facts vs assumptions), plus `curriculum/ski-research/README.md` (areas, source examples and limits). Written 2026-12-16 for the Ski Physics course (`product-specs/skiPhysicsCourse.md` §3, Unit 9: "Meltwater: friction heat at the ski base, heat transfer in clothing, compressed air in snowmaking"). The owner was away, so every decision is in §11.

## 1. Scope

- **Course and unit:** Physics, Unit 9: Thermal Physics (`curriculum/course-map/physics.md`). Ski's unit question (`content/classes/sport-text.mjs`): "Where does all that speed go on a long run, and what warms the snow under a ski?"
- **Topics and their skills to exercise:**

| Topic (id) | Skills |
|---|---|
| Temperature, Heat, and Thermal Energy (`phys1.temperature-and-heat`) | `temperature-heat` (tell temperature, heat and thermal energy apart), `temperature-scales` (convert between Celsius, kelvin and Fahrenheit), `thermal-equilibrium` (explain thermal equilibrium) |
| Specific Heat (`phys1.specific-heat`) | `specific-heat` (use Q = mcΔT), `braking-heat` (estimate a temperature rise from the energy braking removes, stating the assumptions; Ski's topic wording: "estimating how much a ski base warms from friction"), `heat-capacity` (compare how materials and masses heat up) |
| Heat Transfer (`phys1.heat-transfer`) | `transfer-modes` (identify conduction, convection and radiation), `cooling-factors` (explain how area, temperature difference and airflow change the rate of cooling), `cooling-design` (evaluate a cooling design using heat-transfer ideas) |
| Gas Laws and the First Law (`phys1.thermodynamics`) | `gas-law` (Ski wording: "use the ideal gas law for compressed air or a sealed bottle carried up the mountain"), `pressure-temperature` (predict a pressure change from a temperature change at fixed volume), `first-law` (apply the first law with a stated sign convention) |
| Efficiency and Entropy (`phys1.entropy`) | `second-law` (explain the second law and why heat flows from hot to cold), `efficiency-limit` (explain why no engine, motor or body is 100% efficient), `entropy` (describe entropy as energy spreading out) |

- **Already covered in this sport by:** nothing yet. MTB covers the unit with Hot Rotor (`learning-lab/hot-rotor/`, brake heat on a long descent); that is context, not coverage.

## 2. Scenarios to avoid

- **Ski used concepts** (`ski-research/used-concepts.md`): Carve Lab (sidecut and carved-turn forces), Lift Line (chairlift profile and capacity) and Soft Landings (terrain-park landing impact). None is thermal. Soft Landings' fictional park is a possible setting for a sequel (§11 Q2), not a repeat: this unit is about making the snow, not landing on it.
- **Planned Ski Lab tool "Snowmaking Planner"** (Mountain Ops, `js/lab-categories.js`, not built). The recommended concept is snowmaking physics (heat, phase change, gas law, entropy), while a planner would presumably be about scheduling and water budgets. The owner may want the two kept distinct (§11 Q3).
- **MTB Hot Rotor (Unit 9):** friction turns a descent's energy into heat in a small part that then cools. Copying it onto snow would be "the ski base as a brake rotor". The recommended concept runs the other way: the crew has to *remove* heat from water so it freezes, and the main physics is phase change and evaporation, which Hot Rotor doesn't touch. The ski-base friction idea (candidate 2) appears only as one short mission, because it's what the `braking-heat` skill asks for and Ski's own topic wording names it.
- **Ski Unit 3 (planned "Glide": friction on snow):** candidate 2 overlaps it. Keeping friction heat to one mission leaves the friction coefficient and the water-film story to Unit 3.
- **Not-yet-used list:** "snowmaking water and energy use" is on it, so candidate 1 meets the variety rule.

## 3. Candidate applications (at least five)

**Variety:** six candidates from five areas: snow and mountain science (1 in README numbering), ski and equipment design (2), mountain operations (3), navigation and the outdoors (7), the industry and careers (8). Candidate 1 is from the "Not yet used" list (snowmaking water and energy use); candidate 5 is close to another (snowpack measurements).

**Pass 1 (quick check, every candidate):**

| # | Application (what the student does) | Area | Skills it exercises | Grounding found in pass 1 (tier, or "none found") | Repetition risk |
|---|---|---|---|---|---|
| 1 | **Snowmaking night.** On the snowmaking crew's night shift, the student reads the weather station (dry-bulb, humidity, wet-bulb; °C, °F, K), works out the heat that must leave each cubic metre of pond water to cool and freeze it (Q = mcΔT, then Q = mL), sees why fine droplets and long hang time matter (convection and evaporation), follows the compressed air through the compressor, its cooler and the nozzle (gas law, first law), and explains why a 23.5 kW gun can "move" about a megawatt of heat only because the air is colder (second law, entropy). One mission puts a skier on the finished snow: the friction heat at the base (`braking-heat`). | 3 mountain operations | all 15 | **A:** a peer-reviewed snowmaking model with published gun regressions, power and snow density (Hanzer et al. 2014, *Cold Regions Sci. Tech.*); OpenStax latent heats; NWS wet-bulb definition; Colbeck & Warren 1991 for ski-base heating. **B:** a snowmaking manufacturer's technical pages (wet-bulb limit, compressed-air cooling); NSAA. | Not used. Near the planned "Snowmaking Planner" tool |
| 2 | **Meltwater under the base.** Friction power Q = μvN at a ski base, the measured base temperature rise, whether it melts a film of water, and how a ski's structure (an aluminium plate) carries heat away. | 1 snow science / 2 equipment | specific heat, braking heat, heat transfer, cooling design, second law; weak on gas law and scales | **A:** Colbeck & Warren 1991 (*J. Glaciol.*, thermocouples in downhill skis); Colbeck 1992 CRREL monograph (wouldn't open). Later papers (2017 infrared study; Hasler et al. 2025) challenge the meltwater theory (search snippets only). | Close to Hot Rotor (friction → heat in a part) and to Ski Unit 3 "Glide"; wax-adjacent |
| 3 | **Layers and wind chill.** How clothing layers slow conduction, wind speeds convection, and the NWS wind-chill index. | 7 navigation and the outdoors | transfer modes, cooling factors, equilibrium, scales; weak on gas law, first law; wind chill is an empirical index, not a heat calculation | **A:** NWS wind-chill chart and formula (weather.gov, seen in search; not opened); OpenStax 14.6 mentions wind chill. | Not used; reads as clothing and cold-safety advice (Ski limits) |
| 4 | **Heated boots and gloves.** Battery energy (Wh) into heater power, run time and heat into a cold boot. | 2 equipment / 8 industry | efficiency, heat transfer, specific heat; weak on gas law and entropy | **B/C:** retailer pages with mAh and run times only; no heater wattage or measured data found | Not used; product-driven |
| 5 | **Spring snow in the sun.** Why snow reflects 80–90% of sunlight, how wet or dusty snow absorbs more, the snowpack's "cold content" that must be paid before any melt, and the overnight refreeze of spring snow. | 1 snow and mountain science | radiation, specific heat (ice), latent heat, equilibrium, scales, entropy; weak on gas law and `braking-heat` | **A:** NSIDC, NASA Earth Observatory, NPS (summarising Kim et al. 2018), Jennings et al. 2018 (*The Cryosphere*); OpenStax radiation. | Not used; near "snowpack measurements" |
| 6 | **The snowcat's engine.** Diesel energy into track work and waste heat; engine efficiency. | 3 mountain operations / 8 industry | efficiency limit, first law, second law; weak on the rest | **B:** groomer makers' brochures (fuel from about 8.5 L/h for a small model); trade press; no measured efficiency study found | Not used |

**Scores** (1–5 each):

| # | Math is necessary | Real grounding | Low repetition | Engaging for students | Feasible as an interactive | Total /25 |
|---|---|---|---|---|---|---|
| 1 | 5 | 5 | 4 | 4 | 5 | **23** |
| 5 | 4 | 4 | 5 | 4 | 4 | **21** |
| 3 | 3 | 5 | 5 | 3 | 4 | 20 |
| 2 | 5 | 5 | 2 | 3 | 4 | 19 |
| 4 | 4 | 1 | 5 | 3 | 4 | 17 |
| 6 | 3 | 3 | 5 | 2 | 4 | 17 |

Notes on the scores: #1's grounding is 5 because its model numbers (gun regressions, power, snow density, latent heats) come from a peer-reviewed paper and a peer-reviewed textbook, with the manufacturer only as context. Its repetition is 4, not 5, because of the planned Snowmaking Planner tool. #2's repetition is 2 because its physics is Hot Rotor's (friction work becomes heat in a part) and it overlaps Ski Unit 3.

**Pass 2 (deep sourcing):** candidates 1 and 5. Candidate 2's single paper was also read, because #1 uses it for one mission.

**Why the others were set aside:**
- **3 (wind chill):** strong Tier A, but the index is an empirical fit, not a heat calculation, the gas law and first law don't appear, and a clothing lesson drifts into cold-weather safety advice, which the Ski limits rule out. The convection fact (OpenStax: wind chill shows convection beats conduction) can be one line in #1.
- **2 (meltwater under the base):** excellent measurements, but it's Hot Rotor's physics on snow, it overlaps Unit 3, and it sits next to wax, which the Ski limits keep out. It's kept as one mission inside #1.
- **4 (heated boots):** no heater wattage or measured data, only retailer run times.
- **6 (snowcat engine):** only makers' brochures; covers one topic well and the rest weakly.

## 4. Recommended application

**Snowmaking night** (working title; the plan's "Meltwater" fits the last mission).

- **The student's role:** the newest member of the snowmaking crew at a fictional resort, on the night shift before the terrain park opens. The crew lead (they/them) hands them the questions a snowmaker asks every night.
- **The central question:** *to turn a pond into a ski run, heat has to leave the water. How much heat is it, where does it go, and why does the night have to be cold enough for any of it to work?*
- **Why it's the strongest option:** it's the mountain as a machine, which the owner's plan names as Ski's second thread. The numbers stand on a peer-reviewed snowmaking model (F8–F12) and OpenStax (F1–F3, F13–F19). It's the one candidate that needs all five topics for real, including the gas law through compressed air (Ski's own `gas-law` wording). And it isn't Hot Rotor: there, friction adds heat; here, the crew has to take heat away, and phase change does most of the work.

**How it covers the topics:**
1. **Temperature, heat and thermal energy** (`#readout`-style first lesson):
   - The station reads dry-bulb temperature, humidity and wet-bulb temperature. The wet-bulb temperature is "the lowest temperature that can be obtained by evaporating water into the air" (F4), and it's what decides whether snow can be made (F5).
   - Scales: the maker's limit of −2.5 °C wet-bulb (F5) in °F and K; US crews and forecasts work in °F.
   - Equilibrium: a droplet cools toward the air around it; heat is the energy moving, not the temperature.
2. **Specific heat** (and latent heat, which the topic needs here):
   - One cubic metre of pond water at 1 °C: cooling it to 0 °C takes 4.19 MJ out; freezing it takes 334 MJ out (F1, F2): about 80 times more. Then cooling the ice a few degrees (ice's c, F2).
   - `heat-capacity`: water against ice against air (F2).
   - `braking-heat` (Ski: "how much a ski base warms from friction"): a skier on the finished run. Friction power Q = μvN (F20), a stop's kinetic energy, and the most snow it could melt (an upper estimate, A9). Compared with the measured base rise of 3.3 °C and 5.3 °C in the research skis (F20).
3. **Heat transfer:**
   - The droplets lose heat by convection and evaporation; radiation is insignificant here (F9). Moving air carries the saturated air away so evaporation continues (F19).
   - `cooling-factors`: smaller droplets (more surface per kilogram), a longer hang time, colder and drier air (F8, F9).
   - `cooling-design`: fan gun against lance gun (F10, F11), a cooling tower for the water (F7), the compressed-air cooler (F6). In the friction mission, the research ski's aluminium plate "about doubles the heat loss from the base" (F20).
4. **Gas laws and the first law:**
   - The compressor squeezes air, which comes out hot; the gun's heat exchanger cools it "from approx. 100°C to approx. 10°C" (F6). At fixed volume, its absolute pressure falls with the kelvin temperature (F13).
   - At the nozzle the air expands, does work and cools (F14), helping freeze the droplets (F8).
   - First law, with OpenStax's signs (F15): compressing (W < 0) raises the air's internal energy; cooling it (Q < 0) lowers it.
5. **Efficiency and entropy:**
   - At a wet-bulb of −5 °C one fan gun freezes about 11 m³ of water an hour, which means about 1 MW of heat flowing out of the water, while the gun draws 23.5 kW (F11, computed in §6). The gun isn't a freezer: the heat goes into the colder air, and only because the air is colder (F16).
   - Entropy: freezing 1 kg at 0 °C into air at −8 °C lowers the water's entropy by 1,223 J/K and raises the air's by 1,260 J/K: a net gain (F17).
   - Efficiency limit: the compressor's motor (OpenStax's representative 98% for an electric motor, F18) and the heat of compression, which the maker partly reuses to warm its water filter (F7).

## 5. Verified facts

All accessed 2026-12-16 unless stated.

| # | Claim (exact, with units) | Source (title, organization, URL) | Tier | Where in the source | Accessed | Scope / limits |
|---|---|---|---|---|---|---|
| F1 | Q = mLf (melting/freezing) and Q = mLv (vaporization/condensation). Water: melting point 0.00 °C, Lf 334 kJ/kg; boiling point 100.0 °C, Lv 2256 kJ/kg; "At 37.0ºC (body temperature), the heat of vaporization Lv for water is 2430 kJ/kg". "energy is released during freezing and condensation, usually in the form of thermal energy." | *College Physics 2e*, §14.3 Phase Change and Latent Heat, OpenStax, https://openstax.org/books/college-physics-2e/pages/14-3-phase-change-and-latent-heat | A (peer-reviewed open textbook) | Table 14.2; its footnote; section text | 2026-12-16 | Lv depends on temperature; for evaporation near 0 °C use F12's value |
| F2 | Q = mcΔT; "The specific heat is the amount of heat necessary to change the temperature of 1.00 kg of mass by 1.00ºC." Table 14.1, J/(kg·ºC): water (15.0 °C) 4186; "Ice (average, −50°C to 0°C)" 2090; air (dry) 721 (cp 1015); aluminum 900; iron, steel 452. | *College Physics 2e*, §14.2 Temperature Change and Heat Capacity, OpenStax, https://openstax.org/books/college-physics-2e/pages/14-2-temperature-change-and-heat-capacity | A | Eq. 14.7; Table 14.1 and footnotes | 2026-12-16 | ice's value is an average over −50 to 0 °C |
| F3 | T_ºF = (9/5)T_ºC + 32; T_K = T_ºC + 273.15. "Thermal equilibrium is established when two bodies are in contact with each other and can freely exchange energy." | *College Physics 2e*, §13.1 Temperature, OpenStax, https://openstax.org/books/college-physics-2e/pages/13-1-temperature | A | Table 13.1; "Thermal Equilibrium and the Zeroth Law" | 2026-12-16 | — |
| F4 | Wet-bulb temperature: "The lowest temperature that can be obtained by evaporating water into the air." | NWS Glossary, NOAA National Weather Service, https://forecast.weather.gov/glossary.php?word=wet-bulb%20temperature | A | glossary entry | 2026-12-16 | definition only |
| F5 | "For technical snowmaking, it is not the outside temperature that matters, but the wet-bulb temperature." It "is determined by the relationship between air temperature and relative humidity" and is "always lower than the outside temperature." "TechnoAlpin snow generators produce snow at a wet-bulb temperature of -2.5° Celsius." | The TechnoAlpin Wet-Bulb Calculator, TechnoAlpin, https://www.technoalpin.com/en/wet-bulb-calculator/ | B (manufacturer) | page text above the calculator | 2026-12-16 | One maker's figure for its own guns, not a general rule. The page's table of values couldn't be read with its labels (§11) |
| F6 | "more than 70% of snow hours are at wet bulb temperatures between -2C° and -5°C" (early season, the maker's 2023 analysis); water: "a temperature that is 4°C lower corresponds to a wet bulb temperature that is around 1°C lower"; compressed air: "the compressed air is routed around the cold snowmaking water and is cooled from approx. 100°C to approx. 10°C". | "Snowmaking at limit temperatures: Increased power when it really counts", TechnoAlpin news, 10-11-2023, https://www.technoalpin.com/en/about-us/news/snowmaking-at-limit-temperatures-increased-power-when-it-really-counts/ | B (manufacturer) | article body | 2026-12-16 | one maker's guns and data; the page doesn't say why the compressed air is hot (A6) |
| F7 | "For every 4°C increase in water temperature, the wet bulb temperature must be 1°C cooler to produce snow." Cooling towers cool the water "as it is distributed"; "Additional heating in the water filter is not required because the waste heat from the compressed air is used." "This saves around 30% of the heating power." | "Snow output and limit temperatures", TechnoAlpin, https://www.technoalpin.com/en/sustainability/snow-output-and-limit-temperatures/ | B (manufacturer) | "Product developments for snowmaking at limit temperatures" | 2026-12-16 | one maker's products |
| F8 | "two basic methods of snowmaking exist – air-water (lance) guns and fan guns – however, both share the same principle: water is pumped into the snow gun, where it is forced through small nozzles and collides with pressurized air, thus being atomized into small water droplets. These droplets leave the snow gun at high speed and, due to the decompression of the air, freeze into ice crystals before hitting the ground." Efficiency "depends mainly on the ambient conditions, the water temperature, and the nucleation temperature of the water". | Hanzer F., Marke T., Strasser U., "Distributed, explicit modeling of technical snow production for a ski area in the Schladming region (Austrian Alps)", *Cold Regions Science and Technology* (2014), doi:10.1016/j.coldregions.2014.08.003; accepted-manuscript copy read at https://redmine.umr-cnrm.fr/attachments/download/2699/Hanzer_2014.pdf | A (peer-reviewed; in-press copy) | §3.4 Modeling of snow production, p. 4 | 2026-12-16 | one Austrian study's description |
| F9 | Heat transfer during snowmaking "occurs by two mechanisms: convective heat transfer and evaporation of water. Radiative heat transfer is insignificant under these conditions"; "snowmaking efficiency is mainly influenced by air temperature and humidity, which should both be as low as possible. As a combined measure of both temperature and humidity, wet-bulb temperature is commonly used". | same source as F8 | A | §3.4, p. 5 | 2026-12-16 | — |
| F10 | Olefs et al. (2010) regressions, snow production potential (m³ of snow per hour) against wet-bulb temperature Tw (°C): fan guns pp = −4.83 Tw + 3.94; air-water (lance) guns pp = −3.94 Tw − 4.23; "valid for water temperatures of less than 2 °C, a water pressure of 25 bar, wet-bulb temperatures in the range of −14 °C ≤ Tw ≤ −2 °C, and a snow density of 400 kg m⁻³". | same source as F8 (quoting Olefs et al. 2010, *J. Appl. Meteor. Climatol.* 49, which wouldn't open: §11) | A (as cited) | §3.4, Eqs. 6–7, p. 5 | 2026-12-16 | "present-generation" guns of four Austrian makers, c. 2010 |
| F11 | Model snow guns, water flow wf = a·Tw + b (m³/h): "Brand A" (a generic fan gun from Olefs et al.) a = −1.93 m³ h⁻¹ °C⁻¹, b = 1.58 m³ h⁻¹, Tw from −14 to −2 °C, snow density 400 kg m⁻³, power 23.5 kW; "Brand B" a = −1.46, b = 3.33, Tw from −14 to −3 °C, 400 kg m⁻³, 27.0 kW. Power values "are according to the manufacturer's specifications". | same source as F8 | A | Eq. 8; Table 4, p. 6 | 2026-12-16 | the paper's two gun types; makers not named |
| F12 | Water lost to evaporation and sublimation while droplets are airborne, from an energy-balance model (Eisel et al. 1988) with c_sw = 4.18 × 10³ J kg⁻¹ K⁻¹, melting heat of ice c_i = 3.375 × 10⁵ J kg⁻¹, and "Lv,0 = 2.5014 × 10⁶ J kg⁻¹ as the latent heat of vaporization at 0 °C"; for air between −20 and 0 °C and water at 1–5 °C, "the resulting water losses are in the range of 2–13%", in line with Olefs et al.'s "around 5–15% for fan guns and 15–40% for lance guns" (which "also include losses due to wind drift"). | same source as F8 | A | §3.5 Water losses during snowmaking, pp. 6–7 | 2026-12-16 | The equation itself didn't extract cleanly, so the lab uses its own stated upper-bound balance (A5), not Eisel's |
| F13 | PV = NkT and PV = nRT, R = 8.31 J/(mol·K); Example 13.6: a tire at 7.00 × 10⁵ Pa and 18.0 °C reaches about 7.41 × 10⁵ Pa at 35.0 °C; "Assume that there are no appreciable leaks or changes in volume"; "absolute pressure and absolute temperature must be used in the ideal gas law." | *College Physics 2e*, §13.3 The Ideal Gas Law, OpenStax, https://openstax.org/books/college-physics-2e/pages/13-3-the-ideal-gas-law | A | Eqs. 13.18, 13.37; Example 13.6 | 2026-12-16 | — |
| F14 | An adiabatic process is "defined to be one in which there is no heat transfer"; "Temperature must decrease during an adiabatic expansion process, since work is done at the expense of internal energy". | *College Physics 2e*, §15.2 The First Law of Thermodynamics and Some Simple Processes, OpenStax, https://openstax.org/books/college-physics-2e/pages/15-2-the-first-law-of-thermodynamics-and-some-simple-processes | A | section text | 2026-12-16 | The page doesn't state the compression case in words (A6) |
| F15 | ΔE_int = Q − W; "if Q is positive, then there is a net heat transfer into the system"; "if W is positive, then there is net work done by the system." | *College Physics 2e*, §15.1 The First Law of Thermodynamics, OpenStax, https://openstax.org/books/college-physics-2e/pages/15-1-the-first-law-of-thermodynamics | A | Eq. 15.1; sign conventions | 2026-12-16 | — |
| F16 | "Heat transfer occurs spontaneously from higher- to lower-temperature bodies but never spontaneously in the reverse direction." Eff = W/Q_h. | *College Physics 2e*, §15.3, OpenStax, https://openstax.org/books/college-physics-2e/pages/15-3-introduction-to-the-second-law-of-thermodynamics-heat-engines-and-their-efficiency | A | section text; Eq. 15.26 | 2026-12-16 | — |
| F17 | ΔS = Q/T (reversible); "Entropy is a measure of how much energy is not available to do work." Example 15.8: 1.00 kg of ice melting at 0 °C takes Q = 3.34 × 10⁵ J, ΔS = +1.22 × 10³ J/K. Example 15.6: 4000 J from 600 K to 250 K gives ΔS = −6.67 J/K + 16.0 J/K = +9.33 J/K; "Spontaneous heat transfer from hot to cold is an irreversible process." | *College Physics 2e*, §15.6, OpenStax, https://openstax.org/books/college-physics-2e/pages/15-6-entropy-and-the-second-law-of-thermodynamics-disorder-and-the-unavailability-of-energy | A | Eq. 15.47; Examples 15.6, 15.8 | 2026-12-16 | — |
| F18 | Table 7.2 "Efficiency of the Human Body and Mechanical Devices": electric motor 98 (%); gasoline engine 30. Eff = W_out/E_in. | *College Physics 2e*, §7.6 Conservation of Energy, OpenStax, https://openstax.org/books/college-physics-2e/pages/7-6-conservation-of-energy | A | Table 7.2; Eq. 7.68 | 2026-12-16 | representative values |
| F19 | "Convection is driven by large-scale flow of matter." "Air flow caused by convection replaces the saturated air by dry air and evaporation continues." "Wind-chill factors are a dramatic reminder of convection's ability to transfer heat faster than conduction." | *College Physics 2e*, §14.6 Convection, OpenStax, https://openstax.org/books/college-physics-2e/pages/14-6-convection | A | section text | 2026-12-16 | — |
| F20 | Colbeck & Warren measured downhill-ski temperatures with thermocouples. "A significant temperature rise at the base of the ski was found at the onset of motion in all runs." Friction heat Q = vF = μvN. "The low friction between any slider and snow or ice is thought to result from a thin meltwater layer caused by frictional heating". "for an ambient temperature of −9.7°C, the temperature rise at the base of the ski was 5.3°C, whereas for an ambient temperature of −6.7°C the temperature rise at the base of the ski was only 3.3°C." "The aluminum plate about doubles the heat loss from the base of the DH ski". | Colbeck S.C., Warren G.C., "The thermal response of downhill skis", *Journal of Glaciology* 37(126):228–235 (1991), U.S. Army CRREL and Dartmouth, https://www.cambridge.org/core/services/aop-cambridge-core/content/view/82CF948C183C78E5C39F01BEBAB2042D/S0022143000007243a.pdf/the-thermal-response-of-downhill-skis.pdf | A | Abstract; Introduction, Eq. 1; "Effects of ambient temperature"; Conclusions 6 | 2026-12-16 | research skis, 1991; the meltwater mechanism is "thought to", and later work questions it (§11) |
| F21 | "The temperature at which the base stabilized ranged from −6° to 0.2°C at ambient temperatures of −4.8° to −0.24°C (the value of 0.2°C is probably erroneous …)". | same source as F20 | A | "Effects of ambient temperature" | 2026-12-16 | — |
| F22 | NSAA describes snowmaking as "separating water into small particles and quickly freezing them as they move through cold air" and as "a largely non-consumptive use of water". | Climate Smart Snowmaking, National Ski Areas Association, https://nsaa.org/snowmaking | B (industry association) | page text | 2026-12-16 | no numbers; the linked fact sheet and primer returned 404 (§11) |
| F23 | The Stull (2011) wet-bulb equation "is valid for relative humidities between 5% and 99% and for air temperatures between -20C and 50C", except "situations having both low humidity and cold temperature"; "errors in wet-bulb temperature range from -1C to 0.65C, with mean absolute error of less than 0.3"; at "standard sea level pressure (1013.25 hPa)". | wetbulb_stull documentation, NCAR Command Language (UCAR), https://www.ncl.ucar.edu/Document/Functions/Contributed/wetbulb_stull.shtml | B (research-centre software documentation) | Description | 2026-12-16 | The equation itself isn't on the page (§11) |
| R1 (runner-up) | "Snow's albedo, or how much sunlight it reflects back into the atmosphere, is very high, reflecting 80 to 90 percent of the incoming sunlight." "Snow acts like an insulating blanket." | Why Snow Matters, National Snow and Ice Data Center, https://nsidc.org/learn/parts-cryosphere/snow/why-snow-matters | A | "Reflectance"; "Insulation and thermal properties" | 2026-12-16 | — |
| R2 (runner-up) | "Fresh snow reflects 80 to 90 percent of the sunlight that falls on it." "Dusty snow, however, only reflects 50 to 60 percent, absorbing the rest." | "Dusting the Virtues of Snow", NASA Earth Observatory (19 Aug 2013), https://science.nasa.gov/earth/earth-observatory/dusting-the-virtues-of-snow/ | A | article body | 2026-12-16 | — |
| R3 (runner-up) | Summarising Kim et al. (2018): "a large (79%) mean decline in land surface albedo between dry snow and snow-free conditions"; wet snow "contributed to an approximate 25% decrease in snow cover albedo"; net shortwave up "by approximately 74% (9–10 MJ m−2 d−1) relative to dry snow conditions". | How snowpack melt affects albedo, U.S. National Park Service (updated 30 Dec 2019), https://www.nps.gov/articles/snowpack-and-albedo.htm | A | article body | 2026-12-16 | Alaska and western Canada |
| R4 (runner-up) | "Cold content is a measure of a snowpack's energy deficit and is a linear function of snowpack mass and temperature." "Positive energy fluxes into a snowpack must first satisfy the remaining energy deficit before snowmelt runoff begins." | Jennings K.S., Kittel T.G.F., Molotch N.P., "Observations and simulations of the seasonal evolution of snowpack cold content…", *The Cryosphere* 12:1595–1614 (2018), https://tc.copernicus.org/articles/12/1595/2018/ | A | Abstract | 2026-12-16 | Colorado Front Range sites |
| R5 (runner-up) | "The majority of new snowfall in the United States contains a water-to-snow ratio of between 0.04 (4 percent) and 0.10 (10 percent)"; firn has "a density greater than 550 kilograms per cubic meter". | Science of Snow, NSIDC, https://nsidc.org/learn/parts-cryosphere/snow/science-snow | A | "How much water is in snow?"; "Types of snow cover" | 2026-12-16 | — |
| R6 (runner-up) | Q/t = σeAT⁴, σ = 5.67 × 10⁻⁸ J/(s·m²·K⁴); Q_net/t = σeA(T₂⁴ − T₁⁴); "An ideal radiator is the same color as an ideal absorber." | *College Physics 2e*, §14.7 Radiation, OpenStax, https://openstax.org/books/college-physics-2e/pages/14-7-radiation | A | Eqs. 14.43, net rate | 2026-12-16 | no snow emissivity given |

## 6. Modeling assumptions

| # | Assumption | What it simplifies | Why it's reasonable | Based on facts |
|---|---|---|---|---|
| A1 | The crew's fan gun follows the paper's generic fan gun ("Brand A"): water flow wf = −1.93 Tw + 1.58 m³/h for −14 ≤ Tw ≤ −2 °C, 23.5 kW, snow at 400 kg/m³. Labelled "a generic fan gun from published research, not any product". | real guns, nozzles, water pressure | It's the paper's own model gun, and ×(1000/400) reproduces Olefs' fan-gun regression (F10) to 0.1 m³/h | F10, F11 |
| A2 | All the water that leaves the gun becomes snow at 400 kg/m³, apart from the evaporation in A5; no wind drift | losses | The paper makes the same assumption | F12 |
| A3 | Pond water enters at 1 °C (the paper's constant), is cooled to 0 °C, frozen, then cooled as ice to the air's wet-bulb temperature | droplet supercooling and nucleation | Simple sequence of Q = mcΔT and Q = mL; the paper also uses 1 °C | F1, F2, F12 |
| A4 | The weather station's dry-bulb, humidity and wet-bulb readings are fictional data supplied in the lab (consistent with a psychrometric calculation); students don't compute wet-bulb from humidity | psychrometrics | The Stull equation wasn't read (§11); the physics students need is what wet-bulb means and why it matters | F4, F5, F23 |
| A5 | **Evaporation upper bound:** if evaporation alone removed the heat, a fraction x of the water evaporates so that x·Lv,0 = (1 − x)(c·ΔT + Lf). With 1 °C water this gives x ≈ 11.9%. Convection into cold air does the rest in reality, so the real loss is lower | the real two-mechanism balance | It's a labelled upper estimate, and it lands at the top of the paper's 2–13% (F12) | F1, F9, F12 |
| A6 | Compressing air does work on it (W < 0 in OpenStax's signs), raising its internal energy and temperature; the cooler then removes heat at fixed volume (the line between compressor and nozzle treated as a closed, fixed volume); at the nozzle the air expands roughly adiabatically and cools | real compressors, flow, leaks | First law and the adiabatic-expansion statement (F14, F15); the maker's 100 °C → 10 °C (F6) gives the temperatures. The compression case is the first law applied, stated as such | F6, F13, F14, F15 |
| A7 | Classroom compressed-air pressure 7.0 bar absolute | the real line pressure | A model value; the paper's water pressure (25 bar, F10) is for water, not air. Labelled a model value (§11) | — |
| A8 | The heat that leaves the water goes into the surrounding air, treated as one large reservoir at the wet-bulb or air temperature, for the entropy calculation | a real, changing air mass | OpenStax treats reservoirs this way (F17) | F16, F17 |
| A9 | Friction mission: a skier with model mass, speed and a model friction coefficient (for example μ = 0.05, labelled a model value); friction power μvN (F20). Upper estimate: all of a stop's kinetic energy melts snow already at 0 °C | where the heat really goes (ski, snow, air) | Colbeck's own Eq. 1; the upper-estimate framing mirrors Hot Rotor's | F1, F20 |
| A10 | Electric motors at 98% (representative, F18) for the compressor and fan | real motors | OpenStax's representative value | F18 |

**Proposed classroom numbers** (all model values; recomputed with Node while writing; the author recomputes them in the spec):

| Quantity | Value | Basis |
|---|---|---|
| The night's readings | dry-bulb −2 °C to −8 °C; wet-bulb −5 °C at the main check (= 23 °F = 268.15 K); the limit −2.5 °C (27.5 °F, 270.65 K) | F5, F6 |
| One fan gun at Tw = −5 °C | wf = 11.23 m³/h of water (11,230 kg/h) → 28.1 m³/h of snow at 400 kg/m³ (Olefs fan-gun regression: 28.1) | A1, F10, F11 |
| Same gun at Tw = −2.5 °C and −10 °C | 6.41 and 20.88 m³/h of water (16.0 and 52.2 m³/h of snow) | A1 |
| One cubic metre of water | cool 1 °C → 0 °C: 4.19 MJ; freeze: 334 MJ (about 80 times more); cool ice to −5 °C: 10.45 MJ | A3, F1, F2 |
| Heat leaving one gun's water at Tw = −5 °C | 47.0 MJ + 3,751 MJ per hour ≈ 1.05 MW, against 23.5 kW of electricity (about 45 times) | A1, A3 |
| Electricity per cubic metre | about 2.09 kWh per m³ of water, 0.84 kWh per m³ of snow | A1 |
| Evaporation upper bound | x ≈ 11.9% (paper: 2–13%) | A5, F12 |
| Compressed air | 7.0 bar absolute at 100 °C, cooled to 10 °C at fixed volume → 5.31 bar absolute | A6, A7, F6, F13 |
| Entropy, per kg frozen | water −1,223 J/K at 273.15 K; air +1,260 J/K at −8 °C (265.15 K); net +37 J/K | A8, F17 |
| A terrain-park build | about 100 m³ of snow (the order of Soft Landings' research jump; see §11 Q2) takes one gun about 3.6 h at Tw = −5 °C | A1; Ski U5 brief F6 |
| Friction mission | 75 kg skier, 10 m/s, μ = 0.05 (model): friction power about 368 W; a stop's 3,750 J could melt at most about 11 g of snow at 0 °C | A9 |

## 7. Fictional elements

- **The resort and crew:** a fictional resort's snowmaking crew and a crew lead with a neutral name (they/them). If the owner wants a sequel to Soft Landings (§11 Q2), it's Cinder Peak, building the snow for its park.
- **The weather station readings, the night's log and the pond:** fictional data, labelled.
- **The gun:** "a generic fan gun, using numbers from published snowmaking research" (A1), never a named product.
- **The label students see:** "The resort, its crew and the night's weather readings are made up for this lesson. The snow-gun numbers come from published snowmaking research on generic guns, not from any product or resort."

## 8. Careers

| Career | What they do | Math connection | Source |
|---|---|---|---|
| Director of Snowmaking | Leads a resort's snowmaking; listing duties include "Monitor weather forecasts, wet bulb temperatures, and snowmaking conditions to maximize production efficiency" and maintenance of "pumps, compressors, cooling systems, water lines, hydrants, valves, electrical systems, automation controls, and snow guns" | Wet-bulb readings (F4, F5), compressed air and cooling (F6, F7), production per hour (F10, F11) | Job listing "Director of Snowmaking - 2026", Montage Mountain Resorts, https://www.montagemountainresorts.com/wp-content/uploads/2026/07/Director-of-Snowmaking-2026.pdf (Tier B official listing; read 2026-12-16) |
| Snowmaker | "Start up, operate, monitor, maintain, and shut down snowmaking equipment."; "Monitor weather, snowmaking conditions, and equipment throughout your shift."; work "safely around pressurized water systems"; overnight shifts | The night's readings and the gun's output | Job listing "Snowmaker", Red Lodge Mountain, via CoolWorks, https://www.coolworks.com/red-lodge-mountain/job-details/2067-snowmaker (Tier B official listing; read 2026-12-16) |

## 9. Events and industry examples

- **The research:** Hanzer, Marke and Strasser (University of Innsbruck) modelled snowmaking for a ski area in the Schladming region, Austria (F8–F12). Named as the source of the model gun, never as an affiliation.
- **The industry association:** NSAA's Climate Smart Snowmaking work (F22), as context for water and energy questions.
- **A manufacturer:** TechnoAlpin's published technical pages (F5–F7), named only as the source of the wet-bulb limit and the compressed-air figures. The lab's gun is generic and fictional.
- **Snow science:** Colbeck and Warren's thermocouple study of downhill skis (U.S. Army Cold Regions Research and Engineering Laboratory and Dartmouth, F20–F21).

## 10. Required disclaimers

1. **On every mission and the artifact:** "This lesson is physics. It isn't a guide to running snowmaking equipment. Real snowmaking systems use high-pressure water and air and are run by trained crews."
2. **Where the gun's numbers appear:** "The snow-gun numbers come from published research on generic guns in one region. They aren't the figures of any product or resort."
3. **Friction mission:** "This is the physics of friction heat measured in research skis. It isn't advice on waxing, tuning or choosing skis." (Ski limits: no equipment settings.)
4. **Weather and cold:** "Wet-bulb temperature here is about making snow. Nothing in this lesson is advice about cold, clothing or whether conditions are safe." (Ski limits: no conditions decisions.)
5. **Fiction label:** see §7.
6. **Speeds:** the friction mission's speed is a model value, not a target (Ski limits: no speed advice).

## 11. Open questions for the owner

1. **Pick the concept (Gate A):** Snowmaking night (recommended, 23) or Spring snow in the sun (runner-up, 21: albedo, cold content and the overnight refreeze, sourced in R1–R6; weak on the gas law and `braking-heat`).
2. **Setting:** a sequel to Soft Landings at Cinder Peak ("before the park's jumps can be built, the snow has to be made"), or a new fictional resort? The tie-in number (about 100 m³ of snow for the research jump) is the Ski U5 brief's F6, read there on 2026-12-10 and not reopened here.
3. **The planned "Snowmaking Planner" Ski Lab tool:** keep it separate (scheduling and water budgets), or let this lab stand in for it?
4. **Ski wording for `braking-heat`:** `sport-text.mjs` has Ski wording for the topic but not this skill ("Estimate a brake's temperature rise…"). Suggested: "Estimate a temperature rise from the energy friction removes, stating the assumptions." That's a site wording change for the spec stage.
5. **The friction mission:** keep it (it carries `braking-heat` and the plan's "Meltwater" idea), knowing that the meltwater-film theory is "thought to" in Colbeck (F20) and contested since?
6. **Units:** show °F alongside °C throughout (US crews and forecasts use °F), or °C first with °F in the scales lesson only?
7. **Not verified:**
   - **Olefs et al. (2010), *J. Appl. Meteor. Climatol.* 49:1096–1113:** the AMS page returned 403. Its regressions and loss ranges are used only as quoted in Hanzer et al. (F10, F12).
   - **Hanzer et al. 2014, the published version:** read as an accepted-manuscript PDF on a research server, not the journal page. The Eisel water-loss equation didn't extract cleanly, so the lab doesn't use it (A5).
   - **NSAA's snowmaking fact sheet, primer and study report** (`nsaa.org/webdocs/Sustainability/Snowmaking/...2023.pdf`): all returned 404.
   - **Stull (2011) wet-bulb equation:** the AMS page returned 403 and the UBC repository needs JavaScript. Only its validity range is recorded (F23). The NWS calculator note says NWS uses a Skew-T method. The lab therefore supplies wet-bulb readings (A4).
   - **TechnoAlpin's wet-bulb table:** values were visible but not their air-temperature labels, so none is used.
   - **"A wet-bulb under 20 °F is optimal"** and **snowmaking at about 18–20% of a resort's energy:** seen only in popular and press pages (Tier C or unopened).
   - **Challenges to the meltwater theory:** a 2017 infrared-thermography study in the *Journal of Glaciology* and Hasler et al. 2025 were seen only in search snippets.
   - **Colbeck's 1992 CRREL monograph on snow friction** (DTIC ADA252362): returned 403.
   - **A friction coefficient for skis on snow:** not sourced here, so μ = 0.05 is a labelled model value (A9). The Soft Landings brief's μ ≈ 0.06 was also unverified.
   - **The real compressed-air pressure of snowmaking lines:** not found; 7.0 bar absolute is a model value (A7).
   - **Careers:** a U.S. Department of Labor seasonal-jobs listing for a snowmaker returned 403. No O*NET profile for snowmakers was found.
   - **Candidates 3, 4 and 6:** the NWS wind-chill chart was seen in search but not opened; heated-boot heater power wasn't found (retailer run times only); snowcat fuel figures came from makers' pages seen only in search.
