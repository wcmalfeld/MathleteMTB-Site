---
stage: course-blueprint
status: approved
written_on: 2026-12-15
approved_by: owner
approved_on: 2026-12-15
approval_note: "approve all re-check fixes and approve the statistics blueprint"
sport: mtb
---

# Statistics course blueprint: the statistics of mountain biking

This is the full-year map for a new Mathlete MTB course at the level of an honors high school statistics class: units, topics (one lesson each), outcomes, standards, and the mountain biking application proposed for every unit, with its sources.

**Nothing on the site changes until the owner approves this.** Topic and skill ids are permanent once published, because student progress is stored against them. After approval, each unit goes through the usual gates (`curriculum/workflow.md`): research brief → spec → build → review. The facts here are starting points for those briefs, which check every number again.

---

## 1. Decisions this blueprint proposes

| # | Decision | Why |
|---|---|---|
| S1 | **One full-year course, "Statistics"**: 11 units, 53 topics, one signature lab per unit. Same layout as Algebra 1, Geometry and Physics. Course id `stats`, address `/classes/statistics/`. | Same structure as every other course. No existing course, id or address uses `stats`. |
| S2 | **Cover all of the revised AP Statistics content, plus the honors topics it dropped.** | AP Statistics was cut to five units for 2026–27 (§2). Many honors classes still teach goodness-of-fit, the geometric distribution, influential points, transforming data and inference for slope. Covering both fits either kind of class. |
| S3 | **Simulation first, then the formula,** in every inference lesson. | Common Core asks for margins of error and significance from simulation (S.IC.2, 4, 5). Students see what a p-value is before they calculate one. |
| S4 | **Use real published studies where they exist.** Fictional data is for practice and is labelled. | Two published MTB studies give enough numbers for students to redo the real test (§5). |
| S5 | **Keep the Algebra 1 and Algebra 2 statistics units as they are.** | They're part of those courses. Units 1–3 here go further, with different scenarios, so a student who did The Split Report or Enduro Race Intelligence isn't repeating a lab. |
| S6 | **Avoid race timing and jumps as main scenarios.** | Both are marked "heavily used" in `curriculum/mtb-research/used-concepts.md`. |
| S7 | **Build in course order, starting with Unit 1.** | Each unit's math and each new kit engine depends on the one before. |
| S8 | **MTB only for now.** Mathlete Ski can be offered the course later. | Ski's course list is explicit (`content/sports.mjs`), so nothing appears there by accident. |

---

## 2. Standards and depth

### Depth benchmark: AP Statistics, effective fall 2026

Used as a benchmark, not reproduced. Units and weights are from College Board's [course and exam description](https://apcentral.collegeboard.org/media/pdf/ap-statistics-course-and-exam-description-effective-fall-2026.pdf):

| AP unit (2026–27) | Multiple-choice weight | Units here |
|---|---|---|
| 1 Exploring One-Variable Data and Collecting Data | 20–30% | 1, 2, 4 |
| 2 Probability, Random Variables, and Probability Distributions | 15–25% | 2, 3, 5, 6, 7 |
| 3 Inference for Categorical Data: Proportions | 15–25% | 7, 8, 10 |
| 4 Inference for Quantitative Data: Means | 10–20% | 7, 9 |
| 5 Regression Analysis | 10–20% | 3 |

**Honors topics added beyond the new AP course,** marked ➕ in §4:
- influential points, and transforming data to straighten it
- the geometric distribution
- counting methods
- the chi-square goodness-of-fit test
- inference for a regression slope

The AP document's text doesn't mention goodness-of-fit, the geometric distribution, influential points or transformations, and uses slope only descriptively.

### Coverage: Common Core high school statistics and probability

Every standard is placed, including the advanced (+) ones. Wording checked in [Oregon's official copy](https://www.oregon.gov/ode/educator-resources/standards/mathematics/Documents/ccssmsp.pdf).

| Standards | In short | Unit |
|---|---|---|
| S.ID.1–3 | Plots, center, spread, shape, outliers | 1 |
| S.ID.4 | Normal distributions | 2 |
| S.ID.5 | Two-way tables | 3 |
| S.ID.6–9 | Scatter plots, residuals, lines, correlation and causation | 3 |
| S.IC.1 | Inference from random samples | 4, 7 |
| S.IC.2 | Is a model consistent with the data? | 5, 8 |
| S.IC.3 | Surveys, experiments and observational studies | 4 |
| S.IC.4 | Margin of error by simulation | 7, 8, 9 |
| S.IC.5 | Compare two treatments by simulation | 9 |
| S.IC.6 | Evaluate reports based on data | 4, 11 |
| S.CP.1–8 | Sample spaces, independence, conditional probability, addition and multiplication rules | 5 |
| S.CP.9 (+) | Permutations and combinations | 5 |
| S.MD.1–4 (+) | Random variables and expected value | 6 |
| S.MD.5–7 (+) | Decisions and strategies using probability | 5, 6 |

**Process:** every unit follows the investigation cycle in [GAISE II](https://nctm.org/Standards-and-Positions/GAISE-II): ask a question, collect or consider data, analyze it, interpret it.

**Math assumed:** Algebra 1 (lines, square roots, percents, summation in words). No calculus: area under a curve is a picture plus a calculator value.

---

## 3. How every lesson and unit is shaped

The mission shell and teaching framework every Mathlete lab uses (`curriculum/teaching-framework.md`), with no new format. Each unit has one mission per topic, a final, a printable artifact and a report by topic and misconception.

**Rules specific to statistics,** for owner sign-off with this blueprint:
- **An answer is a sentence, not only a number.** Every unit asks for conclusions in context. Wording such as "we proved it" or "95% chance the true value is in this interval" is a named trap with its own feedback.
- **Inference uses one four-step frame:** State, Plan, Do, Conclude. Conditions are checked in Plan, before any calculation.
- **Technology is allowed, as in a real class.** Labs give normal, t, chi-square and binomial values on screen. Students choose the right one and interpret it.
- **Tolerance:** typed answers are checked to a stated number of decimals, and answers from rounded or unrounded working are both accepted.
- **Simulations use a fixed random seed,** so a p-value shown to a student can be tested and repeated.
- **Real data is cited beside the table it fills.** Fictional data says "fictional" where students see it.
- **Causation:** no lab claims a cause from an observational study.
- **Injury data is handled with care:** totals only, no individuals, no graphic detail, and no safety or medical advice.

---

## 4. The course map

➕ marks an honors topic beyond the 2026–27 AP course.

### Unit 1: Exploring One-Variable Data (5 topics)
**Central question:** what does a set of numbers tell you, once you can see its shape?

| Topic | Id | Outcomes |
|---|---|---|
| Statistical Questions and Variables | `questions-and-variables` | ask a statistical question; categorical vs quantitative; individuals and context |
| Displaying Categorical Data | `categorical-displays` | frequency and relative frequency tables; bar charts; misleading graphs |
| Displaying Quantitative Data | `quantitative-displays` | dot plots, stemplots, histograms, cumulative graphs; shape, center, spread, unusual features |
| Measuring Center and Spread | `center-and-spread` | mean, median, IQR, standard deviation; resistance; choosing the right pair |
| Box Plots, Outliers and Comparing Groups | `comparing-distributions` | five-number summary; 1.5 × IQR rule; written comparisons in context |

- **Signature lab: Trailhead Count.** A fictional trail association's counter logs riders at one trailhead. Weekday counts cluster, weekends are skewed, and one day is far too high. Was it an event or a fault?
- **Artifact:** a one-page Trail Use Brief for the land manager.
- **Grounding:** land agencies really do count this way. A [BLM technical note](https://www.blm.gov/sites/default/files/docs/2025-01/Library_BLMTechnicalNote462.pdf) covers automated counters and why each needs its own calibration (its tests were on vehicle counters). The [Connecticut Trail Census](https://cttrails.uconn.edu/ct_trail_census/dashboard/count-data/) publishes infrared trail counts.
- **Fresh?** Yes: "trail-count and usage surveys" is on the not-yet-used list.
- **Runner-up:** prices of used bikes (Project Evolve already does depreciation).

### Unit 2: Position and the Normal Distribution (4 topics)
**Central question:** how unusual is this value?

| Topic | Id | Outcomes |
|---|---|---|
| Percentiles and z-Scores | `percentiles-and-z-scores` | percentile; standardized score; compare values from different distributions; effect of changing units |
| Density Curves and the Empirical Rule | `density-curves` | area as proportion; mean vs median of a curve; 68–95–99.7 |
| Normal Calculations | `normal-calculations` | proportion from a value; value from a proportion; between two values |
| Is It Normal? | `assessing-normality` | compare data with the empirical rule; normal probability plots; when not to use the model |

- **Signature lab: Size Run.** A fictional rental shop must decide how many small, medium, large and extra-large bikes to order. Rider heights are modelled with normal curves, and the size chart's cutoffs become areas.
- **Artifact:** a Fleet Order Sheet with the proportion behind each size.
- **Grounding:** CDC's [Anthropometric Reference Data, 2015–2018](https://stacks.cdc.gov/view/cdc/100478) gives US height means, standard errors and percentiles by sex and age (public domain). Mixing two groups' heights isn't one normal curve, which is the last lesson's discovery.
- **Fresh?** Yes: "bike fit" is on the not-yet-used list. The size chart is fictional, and the lab gives no fit advice.
- **Runner-up:** spoke tension readings around a wheel.

### Unit 3: Exploring Two-Variable Data (6 topics)
**Central question:** when two things change together, how well can one predict the other?

| Topic | Id | Outcomes |
|---|---|---|
| Two Categorical Variables | `two-categorical-variables` | two-way tables; joint, marginal and conditional relative frequency; segmented bar and mosaic plots; association |
| Scatter Plots and Correlation | `scatter-plots-and-correlation` | direction, form, strength, unusual points; r and its limits; correlation vs causation |
| Least-Squares Regression | `least-squares-regression` | slope and intercept in context; prediction; extrapolation |
| Residuals and Model Fit | `residuals-and-fit` | residual plots; standard deviation of the residuals; r² in context |
| Influential Points ➕ | `influential-points` | outliers, leverage and influence; refit and compare |
| Transforming Data ➕ | `transforming-data` | straighten a curve with logs or powers; predict with the transformed model |

- **Signature lab: Where the Dirt Goes.** A trail surveyor measures grade and soil loss at points along a fictional trail network, then predicts which planned section will wash out.
- **Artifact:** an Erosion Risk Map with the line, the residuals and the model's limits.
- **Grounding:** [Olive and Marion (2009)](https://pubmed.ncbi.nlm.nih.gov/19062152/) used regression on recreational trails. Trail position, slope alignment, grade, drainage and type of use were significant predictors of soil loss.
- **Fresh?** Yes. Runoff (Geometry) measured drainage volumes. This is about data and prediction.
- **Runner-up, strongly sourced:** [lab fitness tests and marathon race times](https://pmc.ncbi.nlm.nih.gov/articles/PMC5786905/) for 49 riders, with published correlations such as r = −0.85. Set aside as the main scenario because it's race performance again, but a good real example inside the correlation lesson.

### Unit 4: Collecting Data (5 topics)
**Central question:** when can you believe a study?

| Topic | Id | Outcomes |
|---|---|---|
| Samples and Populations | `samples-and-populations` | population, sample, parameter, statistic; simple random, stratified, cluster and systematic samples |
| Bias in Surveys | `survey-bias` | undercoverage, nonresponse, voluntary response, question wording; why a bigger biased sample doesn't help |
| Observational Studies and Experiments | `studies-vs-experiments` | confounding; what each can show |
| Designing Experiments | `experimental-design` | control, random assignment, replication; blinding; blocks and matched pairs |
| Scope and Ethics | `scope-and-ethics` | random sampling → generalize; random assignment → cause; consent and privacy |

- **Signature lab: Fair Test.** The student joins the test desk of a fictional bike magazine. They pick apart weak studies, then design a fair one.
- **Artifact:** a Test Protocol another tester could follow.
- **Grounding:** three real studies, from weak to strong:
  - BikeRadar's [dropper post vs fixed post test](https://www.bikeradar.com/features/dropper-post-vs-fixed-post-for-xc-racing): one rider, so an honest magazine test but not an experiment you can generalize.
  - A [pedal-assist study](https://pmc.ncbi.nlm.nih.gov/articles/PMC6711045/): 33 riders, each riding the same loop on both bikes, in random order.
  - Thurston and Reader (2001): biking and hiking applied to forest lanes at 0, 25, 75, 200 and 500 passes, with untreated controls.
- **Fresh?** Yes. No lab teaches study design as its subject.
- **Runner-up:** how the Forest Service samples visitors ([NVUM](https://www.fs.usda.gov/about-agency/nvum)), used in Unit 7.

### Unit 5: Probability (6 topics)
**Central question:** how do you reason about something that hasn't happened yet?

| Topic | Id | Outcomes |
|---|---|---|
| Randomness and Simulation | `randomness-and-simulation` | long-run relative frequency; law of large numbers; design and run a simulation |
| Probability Rules | `probability-rules` | sample spaces; complements; mutually exclusive events; addition rule; Venn diagrams |
| Conditional Probability | `conditional-probability` | P(A given B) from tables and the formula; confusing P(A given B) with P(B given A) |
| Independence and the Multiplication Rule | `independence` | test for independence; general multiplication rule |
| Tree Diagrams and Bayes' Reasoning | `trees-and-bayes` | multi-stage events; reverse a condition; base rates and false alarms |
| Counting Methods ➕ | `counting-methods` | permutations and combinations in probability |

- **Signature lab: Open or Closed?** A fictional trail crew decides each evening whether tomorrow's trails open. Given a rain forecast, how likely is mud? Given mud, how likely was the forecast to have warned them?
- **Artifact:** a Trail Status Decision Card.
- **Grounding:** the National Weather Service [defines its chance of rain](https://www.weather.gov/media/pah/WeatherEducation/pop.pdf) as the probability of measurable precipitation at any point in the area, which most people misread. Oregon State's research forests [close some trails when wet](https://cf.forestry.oregonstate.edu/sites/default/files/Seasonal%20Closures%20Website%20Link.pdf).
- **Fresh?** Yes: "weather and trail conditions" is on the not-yet-used list.
- **Runner-up:** frame inspection false alarms (Center Line already uses an inspection log).

### Unit 6: Random Variables and Probability Distributions (5 topics)
**Central question:** what should you expect, and how far off might you be?

| Topic | Id | Outcomes |
|---|---|---|
| Discrete Random Variables | `discrete-random-variables` | build a distribution; expected value; standard deviation |
| Expected Value and Decisions | `expected-value-decisions` | compare strategies; fair decisions; cost vs risk |
| Combining Random Variables | `combining-random-variables` | linear changes; sums and differences; why variances add |
| The Binomial Distribution | `binomial-distribution` | conditions; probabilities; mean and standard deviation |
| The Geometric Distribution ➕ | `geometric-distribution` | trials until the first success; mean |

- **Signature lab: The Support Van.** A fictional marathon's support van has limited space. How many tubes, plugs and derailleur hangers should it carry so it rarely runs out?
- **Artifact:** a Packing List with the risk of running out of each part.
- **Grounding: the weakest unit so far.** A search found no published rate for punctures or mechanical failures in MTB events. The failure chances would be fictional and labelled, unless the brief finds race or neutral-support records.
- **Runner-up, better sourced:** first-aid staffing for a race. Published enduro data has 8.9% of 2,010 riders injured over ten events. Set aside because Unit 8 already uses injury data.

### Unit 7: Sampling Distributions (4 topics)
**Central question:** if you'd taken a different sample, how different would your answer be?

| Topic | Id | Outcomes |
|---|---|---|
| What Is a Sampling Distribution? | `sampling-distributions` | statistic vs parameter; three distributions (population, sample, sampling); bias and variability |
| Sample Proportions | `sample-proportions` | mean and standard deviation; normal condition; 10% condition |
| Sample Means and the Central Limit Theorem | `central-limit-theorem` | mean and standard deviation; effect of n; when the shape is normal |
| Differences Between Samples | `difference-distributions` | differences of proportions and of means |

- **Signature lab: How Many Days?** The sequel to Trailhead Count. The association can't afford to count every day, so students sample days from the full year and watch the estimates settle as the sample grows.
- **Artifact:** a Sampling Plan stating how many days, and how close it should get.
- **Grounding:** the Forest Service's visitor monitoring samples site-days, stratified by expected traffic, because counting everyone everywhere is impossible ([method documentation](https://research.fs.usda.gov/treesearch/5000)).
- **Why return to Unit 1's setting:** students already know the whole population, so they can see a sample miss it. Hot Rotor and Glacier to Valley set this sequel pattern.
- **Runner-up:** sampling tires from a production batch.

### Unit 8: Inference for Proportions (6 topics)
**Central question:** what can a sample percentage tell you about everyone?

| Topic | Id | Outcomes |
|---|---|---|
| Confidence Intervals for a Proportion | `proportion-intervals` | point estimate ± margin; conditions; interpret the interval and the level |
| Margin of Error and Sample Size | `margin-and-sample-size` | what changes the margin; choose n |
| The Logic of Significance Tests | `significance-logic` | hypotheses; p-value by simulation; what "not significant" means |
| Testing a Proportion | `proportion-tests` | one-sample z test, all four steps |
| Errors and Power | `errors-and-power` | Type I and Type II in context; what raises power |
| Comparing Two Proportions | `two-proportions` | two-sample interval and test; link between them |

- **Signature lab: The Safety Desk.** A data analyst for a fictional student league asks whether its injury rate really changed between seasons, or just wobbled.
- **Artifact:** a Season Safety Memo stating the interval, the test and what they can't show.
- **Grounding: excellent.** The national student league's [published injury surveillance](https://pmc.ncbi.nlm.nih.gov/articles/PMC8198101/) gives 3.0% of 18,575 athletes injured in 2018 and 1.7% of 25,261 in 2020. Students can run that comparison themselves.
- **The twist:** the difference is significant, but the 2020 season was changed by the pandemic. So "significant" isn't the same as "the program got safer".
- **Runner-up:** the share of national forest visitors who ride.

### Unit 9: Inference for Means (5 topics)
**Central question:** is the difference you measured real, and is it big enough to matter?

| Topic | Id | Outcomes |
|---|---|---|
| The t-Distribution and Intervals for a Mean | `mean-intervals` | why t, not z; degrees of freedom; conditions |
| Testing a Mean | `mean-tests` | one-sample t test, all four steps |
| Matched Pairs | `matched-pairs` | analyze differences; why pairing helps |
| Comparing Two Means | `two-means` | two-sample interval and test; paired or not? |
| Randomization Tests and Practical Importance | `randomization-and-importance` | re-randomize two treatments; statistical vs practical significance |

- **Signature lab: Same Loop, Two Bikes.** Each rider does one loop twice, on a regular mountain bike and a pedal-assist one. How much of the workout is left?
- **Artifact:** a Test Result Summary a magazine could print.
- **Grounding: excellent.** The published [pedal-assist study](https://pmc.ncbi.nlm.nih.gov/articles/PMC6711045/) had 33 riders. Average heart rate was 154.8 beats per minute (SD 12.9) on the regular bike and 144.9 (SD 13.7) on the assisted one, a mean difference of 9.9, tested with a paired t test.
- **Watch for:** the table doesn't give the standard deviation of the differences, which a paired test needs. The lab would use labelled fictional rider-by-rider data and compare its result with the published one.
- **Fresh?** A new angle. Cycle Count used e-bike batteries and Assist Mode used the motor.
- **Runner-up:** [26, 27.5 and 29 inch wheels](https://pubmed.ncbi.nlm.nih.gov/27477738/) over one lap with nine riders, where wheel size made no significant difference. A good example of low power for Unit 8 or 9.

### Unit 10: Chi-Square and Inference for Slope (4 topics)
**Central question:** do these patterns go beyond chance?

| Topic | Id | Outcomes |
|---|---|---|
| Goodness of Fit ➕ | `goodness-of-fit` | expected counts; chi-square statistic; conditions; largest contributions |
| Homogeneity and Independence | `two-way-chi-square` | expected counts in a two-way table; which test fits the design |
| Inference for Slope ➕ | `slope-inference` | sampling distribution of slope; t interval and test; reading computer output |
| Choosing the Right Procedure | `choosing-procedures` | match a question, data type and design to a test |

- **Signature lab: The Trail Report.** The trail association closes its year with three questions. Do riders spread across trails the way the plan assumed? Does the mix of users differ by trailhead? And is Unit 3's link between grade and soil loss more than chance?
- **Artifact:** an Annual Trail Report with one finding from each test.
- **Grounding:** trail counting and soil loss as in Units 1 and 3, plus one real table. The published [Enduro World Series study](https://pmc.ncbi.nlm.nih.gov/articles/PMC8486482/) splits injuries by racing or practice for three men's categories, and that table meets the expected-count condition.
- **Runner-up:** the injury study as the whole scenario. Set aside to avoid a second injury lab.

### Unit 11: The Full Investigation (3 topics)
**Central question:** can you take a question you care about all the way to an answer you'd defend?

| Topic | Id | Outcomes |
|---|---|---|
| Reading Statistical Claims | `evaluating-claims` | judge headlines, ads and studies; missing information; many tests, one lucky result |
| Planning an Investigation | `planning-investigations` | question, variables, design, analysis chosen before seeing the data |
| Capstone: Your Investigation | `statistics-capstone` | analyze a data set of their choice and present it |

- **Signature lab: Show Your Work.** Students pick one of several data sets (fictional, or published and cited) or bring their own, and carry it through the whole cycle.
- **Artifact:** a printable research poster.
- **Grounding for claims:** [Virginia Tech's helmet ratings](https://helmet.beam.vt.edu/bicycle-helmet-ratings.html) publish their method, so students can trace how 24 impact tests become one star rating. Named as context only, with no buying advice.
- **Limit:** students never collect data by riding.

---

## 5. Can students really use the published data?

Checked on 2026-12-15 by running each test on the published figures.

| Study | Test | Result |
|---|---|---|
| Student league injuries, 2018 vs 2020 | Two-proportion z | z ≈ 9.1. 95% interval for the drop: about 1.0 to 1.6 percentage points. Counts rebuilt from the rounded percentages. |
| Enduro injuries, racing vs practice by men's category | Chi-square, 2 degrees of freedom | χ² ≈ 9.33, p ≈ 0.009. Every expected count is at least 8. Some riders had more than one injury, so independence needs discussing. |
| Pedal-assist heart rate | Paired t | Can't be recomputed: the standard deviation of the differences isn't in the table. |

---

## 6. What gets built once and reused: the statistics kit

| Module in `learning-lab/lesson-kit/` | Does | First needed |
|---|---|---|
| `stats.js` (exists) | Gains sample standard deviation, percentiles, z-scores and the 1.5 × IQR rule | Units 1–2 |
| `distributions.js` (new) | Normal, binomial, geometric, t and chi-square: areas and cutoffs, tested against published tables | Unit 2 |
| `sampling.js` (new) | Seeded random samples, assignments and repeated simulations | Unit 4 |
| `inference.js` (new) | Intervals and tests for proportions, means, counts and slope, with their conditions | Unit 8 |
| Statistics plots | Box plots, shaded density curves and dot plots of simulated results. Existing labs' versions are checked for reuse first. | Units 1–2 |

A four-step "State, Plan, Do, Conclude" answer type is designed in Unit 8's spec. Each module is approved in the spec that first needs it.

---

## 7. Adding the course to the site (after approval)

- Course data for `stats`, with its units, topics, skills and MTB hooks.
- The new course in the knowledge base builder, the site checks, the sports test and the course lists that name each course.
- Regenerated course pages, course map and catalog.
- A course card and cover image. **The owner supplies or approves the photo.**
- The owner re-runs `supabase/curriculum.sql` and `catalog.sql`.
- Topics show as "nothing yet" until their unit's lab is built.

---

## 8. Sources, and how far each was checked

| Checked | Sources |
|---|---|
| **Opened and read** (the relevant part) | AP Statistics course description; Common Core statistics standards; Enduro World Series injury study; pedal-assist study; BLM Technical Note 462 |
| **Summary or abstract only** | Student league injury study; marathon fitness-test study; Virginia Tech helmet ratings |
| **Search summary only: must be opened in the unit's brief** | Olive and Marion; Thurston and Reader; BikeRadar dropper test; wheel-size study; CDC height data; NWS rain chance; Oregon State trail closures; Connecticut Trail Census; Forest Service visitor monitoring; GAISE II |

**Not found:** any published rate for punctures or mechanical failures (Unit 6).

---

## 9. What the owner approves here

1. **The structure:** one 11-unit "Statistics" course with the topics and ids in §4 (S1, S2). These ids become permanent.
2. **The scenario direction for each unit.** Each still gets its own research brief and approval, so any can change.
3. **The statistics rules** in §3.
4. **The build order:** Unit 1 first (S7).

**Open questions, each with a default:**
- **Name:** "Statistics" (default), described as honors level, or "Honors Statistics".
- **Injury data in Unit 8:** use it, with the care rules in §3 (default), or use the runner-up.

**Then:** add the course to the site, and start `research-mathlete-lesson statistics unit 1`.
