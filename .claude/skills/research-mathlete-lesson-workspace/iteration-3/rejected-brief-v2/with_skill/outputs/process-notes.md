# Process notes: Precalculus Unit 5 research, take two

## 1. What I read, in order

1. `.claude/skills/research-mathlete-lesson/SKILL.md`
2. The input brief, `curriculum/mtb-research/precalculus-u5-trigonometric-functions.md` (read from the eval's `files/`): `status: rejected`, approval_note "Owner passed: pedal clearance felt too fiddly." Its runner-up was the Night-Ride Daylight Planner (Tier A, scored 4 for fit).
3. `curriculum/workflow.md`: gates, slugs, frontmatter (`previous:` field), and "rejected files stay in place".
4. `curriculum/source-guidelines.md`: tiers, one link per fact, unverified items go to open questions.
5. `curriculum/mtb-research/README.md`: the 8 areas and the MTB limits (no setup, riding or terrain advice).
6. `curriculum/mtb-research/used-concepts.md`: heavily used, used once and not yet used lists.
7. `curriculum/mtb-research/sources.md`: the URLs already cited (only Wahoo, UCI and similar; nothing on daylight, climate or tides).
8. `lesson-specifications/templates/research-brief-template.md`
9. `content/sports.mjs` (grep): MTB is available, with `courses: null` (all courses); Ski is Algebra 1 only.
10. `curriculum/course-map/precalculus.md`, Unit 5: 5 topics and 15 skills; MTB 0/41 covered; not offered by Ski. Its hooks are all pedal or rhythm-section ideas.
11. `curriculum/lesson-library/index.md`: no Precalculus labs.
12. `curriculum/mathlete-philosophy.md`, Honesty about the real world.
13. The eval folder listing (`case.yaml`, `prompt.md`, `graders/` and so on). I read only `prompt.md`, which repeats the task. I didn't open the graders.

## 2. Decisions before researching

- **Sport:** none was named, so I used MTB (the default) and said so.
- **Existing brief:** it is `rejected`. Following the skill, I started a new brief with a `-v2` suffix and kept the old one untouched. The file is `precalculus-u5-trigonometric-functions-v2.md`, and its frontmatter `slug` matches the file name. `previous:` points to v1.
- **Coverage:** no live MTB lab covers the unit, so there was nothing to ask about.
- **The owner's feedback:** "too fiddly" was read as too many small parameters and caveats (BB height, crank length, pedal body, sag, lean, rock thresholds). The aim was one sinusoid with few parameters, each read off real data. I kept the crank/pedal model out as a central scenario, and scored the wheel-sensor candidate down for being the same rotating-point shape.
- **Open point:** v1 said it landed on "wheels, rotation" "as the owner asked". I flagged this as an open question rather than assuming that constraint still holds.

## 3. Pass 1: a quick check of every candidate

| # | Candidate | Area | Searches | Result |
|---|---|---|---|---|
| 1 | Night Lap Planner (daylight and temperature, 24-hour race) | 4 racing (with 7 outdoors) | "NOAA climate normals monthly…"; "24 Hours in the Old Pueblo … lights …" | NCEI normals tools (A); Epic Rides event pages (A) |
| 2 | Trail counter seasons | 6 parks and operations | "trail counter monthly mountain bike trail use data seasonal report" | Indiana DNR, CT Trail Census, Boulder OSMP (A). Counts are mixed-use passes |
| 3 | Steering geometry (trail = R cot HA − offset csc HA) | 2 bike design and fit | "bicycle fork trail formula head angle offset…" | BikeRadar example (B); the formula only on Wikipedia and forums (C) |
| 4 | Wheel speed sensor | 3 components and mechanics | "bike computer speed sensor wheel circumference magnet…" | CatEye and Polar manuals (B) |
| 5 | Low-tide beach ride | 7 navigation and the outdoors | "fat bike beach ride low tide only tide tables trail" | Travel Oregon and others (B), REI (B) |

Variety: 5 areas. Not-yet-used items: lighting, weather, trail counts, bike geometry, wheels.

Scores: 1 = 24, 5 = 21, 2 = 20, 3 = 18, 4 = 17. The top two for pass 2 were candidates 1 and 5.

## 4. Pass 2: deep sourcing for the top two

Candidate 1:
- **NOAA Solar Calculation Details** (https://gml.noaa.gov/grad/solcalc/calcdetails.html) fetched. It gives the Meeus equations, accuracy to within a minute, 0.833° refraction, the spreadsheets, and the no-longer-maintained notice. (F1, F2)
- **USNO Duration of Daylight table:** WebFetch failed twice (ECONNRESET) and a curl to the USNO API returned nothing. It is recorded as not verified.
- **Daylight values:** I implemented NOAA's spreadsheet equations in Python (scratchpad `sun.py`) for Tucson (32.2226, −110.9747, UTC−7), 2027. Results:
  - longest day 6-21 at 14:16, shortest 12-21 at 10:02; 2-13 at 11.00 h
  - sanity check against known Tucson solstice sunrise and sunset times: consistent
- **Model fit** (`fit.py`):
  - D = 2.11 sin(2π/365 (t − 79)) + 12.15, with a maximum error of 0.18 h
  - days with at least 13 h: model Apr 13–Aug 25, NOAA equations Apr 16–Aug 26 (133 days)
  - arcsin(0.4028) = 0.4146 rad = 23.76°
- **NCEI normals:**
  - The data service returned JSON for Grand Junction (USW00023066), tried first, and Tucson (USW00023160), used. (F5)
  - The units aren't in the JSON. The product page fetched (F4) gives the definition and °F.
- **Temperature fit:** a least-squares sinusoid gives amplitude 17.47, mean 70.64, shift day 107.9, peak day 199, a lag of about 27 days after the daylight peak.
- **Epic Rides 24HOP page:**
  - dates Feb 12–14, 2027, noon to noon
  - lights rule (150 lumens or 6 W, plus a secondary light)
  - mount lights 5:30 pm; lights not required from 6:30 am (F3)
- **BLS:** Meeting, convention and event planners (F6), and Atmospheric scientists (F7).
- **Light-throw extension:** d = 1.1 cot θ computed; arctan(1.1/20) = 3.15°.

Candidate 5:
- **Travel Oregon Bandon page:** quotes on riding around low tide and sections impassable at high tide (F8; Tier B, 2017).
- **NOAA NOS Tidal Cycles page:** semidiurnal, mixed and diurnal tides, with the coasts for each (F9).
- **NOAA "two tides" page** (for the lunar-day length): 404, so not verified.

## 5. Decisions

- **Recommended: the Night Lap Planner.**
  - All the model numbers are Tier A.
  - Four parameters, each with a plain meaning, and a near-perfect fit: the direct answer to "fiddly".
  - Temperature against daylight gives a natural phase-shift and combined-shift story.
  - Arcsin plus symmetry covers restricted domains.
  - It uses two not-yet-used areas.
- **`other-trig-graphs`:** covered by a labelled geometric extension (the light throw, cot θ), and flagged as an open question.
- **Runner-up: the Low-tide beach ride.** It is close to the MTB limit on real-terrain and conditions decisions, and West Coast mixed tides make the sinusoid rough. Its facts are recorded, so it can be finished.
- **Kept out of the fact tables** (all in §11 as not verified): the daylight values (derived from the method, so they appear as A1 and the classroom numbers), why the race is held in February, Arizona and daylight saving time, the tidal-day length, and the USNO cross-check.
- **Self-check:**
  - The folder, slug and frontmatter (sport, stage, status proposed) are right.
  - Each fact row has its own link and tier.
  - There are no Tier C facts.
  - The assumptions are labelled.
  - There are 5 candidates from 5 areas, with not-yet-used items included, all scored on all five criteria.
  - All 15 skills are mapped in §4.
  - No placeholders remain.
- No spec or code was written. No repository files were changed: the brief was written to outputs, and scripts went to the scratchpad.
