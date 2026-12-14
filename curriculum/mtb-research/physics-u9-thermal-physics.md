---
slug: physics-u9-thermal-physics
sport: mtb
stage: research
status: approved
approved_by: owner
approved_on: 2026-12-14
approval_note: 'Gate A in chat: "approve brake heat, sequel to Glacier to Valley". Concept 1 (brake heat on a long descent) approved; §11 Q1 settled as the sequel (Ardoise Racing at the Megavalanche, as context only).'
---

# Research brief: Mathlete MTB, Physics Unit 9, Thermal Physics

> Rules: `curriculum/workflow.md` (gates) and `curriculum/source-guidelines.md` (sources, facts vs assumptions), plus `curriculum/mtb-research/README.md` (its areas, source examples and limits). Every section is filled. "None found" is written rather than guessing.

## 1. Scope

- **Course and unit:** Physics, Unit 9: Thermal Physics (`curriculum/course-map/physics.md`).
- **Topics and their skills to exercise:**

| Topic (id) | Skills |
|---|---|
| Temperature, Heat, and Thermal Energy (`phys1.temperature-and-heat`) | `temperature-heat` (tell temperature, heat and thermal energy apart), `temperature-scales` (convert between Celsius, kelvin and Fahrenheit), `thermal-equilibrium` (explain thermal equilibrium) |
| Specific Heat (`phys1.specific-heat`) | `specific-heat` (use Q = mcΔT), `braking-heat` (estimate a brake's temperature rise from the energy braking removes, stating the assumptions), `heat-capacity` (compare how materials and masses heat up) |
| Heat Transfer (`phys1.heat-transfer`) | `transfer-modes` (identify conduction, convection and radiation), `cooling-factors` (explain how area, temperature difference and airflow change the rate of cooling), `cooling-design` (evaluate a cooling design using heat-transfer ideas) |
| Gas Laws and the First Law (`phys1.thermodynamics`) | `gas-law` (use the ideal gas law for a tire or air spring), `pressure-temperature` (predict a pressure change from a temperature change at fixed volume), `first-law` (apply the first law with a stated sign convention) |
| Efficiency and Entropy (`phys1.entropy`) | `second-law` (explain the second law and why heat flows from hot to cold), `efficiency-limit` (explain why no engine, motor or body is 100% efficient), `entropy` (describe entropy as energy spreading out) |

- **Already covered in MTB by:** nothing yet. Mathlete Ski has nothing for this unit either.

## 2. Scenarios to avoid

From `used-concepts.md`, the close ones are:
- **Disc brakes:**
  - Halfturn (Geometry U5) uses the rotor's shape, the six-bolt pattern and cutouts.
  - Glacier to Valley (Physics U8) uses the hydraulic force chain from lever to tire. It said outright that brake heat and the summit's cold were left for Unit 9.
  - This brief's brake angle is **thermal**: where the energy goes, how hot the rotor gets, how it cools and what limits it. It doesn't repeat rotor geometry or Pascal's principle.
- **Pump-track energy** (Speed Without Pedals, U4) ends in "rolling resistance → heat" as one ledger line. This brief makes the heat the subject: its size, its temperature and where it flows. Pump tracks are not the setting.
- **The glacier-to-valley race as a setting** (Glacier to Valley) is "used once". Reusing it as a deliberate sequel is an open question (§11, Q1). The recommended concept stands either way.
- **E-MTB motors and batteries** are used twice (Cycle Count, Assist Mode), so candidate 6 scores low on repetition.

## 3. Candidate applications (at least five)

**Variety:** six candidates from five areas: components and mechanics, racing and events, riding technique and coaching data, navigation and the outdoors, and the industry and careers. Two come from the "Not yet used" list: lighting for night riding (4), and weather and trail conditions (3).

**Pass 1 (quick check, every candidate):**

| # | Application (what the student does) | Area | Skills it exercises | Grounding found in pass 1 (tier, or "none found") | Repetition risk |
|---|---|---|---|---|---|
| 1 | **Brake heat on a long descent.** Follow the descent's energy into the brake rotors: how hot a rotor gets from one stop and from a long steep section (Q = mcΔT), why a light steel ring heats so fast, how an aluminium centre and moving air cool it, the brake fluid's boiling limit, the tire's air on a cold start (gas law), and why the hot rotor can never push the bike back up (second law). | components and mechanics; racing and events | all 15: strongest on specific heat, braking heat, transfer modes, cooling, first law and second law; gas law through the tire's cold start | **A:** a peer-reviewed field and dynamometer study of bicycle disc brake temperatures on a descent (Feier, Way and Redfield 2020). OpenStax for constants. FMVSS 116 for fluid boiling points. **B:** a maker's rotor page (mass, aluminium centre as a heat sink). | brakes used twice, from other angles (geometry, hydraulics) |
| 2 | **The rider as a heat engine.** On a long climb, about a fifth of the rider's food energy turns the cranks and the rest is heat. Find the heat output, what keeps the body at equilibrium (sweat, airflow, radiation), and why no body or motor reaches 100%. | riding technique and coaching data | efficiency, second law, entropy, heat transfer, equilibrium, scales; weak on Q = mcΔT for parts and on gas laws | **A:** OpenStax Table 7.2 (cycling and climbing 20%) and Table 7.5 (cycling power use). Peer-reviewed gross-efficiency studies exist but weren't readable (§11). | not used; borders on training and health advice |
| 3 | **Cold-morning conditions.** A tire set indoors loses pressure in the cold (gas law). Freeze-thaw softens the tread and leads to trail closures (water's expansion, latent heat). A cold battery gives less range. | navigation and the outdoors (weather and trail conditions) | gas law, scales, equilibrium, heat transfer; weak on specific heat | **A:** OpenStax's tire-temperature example. **B/C:** land-agency and trail-group closure notices (local advisories), and retailer and magazine pages for batteries. | tire pressure used in U8; "weather and trail conditions" not yet used |
| 4 | **Night-riding lights.** An LED light's power becomes light and heat; its heat sink and airflow keep the LED cool; output drops when it gets hot. | navigation and the outdoors (lighting, not yet used) | efficiency, heat transfer, cooling design; weak on gas law and Q = mcΔT | **B/C:** patents and a thesis on LED headlamp thermal design; trade press. No bicycle-specific measured study found. | not used |
| 5 | **Heat-treating an aluminium frame.** Solution treatment, quench and ageing of a welded 6061 frame: oven energy (Q = mcΔT), quench heat transfer, and the strength lost near the weld. | the industry and careers (materials) | specific heat, heat transfer, scales; weak on gas law and entropy | **B:** patents giving temperature ranges. **C:** encyclopedia and forum figures. | not used |
| 6 | **E-MTB battery and motor heat.** A cold battery's range, and a motor's losses as heat on a long climb. | components and mechanics | efficiency, heat transfer; weak on others | **B/C:** retailer and magazine pages only | e-MTB used twice |

**Scores** (1–5 each):

| # | Math is necessary | Real grounding | Low repetition | Engaging for students | Feasible as an interactive | Total /25 |
|---|---|---|---|---|---|---|
| 1 | 5 | 5 | 3 | 5 | 5 | **23** |
| 2 | 4 | 4 | 5 | 3 | 4 | **20** |
| 3 | 4 | 3 | 4 | 4 | 4 | **19** |
| 4 | 3 | 2 | 5 | 3 | 4 | **17** |
| 5 | 4 | 3 | 5 | 2 | 3 | **17** |
| 6 | 3 | 2 | 2 | 3 | 4 | **14** |

**Pass 2 (deep sourcing):** candidates 1 and 2. Their facts are in §5.

**Why the others were set aside:**
- **3:** its strongest physics (the tire's gas law) folds into candidate 1, and its closure facts rest on local advisories, not measurements.
- **4:** no measured bicycle-light data was found, only patents and a thesis.
- **5:** good physics, but students care little about oven schedules, and the numbers come from patents and forums.
- **6:** e-MTBs are already used twice, and its sources are retailers and magazines.

## 4. Recommended application

**Brake heat on a long descent.**
- **The student's role:** the team mechanic, who answers the team's thermal questions about one long descent.
- **The central question:** *the descent's energy has to go somewhere, so where does it go, how hot does it make the brakes, and what keeps them working?*

It's the strongest option for three reasons:
- The physics is the unit's own hook ("the bike's lost speed … is in the rotor as thermal energy").
- A peer-reviewed field study measured exactly this on an instrumented bicycle (F1–F4).
- Every topic needs real calculation.

**How it covers the topics:**
1. **Temperature, heat and thermal energy:**
   - a rotor's temperature in °C, K and °F (the study works in kelvin)
   - heat as energy moving, not the temperature itself
   - a hot rotor and the air reaching equilibrium
2. **Specific heat:**
   - Q = mcΔT for one hard stop into a light steel rotor
   - steel against aluminium and the same mass of water
   - the braking-heat estimate, with its assumptions stated
3. **Heat transfer:**
   - conduction into an aluminium centre, the maker's "heat sink" (F7)
   - convection by moving air
   - radiation from a hot rotor (Stefan–Boltzmann)
   - comparing cooling designs
4. **Gas laws and the first law:**
   - the sealed tire on a cold glacier start, at fixed volume
   - the first law for the rotor (heat in, no work out, internal energy up), with OpenStax's sign convention
5. **Efficiency and entropy:**
   - the rider's 20% (F12) on the climb or the lift
   - heat that never flows back from cold air into the hot rotor
   - why the descent's energy, once spread out as heat, can't push the bike back up

**The limit students meet:** the study stopped its tests at about 550 K "to prevent boiling of the brake fluid" (F3). Students compare that with the federal minimum boiling points for DOT fluids (F9) as context. They are told plainly that many MTB brakes use other fluids, and that the lab gives no brake-service advice.

## 5. Verified facts

| # | Claim (exact, with units) | Source (title, organization, URL) | Tier | Where in the source | Accessed | Scope / limits |
|---|---|---|---|---|---|---|
| F1 | Field trial: "The 1.6 km course had 80.8 m of elevation decrease from start to finish (5% grade)." The rider coasted and "applied the front brake"; bicycle and rider mass "90.7 kg"; rotor temperature measured with a "sliding thermocouple". | I. Feier, J. Way, R. Redfield, "Bicycle Disc Brake Thermal Performance: Combining Dynamometer Tests, Bicycle Experiments, and Modeling", *Proceedings* 2020, 49(1), 100 (13th Conference of the International Sports Engineering Association), MDPI, https://doi.org/10.3390/proceedings2020049100 (read at https://mdpi.com/2504-3900/49/1/100) | A (peer-reviewed conference proceedings) | §2.2 Bicycle Testing | 2026-12-14 | One course, one rider and one brake. The peak field temperature is only in Figure 3a (not read as numbers). CC BY 4.0. |
| F2 | The dynamometer delivered "approximately 350 W" per test (Abstract: "up to 400 W of braking power"); "All pads showed a peak friction coefficient between 406 K and 410 K."; friction fits cover "temperatures between 300 K and 550 K". | same source as F1 | A | §2.1; Abstract; §3.1 | 2026-12-14 | Their test pads and rotor only |
| F3 | "Tests were halted at approximately 550 K in order to prevent boiling of the brake fluid." | same source as F1 | A | §2.1 Materials and Methods | 2026-12-14 | Their rig; the fluid type isn't stated |
| F4 | The energy balance includes potential, kinetic, rotational, rolling, air-drag and braking terms ("a C D A value of 0.357 m2"; wheel inertia "0.145 kg·m2 per wheel"). "The thermal model predicts that the majority of heat dissipation is from the brake disk surfaces, followed next by the disc spokes…, and then followed by the brake pads and caliper." Model vs field: "within 4.9 K on average". | same source as F1 | A | §2.3; §4 Discussion | 2026-12-14 | Their bike and course |
| F5 | Q = mcΔT; "The symbol c stands for specific heat and depends on the material and phase." Table 14.1, J/(kg·ºC): aluminum 900; iron, steel 452; copper 387; water (15.0 °C) 4186; air (dry) 721 (cp 1015). | *College Physics 2e*, §14.2 Temperature Change and Heat Capacity, OpenStax, https://openstax.org/books/college-physics-2e/pages/14-2-temperature-change-and-heat-capacity | A (peer-reviewed open textbook) | Eq. 14.2; Table 14.1 | 2026-12-14 | Licence CC BY-NC-SA 4.0: cite only, don't copy text |
| F6 | T_ºF = (9/5)T_ºC + 32; T_K = T_ºC + 273.15. "Thermal equilibrium is established when two bodies are in contact with each other and can freely exchange energy." | *College Physics 2e*, §13.1 Temperature, OpenStax, https://openstax.org/books/college-physics-2e/pages/13-1-temperature | A | Table 13.1; "Thermal Equilibrium and the Zeroth Law" | 2026-12-14 | — |
| F7 | A maker's two-part MTB rotor: "aluminium centre and stainless steel braking surface"; "Aluminium centre acts as heat sink keeping disc temperatures lower."; "1.8mm Thick"; "Weight 180mm: 146g"; sizes 140–220 mm. | Floating 6 Bolt Rotor, Hope Technology, https://www.hopetech.com/products/brakes/discs/floating-6-bolt-rotor/ | B (manufacturer) | Key Features; size block | 2026-12-14 | That product's claim. The weight is for the whole two-part rotor, not the steel ring. Name no maker in the lab (B7, as in U8). |
| F8 | PV = NkT (k = 1.38×10⁻²³ J/K) and PV = nRT (R = 8.31 J/(mol·K)). Example 13.6 (tire): 7.00×10⁵ Pa at 18.0 ºC → 7.41×10⁵ Pa at 35.0 ºC, "no leaks or volume change"; "the final pressure is about 6% greater as well". | *College Physics 2e*, §13.3 The Ideal Gas Law, OpenStax, https://openstax.org/books/college-physics-2e/pages/13-3-the-ideal-gas-law | A | Eq. 13.18, 13.37; Example 13.6 | 2026-12-14 | The example's pressure is absolute |
| F9 | FMVSS 116 minimum boiling points: ERBP DOT 3 205 °C (401 °F), DOT 4 230 °C (446 °F), DOT 5 260 °C (500 °F); wet ERBP DOT 3 140 °C (284 °F), DOT 4 155 °C (311 °F), DOT 5 180 °C (356 °F). | 49 CFR 571.116 (FMVSS No. 116, Motor vehicle brake fluids), 2023 CFR edition, govinfo (U.S. GPO), https://www.govinfo.gov/content/pkg/CFR-2023-title49-vol6/xml/CFR-2023-title49-vol6-sec571-116.xml | A (US federal regulation) | S5.1.1, S5.1.2 | 2026-12-14 | A motor-vehicle standard, used as context. Many MTB brakes use mineral oil, which it doesn't cover. |
| F10 | Conduction: Q/t = kA(T₂ − T₁)/d. Table 14.3, k (J/s·m·ºC): aluminum 220; steel iron 80; steel (stainless) 14. "Conduction is caused by the random motion of atoms and molecules." | *College Physics 2e*, §14.5 Conduction, OpenStax, https://openstax.org/books/college-physics-2e/pages/14-5-conduction | A | Eq. 14.26; Table 14.3 | 2026-12-14 | — |
| F11 | "Convection is driven by large-scale flow of matter." Radiation: Q/t = σeAT⁴, σ = 5.67×10⁻⁸ J/s·m²·K⁴. | *College Physics 2e*, §14.6 Convection, https://openstax.org/books/college-physics-2e/pages/14-6-convection ; §14.7 Radiation, https://openstax.org/books/college-physics-2e/pages/14-7-radiation , OpenStax | A | §14.6 text; Eq. 14.43 | 2026-12-14 | Convection has no rate equation on that page |
| F12 | Table 7.2 "Efficiency of the Human Body and Mechanical Devices" (representative values): "Cycling and climbing" 20%; gasoline engine 30; diesel engine 35; electric motor 98. Eff = W_out / E_in. | *College Physics 2e*, §7.6 Conservation of Energy, OpenStax, https://openstax.org/books/college-physics-2e/pages/7-6-conservation-of-energy | A | Eq. 7.68; Table 7.2 | 2026-12-14 | "Representative values" |
| F13 | Table 7.5 energy consumption (W): "Cycling (13–18 km/h)" 400; "Cycling (21 km/h)" 700; "Cycling, professional racer" 1855; "for a 76-kg male with typical metabolic functions". | *College Physics 2e*, §7.8 Work, Energy, and Power in Humans, OpenStax, https://openstax.org/books/college-physics-2e/pages/7-8-work-energy-and-power-in-humans | A | Table 7.5 and footnote | 2026-12-14 | Runner-up's main fact |
| F14 | First law ΔE_int = Q − W: "if Q is positive, then there is a net heat transfer into the system"; "if W is positive, then there is net work done by the system." | *College Physics 2e*, §15.1 The First Law of Thermodynamics, OpenStax, https://openstax.org/books/college-physics-2e/pages/15-1-the-first-law-of-thermodynamics | A | Eq. 15.1 and sign conventions | 2026-12-14 | — |
| F15 | "Heat transfer occurs spontaneously from higher- to lower-temperature bodies but never spontaneously in the reverse direction." Eff = W/Q_h. | *College Physics 2e*, §15.3 Introduction to the Second Law of Thermodynamics: Heat Engines and Their Efficiency, OpenStax, https://openstax.org/books/college-physics-2e/pages/15-3-introduction-to-the-second-law-of-thermodynamics-heat-engines-and-their-efficiency | A | "The Second Law (first expression)"; Eq. 15.26 | 2026-12-14 | — |
| F16 | "Entropy is a measure of how much energy is not available to do work." ΔS = Q/T (reversible). | *College Physics 2e*, §15.6 Entropy and the Second Law…, OpenStax, https://openstax.org/books/college-physics-2e/pages/15-6-entropy-and-the-second-law-of-thermodynamics-disorder-and-the-unavailability-of-energy | A | "Making Connections: Entropy, Energy, and Work"; Eq. 15.47 | 2026-12-14 | — |
| F17 | The race (if the sequel setting is chosen, §11 Q1): a mass start at 3,330 m on the Sarenne glacier, finishing at Allemond, 700 m; and NASA's model temperature T = 15.04 − 0.00649 h (°C, h in m). | Reused from `physics-u8-fluids-pressure-and-hydraulics.md` F1, F2 (Alpe d'Huez tourist office; BIKE magazine) and F3 (NASA Glenn Earth Atmosphere Model) | A | as recorded there | 2026-12-13 (reused) | As in U8. NASA's model is an average day. |
| F18 | Mechanical engineers: "Perform engineering duties in planning and designing tools, engines, machines, and other mechanically functioning equipment." Task: "Design test control apparatus or equipment or develop procedures for testing products." | *17-2141.00 Mechanical Engineers*, O*NET OnLine (U.S. Department of Labor), https://www.onetonline.org/link/summary/17-2141.00 | A | summary; Tasks | 2026-12-14 | US occupation |
| F19 | Materials engineers: "Evaluate materials and develop machinery and processes to manufacture materials for use in products…". Task: "…recommendations for material selection, based on design objectives such as strength, weight, heat resistance…". | *17-2131.00 Materials Engineers*, O*NET OnLine, https://www.onetonline.org/link/summary/17-2131.00 | A | summary; Tasks | 2026-12-14 | US occupation |
| F20 | Bicycle repairers "Repair and service bicycles"; task "Install and adjust brakes and brake pads". | O*NET 49-3091.00, reused from U8 F15, https://www.onetonline.org/link/summary/49-3091.00 | A | summary; Tasks | 2026-12-04 (reused) | — |

## 6. Modeling assumptions

| # | Assumption | What it simplifies | Why it's reasonable | Based on facts |
|---|---|---|---|---|
| A1 | All the braking energy of one event goes into the rotor's steel ring at first. Losses to air, the pads and the centre during a short stop are ignored, and later cooling is treated separately. | Splits heating from cooling | F4 says most heat leaves from the disc surfaces, and a hard stop lasts seconds. Students state it as an upper estimate. | F4, F5 |
| A2 | The rotor's steel braking ring has a model mass of about 0.10 kg (100 g). The aluminium centre is modelled separately when cooling by conduction. | One number for the heated mass | Below the maker's 146 g for the whole two-part 180 mm rotor (F7). It's labelled a model value. | F7 |
| A3 | Front and rear share the braking in a fixed model ratio (for example 60 : 40). | Brake balance | A teaching ratio, stated as a model value, never as advice | — |
| A4 | On a steady steep section, the brake power = the rate of potential energy loss − air drag − rolling losses, at constant speed. | The study's energy balance, at steady speed | It's F4's balance with the kinetic and rotational terms zero | F4 |
| A5 | Cooling at a rate proportional to (T_rotor − T_air), with a model coefficient that rises with speed. Radiation is estimated separately with σeAT⁴ and a stated emissivity. | Convection, using one model coefficient | F11 gives no convection equation; a proportional model is the standard first step. The coefficient is labelled a model value. | F10, F11 |
| A6 | The tire is sealed and its volume fixed; its air follows PV = nRT using absolute pressure. | The tire's stretch and temperature lag | OpenStax's own tire example assumes the same | F8 |
| A7 | The rider's efficiency is 20% on the climb or ride to the start. | Real variation between riders | F12's representative value | F12 |
| A8 | Temperatures from NASA's model at the start and the finish, as in U8 (if the sequel setting is chosen). | Weather on the day | As in U8 | F17 |

**Proposed classroom numbers** (nice values that keep real proportions; all model values):
- **The rider and bike:** 100 kg (as in U8); g = 9.8 m/s².
- **One hard stop from 15 m/s:** KE = ½ × 100 × 15² = 11,250 J. With 60% to a 0.10 kg front steel ring at c = 452 J/(kg·°C), ΔT = 6,750 / 45.2 ≈ 149 °C (an upper estimate, A1).
- **A steep section:**
  - 20% grade at a steady 10 m/s, with CdA 0.357 m² (F4) and air at 1.15 kg/m³ (U8).
  - Potential energy is lost at about 100 × 9.8 × 10 × 0.196 ≈ 1.92 kW; drag takes about 0.21 kW.
  - That leaves about 1.7 kW for the brakes (computed at the spec stage).
- **The temperature limit:**
  - the study's halt at about 550 K, which is about 277 °C (F3)
  - DOT 4's 230 °C dry and 155 °C wet minimums (F9, context)
- **The tire:**
  - Set to 180 kPa gauge (the U8 value) in a 20 °C team tent.
  - Carried to a −6.6 °C start, where NASA's model air is 67.3 kPa (U8).
  - Absolute pressure falls in proportion to the kelvin temperature (A6). The spec computes it.
- **The rider:** about 250 W at the cranks at 20% efficiency (F12) means 1,250 W of metabolic power, so about 1,000 W of heat.

## 7. Fictional elements

- **The team and people:** a team, its manager and its rider. If the sequel setting is chosen, these are U8's Ardoise Racing, Sacha Vidal (they/them) and Inès (she/her). Otherwise they're new fictional names.
- **The bike's numbers:**
  - the model rotor ring mass
  - the brake split
  - the cooling coefficient
  - every speed and grade the lab chooses
- **The artifact:** a one-page sheet named at the spec stage (for example a "Heat Sheet").
- **The label students see:** "The team and its people are fictional. Rotor masses, brake splits and cooling numbers are model values for physics, not measurements of any product."

## 8. Careers

| Career | What they do | Math connection | Source |
|---|---|---|---|
| Mechanical engineers | Design machines and develop testing procedures | Brake dynamometer tests, energy balances, thermal models (F1–F4) | F18 |
| Materials engineers | Choose materials for strength, weight and heat resistance | Steel against aluminium: specific heat and conductivity (F5, F10) | F19 |
| Bicycle repairers | Service bicycles, including brakes and pads | Why brakes and fluid have temperature limits (F3, F9) | F20 |

## 9. Events and industry examples

- **The research:** the Feier, Way and Redfield study (U.S. Air Force Academy), presented at the 13th Conference of the International Sports Engineering Association (2020). It's named as the source of the measurements, never as an affiliation (F1).
- **The race:** the Megavalanche (Alpe d'Huez), as context only, if the sequel setting is chosen (F17). The lab has no connection to it.
- **The regulation:** the US brake-fluid standard FMVSS 116, named as context (F9).

## 10. Required disclaimers

1. "This lab works out where braking energy goes and how hot parts get. It isn't advice on how to brake or ride, and it never asks you to touch a brake after use."
2. "Never open, bleed or adjust a real brake from this lab; brake service belongs to a trained mechanic following the maker's instructions." (as in U8)
3. "Rotor masses, brake splits, cooling rates and tire pressures here are model numbers for physics. They aren't measurements of any product or recommended settings."
4. "The brake temperatures come from one published study on one bike and course. Real brakes, pads and fluids differ."
5. If the sequel setting is chosen: "The Megavalanche is a real race, named only to set the scene; the team and rider are fictional, and the lab has no connection to the race." (as in U8)
6. The MTB limits (README): no riding, bike setup, trail-building or training advice. The rider-efficiency section says it isn't training or health advice.

## 11. Open questions for the owner

1. **The setting: a sequel or a new scene?** The default recommendation is a sequel.
   - **A sequel to Glacier to Valley:** the same team and race, now its thermal side. Unit 8 deliberately left the summit's cold and brake heat for Unit 9, so the course reads as a story.
   - **A new fictional setting:** for example a bike park's long descent.
2. **Brake fluid:** F9 is a motor-vehicle DOT standard. Many MTB brakes use mineral oil, for which no verified boiling point was found. The default uses F9 as context only, says plainly that it doesn't cover mineral oil, and keeps the study's own "about 550 K, to prevent boiling" (F3) as the limit students work against.
3. **Model numbers to approve:**
   - the 0.10 kg steel ring (A2)
   - the 60 : 40 brake split (A3)
   - the cooling coefficient (A5)
4. **Not verified:**
   - **The study's peak field rotor temperature (F1):** it's only in Figure 3a and couldn't be read as numbers. The default uses the 550 K limit and computed estimates instead.
   - **Hope's "Rotor Tech Book" PDF:** it downloaded but wasn't readable as text, so no maximum rotor temperature from it is used.
   - **The runner-up's peer-reviewed gross-efficiency papers (PMC2039810, PMC6557926):** blocked by a CAPTCHA, and Springer's copy is behind a login. The 18–23% range from the search snippet is **not verified**. The runner-up rests on OpenStax's 20% (F12) only.
   - **The eCFR page for FMVSS 116** redirected. The govinfo copy of the 2023 CFR was used instead (F9).
   - **SRAM's and Shimano's rotor pages** returned 404s, so only one maker's rotor figures are recorded (F7).
5. **OpenStax's licence:** *College Physics 2e* is CC BY-NC-SA 4.0, not CC BY, and it asks that it not be used to train language models. The lab only cites it, as earlier labs do, and copies no text or figures.
