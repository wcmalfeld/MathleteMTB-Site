---
slug: precalculus-u5-trigonometric-functions
stage: research
status: proposed
approved_by:
approved_on:
approval_note:
---

# Research brief: Precalculus Unit 5, Trigonometric Functions

> Rules: `curriculum/workflow.md` (gates) and `curriculum/mtb-research/source-guidelines.md` (sources, facts vs assumptions). Every source below was opened on 2026-11-28 unless marked otherwise.

## 1. Scope

- **Course and unit:** Precalculus (`precalc`), Unit 5: Trigonometric Functions (`curriculum/course-map/precalculus.md`)
- **Topics and their skills to exercise:**

| Topic (id) | Skills |
|---|---|
| Graphing Sine and Cosine (`precalc.graphing-sine-and-cosine`) | `graph-sin-cos`, `key-points`, `write-from-graph` |
| Periodic Functions (`precalc.periodic-functions`) | `identify-periodic`, `model-periodic`, `other-trig-graphs` |
| Amplitude and Period (`precalc.amplitude-and-period`) | `amplitude`, `period`, `frequency` |
| Phase Shifts (`precalc.phase-shifts`) | `phase-shift`, `midline`, `combine-shifts` |
| Inverse Trigonometric Functions (`precalc.inverse-trigonometric-functions`) | `evaluate-inverse`, `restricted-domains`, `solve-trig-equations` |

- **Already covered by:** nothing yet. No Precalculus topic has a live activity (0 of 41 in the course map).

## 2. Scenarios to avoid

From `used-concepts.md` and `lesson-library/index.md`:

- **Jump trajectories** (heavily used; also most Precalculus hooks). Not used here.
- **Pump tracks and rollers** (heavily used). This rules out the topic hook "bumps in a rhythm section repeat at a regular spacing" as the *central* scenario.
- **Gearing and drivetrain, cadence → speed** (used by Ride Systems Lab and Gear Ratio Lab). The recommended concept uses cadence only to set a *period*. It never converts cadence to wheel speed, so it doesn't repeat the drivetrain pipeline.
- **Suspension, sag and damping** (used once by Suspension & Systems Lab). Sag appears here only as a vertical shift of the midline, which is a clearly different angle.
- **Not yet used, and the angle taken here:** "wheels, rotation and tire contact" and "bike fit and frame geometry".

## 3. Candidate applications

| # | Application | Skills it exercises | Real-world grounding found (tier) | Repetition risk | Fit (1–5) |
|---|---|---|---|---|---|
| 1 | **Pedal clearance:** model each pedal's height above the ground as the cranks turn, h(t) = H + L cos(2πt/T), and work out when a pedal is low enough to hit a rock | All 15. Amplitude = crank length, midline = BB height, period = 60 / cadence, phase shift = the left pedal is half a turn behind the right, and inverse cosine finds when a pedal drops below a rock's height | BB height ranges (F1, F2, F3, B), crank lengths (F4, F5, B), pedal strikes tied to BB height and crank length (F2, F4, F6, B), cranks 180° apart (F7, B), race cadences (F8, A), sag (F9, B), timing pedal strokes in rough terrain (F10, B) | Low. New concept (frame geometry and rotation). Cadence is used only as a period. | **5** |
| 2 | **Valve-stem height on a rolling wheel:** h(d) = r − r cos(d / r) as the wheel rolls a distance d | `graph-sin-cos`, `key-points`, `amplitude`, `period` (= circumference), `midline` | Wheel roll-out circumference methods in bike-computer manuals (B/C). The Wahoo circumference chart already in `sources.md` returned 403 today, so it couldn't be re-checked. | Low, but it overlaps the Unit 4 hook ("a wheel turning one radian…") and the Unit 8 cycloid topic | 3 |
| 3 | **Wheel-sensor pulses:** a spoke magnet passes a sensor once per revolution, so you read the period and frequency off a pulse trace | `identify-periodic`, `period`, `frequency` | Bike-computer manuals describe one count per revolution × circumference (B/C) | Low | 2: the signal is a pulse train, not a sinusoid, so there's no amplitude, phase or inverse work |
| 4 | **Brake bumps and washboard:** fork oscillation from evenly spaced bumps, period = spacing / speed | `model-periodic`, `period`, `frequency` | None found at Tier A/B with numbers for bump spacing | Suspension already used; it's close to pump tracks | 2 |
| 5 | **Rhythm-section profile** (the topic hook) | `model-periodic`, `graph-sin-cos`, `amplitude`, `period` | Not researched further (pump-track overlap) | **High**: pump tracks and rollers are heavily used | 1 |
| 6 | **Freehub engagement angle:** 360° ÷ the number of engagement points | angles only | Not researched | Low | 1: it's Unit 4 (angle measure), not periodic functions |

**Why the others were set aside:**
- **#2 (valve stem)** is a good wheel model, but it covers only about a third of the skills and collides with the Unit 4 and Unit 8 hooks. I suggest it as a short contrast inside Lesson 2 (a second periodic motion, with distance as the input), not as the central model.
- **#3** has no amplitude or phase.
- **#4** has no sourced numbers and overlaps suspension.
- **#5** repeats pump tracks.
- **#6** is the wrong unit.

## 4. Recommended application: "Crank Clearance Lab" (working title)

The student is a junior **frame-geometry analyst** at a fictional bike company. A fictional test rider reports pedal strikes on a rocky technical climb. The central question is: **"When is a pedal low enough to hit the rock, and how much of every pedal stroke is safe?"**

It's the strongest option for three reasons:
- Every parameter of y = a cos(b(t − h)) + k is a real, physical part of the bike:
  - a = crank length
  - k = bottom-bracket (BB) height, which drops when the suspension sags
  - b comes from cadence
  - h = when the stroke starts
  - the left pedal is the same curve shifted half a period
- Pedal strikes are a real, well-documented consequence of BB height and crank length (F2, F4, F6).
- Inverse cosine is *necessary*: it is the only way to answer "at what crank angle does the pedal reach rock height?"

**How it covers the topics:**
1. Graph the right pedal's height from key points.
2. Recognize it (and a rolling valve stem) as periodic, then use the tangent graph for the crank arm's slope.
3. Amplitude = crank length, period and frequency from cadence.
4. Midline = sagged BB height; phase shift for the left pedal.
5. arccos for the strike angle, why it returns only one angle, and all the solutions over two revolutions: the "safe window".

This is a mechanical model, not a riding technique, and the lesson must say so (§10).

## 5. Verified facts

| # | Claim (exact, with units) | Source (title, organization, URL) | Tier | Where in the source | Accessed | Scope / limits |
|---|---|---|---|---|---|---|
| F1 | "Bottom bracket height is the distance to the ground from the centre of the BB axle." Near or below 13 in (330 mm) on full-suspension bikes "definitely reduces pedal clearance on rocky or rutted terrain"; 14 in (356 mm) or above lets you "pedal through more stuff (rocks, corners, etc.)" | G. Kesteven, "Q&A - BB height", BikeRadar, 2007-10-24, https://www.bikeradar.com/features/qa-bb-height | B | Whole Q&A | 2026-11-28 | Old (2007), and in inches (converted here: 13 in = 330.2 mm, 14 in = 355.6 mm). A qualitative range, not a standard. |
| F2 | Average BB height in the article's comparison: 335 mm (29" trail bikes) and 338 mm (27.5" trail bikes). The figures are static: "once you factor in suspension sag from the weight of the rider, the BB height will be lower." A lower BB "increases the chance of pedal strikes" | A. Chamberlain, "Is There a Consensus on Ideal Trail Bike Geometry? Top Brands Compared", Singletracks, 2016-12-05 (updated 2024-06-03), https://www.singletracks.com/mtb-gear/is-there-a-consensus-on-ideal-trail-bike-geometry-top-brands-compared/ | B | 27.5" and 29" sections; glossary | 2026-11-28 | One outlet's sample of brands' published geometry. The data may predate the 2024 update. |
| F3 | BB height is measured "when the suspension is fully extended". The article's enduro-bike table lists BB heights of about 336–355 mm (e.g. 336 mm, 347.8 mm, 355 mm). "Shorter crank arms and bash guards create a little extra space and security for lower BBs" | Gerow, "How Bottom Bracket Height Affects Mountain Bike Handling", Singletracks, 2021-10-06, https://www.singletracks.com/mtb-gear/quick-question-how-does-bottom-bracket-height-affect-my-mountain-bikes-handling/ | B | Definition; EWS table; intro | 2026-11-28 | Some table entries look like BB-drop values, so use the range only. Same outlet as F2, but a different author and dataset. |
| F4 | "Three crank lengths dominate mountain and gravel bike builds, 170-, 172.5-, and 175mm." Some brands use shorter cranks "to compensate for a bike's low bottom bracket", and a low BB puts the crank's lowest point "even closer to the ground and ever more prone to crank strikes" | L. Branquinho, "What is the best crank length for off-road cycling?", road.cc, 2024-08-05, https://road.cc/offroad/content/feature/what-is-the-best-crank-length-for-off-road-cycling-15377 | B | Body | 2026-11-28 | Trade press. It also mentions 155 mm options. |
| F5 | "Shorter cranks are lighter, stiffer and lead to fewer pedal strikes off road". Tested at 155 mm. "You need to raise the saddle by the reduction in crank length – 15mm in this case" | D. Joyce (tester), "Review: Hope Technology Evo Crankset 155mm", Cycling UK / Cycle magazine, Feb/Mar 2025, https://www.cyclinguk.org/cycle-magazine/review-hope-technology-evo-crankset-155mm | B | Opening; verdict | 2026-11-28 | One product review. Use only for "shorter cranks exist and are used for clearance", not for a product's numbers. |
| F6 | Lower BBs make pedal strikes more likely: "an obvious advantage off road, particularly with the lower bottom brackets people like now" | Same as F5 | B | Body | 2026-11-28 | Qualitative |
| F7 | Two-piece cranks: "Splines are keyed, and left arm will only install 180 degrees opposite of right arm." | "Crank Removal and Installation: Two-Piece Compression Slotted", Park Tool, https://www.parktool.com/en-us/blog/repair-help/crank-removal-and-installation-two-piece-compression-slotted | B | Crank Installation, step 3 | 2026-11-28 | One crank type. A search also showed Park Tool's three-piece guide ("points directly opposite"); that page wasn't opened. |
| F8 | In a simulated XCO race, 22 competitive XCO athletes self-selected mean cadences of 111 ± 12 rpm (10 s effort), 100 ± 8 (30 s), 91 ± 6 (60 s) and 84 ± 5 rpm (300 s). The introduction cites ~80 rpm as the most economical cadence for submaximal work (from prior literature) | P. Schneeweiss et al., "Cycling Performance in Short-term Efforts: Laboratory and Field-Based Data in XCO Athletes", *Sports Medicine International Open* 2020;4(1):E19–E26, doi:10.1055/a-1101-5750, https://pmc.ncbi.nlm.nih.gov/articles/PMC7101247 | A | Table 2; Introduction | 2026-11-28 | Race efforts on an XCO course, not slow technical climbing. Cadence in technical sections isn't reported. |
| F9 | Fox's starting point: "set sag for your fork or rear shock to 25% of available travel." Sag is the measured travel used, divided by "the total available travel of your shock or fork" | "Measuring & Setting Sag", FOX owner's manual, https://tech.ridefox.com/fox_tech_center/owners_manuals/012/Content/Rear_Shocks/Measuring_Sag.html | B | Page body | 2026-11-28 | One manufacturer's starting point. It does **not** say how far the BB drops: that depends on the frame's kinematics. |
| F10 | "Prevent rock strikes by planning where you pedal on your way through rough terrain", and "work on timing your pedal stroke to avoid jarring encounters with obstacles" | "Boost your skills for technical trail climbs", Trek Bicycle (video advice credited to Pinkbike's Christina Chappetta), https://www.trekbikes.com/us/en_US/boost-your-skills-for-technical-trail-climbs/ | B | "When not to pedal" | 2026-11-28 | Context only: it shows that pedal timing is a real concern. The lesson must not turn it into advice. |
| F11 | Mechanical engineers "design, develop, build, and test mechanical and thermal sensors and devices"; median pay $104,110 per year (May 2025); typical entry: bachelor's degree | "Mechanical Engineers", Occupational Outlook Handbook, U.S. Bureau of Labor Statistics, https://www.bls.gov/ooh/architecture-and-engineering/mechanical-engineers.htm | A | Summary | 2026-11-28 | National US figures; not specific to the bike industry |

**Couldn't be used (recorded per the guidelines):**
- Pinkbike, "Hope say their super short 155 mm cranks…": 403.
- Wahoo circumference chart: 403.
- Marin 2025 Alpine Trail geometry: 429 twice.
- geometrygeeks.bike Marin table: the values came back garbled, so not used.
- SRAM career listings: 404.
- Cannondale Greenhouse board: listed only sales and support roles.
- Forum figures (e.g. "10 mm shorter crank ≈ 10 mm more clearance"): Tier C, so ideas only.

## 6. Modeling assumptions

| # | Assumption | What it simplifies | Why it's reasonable | Based on facts |
|---|---|---|---|---|
| A1 | Track the **pedal spindle** (the centre of the pedal axle) as a point on a circle of radius L around the BB | It ignores pedal thickness and the shoe | Crank length is measured to the spindle. The thickness of the pedal body can be treated as an extra margin in an extension question. | F4, F7 |
| A2 | Height above flat ground: h(θ) = H + L cos θ, where θ is the crank angle from straight up (12 o'clock), moving in the pedalling direction | It treats the ground as flat and level, with the bike upright (no lean, no climb angle) | It isolates the trig. Slope and lean are left out and stated as left out. | F1, F2 |
| A3 | **Constant cadence** c, so θ = 2πct/60 and the period is T = 60/c s | Real cadence varies through a stroke and from stroke to stroke | It's the standard idealization of uniform circular motion | F8 |
| A4 | **Sagged BB height = static height − 20 mm** (a classroom value) | Real BB drop at sag depends on the travel, the suspension's leverage and the sag setting | Static heights are explicitly "lower" once the bike sags (F2). With a 25 % sag starting point (F9), a drop of a few centimetres is plausible. **This is labelled an assumption, not a measured figure.** | F2, F9 |
| A5 | The rock is a **strike line** at a fixed height R. A pedal "strikes" if h < R while the rock is under it, and the forward position of the pedal is ignored | It reduces a 3-D obstacle to a height threshold over a time window | It keeps the inverse-trig question clean. The simplification is stated on screen. | F2, F4 |
| A6 | Left pedal: h_L(t) = h_R(t − T/2) | It assumes ideal 180° cranks | It's the mechanical fact (F7), written as a phase shift | F7 |
| A7 | The test climb's cadence is 60 rpm (slow, technical), with variants at 80 and 90 rpm | No source gives cadence in technical sections | It's below the XCO race efforts in F8 (84–111 rpm) and near the ~80 rpm economy figure. It's labelled a classroom value. | F8 |

**The proposed classroom numbers (nice values that keep real proportions):**
- Static BB height H₀ = **340 mm** (inside the 330–356 mm band from F1–F3).
- Sagged H = **320 mm** (A4).
- Crank L = **170 mm** (F4), with **165 mm** and **160 mm** comparisons (shorter options, F4 and F5).
- Cadence **60 rpm**, so T = **1 s**. Variants: 80 rpm → T = 0.75 s, and 90 rpm → T = 2/3 s.
- Rock strike line R = **235 mm**.

Checked by computation (python3, 2026-11-28):

| Quantity | Value |
|---|---|
| Right pedal, sagged | h_R(t) = 320 + 170 cos(2πt) mm (t in s; t = 0 is the right pedal at 12 o'clock) |
| Range | 150 to 490 mm |
| Left pedal | h_L(t) = 320 + 170 cos(2π(t − 0.5)) = 320 − 170 cos(2πt) |
| Strike angle | 320 + 170 cos θ = 235 gives cos θ = −1/2, so θ = 2π/3 or 4π/3 (120° and 240°) |
| Right pedal below the rock | t ∈ (1/3, 2/3) s each revolution: **1/3 of every stroke** |
| Left pedal below the rock | t ∈ (5/6, 7/6) s (mod 1) |
| **Both pedals clear** | t ∈ (1/6, 1/3) ∪ (2/3, 5/6) s: **1/3 of the time** |
| Static (unsagged, H = 340) | cos θ = −105/170, θ ≈ 128.14°; the right pedal is low **≈ 28.8 %** of each stroke |
| Shorter cranks (sagged H = 320) | 165 mm: θ ≈ 121.01°, low ≈ 32.8 %, lowest point 155 mm. 160 mm: θ ≈ 122.09°, low ≈ 32.2 %, lowest point 160 mm. Shorter cranks gain clearance only modestly. |

The danger fractions come from fraction = (2π − 2 arccos((R − H)/L)) / 2π:
- 170 mm: 0.3333
- 165 mm: 0.3277
- 160 mm: 0.3217

So the time spent below the rock falls only slightly as the crank shortens, while the lowest point rises 5 mm for every 5 mm of crank. That's a good discussion point.

## 7. Fictional elements

All shown to students labelled **"Fictional"**:
- **The company:** "Switchback Geometry Works", a fictional bike company. Rename it if you prefer, but it must not resemble a real brand.
- **The test rider:** "Rae Okafor" (they/them), a fictional test rider.
- **The test climb:** "Ledge Line", a fictional climb.
- **The test bike:** "Model T-140", a fictional bike. Its numbers are the classroom values in §6, not any real bike's geometry.
- **The pedal-height trace:** a fictional "crank-angle logger" trace, used for `write-from-graph`. It is generated from the model, never real rider data.

## 8. Careers

| Career | What they do | Math connection | Source |
|---|---|---|---|
| Mechanical engineer (including bicycle frame and component design) | Design, develop, build and test mechanical devices. Median pay $104,110 (May 2025). | Geometry and kinematics as functions of angle; periodic loads in testing | F11 (BLS, Tier A) |
| Bike-industry design engineer | Bike companies post design-engineering roles for frames and components (CAD, testing) | Frame geometry such as BB height, and clearance calculations | **Not verified today:** the listings found by search (Cannondale, SRAM, Seven Cycles) were closed, removed or not opened. Re-source before naming a company. |

## 9. Events and industry examples

- **XCO (Olympic cross-country) racing:** the setting of the F8 cadence study. Name it as context only.
- **The industry trend toward shorter cranks and lower BBs:** documented by trade press (F3, F4, F5). Name the outlets as sources only, with no products shown as the lab's own.

## 10. Required disclaimers

The exact wording, for the lesson to show (and check-site to enforce):

1. "The Switchback Geometry Works team, the test rider, the Ledge Line climb, the T-140 bike and all its numbers are fictional."
2. "This is a simplified model: it tracks the pedal axle as a point on a circle over flat ground, at a steady cadence, and treats the rock as a height line. Real pedal clearance also depends on pedal thickness, lean, terrain, suspension movement and rider input."
3. "Nothing here is riding, bike-setup or fitting advice. The crank lengths, heights and cadences are classroom numbers, not recommendations."
4. "Real organizations and publications are named as context only, not affiliation."

## 11. Open questions for the owner

1. **Approve the concept?** Pedal clearance ("Crank Clearance Lab"), with the rolling valve stem as a short contrast in Lesson 2, or pick another candidate from §3.
2. **Name:** keep "Crank Clearance Lab", or choose another (e.g. "Strike Zone", "Clear the Ledge")? Also the fictional company name.
3. **Units:** mm and seconds throughout (as here), or inches for US students?
4. **Sag:** is the 20 mm classroom drop (A4) acceptable as a labelled assumption, or should sag be left out and the midline varied only by static BB height?
5. **Careers:** should a specific bike-industry design-engineer listing be re-sourced before authoring, or is BLS enough?
