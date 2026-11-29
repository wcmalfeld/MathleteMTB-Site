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

- **Course and unit:** Precalculus (`precalc`), Unit 5: Trigonometric Functions (from `curriculum/course-map/precalculus.md`)
- **Topics and their skills to exercise:**

| Topic (id) | Skills |
|---|---|
| Graphing Sine and Cosine (`precalc.graphing-sine-and-cosine`) | `graph-sin-cos`: Graph sine and cosine; `key-points`: Use key points to sketch a period; `write-from-graph`: Write an equation from a graph |
| Periodic Functions (`precalc.periodic-functions`) | `identify-periodic`: Identify periodic functions; `model-periodic`: Model periodic data; `other-trig-graphs`: Graph tangent and the reciprocal functions |
| Amplitude and Period (`precalc.amplitude-and-period`) | `amplitude`: Find and interpret amplitude; `period`: Find and interpret period; `frequency`: Relate period and frequency |
| Phase Shifts (`precalc.phase-shifts`) | `phase-shift`: Find phase shift; `midline`: Find the midline; `combine-shifts`: Graph with combined shifts |
| Inverse Trigonometric Functions (`precalc.inverse-trigonometric-functions`) | `evaluate-inverse`: Evaluate inverse trig functions; `restricted-domains`: Explain the restricted domains; `solve-trig-equations`: Solve trigonometric equations |

- **Already covered by:** nothing yet. The course map lists 0 of 41 Precalculus topics with a live activity, and none in Unit 5. Existing topic hooks in the course map for this unit: pedal height as a sine curve; rhythm-section bumps as a periodic profile; cadence sets period and crank length sets amplitude; left and right pedals as the same curve shifted by half a turn. (Unit 4 also has a valve-stem hook for the unit circle.)

## 2. Scenarios to avoid

From `curriculum/mtb-research/used-concepts.md` and `curriculum/lesson-library/index.md`:

- **Pump tracks and rollers (heavily used):** Pump Track Profile Lab, Pump Track Architect. The course map's "rhythm section bumps" hook for Periodic Functions leans this way, so this brief does **not** use a periodic trail profile as the central scenario.
- **Jump trajectories (heavily used):** not used here.
- **Suspension, sag and damping (used once):** Suspension & Systems Lab already models damped oscillation. A suspension sine model is set aside; sag only appears as a reason the bottom bracket sits lower than its static figure (A2), not as a topic.
- **Gearing and drivetrain (used once):** Ride Systems Lab and Gear Ratio Lab use cadence → gear ratio → speed. This brief keeps the crank and the wheel as **separate rotating systems** and does not use gear ratios, so it does not repeat the gearing chain.
- **Race timing and analytics (heavily used):** the fictional sensor traces here are about rotation, not race splits or rankings.
- **Not yet used, and used here:** "wheels, rotation and tire contact" (listed as an unused candidate in `used-concepts.md`), and a little of "bike fit and frame geometry" (bottom-bracket height and crank length, as geometry only, with no fit advice).

## 3. Candidate applications (at least five)

| # | Application | Skills it exercises | Real-world grounding found (tier) | Repetition risk | Fit (1–5) |
|---|---|---|---|---|---|
| 1 | **Rotation telemetry: pedal height and valve-stem height.** Students read fictional sensor traces from a rotating crank and a rolling wheel, write sinusoids for pedal height (midline = bottom-bracket height, amplitude = crank length, period from cadence, left/right pedal phase shift) and valve-stem height (period from wheel circumference and speed), then use inverse trig to find the part of each pedal stroke where the pedal is closest to the ground. | All 15: graph/key points/write-from-graph (pedal and valve traces); identify/model periodic (steady pedalling vs coasting traces); tangent and reciprocal (spoke-line thought experiment, A7); amplitude/period/frequency (crank length, cadence rpm ↔ Hz); phase shift/midline/combined (left vs right pedal, BB height, start angle); inverse trig and restricted domains (solve for crank angles at a given pedal height, find both solutions in a revolution). | Yes. Crank length definition and common lengths (B, two sources: F1, F2); BB height values and that lower BB / longer cranks reduce pedal clearance (B, three sources: F3–F6); measured XCO race cadences (A: F7); 29" wheel circumference table (B, one source: F8); wheel speed sensors use circumference to get distance (B: F9); bicycle repairer career (A: F11). | Low. Wheels and rotation are on the unused list; gearing is deliberately left out. | 5 |
| 2 | **Wheel truing runout trace.** A dial indicator on a truing stand gives lateral runout as the wheel turns; students model runout vs rim angle as a sinusoid (amplitude = wobble size, phase = where the wobble is), then use inverse trig to locate where the rim passes a tolerance line. | Graph/key points, write-from-graph, amplitude, phase shift, midline, inverse trig. Weak on period/frequency (period is always one revolution) and on tangent/reciprocal graphs. | Yes. Park Tool: dial reads 0.01 mm per line; runout measured as the wheel is rotated slowly (B: F10). Bicycle repairers "align wheels" and "build wheels" (A: F11). No source says real runout is sinusoidal: that would be an assumption. | Low. | 4 |
| 3 | **Rhythm section / roller profile as a periodic function.** Model a repeating line of rollers with a sine curve. | Periodic modeling, amplitude, period, phase shift. | Yes, already cited in the repo: UCI Pump Track Guide (A) and the Pleasanton roller detail (A) in `sources.md`. Not re-researched. | **High.** Pump tracks and rollers are a heavily used concept (two labs). | 2 |
| 4 | **Daylight at a bike park through the year.** Model sunrise/sunset or day length over a year as a sinusoid to plan a fictional park's lift-season hours. | Model periodic data, amplitude, period, midline, phase shift, inverse trig (when does daylight exceed a threshold). Tangent/reciprocal not natural. | Partial. NOAA Global Monitoring Laboratory Solar Calculator gives sunrise and sunset for any place (A: F12). MTB link (lift hours set by daylight) not found: none found. | Low, but borders "lift and shuttle logistics" and Uplift's park-operations setting. | 3 |
| 5 | **Suspension oscillation as a sinusoid.** Model fork travel after a bump as a sine (or damped sine). | Amplitude, period, frequency, phase. | Grounded already in the repo (Oregon State damped harmonic motion, FOX, RockShox in `sources.md`). Not re-researched. | **Medium–high.** Suspension & Systems Lab already models damped oscillation. | 2 |
| 6 | **Bike-park chairlift bullwheel.** A chair's height as it rounds the bullwheel at the top terminal. | Graph sin/cos, amplitude, period. Very thin: only half a revolution is ever seen. | None found (not searched in depth; no source found for bullwheel dimensions). | Medium. Uplift already uses lift operations. | 1 |

Why each candidate that isn't recommended was set aside:

- **#2 Wheel truing (runner-up):** authentic and well grounded, and it would make a good *extension* or second mission inside #1. On its own it can't really exercise period and frequency (the period is fixed at one revolution) or tangent and reciprocal graphs. Treating real runout as a pure sinusoid is also a bigger simplification than modeling a rotating point.
- **#3 Rhythm section:** heavily used concept (pump tracks and rollers). It would repeat two existing labs.
- **#4 Daylight:** the periodic data is real (NOAA), but the MTB connection is thin and no source ties lift or park hours to daylight. It also doesn't fit the request for wheels or rotation.
- **#5 Suspension oscillation:** repeats the Suspension & Systems Lab, and a real damped response isn't a pure sinusoid.
- **#6 Chairlift bullwheel:** no grounding found, and it covers too few skills.

## 4. Recommended application

**Rotation telemetry: "Spin Cycle" (working title).** The student is a data analyst at a fictional bike-data studio that puts rotation sensors on a test bike. They get two kinds of traces: the height of a pedal above the ground as the cranks turn, and the height of a wheel's valve stem as the bike rolls. The central question is **"Where is every rotating point on the bike at every moment, and in which part of each pedal stroke is the pedal closest to the ground?"** It is the strongest option because the math is necessary rather than decorative: every parameter of y = a sin(b(x − h)) + k has a physical meaning students can see. Amplitude is the crank length (or wheel radius). The period comes from cadence (or from circumference ÷ speed). The phase shift is the 180° between left and right pedals, or where the crank started. The midline is the bottom-bracket height (or the hub height). It answers the owner's request for wheels and rotation directly, uses an unused concept, and is grounded in real geometry, real crank lengths, real bottom-bracket heights and peer-reviewed race cadences. Coverage:
- **Graphing sine and cosine:** sketch pedal height and valve-stem height from five key points; write equations from fictional sensor graphs.
- **Periodic functions:** decide which fictional traces are periodic (steady pedalling) and which are not (coasting, then braking); fit a sinusoid to a sampled trace; and the tangent and secant through a labelled "spoke-line" thought experiment (A7).
- **Amplitude and period:** amplitude is the crank length; period is 60 ÷ cadence seconds; frequency is cadence ÷ 60 Hz; and the wheel's period is circumference ÷ speed.
- **Phase shifts:** the right pedal is the left pedal shifted by half a period; the midline is the bottom-bracket height; and combined shifts come from a trace that starts at an arbitrary crank angle.
- **Inverse trig:** solve 320 + 170 sin θ = c for the crank angles where the pedal is at a given height; explain why arcsin gives only one of the two solutions in a revolution (restricted domain); and find the fraction of each stroke spent below a height.

## 5. Verified facts

| # | Claim (exact, with units) | Source (title, organization, URL) | Tier | Where in the source | Accessed | Scope / limits |
|---|---|---|---|---|---|---|
| F1 | "Crank length is measured from the centre of the bottom bracket axle to the centre of the pedal axle." "The three most common crank lengths for bicycles are 170mm, 172.5mm and 175mm." Quoting Shimano: "longer cranks require a higher bottom bracket to achieve the same pedalling clearance." | "What is the best crank length for cycling?", Simon von Bromley, BikeRadar (26 Feb 2021), https://www.bikeradar.com/advice/sizing-and-fit/what-is-the-best-crank-length-for-cycling/ | B | Opening definition section; common-lengths section; Shimano quote in the clearance discussion | 2026-11-28 | All bicycles, not MTB only. Trade press, general guidance. |
| F2 | "Three crank lengths dominate mountain and gravel bike builds, 170-, 172.5-, and 175mm." Shorter cranks give more terrain clearance; some brands use shorter cranks "to compensate for a bike's low bottom bracket." | "What is the best crank length for off-road cycling?", Lance Branquinho, off.road.cc (5 Aug 2024), https://road.cc/offroad/content/feature/what-is-the-best-crank-length-for-off-road-cycling-15377 | B | Body text on common lengths and on clearance | 2026-11-28 | Opinion feature in trade press. Supports common lengths and the clearance relationship qualitatively; no BB figures. |
| F3 | Measured static BB heights of trail/enduro test bikes ranged from 320 mm to 346 mm (e.g. Trek Fuel EX 9.8 L: claimed 339, measured 337; Whyte T-130 S L: claimed 330, measured 320; YT Capra 27 CF Pro L: 346 both). Claimed and measured values can differ (Commencal Meta TR 29: claimed 380, measured 335). | "Why you need to look beyond the geometry charts", Danny Milner, MBR (15 Nov 2019), https://www.mbr.co.uk/news/bike-geometry-chart-accuracy-392462 | B | Claimed vs measured table | 2026-11-28 | Ten specific bikes from 2019, measured with the same tyres. Not a standard. Each figure belongs to that bike. |
| F4 | 29" trail bikes in the comparison averaged a BB height of 335 mm; 27.5" bikes averaged 338 mm (range 329–351 mm). "Once you factor in suspension sag from the weight of the rider, the BB height will be lower." "A lower BB height will aid in cornering, but also increases the chance of pedal strikes." | "Is There a Consensus on Ideal Trail Bike Geometry? Top Brands Compared", Aaron Chamberlain, Singletracks (first published 5 Dec 2016, updated 3 Jun 2024), https://www.singletracks.com/mtb-gear/is-there-a-consensus-on-ideal-trail-bike-geometry-top-brands-compared/ | B | BB height section and glossary | 2026-11-28 | A comparison of manufacturers' published (static) figures from 2016; some brands not included. Typical values, not a rule. |
| F5 | (Combined from F1, F2, F4.) The pedal's lowest point is set by bottom-bracket height and crank length together: a lower BB, or a longer crank, brings the pedal closer to the ground. | F1, F2, F4 above | B | as above | 2026-11-28 | Qualitative only. None of the sources give a formula; the subtraction "BB height − crank length" is geometry, stated as assumption A3. |
| F6 | Pedal strikes on rocks and roots are a recognised trail problem that crank length and BB height affect. | F2 (off.road.cc) and F4 (Singletracks glossary) | B | as above | 2026-11-28 | Context only. No frequency data, no safety claims. |
| F7 | In real XCO races, the mean cadences of 22 athletes over their best intervals were 111 ± 12 rpm (10 s), 100 ± 8 rpm (30 s), 91 ± 6 rpm (60 s) and 84 ± 5 rpm (300 s). Lab values were higher (103–122 rpm). | Schneeweiss P. et al., "Cycling Performance in Short-term Efforts: Laboratory and Field-Based Data in XCO Athletes", *Sports Medicine International Open* 2020; 4(1): E19–E26, https://pmc.ncbi.nlm.nih.gov/articles/PMC7101247 | A | Results, Table 2; Discussion | 2026-11-28 | Elite/competitive XCO athletes, maximal efforts. Not typical recreational cadence and not a recommendation. |
| F8 | Wheel circumference table: 29 × 2.1 = 2288 mm; 29 × 2.2 = 2298 mm; 29 × 2.3 = 2326 mm. "Your speed sensor automatically detects your wheel size. If necessary, you can manually enter your wheel circumference." | "Wheel Size and Circumference", Garmin Edge 830 owner's manual, https://www8.garmin.com/manuals/webhelp/edge830/EN-US/GUID-DB0BC20A-DADF-41EB-A61C-14BEC158B43C.html | B | Table rows for 29" sizes; intro text | 2026-11-28 | One manufacturer's table; real circumference depends on tyre, pressure and load. **Only one Tier B source verified for a modeling number** (see §11). No 27.5" rows on this page. |
| F9 | A speed sensor needs the wheel circumference to turn wheel rotations into distance (Garmin lets riders enter it manually). | F8 (Garmin manual) | B | Intro text | 2026-11-28 | Supports "distance per revolution = circumference" as how real sensors work. The sensor's internal mechanism (magnet vs accelerometer) was **not verified**. |
| F10 | On Park Tool's TS-2Di dial indicator, "each line on the dial face represents .01mm"; lateral runout is read by slowly rotating the rim and noting the two extreme swings; radial runout over "one complete revolution". No set tolerance is given. | "TS-2Di Dial Indicator Use in Wheel Truing", Park Tool, https://www.parktool.com/en-int/blog/repair-help/ts-2di-dial-indicator-use-in-wheel-truing | B | Procedure steps | 2026-11-28 | One tool's instructions. Supports candidate #2 and an optional extension; no tolerance standard. |
| F11 | O*NET occupation "Bicycle Repairers" (49-3091.00): "Repair and service bicycles." Tasks include "Align wheels." and "Build wheels by cutting and threading new spokes." Median wage (2025): $20.57/hour, $42,780/year. | O*NET OnLine (U.S. Department of Labor), https://www.onetonline.org/link/summary/49-3091.00 | A | Summary: description, tasks, wages | 2026-11-28 | U.S. national data. |
| F12 | The NOAA Solar Calculator finds "Sunrise, Sunset, Solar Noon and Solar Position for Any Place on Earth"; it is no longer actively maintained. | NOAA Global Monitoring Laboratory, https://gml.noaa.gov/grad/solcalc/ | A | Page header and notice | 2026-11-28 | Supports candidate #4 only. Not used in the recommended application. |

Sources tried that could **not** be verified and are **not** used for any fact:
- Shimano FC-M8100 parts sheet (https://si.shimano.com/de/pdfs/ev/FC-M8100-4508/EV-FC-M8100-4508C.pdf) and the Shimano FC-M8100-1 product page (https://bike.shimano.com/en-US/product/component/deore-xt-m8100/FC-M8100-1.html): HTTP 403. A search summary said the sheet lists 165/170/175/180 mm arms; not opened, so not used.
- Wahoo tyre-size circumference chart (https://support.wahoofitness.com/hc/en-us/articles/26243161988882-Tire-Size-Wheel-Circumference-Chart), already in `sources.md`: HTTP 403 today, so not re-verified.
- Princeton "Pedals and Crankset" page (https://www.princeton.edu/~humcomp/bikes/design/desi_83.htm), meant to source "cranks are 180° apart": HTTP 403. The other hits were Wikipedia, patents seen only as search snippets, and forums (Tier C). **The 180° crank offset is therefore treated as a modeling assumption (A4), not a verified fact.**
- Outside Online article on shorter cranks: redirected to a login page; not used.
- BLS OEWS page for 49-3091: pages returned no occupation data; O*NET used instead.

## 6. Modeling assumptions

| # | Assumption | What it simplifies | Why it's reasonable | Based on facts |
|---|---|---|---|---|
| A1 | The pedal axle moves in a perfect circle of radius equal to the crank length, at constant cadence, so its height is sinusoidal in time. | Real cadence varies within and between strokes (F7 shows cadence changes with effort); the frame moves on suspension; the rider stands and leans. | Over a short steady stretch, the crank is a rigid arm turning about the BB axle (F1's definition), so constant-speed rotation is the standard first model. | F1, F7 |
| A2 | Use a "riding" BB height lower than the static chart figure: 320 mm, i.e. the static ~335–340 mm minus some sag. | The real sag depends on rider, bike and setup; the 15–20 mm drop is a classroom choice, not a measured value. | F4 says BB height is lower once sag is included; 320 mm is still inside the measured range in F3. Labelled as a classroom value, not a setup recommendation. | F3, F4 |
| A3 | Pedal-axle height above flat ground = BB height + crank length × sin(crank angle), with the angle measured from horizontal-forward. The lowest pedal-axle height is BB height − crank length. | Ignores pedal body thickness, shoe, tyre deflection, terrain shape and frame pitch; treats the ground as a flat line. | Pure geometry of a point on a circle whose centre is at the BB height. The sources support the qualitative direction (F5) but give no formula, so this is labelled a model. | F1, F4, F5 |
| A4 | The left and right cranks are exactly 180° (half a period) apart. | Ignores manufacturing tolerance. | Standard crank design. **Not verified by a Tier A/B source in this research** (see §5 and §11), so it is an assumption until one is found. | none verified |
| A5 | A point on the tyre's outer edge (the "valve-stem" model point) on a wheel rolling without slipping has height y = r − r cos(2πd/C) above the ground, where d is distance travelled and C the circumference. In time at constant speed v, the period is C / v. | No slip, no tyre deflection, flat ground, constant speed. Real valve stems sit at the rim, inside the tyre radius: the lesson uses a fictional "sensor dot" on the tyre edge, or treats the valve radius as a separate given value. | One revolution rolls one circumference forward, which is how speed sensors convert rotations to distance (F9). | F8, F9 |
| A6 | Classroom wheel: circumference 2300 mm (r ≈ 366 mm). | Rounds the 2288–2326 mm table values for 29 × 2.1 to 29 × 2.3. | Inside the manufacturer table range (F8). Flagged: only one Tier B source verified for this model number. | F8 |
| A7 | "Spoke-line" thought experiment for tangent and secant: extend the line from the hub through the sensor dot until it meets the ground line (hub at height r). The ground point is r·tan φ from the contact patch and the line's length is r·sec φ, where φ is the angle from straight down; both are undefined when the line is horizontal (φ = ±90°). | Purely geometric; nothing real is measured this way. | Gives a concrete, rotation-based picture of tangent's vertical asymptotes and secant's branches, using the same wheel. Must be labelled a thought experiment. | geometry only (F8 for r) |
| A8 | Classroom cadences of 60, 80, 90 and 120 rpm, plus fictional "coasting" segments with no rotation. | Real cadences vary continuously. | 80–120 rpm sits near the race values in F7 (84–111 rpm) and gives friendly periods (0.75 s at 80 rpm, 0.5 s at 120 rpm). They are labelled as classroom numbers, not targets or recommendations. | F7 |
| A9 | Fictional sensor traces are generated from the model plus small rounding (or optional small noise) so that students can fit them. | Real telemetry is noisy and irregular. | Lets students practise write-from-graph and model-periodic with an answer that can be checked deterministically. Labelled fictional. | — |

**The proposed classroom numbers (nice values that keep real proportions):**
- Crank length: **170 mm** (F1, F2; with 165 and 175 mm as alternatives in a "compare cranks" task).
- Riding BB height (midline): **320 mm** (A2). So pedal-axle height ranges from **150 mm to 490 mm**.
- Cadence: **80 rpm** → period **0.75 s**, frequency **4/3 Hz ≈ 1.33 Hz**; alternatives 60, 90 and 120 rpm (A8).
- Pedal model: h(t) = 320 + 170 sin((8π/3) t) mm for 80 rpm; right pedal = same curve shifted by 0.375 s (half a period; A4).
- Clearance illustration (for the author to adjust): the pedal axle is below 200 mm when sin θ < −120/170, i.e. for θ between about 224.9° and 315.1°: about **25%** of each revolution. (Computed: arcsin(120/170) ≈ 44.90°; (315.10 − 224.90)/360 ≈ 0.2506.) The 200 mm line is a fictional threshold, not a real clearance standard.
- Wheel: circumference **2300 mm**, r ≈ **366 mm** (A6). At a classroom speed of **4.6 m/s**, wheel period **0.5 s** (2.3 m ÷ 4.6 m/s).

## 7. Fictional elements

- **The bike-data studio** that employs the student (working name "Spin Cycle Studio"; the final name must be checked so it is not a real company or brand). Label: "Spin Cycle Studio is fictional."
- **The test bike, test rider and all sensor traces.** Label: "Fictional test data generated from a simplified model. Not measurements from a real bike or rider."
- **Threshold lines** such as "200 mm pedal-height line". Label: "A classroom threshold, not a real clearance standard."
- **Coasting/braking traces** used for the "is it periodic?" task: fictional.
- No real athlete data, no real brand presented as the studio's product.

## 8. Careers

| Career | What they do | Math connection | Source |
|---|---|---|---|
| Bicycle repairer / wheel builder (mechanic) | "Repair and service bicycles"; tasks include "Align wheels" and "Build wheels by cutting and threading new spokes." U.S. median wage (2025) $42,780/year. | Wheel truing reads runout as the wheel turns through a revolution (F10): a periodic quantity measured against rotation angle; measuring wheel circumference. | O*NET 49-3091.00, https://www.onetonline.org/link/summary/49-3091.00 (F11); Park Tool, F10 |

Other careers that would fit (sports-science researcher, data/telemetry engineer, bike product engineer) were **not sourced** in this research and must not appear in the lesson until a Tier A/B source is found (see §11).

## 9. Events and industry examples

- **XCO (Olympic cross-country) racing:** the cadence data in F7 was recorded during real XCO races (Schneeweiss et al., 2020, *Sports Medicine International Open*). Cite as context only.
- **Bike geometry charts:** manufacturers publish BB height in geometry charts, and trade-press testing shows measured values can differ from claimed ones (F3, MBR; F4, Singletracks). Name as context only, never as affiliation.
- **Cycling computers and speed sensors:** they convert wheel rotations to distance using circumference (F8, F9, Garmin manual). Name as context only.
- **Wheel truing tools:** Park Tool's dial-indicator instructions (F10), for an optional truing extension.

## 10. Required disclaimers

The lesson must show, where students see them:

1. "The data in this lab is fictional and generated from a simplified model. Spin Cycle Studio, its test bike and its rider are not real."
2. "Models, not machines: a real pedal doesn't move at a perfectly steady speed, real bikes move on their suspension, and real ground isn't flat. The sine curves here are simplified models of rotating parts."
3. "The numbers in this lab (crank lengths, bottom-bracket heights, cadences, heights above the ground) are for practising math. They are not recommendations for choosing parts, setting up a bike or how to ride or pedal. For your own bike, follow the manufacturer's guidance and a qualified mechanic."
4. "Real sources (a published study, trade-press tests and manufacturers' public documents) are cited as context. Mathlete is not affiliated with them."
5. On the spoke-line task: "This is a thought experiment to picture tangent and secant: nothing on a real bike measures this."

## 11. Open questions for the owner

1. **Approve the concept (Gate A):** rotation telemetry (pedal height + valve-stem/sensor-dot height), or the runner-up, wheel truing runout? Or fold truing in as an optional extension mission?
2. **180° crank offset (A4):** no Tier A/B page could be opened to verify it (Princeton page and Shimano documents returned 403; the rest were Tier C). OK to keep it as a labelled assumption, or should research find a manufacturer or standards source first?
3. **Wheel circumference (A6):** only one Tier B source (Garmin) was verified; the guidelines want Tier A or two independent Tier B for model numbers. Accept 2300 mm as a labelled classroom value, or send research back for a second source (e.g. a tyre manufacturer's circumference table, or an ETRTO/ISO document)?
4. **Sag-adjusted BB height of 320 mm (A2):** fine as a classroom value, or would you prefer the static 335 mm average to avoid any hint of setup advice?
5. **Pedal clearance framing:** the "how close does the pedal get to the ground" question is the hook. Comfortable with it, given the disclaimers that the numbers aren't riding or parts advice?
6. **Units:** millimetres and seconds throughout, or inches for a U.S. audience?
7. **Fictional studio name:** "Spin Cycle Studio" is a placeholder; it needs a trademark/brand check before it goes into a spec.
8. **Careers:** only the bicycle repairer / wheel builder career is sourced. Should research find sources for a telemetry/data engineer or sports-science researcher career before authoring?
