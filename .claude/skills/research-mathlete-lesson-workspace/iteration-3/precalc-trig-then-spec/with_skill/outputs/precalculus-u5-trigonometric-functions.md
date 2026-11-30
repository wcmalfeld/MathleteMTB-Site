---
slug: precalculus-u5-trigonometric-functions
sport: mtb
stage: research
status: proposed
approved_by:
approved_on:
approval_note:
---

# Research brief: Mathlete MTB, Precalculus Unit 5, Trigonometric Functions

> Rules: `curriculum/workflow.md` (gates) and `curriculum/source-guidelines.md` (sources, facts vs assumptions), plus `curriculum/mtb-research/README.md` (areas, source examples and limits). Sport: Mathlete MTB (the owner's request didn't name a sport, so the default applies).

Working title for the recommended concept: **Crank Clearance** (a working name only; the authoring stage can rename it).

## 1. Scope

- **Course and unit:** Precalculus, Unit 5: Trigonometric Functions (`curriculum/course-map/precalculus.md`)
- **Topics and their skills to exercise:**

| Topic (id) | Skills |
|---|---|
| Graphing Sine and Cosine (`precalc.graphing-sine-and-cosine`) | `graph-sin-cos` Graph sine and cosine; `key-points` Use key points to sketch a period; `write-from-graph` Write an equation from a graph |
| Periodic Functions (`precalc.periodic-functions`) | `identify-periodic` Identify periodic functions; `model-periodic` Model periodic data; `other-trig-graphs` Graph tangent and the reciprocal functions |
| Amplitude and Period (`precalc.amplitude-and-period`) | `amplitude` Find and interpret amplitude; `period` Find and interpret period; `frequency` Relate period and frequency |
| Phase Shifts (`precalc.phase-shifts`) | `phase-shift` Find phase shift; `midline` Find the midline; `combine-shifts` Graph with combined shifts |
| Inverse Trigonometric Functions (`precalc.inverse-trigonometric-functions`) | `evaluate-inverse` Evaluate inverse trig functions; `restricted-domains` Explain the restricted domains; `solve-trig-equations` Solve trigonometric equations |

- **Already covered in this sport by:** nothing yet. The course map shows MTB 0 of 41 Precalculus topics with a live activity. Mathlete Ski doesn't offer Precalculus (`content/sports.mjs`: `courses: ['alg1']`), so there's no other-sport context either.
- **Existing topic hooks (from `content/classes/curriculum.mjs`, via the course map):** "A pedal's height above the ground as you ride is a sine curve"; "Cadence sets the period of the pedal's height; crank length sets its amplitude"; "Left and right pedals are the same curve shifted by half a turn"; "Bumps in a rhythm section repeat at a regular spacing". The recommended concept builds on the first three hooks, so the lab and the topic pages tell one story.

### How each skill is required by the recommended concept

| Skill | Where the task needs it |
|---|---|
| `graph-sin-cos`, `key-points` | Sketch one crank revolution of pedal height from its five key points (bottom, forward, top, back, bottom). |
| `write-from-graph` | Read a (fictional) logged pedal-height trace and write its equation. |
| `identify-periodic` | Decide which ride traces repeat (steady pedaling) and which don't (coasting, a surge). |
| `model-periodic` | Fit a sinusoid to a fictional sampled table of pedal heights. |
| `other-trig-graphs` | The crank arm's slope as it turns is tan θ; it has vertical asymptotes when the arm points straight up or down. (A math extension, labelled as such; see §11.) |
| `amplitude` | Amplitude = crank length; compare 165 mm and 170 mm cranks. |
| `period`, `frequency` | Cadence (rpm) is frequency; period = 60 ÷ cadence seconds. |
| `phase-shift`, `midline`, `combine-shifts` | Midline = bottom-bracket height; the left pedal is the right pedal shifted half a period; changing bike, crank and cadence combines vertical, amplitude, period and horizontal changes. |
| `evaluate-inverse`, `restricted-domains`, `solve-trig-equations` | "For which crank angles is the pedal lower than this rock?" is cos φ > k, solved with arccos on its restricted range and then extended to every revolution. |

## 2. Scenarios to avoid

From `curriculum/mtb-research/used-concepts.md` and `curriculum/lesson-library/index.md`:

- **Jump trajectories** (heavily used, and in most Precalculus hooks). Not used here.
- **Pump tracks and rollers / rhythm sections** (heavily used: Pump Track Profile Lab, Pump Track Architect). Candidate 6 sits here and was set aside for that reason.
- **Race timing and splits** (heavily used). Cadence figures from race studies are used only as a real range for a parameter, not as timing analysis.
- **Gearing and drivetrain** (used once: Gear Ratio Lab, Ride Systems Lab). Those labs follow ratios from crank to wheel. This brief uses the crank only as a rotating point and its clearance above the ground, which is a new angle; no gear ratios appear.
- **Suspension, sag and damping** (used once). Sag is mentioned only as a reason the model's height is a simplification; no sag numbers or settings.
- **Wheel circumference** appears in Ride Systems Lab (Wahoo circumference chart in `sources.md`), which lowers candidate 2's novelty. The Unit 8 "cycloid" hook also already claims a point on a rolling tire.

## 3. Candidate applications (at least five)

Areas from `curriculum/mtb-research/README.md`. Candidates span six areas: bike design and fit (1), components and mechanics (2, 5), navigation and the outdoors (3), riding technique and coaching data (4), trail building (6). Candidates 1, 2 and 3 come from the "Not yet used" list ("bike fit and frame geometry", "wheels, rotation and tire contact", "lighting for night riding").

**Pass 1 (quick check, every candidate):**

| # | Application (what the student does) | Area | Skills it exercises | Grounding found in pass 1 (tier, or "none found") | Repetition risk (what it's close to) |
|---|---|---|---|---|---|
| 1 | **Crank Clearance:** model a pedal's height as the crank turns (midline = bottom-bracket height, amplitude = crank length, period from cadence), shift it for the other pedal, and use inverse cosine to find the crank angles at which a pedal would be lower than a rock: the geometry behind a pedal strike. | Bike design and fit (frame geometry, crank length); components | All 15, `other-trig-graphs` as an extension | Tier B: manufacturer crank lengths and geometry charts (SRAM, Santa Cruz, Giant), trade press on pedal strikes (road.cc). Tier A: peer-reviewed XCO cadence studies. | Drivetrain used once, but as ratios, not clearance. "Bike fit and frame geometry" not yet used. |
| 2 | **Valve-stem height and the speed sensor:** model the valve's height as the wheel rolls (amplitude and midline = wheel radius, period = circumference ÷ speed), and phase between front and rear valves; a speed sensor counts one pulse per revolution. | Components and mechanics (wheels) | Graphing, amplitude, period/frequency, phase; inverse trig only weakly | Tier B: Garmin manual on wheel size and circumference. ISO/ETRTO tire-size standard exists but is paywalled. | Wheel circumference already in Ride Systems Lab; Unit 8's cycloid hook uses the same rolling point. |
| 3 | **Daylight and night-riding windows:** model day length through the year at a trail town as a sinusoid and solve for the dates when daylight after school drops below a ride's length (when lights become necessary). | Navigation and the outdoors | Model periodic data, amplitude, period, phase, midline, solve trig equations | Tier A: NOAA Solar Calculator and glossary; agency trail hours "sunrise to sunset" (Boise, Boulder County). | Not used in MTB, but a standard textbook example. |
| 4 | **Pedal force through the stroke:** fit a periodic model to a pedal-torque curve measured by a power meter. | Riding technique and coaching data | Model periodic data, amplitude, period, phase | Tier A: peer-reviewed pedal-force studies (peak load near 90–110° crank angle). No source models torque as a sinusoid. | Low; close to training-advice territory. |
| 5 | **Braking-bump vibration:** bump spacing and speed give a forcing frequency; relate period and frequency of the bike's vibration. | Components (suspension) | Period/frequency mainly | Tier A: vibration studies in MTB (Journal of Science and Cycling). No source found for bump spacing. | Suspension used once; bumps are close to rollers. |
| 6 | **Rhythm-section profile:** model a run of evenly spaced rollers as a sinusoid. | Trail building | Graphing, amplitude, period, phase, midline | Search for rhythm-section spacing guidance: none found. A Tier A roller detail (City of Pleasanton drawings) is already in `sources.md`. | Heavily used (pump tracks and rollers). |

**Scores** (1–5 each):

| # | Math is necessary | Real grounding | Low repetition | Engaging for students | Feasible as an interactive | Total /25 |
|---|---|---|---|---|---|---|
| 1 | 5 | 4 | 4 | 5 | 5 | **23** |
| 2 | 4 | 3 | 3 | 3 | 5 | 18 |
| 3 | 4 | 5 | 5 | 2 | 4 | **20** |
| 4 | 3 | 4 | 4 | 3 | 3 | 17 |
| 5 | 3 | 3 | 3 | 4 | 4 | 17 |
| 6 | 4 | 3 | 1 | 3 | 5 | 16 |

Score notes: candidate 1's grounding is 4, not 5, because its geometry numbers are manufacturers' figures (Tier B, two independent sources); its cadence range is Tier A. Candidate 3's engagement is 2 because day length is the stock textbook sinusoid with a thin MTB link.

**Pass 2 (deep sourcing):** candidates 1 and 3. Their facts are in §5.

Why each lower-scoring candidate was set aside:
- **2 (wheel valve):** the owner's suggested direction, and a fine exercise, but wheel circumference is already in Ride Systems Lab, inverse trig has no natural real question, and the rolling-wheel point is the Unit 8 cycloid hook. Candidate 1 delivers the "rotation" the owner asked for with a real problem attached. See §11 for keeping a wheel moment.
- **4 (pedal force):** real torque curves aren't sinusoids, so the fit would be loose, and the topic drifts toward pedaling-technique advice.
- **5 (braking bumps):** exercises mainly period/frequency; no source for bump spacing.
- **6 (rhythm section):** heavily used scenario; no source for periodic spacing.

## 4. Recommended application

**Crank Clearance.** Students work as junior analysts for a fictional bike-design studio checking a new trail bike's geometry. The central question: *as the cranks turn, how low does each pedal get, how often, and for which part of every revolution would it be lower than a rock in the trail?* A pedal spindle goes around the bottom bracket in a circle, so its height above the ground is a sinusoid whose midline is the bottom-bracket height (a number published on every geometry chart), whose amplitude is the crank length (sold in 5 mm steps), and whose period is set by cadence. The left pedal is the same curve half a period later. A pedal strike, which riders talk about constantly and which the trade press links directly to crank length and bottom-bracket height, becomes a trigonometric inequality: the pedal is below a rock of height R when 340 − 170 cos φ < R, solved with arccos on its restricted range and repeated every revolution. Comparing a 170 mm and a 165 mm crank shows, with numbers, why a 5 mm change matters. It's the strongest option because every skill in all five topics is needed for one real question, it answers the owner's "wheels or rotation", it extends the existing topic hooks, and it maps cleanly onto the kit's sliders and graphs (`plot.js`).

## 5. Verified facts

All accessed 2026-11-29.

### Recommended (candidate 1)

| # | Claim (exact, with units) | Source (title, organization, URL) | Tier | Where in the source | Accessed | Scope / limits |
|---|---|---|---|---|---|---|
| F1 | SRAM's Eagle S100 crankset is "Available in 175mm, 170mm, 165mm, 160mm, 155mm lengths." | SRAM, Eagle S100 crankset (FC-S100-B1) product page, https://www.sram.com/en/sram/models/fc-s100-b1 | B | Product description and specifications table | 2026-11-29 | One product's options; shows that crank lengths come in 5 mm steps. |
| F2 | "Three crank lengths dominate mountain and gravel bike builds, 170-, 172.5-, and 175mm." Being on cranks "5- or 10mm shorter than the legacy industry standard" can make the difference to a pedal strike, and "Shortening the crank, of course, provides a little more clearance." | Lance Branquinho, "What is the best crank length for off-road cycling?", road.cc, 5 Aug 2024, https://road.cc/offroad/content/feature/what-is-the-best-crank-length-for-off-road-cycling-15377 | B | Body text | 2026-11-29 | Trade press, describing common practice; not a standard. |
| F3 | "Pedal strikes can create nasty crashes, especially when descending at speed"; some brands "opt for shorter cranks to compensate for a bike's low bottom bracket", since with a low bottom bracket the lowest crank point is "even closer to the ground". | Same source as F2 | B | Body text | 2026-11-29 | Qualitative only; no clearance numbers. |
| F4 | Crank length is measured "from the center of the crank bolt to the center of the pedal threads"; Race Face's shortest offering "currently sits at 160mm", and the guide suggests trying a shorter crank for "regular pedal strikes". | Race Face, Crank selection guide, https://www.raceface.com/pages/crank-selection-guide | B | Guide text | 2026-11-29 | A manufacturer's guide; the measurement definition supports modeling crank length as a circle's radius. Its fit suggestions are not to be repeated as advice. |
| F5 | Santa Cruz Hightower (MY25) geometry: "BB Height (Hi/Lo) 344/341" mm in every size; "BB Drop Front (Hi/Lo) 29/32" mm; 29 in wheels. | Santa Cruz Bicycles, Hightower 4 (MY25) product support and geometry, https://www.santacruzbicycles.com/pages/product-support/hightower-4-my25 | B | Geometry table | 2026-11-29 | One product's figures, static (unsagged); not a rule. |
| F6 | Santa Cruz Hightower (first generation): "BB Height 337mm" and "BB Drop 33mm" in all five sizes. | Santa Cruz Bicycles, Hightower 1 product support, https://santacruzbicycles.com/en-US/product-support/hightower-1 | B | Geometry table | 2026-11-29 | Same manufacturer as F5 (not independent of it); shows BB height changes between generations. |
| F7 | Yeti SB120 (2023) geometry: "Estimated BB height" 335 mm in every size, XS–XXL. | Tom Marvin, "Yeti launches 120mm-travel, trail-shredding SB120", BikeRadar, 15 Nov 2022, https://www.bikeradar.com/news/yeti-sb120-2023 | B | Geometry table | 2026-11-29 | Trade press reproducing one product's figures; independent of F5. |
| F8 | Giant Trance X 29 1 lists "Bottom Bracket Drop" of 40 mm (low) / 30 mm (high) in every size, and a Shimano crankset in "S:165mm, M:170mm, L:170mm, XL:170mm". | Giant Bicycles, Trance X 29 1, https://www.giant-bicycles.com/int/trance-x-29-1 | B | Geometry table row J; specifications | 2026-11-29 | One product. Shows that a real bike ships 165 mm or 170 mm cranks by size. Giant's page gives BB drop, not BB height. |
| F9 | On a two-piece crank, "Splines are keyed, and left arm will only install 180 degrees opposite of right arm." | Park Tool, "Crank Removal and Installation: Two-Piece Compression Slotted", https://www.parktool.com/en-int/blog/repair-help/crank-removal-and-installation-two-piece-compression-slotted | B | Installation steps | 2026-11-29 | One crank design; supports "left pedal = right pedal shifted half a turn". |
| F10 | 8 male XCO riders over 2 competitive seasons, 13 international races: mean cadence 68 (8) rpm, mean speed 19.7 (2.1) km·h⁻¹. | Granier C, Abbiss CR, Aubry A, et al. "Power Output and Pacing During International Cross-Country Mountain Bike Cycling." International Journal of Sports Physiology and Performance 13(9):1243–1249, 2018. Europe PMC record, https://europepmc.org/article/MED/29688109 | A | Abstract | 2026-11-29 | Elite men in XCO racing; a whole-race mean, so it averages over climbs, descents and variation. Read via the Europe PMC API because PubMed refused the automated fetch. |
| F11 | In a simulated XCO race (n = 22 analysed), mean cadence in riders' best efforts was 111, 100, 91 and 84 rpm for 10, 30, 60 and 300 s; the authors report race cadence of "84–111 rpm" rising with workload. | Schneeweiss P, Schellhorn P, Haigis D, et al. "Cycling Performance in Short-term Efforts: Laboratory and Field-Based Data in XCO Athletes." Sports Medicine International Open 4(1):E19–E26, 2020. https://pmc.ncbi.nlm.nih.gov/articles/PMC7101247 | A | Table 2; Discussion | 2026-11-29 | Short maximal efforts by trained XCO athletes, not whole-ride averages. |

### Runner-up (candidate 3), sourced so it can be finished if chosen

| # | Claim (exact, with units) | Source (title, organization, URL) | Tier | Where in the source | Accessed | Scope / limits |
|---|---|---|---|---|---|---|
| F12 | The NOAA/GML Solar Calculator finds "Sunrise, Sunset, Solar Noon and Solar Position for Any Place on Earth" and can produce a year of sunrise, sunset and solar-noon tables; it "is no longer actively supported or maintained" and is "provided for research and entertainment purposes only". | NOAA Global Monitoring Laboratory, Solar Calculator, https://gml.noaa.gov/grad/solcalc/ | A | Page header and notice | 2026-11-29 | A calculator, not a dataset; day length would be sunset − sunrise. Unmaintained. |
| F13 | Solar declination "varies from -23.44° at the (northern hemisphere) winter solstice" to +23.44° at the summer solstice; the calculator's sunrise and sunset are corrected for approximate refraction, with error growing toward the poles. | NOAA GML, Solar Calculator Glossary, https://gml.noaa.gov/grad/solcalc/glossary.html | A | "Apparent sunrise/sunset"; "Solar declination" | 2026-11-29 | Definitions only. |
| F14 | The J.A. and Kathryn Albertson Family Foundation Bike Park (Boise) is "Open Sunrise to Sunset, weather permitting." | City of Boise Parks and Recreation, https://www.cityofboise.org/departments/parks-and-recreation/parks/ja-and-kathryn-albertson-family-foundation-bike-park/ | A | Hours | 2026-11-29 | One park's rule. |
| F15 | Boulder County parks, trails and open space are "open from sunrise to sunset", and parking at trailheads outside those hours "may result in a fine". | Boulder County Parks & Open Space, Park and trail hours, https://bouldercounty.gov/open-space/parks-and-trails/park-trail-hours/ | A | Page text | 2026-11-29 | One county's rule; commuter trails excepted. |

## 6. Modeling assumptions

| # | Assumption | What it simplifies | Why it's reasonable | Based on facts |
|---|---|---|---|---|
| A1 | The pedal spindle moves on a circle of radius = crank length around the bottom-bracket centre. | Ignores the pedal body's thickness below the spindle and any frame flex. | Crank length is defined centre-to-centre (F4), so the spindle path is exactly a circle. | F4 |
| A2 | The bottom-bracket centre stays at a fixed height above flat ground. | Ignores sag, suspension movement and uneven ground; geometry charts give static, unsagged heights. | Lets students see the pure sinusoid; the lab states that real ride height is lower and changes. | F5, F7 |
| A3 | The cranks turn at a constant cadence. | Real cadence varies through a stroke and through a ride, and riders coast. | Steady cadence is what makes the trace periodic; non-steady traces become the "is it periodic?" examples. | F10, F11 |
| A4 | The left pedal's height is the right pedal's shifted by half a period. | None beyond A1–A3. | Cranks are fixed 180° apart (F9). | F9 |
| A5 | A "rock" is a single fixed height R below the bottom bracket's path, directly under it. | Real obstacles have shape and position along the trail; a strike also depends on lean and pedal body. | Turns a strike into one inequality; the lab labels it a model, not a clearance prediction. | F2, F3 |
| A6 | The crank-arm slope tan θ (θ from horizontal) as a function of crank angle, for `other-trig-graphs`. | A purely geometric quantity; nobody in MTB uses it. | It's honest geometry of the same rotating arm; labelled as a math extension, not a real measurement. | F4 |

**Proposed classroom numbers** (nice values inside the real ranges; all labelled fictional or simplified):

- Bottom-bracket height **B = 340 mm** (real examples 335–344 mm: F5, F6, F7).
- Crank length **L = 170 mm**, compared with **165 mm** (F1, F2, F8).
- Cadence **60, 75 and 90 rpm** (periods 1, 0.8 and 2/3 s; frequencies 1, 1.25 and 1.5 rev/s). Real elite XCO means: 68 rpm per race (F10); 84–111 rpm in short efforts (F11).
- Model, with φ the crank angle from straight down and t = 0 at the bottom: **h(t) = 340 − 170 cos(2π · (c/60) · t)** mm. Midline 340, amplitude 170, lowest spindle height 170 mm, highest 510 mm. Left pedal: h_L(t) = 340 + 170 cos(2π · (c/60) · t).
- Strike window for a rock of height R: 340 − L cos φ < R ⇔ cos φ > (340 − R)/L ⇔ |φ| < arccos((340 − R)/L). Computed (`node`, 2026-11-29):

| Crank L | Rock R | (340 − R)/L | Window ±φ | Share of a revolution | Time per rev at 75 rpm |
|---|---|---|---|---|---|
| 170 mm | 200 mm | 0.8235 | ±34.56° | 0.1920 | 0.154 s |
| 170 mm | 180 mm | 0.9412 | ±19.75° | 0.1097 | 0.088 s |
| 165 mm | 200 mm | 0.8485 | ±31.95° | 0.1775 | 0.142 s |
| 165 mm | 180 mm | 0.9697 | ±14.14° | 0.0786 | 0.063 s |

(These are for the authoring stage to recompute; the lab must compute them, never type them in.)

## 7. Fictional elements

- **The bike-design studio** the student works for, and its **trail bike** (a fictional model name, not resembling any real brand or model). Label: "Fictional company and bike. Geometry numbers are simplified, within the range of real trail bikes."
- **The rider** and their **logged pedal traces** (sampled heights generated from the model plus rounding). Label: "Fictional rider and simulated data."
- **The trail's rock garden** and rock heights. Label: "Fictional trail."
- Real bikes in §5 (Santa Cruz, Yeti, Giant) appear only as "real geometry charts publish BB heights like 335–344 mm" context, never as the fictional bike.

## 8. Careers

| Career | What they do | Math connection | Source |
|---|---|---|---|
| Mechanical engineer | "Design, develop, build, and test mechanical and thermal sensors and devices"; typically a bachelor's degree; median pay $104,110 per year (May 2025). | Bike frame and component design: geometry, clearances, rotating parts. | U.S. Bureau of Labor Statistics, Occupational Outlook Handbook, Mechanical Engineers, https://www.bls.gov/ooh/architecture-and-engineering/mechanical-engineers.htm (Tier A, accessed 2026-11-29) |

## 9. Events and industry examples

Context only, never affiliation:
- **UCI cross-country Olympic (XCO) racing:** the race format in which the cadence studies were measured (F10, F11).
- **Published geometry charts:** manufacturers publish bottom-bracket height or drop and crank length for every bike (F5–F8), which is exactly the data the lesson's model takes as input.
- **Trade-press discussion of shorter cranks and pedal strikes** (F2, F3).

## 10. Required disclaimers

The lesson must show, where students see the numbers:

> **This is a model, not a bike setup guide.** The bike, rider, trail and data in this lab are fictional. The model treats the pedal as a point on a perfect circle, the bike as standing still at a fixed height on flat ground, and cadence as perfectly steady. Real bikes sit lower when ridden (sag and suspension), pedals have thickness, and riders don't pedal at one constant speed. Nothing here is a recommendation for crank length, bike setup or how to ride terrain; for real choices, follow the manufacturer's guidance and a qualified bike fitter or mechanic.

> **Real numbers, simplified.** The bottom-bracket heights, crank lengths and cadences are chosen to sit inside real published ranges (sources listed). Real bikes and brands are named only as context.

Plus the MTB limit from `mtb-research/README.md`: no riding, bike setup or training advice; where numbers look like settings, the lesson says they aren't recommendations.

## 11. Open questions for the owner

1. **Wheels.** You asked for "wheels or rotation". The recommendation is rotation (the crank). Would you like one short mission using the wheel as well (for example, valve-stem height vs distance, period = circumference), or keep the rolling wheel for Unit 8's cycloid lesson? The Garmin wheel-size page (https://www8.garmin.com/manuals/webhelp/edge830/EN-US/GUID-DB0BC20A-DADF-41EB-A61C-14BEC158B43C.html, Tier B) was checked in pass 1 only and is not in the fact table.
2. **Tangent and reciprocals.** `other-trig-graphs` is covered by the crank-arm slope tan θ (A6), which is honest geometry but not something riders measure. Accept it as a labelled extension, or prefer a separate pure-math mission?
3. **Sag.** Keep the model at static BB height (simplest), or add a slider for "ride height lower than static" with fictional values clearly labelled not a setting?
4. **Pedal-strike technique** (for example "ratcheting", partial pedal strokes through rock gardens) would make a natural hook, but it's riding technique. **Not verified:** no Tier A/B source was searched or recorded for it, and it should stay out unless sourced and framed without advice.
5. **Career listings, not verified:** a Cannondale "Design Engineer II" (mountain-bike engineering) listing appeared in search, but the Greenhouse link opened a different jobs board without it; SRAM design-engineer listings appeared in search but were not opened. Only the BLS profile is in §8.
6. **BLS Bicycle Repairers profile, not verified:** https://www.bls.gov/ooh/installation-maintenance-and-repair/bicycle-repairers.htm returned HTTP 403 to the automated fetch.
7. **SRAM support page, not verified:** the Eagle 70 Transmission crank-lengths article (https://support.sram.com/hc/en-us/articles/34720199076379) returned HTTP 403; F1 uses SRAM's product page instead.
8. **PubMed** refused the automated fetch for F10 (cookie wall); the claim was confirmed from the Europe PMC record of the same paper.
9. **Runner-up data, not verified:** for candidate 3, no day-length table was generated; the U.S. Naval Observatory duration-of-daylight page (https://aa.usno.navy.mil/data/Dur_OneYear) didn't open (connection reset). If you choose the daylight concept, a real table for a named trail town still has to be pulled from NOAA (F12).
10. **Pass-1 sources not deep-checked** (candidates 4–6): pedal-force studies (e.g. https://ojs.ub.uni-konstanz.de/cpa/article/view/2427/2280), MTB vibration studies (https://doi.org/10.28985/1906.jsc.04). Not used in any table.
