---
slug: statistics-u1-exploring-one-variable-data
sport: mtb
stage: research
status: approved
approved_by: owner
approved_on: 2026-12-15
approval_note: "approve Trailhead Count and Geometry Unit 1 plans signed off"
---

# Research brief: Mathlete MTB, Statistics Unit 1, Exploring One-Variable Data

> Rules: `curriculum/workflow.md` (gates) and `curriculum/source-guidelines.md` (sources, facts vs assumptions), plus `curriculum/mtb-research/README.md` (areas, source examples and limits). The course is mapped in `product-specs/statisticsCourseBlueprint.md`.

## 1. Scope

- **Course and unit:** Statistics, Unit 1: Exploring One-Variable Data. The first unit of the course, so it assumes only Algebra 1.
- **Topics and their skills to exercise:**

| Topic (id) | Skills |
|---|---|
| Statistical Questions and Variables (`stats.questions-and-variables`) | `statistical-question`, `individuals-and-variables`, `categorical-or-quantitative`, `data-context` |
| Displaying Categorical Data (`stats.categorical-displays`) | `frequency-tables`, `bar-charts`, `compare-relative-frequency`, `misleading-graphs` |
| Displaying Quantitative Data (`stats.quantitative-displays`) | `dot-and-stem-plots`, `histograms`, `cumulative-graphs`, `describe-distribution` |
| Measuring Center and Spread (`stats.center-and-spread`) | `mean-and-median`, `iqr-and-range`, `standard-deviation`, `resistance`, `choose-measures` |
| Box Plots, Outliers and Comparing Groups (`stats.comparing-distributions`) | `five-number-summary`, `outlier-rule`, `investigate-outliers`, `compare-groups` |

- **Already covered in this sport by:** nothing yet (21 skills, 0 covered).

## 2. Scenarios to avoid

- **Race timing and splits: heavily used.** The Split Report (Algebra 1) and Enduro Race Intelligence Lab (Algebra 2) already teach center, spread and box plots from race times. This unit must not be a third race-data lab.
- **Bike parks and trail crews building features: heavily used.** The recommended idea is about *counting people on a trail that already exists*, with no building, prices or lift lines.
- **Wayfinder and Quad Sheet** use a fictional trail network's signs and map. Their network names aren't reused.
- **Project Evolve** covers depreciation, which rules against used-bike prices.

## 3. Candidate applications

| # | Application (what the student does) | Area | Skills it exercises | Grounding found in pass 1 | Repetition risk |
|---|---|---|---|---|---|
| 1 | **Trailhead Count.** Clean and summarize a trail counter's daily numbers, decide whether each strange day was real or a fault, and report a typical day | Parks and operations (**"trail-count and usage surveys" is on the not-yet-used list**) | All 21 | Tier A: a counter and survey study of a real mountain bike system; a university study on finding bad count data; two state or federal sources on how counters fail | None for counting. Parks as a setting is common |
| 2 | **The Climb That Won't Agree.** Many riders record the same climb, and no two devices report the same elevation gain. How high is it? | Navigation and the outdoors | Quantitative displays, center, spread, outliers, comparing groups. Categorical data is thin (device type, weather) | Tier A: a cycling study (28 devices, 216 climbs) and a mountain-running study | Low (Quad Sheet used map scale) |
| 3 | **Who Rides Here?** Analyze a rider survey for a trail group: age, days ridden, favorite trails | Riding and coaching data | Strong on categorical data and questions; weaker on outliers | Tier A: a European survey of 3,780 riders. Tier B: a trail group's survey of 912 | Low, but survey bias is Unit 4's whole subject |
| 4 | **What's It Worth?** Price distributions for used mountain bikes | Industry and careers | Center, spread, outliers, comparing groups | Tier B and C only: trade press and marketplace blogs | Project Evolve (depreciation), Frame the Line (budgets) |
| 5 | **Out by Friday.** A bike shop's repair turnaround times | Components and mechanics | Center, spread, skew, comparing groups | Tier B, thin: shop owners' comments. The trade association's report is paid | Wheel Bench and Center Line are shop scenarios |
| 6 | **Dig Day Log.** Volunteer hours at a trail group, where a few people do most of the work | Trail building and maintenance | Center, resistance, skew; little to compare | Tier A for national totals only, with no distribution | Runoff and Panel Point use volunteer crews |

**Scores** (1–5 each):

| # | Math is necessary | Real grounding | Low repetition | Engaging for students | Feasible as an interactive | Total /25 |
|---|---|---|---|---|---|---|
| **1** | 5 | 5 | 5 | 4 | 5 | **24** |
| **2** | 4 | 5 | 4 | 5 | 4 | **22** |
| 3 | 4 | 5 | 5 | 3 | 4 | 21 |
| 4 | 4 | 3 | 2 | 5 | 5 | 19 |
| 6 | 4 | 3 | 3 | 3 | 5 | 18 |
| 5 | 4 | 2 | 3 | 3 | 5 | 17 |

**Set aside:**
- **3:** its best lesson is who *didn't* answer, which belongs to Unit 4. A short user survey is folded into candidate 1.
- **4:** no peer-reviewed or official price data, and it repeats Project Evolve.
- **5:** no open data on turnaround times.
- **6:** real totals exist, but nothing published shows the spread.

**Runner-up: The Climb That Won't Agree.** It's sourced in §5 (F14–F16), so it can be finished if the owner prefers it.

## 4. Recommended application: Trailhead Count

The student is the new data volunteer at a fictional trail association. A small infrared counter at the trailhead has logged every pass for four weeks, and the land manager wants one page: **how busy is this trail on a typical day?** The simple answer, the average, is wrong, because the numbers hide three things. Weekdays and weekends are two different crowds. One day is enormous because of an event. And one day is enormous because something was wrong with the counter.

**Why it's the strongest option:**
- **The math decides the answer.** The mean, the median and the pooled graph each tell the land manager something different.
- **Professionals do exactly this.** Researchers at Portland State University built checks to flag count data that looks wrong, and planned to base thresholds on the median and interquartile range (F9, F10). That's the last lesson's method.
- **The surprises are real ones.** Spiders' webs have made a bike counter report false numbers (F8). A city's counter recorded a true holiday spike (F11).
- **It sets up the course.** Unit 7 returns to the same trailhead to ask how many days you need to count.

**How it covers every topic:**

| Topic | What the student does |
|---|---|
| Questions and variables | Turn "is it busy?" into a statistical question. Work out what one row of the log is (a *day*, not a person) and which columns are categories. Learn that a count is passes, not people |
| Categorical data | Compare user types at two trailheads that surveyed very different numbers of people. Repair a misleading bar chart |
| Quantitative data | Plot the daily counts. See two crowds appear when the bin width changes, and read a cumulative graph |
| Center and spread | Find the typical day. Watch one day drag the mean and the standard deviation while the median and IQR hold |
| Comparing and outliers | Box plots for weekdays and weekends, the 1.5 × IQR rule, then a decision on each flagged day, made with evidence from its hourly log |

**The key idea of the unit:** the 1.5 × IQR rule *flags* a day. It never says why, and it never gives permission to delete. Two days with similar totals get opposite decisions.

## 5. Verified facts

| # | Claim | Source | Tier | Where in the source | Accessed | Scope / limits |
|---|---|---|---|---|---|---|
| F1 | The Duluth Traverse in Minnesota is a mountain biking system of more than 100 miles. In summer 2021, automated counters were installed at eight locations on it, and 278 visitor surveys were collected. | *Duluth Traverse 2021 Summer Visitor Profile*, Parks & Trails Council of Minnesota, https://duluthmn.gov/media/13011/duluth-traverse-visitor-profile-2021.pdf | A (study for a public commission) | pp. 1–2 | 2026-12-15 | One system, one summer |
| F2 | Summer average daily traffic ran from about 86 (Haines Road) to about 265 (Hartley Park). | Same source as F1 | A | p. 5, Figure 3 | 2026-12-15 | Estimates. Six sites were counted for only two to three weeks |
| F3 | Average weekends were 2.9 times as busy as average weekdays at Spirit Mountain (354 and 120 a day), and 1.8 times at the other sites. | Same source as F1 | A | p. 6 and Figure 4; Spirit Mountain fact sheet, p. 42 | 2026-12-15 | Spirit Mountain has a bike lift that runs Thursday to Sunday |
| F4 | Weekend use peaked around noon. Weekday use built through the day and peaked between 5 and 6 pm. | Same source as F1 | A | p. 7 | 2026-12-15 | Averages across sites |
| F5 | Main activity of visitors: mountain biking 61%, hiking or walking 24%, dog walking 9%, running or jogging 4%. | Same source as F1 | A | pp. 12–13, Figure 12 | 2026-12-15 | n = 278 |
| F6 | The study says traffic counts aren't unique visits: one person may be counted once, twice (out and back) or more (laps). | Same source as F1 | A | p. 4 | 2026-12-15 | — |
| F7 | One counter malfunctioned and needed maintenance, losing 33 days of data. Another recorded only the first two weeks, which wasn't noticed until the season ended. | Same source as F1 | A | p. 32 | 2026-12-15 | — |
| F8 | Minnesota's transportation department reported in 2018 that spiders building webs in a bike counter caused it to report extraneous numbers. Extreme weather, special events and street closures can also change counts sharply. | *Quality Counts: Developing Accuracy Checks for Bike and Pedestrian Count Data*, Project Brief 1026, NITC at Portland State University, https://ppms.trec.pdx.edu/media/project_files/1026_Project_Brief_-_Bike_Ped_Count_Data_Quality_XMlfpGN.pdf | A (university research centre) | p. 1 | 2026-12-15 | The brief reports the spider case second-hand |
| F9 | The researchers looked for counts at the fringe of expected ranges and flagged them. Flagged data are meant to be reviewed by whoever knows the dataset best. | Same source as F8 | A | p. 2 | 2026-12-15 | Street and path counters, not trails |
| F10 | They planned to add thresholds based on the median and interquartile range, set for each location. | Same source as F8 | A | p. 2, Next steps | 2026-12-15 | A plan in 2019. Not confirmed as built, and not stated to be the 1.5 × IQR rule |
| F11 | On July 4, one city's trail counter recorded nearly 6,000 visitors, fewer than the 12,000 or more estimated to be there. The city says counters show trends but not precise counts. | *2025 Trail Use Counter Annual Report*, City of Sammamish, https://www.sammamish.us/media/rvtozeeq/2025-trail-use-counter-annual-summary.pdf | A (city) | p. 3 | 2026-12-15 | A town-center park, not an MTB trail |
| F12 | Infrared counters log "hits" by the hour. Two people side by side may register as one. Animals can be counted. Insects, moisture and sun-heated plants can corrupt data, which usually shows as zeroes, no data, or wildly high or inconsistent numbers, and that data was removed. | *Understanding the Count Data*, Connecticut Trail Census, University of Connecticut, https://cttrails.uconn.edu/ct_trail_census/dashboard/count-data/ | A (university extension program) | TRAFx Infrared Counters; Missing Data | 2026-12-15 | One brand of counter, mostly multi-use paths |
| F13 | Infrared trail counters will have some inaccuracy, and each needs its own calibration against people counted in person. | BLM Technical Note 462 (2025), https://www.blm.gov/sites/default/files/docs/2025-01/Library_BLMTechnicalNote462.pdf | A (federal agency) | §1.2 | 2026-12-15 | The note's own tests were on vehicle counters. This is its summary of earlier research |
| F14 | *(Runner-up)* Twenty-eight barometric devices measured total elevation gain over three climbs, 216 climbs in all. In dry weather one brand read about 5% low and the other about 2% low. In wet weather the bias was about −25%. | Menaspà et al. (2016), *Journal of Science and Cycling* 5(1), https://ro.ecu.edu.au/ecuworkspost2013/3044 | A (peer-reviewed) | Abstract | 2026-12-15 | Road cycling. **Abstract only** |
| F15 | *(Runner-up)* In an uphill running event, most wrist-worn receivers underestimated total elevation gain, by 3.8% on average. | Szot and Sontowski (2024), *Sports Engineering* 27:1, https://doi.org/10.1007/s12283-023-00443-3 | A (peer-reviewed) | Abstract | 2026-12-15 | Running, not cycling |
| F16 | *(Runner-up)* The three most accurate receivers in that study had a barometric altimeter. | Same source as F15 | A | Abstract | 2026-12-15 | Three devices of one model |

**A finding worth a moment in class:** F1's report says that "average" in it means the **median** unless stated otherwise (p. 37), and gives adult visitors' ages as median 42, mean 44.8 (p. 8).

## 6. Modeling assumptions

| # | Assumption | What it simplifies | Why it's reasonable | Based on |
|---|---|---|---|---|
| A1 | The log is a made-up four-week list: 20 weekdays and 8 weekend days | A real season has gaps and more days | Small enough to work by hand, long enough to show both crowds | F2, F3 |
| A2 | Weekdays sit near 100 and weekends near 190, a ratio of about 1.9 | Real ratios vary by place and season | Inside the published range of daily traffic and close to the 1.8 found at seven sites | F2, F3 |
| A3 | One weekend day is high because of an event, with a normal daytime shape in its hourly log | Real event days also have undercounting | Special events do change counts sharply | F8, F11 |
| A4 | One weekday is high because of a web over the sensor, with hits all through the night | Real faults look many different ways | A web in a counter is documented. *The hour-by-hour pattern is invented for the lesson* | F8, F12 |
| A5 | One weekday is very low because of heavy rain | — | The report calls biking and hiking traffic highly sensitive to weather (F1's source, p. 33) | F1 |
| A6 | A count means passes by the counter. No calibration factor is applied | Real programs adjust for missed people | Kept as an honest limit in the final brief. Calibration is a ratio, not a Unit 1 skill | F6, F12, F13 |
| A7 | Quartiles are medians of the halves, and standard deviation divides by *n* − 1 | Software uses several quartile rules | The first matches the site's existing statistics engine. The second is the standard sample formula | — |

### Proposed classroom numbers (fictional, checked 2026-12-15)

**Daily counts**
- Weekdays: 41 (rain), 78, 84, 87, 91, 92, 94, 96, 98, 99, 101, 102, 104, 106, 108, 110, 113, 117, 121, **412** (fault)
- Weekends: 148, 162, 171, 185, 196, 214, 238, **486** (event)

| Data | n | Mean | Median | Q1 | Q3 | IQR | SD | Flagged by 1.5 × IQR |
|---|---|---|---|---|---|---|---|---|
| All days | 28 | 144.8 | 107 | 95 | 166.5 | 71.5 | 97.3 | 412, 486 |
| Weekdays | 20 | 112.7 | 100 | 91.5 | 109 | 17.5 | 72.5 | 41, 412 |
| Weekends | 8 | 225 | 190.5 | 166.5 | 226 | 59.5 | 109.3 | 486 |
| Weekdays, fault removed | 19 | 96.9 | 99 | 91 | 108 | 17 | 17.5 | 41 |

These numbers do real teaching work:
- **Resistance:** removing one faulty day takes the weekday standard deviation from 72.5 to 17.5, while the median moves from 100 to 99.
- **Hidden outlier:** the rainy 41 is flagged only when weekdays are judged on their own. Pooled, it hides.
- **Opposite decisions:** 412 and 486 look alike. One is removed, with the reason written down. The other stays, because people really were there.

**User types at two trailheads**

| Main activity | North trailhead | Creek trailhead |
|---|---|---|
| Mountain biking | 122 | 28 |
| Hiking or walking | 48 | 30 |
| Dog walking | 18 | 16 |
| Running | 8 | 4 |
| Other | 4 | 2 |
| **Total** | **200** | **80** |

North's percents (61, 24, 9, 4, 2) follow F5. Creek is invented. North has more hikers by count (48 against 30), but Creek has the larger share (37.5% against 24%).

## 7. Fictional elements

- **The trail association, both trailheads, the land manager and the event.** Names are chosen in the spec, after checking that they aren't real organizations.
- **All daily, hourly and survey numbers.** Students see: "Fictional data, in the range real trail studies report."
- **The counter.** A generic infrared counter, with no brand.

## 8. Careers

| Career | What they do | Math connection | Source |
|---|---|---|---|
| Park visitor researcher | Estimates how many people use parks and trails, from observation counts, electronic counters and visitor surveys | Sampling, summaries, reporting | [Three Rivers Park District, staff article](https://www.threeriversparks.org/blog/improving-parks-through-data-my-experience-researcher-parks) (Tier A, public agency) |
| Statistician | Analyzes data and reports results in graphs, charts and tables; checks that methods are valid | The whole course | [O*NET 15-2041.00](https://www.onetonline.org/link/summary/15-2041.00) (Tier A) |

## 9. Events and industry examples

Context only, never affiliation:
- **Duluth Traverse, Minnesota:** a real system counted with the same kind of sensor (F1–F7).
- **Connecticut Trail Census:** a statewide program that uses volunteers for its check counts (F12).
- **Central Wasatch, Utah:** a [2022 study](https://www.utah.gov/pmn/files/930621.pdf) found mean daily trips 2.2 times higher on weekends than weekdays across the trails analyzed (p. 14). These are mainly hiking trails.

## 10. Required disclaimers

- On the opening screen and beside the data: **"This trail association and its data are fictional. The numbers are in the range real trail studies report."**
- Beside the counter: **"A trail counter counts passes, not people. Real programs also check each counter against counts made in person."**
- On the final brief: **"A classroom report, not advice on managing a real trail."**

## 11. Open questions for the owner

Each has a default:
1. **Name.** Working title "Trailhead Count". Default: keep it.
2. **Length of the log.** Default: the 28 days above for hand work, plus a generated full season for the histogram and cumulative graph.
3. **What happens to the faulty day.** Default: the student removes it and must write down the reason, as the Connecticut program removes corrupted data (F12). The alternative is to report results with and without it.

**Not verified:**
- **That trail managers use the 1.5 × IQR rule itself.** The sources describe flagging, and *planned* thresholds built on the median and IQR (F10). The lesson must not claim more. The research team's [full report](https://rosap.ntl.bts.gov/view/dot/62424) refused to open (403), so whether the planned thresholds were built is unknown.
- **The hour-by-hour look of a web fault** (A4). No source shows one.
- **The runner-up's main study** was read as an abstract only. Its full text refused to open (403).
- **A National Academies guide** to counting bicycles and pedestrians refused to open (403) and isn't used.
- **A "Data and Mapping Coordinator" job** at Parks & Trails New York appeared in search with counter duties, but the posting that opened doesn't mention counters, so it's left out of §8.
