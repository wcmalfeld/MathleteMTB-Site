---
course: alg1
unit: 9
stage: lesson-plans-review
status: signed-off
verdict: needs revision (fixes applied)
fixes_approved: "approve all fixes, I3 option a, N5 option b, N8 option a" (2026-12-15)
reviewed_on: 2026-12-15
plans: private-content/lesson-plans/alg1/u9-data-and-statistics.mjs   # git-ignored
planning_report: lesson-specifications/reports/lesson-plans/alg1-u9-plans.md
lab: learning-lab/split-report/ (routes #audit, #scan, #signal, #forecast)
gate_p: approved 2026-12-15 ("approve the Unit 9 plans")
signed_off_by: owner
signed_off_on: 2026-12-15
sign_off_note: "Unit 9 plans signed off"
---

# Algebra 1 Unit 9: Data and Statistics, lesson plans review

> No answers in this file. The repository is public, and the answers live only in the private plans.

**Verdict: NEEDS REVISION, by the rubric's rule.** No category fails, and there are no blockers. Every numeric answer in the four plans was recomputed with the kit's `stats.js` and is correct. Three categories need revision, because of three important findings:
- **I1.** Unstripped `expect` lines and two `investigate` questions give an unverified teacher the verdicts of three guided examples and two activity questions.
- **I2.** Three assessed or practiced items are worked or asked aloud in class just before students meet them: 9.1 Teach 1 check (b), 9.3 exit 3, and 9.2 activity Card 4.
- **I3.** The class activities (5 minutes) and the exit-and-launch stages (5 minutes) hold more than their minutes allow, and 9.1's guided "try" examples are tight.

**How the review was done:**
- The reviewer was independent. It wrote its own scripts in the scratchpad (`review-u9/`) and didn't use `checks/u9.mjs` as its math check. It ran that script only to compare (205 passed).
- It read the whole Split Report lab in code:
  - `logic/questions.js`: all four missions (49 graded items), the four independent-challenge generators (all six sheets of each), and the four certification rounds
  - `logic/data.js` and `logic/workbench.js`
  - `components/labs.js` and `components/forecast.js`: the timing board, dot plot, histogram builder (all five bin setups), stepper, box plots, scatter builder (its own `plot-error` and `swap-xy` codes), outlier tools, correlation explorer, line-fitting tool, prediction tool, residual visualizer and race briefing
  - `split-report.js`: the cards in each mission, the badge rule and the certification lock
  - the kit's `missions.js` and the shared `earnedBadges` rule (a badge needs every graded item plus the current practice sheet)
- It read the spec `raceIntelLag.md` (the Split Report's PRD; it confirms the four routes). It is an older PRD with no A6/A7 sections and no `previous:` line, and **no research brief exists** for this lab: `curriculum/mtb-research/used-concepts.md` lists it under race timing only. Sport claims were checked against the PRD's §2 and the lab's notes.
- **The reviewer's scripts:**
  - `math.mjs`: every numeric answer through `summary`, `wholeBins`, `pearson`, `regression`, `predict`, `residual` and `sse`
  - `overlap.mjs`: every run of three lab values, every lab point, and every lab key statistic (summaries, r values with and without the outlier, models, predictions, residuals), searched by location in every plan string
  - `rvals.mjs`: every r-like value in the plans against every r the lab can show
  - `prework.mjs`: assessed items that share points or number runs with teaching, resource or other assessed fields
  - `strip.mjs`: a simulation of `lesson_without_answers()`, a segment search of every answer in what it keeps, and a scan of the public output
  - `render.mjs`: renders from the build bundle on disk, requests to `/private` refused

## 1. Ratings

| # | Category | Rating | Key evidence |
|---|---|---|---|
| 1 | Math | **PASS** | `math.mjs`: 139 assertions, all pass. They cover every warm-up, check, guided step, practice item, exit item, activity answer, homework review and challenge, plus the foundation tables, worked examples and figure captions: five-number summaries by the median of halves, means, ranges, IQRs, whole-number bin counts, every r to 2 decimal places (with and without the named point), the battery and push-up least-squares lines, their totals of squared residuals, the café line, predictions and residuals. The two curve claims (the arch and the squares) and the 9.1 challenge's reasoning were checked by hand. All six graphs match their data and captions (screenshots). The planner's script also passes (205). |
| 2 | Evidence alignment | **NEEDS REVISION** (I2; nits N1, N2) | Every plan has the parts P1–P12 ask for: a 4-item warm-up from real earlier topics with answers straight after, three all-student checks with thinking time and an `ifWrong`, model → together → try → try with a find-the-mistake, why-questions, linked representations (list, dot plot, histogram, box plot; table and scatter plot; r, plot and words; table, graph, equation and residuals), 7 misconceptions and a 3-item exit ticket. The 31 `ifWrong` parts are worded by the working. But one check is asked aloud just before it is checked, one exit item repeats worked examples (I2), and 9.3's warm-up has nothing from an earlier unit (N1). |
| 3 | Lab fit | **PASS** (nits N3–N7) | `homework.lab` is `split-report` in every plan, and each topic maps to its mission (`#audit`, `#scan`, `#signal`, `#forecast`; the rendered buttons link there). Every trap code each mission, its challenge generator and the certification use is taught in that topic's plan (§3). The notation matches: ŷ = a + bx written intercept first, "sensitivity experiment", "observed range", "interpolation", the residual visualizer's solid and dashed lines. No class data set, point, statistic, model or question is a lab item (§4): what is left is counting-number x-values, single coincident points in other stories, and one r value (N5). The minutes are slightly understated (N3). |
| 4 | Timing | **NEEDS REVISION** (I3) | All four total 50 (5/3/9/8/8/7/5/5). Practice climbs from concept to standard to MTB to challenge in every plan, and starts at the guided level. But the teach stages take 25 minutes against the framework's 12, leaving 7 for guided practice (framework 10) and 5 for the activity (framework 8–10), and several stages don't fit (I3). |
| 5 | Curriculum | **PASS** (nit N8) | Every course-map skill is an objective and is taught:<br>• 9.1: `choose-display`, `center-and-spread`, `compare-distributions`<br>• 9.2: `make-scatter`, `describe-association`, `outliers`<br>• 9.3: `strength-direction`, `correlation-coefficient`, `not-causation`<br>• 9.4: `fit-line`, `interpret-fit`, `predict-and-residuals`<br>The standards were re-read on corestandards.org: HSS-ID.A.1–3, B.6, B.6a–c, C.7–C.9 and 8.SP.A.1 all exist and fit their topics (B.6b only partly, N8). Every warm-up `from` is a real earlier topic id (`order-of-operations`, `multi-step-equations`, `coordinate-plane`, `positive-and-negative-slope`, `slope-intercept-form`, `writing-linear-equations`, `domain-and-range`, and 9.1–9.3) or `prior`. |
| 6 | Sport honesty | **PASS** (nit N9) | MTB practice is 17% in every plan. Every MTB data set is labeled fictional, and each `mtb.assumptions` says every data set is made up. No brand appears (UCI, Crankworx and Gravity Lab aren't named). The lab claims (a fictional downhill team, practice times, sector times, practice laps, a race briefing, a certification of 12 questions with pass mark 10 and a printable report) match the code. Two general statements about what analysts do go a little beyond the PRD's §2 (N9). |
| 7 | Access | **PASS** (nits N6, N10) | Support, extension and ELL notes are concrete and topic-specific: a step card for quartiles, pre-drawn number lines, a describe card, pre-scaled grids, a sign-and-size card for r, a starter list of lurking variables, a residual card, the observed range shaded on printed graphs, sentence frames, and acting out "lurking". The lab's words are glossed: sector, sector time, practice laps, sensitivity experiment, observational, observed range, interpolation, ŷ. Some lab context words in the practice sheets aren't (N6). Every graph has a caption that works as a text alternative. US spelling throughout. |
| 8 | Technical and privacy | **NEEDS REVISION** (I1; nit N11) | The build passes, and check-site passes 837/837. Renders: 8 of 8 with 0 errors, no page overflow, no raw markup and no math in a heading. The public `lessons.json` and the four pages hold no answers (0 of 179 answer strings). The SQL strips every answer field the plans use. But kept `expect` and `investigate` text gives away verdicts (I1). |

## 2. Findings

### Blockers

None.

### Important

- **I1. Kept text gives away verdicts** (stage `expect` lines and `activity.investigate`). `lesson_without_answers()` keeps every stage's `expect` and the activity's `investigate`, and the Unit 6 rule (approved) is that these give no verdicts. A teacher without answer access can read off:
  - **9.1 guided stage `expect`:** it names what went wrong in Guided example 4 (the find-the-mistake "try"), which is that example's whole answer.
  - **9.3 guided stage `expect`:** it gives the verdict on the manager's claim in Guided example 3 and points to the kind of "other factor" the answer names.
  - **9.4 guided stage `expect`:** it gives the sign of Guided example 3's residual and, with the question's own "lower is faster", its meaning: two of that example's three parts.
  - **9.2 activity stage `expect`:** it states the form of Card 3, which is the answer to the second investigate question.
  - **9.3 activity stage `expect`** ("Card 3 divides groups …"), together with the first investigate question's grouping of Cards 1, 2 and 4, identifies which card is the answer to the second investigate question.
  - Smaller: 9.1 `investigate[1]` states a fact about two cards' summaries that students are meant to find, and 9.2 `investigate[0]` names which card has the unusual point.

  The planning report says every `expect` and investigate line was read by hand and gives no verdicts, so its §3 claim needs correcting too (N11).
  - **Fix:** word each `expect` by the working, not the verdict. For example: "In Example 4 some agree with the student because the arithmetic is right. Ask them to check each step of the method, not just the sums." Or: "Card 3 is often misjudged. Ask students to compare the size of each rise." For the investigate questions, ask without the fact: "Compare Cards A and B. Do the two phones behave the same way?" and "Is any point unusual? What would you want to know before deciding anything about it?"
- **I2. Items asked or worked in class just before students meet them** (P5, P10):
  - **9.1 Teach 1, the second `ask`** ("Which display would you use for 500 values, and why?") is check (b)'s question with a different count, asked and discussed a minute before the check. The check then tests recall. (`practice[9]` asks it a third time, which is fine for practice.)
  - **9.3 `exit[2]`** (does sleep cause higher grades; give another explanation) repeats the model example, Guided example 1 (sleep and a test score, "it can't tell us that sleep causes …", with other factors named), and the foundation's worked headline (grades, with the other factors named). The key's "other explanation" is one the foundation already gives. The exit ticket then measures recall rather than transfer.
  - **9.2 activity Card 4** (heights and masses of children and adults) is the cluster example the foundation and Teach 3 describe, so its description is given before pairs sketch it.
  - Smaller: 9.2 `exit[2]` has the same shape as `practice[5]` (a rising list with its outlier at the same x-value, sharing two points). Practice isn't scheduled in a stage, so this matters only if the practice set is used in class.
  - **Fix:**
    - 9.1: replace the ask with a different question, such as "Which display would let you compare two classes' scores at a glance?", or change check (b) to a different purpose.
    - 9.3: give `exit[2]` a new context that isn't sleep or grades, with other factors the foundation doesn't name (for example, a made-up link between owning a dog and lower blood pressure).
    - 9.2: change Card 4 to another two-group context (for example, two kinds of fruit, or adults' and puppies' masses).
    - Optional: move 9.2 `exit[2]`'s outlier to another x-value.
- **I3. The activity and exit stages, and 9.1's guided practice, hold more than their minutes allow** (P3, P8; framework: guided 10, activity 8–10). The teach stages take 25 minutes (9/8/8), so:
  - **Class activity, 5 minutes in every plan:** "about 3 minutes" of pair work, then 2 minutes for the investigate questions.
    - 9.2 asks each pair to sketch four data sets of 6–8 points and write direction, form and anything unusual for each: four sketches and twelve judgments in 3 minutes.
    - 9.4 asks each pair to lay a line, read two points on it, write its equation, and find two residuals in 3 minutes.
    - 9.1 asks each pair for a five-number summary, a check with another pair, and then four box plots drawn on the board one after another.
  - **Exit ticket and homework launch, 5 minutes:** three exit questions take 3, leaving 2 minutes for the launch. 9.4's launch holds the intercept-first notation, the residual visualizer's line styles, the line-fitting tool, the prediction tool, the race briefing, the answer-box rules and the certification. 9.1 and 9.2 each hold glosses, two tools and the answer-box rules. Units 6–8 needed the same fix (U8 I8).
  - **9.1 guided, 7 minutes:** the model is a full odd-count summary, and Examples 3 and 4 share "2 minutes alone". Example 3 needs a sort, a total, a mean, a median and both quartiles.
  - **Fix (owner's choice):**
    - (a) **Rebalance:** take 1 minute from each teach stage (9/8/8 → 8/7/7) and give the activity 8. Move the launch's tool tour and answer-box rules into the `assign` text (a "how the lab works" line students read at home), so the 2-minute launch only opens the mission and glosses the words.
    - (b) **Shrink the tasks to fit:** 9.2 gives each pair two of the four cards (jigsaw, then share); 9.4 asks for one residual; 9.1 has each pair draw on a shared sheet while the next computes. The launch moves as in (a).
    - In both: give 9.1's Examples 3 and 4 a minute each, or drop the IQR from Example 3.

### Nits

- **N1. 9.3's warm-up has nothing from an earlier unit** (P2). Its four items come from 9.1, 9.2 and prior knowledge. **Fix:** swap the absolute-value item, or the 9.1 mean, for an item from Units 3–4 (for example, a slope's sign from two points, `alg1.positive-and-negative-slope`), keeping |x| in Teach 1.
- **N2. 9.4's next-day review has no next lesson.** `assign` (through `NIGHT`) and `followup` (through `FOLLOW`) say the review questions go beside "the next lesson's warm-up", but 9.4 is the last Algebra 1 lesson. The unit report says they go with the unit review; the plan doesn't. **Fix:** a 9.4-specific line: "Use these two review questions at the start of the unit review."
- **N3. Homework minutes are a little low.** Mission 1 has 16 graded items (two of them with four fields), five interactive tools, a written recommendation and a 3-item practice sheet: about 25–30 minutes, not "about 20". Mission 3 asks for a direction and strength prediction on each of six explorer presets before its 11 items and a 3-item sheet: about 20, not 15. Missions 2 and 4 (15 and 25) are fair. All stay inside P11. **Fix:** "about 25" and "about 20", or "20–30" and "15–20".
- **N4. The unit report's trap list for Mission 2 is incomplete.** The scatter builder itself records `plot-error` and `swap-xy`. Both are taught (9.2 Teach 1 names the swapped-point slip), so only the report needs the two codes.
- **N5. One class r value equals a lab r value.** 9.3 Teach 1 check (a) includes an r that the lab shows, with the same sign, on its woods-section practice sheet (where it asks for a description). The class asks for an ordering, so no answer is shared, but the owner's rule names headline values. Other matches are coincidences of unsigned size or values the lab never shows. **Owner's choice:** (a) keep it, as disclosed; (b) change that value by 0.01–0.02.
- **N6. Lab context words not glossed.** The practice sheets and certification rounds use "rock garden", "woods section", "course walk-through", "start order", "a rutting track" ("as the track ruts up"), "brake checks" and "entry speed". None is needed for the math, but a non-rider may stall. **Fix:** one line in the 9.2 homework launch or `assign`: "Some data sheets use race words: a walk-through is walking the course before riding it; ruts are grooves worn into the track; a brake check is a quick dab of the brakes."
- **N7. 9.3's activity card claims.** `activity.connection` says the activity practices "choosing factors that couldn't matter" (the lab's `irrelevant-factor` trap), but no card offers an irrelevant factor. The trap is still covered by the lurking-variable definition ("affects both"). **Fix:** reword the connection, or add one irrelevant option to a card ("the color of the survey form").
- **N8. HSS-ID.B.6b is only partly met.** The standard asks students to assess fit "by plotting and analyzing residuals". The plan computes residuals and reads their signs, and the extension mentions a curved residual pattern, but no stage plots residuals. **Fix:** one line in Teach 3 or Guided example 2 that sketches the push-up residuals against x and asks whether they show a pattern; or drop B.6b from the list.
- **N9. Two MTB statements go beyond the sources.** 9.3: "Sports scientists and team analysts … are careful about what a correlation can and can't show"; 9.4: "Teams and analysts fit lines to data to make forecasts, then check them with residuals." The PRD's §2 supports performance research and race predictions (Gravity Lab), not these practices. Also, 9.3 Teach 3 check (a) and `exit[2]` state an r for real-sounding quantities (cities' libraries and crimes; sleep and grades) without "made-up" beside them; the lesson-wide assumption covers them, but the item doesn't. **Fix:** "An analyst might …", as 9.2 words it; add "(made-up)" to the two items.
- **N10. Figure details.** The 9.1 box-plot figure shows y-axis ticks 1–3 that mean nothing (the boxes are labeled), and the 9.3 arch's dashed curve runs below 0 m height past the data. **Optional:** hide the y ticks; clip the curve to 0–4 s.
- **N11. Unit report corrections, after the fixes:**
  - §3 "no spoilers": no teaching stage works a check or exit item (I2), and investigate and `expect` lines give no verdicts (I1)
  - §2 9.2 trap list (N4)
  - §3 render: the 9.2 typing table also scrolls inside its frame on phones, not only the 9.4 battery table
  - §2 9.3 activity: "each with a lurking variable to find" isn't true of every card
  - §1 homework minutes (N3)

## 3. Lab fit, mission by mission

| Mission (route), lab minutes | Graded items, then the challenge | Trap codes (mission, challenge generator, builder) | Taught in class | Gaps |
|---|---|---|---|---|
| 1 The Consistency Audit (#audit), 12–15 | 16, a written recommendation, then 3 per timing sheet | display-hides-values, larger-iqr-consistent, one-statistic, plot-error, bin-edge, bin-miscount, sum-not-divided, median-for-mean, arithmetic, median-one-middle, mean-for-median, quartile-method, range-for-iqr, lower-is-slower, outlier-proof | All. Inclusive whole-number bins, equal widths with no gaps or overlaps (the histogram builder's bad setups), stacked dots, the median of halves, and a lower median with a higher mean. | N3 |
| 2 The Pattern Scan (#scan), 10–12 | 11 (including the scatter builder), a written description, then 2 per data sheet | axis-swap, faster-is-positive, nonlinear-called-linear, overcorrect, extreme-not-outlier, connect-points, delete-outlier, outlier-proof, lower-is-slower; builder: plot-error, swap-xy | All, including positive associations with times (three of the six sheets) and the list of things to check about an outlier. | N4, N6 |
| 3 Signal or Noise? (#signal), 10–12 | 11, a written headline, then 3 per data sheet | sign-strength, r-out-of-range, r-zero-no-relation, faster-is-positive, overcorrect, perfect-fit, lower-is-slower, causal-claim, r-outlier, outlier-proof, delete-outlier, irrelevant-factor | All. The explorer's curve is a U where the class uses an arch; same idea. "Fairly strong" in the lab fits the class's "compare to 1, no fixed cut-offs". | N3, N5, N7 |
| 4 Race-Day Forecast (#forecast), 12–15 | 11, the 6-part race briefing, then 2 per forecast sheet | perfect-fit, line-through-ends, slope-sign, slope-causal, intercept-certain, substitute, residual-order, residual-sign-meaning, outlier-proof, extrapolate-trust | All, including decimal slopes and intercepts in the sheets' models, multiplying before subtracting, intercept versus mean, interpolation, and the total squared miss shown by the line-fitting tool. | I3 (launch), N2 |

**Certification.** It uses median-one-middle, mean-for-median, range-for-iqr, larger-iqr-consistent, one-statistic, faster-is-positive, lower-is-slower, overcorrect, extreme-not-outlier, delete-outlier, outlier-proof, sign-strength, r-zero-no-relation, perfect-fit, causal-claim, slope-causal, slope-sign, residual-order and extrapolate-trust, all taught. The plans' "12 questions, pass mark 10" matches `FINAL_IDS` and `PASS_MARK`, and the lock on all four badges matches `lockedHook`. A badge needs every graded item and the current practice sheet, which matches "up to the badge".

**Homework launches.** These match the lab: the timing board and dot plot; the scatter builder (tap or type, wrong points flagged and movable) and the outlier investigation; the correlation explorer's predict-first steps and the sensitivity experiment; ŷ = a + bx intercept first, the residual visualizer's solid and dashed lines, the shaded observed range, and the race briefing. The answer-box note fits the kit's number entry.

**No lab item in class.** The class stories are bus routes, batteries, typing, cars, tea, sleep, reading, study hours, push-ups, a café, plants and heating, plus a fictional bike shop, trail club, bike park and ride club. None is the lab's team, riders, laps data, model, r values or sheets. The `homework.review` questions quote the lab by design.

## 4. Check outputs (pasted; answer values omitted)

```
$ export PATH=~/.nvm/versions/node/v20.20.2/bin:$PATH

$ node scripts/build-teacher-curriculum.mjs
wrote 77 files and private-content/build/teacher-lessons.json (71 lessons). Upload with: node scripts/admin.mjs lessons-upload
(git status identical before and after; a second build gives byte-identical lessons.json and pages)

$ node scripts/check-site.mjs
…
PASS  js/supabase-config.js is generated, not committed
PASS  No private tool sources in the repository
PASS  .gitignore covers .env, generated config and private-tools/

837/837 checks passed.

$ node scripts/lesson-plan-overlap.mjs private-content/lesson-plans/alg1/u9-data-and-statistics.mjs split-report
alg1.data-representation    calculations also in the lab: none   decimals also in the lab: none
alg1.scatter-plots          calculations also in the lab: none   decimals also in the lab: none
alg1.correlation            calculations also in the lab: none   decimals also in the lab: none
alg1.lines-of-best-fit      calculations also in the lab: none   decimals also in the lab: none
No calculations shared with the lab.

$ node review-u9/math.mjs                 (reviewer's own; kit stats.js)
139 passed, 0 failed

$ node review-u9/overlap.mjs              (lab runs of 3, lab points, lab key statistics, by location)
runs of three lab values: 223 hits, every one a run of counting numbers used as x-values (1, 2, 3 …),
  plus one coincidental run inside a 9.4 worked-example calculation
lab points: 9 hits: the two in 9.2 homework.review (quoting the lab by design) and 7 single coincident
  points in other stories (a homework app, study hours, sleep and scores, a hand-drawn line)
lab key statistics among answer decimals: 18 hits, all coincidences of common values (a median here
  equal to an IQR or residual there), in other stories and other statistics

$ node review-u9/rvals.mjs                (every r-like value in the plans vs every r the lab can show)
same value and sign as a shown lab r: 1 (9.3 Teach 1 check (a), N5); the others match only in size,
  or match r values the lab never shows

$ node review-u9/prework.mjs              (assessed item sharing points or number runs with another field)
9.2 exit 3 and practice 6 share two points (I2, smaller); the rest are shared bin edges and x-runs
read by hand as well: I2's three cases

$ node review-u9/strip.mjs
kept-field segment hits: 24, all general phrases ("below the line", "an extrapolation", "outside the data",
  "linear association" …) except where read by hand as I1
public lessons.json entries carry: id, title, hook, minutes, grade, status, summary, standards, image,
  objectives, question, mtb, activity {kind, tool, title, objective, materials}, counts, format,
  warmup as a count, homework {lab, minutes, assign, why}
answer strings 179, found in public lessons.json or the four pages: 0

$ node review-u9/render.mjs               (from the build bundle on disk; requests to /private refused)
4 plans × 1280 px and 390 px: 12 sections each, 0 page errors, page overflow 0, no raw $ or \ markup,
no math in a heading, every figure captioned; homework buttons link to #audit, #scan, #signal, #forecast;
tables that scroll inside their frame at 390 px: the 9.2 typing table and the 9.4 battery table
graph screenshots (9.1 ×2, 9.2 ×2, 9.3, 9.4) checked against their data and captions

$ node private-content/lesson-plans/alg1/checks/u9.mjs   (planner's, comparison only)
205 passed, 0 failed

stage totals and counts (reviewer's count)
9.1–9.4 stages 5/3/9/8/8/7/5/5 = 50 | checks 3 | practice 12 (2/6/2/2), MTB 17% | exit 3 | review 2 |
misconceptions 7 | guided model > together > try > try, one MTB | homework 20/15/15/25
```

| Check | Result |
|---|---|
| SQL `lesson_without_answers()` | Strips every answer field the plans use: `warmup.a`, `stages[].check.a`, `guided.steps` and `guided.answer`, `practice.a`, `exit.a` and `exit.why`, `activity.answers`, `homework.review.a`, `resources.challenge.a`. No `work` field is used. It keeps `teach`, `expect`, `ifWrong`, `investigate`, `foundation`, `homework.before` and `followup`, and the rest of `resources`. The foundation's worked examples are teaching material by design. I1's leaks are in `expect` and `investigate`. |
| Unit report | No answers found (read by hand). Its §4 spelling list is accurate: `questions.js` lines 197, 226 and 229, `forecast.js` line 108, `stats.js` ("centred", lines 66, 74, 77) and the CSS comment. |
| This review | Read by hand for answers: none. Numbers here are counts, minutes, percentages, line numbers, standards codes and the lab's own public values. |
| Git | `private-content/` is ignored. Nothing was staged, and nothing was changed apart from this file. |

## 5. What wasn't verified

- **The lab as a student:** not played in a browser. Every item, sheet and certification round was generated or read in Node, and the night loads were estimated from item counts and the lab's own minutes.
- **Research brief:** none exists for this lab, and the spec has no A6/A7. The sport claims were checked against the PRD's §2 and the lab's notes (`DATA_NOTE`, `MODEL_NOTE`, `AFFILIATION_NOTE`).
- **Timing:** judged from the content, not from a lesson taught in class.
- **Hand-off from Unit 8:** 9.1's warm-up takes 8.5's review questions, which exist (Unit 8 signed off). Their content wasn't re-checked here. The planner's open question 4 (Unit 8's night-2 sessions now fall after Unit 9) still stands.
- **Phone renders:** checked by measurement (overflow, clipping, raw markup) and figure screenshots, not by reading each full-page phone screenshot.

## 6. Proposed fixes (approved 2026-12-15)

1. **I1, I2:** as written in §2.
2. **I3:** choose option (a) or (b).
3. **N5:** choose option (a) or (b). The other nits (N1–N4, N6–N11) are as written; N10 is optional.

All fixes go in the private plans, apart from the unit report notes (N4, N11). After the fixes:
- rebuild and re-run check-site
- re-run the reviewer's math, overlap, r-value, pre-work and strip scripts
- render the changed plans again
- append the results here

Then sign-off (Gate Q).

The planner's open questions in the unit report §5 still stand:
- one night per lesson, which N3 bears on
- the certification as a set assignment
- the median-of-halves quartile convention (the plans match the lab)
- Unit 8's night-2 sessions

## 7. Fixes applied (2026-12-15)

The owner approved: "approve all fixes, I3 option a, N5 option b, N8 option a". Every fix was made in the private plans. No answers here.

| Finding | What changed |
|---|---|
| I1 | Five `expect` lines reworded by the working (9.1 guided, 9.2 activity, 9.3 guided and activity, 9.4 guided). 9.1's second investigate question and 9.2's first now ask without stating the fact. 9.3's investigate questions no longer group the cards, so the second can't be read off the first. |
| I2 | 9.1 Teach 1's second ask is a new question (comparing two classes). 9.3 exit 3 has a new made-up context that isn't sleep or grades. 9.2 activity Card 4 is a new two-group context. 9.2 exit 3 has its unusual point at a different x-value, with no point shared with practice. |
| I3 (option a) | Teach stages 9/8/8 → 8/7/7 and the class activity 5 → 8 in every plan (now 5/3/8/7/7/7/8/5 = 50); each activity's pair work is "about 5 minutes". Each homework launch now only opens the mission and glosses its words; the tool tour and the answer-box rules moved into `assign` as a "How the lab works" line, and `homework.before` points there. 9.1's guided Example 3 asks for the mean and median only, and Examples 3 and 4 get about a minute each. |
| N1 | 9.3's warm-up swaps the absolute-value item for a Unit 3 slope-and-sign item (`alg1.positive-and-negative-slope`). |
| N2 | 9.4 uses its own lines: the review questions open the unit review. |
| N3 | Homework minutes: Mission 1 about 25, Mission 3 about 20. |
| N4 | Unit report: the scatter builder's two codes added to the Mission 2 list. |
| N5 (option b) | The 9.3 Teach 1 check value changed by 0.02; no class r now equals a lab r with the same sign. |
| N6 | 9.2's `assign` glosses the data sheets' race words. |
| N7 | 9.3's activity connection now says a lurking variable must be able to affect both variables. |
| N8 (option a) | 9.4 Guided example 2 adds a sketched residual plot with a line at 0 and asks whether it shows a pattern; the guided stage's teaching note says to sketch it. |
| N9 | The two MTB lines now say what an analyst might do. 9.3 Teach 3 check (a) and the new exit 3 say "made-up". |
| N10 | The 9.1 box-plot figure has no y ticks; the 9.3 arch is drawn only from 0 to 4 s, above the ground. |
| N11 | Unit report corrected: §1 minutes and stage split, the "no spoilers" notes, the Mission 2 traps, the 9.3 activity and warm-up lines, the render note (both scrolling tables), and the check counts. |

**Checks after the fixes:**

```
$ node private-content/lesson-plans/alg1/checks/u9.mjs
202 passed, 0 failed        (205 before: three quartile asserts went with the IQR removed from 9.1 guided Example 3)

$ node scripts/build-teacher-curriculum.mjs
wrote 77 files and private-content/build/teacher-lessons.json (71 lessons). Upload with: node scripts/admin.mjs lessons-upload

$ node scripts/check-site.mjs
837/837 checks passed.

$ node scripts/lesson-plan-overlap.mjs private-content/lesson-plans/alg1/u9-data-and-statistics.mjs split-report
No calculations shared with the lab.

reviewer's scripts, re-run on the fixed plans:
  math.mjs      139 passed, 0 failed
  rvals.mjs     no class r equals a lab r with the same sign, apart from the homework review quoting the lab
  overlap.mjs   only the counting-number runs, coincident single points and common decimals listed in §4
  prework.mjs   only shared bin edges and x-runs; the 9.2 exit and practice no longer share points
  strip.mjs     answers 180, found in public lessons.json or the four pages: 0

planner's scans:
  leak          0 of 180 answer strings in public output
  strip         no whole answer left outside the foundation and teaching text
  piece scan    left: an activity card's own data point, and decimals that appear in the questions themselves
  data scan     left: counting-number runs and single coincident points (as in §4)
  render        8 of 8 (1280 and 390 px): 0 errors, no overflow; the 9.3 arch stays above the ground
  report scan   0 answer pieces in the unit report
```

Not changed: the lab (its UK spellings stay reported in the unit report §4). Every new number and context was scanned against the lab before it was kept.

## 8. Independent re-check and its fixes (2026-12-15)

An independent re-check found every approved fix in place (I1, I2, I3, N2–N5, N7–N11 resolved; N1 partly, because of a stale note) and the math correct. The fixes had introduced two important issues, and it listed six nits. The owner approved them all: "approve all fixes".

| Re-check finding | What changed |
|---|---|
| R1 (important): the 9.3 warm-up stage's teacher note still named the removed absolute-value item | It now refers to the new slope item and links its sign to the direction of $r$. |
| R2 (important): the "How the lab works" line lives only in the teacher's `assign` text, and the Assignments feature has no notes field, so students might never see the answer-box rules | Each homework launch now says to read out, or post with the homework, the "How the lab works" line, and says the answer-box rule aloud in class. |
| R3: a 9.1 guided step put the mean's pull on one value | Reworded to the longer jobs. |
| R4: the 9.4 residual-plot step overstated "no curve or trend" | Reworded to small residuals either side of 0 with no clear pattern. |
| R5: 9.4 guided timing after the residual sketch was added | Examples 3 and 4 get about a minute each. |
| R6: the 9.4 "How the lab works" line called the race briefing a short forecast | It now describes the lab's six-part written summary. |
| R7: 9.2 and 9.3 opened with the same kind of slope item | 9.3's slope item now has a positive slope. |
| R8: carried-over weak spots | 9.2's homework also glosses rock garden, woods section and start order; 9.3's first investigate question is now a report-back. |

**Checks after these fixes:**

```
$ node private-content/lesson-plans/alg1/checks/u9.mjs
202 passed, 0 failed

$ node scripts/build-teacher-curriculum.mjs
wrote 77 files and private-content/build/teacher-lessons.json (71 lessons). Upload with: node scripts/admin.mjs lessons-upload

$ node scripts/check-site.mjs
837/837 checks passed.

$ node scripts/lesson-plan-overlap.mjs private-content/lesson-plans/alg1/u9-data-and-statistics.mjs split-report
No calculations shared with the lab.

reviewer's scripts: math.mjs 139 passed, 0 failed; strip.mjs answers 180, public hits 0;
  prework.mjs only shared bin edges and x-runs
planner's scans: leak 0 of 180; strip 0; piece scan only an activity card's own data point and
  decimals in the questions themselves; data scan only counting-number runs and single coincident points
render: 8 of 8 (1280 and 390 px), 0 errors, no overflow
```

No answers in this section. The plans await the owner's sign-off (Gate Q).

## 9. Sign-off (Gate Q)

The owner signed off on 2026-12-15: "Unit 9 plans signed off". The four plans are now `published`; the build and site checks pass (202/0 math, 837/837 site). The owner uploads them with `node scripts/admin.mjs lessons-upload`.
