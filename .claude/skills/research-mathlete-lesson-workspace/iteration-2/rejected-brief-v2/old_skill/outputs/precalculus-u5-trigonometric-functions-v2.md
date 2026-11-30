---
slug: precalculus-u5-trigonometric-functions
stage: research
status: proposed
approved_by:
approved_on:
approval_note:
previous: curriculum/mtb-research/precalculus-u5-trigonometric-functions.md
---

# Research brief: Precalculus Unit 5, Trigonometric Functions (v2)

> Rules: `curriculum/workflow.md` (gates) and `curriculum/mtb-research/source-guidelines.md` (sources, facts vs assumptions). Fill every section. Write "none found" rather than guessing.
>
> **Why a v2:** the first brief (`precalculus-u5-trigonometric-functions.md`, `status: rejected`) recommended Pedal Clearance. The owner passed: "pedal clearance felt too fiddly." That brief stays in place. This one looks for a concept with fewer moving parts: one clean sinusoid per question, whole-number-friendly parameters, and a decision a rider actually makes.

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

- **Already covered by:** nothing yet. The course map shows 0 of 41 Precalculus topics with a live activity. Note: the course map's topic hooks for Graphing Sine and Cosine, Amplitude and Period, and Phase Shifts are all written around the pedal. If this concept is approved, those hooks in `content/classes/` will no longer match the lab and should be updated when the lab ships (open question 4).

## 2. Scenarios to avoid

From `used-concepts.md` and `lesson-library/index.md`, the concepts closest to this unit:

- **Pedal clearance / crank geometry** (rejected v1 brief): not reused. The owner found it too fiddly.
- **Gearing and drivetrain** (Gear Ratio Lab, physics; Ride Systems Lab, Algebra 2): no cadence, gear or wheel-rpm content here.
- **Suspension, sag and damping** (Suspension & Systems Lab): damped oscillation is the obvious "periodic" MTB idea and is already used. Not listed as a candidate.
- **Pump tracks, rollers and trail profiles** (heavily used): the course map's Periodic Functions hook ("bumps in a rhythm section") sits here. Not used; v1 also found no Tier A/B source for braking-bump spacing.
- **Jump trajectories** (heavily used): not used.
- **Race timing and analytics** (heavily used): not used.
- This brief lands in two **not yet used** concepts: **lighting for night riding** and **weather and trail conditions**.

## 3. Candidate applications (at least five)

| # | Application | Skills it exercises | Real-world grounding found (tier) | Repetition risk | Fit (1–5) |
|---|---|---|---|---|---|
| 1 | **Daylight / lights planner:** a club's after-school ride crew models a real city's day length through the year, D(t) = k + a sin(b(t − h)), and uses inverse sine to find the dates when there's enough daylight to ride without lights | graph-sin-cos, key-points (equinoxes and solstices are the key points), write-from-graph, model-periodic, amplitude, period, frequency, midline, phase-shift, evaluate-inverse, restricted-domains, solve-trig-equations | Yes. Minneapolis day lengths at the solstices (B: timeanddate, cross-checked with NOAA's published method, A); NOAA Solar Calculator method and accuracy (A); Minnesota law on bike lights at night and the legal definition of nighttime (A) | Low ("lighting for night riding" is unused) | **5** (with candidate 2 as its second curve) |
| 2 | **Mud-season / freeze-thaw planner:** model the same city's 30-year monthly mean temperature as a cosine, and solve for when the mean crosses freezing, the threshold a real park board uses to close and reopen its mountain bike trails | identify-periodic, model-periodic (real data with visible misfit), write-from-graph, amplitude, period, midline, phase-shift, solve-trig-equations, restricted-domains | Yes. Twin Cities 1991–2020 monthly mean normals (A: Minnesota DNR, derived from NCEI normals); Minneapolis Park & Recreation Board closing the Theodore Wirth MTB trails for the freeze/thaw "until temps are consistently above freezing and trail tread is dry" (A) | Low ("weather and trail conditions" is unused) | 4 alone; **folded into candidate 1** as the second, phase-shifted curve |
| 3 | **Fat-bike tide window:** beach fat-bike routes are only rideable near low tide; model the tide height as a sinusoid with a 12 h 25 min period and solve for the hours each day the beach is passable | graph-sin-cos, amplitude, period, frequency, phase-shift, midline, solve-trig-equations, evaluate-inverse | Partial. Tidal cycle length (A: NOAA Ocean Service); "ride in as low a tide as possible", parts "not rideable at higher tides" (B: Travel Oregon). No station tide predictions were fetched, and NOAA says the U.S. West Coast has **mixed** semidiurnal tides, so one sinusoid is a rough model there | Low | 3 (great period/frequency math, but fat-bike beach riding is niche, and the real tide shape fights the model) |
| 4 | **Trail-counter weekly rhythm:** model weekday/weekend trail use from counter data as a periodic function with a 7-day period | identify-periodic, model-periodic, period, frequency | **Not verified.** Search results describe trail-counter reports (Utah Central Wasatch, Connecticut Trail Census, Minnesota), but the Utah PDF couldn't be read and no MTB-specific counts were opened. Weekly use is spiky, not sinusoidal | Low ("trail-count surveys" is unused) | 2 (periodic but not trigonometric; inverse trig has no job) |
| 5 | **Valve-stem tracker** (from v1): the height of a tire's valve on a rolling wheel is a sinusoid | graph-sin-cos, amplitude, period, frequency, phase-shift | Partial (v1: 622 mm bead-seat diameter, B). Wahoo circumference source returned 403 in v1; not re-checked | Medium (wheel circumference used by Ride Systems Lab and Gear Ratio Lab) | 2 (no real decision; nearly as fiddly as pedal clearance) |
| 6 | **Pedal clearance** (v1's recommendation) | All 15 | Yes (v1 F1–F8) | Low | Owner passed: "too fiddly". Listed only for the record |

Why each candidate that isn't recommended was set aside:

- **2 Mud-season planner:** strong and Tier A, but on its own it is coarse (12 monthly points) and only exercises cosine fitting and one threshold. It works best as the second curve in candidate 1, where it gives the unit a real phase shift (temperature lags daylight by about 3–4 weeks) and a real misfit to discuss.
- **3 Fat-bike tide window:** the best standalone runner-up. The period and frequency math is excellent (two tides a day, 12 h 25 min apart) and the decision is real. But fat-bike beach riding is a niche part of MTB, West Coast tides are mixed (one sinusoid is a poor fit), and the actual tide numbers for a station were not fetched this session.
- **4 Trail-counter rhythm:** weekly use is a step pattern, not a sine wave, and the sources weren't verified.
- **5 Valve-stem tracker:** no decision to make, overlaps wheel-circumference content, and brings back the small-mm geometry that made v1 feel fiddly.
- **6 Pedal clearance:** rejected by the owner.

## 4. Recommended application

**Riding Season Planner (working title).** The student is the ride planner for a fictional youth MTB club in Minneapolis, which rides the real Theodore Wirth trail system. The club has two questions every year: **when can we ride after school without lights, and when will the trails close and reopen for the freeze/thaw?** The student builds two real-data sinusoids for the same city. Day length is `D(t) = 12.2 + 3.4 sin(2π(t − 80)/365)` hours on day t of the year: midline = average day length, amplitude = how much it swings, period = one year, phase shift = the spring equinox. Monthly mean temperature is `T(m) = 45 − 29 cos(π(m − 1)/6)` °F for month m. Both come from Tier A data (§5), each parameter has a physical meaning a student can say out loud, and the numbers round cleanly. That is the opposite of v1's millimetre geometry. The decisions are real: Minnesota law requires lights at night, and the city's park board closes the trails until temperatures stay above freezing. Topic coverage:

- **Graphing sine and cosine:** sketch a year of day length from five key points (Dec solstice minimum, Mar equinox midline, Jun solstice maximum, Sep equinox midline, Dec minimum), then graph the temperature cosine.
- **Amplitude and period:** amplitude 3.4 h (and 29 °F) means "how different summer and winter are"; period 365 days (12 months); frequency 1/365 cycles per day, or about 0.986° of the cycle per day.
- **Phase shifts:** the sine's phase shift is the equinox (day 80); the midlines are 12.2 h and 45 °F; daylight peaks on June 21 but temperature peaks in mid-July, so temperature is the "same shape, shifted about 25 days". Combined shifts: rewrite one curve as a cosine (different h), or slide the midline and amplitude for a second (fictional or real) city.
- **Periodic functions:** decide which club records repeat (day length, temperature) and which don't (club membership growth); fit the cosine to the 12 real monthly normals and discuss where it misses (fall is up to about 4.5 °F warmer than the model). `other-trig-graphs` is the weakest fit: see A6 and open question 3.
- **Inverse trigonometric functions:** solve `12.2 + 3.4 sin(2π(t − 80)/365) = 14` with arcsin to find when after-school rides need no lights. Explain why arcsin gives only one date (its range is [−π/2, π/2]) and find the second by symmetry. Then solve `45 − 29 cos(π(m − 1)/6) = 32` with arccos for the freeze-thaw crossings, and explain why arccos returns an angle in [0, π].

## 5. Verified facts

All accessed 2026-11-28 or 2026-11-29.

| # | Claim (exact, with units) | Source (title, organization, URL) | Tier | Where in the source | Accessed | Scope / limits |
|---|---|---|---|---|---|---|
| F1 | Minneapolis day length in 2026: June 1 15:22:58, June 21 15:36:50, June 30 15:33:35 (h:m:s). Times "adjusted for DST and refraction." | "Minneapolis, Minnesota, USA: Sunrise, Sunset, and Daylength, June 2026," timeanddate.com, https://www.timeanddate.com/sun/usa/minneapolis?month=6&year=2026 | B | Monthly table, Daylength column | 2026-11-29 | One city, one year; commercial reference site. Used for numbers only together with F3 |
| F2 | Minneapolis day length in 2026: December 1 9:01:54, December 21 8:46:11, December 31 8:50:06. | Same site, December 2026, https://www.timeanddate.com/sun/usa/minneapolis?month=12&year=2026 | B | Monthly table | 2026-11-29 | As F1 |
| F3 | NOAA's Solar Calculator uses equations from Jean Meeus's *Astronomical Algorithms*, assumes 0.833° of atmospheric refraction for sunrise and sunset, and is accurate to "within a minute for locations between +/- 72° latitude." The calculator is "no longer actively supported or maintained." | "Solar Calculation Details," NOAA Global Monitoring Laboratory, https://gml.noaa.gov/grad/solcalc/calcdetails.html | A | Calculation details; notice | 2026-11-29 | Describes the method, not Minneapolis values. Cross-check (computed, not a source): NOAA's equations run in Python for 44.98° N, 93.27° W give 15:36:50 on 2026-06-21 and 8:45:57 on 2026-12-21, matching F1/F2 to within 14 s |
| F4 | Twin Cities 1991–2020 monthly mean temperature normals (°F): Jan 16.2, Feb 20.6, Mar 33.3, Apr 47.1, May 59.5, Jun 69.7, Jul 74.3, Aug 71.8, Sep 63.5, Oct 49.5, Nov 34.8, Dec 22.0; annual 46.9. | "Twin Cities normals: 1991-2020 compared to 1981-2010," Minnesota Department of Natural Resources (State Climatology Office), https://dnr.state.mn.us/climate/journal/twin-cities-normals-1991-2020-compared-1981-2010.html | A | Monthly mean table | 2026-11-29 | 30-year averages at one station; not any single year |
| F5 | "Minneapolis/St. Paul (Twin Cities) normals are derived using data gathered at the Twin Cities International Airport"; current tables cover 1991 through 2020. | "Minneapolis/St. Paul Climate Data: Normals and Averages," Minnesota DNR, https://dnr.state.mn.us/climate/twin_cities/normals.html | A | Page intro | 2026-11-29 | Station is the airport, not the trail system (a few miles apart) |
| F6 | "Wirth Mountain Bike Trails closed for spring freeze/thaw period." The Minneapolis Park and Recreation Board "considers these trail closures necessary to protect the trails and reduce the amount of erosion," and asks riders to "stay off mountain bike trails until temps are consistently above freezing and trail tread is dry." Issued 2018-03-07. | Minneapolis Park & Recreation Board bulletin (GovDelivery), https://content.govdelivery.com/accounts/MNPARKREC/bulletins/1dfd1d4 | A | Whole bulletin | 2026-11-29 | One closure in one year (2018). Not a fixed date or a numeric temperature rule |
| F7 | Minnesota Statutes 169.222, subd. 6(a): "No person shall operate a bicycle at nighttime unless the bicycle or its operator is equipped with" a lamp emitting white light "visible from a distance of at least 500 feet to the front," and a red rear reflector (or lamps visible 500 ft front and rear). | Minnesota Statutes §169.222, Office of the Revisor of Statutes, https://www.revisor.mn.gov/statutes/cite/169.222 | A | Subd. 6(a) | 2026-11-29 | Traffic law (roads), e.g. riding to the trailhead; not a trail rule. Context only, never advice |
| F8 | Minnesota Statutes 169.011, subd. 48: "'Nighttime' means the time from one-half hour after sunset to one-half hour before sunrise." | Minnesota Statutes §169.011, https://www.revisor.mn.gov/statutes/cite/169.011 | A | Subd. 48 | 2026-11-29 | Definition for chapter 169 |
| F9 | "Atmospheric scientists study, report on, and forecast the weather and climate"; they "Use computer models that analyze atmospheric data" and "Prepare long- and short-term weather forecasts." | "Atmospheric Scientists, Including Meteorologists," Occupational Outlook Handbook, U.S. Bureau of Labor Statistics, https://www.bls.gov/ooh/life-physical-and-social-science/atmospheric-scientists-including-meteorologists.htm | A | What They Do; Duties | 2026-11-29 | General U.S. occupation |
| F10 | COMBA lists a "Strike Force Trail Crew Leader" role ("Summer seasonal/full-time May to October") and a Trail Crew Member role, noting "weather conditions can change rapidly from cold to hot." | "Jobs," Colorado Mountain Bike Association, https://www.comba.org/about-us/jobs (already in `sources.md`) | B | Job listings | 2026-11-29 | One organization's 2026 listings; listings change |

Facts researched for candidates that weren't chosen:

| # | Claim | Source | Tier | Where | Accessed | Scope |
|---|---|---|---|---|---|---|
| F11 | "A lunar day is 24 hours and 50 minutes"; "High tides occur 12 hours and 25 minutes apart." The U.S. West Coast "tends to have mixed semidiurnal tides." | NOAA Ocean Service tides tutorial, https://oceanservice.noaa.gov/education/tutorial_tides/tides05_lunarday.html and https://oceanservice.noaa.gov/education/tutorial_tides/tides07_cycles.html | A | Page text | 2026-11-29 | Candidate 3 only |
| F12 | Bandon fat-bike beach ride: "consult the tide tables. You want to ride in as low a tide as possible"; "some of the beach along here is not rideable at higher tides." | "Bandon Fat Bike Beach Ride," Travel Oregon, https://traveloregon.com/things-to-do/outdoor-recreation/bicycling/bandon-fat-bike-beach-ride/ | B | Body and "If you go" | 2026-11-29 | Candidate 3 only; state tourism guide |

**Not verified this session:** the U.S. Naval Observatory daylight tables and API (aa.usno.navy.mil) reset the connection on every attempt, so day lengths rest on timeanddate (B) plus NOAA's published method (A), not on a fetched Tier A table. The NOAA Solar Calculator page computes in the browser and couldn't be read as values. The Utah Central Wasatch trail-use report (utah.gov PDF) couldn't be read. Vermont mud-season guidance (VMBA / Vermont FPR) appeared only in search results and isn't used.

## 6. Modeling assumptions

| # | Assumption | What it simplifies | Why it's reasonable | Based on facts |
|---|---|---|---|---|
| A1 | Day length is a pure sinusoid of the day of the year, D(t) = k + a sin(2π(t − h)/365). | Real day length isn't exactly sinusoidal (Earth's orbit is elliptical, refraction adds minutes). Computed with NOAA's method, the classroom model below is off by at most 0.24 h (about 15 min) in 2026 | The standard precalculus model; the misfit is small and itself a discussion point | F1, F2, F3 |
| A2 | Monthly mean temperature is a pure cosine of the month number, with each month's normal placed at the middle of the month. | Real normals aren't symmetric: the classroom cosine (45, 29) runs 2.1–2.8 °F too cold in March–April and 4.0–4.5 °F too cold in September–November | 30-year normals are smooth and clearly periodic; the misfit teaches "model, not truth" | F4, F5 |
| A3 | "The mean temperature crosses 32 °F" stands in for "temps are consistently above freezing." | The park board gives no numeric rule or date (F6); real reopening also needs a dry tread | It turns the board's words into a solvable threshold, and the lesson says that's the lab's choice, not the board's rule | F4, F6 |
| A4 | "Enough daylight to ride without lights" = a chosen number of daylight hours (e.g. 14 h). | Ignores twilight, cloud and tree cover, and that the after-school window depends on sunset time, not day length alone | Keeps one equation per question; the lesson can note that the law's "nighttime" starts half an hour after sunset (F8) | F7, F8 |
| A5 | A 365-day year; t = 1 is January 1; day 80 ≈ March 21 (the 2026 March equinox falls on March 20). | Leap years and the exact equinox time | Whole-number phase shift; one day of error | F3 (method) |
| A6 | (Weakest-fit skill) At solar noon the sun's elevation e = 90° − latitude + declination, and a 20 m tree's shadow across the trail is 20 cot e metres, giving a cotangent (reciprocal) graph. | Flat ground, a vertical tree, noon only | Honest geometry, labelled as an extension; no source claims trail crews use it | — (geometry; no source cited) |

**The proposed classroom numbers** (nice values that keep real proportions):

- **Day length:** k = 12.2 h (real (15.61 + 8.77)/2 = 12.19), a = 3.4 h (real 3.42), period 365 days, h = 80. Model: `D(t) = 12.2 + 3.4 sin(2π(t − 80)/365)`. Max 15.6 h on day 171 (≈ June 20), min 8.8 h.
- **"No lights needed" threshold 14 h:** sin x = 1.8/3.4 ≈ 0.5294, x ≈ 0.5579 rad → t ≈ 112 (April 22) and t ≈ 230 (August 18), about 118 days. NOAA's method gives April 26 to August 16 (113 days): a good "how good is the model?" check. Variants: 13 h (model April 4 to September 6; NOAA method April 5 to September 5) and 10 h (model February 8 to October 30; NOAA method February 6 to November 4).
- **Temperature:** k = 45 °F (real midpoint 45.25), a = 29 °F (real 29.05), period 12 months, peak at m = 7 (July). Model: `T(m) = 45 − 29 cos(π(m − 1)/6)`.
- **Freeze-thaw crossings:** cos θ = 13/29 ≈ 0.4483, θ ≈ 1.106 rad → m ≈ 3.11 (about March 20) and m ≈ 10.89 (about November 12). The F6 closure bulletin was issued March 7, 2018, consistent with a closure around the spring crossing.
- **Phase lag:** daylight peaks about day 172 (June 21); the temperature model peaks mid-July (about day 197): a lag of about 25 days.
- All values were computed in Python on 2026-11-29 (scratch scripts, not in the repo) and must be re-verified in the spec's answer key.

## 7. Fictional elements

- **The youth MTB club, its riders, its ride schedule and its planner role.** Label: "Fictional club and riders."
- **The "no lights" threshold (e.g. 14 h) and any club rule built on it.** Label: "A choice made for this lab, not a law or a safety rule."
- **Any second city or made-up weather year** used for combined shifts. Label: "Fictional data."
- Real organizations (Minneapolis Park & Recreation Board, Minnesota DNR, NOAA) appear only as cited sources of published data or notices, never as partners. No real rider's data.

## 8. Careers

| Career | What they do | Math connection | Source |
|---|---|---|---|
| Atmospheric scientist / meteorologist | Study, report on and forecast weather and climate using models of atmospheric data | Fitting periodic models to temperature and daylight data; forecasting thresholds | F9 (BLS) |
| Trail crew member / crew leader | Seasonal trail construction and maintenance; crews work May to October and plan around weather | Season planning around temperature and daylight | F10 (COMBA listing) |

## 9. Events and industry examples

- **Minneapolis Park & Recreation Board's spring freeze/thaw closure of the Theodore Wirth mountain bike trails** (F6): a real trail-management decision tied to temperature.
- **Minnesota's bike-light law and its legal definition of nighttime** (F7, F8): a real rule tied to sunset.
- **The 1991–2020 U.S. Climate Normals** (F4, F5): where the temperature curve comes from.
- No race or event is named. None was needed, and none was verified for this concept.

## 10. Required disclaimers

1. "This is a model. Real day length and temperature don't follow a perfect sine curve; our curves are fitted to real data and can be off by about 15 minutes and a few degrees."
2. "The club, its riders and its 'no lights' threshold are fictional. Day lengths and temperatures come from published data (NOAA, Minnesota DNR, timeanddate.com) and are cited as context, not endorsement."
3. "Nothing here tells you when it's safe to ride or whether a trail is open. Always check the land manager's current trail status, follow local laws on bike lights, and ride with lights whenever you need them."
4. "Temperatures are 30-year averages (1991–2020). Any single year can be very different."

## 11. Open questions for the owner

1. **Approve the concept?** Riding Season Planner (candidate 1 with candidate 2 as its second curve) is recommended. The runner-up is the Fat-Bike Tide Window (candidate 3). Please approve one by name, or choose another.
2. **Is this less fiddly in the right way?** I read "too fiddly" as too many small-mm geometry parameters. If you meant something else (for example, too far from riding itself), say so: this concept trades bike hardware for season planning, so it's simpler but less "on the bike".
3. **`other-trig-graphs` (tangent and reciprocal functions):** the tree-shadow cotangent extension (A6) is the weak link again. Keep it as a labelled extension, or cover that skill in a separate non-MTB mini-activity?
4. **Course-map hooks:** three Unit 5 hooks mention pedals. Update them to the season-planner story when the lab ships?
5. **City:** Minneapolis gives Tier A temperature data and a real freeze/thaw closure. Use it, or would you rather a different trail town (needs new sources)?
6. **Units:** °F and hours (as published for Minneapolis), or also °C?
