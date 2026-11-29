---
slug: precalculus-u5-trigonometric-functions
stage: research
status: rejected
approved_by:
approved_on:
approval_note: "Owner passed: pedal clearance felt too fiddly."
---

# Research brief: Precalculus Unit 5, Trigonometric Functions

> Rules: `curriculum/workflow.md` (gates) and `curriculum/mtb-research/source-guidelines.md` (sources, facts vs assumptions). Fill every section. Write "none found" rather than guessing.

## 1. Scope

- **Course and unit:** Precalculus (`precalc`), Unit 5: Trigonometric Functions (from `curriculum/course-map/precalculus.md`)
- **Topics and their skills to exercise:**

| Topic (id) | Skills |
|---|---|
| Graphing Sine and Cosine (`precalc.graphing-sine-and-cosine`) | `graph-sin-cos` graph sine and cosine; `key-points` use key points to sketch a period; `write-from-graph` write an equation from a graph |
| Periodic Functions (`precalc.periodic-functions`) | `identify-periodic` identify periodic functions; `model-periodic` model periodic data; `other-trig-graphs` graph tangent and the reciprocal functions |
| Amplitude and Period (`precalc.amplitude-and-period`) | `amplitude` find and interpret amplitude; `period` find and interpret period; `frequency` relate period and frequency |
| Phase Shifts (`precalc.phase-shifts`) | `phase-shift` find phase shift; `midline` find the midline; `combine-shifts` graph with combined shifts |
| Inverse Trigonometric Functions (`precalc.inverse-trigonometric-functions`) | `evaluate-inverse` evaluate inverse trig functions; `restricted-domains` explain the restricted domains; `solve-trig-equations` solve trigonometric equations |

- **Already covered by:** nothing yet. The course map shows 0 of 41 Precalculus topics with a live activity; this is the first Precalculus brief.

## 2. Scenarios to avoid

From `used-concepts.md` and `lesson-library/index.md`, the concepts closest to this unit:

- **Gearing and drivetrain** (Gear Ratio Lab, physics; Ride Systems Lab, Algebra 2). Both use cadence and wheel rpm as *rates* (wheel rpm = cadence × ratio; f(c) = 2c). This brief uses the crank as a *rotating radius* whose pedal height is a sinusoid. Gear ratios, development and speed are left out entirely so the lesson doesn't re-teach either lab.
- **Suspension, sag and damping** (Suspension & Systems Lab). Damped oscillation is the obvious "periodic" MTB idea and is already used; it is set aside here (candidate not listed). Sag appears only as a named simplification (A4), not as content.
- **Jump trajectories** (heavily used, including most Precalculus hooks). Not used.
- **Pump tracks and rollers / trail profiles** (heavily used). The course map's Periodic Functions hook ("bumps in a rhythm section") sits close to this; it was researched as candidate 5 and set aside.
- **"Wheels, rotation and tire contact"** is listed as *not yet used*, which is where this brief lands, as the owner asked.

## 3. Candidate applications (at least five)

| # | Application | Skills it exercises | Real-world grounding found (tier) | Repetition risk | Fit (1–5) |
|---|---|---|---|---|---|
| 1 | **Pedal Clearance:** the student is a product analyst on a fictional bike brand's geometry team. A pedal's height above the ground as the crank turns is a sinusoid: midline = bottom-bracket (BB) height, amplitude = crank length, period = 60/cadence seconds. Left and right pedals are the same curve shifted half a turn. Inverse cosine answers "for which crank angles (and how long each turn) is the pedal axle below a rock of height h?" | All 15. Strongest: amplitude, period, frequency, midline, phase-shift, write-from-graph, evaluate-inverse, restricted-domains, solve-trig-equations. `other-trig-graphs` is the weakest fit (slope of the crank arm = tan θ, see open question 3) | Yes. Crank lengths and how they're measured (B: SRAM; B: road.cc ×2), BB height definition and real values (B: BikeRadar; B: Santa Cruz; B: Trek via Bike Insights), pedal-strike / clearance relationship (B: road.cc quoting SRAM and Mason; B: BikeRadar), measured race cadence (A: peer-reviewed) | Low. Different angle from the two gearing labs (geometry, not ratios) | **5** |
| 2 | **Valve-stem tracker:** follow the tire valve on a rolling 29" wheel; its height is a sinusoid, front and rear wheels are phase-shifted, a wheel speed sensor's magnet passes once per revolution | graph-sin-cos, amplitude, period, frequency, phase-shift, model-periodic. Inverse trig has little purpose (nobody needs the valve's height) | Partial. 622 mm bead-seat diameter (B: Bike Insights listing). The Wahoo circumference chart already in `sources.md` returned HTTP 403 today, so it is **not verified** this session | Medium. Wheel circumference is already used by Ride Systems Lab and Gear Ratio Lab | 3 |
| 3 | **Truing stand:** a mechanic reads lateral runout on a dial indicator as the wheel spins; model a wobble as a sinusoid around the rim, find its amplitude and where (phase) it peaks | amplitude, phase-shift, midline, write-from-graph. Weak on period/frequency (always one revolution) and on inverse trig | Partial. Park Tool documents what the dials measure and their 0.01 mm graduations (B), but gives **no numeric tolerance**, and a real wobble is local, not a clean sinusoid, so the core model would be mostly assumption | Low | 3 |
| 4 | **Night-ride daylight planner:** model day length through the year as a sinusoid and use inverse trig to find the dates a club's after-work ride has enough daylight, or needs lights | Very strong on model-periodic, write-from-graph, phase-shift, midline, period, solve-trig-equations | Yes. NOAA Solar Calculator gives sunrise, sunset and daylight duration (A), with its own accuracy caveats | Low ("lighting for night riding" is unused) | 4 (strong math, but not wheels or rotation) |
| 5 | **Braking bumps / rhythm section:** model repeating bumps as a periodic profile and relate spacing to speed | identify-periodic, model-periodic, period, frequency | **None found** at Tier A/B. Only forum posts and blogs discuss how braking bumps form or how they're spaced; one forum poster notes there are no MTB papers. Gravel-road washboarding research exists but wasn't checked and wouldn't transfer cleanly | High (pump tracks, rollers and trail profiles are heavily used) | 1 |

Why each candidate that isn't recommended was set aside:

- **2 Valve-stem tracker:** it's the same sinusoid as candidate 1 with no real decision to make, so inverse trig would be decoration. It also leans on wheel circumference, which two labs already use, and its main source couldn't be re-verified today. A short valve-stem warm-up could still open candidate 1's lesson (open question 2).
- **3 Truing stand:** authentic and fun, but the central model (a pure sinusoidal wobble) would be almost entirely assumption, and with no published tolerance there's no real-world threshold to solve against.
- **4 Daylight planner:** the best runner-up. It's Tier A sourced, and it uses periodic modeling and inverse trig naturally. But it isn't about wheels or rotation, and its MTB link (night riding) is thinner than candidate 1's. It would suit Unit 5 well as a second lab, or a later "periodic data" extension.
- **5 Braking bumps:** no credible source for the core relationship, and it repeats the heavily used trail-profile idea.

## 4. Recommended application

**Pedal Clearance (working title).** The student joins a fictional bike brand's geometry team, which is deciding on a crank length and a BB-height setting for a new trail bike. Every pedal traces a circle around the bottom bracket, so its height above flat ground is `y = H − L cos θ`, where H is BB height, L is crank length and θ is the crank angle measured from straight down. In time, at cadence c rpm, θ = 2π(c/60)t. The central question is: **how close does the pedal come to the ground, and for how much of each turn is it low enough to hit a rock of a given height?** It's the strongest option because every parameter of `y = a cos(b(x − h)) + k` is a real, sourced bike number with a physical meaning: the midline is BB height, the amplitude is crank length, the period comes from cadence, and the phase shift is the other pedal. The industry really does argue about it: lower BBs plus unchanged crank lengths mean less pedal clearance (F3, F6). Topic coverage:

- **Graphing sine and cosine:** graph the pedal's height for one turn, using key points at the bottom, front, top and back of the stroke.
- **Amplitude and period:** amplitude = crank length; period = 60/c s; frequency = c/60 turns per second.
- **Phase shifts:** the right and left pedals are the same curve shifted by π. Combined shifts come from starting the clock at another crank position, and from a higher or lower BB setting, which moves the midline.
- **Periodic functions:** decide which recorded traces are periodic, model a (fictional) recorded pedal-height trace, and graph tan θ as the crank arm's slope.
- **Inverse trigonometric functions:** solve `H − L cos θ = h` with arccos, explain why arccos returns one angle in [0, π] and find the second by symmetry, then turn the angle window into a fraction of each turn and a time per turn.

## 5. Verified facts

All accessed 2026-11-28.

| # | Claim (exact, with units) | Source (title, organization, URL) | Tier | Where in the source | Accessed | Scope / limits |
|---|---|---|---|---|---|---|
| F1 | The SRAM Eagle S100 crankset (FC-S100-B1) is offered in crank arm lengths of 155, 160, 165, 170 and 175 mm. | "Eagle S100 Crankset," SRAM, https://www.sram.com/en/sram/models/fc-s100-b1 | B | Specifications, crank arm length | 2026-11-28 | One product's options, not an industry standard |
| F2 | Crank length "is measured from the centre of the bottom bracket to the centre of the pedal axis." | Matt Page, "Why are mountain bike cranks so long?", off.road.cc, 2022-03-01, https://road.cc/offroad/content/feature/why-are-mountain-bike-cranks-so-long-9335 | B | Measurement paragraph | 2026-11-28 | A definition from trade press |
| F3 | In the same article, SRAM's Alex Rafferty says pedal clearance is "one of the most significant factors" in recent MTB crank-length changes, and that "lower BB bikes combined with gnarlier terrain require more clearance to avoid pedal strikes." Mason's Matt Nightingale says BB height "has been getting lower and lower over the last 10 or so years" while crank lengths stayed largely the same, which reduces ground clearance. | Same as F2 | B | Quoted interviews | 2026-11-28 | Industry opinion quoted in trade press, with no measurements |
| F4 | "Three crank lengths dominate mountain and gravel bike builds, 170-, 172.5-, and 175mm." Shorter cranks give more terrain clearance, and brands have started making much shorter cranks (Hope 155 mm cited). | Lance Branquinho, "What is the best crank length for off-road cycling?", off.road.cc, 2024-08-05, https://road.cc/offroad/content/feature/what-is-the-best-crank-length-for-off-road-cycling-15377 | B | Body text | 2026-11-28 | Trade press; "dominate" is the author's description, not survey data |
| F5 | "Bottom bracket height is the distance to the ground from the centre of the BB axle." On full-suspension bikes, about 13 in (≈330 mm) or lower is low and 14 in (≈356 mm) or higher is high; "anything near or below 13in on full suspension bikes definitely reduces pedal clearance on rocky or rutted terrain." | Guy Kesteven, "Q&A - BB height," BikeRadar, 2007-10-24, https://www.bikeradar.com/features/qa-bb-height | B | Whole Q&A | 2026-11-28 | Dated (2007), and given in inches (the mm figures are conversions). Use for the definition and the general relationship, not for current typical values |
| F6 | The Santa Cruz Hightower (MY25) lists BB height (Hi/Lo) as 344/341 mm for every size, S to XXL; its build kits list 29" wheels; its model specs list a recommended sag of 30%. "All units are in millimeters or degrees." | "Hightower 4 MY25 product support," Santa Cruz Bicycles, https://www.santacruzbicycles.com/pages/product-support/hightower-4-my25 | B | Geometry table; Build Kits table; Model Specs | 2026-11-28 | One manufacturer's figures for one bike. The page doesn't say whether geometry is measured unsagged |
| F7 | The 2025 (Gen 7) Trek Fuel EX lists BB height as 338 mm (S) and 337 mm (M to XXL), with a 622 mm bead-seat diameter (29") wheel, attributed to trekbikes.com. | "2025/Gen 7 Trek Bikes Fuel EX," Bike Insights, https://bikeinsights.com/bikes/60261661f6ff9a00171a197f-trek-bikes-fuel?version=2025-gen-7 | B (aggregator republishing manufacturer data) | Geometry table | 2026-11-28 | Secondary copy of Trek's data (trekbikes.com didn't load). Used only together with F6, never alone |
| F8 | In a simulated XCO race (field), 23 competitive athletes (17.9 ± 3.7 years) had mean cadences of 111 ± 12 rpm (10 s efforts), 100 ± 8 (30 s), 91 ± 6 (60 s) and 84 ± 5 (300 s): a race range of 84–111 rpm. | Schneeweiss P. et al., "Cycling Performance in Short-term Efforts: Laboratory and Field-Based Data in XCO Athletes," *Sports Medicine International Open* 2020; 4(1): E19–E26, doi:10.1055/a-1101-5750, https://pmc.ncbi.nlm.nih.gov/articles/PMC7101247 | A | Results, Table 2; Discussion | 2026-11-28 | One study of one group of riders during short maximal efforts; not typical trail cadence |
| F9 | The UCI Mountain Bike World Series includes Cross-Country Olympic (XCO), Cross-Country Short Track (XCC), Downhill (DHI) and Enduro (EDR). | WHOOP UCI Mountain Bike World Series, https://www.ucimtbworldseries.com/ | A | Events menu | 2026-11-28 | Event context only |
| F10 | "Mechanical engineers design, develop, build, and test mechanical and thermal sensors and devices," including designing or redesigning "mechanical and thermal devices or subsystems." | "Mechanical Engineers," Occupational Outlook Handbook, U.S. Bureau of Labor Statistics, https://www.bls.gov/ooh/architecture-and-engineering/mechanical-engineers.htm | A | What They Do; Duties | 2026-11-28 | A general occupation, not bike-specific |
| F11 | O*NET occupation 49-3091.00, "Bicycle Repairers," is described as "Repair and service bicycles"; its tasks include "Align wheels" and "Install and adjust speed and gear mechanisms." A related work activity is "Measure clients to ensure proper product fit." | "Bicycle Repairers," O*NET OnLine (U.S. Department of Labor), https://www.onetonline.org/link/summary/49-3091.00 | A | Summary; Tasks | 2026-11-28 | U.S. occupation definition |

Facts researched for candidates that weren't chosen (kept so a reviewer can check the scoring):

| # | Claim | Source | Tier | Where | Accessed | Scope |
|---|---|---|---|---|---|---|
| F12 | Park Tool's TS-2Di dial indicators "check and quantify the run out or movement of the rim," for lateral and radial runout; each dial line is 0.01 mm. The article gives no numeric tolerance and says each shop should set its own standard. | "TS-2Di Dial Indicator Use in Wheel Truing," Park Tool, https://www.parktool.com/en-int/blog/repair-help/ts-2di-dial-indicator-use-in-wheel-truing | B | Section 2 | 2026-11-28 | Candidate 3 only |
| F13 | NOAA's Solar Calculator computes sunrise, sunset and daylight duration using equations from Meeus's *Astronomical Algorithms*. It notes the results are approximate and the tool is no longer actively maintained. | NOAA Global Monitoring Laboratory, https://gml.noaa.gov/grad/solcalc/ and https://gml.noaa.gov/grad/solcalc/calcdetails.html | A | Notice; Calculation Details | 2026-11-28 | Candidate 4 only |

**Not verified this session:** the Wahoo tire-circumference chart (already in `sources.md`) returned HTTP 403. Shimano's Deore XT FC-M8100 page and SRAM's Eagle 90 support article also returned HTTP 403, so they aren't used. No Tier A/B source was found for braking-bump formation or spacing (candidate 5).

## 6. Modeling assumptions

| # | Assumption | What it simplifies | Why it's reasonable | Based on facts |
|---|---|---|---|---|
| A1 | The pedal axle moves on a perfect circle of radius L (crank length) centred on the BB axle, and its height above flat ground is y = H − L cos θ, with θ measured from the crank pointing straight down. | It treats the bike as upright and the ground as flat and level, and it ignores frame flex. The relationship is geometry that follows from F2 and F5's definitions, not a published industry formula, so the lesson calls it a model. | Both lengths are defined from the BB centre (F2, F5), so the pedal axle really does stay L from the BB centre | F2, F5 |
| A2 | Clearance is measured to the **pedal axle centre**, not the underside of the pedal body or the shoe. | Real clearance is smaller by the pedal's half-thickness and more. The lesson says the real gap is always less than the model's | Keeps the model to the two published lengths | F2 |
| A3 | Constant cadence through a turn: θ(t) = 2π(c/60)t. | Real cadence varies within and between turns (F8 shows 84–111 rpm across efforts) | A constant c is the only way to get a clean period. Students can also compare two cadences | F8 |
| A4 | BB height is the published (static) figure; sag and suspension movement are ignored. | A ridden bike sits lower: F6 lists 30% recommended sag, and the page doesn't say whether geometry is measured sagged | The lesson states that a real ridden bike sits lower than the model. Sag stays a named limit, not content (it's covered in Suspension & Systems Lab) | F5, F6 |
| A5 | Rocks are modelled as a level height h directly under the pedal's path. | Real terrain is irregular, and the bike pitches and leans | Gives a clean threshold equation H − L cos θ = h for arccos | F3, F5 |
| A6 | The left pedal is the right pedal shifted by exactly half a turn (π rad). | Assumes ideal 180° cranks | That's how a two-arm crankset is built; the lesson states it as a model assumption rather than a cited spec | — (geometry; no source cited) |
| A7 | (Weakest-fit skill) The crank arm's slope as a line through the BB is tan θ′ (θ′ measured from horizontal), with vertical asymptotes when the arm points straight up or down. | Uses the arm's slope as a context for the tangent graph; nobody on a design team uses this number | It's honest geometry, labelled as an extension, and it doesn't pretend to be industry practice | — (geometry) |

**The proposed classroom numbers** (nice values that keep real proportions):

- **BB height H = 340 mm** (between Trek 337–338 mm and Santa Cruz 341/344 mm, F6, F7; inside BikeRadar's 13–14 in range, F5). A "low setting" variant H = 335 mm and a "high" one H = 345 mm, for combined shifts.
- **Crank length L = 170 mm** (a dominant length, F4, and offered by SRAM, F1). Comparison lengths: 165 and 175 mm (F1, F4), and 155 mm as the "short crank" option (F1, F4).
- **Cadence c = 90 rpm** gives a period of 2/3 s ≈ 0.667 s and a frequency of 1.5 turns per second. It sits inside the measured 84–111 rpm race range (F8); 84 rpm (period 0.714 s) and 111 rpm (period 0.541 s) are the range ends.
- **Model:** y = 340 − 170 cos θ, with a lowest point of 170 mm and a highest of 510 mm. The left pedal is y = 340 + 170 cos θ.
- **Rock h = 200 mm:** cos θ = 140/170 ≈ 0.8235 → θ ≈ ±34.56°. So the axle is below 200 mm for about 69.1° of each turn (19.2%), or about 0.128 s per turn at 90 rpm. The rock heights 180 mm (±19.75°) and 250 mm (±58.03°) give practice variants. All values were computed in Python on 2026-11-28 and must be re-verified in the spec's answer key.

## 7. Fictional elements

- **The bike brand and its geometry team** (for example, a fictional brand name and a fictional bike model). Label: "Fictional company and bike. Real bikes' numbers are cited separately as context."
- **The rock heights, the trail and the "design decision"** being made. Label: "Fictional scenario."
- **Any recorded pedal-height trace** students fit in `model-periodic` / `write-from-graph` (generated from the model with small noise). Label: "Fictional, simulated data, not measured from a real rider."
- No real rider's data or likeness. Real brands (SRAM, Santa Cruz, Trek) appear only as cited sources of published figures, never as the fictional brand.

## 8. Careers

| Career | What they do | Math connection | Source |
|---|---|---|---|
| Mechanical engineer (for example, on a product or geometry team) | Design, develop, build and test mechanical devices and subsystems | Geometry and periodic models of moving parts; trade-offs between dimensions | F10 (BLS). Bike-industry job titles weren't verified, so the lesson must not name specific titles such as "geometry engineer" as real jobs without a source |
| Bicycle repairer / mechanic | Repair and service bicycles; align wheels; install and adjust drivetrain parts; fit products to clients | Measurements in mm, rotation, and reading specs such as crank length and BB height | F11 (O*NET) |

## 9. Events and industry examples

- **UCI Mountain Bike World Series** (XCO, XCC, DHI, Enduro): context for where cadence and pedal clearance matter in racing (F9). It's named as context only, never as affiliation.
- **Industry discussion of shorter cranks and lower BBs:** quoted comments from SRAM and Mason in off.road.cc (F3), and the trend toward 155 mm cranks (F1, F4).
- **Published geometry charts:** Santa Cruz Hightower (F6) and Trek Fuel EX (F7), as examples of where real BB-height numbers come from.

## 10. Required disclaimers

The lesson must show these where students see them:

1. "This is a model. A real pedal's clearance is smaller than y = H − L cos θ: the pedal body, your shoe, suspension sag, uneven ground and the bike leaning all reduce it."
2. "The bike brand, the trail, the rocks and any recorded data in this lab are fictional. Real bikes' numbers come from their makers' published geometry charts and are cited as context, not endorsement."
3. "Nothing here is advice on choosing cranks, setting up your bike or how to ride. Follow your bike and component manufacturers' guidance, and ask a qualified mechanic."
4. (Where cadence appears) "Cadences come from one study of competitive XCO riders' short efforts. They aren't targets for your riding."

## 11. Open questions for the owner

1. **Approve the concept?** Pedal Clearance (candidate 1) is recommended; the runner-up is the Night-Ride Daylight Planner (candidate 4). Please approve one by name, or choose another candidate.
2. **Valve-stem warm-up:** do you want a short valve-stem / rolling-wheel opener (candidate 2) before the crank model, to literally include "wheels"? It would need the Wahoo source re-verified, or a different one.
3. **`other-trig-graphs` (tangent and reciprocal functions):** the crank-arm-slope context (A7) is the weakest link. Is a clearly labelled geometric extension acceptable, or should that skill be covered by a separate non-MTB mini-activity?
4. **Units:** millimetres throughout (as the manufacturers publish), or also inches for U.S. students?
5. **Angles:** degrees for the inverse-trig context (crank angle windows) and radians for the time-based model, or radians throughout?
