---
slug: ski-physics-u8-fluids-pressure-and-hydraulics
sport: ski
stage: research
status: approved
approved_by: owner
approved_on: 2026-12-17
approval_note: 'Approved in chat (Gate A): "approve all 11 concepts, use Cinder Peak", in answer to the summary listing the recommended concept for each unit. The recommended concept is approved, set at Cinder Peak (the fictional mountain and terrain park of Soft Landings).'
---

# Research brief: Mathlete Ski, Physics Unit 8, Fluids, Pressure, and Hydraulics

> Rules: `curriculum/workflow.md` (gates) and `curriculum/source-guidelines.md` (sources, facts vs assumptions), plus `curriculum/ski-research/README.md` (areas, source examples and limits). Written 2026-12-16 for the Ski Physics course (`product-specs/skiPhysicsCourse.md` §3, Unit 8 ★: "Float", a freeride-thread unit). The owner was away, so nothing here has been discussed with them; open questions are in §11.

## 1. Scope

- **Course and unit:** Physics, Unit 8: Fluids, Pressure, and Hydraulics (`curriculum/course-map/physics.md`). Ski's unit question (`content/classes/sport-text.mjs`): "Why do wide skis float in deep snow, and how does a snowcat lift its blade?"
- **Topics and their skills to exercise:**

| Topic (id) | Skills |
|---|---|
| Density and Pressure (`phys1.pressure-and-density`) | `density` (from mass and volume), `pressure` (from force and area), `pressure-units` (Pa, kPa, bar, psi), `gauge-absolute` (gauge vs absolute pressure) |
| Pascal's Principle and Hydraulics (`phys1.fluids`; Ski title) | `pascal` (shared wording: "explain a hydraulic brake"; Ski has no rewording yet, see §11), `hydraulic-advantage` (force multiplication between pistons), `piston-travel` (the force–travel trade-off), `brake-chain` (Ski wording: "Follow the force from the control lever to the blade through a snowcat's hydraulic system") |
| Fluid Statics, Altitude, and Buoyancy (`phys1.fluid-statics`) | `pressure-depth` (P = P₀ + ρgh), `altitude` (air pressure falls with altitude, and what that does to a gauge reading), `buoyancy` (Archimedes' principle) |
| Fluid Flow and Damping (`phys1.fluid-flow`) | `continuity` (A₁v₁ = A₂v₂), `viscosity`, `damper-flow` (how a damper uses oil flow to resist motion), `bernoulli` (qualitative) |

- **Already covered in Ski by:** nothing yet (all four topics are gaps for Ski).
- **Context, not coverage:** MTB covers all four topics with **Glacier to Valley** (`learning-lab/glacier-to-valley/`, brief `curriculum/mtb-research/physics-u8-fluids-pressure-and-hydraulics.md`): a team mechanic follows the tire air, brake oil, outside air and fork oil down the Megavalanche.

## 2. Scenarios to avoid

| Concept | Where it's used | How this brief stays clear |
|---|---|---|
| Carving, sidecut, edge forces | Carve Lab (Ski tool) | Skis appear only as **areas** that spread a weight. No sidecut, no turn forces. |
| Chairlift profile, cable speed, capacity | Lift Line (Ski Alg 1 U3) | No lifts. The mountain's vertical is used for a **water column**, not a lift line. |
| Terrain-park landing impact | Soft Landings (Ski Phys U5) | No jumps or landings. |
| Planned Ski Lab tool **Snowmaking Planner** (Mountain Ops) | `js/lab-categories.js`, not built | Snowmaking appears only as a **pressure problem** (a water line up the mountain, a nozzle). No planning of snow volumes, coverage or energy. The owner may still want it kept distinct (§11). |
| Ski Physics Unit 9 plan ("compressed air in snowmaking", "a sealed bottle carried up the mountain" for the gas law) | `product-specs/skiPhysicsCourse.md`; `sport-text.mjs` gas-law skill | This brief uses snowmaking **water** pressure only, and leaves compressed air and the sealed bottle to Unit 9. |
| **Glacier to Valley** (MTB Phys U8): air pressure with altitude (NASA model), a hydraulic brake's force chain, a fork damper, a bolt-in-water buoyancy test | MTB lab | Not moved onto snow. Here (a) the central question is **flotation on snow**, which has no bike equivalent; (b) the hydraulic machine is a **snowcat blade**, lifting a weight, not clamping a rotor; (c) altitude enters as a **contrast** (the same 500 m of mountain changes air pressure by about 5 kPa but a water column by about 4,900 kPa); (d) buoyancy is used to show **why powder float is not buoyancy**; (e) the "damper" idea is applied to **air squeezed out of snow** (F1–F3). The NASA model and the kit's `fluids.js` are reused as tools. |

## 3. Candidate applications (at least five)

**Variety rule:** six candidates from five areas: snow and mountain science (#1), ski and equipment design (#1), mountain operations (#2, #6), racing and events (#3, #5), navigation and the outdoors (#4, #6). "Not yet used" items: grooming, snow depth and snowpack measurements (#1, #2) and snowmaking water use (#1, #2).

**Pass 1 (quick check, every candidate):**

| # | Application (what the student does) | Area | Skills it exercises | Grounding found in pass 1 | Repetition risk |
|---|---|---|---|---|---|
| 1 | **Float:** on a powder morning at a fictional freeride resort, the student is the mountain's snow-lab analyst and answers one question: *why does a skier on wide skis stay on top of snow that is mostly air, and what else on the mountain is working with fluids before the lifts open?* Snow density and the pressure under boots, narrow skis, powder skis and a snowcat; the snowcat's hydraulic blade; the snowmaking water line up the mountain (ρgh), the thinner air at the top, and why Archimedes can't explain float; air squeezed out of powder (trapped-air lift) compared with oil through a damper's ports, and continuity in a snow-gun nozzle. | 1 snow science; 2 equipment; 3 mountain ops | **all 15** | **Tier A:** Wu et al. 2006, *Med Sci Sports Exerc* (abstract); Wu et al. APS DFD 2005 (abstract); Judson & Doesken (fresh-snow density); USGS and FAO (water and ice); NY State Parks / FHWA groomer guidelines (groomer ground pressure); NASA, NIST, OpenStax. **Tier B:** PistenBully 600 data sheet; snow-gun makers' data (Bächler, TechnoAlpin); resorts' snowmaking pages (Cypress Mountain, Sipapu); UBC course page | new for Ski; altitude and hydraulics overlap Glacier to Valley as *tools* (§2) |
| 2 | **Night Shift:** the student shadows a fictional resort's overnight crews: a snowcat operator (ground pressure, blade hydraulics, cold hydraulic oil) and a snowmaker (water line up the mountain, hydrant gauges, nozzle flow). No skier. | 3 mountain ops; 8 careers | all 15, but density and float are thinner (machine snow only) | same Tier A/B sources as #1 except Wu; real snowmaker and groomer job listings (Tier B) | closest to the planned **Snowmaking Planner** tool |
| 3 | **Tuck:** a speed-event analyst compares drag in a wind tunnel, and how thinner air at a high venue changes it | 4 racing; 5 technique | Bernoulli (qualitative), altitude (air density); drag itself isn't a unit skill | **Tier A:** wind-tunnel tuck studies, e.g. *Sports Engineering* (2022), https://link.springer.com/article/10.1007/s12283-022-00385-2 (search result, not read) | new; near "no speed or technique advice" |
| 4 | **Airbag Pack:** the compressed-gas cylinder that fills an avalanche airbag; pressure, volume and units | 7 navigation and outdoors | pressure, units, gauge/absolute; the gas-law part belongs to Unit 9 | **Tier A:** effectiveness study in *Resuscitation* (2014), https://pubmed.ncbi.nlm.nih.gov/24909367/ (search result); volume and cylinder figures only in patents and a student report (not Tier A/B) | new; **Ski limit risk** (avalanche safety equipment reads as safety advice) |
| 5 | **Pond Skim:** the spring pond-skim event: pressure under skis on water, buoyancy, why speed keeps a skier up | 4 events | pressure, buoyancy; planing is beyond the unit | **Tier B press only** (AP story syndicated, e.g. https://www.ksl.com/article/50986464/…); no physics source found | new; physics of planing unsourced |
| 6 | **Summit Bottle:** a sealed bottle and a gauge carried from base to summit | 7 outdoors; 3 ops | altitude, gauge/absolute | **Tier A:** NASA atmosphere model | repeats Glacier to Valley's altitude lesson and Ski U9's gas-law hook |

**Scores** (1–5 each):

| # | Math is necessary | Real grounding | Low repetition | Engaging for students | Feasible as an interactive | Total /25 |
|---|---|---|---|---|---|---|
| 1 | 5 | 4 | 5 | 5 | 4 | **23** |
| 2 | 5 | 4 | 4 | 3 | 5 | **21** |
| 3 | 2 | 5 | 5 | 4 | 4 | 20 |
| 4 | 3 | 2 | 5 | 4 | 3 | 17 |
| 5 | 3 | 1 | 5 | 5 | 3 | 17 |
| 6 | 2 | 5 | 2 | 2 | 5 | 16 |

Notes on the scores: #1 loses a grounding point because the hydraulic cylinder sizes and the ski footprints are model values (no Tier A/B source was found for either), and a feasibility point because trapped-air lift is qualitative only (the paper's model is far beyond the course). #2 loses repetition (Snowmaking Planner) and engagement (no skiing).

**Pass 2 (deep sourcing):** #1 and #2. They share every source except Wu (F1–F3) and the fresh-snow figures (F4, F5), so #2's facts are all in §5 too.

Why each lower-scoring candidate was set aside:
- **#2 Night Shift:** strong and fully sourced, but it drops the freeride question the owner asked for, and sits close to the planned Snowmaking Planner tool. Its snowcat and water line survive as #1's Lessons 2 and 3.
- **#3 Tuck:** drag isn't one of the unit's skills (it's in no topic), so the math would be decoration for three of four topics; speed numbers also brush against the "no speed advice" limit.
- **#4 Airbag Pack:** the numbers are only in patents and a student report, and avalanche safety equipment is exactly what the Ski limits keep to context.
- **#5 Pond Skim:** no physics source at all; planing is beyond the unit.
- **#6 Summit Bottle:** repeats Glacier to Valley and Unit 9. Its contrast survives inside #1's Lesson 3.

## 4. Recommended application

**Float.** It's a powder morning at a fictional freeride resort. The student is the mountain's snow-lab analyst, and the head of mountain operations asks one question: *the new snow is more than 90% air, so why does a skier on wide skis stay near the top of it, and what else on this mountain is a fluids problem before the lifts open?* Each lesson fills in one page of the analyst's **Snow Lab notebook**:

1. **Density and Pressure: "Mostly air."** The student weighs a fictional core of new snow and finds its density (fresh snow is typically 50–100 kg/m³, F4; machine-made snow 400–450 kg/m³, F8; ice about 917 kg/m³, F6, F7), and the fraction that's air. Then the same 80 kg skier stands on the snow in boots, on narrow skis and on wide powder skis, and the overnight snowcat drives over it (F12, F13). The pressures come out in Pa, kPa, psi and kgf/cm² (the groomer guide's "ksc", F12, F15). The surprise: a 10.8-tonne snowcat (F13) presses on the snow less than a person standing in ski boots. Gauge vs absolute (F16) is introduced at the snowcat's hydraulic gauge.
2. **Pascal: "The blade."** Before dawn the snowcat lifts its front blade. A model hydraulic circuit (labelled) passes pressure from a small piston to two lift cylinders: the 16 : 1 area ratio per cylinder, the pressure needed to hold the blade, and the travel the force costs. Then the chain the Ski skill names: control lever → pump and valve → line pressure → cylinders → blade.
3. **Fluid statics, altitude and buoyancy: "The line."** The snowmaking water line runs from a pond at the base up 500 m to the top hydrant. P = P₀ + ρgh for water gives 49 bar (about 711 psi) of pressure lost to height alone; snow guns are listed as working at 20–60 bar (F8, F9); one real resort lists booster pumps rated at 720 psi (F10), and another uses mid-mountain boosters (F11). The same 500 m changes the *air* pressure by only about 5 kPa (NASA model, F14): water is about 800 times denser. The gauge at the top reads gauge pressure, and the student finds the absolute pressure with the local air pressure. Buoyancy: if Archimedes held up a skier in powder, a skier fully buried in 70 kg/m³ snow would get about 7% of their weight. Float must come from something else. (And ice in the pond floats with about 92% below the waterline, F6, F7.)
4. **Fluid flow and damping: "The squeeze."** Peer-reviewed research models a ski in snow as a planing surface on a porous medium: some of the lift comes from **air trapped in the snow** as it's squeezed out through the pores (F1–F3). The student compares this with oil forced through a damper's ports (faster squeeze, more resistance; viscosity and small passages), as the Ski hook for this topic already says dampers calm the snowcat's ride. Continuity in a snow gun: water from a 50 mm hose through three small nozzles speeds up more than a hundredfold; Bernoulli qualitatively (pressure falls as the water speeds up).

It's the strongest option because it answers the most freeride question in the unit (why powder skis float) honestly, with peer-reviewed sources (F1–F4), and it gives every topic a real machine on the same mountain on the same morning. It also has two strong teaching surprises: the snowcat that presses more lightly than a boot, and the float that isn't buoyancy.

## 5. Verified facts

| # | Claim (exact, with units) | Source (title, organization, URL) | Tier | Where in the source | Accessed | Scope / limits |
|---|---|---|---|---|---|---|
| F1 | "This study is conducted to develop a simplified mathematical model to describe the lift mechanics of downhill skiing and snowboarding, where the lift contributions due to both the transiently trapped air and the compressed solid phase (snow crystals) are determined." "The model uses Shimizu's empirical relation to predict the local variation in Darcy permeability due to the compression of the solid phase." The model covers "two typical snow types, fresh and wind-packed snow", "for the case where there are no edging or turning maneuvers." | Wu Q., Igci Y., Andreopoulos Y., Weinbaum S., "Lift mechanics of downhill skiing and snowboarding", *Medicine & Science in Sports & Exercise* 38(6):1132–1146 (2006), doi:10.1249/01.mss.0000222842.04510.83, PubMed abstract: https://pubmed.ncbi.nlm.nih.gov/16775556/ | A (peer-reviewed; **abstract only**, full text paywalled) | Abstract: PURPOSE, METHODS | 2026-12-16 | a theoretical model; straight running, no turns |
| F2 | "Our model predicts that for fine-grained, windpacked snow that when the velocity (U) of the snowboarder or skier is 20 m.s, approximately 50% of the total lift force is generated by the trapped air for snowboarding and 40% for skiing. For highly permeable fresh powder snow, the lift contribution from the pore air pressure drops substantially." | same source as F1 | A (abstract) | Abstract: RESULTS | 2026-12-16 | model predictions, not measurements; "20 m.s" is the abstract's typesetting of 20 m/s |
| F3 | The 2005 conference version, in the session "Flows in Porous Media": "For highly permeable fresh powder snow the lift contribution from the pore air pressure drops to < 20%." "This new theory is an extension of the series of studies on lift generation in highly compressible porous media." Authors' affiliations: Villanova University (Wu), Princeton University (Igci), The City College of New York (Weinbaum). | Wu Q., Igci Y., Andreopoulos Y., Weinbaum S., "Lift mechanics of downhill skiing and snowboarding", APS Division of Fluid Dynamics, 58th Annual Meeting (2005), https://meetings-archive.aps.org/dfd/2005/am/11 | A (conference abstract by the same team as F1) | Abstract; session path; author list | 2026-12-16 | a conference abstract; the journal paper (F1) says only "drops substantially" |
| F4 | "Observed densities of freshly fallen snow ranged from 10 kg m-3 to 257 kg m-3." "Average densities at each site based on four years of daily observations ranged from 72 to 103 kg m-3." "Seventy-two percent of all daily densities fell between 50 and 100 kg m-3." "Approximately 5% of all daily snows had densities below 40 kg m-3." | Judson A., Doesken N., *Density of freshly fallen snow in the central Rocky Mountains*, Climatology Report, Colorado Climate Center, Colorado State University (September 1999), https://mountainscholar.org/handle/10217/169849 | A (university climate-centre research report; journal version in §11) | Abstract | 2026-12-16 | six sites in Colorado and Wyoming |
| F5 | "Newly-fallen snow is generally in the 30-300 kg/m3 range." "To convert from density in terms of kg/m3 to %-water content, just divide by 10 and add a percent sign." Average new snow is "about 8-11%". "In very low-density snow (~5%) skis/boards have more of tendency to push through the snow instead of floating on top of it." | "Density of Newly-Fallen Snow" (Learning Goal 7b), *ATSC 113 Weather for Sailing, Flying & Snow Sports*, University of British Columbia (G. West, R. Howard), https://www.eoas.ubc.ca/courses/atsc113/snow/met_concepts/07-met_concepts/07b-newly-fallen-snow-density/ | B (university course page) | main text and Table 7b.1 discussion | 2026-12-16 | qualitative on float; the "push through" sentence isn't a measured result |
| F6 | "The density of water is roughly 1 gram per milliliter"; table: 0.99987 g/cm³ at 0 °C (32 °F), 1.00000 g/cm³ at 4.0 °C. "Upon freezing, the density of ice decreases by about 9 percent." | *Water Density*, USGS Water Science School, https://www.usgs.gov/special-topics/water-science-school/science/water-density | A (US agency) | overview; temperature table; "Ice is less dense than water" | 2026-12-16 | an educational page |
| F7 | Freshwater ice: "0.92 kg/l" "At 0°C"; pure water density "1 kg/l" at 15 °C. | "12. Some useful facts about water and ice", FAO document T0713E, https://www.fao.org/4/T0713E/T0713E0c.htm | A (UN agency) | the water and ice tables | 2026-12-16 | rounded values; with F6, supports ice ≈ 0.917 g/cm³ (A4) |
| F8 | Bächler SnoTek ET lance snow gun, technical data: "Working pressure 20 - 60 bar"; "Water flow rate 30 to 461 l/min"; "Air supply max. 150 Nl/min at 10 bar"; "Specific snow weight 400 - 450 kg/m³, adjustable"; "Nozzle assembly 3 water-nozzles, 1 V-Jet-Nozzle unite, 6 nucleator-nozzles". | *SnoTek*, Bächler Top Track AG, https://www.bachler.ch/en/Snowmaking/SnoTek | B (manufacturer; that product's figures) | "Technical data" | 2026-12-16 | one product, not a rule |
| F9 | TechnoAlpin SnowRamp: "Operating water pressure 20 ÷ 60 bar"; "Water flow min. 93 l/h"; water quality "Drinking water". | *SnowRamp* info sheet, TechnoAlpin, https://www.technoalpin.com/fileadmin/user_upload/Pdf/SnowRamp_Info.pdf | B (manufacturer) | "Water" section of the data table | 2026-12-16 | a small snowmaker; with F8, two makers list 20–60 bar |
| F10 | "4 Booster Pumps with capacity of 11,356 LPM @720psi"; "Our Max Snowmaking capacity is 17,034 LPM (Litres Per Minute) with total coverage of 27 Ha"; a "25 million litre (5.5 million gallons) reservoir". | *Snowmaking*, Cypress Mountain (resort's own page), https://www.cypressmountain.com/snowmaking | B (one resort's published figures) | "How Snowguns Work" and the upgrade history | 2026-12-16 | one resort; context only |
| F11 | "One 200HP pump and one 75HP pump in the base area shop move water through three snowmaking pipes up the mountain." "Two mid-mountain pumps near tower #6 of Lift #1 boost water pressure to the upper mountain." | *Snowmaking at Sipapu*, Sipapu Ski & Summer Resort, https://www.sipapu.ski/snowmaking-at-sipapu/ | B (one resort's page) | body text | 2026-12-16 | qualitative; no pressures given |
| F12 | Ground pressure is the pressure of the part of the track in constant contact with the snow, "most often expressed in pounds per square inch (psi) or kilogram-force per square centimeter (ksc)." "Typical ground pressures for moderate-light to heavy grooming tractors range from 0.8 psi (0.056 ksc) to 1.2 psi (0.084 ksc)." | *Guidelines for Snowmobile Trail Groomer Operator Training*, prepared for the International Association of Snowmobile Administrators with FHWA support, distributed by NYS Office of Parks, Recreation and Historic Preservation, https://www.parks.ny.gov/documents/recreation/snowmobiles/SnowmobileTrailGroomerOperatorTraining.pdf | A (public-agency training guide; it states it is not a standard) | Chapter 2, "Important Characteristics of Grooming Tractors: Ground Pressure" (p. 40) | 2026-12-16 | snowmobile-trail grooming tractors; alpine snowcats are of the same kind but this isn't their figure (§11). The definition sentence was read from extracted PDF text with gaps; the range sentence is complete |
| F13 | PistenBully 600 data sheet, "Weight": "Veh. with CombiPlus Track / Blade / Tiller": 10,780 kg (600) and 13,190 kg (600 W); "Perm. total weight": 13,500 kg (600) and 14,500 kg (600 W). Tracks listed as "6-belt CombiPlus Tracks 1,648 mm" and "Steel Track 1,648 mm"; width "over 6-belt CombiPlus Track 1,648 mm": 4,210 mm. The sheet lists a "Hydraulic oil preheater" option and gives **no ground pressure**. | *Datenblatt PistenBully 600 EN*, Kässbohrer Geländefahrzeug AG, https://www.pistenbully.com/_Resources/Persistent/a/8/9/7/a89723a64173f56b81bc6583094a1aa75e5ff8ab/Datenblatt_PistenBully_600_EN_AWB.pdf | B (manufacturer; that product's figures) | "Dimensions", "Weight", "Options" | 2026-12-16 | one machine; track contact length not given (A7). Text read with a local PDF text extractor |
| F14 | NASA's Earth Atmosphere Model (metric), troposphere: "T = 15.04 - .00649 * h" and "p = 101.29 * [(T + 273.1)/288.08]^5.256" (°C, kPa, h in m); "The troposphere runs from the surface of the Earth to 11,000 meters"; the model was built from measurements "averaged and curve fit". | *Earth Atmosphere Model, Metric Units*, NASA Glenn Research Center, https://www.grc.nasa.gov/www/k-12/airplane/atmosmet.html | A | troposphere equations | 2026-12-16 (re-opened; also F3 of the MTB brief) | an average day |
| F15 | Conversion factors to pascals: "pound-force per square inch (psi) (lbf/in²)": 6.894 757 E+03; "bar (bar)": 1.0 E+05; "kilogram-force per square centimeter (kgf/cm²)": 9.806 65 E+04; "atmosphere, standard (atm)": 1.013 25 E+05. | *NIST Guide to the SI*, SP 811, Appendix B.8, NIST, https://www.nist.gov/pml/special-publication-811/nist-guide-si-appendix-b-conversion-factors/nist-guide-si-appendix-b8 | A | the psi, bar, kgf/cm² and atm rows | 2026-12-16 | this time the psi row itself was read (the MTB brief derived it from ksi) |
| F16 | "Gauge pressure is the pressure relative to atmospheric pressure." "Absolute pressure is the sum of gauge pressure and atmospheric pressure." | *College Physics 2e*, §11.6, OpenStax (Rice University), https://openstax.org/books/college-physics-2e/pages/11-6-gauge-pressure-absolute-pressure-and-pressure-measurement | A (peer-reviewed open textbook) | "Gauge Pressure", "Absolute Pressure" | 2026-12-16 | definitions |

## 6. Modeling assumptions

| # | Assumption | What it simplifies | Why it's reasonable | Based on facts |
|---|---|---|---|---|
| A1 | g = 9.8 m/s² | variation with place | course standard | — |
| A2 | A **model** skier of 80 kg with gear (784 N), standing still, weight shared evenly | real skiers, motion, turning | round number; standing keeps P = F/A honest (F1's lift is for a moving ski) | — |
| A3 | **Model** footprints: two boot soles 0.32 m × 0.10 m; narrow skis 1.70 m × 0.070 m average width; powder skis 1.85 m × 0.115 m; each ski treated as a rectangle | sidecut, tip and tail rise, boot shape | labelled "model sizes, not any product"; no Tier A/B source for an average footprint was sought (no-equipment-advice limit) | — |
| A4 | Ice density 917 kg/m³ (0.917 g/cm³) | temperature, impurities | between USGS's "about 9 percent" less than water and FAO's 0.92 kg/l | F6, F7 |
| A5 | Model new snow 70 kg/m³ and machine-made snow 420 kg/m³; air fraction = 1 − ρ_snow/ρ_ice (the air's own mass ignored) | real snow layering and water content | inside F4's common 50–100 kg/m³ band and F8's 400–450 kg/m³ | F4, F8, A4 |
| A6 | Standing pressure = weight ÷ footprint area, spread evenly | pressure peaks under the binding, sinking, the snow's own strength | the first estimate; the lesson says real float also depends on speed and the snow (F1–F3, F5) | F1, F5 |
| A7 | A **model** track contact length of 4.5 m for the snowcat in F13 (two 1.648 m tracks), with its 10,780 kg working weight | real track loading and sinkage | gives 7.12 kPa = 1.03 psi = 0.073 kgf/cm², inside F12's published 0.8–1.2 psi range: the lesson checks the model against F12 | F12, F13 |
| A8 | A **model** blade circuit: a 20 mm input piston, two 80 mm lift cylinders, a 1,500 kg blade assembly; incompressible oil, no losses or leaks | a real pump, valves and linkage geometry | no cylinder sizes are published (F13; §11); labelled a model; only ratios matter for Pascal | — |
| A9 | A fictional resort: pump house at 1,800 m, top hydrant at 2,300 m (500 m of vertical); still water in the line for the statics question (no flow losses) | pipe friction, flow | the honest ideal case; the lesson says real lines also lose pressure to friction, which is why resorts use boosters (F11) | F8–F11, F14 |
| A10 | Water 1,000 kg/m³ (F6 gives 0.99987 at 0 °C) | temperature | 0.01% difference | F6 |
| A11 | Buoyancy in powder treated as Archimedes in a "fluid" of snow density, for a skier of volume 0.080 m³ fully buried, **only as a thought experiment** to show the force is far too small | snow is not a fluid | the point is that the estimate fails; the lesson says so plainly | F4, A5 |
| A12 | Trapped-air lift is taught **qualitatively** only: faster squeeze and less permeable snow mean more pore pressure; fresh powder gives a smaller share | Wu's model (Darcy flow, permeability) | the abstracts give only these directions and percentages; no number from the model is computed in the lab | F1–F3 |
| A13 | A **model** snow-gun feed: 100 l/min (inside F8's 30–461 l/min) through a 50 mm hose to three 2.5 mm water nozzles | real nozzle design | gives continuity speeds; the nozzle count echoes F8's "3 water-nozzles" | F8 |

**Proposed classroom numbers** (checked in Node with the kit's `fluids.js`, script in the research scratch folder; the author recomputes them):

| Quantity | Value |
|---|---|
| Pressure, 784 N on two boots (0.0640 m²) | 12.25 kPa = 1.78 psi |
| on narrow skis (0.2380 m²) | 3.29 kPa = 0.478 psi |
| on powder skis (0.4255 m²) | 1.84 kPa = 0.267 psi |
| snowcat, 105,644 N on 14.83 m² (A7) | 7.12 kPa = 1.03 psi = 0.0726 kgf/cm², inside F12's 5.52–8.27 kPa |
| air fraction: new snow 70 kg/m³ / machine snow 420 kg/m³ | 92.4% / 54.2% |
| mass of a 1 m × 1 m × 0.30 m sample | 21 kg (new) / 126 kg (machine) |
| blade circuit: areas 314.16 and 5,026.55 mm², 16 : 1 per cylinder | pressure to hold 14,700 N on two cylinders: 1.462 MPa (14.6 bar); input force on the 20 mm piston 459 N; 100 mm of input travel lifts each cylinder 3.125 mm |
| water column, 500 m | ρgh = 4,900 kPa = 49 bar = 710.7 psi (compare F10's 720 psi boosters) |
| pump gauge needed for 20 bar at the top (F8, F9's minimum), no losses | 69 bar ≈ 1,001 psi, more than one 720 psi booster: hence mid-mountain boosters (F11) |
| air (NASA, F14) at 1,800 m / 2,300 m | 81.58 kPa (3.36 °C) / 76.67 kPa (0.11 °C); difference 4.91 kPa over the same 500 m |
| top hydrant: 20 bar gauge | 2,076.67 kPa absolute at 2,300 m |
| Archimedes thought experiment (A11) | 0.080 m³ × 70 kg/m³ × 9.8 = 54.9 N, 7.0% of 784 N |
| ice in the pond | 91.7% below the waterline |
| snow-gun continuity (A13) | hose 0.849 m/s; nozzles 113.2 m/s (Bernoulli's ideal at 60 bar, for comparison only: 109.5 m/s) |

## 7. Fictional elements

- **The resort and its people:** a fictional freeride resort (the author names it; avoid "Cinder Peak", used by Soft Landings, and "Cinder Ridge", used by Quad Sheet), its head of mountain operations (neutral name, they/them) and its snow lab. Label: "This resort and its crew are made up for this lesson. The numbers are model values based on published research and makers' data, not measurements of a real mountain."
- **The Snow Lab notebook**, the snow core, the snowcat's blade circuit and the water line's altitudes are fictional.
- **Model values:** the skier's mass, the ski and boot footprints, the snowcat's track contact length, the blade circuit and the nozzle sizes. Label: "model value, not a product's specification and not a setting or recommendation."
- The snowcat may be described as "a large groomer (the weight is one maker's published figure)", never as the resort's branded machine, per the CLAUDE.md brand rule.

## 8. Careers

| Career | What they do | Math connection | Source |
|---|---|---|---|
| Snowmaker | "Set up and move snow guns, hoses, and other snowmaking equipment as conditions change"; "Work safely around pressurized water systems"; overnight shifts, "typically 6:00 PM to 6:00 AM" | water pressure, flow and the line up the mountain | *Snowmaker*, Red Lodge Mountain (job listing on CoolWorks), https://www.coolworks.com/red-lodge-mountain/job-details/2067-snowmaker, accessed 2026-12-16, Tier B (official listing; no posting date shown) |
| Groomer / mechanic | "Operate snow cat equipment for grooming trails/runs to produce quality snow surface for guests"; "Perform mechanical work on vehicle fleet (snow cats, graders, loaders, plow trucks, 4WD vehicles, ATV's, and snowmobiles)"; "Work at night in cold, wintry conditions." | ground pressure, hydraulics | *Groomer/Mechanic*, Red Lodge Mountain (CoolWorks), https://coolworks.com/red-lodge-mountain/job-details/2054-groomer-mechanic, accessed 2026-12-16, Tier B (no posting date shown) |

Researchers who study snow-sport mechanics (F1–F3: mechanical engineering) are named in the lesson as the people behind the float research, not as a career row.

## 9. Events and industry examples

- **Wu, Igci, Andreopoulos and Weinbaum's research** (Villanova, Princeton, City College of New York) on lift in skiing (F1–F3): named as the science behind float.
- **Cypress Mountain** and **Sipapu**: real resorts' published snowmaking figures (F10, F11), context only.
- **PistenBully, Bächler and TechnoAlpin**: sources of one product's published figures (F8, F9, F13), never the lab's brands.
- **USGS, FAO, NASA, NIST, OpenStax, Colorado State University, the University of British Columbia and NY State Parks / FHWA**: sources of data and definitions.
- No event is needed; the lab is a working morning on the mountain.

## 10. Required disclaimers

- **Not terrain or snow-safety advice (Ski limit):** "This lab is about the physics of snow, not about whether any slope or snowpack is safe. Deep snow and avalanche terrain need qualified avalanche education; never use a calculation here to judge real snow."
- **Not equipment advice (Ski limit):** "Ski and boot sizes here are model numbers for the physics. They aren't a recommendation for choosing skis or setting up equipment."
- **Not speed or technique advice:** "The research's 20 m/s is the speed a computer model was run at, not a speed to ski."
- **Machines:** "Snowcats and snowmaking systems are run by trained crews. Never go near a working groomer, winch cable, snow gun or pressurized hydrant."
- **Models labelled:** "Float research is a computer model (Wu et al.); the percentages are its predictions. The snowcat's circuit and the water line are simplified models."
- **Real places and makers:** "Real resorts and makers are named only as the source of published figures; this lab has no connection to them."

## 11. Open questions for the owner

1. **Pick the concept (Gate A):** Float (recommended, 23/25) or Night Shift (21/25). All of Night Shift's facts are in §5.
2. **Snowmaking Planner:** Float uses snowmaking only for pressure and continuity. Keep the planned Ski Lab tool separate?
3. **Unit 9 boundary:** this brief leaves compressed air and the sealed bottle to Unit 9 (`sport-text.mjs` gas-law skill). OK?
   - **Ski wording for `pascal`:** its shared text still says "explain a hydraulic brake". A Ski rewording such as "Use Pascal’s principle to explain a snowcat’s hydraulic blade" would belong in `content/classes/sport-text.mjs` (a site change, not made here).
4. **Not verified:**
   - **Wu et al. 2006 full text** (paywalled); only the abstract (F1, F2) and the 2005 conference abstract (F3) were read. Later papers by the group found only as database records, **not read**: "A modified lift mechanics theory for downhill skiing and snowboarding" and "Lift mechanics of snowboarding: a revised model" (sponet.de records 3042208, 3042754). Shimizu's permeability relation wasn't opened.
   - **Judson & Doesken, journal version:** *Bulletin of the American Meteorological Society* 81(7):1577–1587 (2000), seen only in search results; F4 cites the CSU report.
   - **NRCS snow-survey pages** (Montana FAQ, Utah snow survey) returned **403**; NRCS's "a common density for freshly fallen snow is 10%" was seen only in a search summary. **Not verified.**
   - **A published snowcat ground pressure:** none on the PistenBully 600 sheet or Prinoth's Bison brochure. A third-party site's 0.063 kg/cm² for a PistenBully 600 and a listing's 59 g/cm² / 48 g/cm² for a Prinoth Trooper were seen only in search summaries. **Not verified;** A7 is a model checked against F12.
   - **Snowcat hydraulic cylinder sizes and working pressure:** no Tier A/B source found; A8 is a model.
   - **Snowmaking trade press** (SAM magazine: a 300 psi target, Class 300 flanges about 740 psi), Bermad's Beaver Creek case study (about 400 psi, 1,200–1,500 ft) and the Pats Peak water plan (NH DES, a 100 psi cut-off) all returned **403**. **Not verified.**
   - **HKD Halo's 120–900 psi** range: the spec-sheet PDF opened, but the number didn't extract. **Not verified.**
   - **The PistenBully blade width figures** (5,250 mm and 4,410 mm on the sheet) couldn't be matched to their labels in the extracted text; not used.
   - **Careers:** no O*NET profile for snowcat operators or snowmakers was checked; both career rows are resort listings without posting dates.
   - **Pass-1 leads for set-aside candidates** (the 2022 tuck study, the 2014 airbag study, pond-skim press) were seen only in search results.
5. **Photos:** a powder-skiing or freeride cover in the owner's taste (freeride, not mellow) and a night-grooming photo would suit this lab; licences to be checked by `mathlete-visual-researcher`.
