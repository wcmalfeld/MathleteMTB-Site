---
slug: map-the-line
sport: mtb
stage: spec
status: draft
previous: lesson-specifications/approved/algebra-1/linearRelationships.md
review: lesson-specifications/reports/map-the-line-review.md (findings M3 and M10)
---

# Spec addendum 1: Map the Line, aligned with the teaching framework

**Algebra 1 · Unit 3: Linear Relationships** · lab `learning-lab/slope-lab/` (id `slope-lab`)

> **What this is.** Map the Line was specified and built before `curriculum/teaching-framework.md` existed. Its 2026-12-05 review found two gaps:
> - **M3:** the framework's mission steps are missing.
> - **M10:** the final leaves out two parts of the spec's Task 4.
>
> This addendum **adds to** the approved spec (`linearRelationships.md`); it doesn't replace it. Everything not mentioned here stays as specified and built, including the review fixes M1, M2 and M4–M9 applied on 2026-12-05.
>
> **What's being added:**
> 1. **Objectives at the start of each stage** (framework §3 step 1): one per skill, 19 in all.
> 2. **A prediction in each stage that lacks one** (§3 step 3): Stages 1, 2, 4, 5 and 6. Predictions aren't marked.
> 3. **A knowledge check in each stage** (§3 step 7): one question per objective, so 3, 3, 4, 3, 3 and 3.
> 4. **Independent practice for Stages 2 and 4** (§3 step 8). The other four stages already have it.
> 5. **Two more final questions for Task 4** (M10): match the climb's table to its graph, and say what the numbers in its equation mean. The final goes from 14 to 16 questions, and the pass mark from 11 to 13.
>
> It follows both Dream Line addenda (approved 2026-12-04 and 2026-12-05) in shape and wording.
>
> **Option (a) is chosen in advance:** badges already earned are kept. The owner decided this in chat on 2026-12-05 ("write the M3 addendum with option (a)"). See "Owner decisions" at the end. **The addendum itself still needs the owner's approval (Gate B).**
>
> **No new real-world claims.** Every scenario reuses the lab's fictional map, profiles and riders, or is a plain hypothetical with fictional numbers. Every number below was computed with the kit's engines and the lab's `linear.js` (A10).

---

# PART A: EDUCATIONAL CONTENT

## A2. Learning objectives, shown at the start of each stage

Each stage page opens (after its hook, before Activity 1) with "In this stage you will:" and one objective per skill of its topic. The wording is student-facing, and the skill ids come from the course map.

| Stage | Skill id | Objective (student-facing) |
|---|---|---|
| 1 · Scout the Mountain | `read-axes` | Identify the axes, the origin and the four quadrants |
| | `name-points` | Read the coordinates of a point on a map |
| | `scales` | Read maps and graphs whose axes use different scales |
| 2 · Plot Your Line | `plot-points` | Plot ordered pairs on a coordinate plane |
| | `table-to-graph` | Graph a table of values, such as an elevation profile |
| | `describe-patterns` | Describe the pattern in a set of plotted points |
| 3 · Measure the Grade | `slope-as-rate` | Understand slope as a rate of change: how much y changes for each unit of x |
| | `calculate-two-points` | Calculate slope from two points |
| | `interpret-sign` | Explain what a positive or negative slope means |
| | `real-world-slope` | Use slope in real situations, including percentage grade |
| 4 · Read the Terrain | `classify-slope` | Classify a slope as positive, negative, zero or undefined |
| | `direction` | Connect the sign of a slope to the direction of a line |
| | `undefined-slope` | Explain why a vertical line has an undefined slope |
| 5 · Analyze Rider Data | `constant-rate` | Recognize a constant rate of change |
| | `linear-from-table` | Decide whether a table shows a linear relationship |
| | `compare-representations` | Connect words, tables, graphs and equations |
| 6 · Find Your Flow | `constant-of-proportionality` | Find the constant of proportionality, k |
| | `proportional-or-not` | Decide whether a relationship is proportional |
| | `write-y-equals-kx` | Write and use y = kx |

The standards are unchanged from the lab (5.G.A, 7.RP.A.2, 8.EE.B, HSF-IF.B.6).

## A6. Teaching sequence: what changes in each stage

The order inside every stage becomes:

> hook → **objectives (new)** → the spec's activities, with **a prediction (new, where missing)** → **knowledge check (new)** → independent practice (existing, or **new** in Stages 2 and 4) → badge

### Predictions (new; not marked)

Each is a predict-first step in the lab's existing style: commit to an answer, then the reveal shows what happens.

| Stage | Where | Prompt | Options (✓ = the reveal's answer) | Reveal |
|---|---|---|---|---|
| 1 | Activity 2, before the quadrant table | A point has a negative x and a positive y. Where on the map is it, compared with the trailhead? | Up and to the left ✓ · Up and to the right · Down and to the left · Down and to the right | Negative x is left; positive y is up. That's Quadrant II. Then the table of quadrant signs. |
| 2 | Activity 2, before plotting the profile | This climb rises 15 m over 300 m. On axes with 100 m per step across but only 5 m per step up, will it look steep or gentle? | Steep ✓ · Gentle · Exactly as steep as the real trail | Three vertical steps against three horizontal ones look like a 45° climb, but the slope is 15 ÷ 300 = 0.05 (5%). How steep a line looks depends on the scales; the slope comes from the values. |
| 4 | Activity 4, before undefined slope | A line rises 10 units. What happens to its slope as its run shrinks toward 0? | It keeps growing, with no largest value ✓ · It levels off at a largest value · It shrinks to 0 | Run 10 → slope 1; run 1 → 10; run 0.1 → 100. At a run of 0 there's no number left: the slope is undefined. |
| 5 | Activity 3, before the four tables | The pump-track distances go up every minute. Does that make the relationship linear? | Yes · No ✓ · Can't tell from a table | The changes are +160, +220, +150, +260: always up, but not by the same amount, so it's not linear. |
| 6 | Activity 4, before the side-by-side graphs | A rider starts 100 m along the trail and rides at a steady 240 m per minute. Is distance proportional to time? | Yes, the speed is constant · No ✓ | d = 100 + 240t: at t = 1, d ÷ t = 340; at t = 2, d ÷ t = 290. The ratio isn't constant and the graph misses (0, 0): linear, not proportional. |

Stage 3 keeps its existing prediction (same rise, double the run).

### Knowledge checks and practice

| Stage | Knowledge check (new) | Independent practice |
|---|---|---|
| 1 | `kc-sc-1` to `kc-sc-3` | "More waypoints" (existing) |
| 2 | `kc-pl-1` to `kc-pl-3` | **"More tables" (new):** `ox-plot`, `ox-pat` |
| 3 | `kc-gr-1` to `kc-gr-4` | "More sections" (existing) |
| 4 | `kc-tr-1` to `kc-tr-3` | **"More lines" (new):** `tx-kind`, `tx-dir` |
| 5 | `kc-ld-1` to `kc-ld-3` | "More ride data" (existing) |
| 6 | `kc-pf-1` to `kc-pf-3` | "More ride data" (existing) |

**The knowledge-check card:**
- the kicker "Knowledge check" and the title "Check your understanding"
- the line "A few questions on this stage's objectives. Hints are there if you need them."
- one question per objective, in the order of A2, each labelled "Question n of N"

The questions are new, not repeats of the activities: their points, tables and rates aren't used anywhere else in the lab.

**Optional extras:** the original Slope Lab bank (Stage 3) and transfer challenge (Stage 5) stay optional, as now.

**Completion:** a stage's badge needs every activity question, the knowledge check and the current practice sheet, as now. See "Owner decisions" for students who earned a badge before this change.

## A7. New questions

The same rules apply as for every existing question:
- three progressive hints
- a worked solution, offered after two tries or all three hints
- traps named with the lab's existing misconception codes, so no new codes are needed
- levels: beginner, intermediate or advanced

All numbers are fictional classroom values.

### Knowledge checks

| ID | Level | Type | Prompt | Answer | Accepted forms | Hints (1 → 3) | Solution | Traps (→ code → feedback) |
|---|---|---|---|---|---|---|---|---|
| `kc-sc-1` | beginner | choice | The shelter hut is at (0, 4). Where is it? | On the y-axis (no quadrant) | n/a | Which coordinate is 0? · x = 0: no distance left or right. · A point with a 0 coordinate sits on an axis. | (0, 4) is on the y-axis, 4 up from the origin. It isn't in any quadrant. | "Quadrant I" → `axis-quadrant` → "x = 0 puts it on the y-axis, not in a quadrant." · "On the x-axis" → `swap-xy` → "x = 0 means no distance across: that's the y-axis." · "At the origin" → `axis-quadrant` → "Only (0, 0) is the origin." |
| `kc-sc-2` | intermediate | fields (x, y), with the map | Read the coordinates of the highlighted lookout. | (−1, 5) | −1 or -1 | Across first, then up or down. · It's 1 to the left of the y-axis. · Left is negative; up is positive. | x = −1 (1 left), y = 5 (5 up): (−1, 5). | x: 5 → `swap-xy` · 1 → `quadrant-signs` ("Left of the origin is negative.") · y: −1 → `swap-xy` · −5 → `quadrant-signs` ("Up is positive.") |
| `kc-sc-3` | advanced | fields (x, y) in meters | On another map, each horizontal interval is 50 m and each vertical interval is 10 m. A water stop is 4 intervals right and 3 intervals down. What are its coordinates in meters? | (200, −30) | | Read each axis with its own scale. · Across: 4 × 50. · Down is negative: −3 × 10. | (4 × 50, −3 × 10) = (200, −30). | x: 4 → `scale-count` ("4 is the number of intervals: × 50.") · y: −3 → `scale-count` ("× 10 m per interval.") · −150 → `same-scale` ("The vertical axis uses 10 m per interval.") · 30 → `quadrant-signs` ("Down is negative.") |
| `kc-pl-1` | beginner | plot (map grid) | Plot the three new signposts: A (−2, 3), B (4, 1) and C (1, −4). | the three points | snapped to grid crossings, or typed | x first: across. · Then y: up or down. · C has a negative y: below the x-axis. | A (−2, 3) in Quadrant II, B (4, 1) in Quadrant I, C (1, −4) in Quadrant IV. | the plotter's existing swapped-coordinate, mirrored-sign and missing-or-extra-point feedback |
| `kc-pl-2` | intermediate | plot (profile grid: 0–300 m by 100 m across, 794–824 m by 6 m up) | Graph this fictional climb's table: (0, 800), (100, 806), (200, 812), (300, 818). | the four points, connected | snapped, or typed | Each row is (distance, elevation). · Across: 100 m per step. Up: 6 m per step. · Start at (0, 800), one step up from the bottom. | The four points climb in a straight line: up 6 m for every 100 m. | the plotter's existing feedback, including "right distance, wrong elevation: read the vertical axis's own scale" (`scale-count`) |
| `kc-pl-3` | intermediate | choice, with the table | A fictional descent: (0, 1500), (100, 1492), (200, 1484), (300, 1476). Describe the pattern. | It falls 8 m every 100 m | n/a | Subtract each elevation from the next. · 1492 − 1500 = −8. · Is it the same every time? | −8, −8, −8: it falls 8 m for every 100 m across. | "It rises 8 m every 100 m" → `slope-sign` → "The elevations get smaller." · "It falls by a different amount each time" → `constant-rate` → "Every change is −8." · "It falls 100 m every 8 m" → `swap-xy` → "100 m is the change in distance; the elevation changes by 8." |
| `kc-gr-1` | beginner | choice | A fictional climb has a slope of 0.08. What does that mean? | For every 1 m across, it climbs 0.08 m | n/a | Slope = rise ÷ run. · 0.08 = 0.08 ÷ 1. · Per meter across. | Slope is a rate: 0.08 m of climb for each meter of horizontal distance (8 m per 100 m, an 8% grade). | "It climbs 0.08 m in total" → `constant-rate` → "Slope is a rate: per meter across, all the way." · "For every 0.08 m across, it climbs 1 m" → `run-over-rise` → "That's upside down." · "It climbs 8 m for every 1 m across" → `grade-for-slope` → "8 is the grade: 8 m per 100 m." |
| `kc-gr-2` | intermediate | number (m) | Find the slope of the line through (−2, 7) and (4, −2). | −1.5 | −1.5, −3/2, −9/6 | Slope describes how much y changes for every unit of change in x. · Rise: −2 − 7. · Run: 4 − (−2). | m = (−2 − 7) ÷ (4 − (−2)) = −9 ÷ 6 = −1.5. | −0.67 (= 6 ÷ −9) → `run-over-rise` · 1.5 → `reversed-numerator` · −150 → `grade-for-slope` (the lab's standard slope traps) |
| `kc-gr-3` | intermediate | choice | Section A has a slope of −0.06; section B has a slope of +0.04. Which statement is right? | A descends and is steeper; B climbs | n/a | The sign gives the direction. · The size gives the steepness. · Compare 0.06 with 0.04. | A falls (negative) and is steeper (0.06 > 0.04). B rises. | "A is gentler, because −0.06 is less than 0.04" → `slope-sign` → "Steepness is the size: 0.06 is more than 0.04." · "Both climb" → `slope-sign` → "A negative slope falls." · "A is below sea level" → `negative-elevation` → "A negative slope says nothing about the elevation itself." |
| `kc-gr-4` | advanced | number (%) | A fictional fire road climbs 36 m over 450 m of horizontal run. What is its grade? | 8 | 8, 8%, 8.0 | Grade = slope × 100. · Slope = 36 ÷ 450. · = 0.08. | 36 ÷ 450 = 0.08, so the grade is 8%. | 0.08 → `grade-for-slope` → "That's the slope: × 100 for the grade." · 12.5 → `run-over-rise` → "Rise over run: 36 ÷ 450." · 1250 → `run-over-rise` → "Rise over run: 36 ÷ 450." |
| `kc-tr-1` | beginner | choice (positive / negative / zero / undefined), with the line | What kind of slope does the line from (150, 640) to (350, 640) have? | Zero | n/a | Read it from left to right. · The elevation stays at 640. · Rise 0, run 200. | Zero: m = 0 ÷ 200 = 0. A flat, horizontal line. | the lab's existing classify options (`slope-sign`, `divide-zero`) |
| `kc-tr-2` | intermediate | choice | A line has a slope of −2.5. Reading from left to right, what does it do? | It falls 2.5 units for every 1 unit to the right | n/a | Negative: which way? · Falls from left to right. · 2.5 = 2.5 ÷ 1. | A slope of −2.5 falls 2.5 units for every unit to the right. | "Rises 2.5 for every 1 right" → `slope-sign` → "A negative slope falls from left to right." · "Falls 1 unit for every 2.5 right" → `run-over-rise` → "That's upside down: 2.5 down per 1 across." · "Goes straight down" → `divide-zero` → "Straight down is a vertical line: undefined, not −2.5." |
| `kc-tr-3` | advanced | choice | Why is the slope of the line through (3, 1) and (3, 6) undefined? | Its run is 3 − 3 = 0, and you can't divide by 0 | n/a | Find the run. · 3 − 3. · What is 5 ÷ 0? | The run is 0, so rise ÷ run = 5 ÷ 0, which can't be calculated. The line is vertical. | "Its rise is 0" → `slope-sign` → "The rise is 6 − 1 = 5; it's the run that's 0." · "It's so steep the slope is infinitely large" → `divide-zero` → "Undefined means the division can't be done, not 'very big'." · "Its slope is 0 because x doesn't change" → `divide-zero` → "Zero slope is horizontal. Here x stays the same, so the line is vertical." |
| `kc-ld-1` | beginner | number (m per min), with the table | A fictional rider's distance: (0, 30), (2, 150), (4, 270), (6, 390), time in minutes and distance in meters. What is the constant rate of change? | 60 | 60 | Change in distance ÷ change in time. · 150 − 30 = 120 over 2 minutes. · Divide. | 120 ÷ 2 = 60 m per minute, and every pair of rows gives 60. | 120 → `constant-rate` → "120 m is over 2 minutes: ÷ 2." · 0.0167 (= 1 ÷ 60) → `run-over-rise` → "Change in y on top." · 30 → `read-graph` → "30 m is where the rider starts." |
| `kc-ld-2` | intermediate | choice, with the table | x: 0, 2, 3, 6; y: 10, 16, 19, 28. Linear or not? | Linear: the rate between every pair of points is 3 | n/a | The x-steps are 2, 1 and 3. · Compare Δy ÷ Δx. · 6 ÷ 2, 3 ÷ 1, 9 ÷ 3. | Rates 3, 3 and 3: linear. Only compare first differences when the x-values are equally spaced. | "Not linear: the changes in y are +6, +3, +9" → `uneven-spacing` → "The x-steps differ, so compare Δy ÷ Δx." |
| `kc-ld-3` | advanced | choice | A fictional rider starts 400 m from the trailhead and rides away at a steady 150 m per minute. Which equation gives the distance d after t minutes? | d = 400 + 150t | n/a | Where does the rider start? · How much does d grow each minute? · Start + rate × t. | d = 400 + 150t: start at 400 m, add 150 m every minute. | d = 150t → `linear-proportional` → "That starts at 0, but the rider starts at 400 m." · d = 400t + 150 → `representations` → "The rate, 150, multiplies t." · d = 400 − 150t → `slope-sign` → "Riding away, the distance grows." |
| `kc-pf-1` | beginner | number (m per min), with the table | A fictional rider at a constant pace: (2, 330), (5, 825), (8, 1320), time in minutes and distance in meters. Find k. | 165 | 165 | k = y ÷ x. · 330 ÷ 2. · Check another row. | 330/2 = 825/5 = 1320/8 = 165: k = 165 m per minute. | 0.006 (= 2 ÷ 330) → `run-over-rise` → "k = y ÷ x: distance ÷ time." · 330 → `k-value` → "That's a distance: divide by its time." |
| `kc-pf-2` | intermediate | choice, with the table | Time (min) and distance (m): (0, 0), (1, 90), (2, 190), (3, 270). Is distance proportional to time? | No: the ratios aren't all equal | n/a | Work out distance ÷ time for each nonzero row. · 90, 95, 90. · Are they all the same? | 90/1 = 90, 190/2 = 95, 270/3 = 90: not constant, so not proportional, even though it starts at (0, 0). | "Yes: it passes through (0, 0)" → `origin` → "Through (0, 0) isn't enough: every ratio must match too." · "Yes: the distance always increases" → `k-value` → "Increasing isn't enough: y ÷ x must stay the same." · "Can't tell without a graph" → `k-value` → "The ratios in the table decide it." |
| `kc-pf-3` | advanced | expression (d = …) | A fictional rider covers 1,150 m in 5 minutes at a constant pace, starting from 0. Write d in terms of t. | 230t | 230t, 230·t | Find k first: distance ÷ time. · 1150 ÷ 5. · d = kt. | k = 1150 ÷ 5 = 230, so d = 230t. | 1150t → `k-value` → "1,150 m is the distance after 5 minutes: divide by 5." · t + 230 → `representations` → "Distance is k times t: multiply." · t/230 → `run-over-rise` → "d = 230t: distance = pace × time." |

### New practice (generated, six sheets each, "New …" button as in the other stages)

**Stage 2, "More tables":** each sheet is one of these fictional tables on the map grid:
1. (−4, −3), (−2, −1), (0, 1), (2, 3)
2. (−3, 5), (−1, 4), (1, 3), (3, 2)
3. (0, −5), (1, −2), (2, 0), (3, 1)
4. (−5, 2), (−2, 2), (1, 2), (4, 2)
5. (−6, −6), (−3, −4), (0, −2), (3, 0)
6. (1, 6), (2, 3), (3, 1), (4, 0)

| ID | Level | Type | Prompt | Answer | Traps |
|---|---|---|---|---|---|
| `ox-plot` | intermediate | plot (map grid) | Plot the four points in the table. | the four points | the plotter's existing feedback |
| `ox-pat` | intermediate | choice | As x increases, what does y do? | computed per sheet: goes up by the same amount each step (sheets 1, 5) · goes down by the same amount each step (2) · stays the same (4) · changes by different amounts each step (3, 6) | each wrong option names the actual changes (`constant-rate` or `slope-sign`) |

Hints: "Plot the points first.", "Find the change in y from each point to the next.", then the changes themselves. Solution: the changes and the pattern.

**Stage 4, "More lines":** each sheet is one of these pairs of points:
1. (−3, 2) to (4, 2): zero
2. (1, −4) to (1, 3): undefined
3. (−2, −5) to (3, 5): positive, 2
4. (0, 4) to (6, 1): negative, −0.5
5. (−5, 1) to (−5, −4): undefined
6. (2, −1) to (5, 8): positive, 3

| ID | Level | Type | Prompt | Answer | Traps |
|---|---|---|---|---|---|
| `tx-kind` | intermediate | choice (positive / negative / zero / undefined), with the line | What kind of slope does this line have? | computed | the lab's existing classify options |
| `tx-dir` | intermediate | choice | Reading from left to right, what does the line do? | rises · falls · stays level · has no left-to-right direction (it's vertical) | each wrong option names the rise and run (`slope-sign` or `divide-zero`) |

### Final, Task 4: two new questions (M10)

Both use the round's climb table (`fd-rate` and `fd-eq` already do). Options rotate by round, as for the review's M2 fix.

| ID | Level | Type | Prompt | Answer | Distractors (→ code → feedback) |
|---|---|---|---|---|---|
| `fd-graph` | intermediate | choice of four small graphs (A–D), each over the table's distances | Which graph shows the climb's table? | the line y = b + mx through every table point (round 1: y = 900 + 0.05x) | y = mx through (0, 0) → `linear-proportional` → "That line starts at 0, but the climb starts at b m." · y = b + 10m·x → `constant-rate` → "That line climbs ten times too fast: check the change per 100 m." · y = b − mx → `slope-sign` → "That line falls; the climb's elevations rise." |
| `fd-mean` | advanced | choice | In the climb's equation y = b + mx (round 1: y = 900 + 0.05x), what do the two numbers mean? | The climb starts at b m, and the elevation rises m m for every meter across | "It climbs b m in total, at an m% grade" → `representations` · "It starts at m m and rises b m per meter" → `representations` · "It starts at b m and rises m m every minute" → `representations` ("x is horizontal distance, not time.") |

Hints for `fd-graph`: "Where does each line start (x = 0)?", "Does it rise or fall, and by how much per 100 m?", then the table's first and last points. For `fd-mean`: "What is y when x = 0?", "How much does y change when x goes up by 1?", then b and m for the round.

Round values (computed): r1 y = 900 + 0.05x over 0–400 m · r2 y = 1500 + 0.06x over 0–200 m · r3 y = 600 + 0.06x over 0–500 m · r4 y = 2000 + 0.08x over 0–200 m.

## A9. Assessment and mastery

- **The final:** 16 questions across the same five tasks. Task 4 now has `fd-lin`, `fd-rate`, `fd-eq`, `fd-graph` and `fd-mean`. **The pass mark is 13 of 16 (81%) right on the first attempt** (hints are fine), keeping the review's M1 rule and the ~80% level.
- **The Ride Data Report:** unchanged. It still states the climb's start and rate, now matching what the student explained in `fd-mean`.
- **Mastery:** a stage counts as complete when every question in it is answered, including the knowledge check and the current practice sheet. The report adds nothing new; the new ids feed its accuracy-by-topic table through their ideas.

## A10. Answer keys (verified)

Every value in this addendum was computed by a Node script, `addendum-keys.mjs`. It's kept in the session scratchpad and will be folded into `scripts/test-map-the-line.mjs` at build time. It uses:
- the lab's `logic/linear.js`: `slope`, `grade`, `scaled`, `quadrant`, `firstDifferences`, `rates`, `ratios`, `isLinear`, `classify`
- `lesson-kit/validate.js`: `checkNumber`, `checkFields`
- `lesson-kit/expr.js`: `checkExpression`
- the lab's `MISCONCEPTIONS`, and `finalSet` for each round

**Result:** `84 passed, 0 failed`.

**What the script checks:**
- every answer is accepted in each of its listed forms
- every trap differs from its answer, is rejected, and returns its own code
- every code exists in the lab
- **`kc-sc-1`:** (0, 4) is on the y-axis
- **`kc-sc-3`:** 4 × 50 = 200, −3 × 10 = −30
- **`kc-pl-2`:** every point sits on a grid crossing (100 m across, 6 m up, from 794 m)
- **`kc-pl-3`:** every change is −8
- **`kc-gr-2`:** rise −9, run 6, slope −1.5
- **`kc-gr-4`:** 36 ÷ 450 × 100 = 8%
- **`kc-tr-1`:** zero slope
- **`kc-tr-3`:** run 0 and rise 5, so the slope is undefined
- **`kc-ld-1`:** rate 60, constant
- **`kc-ld-2`:** rates 3, 3, 3, although the first differences are 6, 3, 9
- **`kc-ld-3`:** d = 400 + 150t is linear, not proportional
- **`kc-pf-1`:** every ratio is 165
- **`kc-pf-2`:** ratios 90, 95, 90 (not proportional)
- **`kc-pf-3`:** 1150 ÷ 5 = 230
- **Stage 2 practice:** the patterns are up, down, varies, same, up, varies, and every table has equal x-steps
- **Stage 4 practice:** zero, undefined, positive (2), negative (−0.5), undefined, positive (3)
- **`fd-graph`, every round:** the right line passes through every table point, and each distractor misses at least one
- **`fd-mean`:** b is the first elevation and m = Δy ÷ Δx
- **the pass mark:** 13 ÷ 16 = 81%
- **no repeats:** none of the new points or k values is used anywhere else in the lab

**Corrections:** none to the approved spec's numbers.

---

# PART B: IMPLEMENTATION REQUIREMENTS

## B1. Placement

Routes are unchanged (`#scout`, `#plot`, `#grade`, `#terrain`, `#data`, `#flow`). The topic pages already open these stages.

## B2. Reuse

- **Objectives:** the block both Dream Line labs use: an `aside.ls-note.ls-note--key` labelled "Learning objectives", with "In this stage you will:" and a list. Use a `STAGE_OBJECTIVES` table in `questions.js`.
- **Predictions:** the shared `predict()` from `dream-line-project/components/labs.js`, as Stage 3 already does.
- **Knowledge-check card:** `act(ctx, 'mt-<stage>-kc', 'Knowledge check', 'Check your understanding', …)`, placed after the last activity and before the practice card (Stage 3: before "More sections"; Stage 5: before "More ride data").
- **Question types:**
  - The plot questions (`kc-pl-1`, `kc-pl-2`, `ox-plot`) use the lab's `plotPoints`, including its review M4 focus fix. `kc-pl-2` sets `grid.noLabels` (review M7). If the kit's practice box can't render a lab type, `ox-plot` may use the kit's `points` type instead, as long as it gives the same feedback.
  - `fd-graph` draws its four candidate lines with the lab's existing figure helpers (as `pf-origin`'s "four" figure does), sized to the table's range.
  - All other new questions use the kit's `ask()` types (choice, number, fields, expression).
- **The tutor's jump links:** each stage's `SECTIONS` gains "Knowledge check". Stages 2 and 4 also gain their practice.
- **Kit:** no kit changes.

## B4. Progress, XP and reporting

**Question kinds:** 25 new kinds, taking the total from 135 to 160:
- 19 knowledge-check kinds: `kc-sc-1` to `-3`, `kc-pl-1` to `-3`, `kc-gr-1` to `-4`, `kc-tr-1` to `-3`, `kc-ld-1` to `-3`, `kc-pf-1` to `-3`
- 4 practice kinds: `ox-plot`, `ox-pat`, `tx-kind`, `tx-dir`
- 2 final kinds: `fd-graph`, `fd-mean`

The knowledge-check kinds join their stages' `graded` lists; the practice kinds become Stages 2 and 4's `practice`.

**Ideas** map through the existing `MAP_IDEAS` in `activities.mjs`, so no new mapping code is needed:

| Kinds | Ideas |
|---|---|
| `kc-sc-1` | axes, quadrants |
| `kc-sc-2` | read-points |
| `kc-sc-3` | scales |
| `kc-pl-1`, `ox-plot` | plot |
| `kc-pl-2` | plot, scales |
| `kc-pl-3`, `ox-pat` | patterns |
| `kc-gr-1` | slope |
| `kc-gr-2` | slope |
| `kc-gr-3` | slope-sign, slope |
| `kc-gr-4` | grade |
| `kc-tr-1`, `kc-tr-2`, `tx-kind`, `tx-dir` | slope-sign |
| `kc-tr-3` | slope-sign. Add `kc-tr-3` and `tx-kind` to the regex in `activities.mjs` that also maps `tr-und` and `fc-und` to `undefined-slope` |
| `kc-ld-1` | constant-rate |
| `kc-ld-2` | linear |
| `kc-ld-3`, `fd-graph`, `fd-mean` | representations |
| `kc-pf-1` | k-value |
| `kc-pf-2` | proportional |
| `kc-pf-3` | proportional, k-value |

**The final:** `FINAL_IDS` gains `fd-graph` and `fd-mean` after `fd-eq`, and `PASS_MARK` becomes 13. Certification already earned is kept, because it's stored separately. A student partway through a round when this goes live sees two new unanswered questions in Task 4.

**After building:**
- Rebuild with `build-classes.mjs` and `build-catalog.mjs`.
- **`supabase/rewards.sql`:** add `slope-lab:fd-graph` and `slope-lab:fd-mean` to the `slope-lab.final` row's question list. That insert uses `on conflict (id) do nothing`, so also add an `update` for databases that already have the row; otherwise a re-run won't change it.
- **A quirk to fix at the same time:** a later statement in `rewards.sql` fills blank difficulties for `slope-lab` with `'^slope-lab:f'` → beginner. It was meant for the original bank's F1–F8, but it also catches every final id (`fa-…` to `fe-…`), and would catch `fd-graph` and `fd-mean`. Narrow it to `'^slope-lab:f[0-9]+$'`.
- The owner re-runs `supabase/curriculum.sql` and `supabase/rewards.sql`.

## B5. Visual and accessibility

- No new art.
- Keyboard: the new questions use `ask()` and `plotPoints`, both of which keep focus (review M4). Each prediction is answered by radio buttons and a button, as in Stage 3.
- At 390 px: no sideways scroll, and targets are at least 44 px (review M5 and M6).
- `fd-graph`'s four graphs each have a text description, like `pf-origin`'s.

## B6. Disclaimers

Unchanged. The board's fictional-data and classroom-grade notes cover the new questions. Every new table is labelled "fictional", and `kc-pl-2` sits under Stage 2's existing "fictional educational trail profile" note.

## B7. Acceptance criteria

1. Each stage shows "In this stage you will:" with its A2 objectives, before Activity 1.
2. Stages 1, 2, 4, 5 and 6 each have the A6 prediction in the stated place, with its reveal. Predictions aren't recorded as answers.
3. Each stage has a knowledge-check card with its A7 questions, after the activities and before the practice. Every answer, accepted form, trap and code is as in A7.
4. Stages 2 and 4 have a practice card with six sheets each, as in A7, and a "New …" button.
5. The final has 16 questions, with `fd-graph` and `fd-mean` in Task 4. It passes at 13 right on the first attempt, and the options rotate by round.
6. `scripts/test-map-the-line.mjs`:
   - recomputes every A10 value independently
   - checks every new question is well formed, accepts its answer, has no trap equal to its answer, and names only known codes
   - still passes all existing tests
7. Option (a): a student who completed a stage before this change keeps its badge (and the final stays unlocked) without answering the new questions. The tests cover both a new student (the badge needs the knowledge check and, in Stages 2 and 4, the practice) and a returning one. The existing upper-case answer migration still runs.
8. `check-site.mjs` gains a structure check on all six stages: objectives first, then the knowledge check before the practice. It and every offline suite pass.
9. The browser run-through covers each stage's prediction, knowledge check, the new practice, the badge, the 16-question final at its pass mark, keyboard use and 390 px.

## B8. Non-goals

- No changes to the existing activities, the original Slope Lab bank, the transfer challenge or the Ride Data Report's layout.
- No new real-world claims and no new photos.

## Owner decisions (2026-12-05)

**Decided in advance: (a) keep them.** The owner chose this with the request to write this addendum ("write the M3 addendum with option (a)"). The lab records the stages already complete under the old question lists (`LAB.migrate`, with a `LEGACY_STAGES` table) and counts them as complete (`mission.kept`), using the kit options signed off on 2026-12-04, as both Dream Line labs do.

**Badges already earned: the options as they stand.** Adding graded questions to a stage, and practice to Stages 2 and 4, makes a stage that's already complete look incomplete again. It would also re-lock the final for anyone who finished all six stages but hasn't certified. Certification itself is kept either way, because it's stored separately.
- **(a) Keep them (chosen).** When the updated lab first loads, it records which stages were already complete under the old question lists. Those stages keep their badges, and the final stays unlocked. The new questions show as unanswered but not required. The rule works per device, as in both Dream Line labs.
- **(b) Reopen them.** Returning students answer the new questions to earn the badge back.

**Still needed: approval of this addendum (Gate B).** On approval it moves to `lesson-specifications/approved/algebra-1/map-the-line-addendum-1.md`, and the build is started with `/implement-mathlete-lesson map-the-line-addendum-1`.
