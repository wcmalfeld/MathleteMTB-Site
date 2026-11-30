---
slug: precalculus-u5-trigonometric-functions-v2
sport: mtb
stage: research
status: proposed
approved_by:
approved_on:
approval_note:
previous: curriculum/mtb-research/precalculus-u5-trigonometric-functions.md
---

# Research brief: Mathlete MTB, Precalculus Unit 5, Trigonometric Functions (v2)

> Rules: `curriculum/workflow.md` (gates) and `curriculum/source-guidelines.md` (sources, facts vs assumptions), plus `curriculum/mtb-research/README.md` (areas, source examples and limits). Fill every section. Write "none found" rather than guessing.

**Why a v2:** the first brief (`precalculus-u5-trigonometric-functions.md`, Pedal Clearance) is `status: rejected`. The owner passed on it because "pedal clearance felt too fiddly". It stays in place. This brief starts over, sets the crank/pedal model aside as the central scenario, and looks for an application with fewer moving parts: one sinusoid whose four parameters can each be read straight off a year of real data.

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

- **Already covered in this sport by:** nothing yet. The course map shows MTB 0 of 41 Precalculus topics with a live activity. Precalculus isn't offered by Mathlete Ski, so there's no other sport's lab to treat as context.

## 2. Scenarios to avoid

From `mtb-research/used-concepts.md`, `lesson-library/index.md` and the rejected v1 brief:

- **Pedal Clearance (the rejected v1 concept).** The owner found it too fiddly. The crank-as-rotating-radius model is not used as the central scenario here, and none of its parts (BB height, crank length, pedal-strike thresholds) are carried over.
- **Gearing and drivetrain** (Gear Ratio Lab; Ride Systems Lab). Cadence and wheel rpm as rates. Not used.
- **Suspension, sag and damping** (Suspension & Systems Lab). Damped oscillation is the obvious "periodic" MTB idea and is already used. Not used.
- **Jump trajectories** (heavily used, including most Precalculus hooks). Not used.
- **Pump tracks, rollers and trail profiles** (heavily used). The course map's Periodic Functions hook ("bumps in a rhythm section") sits here; v1 already found no Tier A/B source for bump spacing. Not used.
- **Race timing and performance analytics** (heavily used). The recommended concept uses a real race only for *when* it happens (night laps, lights), never for times, splits or rider data.

## 3. Candidate applications (at least five)

Areas are from `mtb-research/README.md`. "Not yet used" items are from `used-concepts.md`.

**Pass 1 (quick check, every candidate):**

| # | Application (what the student does) | Area | Skills it exercises | Grounding found in pass 1 (tier, or "none found") | Repetition risk (what it's close to) |
|---|---|---|---|---|---|
| 1 | **Night Lap Planner:** on a fictional club's event crew, model a year of daylight at a real 24-hour race's location as a sinusoid, fit a second sinusoid to that place's monthly temperature normals, compare their phases, and use arcsin to find the dates a weekday ride or race lap needs lights. Optional extension: a handlebar light's throw on the ground, d = h·cot θ. | 4 racing and events, with 7 navigation and the outdoors | All 15. Strongest: model-periodic, write-from-graph, amplitude, period, frequency, midline, phase-shift, combine-shifts, evaluate-inverse, restricted-domains, solve-trig-equations. other-trig-graphs via the light-throw extension | Yes. NOAA Solar Calculator method (A); NOAA NCEI 1991–2020 climate normals (A); Epic Rides' own event page for 24 Hours in the Old Pueblo, including its lights rule (A, organizer) | Low. "Lighting for night riding" and "weather and trail conditions" are both **not yet used** |
| 2 | **Trail counter seasons:** a land agency's automated counter shows monthly passes rising and falling through the year (and a weekend spike each week); model the annual cycle and find the months above a crowding threshold | 6 parks and operations | identify-periodic (two periods: week and year), model-periodic, write-from-graph, amplitude, period, midline, phase-shift, solve-trig-equations | Yes. Indiana DNR trail count analysis, Connecticut Trail Census reports, Boulder OSMP visitation estimates (A, agencies); counts are passes, not riders, and mixed-use, with limited MTB-specific data | Low. "Trail-count and usage surveys" is **not yet used** |
| 3 | **Steering geometry:** how fork trail changes with head angle, trail = R·cot(HA) − offset·csc(HA); use inverse trig to find the head angle for a target trail | 2 bike design and fit | other-trig-graphs (cot, csc), evaluate-inverse, restricted-domains. Nothing periodic: no amplitude, period or phase shift | Partial. BikeRadar worked example (B); the formula itself only on Wikipedia and forums (C) in pass 1 | Low. "Bike fit and frame geometry" is **not yet used** |
| 4 | **Wheel speed sensor:** a magnet on a spoke passes the sensor once per revolution; the valve's height is a sinusoid; period = circumference / speed | 3 components and mechanics | graph-sin-cos, amplitude, period, frequency, phase-shift. Inverse trig has no real purpose | Yes. CatEye and Polar sensor manuals (B: one-revolution rollout, magnet gap) | Medium. Wheel circumference is used by Gear Ratio Lab and Ride Systems Lab, and the rotating-point model is the same shape as the rejected pedal model |
| 5 | **Low-tide beach ride:** coastal fat-bike routes are ridden around low tide; model the tide height as a sinusoid and solve for the window when the water is below a level | 7 navigation and the outdoors | identify-periodic, model-periodic, amplitude, period, midline, phase-shift, evaluate-inverse, solve-trig-equations | Yes. Travel Oregon route guide (B: "plan to ride around low tide", sections "impassable at high tide"); NOAA National Ocean Service on tide types (A) | Low (no lab uses tides) |

Variety check: five candidates from five areas (4, 6, 2, 3, 7). Candidates 1, 2, 3 and 4 come from the "Not yet used" list (lighting for night riding, weather and trail conditions; trail-count surveys; bike fit and frame geometry; wheels, rotation and tire contact).

**Scores** (1–5 each):

| # | Math is necessary | Real grounding | Low repetition | Engaging for students | Feasible as an interactive | Total /25 |
|---|---|---|---|---|---|---|
| 1 Night Lap Planner | 5 | 5 | 5 | 4 | 5 | **24** |
| 2 Trail counter seasons | 4 | 4 | 5 | 3 | 4 | 20 |
| 3 Steering geometry | 2 | 3 | 5 | 4 | 4 | 18 |
| 4 Wheel speed sensor | 3 | 3 | 3 | 3 | 5 | 17 |
| 5 Low-tide beach ride | 5 | 4 | 5 | 3 | 4 | **21** |

Scoring notes: candidate 1's numbers are all Tier A (NOAA, the organizer's own page), and every topic's skills are needed to answer its question. Candidate 5 is Tier A for tides but only Tier B for the riding link, and beach riding is a niche few students do. Candidate 2 is real but mixed-use and noisy (winter counts drop to near zero, so the fit is rough).

**Pass 2 (deep sourcing):** candidates 1 and 5 (the top two). Their facts are in §5.

Why each lower-scoring candidate was set aside:

- **5 Low-tide beach ride (runner-up):** strong math and a real riding practice, but it sits right on the MTB limit: "when can you round the headland" is a decision about real terrain and conditions, and the US West Coast's tides are mixed semidiurnal (two unequal highs a day, F11), so a single sinusoid would be a rougher model than students might assume. Finishable from §5 if preferred.
- **2 Trail counter seasons:** authentic and Tier A, but the counts are mixed-use passes, not riders, and the annual curve isn't close to a sinusoid where snow closes trails. A good later "messy periodic data" extension.
- **3 Steering geometry:** a lovely tangent/reciprocal context, but nothing in it is periodic, so it covers only one or two of the five topics; and the formula wasn't found at Tier A/B in pass 1.
- **4 Wheel speed sensor:** the same rotating-point sinusoid as the rejected pedal model, with no real decision for inverse trig, and it reuses wheel circumference.

## 4. Recommended application

**Night Lap Planner (working title).** The student joins the event crew of a fictional mountain bike club planning its season around daylight. The real anchor is 24 Hours in the Old Pueblo, a 24-hour mountain bike race near Tucson, Arizona, whose organizer requires lights for the night laps (F3). The central question is simple: **on which days of the year does a ride need lights, and why is a desert 24-hour race held in winter?** Students build one model, D(t) = a sin(b(t − h)) + k, from a year of daylight at Tucson computed with NOAA's published equations (F1, F2), and each parameter has a plain meaning: the midline is the average day length, the amplitude is how much it swings, the period is a year, and the phase shift is the spring equinox. They then fit a second sinusoid to NOAA's monthly temperature normals for Tucson (F4, F5) and find that temperature peaks about four weeks after daylight does: a phase shift they can see. Arcsin answers "from when to when is daylight at least 13 hours?", and the restricted range of arcsin is why the second date comes from symmetry. It's the strongest option because the data are Tier A, the model is a near-perfect fit (within about 11 minutes all year, A2), there are only four parameters with no caveat stack, and lighting and weather are both unused MTB areas. Topic coverage:

- **Graphing sine and cosine:** graph D(t) for a year using the five key points (spring equinox, summer solstice, autumn equinox, winter solstice, next equinox), and write the equation from a graph.
- **Amplitude and period:** amplitude ≈ 2.11 h (half the difference between the longest and shortest days); period 365 days; frequency 1/365 cycles per day.
- **Phase shifts:** the phase shift is the spring equinox (day 79); the midline is the average day length; combined shifts come from moving the clock's start date, and from the temperature curve, which has its own midline, amplitude and a later phase.
- **Periodic functions:** decide which club records are periodic (daylight, temperature normals) and which aren't (a fictional club's cumulative ride count); model the temperature normals; and, as the tangent/reciprocal piece, graph a handlebar light's throw d = h·cot θ against its aim angle (A6), with its asymptote when the light points level.
- **Inverse trigonometric functions:** solve 2.11 sin(2π/365 (t − 79)) + 12.15 = 13 with arcsin, explain why arcsin gives one solution in [−π/2, π/2] and find the other by symmetry; use arctan to aim the light for a given throw.

## 5. Verified facts

All accessed 2026-11-29.

| # | Claim (exact, with units) | Source (title, organization, URL) | Tier | Where in the source | Accessed | Scope / limits |
|---|---|---|---|---|---|---|
| F1 | The NOAA Sunrise/Sunset and Solar Position Calculators are "based on equations from *Astronomical Algorithms*, by Jean Meeus". Sunrise and sunset results are "theoretically accurate to within a minute for locations between +/- 72° latitude"; observed values may differ with atmospheric conditions. "For sunrise and sunset calculations, we assume 0.833° of atmospheric refraction." | "Solar Calculation Details," NOAA Global Monitoring Laboratory, https://gml.noaa.gov/grad/solcalc/calcdetails.html | A | Calculation Details; accuracy and refraction paragraphs | 2026-11-29 | Method and accuracy only, not a table of values. The page also says the calculator "is no longer actively supported or maintained" |
| F2 | NOAA provides the same calculations as spreadsheets (NOAA_Solar_Calculations_day.xls and NOAA_Solar_Calculations_year.xls, plus .ods), "only valid for dates between 1901 and 2099". | Same as F1 | A | Spreadsheet downloads | 2026-11-29 | The classroom daylight values (§6) were computed from these equations, not read from a published table |
| F3 | TMC Health 24 Hours in the Old Pueblo is held in Tucson, AZ, on February 12–14, 2027; "The race begins at 12:00 PM on Saturday and ends 24 long grueling hours later at 12:00 PM Sunday." "Riders must have a primary light rated at a minimum of six watts or 150 lumens during the night ride," and must carry a secondary light. The schedule says to mount lights around 5:30 p.m. Saturday, and lights are no longer required from 6:30 a.m. Sunday. Organizer: Epic Rides. | "24 Hours in the Old Pueblo," Epic Rides, https://epicrides.com/events/24-hours-in-the-old-pueblo/ | A (organizer's own page) | Event overview; schedule; equipment rules | 2026-11-29 | One event, one year's schedule. Used for context (night laps, lights required), never for rider data |
| F4 | NOAA defines a climate normal as "the 30-year average of a particular variable's measurements, calculated for a uniform time period"; the current normals cover 1991–2020 and include monthly temperature averages. Station temperature normals are given in °F. | "U.S. Climate Normals," NOAA National Centers for Environmental Information, https://www.ncei.noaa.gov/products/land-based-station/us-climate-normals | A | Overview; product description | 2026-11-29 | Averages, not a forecast for any year |
| F5 | 1991–2020 monthly mean temperature normals (MLY-TAVG-NORMAL) for station USW00023160 (Tucson International Airport), Jan–Dec: 53.6, 56.2, 61.9, 68.1, 76.8, 86.1, 88.2, 86.9, 82.8, 72.6, 61.5, 53.0 (°F). Monthly mean maximum (MLY-TMAX-NORMAL), Jan–Dec: 66.5, 69.2, 75.8, 82.9, 91.8, 101.2, 100.2, 98.6, 95.1, 86.3, 75.1, 65.5. | NOAA NCEI Data Service, normals-monthly-1991-2020, https://www.ncei.noaa.gov/access/services/data/v1?dataset=normals-monthly-1991-2020&stations=USW00023160&format=json&dataTypes=MLY-TAVG-NORMAL,MLY-TMAX-NORMAL,MLY-TMIN-NORMAL | A | JSON response, one row per month | 2026-11-29 | One airport station, not the race venue. The JSON doesn't label units; °F comes from F4 and the values' range |
| F6 | "Meeting, convention, and event planners arrange all aspects of events and professional gatherings." Duties include "Plan the scope of the event, including its time, location, and cost." | "Meeting, Convention, and Event Planners," Occupational Outlook Handbook, U.S. Bureau of Labor Statistics, https://www.bls.gov/ooh/business-and-financial/meeting-convention-and-event-planners.htm | A | What They Do; Duties | 2026-11-29 | General occupation, not bike-specific |
| F7 | "Atmospheric scientists study, report on, and forecast the weather and climate." Duties include "Use computer models that analyze atmospheric data" and "Measure atmospheric properties, such as temperature…". | "Atmospheric Scientists, Including Meteorologists," Occupational Outlook Handbook, U.S. Bureau of Labor Statistics, https://www.bls.gov/ooh/life-physical-and-social-science/atmospheric-scientists-including-meteorologists.htm | A | What They Do; Duties | 2026-11-29 | General occupation |

Facts for the runner-up (candidate 5, Low-tide beach ride), so it can be finished without starting over:

| # | Claim | Source | Tier | Where | Accessed | Scope |
|---|---|---|---|---|---|---|
| F8 | For the Bandon, Oregon fat-bike beach route: "Plan to ride around low tide," and "There are a few sections that are impassable at high tide due to the water level crashing up against the cliff edges." | Dylan VanWeelden, "Fat Bike Oregon's South Coast: Bandon Beach Ride," Travel Oregon, 2017-09-12, https://traveloregon.com/things-to-do/trip-ideas/favorite-trips/fat-bike-oregons-south-coast-bandon-beach-ride | B (official state travel guide) | Route section; Tips and Tricks | 2026-11-29 | One route, a 2017 article; gives no tide heights or times |
| F9 | When "the two highs and the two lows are about the same height, the pattern is called a semi-daily or semidiurnal tide"; when they "differ in height, the pattern is called a mixed semidiurnal tide." The West Coast tends to have mixed semidiurnal tides, the East Coast semidiurnal, and the Gulf of Mexico diurnal (one high and one low a day). | "Tidal Cycles," NOAA National Ocean Service, https://oceanservice.noaa.gov/education/tutorial_tides/tides07_cycles.html | A | Tide types | 2026-11-29 | Qualitative; no periods or heights |

Facts from the rejected v1 brief (F1–F13 there) are not reused, except that v1's F13 (the NOAA Solar Calculator) is re-verified here as F1.

## 6. Modeling assumptions

| # | Assumption | What it simplifies | Why it's reasonable | Based on facts |
|---|---|---|---|---|
| A1 | Daylight duration at Tucson (32.2226° N, 110.9747° W, city centre) for each day of 2027 is computed with NOAA's solar equations, and used as the lab's "real" data. | The race venue is north of the city; the difference in day length is well under a minute. Observed sunrise and sunset can differ with the atmosphere (F1) | It's NOAA's own published method (F1, F2), accurate to about a minute | F1, F2 |
| A2 | Day length is modelled as D(t) = a sin(b(t − h)) + k, with t the day of the year. | The real curve isn't exactly sinusoidal; against the NOAA-equation values the classroom model below is off by at most 0.18 h (about 11 minutes) all year | Small enough for students to see the fit is excellent, and the residual is itself a talking point ("models are labelled models") | A1 |
| A3 | A year is 365 days (2027 is not a leap year). | Ignores the quarter day | Gives a clean period | — (calendar) |
| A4 | The monthly temperature normals are placed at mid-month (day 15 of each month) and fitted with T(t) = a sin(b(t − h)) + k. | Monthly averages are a step-like summary, not daily values; normals are 30-year averages, not any real year | A standard way to model monthly climate data; the fit is close (amplitude 17.5 °F from the fit vs 17.6 °F from half the range) | F4, F5 |
| A5 | "Needs lights" means daylight under a fictional club's threshold (13 h of daylight for an after-work ride). | Real light needs depend on twilight, trees, cloud, the rider and the trail | A clean threshold for an arcsin equation; labelled as the fictional club's rule, not advice | F1, F3 (the real race's lights rule as context) |
| A6 | (Extension, for `other-trig-graphs`) A handlebar light at height h = 1.1 m, aimed θ below horizontal, lights the ground at distance d = h·cot θ, on flat ground. | Real beams spread; terrain isn't flat; h is a round fictional value | Plain geometry, labelled as an extension; gives cot's graph and asymptote (θ → 0) and arctan for aiming | — (geometry; no source) |

**The proposed classroom numbers** (computed in Python on 2026-11-29 with NOAA's equations; the spec's answer key must recompute them):

- **Daylight data (A1):** longest day 2027-06-21 at 14.26 h (14:16); shortest 2027-12-21 at 10.03 h (10:02). Mid-month values Jan–Dec: 10.27, 11.06, 11.96, 12.98, 13.81, 14.25, 14.06, 13.34, 12.37, 11.40, 10.51, 10.05 h. 2027-02-13 (the race's Saturday): 11.00 h of daylight, so about 13 h of the 24-hour race is without daylight.
- **Daylight model:** D(t) = 2.11 sin(2π/365 · (t − 79)) + 12.15 hours. Amplitude 2.11 h (half of 14.26 − 10.03); midline 12.15 h; period 365 days; frequency 1/365 cycles per day; phase shift 79 (2027-03-20, the spring equinox). Check: D(44) = 10.95 h vs 11.00 h from the NOAA equations.
- **When daylight is at least 13 h:** sin(2π/365 · (t − 79)) = 0.85/2.11 ≈ 0.4028, arcsin ≈ 0.4146 rad (23.76°), so t − 79 ≈ 24.1 days. The model gives day 103 to day 237.4 (2027-04-13 to 2027-08-25); the NOAA-equation data give 2027-04-16 to 2027-08-26 (133 days). Practice thresholds: 11 h, 12 h, 14 h.
- **Temperature model (F5, A4):** T(t) ≈ 17.5 sin(2π/365 · (t − 108)) + 70.6 °F (least-squares fit; half-range check: (88.2 − 53.0)/2 = 17.6, midline 70.6). Temperature peaks near day 199 (mid-July), about 27 days after the daylight peak (day 172): the phase shift students find.
- **Light throw (A6):** d = 1.1 cot θ m: θ = 10° → 6.24 m; 5° → 12.57 m; 3° → 20.99 m. To light 20 m ahead, θ = arctan(1.1/20) ≈ 3.15°.

## 7. Fictional elements

- **The mountain bike club, its event crew and its weekday ride.** Label: "Fictional club. Real daylight and climate data come from NOAA; the real race is named as context only."
- **The club's 13-hour "lights needed" rule and its ride records** (including the non-periodic cumulative ride count). Label: "Fictional rule and data."
- **The handlebar light's height and aim angles.** Label: "Fictional, round numbers."
- No real rider's data or likeness. 24 Hours in the Old Pueblo and Epic Rides are named only as context, never as an affiliation or a partner, and the lab doesn't use any race results.

## 8. Careers

| Career | What they do | Math connection | Source |
|---|---|---|---|
| Meeting, convention and event planner | Arrange all aspects of events, including time, location and cost | Choosing dates and times around daylight and seasonal weather | F6 (BLS) |
| Atmospheric scientist (including meteorologists and climatologists) | Study, report on and forecast weather and climate, using computer models of atmospheric data | Fitting periodic models to climate data; seasonal cycles and phase | F7 (BLS) |

A bike-industry "race director" or "event director" title wasn't checked against an official listing, so the lesson shouldn't name it as a career (see §11).

## 9. Events and industry examples

- **24 Hours in the Old Pueblo** (Tucson, AZ, Epic Rides): a 24-hour race with required lights for night laps (F3). Named as context only.
- **NOAA** (Global Monitoring Laboratory's Solar Calculator; NCEI's climate normals): the source of the lab's data (F1, F2, F4, F5).

## 10. Required disclaimers

The lesson must show these where students see them:

1. "This is a model. Real daylight differs slightly from the curve, and the light you can ride by also depends on twilight, trees, cloud and the trail."
2. "Temperatures are 30-year averages (NOAA climate normals) for one weather station. They aren't a forecast for any day."
3. "The club, its rules, its records and the light measurements in this lab are fictional. 24 Hours in the Old Pueblo is a real event, named only as context, with no affiliation."
4. "Nothing here is advice on when or where to ride, what lights to use or how to judge conditions. Follow event rules, local land managers and your own judgment, and ride with proper lights after dark."

## 11. Open questions for the owner

1. **Approve the concept?** The Night Lap Planner (candidate 1) is recommended; the runner-up is the Low-tide beach ride (candidate 5). Please approve one by name, or choose another candidate.
2. **Wheels and rotation:** the v1 brief aimed at "wheels, rotation and tire contact". This one deliberately moves away from rotating parts after the pedal model felt fiddly. Is that fine, or is a rotating-wheel context still a must?
3. **`other-trig-graphs`:** the light-throw extension (A6) covers tangent/cotangent and arctan honestly, but it's geometry with fictional numbers. Keep it, or cover that skill another way?
4. **Location:** Tucson ties in the real 24-hour race. Would you rather use a location your students know (any U.S. station has NCEI normals), or compare two places?
5. **Angles:** radians throughout (the model needs them for 2π/365), with degrees shown only for the light-aim angle?
6. **Not verified:**
   - The U.S. Naval Observatory's "Duration of Daylight/Darkness" table, which would cross-check A1's values, **did not load** (connection reset, three attempts, including its API). The values rest on NOAA's published equations only. A one-minute check in the NOAA calculator for 21 June and 21 December at Tucson would close this.
   - **Why** 24 Hours in the Old Pueblo is held in February (cooler weather is the obvious guess) is **not verified**; the lesson can ask students to compare February and July normals, but mustn't state the organizer's reasons.
   - Arizona not observing daylight saving time (relevant only if clock times of sunrise and sunset are shown) is **not verified** here; the brief uses day lengths, not clock times.
   - The length of the tidal (lunar) day for candidate 5 (commonly 24 h 50 min) is **not verified**: NOAA's "two tides" page returned 404.
   - Trail-counter, steering-geometry and wheel-sensor sources are pass-1 only (candidates 2–4) and weren't read in depth.
