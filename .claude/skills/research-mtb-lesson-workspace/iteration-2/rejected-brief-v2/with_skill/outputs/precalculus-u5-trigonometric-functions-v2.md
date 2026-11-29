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

**Why a v2:** the first brief (`precalculus-u5-trigonometric-functions.md`, `status: rejected`) recommended Pedal Clearance. The owner passed on it: "pedal clearance felt too fiddly." It stacked seven assumptions (pedal body, shoe, sag, lean, rock shape, ideal 180° cranks, static BB height) onto one formula, and its numbers were millimetre-level product specs. This brief drops the crank-and-pedal idea entirely and looks for an application where **the data itself is periodic and comes from a primary source**, so students fit and use a sinusoid rather than build one out of many small corrections. The old brief stays in place, unchanged.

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

- **Already covered by:** nothing yet. Every Unit 5 topic in the course map reads "nothing yet (a gap: a candidate for the next lesson)." Note that the course map's own hooks for three topics are pedal-based ("A pedal's height above the ground…", "Cadence sets the period…", "Left and right pedals…"). If this brief is approved, those hooks no longer match the lab; see open question 6.

## 2. Scenarios to avoid

From `used-concepts.md` and `lesson-library/index.md`:

- **Pedal clearance / crank geometry** (the rejected v1 recommendation). Not reused in any form, including as a warm-up.
- **Gearing and drivetrain** (Gear Ratio Lab, physics; Ride Systems Lab, Algebra 2). Cadence and wheel rpm are left out.
- **Suspension, sag and damping** (Suspension & Systems Lab). Damped oscillation is the obvious "periodic MTB" idea and is already used; not a candidate here.
- **Pump tracks, rollers and trail profiles** (heavily used). The Periodic Functions hook ("bumps in a rhythm section") sits here; v1 found no Tier A/B source for braking-bump spacing. Not a candidate.
- **Jump trajectories** (heavily used). Not used.
- **Race timing and analytics** (heavily used). The 24-hour race candidate (5) uses a race only as the setting for a daylight question, never its timing data.
- **"Lighting for night riding"**, **"weather and trail conditions"**, **"trail-count and usage surveys"** and **"wheels, rotation and tire contact"** are on the *not yet used* list; four of the five candidates come from them.

## 3. Candidate applications (at least five)

Areas covered: navigation and the outdoors (1), trail building and maintenance (2), parks and operations (3), components and mechanics (4), racing and events (5). Five areas; candidates 1–4 are from the "Not yet used" list.

**Pass 1 (quick check, every candidate):**

| # | Application (what the student does) | Area | Skills it exercises | Grounding found in pass 1 (tier, or "none found") | Repetition risk (what it's close to) |
|---|---|---|---|---|---|
| 1 | **Daylight Window planner:** a club's after-work ride must finish by sunset, because the state parks it rides in close at sunset and ban night riding. Students fit a sinusoid to a year of sunset times (computed with NOAA's published equations) and use inverse sine to find the first and last ride dates of the season. | Navigation and the outdoors (lighting for night riding) | All 15. Strongest: model-periodic, write-from-graph, amplitude, period, frequency, midline, phase-shift, evaluate-inverse, restricted-domains, solve-trig-equations | Yes. CT DEEP: state parks "open every day from 8 a.m. to sunset… night-riding is prohibited" (A). NOAA Solar Calculator and its documented equations (A). Day-length tables (B) | Low. Not on the used list (v1 set it aside only because the owner had asked for wheels/rotation) |
| 2 | **Mud-season planner:** fit a sinusoid to monthly normal temperatures and solve for when a trail system's freeze–thaw closure is likely to start and end | Trail building and maintenance (weather and trail conditions) | model-periodic, amplitude, period, midline, phase-shift, solve-trig-equations | Partial. NOAA NCEI 1991–2020 monthly climate normals exist (A, product page seen, data not opened). Minneapolis Parks closes Wirth MTB trails each spring and says they stay closed "until frost is out of the ground and the trail tread is dry," **even when temperatures are above freezing** (A, search snippet only). So the temperature threshold that the model would solve against is contradicted by the agency itself | Low |
| 3 | **Trail-counter rhythms:** model daily/weekly trail-counter totals as periodic and find peak-use days | Parks and operations (trail-count and usage surveys) | identify-periodic, model-periodic, period, frequency | Partial. Austin "Trail Counters Daily Totals" open dataset (A, not opened); Central Wasatch report finds weekend use more than double weekday use (A, search snippet only). Weekly patterns are spiky (weekend jumps), not sinusoidal | Low |
| 4 | **Wheel-sensor tracker:** follow a speed-sensor magnet on a rolling wheel; its height is a sinusoid; the sensor counts one pass per revolution | Components and mechanics (wheels, rotation) | graph-sin-cos, amplitude, period, frequency, phase-shift. Inverse trig has no real purpose | Weak. Only forum posts and Sheldon Brown (C) in this pass; v1 had one Tier B wheel-size listing | Medium. Wheel circumference is used by Ride Systems Lab and Gear Ratio Lab; same "rotating radius" build as the rejected pedal idea |
| 5 | **24-hour race lights-on planner:** at 24 Hours in the Old Pueblo (Tucson, Feb 2027), every rider needs a ≥150-lumen light for the night laps. Students find how many of the 24 race hours fall between sunset and sunrise, and model sunset across the year to see why a February date means a long night | Racing and events | period, amplitude, midline, phase-shift, solve-trig-equations, evaluate-inverse | Yes. Epic Rides' own rules and event page (A). Sunrise/sunset from NOAA's equations (A) cross-checked against a reference table (B) | Low for the daylight idea; the race setting is near the heavily used "race" theme but uses none of its timing data |

**Scores** (1–5 each):

| # | Math is necessary | Real grounding | Low repetition | Engaging for students | Feasible as an interactive | Total /25 |
|---|---|---|---|---|---|---|
| 1 Daylight Window | 5 | 5 | 5 | 4 | 5 | **24** |
| 2 Mud season | 4 | 2 | 5 | 3 | 5 | 19 |
| 3 Trail counters | 2 | 3 | 5 | 3 | 4 | 17 |
| 4 Wheel sensor | 3 | 2 | 3 | 2 | 5 | 15 |
| 5 24-hour race | 4 | 5 | 4 | 5 | 4 | **22** |

Scoring notes: candidate 1's grounding is 5 because both the constraint (sunset closure, F1) and the data (F2, F3) are Tier A. Candidate 5 loses a point on math because a single race weekend is one day of data: the sinusoid only enters if students zoom out to the year. Candidate 2's grounding is 2 because the agency's own words undercut the temperature-threshold model.

**Pass 2 (deep sourcing):** candidates 1 and 5. Their facts fill §5.

Why each lower-scoring candidate was set aside:

- **2 Mud season:** the central equation would solve "temperature = threshold", but Minneapolis Parks says trails stay shut after temperatures rise above freezing, so the threshold would be an assumption the real source contradicts.
- **3 Trail counters:** real Tier A data exist, but weekly use is a weekend spike, not a sine curve; fitting one would teach students to force a model, and inverse trig has no natural question.
- **4 Wheel sensor:** forum-level grounding, no decision for inverse trig to answer, and it rebuilds the same rotating-radius setup the owner just passed on.

## 4. Recommended application

**Daylight Window (working title).** The student is ride planner for a fictional after-work mountain bike club near Hartford, Connecticut. The club rides state-park trails, and Connecticut's state parks are open "8 a.m. to sunset" with night riding prohibited (F1), so every ride has to be off the trail by sunset. The student gets a year of sunset times computed with NOAA's published solar equations (F2, F3), checks a few against an independent table (F4, F5), sees that the data repeat every year, fits `S(t) = k + a sin(b(t − h))` to them, and answers the central question: **between which dates can a ride that starts at 5:00 pm (standard time) and lasts 75 minutes finish before sunset?** It's the strongest option because the periodic behaviour is in the data itself rather than built up from many small physical corrections, the constraint is a real published rule, and every parameter has a plain meaning: the midline is the year's average sunset, the amplitude is how far sunset swings, the period is one year and the phase shift is when sunset crosses its average in spring. It is also honest about its limits in a way students can see: the fitted curve and the NOAA-computed data disagree by up to about 12 minutes, so the model's season starts about a week earlier than the data's (§6). Topic coverage:

- **Graphing sine and cosine:** sketch the sunset model for one year from five key points (spring midline crossing, maximum, autumn midline crossing, minimum, next crossing); write an equation from a graph of the data.
- **Periodic functions:** decide which year-long traces are periodic (sunset times, day length; a growing ridership total is not), fit a sinusoid to the computed sunset data, and graph `cot` and `tan` of the sun's elevation through the tree-shadow extension (A6).
- **Amplitude and period:** amplitude ≈ 1.5 h of sunset swing (≈ 3 h for day length); period 365 days; frequency 1/365 cycles per day, compared with the sun's daily cycle (period 1 day).
- **Phase shifts:** the phase shift is the spring midline crossing (day ≈ 76); day length is the same shape shifted to day ≈ 80 with a different midline and amplitude. Combined shifts: converting to daylight-saving clock time (+1 h midline), a September-start "club year" (horizontal shift), and a second location (Tucson, from candidate 5) with a different midline and amplitude.
- **Inverse trigonometric functions:** solve `18 + 1.5 sin(2π/365 (t − 76)) = 18.25` with arcsin, explain why arcsin returns only one angle in [−π/2, π/2], and find the autumn date from the second solution π − arcsin(1/6).

## 5. Verified facts

All accessed 2026-11-28 or 2026-11-29, as marked.

| # | Claim (exact, with units) | Source (title, organization, URL) | Tier | Where in the source | Accessed | Scope / limits |
|---|---|---|---|---|---|---|
| F1 | "Connecticut State Parks and Forests are open every day from 8 a.m. to sunset." "Therefore, night-riding is prohibited." | "Mountain Biking," Connecticut Department of Energy and Environmental Protection (DEEP), https://portal.ct.gov/deep/state-parks/recreation-information/mountain-biking | A | Body text; page footer "Content last reviewed July 2020" | 2026-11-28 | One state's park rule, reviewed 2020. Other land managers' hours differ |
| F2 | NOAA's Solar Calculator is for finding "Sunrise, Sunset, Solar Noon and Solar Position for Any Place on Earth"; its outputs include apparent sunrise and sunset, solar noon, solar declination, equation of time, and solar azimuth/elevation (Az/El). It "is no longer actively supported or maintained," NOAA "cannot guarantee its accuracy," and "the actual observed values of sunrise, sunset and solar position may differ." | NOAA Solar Calculator, NOAA Global Monitoring Laboratory, https://gml.noaa.gov/grad/solcalc/ | A | Page subtitle; results panel; notice | 2026-11-28 | A calculator, not observations. No longer maintained |
| F3 | The calculations "are based on equations from Astronomical Algorithms, by Jean Meeus." Sunrise and sunset are "theoretically accurate to within a minute for locations between +/- 72° latitude" (within 10 minutes outside that). Spreadsheets "calculate solar data for a day or a year at a specified site." | "Solar Calculation Details," NOAA Global Monitoring Laboratory, https://gml.noaa.gov/grad/solcalc/calcdetails.html | A | Calculation details; accuracy paragraph; spreadsheet downloads | 2026-11-28 | Same maintenance notice as F2. Hartford (≈41.8° N) and Tucson (≈32.2° N) are inside ±72° |
| F4 | Hartford, CT, 2026 (local time, "adjusted for DST when applicable"): June 1 sunrise 5:18 am, sunset 8:19 pm, day length 15:00:40; June 21 sunrise 5:16 am, sunset 8:29 pm, 15:12:51; June 30 sunrise 5:19 am, sunset 8:29 pm, 15:10:02. | "Hartford, Connecticut: sunrise, sunset and daylength, June 2026," timeanddate.com, https://www.timeanddate.com/sun/usa/hartford?month=6&year=2026 | B (independent reference service; see §11 Q5) | Monthly table | 2026-11-28 | Used **only** to cross-check the NOAA-equation values (§6), never as the model's data source |
| F5 | Hartford, CT, December 2026 (local time): Dec 1 sunrise 6:58 am, sunset 4:20 pm, 9:22:22; Dec 21 sunrise 7:14 am, sunset 4:23 pm, 9:08:31; Dec 31 sunrise 7:17 am, sunset 4:29 pm, 9:11:55. | "Hartford, Connecticut: sunrise, sunset and daylength, December 2026," timeanddate.com, https://www.timeanddate.com/sun/usa/hartford?month=12&year=2026 | B (as F4) | Monthly table | 2026-11-28 | Cross-check only, as F4 |
| F6 | "24 Hours in the Old Pueblo" is "a team relay and solo rider mountain bike event," Feb 12–14, 2027, in Tucson, AZ. The race starts at noon on Saturday, February 13, and ends 24 hours later at noon on Sunday, February 14. | "24 Hours in the Old Pueblo," Epic Rides, https://epicrides.com/events/24-hours-in-the-old-pueblo/ | A (event organizer) | Event overview | 2026-11-29 | One event, one year. The 2027 event is listed as full |
| F7 | "Riders must have a primary light rated at a minimum of six watts or 150 lumens during the night ride." "Riders must also carry a secondary light such as a small flashlight, penlight or similar lighting system." "The race begins at 12:00 PM on Saturday and ends 24 long grueling hours later at 12:00 PM Sunday." | "Rules and Expectations," 24 Hours in the Old Pueblo event guide, Epic Rides, https://epicrides.com/events/24-hours-in-the-old-pueblo/event-guide/rules-and-expectations/ | A (event organizer) | Rules list | 2026-11-29 | Event rules, not general lighting guidance |
| F8 | Tucson, AZ (local time): Feb 13, 2027 sunrise 7:08 am, sunset 6:08 pm, day length 10:59:59, civil twilight 6:42 am–6:33 pm; Feb 14, 2027 sunrise 7:07 am, sunset 6:08 pm, 11:01:47, civil twilight 6:42 am–6:34 pm. | "Tucson, Arizona: sunrise, sunset and daylength, February 2027," timeanddate.com, https://www.timeanddate.com/sun/usa/tucson?month=2&year=2027 | B (as F4) | Monthly table | 2026-11-29 | Cross-check for candidate 5's NOAA-equation values |
| F9 | "Recreation workers organize, conduct, and promote a variety of group activities for leisure and other purposes." They "may spend much of their time outdoors leading activities such as hiking," and work in settings "including recreation centers, parks, and summer camps." | "Recreation Workers," Occupational Outlook Handbook, U.S. Bureau of Labor Statistics, https://www.bls.gov/ooh/personal-care-and-service/recreation-workers.htm | A | What They Do; Work Environment | 2026-11-29 | General occupation, not MTB-specific |

**Computed values (not facts, but checked against them).** On 2026-11-29 the NOAA spreadsheet equations (F3, Meeus) were implemented in Python for Hartford (41.7658° N, 72.6734° W, standard time UTC−5) for every day of 2026. They match F4/F5 to within one minute on every date compared (for example, June 21: 4:16 am / 7:29 pm EST = 5:16 am / 8:29 pm EDT; Dec 21: 7:15 am / 4:23 pm vs F5's 7:14 / 4:23). The same code for Tucson (32.2226° N, 110.9747° W, UTC−7) gives Feb 13, 2027 sunset 6:08 pm and Feb 14 sunrise 7:07 am, matching F8. These are what the lesson's dataset should be built from; the spec's answer key must regenerate them.

## 6. Modeling assumptions

| # | Assumption | What it simplifies | Why it's reasonable | Based on facts |
|---|---|---|---|---|
| A1 | Sunset time through the year is modelled as one sinusoid, `S(t) = k + a sin(2π/365 (t − h))`, t = day of year. | Real sunset times are not a pure sinusoid: the latest sunset (≈ June 27) and earliest (≈ Dec 8) are not at the solstices, so the best-fit sine misses the computed data by up to about 12 min. | It's the fit students would make; the misfit is visible and becomes a discussion point, not a hidden error | F2, F3 (data), F4, F5 (check) |
| A2 | Times are in **standard time** (EST, UTC−5) all year. | Ignores the daylight-saving jump in clock time. | A clock-time jump would break the sinusoid; converting to daylight time is used deliberately as a +1 h vertical shift in `combine-shifts` | F4 (notes DST adjustment) |
| A3 | Period is exactly 365 days. | Ignores leap years and the slight year-to-year drift. | Error is under a day per year | F3 |
| A4 | "Finish by sunset" is the club's rule, read from F1's park hours. | Real riders might also consider civil twilight, tree cover and cloud. | F1's rule names sunset itself | F1 |
| A5 | The club location is one point (Hartford city coordinates, chosen by the researcher, not taken from a source) and every trail is treated as at that point. | Real trails are spread over the state, and sunset shifts by about 4 minutes per degree of longitude. | Keeps one dataset; any CT location gives a similar curve | F3 |
| A6 | (Extension for `other-trig-graphs`) A tree of height H on flat ground casts a shadow of length L = H cot e, where e is the sun's elevation angle (an output of F2's calculator); tan e is the slope of the sun's ray. | Flat ground, a vertical tree, a point-like sun. Geometry, not a published trail-planning formula. | It's honest geometry that motivates the reciprocal function and its asymptote as e → 0 (sunset), labelled as an extension | F2 (elevation is a calculator output) |

**The proposed classroom numbers** (computed 2026-11-29 from the NOAA equations; to be re-verified in the spec's answer key):

- **Sunset model (EST, hours):** least-squares fit k = 17.951, a = 1.510, h = 76.3. Rounded classroom model: **S(t) = 18 + 1.5 sin(2π/365 (t − 76))**. Computed extremes: latest 7:30 pm EST (June 27), earliest 4:20 pm EST (Dec 8).
- **Day-length model (hours):** fit k = 12.212, a = 2.948, h = 80.8 (max residual 7.5 min). Rounded: **D(t) = 12.2 + 3 sin(2π/365 (t − 80))**. Computed extremes: 15:13 (June 21), 9:08 (Dec 21). Students can notice the midline is not 12 h; the reason is in §11 Q4.
- **Central question:** ride starts 5:00 pm EST (6:00 pm daylight time), lasts 75 min, so sunset must be ≥ 6:15 pm EST: 18 + 1.5 sin(·) = 18.25 → sin(·) = 1/6 → arcsin(1/6) ≈ 0.1674 rad (9.59°) → t ≈ 85.7 (≈ March 26) and t ≈ 248.8 (≈ September 5), a 163-day window. The NOAA-computed data give April 1 to September 6 (159 days): the model starts the season about six days early.
- **Variants:** sunset ≥ 6:00 pm EST: model day 76 to 258.5 (≈ Mar 17 to Sep 15), data Mar 18 to Sep 15. Sunset ≥ 7:00 pm EST: arcsin(2/3) ≈ 41.81°, model ≈ Apr 28 to Aug 4, data May 12 to Aug 8 (a two-week spring miss; good for "when does the model let you down?"). Day length ≥ 14 h: model ≈ Apr 27 to Aug 13, data May 1 to Aug 11.
- **Shadow extension (A6):** a 20 m tree at e = 15° casts 20 cot 15° ≈ 74.6 m; at 30°, ≈ 34.6 m. Angles here are illustrative round values; the spec should label them so or take them from F2's calculator.
- **Tucson comparison (candidate 5 numbers, for combined shifts):** race-weekend sunset 6:08 pm, sunrise 7:07 am MST, so about 12.98 h of the 24 race hours are between sunset and sunrise.

## 7. Fictional elements

- **The club** (a fictional name, e.g. "a fictional after-work ride club near Hartford") and its ride plan (5:00 pm start, 75-minute ride). Label: "Fictional club and ride plan. The park-hours rule is real (Connecticut DEEP)."
- **The date ranges students report** are model outputs, not park-published dates. Label: "Model results, not official park dates."
- **The tree heights and sun angles** in the shadow extension. Label: "Illustrative numbers."
- The sunset dataset is **not** fictional: it's computed from NOAA's published equations, and must be labelled "computed with NOAA's solar equations, not observed."
- No real rider's data. Connecticut DEEP, NOAA and Epic Rides are named only as sources, never as partners.

## 8. Careers

| Career | What they do | Math connection | Source |
|---|---|---|---|
| Recreation worker (e.g. leading outdoor group activities in parks) | Organize, conduct and promote group activities, often outdoors, in parks and recreation centers | Planning activity schedules around park hours and daylight; reading seasonal patterns | F9 (BLS) |

No other career was verified this session (see §11 Q7).

## 9. Events and industry examples

- **Connecticut State Parks' sunset closure and night-riding ban** (F1): the real rule behind the planning question.
- **24 Hours in the Old Pueblo** (Epic Rides, Tucson, Feb 12–14, 2027): a real race where riders must carry ≥150-lumen lights for night laps (F6, F7). Named as context only, never as affiliation.
- **NOAA's Solar Calculator** (F2, F3): where the sunset data come from.

## 10. Required disclaimers

1. "This is a model. Real sunset times don't follow a perfect sine curve. Our fitted curve can be off by about 12 minutes, so always check the actual sunset time for the day you ride."
2. "Sunset data are computed with NOAA's published solar equations, not observed, and NOAA notes real sunrise and sunset can differ. Times are standard time unless stated."
3. "The club and its ride plan are fictional. The park-hours rule is from Connecticut DEEP and may change; check the land manager's current rules."
4. "Nothing here is advice on when or whether to ride, or on lights. Follow the rules of the land manager or event and your own judgment."

## 11. Open questions for the owner

1. **Approve the concept?** Daylight Window (candidate 1) is recommended; the runner-up is the 24-Hour Race Lights-On Planner (candidate 5), which is fully sourced (F6–F8) and could also be folded in as the lab's final "new location" challenge. Please approve one by name, or choose another candidate.
2. **Is this less fiddly?** The model has one formula, four parameters and a single threshold. Its one built-in "gotcha" is that the model and the data disagree by days near the season's ends. Keep that as a teaching point, or hide it and only use thresholds where they agree closely (e.g. the 6:00 pm one)?
3. **Clock time:** standard time throughout (clean sinusoid), with daylight time only as a +1 h shift exercise? **Not verified:** the 2026 U.S. daylight-saving start and end dates were not sourced this session; if the lesson names them, research must add a Tier A source (e.g. NIST or U.S. DOT).
4. **Not verified:** why the day-length midline is ≈ 12.2 h, not 12 h. The NOAA spreadsheet's sunrise uses a 90.833° zenith (refraction and the sun's disc), but the fetched page didn't say so in words; the USNO "Rise, Set, and Twilight Definitions" page (https://aa.usno.navy.mil/faq/RST_defs) would confirm it, but it and all other aa.usno.navy.mil pages returned connection resets on 2026-11-28/29. Leave it out, or ask research to re-try?
5. **Tier of timeanddate.com:** used only to cross-check computed values (F4, F5, F8). It's an established reference service, but not one of the source guidelines' named Tier B types. If you'd rather not cite it, the cross-check can be redone against the USNO tables once that site responds; the model data don't depend on it.
6. **Course-map hooks:** three Unit 5 topic hooks describe pedals. If this concept is approved, should the hooks be updated to match the lab when it ships?
7. **Careers not verified:** no official listing was found for an MTB-club ride leader or a park "trail operations" role specifically; only the general BLS recreation-worker profile (F9) is used.
8. **Not verified (set-aside candidates):** Minneapolis Parks' freeze–thaw closure wording and the Central Wasatch trail-count finding were seen only in search snippets; the Austin trail-counter dataset and NOAA monthly normals were not opened. Broward County's MTB trail rules page (sunset closure) returned HTTP 403.
