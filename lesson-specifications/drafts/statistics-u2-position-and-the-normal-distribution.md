---
slug: statistics-u2-position-and-the-normal-distribution
sport: mtb
stage: spec
status: draft
approved_by:
approved_on:
approval_note:
previous: curriculum/mtb-research/statistics-u2-position-and-the-normal-distribution.md
---

# Lesson specification: Size Run

**Mathlete MTB · Statistics · Unit 2: Position and the Normal Distribution**

> Built from the approved research brief (`previous` above). Gate A was approved 2026-12-16: "approve Size Run with all defaults". That took the brief's six defaults:
> - the name **Size Run**
> - centimetres throughout, with inches for the unit-change (linear transformation) work
> - a **60/40** men/women fictional customer mix
> - the last lesson teaches **"one peak, but not normal"** (no youth-camp week)
> - **no student heights** asked for or stored
> - rounded SDs: **women N(161.3, 7.0), men N(175.3, 7.5)** cm
>
> **Rules:**
> - Follow `curriculum/mathlete-philosophy.md` and `curriculum/teaching-framework.md`.
> - Every answer is computed and checked (§A10).
> - Real-world claims come only from the brief's verified facts, cited by ID (F1–F17).
>
> **Part A is the educational content and Part B is the software requirements.** Educators review Part A; the implementer builds both.
>
> **Authoring decisions** (the owner can overrule any at Gate B):
> - **Four lessons, one per topic.** The unit has four topics. Linear transformations (centimetres to inches, and reading heights from a line on the measuring wall) sit inside Lesson 1, where z-scores are, because the point of the skill is that a change of units leaves every z-score and the shape alone.
> - **One model runs through all four lessons:** two normal curves, women N(161.3, 7.0) and men N(175.3, 7.5) cm (brief A1), the shop's fictional size chart (A3) and its 40-bike order (A4). Lesson 4 adds last season's 1,000 fictional customers, drawn from the same two curves.
> - **The surprise is honest and small.** The pooled curve has **one peak** (F11, F12) and the lab never says it has two. It fails the checks only a little: 65.9% of last season's customers are within 1 SD (a normal curve has 68%), and the normal probability plot is a gentle S. The lab says so, and shows why the checks are worth doing anyway: one curve orders 1 more M, 2 fewer L and 1 more XL than two curves.
> - **Technology is allowed** (brief A7; blueprint §3). From Lesson 3, a **curve tool** gives normal areas and cutoffs. Every answer that a z-table gives slightly differently is accepted both ways (A7).
> - **The final has 15 items, one per skill.** Pass: **12 of 15** on the first try (80%). Feedback shows straight after each answer, with another try; only first tries count.
> - **New shared kit code** (B2): `lesson-kit/distributions.js` (normal areas, cutoffs, z-scores, table rounding, mixtures, normal scores, seeded normal samples), tested against NIST's published table, plus three drawings in `statplots.js`.

---

# PART A: EDUCATIONAL CONTENT

## A1. Metadata

| Field | Value |
|---|---|
| Sport | Mathlete MTB (`mtb`) |
| Course | Statistics (`stats`) |
| Unit | 2: Position and the Normal Distribution |
| Lessons | 1. Percentiles and z-Scores (`stats.percentiles-and-z-scores`) · 2. Density Curves and the Empirical Rule (`stats.density-curves`) · 3. Normal Calculations (`stats.normal-calculations`) · 4. Is It Normal? (`stats.assessing-normality`) |
| Module name | **Size Run**. Lab id `size-run`. Checked 2026-12-16: nothing in `curriculum/lesson-library/`, `learning-lab/` or the rest of the repository uses "Size Run", "size-run", "Pellwater" or "Ferreira-Holt". A web search found no bike shop or rental called Pellwater. |
| Student role | Off-season **fleet planner** at **Pellwater Bike Rental** (fictional), in the fictional town of Pellwater. The owner, **Sam Ferreira-Holt** (fictional; they/them), has to order next season's adult bikes. |
| Artifact | **Fleet Order Sheet:** one printed page that answers "How many S, M, L and XL bikes?", with the share behind each size, built from the student's own saved answers (A9). |
| Estimated time | 40 minutes per lesson (4 lessons), 20 minutes for the final, 10 for the sheet: about 3 hours 10 minutes |
| Levels | Beginner · Intermediate · Advanced |

## A2. Standards and learning objectives

**Common Core.** Wording confirmed 2026-12-16 in Oregon's official copy of the standards (A11, PDF page 5), as Unit 1 did:
- **S.ID.4:** "Use the mean and standard deviation of a data set to fit it to a normal distribution and to estimate population percentages. Recognize that there are data sets for which such a procedure is not appropriate. Use calculators, spreadsheets, and tables to estimate areas under the normal curve."

Common Core has no high school standard for percentiles, z-scores or linear transformations of data. Those rows give only the AP match.

**AP Statistics** (College Board's course and exam description, effective fall 2026, read 2026-12-16 from the PDF) is a depth benchmark, by learning objective. The lab isn't an AP course and isn't endorsed by College Board.
- **1.7.A** "Calculate measures of center and position for quantitative data" (essential knowledge 1.7.A.6: "The pth percentile is the value that has p% of the data less than or equal to it…").
- **1.9.D** "Calculate z-scores with population parameters." **1.9.E** "Compare z-scores as measures of relative position for distributions."
- **2.11 The Normal Distribution:** 2.11.A "Describe a normal distribution."; 2.11.B "Calculate the mean and standard deviation for a normal distribution."; 2.11.C "Calculate percentages from a normal distribution using the empirical rule."; 2.11.D "Calculate the probability that a particular value lies within a given interval of a normal distribution."; 2.11.E "Calculate the associated intervals and areas of a normal distribution."; 2.11.F "Compare measures of relative position for distributions."
- **Not in the 2026 description** (its text has no "probability plot", "density curve" or rule for adding or multiplying a constant): normal probability plots, the mean and median of a density curve, and linear transformations. They are honors content here (blueprint S2), marked "beyond AP".

| Lesson | Skill id (`stats.…`) | Objective (student-facing) | Common Core | AP match |
|---|---|---|---|---|
| 1 | `percentiles-and-z-scores.percentiles` | I can read and explain a percentile: the share of a group at or below a value. | none | 1.7.A |
| 1 | `percentiles-and-z-scores.z-scores` | I can find a z-score, and say how many standard deviations a value is from its group's mean, and in which direction. | none | 1.9.D |
| 1 | `percentiles-and-z-scores.compare-positions` | I can use z-scores to say which of two values from different groups is more unusual. | none | 1.9.E, 2.11.F |
| 1 | `percentiles-and-z-scores.linear-transformations` | I can predict what adding a number or multiplying by a number does to the mean, the standard deviation and the shape. | none | beyond AP |
| 2 | `density-curves.area-as-proportion` | I can read the area under a density curve as the share of a group. | S.ID.4 | 2.11.D |
| 2 | `density-curves.curve-center` | I can find the median of a density curve, and say where the mean sits from its shape. | none | beyond AP |
| 2 | `density-curves.normal-parameters` | I can describe a normal curve by its mean and standard deviation, and sketch it from them. | S.ID.4 | 2.11.A, 2.11.B |
| 2 | `density-curves.empirical-rule` | I can estimate shares with the 68–95–99.7 rule. | S.ID.4 | 2.11.C |
| 3 | `normal-calculations.proportion-from-value` | I can find the share of a normal group below or above a value. | S.ID.4 | 2.11.D |
| 3 | `normal-calculations.proportion-between` | I can find the share of a normal group between two values. | S.ID.4 | 2.11.D, 2.11.E |
| 3 | `normal-calculations.value-from-proportion` | I can find the value with a given share of the group below it, or above it. | S.ID.4 | 2.11.E |
| 3 | `normal-calculations.normal-in-context` | I can turn a normal calculation into a sentence, and into a number of bikes, and combine two groups by their weights. | S.ID.4 | 2.11.D, 2.11.F |
| 4 | `assessing-normality.check-empirical-rule` | I can compare data with the 68–95–99.7 rule, and say what a shortfall means. | S.ID.4 | 2.11.C |
| 4 | `assessing-normality.normal-probability-plot` | I can read a normal probability plot: straight, skewed, or tails too short or too long. | S.ID.4 (in part) | beyond AP |
| 4 | `assessing-normality.when-not-normal` | I can decide when one normal curve isn't the right model, and say what to use instead. | S.ID.4 | 2.11.A |

## A3. Prerequisite knowledge

| Needed | Where it was taught | If a student lacks it |
|---|---|---|
| Mean, median and sample standard deviation, in context | Statistics Unit 1, Lesson 4 (`stats.center-and-spread`) | Lesson 1's workbench opens with "standard deviation: a typical distance from the mean", and every SD here is given, never calculated from raw data except in Lesson 4, where the tool calculates it |
| Percentiles and cumulative relative frequency | Unit 1, Lesson 3 (`stats.quantitative-displays`, cumulative graphs) | Lesson 1 reads CDC's percentile table directly, with one worked reading |
| Histograms: shape, peaks and bin width | Unit 1, Lesson 3 | Lesson 2 builds bars from percentiles, and Lesson 4 uses 5 cm bins only |
| Skew and which way it pulls the mean | Unit 1, Lessons 3 and 4 | Lesson 2's curve-center card repeats it on a curve |
| Percent of an amount, a weighted average | Before Algebra 1 | Lesson 3's worked example does one weighted average step by step |
| Dividing by a decimal; order of operations | Algebra 1 Unit 1 | z-scores are always built as "distance ÷ SD", one step at a time |

## A4. Real-world sport context

**The scenario.** It's winter at **Pellwater Bike Rental**, a small fictional shop at a fictional trail town. Sam Ferreira-Holt is ordering next season's **40 adult bikes** in four sizes (A4). The shop's size chart gives a height range for each size (A3). Nobody knows next year's customers' heights, but the US government publishes how tall American adults are (F4–F6). The student turns that table into two normal curves, the chart's cutoffs into areas, and the areas into a Fleet Order Sheet. Then they test the shortcut Sam suggests: one curve for everyone.

**What's real** (on the board, as context and never as affiliation):
- CDC's National Center for Health Statistics measured more than 10,000 adults with a wall-mounted stadiometer, to the nearest 0.1 cm, in the 2015–2018 National Health and Nutrition Examination Survey (NHANES) (F1, F2).
- Its tables give, for women and for men aged 20 and over, the mean height, its standard error and nine percentiles, in centimetres and inches (F4–F6). Women: mean 161.3 cm, median 161.3 cm. Men: mean 175.3 cm, median 175.4 cm.
- **The tables give no standard deviation** (F7). The SDs here are estimated from CDC's percentiles (A1).
- The survey's standard errors describe the mean, and come from a complex weighted design (F3), so they can't be turned into an SD.
- Mean height is lower in older age groups (F8); the "20 and over" row mixes ages (A5).
- Statisticians have shown that a 50/50 mix of two normal groups with equal spread has two peaks only if their means are more than 2 SDs apart (F11), and that men's and women's heights are too close for that (F12). Men's and women's heights each "follow a normal distribution reasonably well" in an older survey (F10).
- Bike size charts are published by the trade press and by makers. They vary by brand, overlap between sizes, and fit depends on more than height (F15, F16).
- The US Army uses body-measurement survey data for "clothing design and sizing" (F17).

**Careers** (on the board, O*NET wording from brief §8): statistician (15-2041.00), human factors engineer or ergonomist (17-2112.01; one task is to "perform functional, task, or anthropometric analysis"), and wholesale and retail buyer (13-1022.00; "Examine, select, order, or purchase merchandise consistent with quality, quantity, specification requirements").

**Simplifications** (brief §6):
- within one group, height is normal, with CDC's mean and a derived SD (A1)
- customers are 60% men and 40% women (A2)
- a fictional size chart with one size per height: S under 165 cm, M 165 to under 175, L 175 to under 185, XL 185 and over (A3)
- the order is 40 adult bikes, in proportion to the modelled shares (A4)
- customers are like US adults in general, and the "20 and over" row is one group (A5)
- last season's 1,000 customers are a fictional seeded sample from the same two curves (A6)
- normal areas come from the lab's curve tool (A7)

**Fictional, and labelled so:** the shop, the town, Sam, the size chart, the customer mix, the fleet size, last season's customers, the rental-length and other practice data sets, and every individual customer in a question. Students are never asked for their own height; the benches use made-up heights.

**What the lab must not claim:**
- that heights *are* normal. It says "a normal model fits CDC's percentiles closely" (brief "Not verified")
- that the mix of men and women has two peaks (F11, F12)
- anything about how real rental shops plan fleets, or about mountain bikers' heights or sex split (brief "Not verified")
- any fit advice, or any real brand's chart

**Disclaimers, word for word** (brief §10):
1. "This shop, its customers and its size chart are fictional. The height curves are built from real US survey data (CDC, NHANES 2015–2018)."
2. "A classroom size chart, not fit advice. Real charts differ by brand and overlap, and fit depends on more than height."
3. "'Normal' is the name of a curve. It doesn't describe any person's height as normal or not."
4. "CDC publishes percentiles, not standard deviations. These SDs are estimated from CDC's percentiles."
5. "A classroom model, not a buying plan."

**Data care** (brief §10): only CDC's "all race and Hispanic-origin groups" rows, and CDC's two sex categories, named as women and men (CDC's female and male). No comparison of groups beyond sex and age.

## A5. The central model

**Two curves** (A1; all values in A10):

| | Women N(161.3, 7.0) cm | Men N(175.3, 7.5) cm |
|---|---|---|
| 68% band (mean ± 1 SD) | 154.3 to 168.3 | 167.8 to 182.8 |
| 95% band (mean ± 2 SD) | 147.3 to 175.3 | 160.3 to 190.3 |
| 10th / 90th percentile, model (CDC, F4/F5) | 152.3 / 170.3 (152.5 / 170.2) | 165.7 / 184.9 (165.8 / 184.7) |
| In inches (÷ 2.54) | mean 63.50, SD 2.76 (CDC mean 63.5, F6) | mean 69.02, SD 2.95 (CDC mean 69.0, F6) |

The model's percentiles are within **0.31 cm** of all 18 published percentiles (A10). The brief says 0.3 cm; the women's 95th percentile is 0.31 cm off (model 172.81, CDC 172.5). In inches the model is within 0.14 in of CDC's published inch percentiles (F6).

**The shop's chart** (A3): S under 165 cm · M 165 to under 175 · L 175 to under 185 · XL 185 and over.

**Shares in each size** (exact values in A10):

| Size | Women | Men | All customers, two curves (40% / 60%) | One curve for everyone, N(169.7, 10.0) |
|---|---|---|---|---|
| S | 70.1% | 8.5% | 33.1% | 31.9% |
| M | 27.3% | 39.9% | 34.9% | 38.3% |
| L | 2.5% | 41.8% | 26.1% | 23.5% |
| XL | 0.04% | 9.8% | 5.9% | 6.3% |
| **Bikes of 40, exact** | | | 13.26 · 13.96 · 10.43 · 2.36 | 12.77 · 15.31 · 9.40 · 2.52 |
| **Bikes, largest remainder** | | | **13 · 14 · 11 · 2** | **13 · 15 · 9 · 3** |

- **The rounding rule (largest remainder):** give each size the whole part of its exact count, then give the bikes still missing, one each, to the sizes with the largest fractional parts. Two curves: 13 + 13 + 10 + 2 = 38. The fractional parts are M 0.96, L 0.43, XL 0.36 and S 0.26, so the two bikes left go to M and L: 13, 14, 11, 2. Rounding each size on its own would give 13, 14, 10, 2, which is 39 bikes.
- **The one-curve model** is N(169.7, 10.0): the 60/40 weighted mean is exactly 169.7, and the pooled SD is √100.39 = 10.02, rounded (brief §6). It orders **1 more M, 2 fewer L and 1 more XL** than two curves. (The brief says "about one more M and one fewer L", from the unrounded counts; with whole bikes it's the difference shown.)

**The pooled curve** (the 60/40 mix of the two): one peak, at 172.6 cm. Within 1, 2 and 3 SD of its mean: 65.7%, 96.4% and 99.9% (a normal curve has 68%, 95% and 99.7%). Both tails are shorter than a normal curve's: its 1st percentile is 147.6 cm, where one normal curve puts 146.4; its 99th is 191.3, where one curve puts 193.0.

**Last season** (Lesson 4): 1,000 fictional rental tickets, 400 women and 600 men, each height drawn from its group's curve with a fixed seed and recorded to 0.1 cm (F2), using the kit's seeded generator. The seed is chosen by a stated rule (A10): the first seed whose sample shows each feature the pooled curve has. Every student sees the same 1,000 heights (listed in A10.2).

| Last season | n | Mean | SD | Within 1 SD | Within 2 SD | Within 3 SD |
|---|---|---|---|---|---|---|
| All customers | 1,000 | 169.75 | 9.92 | 659 (65.9%) | 968 (96.8%) | 1,000 (100%) |
| Women | 400 | 161.80 | 7.13 | 274 (68.5%) | 379 (94.8%) | 399 (99.8%) |
| Men | 600 | 175.05 | 7.75 | 409 (68.2%) | 576 (96.0%) | 599 (99.8%) |

- **One peak:** in bins of 5 cm from 135 cm, the counts are 0, 6, 9, 54, 110, 156, 164, **182**, 161, 92, 52, 11, 3 (peak at 170 to 175 cm). Bins of 2 cm are too noisy to read peaks from 1,000 heights, so the lab uses 5 cm.
- **The normal probability plot:** its points' distance from the fitted line averages +1.23 cm below z = −2, −0.42 cm from −1 to 0, +0.50 cm from 0 to 1, and −1.34 cm above z = 2: a gentle S, with both ends bending toward the middle. Its correlation is 0.9982, lower than either group's (0.9988 and 0.9992) and lower than 95% of plain normal samples of 1,000 (0.9984).
- **Sizes last season:** 335 S, 346 M, 253 L, 66 XL. The two-curve model expects 331, 349, 261 and 59; one curve expects 319, 383, 235 and 63. Two curves are closer (total gap 22 against 74).

**What's meaningful:** heights are measured to 0.1 cm, so "exactly 180 cm" is really 179.95 to 180.05 cm. A share below 0.1% (women in XL, 0.04%) means fewer than 1 woman in 1,000. Bikes are whole numbers.

## A6. Lessons: progressive teaching sequence

### Lesson 1: Where Do You Stand? (`stats.percentiles-and-z-scores`)

1. **Hook:** Sam: "Two customers told me the same thing this week: 'I'm tall for my size chart.' One was a woman of 172.5 cm, one a man of 185 cm. Which of them is more unusual, and how would I even say that with numbers?"
2. **Objectives:** `percentiles`, `z-scores`, `compare-positions`, `linear-transformations`.
3. **Concepts and explanations:**
   - **Percentiles.**
     - *Simple:* the 75th percentile is the height that 75% of the group are at or below.
     - *Advanced:* CDC's table gives nine percentiles per group (F4, F5). The share between two percentiles is their difference: 90% − 10% = 80% of women are between 152.5 and 170.2 cm.
     - *Common errors:* reading the share above (`percentile-side`); thinking it's a score out of 100 (`percentile-as-percent`); not subtracting (`percentile-not-subtracted`).
   - **z-scores.**
     - *Simple:* z = (value − mean) ÷ SD: how many SDs away, and which way.
     - *Advanced:* z has no units. A positive z is above the mean. Back from z: value = mean + z × SD.
     - *Common errors:* stopping at the distance (`z-no-divide`); subtracting backward (`z-sign`); using the other group's SD or mean (`z-wrong-sd`, `z-wrong-group`); reading z as centimetres (`z-as-units`) or as a percentile (`z-as-percentile`).
   - **Comparing positions.**
     - *Simple:* the value with the bigger z (ignoring sign) is more unusual *for its own group*.
     - *Advanced:* raw heights can't be compared across groups with different centers and spreads; z puts them on one scale.
     - *Common errors:* comparing the heights (`compare-raw`); saying groups can't be compared (`compare-impossible`).
   - **Linear transformations.**
     - *Simple:* adding or subtracting a number moves the mean and the percentiles but not the SD. Multiplying or dividing changes the mean and the SD by the same factor. Neither changes the shape.
     - *Advanced:* CDC publishes both centimetres and inches, so it can be checked: 161.3 ÷ 2.54 = 63.50, and CDC's inch table says 63.5 (F6). Every z-score stays the same.
     - *Common errors:* thinking adding changes the SD (`shift-spread`); thinking multiplying changes only the mean (`scale-center-only`); converting the wrong way (`convert-wrong-way`); thinking the shape changes (`shape-changes`) or z changes (`scale-z`).
   - Disclaimer 3 sits beside the first curve; disclaimer 4 beside the first SD.
4. **Predict first:** "Which customer is more unusual for their group: the 172.5 cm woman or the 185 cm man?" (The woman / The man / About the same / You can't compare them.) Revealed on the height ruler.
5. **Worked examples:**
   - **The woman:** 172.5 − 161.3 = 11.2 cm above the women's mean. 11.2 ÷ 7.0 = 1.60 SDs.
   - **The man:** 185 − 175.3 = 9.7 cm above the men's mean. 9.7 ÷ 7.5 ≈ 1.29 SDs.
   - **In context:** the man is taller, but the woman is further above her own group: 1.60 against 1.29.
   - **Now in inches:** the men's curve becomes mean 175.3 ÷ 2.54 = 69.02 in and SD 7.5 ÷ 2.54 = 2.95 in (CDC: 69.0 in, F6). 185 cm is 72.83 in, and (72.83 − 69.02) ÷ 2.95 ≈ 1.29 again.
   - All these numbers are computed from the model on screen (B3).
6. **Interactive activity: the height ruler.** A vertical ruler with CDC's nine percentiles marked for each group (F4, F5). A slider places a made-up height (never the student's). A unit switch shows centimetres, inches, or "from the 100 cm line" (the shop's measuring wall starts 100 cm up; fictional).
   - **Discovery:** the same height sits at very different percentiles in the two groups; switching units moves every number except the z-scores and the percentile.
7. **Guided practice:** `z-pct`, `z-pct2`, `z-pct3`, `z-z1`, `z-z2`, `z-neg`, `z-meaning`, `z-back`, `z-compare`, `z-compare2`, `z-shift`, `z-scale`, `z-unchanged`, `z-write`.
8. **Knowledge check:** `kc-z-1`, `kc-z-2`, `kc-z-3`.
9. **Independent practice:** "New customer" (`p-z-score`) and "New units" (`p-z-units`), 8 sheets each.
10. **Completion:** badge **Position Finder**.

### Lesson 2: From Bars to a Curve (`stats.density-curves`)

1. **Hook:** Sam: "CDC gives me nine numbers per group. I need to know how many customers are between 165 and 175 cm. How do I get from nine numbers to that?"
2. **Objectives:** `area-as-proportion`, `curve-center`, `normal-parameters`, `empirical-rule`.
3. **Concepts and explanations:**
   - **Area is the share.**
     - *Simple:* a density curve sits on or above the axis, its total area is 1 (100%), and the area over an interval is the share of the group in it.
     - *Advanced:* the height of the curve is not a share; it's share per centimetre. A bar from CDC's 25th to 75th percentile holds 50% of women over 9.6 cm, so it must be 50 ÷ 9.6 = 5.21% per cm tall. A single exact height has no width, so no area; a measured 180.0 cm is the band 179.95 to 180.05 (F2).
     - *Common errors:* reading the height as the share (`height-as-proportion`); multiplying instead of dividing (`area-times-width`); thinking the total depends on the number of people (`area-as-count`); taking the wrong side (`area-side`); giving a single point an area (`point-area`).
   - **Where the center is.**
     - *Simple:* the median splits the area in half. The mean is the balance point. On a symmetric curve they are equal; a long tail pulls the mean toward it.
     - *Advanced:* CDC's mean and median differ by 0 cm for women and 0.1 cm for men (F4, F5), a sign of near-symmetry.
     - *Common errors:* putting the mean or median at the peak of a skewed curve (`mean-at-peak`, `median-at-peak`); pulling the mean the wrong way (`skew-pull`).
   - **A normal curve's two numbers.**
     - *Simple:* the mean is the center; the SD is the distance from the center to where the curve changes from bending down to bending up.
     - *Advanced:* a larger SD makes a shorter, wider curve with the same area (AP 2.11.A.5).
     - *Common errors:* taking the SD as the full width between those points (`sd-as-width`); thinking a taller curve is more spread (`tall-means-spread`).
   - **The 68–95–99.7 rule.**
     - *Simple:* about 68%, 95% and 99.7% of a normal group lie within 1, 2 and 3 SDs of the mean.
     - *Advanced:* split by symmetry: 34% from the mean to +1 SD, 13.5% from +1 to +2, 2.35% from +2 to +3, 0.15% beyond. So 16% are above +1 SD and 2.5% above +2.
     - *Common errors:* using the wrong band (`rule-wrong-band`); not halving for one side (`rule-no-halve`); giving the other side (`rule-side`); adding two bands (`rule-added`).
4. **Predict first:** "The women's curve and the men's curve both have total area 1. The men's SD is larger. Which curve has the higher peak?" (Women's / Men's / The same / Can't tell.) Revealed on the curve bench.
5. **Worked example: the women's bands.**
   - **1 SD:** 161.3 − 7.0 = 154.3 and 161.3 + 7.0 = 168.3. About 68% of women are between them.
   - **2 SD:** 147.3 to 175.3, about 95%.
   - **One side:** above 175.3 is half of the 5% outside: 2.5%.
   - **Check against CDC:** CDC's 5th and 95th percentiles are 149.8 and 172.5 (F4), so 90% are between them; the rule's 95% band is wider, as it should be.
   - **In context:** about 1 woman customer in 40 is taller than 175.3 cm, the top of the shop's L.
6. **Interactive activity: the curve bench.**
   - **Bars to curve:** CDC's percentiles become bars of unequal width (5th–10th, 10th–15th, 15th–25th, 25th–50th, 50th–75th, 75th–85th, 85th–90th, 90th–95th), each with the area of its share. The model curve can be laid over them. The bench says the 5% in each tail isn't drawn.
   - **Shape a curve:** mean and SD sliders, with the ±1, 2, 3 SD bands shaded and labelled 68, 95 and 99.7.
   - **Discovery:** the bars and the curve match; the area, not the height, is the share; a bigger SD flattens the curve.
7. **Guided practice:** `c-area`, `c-height`, `c-total`, `c-point`, `c-center`, `c-skew`, `c-median`, `c-params`, `c-wider`, `c-band`, `c-tail`, `c-between`, `c-rule16`, `c-write`.
8. **Knowledge check:** `kc-c-1`, `kc-c-2`, `kc-c-3`.
9. **Independent practice:** "New band" (`p-c-rule`) and "New curve" (`p-c-params`), 8 sheets each.
10. **Completion:** badge **Curve Reader**.

### Lesson 3: Cutoffs to Counts (`stats.normal-calculations`)

1. **Hook:** Sam: "Here's our size chart. S is under 165 cm and XL is 185 and up. If these curves are right, how many of my 40 bikes should be each size?"
2. **Objectives:** `proportion-from-value`, `proportion-between`, `value-from-proportion`, `normal-in-context`.
3. **Concepts and explanations:**
   - **From a value to a share.**
     - *Simple:* find z, then the area to the left. For "above", take 1 − that area.
     - *Advanced:* the curve tool gives the area straight from the height, mean and SD. A z-table gives it from z rounded to 2 decimals, so answers can differ in the first decimal of a percent; both are accepted.
     - *Common errors:* the wrong tail (`wrong-tail`).
   - **Between two values.**
     - *Simple:* area left of the upper cutoff minus area left of the lower one.
     - *Common errors:* not subtracting (`between-not-subtracted`); adding (`between-added`).
   - **From a share back to a value.**
     - *Simple:* "the tallest 10%" means 90% are below: find the z with 0.90 to its left (1.28), then height = mean + z × SD.
     - *Advanced:* the middle 90% leaves 5% in each tail.
     - *Common errors:* using the wrong tail (`inverse-wrong-tail`); splitting the middle wrongly (`inverse-two-tail`); stopping at z (`z-not-converted`); adding z as centimetres (`z-as-units`).
   - **In context.**
     - *Simple:* say who, which cutoff, what share, and that it's a model.
     - *Advanced:* customers are two groups, so a size's share of all customers is 0.4 × (women's share) + 0.6 × (men's share). Then bikes = 40 × share, rounded so the four sizes add to 40 (largest remainder, A5).
     - *Common errors:* averaging the groups equally (`mix-unweighted`); adding them (`mix-added`); swapping the weights (`mix-wrong-weights`); using one group only (`mix-one-group`); forgetting the 40 (`count-not-scaled`); rounding each size alone (`round-each`); calling a model a fact (`model-as-fact`); a vague sentence (`context-vague`).
   - Disclaimer 2 sits beside the size chart.
4. **Predict first:** "What share of the men are in size M (165 to 175 cm)? Their mean is 175.3." (About 10% / About 40% / About 50% / About 90%.) Revealed in the curve tool.
5. **Worked example: men in M.**
   - **Lower cutoff:** z = (165 − 175.3) ÷ 7.5 ≈ −1.37. Area to the left ≈ 0.0848.
   - **Upper cutoff:** z = (175 − 175.3) ÷ 7.5 = −0.04. Area to the left ≈ 0.4840.
   - **Between:** 0.4840 − 0.0848 = 0.3992, about 39.9% of men.
   - **In context:** if men's heights follow this model, about 4 in 10 men who rent fit the chart's M.
6. **Interactive activity: the curve tool and the size chart.**
   - Choose a curve (women, men, or your own mean and SD), then a lower and/or upper height: the area shades and its share shows. Or type a share and a side: the cutoff height shows.
   - The size chart can be laid over the curve as four shaded bands.
   - The **order sheet draft** fills in as the lesson's questions are answered.
   - **Discovery:** the women's curve puts most women in S; the men's puts most men in M and L; together they set the order.
7. **Guided practice:** `n-below`, `n-above`, `n-between`, `n-between2`, `n-women-m`, `n-tall10`, `n-short5`, `n-middle`, `n-mix`, `n-bikes`, `n-round`, `n-sentence`, `n-write`.
8. **Knowledge check:** `kc-n-1`, `kc-n-2`, `kc-n-3`.
9. **Independent practice:** "New cutoff" (`p-n-area`) and "New share" (`p-n-cutoff`), 8 sheets each.
10. **Completion:** badge **Cutoff Calculator**.

### Lesson 4: One Curve for Everyone? (`stats.assessing-normality`)

1. **Hook:** Sam: "Simpler idea. Last season's rental tickets have 1,000 heights on them. One mean, one SD, one curve. Why bother with two?"
2. **Objectives:** `check-empirical-rule`, `normal-probability-plot`, `when-not-normal`.
3. **Concepts and explanations:**
   - **Checking the 68–95–99.7 rule on data.**
     - *Simple:* count the share of the data within 1, 2 and 3 SDs of its own mean, and compare with 68, 95 and 99.7.
     - *Advanced:* with 1,000 values, a few percent off is a real signal. Compare with groups you trust: here, each group alone.
     - *Common errors:* assuming any data give 68% (`rule-on-any-data`); calling a gap "close enough" without a comparison (`close-enough`); counting instead of dividing (`count-not-percent`); using ± 1 cm instead of ± 1 SD (`sd-as-units`).
   - **Normal probability plots.**
     - *Simple:* each value is plotted against the z-score it would have if the data were exactly normal. Normal data make a straight line.
     - *Advanced:* the ends tell you most. Bending up at the right end: a long right tail (skewed right). Both ends bending toward the middle (an S): tails shorter than normal. Both ends bending away: tails longer than normal. A "distance from the line" view makes a small bend visible.
     - *Common errors:* misreading the axes (`npp-misread`); naming the wrong skew (`npp-skew-side`); expecting a perfect line (`npp-straight-perfect`).
   - **When one curve isn't the model.**
     - *Simple:* a normal curve models one group. A mix of groups, a skewed variable or a count with few values can fail.
     - *Advanced:* one peak doesn't make data normal. Men's and women's heights are too close for two peaks (F11, F12), yet their mix fails both checks. Split the groups, check each, and weight them.
     - *Common errors:* "one peak, so normal" (`one-peak-normal`); "it would have two peaks" (`two-peaks-needed`); "use a normal curve anyway" (`normal-always`); mixing up the models (`model-swap`); "the rule can't be checked without a histogram" (`rule-unusable`).
4. **Predict first:** "Put all 1,000 customers into one histogram. How many peaks will it have?" (One / Two / Three or more / None.) Revealed on the season bench. Then: "Will 68% of them be within 1 SD of the mean?" (Yes / A bit fewer / A bit more / Far fewer.)
5. **Worked example: the women alone.**
   - **The data:** 400 women, mean 161.80, SD 7.13 (computed by the bench).
   - **The band:** 161.80 ± 7.13 is 154.67 to 168.93. The bench counts 274 women inside.
   - **The share:** 274 ÷ 400 = 68.5%. The rule says 68%.
   - **In context:** the women's heights pass this check. Next: all customers together.
6. **Interactive activity: the season bench.**
   - Last season's histogram in 5 cm bins, all customers, or women and men by pattern.
   - One normal curve fitted to the selected data, with its mean and SD.
   - A "Within 1, 2, 3 SD" table for all customers, women and men.
   - The normal probability plot with its fitted line, for the same selection, and a "Show distance from the line" strip.
   - A comparison table: last season's size counts beside the two models' expected counts.
   - **Discovery:** one peak, but 65.9% within 1 SD and a gentle S; each group alone passes; two curves match last season better.
7. **Guided practice:** `k-peaks`, `k-bounds`, `k-within1`, `k-within2`, `k-groups`, `k-npp-read`, `k-npp-skew`, `k-npp-pooled`, `k-npp-split`, `k-one-l`, `k-match`, `k-bikes`, `k-which`, `k-when`, `k-write`.
8. **Knowledge check:** `kc-k-1`, `kc-k-2`, `kc-k-3`.
9. **Independent practice:** "New check" (`p-k-rule`) and "New plot" (`p-k-npp`), 8 sheets each.
10. **Completion:** badge **Model Checker**.

## A7. Question bank (every question)

**How to read the tables:**
- "(± w)" is the accepted window. Answers without a window must be exact.
- **Precision:** shares are typed as **percents, to 1 decimal place** (a proportion such as 0.701 is read as 70.1%; no answer or trap in this lab is 1% or below). z-scores to **2 decimal places**. Heights to **0.1 cm**. Bikes as whole numbers.
- **Table or calculator:** where z rounded to 2 decimals and a 4-place table value give a different answer from the exact calculation, the window covers both. The window is the larger of 0.06 and (the gap between the two answers + 0.06). Each such item lists its "table" answer. Where the cutoff's z falls between two table entries (0.95 is halfway between 1.64 and 1.65), both are accepted.
- **Empirical-rule items** take the rule's value; the exact normal area is also accepted ("also").
- In a trap, the first entry is the wrong answer, then its misconception code (A8), then the feedback. A typed answer matches a trap within the item's window. Traps are always more than two windows from the answer, from every accepted form, and from each other (A10 checks this).
- Options are listed with the right ones first. The lab shuffles them.
- Written answers are saved for the tutor, never marked, and shown beside the sample afterward.

### Lesson 1: Where Do You Stand?

| ID | Skill | Level | Type | Prompt | Answer | Hints (1 → 3) | Solution | Traps (value → code → feedback) |
|---|---|---|---|---|---|---|---|---|
| `z-pct` | `percentiles` | Beginner | number | CDC's table gives 180.2 cm as the 75th percentile for men (F5). What percent of men are 180.2 cm or shorter? | 75% | 1. A percentile counts the group at or below a value.<br>2. "75th" says how many percent.<br>3. 75 of every 100. | 75% of men are 180.2 cm or shorter. | 25 → `percentile-side` → “That’s the share *taller* than 180.2 cm. A percentile counts those at or below.” |
| `z-pct2` | `percentiles` | Beginner | choice | A man is 165.8 cm, CDC's 10th percentile for men. Which is right? Options: About 10% of US men are 165.8 cm or shorter. · He is taller than 90% of men. · He is 10% shorter than the average man. · 10 men are shorter than him. | About 10% of US men are 165.8 cm or shorter. | 1. What does a percentile count?<br>2. The share at or below.<br>3. 10 of every 100 men. | The 10th percentile has 10% of the group at or below it. | He is taller than 90% of men. → `percentile-side` → “Turn it round: 90% are taller than him.”<br>He is 10% shorter than the average man. → `percentile-as-percent` → “A percentile is a share of people, not a percent of a height.”<br>10 men are shorter than him. → `percentile-as-percent` → “It’s 10 percent of all US men, not 10 people.” |
| `z-pct3` | `percentiles` | Intermediate | number | CDC: the women's 10th percentile is 152.5 cm and the 90th is 170.2 cm (F4). What percent of women are between them? | 80% | 1. 90% are at or below 170.2.<br>2. That includes the 10% below 152.5.<br>3. Subtract. | 90% − 10% = 80% of women are between 152.5 and 170.2 cm. | 90 → `percentile-not-subtracted` → “That’s everyone up to 170.2, including the 10% below 152.5.”<br>100 → `percentile-added` → “Subtract the two percentiles. Don’t add them.” |
| `z-z1` | `z-scores` | Beginner | number | Women: mean 161.3 cm, SD 7.0 cm. Find the z-score of a 172.5 cm woman. | 1.6 (± 0.006) | 1. z = (value − mean) ÷ SD.<br>2. 172.5 − 161.3 = 11.2.<br>3. 11.2 ÷ 7.0. | 11.2 ÷ 7.0 = 1.60: she is 1.6 SDs above the women's mean. | 11.2 → `z-no-divide` → “That’s the distance in cm. Divide by the SD to count SDs.”<br>−1.6 → `z-sign` → “Value minus mean: she’s above the mean, so z is positive.”<br>1.49 → `z-wrong-sd` → “7.5 is the men’s SD. Use the women’s, 7.0.” |
| `z-z2` | `z-scores` | Beginner | number | Men: mean 175.3 cm, SD 7.5 cm. Find the z-score of a 180 cm man, to 2 decimal places. | 0.63 (± 0.006) | 1. 180 − 175.3.<br>2. 4.7 ÷ 7.5.<br>3. Round to 2 decimals. | 4.7 ÷ 7.5 ≈ 0.63. The model puts him near the 73rd percentile; CDC's table has 180.2 cm at the 75th (F5). | 4.7 → `z-no-divide` → “Divide the distance by the SD.”<br>−0.63 → `z-sign` → “He’s above the mean, so z is positive.”<br>2.67 → `z-wrong-group` → “You used the women’s mean and SD. He belongs to the men’s curve.” |
| `z-neg` | `z-scores` | Intermediate | number | A woman is 150.8 cm. Find her z-score. | −1.5 (± 0.006) | 1. 150.8 − 161.3 is negative.<br>2. −10.5 ÷ 7.0.<br>3. Keep the sign. | −10.5 ÷ 7.0 = −1.5: 1.5 SDs below the women's mean. | 1.5 → `z-sign` → “She’s below the mean, so z is negative.”<br>−10.5 → `z-no-divide` → “That’s centimetres. Divide by 7.0.”<br>−1.4 → `z-wrong-sd` → “Use the women’s SD, 7.0.” |
| `z-meaning` | `z-scores` | Intermediate | choice | A man's z-score is −2. What does it tell you? Options: He is 2 SDs (15 cm) below the men's mean: 160.3 cm. · He is 2 cm shorter than the average man. · He is at the 2nd percentile. · He is shorter than 2% of men. | He is 2 SDs (15 cm) below the men's mean: 160.3 cm. | 1. z counts SDs.<br>2. One SD for men is 7.5 cm.<br>3. 175.3 − 2 × 7.5. | 175.3 − 15 = 160.3 cm. | He is 2 cm shorter than the average man. → `z-as-units` → “z counts standard deviations, not centimetres.”<br>He is at the 2nd percentile. → `z-as-percentile` → “z isn’t a percentile. (On a normal curve, z = −2 is near the 2.3rd.)”<br>He is shorter than 2% of men. → `z-as-percentile` → “z counts SDs, and below the mean means most men are taller.” |
| `z-back` | `z-scores` | Advanced | number | A man has z = 1.2. How tall is he? | 184.3 cm (± 0.06) | 1. Value = mean + z × SD.<br>2. 1.2 × 7.5 = 9.<br>3. 175.3 + 9. | 175.3 + 1.2 × 7.5 = 184.3 cm. | 176.5 → `z-as-units` → “You added 1.2 cm. Add 1.2 SDs.”<br>166.3 → `z-sign` → “A positive z is above the mean.” |
| `z-compare` | `compare-positions` | Intermediate | choice | The 172.5 cm woman has z = 1.60. The 185 cm man has z = 1.29. Who is more unusual for their own group? Options: The woman · The man · About the same · You can't compare people from different groups. | The woman | 1. Compare z, not cm.<br>2. Which is more SDs from its mean?<br>3. 1.60 > 1.29. | She is 1.60 SDs above her group's mean; he is 1.29 above his. | The man → `compare-raw` → “He’s taller, but compare each to their own group: that’s what z does.”<br>About the same → `compare-equal` → “1.60 and 1.29 are a third of an SD apart.”<br>You can't compare people from different groups. → `compare-impossible` → “z-scores make exactly this comparison possible.” |
| `z-compare2` | `compare-positions` | Advanced | fields | CDC's 5th percentiles are 149.8 cm for women and 162.8 cm for men (F4, F5). Find each z-score, to 2 decimal places. | Woman: −1.64 (± 0.006); Man: −1.67 (± 0.006) | 1. Each against its own group.<br>2. (149.8 − 161.3) ÷ 7.0 and (162.8 − 175.3) ÷ 7.5.<br>3. Both are negative. | −11.5 ÷ 7.0 ≈ −1.64 and −12.5 ÷ 7.5 ≈ −1.67. The same percentile gives nearly the same z, a sign that the normal model fits both tables. | Woman 1.64 → `z-sign` → “Below the mean: negative.”<br>Woman −11.5 → `z-no-divide` → “Divide by 7.0.”<br>Man 1.67 → `z-sign` → “Below the mean: negative.”<br>Man −12.5 → `z-no-divide` → “Divide by 7.5.” |
| `z-shift` | `linear-transformations` | Beginner | fields | The shop's measuring wall reads heights from a line 100 cm above the floor (so 175 cm reads 75). For the men's curve, what are the new mean and SD? | Mean: 75.3 (± 0.06); SD: 7.5 (± 0.06) | 1. Every height drops by 100.<br>2. The center drops by 100.<br>3. Distances between people don't change. | Mean 175.3 − 100 = 75.3; the SD stays 7.5, because subtracting the same amount from everyone doesn't change how spread out they are. | Mean 275.3 → `shift-wrong-way` → “The wall reads 100 *less* than the height.”<br>SD −92.5 → `shift-spread` → “Spread can’t change when everyone moves by the same amount.”<br>SD 107.5 → `shift-spread` → “The SD doesn’t move with the shift.” |
| `z-scale` | `linear-transformations` | Intermediate | fields | Convert the women's curve to inches (1 in = 2.54 cm), to 2 decimal places. | Mean: 63.50 (± 0.006); SD: 2.76 (± 0.006) | 1. Inches = cm ÷ 2.54.<br>2. Divide the mean, and the SD too.<br>3. 161.3 ÷ 2.54 and 7.0 ÷ 2.54. | 63.50 in and 2.76 in. CDC's inch table gives a mean of 63.5 in (F6). | Mean 409.7 → `convert-wrong-way` → “An inch is longer than a centimetre, so there are fewer of them: divide.”<br>SD 17.78 → `convert-wrong-way` → “Divide by 2.54.”<br>SD 7 → `scale-center-only` → “Dividing every height by 2.54 divides the distances too.” |
| `z-unchanged` | `linear-transformations` | Intermediate | choice | Every woman's height is converted to inches. What happens to the 172.5 cm woman's z-score, and to the shape of the curve? Options: Both stay the same. · Her z-score is divided by 2.54; the shape stays. · Her z-score stays; the curve becomes narrower. · Both change. | Both stay the same. | 1. z is distance ÷ SD.<br>2. Both are divided by 2.54.<br>3. A change of units doesn't change shape. | (67.91 − 63.50) ÷ 2.76 ≈ 1.60, the same z. The curve is the same shape, drawn on a new scale. | Her z-score is divided by 2.54; the shape stays. → `scale-z` → “The distance and the SD are both divided by 2.54, so their ratio doesn’t change.”<br>Her z-score stays; the curve becomes narrower. → `shape-changes` → “The numbers on the axis change, not the shape.”<br>Both change. → `shape-changes` → “Neither changes: a unit change is a relabelling.” |
| `z-write` | `compare-positions` | Advanced | written | Tell Sam which customer is more unusual for their group, the 172.5 cm woman or the 185 cm man, and how you know. | Saved, not marked. Sample in the Solution column. | 1. Name each group's mean and SD.<br>2. Give both z-scores.<br>3. Say what "unusual" means here. | The woman is more unusual for her group. She is 1.60 SDs above the women's mean of 161.3 cm, and he is 1.29 SDs above the men's mean of 175.3 cm. He is taller, but compared with their own groups, she stands out more. | — |
| `kc-z-1` | `percentiles` | Beginner | number | CDC's 90th percentile for women is 170.2 cm. What percent of women are taller? | 10% | 1. 90% are at or below 170.2.<br>2. The rest are taller.<br>3. 100 − 90. | 100% − 90% = 10%. | 90 → `percentile-side` → “That’s the share at or below. The question asks for taller.” |
| `kc-z-2` | `z-scores` | Intermediate | number | Find the z-score of a 168.55 cm man. | −0.9 (± 0.006) | 1. 168.55 − 175.3.<br>2. −6.75 ÷ 7.5.<br>3. Keep the sign. | −6.75 ÷ 7.5 = −0.9. | −6.75 → `z-no-divide` → “Divide by the SD.”<br>0.9 → `z-sign` → “He’s below the mean.” |
| `kc-z-3` | `linear-transformations` | Intermediate | fields | A size chart lists heights in millimetres (× 10). What are the men's mean and SD in millimetres? | Mean: 1753; SD: 75 | 1. Multiply every height by 10.<br>2. The mean multiplies.<br>3. So does the SD. | 175.3 × 10 = 1753 mm; 7.5 × 10 = 75 mm. | Mean 175.3 → `scale-center-only` → “Multiply the mean by 10 as well.”<br>SD 7.5 → `scale-center-only` → “Multiplying every height by 10 multiplies the spread by 10.” |

### Lesson 2: From Bars to a Curve

| ID | Skill | Level | Type | Prompt | Answer | Hints (1 → 3) | Solution | Traps (value → code → feedback) |
|---|---|---|---|---|---|---|---|---|
| `c-area` | `area-as-proportion` | Beginner | number | On the curve bench, the two middle bars run from CDC's 25th percentile for women (156.4 cm) to the 75th (166.0 cm). What percent of women do they hold together? | 50% | 1. 75% are at or below 166.0.<br>2. 25% are at or below 156.4.<br>3. Subtract. | 75% − 25% = 50%: the middle half of women. | 75 → `percentile-not-subtracted` → “That includes the 25% below 156.4.” |
| `c-height` | `area-as-proportion` | Intermediate | number | That 50% sits over 9.6 cm (156.4 to 166.0). How tall must the bar be, in percent per cm, so that its area is 50%? Give 2 decimal places. | 5.21 (± 0.006) | 1. Area = width × height.<br>2. 50 = 9.6 × height.<br>3. 50 ÷ 9.6. | 50 ÷ 9.6 ≈ 5.21% per cm. The share is the area; the height is share per centimetre. | 50 → `height-as-proportion` → “The share is the bar’s area, not its height.”<br>480 → `area-times-width` → “Divide the area by the width to get the height.” |
| `c-total` | `area-as-proportion` | Beginner | choice | What is the total area under any density curve? Options: 1, that is 100% · It depends on how many people there are. · The height of the peak · 100 square centimetres | 1, that is 100% | 1. Area is a share of the group.<br>2. What share is everyone?<br>3. All of them. | The whole group is 100%, so the total area is always 1. | It depends on how many people there are. → `area-as-count` → “A density curve shows shares, not counts.”<br>The height of the peak → `height-as-proportion` → “Height isn’t area.”<br>100 square centimetres → `area-as-count` → “The area is a share, 1, whatever the units of the axis.” |
| `c-point` | `area-as-proportion` | Advanced | choice | Under the men's curve, what share of men are *exactly* 180 cm? Options: None: a single height has no width; a measured 180.0 cm is really 179.95 to 180.05 cm. · The height of the curve at 180 · About 73%, the share below 180 · 1 divided by the number of men | None: a single height has no width; a measured 180.0 cm is really 179.95 to 180.05 cm. | 1. A share is an area.<br>2. What is the width of one exact value?<br>3. Heights are measured to 0.1 cm (F2). | A point has no area. A measurement to 0.1 cm stands for a band 0.1 cm wide, which has a small area. | The height of the curve at 180 → `height-as-proportion` → “The curve’s height is share per centimetre, not a share.”<br>About 73%, the share below 180 → `point-area` → “That’s the area to the left of 180, not at it.”<br>1 divided by the number of men → `point-area` → “The curve doesn’t count people one by one.” |
| `c-center` | `curve-center` | Beginner | choice | CDC: women's mean 161.3 cm and median 161.3 cm; men's mean 175.3 cm and median 175.4 cm (F4, F5). What does that suggest about each curve? Options: Roughly symmetric · Skewed right · Skewed left · Two peaks | Roughly symmetric | 1. Where is the mean when a curve is skewed?<br>2. Pulled toward the tail.<br>3. Here they're almost equal. | Mean and median within 0.1 cm: neither side has a long tail pulling the mean. | Skewed right → `skew-pull` → “Then the mean would be well above the median.”<br>Skewed left → `skew-pull` → “Then the mean would be well below the median.”<br>Two peaks → `skew-pull` → “Mean and median don’t show peaks.” |
| `c-skew` | `curve-center` | Intermediate | choice | A density curve of rental lengths (fictional, in hours) has a tall peak near 2 hours and a long tail to the right. Where are its mean and median? Options: The mean is to the right of the median. · Both are at the peak. · The median is to the right of the mean. · They're equal. | The mean is to the right of the median. | 1. Which one is a balance point?<br>2. The long tail pulls it.<br>3. Toward the right. | The median splits the area in half; the long right tail pulls the balance point, the mean, past it. | Both are at the peak. → `mean-at-peak` → “The peak is the most common value. The mean and median move with the tail.”<br>The median is to the right of the mean. → `skew-pull` → “The tail pulls the mean, not the median.”<br>They're equal. → `skew-pull` → “Only on a symmetric curve.” |
| `c-median` | `curve-center` | Intermediate | choice | Where is the median of any density curve? Options: Where it splits the area into two equal halves · At its highest point · Halfway between the lowest and highest values on the axis · Where it would balance | Where it splits the area into two equal halves | 1. Half the group is below the median.<br>2. Share is area.<br>3. Half the area. | 50% of the area lies on each side. | At its highest point → `median-at-peak` → “The peak is the mode. On a skewed curve it isn’t the median.”<br>Halfway between the lowest and highest values on the axis → `median-at-peak` → “That ignores where the area is.”<br>Where it would balance → `mean-at-peak` → “That’s the mean.” |
| `c-params` | `normal-parameters` | Beginner | fields | A sketch of the men's curve marks where it changes from bending down to bending up: at 167.8 cm and 182.8 cm. What are its mean and SD? | Mean: 175.3 (± 0.06); SD: 7.5 (± 0.06) | 1. The curve is symmetric about its mean.<br>2. Those points are 1 SD each side.<br>3. Halfway, and half the gap. | Mean (167.8 + 182.8) ÷ 2 = 175.3. SD = 182.8 − 175.3 = 7.5. | Mean 167.8 → `sd-as-width` → “That’s 1 SD below. The mean is halfway.”<br>SD 15 → `sd-as-width` → “15 cm is from −1 SD to +1 SD. One SD is half of it.” |
| `c-wider` | `normal-parameters` | Intermediate | choice | Women's SD is 7.0 cm and men's 7.5 cm. Which curve is lower and wider? Options: The men's · The women's · Neither: the peaks are equally high because both areas are 1. · You can't tell without the means. | The men's | 1. Both have area 1.<br>2. More spread means wider.<br>3. Wider with the same area means lower. | A larger SD spreads the same area wider, so the men's peak is a little lower. | The women's → `tall-means-spread` → “A taller, narrower curve is *less* spread out.”<br>Neither: the peaks are equally high because both areas are 1. → `tall-means-spread` → “The same area, spread wider, has to be lower.”<br>You can't tell without the means. → `tall-means-spread` → “The mean moves the curve; the SD sets its width.” |
| `c-band` | `empirical-rule` | Beginner | fields | About 68% of women are within 1 SD of the mean. Between which two heights? | Lower: 154.3 (± 0.06); Upper: 168.3 (± 0.06) | 1. Mean ± 1 SD.<br>2. 161.3 − 7.0 and 161.3 + 7.0.<br>3. One each side. | 154.3 to 168.3 cm. | Lower 147.3 → `rule-wrong-band` → “That’s 2 SDs below: the 95% band.”<br>Upper 175.3 → `rule-wrong-band` → “That’s 2 SDs above.” |
| `c-tail` | `empirical-rule` | Intermediate | number | Use the 68–95–99.7 rule. What percent of men are taller than 190.3 cm? | 2.5% (± 0.06); also 2.3 | 1. 190.3 = 175.3 + 2 × 7.5.<br>2. 95% are within 2 SD, 5% outside.<br>3. Half of that is above. | 5% ÷ 2 = 2.5%. (The exact normal area is 2.3%.) | 5 → `rule-no-halve` → “5% are outside on *both* sides together. Only half are above.”<br>97.5 → `rule-side` → “That’s the share *shorter* than 190.3.” |
| `c-between` | `empirical-rule` | Intermediate | number | Use the rule. What percent of women are between 147.3 cm and 168.3 cm? | 81.5% (± 0.06); also 81.9 | 1. 147.3 is −2 SD; 168.3 is +1 SD.<br>2. From −2 to the mean: 47.5%. From the mean to +1: 34%.<br>3. Add the two halves. | 47.5% + 34% = 81.5%. (Exactly 81.9%.) | 68 → `rule-wrong-band` → “That’s −1 to +1 SD.”<br>95 → `rule-wrong-band` → “That’s −2 to +2 SD.”<br>163 → `rule-added` → “Add half of each band, not the whole bands.” |
| `c-rule16` | `empirical-rule` | Advanced | number | Use the rule. What percent of men are shorter than 167.8 cm? | 16% (± 0.06); also 15.9 | 1. 167.8 is −1 SD.<br>2. 68% are within 1 SD, 32% outside.<br>3. Half of that is below. | 32% ÷ 2 = 16%. | 32 → `rule-no-halve` → “32% are outside on both sides.”<br>84 → `rule-side` → “That’s taller than 167.8.”<br>34 → `rule-wrong-band` → “34% is from −1 SD up to the mean.” |
| `c-write` | `area-as-proportion` | Advanced | written | Explain to Sam how the shaded area under a curve answers "how many customers are in this range", and why the height of the curve doesn't. | Saved, not marked. Sample in the Solution column. | 1. What is the total area?<br>2. What does a bar's area stand for?<br>3. What would a height be measured in? | The total area under the curve is 1, the whole group, so the area between two heights is the share of customers in that range. The height of the curve is share per centimetre: it only becomes a share when it's multiplied by a width. | — |
| `kc-c-1` | `empirical-rule` | Beginner | number | Use the rule. What percent of men are between 160.3 cm and 190.3 cm? | 95% (± 0.06); also 95.4 | 1. How many SDs from 175.3?<br>2. 15 cm is 2 SDs.<br>3. ±2 SD. | Within 2 SD: about 95%. | 68 → `rule-wrong-band` → “That’s within 1 SD. Here it’s 2.”<br>47.5 → `rule-wrong-band` → “That’s one side of the 95% band.” |
| `kc-c-2` | `curve-center` | Intermediate | choice | A density curve has a long tail to the left. Which is larger? Options: The median · The mean · They're equal. · It depends on the peak. | The median | 1. Which way does the tail pull?<br>2. To the left.<br>3. The mean is pulled lower. | The left tail pulls the mean below the median. | The mean → `skew-pull` → “The tail pulls the mean toward it, to the left.”<br>They're equal. → `skew-pull` → “Only if it’s symmetric.”<br>It depends on the peak. → `mean-at-peak` → “The tail decides it.” |
| `kc-c-3` | `area-as-proportion` | Intermediate | number | The area under a density curve to the left of 170 cm is 0.42. What percent of the group is taller than 170 cm? | 58% | 1. Total area is 1.<br>2. 1 − 0.42.<br>3. As a percent. | 1 − 0.42 = 0.58 = 58%. | 42 → `area-side` → “That’s the share shorter than 170.” |

### Lesson 3: Cutoffs to Counts

In every item of this lesson the curve tool is open. Answers and windows are computed in A10.

| ID | Skill | Level | Type | Prompt | Answer | Hints (1 → 3) | Solution | Traps (value → code → feedback) |
|---|---|---|---|---|---|---|---|---|
| `n-below` | `proportion-from-value` | Beginner | number | What percent of women are under 165 cm (size S)? | 70.1% (± 0.11); table 70.2 | 1. z = (165 − 161.3) ÷ 7.0.<br>2. z ≈ 0.53.<br>3. The area to the left. | z ≈ 0.53, and the area to its left is 0.7015: about 70.1% of women. | 29.9 → `wrong-tail` → “That’s the share 165 cm and over. S is under 165.” |
| `n-above` | `proportion-from-value` | Beginner | number | What percent of men are 185 cm or taller (size XL)? | 9.8% (± 0.12); table 9.85 | 1. z = (185 − 175.3) ÷ 7.5.<br>2. z ≈ 1.29; area left ≈ 0.902.<br>3. Above is 1 − that. | 1 − 0.9021 = 0.0979: about 9.8% of men. | 90.2 → `wrong-tail` → “That’s the share *under* 185. Take 1 minus it.” |
| `n-between` | `proportion-between` | Intermediate | number | What percent of men are in size M, 165 to 175 cm? | 39.9% (± 0.11); table 39.87 | 1. Area left of 175, minus area left of 165.<br>2. z = −0.04 and z ≈ −1.37.<br>3. 0.4840 − 0.0848. | 0.4840 − 0.0848 = 0.3992: about 39.9% of men. | 48.4 → `between-not-subtracted` → “That’s everyone under 175. Take away those under 165.”<br>8.5 → `between-not-subtracted` → “That’s the share under 165: it’s the part to subtract.”<br>56.9 → `between-added` → “Subtract the two areas, don’t add them.” |
| `n-between2` | `proportion-between` | Intermediate | number | What percent of men are in size L, 175 to 185 cm? | 41.8% (± 0.11); table 41.75 | 1. Area left of 185 minus area left of 175.<br>2. 0.9021 − 0.4840.<br>3. As a percent. | 0.9021 − 0.4840 = 0.4180: about 41.8%. | 90.2 → `between-not-subtracted` → “That’s everyone under 185.”<br>138.6 → `between-added` → “No share can pass 100%. Subtract.” |
| `n-women-m` | `proportion-between` | Intermediate | number | What percent of women are in size M, 165 to 175 cm? | 27.3% (± 0.09); table 27.31 | 1. z ≈ 0.53 and z ≈ 1.96.<br>2. Areas 0.7015 and 0.9748.<br>3. Subtract. | 0.9748 − 0.7015 = 0.2734: about 27.3%. | 97.5 → `between-not-subtracted` → “That’s every woman under 175.”<br>29.9 → `wrong-tail` → “That’s every woman 165 and over, including those 175 and over.” |
| `n-tall10` | `value-from-proportion` | Intermediate | number | Above what height are the tallest 10% of men? | 184.9 cm (± 0.07) | 1. The tallest 10% means 90% are below.<br>2. The z with 0.90 to its left is 1.28.<br>3. 175.3 + 1.28 × 7.5. | 175.3 + 1.2816 × 7.5 ≈ 184.9 cm, almost exactly the XL cutoff. CDC's 90th percentile is 184.7 (F5). | 165.7 → `inverse-wrong-tail` → “That’s the shortest 10%. Use 0.90 to the left.”<br>1.28 → `z-not-converted` → “That’s z. Turn it into a height.”<br>176.58 → `z-as-units` → “Multiply z by the SD before adding.” |
| `n-short5` | `value-from-proportion` | Intermediate | number | Below what height are the shortest 5% of women? | 149.8 cm (± 0.1); table 149.75 or 149.82 | 1. 0.05 to the left.<br>2. z ≈ −1.645.<br>3. 161.3 − 1.645 × 7.0. | 161.3 − 11.5 ≈ 149.8 cm, which is CDC's own 5th percentile (F4). | 172.8 → `inverse-wrong-tail` → “That’s the tallest 5%.”<br>−1.64 → `z-not-converted` → “That’s z. Convert it to centimetres.” |
| `n-middle` | `value-from-proportion` | Advanced | fields | Between which two heights are the middle 90% of men? | Lower: 163.0 (± 0.1); Upper: 187.6 (± 0.1) | 1. The middle 90% leaves 10% outside.<br>2. 5% in each tail: 0.05 and 0.95.<br>3. z = ±1.645. | 175.3 ± 1.645 × 7.5: 163.0 to 187.6 cm. | Lower 165.7 → `inverse-two-tail` → “You put 10% in each tail. Split the 10% in two.”<br>Upper 184.9 → `inverse-two-tail` → “Use 0.95, not 0.90.” |
| `n-mix` | `normal-in-context` | Intermediate | number | 70.1% of women and 8.5% of men are in S. Customers are 40% women and 60% men. What percent of all customers are in S? | 33.1% (± 0.07) | 1. Weight each group by its share of customers.<br>2. 0.4 × 70.1 + 0.6 × 8.5.<br>3. 28.04 + 5.1. | 0.4 × 70.1 + 0.6 × 8.5 = 33.1%. | 39.3 → `mix-unweighted` → “That treats both groups as half the customers. Use 40% and 60%.”<br>78.6 → `mix-added` → “Weight the shares; don’t add them.”<br>45.5 → `mix-wrong-weights` → “Women are 40%, men 60%: you swapped them.” |
| `n-bikes` | `normal-in-context` | Intermediate | number | 33.15% of customers are in S. How many of the 40 bikes is that, to 1 decimal place, before rounding? | 13.3 (± 0.06) | 1. Share × 40.<br>2. 0.3315 × 40.<br>3. 13.26. | 0.3315 × 40 ≈ 13.3 bikes. | 33.1 → `count-not-scaled` → “That’s the percent. Take that share of 40 bikes.”<br>28.1 → `mix-one-group` → “That’s 40 × the women’s share only. Use all customers.” |
| `n-round` | `normal-in-context` | Advanced | fields | The exact counts are S 13.26, M 13.96, L 10.43, XL 2.36 bikes. Use the largest-remainder rule (whole parts first, then the bikes left over to the largest decimal parts) so the four add to 40. | S: 13; M: 14; L: 11; XL: 2 | 1. Whole parts: 13 + 13 + 10 + 2 = 38.<br>2. Two bikes are left.<br>3. Line up the four decimal parts, largest first. | Whole parts 13, 13, 10, 2 make 38. Decimals: M 0.96, L 0.43, XL 0.36, S 0.26. The two left go to M and L: **13, 14, 11, 2**. | L 10 → `round-each` → “Rounding each size alone gives 39 bikes. Give the two spare bikes to the largest decimal parts.” |
| `n-sentence` | `normal-in-context` | Intermediate | choice | Which sentence reports the XL result best? Options: If men's heights follow this normal model, about 9.8% of men who rent are 185 cm or taller. · About 9.8% of men are tall. · Exactly 9.8% of our men customers will need an XL. · z = 1.29, so 1.29% of men need an XL. | If men's heights follow this normal model, about 9.8% of men who rent are 185 cm or taller. | 1. Who? Which cutoff? What share?<br>2. Is it certain?<br>3. Say it's a model. | It names the group, the cutoff and the share, and says it comes from a model. | About 9.8% of men are tall. → `context-vague` → “Tall by what cutoff? Give the 185 cm.”<br>Exactly 9.8% of our men customers will need an XL. → `model-as-fact` → “A model gives an estimate, not a certainty, and fit depends on more than height.”<br>z = 1.29, so 1.29% of men need an XL. → `z-as-percentile` → “z isn’t a percent. The area beyond it is.” |
| `n-write` | `normal-in-context` | Advanced | written | Write the L line of the order sheet: the share of customers, the bikes, and what the model assumes. | Saved, not marked. Sample in the Solution column. | 1. Use both groups' shares and the 40/60 mix.<br>2. Give the bikes after rounding.<br>3. Name one assumption. | About 26.1% of customers should be in L (2.5% of women and 41.8% of men, weighted 40/60), which is 10.43 bikes, rounded to 11 so the order adds to 40. This assumes each group's heights follow its normal curve and that our customers are 60% men. | — |
| `kc-n-1` | `proportion-from-value` | Beginner | number | What percent of women are taller than 170 cm? | 10.7% (± 0.11); table 10.75 | 1. z = (170 − 161.3) ÷ 7.0 ≈ 1.24.<br>2. Area left ≈ 0.893.<br>3. Taller: 1 − that. | 1 − 0.8929 ≈ 10.7%. | 89.3 → `wrong-tail` → “That’s the share shorter than 170.” |
| `kc-n-2` | `proportion-between` | Intermediate | number | What percent of women are between 155 cm and 165 cm? | 51.7% (± 0.1); table 51.78 | 1. z = −0.9 and z ≈ 0.53.<br>2. Areas 0.1841 and 0.7015.<br>3. Subtract. | 0.7015 − 0.1841 ≈ 51.7%. | 70.1 → `between-not-subtracted` → “That’s every woman under 165.” |
| `kc-n-3` | `value-from-proportion` | Intermediate | number | Below what height are the shortest 25% of men? | 170.2 cm (± 0.09); table 170.3 | 1. 0.25 to the left.<br>2. z ≈ −0.67.<br>3. 175.3 − 0.674 × 7.5. | ≈ 170.2 cm. CDC's 25th percentile is 170.1 (F5). | 180.4 → `inverse-wrong-tail` → “That’s the tallest 25%.”<br>−0.67 → `z-not-converted` → “That’s z.” |

### Lesson 4: One Curve for Everyone?

Last season's numbers come from the bench (A5). Answers in A10.

| ID | Skill | Level | Type | Prompt | Answer | Hints (1 → 3) | Solution | Traps (value → code → feedback) |
|---|---|---|---|---|---|---|---|---|
| `k-peaks` | `when-not-normal` | Beginner | choice | Look at last season's histogram of all 1,000 customers in 5 cm bins. How many peaks does it have? Options: One · Two: one for women and one for men · Three · None | One | 1. Find the tallest bar.<br>2. Do the bars fall away on both sides?<br>3. Count the high points. | One peak, at 170 to 175 cm. The two groups' means are too close for two peaks (F11, F12). | Two: one for women and one for men → `two-peaks-needed` → “Two groups don’t always make two peaks. Their means are only 14 cm apart, less than their two SDs added.”<br>Three → `two-peaks-needed` → “Count the bars that are higher than both neighbours.”<br>None → `two-peaks-needed` → “The bars rise to 170–175 cm and then fall.” |
| `k-bounds` | `check-empirical-rule` | Beginner | fields | The bench gives all 1,000 customers' mean as 169.75 cm and SD as 9.92 cm. What are the bounds of mean ± 1 SD? | Lower: 159.83 (± 0.006); Upper: 179.67 (± 0.006) | 1. Mean − SD and mean + SD.<br>2. 169.75 − 9.92.<br>3. 169.75 + 9.92. | 159.83 to 179.67 cm. | Lower 168.75 → `sd-as-units` → “That’s ± 1 cm. Use ± 1 SD, 9.92 cm.”<br>Upper 170.75 → `sd-as-units` → “Add the SD, 9.92.” |
| `k-within1` | `check-empirical-rule` | Intermediate | number | The bench counts 659 of the 1,000 customers between 159.83 and 179.67 cm. What percent is that? | 65.9% (± 0.06) | 1. Count ÷ total.<br>2. 659 ÷ 1,000.<br>3. As a percent. | 65.9%: fewer than the 68% a normal curve has. | 68 → `rule-on-any-data` → “68% is what a normal curve would have. Use the count.”<br>659 → `count-not-percent` → “That’s the count. Divide by 1,000.” |
| `k-within2` | `check-empirical-rule` | Intermediate | number | 968 of the 1,000 are within 2 SD (149.91 to 189.59 cm). What percent? | 96.8% (± 0.06) | 1. 968 ÷ 1,000.<br>2. Compare with 95.<br>3. Is it more or fewer? | 96.8%: more than 95%, so fewer customers than a normal curve has far out in the tails. | 95 → `rule-on-any-data` → “That’s the rule. Use the count.”<br>968 → `count-not-percent` → “Divide by 1,000.” |
| `k-groups` | `check-empirical-rule` | Intermediate | choice | Within 1 SD: all customers 65.9%, women alone 68.5%, men alone 68.2%. What does it suggest? Options: Each group fits a normal curve; mixed together they have too few customers near the middle for one. · 65.9% is close enough to 68%, so one curve is fine. · The data must contain mistakes. · 1,000 customers are too few to tell. | Each group fits a normal curve; mixed together they have too few customers near the middle for one. | 1. Which rows are near 68%?<br>2. Which one isn't?<br>3. What's different about it? | The groups pass and the mix falls short, with 2 to 3 percentage points fewer near the middle. With 1,000 customers that gap is real. | 65.9% is close enough to 68%, so one curve is fine. → `close-enough` → “Compare with the groups: both are near 68%, and the mix is clearly lower.”<br>The data must contain mistakes. → `normal-always` → “Nothing is wrong with the data. The model doesn’t fit the mix.”<br>1,000 customers are too few to tell. → `close-enough` → “Each group of 400 and 600 lands near 68%. The mix of 1,000 doesn’t.” |
| `k-npp-read` | `normal-probability-plot` | Beginner | choice | On a normal probability plot, what pattern do data from a normal curve make? Options: A roughly straight line · A curve that bends up at the right · An S shape · A flat line | A roughly straight line | 1. Each value is plotted against the z it would have if the data were normal.<br>2. If they are normal, value = mean + z × SD.<br>3. That's a line. | Normal data line up, with small wiggles. | A curve that bends up at the right → `npp-misread` → “That’s a long right tail.”<br>An S shape → `npp-misread` → “That’s tails shorter or longer than normal.”<br>A flat line → `npp-misread` → “A flat line would mean every value is the same.” |
| `k-npp-skew` | `normal-probability-plot` | Intermediate | choice | The plot of last season's rental lengths (fictional) is nearly straight on the left and bends sharply up at the right end. What shape is the data? Options: Skewed right · Skewed left · Roughly normal · Shorter tails than normal | Skewed right | 1. The right end is the largest values.<br>2. They're higher than a normal curve would put them.<br>3. A long right tail. | The largest values are much bigger than a normal curve predicts: a long right tail. | Skewed left → `npp-skew-side` → “The bend is at the large-value end, so the long tail is on the right.”<br>Roughly normal → `npp-straight-perfect` → “A sharp bend at one end is not straight.”<br>Shorter tails than normal → `npp-misread` → “Short tails bend both ends toward the middle.” |
| `k-npp-pooled` | `normal-probability-plot` | Intermediate | choice | All 1,000 customers' plot looks almost straight. With "distance from the line" on, the shortest customers sit above the line, the tallest below it. What does that say? Options: Both tails are shorter than a normal curve's: fewer very short and very tall customers than one curve predicts. · The data are normal: the bend is tiny. · The data are skewed right. · The data have two peaks. | Both tails are shorter than a normal curve's: fewer very short and very tall customers than one curve predicts. | 1. Above the line at the low end means taller than predicted.<br>2. Below at the high end means shorter than predicted.<br>3. Both ends are pulled in. | The ends bend toward the middle (an S): tails shorter than normal. It's small but steady: about 1.2 cm at each end. | The data are normal: the bend is tiny. → `npp-straight-perfect` → “Small, but the same at both ends, and the 68% check agrees.”<br>The data are skewed right. → `npp-skew-side` → “Skew bends one end. Both ends bend here, toward the middle.”<br>The data have two peaks. → `two-peaks-needed` → “The histogram has one peak.” |
| `k-npp-split` | `normal-probability-plot` | Advanced | choice | Split the plot by group. Women's and men's plots are each straight, without the S. What should Sam conclude? Options: Each group fits its own normal curve; the mix of two doesn't fit one. · Neither group is normal. · Splitting the data hides the problem. · The men's curve alone is enough for the order. | Each group fits its own normal curve; the mix of two doesn't fit one. | 1. What changed when you split?<br>2. The S went away.<br>3. So where did it come from? | The S comes from mixing two normal groups with different means. | Neither group is normal. → `npp-misread` → “Their plots are straight.”<br>Splitting the data hides the problem. → `normal-always` → “Splitting shows where the problem came from: the mix.”<br>The men's curve alone is enough for the order. → `mix-one-group` → “40% of customers are women.” |
| `k-one-l` | `when-not-normal` | Intermediate | number | Sam's one curve for everyone is N(169.7, 10.0). What percent of customers does it put in L (175 to 185 cm)? | 23.5% (± 0.07) | 1. z = 0.53 and 1.53.<br>2. Areas 0.7019 and 0.9370.<br>3. Subtract. | 0.9370 − 0.7019 ≈ 23.5%. Two curves gave 26.1%. | 26.1 → `model-swap` → “That’s the two-curve share. Use N(169.7, 10.0).”<br>93.7 → `between-not-subtracted` → “That’s everyone under 185.” |
| `k-match` | `when-not-normal` | Intermediate | choice | Last season: 335 S, 346 M, 253 L, 66 XL of 1,000. Two curves expect 331, 349, 261, 59; one curve 319, 383, 235, 63. Which model matches last season better? Options: Two curves · One curve · They match equally well. · Neither can be compared with real counts. | Two curves | 1. Find each model's gap in each size.<br>2. Look at M and L.<br>3. Add the gaps. | Two curves are off by 4 + 3 + 8 + 7 = 22 customers; one curve by 16 + 37 + 18 + 3 = 74, mostly in M and L. | One curve → `model-swap` → “Check M: 383 expected, 346 came.”<br>They match equally well. → `close-enough` → “Add the gaps: 22 against 74.”<br>Neither can be compared with real counts. → `rule-unusable` → “Expected counts are exactly what you compare with real ones.” |
| `k-bikes` | `when-not-normal` | Advanced | fields | One curve's exact counts are S 12.77, M 15.31, L 9.40, XL 2.52. With the largest-remainder rule, how many M and L bikes would Sam order? | M: 15; L: 9 | 1. Whole parts: 12 + 15 + 9 + 2 = 38.<br>2. Two spare bikes.<br>3. Largest decimals: S 0.77, XL 0.52. | 13, 15, 9, 3: one more M, two fewer L and one more XL than the two-curve order (13, 14, 11, 2). | M 14 → `model-swap` → “That’s the two-curve order.”<br>L 11 → `model-swap` → “That’s the two-curve order.” |
| `k-which` | `when-not-normal` | Intermediate | choice | Which model should the Fleet Order Sheet use? Options: Two curves, one per group, weighted 40/60: each group passes the checks and the mix doesn't. · One curve, because the histogram has one peak. · One curve, because it's simpler. · Neither: heights can't be modelled. | Two curves, one per group, weighted 40/60: each group passes the checks and the mix doesn't. | 1. Which data passed both checks?<br>2. Which didn't?<br>3. Which model matched last season? | Two curves: each group fits, and they matched last season better. | One curve, because the histogram has one peak. → `one-peak-normal` → “One peak isn’t enough. The mix failed both checks.”<br>One curve, because it's simpler. → `normal-always` → “Simpler, but it orders two fewer L bikes.”<br>Neither: heights can't be modelled. → `normal-always` → “Each group is modelled well.” |
| `k-when` | `when-not-normal` | Advanced | multi | Tick every case where **one** normal curve would be a poor model. Options: Rental lengths with a long right tail · All customers' heights, women and men together · Flat tyres fixed per day: mostly 0 or 1, sometimes more · The women customers' heights alone · The men's heights converted to inches | Rental lengths with a long right tail · All customers' heights, women and men together · Flat tyres fixed per day: mostly 0 or 1, sometimes more | 1. Is it one group?<br>2. Is it symmetric?<br>3. Can it take many values? | Skewed data, a mix of groups, and a count with few values can't be one normal curve. One group's heights can, in any units. | The women customers' heights alone → `normal-always` → “That’s one group, and it passed both checks.”<br>The men's heights converted to inches → `shape-changes` → “Changing units doesn’t change the shape.” |
| `k-write` | `when-not-normal` | Advanced | written | Write the "Which model and why" box for the order sheet. Use one number from each check. | Saved, not marked. Sample in the Solution column. | 1. Name the two models.<br>2. Give the 68% check and the plot.<br>3. Say what it changes in the order. | I used two normal curves, one for women and one for men, weighted 40/60. Last season's 1,000 customers have one peak, but only 65.9% are within 1 SD (a normal curve has 68%) and their plot bends into an S. Each group alone passes (68.5% and 68.2%). One curve would order 1 more M, 2 fewer L and 1 more XL. | — |
| `kc-k-1` | `check-empirical-rule` | Intermediate | choice | 300 skills-clinic riders' heights (fictional): 61% within 1 SD, 98% within 2 SD, 100% within 3 SD. Does one normal curve fit? Options: No: too few near the middle and too few far out. · Yes: every value is within 3 SD. · No: too many near the middle. · You can't tell without a histogram. | No: too few near the middle and too few far out. | 1. Compare 61 with 68.<br>2. Compare 98 with 95.<br>3. Both point the same way. | Like the mixed customers, but stronger: short tails and a flat middle. | Yes: every value is within 3 SD. → `rule-on-any-data` → “Check all three bands, not only the last.”<br>No: too many near the middle. → `close-enough` → “61% is *fewer* than 68%.”<br>You can't tell without a histogram. → `rule-unusable` → “The three percents are evidence on their own.” |
| `kc-k-2` | `normal-probability-plot` | Intermediate | choice | A plot is straight except at the left end, where the smallest values bend down, far below the line. What shape is the data? Options: Skewed left · Skewed right · Normal · Two peaks | Skewed left | 1. The left end is the smallest values.<br>2. They're smaller than normal predicts.<br>3. A long left tail. | A few very small values stretch the left tail. | Skewed right → `npp-skew-side` → “The bend is at the small values.”<br>Normal → `npp-straight-perfect` → “One end bends away.”<br>Two peaks → `npp-misread` → “A bend at one end means a long tail.” |
| `kc-k-3` | `when-not-normal` | Beginner | choice | A histogram has one peak. Is that enough to use a normal model? Options: No: check the 68–95–99.7 rule and a normal probability plot first. · Yes: one peak means normal. · Yes, if the sample is large. · No: normal data always have two peaks. | No: check the 68–95–99.7 rule and a normal probability plot first. | 1. Last season had one peak.<br>2. Did it pass?<br>3. What did you check? | Last season's customers had one peak and still failed both checks. | Yes: one peak means normal. → `one-peak-normal` → “Last season had one peak and wasn’t normal.”<br>Yes, if the sample is large. → `one-peak-normal` → “A large sample shows the shape more clearly; it doesn’t make it normal.”<br>No: normal data always have two peaks. → `two-peaks-needed` → “A normal curve has exactly one peak.” |

### Independent practice (eight sheets of each kind)

Right answers are in bold. Every practice item has three hints and a solution that follow the lesson item it copies, and the same codes. Windows follow the lesson rules and are listed in A10.2.

**The prompts:**
- **`p-z-score`:** "A {group} customer is {x} cm. Find the z-score." (number)
- **`p-z-units`:** "Convert the {group}'s curve: {transformation}. Find the new mean and SD." (fields)
- **`p-c-rule`:** "Use the 68–95–99.7 rule. What percent of {group} are between {lo} and {hi} cm?" (number; the exact area is also accepted)
- **`p-c-params`:** "A normal curve changes its bend at {a} cm and {b} cm. Find its mean and SD." (fields)
- **`p-n-area`:** "What percent of {group} are {range}?" (number; curve tool open)
- **`p-n-cutoff`:** "Find the height that marks the {side} {p}% of {group}." (number; curve tool open)
- **`p-k-rule`:** "Of {n} riders (fictional), {a}, {b} and {c} are within 1, 2 and 3 SD. Find each percent, then choose: close to normal / too few near the middle / too many near the middle." (fields; the choice is saved with the sheet, coded `close-enough` or `rule-on-any-data` when wrong)
- **`p-k-npp`:** "Here's a normal probability plot of {n} values. What shape is the data?" Options: straight (close to normal) · skewed right · skewed left · shorter tails than normal (an S) · longer tails than normal. (choice)

| Kind | Skill | Sheet 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|---|
| `p-z-score` | `z-scores` | woman 170.4 → **1.3** | man 169.3 → **−0.8** | woman 152.9 → **−1.2** | man 187.3 → **1.6** | woman 166.2 → **0.7** | man 164.8 → **−1.4** | woman 176.0 → **2.1** | man 178.3 → **0.4** |
| `p-z-units` | `linear-transformations` | women, ÷ 2.54 → **63.50, 2.76** | men, − 100 → **75.3, 7.5** | men, × 10 → **1753, 75** | women, − 150 → **11.3, 7.0** | men, ÷ 2.54 → **69.02, 2.95** | women, × 10 → **1613, 70** | women, − 100 → **61.3, 7.0** | men, − 150 → **25.3, 7.5** |
| `p-c-rule` | `empirical-rule` | women 154.3–168.3 → **68** | men 160.3–190.3 → **95** | women 161.3–175.3 → **47.5** | men 167.8–190.3 → **81.5** | women above 168.3 → **16** | men below 160.3 → **2.5** | women 140.3–168.3 → **83.85** | men 190.3–197.8 → **2.35** |
| `p-c-params` | `normal-parameters` | 150, 162 → **156, 6** | 163, 177 → **170, 7** | 140, 156 → **148, 8** | 158, 168 → **163, 5** | 171, 189 → **180, 9** | 146, 160 → **153, 7** | 165, 175 → **170, 5** | 152, 170 → **161, 9** |
| `p-n-area` | `proportion-from-value`, `proportion-between` | women under 160 → **42.6** | women 160–170 → **46.7** | men 170–180 → **49.5** | men 180 and over → **26.5** | women 170 and over → **10.7** | men under 170 → **24.0** | men 180–190 → **24.0** | women 150–160 → **37.3** |
| `p-n-cutoff` | `value-from-proportion` | women, tallest 10% → **170.3** | men, shortest 10% → **165.7** | women, tallest 5% → **172.8** | men, shortest 5% → **163.0** | women, shortest 25% → **156.6** | men, tallest 25% → **180.4** | women, tallest 20% → **167.2** | men, shortest 20% → **169.0** |
| `p-k-rule` | `check-empirical-rule` | 200: 136, 190, 200 → **68, 95, 100; close** | 200: 150, 186, 197 → **75, 93, 98.5; too many near the middle** | 200: 118, 193, 200 → **59, 96.5, 100; too few** | 400: 271, 381, 399 → **67.75, 95.25, 99.75; close** | 400: 236, 392, 400 → **59, 98, 100; too few** | 500: 372, 468, 491 → **74.4, 93.6, 98.2; too many** | 250: 171, 238, 250 → **68.4, 95.2, 100; close** | 250: 141, 245, 250 → **56.4, 98, 100; too few** |
| `p-k-npp` | `normal-probability-plot` | **skewed right** (seed 200) | **straight** (seed 210) | **shorter tails** (seed 220) | **skewed left** (seed 230) | **straight** (seed 240) | **longer tails** (seed 250) | **skewed right** (seed 260) | **shorter tails** (seed 270) |

`p-n-area` sheet 4 (men 180 and over) and final round D of `f-n-below` (men over 182) are different numbers; the final never repeats a lesson or practice answer (A10 checks it). `p-k-npp` data: 120 values each from the generator in A10 with the seed shown; the script confirms each sheet's shape from its skewness and kurtosis. Wrong options code: skewed the other way → `npp-skew-side`; "straight" for a bent plot → `npp-straight-perfect`; any other → `npp-misread`.

### Final certification (15 items, one per skill; four rounds, the same items with new numbers)

The curve tool is open in the final (technology is allowed, blueprint §3). It shows areas and cutoffs, never a z-score. The floating calculator steps aside as on every lab, so the numbers of the z-score, units and mix items are chosen to work by hand.

| ID | Lesson | Skill | Level | Type | Prompt | Traps |
|---|---|---|---|---|---|---|
| `f-z-pct` | 1 | `percentiles` | Beginner | number | CDC's {p}th percentile for {group} is {x} cm. What percent of {group} are {at or below / taller than} it? | `percentile-side` |
| `f-z-score` | 1 | `z-scores` | Beginner | number | A {group} customer is {x} cm. Find the z-score, to 2 decimal places. | `z-no-divide`, `z-sign`, `z-wrong-group` |
| `f-z-compare` | 1 | `compare-positions` | Intermediate | choice | A woman of {xw} cm and a man of {xm} cm. Who is more unusual for their own group? | `compare-raw`, `compare-equal`, `compare-impossible` |
| `f-z-units` | 1 | `linear-transformations` | Intermediate | fields | Convert the {group}'s curve: {transformation}. New mean and SD? | `scale-center-only`, `shift-spread`, `convert-wrong-way` |
| `f-c-area` | 2 | `area-as-proportion` | Beginner | number | What share of the area under the {group}'s curve lies between CDC's {a}th and {b}th percentiles? | `percentile-not-subtracted` |
| `f-c-center` | 2 | `curve-center` | Intermediate | choice | A curve is described. Where are its mean and median? | `skew-pull`, `mean-at-peak` |
| `f-c-params` | 2 | `normal-parameters` | Beginner | fields | A normal curve changes its bend at {a} and {b} cm. Mean and SD? | `sd-as-width` |
| `f-c-rule` | 2 | `empirical-rule` | Intermediate | number | Use the rule. What percent of {group} are {range}? | `rule-no-halve`, `rule-side`, `rule-wrong-band` |
| `f-n-below` | 3 | `proportion-from-value` | Beginner | number | What percent of {group} are {under / over} {x} cm? | `wrong-tail` |
| `f-n-between` | 3 | `proportion-between` | Intermediate | number | What percent of {group} are between {a} and {b} cm? | `between-not-subtracted`, `between-added` |
| `f-n-cutoff` | 3 | `value-from-proportion` | Intermediate | number | The height that marks the {side} {p}% of {group}? | `inverse-wrong-tail`, `z-not-converted` |
| `f-n-context` | 3 | `normal-in-context` | Intermediate | number | A partner shop's customers are {pm}% men. {w}% of women and {m}% of men are {range}. What percent of all its customers? | `mix-unweighted`, `mix-wrong-weights`, `mix-added` |
| `f-k-rule` | 4 | `check-empirical-rule` | Intermediate | choice | A data set's shares within 1, 2 and 3 SD are given. Does one normal curve fit? | `rule-on-any-data`, `close-enough`, `rule-unusable` |
| `f-k-npp` | 4 | `normal-probability-plot` | Intermediate | choice | A normal probability plot is shown. What shape is the data? | `npp-skew-side`, `npp-straight-perfect`, `npp-misread` |
| `f-k-model` | 4 | `when-not-normal` | Advanced | choice | A situation is described. Which model should be used? | `one-peak-normal`, `normal-always`, `two-peaks-needed` |

**Every round, with answers.** In the choice items the first entry is the right option; the others are the wrong options.

| ID | Round | Given | Answer | Wrong options or trap values |
|---|---|---|---|---|
| `f-z-pct` | A | women, 85th, 168.4 cm, at or below | 85 | 15 → `percentile-side` |
| `f-z-pct` | B | men, 15th, 167.6 cm, taller than | 85 | 15 → `percentile-side` |
| `f-z-pct` | C | women, 95th, 172.5 cm, at or below | 95 | 5 → `percentile-side` |
| `f-z-pct` | D | men, 90th, 184.7 cm, taller than | 10 | 90 → `percentile-side` |
| `f-z-score` | A | woman, 175.0 cm | 1.96 (± 0.006) | 13.7 → `z-no-divide` · −1.96 → `z-sign` · −0.04 → `z-wrong-group` |
| `f-z-score` | B | man, 166.6 cm | −1.16 (± 0.006) | −8.7 → `z-no-divide` · 1.16 → `z-sign` · 0.76 → `z-wrong-group` |
| `f-z-score` | C | woman, 157.1 cm | −0.6 (± 0.006) | −4.2 → `z-no-divide` · 0.6 → `z-sign` · −2.43 → `z-wrong-group` |
| `f-z-score` | D | man, 186.55 cm | 1.5 (± 0.006) | 11.25 → `z-no-divide` · −1.5 → `z-sign` · 3.61 → `z-wrong-group` |
| `f-z-compare` | A | woman 170.4 (z 1.3), man 184.3 (z 1.2) | The woman | The man, because he is taller → `compare-raw` · Equally unusual → `compare-equal` · They can't be compared → `compare-impossible` |
| `f-z-compare` | B | woman 152.9 (z −1.2), man 163.3 (z −1.6) | The man | The woman, because she is shorter → `compare-raw` · Equally unusual → `compare-equal` · They can't be compared → `compare-impossible` |
| `f-z-compare` | C | woman 175.3 (z 2.0), man 189.55 (z 1.9) | The woman | The man, because he is taller → `compare-raw` · Equally unusual → `compare-equal` · They can't be compared → `compare-impossible` |
| `f-z-compare` | D | woman 156.4 (z −0.7), man 167.05 (z −1.1) | The man | The woman, because she is shorter → `compare-raw` · Equally unusual → `compare-equal` · They can't be compared → `compare-impossible` |
| `f-z-units` | A | men, to metres (÷ 100) | mean 1.753, SD 0.075 (± 0.0006) | mean 17530 → `convert-wrong-way` · SD 7.5 → `scale-center-only` |
| `f-z-units` | B | women, from the 140 cm line (− 140) | mean 21.3, SD 7.0 | SD −133 → `shift-spread` |
| `f-z-units` | C | men, from the 120 cm line (− 120) | mean 55.3, SD 7.5 | SD −112.5 → `shift-spread` |
| `f-z-units` | D | women, to metres (÷ 100) | mean 1.613, SD 0.07 (± 0.0006) | mean 16130 → `convert-wrong-way` · SD 7 → `scale-center-only` |
| `f-c-area` | A | men, 25th (170.1) to 75th (180.2) | 50 | 75 → `percentile-not-subtracted` |
| `f-c-area` | B | women, 10th (152.5) to 90th (170.2) | 80 | 90 → `percentile-not-subtracted` |
| `f-c-area` | C | men, 5th (162.8) to 95th (187.4) | 90 | 95 → `percentile-not-subtracted` |
| `f-c-area` | D | women, 15th (153.9) to 85th (168.4) | 70 | 85 → `percentile-not-subtracted` |
| `f-c-center` | A | rental lengths, long right tail | The mean is to the right of the median. | Both at the peak → `mean-at-peak` · The median is to the right → `skew-pull` · Equal → `skew-pull` |
| `f-c-center` | B | a symmetric curve with one peak | Mean and median are equal, at the peak. | The mean is to the right → `skew-pull` · The median is to the right → `skew-pull` · The mean is at the peak and the median isn't → `mean-at-peak` |
| `f-c-center` | C | ride times on a short climb (fictional), long left tail | The median is to the right of the mean. | Both at the peak → `mean-at-peak` · The mean is to the right → `skew-pull` · Equal → `skew-pull` |
| `f-c-center` | D | CDC men: mean 175.3, median 175.4 (F5) | Roughly symmetric | Skewed right → `skew-pull` · Skewed left → `skew-pull` · Two peaks → `skew-pull` |
| `f-c-params` | A | 150, 166 | mean 158, SD 8 | SD 16 → `sd-as-width` |
| `f-c-params` | B | 162, 174 | mean 168, SD 6 | SD 12 → `sd-as-width` |
| `f-c-params` | C | 171, 185 | mean 178, SD 7 | SD 14 → `sd-as-width` |
| `f-c-params` | D | 145, 163 | mean 154, SD 9 | SD 18 → `sd-as-width` |
| `f-c-rule` | A | men taller than 182.8 | 16 (also 15.9) | 32 → `rule-no-halve` · 84 → `rule-side` |
| `f-c-rule` | B | men 160.3 to 182.8 | 81.5 (also 81.9) | 68 → `rule-wrong-band` · 95 → `rule-wrong-band` |
| `f-c-rule` | C | women shorter than 147.3 | 2.5 (also 2.3) | 5 → `rule-no-halve` · 97.5 → `rule-side` |
| `f-c-rule` | D | men 175.3 to 197.8 | 49.85 (also 49.9) | 99.7 → `rule-no-halve` · 47.5 → `rule-wrong-band` |
| `f-n-below` | A | women under 158 | 31.9 (± 0.11) | 68.1 → `wrong-tail` |
| `f-n-below` | B | men under 168 | 16.5 (± 0.14) | 83.5 → `wrong-tail` |
| `f-n-below` | C | women over 166 | 25.1 (± 0.1) | 74.9 → `wrong-tail` |
| `f-n-below` | D | men over 182 | 18.6 (± 0.15) | 81.4 → `wrong-tail` |
| `f-n-between` | A | women 155 to 168 | 64.7 (± 0.13) | 83.1 → `between-not-subtracted` · 101.5 → `between-added` |
| `f-n-between` | B | men 170 to 182 | 57.4 (± 0.07) | 81.4 → `between-not-subtracted` · 105.4 → `between-added` |
| `f-n-between` | C | women 152 to 162 | 44.8 (± 0.08) | 54 → `between-not-subtracted` · 63.2 → `between-added` |
| `f-n-between` | D | men 165 to 180 | 65.0 (± 0.13) | 73.5 → `between-not-subtracted` · 81.9 → `between-added` |
| `f-n-cutoff` | A | men, tallest 15% | 183.1 (± 0.09) | 167.5 → `inverse-wrong-tail` · 1.04 → `z-not-converted` |
| `f-n-cutoff` | B | women, shortest 10% | 152.3 (± 0.07) | 170.3 → `inverse-wrong-tail` · −1.28 → `z-not-converted` |
| `f-n-cutoff` | C | men, shortest 30% | 171.4 (± 0.09) | 179.2 → `inverse-wrong-tail` · −0.52 → `z-not-converted` |
| `f-n-cutoff` | D | women, tallest 25% | 166.0 (± 0.09) | 156.6 → `inverse-wrong-tail` · 0.67 → `z-not-converted` |
| `f-n-context` | A | 45% men; taller than 180: women 0.4%, men 26.5% | 12.15 (± 0.06) | 13.45 → `mix-unweighted` · 14.76 → `mix-wrong-weights` · 26.9 → `mix-added` |
| `f-n-context` | B | 70% men; shorter than 160: women 42.6%, men 2.1% | 14.25 (± 0.06) | 22.35 → `mix-unweighted` · 30.45 → `mix-wrong-weights` · 44.7 → `mix-added` |
| `f-n-context` | C | 55% men; 170 to 180: women 10.3%, men 49.5% | 31.86 (± 0.06) | 29.9 → `mix-unweighted` · 27.94 → `mix-wrong-weights` · 59.8 → `mix-added` |
| `f-n-context` | D | 65% men; taller than 175: women 2.5%, men 51.6% | 34.42 (± 0.06) | 27.05 → `mix-unweighted` · 19.69 → `mix-wrong-weights` · 54.1 → `mix-added` |
| `f-k-rule` | A | 800 values: 61.0%, 97.8%, 100% | Not normal: too few near the middle. | Close to normal → `close-enough` · Not normal: too many near the middle → `rule-on-any-data` · Can't tell without a histogram → `rule-unusable` |
| `f-k-rule` | B | 600 values: 68.4%, 95.1%, 99.8% | Close to normal | Not normal: too few near the middle → `rule-on-any-data` · Not normal: too many near the middle → `rule-on-any-data` · Can't tell without a histogram → `rule-unusable` |
| `f-k-rule` | C | 500 values: 75.2%, 93.0%, 98.2% | Not normal: too many near the middle and too many far out. | Close to normal → `close-enough` · Not normal: too few near the middle → `rule-on-any-data` · Can't tell without a histogram → `rule-unusable` |
| `f-k-rule` | D | 1,000 values: 67.6%, 95.4%, 99.6% | Close to normal | Not normal: too few near the middle → `rule-on-any-data` · Not normal: too many near the middle → `rule-on-any-data` · Can't tell without a histogram → `rule-unusable` |
| `f-k-npp` | A | skewed right, seed 300 | Skewed right | Skewed left → `npp-skew-side` · Close to normal → `npp-straight-perfect` · Shorter tails → `npp-misread` |
| `f-k-npp` | B | straight, seed 310 | Close to normal | Skewed right → `npp-misread` · Shorter tails → `npp-misread` · Longer tails → `npp-misread` |
| `f-k-npp` | C | shorter tails (an S), seed 320 | Shorter tails than normal | Close to normal → `npp-straight-perfect` · Skewed right → `npp-skew-side` · Longer tails → `npp-misread` |
| `f-k-npp` | D | skewed left, seed 330 | Skewed left | Skewed right → `npp-skew-side` · Close to normal → `npp-straight-perfect` · Longer tails → `npp-misread` |
| `f-k-model` | A | All customers' heights: one peak; 65% within 1 SD; S-shaped plot; each group passes | Two normal curves, one per group, weighted by the mix | One curve: there's one peak → `one-peak-normal` · One curve: it's simpler → `normal-always` · No model: there aren't two peaks → `two-peaks-needed` |
| `f-k-model` | B | Rental lengths: long right tail, plot bends up at the right | Don't use a normal curve for shares of rental lengths | A normal curve with their mean and SD → `normal-always` · A normal curve: there's one peak → `one-peak-normal` · Two normal curves → `two-peaks-needed` |
| `f-k-model` | C | Women customers alone: 68.5% within 1 SD, straight plot | One normal curve for this group | Two curves → `two-peaks-needed` · No model: heights vary → `normal-always` · A normal curve only if there are two peaks → `two-peaks-needed` |
| `f-k-model` | D | Flat tyres fixed per day: mostly 0 or 1, sometimes 2 or 3 | Not a normal curve: a count with few values and a right tail | A normal curve: there's one peak → `one-peak-normal` · A normal curve with their mean and SD → `normal-always` · Two normal curves → `two-peaks-needed` |

`f-k-npp` uses the same generator as `p-k-npp`, 120 values each, with seeds 300, 310, 320 and 330 (the first in each block of ten that shows its shape, as for the practice sheets; A10.2).

In the final, no hints are shown. Each wrong answer shows its code's sentence from A8 straight away, with another try; only first tries count.

## A8. Misconceptions

| Code | Misconception | Where it shows up | Feedback that fixes it |
|---|---|---|---|
| `percentile-side` | A percentile counts those above | `z-pct`, `z-pct2`, `kc-z-1`, `f-z-pct` | A percentile counts the group at or below a value. |
| `percentile-as-percent` | A percentile is a score or a percent of a height | `z-pct2` | It's a share of people, not a mark or a percent of anything else. |
| `percentile-not-subtracted` | The upper percentile is the share between two | `z-pct3`, `c-area`, `f-c-area` | Subtract the lower percentile from the upper one. |
| `percentile-added` | Shares between percentiles are added | `z-pct3` | Subtract, don't add. |
| `z-no-divide` | The distance in cm is the z-score | `z-z1`, `z-z2`, `z-neg`, `z-compare2`, `kc-z-2`, `p-z-score`, `f-z-score` | Divide the distance by the SD. |
| `z-sign` | z is always positive, or mean − value | `z-z1`, `z-z2`, `z-neg`, `z-back`, `z-compare2`, `kc-z-2`, `p-z-score`, `f-z-score` | Value minus mean: below the mean is negative. |
| `z-wrong-sd` | Any SD will do | `z-z1`, `z-neg` | Use the SD of the value's own group. |
| `z-wrong-group` | Any group's curve will do | `z-z2`, `p-z-score`, `f-z-score` | A woman's height goes on the women's curve, a man's on the men's. |
| `z-as-units` | z is in centimetres | `z-meaning`, `z-back`, `n-tall10` | z counts SDs. Multiply by the SD to get centimetres. |
| `z-as-percentile` | z is a percent or a percentile | `z-meaning`, `n-sentence` | z counts SDs. The area beyond it is the percent. |
| `compare-raw` | The taller (or shorter) person is the more unusual | `z-compare`, `f-z-compare` | Compare each to their own group: compare z. |
| `compare-equal` | Close z-scores are the same | `z-compare`, `f-z-compare` | Compare the sizes of the z-scores. |
| `compare-impossible` | Different groups can't be compared | `z-compare`, `f-z-compare` | z-scores put both on one scale. |
| `shift-wrong-way` | Reading from a higher line adds | `z-shift` | Subtract the line's height from every value. |
| `shift-spread` | Adding or subtracting changes the SD | `z-shift`, `p-z-units`, `f-z-units` | Moving everyone by the same amount doesn't change the spread. |
| `scale-center-only` | Multiplying changes only the mean | `z-scale`, `kc-z-3`, `p-z-units`, `f-z-units` | Multiplying every value multiplies the SD too. |
| `convert-wrong-way` | Multiply by 2.54 (or 100) to convert cm to inches (or metres) | `z-scale`, `f-z-units` | Bigger units mean smaller numbers: divide. |
| `shape-changes` | Changing units changes the shape | `z-unchanged`, `k-when` | A unit change relabels the axis; the shape stays. |
| `scale-z` | Changing units changes z | `z-unchanged` | Distance and SD change by the same factor, so z doesn't. |
| `height-as-proportion` | The curve's height is the share | `c-height`, `c-total`, `c-point` | The share is the area. Height is share per centimetre. |
| `area-times-width` | Bar height = share × width | `c-height` | Height = share ÷ width. |
| `area-as-count` | The area depends on how many people | `c-total` | A density curve's total area is always 1. |
| `area-side` | The area given is the one asked for | `kc-c-3` | Take 1 minus the area on the other side. |
| `point-area` | One exact value has a share | `c-point` | A point has no width, so no area. |
| `mean-at-peak` | The mean (or both) sits at the peak | `c-skew`, `c-median`, `kc-c-2`, `f-c-center` | The peak is the most common value. The tail pulls the mean. |
| `median-at-peak` | The median is the highest point | `c-median` | The median splits the area in half. |
| `skew-pull` | The tail pulls the median, or nothing | `c-center`, `c-skew`, `kc-c-2`, `f-c-center` | A long tail pulls the mean toward it. |
| `sd-as-width` | The SD is the full width between the bends | `c-params`, `p-c-params`, `f-c-params` | Each bend is 1 SD from the mean: the SD is half the gap. |
| `tall-means-spread` | A taller curve is more spread out | `c-wider` | Same area: wider means lower. |
| `rule-wrong-band` | Any band of the rule will do | `c-band`, `c-between`, `c-rule16`, `kc-c-1`, `f-c-rule` | Count the SDs to each end first. |
| `rule-no-halve` | The outside share is all on one side | `c-tail`, `c-rule16`, `p-c-rule`, `f-c-rule` | Halve what's outside: the curve is symmetric. |
| `rule-side` | The share below is the share above | `c-tail`, `c-rule16`, `p-c-rule`, `f-c-rule` | Read the question's side, then take 100 minus if needed. |
| `rule-added` | Whole bands are added | `c-between` | Add half of each band. |
| `wrong-tail` | The area to the left always answers | `n-below`, `n-above`, `n-women-m`, `kc-n-1`, `p-n-area`, `f-n-below` | Above means 1 minus the area to the left. |
| `between-not-subtracted` | The area below the upper cutoff is the share between | `n-between`, `n-between2`, `n-women-m`, `kc-n-2`, `k-one-l`, `p-n-area`, `f-n-between` | Subtract the area below the lower cutoff. |
| `between-added` | Areas are added | `n-between`, `n-between2`, `p-n-area`, `f-n-between` | Subtract. No share can pass 100%. |
| `inverse-wrong-tail` | "Top 10%" means 0.10 to the left | `n-tall10`, `n-short5`, `kc-n-3`, `p-n-cutoff`, `f-n-cutoff` | The tallest 10% have 90% below them. |
| `inverse-two-tail` | The middle 90% leaves 10% in each tail | `n-middle` | Split what's outside: 5% each side. |
| `z-not-converted` | z is the answer | `n-tall10`, `n-short5`, `kc-n-3`, `p-n-cutoff`, `f-n-cutoff` | Height = mean + z × SD. |
| `mix-unweighted` | Two groups count equally | `n-mix`, `f-n-context` | Weight each group by its share of customers. |
| `mix-added` | Group shares add up | `n-mix`, `f-n-context` | Weight them; a combined share can't be their sum. |
| `mix-wrong-weights` | Each weight goes with the other group | `n-mix`, `f-n-context` | Check which group is which share of customers. |
| `mix-one-group` | One group stands for all customers | `n-bikes`, `k-npp-split` | Combine both groups with their weights. |
| `count-not-scaled` | The percent is the number of bikes | `n-bikes` | Take that share of 40. |
| `round-each` | Rounding each size gives the order | `n-round` | The four must add to 40: use the largest remainder. |
| `model-as-fact` | A model gives exact numbers | `n-sentence` | Say "if the model holds" and "about". |
| `context-vague` | A share needs no cutoff or group | `n-sentence` | Name the group, the cutoff and the share. |
| `sd-as-units` | ± 1 SD means ± 1 cm | `k-bounds` | Add and subtract the SD itself. |
| `rule-on-any-data` | Any data give 68–95–99.7 | `k-within1`, `k-within2`, `kc-k-1`, `p-k-rule`, `f-k-rule` | Count the data; the rule is what a normal curve would give. |
| `count-not-percent` | The count is the percent | `k-within1`, `k-within2`, `p-k-rule` | Divide by the total. |
| `close-enough` | A gap from 68% means nothing | `k-groups`, `k-match`, `kc-k-1`, `f-k-rule` | Compare with data you trust, and with the size of the sample. |
| `npp-misread` | Any pattern on a probability plot means normal, or the wrong shape | `k-npp-read`, `k-npp-skew`, `k-npp-split`, `kc-k-2`, `p-k-npp`, `f-k-npp` | Straight is normal. Look at what each end does. |
| `npp-skew-side` | A bend names the opposite skew | `k-npp-skew`, `k-npp-pooled`, `kc-k-2`, `p-k-npp`, `f-k-npp` | The bending end is where the long tail is. |
| `npp-straight-perfect` | Only a perfect line is normal, or a small steady bend doesn't count | `k-npp-skew`, `k-npp-pooled`, `kc-k-2`, `p-k-npp`, `f-k-npp` | Small random wiggles are fine; a steady bend at the ends is a signal. |
| `one-peak-normal` | One peak means normal | `k-which`, `kc-k-3`, `f-k-model` | Check the rule and a probability plot. One peak can still fail. |
| `two-peaks-needed` | Two groups always show two peaks | `k-peaks`, `k-npp-pooled`, `kc-k-3`, `f-k-model` | Close groups make one peak (F11, F12). |
| `normal-always` | A normal curve can model anything | `k-groups`, `k-npp-split`, `k-which`, `k-when`, `f-k-model` | A normal curve models one roughly symmetric group. Check first. |
| `model-swap` | The two models give the same numbers | `k-one-l`, `k-match`, `k-bikes` | Keep the two models apart: one curve, or two weighted. |
| `rule-unusable` | The rule can't be checked without a picture | `k-match`, `kc-k-1`, `f-k-rule` | The three shares are evidence by themselves. |

## A9. Assessment and mastery

- **Final certification: Fleet Planner.**
  - 15 items, one per skill, covering all 15 skills.
  - Four rounds (A to D) with new numbers. After D the rounds start again.
  - Pass: **12 of 15 right on the first try,** without the solution shown.
  - The final opens when all four lessons are complete.
  - The curve tool is open; the floating calculator isn't (A7).
- **Mastery:** a lesson is complete when its guided questions and knowledge check are answered. The unit is complete when the final is passed. Both record practice; neither is called mastery.
- **The artifact: the Fleet Order Sheet.** One page, from the student's own work:
  1. the question and the size chart, with disclaimer 2
  2. the two curves (mean and SD each) with disclaimer 4, and the 172.5 cm / 185 cm comparison in the student's words (`z-write`)
  3. one curve drawn with the S, M, L and XL bands shaded, and the student's sentence on area (`c-write`)
  4. the order table: each group's share per size, the weighted share, the exact bikes and the rounded order (from `n-below` to `n-round`), with the student's L line (`n-write`)
  5. "Which model and why": the within-1-SD check (all, women, men), a small probability plot, the one-curve order beside the two-curve order, and the student's box (`k-write`)
  6. a "What this model can't say" box: heights aren't the only thing that decides fit; customers may not be like US adults; the "20 and over" row mixes ages (F8); the mix is assumed
  7. disclaimers 1 and 5
  
  Numbers the student didn't answer appear as "—", never filled in for them. If a student's rounded order doesn't add to 40, the sheet shows their numbers and the line "Check: these add to {sum}, not 40."

## A10. Answer keys (verified)

**Every number in A4 to A7 was computed** on 2026-12-16 by one script (A10.1) that uses the kit's own engines: `stats.js` (mean, median, sample SD, histogram, correlation, regression and the seeded generator) and `frac.js` (the pooled mean and variance, exactly). The kit has no normal distribution yet, so the script carries a **reference implementation** for normal areas and cutoffs (an erf series and continued fraction, and bisection with one Newton step for the inverse). It checks that against **NIST's published table** (15 values, both signs, to 5 decimals) and 8 standard inverse values (e.g. Φ⁻¹(0.90) = 1.2816, Φ⁻¹(0.975) = 1.9600) before it computes anything else.

**Result: 674 checks passed, 0 failed.** What the script checks:
- the normal engine against NIST, symmetry, monotonicity and the inverse
- the model: the pooled mean (exactly 169.7) and variance (exactly 100.39), one peak, the model against all 18 CDC percentiles and the inch percentiles, shares adding to 1, the orders adding to 40
- every lesson, practice and final numeric item: its answer from the model, its table answer, its window, and that every trap is more than two windows from the answer, from every "also" form and from every other trap
- last season's sample: the seed rule, the within-SD counts, and that bounds shown to 2 decimals count exactly the same customers
- the `p-k-npp` sheets' and `f-k-npp` rounds' shapes, by skewness and kurtosis
- that the final never repeats a lesson or practice answer (except fixed facts like CDC's percentiles and the SDs 7, 7.5)

**Choice and tick-all answers rest on definitions** (except `k-match`, `k-bikes`, `k-groups` and `f-z-compare`, whose numbers are in the output), so a script can't prove them. Each was read and checked by hand.

**Corrections and additions to the brief's numbers:**
1. **"Within 0.3 cm of all nine percentiles" (A1)** is 0.31 cm: the women's 95th percentile (model 172.81, CDC 172.5). Every other percentile is within 0.24 cm. A5 says 0.31.
2. **Women in XL** is 0.04% (0.036%), not 0.03%.
3. **Whole-bike orders** (new): two curves 13, 14, 11, 2; one curve 13, 15, 9, 3 (largest remainder). Plain rounding of the two-curve counts gives 39 bikes. With whole bikes, one curve orders 1 more M, **2** fewer L and 1 more XL (the brief's "one fewer L" is from the unrounded counts).
4. **Inches** (new): the model's inch percentiles are within 0.14 in of CDC's (F6).
5. **The pooled curve's** peak is at 172.6 cm (brief: "near 172.5"), and its 99.93% within 3 SD is new.

Every other value in the brief's §6 table was reproduced.

**Last season's sample: the seed and the evidence.**
- **Size:** 1,000 customers, 400 women and 600 men (the order W, W, M, M, M repeats), Box–Muller on the kit's `seeded()`, heights rounded to 0.1 cm.
- **Why 1,000:** in a first test over 400 seeds each, the share of samples whose within-1-SD figure fell below 68% was 72% for n = 100, 84% for 200, 90% for 300, 95% for 500 and **99% for 1,000**; a normal probability plot's correlation fell below the 5th percentile of plain normal samples in 3%, 8%, 19%, 42% and **80%** of seeds. Below 1,000, a random season would often not show the effect at all. (That first test used random group membership; the final script fixes 400/600.)
- **Why seed 6:** the script takes the first seed from 1 up whose sample shows all six features the pooled curve has, and says so. Over seeds 1 to 400: within-SD checks (all ≤ 66.5% within 1 SD and ≥ 95.5% within 2, each group within 67–69%) in 90; one peak in 5 cm bins in 284; plot correlation below each group's and below 95% of normal samples in 218; the S (low end above the line, high end below) in 370; sizes closer to two curves than one in 360; mean and SD within 0.2 of 169.7 and 10.0 in 167. **All six: 14 seeds; the first is 6.** The features are the population's own; the rule only picks a season where they're all visible at once, rather than one that hides some by chance. The lab says the season is fictional and generated (disclaimer 1).
- **Honest limits:** the S is small (about 1.2 cm at each end); the within-1-SD gap is about 2 points. The lab says both. Bins of 2 cm show noise, not peaks, so the lab uses 5 cm.

**Trap windows:** a typed answer matches a trap within the item's own window (A7). All traps clear two windows (checked).

**Not computed here:** the pictures themselves (plots and curves). Their data and every number on them are.

### A10.1 The script

Saved at `/private/tmp/claude-501/s/105793505876/scratchpad/size-run/a10.mjs`. Run from the repository root:

```
node /private/tmp/claude-501/s/105793505876/scratchpad/size-run/a10.mjs "$PWD" --values
```

```js
// Size Run (Statistics U2): every number in the spec, recomputed.
// Run: node a10.mjs /path/to/MathleteMTB-Site
const ROOT = process.argv[2] || '/Users/wcmalfeld/MathleteMTB/MathleteMTB-Site';
const S = await import(ROOT + '/learning-lab/lesson-kit/stats.js');
const { Frac } = await import(ROOT + '/learning-lab/lesson-kit/frac.js');
let pass = 0, fail = 0;
const ok = (n, c, d) => { if (c) pass++; else { fail++; console.log('FAIL ' + n + (d !== undefined ? ' ' + JSON.stringify(d) : '')); } };
const r = (x, k = 1) => Number((Math.round(x * 10 ** k + (x >= 0 ? 1e-9 : -1e-9)) / 10 ** k).toFixed(k));
const out = (...a) => console.log(...a);

// ======== 1. Reference normal engine (B2 proposes it as lesson-kit/distributions.js)
function Phi(z) {                     // erf by its Maclaurin series for |z|/√2 < 3; erfc by continued fraction beyond
  const t = Math.abs(z) / Math.SQRT2;
  if (t < 3) { let sum = t, term = t, n = 0; const t2 = t * t;
    while (Math.abs(term) > 1e-18 * Math.abs(sum) && n < 400) { n++; term *= -t2 / n; sum += term / (2 * n + 1); }
    const e = 2 / Math.sqrt(Math.PI) * sum; return z >= 0 ? 0.5 * (1 + e) : 0.5 * (1 - e); }
  let f = 0; for (let k = 80; k >= 1; k--) f = (k / 2) / (t + f);
  const erfc = Math.exp(-t * t) / Math.sqrt(Math.PI) / (t + f); return z >= 0 ? 1 - erfc / 2 : erfc / 2;
}
function invPhi(p) { let lo = -12, hi = 12; for (let i = 0; i < 120; i++) { const m = (lo + hi) / 2; if (Phi(m) < p) lo = m; else hi = m; }
  let z = (lo + hi) / 2; z -= (Phi(z) - p) / (Math.exp(-z * z / 2) / Math.sqrt(2 * Math.PI)); return z; }
const cdf = (x, g) => Phi((x - g.m) / g.s);
const area = (a, b, g) => (b === Infinity ? 1 : cdf(b, g)) - (a === -Infinity ? 0 : cdf(a, g));
// published values: NIST/SEMATECH e-Handbook §1.3.6.7.1, area from 0 to z (5 dp)
const NIST = [[0.50, 0.19146], [1.00, 0.34134], [1.28, 0.39973], [1.64, 0.44950], [1.65, 0.45053], [1.96, 0.47500], [2.00, 0.47725], [2.33, 0.49010], [2.58, 0.49506], [3.00, 0.49865], [0.67, 0.24857], [0.53, 0.20194], [1.29, 0.40147], [1.37, 0.41466], [0.04, 0.01595]];
for (const [z, a] of NIST) { ok('NIST Φ(' + z + ')', Math.abs(Phi(z) - 0.5 - a) < 6e-6, [Phi(z) - 0.5, a]); ok('NIST Φ(−' + z + ')', Math.abs(0.5 - Phi(-z) - a) < 6e-6); }
for (const [p, z] of [[0.90, 1.2816], [0.95, 1.6449], [0.975, 1.9600], [0.75, 0.6745], [0.80, 0.8416], [0.05, -1.6449], [0.10, -1.2816], [0.5, 0]]) ok('inverse ' + p, Math.abs(invPhi(p) - z) < 6e-5, invPhi(p));
ok('Φ symmetric and monotone', [...Array(81).keys()].every(i => { const z = -4 + i / 10; return Math.abs(Phi(z) + Phi(-z) - 1) < 1e-14 && (i === 0 || Phi(z) > Phi(z - 0.1)); }));
ok('inverse undoes Φ', [-3.2, -1.1, 0.3, 2.7].every(z => Math.abs(invPhi(Phi(z)) - z) < 1e-9));
// "table" working: z rounded to 2 dp, Φ to 4 dp; table inverse: the 2-dp z(s) whose 4-dp Φ is closest to p
const z2 = z => r(z, 2), tabPhi = z => r(Phi(z2(z)), 4);
function tabInv(p) { const zs = []; for (let k = -400; k <= 400; k++) zs.push(k / 100); const d = zs.map(z => Math.abs(r(Phi(z), 4) - p)), b = Math.min(...d); return zs.filter((z, i) => Math.abs(d[i] - b) < 1e-12); }

// ======== 2. The model (A5)
const W = { m: 161.3, s: 7.0, name: 'women' }, M = { m: 175.3, s: 7.5, name: 'men' };
const ONE = { m: 169.7, s: 10.0, name: 'one curve' };
const BANDS = [['S', -Infinity, 165], ['M', 165, 175], ['L', 175, 185], ['XL', 185, Infinity]];
const shares = g => BANDS.map(([, a, b]) => area(a, b, g));
const mixMean = new Frac(2, 5).mul(Frac.of(161.3)).add(new Frac(3, 5).mul(Frac.of(175.3)));
const mixVar = new Frac(2, 5).mul(49).add(new Frac(3, 5).mul(Frac.of(56.25))).add(new Frac(6, 25).mul(196));
const TWO = shares(W).map((w, i) => 0.4 * w + 0.6 * shares(M)[i]);
const mixCdf = x => 0.4 * cdf(x, W) + 0.6 * cdf(x, M);
function largestRemainder(ps, total) { const q = ps.map(p => p * total), f = q.map(Math.floor); let left = total - f.reduce((a, b) => a + b, 0);
  const order = q.map((x, i) => [x - Math.floor(x), i]).sort((a, b) => b[0] - a[0]); for (const [, i] of order) { if (left <= 0) break; f[i]++; left--; } return f; }
ok('pooled mean exactly 169.7', mixMean.eq(Frac.of(169.7)));
ok('pooled variance exactly 100.39', mixVar.eq(Frac.of(100.39)));
const pooledSd = Math.sqrt(Number(mixVar));
ok('one curve SD 10.0 is the pooled SD rounded', r(pooledSd, 1) === 10.0);
ok('shares sum to 1', [W, M, ONE].every(g => Math.abs(S.sum(shares(g)) - 1) < 1e-12) && Math.abs(S.sum(TWO) - 1) < 1e-12);
// unimodality of the mixture (F11): density changes sign of slope exactly once on 120–220
const dens = x => 0.4 * Math.exp(-(((x - W.m) / W.s) ** 2) / 2) / W.s + 0.6 * Math.exp(-(((x - M.m) / M.s) ** 2) / 2) / M.s;
let turns = 0, peakAt = null; for (let x = 120; x < 220; x += 0.01) { const a = dens(x) - dens(x - 0.01), b = dens(x + 0.01) - dens(x); if (a > 0 && b <= 0) { turns++; peakAt = x; } }
ok('pooled curve has one peak', turns === 1, turns);
ok('means 14.0 apart, less than 7.0 + 7.5 (F11)', M.m - W.m === 14 && 14 < 14.5);
const mixWithin = k => mixCdf(169.7 + k * pooledSd) - mixCdf(169.7 - k * pooledSd);
const mixQ = p => { let lo = 100, hi = 250; for (let i = 0; i < 100; i++) { const m = (lo + hi) / 2; if (mixCdf(m) < p) lo = m; else hi = m; } return lo; };
// model vs CDC percentiles (F4, F5)
const PCT = [5, 10, 15, 25, 50, 75, 85, 90, 95];
const CDCW = [149.8, 152.5, 153.9, 156.4, 161.3, 166.0, 168.4, 170.2, 172.5], CDCM = [162.8, 165.8, 167.6, 170.1, 175.4, 180.2, 182.9, 184.7, 187.4];
const modelP = (g, p) => g.m + g.s * invPhi(p / 100);
const devW = PCT.map((p, i) => modelP(W, p) - CDCW[i]), devM = PCT.map((p, i) => modelP(M, p) - CDCM[i]);
ok('model within 0.32 cm of all 18 CDC percentiles (A1 says 0.3: the women\'s 95th is 0.31 off)', [...devW, ...devM].every(d => Math.abs(d) <= 0.32) && Math.abs(devW[8] - 0.31) < 0.01, [devW.map(d => r(d, 2)), devM.map(d => r(d, 2))]);
// inches (F6)
ok('inches: model means 63.50 and 69.02 vs CDC 63.5 and 69.0', r(161.3 / 2.54, 1) === 63.5 && r(175.3 / 2.54, 1) === 69.0);
const inchP = [[5, 59.0, 64.1], [25, 61.6, 67.0], [50, 63.5, 69.1], [75, 65.3, 71.0], [95, 67.9, 73.8]];
const inchDev = inchP.map(([p, w, m]) => [p, r(modelP(W, p) / 2.54 - w, 2), r(modelP(M, p) / 2.54 - m, 2)]);
ok('inches: model within 0.15 in of CDC Table 10/12 percentiles', inchDev.every(([, a, b]) => Math.abs(a) <= 0.15 && Math.abs(b) <= 0.15), inchDev);

// ======== 3. Answer-window rules (A7)
// pct item: answer = exact percent; table answer from 2-dp z; window = max(0.06, |exact − table| + 0.06)
const pctItem = (exact, table) => ({ ans: r(exact, 1), exact, table, win: r(Math.max(0.06, Math.abs(exact - table) + 0.06), 2) });
const zItem = z => ({ ans: r(z, 2), exact: z, win: 0.006 });
const hItem = (exact, tables) => ({ ans: r(exact, 1), exact, table: tables, win: r(Math.max(0.06, ...tables.map(t => Math.abs(exact - t) + 0.06)), 2) });
const exactItem = (v, win = 0.06) => ({ ans: v, exact: v, win });
function checkTraps(id, item, traps) {   // each trap outside the answer window; traps apart from each other by more than two windows; trap ≠ any accepted form
  const w = item.win;
  for (const [v] of traps) ok(id + ' trap ' + v + ' clear of answer', Math.abs(v - item.ans) > 2 * w && !(item.also || []).some(a => Math.abs(v - a) <= 2 * w), [v, item.ans, w]);
  for (let i = 0; i < traps.length; i++) for (let j = i + 1; j < traps.length; j++) ok(id + ' traps distinct', Math.abs(traps[i][0] - traps[j][0]) > 2 * w, [traps[i][0], traps[j][0]]);
  for (const [v] of traps) if (item.ans >= 1) ok(id + ' trap not ≤ 1 (proportion reading)', !(v > 0 && v <= 1) || item.kind !== 'pct', v);
}
const pctFrom = (a, b, g) => { const ex = 100 * area(a, b, g); const tz = x => x === Infinity ? 1 : x === -Infinity ? 0 : tabPhi((x - g.m) / g.s); return pctItem(ex, 100 * (tz(b) - tz(a))); };
const cutFrom = (p, g) => { const ex = g.m + g.s * invPhi(p); return hItem(ex, tabInv(p).map(z => g.m + g.s * z)); };
const BANK = []; const add = (id, item, traps = [], kind = 'num') => { item.kind = item.kind || kind; checkTraps(id, item, traps); BANK.push({ id, item, traps }); return item; };
const show = it => `${it.ans}${it.win !== 0.06 && it.win !== 0.006 ? ' (± ' + it.win + ')' : ''}`;

// ======== 4. Lesson items (A7)
const z = (x, g) => (x - g.m) / g.s;
// Lesson 1
add('z-pct', exactItem(75), [[25, 'percentile-side']]);
add('z-pct3', exactItem(80), [[90, 'percentile-not-subtracted'], [100, 'percentile-added']]);
add('z-z1', zItem(z(172.5, W)), [[11.2, 'z-no-divide'], [-1.6, 'z-sign'], [r(11.2 / 7.5, 2), 'z-wrong-sd']]);
add('z-z2', zItem(z(180, M)), [[4.7, 'z-no-divide'], [-0.63, 'z-sign'], [r(z(180, W), 2), 'z-wrong-group']]);
add('z-neg', zItem(z(150.8, W)), [[1.5, 'z-sign'], [-10.5, 'z-no-divide'], [-1.4, 'z-wrong-sd']]);
add('z-back', exactItem(r(175.3 + 1.2 * 7.5, 1)), [[176.5, 'z-as-units'], [166.3, 'z-sign']]);
add('z-compare2.w', zItem(z(149.8, W)), [[1.64, 'z-sign'], [-11.5, 'z-no-divide']]);
add('z-compare2.m', zItem(z(162.8, M)), [[1.67, 'z-sign'], [-12.5, 'z-no-divide']]);
add('z-shift.mean', exactItem(75.3), [[275.3, 'shift-wrong-way']]);
add('z-shift.sd', exactItem(7.5), [[-92.5, 'shift-spread'], [107.5, 'shift-spread']]);
add('z-scale.mean', { ...zItem(161.3 / 2.54), win: 0.006 }, [[r(161.3 * 2.54, 2), 'convert-wrong-way']]);
add('z-scale.sd', zItem(7 / 2.54), [[r(7 * 2.54, 2), 'convert-wrong-way'], [7, 'scale-center-only']]);
add('kc-z-1', exactItem(10), [[90, 'percentile-side']]);
add('kc-z-2', zItem(z(168.55, M)), [[-6.75, 'z-no-divide'], [0.9, 'z-sign']]);
add('kc-z-3.mean', exactItem(1753), [[175.3, 'scale-center-only']]);
add('kc-z-3.sd', exactItem(75), [[7.5, 'scale-center-only']]);
// Lesson 2 (empirical-rule items also accept the exact normal area: item.also)
add('c-area', exactItem(50), [[75, 'percentile-not-subtracted']]);
add('c-height', { ...exactItem(r(50 / 9.6, 2)), exact: 50 / 9.6, win: 0.006 }, [[50, 'height-as-proportion'], [480, 'area-times-width']]);
add('c-params.mu', exactItem(175.3), [[167.8, 'sd-as-width']]);
add('c-params.sd', exactItem(7.5), [[15, 'sd-as-width']]);
add('c-band.lo', exactItem(154.3), [[147.3, 'rule-wrong-band']]);
add('c-band.hi', exactItem(168.3), [[175.3, 'rule-wrong-band']]);
const ruleItem = (v, ex) => ({ ans: v, exact: v, win: 0.06, also: [r(ex, 1)] });
add('c-tail', ruleItem(2.5, 100 * area(190.3, Infinity, M)), [[5, 'rule-no-halve'], [97.5, 'rule-side']], 'pct');
add('c-between', ruleItem(81.5, 100 * area(147.3, 168.3, W)), [[68, 'rule-wrong-band'], [95, 'rule-wrong-band'], [163, 'rule-added']], 'pct');
add('c-rule16', ruleItem(16, 100 * area(-Infinity, 167.8, M)), [[32, 'rule-no-halve'], [84, 'rule-side'], [34, 'rule-wrong-band']], 'pct');
add('kc-c-1', ruleItem(95, 100 * area(160.3, 190.3, M)), [[68, 'rule-wrong-band'], [47.5, 'rule-wrong-band']], 'pct');
add('kc-c-3', exactItem(58), [[42, 'area-side']]);
// Lesson 3
const nBelow = add('n-below', pctFrom(-Infinity, 165, W), [[r(100 * area(165, Infinity, W), 1), 'wrong-tail']], 'pct');
const nAbove = add('n-above', pctFrom(185, Infinity, M), [[r(100 * cdf(185, M), 1), 'wrong-tail']], 'pct');
const nBetween = add('n-between', pctFrom(165, 175, M), [[r(100 * cdf(175, M), 1), 'between-not-subtracted'], [r(100 * cdf(165, M), 1), 'between-not-subtracted'], [r(100 * (cdf(175, M) + cdf(165, M)), 1), 'between-added']], 'pct');
const nBetween2 = add('n-between2', pctFrom(175, 185, M), [[r(100 * cdf(185, M), 1), 'between-not-subtracted'], [r(100 * (cdf(185, M) + cdf(175, M)), 1), 'between-added']], 'pct');
const nWomenM = add('n-women-m', pctFrom(165, 175, W), [[r(100 * cdf(175, W), 1), 'between-not-subtracted'], [r(100 * (1 - cdf(165, W)), 1), 'wrong-tail']], 'pct');
add('n-tall10', cutFrom(0.90, M), [[r(175.3 + 7.5 * invPhi(0.10), 1), 'inverse-wrong-tail'], [1.28, 'z-not-converted'], [r(175.3 + 1.28, 2), 'z-as-units']]);
add('n-short5', cutFrom(0.05, W), [[r(161.3 + 7 * invPhi(0.95), 1), 'inverse-wrong-tail'], [-1.64, 'z-not-converted']]);
add('n-middle.lo', cutFrom(0.05, M), [[r(175.3 + 7.5 * invPhi(0.10), 1), 'inverse-two-tail']]);
add('n-middle.hi', cutFrom(0.95, M), [[r(175.3 + 7.5 * invPhi(0.90), 1), 'inverse-two-tail']]);
const wS = 100 * shares(W)[0], mS = 100 * shares(M)[0];
// n-mix: from the two 1-dp percents the student found (70.1 and 8.5) or exact; window covers both
const mixEx = 0.4 * wS + 0.6 * mS, mixRd = 0.4 * r(wS, 1) + 0.6 * r(mS, 1);
add('n-mix', { ans: r(mixEx, 1), exact: mixEx, win: r(Math.max(0.06, Math.abs(mixEx - mixRd) + 0.06), 2), kind: 'pct' }, [[r((wS + mS) / 2, 1), 'mix-unweighted'], [r(wS + mS, 1), 'mix-added'], [r(0.6 * wS + 0.4 * mS, 1), 'mix-wrong-weights']]);
const bikesS = 40 * TWO[0];
add('n-bikes', { ans: r(bikesS, 1), exact: bikesS, win: 0.06 }, [[r(TWO[0] * 100, 1), 'count-not-scaled'], [r(40 * shares(W)[0], 1), 'mix-one-group']]);
const ORDER2 = largestRemainder(TWO, 40), ORDER1 = largestRemainder(shares(ONE), 40);
BANDS.forEach(([b], i) => add('n-round.' + b, exactItem(ORDER2[i], 0.06), Math.round(40 * TWO[i]) !== ORDER2[i] ? [[Math.round(40 * TWO[i]), 'round-each']] : []));
ok('two-curve order sums to 40', S.sum(ORDER2) === 40 && S.sum(ORDER1) === 40);
const plainRound2 = TWO.map(p => Math.round(40 * p)), plainRound1 = shares(ONE).map(p => Math.round(40 * p));
add('kc-n-1', pctFrom(170, Infinity, W), [[r(100 * cdf(170, W), 1), 'wrong-tail']], 'pct');
add('kc-n-2', pctFrom(155, 165, W), [[r(100 * cdf(165, W), 1), 'between-not-subtracted']], 'pct');
add('kc-n-3', cutFrom(0.25, M), [[r(175.3 + 7.5 * invPhi(0.75), 1), 'inverse-wrong-tail'], [-0.67, 'z-not-converted']]);

// ======== 5. The season sample (Lesson 4): 400 women, 600 men, every fifth ticket's 1st and 2nd are women
function season(seed) { const rnd = S.seeded(seed); const g = () => { const u = Math.max(1e-12, rnd()), v = rnd(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); };
  const a = []; for (let i = 0; i < 1000; i++) { const woman = i % 5 < 2; a.push({ group: woman ? 'W' : 'M', h: r((woman ? W.m + W.s * g() : M.m + M.s * g()), 1) }); } return a; }
const within = (a, k) => { const m = S.mean(a), s = S.sampleSd(a); return a.filter(x => x >= m - k * s && x <= m + k * s).length; };
const npp = a => { const s = S.sorted(a), n = s.length; return s.map((y, i) => ({ z: invPhi((i + 1 - 0.375) / (n + 0.25)), y })); };   // Blom plotting positions
const nppR = a => { const p = npp(a); return S.pearson(p.map(q => q.z), p.map(q => q.y)); };
const bandCounts = a => BANDS.map(([, lo, hi]) => a.filter(x => x >= lo && x < hi).length);
// r of plain normal samples of 1000 (seeds 10001–10200): the 5th percentile
const rN = []; for (let s = 10001; s <= 10200; s++) { const rnd = S.seeded(s); const g = () => { const u = Math.max(1e-12, rnd()), v = rnd(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }; rN.push(nppR(Array.from({ length: 1000 }, () => r(169.7 + 10 * g(), 1)))); }
rN.sort((a, b) => a - b); const R5 = rN[9];
function criteria(d) { const a = d.map(x => x.h), w = d.filter(x => x.group === 'W').map(x => x.h), m = d.filter(x => x.group === 'M').map(x => x.h);
  const h = S.histogram(a, 135, 215, 5).map(b => b.count), peaks = h.filter((x, i) => x > (h[i - 1] ?? -1) && x >= (h[i + 1] ?? -1)).length;
  const p = npp(a), L = S.regression(p.map(q => q.z), p.map(q => q.y)), res = p.map(q => q.y - (L.intercept + L.slope * q.z));
  const sz = bandCounts(a).map(x => x / 1000), dTwo = sz.reduce((s, x, i) => s + Math.abs(x - TWO[i]), 0), dOne = sz.reduce((s, x, i) => s + Math.abs(x - shares(ONE)[i]), 0);
  return { rule: within(a, 1) <= 665 && within(a, 2) >= 955 && within(w, 1) >= 268 && within(w, 1) <= 276 && within(m, 1) >= 402 && within(m, 1) <= 414,
    onePeak: peaks === 1, bend: nppR(a) < R5 && nppR(a) < nppR(w) && nppR(a) < nppR(m), lightTails: S.mean(res.slice(0, 50)) > 0 && S.mean(res.slice(-50)) < 0,
    twoCloser: dTwo < dOne, fit: Math.abs(S.mean(a) - 169.7) <= 0.2 && Math.abs(S.sampleSd(a) - 10) <= 0.2 }; }
const tallyC = {}; let SEED = null, all = 0;
for (let s = 1; s <= 400; s++) { const c = criteria(season(s)); for (const k in c) tallyC[k] = (tallyC[k] || 0) + (c[k] ? 1 : 0); if (Object.values(c).every(Boolean)) { all++; if (!SEED) SEED = s; } }
ok('seed rule picks seed 6', SEED === 6, SEED);
const D = season(SEED), A = D.map(x => x.h), AW = D.filter(x => x.group === 'W').map(x => x.h), AM = D.filter(x => x.group === 'M').map(x => x.h);
const sm = S.mean(A), ss = S.sampleSd(A);
const bounds = k => [r(r(sm, 2) - k * r(ss, 2), 2), r(r(sm, 2) + k * r(ss, 2), 2)];   // the bench shows mean and SD to 2 dp and counts with these bounds
ok('2-dp bounds count the same customers as exact bounds', [1, 2, 3].every(k => { const [lo, hi] = bounds(k); return A.filter(x => x >= lo && x <= hi).length === within(A, k); }));
ok('no height sits on a 2-dp bound', [1, 2, 3].every(k => bounds(k).every(b => !A.includes(b))), [1, 2, 3].map(bounds));
const W1 = within(A, 1), W2 = within(A, 2), W3 = within(A, 3);
add('k-bounds.lo', { ...exactItem(bounds(1)[0]), win: 0.006 }, [[r(sm - 1, 2), 'sd-as-units']]);
add('k-bounds.hi', { ...exactItem(bounds(1)[1]), win: 0.006 }, [[r(sm + 1, 2), 'sd-as-units']]);
add('k-within1', { ...exactItem(W1 / 10), kind: 'pct' }, [[68, 'rule-on-any-data'], [W1, 'count-not-percent']]);
add('k-within2', { ...exactItem(W2 / 10), kind: 'pct' }, [[95, 'rule-on-any-data'], [W2, 'count-not-percent']]);
const oneL = pctFrom(175, 185, ONE);
add('k-one-l', oneL, [[r(100 * TWO[2], 1), 'model-swap'], [r(100 * cdf(185, ONE), 1), 'between-not-subtracted']], 'pct');
BANDS.forEach(([b], i) => { if (b === 'M' || b === 'L') add('k-bikes.' + b, exactItem(ORDER1[i]), [[ORDER2[i], 'model-swap']]); });
const sampleCounts = bandCounts(A);

// ======== 6. Practice sheets (8 of each)
const PR = {};
PR.zscore = [[W, 1.3], [M, -0.8], [W, -1.2], [M, 1.6], [W, 0.7], [M, -1.4], [W, 2.1], [M, 0.4]].map(([g, k]) => ({ g, x: r(g.m + k * g.s, 2) }));
PR.zscore.forEach((q, i) => { const o = q.g === W ? M : W; q.item = add('p-z-score.' + (i + 1), zItem(z(q.x, q.g)), [[r(q.x - q.g.m, 2), 'z-no-divide'], [r(-z(q.x, q.g), 2), 'z-sign'], [r(z(q.x, o), 2), 'z-wrong-group']]); });
const TF = { 'm': [x => x / 100, s => s / 100, 'convert to metres (÷ 100)'], 'w140': [x => x - 140, s => s, 'read from the 140 cm line (− 140)'], 'w120': [x => x - 120, s => s, 'read from the 120 cm line (− 120)'], 'in': [x => x / 2.54, s => s / 2.54, 'convert to inches (÷ 2.54)'], 'w100': [x => x - 100, s => s, 'read from the 100 cm line (− 100)'], 'w150': [x => x - 150, s => s, 'read from the 150 cm line (− 150)'], 'mm': [x => x * 10, s => s * 10, 'convert to millimetres (× 10)'] };
PR.units = [[W, 'in'], [M, 'w100'], [M, 'mm'], [W, 'w150'], [M, 'in'], [W, 'mm'], [W, 'w100'], [M, 'w150']].map(([g, t], i) => { const [fm, fs] = TF[t]; const scale = t === 'in' || t === 'mm';
  const mean = add('p-z-units.' + (i + 1) + '.mean', scale ? zItem(fm(g.m)) : exactItem(r(fm(g.m), 2)), []);
  const sd = add('p-z-units.' + (i + 1) + '.sd', scale ? zItem(fs(g.s)) : exactItem(g.s), scale ? [[g.s, 'scale-center-only']] : [[r(fm(g.s), 2), 'shift-spread']]); return { g, t, mean, sd }; });
const RULE = { '-3': -49.85, '-2': -47.5, '-1': -34, '0': 0, '1': 34, '2': 47.5, '3': 49.85, '-Infinity': -50, 'Infinity': 50 };
const rulePct = (a, b) => r(RULE[String(b)] - RULE[String(a)], 2);
PR.rule = [[W, -1, 1], [M, -2, 2], [W, 0, 2], [M, -1, 2], [W, 1, Infinity], [M, -Infinity, -2], [W, -3, 1], [M, 2, 3]].map(([g, a, b], i) => {
  const lo = a === -Infinity ? null : r(g.m + a * g.s, 1), hi = b === Infinity ? null : r(g.m + b * g.s, 1), v = rulePct(a, b);
  const traps = []; if (a !== -Infinity && b !== Infinity && a < 0 && b > 0) traps.push([rulePct(0, b) + rulePct(0, -a) === v ? 0 : 0, 'none']); const t2 = []; 
  if (a === -Infinity || b === Infinity) { t2.push([r(100 - v, 2), 'rule-side']); t2.push([r(2 * v, 2), 'rule-no-halve']); }
  return { g, a, b, lo, hi, item: add('p-c-rule.' + (i + 1), { ans: v, exact: v, win: 0.06, also: [r(100 * area(lo ?? -Infinity, hi ?? Infinity, g), 1)], kind: 'pct' }, t2) }; });
PR.params = [[150, 162], [163, 177], [140, 156], [158, 168], [171, 189], [146, 160], [165, 175], [152, 170]].map(([a, b], i) => ({ a, b, mu: add('p-c-params.' + (i + 1) + '.mu', exactItem((a + b) / 2), []), sd: add('p-c-params.' + (i + 1) + '.sd', exactItem((b - a) / 2), [[b - a, 'sd-as-width']]) }));
PR.area = [[W, -Infinity, 160], [W, 160, 170], [M, 170, 180], [M, 180, Infinity], [W, 170, Infinity], [M, -Infinity, 170], [M, 180, 190], [W, 150, 160]].map(([g, a, b], i) => {
  const it = pctFrom(a, b, g), traps = [];
  if (a === -Infinity) traps.push([r(100 * (1 - cdf(b, g)), 1), 'wrong-tail']); else if (b === Infinity) traps.push([r(100 * cdf(a, g), 1), 'wrong-tail']); else { traps.push([r(100 * cdf(b, g), 1), 'between-not-subtracted']); traps.push([r(100 * (cdf(a, g) + cdf(b, g)), 1), 'between-added']); }
  return { g, a, b, item: add('p-n-area.' + (i + 1), it, traps, 'pct') }; });
PR.cut = [[W, 'top', 10], [M, 'bottom', 10], [W, 'top', 5], [M, 'bottom', 5], [W, 'bottom', 25], [M, 'top', 25], [W, 'top', 20], [M, 'bottom', 20]].map(([g, side, p], i) => {
  const q = side === 'top' ? 1 - p / 100 : p / 100, it = cutFrom(q, g);
  return { g, side, p, item: add('p-n-cutoff.' + (i + 1), it, [[r(g.m + g.s * invPhi(1 - q), 1), 'inverse-wrong-tail'], [r(invPhi(q), 2), 'z-not-converted']]) }; });
PR.krule = [[200, 136, 190, 200], [200, 150, 186, 197], [200, 118, 193, 200], [400, 271, 381, 399], [400, 236, 392, 400], [500, 372, 468, 491], [250, 171, 238, 250], [250, 141, 245, 250]].map(([n, a, b, c], i) => {
  const p = [a, b, c].map(x => r(100 * x / n, 2)); const verdict = (Math.abs(p[0] - 68) <= 2.5 && Math.abs(p[1] - 95) <= 2) ? 'close to normal' : p[0] < 68 ? 'too few near the middle' : 'too many near the middle';
  p.forEach((v, j) => add('p-k-rule.' + (i + 1) + '.' + (j + 1), { ...exactItem(v), kind: 'pct' }, [[[a, b, c][j], 'count-not-percent']])); return { n, counts: [a, b, c], p, verdict }; });
// NPP practice: generated samples of 120, each built to one shape; the script checks its label with skewness and kurtosis
const moments = a => { const m = S.mean(a), sd = Math.sqrt(S.mean(a.map(x => (x - m) ** 2))); return { skew: S.mean(a.map(x => ((x - m) / sd) ** 3)), kurt: S.mean(a.map(x => ((x - m) / sd) ** 4)) }; };
const GEN = { 'straight': g => 170 + 8 * g.n(), 'skewed right': g => 1 + Math.exp(0.7 * g.n()) * 1.5, 'skewed left': g => 60 - Math.exp(0.7 * g.n()) * 4, 'shorter tails than normal (S-shape)': g => 150 + 40 * g.u(), 'longer tails than normal': g => 170 + 6 * g.n() / Math.sqrt(Math.max(0.05, g.u())) * 0.6 };
const label = m => m.skew > 0.8 ? 'skewed right' : m.skew < -0.8 ? 'skewed left' : m.kurt < 2.3 ? 'shorter tails than normal (S-shape)' : m.kurt > 4.5 ? 'longer tails than normal' : Math.abs(m.skew) < 0.3 && m.kurt > 2.6 && m.kurt < 3.5 ? 'straight' : 'unclear';
PR.npp = ['skewed right', 'straight', 'shorter tails than normal (S-shape)', 'skewed left', 'straight', 'longer tails than normal', 'skewed right', 'shorter tails than normal (S-shape)'].map((shape, i) => {
  const make = seed => { const rnd = S.seeded(seed), g = { u: () => rnd(), n: () => { const u = Math.max(1e-12, rnd()), v = rnd(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); } }; return Array.from({ length: 120 }, () => r(GEN[shape](g), 1)); };
  let seed = 200 + 10 * i; while (label(moments(make(seed))) !== shape && seed < 200 + 10 * i + 9) seed++;   // the first seed in the sheet's block of ten that shows its shape
  const m = moments(make(seed)); ok('p-k-npp sheet ' + (i + 1) + ' reads as ' + shape, label(m) === shape, [seed, r(m.skew, 2), r(m.kurt, 2)]); return { shape, seed, skew: r(m.skew, 2), kurt: r(m.kurt, 2) }; });
// the final's f-k-npp rounds: same generator, blocks of ten from 300
const nppFinal = ['skewed right', 'straight', 'shorter tails than normal (S-shape)', 'skewed left'].map((shape, i) => {
  const make = seed => { const rnd = S.seeded(seed), g = { u: () => rnd(), n: () => { const u = Math.max(1e-12, rnd()), v = rnd(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); } }; return Array.from({ length: 120 }, () => r(GEN[shape](g), 1)); };
  let seed = 300 + 10 * i; while (label(moments(make(seed))) !== shape && seed < 300 + 10 * i + 9) seed++;
  const m = moments(make(seed)); ok('f-k-npp round ' + 'ABCD'[i] + ' reads as ' + shape, label(m) === shape, [seed, r(m.skew, 2), r(m.kurt, 2)]); return { shape, seed, skew: r(m.skew, 2), kurt: r(m.kurt, 2) }; });

// ======== 7. Final rounds A–D (numbers only; choice items are in A7)
const F = {};
F.pct = [['women', 85, 'at or below', 85, 15], ['men', 15, 'taller than', 85, 15], ['women', 95, 'at or below', 95, 5], ['men', 90, 'taller than', 10, 90]];
F.pct.forEach(([, , , a, t], i) => add('f-z-pct.' + 'ABCD'[i], exactItem(a), [[t, 'percentile-side']]));
F.score = [[W, 175.0], [M, 166.6], [W, 157.1], [M, 186.55]].map(([g, x], i) => { const o = g === W ? M : W; return { g, x, item: add('f-z-score.' + 'ABCD'[i], zItem(z(x, g)), [[r(x - g.m, 2), 'z-no-divide'], [r(-z(x, g), 2), 'z-sign'], [r(z(x, o), 2), 'z-wrong-group']]) }; });
F.compare = [[170.4, 184.3], [152.9, 163.3], [175.3, 189.55], [156.4, 167.05]].map(([xw, xm]) => { const zw = z(xw, W), zm = z(xm, M); return { xw, xm, zw: r(zw, 2), zm: r(zm, 2), more: Math.abs(zw) > Math.abs(zm) ? 'the woman' : 'the man' }; });
ok('f-z-compare rounds alternate and |z| differ by ≥ 0.07', F.compare.map(c => c.more).join() === 'the woman,the man,the woman,the man' && F.compare.every(c => Math.abs(Math.abs(c.zw) - Math.abs(c.zm)) >= 0.07), F.compare);
F.units = [[M, 'm'], [W, 'w140'], [M, 'w120'], [W, 'm']].map(([g, t], i) => { const [fm, fs] = TF[t], scale = t === 'm';
  const sc = v => ({ ans: r(v, 3), exact: v, win: 0.0006 });
  return { g, t, mean: add('f-z-units.' + 'ABCD'[i] + '.mean', scale ? sc(fm(g.m)) : exactItem(r(fm(g.m), 2)), scale ? [[r(g.m * 100, 3), 'convert-wrong-way']] : []), sd: add('f-z-units.' + 'ABCD'[i] + '.sd', scale ? sc(fs(g.s)) : exactItem(g.s), scale ? [[g.s, 'scale-center-only']] : [[r(fm(g.s), 2), 'shift-spread']]) }; });
F.area = [['men', 25, 75, 170.1, 180.2], ['women', 10, 90, 152.5, 170.2], ['men', 5, 95, 162.8, 187.4], ['women', 15, 85, 153.9, 168.4]];
F.area.forEach(([, a, b], i) => add('f-c-area.' + 'ABCD'[i], exactItem(b - a), [[b, 'percentile-not-subtracted']]));
F.params = [[150, 166], [162, 174], [171, 185], [145, 163]].map(([a, b], i) => ({ a, b, mu: add('f-c-params.' + 'ABCD'[i] + '.mu', exactItem((a + b) / 2), []), sd: add('f-c-params.' + 'ABCD'[i] + '.sd', exactItem((b - a) / 2), [[b - a, 'sd-as-width']]) }));
F.rule = [[M, 1, Infinity, [[32, 'rule-no-halve'], [84, 'rule-side']]], [M, -2, 1, [[68, 'rule-wrong-band'], [95, 'rule-wrong-band']]], [W, -Infinity, -2, [[5, 'rule-no-halve'], [97.5, 'rule-side']]], [M, 0, 3, [[99.7, 'rule-no-halve'], [47.5, 'rule-wrong-band']]]].map(([g, a, b, tr], i) => {
  const lo = a === -Infinity ? null : r(g.m + a * g.s, 1), hi = b === Infinity ? null : r(g.m + b * g.s, 1), v = rulePct(a, b);
  return { g, lo, hi, item: add('f-c-rule.' + 'ABCD'[i], { ans: v, exact: v, win: 0.06, also: [r(100 * area(lo ?? -Infinity, hi ?? Infinity, g), 1)], kind: 'pct' }, tr) }; });
F.below = [[W, -Infinity, 158], [M, -Infinity, 168], [W, 166, Infinity], [M, 182, Infinity]].map(([g, a, b], i) => ({ g, a, b, item: add('f-n-below.' + 'ABCD'[i], pctFrom(a, b, g), [[r(100 * (a === -Infinity ? 1 - cdf(b, g) : cdf(a, g)), 1), 'wrong-tail']], 'pct') }));
F.between = [[W, 155, 168], [M, 170, 182], [W, 152, 162], [M, 165, 180]].map(([g, a, b], i) => ({ g, a, b, item: add('f-n-between.' + 'ABCD'[i], pctFrom(a, b, g), [[r(100 * cdf(b, g), 1), 'between-not-subtracted'], [r(100 * (cdf(a, g) + cdf(b, g)), 1), 'between-added']], 'pct') }));
F.cut = [[M, 'top', 15], [W, 'bottom', 10], [M, 'bottom', 30], [W, 'top', 25]].map(([g, side, p], i) => { const q = side === 'top' ? 1 - p / 100 : p / 100;
  return { g, side, p, item: add('f-n-cutoff.' + 'ABCD'[i], cutFrom(q, g), [[r(g.m + g.s * invPhi(1 - q), 1), 'inverse-wrong-tail'], [r(invPhi(q), 2), 'z-not-converted']]) }; });
// f-n-context: a partner shop's mix; percents shown to 1 dp from the model; answer from the shown percents (by hand)
F.context = [['taller than 180 cm', 180, Infinity, 0.45], ['shorter than 160 cm', -Infinity, 160, 0.7], ['from 170 to 180 cm', 170, 180, 0.55], ['taller than 175 cm', 175, Infinity, 0.65]].map(([txt, a, b, pm], i) => {
  const w = r(100 * area(a, b, W), 1), m = r(100 * area(a, b, M), 1), v = r(pm * m + (1 - pm) * w, 2);
  return { txt, pm, w, m, item: add('f-n-context.' + 'ABCD'[i], { ans: v, exact: v, win: 0.06, kind: 'pct' }, [[r((w + m) / 2, 2), 'mix-unweighted'], [r((1 - pm) * m + pm * w, 2), 'mix-wrong-weights'], [r(w + m, 2), 'mix-added']].filter(([x]) => Math.abs(x - v) > 0.12)) }; });
ok('f-n-context: every round keeps all three traps', F.context.every(c => BANK.find(b => b.item === c.item).traps.length === 3));

const famOf = id => id.replace(/^(kc-|p-|f-)/, '').split(/[.-]/)[0];
const finals = BANK.filter(b => b.id.startsWith('f-')), others = BANK.filter(b => !b.id.startsWith('f-'));
for (const f of finals) if (!/^f-(z-pct|c-area|c-params|c-rule)/.test(f.id)) ok(f.id + ' is a new number (not a lesson or practice answer)', !others.some(o => Math.abs(o.item.ans - f.item.ans) < 1e-9 && o.item.ans !== 7 && o.item.ans !== 7.5 && o.item.ans !== 75), f.item.ans);
// ======== 8. Report
out('Normal engine vs NIST: ' + NIST.length + ' table values, both signs, and 8 inverse values checked.');
out('Pooled curve: mean ' + mixMean + ' = 169.7, variance ' + Number(mixVar) + ', SD ' + pooledSd.toFixed(4) + '; one peak at ' + peakAt.toFixed(2) + ' cm; within 1, 2, 3 SD: ' + [1, 2, 3].map(k => (100 * mixWithin(k)).toFixed(2) + '%').join(', '));
out('Pooled percentiles (1, 5, 25, 50, 75, 95, 99) vs one curve N(169.7, 10.02): ' + [0.01, 0.05, 0.25, 0.5, 0.75, 0.95, 0.99].map(p => `${r(mixQ(p), 2)}/${r(169.7 + pooledSd * invPhi(p), 2)}`).join(' '));
out('Model − CDC percentiles, women (cm): ' + devW.map(d => r(d, 2)).join(' ') + ' | men: ' + devM.map(d => r(d, 2)).join(' '));
out('Model − CDC percentiles in inches [p, women, men]: ' + JSON.stringify(inchDev));
out('Model percentiles 10th/90th: women ' + r(modelP(W, 10), 1) + '/' + r(modelP(W, 90), 1) + ', men ' + r(modelP(M, 10), 1) + '/' + r(modelP(M, 90), 1));
out('Inches: women ' + (161.3 / 2.54).toFixed(4) + ' SD ' + (7 / 2.54).toFixed(4) + '; men ' + (175.3 / 2.54).toFixed(4) + ' SD ' + (7.5 / 2.54).toFixed(4));
out('Size shares (%) S/M/L/XL: women ' + shares(W).map(x => (100 * x).toFixed(2)).join('/') + ' | men ' + shares(M).map(x => (100 * x).toFixed(2)).join('/') + ' | two curves 40/60 ' + TWO.map(x => (100 * x).toFixed(2)).join('/') + ' | one curve N(169.7, 10.0) ' + shares(ONE).map(x => (100 * x).toFixed(2)).join('/'));
out('Bikes of 40, exact: two curves ' + TWO.map(x => (40 * x).toFixed(2)).join('/') + ' → largest remainder ' + ORDER2.join('/') + ' (plain rounding ' + plainRound2.join('/') + ', sum ' + S.sum(plainRound2) + ') | one curve ' + shares(ONE).map(x => (40 * x).toFixed(2)).join('/') + ' → ' + ORDER1.join('/') + ' (plain rounding ' + plainRound1.join('/') + ', sum ' + S.sum(plainRound1) + ')');
out('Seed rule over seeds 1–400 (n = 1000 each): ' + JSON.stringify(tallyC) + '; all six: ' + all + '; first: seed ' + SEED + '. Normal n=1000 NPP r, 5th percentile of 200: ' + R5.toFixed(5));
out(`Season (seed ${SEED}): n ${A.length} (women ${AW.length}, men ${AM.length}); mean ${sm.toFixed(2)}, SD ${ss.toFixed(2)}, median ${S.median(A)}, min ${Math.min(...A)}, max ${Math.max(...A)}, sum ${r(S.sum(A), 1)}`);
out(`  women: mean ${S.mean(AW).toFixed(2)}, SD ${S.sampleSd(AW).toFixed(2)}; men: mean ${S.mean(AM).toFixed(2)}, SD ${S.sampleSd(AM).toFixed(2)}`);
out(`  shown mean ${r(sm, 2)}, SD ${r(ss, 2)}; within 1, 2, 3 SD: all ${W1}, ${W2}, ${W3} of 1000; women ${[1, 2, 3].map(k => within(AW, k)).join(', ')} of 400; men ${[1, 2, 3].map(k => within(AM, k)).join(', ')} of 600; bounds ${[1, 2, 3].map(k => bounds(k).join(' to ')).join(' | ')}`);
out(`  NPP r: all ${nppR(A).toFixed(5)}, women ${nppR(AW).toFixed(5)}, men ${nppR(AM).toFixed(5)}`);
{ const p = npp(A), L = S.regression(p.map(q => q.z), p.map(q => q.y)), res = p.map(q => q.y - (L.intercept + L.slope * q.z)); const band = (lo, hi) => r(S.mean(res.filter((_, i) => p[i].z >= lo && p[i].z < hi)), 2);
  out(`  NPP line: height = ${L.intercept.toFixed(2)} + ${L.slope.toFixed(2)} z; mean distance from the line by z band (< −2, −2 to −1, −1 to 0, 0 to 1, 1 to 2, ≥ 2): ${[[-9, -2], [-2, -1], [-1, 0], [0, 1], [1, 2], [2, 9]].map(([a, b]) => band(a, b)).join(', ')} cm`); }
out('  bins of 5 cm from 135: ' + S.histogram(A, 135, 215, 5).map(b => b.count).join(' ') + ' | bins of 2 cm from 136: ' + S.histogram(A, 136, 214, 2).map(b => b.count).join(' '));
out('  size counts S/M/L/XL: ' + sampleCounts.join('/') + ' (expected two curves ' + TWO.map(x => (1000 * x).toFixed(0)).join('/') + ', one curve ' + shares(ONE).map(x => (1000 * x).toFixed(0)).join('/') + ')');
out('Lesson, practice and final numeric items (id: answer ± window; table; also; traps):');
for (const { id, item, traps } of BANK) out(`  ${id}: ${item.ans} ± ${item.win}${item.table !== undefined ? '; table ' + JSON.stringify(Array.isArray(item.table) ? item.table.map(t => r(t, 2)) : r(item.table, 2)) : ''}${item.also ? '; also ' + item.also.join(', ') : ''}${traps.length ? '; traps ' + traps.map(([v, c]) => v + ' ' + c).join(', ') : ''}`);
out('Practice z-score heights: ' + PR.zscore.map(q => q.g.name + ' ' + q.x).join(' | '));
out('Practice rule intervals: ' + PR.rule.map(q => `${q.g.name} ${q.lo ?? '−∞'} to ${q.hi ?? '∞'} → ${q.item.ans} (exact ${q.item.also[0]})`).join(' | '));
out('Practice k-rule: ' + PR.krule.map(q => `n ${q.n}: ${q.counts.join('/')} → ${q.p.join('/')}% ${q.verdict}`).join(' | '));
out('Practice NPP sheets: ' + PR.npp.map(q => `${q.shape} (seed ${q.seed}, skew ${q.skew}, kurtosis ${q.kurt})`).join(' | '));
out('Final NPP rounds: ' + nppFinal.map((q, i) => `${'ABCD'[i]} ${q.shape} (seed ${q.seed}, skew ${q.skew}, kurtosis ${q.kurt})`).join(' | '));
out('Final compare: ' + F.compare.map(c => `W ${c.xw} z ${c.zw}, M ${c.xm} z ${c.zm} → ${c.more}`).join(' | '));
out('Final rule: ' + F.rule.map(q => `${q.g.name} ${q.lo ?? '−∞'} to ${q.hi ?? '∞'}`).join(' | '));
out('Final context: ' + F.context.map(c => `${c.txt}, men ${r(100 * c.pm, 0)}%: women ${c.w}%, men ${c.m}% → ${c.item.ans}`).join(' | '));
if (process.argv.includes('--values')) { out('Season heights in ticket order (W,W,M,M,M repeating):'); for (let i = 0; i < 1000; i += 20) out('  ' + A.slice(i, i + 20).join(', ')); }
out(`Checks: ${pass} passed, ${fail} failed.`);
process.exit(fail ? 1 : 0);
```

### A10.2 The script's output

```
Normal engine vs NIST: 15 table values, both signs, and 8 inverse values checked.
Pooled curve: mean 169.7 = 169.7, variance 100.39, SD 10.0195; one peak at 172.63 cm; within 1, 2, 3 SD: 65.70%, 96.43%, 99.93%
Pooled percentiles (1, 5, 25, 50, 75, 95, 99) vs one curve N(169.7, 10.02): 147.56/146.39 153.17/153.22 162.38/162.94 169.97/169.7 177.04/176.46 185.68/186.18 191.26/193.01
Model − CDC percentiles, women (cm): -0.01 -0.17 0.14 0.18 0 0.02 0.16 0.07 0.31 | men: 0.16 -0.11 -0.07 0.14 -0.1 0.16 0.17 0.21 0.24
Model − CDC percentiles in inches [p, women, men]: [[5,-0.03,0.06],[25,0.05,0.02],[50,0,-0.08],[75,0.06,0.01],[95,0.14,0.07]]
Model percentiles 10th/90th: women 152.3/170.3, men 165.7/184.9
Inches: women 63.5039 SD 2.7559; men 69.0157 SD 2.9528
Size shares (%) S/M/L/XL: women 70.14/27.34/2.48/0.04 | men 8.48/39.92/41.80/9.79 | two curves 40/60 33.15/34.89/26.07/5.89 | one curve N(169.7, 10.0) 31.92/38.28/23.50/6.30
Bikes of 40, exact: two curves 13.26/13.96/10.43/2.36 → largest remainder 13/14/11/2 (plain rounding 13/14/10/2, sum 39) | one curve 12.77/15.31/9.40/2.52 → 13/15/9/3 (plain rounding 13/15/9/3, sum 40)
Seed rule over seeds 1–400 (n = 1000 each): {"rule":90,"onePeak":284,"bend":218,"lightTails":370,"twoCloser":360,"fit":167}; all six: 14; first: seed 6. Normal n=1000 NPP r, 5th percentile of 200: 0.99842
Season (seed 6): n 1000 (women 400, men 600); mean 169.75, SD 9.92, median 170, min 140, max 198, sum 169749
  women: mean 161.80, SD 7.13; men: mean 175.05, SD 7.75
  shown mean 169.75, SD 9.92; within 1, 2, 3 SD: all 659, 968, 1000 of 1000; women 274, 379, 399 of 400; men 409, 576, 599 of 600; bounds 159.83 to 179.67 | 149.91 to 189.59 | 139.99 to 199.51
  NPP r: all 0.99824, women 0.99883, men 0.99923
  NPP line: height = 169.75 + 9.92 z; mean distance from the line by z band (< −2, −2 to −1, −1 to 0, 0 to 1, 1 to 2, ≥ 2): 1.23, -0.1, -0.42, 0.5, -0.1, -1.34 cm
  bins of 5 cm from 135: 0 6 9 54 110 156 164 182 161 92 52 11 3 0 0 0 | bins of 2 cm from 136: 0 0 1 4 1 5 4 11 27 27 52 47 57 66 65 66 66 74 71 67 66 65 53 32 29 14 16 5 5 1 2 1 0 0 0 0 0 0 0
  size counts S/M/L/XL: 335/346/253/66 (expected two curves 331/349/261/59, one curve 319/383/235/63)
Lesson, practice and final numeric items (id: answer ± window; table; also; traps):
  z-pct: 75 ± 0.06; traps 25 percentile-side
  z-pct3: 80 ± 0.06; traps 90 percentile-not-subtracted, 100 percentile-added
  z-z1: 1.6 ± 0.006; traps 11.2 z-no-divide, -1.6 z-sign, 1.49 z-wrong-sd
  z-z2: 0.63 ± 0.006; traps 4.7 z-no-divide, -0.63 z-sign, 2.67 z-wrong-group
  z-neg: -1.5 ± 0.006; traps 1.5 z-sign, -10.5 z-no-divide, -1.4 z-wrong-sd
  z-back: 184.3 ± 0.06; traps 176.5 z-as-units, 166.3 z-sign
  z-compare2.w: -1.64 ± 0.006; traps 1.64 z-sign, -11.5 z-no-divide
  z-compare2.m: -1.67 ± 0.006; traps 1.67 z-sign, -12.5 z-no-divide
  z-shift.mean: 75.3 ± 0.06; traps 275.3 shift-wrong-way
  z-shift.sd: 7.5 ± 0.06; traps -92.5 shift-spread, 107.5 shift-spread
  z-scale.mean: 63.5 ± 0.006; traps 409.7 convert-wrong-way
  z-scale.sd: 2.76 ± 0.006; traps 17.78 convert-wrong-way, 7 scale-center-only
  kc-z-1: 10 ± 0.06; traps 90 percentile-side
  kc-z-2: -0.9 ± 0.006; traps -6.75 z-no-divide, 0.9 z-sign
  kc-z-3.mean: 1753 ± 0.06; traps 175.3 scale-center-only
  kc-z-3.sd: 75 ± 0.06; traps 7.5 scale-center-only
  c-area: 50 ± 0.06; traps 75 percentile-not-subtracted
  c-height: 5.21 ± 0.006; traps 50 height-as-proportion, 480 area-times-width
  c-params.mu: 175.3 ± 0.06; traps 167.8 sd-as-width
  c-params.sd: 7.5 ± 0.06; traps 15 sd-as-width
  c-band.lo: 154.3 ± 0.06; traps 147.3 rule-wrong-band
  c-band.hi: 168.3 ± 0.06; traps 175.3 rule-wrong-band
  c-tail: 2.5 ± 0.06; also 2.3; traps 5 rule-no-halve, 97.5 rule-side
  c-between: 81.5 ± 0.06; also 81.9; traps 68 rule-wrong-band, 95 rule-wrong-band, 163 rule-added
  c-rule16: 16 ± 0.06; also 15.9; traps 32 rule-no-halve, 84 rule-side, 34 rule-wrong-band
  kc-c-1: 95 ± 0.06; also 95.4; traps 68 rule-wrong-band, 47.5 rule-wrong-band
  kc-c-3: 58 ± 0.06; traps 42 area-side
  n-below: 70.1 ± 0.11; table 70.19; traps 29.9 wrong-tail
  n-above: 9.8 ± 0.12; table 9.85; traps 90.2 wrong-tail
  n-between: 39.9 ± 0.11; table 39.87; traps 48.4 between-not-subtracted, 8.5 between-not-subtracted, 56.9 between-added
  n-between2: 41.8 ± 0.11; table 41.75; traps 90.2 between-not-subtracted, 138.6 between-added
  n-women-m: 27.3 ± 0.09; table 27.31; traps 97.5 between-not-subtracted, 29.9 wrong-tail
  n-tall10: 184.9 ± 0.07; table [184.9]; traps 165.7 inverse-wrong-tail, 1.28 z-not-converted, 176.58 z-as-units
  n-short5: 149.8 ± 0.1; table [149.75,149.82]; traps 172.8 inverse-wrong-tail, -1.64 z-not-converted
  n-middle.lo: 163 ± 0.1; table [162.93,163]; traps 165.7 inverse-two-tail
  n-middle.hi: 187.6 ± 0.1; table [187.6,187.68]; traps 184.9 inverse-two-tail
  n-mix: 33.1 ± 0.07; traps 39.3 mix-unweighted, 78.6 mix-added, 45.5 mix-wrong-weights
  n-bikes: 13.3 ± 0.06; traps 33.1 count-not-scaled, 28.1 mix-one-group
  n-round.S: 13 ± 0.06
  n-round.M: 14 ± 0.06
  n-round.L: 11 ± 0.06; traps 10 round-each
  n-round.XL: 2 ± 0.06
  kc-n-1: 10.7 ± 0.11; table 10.75; traps 89.3 wrong-tail
  kc-n-2: 51.7 ± 0.1; table 51.78; traps 70.1 between-not-subtracted
  kc-n-3: 170.2 ± 0.09; table [170.28]; traps 180.4 inverse-wrong-tail, -0.67 z-not-converted
  k-bounds.lo: 159.83 ± 0.006; traps 168.75 sd-as-units
  k-bounds.hi: 179.67 ± 0.006; traps 170.75 sd-as-units
  k-within1: 65.9 ± 0.06; traps 68 rule-on-any-data, 659 count-not-percent
  k-within2: 96.8 ± 0.06; traps 95 rule-on-any-data, 968 count-not-percent
  k-one-l: 23.5 ± 0.07; table 23.51; traps 26.1 model-swap, 93.7 between-not-subtracted
  k-bikes.M: 15 ± 0.06; traps 14 model-swap
  k-bikes.L: 9 ± 0.06; traps 11 model-swap
  p-z-score.1: 1.3 ± 0.006; traps 9.1 z-no-divide, -1.3 z-sign, -0.65 z-wrong-group
  p-z-score.2: -0.8 ± 0.006; traps -6 z-no-divide, 0.8 z-sign, 1.14 z-wrong-group
  p-z-score.3: -1.2 ± 0.006; traps -8.4 z-no-divide, 1.2 z-sign, -2.99 z-wrong-group
  p-z-score.4: 1.6 ± 0.006; traps 12 z-no-divide, -1.6 z-sign, 3.71 z-wrong-group
  p-z-score.5: 0.7 ± 0.006; traps 4.9 z-no-divide, -0.7 z-sign, -1.21 z-wrong-group
  p-z-score.6: -1.4 ± 0.006; traps -10.5 z-no-divide, 1.4 z-sign, 0.5 z-wrong-group
  p-z-score.7: 2.1 ± 0.006; traps 14.7 z-no-divide, -2.1 z-sign, 0.09 z-wrong-group
  p-z-score.8: 0.4 ± 0.006; traps 3 z-no-divide, -0.4 z-sign, 2.43 z-wrong-group
  p-z-units.1.mean: 63.5 ± 0.006
  p-z-units.1.sd: 2.76 ± 0.006; traps 7 scale-center-only
  p-z-units.2.mean: 75.3 ± 0.06
  p-z-units.2.sd: 7.5 ± 0.06; traps -92.5 shift-spread
  p-z-units.3.mean: 1753 ± 0.006
  p-z-units.3.sd: 75 ± 0.006; traps 7.5 scale-center-only
  p-z-units.4.mean: 11.3 ± 0.06
  p-z-units.4.sd: 7 ± 0.06; traps -143 shift-spread
  p-z-units.5.mean: 69.02 ± 0.006
  p-z-units.5.sd: 2.95 ± 0.006; traps 7.5 scale-center-only
  p-z-units.6.mean: 1613 ± 0.006
  p-z-units.6.sd: 70 ± 0.006; traps 7 scale-center-only
  p-z-units.7.mean: 61.3 ± 0.06
  p-z-units.7.sd: 7 ± 0.06; traps -93 shift-spread
  p-z-units.8.mean: 25.3 ± 0.06
  p-z-units.8.sd: 7.5 ± 0.06; traps -142.5 shift-spread
  p-c-rule.1: 68 ± 0.06; also 68.3
  p-c-rule.2: 95 ± 0.06; also 95.4
  p-c-rule.3: 47.5 ± 0.06; also 47.7
  p-c-rule.4: 81.5 ± 0.06; also 81.9
  p-c-rule.5: 16 ± 0.06; also 15.9; traps 84 rule-side, 32 rule-no-halve
  p-c-rule.6: 2.5 ± 0.06; also 2.3; traps 97.5 rule-side, 5 rule-no-halve
  p-c-rule.7: 83.85 ± 0.06; also 84
  p-c-rule.8: 2.35 ± 0.06; also 2.1
  p-c-params.1.mu: 156 ± 0.06
  p-c-params.1.sd: 6 ± 0.06; traps 12 sd-as-width
  p-c-params.2.mu: 170 ± 0.06
  p-c-params.2.sd: 7 ± 0.06; traps 14 sd-as-width
  p-c-params.3.mu: 148 ± 0.06
  p-c-params.3.sd: 8 ± 0.06; traps 16 sd-as-width
  p-c-params.4.mu: 163 ± 0.06
  p-c-params.4.sd: 5 ± 0.06; traps 10 sd-as-width
  p-c-params.5.mu: 180 ± 0.06
  p-c-params.5.sd: 9 ± 0.06; traps 18 sd-as-width
  p-c-params.6.mu: 153 ± 0.06
  p-c-params.6.sd: 7 ± 0.06; traps 14 sd-as-width
  p-c-params.7.mu: 170 ± 0.06
  p-c-params.7.sd: 5 ± 0.06; traps 10 sd-as-width
  p-c-params.8.mu: 161 ± 0.06
  p-c-params.8.sd: 9 ± 0.06; traps 18 sd-as-width
  p-n-area.1: 42.6 ± 0.22; table 42.47; traps 57.4 wrong-tail
  p-n-area.2: 46.7 ± 0.17; table 46.78; traps 89.3 between-not-subtracted, 131.9 between-added
  p-n-area.3: 49.5 ± 0.27; table 49.68; traps 73.5 between-not-subtracted, 97.4 between-added
  p-n-area.4: 26.5 ± 0.17; table 26.43; traps 73.5 wrong-tail
  p-n-area.5: 10.7 ± 0.11; table 10.75; traps 89.3 wrong-tail
  p-n-area.6: 24 ± 0.16; table 23.89; traps 76 wrong-tail
  p-n-area.7: 24 ± 0.17; table 23.93; traps 97.5 between-not-subtracted, 171 between-added
  p-n-area.8: 37.3 ± 0.27; table 37.1; traps 42.6 between-not-subtracted, 48 between-added
  p-n-cutoff.1: 170.3 ± 0.07; table [170.26]; traps 152.3 inverse-wrong-tail, 1.28 z-not-converted
  p-n-cutoff.2: 165.7 ± 0.07; table [165.7]; traps 184.9 inverse-wrong-tail, -1.28 z-not-converted
  p-n-cutoff.3: 172.8 ± 0.1; table [172.78,172.85]; traps 149.8 inverse-wrong-tail, 1.64 z-not-converted
  p-n-cutoff.4: 163 ± 0.1; table [162.93,163]; traps 187.6 inverse-wrong-tail, -1.64 z-not-converted
  p-n-cutoff.5: 156.6 ± 0.09; table [156.61]; traps 166 inverse-wrong-tail, -0.67 z-not-converted
  p-n-cutoff.6: 180.4 ± 0.09; table [180.33]; traps 170.2 inverse-wrong-tail, 0.67 z-not-converted
  p-n-cutoff.7: 167.2 ± 0.07; table [167.18]; traps 155.4 inverse-wrong-tail, 0.84 z-not-converted
  p-n-cutoff.8: 169 ± 0.07; table [169]; traps 181.6 inverse-wrong-tail, -0.84 z-not-converted
  p-k-rule.1.1: 68 ± 0.06; traps 136 count-not-percent
  p-k-rule.1.2: 95 ± 0.06; traps 190 count-not-percent
  p-k-rule.1.3: 100 ± 0.06; traps 200 count-not-percent
  p-k-rule.2.1: 75 ± 0.06; traps 150 count-not-percent
  p-k-rule.2.2: 93 ± 0.06; traps 186 count-not-percent
  p-k-rule.2.3: 98.5 ± 0.06; traps 197 count-not-percent
  p-k-rule.3.1: 59 ± 0.06; traps 118 count-not-percent
  p-k-rule.3.2: 96.5 ± 0.06; traps 193 count-not-percent
  p-k-rule.3.3: 100 ± 0.06; traps 200 count-not-percent
  p-k-rule.4.1: 67.75 ± 0.06; traps 271 count-not-percent
  p-k-rule.4.2: 95.25 ± 0.06; traps 381 count-not-percent
  p-k-rule.4.3: 99.75 ± 0.06; traps 399 count-not-percent
  p-k-rule.5.1: 59 ± 0.06; traps 236 count-not-percent
  p-k-rule.5.2: 98 ± 0.06; traps 392 count-not-percent
  p-k-rule.5.3: 100 ± 0.06; traps 400 count-not-percent
  p-k-rule.6.1: 74.4 ± 0.06; traps 372 count-not-percent
  p-k-rule.6.2: 93.6 ± 0.06; traps 468 count-not-percent
  p-k-rule.6.3: 98.2 ± 0.06; traps 491 count-not-percent
  p-k-rule.7.1: 68.4 ± 0.06; traps 171 count-not-percent
  p-k-rule.7.2: 95.2 ± 0.06; traps 238 count-not-percent
  p-k-rule.7.3: 100 ± 0.06; traps 250 count-not-percent
  p-k-rule.8.1: 56.4 ± 0.06; traps 141 count-not-percent
  p-k-rule.8.2: 98 ± 0.06; traps 245 count-not-percent
  p-k-rule.8.3: 100 ± 0.06; traps 250 count-not-percent
  f-z-pct.A: 85 ± 0.06; traps 15 percentile-side
  f-z-pct.B: 85 ± 0.06; traps 15 percentile-side
  f-z-pct.C: 95 ± 0.06; traps 5 percentile-side
  f-z-pct.D: 10 ± 0.06; traps 90 percentile-side
  f-z-score.A: 1.96 ± 0.006; traps 13.7 z-no-divide, -1.96 z-sign, -0.04 z-wrong-group
  f-z-score.B: -1.16 ± 0.006; traps -8.7 z-no-divide, 1.16 z-sign, 0.76 z-wrong-group
  f-z-score.C: -0.6 ± 0.006; traps -4.2 z-no-divide, 0.6 z-sign, -2.43 z-wrong-group
  f-z-score.D: 1.5 ± 0.006; traps 11.25 z-no-divide, -1.5 z-sign, 3.61 z-wrong-group
  f-z-units.A.mean: 1.753 ± 0.0006; traps 17530 convert-wrong-way
  f-z-units.A.sd: 0.075 ± 0.0006; traps 7.5 scale-center-only
  f-z-units.B.mean: 21.3 ± 0.06
  f-z-units.B.sd: 7 ± 0.06; traps -133 shift-spread
  f-z-units.C.mean: 55.3 ± 0.06
  f-z-units.C.sd: 7.5 ± 0.06; traps -112.5 shift-spread
  f-z-units.D.mean: 1.613 ± 0.0006; traps 16130 convert-wrong-way
  f-z-units.D.sd: 0.07 ± 0.0006; traps 7 scale-center-only
  f-c-area.A: 50 ± 0.06; traps 75 percentile-not-subtracted
  f-c-area.B: 80 ± 0.06; traps 90 percentile-not-subtracted
  f-c-area.C: 90 ± 0.06; traps 95 percentile-not-subtracted
  f-c-area.D: 70 ± 0.06; traps 85 percentile-not-subtracted
  f-c-params.A.mu: 158 ± 0.06
  f-c-params.A.sd: 8 ± 0.06; traps 16 sd-as-width
  f-c-params.B.mu: 168 ± 0.06
  f-c-params.B.sd: 6 ± 0.06; traps 12 sd-as-width
  f-c-params.C.mu: 178 ± 0.06
  f-c-params.C.sd: 7 ± 0.06; traps 14 sd-as-width
  f-c-params.D.mu: 154 ± 0.06
  f-c-params.D.sd: 9 ± 0.06; traps 18 sd-as-width
  f-c-rule.A: 16 ± 0.06; also 15.9; traps 32 rule-no-halve, 84 rule-side
  f-c-rule.B: 81.5 ± 0.06; also 81.9; traps 68 rule-wrong-band, 95 rule-wrong-band
  f-c-rule.C: 2.5 ± 0.06; also 2.3; traps 5 rule-no-halve, 97.5 rule-side
  f-c-rule.D: 49.85 ± 0.06; also 49.9; traps 99.7 rule-no-halve, 47.5 rule-wrong-band
  f-n-below.A: 31.9 ± 0.11; table 31.92; traps 68.1 wrong-tail
  f-n-below.B: 16.5 ± 0.14; table 16.6; traps 83.5 wrong-tail
  f-n-below.C: 25.1 ± 0.1; table 25.14; traps 74.9 wrong-tail
  f-n-below.D: 18.6 ± 0.15; table 18.67; traps 81.4 wrong-tail
  f-n-between.A: 64.7 ± 0.13; table 64.74; traps 83.1 between-not-subtracted, 101.5 between-added
  f-n-between.B: 57.4 ± 0.07; table 57.44; traps 81.4 between-not-subtracted, 105.4 between-added
  f-n-between.C: 44.8 ± 0.08; table 44.8; traps 54 between-not-subtracted, 63.2 between-added
  f-n-between.D: 65 ± 0.13; table 65.04; traps 73.5 between-not-subtracted, 81.9 between-added
  f-n-cutoff.A: 183.1 ± 0.09; table [183.1]; traps 167.5 inverse-wrong-tail, 1.04 z-not-converted
  f-n-cutoff.B: 152.3 ± 0.07; table [152.34]; traps 170.3 inverse-wrong-tail, -1.28 z-not-converted
  f-n-cutoff.C: 171.4 ± 0.09; table [171.4]; traps 179.2 inverse-wrong-tail, -0.52 z-not-converted
  f-n-cutoff.D: 166 ± 0.09; table [165.99]; traps 156.6 inverse-wrong-tail, 0.67 z-not-converted
  f-n-context.A: 12.15 ± 0.06; traps 13.45 mix-unweighted, 14.76 mix-wrong-weights, 26.9 mix-added
  f-n-context.B: 14.25 ± 0.06; traps 22.35 mix-unweighted, 30.45 mix-wrong-weights, 44.7 mix-added
  f-n-context.C: 31.86 ± 0.06; traps 29.9 mix-unweighted, 27.94 mix-wrong-weights, 59.8 mix-added
  f-n-context.D: 34.42 ± 0.06; traps 27.05 mix-unweighted, 19.69 mix-wrong-weights, 54.1 mix-added
Practice z-score heights: women 170.4 | men 169.3 | women 152.9 | men 187.3 | women 166.2 | men 164.8 | women 176 | men 178.3
Practice rule intervals: women 154.3 to 168.3 → 68 (exact 68.3) | men 160.3 to 190.3 → 95 (exact 95.4) | women 161.3 to 175.3 → 47.5 (exact 47.7) | men 167.8 to 190.3 → 81.5 (exact 81.9) | women 168.3 to ∞ → 16 (exact 15.9) | men −∞ to 160.3 → 2.5 (exact 2.3) | women 140.3 to 168.3 → 83.85 (exact 84) | men 190.3 to 197.8 → 2.35 (exact 2.1)
Practice k-rule: n 200: 136/190/200 → 68/95/100% close to normal | n 200: 150/186/197 → 75/93/98.5% too many near the middle | n 200: 118/193/200 → 59/96.5/100% too few near the middle | n 400: 271/381/399 → 67.75/95.25/99.75% close to normal | n 400: 236/392/400 → 59/98/100% too few near the middle | n 500: 372/468/491 → 74.4/93.6/98.2% too many near the middle | n 250: 171/238/250 → 68.4/95.2/100% close to normal | n 250: 141/245/250 → 56.4/98/100% too few near the middle
Practice NPP sheets: skewed right (seed 200, skew 2.86, kurtosis 13.54) | straight (seed 210, skew -0.01, kurtosis 3.22) | shorter tails than normal (S-shape) (seed 220, skew 0.13, kurtosis 1.62) | skewed left (seed 230, skew -2.86, kurtosis 15.35) | straight (seed 240, skew -0.22, kurtosis 2.73) | longer tails than normal (seed 250, skew -0.57, kurtosis 6.14) | skewed right (seed 260, skew 2.33, kurtosis 10.89) | shorter tails than normal (S-shape) (seed 270, skew 0.08, kurtosis 1.89)
Final NPP rounds: A skewed right (seed 300, skew 2.3, kurtosis 12.11) | B straight (seed 310, skew 0.26, kurtosis 3.29) | C shorter tails than normal (S-shape) (seed 320, skew 0.27, kurtosis 1.88) | D skewed left (seed 330, skew -1.72, kurtosis 6.63)
Final compare: W 170.4 z 1.3, M 184.3 z 1.2 → the woman | W 152.9 z -1.2, M 163.3 z -1.6 → the man | W 175.3 z 2, M 189.55 z 1.9 → the woman | W 156.4 z -0.7, M 167.05 z -1.1 → the man
Final rule: men 182.8 to ∞ | men 160.3 to 182.8 | women −∞ to 147.3 | men 175.3 to 197.8
Final context: taller than 180 cm, men 45%: women 0.4%, men 26.5% → 12.15 | shorter than 160 cm, men 70%: women 42.6%, men 2.1% → 14.25 | from 170 to 180 cm, men 55%: women 10.3%, men 49.5% → 31.86 | taller than 175 cm, men 65%: women 2.5%, men 51.6% → 34.42
Season heights in ticket order (W,W,M,M,M repeating):
  169.2, 163.2, 182.8, 197, 175.8, 159.4, 179.6, 177.3, 168.2, 178.5, 162.3, 172, 179.5, 181.3, 177.3, 149.7, 158.1, 181.8, 166.5, 181.2
  166.6, 156.1, 182.5, 176.7, 168.9, 167.6, 158.6, 171.3, 166.8, 164.8, 175.4, 167.5, 166.5, 158.4, 173.4, 171.2, 168.9, 172.5, 180, 163.3
  159.9, 166.2, 179.2, 161.1, 174.1, 167.3, 163.1, 163.4, 164.5, 185.6, 150.5, 160.6, 181.3, 182.2, 172.3, 163.4, 159.3, 181.6, 183.4, 170.3
  150.3, 166.8, 170.8, 173.9, 177.2, 154.9, 160.1, 165.8, 173.7, 178.6, 169.1, 172.5, 169.2, 177.2, 173.6, 153.1, 162.2, 173.4, 164.5, 182.2
  169.8, 161.7, 156, 168.9, 181.9, 164.5, 144.1, 177.7, 182.3, 164.3, 159.3, 170.2, 165.3, 174.6, 178.7, 168.6, 169, 181.9, 161.5, 170.4
  165.7, 154.5, 162.3, 175.6, 177.6, 168.6, 162.1, 178.6, 169.1, 185.6, 155.8, 163.1, 177.9, 169.8, 174.4, 154.2, 175.2, 173.9, 172.6, 186.1
  160.5, 167.3, 174.3, 169.7, 180.1, 164.6, 174.6, 176.1, 176.8, 163.5, 156.8, 165.3, 179.8, 170.5, 183.4, 154.9, 161.1, 165.4, 185.5, 185.6
  161, 167.2, 187.5, 174.4, 179.3, 171.9, 143.4, 173.4, 166.9, 176, 146, 169.7, 164, 175.1, 176.9, 172.1, 164.9, 172.8, 181.9, 185.8
  157.8, 164.4, 179.8, 171.3, 173.7, 153.1, 163.6, 178.8, 175.7, 165.9, 158.1, 163.5, 168.2, 173.6, 184.1, 174.1, 163.8, 177.5, 179.9, 176.1
  165.5, 161.1, 176.5, 181.1, 168.8, 175.1, 166.8, 174.3, 163.2, 186.3, 168.7, 167.9, 167.8, 170.2, 177.4, 165.7, 151.6, 172.4, 176.5, 194.1
  171.7, 178.4, 166.7, 177.7, 171.6, 154.1, 162, 168.1, 179.3, 181.9, 176.5, 158.3, 180, 174.8, 179.6, 153.9, 160.2, 178.7, 174.9, 188.9
  152.3, 174.6, 173.9, 186.7, 181.5, 153.5, 165.9, 180.1, 161.3, 175.1, 161.9, 160.6, 178.4, 184.1, 180.2, 152.6, 156.6, 170.6, 180, 160.9
  157.8, 157.2, 184.4, 178.6, 174, 166.7, 156, 163.4, 174.6, 175.7, 162.4, 172.6, 178.9, 169.6, 179.7, 159.4, 163, 172.2, 166.7, 176
  161.9, 166.7, 166.2, 174.6, 175.7, 162.5, 158.8, 176.2, 180.3, 171.9, 164.1, 157.5, 163.6, 170.9, 176.6, 162.6, 164.1, 185.7, 185.8, 179.6
  161.6, 165.1, 177, 182.5, 164, 153.4, 146.7, 182.9, 169.6, 169.6, 155.7, 162.6, 186.2, 181.8, 181.2, 154.4, 168.3, 156.8, 177, 175.4
  172.8, 157.9, 169.6, 165.7, 179.9, 156.5, 170.3, 179, 176.1, 168.5, 164.3, 140, 171.7, 167.4, 190.2, 151.8, 156.2, 179.6, 176.8, 170
  166.7, 149.8, 170.3, 171.3, 173.9, 161.8, 152.8, 178.2, 171.6, 160.8, 161.3, 175.7, 171.5, 174.1, 177.5, 155.2, 157.4, 175.2, 176, 171.5
  160.7, 153.1, 161.8, 160.6, 168.8, 163.6, 156.1, 166.9, 180.7, 178.1, 155.8, 156, 177.1, 186.4, 176.7, 163.1, 155.4, 172.4, 164, 172.8
  156.4, 176.9, 167.7, 179.4, 181.3, 166.5, 181.6, 185.6, 183.4, 172.3, 158.4, 161.6, 170.3, 161.2, 166.9, 159.2, 163.4, 178.4, 170.3, 179
  156.3, 160, 180.4, 156, 181.6, 154.9, 162.7, 174.4, 189.5, 171.7, 155.6, 156.6, 173.8, 161.9, 173, 162.1, 164.5, 188.5, 177.1, 171.2
  176.8, 161.4, 164.5, 169.9, 172.7, 171, 167.2, 181.6, 181.9, 182.2, 170.2, 159.2, 185.2, 192.6, 178.6, 161.8, 158.2, 160.6, 175.7, 166.8
  170.8, 153.6, 162.4, 171.6, 184.6, 163.6, 165.8, 163.3, 172.9, 179.4, 156.4, 156.9, 185.6, 170.3, 172.4, 159.7, 156.7, 175.6, 169.3, 170.1
  158.2, 146.3, 173.3, 167.9, 174, 154.6, 166, 162.9, 173.8, 165.7, 162.9, 143.7, 177.2, 175.9, 185, 160.1, 156.3, 169.9, 188.9, 175.5
  170.7, 167.1, 173.7, 179.4, 185.8, 171.9, 160.1, 193.5, 167.2, 160.9, 173.2, 161.2, 187.5, 177.5, 167.2, 169.7, 164.2, 174.9, 186.8, 160.4
  165, 173.7, 181.6, 178.8, 159.6, 152.2, 168.4, 165.9, 189.7, 171.7, 173.6, 167.3, 188.9, 177.9, 171.6, 153.6, 159.7, 185.5, 167.8, 185.2
  158.2, 166.3, 176, 176, 179.6, 152.4, 182.9, 167.6, 178.4, 170.8, 158.5, 162.2, 173.2, 197.4, 171.2, 153.3, 152.2, 187.5, 161.1, 170.4
  164.6, 156.9, 164.7, 172.2, 188.2, 156.2, 168.8, 171.1, 171.8, 177.8, 154.1, 159, 169.4, 185.9, 162.6, 168.7, 158.5, 181.4, 183.8, 175.9
  162.1, 153.4, 168.7, 181.4, 191.9, 168.9, 159.2, 171, 188, 177.1, 163.8, 172.2, 182.7, 176.3, 170, 166.9, 166.2, 179.2, 173.1, 188.3
  156.9, 167.2, 163.4, 182.9, 190.8, 160.8, 158.2, 174.9, 172.2, 174.6, 156.1, 159.7, 167.8, 178.2, 182.3, 164.4, 155.5, 172.1, 185.7, 178.5
  161.5, 154.2, 183.7, 169.4, 180.6, 148.9, 152, 165.1, 172, 177.9, 160.6, 162.2, 176.5, 182.8, 171.4, 173, 157.3, 180.5, 171.1, 170.8
  171.2, 168.1, 185.7, 175.4, 176.4, 164.4, 152.4, 171.6, 173.8, 182.3, 156.8, 157.8, 171.2, 181.3, 192.4, 159.6, 162.9, 179.1, 173.3, 193.6
  165.8, 158.5, 171.8, 186.9, 163.1, 160.6, 165.3, 159.3, 164.9, 176.5, 156.7, 150.3, 182.3, 166, 162, 155.6, 169, 180.9, 178.1, 170.4
  168.4, 153.9, 179.3, 178.1, 177.1, 156.4, 169.2, 172.6, 173.8, 169.4, 143.9, 167.8, 185.8, 169, 166.5, 152.6, 154.6, 176.1, 187.9, 178.1
  149.9, 157.4, 159.5, 173.3, 162.6, 160.3, 165.6, 189.2, 165.5, 176.8, 157.5, 163.9, 181.8, 179, 189.7, 169.3, 157.5, 176, 180.6, 175.1
  164.6, 158.9, 164.6, 191.8, 181.3, 162.1, 154.2, 169.5, 181.9, 161.6, 171.2, 155.7, 167.3, 182.5, 174.5, 159.1, 150.4, 168.5, 170.9, 164.7
  178.2, 176.2, 184.6, 167.2, 168.2, 153.1, 160.9, 176.6, 179.6, 174.5, 163.7, 161.6, 174.6, 174.3, 176.8, 157.6, 170.1, 176.8, 183.2, 174.6
  169.2, 146.6, 174.3, 162, 174.4, 168.9, 165.9, 173.3, 173.4, 160.4, 163.3, 143.5, 183, 183.3, 178.1, 163.9, 164.9, 179, 177.7, 167.2
  157.3, 167.4, 175.9, 174, 183, 168.2, 157, 165.6, 168.6, 166, 163.8, 171.1, 160.9, 181, 162.4, 157.1, 160.9, 193.5, 175.9, 171.3
  165, 167.3, 184.4, 156.5, 171.1, 161.6, 176.2, 171.6, 176, 174, 158.1, 154.4, 175.6, 189.7, 173.5, 151.2, 159, 178.9, 172.5, 170
  177.2, 167.8, 178.6, 190.4, 175, 175.8, 171.2, 176, 189.1, 168.8, 168, 166.1, 169.2, 177.9, 174.9, 164.1, 159.9, 178, 177.5, 187.8
  158.2, 165.5, 178.1, 170.3, 165.5, 160.5, 160.1, 180.1, 173.2, 181.9, 162.4, 158.9, 178.3, 173.3, 174.2, 162.1, 159.9, 163.4, 176.8, 175.3
  166.3, 159.6, 165.3, 168.8, 168.1, 153.2, 172.1, 178.9, 173.9, 180.9, 166.7, 162.9, 172.3, 185.3, 179.9, 154, 163, 179.3, 178.2, 163.4
  161, 164.9, 198, 172.5, 168.8, 166.6, 165.4, 163.8, 178.6, 174.3, 157.9, 161.1, 180.1, 164.9, 169.5, 157.2, 159.4, 179.9, 181.5, 182.8
  167.5, 159.9, 169.2, 168.8, 183.8, 158.2, 167.3, 184.1, 172.7, 182.5, 163.7, 162.6, 173.2, 171, 178.3, 157.8, 167.6, 173.6, 183.3, 186.2
  161.2, 153.6, 180, 173.9, 174.5, 166.1, 167.1, 185.7, 158.8, 167.6, 156.5, 172.4, 177.6, 168.8, 173.6, 160.9, 157.4, 164, 185.7, 180.4
  173.7, 159.7, 166.1, 157.4, 181, 165.5, 156.8, 182.4, 172.2, 181.8, 153.7, 155.5, 169.1, 175.8, 189.3, 162.1, 157.9, 187.3, 164.6, 175.7
  157.9, 165.1, 180.1, 171.8, 180.8, 154.2, 164.5, 171.4, 174.4, 173.5, 162.4, 150.5, 171.1, 188.3, 174.3, 167.5, 157.4, 166.1, 185.2, 167.7
  170.5, 154.7, 179, 180.4, 151.1, 153.2, 169.6, 176.5, 176.9, 157.3, 152.1, 164.3, 167.2, 170.4, 181.3, 168.2, 159, 171.9, 171.5, 171.9
  174.4, 155.2, 169.7, 165, 176.3, 147.9, 165.3, 179.5, 178.4, 158.9, 159.5, 152.4, 161, 173.5, 175, 150.5, 169.2, 188, 183.4, 170.9
  165.4, 161.6, 180.3, 174, 176.5, 161.4, 150.7, 172.2, 163.2, 178.3, 162.7, 162, 160.6, 171.6, 175, 163, 170.7, 173, 182.8, 179.8
Checks: 674 passed, 0 failed.
```

## A11. Sources

From the approved brief (`curriculum/mtb-research/statistics-u2-position-and-the-normal-distribution.md`), accessed 2026-12-16:
- **F1–F8:** Fryar CD et al., *Anthropometric Reference Data for Children and Adults: United States, 2015–2018*, NCHS, Vital Health Stat 3(46), 2021, https://www.cdc.gov/nchs/data/series/sr_03/sr03-046-508.pdf (landing page https://stacks.cdc.gov/view/cdc/100478). Public domain.
- **F10–F12:** Schilling, Watkins and Watkins, "Is Human Height Bimodal?", *The American Statistician* 56(3), 2002, https://doi.org/10.1198/00031300265
- **F15:** BikeRadar, "The ultimate guide to bike sizes", https://www.bikeradar.com/advice/sizing-and-fit/bike-sizes (context only; no chart reproduced)
- **F16:** Canyon, "Mountain bike sizing", https://www.canyon.com/en-us/blog-content/mountain-bike-news/how-to-size-mountain-bike-chart/b21072023.html (context only; brand not named in the lab)
- **F17:** U.S. Army, "For good measure…", https://www.army.mil/article/188601/for_good_measure_natick_releases_raw_data_from_army_wide_anthropometric_survey
- **Careers:** O*NET 15-2041.00, 17-2112.01 and 13-1022.00 (https://www.onetonline.org/link/summary/…)

**Standards and reference values** (confirmed 2026-12-16):
- Common Core S.ID.4, Oregon's official copy: https://www.oregon.gov/ode/educator-resources/standards/mathematics/Documents/ccssmsp.pdf (PDF page 5)
- AP Statistics course and exam description, effective fall 2026: https://apcentral.collegeboard.org/media/pdf/ap-statistics-course-and-exam-description-effective-fall-2026.pdf (Topic 1.7, 1.9.D–E, Topic 2.11)
- NIST/SEMATECH e-Handbook of Statistical Methods, §1.3.6.7.1, cumulative distribution function of the standard normal: https://www.itl.nist.gov/div898/handbook/eda/section3/eda3671.htm (area from 0 to z; used for the engine's tests)

**Not used:** F9 (the youth contrast, not chosen), F13–F14 (corroboration only), the runner-ups' facts (F18–F21), and everything the brief marks "not verified".

---

# PART B: IMPLEMENTATION REQUIREMENTS

## B1. Placement

- **Lab id and route:** `size-run`, at `learning-lab/size-run/`.
- **Activity:** in `content/classes/activities.mjs`, with:
  - `type: 'lab'`, MTB (no `sport` needed)
  - home topic `stats.percentiles-and-z-scores`
  - skills: all 15 in A2
  - `tracking.gameId: 'size-run'`
- **Lesson routes** (each in the activity's `stages`):

  | Topic | Route | Stage label |
  |---|---|---|
  | `stats.percentiles-and-z-scores` | `#stand` | Lesson 1: Where Do You Stand? |
  | `stats.density-curves` | `#curve` | Lesson 2: From Bars to a Curve |
  | `stats.normal-calculations` | `#cutoffs` | Lesson 3: Cutoffs to Counts |
  | `stats.assessing-normality` | `#check` | Lesson 4: One Curve for Everyone? |

- **Where it's listed:** on the four Statistics Unit 2 topic pages, and as Unit 2's card on the Statistics course page. It replaces nothing. Mathlete Ski doesn't offer Statistics.
- **Topic hooks:** no change.
- **Back link:** `main.js` accepts `?from=` for `classes/…` and `teacher-curriculum/…`. With none, Exit goes to `classes/statistics/percentiles-and-z-scores/`.
- **Lock In, the calculator and Fresh start** load as on every mission lab. The floating calculator steps aside on the final, as everywhere (A7, A9).

## B2. Reuse

- **The shell:** `lesson-kit/missions.js` (`mountMissions`) with `stageWord: 'lesson'`, four lessons, per-lesson practice, the final (`firstTry: true`, `passMark: 12`, four rounds), the extension slot for the Fleet Order Sheet, and the report.
- **Questions:** `ask.js` types `choice`, `multi`, `number`, `fields` and `written`. Shuffles are seeded Fisher–Yates (as Trailhead Count after its review), and no choice item starts with its right option(s).
- **Number reading** (`validate.js`): a percent item reads "70.1", "70.1%" and a proportion "0.701" as the same answer (a value from 0 to 1 with a decimal point is read as a proportion only on items marked as percents). A trailing unit ("184.9 cm") is read as the number, as Trailhead Count's addendum made possible. If this needs a kit change, it is additive and opt-in per item.
- **New kit module `lesson-kit/distributions.js`** (pure, no DOM, names no lab). For Unit 2 it holds the normal distribution only; later units add binomial, geometric, t and chi-square here (blueprint §6).
  - `normalCdf(x, mean = 0, sd = 1)`, `normalArea(lo, hi, mean, sd)` (either end may be ±Infinity), `normalInv(p, mean = 0, sd = 1)`, `normalPdf(x, mean, sd)`
  - `zScore(x, mean, sd)`, `fromZ(z, mean, sd)`
  - `tableZ(z)` (rounded to 2 dp), `tableCdf(z)` (4-dp value at the table z), `tableInv(p)` → the 2-dp z or two zs on a tie
  - `answerWindow(exact, table, min = 0.06)` → the A7 rule, so labs don't each rebuild it
  - `mixtureCdf(parts, x)` and `mixtureQuantile(parts, p)`, with `parts = [{ weight, mean, sd }]`
  - `empiricalRule(lo, hi)` in SDs → the rule's percent (68–95–99.7 halves: 34, 13.5, 2.35, 0.15)
  - `withinSd(a, k)` → `{ count, percent, lo, hi }` with the sample SD from `stats.js`
  - `normalScores(a)` → sorted values with Blom plotting positions `(i − 0.375) / (n + 0.25)` and their z
  - `normalSample(n, mean, sd, rnd)` → Box–Muller on `stats.seeded()`, as in A10.1
  - Accuracy: |error| < 1e-9 for the CDF on −8 to 8 and the inverse on 1e-6 to 1 − 1e-6. Any accurate method may be used; A10.1's is a reference.
- **`lesson-kit/statplots.js` gains** (each with a text description and a table, like the existing ones):
  - `densityCurve(curves, o)`: one or two normal curves (or a mixture), with shaded intervals, band labels, optional vertical cutoffs, and the curve's bend points marked on request
  - `percentileBars(table, o)`: bars of unequal width whose areas are the shares between percentiles, with an optional curve laid over
  - `probabilityPlot(values, o)`: normal probability plot with a fitted line and an optional "distance from the line" strip; up to two groups by marker shape
- **Tests:** a new offline `scripts/test-distributions.mjs` checks the 15 NIST values (both signs, to 5e-6), the 8 inverse values, symmetry, the round trip, the mixture against A10's numbers and `normalSample` against A10.2's 1,000 heights. `scripts/test-stats-kit.mjs` covers the new plots on neutral data.
- **New in the lab:** the height ruler, the curve bench, the curve tool and size-chart overlay, the season bench, and the order sheet.

## B3. Interactive activity requirements

| Interactive | Controls (keyboard alternative) | Updates live | Computed from the model | Presets | Graded? | Reduced motion |
|---|---|---|---|---|---|---|
| L1 height ruler | height slider 140 to 200 cm in 0.5 cm steps (arrows; Page Up/Down by 5); group switch; unit switch (cm, in, from the 100 cm line) | marker, nearest CDC percentiles, z for both groups, the curve's mean and SD in the chosen units | `zScore`, unit functions; CDC rows are data (F4–F6) | 160 · 170 · 190 (none is a question value) | no | marker jumps |
| L2 bars to curve | group switch; "Lay the curve over" | bars, their areas, the curve | `percentileBars`, `normalPdf` | women · men | no | none |
| L2 shape a curve | mean slider 140–200, SD slider 4–12 (0.1 steps); "Show bands" | curve, shaded bands, band ends | `densityCurve` | 170, 10 · then, once unlocked, women · men | no | curve jumps |
| L3 curve tool | curve choice (women, men, custom mean and SD; one curve N(169.7, 10.0) in Lesson 4 and the final); mode: "Share from heights" (lower and/or upper) or "Height from share" (share and side) | shaded area, the share to 2 dp of a percent, or the cutoff to 0.01 cm | `normalArea`, `normalInv` | none | no | none |
| L3 size-chart overlay | "Show the size chart" | four bands and each group's share per size | `normalArea` | — | no | none |
| L3 order sheet draft | — | rows fill in as questions are answered | the student's answers, then the model | — | no | none |
| L4 season bench | selection (all, women, men), "Fit one curve", "Show distance from the line" | histogram (5 cm bins), fitted curve, mean and SD (2 dp), within-SD table, probability plot, size table | `stats.js`, `withinSd`, `normalScores`, `probabilityPlot` | all · women · men | no | none |

**Concealment (the rule from Trailhead Count's review):** a value a question asks for is hidden on every bench until that question is answered (`ctx.live`):
- **L1:** the z readouts stay hidden until `z-z1`, `z-z2`, `z-neg` and `z-compare2` are answered; before that the ruler shows only the nearest CDC percentiles. The unit switch's mean and SD readouts stay hidden until `z-shift` and `z-scale` are answered. The slider's presets and step never land on 172.5, 180, 150.8, 149.8 or 162.8 with the z shown before then.
- **L2:** bar areas stay hidden until `c-area` and `c-height` are answered. The "women" and "men" presets on the shape bench, and its band-end labels, unlock after `c-params` and `c-band`. The rule's percents (68, 95, 99.7) are the rule itself and are always shown.
- **L3:** the curve tool computes only what the student types; it never shows a z-score. The size-chart overlay's shares stay hidden until `n-below`, `n-above`, `n-between`, `n-between2` and `n-women-m` are answered; the order draft's weighted shares and bikes until `n-mix`, `n-bikes` and `n-round`.
- **L4:** the bench shows the mean and SD (`k-bounds` needs them), but hides the bounds and the within-SD table's "all customers" row until `k-bounds`, `k-within1` and `k-within2` are answered; the women's and men's rows show only after that, in `k-groups`. The one-curve size column stays hidden until `k-one-l` and `k-bikes`. The histogram and probability plot are the stimulus for `k-peaks` and the plot questions and are shown.
- **Order in each lesson:** the bench opens after the hook, predict-first and worked example; the questions that read it follow.

**Rules for all of them:**
- Every number, on a bench and in every workbench card, solution and worked example, is computed from the model at run time (Trailhead Count review N7). None is typed in.
- No drawing decides an answer.
- Keyboard focus stays on the control used when a bench redraws.
- Students never enter their own height; the ruler's label says "Try a made-up height."

## B4. Progress, XP and reporting

- **Question kinds:** `size-run:<id>` for every A7 id, all lowercase. Each lesson item maps to its Skill column; each final item to its one skill.
- **Practice kinds:** `p-z-score`, `p-z-units`, `p-c-rule`, `p-c-params`, `p-n-area`, `p-n-cutoff`, `p-k-rule`, `p-k-npp`. Each sheet has its own question key.
- **The final:** a `reward_activities` row `size-run` (type lab, course `stats`, session) and a `size-run.final` row listing its 15 ids, in `supabase/rewards.sql`. Existing XP rules only.
- **SQL to re-run:** `supabase/curriculum.sql`, `supabase/catalog.sql`, `supabase/rewards.sql`, in that order.
- **The report:** accuracy by lesson; slips by group (percentiles and z; units; area and the rule; normal calculations; mixing and rounding; checking normality); the four written answers; buttons to revisit each lesson.

## B5. Visual and accessibility requirements

- **Art:** original SVG only: a rental rack of four unbranded bikes in four sizes and a measuring wall. No brand, no model, no real chart.
- **Look:** the MTB lab palette, scoped under one root class (`.szr`).
- **Colour is never the only signal:** women's and men's curves, bars and plot points differ by dash and marker shape (circle and triangle) and are labelled in words; the four size bands are labelled S, M, L, XL.
- **Axes** always have a title with units ("Height (cm)", "Share per cm (%)", "Normal score (z)").
- **Screen readers:** each graph has a description (center, spread, shape, the shaded share when it's not concealed) and a table. A question about a plot describes the plot, not the answer.
- **The probability plot** at 390 px: 1,000 points are drawn small and semi-transparent, with the line on top; the "distance from the line" strip has its own axis in cm. Text keeps a minimum size (the kit-wide note N9 from Trailhead Count's review; if the owner has decided it, follow that).
- The framework's checklist (§5) applies in full.

## B6. Disclaimers to enforce

`scripts/check-site.mjs` must check that the lab's source contains these exact strings:
1. `This shop, its customers and its size chart are fictional. The height curves are built from real US survey data (CDC, NHANES 2015–2018).`
2. `A classroom size chart, not fit advice. Real charts differ by brand and overlap, and fit depends on more than height.`
3. `'Normal' is the name of a curve. It doesn't describe any person's height as normal or not.`
4. `CDC publishes percentiles, not standard deviations. These SDs are estimated from CDC's percentiles.`
5. `A classroom model, not a buying plan.`

Where they appear:
- **String 1:** on the opening screen, beside the season bench, and on the order sheet.
- **String 2:** beside the size chart (Lesson 3 and the order sheet).
- **String 3:** where the curves are introduced (Lesson 1's first curve and Lesson 2's workbench).
- **String 4:** beside every displayed SD of the two CDC curves (the ruler, the curve bench, the order sheet).
- **String 5:** on the order sheet.

Also checked: the lab never contains "two peaks" or "bimodal" as a description of the pooled customers (the strings may appear only in the trap feedback of `k-peaks`, `k-npp-pooled`, `kc-k-3` and `f-k-model`, which check-site lists as allowed); no file asks for or stores the student's height.

## B7. Acceptance criteria

1. `scripts/test-size-run.mjs` recomputes every A10 value with the kit (`distributions.js` and `stats.js`), and checks every question in every practice sheet and final round: well-formed, accepts its own answer and its table answer and "also" form, no trap inside a window, one right option, every code named in A8.
2. The 1,000 heights in the lab match A10.2 value for value, and the season bench's summaries match A5.
3. `scripts/test-distributions.mjs` passes (NIST values, inverse, mixture, sample). Every existing offline suite passes unchanged, including Trailhead Count's, Split Report's and the Race Intelligence Lab's.
4. All 15 skills are practised and tracked, each on the final.
5. The four Statistics Unit 2 topic pages list the lab and open the right lesson. The course map no longer shows Unit 2 as "nothing yet".
6. Every concealment rule in B3 holds in a browser walk-through, including the z readouts in Lesson 1 and the within-SD row in Lesson 4.
7. The lab never says heights *are* normal, never says the pooled customers have two peaks, and gives no fit advice.
8. The B6 strings are present, and check-site enforces them and their placement.
9. The curve tool's areas match `normalArea` to the shown precision, and it never shows a z-score.
10. Everything works by keyboard, feedback is announced, and each graph has a description and a table.
11. At 390 px there's no sideways scroll, and touch targets are at least 44 px. Reduced motion is respected.
12. The Fleet Order Sheet prints on one Letter page in black, both blank and with long answers, and its orders add to 40 (or show the "Check" line).
13. `node scripts/check-site.mjs` passes.
14. A student run-through in a browser is done, or recorded as not run: every lesson with wrong and right answers, a percent typed as a proportion, a table-z answer, a reload, the final at 12 of 15, and the printed sheet.

## B8. Non-goals

- **No fit advice,** and no real brand's size chart or geometry.
- **No students' heights,** asked for or stored. The ruler and tool use made-up heights.
- **No claim about real riders or renters** (their heights or sex split), or about how real shops order.
- **No two-peaks story** for men and women together, and no youth-camp week (owner's Gate A choice).
- **No race data.**
- **No z-table drill as the goal.** The table is accepted, the tool is the default, as the blueprint allows.
- **No sampling distributions or inference** (Units 4 and 7).
- No new XP system, no AI grading and no mastery claims.

## Open questions for the owner (each has a default)

1. **The seeded season.** Default: seed 6, chosen by the stated six-feature rule (A10); 14 of 400 seeds meet all six. Alternative: take seed 1 as it comes, and accept that in its histogram 5 cm bins show small extra bumps (it has three local peaks) and its checks are weaker.
2. **Calculator on the final.** Default: the curve tool is open, the floating calculator steps aside as on every lab, and the hand arithmetic is kept small. Alternative: show the floating calculator on this lab's final, since the blueprint allows technology.
3. **Percent input.** Default: proportions such as 0.701 are accepted on percent items (B2). Alternative: percents only, with an "as a percent" reminder.
4. **The SD of the one-curve model.** Default: 10.0 (the brief's), not the exact 10.02 or last season's 9.92.
