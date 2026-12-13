---
slug: physics-u2-kinematics
sport: mtb
stage: spec
status: approved
approved_by: owner
approved_on: 2026-12-13
approval_note: 'Approved in chat (Gate B): "I approve", in answer to "Do you approve the Frame by Frame three-level addendum (Gate B), with or without changes to the four choices above?". Approved as written; the four open questions keep their drafted defaults: the Engineer bench optional at every level, Unit 2 only (Units 4–7 in their own addenda later), default level Apply, badge Lead Analyst.'
previous: lesson-specifications/approved/physics/physics-u2-kinematics.md
---

# Spec addendum 1: Frame by Frame at three levels (Explore, Apply, Engineer)

**Mathlete MTB · Physics · Unit 2: Kinematics: The Science of Motion** · lab `learning-lab/frame-by-frame/` (id `frame-by-frame`)

> **What this is.** The owner asked (2026-12-13) for harder curriculum in Unit 2, with the whole unit matched to the **Explore, Apply and Engineer** levels. Frame by Frame was specified with the blueprint's Foundation, Application and Challenge question levels. It has no level switch and nothing past its Challenge items, and those are core items every student does.
>
> This addendum **adds to** the approved spec (`physics-u2-kinematics.md`); it doesn't replace it. Everything not mentioned here stays as specified and built, including the 2026-12-08 review fixes.
>
> **What's being added:**
> 1. **The three levels, by name.** Foundation, Application and Challenge become **Explore, Apply and Engineer** on every question in the unit. The stored values (beginner, intermediate, advanced) don't change, so no saved progress moves.
> 2. **A level switch** on the mission shell, the way Intro to Physics and Newton's Laws already work: the student picks Explore, Apply or Engineer at the start and can change it any time. **The level changes support and depth, never the core lesson, its badge or the final** (Newton's Laws spec §11: "without changing the underlying lesson content").
> 3. **Explore support in every lesson:** an "In plain words" panel with the lesson's key words, open at Explore.
> 4. **Engineer depth in every lesson:** a "Go deeper" panel (open at Engineer) and an **Engineer bench** of 4 to 6 harder problems: **23 new graded items** across the five lessons.
> 5. **An Engineer challenge** at the end of the unit: **Clip 03**, one new run solved from its frames to its stop. It has 8 graded parts and a written model critique. It's the "unit challenge" of `product-specs/PhysicsCourse.md` §6: "a more difficult mountain biking problem requiring students to combine multiple concepts".
> 6. **A new badge, Lead Analyst,** for finishing all five Engineer benches and the challenge, and an **Engineer page on the Run Report**.
>
> **What makes Engineer harder (not just more):** the Engineer items ask students to do what the core items do for them:
> - judge measurement uncertainty and the method's own error
> - work in a moving reference frame
> - read acceleration straight from position data
> - handle a non-constant acceleration
> - choose between two roots of a quadratic
> - resolve a vector along a tilted axis
> - run a projectile problem backwards, from data to the launch
> - chain all five lessons in one new problem
>
> **No new real-world claims.** Every new scenario is a plain hypothetical inside the lab's fictional park, with classroom numbers: Clip 02, Clip 03, the cable camera, the camera drone, the 0.40 s reaction time and the brakes that take 0.50 s to bite. The brief's facts (F1–F11) are used only as the approved spec already uses them. Every number below was computed by a Node script that imports the lab's `logic/model.js` and the kit's `kinematics.js`, `vec.js` and `quantity.js` (A10).
>
> **Authoring decisions** (the owner can overrule any at Gate B; see "Open questions" at the end):
> - **The Engineer bench is optional at every level,** and open by default only at Engineer. An Explore student can still try it, and an Engineer student still does every core item. The core badges, the final's 12-of-15 pass mark and **Ride-Data Analyst** are unchanged.
> - **The default level is Apply,** which matches the lab as built today.
> - **This addendum covers Unit 2 only.** It also builds the level switch into the kit (B2), so the same pattern can be added to Units 4–7 in their own addenda.

---

# PART A: EDUCATIONAL CONTENT

## A1. Metadata (changes only)

| Field | Was | Now |
|---|---|---|
| Levels | Foundation · Application · Challenge (stored as beginner, intermediate, advanced) | **Explore · Apply · Engineer** (stored as beginner, intermediate, advanced, unchanged) |
| Student level choice | none | Explore, Apply or Engineer; default Apply; changeable any time |
| Artifact | Run Report (one page) | Run Report, plus an **Engineer page** when the challenge is done |
| Estimated time | about 3½ hours | about 3½ hours at Explore and Apply; **about 5¼ hours with every Engineer bench and the challenge** (A9a) |

**What each level means in this unit** (after Newton's Laws §11 and `PhysicsCourse.md` §6):

| Level | For | What the student gets |
|---|---|---|
| **Explore** | New to physics | The whole lesson, with "In plain words" and its key words open in every lesson. Engineer content stays folded. |
| **Apply** | Standard high-school physics | The lesson as built today. Both extra panels are folded but can be opened. |
| **Engineer** | Wants more mathematical depth | The whole lesson, with "Go deeper" and the Engineer bench open in every lesson, then the Engineer challenge. |

Every core question keeps its level tag, now under the new name. The 11 core items tagged Challenge are now tagged **Engineer**: `m-roundtrip`, `g-sketch`, `c-tower`, `c-multi-d`, `v-sum-mag`, `v-sum-angle`, `v-dv`, `p-angle`, `p-land-x`, `p-land-y` and `f-c-multi`. They stay core and required for everyone. The tag shows how hard an item is; it doesn't make the item optional.

## A2. Learning objectives

**No new skills.** Every new item practises one of the unit's 22 existing skills, deeper. The table shows where the Engineer items go; every lesson's skills keep their approved wording.

| Lesson | Skill id | Engineer items |
|---|---|---|
| 1 | `instantaneous-velocity` | `e-m-fwd` |
| 1 | `average-velocity` | `e-m-range`, `e-m-spread30` |
| 1 | `reference-frames` | `e-m-cable` |
| 2 | `read-xt` | `e-g-mvt`, `e-g-second-diff` |
| 2 | `area-displacement` | `e-g-bite-v`, `e-g-bite-t` (area under an a–t graph) |
| 3 | `stopping-distance` | `e-c-react`, `e-c-react2`, `e-c-zone` |
| 3 | `kinematic-equations` | `e-c-quad` |
| 3 | `free-fall` | `e-c-g-unc` |
| 4 | `add-vectors` | `e-v-drone`, `e-v-avg-acc` |
| 4 | `resultant` | `e-v-touch` |
| 4 | `components` | `e-v-perp` |
| 5 | `components` | `e-p-inv-vy`, `e-p-inv-v` |
| 5 | `predict-landing` | `e-p-inv-land` |
| 5 | `launch-variables` | `e-p-60`, `e-p-max` |
| 5 | `independence` | `e-p-drag` (written) |
| All | (the challenge) | `ch-acc` → `ch-stop`, `ch-write` |

**Standards:** unchanged (A2 of the approved spec). The Engineer items go deeper into the same AP Physics 1 Unit 1 content and the same Common Core tags. `e-c-quad` uses the quadratic formula exactly as the approved `p-land-x` does. No new code is claimed.

## A3. Prerequisite knowledge (Engineer only)

| Needed | Taught in | How the Engineer bench helps a student who lacks it |
|---|---|---|
| The quadratic formula, and choosing a root | Algebra 1 Unit 8 (Pump Track Architect) | `e-c-quad`'s hints set up a, b and c, and "Go deeper" in Lesson 3 explains why one root is thrown away. |
| Percent and range of a measurement | Physics Unit 1 (`phys1.scientific-measurement`; no lab yet) | Lesson 1's "Go deeper" works the ±1 frame range once before `e-m-range`. |
| Sine and cosine on a tilted axis | Geometry Unit 3 (Panel Point); Physics Unit 3 inclines (Newton's Laws) | Lesson 4's "Go deeper" draws the landing slope's axes, and `e-v-perp`'s hints use the angle between the velocity and the slope, so no new formula is needed. |

## A6. Teaching sequence: what changes in each lesson

**Placement in every lesson:**
- "In plain words" sits right after the objectives.
- "Go deeper" sits right after the worked example.
- The Engineer bench comes after independent practice and before the completion badge, as a card titled "Engineer bench (optional)".

The bench's own short worked step is the first paragraph of "Go deeper".

### Lesson 1: Frame Count

**In plain words (Explore):**
- Frames are a clock: time = frames ÷ 240.
- Distance is how far you went; displacement is where you ended up, with a sign.
- Average velocity = displacement ÷ time; average speed = distance ÷ time.
- Instantaneous velocity is the speed and direction at one moment, like a speedometer.
- Acceleration = change in velocity ÷ time. Slowing down while moving forward gives a negative acceleration.
- **Key words:** frame rate, position, distance, displacement, speed, velocity, acceleration, reference frame.

**Go deeper (Engineer):**
- **Every measurement has a range.** A crossing is read to the nearest frame, so "96 frames" could be 95 to 97. The gate speed is then somewhere from 3.0 ÷ (97/240) to 3.0 ÷ (95/240). Film slower and each frame is a bigger slice of time, so the range grows.
- **Centred beats forward.** With constant acceleration, an average over an interval *centred* on an instant gives that instant's velocity exactly. An interval that starts at the instant (a forward difference) overshoots by ½aΔt. This is why `m-inst` used the frames on both sides.
- **Velocity depends on who's watching.** A camera moving alongside sees the rider's velocity minus its own. Relative velocity = v_rider − v_camera.

**Engineer bench:** `e-m-range`, `e-m-spread30`, `e-m-fwd`, `e-m-centred`, `e-m-cable` (A7).

### Lesson 2: The Graphs

**In plain words (Explore):**
- On an x–t graph, steeper means faster.
- On a v–t graph, the height is the velocity, the slope is the acceleration, and the area is the displacement.
- A level line on v–t means a steady speed.
- **Key words:** slope, tangent, chord, area under a graph, x–t, v–t, a–t.

**Go deeper (Engineer):**
- **Acceleration straight from positions.** Take three frames equally spaced by Δt, with positions s₁, s₂ and s₃. The change in the changes, (s₃ − 2s₂ + s₁) ÷ Δt², is the acceleration. It's the slope of the slope, from data alone.
- **Somewhere, the instant equals the average.** If the velocity changes smoothly, there's a moment when the instantaneous velocity equals the average velocity over the whole interval. On a v–t graph, that's where the line crosses the average's height.
- **Area under a–t is the change in velocity.** Real brakes take a moment to bite, so a doesn't jump straight to its full value. Split the a–t area into a triangle and a rectangle, just as with v–t.

**Engineer bench:** `e-g-mvt`, `e-g-second-diff`, `e-g-bite-v`, `e-g-bite-t` (A7).

### Lesson 3: Speed Up, Slow Down

**In plain words (Explore):**
- With steady acceleration, four equations link distance, starting speed, final speed, acceleration and time. Pick the one that leaves out what you don't know.
- Stopping distance is v² ÷ 2a, so twice the speed needs four times the room.
- Dropped things speed up downward at 9.8 m/s² in the model.
- **Key words:** constant acceleration, kinematic equation, stopping distance, free fall, g.

**Go deeper (Engineer):**
- **Reaction distance.** Before the brakes go on, the rider travels at full speed for the reaction time: d = v·t_r + v²/2a. The first part grows with v and the second with v², so doubling the speed multiplies the total by between 2 and 4. The 0.40 s used here is a classroom number for this lab, not a measured human reaction time.
- **Two roots, one answer.** Δx = v₀t + ½at² is a quadratic in t. When you solve it, one root can describe a time the model doesn't cover (after the rider has stopped, the equation would run them backwards). Keep the root that fits the motion.
- **How sure is g?** The glove's 120 frames could be 119 or 121. Since g = 2h/t², a small error in t makes about twice the percentage error in g.

**Engineer bench:** `e-c-react`, `e-c-react2`, `e-c-zone`, `e-c-quad`, `e-c-g-unc` (A7).

### Lesson 4: Arrows

**In plain words (Explore):**
- A scalar is just a size. A vector is a size and a direction, drawn as an arrow.
- Any arrow splits into "across" and "up or down".
- Add arrows tip to tail, or add their across parts and their up parts.
- **Key words:** scalar, vector, magnitude, direction, component, resultant.

**Go deeper (Engineer):**
- **Relative velocity in 2-D.** Subtract the watcher's velocity from the rider's, component by component. A camera drone flying level at the rider's vₓ sees no across motion at all, only the up-and-down part.
- **Average acceleration is a vector too.** a_avg = Δv ÷ Δt. Over the flight, Δv points straight down.
- **Components along a tilted axis.** Turn your axes to line up with the landing slope. The velocity's part *along* the slope is the speed × cos(angle between them), and its part *into* the slope is the speed × sin(that angle). The same speed can hit a slope much more gently than a flat landing. This is physics, not advice on building landings (disclaimer 2).

**Engineer bench:** `e-v-drone`, `e-v-avg-acc`, `e-v-touch`, `e-v-perp` (A7).

### Lesson 5: Air Time

**In plain words (Explore):**
- In the air, across and up-and-down happen separately: steady across, and up-and-down like a dropped glove.
- Up takes as long as down (to the same height).
- More speed means much more distance.
- **Key words:** projectile, takeoff angle, airtime, peak, range, touchdown.

**Go deeper (Engineer):**
- **Run it backwards.** If the frames show *when* the rider peaks, v_y = g·t_peak, and the angle of the lip gives the speed: v = v_y ÷ sin θ. That's how an analyst gets a takeoff speed from a clip with no speed gun.
- **The range formula has a maximum.** At lip height, R = v² sin 2θ / g, largest at 45° in the model. Real riders and real jumps don't follow it: Jump Lab's angle slider stops at 35°, and this is physics, not advice on speed or angle (disclaimer 2).
- **When the model breaks.** Air resistance pushes against the velocity. It slows the across motion, lowers the peak, and makes the way down steeper than the way up, so the real path isn't a perfect parabola.

**Engineer bench:** `e-p-inv-vy`, `e-p-inv-v`, `e-p-inv-land`, `e-p-60`, `e-p-max`, `e-p-drag` (A7).

### The Engineer challenge: Clip 03 (after Lesson 5, before the final)

1. **Hook:** "Avery hands over Clip 03, a different rider on the same tabletop, taking a 25° side lip. 'No speed gun, no gates, just the frames. Can you take this run from the first frame to the stop?'"
2. **Given on screen** (all fictional, 240 frames per second):
   - drop-in frame table: frame 480 at s = 4.00 m, frame 600 at s = 6.25 m, frame 720 at s = 9.00 m, from rest at frame 0
   - the drop-in lasts 4.0 s, then a level run-in at steady speed to the lip (A4)
   - lip 25° above horizontal; the same landing as Clip 01: knuckle 4.5 m out, slope dropping 1 m for every 2 m across
   - after the landing, Avery's frames show the rider rolling along the flat run-out at 8.0 m/s. The rider reacts for 0.40 s, then brakes at a steady 5.0 m/s².
3. **Parts:** `ch-acc`, `ch-takeoff`, `ch-vx`, `ch-vy`, `ch-peak`, `ch-land`, `ch-touch-speed`, `ch-stop`, then `ch-write`.
4. **Completion:** with all five benches, badge **Lead Analyst**.

## A7. New questions

The rules of the approved A7 apply to every row:
- units are typed
- ±1% windows (at least ±0.01); three significant figures where the answer isn't exact
- signs where a direction is named
- every trap outside the answer's window (A10)

Level is **Engineer** (stored `advanced`) for every row. Every figure an item refers to is on screen with it.

### Lesson 1: Frame Count (Engineer bench)

| ID | Skill | Type | Prompt | Answer | Hints (1 → 3) | Solution | Traps (value → code → feedback) |
|---|---|---|---|---|---|---|---|
| `e-m-range` | average-velocity | two numbers | Each gate crossing is read to the nearest frame, so the 96-frame count could really be 95 or 97. What gate speeds do 95 and 97 frames give? (three significant figures) | 7.58 m/s (95 frames); 7.42 m/s (97 frames) | 1. Turn each count into seconds. 2. 95 ÷ 240 and 97 ÷ 240. 3. 3.0 m ÷ each time. | 3.0 ÷ (95/240) ≈ 7.58 m/s; 3.0 ÷ (97/240) ≈ 7.42 m/s. The true speed is somewhere in between. | 7.5 → `nominal-only` → "That's the 96-frame value. Use 95 and 97." |
| `e-m-spread30` | average-velocity | number | Suppose the same run were filmed at 30 frames per second. The gates would be 12 frames apart, and the count could be 11 or 13. How far apart are the two speed estimates now (largest − smallest)? | 1.26 m/s | 1. 11/30 s and 13/30 s. 2. 3.0 ÷ each: 8.18 and 6.92. 3. Subtract. | 8.18 − 6.92 ≈ 1.26 m/s, about 8 times the 0.156 m/s spread at 240 fps. That's why video analysis films fast. | 0.156 → `fps-ignored` → "That's the spread at 240 fps. Redo it with 30 frames per second." · 0.682 → `one-side` → "That's only one side of 7.5. Subtract the slow estimate from the fast one." |
| `e-m-fwd` | instantaneous-velocity | number | Estimate the velocity at frame 480 using only frame 480 (s = 5.00 m) and frame 504 (s = 5.5125 m): a *forward* difference. | 5.13 m/s (5.125) | 1. Δs over Δt. 2. Δs = 0.5125 m. 3. Δt = 24 frames = 0.10 s. | 0.5125 ÷ 0.10 = 5.125 m/s. It overshoots the true 5.0 m/s by ½aΔt = ½(2.5)(0.10) = 0.125 m/s. | 5.0 → `centred-answer` → "That's the centred estimate. Use only frames 480 and 504." · 2.63 → `position-over-time` → "Use the change in position over the change in time." · 0.513 → `no-divide-dt` → "That's Δs. Divide by Δt = 0.10 s." |
| `e-m-centred` | instantaneous-velocity | choice | Why did the centred estimate (`m-inst`) give exactly 5.0 m/s when the forward one didn't? Options: with constant acceleration, the speed gained after the instant matches the speed below it before, so a centred average lands on the instant; the centred interval is longer; frame 456 was measured more carefully; centred estimates are always exact for any motion. | with constant acceleration, a centred average lands on the instant | 1. Is the rider speeding up steadily? 2. Compare the speed just before and just after. 3. They balance around the middle. | With a constant acceleration, v rises in a straight line, so the average over a centred interval is the value in the middle. A forward interval only sees the faster half. | longer → `interval-size` → "Both are 0.20 s or less. Where the interval sits matters, not its length." · measured → `measurement-not-method` → "The frames are exact here. It's the method." · always exact → `always-exact` → "Only when the acceleration is constant." |
| `e-m-cable` | reference-frames | number | The crew's cable camera (fictional) runs along a wire beside the run-in at 5.0 m/s, forward. What's the rider's velocity relative to the camera, positive forward? | +2.5 m/s | 1. Relative velocity = v_rider − v_camera. 2. 7.5 − 5.0. 3. Still forward. | 7.5 − 5.0 = +2.5 m/s: in the camera's picture the rider creeps ahead. | 12.5 → `added-velocities` → "They move the same way: subtract." · −2.5 → `sign-flip` → "That's the camera relative to the rider." · 7.5 → `ground-frame` → "That's relative to the ground." |

### Lesson 2: The Graphs (Engineer bench)

| ID | Skill | Type | Prompt | Answer | Hints | Solution | Traps |
|---|---|---|---|---|---|---|---|
| `e-g-mvt` | read-xt | number | Over the whole ground run (0 to 4.5 s, 22.5 m), at what time is the rider's instantaneous velocity equal to their average velocity? | 2.0 s | 1. Average = 22.5 ÷ 4.5. 2. That's 5.0 m/s. 3. On the drop-in, v = 2.5t. | Average 5.0 m/s; 2.5t = 5.0 gives t = 2.0 s (frame 480). On the x–t graph, the tangent there is parallel to the chord from start to lip. | 2.25 → `midpoint-time` → "The middle of the time isn't where the speed is average. Solve 2.5t = 5.0." · 5 → `velocity-for-time` → "That's the average velocity. When is v equal to it?" |
| `e-g-second-diff` | read-xt | number | Using only the frame table: s = 2.8125 m at frame 360, 5.00 m at frame 480 and 7.8125 m at frame 600 (each 0.50 s apart). Find the acceleration from the positions alone. | 2.5 m/s² | 1. Changes: 2.1875 m, then 2.8125 m. 2. Change in the changes: 0.625 m. 3. ÷ Δt² = 0.25 s². | (7.8125 − 2(5.00) + 2.8125) ÷ 0.50² = 0.625 ÷ 0.25 = 2.5 m/s², the drop-in's acceleration, from positions only. | 1.25 → `dt-not-squared` → "Divide by Δt², not Δt." · 0.625 → `no-divide-dt` → "That's in metres. Divide by Δt²." · 5 → `velocity-for-acceleration` → "That's the velocity at frame 480." |
| `e-g-bite-v` | area-displacement | number | On another stop (fictional), the brakes take 0.50 s to bite: the a–t graph falls in a straight line from 0 to −5.0 m/s² over 0.50 s, then stays at −5.0 m/s². Entry speed 7.5 m/s. What's the speed at 0.50 s? | 6.25 m/s | 1. Area under a–t is Δv. 2. A triangle: ½ × 0.50 × 5.0. 3. 7.5 − 1.25. | Δv = −½(0.50)(5.0) = −1.25 m/s, so v = 6.25 m/s. | 5 → `no-half` → "It's a triangle: halve it." · 1.25 → `change-for-velocity` → "That's the change. Subtract it from 7.5." |
| `e-g-bite-t` | area-displacement | number | Same stop. How long from the brakes going on until the rider stops? | 1.75 s | 1. First 0.50 s: down to 6.25 m/s. 2. Then 6.25 ÷ 5.0. 3. Add. | 0.50 + 1.25 = 1.75 s, longer than 7.5 ÷ 5.0 = 1.5 s with instant brakes. | 1.5 → `instant-brakes` → "That's if the brakes bit at once. Add the first 0.50 s properly." · 1.25 → `one-stage` → "Add the first 0.50 s." |

### Lesson 3: Speed Up, Slow Down (Engineer bench)

| ID | Skill | Type | Prompt | Answer | Hints | Solution | Traps |
|---|---|---|---|---|---|---|---|
| `e-c-react` | stopping-distance | number | Before braking, the rider rolls on for a reaction time of 0.40 s (a classroom number). Then the brakes give 3.75 m/s². Total distance to stop from 7.5 m/s? | 10.5 m | 1. Reaction: v × 0.40. 2. Braking: v²/2a. 3. Add. | 3.0 + 7.5 = 10.5 m. | 7.5 → `no-reaction` → "Add the distance rolled before the brakes go on." · 3 → `one-stage` → "Add the braking distance." |
| `e-c-react2` | stopping-distance | number | Same reaction and brakes, from 15 m/s. Total distance? | 36 m | 1. Reaction: 15 × 0.40. 2. Braking: 225 ÷ 7.5. 3. Add. | 6.0 + 30 = 36 m: about 3.4 × 10.5 m, not 4 ×, because the reaction part only doubles. | 42 → `all-squared` → "Only the braking part grows with v². The reaction part doubles." · 30 → `no-reaction` · 21 → `linear-in-v` → "The braking part is × 4." |
| `e-c-zone` | stopping-distance | number | What steady deceleration would stop the rider from 7.5 m/s in 6.0 m? (three significant figures) | 4.69 m/s² | 1. v² = v₀² + 2aΔx with v = 0. 2. a = v₀² ÷ 2Δx. 3. 56.25 ÷ 12. | 56.25 ÷ 12 ≈ 4.69 m/s² (as a deceleration; −4.69 m/s² with positive forward). | 9.38 → `forgot-2a` → "Divide by 2Δx." · 1.25 → `v-not-a` → "v ÷ Δx isn't an acceleration." · 7.5 → `distance-for-acceleration` |
| `e-c-quad` | kinematic-equations | number | Braking from 7.5 m/s at 3.75 m/s² (positive forward). When has the rider covered 6.0 m? (three significant figures) | 1.11 s | 1. 6.0 = 7.5t − 1.875t². 2. 1.875t² − 7.5t + 6.0 = 0. 3. Quadratic formula; which root is before the stop at 2.0 s? | t = 2 − √0.8 ≈ 1.11 s. The other root, 2.89 s, is after the rider has stopped, when the equation would run them backwards, so it's rejected. | 2.89 → `later-root` → "That's after the stop at 2.0 s. Take the root that fits the motion." · 0.8 → `no-accel` → "6.0 ÷ 7.5 ignores the braking." · 2 → `stop-time` → "That's when they stop, at 7.5 m." |
| `e-c-g-unc` | free-fall | two numbers | The glove's 120 frames could really be 119 or 121. What values of g does each give? (three significant figures) | 9.97 m/s² (119); 9.64 m/s² (121) | 1. t = frames ÷ 240. 2. g = 2h/t². 3. h = 1.225 m. | 2(1.225) ÷ (119/240)² ≈ 9.97; 2(1.225) ÷ (121/240)² ≈ 9.64. A ±0.8% timing error makes about ±1.7% in g. | 9.8 → `nominal-only` → "That's 120 frames. Use 119 and 121." |

### Lesson 4: Arrows (Engineer bench)

| ID | Skill | Type | Prompt | Answer | Hints | Solution | Traps |
|---|---|---|---|---|---|---|---|
| `e-v-drone` | add-vectors | choice | The crew's camera drone (fictional) flies level at 6.50 m/s, keeping pace with the rider across the jump. In the drone's picture, what path does the rider follow? Options: straight up and back down; the same arc the ground camera sees; a straight diagonal line; a level line. | straight up and back down | 1. Rider's velocity minus the drone's. 2. (6.50, v_y) − (6.50, 0). 3. Nothing across. | Relative velocity is (0, v_y): the drone sees only the up-and-down motion, rising and falling like a tossed glove. | same arc → `ground-frame` → "That's the ground's view. Subtract the drone's velocity." · diagonal → `added-velocities` · level → `sin-cos-swap` → "It's the across part that cancels." |
| `e-v-avg-acc` | add-vectors | number | From takeoff (6.50, 3.75) m/s to lip height (6.50, −3.75) m/s takes 0.765 s. Size of the average acceleration? | 9.8 m/s² (downward) | 1. Δv first. 2. (0, −7.5) m/s. 3. ÷ 0.765 s. | 7.5 ÷ 0.765 ≈ 9.8 m/s², straight down: g, from vectors alone. | 0 → `speed-not-velocity` → "The speed is the same; the velocity isn't." · 4.9 → `half-change` → "The change is 7.5, not 3.75." · 7.5 → `change-for-acceleration` → "That's Δv. Divide by the time." |
| `e-v-touch` | resultant | two numbers | At touchdown (0.939 s after takeoff), vₓ = 6.50 m/s and v_y = 3.75 − 9.8(0.939) m/s. Find the speed, and the angle below horizontal. (three significant figures) | 8.48 m/s; 40.0° | 1. v_y ≈ −5.45 m/s. 2. Pythagoras. 3. tan⁻¹(5.45 ÷ 6.50). | √(6.50² + 5.45²) ≈ 8.48 m/s at 40.0° below horizontal: faster than takeoff, because the rider fell 0.80 m. | 11.9 → `added-components` · 7.5 → `same-speed` → "They're 0.80 m lower, so faster." · 5.45 → `magnitude-for-component` · 50 → `angle-from-vertical` · 30 → `same-angle` |
| `e-v-perp` | components | number | The landing slope is 26.6° below horizontal (1 m down for every 2 m across). How much of the 8.48 m/s touchdown velocity goes *into* the slope (the component perpendicular to it)? (three significant figures) | 1.97 m/s | 1. Angle between the velocity and the slope: 40.0° − 26.6°. 2. ≈ 13.5°. 3. Into the slope = speed × sin(13.5°). | 8.48 × sin 13.5° ≈ 1.97 m/s. On a flat landing it would be the whole 5.45 m/s vertical part. (Along the slope: 8.48 × cos 13.5° ≈ 8.25 m/s.) | 5.45 → `flat-not-slope` → "That's into a flat landing. Use the slope's own axes." · 8.25 → `sin-cos-swap` → "That's along the slope." · 8.48 → `magnitude-for-component` |

### Lesson 5: Air Time (Engineer bench)

| ID | Skill | Type | Prompt | Answer | Hints | Solution | Traps |
|---|---|---|---|---|---|---|---|
| `e-p-inv-vy` | components | number | **Clip 02** (fictional): another rider, the same 30° lip. The frames show the peak 96 frames after takeoff. What was v_y at takeoff? | 3.92 m/s | 1. At the peak, v_y = 0. 2. 96 frames = 0.40 s. 3. v_y = g·t. | 9.8 × 0.40 = 3.92 m/s. | 1.96 → `half-flight` → "0.40 s is already the time up." · 0.4 → `frames-as-seconds` → "That's the time. Multiply by g." |
| `e-p-inv-v` | components | number | So what was Clip 02's takeoff speed? (three significant figures) | 7.84 m/s | 1. v_y = v sin 30°. 2. v = v_y ÷ sin 30°. 3. 3.92 ÷ 0.5. | 7.84 m/s, found with no speed gun. | 4.53 → `sin-cos-swap` → "v_y goes with sin." · 3.92 → `magnitude-for-component` |
| `e-p-inv-land` | predict-landing | number | Where does the Clip 02 rider touch down on the landing slope (knuckle 4.5 m out, 1 m down for every 2 m across), measured across from the lip? (three significant figures) | 7.19 m | 1. vₓ = 7.84 cos 30° ≈ 6.79. 2. 3.92t − 4.9t² = −½(6.79t − 4.5). 3. Later root: t ≈ 1.06 s. | t ≈ 1.06 s, x ≈ 7.19 m, about 1.35 m below the lip. | 5.43 → `level-landing` → "The landing slopes down." · 4.5 → `knuckle-not-landing` · 6.1 → `clip-01-answer` → "That's Clip 01. Use Clip 02's speed." |
| `e-p-60` | launch-variables | two numbers | In the model, the same 7.5 m/s at 60° instead of 30°. Airtime back to lip height, and peak height? (three significant figures) | 1.33 s; 2.15 m | 1. v_y = 7.5 sin 60° ≈ 6.50. 2. Airtime 2v_y/g. 3. Peak v_y²/2g. | 1.33 s and 2.15 m, against 0.765 s and 0.717 m at 30°. The range is the same 4.97 m (`p-angle`). | 0.765 → `same-airtime` · 0.663 → `half-flight` · 0.717 → `same-peak` · 4.3 → `no-two` |
| `e-p-max` | launch-variables | number | In the model (no air resistance), the range at lip height is largest at 45°. What's that range at 7.5 m/s? (three significant figures) | 5.74 m | 1. R = v² sin 2θ / g. 2. sin 90° = 1. 3. 56.25 ÷ 9.8. | 5.74 m. Real jumps are not built or ridden this way; Jump Lab stops at 35° (disclaimer 2). | 4.97 → `clip-01-answer` → "That's 30°." · 2.87 → `half-flight` |
| `e-p-drag` | independence | written | Avery asks: "If air resistance were in the model, how would Clip 01's path change?" Explain for vₓ, the peak, the range and the shape. Then say which of the model's assumptions (A3–A5) you'd test first, and how. | — (rubric: drag acts against the velocity; vₓ falls during the flight; the peak is lower and the range shorter; the way down is steeper than the way up, so the path isn't symmetric; a sensible test, such as comparing the air frames' x-gaps early and late) | 1. Which way does drag point? 2. What happens to vₓ? 3. Is the path still symmetric? | A model answer is shown after submitting. | — |

### The Engineer challenge: Clip 03

| ID | Skill | Type | Prompt | Answer | Hints | Solution | Traps |
|---|---|---|---|---|---|---|---|
| `ch-acc` | read-xt | number | From the drop-in frames (480: 4.00 m; 600: 6.25 m; 720: 9.00 m), find the acceleration. | 2.0 m/s² | 1. 120 frames = 0.50 s. 2. Change in the changes. 3. ÷ Δt². | (9.00 − 12.50 + 4.00) ÷ 0.25 = 2.0 m/s². | 1 → `dt-not-squared` · 2.5 → `position-over-time` |
| `ch-takeoff` | kinematic-equations | number | The drop-in lasts 4.0 s from rest, then the run-in holds the speed to the lip. Takeoff speed? | 8.0 m/s | 1. v = v₀ + at. 2. 0 + 2.0 × 4.0. 3. Held on the run-in. | 8.0 m/s. | 16 → `distance-for-velocity` |
| `ch-vx` | components | number | At 25° above horizontal: vₓ? (three significant figures) | 7.25 m/s | 1. v cos θ. 2. cos 25° ≈ 0.906. 3. × 8.0. | 7.25 m/s. | 3.38 → `sin-cos-swap` · 8 → `magnitude-for-component` |
| `ch-vy` | components | number | And v_y? (three significant figures) | 3.38 m/s | 1. v sin θ. 2. sin 25° ≈ 0.423. 3. × 8.0. | 3.38 m/s. | 7.25 → `sin-cos-swap` · 8 → `magnitude-for-component` |
| `ch-peak` | flight | number | Peak height above the lip? (three significant figures) | 0.583 m | 1. v_y²/2g. 2. 11.43 ÷ 19.6. 3. m. | 0.583 m. | 1.17 → `no-two` · 0.717 → `clip-01-answer` |
| `ch-land` | predict-landing | number | Touchdown on the landing slope, across from the lip? (three significant figures) | 6.84 m | 1. y = 3.38t − 4.9t²; x = 7.25t. 2. Slope: y = −½(x − 4.5). 3. Later root: t ≈ 0.943 s. | t ≈ 0.943 s; x ≈ 6.84 m, 1.17 m below the lip. | 5.0 → `level-landing` · 4.5 → `knuckle-not-landing` |
| `ch-touch-speed` | resultant | number | Speed at touchdown? (three significant figures) | 9.32 m/s | 1. v_y = 3.38 − 9.8(0.943). 2. ≈ −5.86 m/s. 3. Pythagoras with vₓ. | √(7.25² + 5.86²) ≈ 9.32 m/s. | 8 → `same-speed` · 13.1 → `added-components` |
| `ch-stop` | stopping-distance | number | On the flat run-out the frames show 8.0 m/s. After a 0.40 s reaction, the rider brakes at 5.0 m/s². Distance from the reaction starting to the stop? | 9.6 m | 1. Reaction: 8.0 × 0.40. 2. Braking: 64 ÷ 10. 3. Add. | 3.2 + 6.4 = 9.6 m. | 6.4 → `no-reaction` · 16 → `forgot-2a` |
| `ch-write` | launch-variables | written | Write Avery a short note: which single assumption in your Clip 03 chain is most likely to make the prediction wrong, and would the real touchdown be nearer or further than 6.84 m? Then reflect: what did the frames let you find that a stopwatch couldn't? | — (rubric: names a specific assumption (drag, speed lost on the lip, the point rider, the frame reading); a direction that follows from it (drag or lip loss → nearer); a reason; the reflection names something measured from frames, such as a, v at an instant, or the peak time) | 1. List the assumptions. 2. Which one acts during the whole flight? 3. Which way would it push the touchdown? | A model answer is shown after submitting. | — |

## A8. New misconception codes

| Code | Misconception | Where | Feedback |
|---|---|---|---|
| `nominal-only` | Gives the measured value when asked for its range | L1, L3 | "Use the counts one frame either side." |
| `fps-ignored` | Keeps the old frame rate | L1 | "Redo it with the new frames per second." |
| `one-side` | Gives only one side of a range | L1 | "Subtract the smallest from the largest." |
| `centred-answer` | Gives the centred estimate when asked for a forward one | L1 | "Use only the frames named." |
| `no-divide-dt` | Stops before dividing by the time step | L1, L2 | "Divide by Δt (or Δt²)." |
| `interval-size` | Thinks a longer interval explains the centred result | L1 | "Where the interval sits matters, not its length." |
| `measurement-not-method` | Blames measurement for a method's error | L1 | "It's the method." |
| `always-exact` | Thinks centred differences are always exact | L1 | "Only for constant acceleration." |
| `added-velocities` | Adds velocities when finding a relative velocity | L1, L4 | "Subtract the watcher's velocity." |
| `ground-frame` | Gives the ground's view when asked for another frame's | L1, L4 | "Subtract the watcher's velocity." |
| `midpoint-time` | Assumes the average velocity happens at the middle time | L2 | "Solve for when v equals the average." |
| `velocity-for-time` | Gives a velocity for a time | L2 | "When does it happen?" |
| `dt-not-squared` | Divides a second difference by Δt, not Δt² | L2, challenge | "Divide by Δt²." |
| `velocity-for-acceleration` | Gives a velocity for an acceleration | L2 | "That's a velocity." |
| `change-for-velocity` | Gives a change in velocity for the velocity | L2 | "Subtract it from the starting velocity." |
| `instant-brakes` | Ignores the time brakes take to bite | L2 | "Use the a–t graph's real shape." |
| `no-reaction` | Leaves out the reaction distance | L3, challenge | "Add the distance before braking." |
| `all-squared` | Scales the reaction distance by v² too | L3 | "Only the braking part goes with v²." |
| `distance-for-acceleration` | Gives a distance for an acceleration | L3 | "That's a distance." |
| `later-root` | Keeps the root the model doesn't cover | L3 | "Take the root that fits the motion." |
| `no-accel` | Ignores the acceleration over a stretch | L3 | "The speed is changing." |
| `stop-time` | Gives the stopping time for another time | L3 | "That's the time to stop." |
| `change-for-acceleration` | Gives Δv for an acceleration | L4 | "Divide by the time." |
| `same-speed` | Thinks the touchdown speed equals the takeoff speed | L4, challenge | "They land lower, so faster." |
| `same-angle` | Thinks the touchdown angle equals the takeoff angle | L4 | "That's only true at lip height." |
| `flat-not-slope` | Uses the vertical part when asked for the part into a slope | L4 | "Use the slope's own axes." |
| `clip-01-answer` | Reuses Clip 01's answer for another clip or angle | L5, challenge | "Use this clip's numbers." |
| `same-airtime` | Thinks a steeper lip keeps the same airtime | L5 | "More of the speed goes up." |
| `same-peak` | Thinks a steeper lip keeps the same peak | L5 | "v_y is bigger at 60°." |

Approved codes reused: `half-flight`, `frames-as-seconds`, `sin-cos-swap`, `magnitude-for-component`, `level-landing`, `knuckle-not-landing`, `no-two`, `forgot-2a`, `v-not-a`, `one-stage`, `linear-in-v`, `no-half`, `position-over-time`, `sign-flip`, `speed-not-velocity`, `half-change`, `added-components`, `angle-from-vertical`, `distance-for-velocity`.

## A9. Assessment and mastery (changes only)

- **The final certification is unchanged:** the same 15 items, the same four rounds, and a pass at 12 of 15 at every level.
- **The core is unchanged:** each lesson's badge still needs every core guided, check and practice item, and **Ride-Data Analyst** still needs the five badges and the final.
- **Engineer:**
  - each bench is complete when every item in it has been answered correctly (any number of tries)
  - the challenge is complete when all 8 graded parts are right and `ch-write` is saved
  - **Lead Analyst** needs all five benches and the challenge, and doesn't depend on the chosen level
  - first tries, hints and slips are shown to the tutor as for every item; like every Mathlete lab, the lab makes no mastery claim
- **Run Report, Engineer page** (a second Letter page, printed only when the challenge is done):
  - the gate-speed range at 240 and 30 fps (`e-m-range`, `e-m-spread30`)
  - acceleration from three frames (`e-g-second-diff`)
  - stopping with reaction time at 7.5 and 15 m/s (`e-c-react`, `e-c-react2`)
  - touchdown speed, angle and the part into the slope (`e-v-touch`, `e-v-perp`)
  - Clip 02's takeoff speed from its peak frame (`e-p-inv-v`)
  - the Clip 03 chain, from `ch-acc` to `ch-stop`
  - the two Engineer written answers (`e-p-drag`, `ch-write`)

### A9a. Time estimates

| Part | Minutes |
|---|---|
| Engineer bench, Lessons 1–5 (4–6 items each, with "Go deeper") | 15 + 12 + 15 + 12 + 18 = 72 |
| Engineer challenge (8 parts and a note) | 25 |
| **Added for Engineer** | **about 100** (so about 5¼ hours in all) |

The opening states: "About 3½ hours. Add about 1¾ hours for the Engineer benches and challenge."

## A10. Answer keys (verified)

Every value in this addendum was computed on 2026-12-13 by `fbf-addendum-keys.mjs`. It's kept in the session scratchpad and will be folded into `scripts/test-frame-by-frame.mjs` at build time. It imports:
- the lab's `logic/model.js` (Clip 01's numbers: `sAt`, `STOP`, `V_OUT`, `AIR_T`, `LAND`, `V_LAND`, `V_LIP`, …)
- the kit's `kinematics.js` (`solve`, `launch`, `airtime`, `range`, `peakHeight`, `timeToPeak`, `touchdownOnLine`, `velocity`, `stoppingDistance`, `gFromDrop`, `frameTime`), `vec.js` (`vec`, `sub`, `mag`, `below`, `dot`, `scale`) and `quantity.js` (`windowOf`)
- the lab's `logic/questions.js`, for the no-repeat check

```
node fbf-addendum-keys.mjs "$PWD"      # run from the repository root; exit 0
Checks: 153 passed, 0 failed.
```

**What the script checks:**
- **Every number answer:** its value, that its three-figure rounding lands in its ±1% window, and that every trap is outside the window.
- **The physics behind the items:**
  - the forward difference overshoots by exactly ½aΔt = 0.125 m/s
  - the second difference of frames 360/480/600 returns the model's 2.5 m/s²
  - the braking quadratic's earlier root is before the 2.0 s stop and its later root after it; the kit's `solve` gives 6.0 m at the earlier root
  - the drone sees (0, v_y)
  - along² + perpendicular² = speed² at touchdown, and the perpendicular part = speed × sin(angle to the slope)
  - 30° and 60° give the same range; 45° beats 30°
  - Clip 02 and Clip 03 both touch down past the knuckle and on the slope's line
- **No repeats:** no new answer sits in the window of an existing lesson answer with the same unit, except `e-g-second-diff` (2.5 m/s²) and `e-v-avg-acc` (9.8 m/s²), whose point is to recover the model's own a and g.

**Numbers changed while drafting:**

| First draft | Now | Why |
|---|---|---|
| Clip 03 knuckle 5.0 m | 4.5 m (Clip 01's landing) | At 5.0 m, the level-landing trap and the knuckle trap were both 5.0 m. |
| Clip 03 knuckle 4.0 m | 4.5 m | At 4.0 m, the touchdown (7.51 m) repeated `g-area-runout` (7.5 m) and the drop below the lip was 1.75 m. |
| Clip 03 frames 360/480/600 | 480/600/720 | With 360/480/600, the `position-over-time` trap (4.00 ÷ 2.0) equalled the answer, 2.0 m/s². |
| Clip 03 brakes 4.0 m/s² | 5.0 m/s² | At 4.0, `ch-stop` was 11.2 m, inside `g-area-dropin`'s 11.25 m window. |
| reaction 0.50 s | 0.40 s | At 0.50 s, `e-c-react` was 11.25 m, the drop-in's length. |

**Items checked by review rather than by the script:** the two choice items (`e-m-centred`, `e-v-drone`). Each has exactly one right option, and each wrong option is a named misconception. The two written items have rubrics.

---

# PART B: IMPLEMENTATION REQUIREMENTS

## B1. Placement

- Unchanged routes. The challenge is a sixth mission, "Engineer challenge", listed after Lesson 5 and before the final, marked optional in the mission list.
- The Engineer bench is the last card of each lesson before its completion card.

## B2. Reuse and kit changes

- **Kit, `missions.js`: an optional level switch.** When a lab passes `levels` (as `lesson.js` does: `[{ id, name, text }]`), the shell shows a segmented Level control in the top bar and a "Pick your level" card on the start page. Use `lesson.js`'s wording: "The level only changes which extra explanations start open." Store the level with `progress.js`'s existing `setLevel` / `level`. Labs that don't pass `levels` look exactly as they do now; check-site and every mission-shell lab's e2e must still pass.
- **Kit: a `level` block for mission cards,** matching `lesson.js`'s `{ t: 'level', level: 'explore' | 'engineer', title, paras }`: a `<details>` open when the chosen level matches. Reuse `lesson-kit.css`'s `.ls-level-block` styles.
- **The kit must not mention any lab by name** (check-site).
- **The lab:**
  - `LEVEL_NAMES` becomes `{ beginner: 'Explore', intermediate: 'Apply', advanced: 'Engineer' }`
  - the new items go in `logic/questions.js`, with every number from `logic/model.js` (new constants for the cable camera, the drone, the bite, the reaction time, Clip 02 and Clip 03) and the kit's `kinematics.js` and `vec.js`; nothing typed in
  - two-number items use the existing `qtys` fields
- **No new kit engine is needed.** `touchdownOnLine`, `launch`, `solve` and `vec.js` cover everything.

## B3. Interactive behaviour

- **Level switch:**
  - Explore opens "In plain words" in every lesson.
  - Engineer opens "Go deeper" and the Engineer bench.
  - Apply opens neither.
  - Every panel can be opened or closed by hand at any level; the choice of level is remembered per student.
- **Engineer bench (folded):** at every level, the bench shows its title, "Optional · about N minutes" and how many items are done.
- **The Clip 03 challenge** shows its given data as a frame table and a labelled sketch of the lip and landing, and is reachable at every level.
- **Optional items behave like core items:** the same answer checking, hints and solutions.

## B4. Progress, XP and reporting

- `questionId` is `'frame-by-frame:<id>'`, lowercase, as now (e.g. `frame-by-frame:e-c-quad`). The new kinds are added to `questionKinds` with their skill ids (A2), so tutor reports group them with the lesson's skills.
- **Optional work never blocks or lowers a core result.** Engineer items don't count toward the lesson badges, the final or Ride-Data Analyst, and an unanswered Engineer item isn't shown as missing on the core checklist.
- **Lead Analyst** is a lab badge (A9). If rewards are configured per badge in `supabase/rewards.sql`, add it there. The owner re-runs `supabase/curriculum.sql`, and `rewards.sql` if it changed (CLAUDE.md "SQL").
- The tutor panel shows the student's level and an "Engineer" group (bench progress, challenge, first tries, slips by the new codes).

## B5. Visual and accessibility

- The level control is a radio group with a visible label and 44 px targets, keyboard operable, matching Intro to Physics.
- Folded panels use `<details>`/`<summary>`, so they open from the keyboard and screen readers announce their state.
- The level tag on every question ("Explore", "Apply", "Engineer") is text, not colour alone.
- The Run Report's Engineer page is black on white and prints on one Letter page.

## B6. Disclaimers

- Unchanged and still enforced: the four disclaimers appear with the clip, and Clip 02 and Clip 03 are labelled fictional where they're introduced.
- `e-p-max`, "Go deeper" in Lesson 5 and "Go deeper" in Lesson 4 each carry the line "This is physics, not advice on speed, angle or building jumps", after disclaimer 2.
- The reaction time is labelled "a classroom number for this lab" wherever it appears.

## B7. Acceptance criteria

1. Every question in the unit shows Explore, Apply or Engineer (never Foundation, Application or Challenge), and the stored levels are unchanged.
2. The level switch appears on Frame by Frame only (no other mission-shell lab changes), persists per student, and opens the right panels at each level.
3. Each lesson has "In plain words", "Go deeper" and the Engineer bench in the places B1 and A6 give, with the text of A6.
4. All 23 graded bench items and the challenge's 8 graded parts accept their A7 answers (with units, in any unit of the right kind) and return each trap's own code. The two written items save to the Run Report.
5. `scripts/test-frame-by-frame.mjs` recomputes every A10 value with its own formulas and passes, as do the existing checks.
6. The final, the lesson badges and Ride-Data Analyst behave exactly as before at every level. Lead Analyst appears only after all benches and the challenge.
7. The Run Report prints its Engineer page only when the challenge is done.
8. `node scripts/check-site.mjs` passes, and every mission-shell lab's e2e still passes after the kit change.

## B8. Non-goals

- No change to Units 4–7 (open question 2), to Jump Lab, or to the final's items, rounds or pass mark.
- No new simulator. The benches use the existing frame scrubber, graph bench and vector board where a figure helps, and static figures otherwise.
- No calculus. The non-constant braking item stops at the a–t area and doesn't ask for its distance.
- No real reaction-time, braking or jump-design data. Every Engineer number is a classroom number.

## Open questions for the owner (Gate B)

1. **Should the Engineer bench be required at Engineer level?** Drafted: **no**, it's optional at every level and Lead Analyst rewards it. The alternative makes the lesson badges need the bench when the level is Engineer, but then a student's badges would change if they switched level.
2. **"The entire curriculum":** this addendum covers Unit 2. Drafted: once this is built and reviewed, the same three-level pattern (rename, switch, panels, Engineer bench, challenge) goes to Units 4, 5, 6 and 7, one addendum each. Alternatively, the rename alone (Foundation → Explore and so on) could go to those four labs now, as a small build fix.
3. **The default level:** drafted as **Apply**. The alternative is to ask every student on their first visit, with no default.
4. **The badge name:** drafted as **Lead Analyst** (the student is a junior ride-data analyst).

## Owner decision (2026-12-13)

**Approved (Gate B), 2026-12-13:** "I approve". All four open questions keep their drafted defaults:
1. The Engineer bench is optional at every level.
2. This addendum covers Unit 2 only; Units 4–7 get the same pattern in their own addenda later.
3. The default level is Apply.
4. The badge is Lead Analyst.

## Errata and review decisions (2026-12-13)

From the review (`lesson-specifications/reports/physics-u2-kinematics-addendum-1-review.md`), with the owner's approval ("i approve", 2026-12-13):
- **A2, missing row:** `e-m-centred` belongs with Lesson 1's `instantaneous-velocity` row (A7 already gives it that skill).
- **A2 and A7, skill ids:** where Lesson 5 and the challenge say `components` for a takeoff velocity (`e-p-inv-vy`, `e-p-inv-v`, `ch-vx`, `ch-vy`), the skill is the projectile topic's "Split a takeoff velocity into horizontal and vertical components", which the lab tracks as `launch-components` (`phys1.projectile-motion.components`). `e-v-perp` stays with the vectors topic's `components`.
- **A9, bench completion:** a bench item counts as done when it is answered correctly **or** its solution has been shown (owner, 2026-12-13), since the lab locks an item once its solution is shown.
- **Numbers shown without trailing zeros** (8 m/s for A7's 8.0 m/s, 40° for 40.0°) follow the lab's existing display rule and are accepted as they are.
- **Build choices signed off:** the Clip 03 figure shown once at the top of its page; an Engineer card on the mission board; an optional `groupOf` in the shared tutor panel; the check-site Fresh start rule allowing the Level switch.
