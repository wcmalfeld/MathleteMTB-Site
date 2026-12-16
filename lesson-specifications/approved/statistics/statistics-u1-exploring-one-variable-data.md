---
slug: statistics-u1-exploring-one-variable-data
sport: mtb
stage: spec
status: approved
approved_by: owner
approved_on: 2026-12-16
approval_note: "Approved in chat (Gate B): “approve the Unit 2 plans, Unit 3 plans and Trailhead Count spec”. Approved as written: the authoring decisions in the header, the new lesson-kit statistics functions and statplots.js, and the 12 of 15 pass mark."
previous: curriculum/mtb-research/statistics-u1-exploring-one-variable-data.md
addendum_1: 'Review fixes approved in chat 2026-12-16: "yes, apply all the Geometry and Trailhead Count fixes" (reports/statistics-u1-exploring-one-variable-data-review.md). The changed text is marked *(Addendum 1)* and listed at the end.'
---

# Lesson specification: Trailhead Count

**Mathlete MTB · Statistics · Unit 1: Exploring One-Variable Data**

> Built from the approved research brief (`previous` above). Gate A was approved 2026-12-15: "approve Trailhead Count and Geometry Unit 1 plans signed off". That took the brief's three defaults:
> - the name **Trailhead Count**
> - the 28-day log for hand work, plus a generated full season for the histogram and the cumulative graph
> - the faulty day is removed, with a written reason
>
> **Rules:**
> - Follow `curriculum/mathlete-philosophy.md` and `curriculum/teaching-framework.md`.
> - Every answer is computed and checked (§A10).
> - Real-world claims come only from the brief's verified facts, cited by ID (F1–F13).
>
> **Part A is the educational content and Part B is the software requirements.** Educators review Part A; the implementer builds both.
>
> **Authoring decisions** (the owner can overrule any at Gate B):
> - **One data set runs through all five lessons:** one trailhead's 28-day log. The season and the surveys sit around it.
> - **The story holds its surprise until Lesson 5.** Students meet a strange Tuesday (412 passes) in Lesson 3, see what it does to the mean in Lesson 4, and find out why only in Lesson 5. Until then the lab calls it "strange", never "wrong". The season graphs leave it out, and say so.
> - **Quartiles are medians of the halves,** leaving out the middle value when the count is odd. This matches the site's statistics engine (brief A7). Software may use another rule, and the lab says so once.
> - **Standard deviation divides by *n* − 1,** as an honors course should from the start. Dividing by *n* is a named slip.
> - **The final has 15 items, three per lesson,** covering all 21 skills. Pass: **12 of 15** on the first try (80%).
> - **New shared kit code** (B2): sample standard deviation, fences, whiskers and cumulative counts in `stats.js`, and one new drawing module, `statplots.js`. The other ten Statistics units need the same graphs.

---

# PART A: EDUCATIONAL CONTENT

## A1. Metadata

| Field | Value |
|---|---|
| Sport | Mathlete MTB (`mtb`) |
| Course | Statistics (`stats`) |
| Unit | 1: Exploring One-Variable Data |
| Lessons | 1. Statistical Questions and Variables (`stats.questions-and-variables`) · 2. Displaying Categorical Data (`stats.categorical-displays`) · 3. Displaying Quantitative Data (`stats.quantitative-displays`) · 4. Measuring Center and Spread (`stats.center-and-spread`) · 5. Box Plots, Outliers and Comparing Groups (`stats.comparing-distributions`) |
| Module name | **Trailhead Count**. Lab id `trailhead-count`. Checked 2026-12-15: nothing in the repository uses "Trailhead Count", "Switchgrass", "Ledger Loop", "Ines Calloway", "North Gate" or "Mill Creek". A web search found no trail organization called Switchgrass. |
| Student role | New data volunteer at the **Switchgrass Trail Association** (fictional). **Ines Calloway** (fictional; they/them), the land manager, needs one page before a planning meeting. |
| Artifact | **Trail Use Brief:** one printed page that answers "How busy is this trail on a typical day?", built from the student's own saved answers (A9). |
| Estimated time | 35 minutes per lesson (5 lessons), 20 minutes for the final, 10 for the brief: about 3½ hours |
| Levels | Beginner · Intermediate · Advanced |

## A2. Standards and learning objectives

**Common Core.** Wording confirmed 2026-12-15 in Oregon's official copy of the standards (A11), because the Common Core site didn't open:
- **S.ID.1:** "Represent data with plots on the real number line (dot plots, histograms, and box plots)."
- **S.ID.2:** "Use statistics appropriate to the shape of the data distribution to compare center (median, mean) and spread (interquartile range, standard deviation) of two or more different data sets."
- **S.ID.3:** "Interpret differences in shape, center, and spread in the context of the data sets, accounting for possible effects of extreme data points (outliers)."

Common Core has no high school standard for statistical questions, types of variable or one-variable categorical displays. Those rows give only the AP match.

**AP Statistics** (College Board's course and exam description, effective fall 2026) is used as a depth benchmark, by objective number. The lab isn't an AP course and isn't endorsed by College Board.

| Lesson | Skill id (`stats.…`) | Objective (student-facing) | Standard | AP match |
|---|---|---|---|---|
| 1 | `questions-and-variables.statistical-question` | I can tell a statistical question from one with a single fixed answer. | none | 1.1.B |
| 1 | `questions-and-variables.individuals-and-variables` | I can say who or what each row of a data set describes, and name the variables. | none | 1.2.A |
| 1 | `questions-and-variables.categorical-or-quantitative` | I can sort variables into categorical and quantitative, even when a category is written as a number. | none | 1.2.B |
| 1 | `questions-and-variables.data-context` | I can give the who, what, when, where and how of a data set, and say what it can't tell me. | none | 1.1.B, 1.2.A |
| 2 | `categorical-displays.frequency-tables` | I can turn counts into a relative frequency table. | none | 1.3.A, 1.3.B |
| 2 | `categorical-displays.bar-charts` | I can make and read a bar chart of categories. | none | 1.4.A |
| 2 | `categorical-displays.compare-relative-frequency` | I can compare groups of different sizes fairly, using percents. | none | 1.4.B, 1.4.C |
| 2 | `categorical-displays.misleading-graphs` | I can find what makes a graph misleading, and fix it. | none | 1.4.B |
| 3 | `quantitative-displays.dot-and-stem-plots` | I can make and read dot plots and stemplots. | S.ID.1 | 1.5.A |
| 3 | `quantitative-displays.histograms` | I can make a histogram, and explain how bin width changes the picture. | S.ID.1 | 1.5.A |
| 3 | `quantitative-displays.cumulative-graphs` | I can read a cumulative relative frequency graph. | none | 1.5.A, 1.6.A |
| 3 | `quantitative-displays.describe-distribution` | I can describe shape, center, spread and unusual features in context. | S.ID.3 | 1.6.A, 1.6.B |
| 4 | `center-and-spread.mean-and-median` | I can find the mean and the median, and say what each one means. | S.ID.2 | 1.7.A |
| 4 | `center-and-spread.iqr-and-range` | I can find the range and the interquartile range, and say what each one means. | S.ID.2 | 1.7.B |
| 4 | `center-and-spread.standard-deviation` | I can find a sample's standard deviation, and say what it means. | S.ID.2 | 1.7.B |
| 4 | `center-and-spread.resistance` | I can say which measures one extreme value changes, and why. | S.ID.3 | 1.7.F |
| 4 | `center-and-spread.choose-measures` | I can choose the center and spread that suit a distribution. | S.ID.2 | 1.7.F |
| 5 | `comparing-distributions.five-number-summary` | I can find the five-number summary and draw a box plot. | S.ID.1 | 1.7.A, 1.8.A |
| 5 | `comparing-distributions.outlier-rule` | I can use the 1.5 × IQR rule to flag possible outliers. | S.ID.3 | 1.7.D |
| 5 | `comparing-distributions.investigate-outliers` | I can decide what to do with an outlier, and justify it with evidence. | S.ID.3 | 1.7.D |
| 5 | `comparing-distributions.compare-groups` | I can compare two distributions in context: center, spread, outliers and shape. | S.ID.2, S.ID.3 | 1.7.E, 1.9.A, 1.9.B |

## A3. Prerequisite knowledge

This is the course's first unit, so it assumes only Algebra 1 and middle school statistics.

| Needed | Where it was taught | If a student lacks it |
|---|---|---|
| Percent as part ÷ whole; percent change | Before Algebra 1 | Lesson 2's workbench opens with one worked percent |
| Evaluating an expression with squares and a root | Algebra 1 Unit 1 (`alg1.evaluating-expressions`) | Lesson 4 builds the standard deviation as a table, one column at a time |
| Reading a dot plot, histogram or box plot | Algebra 1 Unit 9 (`alg1.data-representation`) | Lessons 3 and 5 build each graph from the data, so a first meeting is fine |
| Ordering a list and finding a middle | Before Algebra 1 | The log can be shown in date order or sorted |

## A4. Real-world sport context

**The scenario.** A small infrared counter stands at the **North Gate** trailhead of the **Ledger Loop**. It adds one each time something warm goes by. Four weeks of daily totals have come in. Ines asks one question: *how busy is this trail on a typical day?* The easy answer, the average of all 28 days, is about 145. Almost no day looks like that.

**What's real** (shown on the board, as context and never as affiliation):
- The Duluth Traverse in Minnesota is a mountain biking system of more than 100 miles. In summer 2021 it was studied with automated counters at eight places and 278 visitor surveys (F1).
- Its summer daily traffic ran from about 86 to about 265 (F2). Weekends were 1.8 to 2.9 times as busy as weekdays (F3), and weekday use peaked between 5 and 6 pm (F4).
- The study warns that counts aren't visits: one person can be counted once, twice or more (F6). One of its counters broke down and lost 33 days of data (F7).
- Minnesota's transportation department reported that spiders building webs in a bike counter made it report false numbers (F8).
- Researchers at Portland State University built checks that flag unusual counts, to be reviewed by whoever knows the data best (F9). They planned thresholds based on the median and interquartile range (F10).
- One city's trail counter logged nearly 6,000 visitors on July 4, when at least 12,000 were estimated to be there (F11).
- Connecticut's statewide trail census removes data corrupted by things like insects and moisture. Two people side by side may count as one (F12).
- Every infrared counter needs checking against people counted in person (F13).

**Simplifications** (brief §6):
- the log is a made-up four weeks (A1), with weekdays near 100 and weekends near 190 (A2)
- one event day is high and real (A3); one faulty day is high and false (A4); one rainy day is low and real (A5)
- no calibration factor is applied (A6)

**Fictional, and labelled so:** the association, the trail, both trailheads, Ines, the skills fair, the technician's note and every number.

**What the lab must not claim:**
- that trail managers use the 1.5 × IQR rule itself. The sources describe flagging, and *planned* thresholds built on the median and IQR (F9, F10)
- that a web fault looks like the one in the hourly log. The hour-by-hour pattern is invented (A4)

**Careers** (on the board): park visitor researcher (Three Rivers Park District) and statistician (O*NET 15-2041.00).

**Disclaimers, word for word:**
1. "This trail association and its data are fictional. The numbers are in the range real trail studies report."
2. "A trail counter counts passes, not people. Real programs also check each counter against counts made in person."
3. "A classroom report, not advice on managing a real trail."

## A5. The central model

**The log** (28 days at North Gate; the individuals are days):

| Week | Mon | Tue | Wed | Thu | Fri | Sat | Sun |
|---|---|---|---|---|---|---|---|
| 1 | 92 | 101 | 98 | 110 | 117 | 196 | 171 |
| 2 | 87 | 94 | **41** (heavy rain) | 84 | 113 | 214 | 162 |
| 3 | 78 | 96 | 104 | 106 | 121 | **486** (skills fair) | 238 |
| 4 | 91 | **412** (web on the sensor) | 102 | 99 | 108 | 185 | 148 |

**Its other columns,** by week:

| Week | High temperature (°F), Mon to Sun | Weather, Mon to Sun |
|---|---|---|
| 1 | 74, 76, 79, 81, 82, 84, 83 | all dry |
| 2 | 78, 75, 61, 68, 73, 80, 82 | Tuesday showers, **Wednesday heavy rain**, Thursday showers, the rest dry |
| 3 | 77, 79, 80, 78, 81, 83, 85 | Monday showers, the rest dry |
| 4 | 82, 80, 77, 76, 79, 81, 74 | Sunday showers, the rest dry |

The site code is 2 (North Gate) in every row. Mill Creek is 1.

**Summaries** (all computed in A10):

| Data | *n* | Mean | Median | Q1 | Q3 | IQR | SD | Fences | Flagged |
|---|---|---|---|---|---|---|---|---|---|
| All days | 28 | 144.79 | 107 | 95 | 166.5 | 71.5 | 97.29 | −12.25, 273.75 | 412, 486 |
| Weekdays | 20 | 112.7 | 100 | 91.5 | 109 | 17.5 | 72.49 | 65.25, 135.25 | 41, 412 |
| Weekdays without the web day | 19 | 96.95 | 99 | 91 | 108 | 17 | 17.54 | 65.5, 133.5 | 41 |
| Weekends | 8 | 225 | 190.5 | 166.5 | 226 | 59.5 | 109.33 | 77.25, 315.25 | 486 |
| Season without the web day | 100 | 126.11 | 108 | 91.5 | 168.5 | 77 | 57.89 | −24, 284 | 486 |

**The season** (101 days, Saturday to Monday; the log is days 52 to 79). The other 73 days are generated once from a fixed seed, so every student sees the same season. The strange Tuesday is day 74, and the graphs leave it out, so they show exactly 100 days and each count is also a percent.
- **Bins of 100:** 34, 59, 6, 0, 1. One lump and a speck.
- **Bins of 25:** 0, 2, 7, 25, 35, 2, 8, 14, 5, 1, then nothing until one day at 475 to 500. Two peaks with a dip between them.
- **Percent of days below** 50, 100, 150, 200, 250: 2, 34, 71, 93, 99.

**Four hourly logs** (midnight to 11 pm, 24 counts each):

| Day | Total | Between 8 pm and 5 am | What it looks like |
|---|---|---|---|
| An ordinary weekday (Wednesday, week 4) | 102 | 5 (4.9%) | builds through the day, peak at 5 pm, as F4 describes |
| The skills fair Saturday | 486 | 1 (0.2%) | quiet night, full from 8 am to 2 pm |
| The web Tuesday | 412 | 182 (44.2%) | hits at all hours, no daily pattern |
| The rainy Wednesday | 41 | 1 (2.4%) | an ordinary day, only smaller |

**Two surveys** (main activity, one answer each):

| Main activity | North Gate | Mill Creek |
|---|---|---|
| Mountain biking | 122 (61%) | 28 (35%) |
| Hiking or walking | 48 (24%) | 30 (37.5%) |
| Dog walking | 18 (9%) | 16 (20%) |
| Running | 8 (4%) | 4 (5%) |
| Other | 4 (2%) | 2 (2.5%) |
| **Total** | **200** | **80** |

North Gate's percents follow the real study (F5). Mill Creek is invented.

**What makes the numbers work:**
- **Resistance:** taking out one day moves the weekday standard deviation from 72.49 to 17.54, and the median only from 100 to 99.
- **A hidden outlier:** 41 is flagged among weekdays, but not when all 28 days are pooled.
- **Opposite decisions:** 412 and 486 look alike in a list. One goes, with a reason. The other stays, with a note.

**What's meaningful:** counts are whole and never negative, so a fence below 0 simply means no day can be flagged as low. A fence is a boundary, not a count.

## A6. Lessons: progressive teaching sequence

### Lesson 1: The Log (`stats.questions-and-variables`)

1. **Hook:** Ines: "People keep asking me if North Gate is busy. I'd like to answer with data. Here's the counter's log. Before you calculate anything, tell me what's actually in it."
2. **Objectives:** `statistical-question`, `individuals-and-variables`, `categorical-or-quantitative`, `data-context`.
3. **Concepts and explanations:**
   - **Statistical questions.**
     - *Simple:* you need data that vary to answer one. "How many passes on a typical day?" is statistical. "How many passes last Monday?" is a lookup.
     - *Advanced:* a good one names a variable, a group, a place and a time, so two people would collect the same data.
     - *Common errors:* asking for one fixed fact (`fixed-answer`); leaving a word like "busy" undefined (`vague-question`).
   - **Individuals and variables.**
     - *Simple:* read one row. Whatever it describes is an individual. Each column is a variable.
     - *Advanced:* the same counter can give a daily log (individuals are days) and an hourly log (individuals are hours).
     - *Common errors:* assuming the individuals are people (`people-as-individuals`); naming a column (`variable-as-individual`).
   - **Categorical or quantitative.**
     - *Simple:* would an average mean anything? Then it's quantitative. If the value only names a group, it's categorical.
     - *Advanced:* codes, ZIP codes and bib numbers are categories written in digits.
     - *Common errors:* calling anything with digits quantitative (`number-means-quantitative`).
   - **Context.**
     - *Simple:* who, what, when, where and how. A number without them can't be compared.
     - *Advanced:* the counter measures *passes*. One person out and back makes two, and two riders side by side may make one (F6, F12).
     - *Common errors:* reading passes as people (`passes-as-people`); comparing numbers from different settings (`context-missing`).
4. **Predict first:** "The first Saturday logged 196 passes. How many people was that?" (196 / Fewer than 196 / More than 196 / Can't tell from the count alone.) Revealed on the counter bench. The last option is the fullest answer; "Fewer" is accepted as likely, with the reason.
5. **Worked example: from a hunch to a question.**
   - **The hunch:** "People stay longer on weekends."
   - **The variable:** time on the trail, in hours.
   - **The group, place and time:** visitors surveyed at North Gate this summer.
   - **The question:** "How do weekend visitors' hours on the trail compare with weekday visitors'?"
   - **The data:** individuals are visitors. Hours is quantitative. Weekend or weekday is categorical.
   - **In context:** the counter can't answer this one. It never sees how long anyone stays.
6. **Interactive activity: the counter bench.** Set how many riders go out and back, ride through once, or pass side by side. The counter shows passes next to people.
   - **Discovery:** very different groups of people can give the same count.
7. **Guided practice:** `l-stat`, `l-fix`, `l-ind`, `l-ind2`, `l-cat`, `l-site`, `l-pass`, `l-people`, `l-context`, `l-write`.
8. **Knowledge check:** `kc-l-1`, `kc-l-2`, `kc-l-3`.
9. **Independent practice:** "New columns" (`p-l-vars`) and "New questions" (`p-l-stat`), 8 sheets.
10. **Completion:** badge **Log Reader**.

### Lesson 2: Who's Out There (`stats.categorical-displays`)

1. **Hook:** Ines: "Volunteers asked visitors at both trailheads what they came to do. North Gate has more hikers, so the hiking map should go there. Right?"
2. **Objectives:** `frequency-tables`, `bar-charts`, `compare-relative-frequency`, `misleading-graphs`.
3. **Concepts and explanations:**
   - **Frequency and relative frequency.**
     - *Simple:* frequency is a count. Relative frequency is that count ÷ the group's own total.
     - *Advanced:* percents add to 100 only when each individual is in exactly one category. "Tick all that apply" can pass 100.
     - *Common errors:* giving the count (`count-not-percent`); dividing by another group's total (`wrong-whole`); expecting 100 every time (`must-be-100`).
   - **Bar charts.**
     - *Simple:* one bar per category, with gaps. The height is the count or the percent.
     - *Advanced:* categories have no number line, so a bar chart has no skew, center or spread.
     - *Common errors:* reading a shape into it (`shape-of-categories`); reading a percent axis as a count (`percent-not-count`).
   - **Fair comparisons.**
     - *Simple:* when totals differ, compare percents.
     - *Advanced:* a share describes the visitors who were asked, not everyone who uses the trail.
     - *Common errors:* comparing counts (`compare-counts`).
   - **Misleading graphs.**
     - *Simple:* bars are compared by height, so the axis starts at 0.
     - *Advanced:* picture graphs mislead through area: twice the height and twice the width is four times the ink.
     - *Common errors:* trusting drawn heights (`axis-not-zero`); dividing a change by the new value (`percent-of-new`); seeing only the height (`area-doubles`).
4. **Predict first:** "48 of 200 visitors at North Gate were hiking, and 30 of 80 at Mill Creek. At which trailhead are hikers a bigger share?" Revealed when both bar charts switch from counts to percents.
5. **Worked example: the rest of North Gate's table.**
   - **Dog walking:** 18 ÷ 200 = 9%.
   - **Running:** 8 ÷ 200 = 4%. **Other:** 4 ÷ 200 = 2%.
   - **Check:** with the two you find yourself, the column must add to 100%.
   - **In context:** about 1 visitor in 11 surveyed came mainly to walk a dog.
6. **Interactive activity: two benches.**
   - **Count or percent:** both trailheads' bars on one scale, with a switch between counts and percents. **Discovery:** the taller hiking bar changes trailhead.
   - **The flyer:** slide the axis start from 0 to 75 on a chart of 80 and 100 passes. The drawn ratio and the true ratio sit side by side. **Discovery:** only an axis from 0 makes them equal.
7. **Guided practice:** `w-rel`, `w-creek`, `w-table`, `w-bar`, `w-compare`, `w-order`, `w-axis`, `w-true`, `w-fix`, `w-picto`, `w-over100`, `w-write`.
8. **Knowledge check:** `kc-w-1`, `kc-w-2`, `kc-w-3`.
9. **Independent practice:** "New surveys" (`p-w-share`) and "New flyers" (`p-w-axis`), 8 sheets.
10. **Completion:** badge **Fair Comparison**.

### Lesson 3: The Shape of a Season (`stats.quantitative-displays`)

1. **Hook:** Ines: "Last year's report had one graph with one big lump, so we planned for one kind of day. Our volunteers say Saturdays feel like a different trail."
2. **Objectives:** `dot-and-stem-plots`, `histograms`, `cumulative-graphs`, `describe-distribution`.
3. **Concepts and explanations:**
   - **Dot plots and stemplots.**
     - *Simple:* every day is a dot or a leaf, so nothing is lost. Always give a key: 8 | 4 means 84.
     - *Advanced:* stems are a number line, so empty stems stay. A value far away can be listed as "HI".
     - *Common errors:* misreading the key (`stem-leaf`); dropping a gap or a far-off dot (`gap-dropped`).
   - **Histograms.**
     - *Simple:* equal bins, bars that touch, height for how many. A value on an edge goes in the bin that starts there.
     - *Advanced:* bin width is a choice. Too wide hides features, and too narrow shows noise, so try several.
     - *Common errors:* edges in the wrong bin (`bin-edge`); treating one picture as the truth (`bin-width-truth`).
   - **Cumulative relative frequency graphs.**
     - *Simple:* the height at a value is the percent of days *below* it. Subtract two heights to get the percent between them.
     - *Advanced:* the steepest part is where the most days are. The median is where the height reaches 50%.
     - *Common errors:* reading "above" (`cum-as-above`); reading the axis (`cum-as-count`); not subtracting (`cum-not-subtracted`).
   - **Describing a distribution.**
     - *Simple:* shape, center, spread, unusual features, always with the variable and its units.
     - *Advanced:* skew is named for the long tail. Two peaks often mean two groups mixed together.
     - *Common errors:* naming skew for the peak (`tail-side`); adding a cause or an opinion (`description-not-opinion`).
4. **Predict first:** "If the bins get narrower, what could happen to the single lump?" (It stays one lump / It could split into two / The data change / It disappears.) Revealed on the bin bench.
5. **Worked example: the weekday stemplot, then one reading.**
   - **The data:** the 19 ordinary weekdays, with the strange Tuesday noted as "HI: 412".
   - **The stems:** 4 to 12. The stems 5 and 6 are empty and stay. Key: 8 | 4 means 84 passes.
   - **The leaves, in order:** 4 | 1 · 5 | · 6 | · 7 | 8 · 8 | 4 7 · 9 | 1 2 4 6 8 9 · 10 | 1 2 4 6 8 · 11 | 0 3 7 · 12 | 1.
   - **One cumulative reading:** the season graph's height at 150 is 71%, so 71 of the 100 days had fewer than 150 passes.
   - **In context:** most weekdays sit from the 80s to the 110s, and one very quiet day sits alone.
6. **Interactive activity: the bin bench.** Switch between the log and the season, and between bins of 100, 50 and 25. Colour-and-pattern the bars by weekday and weekend. A second tab reads the cumulative graph with a movable marker.
   - **Discovery:** the two peaks near 100 and 190 are weekdays and weekends.
   - The bench says: "Day 74 is left out of this graph. You'll decide about it in Lesson 5."
7. **Guided practice:** `s-stem`, `s-stem-n`, `s-dot`, `s-gap`, `s-bins`, `s-width`, `s-shape`, `s-cum`, `s-cum2`, `s-cum3`, `s-describe`, `s-write`.
8. **Knowledge check:** `kc-s-1`, `kc-s-2`, `kc-s-3`.
9. **Independent practice:** "New stemplot" (`p-s-stem`) and "New cumulative graph" (`p-s-cum`), 8 sheets.
10. **Completion:** badge **Shape Spotter**.

### Lesson 4: A Typical Day (`stats.center-and-spread`)

1. **Hook:** Ines: "I averaged the weekdays and got 113. But 18 of our 20 weekdays were below 120, and most were near 100. What went wrong?"
2. **Objectives:** `mean-and-median`, `iqr-and-range`, `standard-deviation`, `resistance`, `choose-measures`.
3. **Concepts and explanations:**
   - **Mean and median.**
     - *Simple:* the mean is the total shared equally. The median is the middle of the sorted list.
     - *Advanced:* the mean is the balance point. A long tail pulls it, so mean > median when the skew is right.
     - *Common errors:* swapping them (`mean-median-swap`); not sorting (`unsorted`); stopping at the total (`sum-not-mean`).
   - **Range and IQR.**
     - *Simple:* range is maximum − minimum. IQR is Q3 − Q1, the width of the middle half.
     - *Advanced:* Q1 and Q3 here are the medians of each half. Other software may differ a little.
     - *Common errors:* mixing them up (`range-as-iqr`); taking one value instead of averaging two (`quartile-position`).
   - **Standard deviation.**
     - *Simple:* a typical distance from the mean, in the data's own units.
     - *Advanced:* square each deviation, add, divide by *n* − 1, take the root. Dividing by *n* − 1 makes up for measuring from the sample's own mean. Unit 7 shows why.
     - *Common errors:* subtracting backward (`deviation-order`); stopping at the variance (`variance-not-root`); dividing by *n* (`divide-by-n`); averaging the distances (`average-deviation`); treating it as a limit (`sd-as-range`).
   - **Resistance.**
     - *Simple:* the median and IQR hardly move when one value is extreme. The mean, standard deviation and range do.
     - *Advanced:* resistant measures use position, and the others use size.
     - *Common errors:* thinking the median must move too (`resist-mean`); losing a value or using the old count (`left-out-value`, `old-n`).
   - **Choosing.**
     - *Simple:* skewed or with outliers: median and IQR. Roughly symmetric without outliers: mean and standard deviation.
     - *Advanced:* report a matching pair, and look at a graph first.
     - *Common errors:* always using the mean (`choose-by-habit`).
4. **Predict first:** "One day of 412 joins a week of ordinary days near 100. What happens to the mean and to the median?" (Both jump / The mean jumps and the median barely moves / The median jumps / Neither.) Revealed on the drag-a-day bench.
5. **Worked examples:**
   - **Week 1's standard deviation** (92, 101, 98, 110, 117):
     - the mean is 518 ÷ 5 = 103.6
     - the deviations are −11.6, −2.6, −5.6, 6.4 and 13.4
     - the squares add to 393.2
     - 393.2 ÷ 4 = 98.3, and √98.3 ≈ 9.91 passes
     - **In context:** that week's weekdays were typically about 10 passes from the mean.
   - **The IQR of weeks 1 and 3's ten weekdays** (78, 92, 96, 98, 101, 104, 106, 110, 117, 121):
     - the halves have five days each, so Q1 = 96 and Q3 = 110
     - IQR = 14, and the range is 121 − 78 = 43
     - **In context:** the middle half of those days spans only 14 passes.
6. **Interactive activity: the drag-a-day bench.** Week 4's five weekdays, with Tuesday on a slider from 60 to 500. The mean, median, range and standard deviation of the five update, with markers on a dot plot. The IQR (with the median and range for comparison) is shown for all 20 weekdays, with this Tuesday among them, because with five values one day moves a quartile almost one for one. *(Addendum 1)*
   - **Discovery:** past 102, the median stops moving, while the mean keeps going.
7. **Guided practice:** `t-mean`, `t-median`, `t-spread`, `t-iqr`, `t-dev`, `t-sd`, `t-sd4`, `t-sd-mean`, `t-resist`, `t-which`, `t-skew`, `t-choose`, `t-total`, `t-write`.
8. **Knowledge check:** `kc-t-1`, `kc-t-2`, `kc-t-3`.
9. **Independent practice:** "New week" for center (`p-t-center`) and standard deviation (`p-t-sd`), 8 sheets.
10. **Completion:** badge **Typical Day**.

### Lesson 5: Flag It, Then Find Out (`stats.comparing-distributions`)

1. **Hook:** Ines: "Two days over 400. Last year someone just deleted anything that big. I don't want to throw away a good Saturday. How do we decide?"
2. **Objectives:** `five-number-summary`, `outlier-rule`, `investigate-outliers`, `compare-groups`.
3. **Concepts and explanations:**
   - **Five-number summary and box plot.**
     - *Simple:* minimum, Q1, median, Q3, maximum. The box is the middle half.
     - *Advanced:* when outliers are drawn as points, each whisker ends at the farthest day that isn't flagged.
     - *Common errors:* ending a whisker at the fence (`fence-as-whisker`); reading a long box as more days (`box-length-count`); expecting it to show peaks (`box-hides-shape`).
   - **The 1.5 × IQR rule.**
     - *Simple:* go 1.5 × IQR below Q1 and above Q3. Flag anything outside.
     - *Advanced:* the fences depend on the group. Pool two groups, and a strange day can hide.
     - *Common errors:* starting from the median or the wrong quartile (`fence-from-median`, `fence-from-q1`, `fence-no-q3`); leaving out the 1.5 (`fence-no-1.5`); reading a fence backward (`fence-side`); pooling (`pooled-hides`).
   - **Investigating.**
     - *Simple:* a flag is a question. Evidence answers it.
     - *Advanced:* a true value stays, with a note. A false one goes, with a written reason. Nothing is replaced by a guess. A real program also removes corrupted counts (F12).
     - *Common errors:* `flag-means-delete`, `flag-means-error`, `keep-all`, `invent-data`.
   - **Comparing groups.**
     - *Simple:* compare centers and spreads, using comparing words and units, and mention outliers.
     - *Advanced:* look at a dot plot or histogram too, because a box plot can hide two peaks. Counts don't give causes.
     - *Common errors:* comparing only the centers (`compare-center-only`); ignoring how much the groups overlap (`overlap-ignored`).
4. **Predict first:** "Two days stand far above the rest: 412 and 486. What should we do?" (Delete both / Keep both / Look into each one first / Keep only the smaller.) Revealed on the evidence board.
5. **Worked example: the weekend box plot.**
   - **The data, in order:** 148, 162, 171, 185, 196, 214, 238, 486.
   - **The five numbers:** 148, 166.5, 190.5, 226, 486.
   - **The fences:** IQR = 59.5, and 1.5 × 59.5 = 89.25. So 166.5 − 89.25 = 77.25 and 226 + 89.25 = 315.25.
   - **The flag:** 486 is above 315.25. The right whisker ends at 238.
   - **In context:** one weekend day is unusual *for a weekend*. The rule can't say why.
6. **Interactive activity: the evidence board.**
   - Box plots for all days, weekdays and weekends on one scale, with fences you can show.
   - Choose a flagged day to open its hourly log, the weather, the calendar and the technician's notes.
   - Record a decision (keep or remove) and a reason. The plots and summaries redraw from the decision, and it goes in the brief.
   - **Discovery:** the 41 appears as a flag only when weekdays are judged alone. Two days with similar totals get opposite decisions.
7. **Guided practice:** `o-five`, `o-fence`, `o-flags`, `o-whisker`, `o-pooled`, `o-night`, `o-web`, `o-event`, `o-rain`, `o-clean`, `o-compare`, `o-box`, `o-write`.
8. **Knowledge check:** `kc-o-1`, `kc-o-2`, `kc-o-3`.
9. **Independent practice:** "New fences" (`p-o-fence`) and "New cases" (`p-o-decide`), 8 sheets.
10. **Completion:** badge **Data Detective**.

## A7. Question bank (every question)

**How to read the tables:**
- "(± 0.06)" is the accepted window. It takes answers rounded to 1 decimal place. Answers without a window must be exact.
- Percents are typed as percents ("61", with or without "%").
- In a trap, the first entry is the wrong answer, then its misconception code (A8), then the feedback.
- Options are listed with the right ones first. The lab shuffles them.
- Written answers are saved for the tutor, never marked, and shown beside the sample afterward.

### Lesson 1: The Log

| ID | Skill | Level | Type | Prompt | Answer | Hints (1 → 3) | Solution | Traps (value → code → feedback) |
|---|---|---|---|---|---|---|---|---|
| `l-stat` | `statistical-question` | Beginner | multi | Tick every **statistical** question: one whose answer comes from data that vary. Options: How many passes does North Gate get on a weekday? · Do weekend days get more passes than weekdays? · How many passes were logged on the first Monday? · How many days does the log cover? | How many passes does North Gate get on a weekday? · Do weekend days get more passes than weekdays? | 1. Would you expect different days to give different answers?<br>2. A fact you can look up once isn’t statistical.<br>3. Two of the four ask about many days. | Counts vary from day to day, so the weekday question and the weekend question need a whole set of data. The other two have one fixed answer. | How many passes were logged on the first Monday? → `fixed-answer` → “That’s one number in the log. It doesn’t vary.”<br>How many days does the log cover? → `fixed-answer` → “Count them once and you’re done: 28.” |
| `l-fix` | `statistical-question` | Intermediate | choice | Ines asks, “Is North Gate busy?” Which version is a clear statistical question? Options: How many passes does North Gate get on a typical summer day? · Is North Gate really busy? · How many passes did North Gate get last Saturday? · Why is North Gate so busy? | How many passes does North Gate get on a typical summer day? | 1. What would you measure?<br>2. It needs a variable, a place and a time.<br>3. “Passes”, “North Gate”, “a summer day”. | It names the variable (passes), the place and the time, and its answer varies from day to day. | Is North Gate really busy? → `vague-question` → “The word “busy” still isn’t defined, so no data could answer it.”<br>How many passes did North Gate get last Saturday? → `fixed-answer` → “That has one fixed answer.”<br>Why is North Gate so busy? → `vague-question` → “It assumes the answer, and counts alone can’t say why.” |
| `l-ind` | `individuals-and-variables` | Beginner | choice | In the counter’s log, each row holds one date, its weather and its count. Who or what are the **individuals**? Options: The days · The riders · The counts · The counter | The days | 1. What does one row describe?<br>2. A row isn’t a person here.<br>3. Each row is one date. | One row is one day, so the individuals are the 28 days. | The riders → `people-as-individuals` → “No row describes a rider. Each row describes a day.”<br>The counts → `variable-as-individual` → “The count is a variable: something recorded about each day.”<br>The counter → `variable-as-individual` → “The counter collected the data. The rows describe days.” |
| `l-ind2` | `individuals-and-variables` | Beginner | choice | In the trailhead survey, each row holds one visitor’s main activity, age and hours on the trail. What are the individuals? Options: The visitors surveyed · The activities · The days the survey ran · Everyone who uses the trail | The visitors surveyed | 1. Again, read one row.<br>2. The same trailhead can have data sets with different individuals.<br>3. One row is one person who was asked. | One row is one surveyed visitor. The same place, but different individuals from the log. | The activities → `variable-as-individual` → “Activity is a variable recorded about each visitor.”<br>The days the survey ran → `context-missing` → “That’s when the data were collected, not what a row describes.”<br>Everyone who uses the trail → `people-as-individuals` → “Only the visitors who were asked are in the data.” |
| `l-cat` | `categorical-or-quantitative` | Beginner | multi | The log’s columns are Day of the week, Weather, High temperature (°F), Passes and Site code. Tick every **categorical** one. Options: Day of the week · Weather (dry, showers, heavy rain) · High temperature (°F) · Passes · Site code (1 = Mill Creek, 2 = North Gate) | Day of the week · Weather (dry, showers, heavy rain) · Site code (1 = Mill Creek, 2 = North Gate) | 1. Would an average of the column mean anything?<br>2. Numbers can be used as names.<br>3. Three columns only sort days into groups. | Day, weather and site code put each day in a group. Temperature and passes are amounts you could average. | High temperature (°F) → `number-means-quantitative` → “A temperature is a measurement, and an average temperature makes sense.”<br>Passes → `number-means-quantitative` → “A count is quantitative.” |
| `l-site` | `categorical-or-quantitative` | Intermediate | choice | Site code is written as a number. Why is it still categorical? Options: The number is a label: an average site code of 1.5 means nothing. · It has only two values. · It’s a whole number. · It isn’t categorical: it’s a number. | The number is a label: an average site code of 1.5 means nothing. | 1. What would “average site code” tell you?<br>2. A code names a place.<br>3. Labels can be digits. | The code names a trailhead. Arithmetic with it is meaningless, and that’s the test. | It has only two values. → `number-means-quantitative` → “A count can have only two values and still be quantitative.”<br>It’s a whole number. → `number-means-quantitative` → “Counts are whole numbers too, and they’re quantitative.”<br>It isn’t categorical: it’s a number. → `number-means-quantitative` → “Ask whether doing arithmetic with it makes sense.” |
| `l-pass` | `data-context` | Intermediate | number | One morning 40 riders go out and back past the counter, and 12 ride through once. Nobody is missed. How many passes does it log? | 92 passes | 1. Out and back passes the counter twice.<br>2. 40 × 2, then the 12.<br>3. 80 + 12. | 40 × 2 + 12 = 92 passes by 52 people. The counter counts passes, not people (F6). | 52 → `passes-as-people` → “That’s people. The 40 riders each pass twice.”<br>104 → `passes-as-people` → “Only the out-and-back riders pass twice.” |
| `l-people` | `data-context` | Advanced | number | The first Saturday logged 196 passes. If **every** visitor went out and back, how many visits was that? | 98 visits | 1. Each visit makes two passes.<br>2. Work backward from 196.<br>3. 196 ÷ 2. | 196 ÷ 2 = 98 visits. Real trail programs make the same estimate where most traffic is out and back (F12). | 392 → `passes-as-people` → “Doubling goes the wrong way: each visit already made two passes.”<br>196 → `passes-as-people` → “That’s passes. Each visit made two.” |
| `l-context` | `data-context` | Intermediate | choice | Someone compares North Gate’s June counts with Mill Creek’s October counts and says North Gate is the busier trail. What part of the context makes that unfair? Options: When the data were collected · Who collected the data · What was counted · Nothing: the bigger number wins | When the data were collected | 1. Who, what, when, where, how: which one differs here, and would change the count?<br>2. June and October aren’t alike.<br>3. It’s the time of year. | Both count passes, but in different seasons. The gap could be the month and not the trail. | Who collected the data → `context-missing` → “The same crew could run both counters and the comparison would still be unfair.”<br>What was counted → `context-missing` → “Both counters log passes.”<br>Nothing: the bigger number wins → `context-missing` → “A number without its context can’t be compared.” |
| `l-write` | `statistical-question` | Advanced | written | Write Ines’s question as a statistical question, then name the individuals, the variable and its type. | Saved, not marked. Sample in the Solution column. | 1. Name the place and the days.<br>2. Use a number with its unit.<br>3. Say what the data can’t show. | “How many passes does North Gate get on a typical summer day?” The individuals are days. The variable is passes logged, which is quantitative. | — |
| `kc-l-1` | `statistical-question` | Beginner | choice | Which one is a statistical question? Options: How long do visitors spend on the trail? · How long is the trail? · What time does the gate open? · How many counters does the association own? | How long do visitors spend on the trail? | 1. Which answer varies?<br>2. Think of asking many visitors.<br>3. Visits have different lengths. | Visit length varies from visitor to visitor. The others have one answer each. | How long is the trail? → `fixed-answer` → “The trail has one length.”<br>What time does the gate open? → `fixed-answer` → “One posted time.”<br>How many counters does the association own? → `fixed-answer` → “One number, counted once.” |
| `kc-l-2` | `categorical-or-quantitative` | Intermediate | multi | A survey records Home ZIP code, Age, First visit (yes or no), Hours on the trail and Main activity. Tick every **categorical** variable. Options: Home ZIP code · Age · First visit · Hours on the trail · Main activity | Home ZIP code · First visit · Main activity | 1. Which could you average?<br>2. A ZIP code names a place.<br>3. Three of the five are categories. | ZIP code, first visit and activity sort people into groups. Age and hours are amounts. | Age → `number-means-quantitative` → “An average age makes sense, so it’s quantitative.”<br>Hours on the trail → `number-means-quantitative` → “Hours are an amount.” |
| `kc-l-3` | `individuals-and-variables` | Intermediate | choice | The counter also makes an hourly log: one row per hour, with the passes in that hour. What are the individuals in **that** data set? Options: The hours · The days · The passes · The riders | The hours | 1. Read one row.<br>2. The same counter, summed differently.<br>3. One row is one hour. | The individuals are whatever one row describes: here, an hour. | The days → `variable-as-individual` → “That was the daily log. Here one row is one hour.”<br>The passes → `variable-as-individual` → “Passes are the variable.”<br>The riders → `people-as-individuals` → “No row describes a person.” |

### Lesson 2: Who’s Out There

| ID | Skill | Level | Type | Prompt | Answer | Hints (1 → 3) | Solution | Traps (value → code → feedback) |
|---|---|---|---|---|---|---|---|---|
| `w-rel` | `frequency-tables` | Beginner | fields | North Gate’s survey asked 200 visitors: 122 were mountain biking and 48 were hiking or walking. Find each relative frequency, as a percent. | Mountain biking: 61% (± 0.06); Hiking or walking: 24% (± 0.06) | 1. Relative frequency = count ÷ total.<br>2. The total is 200.<br>3. 122 ÷ 200 and 48 ÷ 200. | 122 ÷ 200 = 61%. 48 ÷ 200 = 24%. | Mountain biking 122 → `count-not-percent` → “That’s the count. Divide by the 200 asked.”<br>Hiking or walking 48 → `count-not-percent` → “That’s the count. Divide by the 200 asked.” |
| `w-creek` | `frequency-tables` | Beginner | number | At Mill Creek, 30 of the 80 visitors asked were hiking or walking. What percent is that? | 37.5% (± 0.06) | 1. Use Mill Creek’s own total.<br>2. 30 ÷ 80.<br>3. 0.375 as a percent. | 30 ÷ 80 = 0.375 = 37.5%. | 30 → `count-not-percent` → “That’s the count, not the percent.”<br>10.7 → `wrong-whole` → “You divided by both surveys together. Use Mill Creek’s 80.”<br>15 → `wrong-whole` → “You divided by North Gate’s 200. Use Mill Creek’s 80.” |
| `w-table` | `frequency-tables` | Intermediate | fields | Complete Mill Creek’s relative frequency table: 16 were dog walking and 4 were running, out of 80. | Dog walking: 20% (± 0.06); Running: 5% (± 0.06) | 1. Each count ÷ 80.<br>2. 16 ÷ 80 is one fifth.<br>3. 4 ÷ 80 is one twentieth. | 16 ÷ 80 = 20%, and 4 ÷ 80 = 5%. With 35%, 37.5% and 2.5%, the column adds to 100%. | Dog walking 16 → `count-not-percent` → “That’s the count.”<br>Dog walking 8 → `wrong-whole` → “You divided by North Gate’s 200.”<br>Running 4 → `count-not-percent` → “That’s the count.”<br>Running 2 → `wrong-whole` → “You divided by North Gate’s 200.” |
| `w-bar` | `bar-charts` | Beginner | number | You draw Mill Creek’s **relative frequency** bar chart. 28 of 80 were mountain biking. How tall is that bar, in percent? | 35% (± 0.06) | 1. The axis shows percents.<br>2. 28 ÷ 80.<br>3. A little over a third. | 28 ÷ 80 = 35%, so the bar reaches 35 on the percent axis. | 28 → `count-not-percent` → “A relative frequency axis shows percents, not counts.”<br>14 → `wrong-whole` → “Use Mill Creek’s total, 80.” |
| `w-compare` | `compare-relative-frequency` | Intermediate | choice | North Gate’s survey found 48 hikers and Mill Creek’s found 30. At which trailhead are hikers a bigger **share** of visitors? Options: Mill Creek: 37.5% against 24% · North Gate: 48 is more than 30 · They’re the same · You can’t compare two surveys of different sizes | Mill Creek: 37.5% against 24% | 1. The surveys had different totals.<br>2. Use the two percents you found.<br>3. 48 ÷ 200 and 30 ÷ 80. | 30 ÷ 80 = 37.5% is more than 48 ÷ 200 = 24%. North Gate’s bigger count comes from asking more people. | North Gate: 48 is more than 30 → `compare-counts` → “North Gate asked 200 people and Mill Creek 80. Compare percents.”<br>They’re the same → `compare-counts` → “Work out each percent first.”<br>You can’t compare two surveys of different sizes → `compare-counts` → “You can: that’s what relative frequency is for.” |
| `w-order` | `bar-charts` | Intermediate | choice | A volunteer says Mill Creek’s bar chart is “skewed to the right”. What’s wrong? Options: The categories have no order, so the bars could be drawn in any order. · It’s skewed to the left. · There are too few bars to tell. · Nothing: the tall bars are on the left. | The categories have no order, so the bars could be drawn in any order. | 1. Could you swap two bars?<br>2. Dog walking isn’t “more” than running.<br>3. Shape needs a number line. | Skew describes data on a number line. Activities can be listed in any order. | It’s skewed to the left. → `shape-of-categories` → “Shape words don’t apply to categories at all.”<br>There are too few bars to tell. → `shape-of-categories` → “More categories wouldn’t help: they’d still have no order.”<br>Nothing: the tall bars are on the left. → `shape-of-categories` → “Swap two bars and the “shape” changes, though the data didn’t.” |
| `w-axis` | `misleading-graphs` | Intermediate | number | A flyer shows last summer’s average of 100 passes a day and this summer’s 110. Its axis starts at 90. How many times as **tall** is the second bar as the first? | 2 times (± 0.02) | 1. Bars are drawn up from 90.<br>2. Their heights are 10 and 20.<br>3. 20 ÷ 10. | 110 − 90 = 20 and 100 − 90 = 10, so the second bar is drawn 2 times as tall. | 1.1 → `axis-not-zero` → “That’s the true ratio. The flyer draws only the part above 90.”<br>10 → `axis-not-zero` → “That’s the difference. Compare the two drawn heights.” |
| `w-true` | `misleading-graphs` | Intermediate | number | What was the **true** percent increase, from 100 passes a day to 110? | 10% (± 0.06) | 1. Change ÷ the starting value.<br>2. (110 − 100) ÷ 100.<br>3. 10 ÷ 100. | 10 ÷ 100 = 10%. The flyer makes a 10% rise look like a doubling. | 100 → `axis-not-zero` → “That’s how the picture looks. Use the numbers.”<br>9.09 → `percent-of-new` → “Divide by the starting value, 100, not the new one.” |
| `w-fix` | `misleading-graphs` | Intermediate | multi | Tick every change that makes the flyer’s bar chart **honest**. Options: Start the axis at 0 · Label the axis “Average passes a day” · Make both bars wider · Use a brighter color for this year | Start the axis at 0 · Label the axis “Average passes a day” | 1. Which change makes the heights match the numbers?<br>2. A reader also needs to know what’s measured.<br>3. Two of the four. | With the axis from 0, the bars are 100 and 110 tall, and they look nearly the same, as they should. The label says what was counted. | Make both bars wider → `axis-not-zero` → “Width doesn’t change the misleading heights.”<br>Use a brighter color for this year → `axis-not-zero` → “Color draws the eye, but it doesn’t fix the heights.” |
| `w-picto` | `misleading-graphs` | Advanced | number | Another flyer shows “twice as many riders” with a bike icon drawn twice as tall **and** twice as wide. How many times as much **area** does the big icon cover? | 4 times (± 0.02) | 1. Area grows with height and width.<br>2. 2 times one way, 2 times the other.<br>3. 2 × 2. | 2 × 2 = 4 times the area, so a doubling looks like four times as many. Repeat the same icon instead. | 2 → `area-doubles` → “That’s the height. The width doubled too.” |
| `w-over100` | `frequency-tables` | Advanced | choice | Another survey question says “tick **every** activity you did today”. Its percents add to 150%. What’s the best explanation? Options: Some visitors ticked more than one activity. · The arithmetic must be wrong. · More than 100% of visitors answered. · The sample was too big. | Some visitors ticked more than one activity. | 1. Can one person be in two categories?<br>2. “Main activity” allowed one answer.<br>3. “Every activity” allows several. | Each percent is out of all visitors, and one visitor can be counted in several rows. | The arithmetic must be wrong. → `must-be-100` → “Percents add to 100 only when each person is in exactly one category.”<br>More than 100% of visitors answered. → `must-be-100` → “Nobody answers twice. They can tick twice.”<br>The sample was too big. → `must-be-100` → “Sample size doesn’t change what percents add to.” |
| `w-write` | `compare-relative-frequency` | Advanced | written | In two sentences, tell Ines how the visitors at the two trailheads differ. Use percents. | Saved, not marked. Sample in the Solution column. | 1. Name the place and the days.<br>2. Use a number with its unit.<br>3. Say what the data can’t show. | Most visitors surveyed at North Gate were mountain biking (61%), but at Mill Creek biking (35%) and hiking (37.5%) were about even. Dog walkers were also a larger share at Mill Creek, 20% against 9%. | — |
| `kc-w-1` | `frequency-tables` | Beginner | number | 18 of 45 visitors surveyed on a rainy day were walking a dog. What percent? | 40% (± 0.06) | 1. 18 ÷ 45.<br>2. Simplify: 2 ÷ 5.<br>3. 0.4. | 18 ÷ 45 = 0.4 = 40%. | 18 → `count-not-percent` → “That’s the count.”<br>250 → `wrong-whole` → “Upside down: divide the part by the whole.”<br>66.7 → `wrong-whole` → “Divide by everyone asked (45), not by the others (27).” |
| `kc-w-2` | `compare-relative-frequency` | Intermediate | choice | At North Gate 9% of visitors were dog walking (18 of 200). At Mill Creek it was 20% (16 of 80). Which statement is right? Options: Dog walking is more common among Mill Creek’s visitors surveyed. · Dog walking is more common at North Gate, because 18 is more than 16. · Mill Creek has more dog walkers in all. · Nothing can be said. | Dog walking is more common among Mill Creek’s visitors surveyed. | 1. Counts or percents?<br>2. The totals are 200 and 80.<br>3. 20% against 9%. | 20% of Mill Creek’s sample against 9% of North Gate’s. | Dog walking is more common at North Gate, because 18 is more than 16. → `compare-counts` → “The totals differ. Compare percents.”<br>Mill Creek has more dog walkers in all. → `compare-counts` → “A share isn’t a total, and the survey didn’t count everyone.”<br>Nothing can be said. → `compare-counts` → “Relative frequencies can be compared.” |
| `kc-w-3` | `misleading-graphs` | Intermediate | choice | A bar chart of 300 and 330 passes has an axis from 290 to 340. What does a quick reader wrongly see? Options: The second bar looks 4 times as tall, though the rise is 10%. · The second bar looks shorter. · The bars look equal. · Nothing: the axis has labels, so it’s fair. | The second bar looks 4 times as tall, though the rise is 10%. | 1. Measure each bar from 290.<br>2. 10 and 40.<br>3. The true rise is 30 ÷ 300. | Drawn heights 10 and 40 look like 4 times. The true change is 30 ÷ 300 = 10%. | The second bar looks shorter. → `axis-not-zero` → “It’s taller. The question is how much.”<br>The bars look equal. → `axis-not-zero` → “From 290 they’re 10 and 40 tall.”<br>Nothing: the axis has labels, so it’s fair. → `axis-not-zero` → “Labels help careful readers, but bars are compared by height.” |

### Lesson 3: The Shape of a Season

| ID | Skill | Level | Type | Prompt | Answer | Hints (1 → 3) | Solution | Traps (value → code → feedback) |
|---|---|---|---|---|---|---|---|---|
| `s-stem` | `dot-and-stem-plots` | Beginner | number | In the weekday stemplot, the key says 8 \| 4 means 84 passes. What count is the leaf 6 on the stem 10? | 106 passes | 1. Read the stem, then the leaf.<br>2. Stem 10, leaf 6.<br>3. Write them side by side. | 10 \| 6 means 106 passes. | 16 → `stem-leaf` → “The stem is written first, not added.”<br>60 → `stem-leaf` → “The stem is 10 and the leaf is 6.”<br>10.6 → `stem-leaf` → “Check the key: 8 \| 4 is 84, not 8.4.” |
| `s-stem-n` | `dot-and-stem-plots` | Beginner | number | How many weekdays had a count in the 90s? | 6 days | 1. Find the stem 9.<br>2. Each leaf is one day.<br>3. Count the leaves 1, 2, 4, 6, 8, 9. | The stem 9 has 6 leaves, so 6 days. | 9 → `stem-leaf` → “That’s the stem, or the last leaf. Count the leaves.” |
| `s-dot` | `dot-and-stem-plots` | Beginner | number | On the dot plot of all 20 weekdays, how many days had **fewer than 100** passes? | 10 days | 1. Each dot is one day.<br>2. Count the dots to the left of 100.<br>3. 41, then the 70s, 80s and 90s. | 41, 78, 84, 87, 91, 92, 94, 96, 98 and 99: 10 days, half the weekdays. | 9 → `gap-dropped` → “Don’t miss the dot far to the left, at 41.” |
| `s-gap` | `dot-and-stem-plots` | Intermediate | choice | The weekday stemplot keeps the stems 5 and 6, though they have no leaves. Why? Options: To show the gap between 41 and the other days · Those days’ data were lost · To make the plot look longer · They should be removed | To show the gap between 41 and the other days | 1. What would the plot look like without them?<br>2. Stems are a number line.<br>3. Where does 41 sit? | Stems are a scale. Keeping empty ones shows how far 41 is from the rest. | Those days’ data were lost → `gap-dropped` → “No days are missing. No weekday had a count in the 50s or 60s.”<br>To make the plot look longer → `gap-dropped` → “Stems are a scale, like a ruler. Leaving some out bends it.”<br>They should be removed → `gap-dropped` → “Without them, 41 would look close to the 70s.” |
| `s-bins` | `histograms` | Intermediate | fields | Sort the 28 days into bins of 50. Each bin includes its left edge but not its right. How many days are in each? | 50 up to 100: 9 days; 100 up to 150: 10 days; 150 up to 200: 4 days; 200 up to 250: 2 days | 1. A count of 100 goes in the bin that starts at 100.<br>2. Use the sorted list.<br>3. 148 is a weekend day, and it belongs in 100 up to 150. | From the sorted log: 9, 10, 4 and 2. The rest are 41, 412 and 486, so all 28 are counted. | 50 up to 100 10 → `bin-edge` → “41 is below 50, so it has its own bin.”<br>100 up to 150 9 → `bin-edge` → “Don’t miss 148, a weekend day.”<br>150 up to 200 5 → `bin-edge` → “148 is below 150.” |
| `s-width` | `histograms` | Intermediate | choice | The season’s histogram shows one tall lump with bins of 100. With bins of 25 it shows two peaks, near 100 and near 190. What should you conclude? Options: There may be two kinds of day, and the wide bins hid it. · The narrow bins changed the data. · The widest bins are always the most accurate. · One of the histograms has a mistake. | There may be two kinds of day, and the wide bins hid it. | 1. Did the data change?<br>2. What do the two peaks have in common with the calendar?<br>3. Weekdays near 100, weekends near 190. | Same data, two pictures. Two peaks usually mean two groups mixed together: here, weekdays and weekends. | The narrow bins changed the data. → `bin-width-truth` → “The same 100 days are in both. Only the picture changed.”<br>The widest bins are always the most accurate. → `bin-width-truth` → “Wide bins smooth, but they can hide a real gap.”<br>One of the histograms has a mistake. → `bin-width-truth` → “Both are right. Try several widths before you describe a shape.” |
| `s-shape` | `describe-distribution` | Intermediate | choice | A histogram of one trail’s visit lengths has a tall peak near 1 hour and a long tail out to 6 hours. What’s its shape? Options: Skewed right · Skewed left · Roughly symmetric · Two peaks | Skewed right | 1. Find the long tail.<br>2. It stretches toward the big values.<br>3. Skew is named for the tail. | The tail stretches to the right, toward long visits, so it’s skewed right. | Skewed left → `tail-side` → “Skew is named for the side of the long tail, not the peak.”<br>Roughly symmetric → `tail-side` → “One side stretches much farther.”<br>Two peaks → `tail-side` → “There’s only one peak.” |
| `s-cum` | `cumulative-graphs` | Beginner | number | On the season’s cumulative graph, the height at 100 passes is 34%. The graph covers 100 days. How many of them had **fewer than 100** passes? | 34 days | 1. The height is the percent of days below that count.<br>2. 34% of the days in the graph.<br>3. The graph covers 100 days. | 34% of 100 days is 34 days. | 66 → `cum-as-above` → “That’s the days with 100 or more.”<br>100 → `cum-as-count` → “100 is the count on the axis. Read the height.” |
| `s-cum2` | `cumulative-graphs` | Intermediate | number | The graph’s height is 34% at 100 passes and 93% at 200. What percent of days had from 100 up to 200 passes? | 59% (± 0.06) | 1. 93% of days are below 200.<br>2. That includes the 34% below 100.<br>3. Subtract. | 93% − 34% = 59%. | 93 → `cum-not-subtracted` → “That’s everything below 200, including the days below 100.”<br>127 → `cum-not-subtracted` → “Subtract the two heights. Don’t add them.” |
| `s-cum3` | `cumulative-graphs` | Advanced | number | Ines calls any day with **200 or more** passes a “busy day”. The graph’s height at 200 is 93%. What percent of days were busy? | 7% (± 0.06) | 1. 93% are below 200.<br>2. The rest are 200 or more.<br>3. 100 − 93. | 100% − 93% = 7%: seven days of the 100. | 93 → `cum-as-above` → “That’s the days that **weren’t** busy.” |
| `s-describe` | `describe-distribution` | Advanced | multi | Tick every sentence that belongs in a full description of the season’s 100 days in the graph (median 108, middle half from 91.5 to 168.5). Options: The distribution has two peaks, near 100 and near 190 passes. · A typical day had about 108 passes. · The middle half of days had from 91.5 to 168.5 passes. · One day, at 486 passes, stands far above the rest. · The trail is too busy. · The counts are skewed because of the weather. | The distribution has two peaks, near 100 and near 190 passes. · A typical day had about 108 passes. · The middle half of days had from 91.5 to 168.5 passes. · One day, at 486 passes, stands far above the rest. | 1. Shape, center, spread, unusual features.<br>2. Each with its units, in context.<br>3. Leave out causes and opinions. | Shape (two peaks), center (108), spread (91.5 to 168.5) and the unusual day (486), all about passes per day. | The trail is too busy. → `description-not-opinion` → “That’s a judgment. A description says what the data show.”<br>The counts are skewed because of the weather. → `description-not-opinion` → “The graph can’t tell you why.” |
| `s-write` | `describe-distribution` | Advanced | written | Describe the season’s daily counts for Ines: shape, center, spread and anything unusual, in context. | Saved, not marked. Sample in the Solution column. | 1. Name the place and the days.<br>2. Use a number with its unit.<br>3. Say what the data can’t show. | Daily passes at North Gate have two peaks, near 100 and near 190, because weekdays and weekends differ. The median is 108, and the middle half of days had from 91.5 to 168.5. One day had 486 passes, far above every other. | — |
| `kc-s-1` | `describe-distribution` | Beginner | choice | Most days at a trailhead have 60 to 80 passes, but a few have as few as 10. What’s the shape? Options: Skewed left · Skewed right · Roughly symmetric · Two peaks | Skewed left | 1. Where’s the long tail?<br>2. Toward 10.<br>3. Small values are on the left. | The tail stretches left, toward the few quiet days. | Skewed right → `tail-side` → “The long tail is toward the small counts, on the left.”<br>Roughly symmetric → `tail-side` → “The low days stretch much farther than the high ones.”<br>Two peaks → `tail-side` → “A few low days make a tail, not a second peak.” |
| `kc-s-2` | `cumulative-graphs` | Intermediate | number | On another trail’s cumulative graph the height is 22% at 40 passes and 70% at 80. What percent of days had from 40 up to 80 passes? | 48% (± 0.06) | 1. Below 80, less below 40.<br>2. 70 − 22.<br>3. Subtract. | 70% − 22% = 48%. | 70 → `cum-not-subtracted` → “That includes the days below 40.”<br>92 → `cum-not-subtracted` → “Subtract, don’t add.” |
| `kc-s-3` | `histograms` | Beginner | choice | Ines wants to read every single day’s exact count from the graph. Which display lets her? Options: A stemplot · A histogram · A box plot · A cumulative graph | A stemplot | 1. Which one keeps the digits?<br>2. Bins hide exact values.<br>3. Stem and leaf. | A stemplot keeps every value: stem and leaf together are the count. | A histogram → `bin-width-truth` → “A histogram shows how many days fall in each bin, not their values.”<br>A box plot → `bin-width-truth` → “A box plot shows five numbers.”<br>A cumulative graph → `cum-as-count` → “It shows percents below each count.” |

### Lesson 4: A Typical Day

| ID | Skill | Level | Type | Prompt | Answer | Hints (1 → 3) | Solution | Traps (value → code → feedback) |
|---|---|---|---|---|---|---|---|---|
| `t-mean` | `mean-and-median` | Beginner | number | Week 3’s weekday counts were 78, 96, 104, 106 and 121. Find the mean. | 101 passes (± 0.06) | 1. Add the five counts.<br>2. The total is 505.<br>3. 505 ÷ 5. | 505 ÷ 5 = 101 passes a day. | 104 → `mean-median-swap` → “That’s the median, the middle value.”<br>505 → `sum-not-mean` → “That’s the total. Divide by 5.” |
| `t-median` | `mean-and-median` | Beginner | number | Week 1’s weekday counts, Monday to Friday, were 92, 101, 98, 110 and 117. Find the median. | 101 passes | 1. Put them in order first.<br>2. 92, 98, 101, 110, 117.<br>3. The third of five. | In order: 92, 98, **101**, 110, 117. | 98 → `unsorted` → “That’s Wednesday, the middle of the week. Sort the counts first.”<br>103.6 → `mean-median-swap` → “That’s the mean.” |
| `t-spread` | `iqr-and-range` | Intermediate | fields | The 8 weekend counts in order: 148, 162, 171, 185, 196, 214, 238, 486. Find the range and the IQR (median of halves). | Range: 338 passes; IQR: 59.5 passes (± 0.06) | 1. Range = maximum − minimum.<br>2. Q1 is the median of 148, 162, 171, 185, and Q3 of the upper four.<br>3. Q1 = 166.5 and Q3 = 226. | 486 − 148 = 338. Q3 − Q1 = 226 − 166.5 = 59.5. One event day sets the range but hardly touches the IQR. | Range 59.5 → `range-as-iqr` → “That’s the IQR.”<br>IQR 338 → `range-as-iqr` → “That’s the range. The IQR is the width of the middle half.”<br>IQR 67 → `quartile-position` → “Q1 and Q3 are medians of each half, so average the two middle values.” |
| `t-iqr` | `iqr-and-range` | Beginner | choice | The weekdays have an IQR of 17.5 passes. What does that say? Options: The middle half of the weekday counts spans 17.5 passes. · Every weekday was within 17.5 passes of the median. · The busiest weekday had 17.5 more passes than the quietest. · Half of the weekdays had 17.5 passes. | The middle half of the weekday counts spans 17.5 passes. | 1. IQR = Q3 − Q1.<br>2. How much of the data is between Q1 and Q3?<br>3. Half of it: the middle half. | Q1 and Q3 cut off the lowest and highest quarters. The IQR is the width of the half between them. | Every weekday was within 17.5 passes of the median. → `range-as-iqr` → “Only the middle half is inside the box. The quietest weekday had 41.”<br>The busiest weekday had 17.5 more passes than the quietest. → `range-as-iqr` → “That would be the range.”<br>Half of the weekdays had 17.5 passes. → `range-as-iqr` → “It’s a width, not a count of passes on a day.” |
| `t-dev` | `standard-deviation` | Beginner | number | Week 3’s mean was 101. What is Friday’s **deviation** from the mean? (Friday had 121 passes.) | 20 passes | 1. Deviation = value − mean.<br>2. 121 − 101.<br>3. It’s above the mean, so it’s positive. | 121 − 101 = 20 passes above the mean. | −20 → `deviation-order` → “Value minus mean, so a day above the mean is positive.” |
| `t-sd` | `standard-deviation` | Intermediate | number | Week 3’s deviations are −23, −5, 3, 5 and 20. Find the sample standard deviation, to 1 decimal place. | 15.72 passes (± 0.06) | 1. Square each deviation and add: 529 + 25 + 9 + 25 + 400.<br>2. Divide 988 by n − 1 = 4.<br>3. Take the square root of 247. | 988 ÷ 4 = 247, and √247 ≈ 15.7 passes. | 247 → `variance-not-root` → “That’s the variance. Take its square root.”<br>14.06 → `divide-by-n` → “You divided by 5. For a sample, divide by n − 1 = 4.”<br>11.2 → `average-deviation` → “That’s the mean distance from the mean. Standard deviation squares first, then takes a root.” |
| `t-sd4` | `standard-deviation` | Intermediate | number | Leave out week 4’s strange Tuesday for a moment. The other four weekdays were 91, 102, 99 and 108. Their mean is 100. Find the sample standard deviation, to 2 decimal places. | 7.07 passes (± 0.06) | 1. Deviations: −9, 2, −1, 8.<br>2. Squares add to 150.<br>3. 150 ÷ 3, then the square root. | 81 + 4 + 1 + 64 = 150. 150 ÷ 3 = 50, and √50 ≈ 7.07. | 50 → `variance-not-root` → “That’s the variance. Take its square root.”<br>6.12 → `divide-by-n` → “Divide by n − 1 = 3, not 4.” |
| `t-sd-mean` | `standard-deviation` | Intermediate | choice | Week 3’s standard deviation was about 15.7 passes. What does that say? Options: Weekday counts that week were typically about 16 passes away from the mean. · Every day was within 16 passes of the mean. · The busiest day had 16 more passes than the quietest. · Counts went up by 16 a day. | Weekday counts that week were typically about 16 passes away from the mean. | 1. It’s a kind of average distance.<br>2. Distance from what?<br>3. From the mean. | The standard deviation is a typical distance from the mean, in the data’s own units. | Every day was within 16 passes of the mean. → `sd-as-range` → “Monday was 23 below. It’s a typical distance, not a limit.”<br>The busiest day had 16 more passes than the quietest. → `sd-as-range` → “That would be the range, which was 43.”<br>Counts went up by 16 a day. → `sd-as-range` → “It measures spread, not a trend.” |
| `t-resist` | `resistance` | Intermediate | fields | Now put Tuesday back into week 4: 91, 412, 102, 99, 108. Find the mean and the median. | Mean: 162.4 passes (± 0.06); Median: 102 passes | 1. Total: 812.<br>2. Sort: 91, 99, 102, 108, 412.<br>3. 812 ÷ 5, and the third value. | Mean 812 ÷ 5 = 162.4. Median 102. Without Tuesday they were 100 and 100.5: the mean jumped by 62.4 and the median by 1.5. | Mean 100 → `left-out-value` → “That’s without Tuesday. Include 412.”<br>Mean 102 → `mean-median-swap` → “That’s the median.”<br>Median 162.4 → `mean-median-swap` → “That’s the mean.”<br>Median 99 → `unsorted` → “Check the order: sort all five first.” |
| `t-which` | `resistance` | Intermediate | multi | One day of 412 joins a week of ordinary days. Tick every measure it can change **a lot**. Options: Mean · Standard deviation · Range · Median · IQR of the 20 weekdays | Mean · Standard deviation · Range | 1. Which are calculated from every value’s size?<br>2. Which use only the order?<br>3. Three aren’t resistant. | Mean, standard deviation and range use the extreme value itself. Median and IQR depend on position, so they’re resistant. | Median → `resist-mean` → “The median only cares about order. It moved by 1.5.”<br>IQR of the 20 weekdays → `resist-mean` → “It’s the width of the middle half: 17.5 with the day, 17 without.” |
| `t-skew` | `mean-and-median` | Intermediate | choice | A trail’s daily counts are strongly skewed right. Which is true? Options: The mean is larger than the median. · The median is larger than the mean. · They’re equal. · You can’t tell without the data. | The mean is larger than the median. | 1. Which one follows the tail?<br>2. The tail is on the right.<br>3. Large values pull the mean. | The mean is pulled toward the long tail, so it sits above the median. | The median is larger than the mean. → `mean-median-swap` → “The long right tail pulls the mean up.”<br>They’re equal. → `mean-median-swap` → “That’s for symmetric data.”<br>You can’t tell without the data. → `mean-median-swap` → “For a strong skew, the tail pulls the mean toward it.” |
| `t-choose` | `choose-measures` | Intermediate | choice | Ines wants one center and one spread for the whole season, with the event day included. Which pair? Options: Median and IQR · Mean and standard deviation · Mean and range · Median and standard deviation | Median and IQR | 1. Is the distribution symmetric?<br>2. Which measures are resistant?<br>3. Choose a matching pair. | The season isn’t symmetric and has an extreme day, so use the resistant pair: median 108, IQR 77. For roughly symmetric data without outliers, use the mean and standard deviation. | Mean and standard deviation → `choose-by-habit` → “One day of 486 and a long right side pull both.”<br>Mean and range → `choose-by-habit` → “Both depend on the extreme day.”<br>Median and standard deviation → `choose-by-habit` → “Use a matching pair: the standard deviation measures distance from the **mean**.” |
| `t-total` | `resistance` | Advanced | number | The 20 weekdays average 112.7 passes. Take out the 412. What’s the mean of the other 19, to 1 decimal place? | 96.95 passes (± 0.06) | 1. Total = mean × number of days.<br>2. 112.7 × 20 = 2,254.<br>3. (2,254 − 412) ÷ 19. | 2,254 − 412 = 1,842. 1,842 ÷ 19 ≈ 96.9 passes. | 92.1 → `old-n` → “There are 19 days left, not 20.”<br>118.63 → `left-out-value` → “Take the 412 out of the total as well.” |
| `t-write` | `choose-measures` | Advanced | written | Ines asks, “So how busy is a typical weekday?” Answer with one center and one spread, and say why you chose them. | Saved, not marked. Sample in the Solution column. | 1. Name the place and the days.<br>2. Use a number with its unit.<br>3. Say what the data can’t show. | A typical weekday has about 100 passes (the median), and the middle half of weekdays range over 17.5 passes. I used the median and IQR because one weekday of 412 would pull the mean up to 112.7. | — |
| `kc-t-1` | `mean-and-median` | Beginner | number | Six days: 64, 70, 71, 77, 82 and 98 passes. Find the median. | 74 passes (± 0.06) | 1. Six values: there are two in the middle.<br>2. 71 and 77.<br>3. Average them. | (71 + 77) ÷ 2 = 74. | 77 → `mean-median-swap` → “That’s the mean, and one of the two middle values. Average 71 and 77.”<br>71 → `quartile-position` → “With six values, average the third and fourth.” |
| `kc-t-2` | `standard-deviation` | Intermediate | number | Five days: 90, 95, 100, 105 and 110 passes. Find the sample standard deviation, to 1 decimal place. | 7.91 passes (± 0.06) | 1. The mean is 100.<br>2. Squares: 100 + 25 + 0 + 25 + 100 = 250.<br>3. √(250 ÷ 4). | 250 ÷ 4 = 62.5, and √62.5 ≈ 7.9. | 62.5 → `variance-not-root` → “Take the square root.”<br>7.07 → `divide-by-n` → “Divide by n − 1 = 4.”<br>6 → `average-deviation` → “That’s the mean distance. Square first.” |
| `kc-t-3` | `choose-measures` | Intermediate | choice | A trailhead’s counts are roughly symmetric with no outliers. Which pair describes them best? Options: Mean and standard deviation · Mean and IQR · Median and range · Only the median | Mean and standard deviation | 1. Is anything pulling the mean?<br>2. The mean and standard deviation use every value.<br>3. They go together. | With no skew or outliers, the mean and standard deviation use all of the data and work well. | Mean and IQR → `choose-by-habit` → “Use a matching pair.”<br>Median and range → `choose-by-habit` → “The range uses only two days.”<br>Only the median → `choose-by-habit` → “A center without a spread is half an answer.” |

### Lesson 5: Flag It, Then Find Out

| ID | Skill | Level | Type | Prompt | Answer | Hints (1 → 3) | Solution | Traps (value → code → feedback) |
|---|---|---|---|---|---|---|---|---|
| `o-five` | `five-number-summary` | Beginner | fields | The 20 weekdays in order: 41, 78, 84, 87, 91, 92, 94, 96, 98, 99, 101, 102, 104, 106, 108, 110, 113, 117, 121, 412. Find Q1, the median and Q3. | Q1: 91.5 passes (± 0.06); Median: 100 passes (± 0.06); Q3: 109 passes (± 0.06) | 1. Twenty values: ten in each half.<br>2. The median is between 99 and 101.<br>3. Q1 is between 91 and 92, and Q3 between 108 and 110. | Q1 = (91 + 92) ÷ 2 = 91.5. Median = (99 + 101) ÷ 2 = 100. Q3 = (108 + 110) ÷ 2 = 109. With 41 and 412, that’s the five-number summary. | Q1 91 → `quartile-position` → “Ten values in the lower half: average the fifth and sixth.”<br>Q3 108 → `quartile-position` → “Average the fifth and sixth values of the upper half.” |
| `o-fence` | `outlier-rule` | Intermediate | fields | Q1 = 91.5, Q3 = 109 and IQR = 17.5. Find the lower and upper fences. | Lower fence: 65.25 passes (± 0.06); Upper fence: 135.25 passes (± 0.06) | 1. 1.5 × 17.5 = 26.25.<br>2. Go down from Q1 and up from Q3.<br>3. 91.5 − 26.25 and 109 + 26.25. | 91.5 − 26.25 = 65.25, and 109 + 26.25 = 135.25. | Lower fence 73.75 → `fence-from-median` → “Start from Q1, not the median.”<br>Upper fence 126.25 → `fence-from-median` → “Start from Q3, not the median.”<br>Lower fence 74 → `fence-no-1.5` → “Multiply the IQR by 1.5 first.”<br>Upper fence 126.5 → `fence-no-1.5` → “Multiply the IQR by 1.5 first.” |
| `o-flags` | `outlier-rule` | Intermediate | multi | Which weekday counts does the 1.5 × IQR rule flag? The fences are 65.25 and 135.25. Options: 41 · 78 · 121 · 412 | 41 · 412 | 1. Flagged means outside the fences.<br>2. Below 65.25 or above 135.25.<br>3. One at each end. | 41 is below 65.25, and 412 is above 135.25. The rest are inside. | 78 → `fence-side` → “78 is inside the fences.”<br>121 → `fence-side` → “121 is below the upper fence.” |
| `o-whisker` | `five-number-summary` | Intermediate | number | On a box plot that marks outliers as points, where does the weekdays’ **right whisker** end? | 121 passes | 1. 412 is drawn as a point.<br>2. A whisker ends at a real day.<br>3. The largest count inside the fence. | The whisker reaches the largest day that isn’t flagged: 121. | 135.25 → `fence-as-whisker` → “The fence isn’t drawn, and no day had 135.25 passes.”<br>412 → `fence-as-whisker` → “412 is flagged, so it’s a separate point.” |
| `o-pooled` | `outlier-rule` | Advanced | choice | Judge all 28 days together and the fences are −12.25 and 273.75. The 41 isn’t flagged any more. Why? Options: Mixing in the weekends spreads out the middle half, so the fences move far apart. · 41 is normal for a weekday. · The rule only finds high values. · 28 days is too many for the rule. | Mixing in the weekends spreads out the middle half, so the fences move far apart. | 1. Compare the IQRs: 17.5 for weekdays, 71.5 for all days.<br>2. A wider box means wider fences.<br>3. Two kinds of day are mixed. | Two groups in one data set give a wide box, and unusual days can hide. Compare like with like. | 41 is normal for a weekday. → `pooled-hides` → “Among weekdays it’s flagged. The mixing hid it.”<br>The rule only finds high values. → `pooled-hides` → “It has a lower fence too.”<br>28 days is too many for the rule. → `pooled-hides` → “The number of days isn’t the problem. Two groups are.” |
| `o-night` | `investigate-outliers` | Intermediate | number | Open the hourly log for the 412 day. From 8 pm to 5 am it logged 182 passes. What percent of the day is that, to 1 decimal place? | 44.17% (± 0.06) | 1. Part ÷ whole.<br>2. 182 ÷ 412.<br>3. ≈ 0.4417. | 182 ÷ 412 ≈ 44.2%. On an ordinary weekday it was 5 of 102, about 4.9%. | 182 → `count-not-percent` → “That’s the count.”<br>79.13 → `wrong-whole` → “Divide by the whole day, 412.” |
| `o-web` | `investigate-outliers` | Intermediate | choice | The 412 day has hits all night, and the technician’s note says “spider web across the sensor, cleaned”. What should you do? Options: Remove the day, and write down why. · Keep it: never remove data. · Remove it because it’s an outlier. · Change it to 100, like the other days. | Remove the day, and write down why. | 1. Is it a count of people?<br>2. What’s the evidence?<br>3. Say what you removed, and why. | The hourly log and the note show the counter was at fault. Take the day out and report it. Webs have made a real counter give false numbers (F8). | Keep it: never remove data. → `keep-all` → “These aren’t passes by people. A known fault has a reason to be removed.”<br>Remove it because it’s an outlier. → `flag-means-delete` → “Right action, wrong reason. The fault is the reason, not the flag.”<br>Change it to 100, like the other days. → `invent-data` → “Never replace a value with a guess and call it data.” |
| `o-event` | `investigate-outliers` | Intermediate | choice | The 486 day’s hourly log is quiet at night and full from 8 am to 2 pm. The calendar says “Skills fair at North Gate”. What should you do? Options: Keep it, and mention the event in the report. · Remove it: it’s an outlier. · Remove it: the counter was broken. · Keep it and say nothing. | Keep it, and mention the event in the report. | 1. Did people really pass?<br>2. Look at the night hours.<br>3. True data stay, with a note. | Those passes happened, so the day stays. Use the median so it doesn’t distort “typical”, and tell Ines about the fair. | Remove it: it’s an outlier. → `flag-means-delete` → “A flag asks a question. Here the answer is that people really came.”<br>Remove it: the counter was broken. → `flag-means-error` → “Nothing points to a fault. The hours look like a real day.”<br>Keep it and say nothing. → `keep-all` → “A reader would wonder, so explain it.” |
| `o-rain` | `investigate-outliers` | Intermediate | choice | The 41 day had heavy rain and an ordinary-looking, quiet hourly log. What should you do? Options: Keep it: a rainy day is a real day. · Remove it: it’s flagged. · Remove it: rain isn’t typical. · Move it to the weekend data. | Keep it: a rainy day is a real day. | 1. Was the counter working?<br>2. Does it rain in real summers?<br>3. A true value stays. | The counter worked and the count is true. Weather is part of what “varies from day to day” means. | Remove it: it’s flagged. → `flag-means-delete` → “Flagged isn’t wrong.”<br>Remove it: rain isn’t typical. → `flag-means-delete` → “Removing days you don’t like makes the season look better than it was.”<br>Move it to the weekend data. → `invent-data` → “It was a Wednesday.” |
| `o-clean` | `five-number-summary` | Intermediate | fields | With the web day out, 19 weekdays are left. The middle one is the 10th. Find the new median and IQR. | Median: 99 passes; IQR: 17 passes | 1. The 10th value is the median.<br>2. Nine values on each side: Q1 and Q3 are the 5th of each nine.<br>3. Q1 = 91 and Q3 = 108. | Median 99. Q3 − Q1 = 108 − 91 = 17. Before, they were 100 and 17.5. | Median 100 → `old-n` → “That’s with all 20 days. Now the 10th of 19 is the middle.”<br>IQR 17.5 → `old-n` → “That’s with all 20 days.” |
| `o-compare` | `compare-groups` | Advanced | multi | Weekdays (web day out): median 99, IQR 17, one low outlier. Weekends: median 190.5, IQR 59.5, one high outlier. Tick every statement the numbers support. Options: A typical weekend day had nearly twice the passes of a typical weekday. · Weekend counts vary more from day to day. · Every weekend day was busier than every weekday. · Weekends are busier because people work on weekdays. · Weekdays had more variation, because there are more of them. | A typical weekend day had nearly twice the passes of a typical weekday. · Weekend counts vary more from day to day. · Every weekend day was busier than every weekday. | 1. Compare the medians: 190.5 ÷ 99.<br>2. Compare the IQRs.<br>3. The quietest weekend day had 148, and the busiest weekday left has 121. | 190.5 ÷ 99 ≈ 1.9. The IQR is 59.5 against 17. The lowest weekend day (148) beats the highest weekday left (121). | Weekends are busier because people work on weekdays. → `description-not-opinion` → “Perhaps, but these counts don’t say why.”<br>Weekdays had more variation, because there are more of them. → `box-length-count` → “A wider box means more spread, not more days. The weekday IQR is smaller.” |
| `o-box` | `compare-groups` | Advanced | choice | A box plot of the whole season shows no sign of its two peaks. Why? Options: A box plot shows only five numbers and the outliers, so it can’t show peaks. · The box plot was drawn wrong. · There are too many days. · Box plots only work for symmetric data. | A box plot shows only five numbers and the outliers, so it can’t show peaks. | 1. What goes into a box plot?<br>2. Five numbers.<br>3. None says “two humps”. | Look at a histogram or dot plot before you trust a box plot’s simple picture. | The box plot was drawn wrong. → `box-hides-shape` → “It can be right and still hide this.”<br>There are too many days. → `box-hides-shape` → “The number of days doesn’t matter.”<br>Box plots only work for symmetric data. → `box-hides-shape` → “They work for skewed data too. They just can’t show peaks.” |
| `o-write` | `compare-groups` | Advanced | written | Write the key paragraph of the brief: compare weekdays with weekends (center, spread, outliers), in context, and say what you did with each flagged day. | Saved, not marked. Sample in the Solution column. | 1. Name the place and the days.<br>2. Use a number with its unit.<br>3. Say what the data can’t show. | A typical weekend day at North Gate has about 190 passes, nearly twice a typical weekday’s 99, and weekends vary more (IQR 59.5 against 17). I removed one Tuesday, when a web over the sensor logged passes all night. I kept a rainy Wednesday (41) and the skills fair Saturday (486), because those counts were real. | — |
| `kc-o-1` | `outlier-rule` | Intermediate | number | A trailhead’s counts have Q1 = 60 and Q3 = 84. Above what count would a day be flagged? | 120 passes (± 0.06) | 1. IQR = 24.<br>2. 1.5 × 24 = 36.<br>3. 84 + 36. | 84 + 1.5 × 24 = 120. | 108 → `fence-no-1.5` → “Multiply the IQR by 1.5 before you add it.”<br>96 → `fence-from-q1` → “Go up from Q3, not Q1.”<br>36 → `fence-no-q3` → “That’s 1.5 × IQR. Add it to Q3.” |
| `kc-o-2` | `investigate-outliers` | Beginner | choice | The 1.5 × IQR rule flags a day. What do you know for certain? Options: The day is unusual for this data set, and worth investigating. · The day’s count is wrong. · The day must be removed. · Something special happened that day. | The day is unusual for this data set, and worth investigating. | 1. The rule only uses the numbers.<br>2. It doesn’t know why.<br>3. A flag is a question. | The rule finds unusual values. Only evidence says why. | The day’s count is wrong. → `flag-means-error` → “Unusual isn’t the same as wrong.”<br>The day must be removed. → `flag-means-delete` → “Find out first.”<br>Something special happened that day. → `flag-means-error` → “Perhaps. The rule can’t say.” |
| `kc-o-3` | `compare-groups` | Intermediate | choice | Trail A: median 80, IQR 12. Trail B: median 82, IQR 45. Which is the best comparison? Options: Typical days are about as busy on both, but Trail B’s days vary much more. · Trail B is much busier. · Trail B has more days of data. · The trails are the same. | Typical days are about as busy on both, but Trail B’s days vary much more. | 1. Compare centers.<br>2. Then spreads.<br>3. One is alike and one isn’t. | Nearly equal medians, very different IQRs. A full comparison says both. | Trail B is much busier. → `compare-center-only` → “The medians differ by only 2.”<br>Trail B has more days of data. → `box-length-count` → “A wide box shows spread, not how many days.”<br>The trails are the same. → `compare-center-only` → “Compare spread as well as center.” |

### Independent practice (eight sheets of each kind)

Right answers are in bold. Every practice item has three hints and a solution that follow the lesson item it copies, and the same codes as the final item on that skill (below).

**The prompts of the number kinds:**
- **`p-w-share`:** "One trailhead surveyed {total} visitors and {a} were hiking. Another surveyed {total} and {b} were hiking. Find each percent." (fields)
- **`p-w-axis`:** "A bar chart shows {a} passes last year and {b} this year, on an axis starting at {s}. What's the true percent increase?" (number)
- **`p-s-stem`:** "The stemplot shows these days. How many had from {x} to {y} passes?" (number; drawn as a stemplot)
- **`p-s-cum`:** "The graph's heights at 50, 100, 150, 200 and 250 passes are shown. What percent of days had from 100 up to 200 passes?" (number)
- **`p-t-center`:** "Five days' counts, in date order. Find the mean and the median." (fields)
- **`p-t-sd`:** "Five days' counts. Find the sample standard deviation." (number)
- **`p-o-fence`:** "Eight days' counts, in order. Find Q1, Q3 and the upper fence." (fields)

| Kind | Skill | Sheet 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|---|
| `p-w-share` | `compare-relative-frequency` | 33/150, 24/60 → **22%, 40%** | 46/200, 27/75 → **23%, 36%** | 57/190, 18/40 → **30%, 45%** | 28/160, 14/50 → **17.5%, 28%** | 60/240, 34/80 → **25%, 42.5%** | 39/130, 26/65 → **30%, 40%** | 72/180, 33/60 → **40%, 55%** | 35/140, 22/55 → **25%, 40%** |
| `p-w-axis` | `misleading-graphs` | 150 → 165, from 145 → **10%** | 200 → 250, from 190 → **25%** | 125 → 150, from 120 → **20%** | 80 → 92, from 76 → **15%** | 160 → 200, from 150 → **25%** | 300 → 330, from 290 → **10%** | 240 → 252, from 238 → **5%** | 75 → 90, from 70 → **20%** |
| `p-s-stem` | `dot-and-stem-plots` | 82, 85, 91, 94, 97, 103, 106, 118; how many from 90 to 99 → **3** | 71, 73, 78, 84, 86, 90, 95, 99, 112; how many from 70 to 79 → **3** | 104, 107, 109, 111, 115, 116, 118, 123; how many from 110 to 119 → **4** | 66, 81, 83, 88, 89, 92, 97, 105; how many from 80 to 89 → **4** | 95, 98, 101, 102, 105, 108, 113, 126; how many from 100 to 109 → **4** | 58, 62, 64, 67, 70, 71, 83, 85; how many from 60 to 69 → **3** | 120, 122, 127, 131, 134, 136, 139, 150; how many from 130 to 139 → **4** | 87, 88, 92, 93, 95, 96, 99, 104, 107; how many from 90 to 99 → **5** |
| `p-s-cum` | `cumulative-graphs` | 6, 38, 70, 92, 100 → **54%** | 10, 44, 66, 90, 100 → **46%** | 4, 30, 75, 95, 100 → **65%** | 12, 41, 62, 85, 100 → **44%** | 8, 33, 58, 88, 100 → **55%** | 3, 27, 64, 91, 100 → **64%** | 15, 52, 71, 94, 100 → **42%** | 9, 36, 81, 97, 100 → **61%** |
| `p-t-center` | `mean-and-median` | 96, 88, 300, 92, 104 → **mean 136, median 96** | 70, 81, 66, 250, 78 → **mean 109, median 78** | 115, 109, 121, 390, 110 → **mean 169, median 115** | 90, 84, 99, 93, 274 → **mean 128, median 93** | 140, 510, 128, 133, 139 → **mean 210, median 139** | 77, 85, 230, 80, 88 → **mean 112, median 85** | 101, 97, 94, 380, 108 → **mean 156, median 101** | 63, 59, 208, 72, 68 → **mean 94, median 68** |
| `p-t-sd` | `standard-deviation` | 88, 80, 88, 84, 80 → **4** | 112, 96, 124, 110, 108 → **10** | 103, 87, 103, 95, 87 → **8** | 77, 69, 83, 76, 75 → **5** | 133, 109, 151, 130, 127 → **15** | 105, 99, 105, 102, 99 → **3** | 100, 76, 100, 88, 76 → **12** | 124, 106, 124, 115, 106 → **9** |
| `p-o-fence` | `outlier-rule` | 70, 74, 78, 81, 85, 88, 92, 160 → **Q1 76, Q3 90, upper 111** | 93, 97, 99, 104, 108, 110, 114, 175 → **Q1 98, Q3 112, upper 133** | 52, 58, 60, 63, 66, 70, 74, 120 → **Q1 59, Q3 72, upper 91.5** | 120, 126, 130, 137, 141, 146, 150, 230 → **Q1 128, Q3 148, upper 178** | 84, 88, 90, 95, 99, 103, 105, 170 → **Q1 89, Q3 104, upper 126.5** | 101, 105, 111, 114, 118, 121, 127, 210 → **Q1 108, Q3 124, upper 148** | 66, 70, 76, 79, 83, 86, 90, 150 → **Q1 73, Q3 88, upper 110.5** | 150, 157, 161, 168, 172, 179, 185, 290 → **Q1 159, Q3 182, upper 216.5** |

**`p-l-vars`** (`categorical-or-quantitative`, multi: “Tick every categorical variable.”)

| Sheet | Categorical (tick) | Quantitative (leave) |
|---|---|---|
| 1 | Bike type · Trailhead code | Group size · Miles ridden · Age |
| 2 | Weather · Day of the week · Trail name | Wind speed · Rainfall (inches) |
| 3 | Volunteer ID number · Favorite job | Hours worked · Days volunteered · Miles driven |
| 4 | Home county · Has a trail pass (yes or no) · Locker number | Visits this year · Minutes on the trail |
| 5 | Surface (dirt, gravel, paved) · Highway number | Length (miles) · Elevation gain (feet) · Number of signs |
| 6 | Helmet color · Wave number · First race (yes or no) | Age · Practice rides |
| 7 | Vehicle type · Parking space number | Minutes parked · People in the vehicle · Miles from home |
| 8 | Bird species · Tag number · Season | Wingspan (inches) · Eggs in the nest |

**`p-l-stat`** (`statistical-question`, choice: “Which one is a statistical question?”)

| Sheet | Right option | Wrong options |
|---|---|---|
| 1 | How many people are in a group that stops at the kiosk? | How many maps are on the kiosk? → `fixed-answer` · What color is the kiosk? → `fixed-answer` · Is the kiosk useful? → `vague-question` |
| 2 | How many miles do riders cover in a visit? | How many miles long is the loop? → `fixed-answer` · Who drew the trail map? → `fixed-answer` · Is the loop too long? → `vague-question` |
| 3 | How much rain falls on a June day here? | How much rain fell yesterday? → `fixed-answer` · Is it raining now? → `fixed-answer` · Is June rainy? → `vague-question` |
| 4 | How many hours do volunteers give in a season? | How many hours did the longest-serving volunteer give last season? → `fixed-answer` · When does the season start? → `fixed-answer` · Are the volunteers hardworking? → `vague-question` |
| 5 | How long do cars stay in the trailhead lot? | How many spaces are in the lot? → `fixed-answer` · When was the lot paved? → `fixed-answer` · Is the lot full a lot? → `vague-question` |
| 6 | How old are the bikes ridden on this trail? | How old is the newest bridge? → `fixed-answer` · How many bridges are there? → `fixed-answer` · Are the bikes here old? → `vague-question` |
| 7 | How often do riders visit in a month? | How many days are in this month? → `fixed-answer` · Which day is the trail closed? → `fixed-answer` · Do riders love this trail? → `vague-question` |
| 8 | How warm is it at noon on a summer day here? | What was the highest temperature ever recorded here? → `fixed-answer` · Where is the thermometer? → `fixed-answer` · Is summer too hot? → `vague-question` |

**`p-o-decide`** (`investigate-outliers`, choice: “The rule flags this day. What should you do?”). Every sheet has the same four options: “Keep it, with a note” · “Remove it, and write down why” · “Remove it, because it’s flagged” → `flag-means-delete` · “Replace it with the median” → `invent-data`. Of the first two, the wrong one is `flag-means-error` (removing a true count) or `keep-all` (keeping a false one).

| Sheet | Situation | Right option |
|---|---|---|
| 1 | A Friday count is very low. The log shows no passes at all after 10 am, and the battery was found flat that evening. | Remove it, and write down why |
| 2 | A Sunday count is very high. The calendar shows a guided ride, and the hourly log is quiet overnight. | Keep it, with a note |
| 3 | A Monday count is very high. The calendar says it was a holiday, and the busy hours were 10 am to 4 pm. | Keep it, with a note |
| 4 | A Wednesday count is very high. There are 15 to 25 hits in every hour of the night, and a tall weed was found in front of the sensor. | Remove it, and write down why |
| 5 | A Saturday count is very low. It snowed, and the hourly log has a small, ordinary daytime bump. | Keep it, with a note |
| 6 | A Tuesday count is very high. A note says the sensor was knocked to face the road, so it counted cars. | Remove it, and write down why |
| 7 | A Thursday count is very low. The trail was closed for repairs, and the counter was working. | Keep it, with a note |
| 8 | A Sunday count is exactly 0. A note says the crew turned the counter off to change its battery and forgot to turn it on. | Remove it, and write down why |

### Final certification (15 items; four rounds, the same items with new numbers)

| ID | Lesson | Skills | Level | Type | Prompt | Traps |
|---|---|---|---|---|---|---|
| `f-l-stat` | 1 | `statistical-question` | Beginner | choice | Which one is a statistical question? | `fixed-answer`, `vague-question` |
| `f-l-vars` | 1 | `categorical-or-quantitative` | Beginner | multi | Five variables. Tick every **categorical** one. | `number-means-quantitative`, `label-missed` |
| `f-l-ind` | 1 | `individuals-and-variables`, `data-context` | Intermediate | choice | A data set is described. What are its individuals? | `variable-as-individual`, `people-as-individuals`, `context-missing` |
| `f-w-rel` | 2 | `frequency-tables`, `compare-relative-frequency` | Beginner | fields | {a} of {t} visitors surveyed at one trailhead were hiking, and {b} of {u} at another. Find each percent. | `count-not-percent` |
| `f-w-bar` | 2 | `bar-charts` | Beginner | number | A relative frequency bar chart of {n} visitors has a bar of height {q}% for running. How many visitors is that? | `percent-not-count` |
| `f-w-axis` | 2 | `misleading-graphs` | Intermediate | number | A bar chart of {a} and {b} passes has an axis starting at {s}. What is the true percent increase? | `percent-of-new`, `axis-not-zero` |
| `f-s-stem` | 3 | `dot-and-stem-plots` | Beginner | number | A stemplot shows ten days. How many had {x} passes or more? | `side-swap`, `bin-edge` |
| `f-s-hist` | 3 | `histograms`, `describe-distribution` | Intermediate | choice | Bins of 20 from 0, with the day counts shown in order. What’s the shape? | `tail-side` |
| `f-s-cum` | 3 | `cumulative-graphs` | Intermediate | number | A cumulative graph’s heights at 50, 100, 150, 200 and 250 passes are shown. What percent of days had from 100 up to 200 passes? | `cum-not-subtracted`, `cum-as-count` |
| `f-t-center` | 4 | `mean-and-median`, `resistance` | Beginner | fields | Five days’ counts, in date order. Find the mean and the median. | `mean-median-swap`, `unsorted` |
| `f-t-sd` | 4 | `standard-deviation` | Intermediate | number | Five days’ counts. Find the sample standard deviation. | `divide-by-n`, `variance-not-root` |
| `f-t-choose` | 4 | `choose-measures` | Intermediate | choice | Which center and spread describe the data best? | `choose-by-habit` |
| `f-o-fence` | 5 | `five-number-summary`, `iqr-and-range`, `outlier-rule` | Intermediate | fields | Eight days’ counts in order. Find Q1, Q3 and the upper fence. | `fence-no-1.5`, `fence-from-median` |
| `f-o-decide` | 5 | `investigate-outliers` | Intermediate | choice | The rule flags a day. What should you do? | `flag-means-delete`, `flag-means-error`, `invent-data`, `keep-all` |
| `f-o-compare` | 5 | `compare-groups` | Advanced | choice | Two summaries are shown. Which comparison is best? | `compare-center-only`, `box-length-count`, `overlap-ignored` |

**Every round, with answers.** In the choice items the first entry is the right option, with its setting in parentheses; the others are the wrong options.

| ID | Round | Given | Answer | Wrong options or trap values |
|---|---|---|---|---|
| `f-l-stat` | A | — | How many dogs does a trailhead see on a summer day? | How many trailheads does the park have? → `fixed-answer` · What year was the park opened? → `fixed-answer` · Is the park nice? → `vague-question` |
| `f-l-stat` | B | — | How far do visitors drive to reach the trail? | How far is the trail from City Hall? → `fixed-answer` · How many parking spaces are there? → `fixed-answer` · Is parking bad? → `vague-question` |
| `f-l-stat` | C | — | How old are the riders who use the skills area? | How old is the skills area? → `fixed-answer` · Who built the skills area? → `fixed-answer` · Is the skills area good? → `vague-question` |
| `f-l-stat` | D | — | How long do groups stop at the overlook? | How high is the overlook? → `fixed-answer` · How many benches are at the overlook? → `fixed-answer` · Is the overlook popular? → `vague-question` |
| `f-l-vars` | A | all five, shuffled | Trail name, Parking lot number, Weather | Trail length, Passes → `number-means-quantitative` |
| `f-l-vars` | B | all five, shuffled | Home state, Bib number | Age, Miles ridden, Number of visits → `number-means-quantitative` |
| `f-l-vars` | C | all five, shuffled | Skill level (beginner to expert), Phone area code, Owns a bike (yes or no) | Height, Hours on the trail → `number-means-quantitative` |
| `f-l-vars` | D | all five, shuffled | Trail surface, Route number | Elevation gain, Speed limit (mph), Number of bridges → `number-means-quantitative` |
| `f-l-ind` | A | Each row: one trail bridge, its length, material and year built. | The bridges | The materials → `variable-as-individual` · The hikers who cross them → `people-as-individuals` · The years → `variable-as-individual` |
| `f-l-ind` | B | Each row: one volunteer, hours worked and favorite job. | The volunteers | The hours → `variable-as-individual` · The trails they worked on → `context-missing` · The jobs → `variable-as-individual` |
| `f-l-ind` | C | Each row: one week, its total passes and its rainfall. | The weeks | The passes → `variable-as-individual` · The riders → `people-as-individuals` · The rainy days → `variable-as-individual` |
| `f-l-ind` | D | Each row: one trail, its length, difficulty and average passes a day. | The trails | The difficulty ratings → `variable-as-individual` · The riders → `people-as-individuals` · The days → `context-missing` |
| `f-w-rel` | A | 36 of 150; 27 of 60 | First 24, Second 45 | First 36 → `count-not-percent` · Second 27 → `count-not-percent` |
| `f-w-rel` | B | 44 of 200; 18 of 50 | First 22, Second 36 | First 44 → `count-not-percent` · Second 18 → `count-not-percent` |
| `f-w-rel` | C | 63 of 180; 32 of 80 | First 35, Second 40 | First 63 → `count-not-percent` · Second 32 → `count-not-percent` |
| `f-w-rel` | D | 54 of 120; 42 of 75 | First 45, Second 56 | First 54 → `count-not-percent` · Second 42 → `count-not-percent` |
| `f-w-bar` | A | 15%, 240 visitors | 36 | 15 → `percent-not-count` |
| `f-w-bar` | B | 35%, 160 visitors | 56 | 35 → `percent-not-count` |
| `f-w-bar` | C | 12%, 250 visitors | 30 | 12 → `percent-not-count` |
| `f-w-bar` | D | 45%, 140 visitors | 63 | 45 → `percent-not-count` |
| `f-w-axis` | A | 120 → 150, axis from 110 | 25 | 20 → `percent-of-new` · 300 → `axis-not-zero` |
| `f-w-axis` | B | 200 → 230, axis from 190 | 15 | 13.04 → `percent-of-new` · 300 → `axis-not-zero` |
| `f-w-axis` | C | 150 → 180, axis from 140 | 20 | 16.67 → `percent-of-new` · 300 → `axis-not-zero` |
| `f-w-axis` | D | 250 → 275, axis from 245 | 10 | 9.09 → `percent-of-new` · 500 → `axis-not-zero` |
| `f-s-stem` | A | 73, 79, 80, 85, 86, 88, 91, 94, 102, 115; 90 or more | 4 | 6 → `side-swap` |
| `f-s-stem` | B | 62, 64, 68, 75, 77, 81, 83, 89, 90, 96; 75 or more | 7 | 3 → `side-swap` · 6 → `bin-edge` |
| `f-s-stem` | C | 91, 93, 97, 100, 104, 108, 112, 119, 125, 131; 100 or more | 7 | 3 → `side-swap` · 6 → `bin-edge` |
| `f-s-stem` | D | 55, 60, 66, 69, 72, 74, 78, 80, 87, 99; 70 or more | 6 | 4 → `side-swap` |
| `f-s-hist` | A | Counts: 2, 14, 9, 5, 3, 1 | Skewed right | Skewed left → `tail-side` · Two peaks → `tail-side` · Roughly symmetric → `tail-side` |
| `f-s-hist` | B | Counts: 1, 3, 6, 10, 13, 4 | Skewed left | Skewed right → `tail-side` · Two peaks → `tail-side` · Roughly symmetric → `tail-side` |
| `f-s-hist` | C | Counts: 4, 12, 3, 2, 11, 5 | Two peaks | Skewed right → `tail-side` · Skewed left → `tail-side` · Roughly symmetric → `tail-side` |
| `f-s-hist` | D | Counts: 2, 7, 12, 7, 2 | Roughly symmetric | Skewed right → `tail-side` · Skewed left → `tail-side` · Two peaks → `tail-side` |
| `f-s-cum` | A | 5%, 42%, 68%, 89%, 100% | 47 | 89 → `cum-not-subtracted` · 68 → `cum-as-count` |
| `f-s-cum` | B | 11%, 35%, 74%, 93%, 100% | 58 | 93 → `cum-not-subtracted` · 74 → `cum-as-count` |
| `f-s-cum` | C | 7%, 48%, 73%, 96%, 100% | 48 | 96 → `cum-not-subtracted` · 73 → `cum-as-count` |
| `f-s-cum` | D | 2%, 24%, 59%, 87%, 100% | 63 | 87 → `cum-not-subtracted` · 59 → `cum-as-count` |
| `f-t-center` | A | 88, 95, 90, 312, 105 | Mean 138, Median 95 | Mean 95 → `mean-median-swap` · Median 138 → `mean-median-swap` · Median 90 → `unsorted` |
| `f-t-center` | B | 74, 80, 260, 71, 85 | Mean 114, Median 80 | Mean 80 → `mean-median-swap` · Median 114 → `mean-median-swap` · Median 260 → `unsorted` |
| `f-t-center` | C | 130, 126, 118, 402, 124 | Mean 180, Median 126 | Mean 126 → `mean-median-swap` · Median 180 → `mean-median-swap` · Median 118 → `unsorted` |
| `f-t-center` | D | 99, 92, 104, 95, 290 | Mean 136, Median 99 | Mean 99 → `mean-median-swap` · Median 136 → `mean-median-swap` · Median 104 → `unsorted` |
| `f-t-sd` | A | 91, 83, 97, 90, 89 | 5 | 4.47 → `divide-by-n` · 25 → `variance-not-root` |
| `f-t-sd` | B | 122, 106, 134, 120, 118 | 10 | 8.94 → `divide-by-n` · 100 → `variance-not-root` |
| `f-t-sd` | C | 110, 98, 110, 104, 98 | 6 | 5.37 → `divide-by-n` · 36 → `variance-not-root` |
| `f-t-sd` | D | 153, 129, 171, 150, 147 | 15 | 13.42 → `divide-by-n` · 225 → `variance-not-root` |
| `f-t-choose` | A | Visit lengths, strongly skewed right | Median and IQR | Mean and standard deviation → `choose-by-habit` · Mean and range → `choose-by-habit` · Median and standard deviation → `choose-by-habit` |
| `f-t-choose` | B | Daily high temperatures, roughly symmetric, no outliers | Mean and standard deviation | Median and range → `choose-by-habit` · Mean and IQR → `choose-by-habit` · Range and IQR → `choose-by-habit` |
| `f-t-choose` | C | Daily counts with two real event days far above the rest | Median and IQR | Mean and standard deviation → `choose-by-habit` · Mean and IQR → `choose-by-habit` · Range and standard deviation → `choose-by-habit` |
| `f-t-choose` | D | Sunday counts, symmetric with one peak and no outliers | Mean and standard deviation | Median and standard deviation → `choose-by-habit` · Mean and range → `choose-by-habit` · Range and IQR → `choose-by-habit` |
| `f-o-fence` | A | 82, 86, 90, 94, 97, 100, 104, 190 | Q1 88, Q3 102, Upper fence 123 | Upper fence 116 → `fence-no-1.5` · Upper fence 116.5 → `fence-from-median` |
| `f-o-fence` | B | 61, 65, 67, 68, 70, 77, 79, 160 | Q1 66, Q3 78, Upper fence 96 | Upper fence 90 → `fence-no-1.5` · Upper fence 87 → `fence-from-median` |
| `f-o-fence` | C | 140, 148, 152, 155, 160, 164, 172, 300 | Q1 150, Q3 168, Upper fence 195 | Upper fence 186 → `fence-no-1.5` · Upper fence 184.5 → `fence-from-median` |
| `f-o-fence` | D | 105, 111, 113, 118, 121, 125, 131, 240 | Q1 112, Q3 128, Upper fence 152 | Upper fence 144 → `fence-no-1.5` · Upper fence 143.5 → `fence-from-median` |
| `f-o-decide` | A | A very high Sunday; the calendar shows a club race, and the night hours are quiet | Keep it, with a note | Remove it, because it’s an outlier → `flag-means-delete` · Remove it, because the counter failed → `flag-means-error` · Change it to the median → `invent-data` |
| `f-o-decide` | B | A count of 0 on a busy Saturday; the battery was found dead on Sunday | Remove it, with the reason | Keep it, because data are never removed → `keep-all` · Remove it, because it’s an outlier → `flag-means-delete` · Change it to last Saturday’s count → `invent-data` |
| `f-o-decide` | C | A very low Monday during a thunderstorm; the hourly log looks ordinary but quiet | Keep it, with a note | Remove it, because storms aren’t typical → `flag-means-delete` · Remove it, because the counter failed → `flag-means-error` · Move it to another week → `invent-data` |
| `f-o-decide` | D | A very high Thursday with 20 to 30 hits every hour of the night; a branch was found hanging in front of the sensor | Remove it, with the reason | Keep it, because data are never removed → `keep-all` · Remove it, because it’s an outlier → `flag-means-delete` · Cut the count in half → `invent-data` |
| `f-o-compare` | A | A: median 60, IQR 10. B: median 61, IQR 38 | Typical days are alike, but B varies more | B is much busier → `compare-center-only` · B has more days of data → `box-length-count` · A and B are the same → `compare-center-only` |
| `f-o-compare` | B | A: median 75, IQR 20. B: median 140, IQR 21 | B is typically busier, and the two vary about the same | B varies much more → `compare-center-only` · A has fewer days of data → `box-length-count` · Every day at B beat every day at A → `overlap-ignored` |
| `f-o-compare` | C | A: median 150, IQR 18. B: median 90, IQR 52 | A is typically busier, but B varies more | A is busier and varies more → `compare-center-only` · B has more days of data → `box-length-count` · Every day at A beat every day at B → `overlap-ignored` |
| `f-o-compare` | D | A: median 112, IQR 47. B: median 110, IQR 15 | Typical days are alike, but A varies more | A is much busier → `compare-center-only` · A has more days of data → `box-length-count` · A and B are the same → `compare-center-only` |

In the final, no hints are shown. Each wrong answer shows its code's sentence from A8 straight away, with another try; only first tries count. *(Addendum 1)*

## A8. Misconceptions

| Code | Misconception | Where it shows up | Feedback that fixes it |
|---|---|---|---|
| `fixed-answer` | Any question with a number in its answer is statistical | `l-stat`, `l-fix`, `kc-l-1`, `f-l-stat` | Does the answer vary, or could you look it up once? A statistical question needs data that vary. |
| `vague-question` | A word like “busy” is clear enough to measure | `l-fix`, `f-l-stat` | Name what you’d measure, where and when, so two people would collect the same data. |
| `people-as-individuals` | The individuals are always people | `l-ind`, `l-ind2`, `kc-l-3`, `f-l-ind` | Read one row. Whatever it describes is the individual, and that may be a day or an hour. |
| `variable-as-individual` | A column of the data is what the data describe | `l-ind`, `l-ind2`, `kc-l-3`, `f-l-ind` | A column is a variable: something recorded about each individual. |
| `context-missing` | A number means the same in any setting | `l-ind2`, `l-context`, `f-l-ind` | Ask who, what, when, where and how before you compare. |
| `number-means-quantitative` | Anything written in digits is quantitative | `l-cat`, `l-site`, `kc-l-2`, `f-l-vars` | Would an average mean anything? If not, the number is a label. |
| `label-missed` | Only words can be categories | `f-l-vars` | Some categories are written as numbers. Look for codes, IDs and labels. |
| `passes-as-people` | The counter counts people | `l-pass`, `l-people` | It counts passes. One person out and back makes two. |
| `count-not-percent` | The count is the relative frequency | `w-rel`, `w-creek`, `w-table`, `w-bar`, `kc-w-1`, `o-night`, `f-w-rel` | Divide the count by the group’s total. |
| `percent-not-count` | The bar’s percent is the number of people | `f-w-bar` | Take that percent of the total to get the count. |
| `wrong-whole` | Any total will do | `w-creek`, `w-table`, `w-bar`, `kc-w-1`, `o-night` | Divide by the total of the group you’re describing. |
| `compare-counts` | The bigger count is the bigger share | `w-compare`, `kc-w-2` | The totals differ, so compare percents. |
| `shape-of-categories` | A bar chart has a shape such as skewed | `w-order` | Categories have no order, so they have no shape. Shape needs a number line. |
| `axis-not-zero` | Bar heights can be trusted on any axis | `w-axis`, `w-true`, `w-fix`, `kc-w-3`, `f-w-axis` | Check where the axis starts. Use the numbers, not the drawn heights. |
| `percent-of-new` | Percent change is out of the new value | `w-true`, `f-w-axis` | Divide the change by the starting value. |
| `area-doubles` | Doubling a picture’s height and width doubles it | `w-picto` | Both directions double, so the area is four times as big. |
| `must-be-100` | Percents always add to 100 | `w-over100` | Only when each individual is in exactly one category. |
| `stem-leaf` | The stem and leaf are added, or read without the key | `s-stem`, `s-stem-n` | Write the stem, then the leaf, and check the key. |
| `side-swap` | Counting the days on the wrong side of the cutoff | `f-s-stem` | Read the question again: “or more” means that value and everything above it. |
| `gap-dropped` | Empty stems and far-off dots can be skipped | `s-dot`, `s-gap` | The scale is a number line. Gaps are part of the picture. |
| `bin-edge` | A value on an edge can go in either bin | `s-bins`, `f-s-stem` | A value on an edge goes in the bin that starts there. |
| `bin-width-truth` | One bin width shows the true shape | `s-width`, `kc-s-3` | The data don’t change, only the picture. Try several widths. |
| `tail-side` | Skew is named for the peak | `s-shape`, `kc-s-1`, `f-s-hist` | Skew is named for the side with the long tail. Two peaks means two separate high points. |
| `cum-as-above` | The height is the percent above a value | `s-cum`, `s-cum3` | The height is the percent of days below it. |
| `cum-as-count` | The number on the axis, or one height, is the answer | `s-cum`, `kc-s-3`, `f-s-cum` | Read the height at each end of the interval. |
| `cum-not-subtracted` | The height at the upper end is the percent in between | `s-cum2`, `kc-s-2`, `f-s-cum` | Subtract the height at the lower end. |
| `description-not-opinion` | A description can include causes or opinions | `s-describe`, `o-compare` | Say what the data show. These counts can’t say why. |
| `mean-median-swap` | The mean and the median are the same thing | `t-mean`, `t-median`, `t-resist`, `t-skew`, `kc-t-1`, `f-t-center` | The mean is the total ÷ how many. The median is the middle of the sorted list. |
| `sum-not-mean` | The total is the mean | `t-mean` | Divide the total by how many values there are. |
| `unsorted` | The median is the middle of the list as written | `t-median`, `t-resist`, `f-t-center` | Sort the values first. |
| `range-as-iqr` | The range and the IQR are the same | `t-spread`, `t-iqr` | The range uses the two ends. The IQR is the width of the middle half. |
| `quartile-position` | A quartile is always one of the values | `t-spread`, `kc-t-1`, `o-five` | Each quartile is the median of its half, so you may need to average two values. |
| `deviation-order` | Deviation is mean minus value | `t-dev` | It’s value minus mean, so values above the mean are positive. |
| `variance-not-root` | The variance is the standard deviation | `t-sd`, `t-sd4`, `kc-t-2`, `f-t-sd` | Take the square root at the end. |
| `divide-by-n` | A sample’s squared deviations are divided by n | `t-sd`, `t-sd4`, `kc-t-2`, `f-t-sd` | For a sample, divide by n − 1. |
| `average-deviation` | Standard deviation is the average distance from the mean | `t-sd`, `kc-t-2` | Square the deviations first, then take a root at the end. |
| `sd-as-range` | Every value is within one standard deviation | `t-sd-mean` | It’s a typical distance from the mean, not a limit. |
| `left-out-value` | The value can be left in or out of either step | `t-resist`, `t-total` | Use the same set of days for the total and for the count. |
| `old-n` | Taking a value out doesn’t change how many there are | `t-total`, `o-clean` | Count the values again before you divide or find the middle. |
| `resist-mean` | Every measure moves when one value is extreme | `t-which` | The median and IQR use position, so one extreme value barely moves them. |
| `choose-by-habit` | The mean, or any mixed pair, always works | `t-choose`, `kc-t-3`, `f-t-choose` | Look at the shape. Skew or outliers: median and IQR. Otherwise: mean and standard deviation. |
| `fence-from-median` | The fences start at the median | `o-fence`, `f-o-fence` | Start at Q1 to go down and at Q3 to go up. |
| `fence-no-1.5` | The fences are one IQR away | `o-fence`, `kc-o-1`, `f-o-fence` | Multiply the IQR by 1.5 first. |
| `fence-from-q1` | The upper fence starts at Q1 | `kc-o-1` | The upper fence starts at Q3. |
| `fence-no-q3` | 1.5 × IQR is the fence | `kc-o-1` | That’s the distance. Add it to Q3. |
| `fence-side` | A value inside the fences can be flagged | `o-flags` | Only values below the lower fence or above the upper one are flagged. |
| `fence-as-whisker` | The whisker ends at the fence, or at a flagged value | `o-whisker` | It ends at the farthest real value that isn’t flagged. |
| `pooled-hides` | An outlier is an outlier in any data set | `o-pooled` | The fences depend on the group. Compare like with like. |
| `keep-all` | Data are never removed | `o-web`, `o-event`, `f-o-decide` | A count known to be false can go, with a written reason. An unusual true one needs a note. |
| `flag-means-delete` | An outlier should be deleted | `o-web`, `o-event`, `o-rain`, `kc-o-2`, `f-o-decide` | A flag is a question. Find out why before you decide. |
| `flag-means-error` | An outlier must be a mistake | `o-event`, `kc-o-2`, `f-o-decide` | Unusual isn’t the same as wrong. Look for evidence. |
| `invent-data` | A bad value can be replaced by a likely one | `o-web`, `o-rain`, `f-o-decide` | Never put a guess in the data. Remove the value and say so. |
| `box-length-count` | A longer box holds more data | `o-compare`, `kc-o-3`, `f-o-compare` | Every box holds the middle half. Longer means more spread out. |
| `box-hides-shape` | A box plot shows the whole shape | `o-box` | It shows five numbers and the outliers. Look at a histogram for peaks. |
| `compare-center-only` | Comparing medians is enough | `kc-o-3`, `f-o-compare` | Compare the spreads as well. |
| `overlap-ignored` | If the centers differ, every value differs | `f-o-compare` | The groups can overlap. Centers describe typical values only. |

## A9. Assessment and mastery

- **Final certification: Trail Data Analyst.**
  - 15 items, three per lesson, covering all 21 skills. Items that cover two or three skills are marked in A7.
  - Four rounds (A to D) with new numbers. After D the rounds start again.
  - Pass: **12 of 15 right on the first try,** without the solution shown.
  - The final opens when all five lessons are complete.
- **Mastery:** a lesson is complete when its guided questions and knowledge check are answered. The unit is complete when the final is passed. Both record practice; neither is called mastery.
- **The artifact: the Trail Use Brief.** One page, from the student's own work:
  1. the question, in the student's words (`l-write`), with the individuals, variable and context
  2. who visits: the two relative frequency tables and the student's sentence (`w-write`)
  3. the season's histogram at the bin width the student chose, and their description (`s-write`)
  4. a typical weekday: center, spread and the reason for the choice (`t-write`)
  5. weekdays and weekends as box plots, the student's decision and reason for each flagged day, and the comparison (`o-write`)
  6. a "What these data can't say" box: passes aren't people, no calibration, one trail and one summer
  7. disclaimers 1, 2 and 3

  If the student's decisions differ from the lesson's (say, they kept the web day), the brief shows *their* decision and the summaries that follow from it, with the line "Check this decision against the hourly log".

## A10. Answer keys (verified)

**Every number in A5, A6 and A7 was computed** on 2026-12-16 with the site's own statistics engine, `learning-lab/lesson-kit/stats.js`, by four check scripts. Results:

| Script | What it checks | Result |
|---|---|---|
| Model and number sheets (A10.1, printed below) | the log, season, surveys, hourly logs, summaries, worked examples, and that each practice and final sheet behaves as intended | 103 passed, 0 failed |
| Question bank | all 76 lesson items: answers computed from the model, no trap inside an answer's window, exactly one right option in each choice, every lesson and skill covered | 707 passed, 0 failed |
| Final rounds | 15 items × 4 rounds: answers computed, traps clear of the answers and of each other, four different options each | 244 passed, 0 failed |
| Choice practice | 8 sheets each of variables, questions and decisions; half the decision sheets keep the day | 18 passed, 0 failed |

Choice and tick-all answers rest on definitions, so a script can't prove them. Each was read and checked by hand.

**Corrections to the brief:** none to its numbers. Every value in its §6 table was reproduced, and this spec shows two decimals.

**Trap windows:** a typed answer matches a trap within 1.5% of the trap's value. Two pairs of traps in `o-fence` (73.75 and 74; 126.25 and 126.5) are closer than that, so those use a window of 0.1.

### A10.1 The script

Run from the repository root: `node trailhead-keys.mjs "$PWD"`.

```js
// Trailhead Count (Statistics U1): every number in the spec, recomputed.
// Run from the repository root: node trailhead-keys.mjs "$PWD"
const ROOT = process.argv[2];
const S = await import(ROOT + '/learning-lab/lesson-kit/stats.js');
let pass = 0, fail = 0;
export const ok = (n, c, d) => { if (c) pass++; else { fail++; console.log('FAIL ' + n + (d !== undefined ? ' ' + JSON.stringify(d) : '')); } };
export const r = (x, k = 1) => Number(x.toFixed(k));
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

// ---- new for the kit (B2): sample SD (n − 1), the 1.5 × IQR fences, cumulative counts
export const ss = a => { const m = S.mean(a); return S.sum(a.map(x => (x - m) ** 2)); };
export const sd = a => Math.sqrt(ss(a) / (a.length - 1));
export const popSd = a => Math.sqrt(ss(a) / a.length);
export const fences = a => { const q = S.quartiles(a); return { lo: q.q1 - 1.5 * q.iqr, hi: q.q3 + 1.5 * q.iqr }; };
export const flagged = a => { const f = fences(a); return S.sorted(a).filter(x => x < f.lo || x > f.hi); };
export const whiskers = a => { const f = fences(a), v = a.filter(x => x >= f.lo && x <= f.hi); return [Math.min(...v), Math.max(...v)]; };
export const cumulative = (a, lo, hi, w) => { let t = 0; return S.histogram(a, lo, hi, w).map(b => ({ below: b.to, count: (t += b.count) })); };

// ---- A5: the 28-day log, Monday to Sunday
export const WEEKS = [[92, 101, 98, 110, 117, 196, 171], [87, 94, 41, 84, 113, 214, 162], [78, 96, 104, 106, 121, 486, 238], [91, 412, 102, 99, 108, 185, 148]];
export const LOG = WEEKS.flat(), WD = WEEKS.flatMap(w => w.slice(0, 5)), WE = WEEKS.flatMap(w => w.slice(5));
export const WEB = 412, EVENT = 486, RAIN = 41;
export const WDC = WD.filter(x => x !== WEB), VALID = LOG.filter(x => x !== WEB);
// The log's other columns, Monday to Sunday: high temperature (°F) and weather (D dry, S showers, H heavy rain)
export const TEMPS = [[74, 76, 79, 81, 82, 84, 83], [78, 75, 61, 68, 73, 80, 82], [77, 79, 80, 78, 81, 83, 85], [82, 80, 77, 76, 79, 81, 74]];
export const SKY = ['DDDDDDD', 'DSHSDDD', 'SDDDDDD', 'DDDDDDS'];
// ---- A5: the 101-day season (day 1 is a Saturday; days 52–79 are the log)
const rnd = S.seeded(21), z = () => rnd() + rnd() + rnd() + rnd() + rnd() + rnd() - 3;
export const SEASON = Array.from({ length: 101 }, (_, i) => { const d = i + 1; if (d >= 52 && d <= 79) return LOG[d - 52]; const weekday = (d + 4) % 7 < 5, v = z(); return Math.round(weekday ? 97 + 24 * v : 190 + 44 * v); });
export const SEASONC = SEASON.filter(x => x !== WEB);
// ---- A5: hourly logs, midnight to 11 pm
export const HOURS = {
  typical: [0, 0, 0, 0, 0, 1, 3, 5, 4, 4, 5, 5, 6, 5, 5, 7, 10, 16, 13, 8, 4, 1, 0, 0],
  event: [0, 0, 0, 0, 0, 1, 6, 22, 58, 64, 52, 50, 56, 48, 40, 34, 24, 16, 9, 5, 1, 0, 0, 0],
  web: [18, 23, 0, 31, 17, 9, 12, 14, 11, 8, 15, 22, 9, 13, 19, 21, 16, 27, 20, 14, 24, 29, 8, 32],
  rain: [0, 0, 0, 0, 0, 0, 1, 3, 2, 1, 0, 0, 1, 2, 3, 4, 6, 8, 6, 3, 1, 0, 0, 0] };
export const night = h => S.sum([...h.slice(20), ...h.slice(0, 5)]);   // 8 pm to 5 am
// ---- A5: the two surveys
export const KINDS = ['Mountain biking', 'Hiking or walking', 'Dog walking', 'Running', 'Other'];
export const NORTH = [122, 48, 18, 8, 4], CREEK = [28, 30, 16, 4, 2];
export const pct = (a, t) => 100 * a / t;

// ---- practice sheets (A7): eight of each
export const P = {
  share: [[33, 150, 24, 60], [46, 200, 27, 75], [57, 190, 18, 40], [28, 160, 14, 50], [60, 240, 34, 80], [39, 130, 26, 65], [72, 180, 33, 60], [35, 140, 22, 55]],   // hikers, total, hikers, total
  axis: [[150, 165, 145], [200, 250, 190], [125, 150, 120], [80, 92, 76], [160, 200, 150], [300, 330, 290], [240, 252, 238], [75, 90, 70]],                             // last year, this year, axis start
  stem: [[[82, 85, 91, 94, 97, 103, 106, 118], 90, 99], [[71, 73, 78, 84, 86, 90, 95, 99, 112], 70, 79], [[104, 107, 109, 111, 115, 116, 118, 123], 110, 119], [[66, 81, 83, 88, 89, 92, 97, 105], 80, 89], [[95, 98, 101, 102, 105, 108, 113, 126], 100, 109], [[58, 62, 64, 67, 70, 71, 83, 85], 60, 69], [[120, 122, 127, 131, 134, 136, 139, 150], 130, 139], [[87, 88, 92, 93, 95, 96, 99, 104, 107], 90, 99]],
  cum: [[6, 38, 70, 92, 100], [10, 44, 66, 90, 100], [4, 30, 75, 95, 100], [12, 41, 62, 85, 100], [8, 33, 58, 88, 100], [3, 27, 64, 91, 100], [15, 52, 71, 94, 100], [9, 36, 81, 97, 100]],   // % below 50, 100, 150, 200, 250
  center: [[96, 88, 300, 92, 104], [70, 81, 66, 250, 78], [115, 109, 121, 390, 110], [90, 84, 99, 93, 274], [140, 510, 128, 133, 139], [77, 85, 230, 80, 88], [101, 97, 94, 380, 108], [63, 59, 208, 72, 68]],
  sd: [[84, [-4, -4, 0, 4, 4]], [110, [-14, -2, 0, 2, 14]], [95, [-8, -8, 0, 8, 8]], [76, [-7, -1, 0, 1, 7]], [130, [-21, -3, 0, 3, 21]], [102, [-3, -3, 0, 3, 3]], [88, [-12, -12, 0, 12, 12]], [115, [-9, -9, 0, 9, 9]]],
  fence: [[70, 74, 78, 81, 85, 88, 92, 160], [93, 97, 99, 104, 108, 110, 114, 175], [52, 58, 60, 63, 66, 70, 74, 120], [120, 126, 130, 137, 141, 146, 150, 230], [84, 88, 90, 95, 99, 103, 105, 170], [101, 105, 111, 114, 118, 121, 127, 210], [66, 70, 76, 79, 83, 86, 90, 150], [150, 157, 161, 168, 172, 179, 185, 290]]
};
// ---- final rounds (A7), A to D
export const F = {
  rel: [[36, 150, 27, 60], [44, 200, 18, 50], [63, 180, 32, 80], [54, 120, 42, 75]],
  bar: [[15, 240], [35, 160], [12, 250], [45, 140]],
  axis: [[120, 150, 110], [200, 230, 190], [150, 180, 140], [250, 275, 245]],
  stem: [[[73, 79, 80, 85, 86, 88, 91, 94, 102, 115], 90], [[62, 64, 68, 75, 77, 81, 83, 89, 90, 96], 75], [[91, 93, 97, 100, 104, 108, 112, 119, 125, 131], 100], [[55, 60, 66, 69, 72, 74, 78, 80, 87, 99], 70]],
  hist: [[2, 14, 9, 5, 3, 1], [1, 3, 6, 10, 13, 4], [4, 12, 3, 2, 11, 5], [2, 7, 12, 7, 2]],
  cum: [[5, 42, 68, 89, 100], [11, 35, 74, 93, 100], [7, 48, 73, 96, 100], [2, 24, 59, 87, 100]],
  center: [[88, 95, 90, 312, 105], [74, 80, 260, 71, 85], [130, 126, 118, 402, 124], [99, 92, 104, 95, 290]],
  sd: [[90, [-7, -1, 0, 1, 7]], [120, [-14, -2, 0, 2, 14]], [104, [-6, -6, 0, 6, 6]], [150, [-21, -3, 0, 3, 21]]],
  fence: [[82, 86, 90, 94, 97, 100, 104, 190], [61, 65, 67, 68, 70, 77, 79, 160], [140, 148, 152, 155, 160, 164, 172, 300], [105, 111, 113, 118, 121, 125, 131, 240]]
};
export const shape = h => { const peaks = h.filter((x, i) => x > (h[i - 1] ?? -1) && x > (h[i + 1] ?? -1)).length; if (peaks > 1) return 'two peaks'; const m = h.indexOf(Math.max(...h)), L = m, R = h.length - 1 - m; return L === R ? 'roughly symmetric' : R > L ? 'skewed right' : 'skewed left'; };
export const sheetSd = ([c, d]) => d.map((x, i) => c + [d[3], d[0], d[4], d[2], d[1]][i]);   // the deviations, dealt out of order

// ---- checks of the model
ok('28 days, 20 weekdays, 8 weekend days', LOG.length === 28 && WD.length === 20 && WE.length === 8);
ok('temps and weather: 28 each, one heavy-rain day, and it is the 41', TEMPS.flat().length === 28 && SKY.join('').length === 28 && SKY.join('').split('H').length === 2 && LOG[SKY.join('').indexOf('H')] === RAIN);
ok('season: 101 days, 71 weekdays, 30 weekend days, 100 valid', SEASON.length === 101 && SEASON.filter((_, i) => (i + 5) % 7 < 5).length === 71 && SEASONC.length === 100);
ok('the web is the only 412 and the event the maximum', SEASON.filter(x => x === WEB).length === 1 && Math.max(...SEASON) === EVENT);
ok('hourly logs add to their days', S.sum(HOURS.typical) === 102 && S.sum(HOURS.event) === EVENT && S.sum(HOURS.web) === WEB && S.sum(HOURS.rain) === RAIN && Object.values(HOURS).every(h => h.length === 24));
ok('typical weekday peaks at 5 pm (F4)', HOURS.typical.indexOf(Math.max(...HOURS.typical)) === 17);
ok('surveys total 200 and 80', S.sum(NORTH) === 200 && S.sum(CREEK) === 80);
ok('flags', same(flagged(LOG), [412, 486]) && same(flagged(WD), [41, 412]) && same(flagged(WE), [486]) && same(flagged(WDC), [41]));
ok('no valid season weekday but the rain day is below 45', SEASON.filter((x, i) => (i + 5) % 7 < 5 && x < 45).length === 1);
for (const [k, list] of [['share', P.share], ['rel', F.rel]]) for (const [a, t, b, u] of list) ok(k + ' bigger count, smaller share', a > b && pct(a, t) < pct(b, u) && pct(a, t) === r(pct(a, t)) && pct(b, u) === r(pct(b, u)), [a, t, b, u]);
for (const [a, b, s] of [...P.axis, ...F.axis]) ok('axis', s < a && pct(b - a, a) === r(pct(b - a, a)) && (b - s) / (a - s) > b / a, [a, b, s]);
for (const [q, n] of F.bar) ok('bar count whole', Number.isInteger(q * n / 100) && q * n / 100 !== q);
for (const [l, a] of [...P.stem, ...F.stem]) ok('stem list sorted', same(l, S.sorted(l)) && l.some(x => x >= a));
for (const c of [...P.cum, ...F.cum]) ok('cumulative rises to 100', c.every((x, i) => !i || x > c[i - 1]) && c[4] === 100);
for (const l of [...P.center, ...F.center]) ok('center: whole mean, middle of the unsorted list is not the median', Number.isInteger(S.mean(l)) && l[2] !== S.median(l) && S.mean(l) > S.median(l), [S.mean(l), S.median(l), l]);
for (const s of [...P.sd, ...F.sd]) { const l = sheetSd(s); ok('sd whole, list mixed', S.mean(l) === s[0] && Number.isInteger(r(sd(l), 9)) && new Set(l).size >= 3 && !same(l, S.sorted(l)), [l, sd(l)]); }
for (const l of [...P.fence, ...F.fence]) ok('fence flags only the last', same(flagged(l), [l[7]]), [l, fences(l), flagged(l)]);
ok('final shapes', same(F.hist.map(shape), ['skewed right', 'skewed left', 'two peaks', 'roughly symmetric']), F.hist.map(shape));

// ---- worked examples (A6)
const W13 = [...WEEKS[0].slice(0, 5), ...WEEKS[2].slice(0, 5)], q13 = S.summary(W13), dv = WEEKS[0].slice(0, 5).map(x => r(x - 103.6));
ok('worked: weeks 1 and 3', same([q13.min, q13.q1, q13.median, q13.q3, q13.max, q13.iqr, q13.range], [78, 96, 102.5, 110, 121, 14, 43]), q13);
ok('worked: week 1 deviations', same(dv, [-11.6, -2.6, -5.6, 6.4, 13.4]) && r(ss(WEEKS[0].slice(0, 5)), 1) === 393.2, dv);
ok('worked: survey shares', same([pct(18, 200), pct(8, 200), pct(4, 200), pct(16, 80), pct(4, 80), pct(2, 80)], [9, 4, 2, 20, 5, 2.5]));
ok('worked: below 150 passes', cumulative(SEASONC, 0, 500, 50)[2].count === 71);
ok('worked: weekend fences', same(fences(WE), { lo: 77.25, hi: 315.25 }) && same(whiskers(WE), [148, 238]));

export const report = () => { console.log(`Checks: ${pass} passed, ${fail} failed.`); };
const line = (n, a) => { const q = S.summary(a), f = fences(a); console.log(`${n}: n ${q.n}, mean ${q.mean.toFixed(2)}, median ${q.median}, Q1 ${q.q1}, Q3 ${q.q3}, IQR ${q.iqr}, range ${q.range}, SD ${sd(a).toFixed(2)}, fences ${f.lo} to ${f.hi}, flagged ${flagged(a).join(', ') || 'none'}, whiskers ${whiskers(a).join(' to ')}`); };
if (process.argv[1].endsWith('trailhead-keys.mjs')) {
  line('All 28 days', LOG); line('Weekdays', WD); line('Weekdays, web out', WDC); line('Weekends', WE); line('Season, web out', SEASONC);
  console.log('Season:', SEASON.join(', '));
  console.log('Season, bins of 25 from 0:', S.histogram(SEASONC, 0, 500, 25).map(b => b.count).join(' ')); console.log('Season, bins of 100:', S.histogram(SEASONC, 0, 500, 100).map(b => b.count).join(' '));
  console.log('Season, days below 50, 100 … 500:', cumulative(SEASONC, 0, 500, 50).map(c => c.count).join(' '));
  console.log('Log, bins of 50:', S.histogram(LOG, 0, 500, 50).map(b => b.count).join(' '));
  console.log('Night share (8 pm to 5 am):', Object.entries(HOURS).map(([k, h]) => `${k} ${night(h)} of ${S.sum(h)} = ${pct(night(h), S.sum(h)).toFixed(1)}%`).join('; '));
  WEEKS.forEach((w, i) => { const a = w.slice(0, 5); console.log(`Week ${i + 1} weekdays: mean ${S.mean(a)}, median ${S.median(a)}, SS ${r(ss(a), 2)}, SD ${sd(a).toFixed(2)}, ÷n ${popSd(a).toFixed(2)}`); });
  const w4 = [91, 102, 99, 108]; console.log(`Week 4 without the web day: mean ${S.mean(w4)}, median ${S.median(w4)}, SS ${ss(w4)}, SD ${sd(w4).toFixed(2)}`);
  const T = (n, h, rows) => { console.log(n + ': ' + rows.map(h).join(' | ')); };
  for (const [n, D] of [['Practice', P], ['Final', F]]) {
    T(n + ' share', ([a, t, b, u]) => `${pct(a, t)}%, ${pct(b, u)}%`, D.share || D.rel);
    if (D.bar) T(n + ' bar', ([q, m]) => `${q * m / 100}`, D.bar);
    T(n + ' axis', ([a, b, s]) => `${pct(b - a, a)}% (drawn ${r((b - s) / (a - s), 2)}×)`, D.axis);
    T(n + ' stem', ([l, a, b]) => String(l.filter(x => x >= a && x <= (b || 1e9)).length), D.stem);
    T(n + ' cum 100 to 200', c => `${c[3] - c[1]}%`, D.cum);
    T(n + ' center', l => `mean ${S.mean(l)}, median ${S.median(l)}`, D.center);
    T(n + ' sd', s => `${sheetSd(s).join(' ')} → ${r(sd(sheetSd(s)), 4)}`, D.sd);
    T(n + ' fence', l => { const q = S.quartiles(l); return `Q1 ${q.q1}, Q3 ${q.q3}, IQR ${q.iqr}, upper ${fences(l).hi}`; }, D.fence);
  }
  report(); process.exit(fail ? 1 : 0);
}
```

### A10.2 The script's output

```
All 28 days: n 28, mean 144.79, median 107, Q1 95, Q3 166.5, IQR 71.5, range 445, SD 97.29, fences -12.25 to 273.75, flagged 412, 486, whiskers 41 to 238
Weekdays: n 20, mean 112.70, median 100, Q1 91.5, Q3 109, IQR 17.5, range 371, SD 72.49, fences 65.25 to 135.25, flagged 41, 412, whiskers 78 to 121
Weekdays, web out: n 19, mean 96.95, median 99, Q1 91, Q3 108, IQR 17, range 80, SD 17.54, fences 65.5 to 133.5, flagged 41, whiskers 78 to 121
Weekends: n 8, mean 225.00, median 190.5, Q1 166.5, Q3 226, IQR 59.5, range 338, SD 109.33, fences 77.25 to 315.25, flagged 486, whiskers 148 to 238
Season, web out: n 100, mean 126.11, median 108, Q1 91.5, Q3 168.5, IQR 77, range 445, SD 57.89, fences -24 to 284, flagged 486, whiskers 41 to 238
Season: 186, 188, 90, 88, 114, 79, 117, 191, 168, 70, 114, 81, 96, 86, 191, 215, 71, 102, 98, 118, 104, 159, 178, 81, 116, 87, 107, 109, 224, 212, 111, 109, 109, 111, 108, 184, 193, 105, 92, 49, 72, 88, 174, 202, 100, 135, 98, 100, 63, 184, 193, 92, 101, 98, 110, 117, 196, 171, 87, 94, 41, 84, 113, 214, 162, 78, 96, 104, 106, 121, 486, 238, 91, 412, 102, 99, 108, 185, 148, 63, 81, 101, 100, 80, 169, 170, 67, 109, 111, 85, 124, 177, 187, 102, 105, 83, 106, 123, 180, 161, 65
Season, bins of 25 from 0: 0 2 7 25 35 2 8 14 5 1 0 0 0 0 0 0 0 0 0 1
Season, bins of 100: 34 59 6 0 1
Season, days below 50, 100 … 500: 2 34 71 93 99 99 99 99 99 100
Log, bins of 50: 1 9 10 4 2 0 0 0 1 1
Night share (8 pm to 5 am): typical 5 of 102 = 4.9%; event 1 of 486 = 0.2%; web 182 of 412 = 44.2%; rain 1 of 41 = 2.4%
Week 1 weekdays: mean 103.6, median 101, SS 393.2, SD 9.91, ÷n 8.87
Week 2 weekdays: mean 83.8, median 87, SS 2798.8, SD 26.45, ÷n 23.66
Week 3 weekdays: mean 101, median 104, SS 988, SD 15.72, ÷n 14.06
Week 4 weekdays: mean 162.4, median 102, SS 78025.2, SD 139.66, ÷n 124.92
Week 4 without the web day: mean 100, median 100.5, SS 150, SD 7.07
Practice share: 22%, 40% | 23%, 36% | 30%, 45% | 17.5%, 28% | 25%, 42.5% | 30%, 40% | 40%, 55% | 25%, 40%
Practice axis: 10% (drawn 4×) | 25% (drawn 6×) | 20% (drawn 6×) | 15% (drawn 4×) | 25% (drawn 5×) | 10% (drawn 4×) | 5% (drawn 7×) | 20% (drawn 4×)
Practice stem: 3 | 3 | 4 | 4 | 4 | 3 | 4 | 5
Practice cum 100 to 200: 54% | 46% | 65% | 44% | 55% | 64% | 42% | 61%
Practice center: mean 136, median 96 | mean 109, median 78 | mean 169, median 115 | mean 128, median 93 | mean 210, median 139 | mean 112, median 85 | mean 156, median 101 | mean 94, median 68
Practice sd: 88 80 88 84 80 → 4 | 112 96 124 110 108 → 10 | 103 87 103 95 87 → 8 | 77 69 83 76 75 → 5 | 133 109 151 130 127 → 15 | 105 99 105 102 99 → 3 | 100 76 100 88 76 → 12 | 124 106 124 115 106 → 9
Practice fence: Q1 76, Q3 90, IQR 14, upper 111 | Q1 98, Q3 112, IQR 14, upper 133 | Q1 59, Q3 72, IQR 13, upper 91.5 | Q1 128, Q3 148, IQR 20, upper 178 | Q1 89, Q3 104, IQR 15, upper 126.5 | Q1 108, Q3 124, IQR 16, upper 148 | Q1 73, Q3 88, IQR 15, upper 110.5 | Q1 159, Q3 182, IQR 23, upper 216.5
Final share: 24%, 45% | 22%, 36% | 35%, 40% | 45%, 56%
Final bar: 36 | 56 | 30 | 63
Final axis: 25% (drawn 4×) | 15% (drawn 4×) | 20% (drawn 4×) | 10% (drawn 6×)
Final stem: 4 | 7 | 7 | 6
Final cum 100 to 200: 47% | 58% | 48% | 63%
Final center: mean 138, median 95 | mean 114, median 80 | mean 180, median 126 | mean 136, median 99
Final sd: 91 83 97 90 89 → 5 | 122 106 134 120 118 → 10 | 110 98 110 104 98 → 6 | 153 129 171 150 147 → 15
Final fence: Q1 88, Q3 102, IQR 14, upper 123 | Q1 66, Q3 78, IQR 12, upper 96 | Q1 150, Q3 168, IQR 18, upper 195 | Q1 112, Q3 128, IQR 16, upper 152
Checks: 103 passed, 0 failed.
```

## A11. Sources

From the approved brief (`curriculum/mtb-research/statistics-u1-exploring-one-variable-data.md`), accessed 2026-12-15:
- **F1–F7:** Duluth Traverse 2021 Summer Visitor Profile, Parks & Trails Council of Minnesota, https://duluthmn.gov/media/13011/duluth-traverse-visitor-profile-2021.pdf
- **F8–F10:** Quality Counts, Project Brief 1026, NITC at Portland State University, https://ppms.trec.pdx.edu/media/project_files/1026_Project_Brief_-_Bike_Ped_Count_Data_Quality_XMlfpGN.pdf
- **F11:** 2025 Trail Use Counter Annual Report, City of Sammamish, https://www.sammamish.us/media/rvtozeeq/2025-trail-use-counter-annual-summary.pdf
- **F12:** Understanding the Count Data, Connecticut Trail Census, https://cttrails.uconn.edu/ct_trail_census/dashboard/count-data/
- **F13:** BLM Technical Note 462, https://www.blm.gov/sites/default/files/docs/2025-01/Library_BLMTechnicalNote462.pdf
- **Careers:** https://www.threeriversparks.org/blog/improving-parks-through-data-my-experience-researcher-parks and https://www.onetonline.org/link/summary/15-2041.00

**Standards** (confirmed 2026-12-15):
- Common Core, Oregon's official copy: https://www.oregon.gov/ode/educator-resources/standards/mathematics/Documents/ccssmsp.pdf
- AP Statistics course and exam description: https://apcentral.collegeboard.org/media/pdf/ap-statistics-course-and-exam-description-effective-fall-2026.pdf

**Not used:** the runner-up's facts (F14–F16) and everything the brief marks "not verified".

---

# PART B: IMPLEMENTATION REQUIREMENTS

## B1. Placement

- **Lab id and route:** `trailhead-count`, at `learning-lab/trailhead-count/`.
- **Activity:** in `content/classes/activities.mjs`, with:
  - `type: 'lab'`, MTB (no `sport` needed)
  - home topic `stats.questions-and-variables`
  - skills: all 21 in A2
  - `tracking.gameId: 'trailhead-count'`
- **Mission routes** (each in the activity's `stages`):

  | Topic | Route | Stage label |
  |---|---|---|
  | `stats.questions-and-variables` | `#log` | Lesson 1: The Log |
  | `stats.categorical-displays` | `#who` | Lesson 2: Who's Out There |
  | `stats.quantitative-displays` | `#shape` | Lesson 3: The Shape of a Season |
  | `stats.center-and-spread` | `#typical` | Lesson 4: A Typical Day |
  | `stats.comparing-distributions` | `#flag` | Lesson 5: Flag It, Then Find Out |

- **Where it's listed:** on the five Statistics Unit 1 topic pages, and as Unit 1's card on the Statistics course page. It replaces nothing. Mathlete Ski doesn't offer Statistics, so there is no ski page to update.
- **Topic hooks:** no change. The five hooks written with the course already fit this lab.
- **Back link:** `main.js` accepts `?from=` for `classes/…` and `teacher-curriculum/…`. With none, Exit goes to `classes/statistics/questions-and-variables/`.
- **Lock In, the calculator and Fresh start** load as on every mission lab. The calculator steps aside on the final, as it does on every lab, so the round numbers were chosen to work by hand (whole standard deviations, percents with at most one decimal).

## B2. Reuse

- **The shell:** `lesson-kit/missions.js` (`mountMissions`), with five missions, per-mission practice, the final (`firstTry: true`, `passMark: 12`, four rounds), the extension slot for the Trail Use Brief, and the report.
- **Questions:** `ask.js` types `choice`, `multi`, `number`, `fields` and `written`. Shuffles are deterministic.
- **Additions to `lesson-kit/stats.js`** (pure; names may follow the file's style; existing functions don't change):
  - `sampleSd(a)` and `sampleVariance(a)`, dividing by *n* − 1
  - `fences(a)` → `{ lo, hi }`, `flagged(a)`, `whiskers(a)`
  - `cumulative(a, lo, hi, w)` → `[{ below, count, percent }]`
  - `stemplot(a, o)` → stems with leaves, empty stems kept, and a far value listed as `hi` or `lo`
- **New kit module `lesson-kit/statplots.js`** (SVG from data, no lab names, styled by kit classes): `dotPlot`, `stemplotTable`, `histogramPlot` (any bin width, up to two stacked groups with patterns), `boxPlots` (a shared scale, outliers as points, optional fences), `barChart` (counts or percents, any axis start) and `cumulativePlot`.
  - Each returns its drawing with a text description and an alternative table.
  - Split Report's own charts (`learning-lab/split-report/components/charts.js`) are a starting point to read, not to move. **Split Report doesn't change.**
- **Tests:** `scripts/test-stats-kit.mjs` (offline) covers both, on neutral data.
- **Shared components:** the Math Workbench, predict, tutor and report components, and `controls.js`.
- **New in the lab:** the counter bench, the flyer bench, the bin bench, the drag-a-day bench, the evidence board and the brief.

## B3. Interactive activity requirements

| Interactive | Controls (keyboard alternative) | Updates live | Computed from the model | Presets | Graded? | Reduced motion |
|---|---|---|---|---|---|---|
| L1 counter bench | three number steppers: out and back, once through, pairs side by side | passes logged, people who passed | 2 × out and back + once through + 1 per pair; people = out and back + once through + 2 per pair | 50, 0, 0 · 20, 58, 2 · 0, 100, 0 (each logs 100 passes, from 50, 82 and 100 people) | no | no animation |
| L2 count or percent | a two-way switch | both trailheads' bars, the axis, the table | the surveys ÷ their own totals | — | no | bars jump to their height |
| L2 flyer | an axis-start slider, 0 to 75 in steps of 5, on a flyer of 80 and 100 passes | the two bars, the drawn ratio, the true ratio | (100 − s) ÷ (80 − s) beside 1.25 | 0 · 40 · 75 | no | none |
| L3 bin bench | data switch (log, season), bin width switch (100, 50, 25), "Show weekdays and weekends" | the histogram, its table | `histogram` | one lump · two peaks | no | none |
| L3 cumulative reader | a marker moved by slider or arrow keys, in steps of 50 | the count on the axis and the percent below it | `cumulative` | 100 · 200 | no | none |
| L4 drag-a-day | a slider for Tuesday, 60 to 500 in steps of 20 | dot plot, mean and median markers, range, SD; IQR of all 20 weekdays *(Addendum 1)* | `stats.js` | 100 · 400 | no | markers jump |
| L5 evidence board | group checkboxes, "Show fences", a list of flagged days, keep or remove, a reason box | box plots, the summaries, the hourly log | `fences`, `flagged`, `whiskers`, night share | all days · weekdays · weekends | no; the decision is saved for the brief | none |

**Rules for all of them:**
- Every result is computed from the model. No drawing decides an answer.
- Each interactive can be explored before its questions. A value that a question asks for stays hidden on the bench until that question is answered (`ctx.live`). That covers the survey percents in Lesson 2, and the quartiles, fences and cleaned summaries in Lesson 5.
- Keyboard focus stays on the control used when the bench redraws.
- A decision on the evidence board needs a reason of at least a few words before it saves. Decisions can be changed.

## B4. Progress, XP and reporting

- **Question kinds:** `trailhead-count:<id>` for every A7 id, all lowercase. Each lesson item maps to the skill in its Skill column. A final item with several skills records each of them.
- **Practice kinds:** `p-l-vars`, `p-l-stat`, `p-w-share`, `p-w-axis`, `p-s-stem`, `p-s-cum`, `p-t-center`, `p-t-sd`, `p-o-fence`, `p-o-decide`. Each sheet has its own question key.
- **The final:** a `reward_activities` row `trailhead-count` (type lab, course `stats`, session) and a `trailhead-count.final` row listing its 15 ids, in `supabase/rewards.sql`. Existing XP rules only.
- **SQL to re-run:** `supabase/curriculum.sql`, `supabase/catalog.sql`, `supabase/rewards.sql`, in that order.
- **The report:** accuracy by lesson; slips by group (questions and data; percents and graphs; reading displays; center and spread; fences and decisions); the five written answers; the flagged-day decisions with reasons; buttons to revisit each mission.

## B5. Visual and accessibility requirements

- **Art:** original SVG only, with no photos: a trailhead post with a small generic counter, a trail and trees. The counter has no brand or model.
- **Look:** the MTB lab palette, scoped under one root class (`.thc`).
- **Colour is never the only signal:** weekdays are solid and weekends striped; flagged days are hollow points with their count beside them.
- **Axes** always have a title with units ("Passes per day"), and bar charts start at 0 except in the flyer bench and the questions about misleading graphs.
- **Screen readers:** each graph has a description (shape, center, spread, flagged values) and a table. A question about reading a graph describes the data, not the answer.
- **Tables** (the log, the surveys) scroll inside their own box at 390 px. The page itself never scrolls sideways.
- The framework's checklist (§5) applies in full.

## B6. Disclaimers to enforce

`scripts/check-site.mjs` must check that the lab's source contains these exact strings:
1. `This trail association and its data are fictional. The numbers are in the range real trail studies report.`
2. `A trail counter counts passes, not people. Real programs also check each counter against counts made in person.`
3. `A classroom report, not advice on managing a real trail.`

Where they appear:
- **String 1:** on the opening screen, beside the log, and on the brief.
- **String 2:** beside the counter bench and on the brief.
- **String 3:** on the brief.

Also on the evidence board: `The hour-by-hour pattern of this fault is invented for the lesson.`

## B7. Acceptance criteria

1. `scripts/test-trailhead-count.mjs` recomputes every A10 value with the kit, and checks every question in every practice sheet and final round: well-formed, accepts its own answer, no trap inside an answer's window, one right option, every code named in A8.
2. The season in the lab matches A10.2 value for value.
3. `scripts/test-stats-kit.mjs` covers the new kit code. Every existing offline suite passes unchanged, including Split Report's and the Race Intelligence Lab's.
4. All 21 skills are practised and tracked.
5. The five Statistics Unit 1 topic pages list the lab and open the right lesson. The course map no longer shows Unit 1 as "nothing yet".
6. Before Lesson 5, nothing in the lab says the strange Tuesday is a fault.
7. The season graphs say that day 74 is left out.
8. The lab never says trail managers use the 1.5 × IQR rule.
9. The B6 strings are present, and check-site enforces them.
10. A student's keep or remove decisions change the box plots, the summaries and the brief, and survive a reload.
11. Everything works by keyboard, feedback is announced, and each graph has a description and a table.
12. At 390 px there's no sideways scroll, and touch targets are at least 44 px. Reduced motion is respected.
13. The Trail Use Brief prints on one Letter page in black, both blank and with long answers.
14. `node scripts/check-site.mjs` passes.
15. A student run-through in a browser is done, or recorded as not run: every lesson with wrong and right answers, a reload, the final at 12 of 15, both decisions on the web day, and the printed brief.

## B8. Non-goals

- **No sampling or inference.** Whether four weeks can stand for a summer is Unit 7's question. The brief only notes the limit.
- **No cause claims** from counts.
- **No calibration factor** for the counter.
- **No 2-standard-deviation outlier rule.** The AP description includes one; it fits better after Unit 2's normal curve.
- **No management advice,** and nothing about opening, closing or building trails.
- **No real organization, counter brand or product** as part of the story.
- **No upload of real trail data.**
- No new XP system, no AI grading and no mastery claims.

## Addendum 1 (review fixes, approved 2026-12-16)

Approved in chat: "yes, apply all the Geometry and Trailhead Count fixes". From the review `reports/statistics-u1-exploring-one-variable-data-review.md`.

1. **Drag-a-day bench (I1).** The IQR tile is the IQR of all 20 weekdays with the dragged Tuesday among them (about 15.5 to 18 wherever Tuesday goes), not of week 4's five. A one-line note on the bench says why. The five-day mean, median, range and standard deviation stay. Changed in A6 Lesson 4 item 6 and the B3 table.
2. **Evidence board order (N1).** In Lesson 5, `o-five`, `o-fence`, `o-flags` and `o-whisker` come before the evidence board, and the board opens once they are answered, so its flagged points, whiskers and case list don't give those answers away. Each of those questions carries its own data. `o-pooled` follows the board.
3. **Final feedback (N4).** Feedback in the final shows straight after each answer, with another try, as in every lab on the kit's shell. Only first tries count toward the pass mark, so A7 now says so.
4. **Stemplot (N3).** The weekday stemplot is built from all 20 weekdays with the strange Tuesday listed apart as HI, as A6 describes.
5. **Wording.** The shell says "Lesson" where it said "Mission" (N5, a kit option). The brief says "the survey tables" (N8). The careers line uses O*NET's wording (N7). An answer typed with its unit word, such as "102 passes", is read as the number (N10, kit).

