---
slug: ski-algebra-1-u3-linear-relationships
sport: ski
stage: research
status: approved
approved_by: owner
approved_on: 2026-11-29
approval_note: "Approved in chat: “Approved: lift line.”"
---

# Research brief: Mathlete Ski, Algebra 1 Unit 3, Linear Relationships

> Rules: `curriculum/workflow.md` (gates) and `curriculum/source-guidelines.md` (sources, facts vs assumptions), plus `curriculum/ski-research/README.md` (the areas of skiing, source examples and limits). All sources were accessed on 2026-11-29.
>
> **Checked:** every quoted fact (F1–F15) was re-opened and found word for word on its page on 2026-11-29. F6 was recounted from the yearbook's text: 34 detachable chairlift entries, 27 of them at 5.0 m/s.

## 1. Scope

- **Course and unit:** Algebra 1, Unit 3: Linear Relationships (`curriculum/course-map/algebra-1.md`)
- **Topics and their skills to exercise:**

| Topic (id) | Skills |
|---|---|
| Coordinate Plane (`alg1.coordinate-plane`) | `read-axes`: identify the axes, origin and quadrants · `name-points`: read the coordinates of a point · `scales`: read graphs whose axes use different scales |
| Graphing Ordered Pairs (`alg1.graphing-ordered-pairs`) | `plot-points`: plot ordered pairs on a coordinate plane · `table-to-graph`: graph a table of values · `describe-patterns`: describe a pattern in plotted points |
| Slope and Rate of Change (`alg1.slope-and-rate-of-change`) | `slope-as-rate`: understand slope as a rate of change · `calculate-two-points`: calculate slope using two points · `interpret-sign`: interpret positive and negative slope · `real-world-slope`: understand slope in real-world scenarios, including percentage grade |
| Positive and Negative Slope (`alg1.positive-and-negative-slope`) | `classify-slope`: classify a slope as positive, negative, zero or undefined · `direction`: connect the sign of slope to the direction of a line · `undefined-slope`: explain why a vertical line has undefined slope |
| Linear Relationships (`alg1.linear-relationships`) | `constant-rate`: recognize a constant rate of change · `linear-from-table`: decide whether a table is linear · `compare-representations`: connect tables, graphs, equations and words |
| Proportional Relationships (`alg1.proportional-relationships`) | `constant-of-proportionality`: find the constant of proportionality · `proportional-or-not`: decide whether a relationship is proportional · `write-y-equals-kx`: write and use y = kx |

Six topics, 19 skills.

- **Already covered in this sport by:** nothing yet. The course map shows "Covered by (Ski): nothing yet" for all six topics, and Algebra 1 has 0 of 42 topics with a live Ski activity.
- **Context, not coverage:** Mathlete MTB covers all six topics with Map the Line (`learning-lab/slope-lab/`), built around trail profiles, elevation and percent grade. A Ski lesson for the same unit is open, but it should not just be Map the Line on snow (see §2).

## 2. Scenarios to avoid

From `ski-research/used-concepts.md`, `mtb-research/used-concepts.md` and `lesson-library/index.md`:

- **MTB's Map the Line (trail profiles, slope and grade):** the MTB lab for this same unit. A "ski-run profile and percent grade" lesson would move it onto snow. This brief's recommendation uses the profile of a **chairlift**, not a run, and puts the weight on constant cable speed, capacity and proportional reasoning. Slope runs are only a small contrast inside it (a skier going down is the negative slope).
- **Ski Carve Lab (sidecut, turn radius, edge angle):** not close to this unit. Avoided.
- **Planned Ski Lab tools** (`js/lab-categories.js`):
  - *Slope Angle Finder* and the Mountain Ops focus "rate a run by its steepest pitch" sit right next to candidate 3 (trail ratings). That is one reason candidate 3 was set aside.
  - *Snowmaking Planner* is the same idea as candidate 4.
  - *Gate Timing Challenge* is close to candidate 5.
  - The recommendation (chairlifts) matches none of the planned tools.
- **MTB heavily used:** jump trajectories (so no kicker or airtime candidate), race timing and splits (candidate 5 is framed as course geometry, not timing), bike parks and building features. MTB's Uplift (Algebra 1 systems) is set in bike-park operations, but it prices shuttle plans as systems of equations. It doesn't model a lift's geometry or rates. The recommendation is in the same broad "operations" world but uses different math and a different object.

## 3. Candidate applications (at least five)

**Variety rule:**
- The six candidates come from five areas of skiing (README numbering): 1 snow and mountain science, 3 mountain operations, 4 racing and events, 6 terrain parks and freestyle, 7 navigation and the outdoors.
- Candidates 1, 2, 3 and 4 are on the Ski "Not yet used" list: lift capacity, line speed and queues; snowfall and temperature records (SNOTEL); trail difficulty ratings and slope angle on trail maps; snowmaking water use.

**Pass 1 (quick check, every candidate):**

| # | Application (what the student does) | Area | Skills it exercises | Grounding found in pass 1 (tier, or "none found") | Repetition risk (what it's close to) |
|---|---|---|---|---|---|
| 1 | **Lift Line.** Plan a fictional resort's new detachable chairlift. Plot terminals and towers on a plan grid and a profile. Find the line's slope and percent grade, classify up, down, flat and vertical. Use the constant cable speed to build distance-time and riders-time tables, and decide which relationships are proportional. | 3 mountain operations | All 19, including `undefined-slope` (a tower is a vertical segment) and `proportional-or-not` (distance along the cable vs elevation above sea level) | **Tier B:** Doppelmayr's 2023 yearbook lists inclined length, vertical rise, speed and capacity for 34 detachable chairlifts. **Tier A:** Forest Service ski-area master development plan tables (lift slope length, vertical rise, design capacity). | Low. Ski "not yet used". Nearest is MTB Uplift (shuttle pricing, different math). |
| 2 | **Snow Desk.** Read a SNOTEL-style mountain station record: daily snow depth, snow water equivalent and air temperature. Plot it, find rates (inches per day) for storms and settling, decide which stretches are linear, and test whether SWE is proportional to depth. | 1 snow and mountain science | 17 of 19. Quadrants come from sub-zero temperatures. `undefined-slope` has no natural case. | **Tier A:** USDA NRCS SNOTEL (via Drought.gov), EPA snowpack indicator, peer-reviewed snow-density paper | Low. Ski "not yet used". MTB "weather" also unused. |
| 3 | **Rate the Run.** Turn trail-map elevations into percent grade and degrees, then rank runs. | 3 mountain operations, 7 navigation | Slope, grade, classification | **Tier B:** NSAA says ratings are relative to each area. Grade ranges per rating were found only in Wikipedia-style summaries (**Tier C**). | **High.** This is Map the Line on snow, and it overlaps the planned *Slope Angle Finder*. It also drifts toward judging terrain. |
| 4 | **Snowmaking Math.** Gallons of water per acre-foot of snow, and hours of pumping vs inches of base made. | 3 mountain operations | Strong for proportional relationships, weak for slope and the coordinate plane | **Tier B / press:** resort blogs and news give 139,000 to 200,000 gal per acre-foot and disagree with each other | Medium. Overlaps the planned *Snowmaking Planner*. |
| 5 | **Course Check.** Average gradient of alpine race courses from vertical drop and length, and checking a fictional course against FIS ranges. | 4 racing and events | Slope, percent grade, rate | **Tier A:** FIS ICR exists. Pass 1 found only the FIS Masters slalom vertical drop (120 to 180 m). The main ICR ranges weren't reached. | Medium. Racing sits next to MTB's heavily used race timing and the planned *Gate Timing Challenge*. |
| 6 | **Pipe Profile.** Cross-section and long profile of a competition halfpipe: pitch of the flat, near-vertical top of the walls, wall height on a coordinate grid. | 6 terrain parks and freestyle | Coordinate plane, slope and classification (vertical walls give undefined slope). Linear and proportional topics are forced. | **Tier A:** FIS halfpipe venue requirements: 22 ft (6.7 m) walls, 18° ± 1° pitch, more than 150 m long | Low to medium. Freestyle, but not airtime. |

**Scores** (1 to 5 each):

| # | Math is necessary | Real grounding | Low repetition | Engaging for students | Feasible as an interactive | Total /25 |
|---|---|---|---|---|---|---|
| 1 Lift Line | 5 | 4 | 5 | 4 | 5 | **23** |
| 2 Snow Desk | 4 | 5 | 5 | 4 | 5 | **23** |
| 3 Rate the Run | 5 | 2 | 2 | 4 | 5 | 18 |
| 4 Snowmaking Math | 3 | 3 | 4 | 3 | 4 | 17 |
| 5 Course Check | 4 | 4 | 3 | 4 | 4 | 19 |
| 6 Pipe Profile | 4 | 5 | 4 | 5 | 3 | 21 |

**Why the scores are what they are:**
- **Lift Line, grounding 4:** the classroom numbers rest on two independent Tier B sources (Doppelmayr's yearbook and Sunday River's own page). The Tier A Forest Service tables confirm what gets measured, but the figures in them could not be read (§11).
- **Snow Desk, math 4:** it has no natural vertical-line case.

**The tie at 23 and how it was broken:** Lift Line is recommended because one object (a chairlift) needs every one of the 19 skills:
- the vertical tower gives `undefined-slope`
- distance along the cable (proportional to time) and elevation above sea level (not proportional) give a genuine `proportional-or-not` decision
- every rate in it is constant by design, which makes it a clean introduction to linearity

Snow Desk's data is real but mostly *not* linear, so it fits best as a contrast, or as a later Data and Statistics lesson. The owner may prefer it, and it's fully sourced in pass 2 (§5b).

**Why each lower-scoring candidate was set aside:**
- **3 Rate the Run:** this is MTB's Map the Line moved onto snow. It overlaps the planned Slope Angle Finder, its grade-per-rating numbers are Tier C only, and it edges toward judging real terrain.
- **4 Snowmaking Math:** its sources are resort marketing and press, with figures that disagree. It barely uses slope or the coordinate plane, and it duplicates the planned Snowmaking Planner.
- **5 Course Check:** the main FIS vertical-drop ranges weren't verified in pass 1. It also sits beside race timing (heavily used in MTB) and the planned Gate Timing Challenge.
- **6 Pipe Profile:** excellent Tier A geometry and very engaging. But the transitions are curves, and the linear and proportional half of the unit would be forced. Worth keeping for Geometry or Precalculus if Ski adds those courses.

## 4. Recommended application

**Lift Line: plan the Summit Express.**

**The student's role:** a junior lift planner at a fictional resort who must present a new detachable quad chairlift to the mountain operations team.

**The central question:** "How steep is the line, how fast does it climb, and how many skiers can it move?"

**How it covers every topic:**
1. **Coordinate Plane:** students read a plan-view grid centred on the base lodge. Terminals, towers, the patrol hut and the snowmaking pump house sit in all four quadrants. Then they read a profile whose axes use different scales (metres across, metres up).
2. **Graphing Ordered Pairs:** they plot the survey table of tower positions (horizontal distance, elevation) and describe the pattern. The tower tops line up, while the ground beneath them doesn't.
3. **Slope and Rate of Change:** they find the line's slope from the two terminals and from any two towers, then express it as a percent grade. They compare it with the shape of real lifts (F1 to F5).
4. **Positive and Negative Slope:** they classify the ride up (positive), the run back down (negative), the flat unload ramp (zero) and a tower (vertical: undefined), and explain why the vertical case has no slope.
5. **Linear Relationships:** a constant cable speed gives a linear distance-time table. Students contrast it with a table that isn't linear (the same ride with the terminal slow-down) and connect the table, graph, equation and words.
6. **Proportional Relationships:**
   - distance along the cable = speed × time, and riders delivered = riders per minute × minutes. Both are y = kx.
   - students decide why elevation above sea level vs time is *not* proportional (it starts at the base elevation), while metres climbed vs time is.

**Why it's the strongest option:**
- Every skier rides lifts, and lift speed and lift lines are things students talk about.
- The numbers are real manufacturer specifications.
- It's on the Ski "not yet used" list and is none of the planned Ski Lab tools.
- It's clearly not Map the Line on snow: the line is a cable, not a trail, and the lesson is about rates and proportionality more than terrain.

## 5. Verified facts

### 5a. Recommended concept (Lift Line)

| # | Claim (exact, with units) | Source (title, organization, URL) | Tier | Where in the source | Accessed | Scope / limits |
|---|---|---|---|---|---|---|
| F1 | The Jordan 8 detachable eight-seat chairlift (8-CLD-B) at Sunday River, Newry, Maine, USA: inclined length 1,450 m, vertical rise 404 m, speed 6.0 m/s, capacity 3,600 PPH. | Doppelmayr Group Yearbook 2023 (English), Doppelmayr, https://www.doppelmayr.com/wp-content/uploads/2023/04/Jahrbuch_2023_Innenseiten_RZ_2_EN_RGB_Einzelseiten.pdf | B | "Detachable Chairlifts" section, Jordan 8 entry (contents p. 60) | 2026-11-29 | One installation's figures, as published by its manufacturer. Inclined length is measured along the line, not horizontally. |
| F2 | Big Red Express (6-CLD), Whistler Blackcomb, Canada: inclined length 2,463 m, vertical rise 554 m, speed 5.1 m/s, capacity 3,600 PPH. | Doppelmayr Group Yearbook 2023, https://www.doppelmayr.com/wp-content/uploads/2023/04/Jahrbuch_2023_Innenseiten_RZ_2_EN_RGB_Einzelseiten.pdf | B | Detachable Chairlifts, Big Red Express entry (contents p. 76) | 2026-11-29 | One installation |
| F3 | Colter (6-CLD), Grand Targhee, Alta, Wyoming, USA: inclined length 1,455 m, vertical rise 555 m, speed 5.0 m/s, capacity 2,383 PPH. | Doppelmayr Group Yearbook 2023, https://www.doppelmayr.com/wp-content/uploads/2023/04/Jahrbuch_2023_Innenseiten_RZ_2_EN_RGB_Einzelseiten.pdf | B | Detachable Chairlifts, Colter entry (contents p. 81) | 2026-11-29 | One installation. Its rise-to-inclined-length ratio, 555/1,455 ≈ 0.381, is among the steepest in the section; the steepest is Trönderexpressen Upper Section (Oppdal, Norway: 335 m over 814 m ≈ 0.412, same yearbook, contents p. 68). |
| F4 | Disciples 8 (8-CLD), Boyne Mountain, Michigan, USA: inclined length 788 m, vertical rise 126 m, speed 5.0 m/s, capacity 3,200 PPH. | Doppelmayr Group Yearbook 2023, https://www.doppelmayr.com/wp-content/uploads/2023/04/Jahrbuch_2023_Innenseiten_RZ_2_EN_RGB_Einzelseiten.pdf | B | Detachable Chairlifts, Disciples 8 entry (contents p. 62) | 2026-11-29 | One installation (a gentle Midwest lift) |
| F5 | Whiteway Quad (4-CLD), Windham Mountain, New York: 519 m, 118 m, 5.0 m/s, 2,400 PPH. Burns Express (4-CLD), Deer Valley, Utah: 311 m, 59 m, 5.5 m/s, 2,400 PPH. | Doppelmayr Group Yearbook 2023, https://www.doppelmayr.com/wp-content/uploads/2023/04/Jahrbuch_2023_Innenseiten_RZ_2_EN_RGB_Einzelseiten.pdf | B | Detachable Chairlifts, entries on contents pp. 88 and 89 | 2026-11-29 | Two four-seat detachables at 2,400 PPH |
| F6 | Across all 34 detachable chairlift entries in the yearbook:<br>• speeds range from 3.0 to 6.0 m/s, with most at 5.0 m/s<br>• capacities range from 1,420 to 4,000 PPH | Doppelmayr Group Yearbook 2023, https://www.doppelmayr.com/wp-content/uploads/2023/04/Jahrbuch_2023_Innenseiten_RZ_2_EN_RGB_Einzelseiten.pdf | B | Detachable Chairlifts section (all entries, read from the PDF's text) | 2026-11-29 | One manufacturer's 2022–23 projects, not an industry survey. The count was made by this research from the listed entries. |
| F7 | Sunday River says Jordan 8 "carries skiers and snowboarders from the base of Jordan Bowl to the summit in just 4.5 minutes", and that each chair seats eight. | Signature Lifts, Sunday River, https://www.sundayriver.com/the-mountain/signature-lifts | B | Jordan 8 section | 2026-11-29 | The resort's own figure, independent of the manufacturer. With F1, 1,450 m ÷ 6.0 m/s ≈ 242 s ≈ 4.0 min at full speed, so the published ride time includes time at slower speeds (terminals). |
| F8 | A Forest Service ski-area 2009 Master Development Plan appendix records each lift's slope length (ft), vertical rise (ft) and actual design capacity (guests/hr) (Tables 5 and 6, "Daily Lift Capacity"). It records each trail's top elevation, bottom elevation, vertical rise, plan length, slope length (ft), average grade (%), max grade (%) and ability level (Tables 3 and 4, "Terrain Specifications"). | 2009 Master Development Plan, appendix, USDA Forest Service, https://www.fs.usda.gov/media/233337 | A | Appendix pp. A-4 to A-12, table headings | 2026-11-29 | Only the **column headings** could be read; the table values are images. It shows what planners measure, including percent grade and the difference between plan (horizontal) length and slope length. No numbers are taken from it. The resort isn't named in the readable text. |
| F9 | The O*NET occupation "Amusement and Recreation Attendants" (39-3091.00) lists the sample job title "Ski Lift Operator". One task is "Provide assistance to patrons entering or exiting amusement rides, boats, or ski lifts…". | O*NET OnLine, U.S. Department of Labor, https://www.onetonline.org/link/summary/39-3091.00 | A | Summary: sample titles; Tasks | 2026-11-29 | Career context |
| F10 | A ski-area job listing for Lift Technician (I, II, III-Senior) says: "Perform and document scheduled inspections, testing, preventative maintenance, and seasonal service of lift systems". Work is done "in accordance with ANSI B77, manufacturer requirements…". | Lift Technician, Lutsen Mountains, https://www.lutsen.com/employment/lift-technician-1 | B | Job description: responsibilities and qualifications | 2026-11-29 | One employer's listing. It shows ANSI B77 is the U.S. standard lift crews work to. It isn't a source for anything in that standard. |

### 5b. Runner-up (Snow Desk), sourced in pass 2

| # | Claim (exact, with units) | Source (title, organization, URL) | Tier | Where in the source | Accessed | Scope / limits |
|---|---|---|---|---|---|---|
| F11 | SNOTEL is an automated network of "over 800 automated data collection sites" in "remote, high-elevation mountain watersheds in the western U.S.", administered by the USDA NRCS National Water and Climate Center. It monitors "snowpack, precipitation, temperature, and other climatic conditions". | Snow Telemetry (SNOTEL) Snow Depth and Snow Water Equivalent Products, Drought.gov (NOAA NIDIS), https://www.drought.gov/data-maps-tools/snow-telemetry-snotel-snow-depth-and-snow-water-equivalent-products | A | Product description | 2026-11-29 | Site count is "over 800" on this page; other NRCS pages give other counts (§11). |
| F12 | Snow water equivalent is "the amount of liquid water contained in the snowpack". | Same source as F11 (same page) | A | Product description | 2026-11-29 | Definition |
| F13 | SWE "can be thought of as the depth of water that would result if the entire snowpack were to melt". Because snow "can vary in density (depending on the degree of compaction, for example), converting to the equivalent amount of liquid water provides a more consistent metric than snow depth". | Climate Change Indicators: Snowpack, technical documentation, U.S. EPA, https://www.epa.gov/sites/default/files/2021-04/documents/snowpack_td.pdf | A | Methodology, §5 Data Collection | 2026-11-29 | Definition, plus the reason depth and SWE differ |
| F14 | Bulk snow density is "ρb = SWE/h" (SWE over snow depth). "The snowpack increases in density throughout the water year"; densities are "relatively low" during accumulation and "relatively high" during melt. | Hill et al. (2019), "Converting snow depth to snow water equivalent using climatological variables", *The Cryosphere* 13, 1767–1784, https://tc.copernicus.org/articles/13/1767/2019/ | A (peer-reviewed) | Introduction; §2.2.2 | 2026-11-29 | The relationship is documented. Because density changes over a season, SWE is *not* in general proportional to depth. |
| F15 | NRCS hydrologist listing (GS-1315, GS-7 to 11, Snow Survey Offices in ID, MT and OR). Duties include: "Participates in the installation and maintenance of snow courses and SNOTEL sites", "Performs snow surveys on snow machine and on foot" and "Generates and develops snow survey products". | Hydrologist, USAJOBS (USDA NRCS), https://www.usajobs.gov/job/783581800 | A | Duties | 2026-11-29 | A closed 2024 listing, still a real federal role |

## 6. Modeling assumptions

| # | Assumption | What it simplifies | Why it's reasonable | Based on facts |
|---|---|---|---|---|
| A1 | The lift line is modeled as a straight segment from bottom terminal to top terminal. Tower tops lie on that line. | Real haul ropes sag between towers and the profile bends at towers. | Detachable chairlifts run between two terminals with a fixed vertical rise and length (F1 to F5), so a straight line is the honest first model. The sag is named as a simplification. | F1–F5, F8 |
| A2 | The lesson gives both the **horizontal (plan) length** and the inclined length of the fictional lift, so students find slope as vertical rise ÷ horizontal run without needing Pythagoras. | Real specifications give inclined (slope) length (F1 to F5); turning it into horizontal run needs the Pythagorean theorem, which is outside this unit. | Planning tables do record both plan and slope length (F8). The lesson says real data sheets list inclined length. | F1, F8 |
| A3 | The chair moves at a constant speed for the whole ride (a constant rate). The terminal slow-down appears only as a "what's different?" non-linear contrast table. | Detachable chairs slow down in the terminals, so the real ride time is longer than length ÷ speed. | F1 and F7 together show the gap (≈ 4.0 min at full speed vs 4.5 min published). The lesson states this gap rather than hiding it. | F1, F7 |
| A4 | Capacity is a steady flow: riders delivered = (hourly capacity ÷ 60) × minutes. | Real loading has gaps, empty seats and stops. | Capacity is published as persons per hour (F1 to F6), and planning documents separate design capacity from adjusted capacity (F8), so "design capacity as a steady rate" is a labelled ideal. | F5, F6, F8 |
| A5 | Chair spacing is derived from capacity and seats: 2,400 riders/hr ÷ 4 seats = 600 chairs/hr = one chair every 6 s. | This counts full chairs at the design rate. | It's arithmetic on published figures, not an independent claim. The lesson labels it "if every seat is full". | F5 |
| A6 | (Runner-up only) For Snow Desk, a fictional station record shaped like SNOTEL data, or real SNOTEL data if the owner prefers (§11). | Real records are noisy. | F11–F14 | F11–F14 |

**The proposed classroom numbers** (fictional lift, real proportions; authoring finalizes them):
- **The lift:** Summit Express, a detachable quad at a fictional resort.
- **Terminals:** bottom terminal at 2,400 m elevation, top terminal at 2,900 m, so the vertical rise is 500 m.
- **Lengths:** horizontal length 1,200 m and inclined length 1,300 m (a 5–12–13 triangle, so the given numbers are consistent).
- **Slope:**
  - slope 500/1,200 = 5/12 ≈ 0.417, a grade of about 41.7%
  - steep, but within the real range: rise ÷ inclined length is 500/1,300 ≈ 0.385, and the yearbook's 34 ratios run from 0.156 (Ylläs Express) to 0.412 (Trönderexpressen Upper Section); Colter is 555/1,455 ≈ 0.381 (F3)
  - a gentler alternative: rise 250 m, horizontal 600 m, inclined 650 m (same slope)
- **Speed and ride time:** 5.0 m/s (the most common figure, F6), so the ride takes 1,300 ÷ 5 = 260 s = 4 min 20 s. Every 52 s a chair travels 260 m along the cable and climbs 100 m.
- **Capacity:** 2,400 riders per hour, as F5's real quads, which is 40 riders per minute, so riders = 40 × minutes.
- **Proportional vs not:**
  - distance along the cable d = 5t and metres climbed h = (100/52)t are proportional
  - elevation E = 2,400 + (100/52)t is linear but not proportional
- **Towers:** about 8 to 10 towers placed on the line (tower count and heights are fictional).

## 7. Fictional elements

- **The resort** and its peak (for example "Ptarmigan Ridge"), the **Summit Express** lift, its towers, survey table and plan grid. Label: *"Ptarmigan Ridge and the Summit Express are fictional. Their numbers are modeled on published specifications of real detachable chairlifts."*
- **The operations team and the student's role** (junior lift planner). Label: fictional.
- **Any rider-count or lift-line dataset.** Label: fictional.
- **Real lifts named for comparison** (F1 to F5) are named as real installations with their source, never as part of the fictional resort. No real resort's brand appears as the fictional one.

## 8. Careers

| Career | What they do | Math connection | Source |
|---|---|---|---|
| Ski lift operator | Helps guests load and unload lifts and runs the lift at the station | Lift speed, chair spacing, riders per hour | O*NET 39-3091.00, sample title "Ski Lift Operator" (F9): https://www.onetonline.org/link/summary/39-3091.00 |
| Lift technician / lift mechanic | Performs and documents inspections, testing and preventive maintenance of lift systems to ANSI B77 and manufacturer requirements | Reading specifications (length, rise, speed), rates and records | Lutsen Mountains listing (F10): https://www.lutsen.com/employment/lift-technician-1 |
| Hydrologist (snow survey) *(runner-up concept)* | Installs and maintains SNOTEL sites, does snow surveys, builds snowpack products | Rates of snow accumulation and melt, SWE and density | USAJOBS NRCS listing (F15): https://www.usajobs.gov/job/783581800 |

## 9. Events and industry examples

Named as context, never as affiliation:

- **Doppelmayr**, a ropeway manufacturer that publishes yearly technical data on the lifts it builds (F1 to F6).
- **Real installations:** Jordan 8 at Sunday River (F1, F7), Big Red Express at Whistler Blackcomb (F2), Colter at Grand Targhee (F3), Disciples 8 at Boyne Mountain (F4), and Whiteway Quad (Windham) and Burns Express (Deer Valley) (F5). Each is that lift's own figure.
- **USDA Forest Service ski-area master development plans,** the public planning documents where lift and trail specifications are recorded (F8).
- **ANSI B77,** the U.S. passenger ropeway standard that lift crews work to (F10). Cited by name only, not interpreted.

## 10. Required disclaimers

The lesson must show:

1. "Ptarmigan Ridge, the Summit Express and every number about them are fictional, modeled on published specifications of real lifts. Real lifts named here are cited as examples, and Mathlete has no affiliation with any resort or manufacturer."
2. "This is a simplified model. A real lift's cable sags between towers, chairs slow down in the terminals and loading isn't perfectly steady, so real ride times and capacities differ."
3. "Lifts are designed, built, inspected and run by trained professionals to safety standards. Nothing in this lesson is a lift design, an operating rule or a judgment about whether a lift, slope or condition is safe." (This covers the Ski limit "no terrain or conditions decisions".)
4. Where a ski run's slope appears (the negative-slope contrast): "A run's steepness here is a math example, not a trail rating or a guide to what you should ski." (This covers the Ski limit "no speed or technique advice".)
5. No equipment settings arise in this concept. If authoring adds any, the Ski README's binding and DIN wording applies.

## 11. Open questions for the owner

**Decisions:**
1. **Approve Lift Line, or choose Snow Desk** (the runner-up, fully sourced in §5b) or another candidate.
2. **Steepness of the fictional lift:** the 41.7% grade (500 m rise over 1,200 m), or the gentler 250/600 version (the same slope, smaller numbers). Or a different ratio closer to a typical lift (for example F1's 404 m over about 1,393 m horizontal, roughly 29%).
3. **Real lift comparisons:** should students compare the fictional lift with real ones (F1 to F5), named as real installations? That adds authenticity, but the owner may prefer no real resort names.
4. **Snow Desk only:** use real public SNOTEL records (U.S. government data) or a fictional station shaped like them.

**Not verified** (kept out of the tables):
- **"Vertical transport feet per hour" (VTFH)** = hourly capacity × vertical rise, an industry measure of lift size. **Not verified:** found only on a lift blog (Tier C). The Forest Service table heading "VTF/Day" (F8) suggests it's used, but no definition could be read. It would make a good y = kx example if a Tier A or B definition is found.
- **The White Pass appendix definitions** of "vertical rise", "slope length", "hourly capacity" and "rope speed". **Not verified:** they appeared in a search summary of an archived USDA PDF, but the page came back empty when fetched.
- **The Jordan 8 fact sheet** (slope length 4,745 ft, vertical rise 1,340 ft, ride 4.54 min, 60 chairs, 3,200 skiers/hr at opening). **Not verified:** the resort's fact-sheet page returned 404. These differ slightly from F1, so only Doppelmayr's figures are used.
- **NRCS's own SNOTEL pages** (hourly measurement of depth, SWE, precipitation, temperature; Montana FAQ on density). **Not verified:** nrcs.usda.gov timed out repeatedly. F11–F14 cover the same points from Drought.gov, EPA and a peer-reviewed paper.
- **A typical range of seasonal snow density** (about 200 to 450 kg/m³). **Not verified:** search summary only. Hill et al. (F14) gives no range.
- **FIS vertical-drop ranges for downhill, giant slalom and slalom** (candidate 5). **Not verified:** only the FIS Masters slalom figure (120 to 180 m) appeared, and the main ICR Book IV wasn't read.
- **Ski trail grade per rating** (green about 6–25%, blue 25–40%, black 40%+). **Not verified:** Tier C only. NSAA itself says ratings are relative to each area.
- **Colorado Passenger Tramway Safety Board** (state lift inspections by contracted engineers, as a possible career or context source). **Not verified:** dpo.colorado.gov returned 403.
