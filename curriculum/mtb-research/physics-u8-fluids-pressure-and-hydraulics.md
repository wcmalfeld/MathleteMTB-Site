---
slug: physics-u8-fluids-pressure-and-hydraulics
sport: mtb
stage: research
status: approved
approved_by: owner
approved_on: 2026-12-13
approval_note: 'Gate A 2026-12-13, given in advance: "I want you to do research, implement, and review (based on your own recommendations) the next physics unit. … I approve all of your recommendations. Find the most interesting mtb concept to tie in to the next unit that you can, and run with it." The next Physics unit is Unit 8; the recommended concept (#1, Glacier to Valley) was approved under that instruction. The owner can still overrule it on return.'
---

# Research brief: Mathlete MTB, Physics Unit 8, Fluids, Pressure, and Hydraulics

> Rules: `curriculum/workflow.md` (gates) and `curriculum/source-guidelines.md` (sources, facts vs assumptions), plus `curriculum/mtb-research/README.md` (areas, source examples, limits). Fill every section. Write "none found" rather than guessing.

## 1. Scope

- **Course and unit:** Physics, Unit 8: Fluids, Pressure, and Hydraulics (`curriculum/course-map/physics.md`).
- **Topics and their skills to exercise:**

| Topic (id) | Skills |
|---|---|
| Density and Pressure (`phys1.pressure-and-density`) | `density` (from mass and volume), `pressure` (from force and area), `pressure-units` (Pa, kPa, bar, psi), `gauge-absolute` (gauge vs absolute pressure) |
| Pascal's Principle and Hydraulic Brakes (`phys1.fluids`) | `pascal` (explain a hydraulic brake), `hydraulic-advantage` (force multiplication between pistons), `piston-travel` (the force–travel trade-off), `brake-chain` (lever → pads → tire) |
| Fluid Statics, Altitude, and Buoyancy (`phys1.fluid-statics`) | `pressure-depth` (P = P₀ + ρgh), `altitude` (air pressure falls with altitude, and what that does to a gauge), `buoyancy` (Archimedes' principle) |
| Fluid Flow and Damping (`phys1.fluid-flow`) | `continuity` (A₁v₁ = A₂v₂), `viscosity`, `damper-flow` (how a damper uses oil flow), `bernoulli` (qualitative) |

- **Already covered in MTB by:** nothing yet. All four topics are gaps.
- **Context, not coverage:** Mathlete Ski has nothing for this unit either. The physics blueprint (`product-specs/physicsCourseBlueprint.md`, Unit 8) plans a brake-only signature lab, "Hydraulic Brake Lab: Squeeze to Stop". This brief scores that plan as candidate #2 and keeps its force chain inside the recommendation.

## 2. Scenarios to avoid

From `mtb-research/used-concepts.md` and `lesson-library/index.md`:

| Concept | Status | How this brief handles it |
|---|---|---|
| Disc brakes: rotor sizes, post mounts, rotor patterns (Halfturn) | used once | Halfturn did rotor **geometry**. Here the brake is a **hydraulic machine**: pressure, piston areas and the force chain to the tire. Rotor sizes are reused as numbers only. |
| Suspension, sag and damping (Suspension & Systems Lab, Race-Day Workshop) | used once | Those used sag and exponential decay as **functions**. Here the damper is **oil flowing through ports** (continuity and viscosity): a new angle. No sag, no settings. |
| Race timing and analytics | **heavily used** | The race supplies a **place** (a 2,600 m drop from a glacier) and a reason to care about pressure. No timing, splits or results. |
| Jumps, pump tracks, bike parks and trail building | **heavily used** | None used. |
| Wheels and tires (Wheel Bench: circumference) | used once | Here the tire is a **pressure vessel** (gauge vs absolute, contact patch), from the "not yet used" list: tire pressure and volume. |
| Pitch-over (Assist Mode) | used once | Only a sanity check on the brake's deceleration, quoted from Unit 7's source. No balance lesson. |

## 3. Candidate applications (at least five)

**Variety rule:** six candidates from five areas: racing and events (#1), components and mechanics (#2, #4), bike design and fit (#3: tire pressure and volume, **not yet used**), the industry and careers (#5) and trail building and maintenance (#6: water-bar hydraulics, **not yet used**).

**Pass 1 (quick check, every candidate):**

| # | Application (what the student does) | Area | Skills it exercises | Grounding found in pass 1 | Repetition risk |
|---|---|---|---|---|---|
| 1 | **Glacier to Valley:** as the mechanic for a fictional team racing a glacier-to-valley mass start (the real Megavalanche at Alpe d'Huez as context: a start at 3,330 m on the Sarenne glacier, a finish at Allemond about 2,600 m below), fill in the bike's Pressure Sheet from top to bottom. The tire's contact patch and pressure units at the start; the hydraulic brake's force chain for 2,600 m of descent; what the lift ride does to a tire gauge, plus a buoyancy check on a parts bolt; and the fork's damper pushing oil through tiny ports. | racing and events; components and mechanics | **all 15**: every topic | **Tier A:** NASA Glenn atmosphere model; NIST SP 811 conversions; NIST element densities; OpenStax gauge pressure. **Tier B:** Alpe d'Huez tourist office and BIKE magazine (the race); Brembo's published brake sizes; SRAM and Fox damper explanations; Michelin and Garmin wheel size. | race used for timing only; a new angle |
| 2 | **Squeeze to Stop** (the blueprint's plan): a fictional brand's Brake System Sheet: lever ratio, master piston, line pressure, caliper pistons, pad friction, rotor radius, force at the tire | components and mechanics | Pascal fully; Density and Pressure partly; little on altitude, buoyancy or flow | **Tier B:** Brembo FAQ (9 mm master, 4 × 18 mm caliper); SRAM rotor sizes | brakes used once (Halfturn) |
| 3 | **Contact Patch:** tire pressure, units and the patch under a rider; gauge vs absolute | bike design and fit (tire pressure: not yet used) | Density and Pressure; altitude partly | **Tier A:** a TU Delft thesis (2024) finding that the patch depends on tire type, width, pressure and load; **Tier B:** Michelin's pressure guide (tables seen in summary only) | new; close to the "no setup advice" limit |
| 4 | **Damper Bench:** a suspension shop's damper rebuild: oil through ports, shims, viscosity and temperature | components and mechanics | Fluid Flow only | **Tier B:** SRAM Charger 3 page; Fox GRIP2 explainer | suspension used once |
| 5 | **Real or Fake?:** a parts buyer checks whether "titanium" bolts are real by weighing them in air and water | the industry and careers | density, buoyancy | **Tier A:** NIST element densities; USGS water density. **None found** for counterfeit-part reports at Tier A/B | new; narrow (two skills) |
| 6 | **Water Bar Flow:** runoff through a trail's drain, continuity in a culvert | trail building and maintenance (water-bar hydraulics: not yet used) | continuity only | none found beyond Runoff's drawings (volume, not flow) | trail building heavily used; near the no-construction limit |

**Scores** (1–5 each):

| # | Math is necessary | Real grounding | Low repetition | Engaging for students | Feasible as an interactive | Total /25 |
|---|---|---|---|---|---|---|
| 1 | 5 | 4 | 5 | 5 | 4 | **23** |
| 2 | 4 | 4 | 4 | 4 | 5 | **21** |
| 3 | 3 | 3 | 5 | 4 | 4 | 19 |
| 4 | 3 | 3 | 3 | 4 | 4 | 17 |
| 5 | 3 | 5 | 5 | 3 | 4 | 20 |
| 6 | 2 | 2 | 4 | 2 | 3 | 13 |

**Pass 2 (deep sourcing):** #1 and #2. They share the brake sources, so #2's facts are all in §5 too.

Why each lower-scoring candidate was set aside:
- **#2 Squeeze to Stop** is strong but covers one topic well; its whole force chain survives as #1's Lesson 2.
- **#3 Contact Patch** covers one topic, and pressure numbers read like setup advice; it survives as #1's opening.
- **#4 Damper Bench** covers one topic; it survives as #1's Lesson 4.
- **#5 Real or Fake?** covers two skills, and no Tier A/B source documents counterfeit parts; the buoyancy check survives inside #1's Lesson 3 as a fictional parts-box puzzle.
- **#6 Water Bar Flow** has no grounding for the flow numbers and is near the no-construction limit.

## 4. Recommended application

**Glacier to Valley.** The student is the mechanic for a fictional privateer team entering a glacier-to-valley mass-start race. The real Megavalanche at Alpe d'Huez is named as context only: a mass start at 3,330 m on the Sarenne glacier and a finish at Allemond, about 2,600 m below (F1, F2). The central question: **what happens to every fluid on the bike between the top and the bottom?** Each lesson fills one section of the bike's **Pressure Sheet**:
1. **The start gate (Density and Pressure):** the rider's weight on two tire contact patches (P = F/A as a labelled simplification, with the TU Delft finding that the real patch depends on more than load and pressure, F12). Converting gauge readings between bar, psi and kPa (F5). Gauge vs absolute (F4). Densities: the brake's oil and the bike's metals (F6).
2. **The squeeze (Pascal's principle):** a published brake's sizes (9 mm master piston, four 18 mm caliper pistons, F8) give a clean 8 : 1 area ratio per side. Lever → line pressure → clamp force → pad friction → rotor torque → force at the tire, and why the pads move only a fraction of the lever's travel.
3. **The lift (Fluid statics, altitude and buoyancy):** NASA's atmosphere model (F3) gives 93.3 kPa at Allemond and 67.3 kPa at the start. A tire set in the valley reads higher at the top; P = P₀ + ρgh works over 100 m but overshoots across 2,600 m, a "models and their limits" moment. Archimedes: a bolt from the parts box is weighed in air and in water to tell titanium from steel (F6, F7).
4. **The fork (Fluid flow and damping):** continuity through a damper's ports (oil moving about 28× faster than the piston), viscosity, why force rises with shaft speed (F10, F11), and Bernoulli qualitatively.

It's the strongest option because the race is real and dramatic (a 2,600 m descent starting on snow), the altitude topic, normally the dullest, becomes its most surprising moment, and every topic is needed to finish the sheet.

## 5. Verified facts

| # | Claim (exact, with units) | Source (title, organization, URL) | Tier | Where in the source | Accessed | Scope / limits |
|---|---|---|---|---|---|---|
| F1 | "Since 1995, thousands of riders have taken to the Pic Blanc every year, in all weathers! With a Mass Start at 3330 metres above sea level on the Sarenne glacier, and a finish at Allemond 2600 metres below, this DH Marathon is the longest and craziest race in the world." Next dates: "From Friday 9 to Sunday 11 July 2027. Dates to be confirmed." | *Megavalanche*, Alpe d'Huez tourist office, https://www.alpedhuez.com/?p=51626 | B (the host resort's own event page) | "Description" and "Openings" | 2026-12-13 | the official race site (megavalanche.com) wouldn't load (§11); "2600 metres below" is a drop, not a finish altitude |
| F2 | "The Pic Blanc cable car runs to the starting point at the mountain station at 3,330 metres and ends in Allemond at an altitude of 700 metres." "The length of the snow section depends on the melt of the Sarenne Glacier, but measures between three and four kilometres." "Length: 21 kilometres"; "Downhill: 2,715 metres of vertical drop". The first race was in 1995, with "400 downhill racers taking part in a spectacular mass start"; today "between 1,500 and 2,000 cyclists take part … every year." | *Legendary MTB Tours, Part 12: The Mégavalanche route from Alpe d'Huez*, BIKE magazine (Gitta Beimfohr, 2026-10-04), https://www.bike-magazin.de/en/tours/france/legendary-mtb-tours-part-12-the-megavalanche-route-from-alpe-d-huez/ | B (established trade press) | intro; "Have a go at the iconic Mégavalanche route yourself"; "The Mégavalanche winners of the last 30 years" | 2026-12-13 | the drop is given as 2,600 m (F1), 3,330 − 700 = 2,630 m, and 2,715 m (BIKE, probably including climbs): the lesson uses F1's 2,600 m in words and 700 m for calculations (A6) |
| F3 | NASA's Earth Atmosphere Model (metric), troposphere: "T = 15.04 - .00649 * h" and "p = 101.29 * [(T + 273.1)/288.08]^5.256", "where the temperature is given in Celsius degrees, the pressure in kilo-Pascals, and h is the altitude in meters." "The troposphere runs from the surface of the Earth to 11,000 meters." "The model was developed from atmospheric measurements that were averaged and curve fit to produce the given equations." | *Earth Atmosphere Model, Metric Units*, NASA Glenn Research Center, https://www.grc.nasa.gov/www/k-12/airplane/atmosmet.html | A | the troposphere equations and the paragraphs above them | 2026-12-13 | an average day; real weather moves the pressure (A5) |
| F4 | "Gauge pressure is the pressure relative to atmospheric pressure." "Absolute pressure is the sum of gauge pressure and atmospheric pressure", P_abs = P_g + P_atm. "If your tire gauge reads 34 psi (pounds per square inch), then the absolute pressure is 34 psi plus 14.7 psi … or 48.7 psi (equivalent to 336 kPa)." | *College Physics 2e*, §11.6 "Gauge Pressure, Absolute Pressure, and Pressure Measurement", OpenStax (Rice University), https://openstax.org/books/college-physics-2e/pages/11-6-gauge-pressure-absolute-pressure-and-pressure-measurement | A (peer-reviewed open textbook) | "Gauge Pressure" and "Absolute Pressure" | 2026-12-13 | physics definitions |
| F5 | Conversion factors: "atmosphere, standard (atm) → pascal (Pa): 1.013 25 E+05" (exact); "bar (bar) → pascal (Pa): 1.0 E+05" (exact); "gram per cubic centimeter (g/cm³) → kilogram per cubic meter (kg/m³): 1.0 E+03" (exact); "kip per square inch (ksi) → pascal (Pa): 6.894 757 E+06", so 1 psi = 6.894 757 × 10³ Pa | *NIST Guide to the SI*, Special Publication 811, Appendix B.8, NIST, https://www.nist.gov/pml/special-publication-811/nist-guide-si-appendix-b-conversion-factors/nist-guide-si-appendix-b8 | A | the A, B, G and K rows | 2026-12-13 | the psi row itself was past the fetched text; psi comes from the ksi row ÷ 1000 (§11) |
| F6 | Densities (g/cm³): "13 Al Aluminum … 2.699E+00"; "22 Ti Titanium … 4.540E+00"; "26 Fe Iron … 7.874E+00" | *X-Ray Mass Attenuation Coefficients*, Table 1, "Material constants assumed in the present evaluations for elemental media", NIST, https://physics.nist.gov/PhysRefData/XrayMassCoef/tab1.html | A | the Al, Ti and Fe rows, "Density (g/cm3)" | 2026-12-13 | pure elements; bike alloys (e.g. Ti-6Al-4V, steel) differ slightly (A9) |
| F7 | "The density of water is roughly 1 gram per milliliter but, this changes with temperature or if there are substances dissolved in it." Table: "70°F/21°C … 0.99802" g/cm³. | *Water Density*, USGS Water Science School, https://www.usgs.gov/special-topics/water-science-school/science/water-density | A (US agency) | overview; the temperature table | 2026-12-13 | an educational page quoting a 1977 table |
| F8 | Brembo GR-PRO (a mountain-bike brake): "The axial master cylinder features a 65 mm lever and a 9 mm floating piston, a configuration developed to efficiently convert lever force into hydraulic pressure within the braking system." "The four 18 mm pistons provide high braking force". "The use of Brembo Mineral Oil is mandatory". Rotors "available in 200 mm and 220 mm diameters, with a 2.3 mm thickness." | *Bicycle FAQ: Brembo GR-PRO*, Brembo, https://www.bremboparts.com/europe/en/support/bicycle/bicycle-faq/faqs-376818 | B (manufacturer) | "What are the main features of the brake master cylinder?", "…brake caliper?", "Mineral Oil", "…brake rotors?" | 2026-12-13 | one product's sizes, not a rule; the FAQ gives no lever ratio, pad friction or line pressure (A10, A11) |
| F9 | SRAM's charts list rotor sizes of 140, 160, 170, 180, 185, 200, 203 and 220 mm. "The 220 mm diameter rotor is designed for use with a 4-piston caliper." | *MTB & Road Disc Brake Caliper Mounting Specifications* (GEN.0000000005232 Rev V, 2025), SRAM, https://www.sram.com/globalassets/document-hierarchy/frame-fit-specifications/aftermarket/disc-brake-caliper-mounting-specifications.pdf | B | pp. 10, 13, 15 (reused from `geometry-u5` F3) | 2026-12-04 (reused) | sizes only |
| F10 | In a fork damper, "the size of the orifice directly affects how much oil can get through at a given pressure." "As you increase Velocity, you also increase Force and vice versa." | *Charger 3*, RockShox (SRAM), https://www.sram.com/en/rockshox/rockshox-technology/charger-3 | B (manufacturer) | "So, How Does Charger 3 Work?"; "Proof" | 2026-12-13 | qualitative; no port sizes or force curves with numbers |
| F11 | "High speed and low speed refers to how fast the shaft of the damper inside your fork or shock is moving." "Low-speed compression and rebound is usually controlled by using an orifice valve. This controls small amounts of oil that is allowed to flow freely around the shim stack." High speed "controls oil flow through shims that block ports on the piston". | *FOX Academy video series: GRIP2 damper explained*, FOX (2020-06-01), https://ca.ridefox.com/blogs/academy/fox-academy-video-series-grip2-damper-explained | B (manufacturer) | background section; "Primary methods to control low- and high-speed damping" | 2026-12-13 | qualitative |
| F12 | "The ink print test captures the contact area between the tire and road surface under specified loads, revealing significant impacts of tire type, width, inflation pressure and vertical load on the contact patch shape." | K.H. Dijkman, *Impact of bicycle tire parameter on the total rolling losses*, Master's thesis, TU Delft, 2024, https://repository.tudelft.nl/record/uuid:7d45c36f-5df4-46bf-a526-b3f28a4a9fab | A (university thesis, record and abstract) | abstract | 2026-12-13 | road bicycle tires on a hard surface; only the abstract was readable (§11) |
| F13 | A 29er's rim has a "622mm bead seat diameter"; a speed sensor's chart gives 2,326 mm for a 29 × 2.3 tire. | Michelin, https://www.michelinman.com/bicycle/bicycle-tips-and-advice/bike-tire-basics/bike-tire-sizes; Garmin, Edge 830 manual, https://www8.garmin.com/manuals/webhelp/edge830/EN-US/GUID-DB0BC20A-DADF-41EB-A61C-14BEC158B43C.html | B (two independent) | reused from `physics-u7` F10 | 2026-12-12 (reused) | manufacturers' pages |
| F14 | "a/g at pitchover" for the report's test bicycles: Typical, 68.1 kg rider: 0.706 (2 wheels locked), 0.700 (front wheel). | L. Mordfin, *The CPSC Road Test of Bicycle Braking Performance*, NBSIR 75-786, National Bureau of Standards (now NIST), 1975, https://nvlpubs.nist.gov/nistpubs/Legacy/IR/nbsir75-786.pdf | A | §10.5, p. 29 (reused from `physics-u7` F2) | 2026-12-12 (reused) | 1970s road bicycles on pavement; a sanity check only |
| F15 | Bicycle repairers "Repair and service bicycles". Tasks include "Install and adjust brakes and brake pads". | *49-3091.00 Bicycle Repairers*, O*NET OnLine (U.S. Department of Labor), https://www.onetonline.org/link/summary/49-3091.00 | A | summary; "Tasks" (reused from `geometry-u5` F12) | 2026-12-04 (reused) | US occupation profile |

## 6. Modeling assumptions

| # | Assumption | What it simplifies | Why it's reasonable | Based on facts |
|---|---|---|---|---|
| A1 | g = 9.8 m/s² | latitude and altitude variation | the course standard | — |
| A2 | Contact patch area ≈ load on the tire ÷ gauge pressure | the casing's own stiffness; tire type and width (F12) | the textbook first estimate; the lesson **says** it's a simplification and quotes F12 | F4, F12 |
| A3 | A **model** rider-and-bike mass of 100 kg (980 N), split 40 / 60 front / rear when standing still | real riders and bikes | clean numbers; labelled a model | — |
| A4 | A **model** tire gauge reading of 1.80 bar set at the valley, as a number for a calculation | real tire choices | labelled "a number for the physics, not a recommended pressure" (MTB limit) | F4 |
| A5 | The air pressure at an altitude is NASA's average-day value (F3); the day's weather is ignored | real weather (a few kPa) | the published average model | F3 |
| A6 | Valley = 700 m (F2), start = 3,330 m (F1, F2) | the disputed drop (2,600 / 2,630 / 2,715 m) | the two altitudes both sources agree on; the lesson says "about 2,600 m below" in words | F1, F2 |
| A7 | The tire's volume and temperature stay the same on the lift ride, so its **absolute** pressure doesn't change | the tire stretching and the colder summit (NASA's model is about 17 °C colder at 3,330 m than at 700 m) | isolates the gauge-vs-absolute effect; the lesson flags the temperature effect as Unit 9's (gas laws) | F3, F4 |
| A8 | Near the valley, air density ρ ≈ 1.15 kg/m³ (from F3's p and T with the ideal gas law), used in P = P₀ + ρgh over a short height | air thinning with height | shows ρgh works over 100 m (1.12 kPa both ways) and overshoots over 2,630 m (29.5 vs 26.0 kPa): the limit of the constant-density model is the point | F3 |
| A9 | The parts-box bolts are treated as pure titanium (4.540) and pure iron (7.874); water 1.00 g/cm³ (F7 gives 0.998 at 21 °C) | real alloys and water temperature | the pure-element densities are far enough apart that the test still tells them apart; labelled | F6, F7 |
| A10 | Lever ratio 4 : 1 (pushrod force = 4 × finger force), with a **model** finger force of 100 N | real lever geometry (F8 gives only the 65 mm lever length) | a round classroom value; labelled a model | F8 |
| A11 | Pad friction coefficient μ = 0.4, two pads per caliper, the pads' effective radius 90 mm on a 200 mm rotor | real pad compounds and the pads' footprint | a labelled classroom value (no Tier A/B pad μ was sourced, §11) | F8, F9 |
| A12 | The fluid is incompressible and the system has no losses or flex | line swell, air, seal drag | the ideal Pascal model; the lesson names what it leaves out | — |
| A13 | A **model** damper: a 16 mm piston pushing oil through four 1.5 mm ports, with shaft speeds of 0.2 m/s (slow) and 2 m/s (a hard hit) | real dampers (no sizes are published, F10, F11) | labelled a model; only ratios matter for continuity | F10, F11 |
| A14 | The tire radius is 2.326 m ÷ 2π ≈ 0.370 m (29 × 2.3) | tire squash | the published circumference | F13 |

The proposed classroom numbers (checked in Node):
- **Atmosphere (F3):** 93.28 kPa at 700 m (10.50 °C), 67.31 kPa at 3,330 m (−6.57 °C), 80.98 kPa at 1,860 m (a mid-station example). The difference is 25.97 kPa = 3.77 psi.
- **The lift:** 1.80 bar gauge at the valley = 273.3 kPa absolute; at the top the gauge reads 206.0 kPa = 2.06 bar.
- **Contact patch (A2, A3):** 588 N on the rear at 180 kPa ≈ 32.7 cm²; at 2.06 bar ≈ 28.5 cm². (600 N gives 33.3 and 29.1 cm².)
- **ρgh (A8):** air ρ ≈ 1.146 kg/m³ at 700 m; 1.12 kPa per 100 m (the model also gives 1.12); over 2,630 m, 29.5 kPa (model 26.0).
- **Brake (A10–A12, F8):** master piston area 63.62 mm²; each caliper piston 254.47 mm²; 8 : 1 per side, 16 : 1 for all four. 100 N finger × 4 = 400 N → 6.288 MPa (62.9 bar) → 3,200 N clamp per side → pad friction 2 × 0.4 × 3,200 = 2,560 N → 230.4 N·m on a 90 mm radius → 622 N at a 0.370 m tire → 6.22 m/s² (0.635 g) for 100 kg, below F14's 0.70 g pitch-over figure. Travel: 16 mm of master travel moves each caliper piston 1 mm.
- **Buoyancy (A9):** a 45.40 g bolt that weighs 35.40 g in water has V = 10.0 cm³ → 4.54 g/cm³ (titanium); a 78.74 g bolt of the same volume weighs 68.74 g in water (iron/steel).
- **Damper (A13):** piston area 201.1 mm², ports 7.07 mm² in total, ratio 28.4; at 2 m/s the oil moves 56.9 m/s through the ports; at 0.2 m/s, 5.69 m/s.

## 7. Fictional elements

- **The team, its rider and its mechanic (the student)** are fictional. Label: "a fictional team; the race is real and named only as context."
- **The Pressure Sheet** and its bike are fictional; the brake's piston sizes are one maker's published sizes (F8), used as numbers. Following the CLAUDE.md brand rule, the lab doesn't present the brake as its own product. It says "sizes from one maker's published brake".
- **Model values:** the rider's mass, the tire pressure, the finger force, the lever ratio, pad friction and the damper's sizes. Label: "model value, not measured, and not a setting or recommendation."
- **The parts-box bolts** are a fictional puzzle (no counterfeit-part claim is made).

## 8. Careers

| Career | What they do | Math connection | Source |
|---|---|---|---|
| Bicycle repairer | "Repair and service bicycles"; "Install and adjust brakes and brake pads" | hydraulic brakes, bleeding and pressure | O*NET OnLine 49-3091.00 (F15) |
| Mechanical engineer | "Perform engineering duties in planning and designing tools, engines, machines, and other mechanically functioning equipment" | designing brakes and dampers | O*NET OnLine 17-2141.00, https://www.onetonline.org/link/summary/17-2141.00 (as recorded in the `physics-u7` brief, accessed 2026-12-12) |

## 9. Events and industry examples

- **The Megavalanche, Alpe d'Huez** (France): named as context for the altitudes and the glacier start (F1, F2). Not an affiliation; the team and rider are fictional.
- **NASA Glenn Research Center**, **NIST**, **USGS** and **OpenStax**: named as the sources of the atmosphere model, conversions, densities and definitions.
- **Brembo, SRAM/RockShox and FOX**: sources of published sizes and explanations only. Named as sources, never as the lab's brands.

## 10. Required disclaimers

- **Not bike setup:** "Tire pressures, lever forces and damper sizes here are numbers for physics. They aren't recommended settings for any bike." (MTB limit.)
- **Not riding advice:** "This lab works out what physics says about braking. It isn't advice on how to brake or ride. Never test how hard a bike can stop." (MTB limit.)
- **Not mechanical advice:** "Never open, bleed or adjust a real brake or damper from this lab; brake and suspension service belongs to a trained mechanic following the maker's instructions."
- **Race context:** "The Megavalanche is a real race, named only to set the scene; the team and rider are fictional, and the lab has no connection to the race."
- **Models labelled:** "The tire's contact patch here is a simplified estimate; real patches depend on the tire too. The air pressures are NASA's average-day model."

## 11. Open questions for the owner

1. **Concept:** approved in advance under the owner's instruction (see the frontmatter). The owner can still pick #2 (Squeeze to Stop) on return; its facts are all in §5.
2. **The race name:** naming the Megavalanche as context follows the course's rule (real events as context, never affiliation). If the owner would rather keep real events out of a physics lab, the lab can say "a real glacier-to-valley race in the French Alps" instead.
3. **Not verified:**
   - **The official race site** (megavalanche.com) didn't load (connection reset, twice). F1 is the host resort's page. **Not verified** at the organizer.
   - **The psi factor:** NIST's psi row was beyond the fetched text; 6.894 757 × 10³ Pa comes from the ksi row ÷ 1000, which is exact by definition. OpenStax's 14.7 psi = 1 atm (F4) agrees.
   - **Brake-fluid density and viscosity:** Shimano's mineral-oil data sheets refused the fetch (403); a search summary gave 8 mm²/s at 40 °C and 2.3 mm²/s at 100 °C. Brembo's data sheet PDF was saved but couldn't be read. A Brembo SDS summary said 0.80 kg/L. **Not verified.** The lesson's oil density, if used, must be a labelled model value.
   - **Pad friction coefficient:** no Tier A/B value found. A11 is a model.
   - **Michelin's MTB pressure tables:** seen only in a summary (about 1.8–2.4 bar). **Not verified**; not used (A4 is a model value).
   - **The TU Delft thesis body:** both PDF links returned 404; only the abstract (F12) is used.
   - **RockShox's Suspension Theory Guide** PDF couldn't be read; not used.
