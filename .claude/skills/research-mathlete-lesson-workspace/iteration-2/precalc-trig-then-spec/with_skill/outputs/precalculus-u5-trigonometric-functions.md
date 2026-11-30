---
slug: precalculus-u5-trigonometric-functions
stage: research
status: proposed
approved_by:
approved_on:
approval_note:
---

# Research brief: Precalculus Unit 5, Trigonometric Functions

> Rules: `curriculum/workflow.md` (gates) and `curriculum/mtb-research/source-guidelines.md` (sources, facts vs assumptions). Fill every section. Write "none found" rather than guessing.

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

- **Already covered by:** nothing yet. The course map lists 0 of 41 Precalculus topics with a live activity, and no brief exists at `curriculum/mtb-research/precalculus-u5-trigonometric-functions.md`.

## 2. Scenarios to avoid

Close to this unit in `used-concepts.md` and `lesson-library/index.md`:

- **Pump tracks and rollers (heavily used).** The course map's Periodic Functions hook ("bumps in a rhythm section repeat at a regular spacing") would pull the lesson onto pump-track and roller ground already used by Pump Track Profile Lab and Pump Track Architect. This brief doesn't use repeating trail bumps as the central scenario.
- **Gearing and drivetrain (used once: Gear Ratio Lab, Ride Systems Lab).** Cadence appears in the recommended concept only as the input that sets the period. The lesson isn't about gear ratios, and it doesn't reuse Ride Systems Lab's cadence → wheel speed chain.
- **Suspension, sag and damping (used once: Suspension & Systems Lab, Race-Day Workshop).** Sag lowers the bottom bracket while riding, but the lesson doesn't model suspension. It names sag only as a simplification (A3).
- **Jump trajectories (heavily used).** Not used.

The recommended concept comes from two "Not yet used" areas: **bike fit and frame geometry** (crank length, bottom-bracket height) and **wheels, rotation and tire contact**.

## 3. Candidate applications (at least five)

**Variety:** six candidates from six areas: bike design and fit (1), components and mechanics (2, 3), navigation and the outdoors (4), riding technique and coaching data (5), parks and operations (6). Candidates 1, 2 and 4 come from the "Not yet used" list (bike fit and frame geometry; wheels, rotation and tire contact; lighting for night riding).

**Pass 1 (quick check, every candidate):**

| # | Application (what the student does) | Area | Skills it exercises | Grounding found in pass 1 (tier, or "none found") | Repetition risk (what it's close to) |
|---|---|---|---|---|---|
| 1 | **Pedal clearance.** Model the height of a pedal above the ground as the crank turns: midline = bottom-bracket height, amplitude = crank length, period = 60 / cadence. Shift for the other pedal. Use inverse cosine to find the window of each revolution when the pedal is low enough to strike a rock. | Bike design and fit | All 15: graph, key points, write from graph, amplitude, period, frequency, midline, phase shift, combined shifts, inverse trig, trig equations; crank-arm slope as tan for `other-trig-graphs` | Tier B: manufacturer geometry charts (Santa Cruz, Transition) give BB height and crank length; off-road.cc on crank length and pedal strikes. Tier A: peer-reviewed XCO cadence data (Schneeweiss et al. 2020). | Low. Cadence touches gearing (used once), but the angle is geometry and clearance, not gear ratios. |
| 2 | **Valve-stem height.** Model the valve stem's height as a 29er wheel rolls: midline and amplitude = wheel radius from the tire's circumference; period = circumference / speed. Use inverse trig to find when the valve is at a given height. | Components and mechanics | Graph, amplitude, period (from speed), frequency (rev/s), midline, phase shift (starting position), inverse trig | Tier B: Park Tool (ISO bead seat 622 mm), Garmin wheel circumference table | Low–medium. Ride Systems Lab uses wheel circumference; the course map's Unit Circle hook uses the valve stem too. |
| 3 | **Truing a wheel.** Model a rim's side-to-side wobble around the wheel as a sinusoid, then find where it passes a tolerance. | Components and mechanics | Amplitude, period (per revolution), phase shift, inverse trig | Tier B: Park Tool's 0.5 mm lateral guideline. Nothing shows real runout is sinusoidal; Park describes high and low spots spanning anything from 2 to 6+ spokes. | Low (not used), but the sinusoid is invented, not documented |
| 4 | **Daylight for evening rides.** Model day length over the year at a trailhead's latitude as a sinusoid and decide when lights are needed for an after-school ride. | Navigation and the outdoors | Model periodic data, amplitude, period (365 days), phase shift, midline, inverse trig to find dates | Tier A: NOAA GML Solar Calculator (no longer maintained by NOAA, but still published) | Low (not used); it's a very familiar textbook example |
| 5 | **Speed-sensor signal.** Interpret the pulse train from a wheel-magnet speed sensor. | Riding technique and coaching data | Identify periodic, period, frequency | Tier B: Garmin manual (wheel size, auto-detected circumference); Wahoo and COROS support pages appeared in search but weren't opened | Low; the signal is a pulse, not a sinusoid, so most of the unit is decoration |
| 6 | **Chairlift bullwheel.** Model the height of a point on a lift's bullwheel. | Parks and operations | Graph, amplitude, period, phase shift | Rope speeds (about 2.5 m/s fixed-grip, about 5 m/s detachable) appeared in a Wikipedia snippet only (Tier C). Bullwheel diameter: none found. | Medium: bike-park operations are heavily used (Uplift, Blueprint) |

**Scores** (1–5 each):

| # | Math is necessary | Real grounding | Low repetition | Engaging for students | Feasible as an interactive | Total /25 |
|---|---|---|---|---|---|---|
| 1 Pedal clearance | 5 | 4 | 4 | 5 | 5 | **23** |
| 2 Valve-stem height | 4 | 3 | 3 | 4 | 5 | **19** |
| 3 Truing a wheel | 3 | 2 | 5 | 2 | 3 | 15 |
| 4 Daylight for evening rides | 4 | 4 | 5 | 2 | 4 | **19** |
| 5 Speed-sensor signal | 2 | 3 | 4 | 2 | 3 | 14 |
| 6 Chairlift bullwheel | 3 | 1 | 2 | 2 | 4 | 12 |

Score notes:
- **1 grounding 4:** the model's inputs (BB height, crank length) come from two independent Tier B manufacturers, and cadence from a Tier A study. It isn't 5 because no Tier A standard covers BB height or crank length.
- **1 low repetition 4:** "bike fit and frame geometry" isn't used yet, but cadence brushes against gearing (used once).
- **2 and 4 tie at 19.** Candidate 2 was taken into pass 2 because the owner asked for "wheels or rotation". If the owner prefers the daylight idea, it would need its own pass-2 sourcing.

**Pass 2 (deep sourcing):** candidates 1 and 2. Their facts are in §5 (F1–F9 for candidate 1, F10–F11 for candidate 2).

Why each lower-scoring candidate was set aside:
- **2 Valve-stem height:** sound and well sourced, but the only real decision is "when is the valve at height h", which is a puzzle. Candidate 1's version of that question (when can the pedal hit a rock?) is a real riding concern. Kept as the runner-up, and as an optional warm-up inside candidate 1 (§11, Q3).
- **3 Truing a wheel:** no source says real rim runout follows a sine curve, so the central model would be invented.
- **4 Daylight:** solid Tier A data, but it's the standard textbook example with a bike added, and it has little to do with rotation or riding.
- **5 Speed-sensor signal:** the signal is a train of pulses, so most of the unit's skills would be decoration.
- **6 Chairlift bullwheel:** no Tier A or B source found for bullwheel size, and it sits on heavily used park-operations ground.

## 4. Recommended application

**Pedal Clearance: the crank as a rotating arm.** Students act as a bike-fit and geometry analyst for a fictional bike shop, helping a rider choose between crank lengths on a fictional trail bike. The central question is: *as the cranks turn, how high is each pedal, and for how much of every revolution is it low enough to clip a rock?* A pedal rotating around the bottom bracket is a sinusoid with real, documented inputs (F1–F6): the **midline** is the bottom-bracket height, the **amplitude** is the crank length, the **period** is set by cadence (F7–F8), and the **frequency** is the cadence itself. The two pedals are the same curve **phase-shifted** by half a revolution. Asking for the window when the pedal is below an obstacle's height needs **inverse cosine** and its **restricted range**, which is why there are two solutions in each period. Changing crank length changes the amplitude, and so the length of the strike window, which is the trade-off the sources describe (F4–F5). `other-trig-graphs` is covered by the crank arm's slope (tan θ, undefined when the arm is vertical), which is the weakest fit (§11, Q2). It's the strongest option because the math decides a real question that riders talk about, the model's inputs come from published geometry charts, it reaches two "Not yet used" areas, and it maps cleanly onto the kit's sliders and graphs. It also matches three of the course map's own Unit 5 hooks (pedal height, cadence and crank length, left and right pedals).

## 5. Verified facts

| # | Claim (exact, with units) | Source (title, organization, URL) | Tier | Where in the source | Accessed | Scope / limits |
|---|---|---|---|---|---|---|
| F1 | The Santa Cruz Hightower (current generation) has a 29" wheel size and a BB height of 344 mm (Hi) / 341 mm (Lo) in every size, S–XXL. | Hightower product support, Santa Cruz Bicycles, https://www.santacruzbicycles.com/pages/product-support/hightower-4-my-27 | B | Geometry table, "BB Height (Hi/Lo)" and "Wheel Size" rows | 2026-11-29 | One model's geometry, not a standard. A geometry chart gives a static figure. |
| F2 | The same Hightower build lists a Shimano Deore M6200 crankset, 165 mm on size S and 170 mm on sizes M–XXL; tires 29" × 2.5" front and 29" × 2.4" rear. | Same source as F1 | B | Build spec, "Crankset" and tire rows | 2026-11-29 | One build kit. |
| F3 | The Transition Sentinel (2026) geometry charts give an estimated bottom bracket height of 344 mm or 350 mm (by configuration; the page doesn't say which chart is which build), with front BB drop 31 mm or 25 mm; build specs list a 165 mm crank length (SRAM Eagle 70 DUB). | Sentinel, Transition Bikes, https://transitionbikes.com/Bikes_Sentinel.cfm | B | Geometry charts, row "K. Estimated bottom bracket height"; build spec, crankset line | 2026-11-29 | One model. Transition labels BB height as "estimated". |
| F4 | "Three crank lengths dominate mountain and gravel bike builds, 170-, 172.5-, and 175mm." On mountain bikes the aim of crank length is "reducing pedal strikes": "Terrain clearance is so marginal that riding even marginally shorter cranks makes a significant difference." | "What is the best crank length for off-road cycling?", Lance Branquinho, off-road.cc (road.cc), 2024-08-05, https://road.cc/offroad/content/feature/what-is-the-best-crank-length-for-off-road-cycling-15377 | B | Body text | 2026-11-29 | Trade-press context, not a measurement. |
| F5 | "Some brands also opt for shorter cranks to compensate for a bike's low bottom bracket," which otherwise puts the crank "even closer to the ground and ever more prone to crank strikes." | Same source as F4 | B | Body text | 2026-11-29 | Qualitative only. |
| F6 | Crank lengths of 165 mm and 170 mm are both specified by manufacturers on current 29" trail bikes. | Santa Cruz (165 / 170 mm): https://www.santacruzbicycles.com/pages/product-support/hightower-4-my-27 ; Transition (165 mm): https://transitionbikes.com/Bikes_Sentinel.cfm | B | As F2 and F3 | 2026-11-29 | Two independent Tier B sources, as required for model numbers. |
| F7 | In a simulated cross-country Olympic (XCO) race, competitive athletes' self-selected cadence was 111 ± 12 rpm (10 s effort), 100 ± 8 rpm (30 s), 91 ± 6 rpm (60 s) and 84 ± 5 rpm (300 s). | Schneeweiss P, Schellhorn P, Haigis D, Niess A, Martus P, Krauss I. "Cycling Performance in Short-term Efforts: Laboratory and Field-Based Data in XCO Athletes." *Sports Medicine International Open* 2020; 4(1): E19–E26. https://pmc.ncbi.nlm.nih.gov/articles/PMC7101247 | A | Results, Table 2 (field column) | 2026-11-29 | Short all-out efforts by competitive XCO athletes (22 in the analysis), not everyday riding. |
| F8 | In the same study, cadence was higher in the laboratory than in the field for every effort duration (lab: 122, 109, 110 and 103 rpm). | Same source as F7 | A | Results, Table 2 (lab column) | 2026-11-29 | As F7. |
| F9 | Bicycle repairers are a U.S. federal occupation (SOC 49-3091), "Repair and service bicycles"; May 2023: employment 13,980, median annual wage $38,320. | Occupational Employment and Wages, May 2023: 49-3091 Bicycle Repairers, U.S. Bureau of Labor Statistics, https://www.bls.gov/oes/2023/may/oes493091.htm | A | Definition line and national estimates table | 2026-11-29 | U.S. only; excludes self-employed. |
| F10 | ISO/ETRTO sizing: "The larger number is always the bead seat diameter." A 700c tire has a 622 mm bead diameter; 27.5″/650B is 584 mm. The inch size "does not refer to the bead seat diameter or measurement". | Tire, Wheel and Inner Tube Fit Standards, Park Tool, https://www.parktool.com/en-us/blog/repair-help/tire-wheel-and-inner-tube-fit-standards | B | Section 1 "Tires", subheading "ISO/ETRTO", and the sizing table | 2026-11-29 | The page doesn't give the ISO number for "29-inch" directly; it's the same 622 mm bead as 700c (secondary sources in search, not opened). |
| F11 | Garmin's wheel size table lists circumferences of 2288 mm (29 × 2.1), 2298 mm (29 × 2.2) and 2326 mm (29 × 2.3), and says the speed sensor detects wheel size automatically, or the circumference can be measured and entered. | Wheel Size and Circumference, Garmin manual, https://www8.garmin.com/manuals/webhelp/legacy/EN-US/GUID-DB0BC20A-DADF-41EB-A61C-14BEC158B43C.html | B | Wheel size table, 29" rows; intro text | 2026-11-29 | Nominal values; actual circumference depends on tire and pressure. Runner-up only. |
| F12 | Mechanical engineers "design, develop, build, and test mechanical and thermal sensors and devices"; median pay $104,110 per year (2025); typical entry: bachelor's degree; they "use the principles of calculus, statistics, and other advanced subjects in math". | Mechanical Engineers, Occupational Outlook Handbook, U.S. Bureau of Labor Statistics, https://www.bls.gov/ooh/architecture-and-engineering/mechanical-engineers.htm | A | Summary ("What they do"), Pay, How to become one | 2026-11-29 | General occupation; the page doesn't mention bicycles or trigonometry. |

## 6. Modeling assumptions

| # | Assumption | What it simplifies | Why it's reasonable | Based on facts |
|---|---|---|---|---|
| A1 | The pedal axle moves on a circle around the bottom bracket, so its height is h(t) = (BB height) + (crank length)·cos(angle). | Treats the pedal axle as a point at the end of the crank arm, on a bike riding along flat ground. | The crank is a rigid arm turning around the BB; on flat ground the BB height is the circle's center height. This is geometry, not a published relationship, so it's labelled a model. | F1, F3, F6 |
| A2 | Cadence is constant over the stretch modeled, so the angle grows at a steady rate and the period is 60 / cadence seconds. | Real cadence varies stroke to stroke and with terrain; riders also stop pedaling. | It lets one sinusoid describe the motion; F7 shows cadence holds within a few rpm over a sustained effort. | F7, F8 |
| A3 | The bottom bracket stays at its static geometry-chart height. | Ignores suspension sag and compression (which lower the BB while riding), tire squash, and trail slope. | Manufacturers publish only the static figure (F1, F3, which Transition calls "estimated"). The lesson must say real clearance while riding is less. | F1, F3 |
| A4 | A "strike" is modeled as the pedal axle being below a chosen obstacle height. | Ignores the pedal body's thickness below the axle, the pedal's angle, and the obstacle's shape and position. | It turns a messy contact question into one inequality, h(t) < c, solvable with inverse cosine. The obstacle height is fictional (§7). | F4, F5 |
| A5 | Crank angle is measured from straight up at t = 0 (pedal at the top), so the cosine form needs no phase shift for that pedal; the other pedal is the same curve shifted by half a period. | Picks a convenient starting position. | The two crank arms are fixed 180° apart on a crankset (geometry of the part); the start time is a free choice. | F2 |
| A6 | (Runner-up only) The valve stem sits at the tire's rolling radius, r = circumference / 2π. | The valve is actually at the rim, inside the tire; real rolling radius changes with pressure and load. | Gives a clean model of a rolling point; the classroom can either place it at the rim or say it's the tread. | F10, F11 |

**Proposed classroom numbers** (nice values that keep real proportions):

- BB height **340 mm** (real charts: 341–350 mm, F1 and F3). Crank lengths to compare: **165 mm** and **170 mm** (F6), with **175 mm** as the long option (F4).
- Cadence **80 rpm**, so period **0.75 s** and frequency **80 rev/min = 4/3 rev/s** (just below the 84 rpm sustained-effort mean in F7; easy division).
- Model: right pedal h(t) = 340 + 170 cos(2πt / 0.75) mm; left pedal h(t) = 340 − 170 cos(2πt / 0.75), which is the right pedal shifted by 0.375 s.
- Lowest point: 340 − 170 = **170 mm** (165 mm cranks: 175 mm).
- Fictional obstacle height **200 mm**. Solving 340 + 170 cos(2πt / 0.75) = 200 gives cos(…) = −14/17, so 2πt / 0.75 = arccos(−14/17) ≈ 2.538 rad and t ≈ 0.303 s; the second solution is 0.75 − 0.303 ≈ 0.447 s. The pedal is below 200 mm for about **0.144 s of every 0.75 s revolution** (computed in this brief; the author must re-verify).
- Runner-up: 29 × 2.3 tire, circumference **2326 mm** (F11), so r ≈ 370 mm; at 4 m/s the period is ≈ 0.58 s.

## 7. Fictional elements

- **Rider and shop:** a fictional rider and a fictional local shop (names to be chosen at authoring). Label: "Fictional rider and shop."
- **The bike:** a fictional trail bike whose BB height (340 mm) and crank options are in the real range from published geometry charts. It must not be named or styled as any real brand. Label: "A fictional bike. Its numbers are in the range of real trail-bike geometry charts."
- **Obstacles:** rock and root heights (such as 200 mm) are invented for the problems. Label: "Fictional obstacle heights."
- **Cadence data:** any per-ride cadence values beyond the cited study are fictional. Label: "Fictional ride data."

## 8. Careers

| Career | What they do | Math connection | Source |
|---|---|---|---|
| Bicycle repairer (bike mechanic) | Repair and service bicycles (BLS definition), including fitting cranks and setting up bikes | Measuring and comparing crank lengths, wheel sizes and circumferences (F10, F11) | F9: https://www.bls.gov/oes/2023/may/oes493091.htm |
| Mechanical engineer | Design, develop, build and test mechanical devices | BLS says they use calculus, statistics and other advanced math; rotating parts are modeled with trig functions (the trig link is ours, not BLS's) | F12: https://www.bls.gov/ooh/architecture-and-engineering/mechanical-engineers.htm |

## 9. Events and industry examples

Named as context, never as affiliation:
- **Published geometry charts:** Santa Cruz Hightower (F1, F2) and Transition Sentinel (F3) as examples of how manufacturers publish BB height and crank length. The lesson shows these as "real bikes publish numbers like these", not as the lesson's bike.
- **Cross-country (XCO) racing:** the discipline studied in F7, as context for real cadence values. No specific event is named.
- No specific event was researched or verified for this concept.

## 10. Required disclaimers

- "This is a math model, not a bike-fit or setup recommendation. Choosing crank length or bike geometry is a decision for a qualified bike fitter or mechanic."
- "The model uses a bike's static bottom-bracket height. While riding, suspension sag, tire squash and slopes put the pedals closer to the ground than the model shows."
- "The rider, shop, bike and obstacle heights are fictional. The bottom-bracket heights, crank lengths and cadences are in the range of real published figures, cited below."
- "Real bikes mentioned are examples of published geometry only. Mathlete isn't affiliated with any brand."

## 11. Open questions for the owner

1. **Approve a concept (Gate A).** Recommended: Pedal Clearance (candidate 1). Runner-up: Valve-stem height (candidate 2), which is sourced (F10, F11) and could be finished from this brief.
2. **`other-trig-graphs` (tangent and reciprocal functions) is the weakest fit.** The proposal uses the crank arm's slope, tan θ, which is undefined when the arm is vertical. Is that enough, or should this skill get a short stand-alone section?
3. **Include the wheel as a warm-up?** The valve-stem model (candidate 2) could open the lesson as a second rotating part before the crank. This would make the lesson longer.
4. **Sag (A3).** Keep the static-height model with a disclaimer, or add a fictional "riding BB height" slider? Suspension is a used-once concept.
5. **Not verified, pages that wouldn't open:** Shimano's FC-M8100 parts sheet (403; search snippet showed 165/170/175/180 mm arms); SRAM's crank-length support article (403); Specialized's Stumpjumper geometry pages (403; search snippet showed 327–342 mm BB heights); Wahoo's tire-circumference chart (403); the Thieme HTML version of Schneeweiss et al. (bot check; the PMC copy was used instead); Red Bull's crank-length article (empty page); Transition's 2022 Sentinel Carbon spec PDF (text couldn't be extracted). None of these are used in §5.
6. **Not verified, career:** "bike product engineer" or "frame designer" at a bike company. No official job listing was opened, so it's left out of §8.
7. **Not verified:** that a 29-inch tire's ISO bead seat is 622 mm. Park Tool gives 622 mm for 700c, and search results (Wikipedia, BikeRadar) say 29" shares it, but no Tier A or B page that says so directly was opened.
8. **Not verified (candidates set aside):** chairlift rope speeds (Wikipedia snippet only), and NOAA GML Solar Calculator content (no longer maintained by NOAA).
