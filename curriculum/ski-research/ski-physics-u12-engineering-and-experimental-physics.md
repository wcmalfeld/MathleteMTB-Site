---
slug: ski-physics-u12-engineering-and-experimental-physics
sport: ski
stage: research
status: approved
approved_by: owner
approved_on: 2026-12-17
approval_note: 'Approved in chat (Gate A): "approve all 11 concepts, use Cinder Peak", in answer to the summary listing the recommended concept for each unit. The recommended concept is approved, set at Cinder Peak (the fictional mountain and terrain park of Soft Landings).'
---

# Research brief: Mathlete Ski, Physics Unit 12, Engineering, Experimental Physics, and the Future of Skiing

> Rules: `curriculum/workflow.md` (gates) and `curriculum/source-guidelines.md` (sources, facts vs assumptions), plus `curriculum/ski-research/README.md` (areas, source examples and limits). Written 2026-12-16 for the Ski Physics course (`product-specs/skiPhysicsCourse.md` §3: "Capstone: Design a Better Terrain-Park Jump"; park and freeride first, owner's request of 2026-12-10). The owner was away; every decision is left open in §11.

## 1. Scope

- **Course and unit:** Physics, Unit 12: Engineering, Experimental Physics, and the Future of MTB (`curriculum/course-map/physics.md`). On Ski pages the unit reads **"Engineering, Experimental Physics, and the Future of Skiing"**, with the question *"Can you use physics to make a real skiing problem better, and prove it?"* (`content/classes/sport-text.mjs`, `phys1.u.engineering-and-design`). It's the course's capstone.
- **Topics and their skills to exercise:**

| Topic (id) | Skills | Ski hook (classroom scenario, `sport-hooks.mjs`) |
|---|---|---|
| Experiments and Uncertainty (`phys1.experimental-design`) | `controlled-experiment` (a controlled experiment with a clear test and repeats); `propagate-uncertainty` (uncertainty in a calculated result); `linearize` (linearize data to find a relationship); `evaluate-claims` (judge a claim by its evidence and uncertainty) | testing whether a wax makes skis faster |
| Models and Their Limits (`phys1.models-and-limits`) | `assumptions` (name a model's assumptions); `model-fit` (is the model good enough for this question?); `improve-model` (propose an improvement and predict its effect) | a frictionless-slope model on a short steep pitch vs a long flat run-out |
| The Engineering Design Process (`phys1.engineering-design`) | `criteria-constraints`; `trade-offs`; `simulate` (test and refine a design with a simulation); `iterate` (improve a design through test and revision) | designing a terrain-park jump: enough air, a soft landing, the snow and space available |
| Capstone (`phys1.capstone`; MTB's title "Build a Better Mountain Bike") | `integrate` (three or more units on one problem); `analyze` (data and model results to compare options); `recommend` (a recommendation with evidence, reasoning and stated limits) | pick a real skiing problem and design a better solution |

- **Already covered in this sport by:** nothing yet. MTB has no Unit 12 lab either (all four topics are "nothing yet" for both sports).

## 2. Scenarios to avoid

- **Soft Landings (Ski Physics U5, built 2026-12-11)** already uses equivalent fall height (EFH) on a tabletop, and quotes the same research jump (Petrone et al.: F4–F8 of the U5 brief) as *context*. Its student *analyses* three given runs on one fixed jump (Tabletop 3: 20° kicker, 6 m deck, 30° landing dropping 4 m). The recommended capstone does what Soft Landings doesn't:
  - **design:** the student changes the jump (criteria, constraints, a snow budget) instead of reading one;
  - **experiment:** a test day with a speed trap, repeats, uncertainty and a fitted in-run line;
  - **data:** the research team's own measured table (F10) is the evidence a claim is judged against;
  - **iteration:** a design → simulate → build → measure → revise loop, with the model's limits found by comparing it with data.
  EFH itself is reused, not re-taught; the capstone assumes Unit 5.
- **Planned Ski Lab tool "Kicker Air Time"** (Slope Physics, `used-concepts.md`): the capstone computes flight as one step of a simulation, not as its subject. Same question as in the U5 brief (§11).
- **Planned Ski Physics U2 "Landing Zone"** (projectile flight onto a sloped landing, plan §3) and **U4 "Halfpipe"**: not yet researched or built. The capstone *integrates* those units; if they're built first, it should reuse their models rather than repeat their lessons.
- **MTB jump labs** (Jump Lab, Jump Trajectory Lab, Trail Dynamics Lab, Frame by Frame: jumps are MTB's "heavily used" concept): all are about the *flight* of a fixed jump. None designs a jump, runs an experiment or tests a claim. And the EFH research is about snow-park jumps (F1–F3), so skiing is its native home.
- **The runner-up (snow glide test)** is close to the parallel Ski U3 brief (Forces, plan concept "Glide: friction on snow"), being researched at the same time. §3 says why it was still scored.

## 3. Candidate applications (at least five)

Candidates 1, 2 and 3 come from the "Not yet used" list (terrain-park feature design: jump shaping and sizing; wax and snow temperature; snowmaking water and energy use). Areas: 6, 2, 3, 1, 2/8 and 4, so six of the eight.

**Pass 1 (quick check, every candidate):**

| # | Application (what the student does) | Area | Skills it exercises | Grounding found in pass 1 | Repetition risk |
|---|---|---|---|---|---|
| 1 | **Better Jump:** the park's design engineer redesigns a tabletop so no landing is harder than a set EFH over the whole range of in-run speeds, under constraints (snowcat angle limit, snow budget, footprint). They run a design simulation, iterate, then "build" it and run a test day: a photo-gate speed trap, repeats from marked start points, an in-run line fitted to v² vs start distance, the uncertainty of each EFH, and a check of the research team's own claim against its measured data. | 6 terrain parks | all 14: design, simulate, iterate, trade-offs; controlled test, propagation, linearizing, claims; assumptions, fit, improvement; Units 2, 4 and 5 (plus 3's friction) integrated | **Tier A:** Petrone et al. 2017 (designed, built, surveyed and tested a constant-EFH jump, with a data table); Moore & Hubbard 2018 (*JOSS*: an open design tool with four inputs); Levy et al. 2015 (cited) | EFH is "used once" (Soft Landings), from a new angle (design and experiment); jumps are heavily used on MTB (flight only) |
| 2 | **Glide Test:** a race team's service tech designs a fair test of two (fictional) ski preparations: a timed run with gates, a control ski interlaced, repeats, matched skiers, then splits → speeds → an acceleration and an effective friction coefficient, with uncertainty; judge the claim "prep B is faster" | 2 equipment / 4 racing | controlled experiment, repeats, uncertainty, linearize (distance vs time², or v² vs distance), claims; forces, energy, kinematics integrated; design only of the *test* | **Tier A:** Coupe & Spells 2009 (*Sports Engineering*, wax glide-test method); Lemmettylä et al. 2021 (*Frontiers*, skitester precision 0.6–1.1%) | "wax and snow temperature" is not yet used; close to the parallel U3 "Glide" (snow friction) brief; wax advice is a Ski limit |
| 3 | **Snow Budget:** a resort's mountain-ops engineer audits snowmaking for a new park: energy per cubic metre of snow (by gun type and temperature), pump power, the latent heat of freezing, and trade-offs between upgrades, framed by the snow-season future | 3 mountain operations / 8 industry | energy, power, thermal, trade-offs, criteria; uncertainty from the wide published range; weak on experiment | Tier A: Rixen et al. 2011 (*Mountain Research and Development*, 1.5–9 kWh per m³, search snippet only); Tier A/B: FIS technical-snow guide (0.6–2 kWh/m³ by gun, snippet only) | "snowmaking water and energy use" not yet used; overlaps the planned Ski Lab tool "Snowmaking Planner" |
| 4 | **Snow Line:** read a long snowpack record (April 1 snow water equivalent), fit a trend with its uncertainty, judge claims about shorter seasons, and discuss what the model leaves out | 1 snow science | linearize, evaluate claims, uncertainty, model limits; **no physics from three units** (it's statistics) | **Tier A:** EPA Climate Change Indicators: Snowpack (1955–2023, NRCS data) | not used; strong fit to "the Future of Skiing", weak fit to the capstone skills |
| 5 | **Helmet Drop Test:** impulse and peak deceleration in a snow-sport helmet test, judging two (fictional) helmets against a standard's limits | 2 equipment / 8 industry | impulse, uncertainty, controlled test, claims | Weak: ASTM F2040 and EN 1077 are paywalled; speeds (6.2 m/s, 5.42 m/s) and limits seen only in a standards-preview snippet and a manufacturer's help page | not used; reads as equipment ratings, a Ski limit; MTB U5 risk noted |
| 6 | **Timing Gate:** how sure is a race result? FIS timing resolution, photocells, truncation to 1/100 s, a tie, speed traps and uncertainty in a split | 4 racing | uncertainty, controlled test, claims; physics integration thin | Tier A: FIS Alpine timing booklets (resolution and truncation rules, from search snippets) | Ski: not used; timing and splits are heavily used on MTB (Split Report, Enduro Race Intelligence) |

**Scores** (1–5 each):

| # | Math is necessary | Real grounding | Low repetition | Engaging | Feasible | Total /25 |
|---|---|---|---|---|---|---|
| 1 | 5 | 5 | 3 | 5 | 5 | **23** |
| 2 | 5 | 4 | 4 | 4 | 4 | **21** |
| 3 | 4 | 3 | 4 | 3 | 4 | 18 |
| 4 | 2 | 5 | 5 | 3 | 4 | 19 |
| 5 | 4 | 2 | 4 | 3 | 4 | 17 |
| 6 | 3 | 4 | 3 | 4 | 5 | 19 |

Notes on scores: #1 loses on repetition because EFH and this research jump are already in Soft Landings; it gains everywhere else because the research is literally a design, build and test of a ski-park jump, with a table of measured data and a published open design tool. #2's grounding is Tier A for the *method* but has no open data table; Ski's own hook for `experimental-design` is a wax test, so it fits that topic best of all.

**Pass 2:** candidates 1 and 2.

Why the others were set aside:
- **#3 Snow Budget:** the published energy figures span 0.6 to 9 kWh/m³ depending on the source, gun and temperature, and the peer-reviewed figure was seen only in a snippet; no experiment for the `experimental-design` skills; overlaps the planned "Snowmaking Planner" tool. A better home is Ski U9 (Thermal).
- **#4 Snow Line:** strong Tier A data, but it's a statistics problem; it can't meet `integrate` (three physics units). Kept as an optional "future of skiing" panel (§4, F17).
- **#5 Helmet Drop Test:** the standards are paywalled and it reads as an equipment rating, which the Ski limits rule out (as in the U5 brief).
- **#6 Timing Gate:** good for uncertainty, thin on physics, and race timing is MTB's heavily used concept. Its idea (a speed trap's uncertainty) is folded into #1's test day.

## 4. Recommended application

**Better Jump.** The student is the design engineer for a fictional resort's terrain park. The crew lead's brief: *"Build us a medium jump where no landing, from any start the in-run allows, is harder than our design limit, with the snow we've got. Then prove it works."* The central question is the unit's: **can you use physics to make a real skiing problem better, and prove it?**

It's the strongest option because the real research *is* this project: engineers designed a jump to a fixed EFH, built it with a snowcat guided by poles, surveyed it, tested it with instrumented runs, compared the measurements with the prediction and named the errors (F3–F14). The same group published an open design tool whose four inputs are exactly a design problem's criteria and constraints (F15–F16). And it closes the course's park thread (Units 2, 4 and 5).

How it covers every topic:

- **The Engineering Design Process:**
  - `criteria-constraints`: the criterion is EFH at or below a design value for every landing (F3, F4); the constraints are the snowcat's landing-angle limit (F5), the snow budget (F7, F16) and the maximum in-run length, which caps the speed (F15).
  - `simulate`: a design bench (sliders: takeoff angle, deck length, landing angle and length, in-run length) that flies the skier at every possible speed and plots EFH against landing distance.
  - `trade-offs`: three straight-line designs compared on peak EFH, snow budget and airtime, plus the research's curved constant-EFH shape as a reference (F3).
  - `iterate`: test day finds a gap (A9); the student revises the design and re-tests.
- **Experiments and Uncertainty:**
  - `controlled-experiment`: the test-day plan: marked start points at fixed intervals (F9), one test skier, no "pop" or spin at takeoff (F9), repeats per start point, a speed trap at the lip (F8).
  - `propagate-uncertainty`: speed from a 1 m gate pair (v = d/t), then EFH ∝ v⊥², so its relative uncertainty doubles; and the landing-distance uncertainty from two observers (F11).
  - `linearize`: v² against start distance up the in-run is a straight line in the friction model; its slope gives the in-run's effective acceleration and a friction estimate (A4, F18 for scale).
  - `evaluate-claims`: the research team's claim, "designed jump surfaces that embody low values of EFH are practical to build and … perform as predicted" (F14), judged against their own 15 measured runs (F10–F11) and their stated error sources (F12–F13).
- **Models and Their Limits:**
  - `assumptions`: point mass, no drag, no friction on the landing, no pop (Units 2 and 5's models).
  - `model-fit`: the friction-free in-run model against the test-day speeds (it overshoots more at long in-runs); the measured jump against the design (max 0.2 m off, F7).
  - `improve-model`: add friction and then drag to the in-run (the design tool includes both, F16), and predict the effect on the top speed and the landing it needs.
- **Capstone:**
  - `integrate`: kinematics (flight, U2), energy (in-run speed from height with friction, U4), momentum and impulse (EFH and impact, U5), plus forces (friction on the in-run, U3).
  - `analyze`: compare the designs from model results and test data.
  - `recommend`: a one-page **Design Review** (the artifact): the chosen design, its evidence, its uncertainty and its stated limits.
- **"The Future of Skiing" (optional panel):** the research group's point that most US resorts' jumps are built from experience rather than design (F15), and the snow budget as a resource, with one Tier A line on the West's declining April snowpack (F17). It's a short reflection only; nothing in it is modelled as a cause.

**What's new compared with Soft Landings:** Soft Landings asks *why* one landing hurt. Better Jump asks the student to *change* the jump, test it like the researchers did, and decide whether the claim "it works" holds up within uncertainty.

## 5. Verified facts

| # | Claim (exact, with units) | Source (title, organization, URL) | Tier | Where in the source | Accessed | Scope / limits |
|---|---|---|---|---|---|---|
| F1 | EFH is "defined as the kinetic energy associated with the landing velocity component perpendicular to the landing surface divided by mg, where m is the jumper mass and g is the acceleration of gravity" | Moore J.K., Hubbard M., "skijumpdesign: A Ski Jump Design Tool for Specified Equivalent Fall Height", *Journal of Open Source Software* 3(28), 818 (2018), https://joss.theoj.org/papers/10.21105/joss.00818.pdf | A (peer-reviewed software paper, CC-BY) | p. 1, Summary | 2026-12-16 | definition; the same as F1 of the U5 brief |
| F2 | Petrone N., Cognolato M., McNeil J.A., Hubbard M. (2017), "Designing, building, measuring, and testing a constant equivalent fall height terrain park jump", *Sports Engineering* 20(4), 283–292, doi:10.1007/s12283-017-0253-y | cited in the source of F1 (same page) | A (citation) | p. 3, References | 2026-12-16 | the citation only; the article was read as its arXiv preprint (F3 onward). Closes the U5 brief's "journal version" question |
| F3 | The landing design approach "is based on shaping the landing surface so the perpendicular component of landing velocity (and thus impact landing energy and EFH) is controlled to be relatively small everywhere impact is possible" | same source as F1 | A | p. 1, Summary | 2026-12-16 | the design principle |
| F4 | "For this proof-of-principle experiment we designed a medium-sized constant EFH jump of about 14 m (horizontal) length, with a takeoff angle of 10∘ and a constant EFH of 0.5 m." | Petrone et al., arXiv:1611.04448 (preprint of F2), read at https://ar5iv.labs.arxiv.org/html/1611.04448 | A (preprint of a peer-reviewed article, F2) | Sec. II.A, Calculation of Landing Surface Shape | 2026-12-16 | one research jump |
| F5 | Parent slope "approximately constant … of 17∘"; the design was tuned until the landing "intersected the parent slope at around 14 m and the angle of the landing surface at that point was less than 30∘ (assumed to be the practical limit for the snowcat)" | same source as F4 | A | Sec. II.A | 2026-12-16 | this site and build; 30° is the authors' assumed limit, not a standard |
| F6 | The landing was "constructed by the resort staff in about 12 passes using a Prinoth snow groomer", guided by slalom poles "at 2 m intervals" with the design height marked with tape; "For safety reasons it was constructed in the late afternoon after the ski resort was closed to patrons."; "The entire jump was constructed in about three hours" | same source as F4 | A | Sec. II.B, Construction | 2026-12-16 | context; the groomer brand is named only as the paper names it, never as one of the lab's |
| F7 | The jump "comprised an approximate volume 100 m³ of snow above the parent surface"; the surveyed profile (a "Park Profiler" measuring inclination and distance) matched the design "with maximum differences of approximately 0.2 m"; the profiler's distance read "a systematic underestimation … by about 3%", which was corrected | same source as F4 | A | Sec. II.B; Sec. II.C, Measurement of the Jump Profile | 2026-12-16 | this build |
| F8 | "The take off velocity was recorded by two MICROGATE POLIFEMO photo-gates spanning 1 m distance, placed at the last portion of the takeoff ramp." Accelerometer data "were acquired at 5 kHz"; the added mass "was about 3 kg" | same source as F4 | A | Sec. III, Impact Behavior of the Jump | 2026-12-16 | instruments named as the paper names them; the gates' timing resolution is not given (§11) |
| F9 | "jumpers were instructed not to "pop" (jump) or rotate at takeoff"; "Starting points were varied from 10 m to 40 m up the run-in"; marked "at 5 m intervals"; "A total of 21 instrumented jumps were made; 6 on Day 1 of testing and 15 on Day 2", and only Day 2 was analysed after an accelerometer failed on Day 1 | same source as F4 | A | Sec. III | 2026-12-16 | the test protocol; the test rider was a snowboarder (F13) |
| F10 | Table I (Day 2): landing distances and measured EFH (m): 2-1 6.3/0.49; 2-2 6.0/0.50; 2-3 5.9/0.50; 2-4 2.9/0.51; 2-5 2.9/0.65; 2-6 3.0/0.48; 2-7 1.4/0.42; 2-8 1.5/0.36; 2-9 1.5/0.48; 2-10 9.4/0.40; 2-11 9.3/0.33; 2-12 10.1/0.40; 2-13 11.5/0.40; 2-14 11.6/0.51; 2-15 12.6/0.59; with the deviation from the predicted EFH per run (0.06–0.37 m) | same source as F4 | A | Sec. IV, Results, Table I | 2026-12-16 | real measured data; takeoff speeds are **not** in the table |
| F11 | "The average magnitude of the deviation of the experimental from the theoretically predicted EFH values is 0.17 m. The error in the jump distance was estimated to be about 0.2 m based on variations in the visual observations of the jump distance made by the two observers." Landing lines were marked "at 2 m intervals" and each jump filmed at 50 fps | same source as F4 | A | Sec. IV; Sec. III | 2026-12-16 | |
| F12 | Measuring with all acceleration components gives "a systematic over-estimation of EFH", "a systematic offset of approximately 2μ ≃ 12%, using an estimated friction coefficient of μ ≃ 0.06" | same source as F4 | A | Sec. IV | 2026-12-16 | a systematic error; closes the U5 brief's unquoted friction item |
| F13 | "Typical impact times were in the range 0.20 - 0.30 s"; the test was of "a snowboarder landing" | same source as F4 | A | Sec. VI, Summary and Conclusions; Sec. III | 2026-12-16 | closes the U5 brief's unverified impact time |
| F14 | Conclusion: "this experiment presents compelling evidence that designed jump surfaces that embody low values of EFH are practical to build and, once built, perform as predicted in limiting landing impact"; improvements named: a lighter data pack ("which influenced the rider's posture"), "a more accurate method of determining the landing location", and "differential GPS to guide the snow grooming machine"; "for larger jumps whose height above the parent slope may exceed 2 m, an alternative method will be required" | same source as F4 | A | Sec. VI | 2026-12-16 | the claim students evaluate, and the authors' own limits |
| F15 | "Today more than 95% of US ski resorts have such jumps but these rarely, if ever, involve formal or detailed design or engineering"; the online tool lets "a relatively unskilled user (e.g. a terrain park manager at a ski resort)" design a jump from four slider inputs: parent slope angle, maximum approach length (the jumper "reaches a theoretical maximum speed at the end of this approach"), takeoff angle and equivalent fall height | same source as F1 | A | pp. 1–2, Summary | 2026-12-16 | the authors' statement (no figure source in the paper); the tool is context, not endorsed |
| F16 | Outputs: "a graphical display of the total jump surface shape, a table of numerical characteristic results, and a downloadable file describing the jump surface shape"; the example screenshot's output table lists max takeoff speed, max flight time, max flight distance, max flight height above snow and "Snow Budget". The library's documented default skier is `Skier(mass=75.0, area=0.34, drag_coeff=0.821, friction_coeff=0.03, …)`, and its snow budget is "the area between the parent slope and jump curve" in m² | same source as F1 (outputs, Fig. 1); skijumpdesign API documentation, https://skijumpdesign.readthedocs.io/en/latest/api.html (defaults, snow budget) | A (paper); B (software documentation) | p. 2, Fig. 1; API: `skiers.Skier`, `functions.snow_budget` | 2026-12-16 | the defaults are a program's settings, not measurements; use only as "the design tool's default" |
| F17 | "From 1955 to 2023, April snowpack declined at 81 percent of the sites measured"; "The average change across all sites amounts to about an 18 percent decline"; data from USDA NRCS | U.S. EPA, *Climate Change Indicators: Snowpack*, January 2025 snapshot, https://19january2025snapshot.epa.gov/climate-indicators/climate-change-indicators-snowpack | A | Key Points | 2026-12-16 | the western US; the live epa.gov page returned 404, so this is EPA's official archive. Optional panel only |
| F18 (method) | Glide-test method on artificial snow: two skiers on a 50 m course, one a control on unwaxed skis; "Timing gates allowed split times to be measured"; "Five runs were conducted for each ski preparation, interlaced with control runs"; recommendations: a longer course, closer matching of skier masses and ski sizes, "timing systems accurate to 0.001 s", a start 3 m above the first gate | Coupe R.C., Spells S.J., "Towards a methodology for comparing the effectiveness of different alpine ski waxes", *Sports Engineering* 12(2), 55–62 (2009), abstract at https://www.sponet.de/sponet/Record/4018822?lng=en | A (abstract) | Abstract | 2026-12-16 | the abstract only. Used by #1 for the gate-timing assumption (A6), and by #2 |
| F19 (runner-up) | A custom skitester's glide measurements distinguished skis "with a relative variation of 0.6–1.1%"; "However, the track preparation process caused variation"; field testing is usually "subjective feelings of glide or … parallel gliding", affected by the tester's body mass and frontal area, wind, air and snow temperature and track deformation | Lemmettylä T., Heikkinen T., Ohtonen O., Lindinger S., Linnamo V., "The Development and Precision of a Custom-Made Skitester", *Frontiers in Mechanical Engineering* 7 (2021), https://www.frontiersin.org/articles/10.3389/fmech.2021.661947 | A | Abstract; Introduction | 2026-12-16 | cross-country skis, a machine tester |
| F20 (runner-up) | Coupe & Spells found "Unwaxed skis produced similar run times to waxed skis for the complete course" | same source as F18 | A | Abstract | 2026-12-16 | one indoor study; never a wax recommendation |

## 6. Modeling assumptions

| # | Assumption | What it simplifies | Why it's reasonable | Based on facts |
|---|---|---|---|---|
| A1 | The skier is a point mass; landing severity is EFH from the perpendicular velocity component (Unit 5's model) | body, skis, snow give | The research's own definition | F1, F3 |
| A2 | Flight with no drag, g = 9.8 m/s² | real flight | Course rule; the design tool does include drag, and that's the `improve-model` step | F16 |
| A3 | The student's designs are straight-line tabletops (takeoff, deck, landing, flat run-out) set by four or five sliders; the research's curved constant-EFH landing is shown as a reference shape, computed by the model, not drawn by hand | the curved surface (an ODE) | Straight lines keep the simulation in the kit's kinematics; the comparison shows why the research curves the landing | F3, F4 |
| A4 | In-run speed from energy: v² = 2gL(sin θ − μ cos θ) for start distance L on a slope θ, with drag added only in the "improve the model" step | the real in-run (transitions, wind) | It's linear in L, so plotting v² against L gives a line whose slope gives μ. The tool's default μ = 0.03 (F16) and the paper's μ ≈ 0.06 (F12) give two research-scale values | F9, F12, F16 |
| A5 | The test day's runs are **simulated** from the model plus labelled random scatter, at the research protocol's start points (10–40 m every 5 m, F9), with repeats | real data | Real takeoff speeds aren't published (F10); the real table (F10) is used separately as real data for `evaluate-claims` | F9, F10 |
| A6 | The speed trap: two gates 1.000 m apart (F8); classroom timing uncertainty ±0.001 s and gate-spacing uncertainty ±0.005 m, labelled classroom values | the instrument | F18's recommended 0.001 s timing gives the scale; the real gates' resolution isn't verified (§11) | F8, F18 |
| A7 | Snow budget = the cross-section area between the run-out line and the jump surface (m²), times a fixed width for a volume | the 3D shape | The design tool uses the same cross-section measure | F7, F16 |
| A8 | The design limit is a park's chosen EFH (0.5 m, as in the research jump) and the landing-angle limit 30° (the research's snowcat limit) | real design standards | Both are the research's own values, not a safety standard; stated as "this park's design choice" | F4, F5 |
| A9 | The test day reveals a model gap: the friction-free in-run predicts faster takeoffs than measured, so the first design's landing is longer than needed (or, with an "improved" design, a new start point overshoots); the student revises | the real story | Mirrors the research's own model-vs-measurement comparison | F11, F12 |

**Proposed classroom numbers** (the author recomputes every one; checked here in Node, point mass, no drag, straight lines, script in the scratchpad):

| Quantity | Value | Basis |
|---|---|---|
| skier | 75 kg (with skis) | F16's default mass; near the U5 lab's 70 + 5 kg |
| in-run | parent slope 17°, start points 10–40 m every 5 m | F5, F9 |
| in-run speed at the lip (μ = 0 / 0.03 / 0.06) | 10 m: 7.57 / 7.19 / 6.79 m/s; 40 m: 15.14 / 14.38 / 13.57 m/s | A4 (computed) |
| starting design | Soft Landings' Tabletop 3 (20°, 6 m deck, 30° landing dropping 4 m) if the owner wants a sequel (§11) | Soft Landings spec A5 |
| design limit | EFH ≤ 0.5 m everywhere | F4 |
| speed trap | 1.000 m ± 0.005 m, t ≈ 0.100 s ± 0.001 s → v = 10.0 m/s ± 1.5%, EFH ± about 3% | A6 (computed) |

What the sweep showed (Tabletop 3, takeoffs 6–13 m/s): deck landings 0.22–0.48 m EFH, the landing slope 0.40 m at 10 m/s, then 4.7–5.0 m on the flat from 11 m/s. Shortening the deck and lowering the kicker (15°, 4 m deck) softens the deck landings (0.12–0.33 m) but brings the overshoot down to 10 m/s. **The design problem the student meets is therefore real:** with straight lines, the in-run's top speed (set by the start point, F15) has to land on the landing slope, which costs landing length and snow (A7). That trade-off is the lesson.

## 7. Fictional elements

- **The resort, park and jump:** a fictional park (Cinder Peak Terrain Park, if a sequel to Soft Landings is wanted; §11), its crew lead (they/them) and the test skier. Label: "Cinder Peak, its crew and its jumps are made up for this lesson. The design numbers are classroom numbers based on published terrain-park research, not a real jump."
- **The test-day runs:** simulated from the model with random scatter, labelled "simulated test data".
- **The real data:** the research team's Table I (F10) appears with its citation, labelled "real data from a published study", and is never mixed with the simulated runs.

## 8. Careers

| Career | What they do | Math connection | Source |
|---|---|---|---|
| Terrain park groomer (advanced) | "Executes building features from start to finish based on plans created in conjunction with management"; "Operate Snowcats equipment safely and efficiently" | Turning a design profile into snow; the research build used poles and taped heights (F6) | Aspen Skiing Company, *Terrain Park Groomer Advanced – Winter 25-26* (Snowmass), https://jobs.smartrecruiters.com/AspenSkiingCompany/744000069678225, accessed 2026-12-16 (a listing; it may close) |
| Mechanical engineer | "Design test control apparatus or equipment or develop procedures for testing products"; "Recommend design modifications to eliminate machine or system malfunctions" | Test procedures, design revision | O*NET OnLine, Mechanical Engineers 17-2141.00, https://www.onetonline.org/link/summary/17-2141.00, accessed 2026-12-16 |

## 9. Events and industry examples

- **The constant-EFH research jump** (F4–F14): designed, built, surveyed and tested on "the Antelao pitch at the San Vito ski resort in San Vito di Cadore, Italy" (same source as F4, Sec. II.B; also F6 of the U5 brief). Context, never affiliation.
- **skijumpdesign** (F15–F16): an open-source design tool from UC Davis (F1's author line; the paper is CC-BY). Named as a real engineering tool; the lab's bench is its own and never presented as the tool.
- **Snowpack records** (F17): as context for the optional "future of skiing" panel.

## 10. Required disclaimers

- **On every mission and the artifact:** "This lesson is physics and engineering practice, not instruction or safety advice. Real terrain-park features are designed, built, inspected and tested by trained park crews, with the park closed. Never build, test or ride a feature because of a calculation here."
- **On the design bench:** "The design limit here is this fictional park's choice, based on published research. It isn't a safety standard or a measure of what's safe for you."
- **On the test day:** "These runs are simulated. Real test jumps are done by research teams and park crews, with instruments, on closed terrain." (F6: the research jump was built after the resort closed.)
- **Where speeds appear:** "Speeds are model results, never targets."
- **Real data:** "Real data from Petrone et al. (2017); one jump, one test day, a snowboarder" (F9, F13).
- **Fiction label:** §7.
- **If the runner-up is chosen:** "This lesson is about how to test fairly. It doesn't say which wax or preparation to use. Skis are prepared by qualified technicians."

## 11. Open questions for the owner

1. **Pick the concept (Gate A):** Better Jump (recommended, 23/25) or Glide Test (runner-up, 21/25).
2. **A sequel to Soft Landings?** Should the capstone redesign Soft Landings' Tabletop 3 at Cinder Peak (continuity, like Glacier to Valley → Hot Rotor), or a new jump at a new fictional park?
3. **Order:** the capstone integrates Units 2 and 4, whose Ski labs ("Landing Zone", "Halfpipe") aren't built. Build those first, or let the capstone stand alone and link back later?
4. **"The Future of Skiing":** keep the optional snowpack panel (F17), drop it, or make it a larger part (for example a design constraint on snow)? The brief doesn't model any link between snowpack and jump design.
5. **Glide Test vs Ski U3:** if U3's brief takes snow friction ("Glide"), the runner-up would overlap it; if the owner prefers it here, U3 should take a different angle.
6. **Kicker Air Time:** same question as the U5 brief: keep the planned Ski Lab tool separate?
7. **Not verified:**
   - **The photo-gates' timing resolution** (the paper names the model only, F8): no manufacturer page was opened. A6's ±0.001 s is a classroom value scaled from F18.
   - **Levy et al. (2015), the article itself:** paywalled (Springer redirect); only its citation is known (U5 brief F16; F1's reference list).
   - **ASTM STP 1582 (Hubbard, McNeil, Petrone, Cognolato 2015), tabletop vs constant-EFH comparison:** the ASTM store page was opened, but it carries a notice restricting AI use of ASTM content, so nothing from it is recorded as a fact. The same earlier comparison is described in Petrone et al. Sec. I ("compared an existing standard tabletop jump"), which can be used instead.
   - **McNeil, Hubbard & Swedberg (2012), "Designing tomorrow's snow park jump", *Sports Engineering* 15(1):1–20:** seen only as a citation in F1's reference list; not opened.
   - **The Swiss bfu's EFH limit of 1.5 m and the USTPC limit in Petrone's Fig. 8:** not read in a primary source.
   - **Candidate #2:** the sled-tribometer paper (*Tribology Letters* 2023, doi 10.1007/s11249-023-01781-w; 25 repeated runs, gate-averaged velocity) was downloaded as a PDF but couldn't be read here (no PDF text tool); the Springer page redirected to a login.
   - **Candidate #3:** snowmaking energy per m³ (Rixen et al. 2011, 1.5–9 kWh/m³; FIS technical-snow guide, 0.6–2 kWh/m³; Aigner et al. 2024, 281 GWh per season in Austria): search snippets only.
   - **Candidate #5:** ASTM F2040 (6.2 m/s flat anvil, 300 g) and EN 1077 (5.42 m/s, 250 g): a standards preview snippet and a manufacturer help page only.
   - **Candidate #6:** FIS timing (results truncated to 1/100 s; timers to 1/10,000 s): search snippets of FIS booklets, not opened.
   - **The test rider's gender** (Petrone's text uses "herself" once): not needed, and not used.
