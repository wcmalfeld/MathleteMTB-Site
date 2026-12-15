---
course: alg1
unit: 3
stage: lesson-plans
status: signed-off       # draft → approved (Gate P) → review signed off (Gate Q)
approved_by: owner
approved_on: 2026-12-14
approval_note: "approve the Unit 3 plans"
written_on: 2026-12-14
plans: private-content/lesson-plans/alg1/u3-linear-relationships.mjs   # git-ignored
checks: private-content/lesson-plans/alg1/checks/u3.mjs                # git-ignored
replaces: private-content/lesson-plans/alg1/linear-relationships.mjs, linear-relationships-2.mjs (format 1, archived in private-content/lesson-plans-archive/alg1/)
---

# Algebra 1 Unit 3: Linear Relationships, lesson plans

> **Correction (2026-12-14, after review):** this report said 3.3 taught the `slope-sign` and `negative-elevation` traps; it didn't, and a graded Stage 3 item needs them. The review also found 3.6's activity overloaded. Both are fixed, with the nits; see `alg1-u3-plans-review.md`.

> No answers in this file. The repository is public, and the answers live only in the private plans.

Six format-2 plans, one per topic (`curriculum/lesson-plans/framework.md`). Each is a 50-minute class lesson; afterwards, students do that topic's stage of **Map the Line** (`learning-lab/slope-lab/`) as homework.

**This rewrites existing plans.** Unit 3 had six published format-1 plans, in two files. They were moved out of the build to `private-content/lesson-plans-archive/alg1/` (still git-ignored). They are kept, not deleted. What was kept from them:
- the standards codes, except for 3.4, which now cites 8.F.B.4, 8.F.B.5 and HSF-IF.B.6. The old HSF-LE.A.1 belongs to 3.5's equal-differences idea.
- the trail-profile framing: distance across, elevation up, different axis scales
- the "grade is not an angle" warning
- the four-kinds-of-slope graph idea

What changed:
- **Labs.** The old plans ran the lab *in class*; the new ones teach first and set the lab as homework.
- **Numbers and points.** The old plans used some of the lab's own items, such as the points (2, 3) and (6, 11), which are a lab slope item. Every class number and point is new.
- **Brand names.** Real brand names in the old MTB text are gone.

The Unit 2 review's lessons were applied while writing:
- **Lab items from the code.** Every item was read from the lab's code (`logic/questions.js`, `data.js`, `linear.js`, `workbench.js`, `map-the-line.js`) and from its original practice bank (`content/questions.js`).
- **Traps.** Every trap code in `MISCONCEPTIONS` is taught in the plan for its stage.
- **Checks need new numbers.** Every check for understanding uses new numbers, so it can't be copied from the board.
- **Figure captions** are in plain words.
- **Timing** was rechecked after every change.
- **Story echoes.** Each class story was compared by hand with the lab's stories.

## 1. The unit at a glance

| Topic | Class lesson (50 min) | Homework: lab lesson | Homework minutes |
|---|---|---|---|
| 3.1 Coordinate Plane | "Where on the Map?": axes, origin, quadrant signs and axis points, then maps with two different scales. The class activity is "Map from words". | Map the Line, Stage 1: Scout the Mountain | 20 |
| 3.2 Graphing Ordered Pairs | "Plot the Ride": table to graph with chosen scales, then reading a profile ("where along or how high?") and describing patterns by the change in y. The class activity is "Build a profile". | Stage 2: Plot Your Line | 25 |
| 3.3 Slope and Rate of Change | "How Steep?": rise over run in the same order, then slope in context, percentage grade and the horizontal run. The class activity is "Ramp check". | Stage 3: Measure the Grade | 25 |
| 3.4 Positive and Negative Slope | "Climb, Descent, Flat or Wall": the four kinds with "run first", then the sign as direction and the size as steepness. The class activity is "Slope sort". | Stage 4: Read the Terrain | 20 |
| 3.5 Linear Relationships | "Is It Steady?": constant rate and uneven x-steps, then words, tables, graphs and $y = b + mx$. The class activity is "Four ways sort". | Stage 5: Analyze Rider Data | 25 |
| 3.6 Proportional Relationships | "Steady from Zero": $k = y \div x$ (never $0 \div 0$), then proportional versus linear but not proportional. The activity is the problem "Which bike hire?". | Stage 6: Find Your Flow | 25 |

**Every plan has:**
- a 4-question retrieval warm-up, two checks for understanding, and four guided examples that fade (model → together → try → try)
- 10 practice problems, from concept to challenge, with 2 MTB items
- a 3-question exit ticket
- a homework section with 2–3 next-day review questions drawn from the lab

**How the homework minutes were set.** Each stage is labelled "7–9 min" in the lab (`MISSIONS` in `questions.js`), but that is too short (see §4). The minutes here come from the question counts in the code:

| Stage | Graded items | Knowledge check | Extra practice set | Other |
|---|---|---|---|---|
| 1 Scout | 17 (one is a 4-point plot) | 3 | 2 items | none |
| 2 Plot | 10 (two are plots, one a 7-point profile) | 3 (two plots) | 2 items (one plot) | none |
| 3 Grade | 13 | 4 | 2 items | the original 24-question bank, optional |
| 4 Terrain | 14 | 3 | 2 items | one written explanation |
| 5 Data | 13 | 3 | 2 items | a transfer challenge, optional |
| 6 Flow | 14 | 3 | 2 items | none |

- **20 minutes:** Stages 1 and 4 are mostly quick choices.
- **25 minutes:** Stages 2, 3, 5 and 6, which add plotting, calculations or typed equations.

The Ultimate Ride Analysis Challenge (16 tasks) is set as optional in 3.6, for students who finish all six stages.

## 2. Each topic

### 3.1 Coordinate Plane (`alg1.coordinate-plane`)

**The arc:**
- **Warm-up:** comparing negatives, evaluating with negatives, a two-step equation, multiplying by 25 (ready for scales).
- **Launch:** "describe the dot", without and then with axes. This is the pre-question.
- **Teach 1:** axes, origin, quadrants and their signs table, then a point on an axis. Check: three points, one of them on an axis.
- **Teach 2:** two different scales, including the two common wrong answers. Check: a new map with a negative.
- **Guided examples, then "Map from words", then the exit ticket.**

**What the lab lesson asks** (Stage 1 in the code):
- the origin and its name
- quadrant items, including a point on an axis
- left/right and up/down from a pair
- reading coordinates from the map
- directions to an ordered pair ("5 left and 1 up")
- two maps with different axis scales
- placing four features, then naming their quadrants
- the knowledge check: an axis point, a reading and a scaled map going down

**What class teaches so the homework works:**
- each item in `homework.before` is matched to a stage
- the traps named in class: `swap-xy`, `quadrant-signs`, `axis-quadrant`, `scale-count`, `same-scale`
- the lab's plotting tool (click or type) is shown in the homework launch

**Principles:**
- P1, P2: the warm-up reaches back to Units 1–2.
- P3, P5: two chunks, each with a whole-class check.
- P4: Jai's swapped point is a correct-vs-incorrect example.
- P6: "why can't a point with x = 0 be in a quadrant?"
- P7: the graph and the signs table side by side.
- P9: the misconceptions table.
- P10–P12: exit ticket, homework and next-day review.

### 3.2 Graphing Ordered Pairs (`alg1.graphing-ordered-pairs`)

**The arc:**
- **Warm-up:** a quadrant, a scaled point, subtraction both ways (a fall is negative), a one-step equation.
- **Launch:** the same ride as a table, then as a graph.
- **Teach 1:** table to graph, live: choosing scales, an axis that starts above 0, when to join points. Check: reading steps on an axis that starts at 55.
- **Teach 2:** reading a profile (value at x, highest point and every x that has it, where it levels off and where it starts to fall, the finish), then describing patterns by the change in y and finding a missing value. Check: a new profile's highest point and where the flat section begins.
- **Guided examples, then "Build a profile", then the exit ticket.**

**What the lab lesson asks** (Stage 2 in the code):
- plot a route's waypoints
- build a 7-point elevation profile on axes with different scales
- read the elevation at a distance, the highest stretch, where the flat section begins and where the descent begins, and the finish
- describe a steady pattern and an unsteady one
- find a missing waypoint
- the knowledge check: plot three points, graph a table, describe a falling pattern
- extra practice: plot a table and say whether y goes up by the same amount, down by the same amount, stays the same, or varies

**What class teaches:**
- every `homework.before` item
- the traps named: `swap-xy` ("where along or how high?"), `read-graph`, `constant-rate`, `slope-sign`, `scale-count`, `plot-error`

**Principles:**
- P1–P2: warm-up.
- P3, P5: two chunks with checks.
- P6: why the axis doesn't start at 0.
- P7: the table, the graph and words linked.
- P9: misconceptions.
- P10–P12: exit ticket, homework, review.

### 3.3 Slope and Rate of Change (`alg1.slope-and-rate-of-change`)

**The arc:**
- **Warm-up:** across and up between two points, subtracting negatives, decimals and percentages, simplifying a fraction.
- **Launch:** the same 18 m climb over two runs. This is the pre-question.
- **Teach 1:** rise over run on a graph, the formula, same order, brackets for negatives, and the two wrong answers. Check: slope through two new points.
- **Teach 2:** slope as a rate, then grade. It covers:
  - slope times 100
  - a descent and "… downhill"
  - the horizontal run, not the distance along the trail
  - why a grade is not an angle

  Check: slope and grade from words.
- **Guided examples, then "Ramp check", then the exit ticket.**

**What the lab lesson asks** (Stage 3 in the code):
- rise and run, then slope and grade, and what the grade means
- a descent, and how a "…% downhill" sign fits a negative slope
- slope from two points, from a table, from a graph (a fraction is fine) and from words
- the same rise over a shorter run
- run versus distance along the trail
- the knowledge check: the meaning of a slope, slope with negatives, comparing steepness, grade from words

**What class teaches:**
- every `homework.before` item
- the traps named: `run-over-rise`, `reversed-numerator`, `grade-for-slope`, `run-vs-length`, `read-graph`, `swap-xy`, `slope-sign`, `negative-elevation`
- the activity measures the horizontal run and the length along the board, so the `run-vs-length` trap is met hands-on

**Principles:**
- P1–P2: warm-up.
- P3, P5: two chunks with checks.
- P4: Ana's run-over-rise slip.
- P6: "same slope with the points the other way round?"
- P7: graph, formula and words.
- P9: misconceptions.
- P10–P12: exit ticket, homework, review.

### 3.4 Positive and Negative Slope (`alg1.positive-and-negative-slope`)

**The arc:**
- **Warm-up:** a slope, a quadrant, $0 \div 7$ against $7 \div 0$, a negative grade.
- **Launch:** sort four segments; which is the odd one out?
- **Teach 1:** the four kinds from rise and run, and "run first". Check: classify three new pairs of points.
- **Teach 2:** the sign is direction and the size is steepness; different descents have different slopes; a negative slope doesn't mean negative elevations. Check: compare a negative and a positive slope.
- **Guided examples, then "Slope sort" (10 cards after review), then the exit ticket.**

**What the lab lesson asks** (Stage 4 in the code):
- classify and calculate a climb, a descent and a flat section, where the slope is 0 and not the elevation
- a vertical line, and whether a trail could have an undefined slope
- classify four sketches
- negative slope against negative elevation
- two descents with different slopes
- a written answer: why a descent has a negative slope
- the knowledge check: a flat line, what −2.5 means, why a slope is undefined
- extra practice: the kind of slope and the direction, including "no left-to-right direction: it's vertical"

**What class teaches:**
- every `homework.before` item
- the traps named: `divide-zero`, `slope-sign`, `negative-elevation`, `same-downhill`, `run-over-rise`, `read-graph`
- the written answer is rehearsed with the 860-to-830 m example

**Principles:**
- P1–P2: warm-up.
- P3, P5: two chunks with checks.
- P4: the worked example comparing steepness.
- P6: "why is $\frac{0}{5}$ fine but $\frac{3}{0}$ not?"
- P7: graph, table and words.
- P9: misconceptions.
- P10–P12: exit ticket, homework, review.

### 3.5 Linear Relationships (`alg1.linear-relationships`)

**The arc:**
- **Warm-up:** a slope, a zero slope, a table pattern, evaluating $b + mx$.
- **Launch:** which table will make a straight line?
- **Teach 1:** a constant rate, then a table with uneven x-steps (compare rates, not changes). Check: a new uneven table.
- **Teach 2:** the four views of one climb, then $y = b + mx$ and the "per 100 is not per 1" trap. Real profiles are rarely linear. Check: words to an equation and a graph.
- **Guided examples, then "Four ways sort" (with a non-linear decoy), then the exit ticket.**

**What the lab lesson asks** (Stage 5 in the code):
- the change per 100 m, then the rate per meter
- writing a climb's equation as start plus rate times x
- four tables, linear or not
- an uneven table
- matching words to an equation, an equation to a graph, a graph to a table, a table to an equation, and an equation to words
- the knowledge check: a rate from a table, an uneven table, an equation with a starting value
- extra practice: linear or not, and the rate between two points

**What class teaches:**
- every `homework.before` item
- the traps named: `constant-rate`, `uneven-spacing`, `always-linear`, `linear-proportional`, `representations`, `run-over-rise`, `origin`

**Principles:**
- P1–P2: warm-up.
- P3, P5: two chunks with checks.
- P6: "does always going up make a table linear?"
- P7: four linked representations, which are the lesson itself.
- P9: misconceptions.
- P10–P12: exit ticket, homework, review.

### 3.6 Proportional Relationships (`alg1.proportional-relationships`)

**The arc:**
- **Warm-up:** linear or not, start and rate, a division, a one-step equation.
- **Launch:** two bike-hire prices. This is the pre-question.
- **Teach 1:** $k = y \div x$ row by row, skipping $x = 0$ and checking the origin separately, units of $k$, and the two wrong forms. Check: k and the equation from a new table.
- **Teach 2:** the bike-hire graph, then:
  - through the origin **and** a constant ratio
  - a table that starts at (0, 0) but isn't proportional
  - every proportional relationship is linear, but not the reverse

  Check: classify three tables.
- **Guided examples, then the problem "Which bike hire?", then the exit ticket.**

**What the lab lesson asks** (Stage 6 in the code):
- $d = kt$ from words and a table
- k and its units
- checking every ratio, and never $0 \div 0$
- tick every proportional graph
- a steady climb that is linear but not proportional
- "all proportional are linear…"
- using $d = kt$
- k and the equation from a table with no origin row
- three riders: which are proportional, their k values, and which is fastest
- the knowledge check: k from a table, a table through the origin whose ratios differ, the equation from one reading
- extra practice: classify, and give the rate

**What class teaches:**
- every `homework.before` item
- the traps named: `linear-proportional`, `origin`, `ratio-zero`, `k-value`, `run-over-rise`, `representations`

**Principles:**
- P1–P2: warm-up.
- P3, P5: two chunks with checks.
- P6: "which shop, and how do you know from each view?"
- P7: table, graph and equation side by side.
- P9: misconceptions.
- P10–P12: exit ticket, homework, review.

**Every trap code in the lab's `MISCONCEPTIONS` is taught somewhere in the unit.** `arithmetic` and `plot-error` are general and are covered by the checks and the plotting practice.

## 3. Checks

**Math check** (`node private-content/lesson-plans/alg1/checks/u3.mjs`):
```
226 passed, 0 failed
```
The script recomputes every numeric answer with the kit's engines:
- `line.js`: exact slopes, kinds of slope, table rates, proportional k and quadrants
- `expr.js`: expression values
- `equation.js`: the few equations solved
- plain arithmetic: scaled coordinates, changes in y, and profile readings (highest point, where the flat section begins)

It also confirms that each plan's stages total 50 minutes, that every figure's points lie on its lines, and that the activity cards classify as stated.
- **Checked by hand:** the wording answers (explanations, the discussion answers of each activity) and the ramp activity's measurements, which depend on each pair's ramp. Its worked answer is recomputed.

**Overlap search** (`node scripts/lesson-plan-overlap.mjs private-content/lesson-plans/alg1/u3-linear-relationships.mjs slope-lab`):
```
No calculations shared with the lab.
```
Decimals shared with the lab, read in context:

| Plan | Shared decimals | Verdict |
|---|---|---|
| 3.3 | 0.25, 0.5, 0.10 | The ramp activity's worked answer, a slope in a guided example and a practice slope. None is a lab item. |
| 3.4 | 0.5, 0.1 | A card's slope and an exit-ticket slope. None is a lab item. |
| 3.5 | 0.1, 0.5 | A print-shop rate and a challenge rate. None is a lab item. |
| 3.6 | 0.5, 2.5 | A guided example's equation and a challenge's k. None is a lab item. |

**Skimmed by hand against the lab's points, tables and stories.** The script can't see these, so they were checked by hand:
- **Points.** Every class point was compared with the lab's map features, final-round maps and practice points. None is reused.
- **Elevations.** No class elevation uses the lab's 1200, 1180, 800, 1500, 900, 600 or 2000 series.
- **Slopes and grades.** No class slope or grade is the lab's 5%, 8% or 0.06/0.04 pair.
- **Paces.** No class pace is one of the lab's riders' paces.
- **Original practice bank** (`content/questions.js`, outside `logic/`, so the script doesn't scan it). One class story echoed it: a phone plan in 3.5's guided example matched the bank's phone-plan item, and it was changed to a print-shop job.
- **Lab stories.** The lab's own scenario is never used in class: its trail-mapper map, its route, its profile, its fire road and its three riders.

**Build** (`node scripts/build-teacher-curriculum.mjs`):
```
wrote 56 files and private-content/build/teacher-lessons.json (50 lessons). Upload with: node scripts/admin.mjs lessons-upload
```
The first build failed: three plans had no formula or worked example in the foundation. A worked example was added to 3.2 and 3.4, and the $y = kx$ formula to 3.6.

**Site checks** (`node scripts/check-site.mjs`):
```
FAIL  Every topic in the current quarter (2) has a published lesson plan  (6 missing: alg1.coordinate-plane, alg1.graphing-ordered-pairs, alg1.slope-and-rate-of-change, alg1.positive-and-negative-slope, alg1.linear-relationships, alg1.proportional-relationships)

836/837 checks passed.
```
This failure is expected while the plans are drafts:
- **Why it fails.** The six topics had published format-1 plans, and those were replaced by these drafts with `status: 'review'`. The check passes again once the plans are published at Gate Q.
- **Until then:**
  - don't commit the regenerated `teacher-curriculum/` pages
  - don't run `lessons-upload`

  The live site and database keep the old published plans until then.

**Privacy:** 253 answer strings were searched for in `content/teacher-curriculum/lessons.json` and the six public lesson pages. They came from the warm-ups, checks, guided examples and their steps, practice, exit tickets, activity answers, challenge answers and homework reviews. 0 found.

The teaching notes that are not stripped for unverified viewers (each check's `ifWrong` and each stage's `expect`) were reread. Four `ifWrong` notes hinted at a check's answer too directly and were reworded.

**Render.** Each plan was rendered from disk with `renderLesson()` in headless Chrome, at 1280 and 390 px, through request interception with no web server.

**Result:**
- 12 sections each, 1 figure each, and 0 script errors
- no page overflow
- the homework link opens the right stage: `#scout`, `#plot`, `#grade`, `#terrain`, `#data`, `#flow`

**Fixes after looking at the screenshots:**
- A long display formula in 3.1 was shortened.
- A wide table row in 3.6 was shortened, so nothing goes past a phone's edge.
- Point labels that touched their lines in the 3.3 and 3.5 figures were moved.

Live Supabase suites were not run.

## 4. Lab problems found

- **Outdated stage times.** The lab labels each stage "7–9 min" (`MISSIONS` in `questions.js`), and the activity entry says "40–55 min" for the whole lab. The question counts suggest 20–25 minutes a stage. Units 1 and 2 found the same issue, and it belongs to the lab workflow.
- **No problem with the lab's math or answers.**

## 5. Open questions for the owner

1. **Homework load:** 20–25 minutes a night for six nights. Is that right for your classes?
2. **The Ultimate Ride Analysis Challenge:** 3.6's homework mentions it as optional for students who finish all six stages. Should it be a separate assignment, for example before the unit test?
3. **The optional extras:** Stage 3's original 24-question practice bank and Stage 5's transfer challenge are left optional. Do you want either set as homework?

## 6. Approval (Gate P)

Approved by the owner on 2026-12-14: “approve the Unit 3 plans”. The plans stay in review until the review skill's sign-off (Gate Q).
