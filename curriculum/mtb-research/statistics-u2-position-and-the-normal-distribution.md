---
slug: statistics-u2-position-and-the-normal-distribution
sport: mtb
stage: research
status: approved
approved_by: owner
approved_on: 2026-12-16
approval_note: "Approved in chat (Gate A): “approve Size Run with all defaults”. Defaults taken: the name Size Run; centimetres, with inches for the unit-change work; a 60/40 men/women customer mix; the last lesson teaches “one peak, but not normal” (no youth-camp week); no student heights asked for or stored; rounded SDs of 7.0 and 7.5 cm."
---

# Research brief: Mathlete MTB, Statistics Unit 2, Position and the Normal Distribution

> Rules: `curriculum/workflow.md` (gates) and `curriculum/source-guidelines.md` (sources, facts vs assumptions), plus `curriculum/mtb-research/README.md` (areas, source examples and limits). The course is mapped in `product-specs/statisticsCourseBlueprint.md`, whose §Unit 2 proposed "Size Run". The sport is Mathlete MTB, the default, because no sport was named.

## 1. Scope

- **Course and unit:** Statistics, Unit 2: Position and the Normal Distribution. Central question (blueprint): *how unusual is this value?* It builds on Unit 1 (Trailhead Count): center, spread, standard deviation and histograms.
- **Topics and their skills to exercise:**

| Topic (id) | Skills |
|---|---|
| Percentiles and z-Scores (`stats.percentiles-and-z-scores`) | `percentiles`, `z-scores`, `compare-positions`, `linear-transformations` |
| Density Curves and the Empirical Rule (`stats.density-curves`) | `area-as-proportion`, `curve-center`, `normal-parameters`, `empirical-rule` |
| Normal Calculations (`stats.normal-calculations`) | `proportion-from-value`, `proportion-between`, `value-from-proportion`, `normal-in-context` |
| Is It Normal? (`stats.assessing-normality`) | `check-empirical-rule`, `normal-probability-plot`, `when-not-normal` |

- **Already covered in this sport by:** nothing yet (15 skills, 0 covered). No other sport has a Statistics lab.

## 2. Scenarios to avoid

- **Race timing and splits: heavily used.** The Split Report (Algebra 1) and Enduro Race Intelligence Lab (Algebra 2) already use race data. z-scores across race categories are the textbook move here, which is why that candidate (6) scores low.
- **Frame geometry: used once (Drawing Board).** The recommended idea uses only size *labels* and rider *heights*. No reach, stack or geometry chart.
- **Wheels and spokes: Wheel Bench (rollout, spoke holes) and Good Vibrations (a spoke as a string, its tension and pitch).** This lowers the blueprint's runner-up (spoke tension) on repetition.
- **Rental fleets: one mission in Uplift** ("Rental Fleet": counts and earnings as a system of equations). Size Run's question is the *size mix* of a fleet, not counts or prices, and it reuses none of Uplift's park or numbers.
- **Trailhead Count (Unit 1)** is the course's own trail association. This unit uses a different fictional organization so that Unit 7 can return to the trailhead as planned.

## 3. Candidate applications

**Variety rule:** six candidates from five areas: bike design and fit (1), components and mechanics (2, 5), navigation and the outdoors (3), riding technique and coaching data (4), racing and events (6). From the "Not yet used" list: **1 (bike fit)**, 3 (weather and trail conditions) and 5 (materials and load testing).

| # | Application (what the student does) | Area | Skills it exercises | Grounding found in pass 1 | Repetition risk |
|---|---|---|---|---|---|
| 1 | **Size Run.** A fictional rental shop must order next season's S, M, L and XL bikes. Students model adult riders' heights with normal curves, turn the shop's size-chart cutoffs into areas, and find out whether one curve for everyone gives the right order | Bike design and fit (**"bike fit" is on the not-yet-used list**) | All 15 | **Tier A:** CDC/NCHS height tables (means, SEs, nine percentiles, by sex and age, cm and inches); a peer-reviewed paper on whether mixed men's and women's heights are bimodal; CDC growth-chart LMS file. **Tier B:** trade press and a maker's size guide | None for fit. Rental fleet appears once in Uplift (different question) |
| 2 | **Spoke Check.** A wheel builder's tensiometer readings around a wheel: each spoke's z-score against its side's average, the ±20% band, and why drive-side and non-drive-side spokes are two groups | Components and mechanics | Strong on z-scores, percentiles, empirical rule, mixture of two groups. Linear transformations are weak (the reading-to-kgf table isn't linear) | **Tier B only:** Park Tool's tension article. No published distribution of spoke tensions found | Good Vibrations (spoke tension and pitch), Wheel Bench (spokes) |
| 3 | **Ride-Day Weather.** A fictional event's planners read 30 years of daily high temperatures for one date: percentiles, a normal model, and why daily rain can't be normal | Navigation and the outdoors (**"weather and trail conditions" is on the not-yet-used list**) | Strong on all four topics; rain gives a clear "not normal" case | **Tier A:** NOAA's 1991–2020 daily normals publish the mean *and standard deviation* of daily highs for each day, and precipitation as probabilities and percentiles | None. But it's weather, not riding, and the MTB limits rule out decisions about real conditions |
| 4 | **Test Day Norms.** Compare a fictional rider's lab-test results with published values for cross-country racers, using z-scores and percentiles | Riding technique and coaching data | z-scores and compare-positions strongly; density curves thin (small samples) | **Tier A:** peer-reviewed studies (for example 12 international XC riders, Impellizzeri et al. 2005); abstracts only in pass 1 | Close to race performance (heavily used); risk of reading as training advice |
| 5 | **Proof Load.** A fictional component maker's fatigue tests: spread of cycles to failure and why lifetimes aren't normal | Components and mechanics (**"materials and load testing" is on the not-yet-used list**) | Strong on when-not-normal; weak on the empirical rule | **Weak:** ISO 4210 parts are paywalled previews; one steel-frame fatigue study (abstract only) | None |
| 6 | **Who Had the Better Day?** Compare elite women's and men's XCO race times with z-scores | Racing and events | z-scores and compare-positions strongly; normality weak (race times are skewed, fields small) | **Tier A:** UCI race reports exist. But the philosophy forbids real athletes' data, so the numbers would be fictional | Race timing: heavily used |

**Scores** (1–5 each):

| # | Math is necessary | Real grounding | Low repetition | Engaging for students | Feasible as an interactive | Total /25 |
|---|---|---|---|---|---|---|
| **1** | 5 | 5 | 5 | 4 | 5 | **24** |
| **3** | 4 | 5 | 5 | 2 | 4 | **20** |
| 2 | 4 | 3 | 3 | 4 | 5 | 19 |
| 4 | 4 | 4 | 3 | 3 | 4 | 18 |
| 6 | 4 | 4 | 1 | 4 | 5 | 18 |
| 5 | 3 | 2 | 5 | 3 | 3 | 16 |

**Set aside:**
- **3 (runner-up by score):** the best-sourced alternative, but daily temperatures aren't mountain biking. Riders care about the weather, yet the math would be the same for a picnic ("a worksheet in costume"), and the MTB limits forbid anything that reads as a decision about real conditions.
- **2 (the blueprint's runner-up):** a lovely mechanic's scenario, but only Tier B grounding, no published spread of tensions, and spokes were just used in Good Vibrations. It's partly sourced in §5 (F20–F21) in case the owner prefers it.
- **4:** small expert samples, abstracts only, and close to race performance and training advice.
- **6:** real athletes' times can't be used, and race data is the most used scenario on the site.
- **5:** no open data on the spread of test results.

**Runner-up: Ride-Day Weather** (candidate 3). It's sourced in §5 (F18–F19), so it can be finished if the owner prefers it.

## 4. Recommended application: Size Run

The student joins a fictional bike rental shop in its quiet season. The owner has to order the adult fleet for next year (40 bikes, in S, M, L and XL) and asks one question: **how many of each size?** The shop's size chart (fictional) gives a height range for each size. Nobody at the shop knows the customers' heights, but the US government publishes how tall American adults are (F4–F6). Students turn that table into normal curves, the chart's cutoffs into areas, and the areas into a Fleet Order Sheet. Then they find the trap: there isn't one curve for "customers".

**Why it's the strongest option:**
- **The math decides the order.** Every bike on the sheet is an area under a curve, and a wrong model orders the wrong bikes.
- **The data is real and exceptionally good.** CDC measured more than 10,000 adults with a stadiometer and publishes nine percentiles for each sex, in centimetres *and* inches (F1–F6). A normal curve fitted to them reproduces every published percentile to within 0.3 cm (§6, A1), so students can test the model against the real table.
- **It has an honest surprise.** Textbooks say a mix of men's and women's heights has two peaks. A peer-reviewed paper shows it usually doesn't (F11, F12). The pooled curve has *one* peak and still isn't normal, and only the unit's checks (the empirical rule and a normal probability plot) reveal it. That's a better "Is It Normal?" lesson than the one the blueprint assumed (§11, question 4).
- **Professionals do this.** Sizing from body-measurement statistics is how the US Army plans clothing and equipment sizes (F17), and size charts are published by bike makers and explained by the trade press (F15, F16).
- **It's fresh.** "Bike fit" is on the not-yet-used list, and no fit advice is needed: the chart is fictional and labelled as a classroom chart.

**How it covers every topic:**

| Topic | What the student does |
|---|---|
| Percentiles and z-scores | Read CDC's percentiles: where does a 180 cm man stand? Compare a tall woman with a tall man by z-score. Convert the whole table from cm to inches (CDC publishes both, so students can check that the mean and percentiles scale and the shape doesn't change) |
| Density curves and the empirical rule | Turn the percentile table into a smooth curve; area between two heights is a share of riders. Mean and median sit together (CDC's mean and median differ by 0.1 cm or less). Sketch the women's and men's curves by their mean and SD, and use 68–95–99.7 for quick estimates |
| Normal calculations | Share of men under the S cutoff, between M and L, over the XL cutoff; the height that marks the tallest 10%; then the size mix for each group, written as a sentence for the shop owner |
| Is it normal? | Pool everyone into one curve. Check the pooled data against 68–95–99.7, read its normal probability plot, and see why the order sheet should be built from two curves, not one |

**The key idea of the unit:** a normal curve is a model of one group. Before trusting it, check that the data is one group and looks normal.

## 5. Verified facts

| # | Claim | Source | Tier | Where in the source | Accessed | Scope / limits |
|---|---|---|---|---|---|---|
| F1 | *Anthropometric Reference Data for Children and Adults: United States, 2015–2018* reports body measurements from 18,061 participants in the 2015–2018 National Health and Nutrition Examination Survey (NHANES). It reports weighted population means, standard errors of the means and selected percentiles, by sex and age. All material in it is in the public domain. | Fryar CD, Carroll MD, Gu Q, Afful J, Ogden CL, National Center for Health Statistics, *Vital Health Stat* 3(46), January 2021, https://www.cdc.gov/nchs/data/series/sr_03/sr03-046-508.pdf (landing page: https://stacks.cdc.gov/view/cdc/100478) | A (federal agency) | Abstract, p. 1; copyright note, p. ii | 2026-12-16 | US civilian noninstitutionalized population. Examination response rates were 58.7% (2015–2016) and 48.8% (2017–2018), p. 1 |
| F2 | Standing height was measured to the nearest 0.1 cm with a wall-mounted stadiometer, from a single body measurement examination. | Same source as F1 | A | Methods, Body Measures, p. 2 | 2026-12-16 | — |
| F3 | Data were weighted with examination sample weights; some groups were oversampled; standard errors were estimated by Taylor series linearization (SUDAAN) because of the complex sample design. | Same source as F1 | A | Sample Description, p. 1; Statistical Analysis, p. 2 | 2026-12-16 | Why SE × √n does *not* give the standard deviation here (see A1) |
| F4 | Adult females aged 20 and over (all race and Hispanic-origin groups): 5,510 examined; mean height 161.3 cm; SE of the mean 0.19 cm. Percentiles (cm): 5th 149.8, 10th 152.5, 15th 153.9, 25th 156.4, 50th 161.3, 75th 166.0, 85th 168.4, 90th 170.2, 95th 172.5. | Same source as F1 | A | Table 9, p. 13 | 2026-12-16 | Weighted estimates |
| F5 | Adult males aged 20 and over (all groups): 5,092 examined; mean height 175.3 cm; SE of the mean 0.19 cm. Percentiles (cm): 5th 162.8, 10th 165.8, 15th 167.6, 25th 170.1, 50th 175.4, 75th 180.2, 85th 182.9, 90th 184.7, 95th 187.4. | Same source as F1 | A | Table 11, p. 15 | 2026-12-16 | Weighted estimates |
| F6 | The same heights in inches. Females 20 and over: mean 63.5 in (SE 0.07); 5th 59.0, 25th 61.6, 50th 63.5, 75th 65.3, 95th 67.9. Males 20 and over: mean 69.0 in (SE 0.07); 5th 64.1, 25th 67.0, 50th 69.1, 75th 71.0, 95th 73.8. | Same source as F1 | A | Table 10, p. 14; Table 12, p. 16 | 2026-12-16 | Rounded by CDC to 0.1 in |
| F7 | The tables give the number examined, the mean, the standard error of the mean and selected percentiles. **They give no standard deviation.** | Same source as F1 | A | Contents and titles of Tables 1–29, pp. iii–v and 5–33 | 2026-12-16 | So every SD in this brief is derived (A1) |
| F8 | Mean height falls with age group: females 162.6 cm (20–29) to 155.6 cm (80 and over); males 175.8 cm (20–29) to 170.4 cm (80 and over). | Same source as F1 | A | Tables 9 and 11, pp. 13 and 15 | 2026-12-16 | The "20 and over" row mixes ages (A5) |
| F9 | Twelve-year-olds: boys, 157 examined, mean 154.2 cm (25th 148.1, 50th 153.9, 75th 159.0); girls, 154 examined, mean 154.8 cm (25th 151.9, 50th 154.3, 75th 158.8). | Same source as F1 | A | Table 7, p. 11 | 2026-12-16 | Only for the optional youth contrast (§11, question 4) |
| F10 | In NHANES III data for ages 20–29, men's and women's heights "each follow a normal distribution reasonably well": men mean 69.3 in, SD 2.92 in; women mean 64.1 in, SD 2.75 in. The SDs "were computed from the cumulative distributions, as they were not supplied by NHANES." | Schilling MF, Watkins AE, Watkins W, "Is Human Height Bimodal?", *The American Statistician* 56(3), 223–229 (2002), https://doi.org/10.1198/00031300265 (copy read: https://faculty.washington.edu/tamre/IsHumanHeightBimodal.pdf) | A (peer-reviewed) | p. 224, Table 1 and text | 2026-12-16 | Older survey (1988–1994) and ages 20–29. The authors also did what A1 does: derive SDs from percentiles |
| F11 | An equal mixture of two normal distributions with a common standard deviation σ is bimodal if and only if their means differ by more than 2σ. More generally, two normals with similar spread can't make a bimodal mixture unless their means differ by more than about the sum of their SDs. | Same source as F10 | A | Abstract, p. 223; Theorem 1, p. 224 | 2026-12-16 | Mathematical result |
| F12 | The separation between young adult men's and women's heights in national survey data "is not wide enough to produce bimodality"; with these SDs a separation of at least about 1.08(2.75 + 2.92) = 6.1 in would be needed for typical classroom proportions. The authors suggest reasons why height histograms nevertheless often look bimodal. | Same source as F10 | A | Abstract, p. 223; §3, p. 225 | 2026-12-16 | — |
| F13 | CDC's growth-chart LMS parameters are "the median (M), the generalized coefficient of variation (S), and the power in the Box-Cox transformation (L)", with Z = ((X/M)^L − 1)/(LS) for L ≠ 0. | *Growth Charts – Percentile Data Files with LMS Values*, CDC, https://www.cdc.gov/growthcharts/cdc-data-files.htm | A | LMS section | 2026-12-16 | The page doesn't name the survey years behind the 2000 charts. Data "unchanged from the initial release on May 30, 2000" |
| F14 | Stature-for-age at 240 months (age 20): males L = 1.167, M = 176.85 cm, S = 0.04037; females L = 1.108, M = 163.34 cm, S = 0.03964. | CDC stature-for-age data file, https://www.cdc.gov/growthcharts/data/zscore/statage.csv | A | Rows Sex 1 and 2, Agemos 240 | 2026-12-16 | Corroboration only (A1). Older reference data, ages 2–20 |
| F15 | A trade-press MTB size chart: XS 152–162 cm, S 162–170 cm, M 170–178 cm, L 178–185 cm, XL 185 cm plus. "Naming conventions for bike sizes vary by brand"; "don't take a brand's size guide as gospel – it's a guide, after all"; "There's normally an overlap between frame sizes, so you'll often have a choice of two sizes"; some brands now rely on reach. | Paul Norman, "The ultimate guide to bike sizes", BikeRadar, 23 April 2025, https://www.bikeradar.com/advice/sizing-and-fit/bike-sizes | B (established trade press) | Mountain bike size chart; sizing sections | 2026-12-16 | One publication's general chart, not a standard |
| F16 | A bike maker's size guide "plots height against inner leg length and matches them to the sizes of that bike", and "If you feel you are between sizes, you have the option of sizing up or sizing down." | Matt Wragg, "Mountain bike sizing: your complete mountain bike size guide", Canyon, updated 24 October 2025, https://www.canyon.com/en-us/blog-content/mountain-bike-news/how-to-size-mountain-bike-chart/b21072023.html | B (manufacturer) | Text; the chart itself is an image and wasn't read | 2026-12-16 | Context only: one maker's practice. The brand is not used in the lab |
| F17 | The US Army's ANSUR II survey released 93 body measurements and 3D scans of 4,082 male and 1,986 female soldiers. The data supports "clothing design and sizing, vehicle crew-station layout and even physical fitness assessment", and is "being used to investigate the need for a new sizing system." | "For good measure: Natick releases raw data from Army-wide anthropometric survey", U.S. Army, 31 May 2017, https://www.army.mil/article/188601/for_good_measure_natick_releases_raw_data_from_army_wide_anthropometric_survey | A (federal agency) | Article text | 2026-12-16 | Soldiers, not the civilian population. Industry context only |
| F18 | *(Runner-up)* NOAA's 1991–2020 U.S. daily climate normals give, for each day of the year, 30-year averages and standard deviations, frequencies and percentiles, at more than 7,300 stations with temperature normals; the variables include "Long-term standard deviations of daily maximum temperature" (dly-tmax-stddev). | *Description – Daily Normals*, NOAA NCEI, https://www.ncei.noaa.gov/pub/data/cdo/documentation/normals-daily-1991-2020_documentation.pdf | A | p. 1; element list, p. 4 | 2026-12-16 | No station was chosen or opened |
| F19 | *(Runner-up)* Daily precipitation normals are given as quartiles, quintiles and terciles of daily *nonzero* totals, and as probabilities of daily precipitation ≥ 0.01 in, ≥ 0.10 in, and so on. | Same source as F18 | A | Element list, pp. 4–5 | 2026-12-16 | — |
| F20 | *(Spoke Check, third)* A wheel is generally considered to have acceptable relative tension when spokes are "within plus or minus 20% of the wheel's average spoke tension". A TM-1 reading is cross-referenced with a conversion table to find kilograms-force. On rear wheels and disc-brake wheels "the readings are lower overall on one side." | "Spoke Tension Measurement and Adjustment", Park Tool, https://www.parktool.com/en-us/blog/repair-help/wheel-tension-measurement | B (tool maker) | Text | 2026-12-16 | A tool maker's guidance |
| F21 | *(Spoke Check, third)* "Most rims have suggested ranges from 100 to 120 Kilograms-force, or 980 to 1177 Newtons." | Same source as F20 | B | Text | 2026-12-16 | General statement, not a rim's specification |

## 6. Modeling assumptions

| # | Assumption | What it simplifies | Why it's reasonable | Based on |
|---|---|---|---|---|
| A1 | Within one sex (adults 20 and over), height is modelled as **normal**, with CDC's mean and a **derived** SD: women N(161.3 cm, 7.0 cm), men N(175.3 cm, 7.5 cm). | CDC gives no SD (F7). Real distributions aren't perfectly normal | The SDs are derived from CDC's own percentiles: IQR ÷ 1.349 gives 7.12 and 7.49; the 10th–90th gives 6.91 and 7.37; the 5th–95th gives 6.90 and 7.48; a least-squares line through all nine percentiles against normal z gives 6.94 and 7.43 (computed 2026-12-16). With these values the model reproduces **all nine published percentiles for each sex within 0.3 cm**. They also agree with a peer-reviewed derivation (2.92 in = 7.4 cm; 2.75 in = 7.0 cm, F10) and with CDC's growth-chart values at age 20 (M·S = 7.1 cm and 6.5 cm, F13–F14, where L is near 1). The SE is **not** the SD: SE × √n would give about 14 cm, which is wrong twice over (an SE describes the mean, and the survey's SEs come from a complex design, F3) | F3–F7, F10, F13, F14 |
| A2 | The shop's adult customers are **60% men and 40% women**. | Real rental customers aren't measured; non-binary customers aren't modelled because the source table has two categories | Fictional and labelled. No source for MTB riders' sex split was found (§11) | — |
| A3 | The shop's **fictional size chart**: S under 165 cm, M 165 to under 175 cm, L 175 to under 185 cm, XL 185 cm and over. One size per height. | Real charts overlap, use inseam, differ by brand and model, and some size by reach (F15, F16) | Its bands sit in the same range as the trade-press chart (F15), with round cutoffs for hand work. The overlap is named on screen, not modelled | F15, F16 |
| A4 | The order is **40 adult bikes**, split in proportion to the modelled share of customers in each size. | Real orders weigh price, stock, damage and the fact that renters can take an adjacent size | Keeps the decision a statistics decision. Rounding to whole bikes is the student's call, with a reason | — |
| A5 | Rental customers are like US adults in general, and the "20 and over" row is used as one group. | Riders may differ from the population; that row itself mixes ages (F8) | The best open data; the age spread is small next to the sex difference. Named as a limit in the final | F1, F8 |
| A6 | The "Is It Normal?" data is a **fictional, seeded sample** of customer heights drawn from the A1/A2 mixture. | Real customer data doesn't exist | Lets the plots be tested and repeated (blueprint §3: fixed seeds). The spec must check that its sample size makes the bend in the probability plot visible (see §11, question 4) | F10–F12 |
| A7 | Normal areas and cutoffs are given by the lab's calculator (the planned `distributions.js`), as technology is allowed in the course. | Hand table lookup | Blueprint §3 | — |

### Proposed classroom numbers (computed 2026-12-16 from A1–A4)

**One group at a time**

| | Women N(161.3, 7.0) | Men N(175.3, 7.5) |
|---|---|---|
| 68% band (mean ± 1 SD) | 154.3–168.3 cm | 167.8–182.8 cm |
| 95% band (mean ± 2 SD) | 147.3–175.3 cm | 160.3–190.3 cm |
| 10th percentile, model (CDC) | 152.3 (152.5) | 165.7 (165.8) |
| 90th percentile, model (CDC) | 170.3 (170.2) | 184.9 (184.7) |
| In inches (÷ 2.54) | mean 63.50, SD 2.76 (CDC mean 63.5) | mean 69.02, SD 2.95 (CDC mean 69.0) |

- **Percentile:** a 180 cm man has z = 0.63, about the 73rd–74th percentile by the model; CDC's table puts 180.2 cm at the 75th.
- **Compare positions:** a 172.5 cm woman (z = 1.60) is further above her group than a 185 cm man is above his (z = 1.29).
- **Value from proportion:** the tallest 10% of men are over about 184.9 cm, almost exactly the XL cutoff.

**Share of each group in each size (fictional chart, A3)**

| Size | Women | Men | All customers, two curves (40% / 60%) | One normal curve for everyone, N(169.7, 10.0) |
|---|---|---|---|---|
| S (under 165) | 70.1% | 8.5% | 33.1% | 32.0% |
| M (165–175) | 27.3% | 39.9% | 34.9% | 38.2% |
| L (175–185) | 2.5% | 41.8% | 26.1% | 23.5% |
| XL (185 and over) | 0.03% | 9.8% | 5.9% | 6.3% |
| **Of 40 bikes** | | | 13.3 / 14.0 / 10.4 / 2.4 | 12.8 / 15.3 / 9.4 / 2.5 |

What these numbers teach:
- **The pooled curve is not bimodal.** The two means differ by 14.0 cm, less than the sum of the SDs (14.5 cm), so the mixture has a single peak (near 172.5 cm), as F11–F12 predict.
- **But it isn't normal either.** Only 65.7% of the mixture lies within 1 SD of its mean (68% for a normal curve); 96.4% within 2 SD.
- **And the wrong model moves real bikes.** One curve for everyone orders about one more M and one fewer L than the two-curve model. Small, but it's the shop's money, and the student must say which model they trust and why.

## 7. Fictional elements

- **The rental shop, its owner, its town and its season.** Names are chosen in the spec, after checking that they aren't real businesses. No real brand's bikes or size chart.
- **The size chart (A3), the customer mix (A2), the fleet size (A4) and the customer sample (A6).** Students see: "Fictional shop and size chart. The height curves come from real US survey data (CDC, 2015–2018)."
- **Any individual rider** in a question ("a 172.5 cm customer") is invented. Students aren't asked for their own height.

## 8. Careers

| Career | What they do | Math connection | Source |
|---|---|---|---|
| Statistician | Analyzes data and reports results in graphs, charts and tables | The whole course | [O*NET 15-2041.00](https://www.onetonline.org/link/summary/15-2041.00) (Tier A) |
| Human factors engineer or ergonomist | Designs objects and environments for the people who use them; a listed task is to "perform functional, task, or anthropometric analysis" | Body-measurement percentiles and the share of users a design fits | [O*NET 17-2112.01](https://www.onetonline.org/link/summary/17-2112.01) (Tier A) |
| Wholesale and retail buyer | Buys merchandise for resale; tasks include "Examine, select, order, or purchase merchandise consistent with quality, quantity, specification requirements" and analyzing sales records to anticipate buying patterns | Turning a model of customers into order quantities | [O*NET 13-1022.00](https://www.onetonline.org/link/summary/13-1022.00) (Tier A) |

## 9. Events and industry examples

Context only, never affiliation:
- **NHANES (CDC's National Center for Health Statistics):** the national survey that measured the heights (F1–F3).
- **ANSUR II (U.S. Army):** a body-measurement survey used for clothing and equipment sizing (F17).
- **Bike size charts in general:** the trade press and makers publish height-to-size charts and say they overlap and vary by brand (F15, F16). No maker's chart is reproduced, and no brand is named in the lab.

No events are needed.

## 10. Required disclaimers

- On the opening screen and beside the order sheet: **"This shop, its customers and its size chart are fictional. The height curves are built from real US survey data (CDC, NHANES 2015–2018)."**
- Beside the size chart: **"A classroom size chart, not fit advice. Real charts differ by brand and overlap, and fit depends on more than height."**
- Where the curves are introduced: **"'Normal' is the name of a curve. It doesn't describe any person's height as normal or not."**
- Beside any standard deviation: **"CDC publishes percentiles, not standard deviations. These SDs are estimated from CDC's percentiles."**
- On the final Fleet Order Sheet: **"A classroom model, not a buying plan."**
- Data care: use only the "all race and Hispanic-origin groups" rows and CDC's two sex categories, named as CDC names them. No group comparison beyond sex and age.

## 11. Open questions for the owner

Each has a default:
1. **Name.** "Size Run" (the blueprint's). Default: keep it.
2. **Units.** Default: centimetres throughout, with inches as the linear-transformation mission (CDC publishes both, F4–F6).
3. **Customer mix.** Default: 60% men, 40% women (A2), fictional. The alternative is 50/50.
4. **The last lesson's discovery.** The blueprint said mixing two groups "isn't one normal curve". That's true, but the evidence (F11, F12) says the mix of men and women has **one peak, not two**, so students won't see it in a histogram. Default: teach exactly that: the pooled curve looks fine, fails the empirical-rule check (65.7% within 1 SD) and bends on a normal probability plot, and it moves about one bike. The spec must check that its seeded sample is large enough for the bend to show. **Option:** add a clearer contrast, a youth camp week where 12-year-olds (F9, means near 154–155 cm) share the fleet with adults, which does give two peaks.
5. **Students' own heights.** Default: not asked or stored, for privacy. Students can try a made-up height.
6. **SD values.** Default: the round 7.0 and 7.5 cm (A1). The alternative is the least-squares fits (6.94 and 7.43).

**Not verified:**
- **Mountain bikers' or renters' split by sex, and their heights.** No open source was found. The Outdoor Foundation's participation reports list a mountain/gravel biking profile by sex, but the full figures are member-only. Hence A2 is fictional.
- **That human height within a sex is normal in the 2015–2018 data.** No source says so for this survey. The claim rests on F10 (an older survey, ages 20–29) and on this brief's own check that a normal curve reproduces CDC's percentiles (A1). The lab says "a normal model fits CDC's percentiles closely", not "heights are normal".
- **Schilling et al. describe NHANES III heights as self-reported** (p. 225), although NHANES measures height. Their sample description isn't used.
- **Makers' own size charts.** Specialized's sizing page and its Stumpjumper fit page refused to open (403). Trek's model pages load their sizing tables by script and couldn't be read. Canyon's chart is an image and wasn't read (only its text is used, F16). Retailer-hosted copies of brand charts (evo.com) weren't used.
- **That rental shops plan fleets by size shares.** Not searched in depth. The shop's decision is fictional, and no claim is made about how real shops order.
- **Spoke Check:** an ENVE spoke-tension page refused to open (403). No published distribution of spoke tensions around real wheels was found, and DT Swiss's own tolerance wasn't found (only forum reports, Tier C).
- **Ride-Day Weather:** no station's file was opened, and normality of daily highs on one date is unverified.
- **Test Day Norms:** the study values (Impellizzeri et al. 2005; the 2007 review) were seen as abstracts only.
