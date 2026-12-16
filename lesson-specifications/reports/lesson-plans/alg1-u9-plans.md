---
course: alg1
unit: 9
stage: lesson-plans
status: approved         # draft → approved (Gate P) → review signed off (Gate Q)
approved_on: 2026-12-15
approval_note: "approve the Unit 9 plans"
written_on: 2026-12-15
plans: private-content/lesson-plans/alg1/u9-data-and-statistics.mjs   # git-ignored
checks: private-content/lesson-plans/alg1/checks/u9.mjs               # git-ignored
replaces: nothing (Unit 9 had no plans)
---

# Algebra 1 Unit 9: Data and Statistics, lesson plans

> No answers in this file. The repository is public, and the answers live only in the private plans.

There are four format-2 plans, one per topic (`curriculum/lesson-plans/framework.md`). Each is a 50-minute class lesson. Afterwards, students do that topic's mission of **The Split Report** (`learning-lab/split-report/`) as homework.

**These are new plans.** Unit 9 had no plans before, in any course file. The Algebra 2 statistics plans use other topic ids and weren't touched.

The lessons from the Unit 2 to Unit 8 reviews were applied in the first draft:
- **Lab items read from the code.** Every Split Report item was read from `logic/questions.js`, `logic/data.js`, `logic/workbench.js` and `components/`. That includes:
  - the four missions and their questions
  - the four independent-challenge generators
  - the certification's four final sets
  - every dataset: the two riders' times and bins, the ten-rider laps data, the rider pairs and the paired practice and final sets
  - the correlation explorer's presets, the model, its predictions and residuals, and the factors list
- **Taught in class.** Everything the lab assumes is taught or retrieved inside the 50 minutes.
- **Traps.** Every trap code each mission and its challenge use is taught in that topic's plan (§2).
- **No lab items in any form.** A new data scan compares every class number list, point and statistic with the lab's datasets and key values (§3).
- **No spoilers:**
  - No teaching stage or foundation works a check, exit or guided "try" item. (The review found one check asked aloud just before it, an exit question that repeated a worked context, and an activity card the foundation already described; all three were replaced.)
  - Every `ifWrong` hint is worded by the student's working, never by naming a wrong answer.
  - Stage `expect` lines, activity notes, investigate questions and `homework.before` give no verdicts. (The review found five `expect` lines and two investigate questions that did; all were reworded by the working.) (A reference line in the 9.4 activity notes would have let a teacher without answer access work out the activity's answers; it was moved into the answers.)
  - No misconception row is an assessed item.
- **Lab words.** Every lab-specific word is glossed: sector time, practice laps, consistent, sensitivity experiment, observed range, ŷ, and the lab's intercept-first form $ŷ = a + bx$.
- **Spelling and phone width.** The spelling is US. Every plan renders at 390 px with no page overflow.

## 1. The unit at a glance

| Topic | Class lesson (50 min) | Homework: lab mission | Homework |
|---|---|---|---|
| 9.1 Data Representation | **"Typical and Consistent":** dot plots, histograms with whole-number bins, box plots and what each hides; mean, median, quartiles by the median of halves, range and IQR; comparing center and spread; why extreme values move the mean. Activity: "Battery box plots". | Mission 1, The Consistency Audit | 1 night, about 25 min |
| 9.2 Scatter Plots | **"Every Dot Is a Pair":** the explanatory variable on $x$; plotting without joining; direction judged by the numbers, not good or bad news; linear and nonlinear form; outliers versus extreme points that fit; clusters. Activity: "Sketch and describe". | Mission 2, The Pattern Scan | 1 night, about 15 min |
| 9.3 Correlation | **"Strong Is Not the Same as Proven":** reading $r$ (sign, size, limits); $r$ measures only straight-line patterns; how an outlier changes $r$, and a sensitivity check that keeps it; correlation is not causation (lurking variables, cause the other way, coincidence); a responsible conclusion. Activity: "Cause or coincidence?". | Mission 3, Signal or Noise? | 1 night, about 20 min |
| 9.4 Lines of Best Fit | **"Draw It, Use It, Check It":** a good line of best fit; least squares as the smallest total of squared residuals; slope and intercept in context; predicting; residual = actual − predicted and its sign; extrapolation. Activity: "Spaghetti lines". | Mission 4, Race-Day Forecast | 1 night, about 25 min |

**Every plan has:**
- a 4-question retrieval warm-up from earlier units and topics, with the last lesson's two review questions timed into its 5 minutes
- three checks for understanding
- four guided examples that fade (model → together → try → try), one MTB and three non-MTB, including a find-the-mistake example
- 12 practice problems from concept to challenge (2 concept, 6 standard, 2 MTB, 2 challenge)
- a 3-question exit ticket
- a homework section with 2 next-day review questions drawn from the lab

Every plan's stages total 50 minutes (5/3/8/7/7/7/8/5). After the review, a minute came from each teaching stage to give the class activity 8 minutes, and the tour of the lab's tools and answer boxes moved from the 2-minute homework launch into the written homework, as a "How the lab works" line.

**One night per lesson.** Unlike Units 5 to 8, each mission fits one night under P11's 15–35 minutes. The lab gives the missions as 12–15, 10–12, 10–12 and 12–15 minutes (plus Mission 4's race briefing), and each night adds that mission's independent challenge, up to its badge.

**The certification.** As in Units 5 to 8, 9.4 mentions the Race Intelligence certification (12 questions, pass mark 10, with a printable report) as something students can try once they have all four badges.

## 2. Each topic

### 9.1 Data Representation (`alg1.data-representation`)

**The arc:**
- **Warm-up:**
  - a mean (prior knowledge)
  - ordering and the middle value (prior knowledge)
  - a grouped calculation (order of operations, Unit 1)
  - a missing value from a mean (multi-step equations, Unit 2)
- **Launch:** two fictional bus routes to school; students vote which to take if they must never be late, and the question stays open.
- **Teach 1:** the three displays and what each hides; building the histogram with the boundary values said aloud and the empty bin drawn. Check: choosing a display, and counting a list into bins.
- **Teach 2:** the mean; the median of an even count; quartiles by the median of halves, with the odd-count rule; range and IQR. Check: an unsorted even list.
- **Teach 3:** both routes' box plots on one scale; usually faster versus more consistent; why a few slow days pull the mean above the median, and why an unusual value isn't proof of a recording mistake; a sentence frame that answers the launch. Check: two fictional drivers.
- **Then:**
  - guided examples: an odd count; a histogram built together; a fictional bike-shop repair time; Ava's unsorted median
  - "Battery box plots": four cards of fictional battery lives, each pair drawing one box plot on a shared number line
  - the exit ticket

**What the lab mission asks** (about 12–15 minutes, then its challenge): two fictional riders' practice times on dot plots, histograms and box plots; the mean, median, quartiles, range and IQR; which rider is more consistent; whether one statistic tells the whole story.

**What class teaches:**
- every `homework.before` item
- the traps, every code Mission 1 and its challenge use: `display-hides-values`, `plot-error`, `bin-edge`, `bin-miscount`, `sum-not-divided`, `median-one-middle`, `mean-for-median`, `median-for-mean`, `quartile-method`, `range-for-iqr`, `larger-iqr-consistent`, `lower-is-slower`, `one-statistic`, `outlier-proof`, `arithmetic`
- the answer boxes (decimals, seconds, signs, hints before the solution), in the homework's "How the lab works" line

**Principles:**
- P1, P2: prior knowledge and Units 1 and 2.
- P3, P5: three chunks, each with a check.
- P4: Ava's slip.
- P6: why a smaller IQR means more consistent, and why the mean moves more than the median.
- P7: list, dot plot, histogram and box plot of one data set.
- P9: seven misconceptions.
- P10: three exit questions.
- P11: one night.
- P12: review questions from the lab.

**Standards:** HSS-ID.A.1, HSS-ID.A.2, HSS-ID.A.3.

### 9.2 Scatter Plots (`alg1.scatter-plots`)

**The arc:**
- **Warm-up:**
  - a point on the coordinate plane (Unit 3)
  - a median and IQR (9.1)
  - the slope through two points, and its sign (Unit 3)
  - mean or median for skewed data (9.1)
- **Launch:** students predict from a fictional typing table whether errors rise, fall or neither as practice minutes rise, and whether to join the points.
- **Teach 1:** plotting the typing data with the explanatory variable on $x$, scales, and each point as one student, so the points aren't joined. Check: axes for two variables, a plotted point, and joining.
- **Teach 2:** direction judged by the numbers (a falling pattern is negative even when the news is good); linear and nonlinear form; no association. Check: direction and form of two sets.
- **Teach 3:** an outlier versus extreme points that fit; flag, investigate, keep, never proof; one outlier doesn't erase the pattern; clusters. Check: find the outlier in a list.
- **Then:**
  - guided examples: a fictional homework app; used cars with an outlier; a fictional trail club; Jay's swapped axes
  - "Sketch and describe": four cards (one with an outlier, one nonlinear, one with clusters)
  - the exit ticket

**What the lab mission asks** (about 10–12 minutes, then its challenge): plotting the fictional team's practice laps against sector times; direction (with lower times meaning faster); form; the outlier and what to do with it; the other points' pattern.

**What class teaches:**
- every `homework.before` item
- the traps, every code Mission 2 and its challenge use: `axis-swap`, `connect-points`, `faster-is-positive`, `lower-is-slower`, `nonlinear-called-linear`, `extreme-not-outlier`, `delete-outlier`, `outlier-proof`, `overcorrect`, and the scatter builder's own `plot-error` and `swap-xy`
- the lab's words practice laps and sector time (homework launch), and the race words on its data sheets (walk-through, ruts, brake check, entry speed) in the homework

**Principles:**
- P1, P2: Unit 3 and 9.1.
- P3, P5: three chunks with checks.
- P4: Jay's slip.
- P6: why the points aren't joined; why direction is about the numbers.
- P7: table and graph.
- P9, P10, P11 as in 9.1.
- P12: review questions from the lab.

**Standards:** HSS-ID.B.6, 8.SP.A.1.

### 9.3 Correlation (`alg1.correlation`)

**The arc:**
- **Warm-up:**
  - direction and form (9.2)
  - a slope and its sign (Unit 3)
  - what to do with an outlier (9.2)
  - a mean of decimals (9.1)
- **Launch:** a made-up claim that more fire trucks cause more damage; should the town send fewer?
- **Teach 1:** $r$ from technology, from $-1$ to 1; sign for direction, size for strength; a descriptions table. Check: ordering by strength, an impossible value, a description in words.
- **Teach 2:** a perfect arch with $r = 0$; a fictional study data set whose $r$ changes a lot with one point hidden; the sensitivity check keeps the point. Check: a curve, and a point that strengthens $r$.
- **Teach 3:** lurking variables, cause the other way, coincidence; observational data versus a randomized experiment; a responsible conclusion that keeps the association. Check: two claims.
- **Then:**
  - guided examples: interpreting $r$ for fictional sleep and test data; an outlier and $r$ for fictional reading data; a fictional bike park's temperature and riders; Mia's sign slip
  - "Cause or coincidence?": four made-up correlations, each to explain without claiming a cause
  - the exit ticket

**What the lab mission asks** (about 10–12 minutes, then its challenge): the team's $r$ and its sign and strength; a correlation explorer; an outlier and a sensitivity experiment; whether practice laps cause faster times; which factors could affect the relationship.

**What class teaches:**
- every `homework.before` item
- the traps, every code Mission 3 and its challenge use: `sign-strength`, `r-out-of-range`, `r-zero-no-relation`, `perfect-fit`, `r-outlier`, `delete-outlier`, `outlier-proof`, `causal-claim`, `irrelevant-factor`, `overcorrect`, `faster-is-positive`, `lower-is-slower`
- the lab's words sensitivity experiment, observational and lurking variable (vocabulary, homework launch)

**Principles:**
- P1, P2: Unit 3, 9.1 and 9.2.
- P3, P5: three chunks with checks.
- P4: Mia's slip.
- P6: why $r = 0$ can hide a curve; why correlation can't isolate a cause.
- P7: scatter plot, $r$ and words.
- P9, P10, P11 as in 9.1.
- P12: review questions from the lab.

**Standards:** HSS-ID.C.8, HSS-ID.C.9.

### 9.4 Lines of Best Fit (`alg1.lines-of-best-fit`)

**The arc:**
- **Warm-up:**
  - slope and intercept of a line written constant-first (Unit 4)
  - writing a line through two points (Unit 4)
  - describing an $r$ value (9.3)
  - inside or outside a domain (Unit 4)
- **Launch:** students sketch one line through a fictional phone battery's scattered points and decide whether it should pass through every point.
- **Teach 1:** a good line follows the trend with points balanced above and below; residuals as vertical gaps; least squares, compared with the first-and-last line; the form $ŷ = a + bx$. Check: why not the end points, a hand-drawn line's equation, comparing two lines.
- **Teach 2:** slope as an average predicted change with units, not a guarantee; the intercept, and caution when $x = 0$ is outside the data. Check: a fictional plant model.
- **Teach 3:** predicting by substitution; residual = actual − predicted, with its sign read in context; extrapolation. Check: a prediction, a residual and an extrapolation.
- **Then:**
  - guided examples: a fictional push-up model; a residual table and a sketched residual plot, built together; a fictional mountain bike club's ride-time model (a residual's sign with times); Leo's reversed residual
  - "Spaghetti lines": pairs fit a line to a fictional café's data by eye, then compare lines and residuals
  - the exit ticket

**What the lab mission asks** (about 12–15 minutes, plus the race briefing, then its challenge): fitting a line to the team's data; the model's slope and intercept in context; predictions; residuals and their meaning; why the line can't pass through every point; extrapolation beyond the observed range.

**What class teaches:**
- every `homework.before` item
- the traps, every code Mission 4 and its challenge use: `perfect-fit`, `line-through-ends`, `slope-sign`, `slope-causal`, `intercept-certain`, `substitute`, `residual-order`, `residual-sign-meaning`, `outlier-proof`, `extrapolate-trust`
- the lab's intercept-first form (homework launch), and its tools and the observed range (the homework's "How the lab works" line)

**Principles:**
- P1, P2: Unit 4 and 9.3.
- P3, P5: three chunks with checks.
- P4: Leo's slip.
- P6: why least squares, and why a slope isn't a guarantee.
- P7: table, graph, equation and residuals.
- P9, P10, P11 as in 9.1.
- P12: the review questions go with the unit review (this is the last unit).

**Standards:** HSS-ID.B.6a, HSS-ID.B.6b, HSS-ID.B.6c, HSS-ID.C.7.

## 3. Checks

**Math check** (`node private-content/lesson-plans/alg1/checks/u9.mjs`), with the kit's `stats.js` (the same median-of-halves quartiles and least-squares line the lab uses):
- every five-number summary, mean, range and IQR, from the data as written
- every set of bin counts (`wholeBins`)
- every $r$ to 2 decimal places, its sign, and which point changes it most when removed
- every regression line, prediction and residual, and every total of squared residuals
- each answer found in the plan as written
- stage totals (50), minutes, draft status and the MTB share of practice

```
202 passed, 0 failed
```

(After the review fixes; the first draft gave 205. Three quartile asserts went with the IQR removed from a 9.1 guided example.)

**Checked by hand:** the wording answers (which display to choose, why points aren't joined, why a curve can have $r = 0$, what could drive both variables, what a slope does and doesn't promise).

**Build** (`node scripts/build-teacher-curriculum.mjs`):
```
wrote 77 files and private-content/build/teacher-lessons.json (71 lessons). Upload with: node scripts/admin.mjs lessons-upload
```

**Site checks** (`node scripts/check-site.mjs`):
```
837/837 checks passed.
```

**Lab overlap** (`node scripts/lesson-plan-overlap.mjs <plans> split-report`):
- **First draft:** one decimal, an $r$ value in a 9.3 exit question, matched an option in the lab. It was changed.
- **Now:**
```
No calculations shared with the lab.
```

**Data scan.** The overlap script reads calculations and decimals only, so a scratchpad scan was added. It checks every class string for:
- any three consecutive values of any lab dataset (the riders' times, the laps data, every rider pair, every paired practice and final set)
- every lab data point, written as a pair
- the lab's key values (its $r$ values, model, predictions, residuals, medians and bins)

It found, and these were changed:
- the example in the answer-box note (a lab median)
- a 9.3 guided example whose $r$ with the outlier hidden equaled the lab's, in the same story
- a 9.1 bin-counting list that shared runs of values with lab rider pairs
- a 9.2 outlier that was a lab data point

Earlier, four class items whose wording echoed lab questions were reworded (on joining points, a good line, the strongest $r$, and ranking two $r$ values).

**What is left:** none of it is an item.
- Runs of counting numbers (1, 2, 3 …) as $x$-values, which every lab dataset also uses.
- Single points that match a lab point by coincidence, in other stories with other questions (a fictional homework app, sleep and test scores, study hours, and one point on a hand-drawn line).
- Three consecutive numbers in a 9.4 worked-example calculation.

**By hand:** the class stories differ from the lab's. The lab uses a downhill team's analyst, two riders' practice times, practice laps and sector times, and a race-day forecast. The class uses bus routes, batteries, typing, cars, cafés, sleep, reading and push-ups, plus one fictional bike shop, trail club, bike park and ride club as the MTB items.

**Render.** Each plan was rendered from disk with puppeteer at 1280 px and 390 px. Nothing was served from `private-content/`.
- 8 of 8 renders: no errors, no page overflow, nothing clipped, no formula block scrolls.
- Each homework button links to its mission (`#audit`, `#scan`, `#signal`, `#forecast`).
- The 9.2 typing table and the 9.4 battery table scroll sideways inside their table frames on phones, as tables do.

**Privacy:**
- **Leak scan:** 0 of 180 answer strings appear in `lessons.json` or the four generated pages.
- **Strip simulation** (what `lesson_without_answers()` leaves): no whole answer outside the foundation and teaching text.
- **Piece-by-piece scan** (every part of every answer, and every decimal in an answer, searched in the kept fields): it found the activity reference line (moved into the answers) and an answer-box example that equaled two 9.1 answers (changed). What is left: an activity card's own data point, and decimals that appear in the questions themselves.
- **Read by hand:** every `expect`, `ifWrong`, investigate and `homework.before` line.

## 4. Lab problems found

For the lab workflow, not fixed here:

1. **UK spelling in the lab.** These conflict with the site's US spelling. Students see the first three:
   - "neighbours": `logic/questions.js` line 197 (a Mission 2 challenge hint)
   - "towards": `logic/questions.js` line 226 (Mission 3)
   - "colour": `logic/questions.js` line 229 (Mission 3)
   - "centre": `components/forecast.js` line 108 (a code comment)
   - "centred": `lesson-kit/stats.js` (a function name and comments, not shown to students)
   - "colour": `styles/split-report.css` (a comment)

No other lab problem was found. The missions' lengths fit one night each.

## 5. Open questions for the owner

1. **One night per lesson.** Each mission and its challenge is one night (about 15–25 minutes). Is that right, or should the independent challenges be optional, to keep every night near 15 minutes?
2. **The certification.** As in Units 5 to 8, the Race Intelligence certification is mentioned as optional once all four badges are earned. Should it be a set assignment instead, perhaps as the unit's review night?
3. **Quartile method.** The plans teach the lab's convention (the median of halves, with the median left out of both halves for an odd count) and tell students that some calculators and textbooks use another method. Is that the convention your course uses?
4. **Unit 8's second nights.** Unit 8's plans set each lab lesson's night 2 as spaced review on evenings with no new lab night. Unit 9 sets a new mission every night, so those evenings now come only after the Unit 9 lessons (or at weekends). Is that acceptable, or should Unit 8's last night 2 move?
