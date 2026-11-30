---
slug: ski-algebra-1-u3-linear-relationships
sport: ski
stage: spec
status: approved
approved_by: owner
approved_on: 2026-11-29
approval_note: "Approved in chat: “Spec approved: ski-algebra-1-u3-linear-relationships, use neutral difficulty labels.” Labels changed to Beginner, Intermediate and Advanced before approval."
previous: curriculum/ski-research/ski-algebra-1-u3-linear-relationships.md
---

# Lesson specification: Lift Line: Plan the Summit Express

**Mathlete Ski · Algebra 1 · Unit 3: Linear Relationships**

> Built from the approved research brief (`previous` above; Gate A: "Approved: lift line", 2026-11-29). Follow `curriculum/mathlete-philosophy.md` and `curriculum/teaching-framework.md`. Every number is computed and checked (§A10). Real-world claims come only from the brief's verified facts, cited by ID (F1, F2…).
>
> **Part A is the educational content and Part B is the software requirements.** Educators review Part A; the implementer builds both.
>
> **Owner decisions (2026-11-29):** the lift rises 250 m over 600 m horizontally (brief §11 Q2), and real lifts may be named as labelled comparisons (brief §11 Q3).

---

# PART A: EDUCATIONAL CONTENT

## A1. Metadata

| Field | Value |
|---|---|
| Sport | Mathlete Ski (`ski`) |
| Course | Algebra 1 (`alg1`) |
| Unit | 3: Linear Relationships |
| Lessons | 1. Coordinate Plane (`alg1.coordinate-plane`) · 2. Graphing Ordered Pairs (`alg1.graphing-ordered-pairs`) · 3. Slope and Rate of Change (`alg1.slope-and-rate-of-change`) · 4. Positive and Negative Slope (`alg1.positive-and-negative-slope`) · 5. Linear Relationships (`alg1.linear-relationships`) · 6. Proportional Relationships (`alg1.proportional-relationships`) |
| Module name | **Lift Line** (unique: no lab or lesson in `curriculum/lesson-library/index.md` uses it; MTB's *Uplift* is a different unit, systems of equations, set in bike-park shuttles) |
| Student role | Junior lift planner at Ptarmigan Ridge, a fictional ski resort, presenting a new detachable quad chairlift, the **Summit Express**, to the mountain operations team |
| Estimated time | 25–30 minutes per lesson (6 lessons), 20 minutes for the final, 10 for the proposal sheet: about 3½ hours |
| Levels | Beginner · Intermediate · Advanced (neutral labels, by the owner's choice at Gate B, so question difficulty is never confused with a trail rating) |

## A2. Standards and learning objectives

Standards confirmed on the official Common Core site (thecorestandards.org) on 2026-11-29. Where no standard names a skill exactly, the nearest is marked "related".

| Lesson | Skill id | Objective (student-facing) | Standard |
|---|---|---|---|
| 1 | `alg1.coordinate-plane.read-axes` | I can name the axes, the origin and the four quadrants of the mountain map. | [6.NS.C.6b](https://www.thecorestandards.org/Math/Content/6/NS/) |
| 1 | `alg1.coordinate-plane.name-points` | I can read the coordinates of any point on the map, including negative ones. | [6.NS.C.6c](https://www.thecorestandards.org/Math/Content/6/NS/) |
| 1 | `alg1.coordinate-plane.scales` | I can read a lift profile whose two axes use different scales, and say how that changes what the line looks like. | Related: [6.NS.C.8](https://www.thecorestandards.org/Math/Content/6/NS/) (no standard names unequal scales) |
| 2 | `alg1.graphing-ordered-pairs.plot-points` | I can plot ordered pairs on the profile. | [6.NS.C.8](https://www.thecorestandards.org/Math/Content/6/NS/) |
| 2 | `alg1.graphing-ordered-pairs.table-to-graph` | I can graph a survey table of tower positions. | [8.F.B.4](https://www.thecorestandards.org/Math/Content/8/F/) (reading values from a table or a graph) |
| 2 | `alg1.graphing-ordered-pairs.describe-patterns` | I can describe the pattern in plotted points and use it to predict the next one. | [8.F.A.3](https://www.thecorestandards.org/Math/Content/8/F/) |
| 3 | `alg1.slope-and-rate-of-change.slope-as-rate` | I can explain slope as a rate: metres up for each metre across, or metres up each second. | [8.EE.B.5](https://www.thecorestandards.org/Math/Content/8/EE/) |
| 3 | `alg1.slope-and-rate-of-change.calculate-two-points` | I can calculate slope from any two points, and see it's the same between any two points on the line. | [8.EE.B.6](https://www.thecorestandards.org/Math/Content/8/EE/), [HSF-IF.B.6](https://www.thecorestandards.org/Math/Content/HSF/IF/) |
| 3 | `alg1.slope-and-rate-of-change.interpret-sign` | I can say what a positive slope means for the lift. | [8.F.B.4](https://www.thecorestandards.org/Math/Content/8/F/) |
| 3 | `alg1.slope-and-rate-of-change.real-world-slope` | I can turn a slope into a percent grade and compare real lifts' climbs. | [8.EE.B.5](https://www.thecorestandards.org/Math/Content/8/EE/), [HSF-IF.B.6](https://www.thecorestandards.org/Math/Content/HSF/IF/) |
| 4 | `alg1.positive-and-negative-slope.classify-slope` | I can classify a segment's slope as positive, negative, zero or undefined. | Related: [8.EE.B.6](https://www.thecorestandards.org/Math/Content/8/EE/) |
| 4 | `alg1.positive-and-negative-slope.direction` | I can connect the sign of a slope to whether the line goes up or down from left to right. | [8.F.B.4](https://www.thecorestandards.org/Math/Content/8/F/) (interpret the rate of change in terms of its graph) |
| 4 | `alg1.positive-and-negative-slope.undefined-slope` | I can explain why a lift tower, a vertical line, has no slope. | Related: [8.EE.B.6](https://www.thecorestandards.org/Math/Content/8/EE/) (slope is defined for non-vertical lines) |
| 5 | `alg1.linear-relationships.constant-rate` | I can recognize the constant rate of a chair moving at a steady speed. | [HSF-LE.A.1b](https://www.thecorestandards.org/Math/Content/HSF/LE/) |
| 5 | `alg1.linear-relationships.linear-from-table` | I can decide whether a table is linear by checking for equal differences. | [HSF-LE.A.1a](https://www.thecorestandards.org/Math/Content/HSF/LE/), [8.F.A.3](https://www.thecorestandards.org/Math/Content/8/F/) |
| 5 | `alg1.linear-relationships.compare-representations` | I can connect a table, a graph, an equation and words for the same ride. | [8.F.B.4](https://www.thecorestandards.org/Math/Content/8/F/) |
| 6 | `alg1.proportional-relationships.constant-of-proportionality` | I can find the constant of proportionality (the unit rate) from capacity, a table or a graph. | [7.RP.A.2b](https://www.thecorestandards.org/Math/Content/7/RP/) |
| 6 | `alg1.proportional-relationships.proportional-or-not` | I can decide whether a relationship is proportional, and explain why a straight line isn't always proportional. | [7.RP.A.2a](https://www.thecorestandards.org/Math/Content/7/RP/), [7.RP.A.2d](https://www.thecorestandards.org/Math/Content/7/RP/) |
| 6 | `alg1.proportional-relationships.write-y-equals-kx` | I can write and use y = kx for riders, distance and climb. | [7.RP.A.2c](https://www.thecorestandards.org/Math/Content/7/RP/), [8.EE.B.6](https://www.thecorestandards.org/Math/Content/8/EE/) (y = mx) |

All 19 skills of the unit appear.

## A3. Prerequisite knowledge

| Needed | Taught in | How Lift Line helps a student who lacks it |
|---|---|---|
| Signed numbers, subtracting a negative | Unit 1: Evaluating Expressions (`alg1.evaluating-expressions`, skill `evaluate-with-negatives`) | Lesson 1's map distance worked example spells out 2 − (−4) = 6 with a number line; the Math Workbench has a "subtracting a negative" card. |
| Dividing and simplifying fractions | Unit 1: Properties of Real Numbers (`alg1.properties-of-real-numbers`) | Slopes are shown both as a fraction and as a decimal; the hint ladder for every slope question ends with the simplified fraction. |
| Order of operations | Unit 1: Order of Operations (`alg1.order-of-operations`) | Equations such as E = 2400 + 2t are evaluated step by step in the worked examples. |
| Solving a one-step equation | Unit 2: One-Step Equations (`alg1.one-step-equations`) | Only one question needs it (`tow-top`, 2400 + (5/12)x = 2650); its hints walk through it, and it's Advanced. |
| Percent as "per hundred" | Earlier grades | Lesson 3's Workbench card "percent grade = slope × 100" shows 0.25 → 25%. |

## A4. Real-world sport context

**The scenario.** Ptarmigan Ridge, a fictional resort, wants a new chairlift from its base area to the summit ridge. The student is the junior lift planner. They read the mountain map, survey the tower line, measure how steep it is, check every part of the trip, model the ride at a constant speed and work out how many skiers it moves. They finish with a one-page **Summit Express proposal** for the operations team.

**What's real (from the brief):**
- Real detachable chairlifts are published with an inclined length, a vertical rise, a cable speed and a capacity in persons per hour. Examples: Jordan 8 at Sunday River (1,450 m, 404 m, 6.0 m/s, 3,600 PPH, F1); Big Red Express at Whistler Blackcomb (F2); Colter at Grand Targhee (F3); Disciples 8 at Boyne Mountain (F4); Whiteway Quad at Windham and Burns Express at Deer Valley (F5).
- Across 34 detachable chairlifts in one manufacturer's yearbook, speeds run from 3.0 to 6.0 m/s (most at 5.0) and capacities from 1,420 to 4,000 PPH (F6).
- Sunday River says Jordan 8's ride takes "just 4.5 minutes" (F7). At full speed the cable would cover its length in about 4.0 minutes, so the real ride isn't a perfectly constant speed (A3).
- Public ski-area planning documents record each lift's slope length and vertical rise, and each trail's plan length, slope length and percent grade (F8). So "rise", "run" and "percent grade" are the planners' own words.
- Careers: ski lift operator (O*NET 39-3091.00, F9) and lift technician (a real job listing, F10).

**Modeling assumptions (from the brief, as finalized here):**
- **A1.** The lift line is a straight segment from the bottom terminal to the top terminal, with the tower tops on it. Real haul ropes sag between towers.
- **A2.** The lesson gives both the horizontal length (600 m) and the inclined length (650 m), so students find slope as rise ÷ run without the Pythagorean theorem. The lesson says real data sheets list the inclined length.
- **A3.** The chair moves at a constant 5.2 m/s for the whole ride. Real detachable chairs slow down in the terminals, so a real ride takes longer than length ÷ speed (F1, F7).
- **A4.** Capacity is a steady flow: riders = (hourly capacity ÷ 60) × minutes.
- **A5.** Chair spacing assumes every seat is full: 2,400 riders per hour ÷ 4 seats = 600 chairs per hour, one every 6 s.

**Fictional elements.** Ptarmigan Ridge, the Summit Express, its towers, tower heights, the mountain map and its landmarks (base lodge, patrol hut, snowmaking pump house), the Ptarmigan Bowl run, the operations team and all the final-round lifts (Cirque Quad, Ridge Six, Bowl Express, Summit Spur). Real lifts (F1–F5) are named only as real installations, with their source, and never as part of the fictional resort.

**Disclaimers (word for word):**
1. "Ptarmigan Ridge, the Summit Express and every number about them are fictional, modeled on published specifications of real lifts. Real lifts named here are cited as examples, and Mathlete has no affiliation with any resort or manufacturer."
2. "This is a simplified model. A real lift's cable sags between towers, chairs slow down in the terminals and loading isn't perfectly steady, so real ride times and capacities differ."
3. "Lifts are designed, built, inspected and run by trained professionals to safety standards. Nothing in this lesson is a lift design, an operating rule or a judgment about whether a lift, slope or condition is safe."
4. "A run's steepness here is a math example, not a trail rating or a guide to what you should ski."

## A5. The central model

**The Summit Express** (fictional; real proportions):

| Quantity | Value | Where it comes from |
|---|---|---|
| Bottom terminal elevation | 2,400 m | fictional |
| Vertical rise | 250 m (top terminal at 2,650 m) | owner's choice (brief §11 Q2) |
| Horizontal length (run) | 600 m | owner's choice |
| Inclined length (along the cable) | 650 m | 250, 600, 650 is a 5–12–13 triangle, so the given numbers agree (A2) |
| Cable speed | 5.2 m/s | within the real 3.0–6.0 m/s (F6); chosen so the climb rate is a whole number (see A10, correction 1) |
| Capacity | 2,400 riders per hour, four seats per chair | the real four-seat lifts in F5 |

**Profile (x = horizontal distance from the bottom terminal in metres, E = elevation in metres):**
- Cable line: **E = 2400 + (5/12)x**, for 0 ≤ x ≤ 600.
- Slope **5/12 ≈ 0.417**: 5 m up for every 12 m across. Percent grade **125/3 % ≈ 41.7%**.
- Climb per metre of cable: 250 ÷ 650 = **5/13 ≈ 0.385**. Real lifts in F1–F5 range from 0.160 (Disciples 8) to 0.381 (Colter), and the yearbook's steepest is 0.412 (F3 scope note). The Summit Express is steep but realistic.
- Towers T1–T9 every 60 m across, each 25 m higher than the last: T1 (60, 2425) … T9 (540, 2625).
- The ground under the towers is *not* a line: towers have different heights (12–18 m, fictional), so the ground points are T1 2413, T2 2436, T3 2465, T4 2487, T5 2510, T6 2532, T7 2564, T8 2584, T9 2613.

**The ride (t = seconds after leaving the bottom terminal, 0 ≤ t ≤ 125, constant speed by A3):**
- Ride time 650 ÷ 5.2 = **125 s** (2 min 5 s).
- Distance along the cable **d = 5.2t** (proportional, k = 5.2).
- Metres climbed **h = 2t** (proportional, k = 2).
- Elevation **E = 2400 + 2t** (linear, not proportional: it starts at 2,400).
- Horizontal distance x = 4.8t.

**Capacity (m = minutes):** riders **R = 40m** (proportional, k = 40 riders per minute). Chairs: 600 per hour, one every **6 s** if every seat is full (A5).

**The mountain map** (plan view; 1 unit = 100 m; origin = base lodge): bottom terminal B(−4, −1) in Quadrant III, top terminal T(2, −1) in Quadrant IV, patrol hut (3, 4) in Quadrant I, snowmaking pump house (−2, 3) in Quadrant II. On the map, the lift line runs straight across at y = −1 (600 m). On the map it looks flat; on the profile it climbs. That contrast is the hook for Lesson 4.

**Contrast segments (Lesson 4):** the ride up (0, 2400) → (600, 2650), positive; the Ptarmigan Bowl run (0, 2650) → (750, 2400), slope −1/3 (on its own profile, measured from the top); the unload ramp (600, 2650) → (620, 2650), zero; tower T5 from the ground (300, 2510) to its top (300, 2525), undefined; a snowcat road (200, 2500) → (400, 2450), negative.

**What's physically meaningful:** x from 0 to 600 and t from 0 to 125 only. Elevation never goes below 2,400 on the lift. Riders are whole numbers, so R = 40m is read at whole minutes.

## A6. Lessons: progressive teaching sequence

### Lesson 1: Read the Mountain Map (`alg1.coordinate-plane`)

1. **Hook:** "The operations team hands you the mountain map. Where exactly are the two terminals, and how far apart are they?"
2. **Objectives:** `read-axes`, `name-points`, `scales`.
3. **Concepts and explanations:**
   - *Axes, origin and quadrants.* Simple: the x-axis runs east–west, the y-axis north–south, they cross at the origin (the base lodge), and the four quadrants are numbered I–IV counter-clockwise from the top right. Advanced: the signs of (x, y) decide the quadrant: (+, +) I, (−, +) II, (−, −) III, (+, −) IV. A point with a 0 coordinate lies on an axis, in no quadrant. Common error: calling (0, −1) "Quadrant IV".
   - *Reading coordinates.* Simple: across first, then up or down. Advanced: (x, y) is an ordered pair, and (3, 4) and (4, 3) are different places. Common error: swapping x and y.
   - *Scales.* Simple: on the map, one grid square is 100 m each way. On the profile, one square across is 100 m but one square up is 50 m. Advanced: when the vertical scale is stretched (50 m per square instead of 100), a line looks twice as steep as it would at equal scales. The numbers don't change; the picture does. Common error: counting squares without reading the scale.
4. **Predict first:** "On the map, the lift line from B to T is drawn straight across. Will the lift look flat in the side view too?" (Yes / No / Can't tell.) Revealed in Lesson 4.
5. **Worked example:** the distance from B(−4, −1) to T(2, −1) on the map. Both have y = −1, so the line is horizontal on the map. Horizontal change = 2 − (−4) = 2 + 4 = 6 squares. Each square is 100 m, so the lift is 600 m long horizontally. In context: this is the run we'll use for slope.
6. **Interactive activity:** the student moves a cursor around the map (arrow keys or tap) and reads live coordinates and the quadrant. Then they read the profile, where the cursor shows (horizontal distance, elevation) with the unequal scales labelled. Discovery: the same climb looks steeper or flatter as the vertical scale changes (a scale toggle: 50 m or 100 m per square).
7. **Guided practice:** `map-origin`, `map-quadrant`, `map-read`, `map-terminal`, `map-distance`, `map-scale`, `map-scales` (A7).
8. **Knowledge check:** `kc-map-1`, `kc-map-2`, `kc-map-3`.
9. **Independent practice:** a "New map sheet": four landmarks at new integer coordinates from −6 to 6 (one in each quadrant, one on an axis), and a profile point with a new vertical scale (20, 25 or 50 m per square). Asks for quadrants, coordinates and an elevation read from the scale.
10. **Completion:** every question answered → badge **Map Reader**.

### Lesson 2: Survey the Towers (`alg1.graphing-ordered-pairs`)

1. **Hook:** "The survey crew sends a table of tower positions. Plot them. Do they make a straight line?"
2. **Objectives:** `plot-points`, `table-to-graph`, `describe-patterns`.
3. **Concepts and explanations:**
   - *Plotting a point.* Simple: start at the origin of the profile, go across x, then up to E. Advanced: on the profile the vertical axis starts at 2,400 m, not 0; the axis break is marked. Common error: plotting (2425, 60).
   - *A table to a graph.* Simple: each row is one point. Advanced: rows with equal steps in x make a pattern you can see.
   - *Patterns.* Simple: each tower is 60 m further across and 25 m higher. Advanced: equal steps across with equal steps up means the points are collinear (they lie on one straight line); unequal steps don't. Common error: describing the pattern backwards ("60 up for every 25 across").
4. **Predict first:** "Will the *ground* under the towers make a straight line too?" (Yes / No.) The answer is no: the cable is straight; the mountain isn't.
5. **Worked example:** from T1 (60, 2425) and T2 (120, 2450): 60 m across, 25 m up. So T3 is at (180, 2475). Continue to T9 (540, 2625). One more step, x = 600, gives 2,650 m, which is the top terminal. In context: the tower tops line up with the terminals, so the cable can run straight (A1).
6. **Interactive activity:** the student plots the survey table point by point (tap, or arrow keys and Enter). Then they toggle "show the ground", which plots tower top minus tower height for each tower, and sees the ground points zig-zag.
7. **Guided practice:** `tow-plot`, `tow-table`, `tow-next`, `tow-pattern`, `tow-ground`, `tow-top`.
8. **Knowledge check:** `kc-tow-1`, `kc-tow-2`, `kc-tow-3`.
9. **Independent practice:** a "New survey sheet": a new lift with towers every Δx (50, 60, 70 or 80 m), climbing a whole number of metres per tower, from a new base elevation. Plot four towers, then predict the fifth.
10. **Completion:** badge **Tower Surveyor**.

### Lesson 3: How Steep Is the Line? (`alg1.slope-and-rate-of-change`)

1. **Hook:** "The operations team asks one question first: how steep is it?"
2. **Objectives:** `slope-as-rate`, `calculate-two-points`, `interpret-sign`, `real-world-slope`.
3. **Concepts and explanations:**
   - *Slope as a rate.* Simple: slope = rise ÷ run, the metres up for each metre across. Advanced: m = (y₂ − y₁) ÷ (x₂ − x₁); its units are "metres up per metre across". Over time, the same idea gives the climb rate: metres up per second. Common error: run ÷ rise.
   - *Any two points.* Simple: pick any two points on the line, and you get the same slope. Advanced: similar right triangles under the line have the same rise-to-run ratio, so slope is the same everywhere on a line (8.EE.B.6). Common error: subtracting in a different order on top and bottom, which flips the sign.
   - *Percent grade.* Simple: grade = slope × 100. Advanced: 5/12 × 100 = 125/3 ≈ 41.7%. Planners record percent grade (F8). Common errors: forgetting × 100; or dividing the rise by the *inclined* length (250 ÷ 650 ≈ 38.5%), which is a different quantity: the climb per metre of cable.
   - *Positive slope.* Simple: a positive slope means the elevation goes up as you move away from the bottom terminal.
   - *Comparing real lifts.* Real data sheets give the inclined length, not the run (A2), so the fair comparison between real lifts is the climb per metre of cable: Jordan 8 ≈ 0.279, Colter ≈ 0.381, Disciples 8 ≈ 0.160 (F1, F3, F4). Ours is 5/13 ≈ 0.385.
4. **Predict first:** "Is the slope between T2 and T7 more than, less than or the same as the slope between the terminals?"
5. **Worked example:** from the bottom terminal (0, 2400) to the top terminal (600, 2650): rise = 2650 − 2400 = 250, run = 600 − 0 = 600, slope = 250/600 = 5/12 ≈ 0.417. Grade = 5/12 × 100 ≈ 41.7%. Climb rate: 250 m in 125 s = 2 m/s. In context: for every 12 m the chair travels across, it rises 5 m, and it climbs 2 m every second.
6. **Interactive activity:** a slope triangle the student drags between any two points of the cable line (or picks two towers from a list). The rise, run, fraction, decimal and percent grade update live from the model; every pair gives 5/12. A second panel compares real lifts' climb per metre of cable as a bar chart with a table alternative (F1–F5), labelled "real installations".
7. **Guided practice:** `gr-rise-run`, `gr-slope`, `gr-two-towers`, `gr-grade`, `gr-rate`, `gr-sign`, `gr-compare`, `gr-compare-num`.
8. **Knowledge check:** `kc-gr-1`, `kc-gr-2`, `kc-gr-3`.
9. **Independent practice:** a "New slope sheet": two points on a new lift line (rise 100–300 m, run 300–900 m, a whole-number slope fraction in lowest terms with denominator ≤ 40). Asks for rise, run, slope as a fraction and percent grade to the nearest tenth.
10. **Completion:** badge **Grade Checker**.

### Lesson 4: Up, Down, Flat, Straight Up (`alg1.positive-and-negative-slope`)

1. **Hook:** "Your proposal has to describe every part of the trip: the ride up, the run back down, the flat unload ramp and the towers."
2. **Objectives:** `classify-slope`, `direction`, `undefined-slope`.
3. **Concepts and explanations:**
   - *Four kinds.* Simple: up from left to right is positive; down is negative; flat is zero; vertical is undefined. Advanced: the sign of rise ÷ run, with rise 0 → 0 and run 0 → undefined. Common error: swapping zero and undefined.
   - *Direction.* Simple: read left to right; a negative slope goes down. Advanced: the Ptarmigan Bowl run drops 250 m over 750 m across: −250/750 = −1/3. Common error: dropping the minus sign.
   - *Why vertical has no slope.* Simple: a tower goes straight up: rise 15, run 0, and 15 ÷ 0 can't be done. Advanced: no number times 0 gives 15, so the division has no answer; "undefined" is different from 0.
4. **Predict first:** the reveal from Lesson 1: the lift that looked flat on the map climbs in the profile. "Which view shows its slope?"
5. **Worked example:** tower T5: from the ground (300, 2510) to the top (300, 2525). Rise = 15, run = 300 − 300 = 0. 15 ÷ 0 is undefined, so the tower has undefined slope. In context: a vertical line has no "metres up per metre across", because there is no "across".
6. **Interactive activity:** a sorting board of the five segments (ride up, run down, unload ramp, tower, snowcat road). The student classifies each by selecting a kind (keyboard-friendly; drag is an extra). Each choice shows the rise ÷ run computation from the model.
7. **Guided practice:** `sg-up`, `sg-run`, `sg-ramp`, `sg-tower`, `sg-why` (with a written explanation), `sg-direction`, `sg-sort`.
8. **Knowledge check:** `kc-sg-1`, `kc-sg-2`, `kc-sg-3`.
9. **Independent practice:** a "New segment sheet": four new segments with integer endpoints, one of each kind, in random order; classify each and give the slope where there is one.
10. **Completion:** badge **Slope Sorter**.

### Lesson 5: Constant Cable Speed (`alg1.linear-relationships`)

1. **Hook:** "The cable moves at a steady 5.2 m/s. What does that look like as a table, a graph and an equation?"
2. **Objectives:** `constant-rate`, `linear-from-table`, `compare-representations`.
3. **Concepts and explanations:**
   - *Constant rate.* Simple: the same speed every second means the same distance every second. Advanced: equal changes in t give equal changes in d; that's what linear means (HSF-LE.A.1a).
   - *Linear from a table.* Simple: check the differences: 0, 130, 260, 390 goes up 130 every 25 s, so it's linear. Advanced: divide each difference in y by its difference in x; if every ratio is the same, the table is linear, even if the x steps are uneven. Common error: checking only the y differences when the x steps aren't equal.
   - *Four representations.* Simple: the words "starts at 2,400 m and climbs 2 m each second", the table, the line through (0, 2400) with slope 2, and E = 2t + 2400 all describe the same ride. Advanced: the starting value is where the graph meets the vertical axis; the rate is the slope.
   - *Where the model breaks.* Real chairs slow down in the terminals (A3). Jordan 8 at full speed would take 1,450 ÷ 6.0 ≈ 241.7 s, about 4.0 minutes, but Sunday River says 4.5 minutes (F1, F7). The missing 28.3 s is the slowdown, and the real distance–time table isn't exactly linear.
4. **Predict first:** "If you double the time on the lift, does your elevation double?" (Yes / No / Only from the bottom.) Revisited in Lesson 6.
5. **Worked example:** distance along the cable after 50 s: d = 5.2 × 50 = 260 m. Elevation after 50 s: E = 2400 + 2 × 50 = 2500 m. In context: halfway up the inclined length (325 m) is at 62.5 s; at 50 s the chair is 260 m along and 100 m up.
6. **Interactive activity:** a ride animation (it jumps to positions under reduced motion) with a time slider from 0 to 125 s. It fills a table and plots d and E against t live, computed from the model. A "real ride" toggle adds a fictional terminal slowdown and shows the table stop being linear.
7. **Guided practice:** `ln-table`, `ln-constant`, `ln-which`, `ln-eq`, `ln-match`, `ln-real`.
8. **Knowledge check:** `kc-ln-1`, `kc-ln-2`, `kc-ln-3`.
9. **Independent practice:** a "New ride sheet": a new speed (3.0–6.0 m/s in steps of 0.1), base elevation and climb rate (a whole or half number of metres per second). Fill a table, write E = rate × t + start, and decide whether a second given table is linear.
10. **Completion:** badge **Cable Pacer**.

### Lesson 6: Riders per Minute (`alg1.proportional-relationships`)

1. **Hook:** "The last question on the proposal: how many skiers can the Summit Express move?"
2. **Objectives:** `constant-of-proportionality`, `proportional-or-not`, `write-y-equals-kx`.
3. **Concepts and explanations:**
   - *Constant of proportionality.* Simple: 2,400 riders per hour ÷ 60 minutes = 40 riders per minute. That's k. Advanced: in a proportional relationship y ÷ x is the same k in every row, and the graph is a straight line through (0, 0) (7.RP.A.2a). The point (1, 40) means 40 riders in the first minute: the unit rate (7.RP.A.2d).
   - *Proportional or not.* Simple: distance along the cable, metres climbed and riders all start at 0, so they're proportional. Elevation starts at 2,400, so it isn't, even though its graph is a straight line. Advanced: every proportional relationship is linear, but a linear one is proportional only if it passes through the origin. Common error: "it's a straight line, so it's proportional".
   - *y = kx.* Simple: R = 40m. Advanced: d = 5.2t and h = 2t are also y = kx; E = 2t + 2400 is y = mx + b with b ≠ 0.
   - *Chairs.* If every seat is full, 2,400 riders per hour ÷ 4 seats = 600 chairs per hour: one every 6 s (A5).
4. **Predict first:** the Lesson 5 prediction: "Does doubling the time double your elevation?" No: from 2,400 m to 2,500 m at 50 s, but 2,600 m (not 5,000) at 100 s. It does double the metres *climbed* (100 → 200).
5. **Worked example:** riders in 15 minutes: k = 2,400 ÷ 60 = 40, so R = 40 × 15 = 600 riders. In context: at full design capacity, a 15-minute window moves 600 skiers (A4: a steady flow is an ideal).
6. **Interactive activity:** a capacity planner. The student sets the minutes (0–60) and sees riders, chairs and a graph of R against m through the origin, all computed. A comparison panel shows real lifts' published capacities as data points (F1–F5, labelled real), with no claim about real lift lines.
7. **Guided practice:** `pr-k`, `pr-eq`, `pr-use`, `pr-test`, `pr-which`, `pr-k-table`, `pr-gap`, `pr-point`.
8. **Knowledge check:** `kc-pr-1`, `kc-pr-2`, `kc-pr-3`.
9. **Independent practice:** a "New capacity sheet": capacity 1,500–4,000 riders per hour in steps of 60 (so k is whole) and a window of 5–30 minutes. Find k, write R = km, and decide which of three tables is proportional.
10. **Completion:** badge **Capacity Planner**.

## A7. Question bank (every question)

Types follow `teaching-framework.md` §4. "Choice" lists the right option first here; the lab shuffles options. Levels: Beginner, Intermediate, Advanced. Every numeric answer also accepts its exact fraction where one is shown.

### Lesson 1: Read the Mountain Map

| ID | Level | Type | Prompt | Answer | Accepted forms | Hints (1 → 3) | Solution | Traps (value → code → feedback) |
|---|---|---|---|---|---|---|---|---|
| `map-origin` | Beginner | choice | The base lodge is at the origin of the map. What are its coordinates? Options: (0, 0); (0, 1); (1, 1). | (0, 0) | — | 1. The origin is where the axes cross. 2. You go 0 across and 0 up. 3. It's (0, 0). | Where the x-axis and y-axis cross: x = 0, y = 0. | (0, 1) → `axis-confusion` → "That point is one square up the y-axis. The origin is where both axes cross." · (1, 1) → `axis-confusion` → "The origin is 0 across and 0 up, not 1 and 1." |
| `map-quadrant` | Beginner | choice | Which quadrant is the snowmaking pump house at (−2, 3) in? Options: II; I; III; IV. | II | — | 1. Look at the signs: x is negative, y is positive. 2. Left of the y-axis, above the x-axis. 3. (−, +) is Quadrant II. | x < 0 and y > 0 put it top left: Quadrant II. | I → `sign-dropped` → "x is −2, so it's left of the y-axis, not right." · III → `sign-dropped` → "y is +3, above the x-axis." · IV → `coord-swap` → "(3, −2) would be in IV; this point is (−2, 3)." |
| `map-read` | Beginner | two numbers | Read the coordinates of the patrol hut. (It's 3 squares east and 4 north of the lodge.) | (3, 4) | x = 3, y = 4 | 1. Across first, then up. 2. Across: 3. 3. Up: 4, so (3, 4). | x = 3 across, y = 4 up: (3, 4). | (4, 3) → `coord-swap` → "That's up first. Coordinates are (across, up)." |
| `map-terminal` | Intermediate | two numbers | Read the coordinates of the bottom terminal B. | (−4, −1) | x = −4, y = −1 | 1. It's left of and below the lodge, so both are negative. 2. 4 squares west. 3. 1 square south: (−4, −1). | 4 left, 1 down: (−4, −1). | (−1, −4) → `coord-swap` → "Across first: it's 4 left, then 1 down." · (4, 1) → `sign-dropped` → "Left and down make both coordinates negative." |
| `map-distance` | Intermediate | number (m) | The top terminal T is at (2, −1). One square is 100 m. How far is it from B to T across the map, in metres? | 600 | 600 m | 1. Both have y = −1, so just compare x. 2. 2 − (−4) = 6 squares. 3. 6 × 100 = 600 m. | 2 − (−4) = 2 + 4 = 6 squares; 6 × 100 = 600 m. | 6 → `units-forgot` → "That's 6 squares. Each square is 100 m." · 200 → `subtract-negative` → "2 − (−4) is 2 + 4, not 2 − 4." |
| `map-scale` | Intermediate | number (m) | On the profile, the vertical gridlines are every 50 m starting at 2,400 m. The top terminal is 5 gridlines up. What's its elevation? | 2650 | 2650 m | 1. Each gridline is 50 m. 2. 5 × 50 = 250 m above 2,400. 3. 2,400 + 250. | 2,400 + 5 × 50 = 2,650 m. | 2405 → `scale-ignored` → "Each gridline is 50 m, not 1 m." · 2900 → `scale-x-for-y` → "100 m is the across scale. Up is 50 m per line." |
| `map-scales` | Advanced | choice | On the profile, one square across is 100 m and one square up is 50 m. Compared with a drawing that uses 100 m both ways, the lift line looks: steeper; less steep; the same. | steeper (twice as steep) | — | 1. Which axis is stretched? 2. 50 m up now takes a whole square instead of half. 3. Every rise is drawn twice as tall. | Halving the metres per square on the vertical axis doubles how tall every rise is drawn, so the line looks twice as steep. Its slope, 5/12, doesn't change. | less steep → `scale-ignored` → "A smaller number of metres per square up makes rises taller." · the same → `scale-ignored` → "The slope number is the same, but the picture isn't." |
| `kc-map-1` | Beginner | choice | Which quadrant is the top terminal (2, −1) in? Options: IV; I; III. | IV | — | 1. x positive, y negative. 2. Right of the y-axis, below the x-axis. 3. Quadrant IV. | (+, −) is Quadrant IV. | I → `sign-dropped` → "y = −1 is below the x-axis." · III → `sign-dropped` → "x = 2 is right of the y-axis." |
| `kc-map-2` | Intermediate | two numbers | The lift line on the map is the line y = −1. Where does it cross the y-axis? | (0, −1) | x = 0, y = −1 | 1. On the y-axis, x = 0. 2. On the lift line, y = −1. 3. (0, −1). | The y-axis is x = 0; the line is y = −1; they meet at (0, −1). This point is on an axis, so it's in no quadrant. | (−1, 0) → `coord-swap` → "x is 0 on the y-axis; y stays −1." |
| `kc-map-3` | Intermediate | two numbers | On the profile (100 m per square across, 50 m per square up from 2,400 m), a point is 3 squares across and 2 squares up. Give its (horizontal distance, elevation). | (300, 2500) | x = 300, E = 2500 | 1. Across: 3 × 100. 2. Up: 2 × 50 above 2,400. 3. (300, 2500). | 3 × 100 = 300; 2,400 + 2 × 50 = 2,500. | (3, 2) → `scale-ignored` → "Use the scales: each square is metres, not 1." · (2500, 300) → `coord-swap` → "Distance across comes first." |

### Lesson 2: Survey the Towers

| ID | Level | Type | Prompt | Answer | Accepted forms | Hints (1 → 3) | Solution | Traps |
|---|---|---|---|---|---|---|---|---|
| `tow-plot` | Beginner | plot points | Plot tower T1: 60 m across, elevation 2,425 m. | (60, 2425) | within half a gridline of the point (the grid snaps) | 1. Across first: 60 m. 2. Then up to 2,425 m. 3. Half a square above the 2,400 line. | Start at (0, 2400), go across 60, up 25 to (60, 2425). | (2425, 60) → `coord-swap` → "Across is the horizontal distance, 60 m." |
| `tow-table` | Intermediate | plot points | Plot the survey table: T1 (60, 2425), T2 (120, 2450), T3 (180, 2475), T4 (240, 2500). | the four points | each within half a gridline | 1. One row is one point. 2. Each is 60 m further across. 3. And 25 m higher. | Plot each (x, E) pair. | a point at (E, x) → `coord-swap` → "Each row is (across, elevation)." |
| `tow-next` | Beginner | number (m) | T5 is at (300, 2525). Following the pattern, what's T6's elevation? | 2550 | 2550 m | 1. Each tower is 60 m further across. 2. And how much higher? 3. 2,525 + 25. | +25 m per tower: 2,525 + 25 = 2,550 m. | 2575 → `count-off` → "That's two steps. T6 is one step after T5." |
| `tow-pattern` | Intermediate | choice | Which describes the tower tops? Options: a straight line, 25 m up for every 60 m across; 60 m up for every 25 m across; a curve that gets steeper. | a straight line, 25 m up for every 60 m across | — | 1. Compare T1 and T2. 2. Across 60, up 25. 3. It's the same for every pair. | Every step is +60 across, +25 up, so the points are on one line. | 60 up / 25 across → `pattern-swap` → "Across is 60, up is 25." · a curve → `pattern-curve` → "The steps are all equal, so it's straight." |
| `tow-ground` | Intermediate | choice | The ground points are T1 2413, T2 2436, T3 2465, T4 2487, T5 2510, T6 2532, T7 2564, T8 2584, T9 2613 (every 60 m). Do they lie on one straight line? Options: no; yes. | no | — | 1. Find each step up. 2. 23, 29, 22, 23, 22, 32, 20, 29. 3. Are the steps equal? | The steps up aren't equal, so the ground isn't a line. The towers have different heights so that their tops line up. | yes → `pattern-curve` → "Check the steps: 23, then 29. They aren't equal." |
| `tow-top` | Advanced | number (m) | Continue the pattern past T9 (540, 2625). At what horizontal distance does it reach the top terminal's 2,650 m? | 600 | 600 m | 1. 2,650 − 2,625 = 25 m more. 2. 25 m up takes 60 m across. 3. 540 + 60. | One more step: 540 + 60 = 600 m. (Or solve 2400 + (5/12)x = 2650.) | 540 → `count-off` → "That's T9, at 2,625 m. One more step." |
| `kc-tow-1` | Beginner | plot points | Plot T8 at (480, 2600). | (480, 2600) | within half a gridline | 1. Across 480. 2. Up to 2,600. 3. 4 lines above 2,400 at 50 m per line. | (480, 2600). | (2600, 480) → `coord-swap` → "Across first." |
| `kc-tow-2` | Beginner | number (m) | T2 is at 2,450 m. What's T3's elevation? | 2475 | 2475 m | 1. One step. 2. +25 m. 3. 2,450 + 25. | 2,475 m. | 2500 → `count-off` → "That's T4." |
| `kc-tow-3` | Intermediate | choice | Are T1–T9 collinear (on one straight line)? Options: yes: 25 m higher every 60 m; no. | yes | — | 1. Check the steps. 2. Always +60, +25. 3. Equal steps → one line. | Equal steps across and up, so yes. | no → `pattern-curve` → "Every step is the same, so they're on one line." |

### Lesson 3: How Steep Is the Line?

| ID | Level | Type | Prompt | Answer | Accepted forms | Hints (1 → 3) | Solution | Traps |
|---|---|---|---|---|---|---|---|---|
| `gr-rise-run` | Beginner | two numbers | From the bottom terminal (0, 2400) to the top terminal (600, 2650), what are the rise and the run? | rise 250, run 600 | 250; 600 | 1. Rise is the change up. 2. 2,650 − 2,400. 3. Run is the change across: 600 − 0. | Rise 250 m, run 600 m. | 600, 250 → `run-over-rise` → "Rise is up (elevation); run is across." |
| `gr-slope` | Beginner | number | What's the slope of the lift line? | 5/12 | 5/12, 250/600, 0.417 (±0.001), 0.4167 | 1. Slope = rise ÷ run. 2. 250 ÷ 600. 3. Simplify: 5/12. | 250/600 = 5/12 ≈ 0.417. | 12/5 or 2.4 → `run-over-rise` → "That's run ÷ rise. Slope is rise ÷ run." |
| `gr-two-towers` | Intermediate | number | Find the slope between tower T2 (120, 2450) and tower T7 (420, 2575). | 5/12 | 5/12, 125/300, 0.417 (±0.001) | 1. Rise: 2,575 − 2,450. 2. Run: 420 − 120. 3. 125 ÷ 300. | 125/300 = 5/12, the same as between the terminals: any two points on a line give the same slope. | −5/12 → `order-mixed` → "Subtract in the same order top and bottom: T7 − T2 both times." · 12/5 → `run-over-rise` → "Rise over run." |
| `gr-grade` | Intermediate | number (%) | What's the lift line's percent grade, to the nearest tenth? | 41.7 | 41.7, 41.67, 125/3 (±0.05) | 1. Grade = slope × 100. 2. 5/12 × 100. 3. ≈ 41.67. | 5/12 × 100 = 125/3 ≈ 41.7%. | 0.417 → `grade-not-percent` → "That's the slope. Multiply by 100 for percent." · 38.5 → `incline-not-run` → "That's 250 ÷ 650, the climb per metre of cable. Grade uses the run, 600." |
| `gr-rate` | Intermediate | number (m/s) | The ride takes 125 s and climbs 250 m. How many metres does the chair climb each second? | 2 | 2 m/s | 1. A rate is "per second". 2. Metres ÷ seconds. 3. 250 ÷ 125. | 250 ÷ 125 = 2 m/s. | 0.5 → `rate-inverted` → "That's seconds per metre. Divide metres by seconds." · 5.2 → `wrong-quantity` → "5.2 m/s is the speed along the cable. The climb is slower." |
| `gr-sign` | Beginner | choice | The slope is positive. What does that tell you about the lift? Options: elevation rises moving away from the bottom terminal; elevation falls; the lift is speeding up. | elevation rises … | — | 1. Positive means up from left to right. 2. Left is the bottom terminal. 3. So elevation increases. | A positive slope means E increases as x increases. | falls → `sign-meaning` → "Falling would be a negative slope." · speeding up → `slope-is-speed` → "Slope here is steepness, not acceleration." |
| `gr-compare` | Advanced | choice | Real lifts (F3, F4): Colter at Grand Targhee climbs 555 m over 1,455 m of cable; Disciples 8 at Boyne Mountain climbs 126 m over 788 m of cable. Which climbs more for each metre of cable? Options: Colter; Disciples 8. | Colter | — | 1. Divide the climb by the cable length. 2. 555 ÷ 1,455 and 126 ÷ 788. 3. ≈ 0.381 vs ≈ 0.160. | Colter: ≈ 0.381 m per metre of cable; Disciples 8: ≈ 0.160. | Disciples 8 → `bigger-is-steeper` → "Disciples 8 is shorter, but it climbs much less per metre." |
| `gr-compare-num` | Advanced | number (m) | About how many metres does Colter climb for every 100 m of cable, to the nearest tenth? | 38.1 | 38.1 (±0.1) | 1. 555 ÷ 1,455 per metre. 2. × 100. 3. ≈ 38.1. | 555 ÷ 1,455 × 100 ≈ 38.1 m. (Ours: 250 ÷ 650 × 100 ≈ 38.5 m.) | 16 → `wrong-quantity` → "That's Disciples 8." · 2.62 → `rate-inverted` → "That's cable per metre climbed." |
| `kc-gr-1` | Beginner | number | Find the slope from (0, 2400) to (300, 2525). | 5/12 | 5/12, 125/300, 0.417 | 1. Rise 125. 2. Run 300. 3. Simplify. | 125/300 = 5/12. | 12/5 → `run-over-rise` → "Rise over run." |
| `kc-gr-2` | Intermediate | number (%) | A line has slope 1/4. What's its percent grade? | 25 | 25 | 1. Grade = slope × 100. 2. 0.25 × 100. 3. 25%. | 25%. | 0.25 → `grade-not-percent` → "Multiply by 100." |
| `kc-gr-3` | Intermediate | number (m) | At 2 m/s, how many metres does the chair climb in 50 s? | 100 | 100 m | 1. Rate × time. 2. 2 × 50. 3. 100. | 2 × 50 = 100 m. | 25 → `rate-inverted` → "Multiply the rate by the time." |

### Lesson 4: Up, Down, Flat, Straight Up

| ID | Level | Type | Prompt | Answer | Accepted forms | Hints (1 → 3) | Solution | Traps |
|---|---|---|---|---|---|---|---|---|
| `sg-up` | Beginner | choice | The ride up goes from (0, 2400) to (600, 2650). Its slope is: positive; negative; zero; undefined. | positive | — | 1. Left to right. 2. Does it go up or down? 3. Up. | Rise +250, run +600: positive. | negative → `sign-meaning` → "It goes up from left to right." |
| `sg-run` | Intermediate | number | The Ptarmigan Bowl run goes from (0, 2650) to (750, 2400) on its own profile. What's its slope? | −1/3 | −1/3, −250/750, −0.333 (±0.001) | 1. Rise: 2,400 − 2,650. 2. That's −250. 3. −250 ÷ 750. | −250/750 = −1/3. | 1/3 → `sign-dropped` → "Going down, the rise is negative." · −3 → `run-over-rise` → "Rise over run." |
| `sg-ramp` | Beginner | choice | The unload ramp goes from (600, 2650) to (620, 2650). Its slope is: zero; undefined; positive. | zero | — | 1. Rise: 2,650 − 2,650. 2. 0. 3. 0 ÷ 20. | 0 ÷ 20 = 0: a flat segment has slope 0. | undefined → `zero-undefined-swap` → "Undefined is vertical. This is flat: rise 0, run 20." |
| `sg-tower` | Intermediate | choice | Tower T5 goes from the ground (300, 2510) to its top (300, 2525). Its slope is: undefined; zero; 15. | undefined | — | 1. Run: 300 − 300. 2. 0. 3. 15 ÷ 0? | Run 0, so the slope is undefined. | zero → `zero-undefined-swap` → "Zero is flat. A tower is vertical." · 15 → `run-ignored` → "15 is the rise. Slope needs the run too." |
| `sg-why` | Advanced | choice + written | Why does the tower have no slope? Options: the run is 0, and dividing by 0 is undefined; the slope is 0 because the run is 0. Then explain in your own words. | the run is 0 … | written answer saved for the tutor; sample: "Slope is rise ÷ run. The tower has a rise of 15 but a run of 0, and you can't divide by 0." | 1. What's the run? 2. What's 15 ÷ 0? 3. No number times 0 is 15. | Slope = rise ÷ run = 15 ÷ 0, which has no answer. | slope 0 → `zero-undefined-swap` → "0 ÷ 15 would be 0. Here it's 15 ÷ 0." |
| `sg-direction` | Intermediate | choice | A line has slope −1/3. Reading left to right, it goes: down; up. | down | — | 1. Negative slope. 2. Rise is negative for a positive run. 3. Down. | A negative slope goes down from left to right. | up → `sign-meaning` → "That's a positive slope." |
| `sg-sort` | Advanced | tick all | Tick every segment with a negative slope: A (0, 2400)→(600, 2650); B (0, 2650)→(750, 2400); C (600, 2650)→(620, 2650); D (300, 2510)→(300, 2525); E (200, 2500)→(400, 2450). | B, E | exactly B and E | 1. Compute rise ÷ run for each. 2. Negative means down left to right. 3. B and E go down. | A positive, B negative, C zero, D undefined, E negative. | A and B → `sign-meaning` → "A goes up." · B only → `missed-one` → "Check E: it goes from 2,500 down to 2,450." |
| `kc-sg-1` | Beginner | choice | Classify the segment (−2, 3) → (4, 3): zero; undefined; positive; negative. | zero | — | 1. Rise? 2. 3 − 3 = 0. 3. Flat. | Rise 0: zero. | undefined → `zero-undefined-swap` → "Flat is zero." |
| `kc-sg-2` | Beginner | choice | Classify the segment (5, 1) → (5, 7): undefined; zero; positive; negative. | undefined | — | 1. Run? 2. 5 − 5 = 0. 3. Vertical. | Run 0: undefined. | zero → `zero-undefined-swap` → "Vertical is undefined." |
| `kc-sg-3` | Intermediate | number | Find the slope from (100, 2600) to (400, 2500). | −1/3 | −1/3, −100/300, −0.333 | 1. Rise −100. 2. Run 300. 3. Simplify. | −100/300 = −1/3. | 1/3 → `sign-dropped` → "It goes down." |

### Lesson 5: Constant Cable Speed

| ID | Level | Type | Prompt | Answer | Accepted forms | Hints (1 → 3) | Solution | Traps |
|---|---|---|---|---|---|---|---|---|
| `ln-table` | Beginner | several numbers | The chair moves at 5.2 m/s. Complete the table of distance along the cable: t = 25 s, 50 s, 100 s. | 130, 260, 520 | each exact | 1. Distance = speed × time. 2. 5.2 × 25. 3. Then 50 and 100. | 130, 260, 520 m. | 125, 250, 500 → `wrong-quantity` → "Use 5.2 m/s, not 5." |
| `ln-constant` | Beginner | choice | In the table 0, 130, 260, 390 m at t = 0, 25, 50, 75 s, is the change constant? Options: yes, +130 m every 25 s; no. | yes | — | 1. Find each change. 2. 130, 130, 130. 3. All equal. | +130 m every 25 s: a constant rate, so linear. | no → `pattern-curve` → "Every change is 130." |
| `ln-which` | Intermediate | choice | Which table is linear? A: (0, 0), (25, 130), (50, 260), (75, 390). B (fictional, a chair slowing in the terminal): (0, 0), (10, 20), (20, 60), (30, 112). C (fictional, a lift-line queue): (0, 12), (1, 20), (2, 24), (3, 26). | A | — | 1. Find the differences in each. 2. A: 130, 130, 130. 3. B and C change by different amounts. | Only A has equal differences for equal steps. | B → `pattern-curve` → "B's changes are 20, 40, 52." · C → `pattern-curve` → "C's changes are 8, 4, 2." |
| `ln-eq` | Intermediate | typed equation (line) | Write an equation for the elevation E after t seconds. | E = 2t + 2400 | E = 2400 + 2t, and any equivalent linear equation in E and t | 1. Where does the chair start? 2. 2,400 m, climbing 2 m/s. 3. E = start + rate × t. | E = 2400 + 2t. | E = 2t → `start-forgotten` → "That's metres climbed. Add the starting elevation." · E = 2400t + 2 → `rate-start-swap` → "The rate goes with t; the start stands alone." |
| `ln-match` | Intermediate | choice | Which graph matches "starts at 2,400 m and climbs 2 m each second"? Options: a line through (0, 2400) with slope 2; through (0, 0) with slope 2; through (0, 2400) with slope 5.2. | a line through (0, 2400) with slope 2 | — | 1. The start is where the graph meets the vertical axis. 2. The rate is the slope. 3. (0, 2400), slope 2. | Start → intercept; rate → slope. | (0, 0) → `start-forgotten` → "It starts at 2,400 m, not 0." · slope 5.2 → `wrong-quantity` → "5.2 is the cable speed, not the climb rate." |
| `ln-real` | Advanced | number (s) | Jordan 8 (F1, F7): 1,450 m of cable at 6.0 m/s; Sunday River says the ride takes 4.5 minutes. How many seconds longer is the real ride than the constant-speed model, to the nearest tenth? | 28.3 | 28.3 (±0.2) | 1. Model: 1,450 ÷ 6.0. 2. ≈ 241.7 s. 3. 4.5 min = 270 s. | 270 − 241.67 ≈ 28.3 s, the time chairs spend slowed down in the terminals (A3). | 0.5 → `units-mixed` → "Convert 4.5 minutes to seconds first." · 241.7 → `wrong-quantity` → "That's the model's time. Subtract it from 270." |
| `kc-ln-1` | Beginner | number (m/s) | From (0, 2400) to (30, 2460), what's the rate of change? | 2 | 2 m/s | 1. Change in E. 2. 60 m. 3. ÷ 30 s. | 60 ÷ 30 = 2 m/s. | 30 → `rate-inverted` → "Divide the change in E by the change in t." |
| `kc-ln-2` | Intermediate | choice | Is the table (0, 5), (1, 8), (2, 11), (3, 15) linear? Options: no; yes. | no | — | 1. Differences. 2. 3, 3, 4. 3. Not all equal. | The last change is 4, so it isn't linear. | yes → `pattern-curve` → "Check the last step: 11 to 15 is 4." |
| `kc-ln-3` | Beginner | number (m) | Using E = 2400 + 2t, what's the elevation at t = 100 s? | 2600 | 2600 m | 1. Substitute 100. 2. 2 × 100 = 200. 3. 2,400 + 200. | 2,600 m. | 200 → `start-forgotten` → "Add the starting elevation." |

### Lesson 6: Riders per Minute

| ID | Level | Type | Prompt | Answer | Accepted forms | Hints (1 → 3) | Solution | Traps |
|---|---|---|---|---|---|---|---|---|
| `pr-k` | Beginner | number | The Summit Express can carry 2,400 riders per hour. How many riders per minute is that? | 40 | 40 | 1. An hour is 60 minutes. 2. 2,400 ÷ 60. 3. 40. | 40 riders per minute: k = 40. | 2400 → `unit-rate-time` → "That's per hour. Divide by 60." · 600 → `wrong-quantity` → "600 is chairs per hour." |
| `pr-eq` | Intermediate | typed equation (line) | Write an equation for the riders R carried in m minutes. | R = 40m | R = 40m, equivalent forms | 1. Proportional: R = km. 2. k = 40. 3. R = 40m. | R = 40m. | R = 2400m → `unit-rate-time` → "m is minutes, so use riders per minute." |
| `pr-use` | Beginner | number | How many riders in 15 minutes? | 600 | 600 | 1. R = 40m. 2. m = 15. 3. 40 × 15. | 600 riders. | 36000 → `unit-rate-time` → "Use 40 per minute, not 2,400." |
| `pr-test` | Intermediate | choice | Is elevation proportional to time on the ride (E = 2400 + 2t)? Options: no: it doesn't start at 0; yes: it's a straight line. | no | — | 1. What's E at t = 0? 2. 2,400. 3. A proportional graph goes through (0, 0). | At t = 0, E = 2,400, so it isn't proportional, though it's linear. | yes → `line-means-proportional` → "Straight isn't enough: a proportional line passes through (0, 0)." |
| `pr-which` | Advanced | tick all | Tick every proportional relationship: d (distance along cable) at t = 0, 10, 20: 0, 52, 104; h (metres climbed): 0, 20, 40; R (riders) at m = 0, 1, 2: 0, 40, 80; E (elevation): 2400, 2420, 2440. | d, h, R | exactly d, h, R | 1. Which start at 0? 2. Is y ÷ x the same in every row? 3. E starts at 2,400. | d (k = 5.2), h (k = 2), R (k = 40) are proportional; E isn't. | all four → `line-means-proportional` → "E is linear but starts at 2,400." · E only → `proportional-backwards` → "Proportional ones start at 0." |
| `pr-k-table` | Intermediate | number | A tally shows (minutes, riders): (2, 80), (5, 200), (8, 320). What's the constant of proportionality? | 40 | 40 | 1. y ÷ x. 2. 80 ÷ 2. 3. Check the other rows. | 40 in every row: k = 40. | 2 → `rate-inverted` → "Divide riders by minutes." |
| `pr-gap` | Advanced | number (s) | If every seat on the four-seat chairs is full (A5), how many seconds apart are the chairs? | 6 | 6 s | 1. Chairs per hour = riders ÷ seats. 2. 2,400 ÷ 4 = 600. 3. 3,600 s ÷ 600. | 6 s. | 1.5 → `seats-ignored` → "That treats each rider as a chair. Each chair carries 4." |
| `pr-point` | Intermediate | choice | On the graph of R = 40m, what does the point (1, 40) mean? Options: 40 riders in the first minute (the unit rate); 40 minutes for 1 rider. | 40 riders in the first minute | — | 1. x is minutes. 2. y is riders. 3. (1, 40): 1 minute, 40 riders. | The unit rate k = 40 riders per minute. | 40 minutes for 1 rider → `coord-swap` → "x is minutes, y is riders." |
| `kc-pr-1` | Beginner | number | A lift carries 1,800 riders per hour. What's k in riders per minute? | 30 | 30 | 1. ÷ 60. 2. 1,800 ÷ 60. 3. 30. | 30. | 1800 → `unit-rate-time` → "Divide by 60." |
| `kc-pr-2` | Intermediate | choice | Is (0, 0), (2, 10), (4, 20) proportional? Options: yes; no. | yes | — | 1. Starts at 0. 2. 10 ÷ 2 = 5. 3. 20 ÷ 4 = 5. | Yes, k = 5. | no → `proportional-backwards` → "It starts at 0 and the ratio is always 5." |
| `kc-pr-3` | Beginner | number | At 40 riders per minute, how many riders in 12 minutes? | 480 | 480 | 1. R = 40m. 2. 40 × 12. 3. 480. | 480. | 52 → `added-not-multiplied` → "Multiply 40 by 12." |

### Final certification (12 items; four rounds, same items with new numbers; A10 has every round's values)

| ID | Topic | Level | Type | Prompt (round values in braces) | Answer | Traps |
|---|---|---|---|---|---|---|
| `f-quad` | 1 | Beginner | choice | Which quadrant is {P} in? | {quadrant} | the quadrant with one sign dropped → `sign-dropped`; the quadrant of the swapped point → `coord-swap` |
| `f-scale` | 1 | Intermediate | number | Gridlines every {step} m from {base} m. A point is {lines} lines up. Its elevation? | {base + lines × step} | base + lines → `scale-ignored` |
| `f-plot` | 2 | Intermediate | plot points | Plot the tower at {x} m across on E = {base} + {slope}x. | ({x}, {E}) | (E, x) → `coord-swap` |
| `f-pattern` | 2 | Intermediate | number | Towers every {dx} m across. How much higher is each tower than the last? | {slope × dx} | the spacing {dx} itself → `pattern-swap` |
| `f-slope` | 3 | Intermediate | number | Terminals at (0, {base}) and ({run}, {base + rise}). Slope? | {rise/run} (fraction or decimal ±0.001) | run/rise → `run-over-rise` |
| `f-grade` | 3 | Intermediate | number | Percent grade, to the nearest tenth? | {grade} | slope without × 100 → `grade-not-percent`; rise ÷ inclined × 100 → `incline-not-run` |
| `f-classify` | 4 | Beginner | choice | Classify the segment {p1} → {p2}. | {kind} | zero ↔ undefined → `zero-undefined-swap` |
| `f-sign` | 4 | Intermediate | number | A run goes from (0, {top}) to ({L}, {base}). Slope? | {−rise/L} | the positive value → `sign-dropped` |
| `f-linear` | 5 | Intermediate | number | Distance table at t = 0, 20, 40, 60: {values}. What's the constant rate? | {v} m/s | t ÷ d → `rate-inverted` |
| `f-notlinear` | 5 | Intermediate | choice | Which of three tables is linear? (one constant-speed table, two fictional non-linear) | the constant-speed table | either other table → `pattern-curve` |
| `f-k` | 6 | Beginner | number | {cap} riders per hour. k in riders per minute? | {cap ÷ 60} | cap → `unit-rate-time` |
| `f-prop` | 6 | Intermediate | choice | Which is NOT proportional? distance along cable; metres climbed; riders; elevation E = {base} + {climb}t. | elevation | any other → `line-means-proportional` |

Each final item has three hints and a solution built the same way as its lesson counterpart, with the round's numbers.

## A8. Misconceptions

| Code | Misconception | Where it shows up | Feedback that fixes it |
|---|---|---|---|
| `axis-confusion` | Doesn't know where the origin or axes are | L1 | "The origin is where both axes cross: (0, 0)." |
| `coord-swap` | Writes (y, x) instead of (x, y) | L1, L2, L6, final | "Coordinates are (across, up): x first." |
| `sign-dropped` | Loses a negative sign | L1, L4, final | "Left of the y-axis or below the x-axis makes a coordinate negative; going down makes the rise negative." |
| `subtract-negative` | Treats 2 − (−4) as 2 − 4 | L1 | "Subtracting a negative adds: 2 − (−4) = 6." |
| `units-forgot` | Gives grid squares instead of metres | L1 | "Each square is 100 m." |
| `scale-ignored` | Counts squares without reading the scale | L1, final | "Read the scale: each line is that many metres." |
| `scale-x-for-y` | Uses the horizontal scale on the vertical axis | L1 | "The two axes have different scales here." |
| `count-off` | Counts one step too many or too few | L2 | "Count the steps from the last point you know." |
| `pattern-swap` | Describes the pattern as run per rise | L2, final | "Say it as metres up for every metres across." |
| `pattern-curve` | Misreads equal steps as a curve, or unequal steps as a line | L2, L5, final | "Check every difference: equal steps make a line." |
| `run-over-rise` | Computes run ÷ rise | L3, L4, final | "Slope is rise ÷ run: up over across." |
| `order-mixed` | Subtracts in different orders top and bottom | L3 | "Use the same point first in both subtractions." |
| `grade-not-percent` | Gives the slope as the grade | L3, final | "Grade is slope × 100." |
| `incline-not-run` | Divides the rise by the inclined length for grade | L3, final | "Grade uses the run across (600 m), not the cable length (650 m)." |
| `rate-inverted` | Divides the wrong way for a rate | L3, L5, L6, final | "A rate is the quantity ÷ the time (or ÷ the other quantity)." |
| `wrong-quantity` | Uses a different number from the model | L3, L5, L6 | Names the quantity that was used, e.g. "5.2 m/s is the cable speed." |
| `sign-meaning` | Misreads what a positive or negative slope means | L3, L4 | "Positive goes up from left to right; negative goes down." |
| `slope-is-speed` | Thinks slope means speeding up | L3 | "Here slope is steepness: metres up per metre across." |
| `bigger-is-steeper` | Thinks the bigger lift must be steeper | L3 | "Compare the climb per metre, not the size." |
| `zero-undefined-swap` | Swaps zero and undefined slopes | L4, final | "Flat (rise 0) is zero; vertical (run 0) is undefined." |
| `run-ignored` | Gives the rise as the slope | L4 | "Slope needs both rise and run." |
| `missed-one` | Ticks some but not all correct options | L4 | "Check every option." |
| `start-forgotten` | Leaves out the starting value | L5 | "The chair starts at 2,400 m: add it." |
| `rate-start-swap` | Puts the start with t and the rate alone | L5 | "The rate multiplies t; the start stands alone." |
| `units-mixed` | Mixes minutes and seconds | L5 | "Convert to the same unit first." |
| `line-means-proportional` | Thinks every straight line is proportional | L6, final | "Proportional lines pass through (0, 0)." |
| `proportional-backwards` | Rejects a proportional relationship | L6 | "Starts at 0 with a constant ratio: proportional." |
| `unit-rate-time` | Uses the per-hour figure as per-minute | L6, final | "Divide per-hour by 60 for per-minute." |
| `seats-ignored` | Treats riders and chairs as the same | L6 | "Each chair carries 4 riders." |
| `added-not-multiplied` | Adds the rate and time | L6 | "y = kx: multiply." |

## A9. Assessment and mastery

- **Final certification:** 12 questions, 2 per lesson (topic), as listed in A7. Four rounds, A to D, each a different fictional lift (Cirque Quad, Ridge Six, Bowl Express, Summit Spur) with new numbers: base elevation, rise, run, inclined length, speed, capacity, the map point, the gridline scale, the tower spacing, the plotted tower, the classified segment and the run down. A student who fails a round gets the next. **Pass: 10 of 12** right on the first try without the solution shown. The lift numbers in every round stay inside the real ranges: speeds 3.0–6.0 m/s and capacities 1,420–4,000 PPH (F6), and climb per metre of cable between 0.156 and 0.412, the yearbook's gentlest and steepest (brief F6; F3 note).
- **Mastery:**
  - a lesson is complete when every guided, check and practice question in it is answered (badge)
  - the unit is complete when all six badges are earned and the final is passed (**Lift Planner Certified**)
  - like every Mathlete lab, it shows practice, first tries, hints and slips, and makes no mastery claim
- **The artifact: the Summit Express proposal.** One printable page built from the student's saved work, with no recalculation:
  - the profile they plotted
  - the slope and percent grade they found
  - the classified segments
  - their equation E = 2400 + 2t
  - their capacity equation R = 40m
  - one comparison with a real lift, which they choose
  - their written explanation from `sg-why`
  
  It carries disclaimers 1 to 3.

## A10. Answer keys (verified)

Every value below was computed with the lesson kit's exact fractions (`learning-lab/lesson-kit/frac.js`) by the script in A10.1, run on 2026-11-29:

```
node lift-line-keys.mjs "$PWD"      # run from the repository root; exit 0
Checks: all passed (no trap equals its answer; every multiple-choice item has exactly one right option by construction; every round is clean and inside the real ranges of F6)
```

**Corrections to the research numbers (brief §6, "authoring finalizes them"):**
1. **The owner chose 250 m over 600 m** (inclined 650 m), so the top terminal is at 2,650 m, not 2,900 m.
2. **The cable speed is 5.2 m/s, not 5.0 m/s.** At 5.0 m/s the climb rate would be 250 ÷ 130 = 25/13 m/s, which isn't clean. At 5.2 m/s the ride takes 125 s and climbs exactly 2 m/s. 5.2 m/s is inside the real 3.0–6.0 m/s (F6); Big Red Express runs at 5.1 m/s (F2).
3. **The brief's ride time (260 s) and "every 52 s" figures no longer apply.** The ride is 125 s, and E = 2400 + 2t.
4. **The final's Round D** first used a lift whose climb per metre of cable (0.153) was just below the gentlest real lift (0.156). It was replaced with an 11–60–61 lift (0.180), and the script now checks both limits.

| Item | Value | How it was computed |
|---|---|---|
| Slope of the line, 250 / 600 | 5/12 ≈ 0.4167 | Frac(250).div(600) |
| Percent grade | 125/3 % ≈ 41.7 % | slope × 100 |
| Climb per metre of cable, 250 / 650 | 5/13 ≈ 0.385 | rise ÷ inclined length |
| Ride time at 5.2 m/s | 125 s (2 min 5 s) | 650 ÷ 26/5 |
| Climb rate | 2 m/s | 250 ÷ 125 |
| Horizontal rate | 24/5 m/s | 600 ÷ 125 |
| Top terminal elevation | 2650 m | 2400 + 250 |
| Riders per minute (k) | 40 | 2400 ÷ 60 |
| Chairs per hour; seconds between chairs (full seats) | 600; 6 s | 2400 ÷ 4; 3600 ÷ 600 |
| Map quadrants | lodge (0, 0) on an axis; bottom (−4, −1) III; top (2, −1) IV; patrol (3, 4) I; pump (−2, 3) II | sign of x and y |
| Map distance bottom → top terminal | 600 m | (2 − (−4)) × 100 |
| Tower tops (x, elevation) | T1 (60, 2425); T2 (120, 2450); T3 (180, 2475); T4 (240, 2500); T5 (300, 2525); T6 (360, 2550); T7 (420, 2575); T8 (480, 2600); T9 (540, 2625) | E = 2400 + (5/12)x at x = 60, 120, …, 540 |
| Ground under each tower | T1 2413; T2 2436; T3 2465; T4 2487; T5 2510; T6 2532; T7 2564; T8 2584; T9 2613 | tower top − tower height (heights fictional: 12, 14, 10, 13, 15, 18, 11, 16, 12 m) |
| Do the ground points lie on one line? | no | equal slopes between consecutive points? |
| Tower-to-tower rise (60 m across) | 25 m | (5/12) × 60 |
| `gr-slope` | 5/12 (accept 0.417, tolerance 0.001) | slope((0, 2400), (600, 2650)) |
| `gr-two-towers`: T2 to T7 | 5/12 | slope((120, 2450), (420, 2575)) |
| `gr-grade` traps | 0.417 (no × 100); 38.5 (rise ÷ inclined × 100) | — |
| Real lifts: climb per metre of cable (F1–F5) | Jordan 8 0.279; Big Red Express 0.225; Colter 0.381; Disciples 8 0.160; Whiteway Quad 0.227; Burns Express 0.190 | rise ÷ inclined length |
| Real lifts: climb rate at full speed (F1, F3, F4) | Jordan 8 1.67 m/s; Colter 1.91 m/s; Disciples 8 0.80 m/s | speed × rise ÷ inclined length |
| `sg-run`: (0, 2650) → (750, 2400) | −1/3 ≈ −0.333; grade −33.3 % | slope |
| `sg-sort` segments | A positive; B negative; C zero; D undefined; E negative | kind(p1, p2) |
| `ln-table`: distance along the cable | t 0 → 0 m; 25 → 130; 50 → 260; 75 → 390; 100 → 520; 125 → 650 | d = 5.2t |
| `ln-real`: Jordan 8 | full-speed time 241.67 s ≈ 4.03 min; published 270 s; difference 28.3 s | F1, F7 |
| Worked examples (L4, L5, L6) | T5 rise 2525 − 2510 = 15, run 0; d(50) = 5.2 × 50 = 260 m; E(50) = 2400 + 2 × 50 = 2500 m; half the cable, 325 m, at 325 ÷ 5.2 = 62.5 s; E(100) = 2600 m; h(50) = 100 m, h(100) = 200 m; R(15) = 40 × 15 = 600; chairs per minute 600 ÷ 60 = 10 | arithmetic on the model (A5), checked by hand against the script's rates |
| `pr-which`: proportional? | d k = 5.2; h k = 2; R k = 40; E no | y ÷ x constant and (0, 0) included |
| `map-origin` | (0, 0) | traps (0, 1), (1, 1) |
| `map-quadrant` | II | traps I, III, IV |
| `map-read` | (3, 4) | trap (4, 3) |
| `map-terminal` | (−4, −1) | traps (−1, −4), (4, 1) |
| `map-distance` | 600 | traps 6, 200 |
| `map-scale` | 2650 | traps 2405, 2900 |
| `map-scales` | steeper (twice as steep as at equal scales) | traps: less steep, the same |
| `kc-map-1` | IV | traps I, III |
| `kc-map-2` | (0, −1) | trap (−1, 0) |
| `kc-map-3` | (300, 2500) | traps (3, 2), (2500, 300) |
| `tow-plot` | (60, 2425) | trap (2425, 60) |
| `tow-table` | (60, 2425) (120, 2450) (180, 2475) (240, 2500) | T1–T4 |
| `tow-next` | 2550 | trap 2575 |
| `tow-pattern` | a straight line, 25 m up for every 60 m across | traps: 60 up per 25 across; a curve |
| `tow-ground` | no | trap yes |
| `tow-top` | 600 | trap 540 |
| `kc-tow-1` | (480, 2600) | trap (2600, 480) |
| `kc-tow-2` | 2475 | trap 2500 |
| `kc-tow-3` | yes | trap no |
| `gr-rise-run` | rise 250, run 600 | trap rise 600, run 250 |
| `gr-slope` | 5/12 | traps 12/5, 2.4 |
| `gr-two-towers` | 5/12 | traps −5/12, 12/5 |
| `gr-grade` | 41.7 | traps 0.417, 38.5 |
| `gr-rate` | 2 | traps 0.5, 5.2 |
| `gr-sign` | elevation rises moving away from the bottom terminal | traps: falls; speeding up |
| `gr-compare` | Colter (555/1455 ≈ 0.381 vs 126/788 ≈ 0.160) | trap Disciples 8 |
| `gr-compare-num` | 38.1 | traps 16, 2.62 |
| `kc-gr-1` | 5/12 | trap 12/5 |
| `kc-gr-2` | 25 | trap 0.25 |
| `kc-gr-3` | 100 | trap 25 |
| `sg-up` | positive | trap negative |
| `sg-run` | −1/3 | traps 1/3, −3 |
| `sg-ramp` | zero | trap undefined |
| `sg-tower` | undefined (T5 ground 2510 → top 2525) | traps zero, 15 |
| `sg-why` | the run is 0, and dividing by 0 is undefined | trap: slope 0 |
| `sg-direction` | down | trap up |
| `sg-sort` | B, E | traps A + B; B only |
| `kc-sg-1` | zero | trap undefined |
| `kc-sg-2` | undefined | trap zero |
| `kc-sg-3` | −1/3 | trap 1/3 |
| `ln-table` | 130, 260, 520 | trap 125, 250, 500 |
| `ln-constant` | yes (+130 every 25 s) | trap no |
| `ln-which` | A (only one linear table) | traps B, C |
| `ln-eq` | E = 2t + 2400 | traps E = 2t; E = 2400t + 2 |
| `ln-match` | through (0, 2400) with slope 2 | traps (0, 0) slope 2; (0, 2400) slope 5.2 |
| `ln-real` | 28.3 | traps 0.5, 241.7 |
| `kc-ln-1` | 2 | trap 30 |
| `kc-ln-2` | no (differences 3, 3, 4) | trap yes |
| `kc-ln-3` | 2600 | trap 200 |
| `pr-k` | 40 | traps 2400, 600 |
| `pr-eq` | R = 40m | trap R = 2400m |
| `pr-use` | 600 | trap 36000 |
| `pr-test` | no | trap yes |
| `pr-which` | d, h, R | traps all four; E only |
| `pr-k-table` | 40 | trap 2 |
| `pr-gap` | 6 | trap 1.5 |
| `pr-point` | 40 riders in the first minute | trap: 40 minutes for 1 rider |
| `kc-pr-1` | 30 | trap 1800 |
| `kc-pr-2` | yes | trap no |
| `kc-pr-3` | 480 | trap 52 |
| **Round A: Cirque Quad** (fictional) | rise 140, run 480, inclined 500 m; 5.0 m/s; 100 s; climb 7/5 m/s; 1,800 riders/h; climb per cable m 0.280 | model(round) |
| A: `f-quad` · `f-scale` · `f-plot` · `f-pattern` | (−3, −2) → III · 7 lines × 20 m above 1950 → 2090 m · (240, 2020) · 17.5 m per 60 m | |
| A: `f-slope` · `f-grade` · `f-classify` · `f-sign` | 7/24 ≈ 0.292 · 29.2 % · (300, 1990) → (300, 2002) undefined · (0, 2090) → (560, 1950): −1/4 | |
| A: `f-linear` · `f-k` · `f-prop` | table 0, 100, 200, 300 m: 5 m/s · k = 30 · elevation E = 1950 + 1.4t | |
| **Round B: Ridge Six** (fictional) | rise 120, run 350, inclined 370 m; 3.7 m/s; 100 s; climb 6/5 m/s; 2,400 riders/h; 0.324 | model(round) |
| B: `f-quad` · `f-scale` · `f-plot` · `f-pattern` | (4, −3) → IV · 4 × 30 m above 2100 → 2220 m · (140, 2148) · 24 m per 70 m | |
| B: `f-slope` · `f-grade` · `f-classify` · `f-sign` | 12/35 ≈ 0.343 · 34.3 % · (350, 2220) → (365, 2220) zero · (0, 2220) → (600, 2100): −1/5 | |
| B: `f-linear` · `f-k` · `f-prop` | 0, 74, 148, 222 m: 3.7 m/s · k = 40 · E = 2100 + 1.2t | |
| **Round C: Bowl Express** (fictional) | rise 180, run 800, inclined 820 m; 4.1 m/s; 200 s; climb 9/10 m/s; 3,000 riders/h; 0.220 | model(round) |
| C: `f-quad` · `f-scale` · `f-plot` · `f-pattern` | (−1, 5) → II · 4 × 45 m above 1600 → 1780 m · (320, 1672) · 18 m per 80 m | |
| C: `f-slope` · `f-grade` · `f-classify` · `f-sign` | 9/40 = 0.225 · 22.5 % · (100, 1750) → (400, 1690) negative · (0, 1780) → (540, 1600): −1/3 | |
| C: `f-linear` · `f-k` · `f-prop` | 0, 82, 164, 246 m: 4.1 m/s · k = 50 · E = 1600 + 0.9t | |
| **Round D: Summit Spur** (fictional) | rise 110, run 600, inclined 610 m; 3.05 m/s; 200 s; climb 11/20 m/s; 1,500 riders/h; 0.180 | model(round) |
| D: `f-quad` · `f-scale` · `f-plot` · `f-pattern` | (5, 2) → I · 5 × 22 m above 2250 → 2360 m · (300, 2305) · 11 m per 60 m | |
| D: `f-slope` · `f-grade` · `f-classify` · `f-sign` | 11/60 ≈ 0.183 · 18.3 % · (0, 2250) → (200, 2295) positive · (0, 2360) → (275, 2250): −2/5 | |
| D: `f-linear` · `f-k` · `f-prop` | 0, 61, 122, 183 m: 3.05 m/s · k = 25 · E = 2250 + 0.55t | |

**Practice sheets** are generated, so their values aren't listed one by one. The generator rules (A6, item 9) keep them clean:
- every slope is a fraction in lowest terms with a denominator ≤ 40
- every elevation and rate is a whole or half number
- every round's lift stays inside the F6 ranges

The lab's tests must recompute a large sample of generated sheets against these rules (B7).

### A10.1 The script

The complete script that produced the table above. Save it as `lift-line-keys.mjs` and run it from the repository root as `node lift-line-keys.mjs "$PWD"`. It exits with 1 and lists the problem if any check fails.

```js
// Answer keys for the Lift Line spec (ski-algebra-1-u3-linear-relationships).
// Every value is computed with the lesson kit's exact fractions.
//   node lift-line-keys.mjs <repo root>
const root = process.argv[2];
const { Frac } = await import(root + '/learning-lab/lesson-kit/frac.js');
const F = (n, d = 1) => new Frac(n, d);
const q = x => Frac.of(x);
const slope = (p1, p2) => (p2[0] === p1[0] ? null : q(p2[1]).sub(p1[1]).div(q(p2[0]).sub(p1[0])));
const kind = (p1, p2) => { const r = p2[1] - p1[1], u = p2[0] - p1[0]; return u === 0 ? (r === 0 ? 'none' : 'undefined') : r === 0 ? 'zero' : (r > 0) === (u > 0) ? 'positive' : 'negative'; };
const quad = ([x, y]) => (x === 0 || y === 0 ? 'axis' : x > 0 ? (y > 0 ? 'I' : 'IV') : (y > 0 ? 'II' : 'III'));
const dp = (fr, n) => Number((+fr).toFixed(n));
const isLinear = rows => { const r = rows.slice(1).map((p, i) => q(p[1]).sub(rows[i][1]).div(q(p[0]).sub(rows[i][0]))); return r.every(x => x.eq(r[0])) ? r[0] : null; };
const isProp = rows => { const k = rows.filter(p => p[0] !== 0).map(p => q(p[1]).div(p[0])); return k.every(x => x.eq(k[0])) && rows.every(p => p[0] !== 0 || p[1] === 0) ? k[0] : null; };
const out = [], bad = [];
const row = (item, val, how) => out.push(`| ${item} | ${val} | ${how} |`);
const trapCheck = (id, ans, traps) => traps.forEach(t => { if (String(t) === String(ans) || (typeof t === 'number' && typeof ans === 'number' && Math.abs(t - ans) < 1e-9)) bad.push(`${id}: trap ${t} equals the answer`); });

// ---- the central model (lessons) ----
const M = { name: 'Summit Express', base: 2400, rise: 250, run: 600, incl: 650, v: F(26, 5), cap: 2400, seats: 4 };
function model(L) {
  const m = q(L.rise).div(L.run), T = q(L.incl).div(L.v), climb = q(L.rise).div(T), horiz = q(L.run).div(T);
  return { m, grade: m.mul(100), T, climb, horiz, top: L.base + L.rise, perCable: q(L.rise).div(L.incl), k: q(L.cap).div(60), chairsPerHour: q(L.cap).div(L.seats), gap: q(3600).div(q(L.cap).div(L.seats)) };
}
const m0 = model(M);
// The incline length must agree with rise and run (the lesson states both; A2).
if (M.rise ** 2 + M.run ** 2 !== M.incl ** 2) bad.push('main: rise, run and inclined length are inconsistent');
row('Slope of the line, 250 / 600', `${m0.m} ≈ ${dp(m0.m, 4)}`, 'Frac(250).div(600)');
row('Percent grade', `${m0.grade} % ≈ ${dp(m0.grade, 1)} %`, 'slope × 100');
row('Climb per metre of cable, 250 / 650', `${m0.perCable} ≈ ${dp(m0.perCable, 3)}`, 'rise ÷ inclined length');
row('Ride time at 5.2 m/s', `${m0.T} s (2 min 5 s)`, '650 ÷ 26/5');
row('Climb rate', `${m0.climb} m/s`, '250 ÷ 125');
row('Horizontal rate', `${m0.horiz} m/s`, '600 ÷ 125');
row('Top terminal elevation', `${m0.top} m`, '2400 + 250');
row('Riders per minute (k)', `${m0.k}`, '2400 ÷ 60');
row('Chairs per hour; seconds between chairs (full seats)', `${m0.chairsPerHour}; ${m0.gap} s`, '2400 ÷ 4; 3600 ÷ 600');

// Plan map (units of 100 m; origin = base lodge)
const MAP = { lodge: [0, 0], bottom: [-4, -1], top: [2, -1], patrol: [3, 4], pump: [-2, 3] };
for (const [k, p] of Object.entries(MAP)) row(`Map: ${k} (${p.join(', ')}) quadrant`, quad(p), 'sign of x and y');
row('Map distance bottom → top terminal', `${(MAP.top[0] - MAP.bottom[0]) * 100} m`, '(2 − (−4)) × 100');
// Towers on the profile: x = 60k, top on the cable line
const heights = [12, 14, 10, 13, 15, 18, 11, 16, 12];
const towers = heights.map((h, i) => { const x = 60 * (i + 1); const top = q(M.base).add(m0.m.mul(x)); return { n: i + 1, x, top: +top, h, ground: +top - h }; });
towers.forEach(t => { if (!q(t.top).int) bad.push('tower top not whole: T' + t.n); });
row('Tower tops (x, elevation)', towers.map(t => `T${t.n} (${t.x}, ${t.top})`).join('; '), 'E = 2400 + (5/12)x at x = 60, 120, …, 540');
row('Ground under each tower', towers.map(t => `T${t.n} ${t.ground}`).join('; '), 'tower top − tower height (heights fictional: ' + heights.join(', ') + ' m)');
const gIsLine = isLinear(towers.map(t => [t.x, t.ground]));
row('Do the ground points lie on one line?', gIsLine ? 'yes' : 'no', 'equal slopes between consecutive points?');
if (gIsLine) bad.push('ground should not be linear');
row('Tower-to-tower rise (60 m across)', `${m0.m.mul(60)} m`, '(5/12) × 60');

// ---- lesson questions: answers and traps ----
const L = [];
const add = (id, ans, traps = [], how = '') => { L.push([id, ans, traps, how]); trapCheck(id, ans, traps); };
add('map-origin', '(0, 0)', ['(0, 1)', '(1, 1)'], 'the origin');
add('map-quadrant', quad(MAP.pump), ['I', 'III', 'IV'], 'x < 0, y > 0');
add('map-read', '(3, 4)', ['(4, 3)'], 'patrol hut');
add('map-terminal', '(−4, −1)', ['(−1, −4)', '(4, 1)'], 'bottom terminal');
add('map-distance', 600, [6, 200], '(2 − (−4)) × 100 m');
add('map-scale', M.base + 5 * 50, [2405, M.base + 5 * 100], '2400 + 5 × 50');
add('map-scales', 'steeper (twice as steep as at equal scales)', ['less steep', 'the same'], '50 m per cm up vs 100 m per cm across');
add('kc-map-1', quad(MAP.top), ['I', 'III'], 'top terminal (2, −1)');
add('kc-map-2', '(0, −1)', ['(−1, 0)'], 'the line y = −1 meets the y-axis');
add('kc-map-3', '(300, 2500)', ['(3, 2)', '(2500, 300)'], '3 lines × 100 m, 2400 + 2 × 50');
add('tow-plot', '(60, 2425)', ['(2425, 60)'], 'T1');
add('tow-table', towers.slice(0, 4).map(t => `(${t.x}, ${t.top})`).join(' '), [], 'T1–T4');
add('tow-next', towers[5].top, [towers[5].top + 25], 'T6 = T5 + 25');
add('tow-pattern', 'a straight line, 25 m up for every 60 m across', ['60 m up for every 25 m across', 'a curve that gets steeper'], '');
add('tow-ground', 'no', ['yes'], 'consecutive ground slopes differ');
add('tow-top', 600, [540], '2400 + (5/12)x = 2650');
add('kc-tow-1', `(480, ${towers[7].top})`, [`(${towers[7].top}, 480)`], 'T8');
add('kc-tow-2', towers[2].top, [towers[2].top + 25], 'T3 = T2 + 25');
add('kc-tow-3', 'yes: 25 m higher every 60 m', ['no'], '');
add('gr-rise-run', 'rise 250, run 600', ['rise 600, run 250'], '2650 − 2400; 600 − 0');
const gs = slope([0, 2400], [600, 2650]); add('gr-slope', `${gs}`, ['12/5', '2.4'], 'rise ÷ run'); row('gr-slope', `${gs} (accept 0.417, tolerance 0.001)`, 'slope((0,2400),(600,2650))');
const g2 = slope([towers[1].x, towers[1].top], [towers[6].x, towers[6].top]); add('gr-two-towers', `${g2}`, [`${g2.neg()}`, '12/5'], 'T2 → T7'); row('gr-two-towers: T2 to T7', `${g2}`, `slope((${towers[1].x},${towers[1].top}),(${towers[6].x},${towers[6].top}))`);
add('gr-grade', dp(m0.grade, 1), [dp(m0.m, 3), dp(m0.perCable.mul(100), 1)], 'slope × 100 (traps: no ×100; rise ÷ inclined)'); row('gr-grade traps', `${dp(m0.m, 3)} (no ×100); ${dp(m0.perCable.mul(100), 1)} (rise ÷ inclined × 100)`, '');
add('gr-rate', +m0.climb, [+q(125).div(250), +M.v], '250 ÷ 125 (traps: 125 ÷ 250, cable speed)');
add('gr-sign', 'elevation rises moving away from the bottom terminal', ['elevation falls', 'the lift is speeding up'], '');
const colter = q(555).div(1455), disc = q(126).div(788), jordan = q(404).div(1450);
add('gr-compare', 'Colter', ['Disciples 8'], `555/1455 ≈ ${dp(colter, 3)} vs 126/788 ≈ ${dp(disc, 3)}`);
add('gr-compare-num', dp(colter.mul(100), 1), [dp(disc.mul(100), 1), dp(q(1455).div(555), 2)], 'Colter: m climbed per 100 m of cable');
row('Real lifts: climb per metre of cable (F1–F5)', [['Jordan 8', 404, 1450], ['Big Red Express', 554, 2463], ['Colter', 555, 1455], ['Disciples 8', 126, 788], ['Whiteway Quad', 118, 519], ['Burns Express', 59, 311]].map(([n, r, l]) => `${n} ${dp(q(r).div(l), 3)}`).join('; '), 'rise ÷ inclined length');
row('Real lifts: climb rate at full speed (F1–F5)', [['Jordan 8', 404, 1450, 6], ['Colter', 555, 1455, 5], ['Disciples 8', 126, 788, 5]].map(([n, r, l, v]) => `${n} ${dp(q(v).mul(r).div(l), 2)} m/s`).join('; '), 'speed × rise ÷ inclined length');
const k1 = slope([0, 2400], [300, 2525]); add('kc-gr-1', `${k1}`, ['12/5'], ''); add('kc-gr-2', 25, [0.25], '(1/4) × 100'); add('kc-gr-3', +m0.climb.mul(50), [25], '2 m/s × 50 s');
add('sg-up', kind([0, 2400], [600, 2650]), ['negative'], '');
const run = slope([0, 2650], [750, 2400]); add('sg-run', `${run}`, [`${run.neg()}`, '−3'], 'Ptarmigan Bowl'); row('sg-run: (0, 2650) → (750, 2400)', `${run} ≈ ${dp(run, 3)}; grade ${dp(run.mul(100), 1)} %`, 'slope');
add('sg-ramp', kind([600, 2650], [620, 2650]), ['undefined'], 'rise 0');
add('sg-tower', kind([300, towers[4].ground], [300, towers[4].top]), ['zero', `${towers[4].h}`], `T5 ground ${towers[4].ground} → top ${towers[4].top}`);
add('sg-why', 'run is 0, and dividing by 0 is undefined', ['slope is 0 because run is 0'], '');
add('sg-direction', 'down', ['up'], 'negative slope');
const segs = { A: [[0, 2400], [600, 2650]], B: [[0, 2650], [750, 2400]], C: [[600, 2650], [620, 2650]], D: [[300, towers[4].ground], [300, towers[4].top]], E: [[200, 2500], [400, 2450]] };
const neg = Object.entries(segs).filter(([, s]) => kind(...s) === 'negative').map(([k]) => k).join(', ');
add('sg-sort', neg, ['A, B', 'B'], Object.entries(segs).map(([k, s]) => `${k} ${kind(...s)}`).join('; ')); row('sg-sort segments', Object.entries(segs).map(([k, s]) => `${k} ${kind(...s)}`).join('; '), 'kind(p1, p2)');
add('kc-sg-1', kind([-2, 3], [4, 3]), ['undefined'], ''); add('kc-sg-2', kind([5, 1], [5, 7]), ['zero'], '');
const kc3 = slope([100, 2600], [400, 2500]); add('kc-sg-3', `${kc3}`, [`${kc3.neg()}`], '');
const tab = [0, 25, 50, 75, 100, 125].map(t => [t, +M.v.mul(t)]);
row('ln-table: distance along the cable', tab.map(p => `t ${p[0]} → ${p[1]} m`).join('; '), 'd = 5.2t');
add('ln-table', '130, 260, 520', ['125, 250, 500'], 'd = 5.2t at 25, 50, 100');
const tA = [[0, 0], [25, 130], [50, 260], [75, 390]], tB = [[0, 0], [10, 20], [20, 60], [30, 112]], tC = [[0, 12], [1, 20], [2, 24], [3, 26]];
const lin = [['A', tA], ['B', tB], ['C', tC]].filter(([, t]) => isLinear(t)).map(([k]) => k);
add('ln-which', lin.join(), ['B', 'C'], 'constant differences'); if (lin.length !== 1) bad.push('ln-which needs exactly one linear table');
add('ln-eq', 'E = 2t + 2400', ['E = 2t', 'E = 2400t + 2'], 'start 2400, rate 2');
add('ln-match', 'a line through (0, 2400) with slope 2', ['through (0, 0) with slope 2', 'through (0, 2400) with slope 5.2'], '');
const jt = q(1450).div(6), jdiff = q(270).sub(jt);
add('ln-real', dp(jdiff, 1), [0.5, dp(jt, 1)], `4.5 min = 270 s; 1450 ÷ 6 = ${dp(jt, 2)} s`); row('ln-real: Jordan 8', `full-speed time ${dp(jt, 2)} s ≈ ${dp(jt.div(60), 2)} min; published 270 s; difference ${dp(jdiff, 1)} s`, 'F1, F7');
add('kc-ln-1', +isLinear([[0, 2400], [30, 2460]]), [30], '60 ÷ 30'); add('kc-ln-2', isLinear([[0, 5], [1, 8], [2, 11], [3, 15]]) ? 'yes' : 'no', ['yes'], 'differences 3, 3, 4'); add('kc-ln-3', 2400 + 2 * 100, [200], '2400 + 2 × 100');
add('pr-k', +m0.k, [2400, 600], '2400 ÷ 60'); add('pr-eq', 'R = 40m', ['R = 2400m'], ''); add('pr-use', 40 * 15, [2400 * 15], '40 × 15');
add('pr-test', 'no: it doesn’t start at 0', ['yes: it’s a straight line'], 'E(0) = 2400');
const props = { d: [[0, 0], [10, 52], [20, 104]], h: [[0, 0], [10, 20], [20, 40]], R: [[0, 0], [1, 40], [2, 80]], E: [[0, 2400], [10, 2420], [20, 2440]] };
const propsYes = Object.entries(props).filter(([, r]) => isProp(r)).map(([k]) => k).join(', ');
add('pr-which', propsYes, ['d, h, R, E', 'E'], 'through the origin with a constant ratio'); row('pr-which: proportional?', Object.entries(props).map(([k, r]) => `${k} ${isProp(r) ? 'k = ' + isProp(r) : 'no'}`).join('; '), 'isProp');
const tk = [[2, 80], [5, 200], [8, 320]]; add('pr-k-table', +isProp(tk), [2], 'y ÷ x in every row');
add('pr-gap', +m0.gap, [+q(3600).div(2400)], '3600 ÷ (2400 ÷ 4)');
add('pr-point', '40 riders in the first minute (the unit rate)', ['40 minutes for 1 rider'], '');
add('kc-pr-1', 1800 / 60, [1800], ''); add('kc-pr-2', isProp([[0, 0], [2, 10], [4, 20]]) ? 'yes' : 'no', ['no'], ''); add('kc-pr-3', 40 * 12, [52], '');
L.forEach(([id, a, t, how]) => row(id, String(a), (how || '') + (t.length ? ` · traps: ${t.join(' / ')}` : '')));

// ---- final certification: four rounds, same twelve items ----
const R = {
  A: { name: 'Cirque Quad', base: 1950, rise: 140, run: 480, incl: 500, v: F(5), cap: 1800, seats: 4, P: [-3, -2], step: 20, dx: 60, plotX: 240, down: [560], seg: 'undefined' },
  B: { name: 'Ridge Six', base: 2100, rise: 120, run: 350, incl: 370, v: F(37, 10), cap: 2400, seats: 6, P: [4, -3], step: 30, dx: 70, plotX: 140, down: [600], seg: 'zero' },
  C: { name: 'Bowl Express', base: 1600, rise: 180, run: 800, incl: 820, v: F(41, 10), cap: 3000, seats: 6, P: [-1, 5], step: 45, dx: 80, plotX: 320, down: [540], seg: 'negative' },
  D: { name: 'Summit Spur', base: 2250, rise: 110, run: 600, incl: 610, v: F(61, 20), cap: 1500, seats: 4, P: [5, 2], step: 22, dx: 60, plotX: 300, down: [275], seg: 'positive' },
};
const SEG = { undefined: b => [[300, b + 40], [300, b + 52]], zero: b => [[350, b + 120], [365, b + 120]], negative: b => [[100, b + 150], [400, b + 90]], positive: b => [[0, b], [200, b + 45]] };
for (const [r, P] of Object.entries(R)) {
  const k = model(P);
  if (P.rise ** 2 + P.run ** 2 !== P.incl ** 2) bad.push(`round ${r}: inconsistent triangle`);
  if (!k.T.int || !k.climb.mul(100).int) bad.push(`round ${r}: unclean time or climb`);
  if (+k.perCable > 0.412 || +k.perCable < 0.156 || +P.v < 3 || +P.v > 6 || P.cap < 1420 || P.cap > 4000) bad.push(`round ${r}: outside the real ranges (F6)`);
  const plotE = q(P.base).add(k.m.mul(P.plotX)); if (!plotE.mul(2).int) bad.push(`round ${r}: plot point not clean`);
  const top = P.base + P.rise, lines = P.rise / P.step; if (!Number.isInteger(lines)) bad.push(`round ${r}: scale lines not whole`);
  const down = slope([0, top], [P.down[0], P.base]);
  const seg = SEG[P.seg](P.base), segKind = kind(...seg); if (segKind !== P.seg) bad.push(`round ${r}: f-classify segment is ${segKind}`);
  const linT = [0, 20, 40, 60].map(t => [t, +P.v.mul(t)]);
  const items = [
    ['f-quad', `(${P.P.join(', ')}) → ${quad(P.P)}`],
    ['f-scale', `${lines} lines × ${P.step} m above ${P.base} → ${top} m`],
    ['f-plot', `(${P.plotX}, ${+plotE})`],
    ['f-pattern', `${+k.m.mul(P.dx)} m per ${P.dx} m across`],
    ['f-slope', `${k.m} ≈ ${dp(k.m, 3)}`],
    ['f-grade', `${dp(k.grade, 1)} %`],
    ['f-classify', `(${seg[0].join(', ')}) → (${seg[1].join(', ')}): ${segKind}`],
    ['f-sign', `(0, ${top}) → (${P.down[0]}, ${P.base}): ${down}`],
    ['f-linear', `table ${linT.map(p => p.join('→')).join(', ')}: rate ${P.v} m/s`],
    ['f-notlinear', 'the constant-speed table (position varies by round)'],
    ['f-k', `${P.cap} per hour → k = ${k.k} riders per minute`],
    ['f-prop', `not proportional: elevation E = ${P.base} + ${k.climb}t`],
  ];
  row(`**Round ${r}: ${P.name}** (fictional)`, `rise ${P.rise}, run ${P.run}, inclined ${P.incl} m; ${P.v} m/s; ${k.T} s; climb ${k.climb} m/s; ${P.cap} riders/h; climb per cable m ${dp(k.perCable, 3)}`, 'model(round)');
  items.forEach(([id, v]) => row(`${r} · ${id}`, v, ''));
  trapCheck(`${r} f-slope`, `${k.m}`, [`${q(P.run).div(P.rise)}`]);
  trapCheck(`${r} f-grade`, dp(k.grade, 1), [dp(k.m, 3), dp(k.perCable.mul(100), 1)]);
  trapCheck(`${r} f-sign`, `${down}`, [`${down.neg()}`]);
  trapCheck(`${r} f-k`, +k.k, [P.cap]);
}
console.log('| Item | Value | How it was computed |\n|---|---|---|\n' + out.join('\n'));
console.log(`\nChecks: ${bad.length ? 'PROBLEMS\n- ' + bad.join('\n- ') : 'all passed (no trap equals its answer; every multiple-choice item has exactly one right option by construction; every round is clean and inside the real ranges of F6)'}`);
process.exit(bad.length ? 1 : 0);
```

The implementer's `scripts/test-lift-line.mjs` must recompute every value independently, not by importing this script (B7).

## A11. Sources

From the approved brief (`curriculum/ski-research/ski-algebra-1-u3-linear-relationships.md`):
- **F1–F6:** Doppelmayr Group Yearbook 2023, https://www.doppelmayr.com/wp-content/uploads/2023/04/Jahrbuch_2023_Innenseiten_RZ_2_EN_RGB_Einzelseiten.pdf. Jordan 8, Big Red Express, Colter, Disciples 8, Whiteway Quad and Burns Express, and the ranges across all 34 detachable chairlifts.
- **F7:** Sunday River, Signature Lifts, https://www.sundayriver.com/the-mountain/signature-lifts.
- **F8:** USDA Forest Service, 2009 Master Development Plan appendix, https://www.fs.usda.gov/media/233337.
- **F9:** O*NET 39-3091.00, https://www.onetonline.org/link/summary/39-3091.00.
- **F10:** Lutsen Mountains, Lift Technician listing, https://www.lutsen.com/employment/lift-technician-1.

Standards: the Common Core pages linked in A2 (6/NS, 7/RP, 8/EE, 8/F, HSF/IF, HSF/LE). Open textbook: OpenStax Elementary Algebra 2e, "Understand slope of a line", https://openstax.org/books/elementary-algebra-2e/pages/4-4-understand-slope-of-a-line (the same reference Map the Line cites).

The runner-up's facts (F11–F15) aren't used.

---

# PART B: IMPLEMENTATION REQUIREMENTS

## B1. Placement

- **Lab id and route:** `lift-line`, at `learning-lab/lift-line/`. Labs of every sport live in `learning-lab/` (`product-specs/multiSportPlatform.md` D4).
- **Activity:** in `content/classes/activities.mjs`, with:
  - `sport: 'ski'`
  - `type: 'lab'`
  - home topic `alg1.slope-and-rate-of-change`
  - skills: all 19 in A2
  - `tracking.gameId: 'lift-line'`
- **Mission routes:**

  | Topic | Route |
  |---|---|
  | `alg1.coordinate-plane` | `#map` |
  | `alg1.graphing-ordered-pairs` | `#towers` |
  | `alg1.slope-and-rate-of-change` | `#grade` |
  | `alg1.positive-and-negative-slope` | `#signs` |
  | `alg1.linear-relationships` | `#speed` |
  | `alg1.proportional-relationships` | `#capacity` |

  Each goes in the activity's `stages`.
- **Where it's listed:**
  - first on the six Ski topic pages (`ski/classes/algebra-1/<topic>/`)
  - under "Also in Skiing" on the MTB topic pages, as every other sport's activity is
  - Algebra 1 Unit 3 on the Ski course page no longer says "Coming to Mathlete Ski"
- **Replaces nothing.** Map the Line stays the MTB lab for this unit.
- **Back link:** the lab's `main.js` accepts `?from=` for `ski/classes/…`, `classes/…` and `teacher-curriculum/…`, the same rule as the other math labs, which check-site tests. With no `from`, Exit goes to `ski/classes/algebra-1/slope-and-rate-of-change/`.

## B2. Reuse

- **The shell:** the mission shell (`lesson-kit/missions.js`, `mountMissions`), with six missions, the final with rounds A–D, the extension (the proposal sheet) and the report.
- **Questions:** `ask.js` types `choice`, `multi`, `number`, `fields` and `line` (for `ln-eq` and `pr-eq`, checked by `equation.js`).
- **Exact math:** `frac.js` for every slope, rate and ratio.
- **Graphs:** `plot.js` for the profile, the ride graphs and the capacity graph.
- **Shared components:** `controls.js` for sliders, and the shared Math Workbench, predict, tutor and report components.
- **New in the kit (needs the owner's sign-off in the implementation report, per the implement skill):**
  1. **`lesson-kit/line.js`:** pure, exact slope helpers with no lab names.
     - `slopeBetween(p1, p2)` returns a `Frac` or `null` for vertical
     - `slopeKind(p1, p2)` returns positive, negative, zero, undefined or none
     - `gradePercent(m)`
     - `tableRate(rows)` returns the common rate or `null` (non-linear)
     - `proportionalK(rows)` returns k or `null`
     
     Map the Line has similar helpers in its own `logic/slope.js`. It isn't refactored here (B8).
  2. **A `points` question type** in `ask.js` (plot ordered pairs on a grid):
     - pointer: tap a grid point
     - keyboard: arrow keys move a cursor and Enter places or removes a point
     - checked exactly against the model's coordinates, within half a gridline
     - announces each placed point
     
     If the implementer prefers to keep it in the lab for this first use, the report says why.
- **Look:** follow Carve Lab and the Ski styling (`body.lab--ski` in `css/lab.css`) for the palette. The lab's CSS is scoped under `.lift`.

## B3. Interactive activity requirements

| Interactive | Controls (keyboard alternative) | Updates live | Computed from the model | Presets | Graded? | Reduced motion |
|---|---|---|---|---|---|---|
| L1 map and profile reader | cursor by pointer or arrow keys; a scale toggle (50 / 100 m per square up) | coordinates, quadrant name, (distance, elevation) | landmark positions, the scale's effect on the drawn line | the five landmarks | no | no animation |
| L2 survey plot | `points` question; a "show ground" toggle | plotted points, ground points | tower tops and ground (A10) | T1–T9 | yes (`tow-plot`, `tow-table`, `kc-tow-1`) | none |
| L3 slope triangle | drag two points, or choose two towers from a list | rise, run, fraction, decimal, grade | `line.js` slope of the model's points | terminals; T2 → T7 | no | the triangle redraws without transition |
| L3 real-lift comparison | none (a chart with a table alternative) | — | climb per metre of cable from F1–F5's published numbers | — | no | — |
| L4 sorting board | select a kind per segment (radio group); drag is an extra | the rise ÷ run working per segment | `slopeKind` | the five segments | yes (`sg-sort`) | none |
| L5 ride | time slider 0–125 s (arrow keys, steps of 5 s); a "real ride" toggle | chair position, table rows, d–t and E–t graphs | d = 5.2t, E = 2400 + 2t; the slowdown table is the fictional one in `ln-which` B, labelled | t = 0, 25, 50, 100, 125 | no | the chair jumps to each position |
| L6 capacity planner | minutes slider 0–60 | riders, chairs, R–m graph | R = 40m, chairs = 10 per minute | 1, 5, 15, 60 min | no | none |

The drawing never decides a result: every graded answer is checked against the model's numbers, not pixels.

## B4. Progress, XP and reporting

- **Question kinds:** `lift-line:<id>` for every A7 id, including the final's `f-*` items. Each is mapped to the A2 skill of its lesson; the final items map to their topic's skills.
- **Practice:** generated sheets get a question key so they count as new questions (the shell's practice).
- **The final:** `lift-line.final` in `supabase/rewards.sql`, with `reward_activities` row `lift-line` (type lab, course `alg1`, session).
- **SQL to re-run:** `supabase/curriculum.sql` (question kinds → skills), `supabase/catalog.sql` (the activity requires `sport.ski`) and `supabase/rewards.sql`.
- **The report:**
  - accuracy by lesson
  - slips by the A8 misconception groups (coordinates, slope arithmetic, slope meaning, rates, proportionality)
  - written work (`sg-why`)
  - buttons to revisit each mission

## B5. Visual and accessibility requirements

- **Art:** original SVG only. The mountain map (plan view), the lift profile with towers and the unequal scales labelled, and a chair on the cable. No photos are needed. If the owner adds ski photos, record their licensing, and none may show a real resort or brand as Ptarmigan Ridge.
- **Real lifts** appear only in the comparison panels, each with its name, resort and "real installation" label, and its source in the board's references.
- **Ski Algebra 1's course cover is still missing** (Step 2 of the multi-sport spec). It isn't part of this lab.
- **The framework's checklist** (§5) applies in full. Charts have a screen-reader description and a table. Positive, negative, zero and undefined are shown by words and marks (↗ ↘ → ↑), not colour alone.

## B6. Disclaimers to enforce

`scripts/check-site.mjs` must check that the lab's source contains these exact strings:
1. `Ptarmigan Ridge, the Summit Express and every number about them are fictional, modeled on published specifications of real lifts.`
2. `Real lifts named here are cited as examples, and Mathlete has no affiliation with any resort or manufacturer.`
3. `This is a simplified model. A real lift's cable sags between towers, chairs slow down in the terminals and loading isn't perfectly steady, so real ride times and capacities differ.`
4. `Nothing in this lesson is a lift design, an operating rule or a judgment about whether a lift, slope or condition is safe.`
5. `A run's steepness here is a math example, not a trail rating or a guide to what you should ski.`

Strings 1 to 4 appear on the opening screen and the proposal sheet. Strings 3 and 4 also appear in Lessons 3 and 5. String 5 appears in Lesson 4 wherever the run is shown.

## B7. Acceptance criteria

1. **The tests, `scripts/test-lift-line.mjs`,** recompute every A10 value independently with the kit. They also check every question of every practice sheet (a large seeded sample) and every final round:
   - each question is well-formed and accepts its own answer
   - no trap equals its answer
   - every multiple-choice item has exactly one right option
   - every misconception code is named in A8
   - every round stays inside the F6 ranges
2. Every one of the 19 skills is practised: `questionKinds()` covers each, and the activity's `tracking` maps them.
3. The six Ski topic pages list Lift Line first and open the right mission. The Ski course page no longer marks Unit 3 "Coming to Mathlete Ski".
4. The MTB topic pages list it under "Also in Skiing", and Map the Line is unchanged.
5. The lab requires `sport.ski` in `catalog.sql`.
6. A school without Ski sees the "isn't part of the plan" note on the Ski pages.
7. Every interactive computes from the model, and nothing is typed in. The L5 slowdown table is labelled fictional.
8. The disclaimers in B6 are present, and check-site enforces them.
9. Everything works by keyboard, including plotting points.
10. Feedback is announced, and charts have tables.
11. Reduced motion is respected.
12. At 390 px there's no sideways scroll, and touch targets are ≥ 44 px.
13. `node scripts/check-site.mjs` and every offline suite pass.
14. A browser run-through is done as a student, or recorded as not run: every mission, wrong and right answers, a reload, the final at 10 of 12 and the proposal sheet.

## B8. Non-goals

- Not a lift design tool, not an operating or safety guide, and not a trail-rating or "what to ski" guide.
- No claim about any real resort's lift lines, waits or operations beyond the published figures in F1–F7.
- No Pythagorean theorem: the inclined length is given.
- No refactor of Map the Line or its slope helpers.
- No new XP system, no AI grading and no mastery claims.
- No Snow Desk (the runner-up) content.
