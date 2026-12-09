---
slug: physics-u2-kinematics
sport: mtb
stage: research
status: approved
approved_by: owner
approved_on: 2026-12-08
approval_note: 'Gate A answers 2026-12-08: "Frame by Frame (Recommended)"; Jump Lab: "Link out (Recommended)"; g: "Change Jump Lab to 9.8 (Recommended)"'
---

# Research brief: Mathlete MTB, Physics Unit 2, Kinematics: The Science of Motion

> Rules: `curriculum/workflow.md` (gates) and `curriculum/source-guidelines.md` (sources, facts vs assumptions), plus `curriculum/mtb-research/README.md` (areas, source examples, limits). The course structure comes from the approved blueprint, `product-specs/physicsCourseBlueprint.md` (Unit 2 is the pilot, D8).

## 1. Scope

- **Course and unit:** Physics, Unit 2: Kinematics: The Science of Motion (`curriculum/course-map/physics.md`). Central question: *what exactly happens to a rider's position and speed, on the ground and in the air?*
- **Topics and their skills to exercise:**

| Topic (id) | Skills |
|---|---|
| Motion in One Dimension (`phys1.kinematics`) | `distance-displacement`, `average-velocity`, `instantaneous-velocity`, `acceleration`, `reference-frames` |
| Motion Graphs (`phys1.motion-graphs`) | `read-xt`, `read-vt`, `area-displacement`, `sketch-graphs` |
| Constant Acceleration and Free Fall (`phys1.accelerated-motion`) | `kinematic-equations`, `stopping-distance`, `free-fall`, `multi-stage` |
| Vectors (`phys1.vectors`) | `scalars-vectors`, `components`, `add-vectors`, `resultant` |
| Projectile Motion (`phys1.projectile-motion`) | `components`, `independence`, `flight`, `predict-landing`, `launch-variables` |

- **Already covered in MTB by:**
  - **Jump Lab** (`learning-lab/jump-lab/`, home topic Projectile Motion): an existing single-page projectile simulator with predictions and five missions, tracking 10 question kinds.
  - **Newton's Laws of Motion** (`learning-lab/newtons-laws/`): touches `vectors.scalars-vectors` only.
  - The other three topics have nothing yet.
- **Owner's instruction (2026-12-08):** "we can use the jump lab we've already built for the proper unit in this new physics curriculum." This brief therefore designs the unit **around** Jump Lab. The new lab teaches the four topics Jump Lab doesn't and sets up its numbers; Jump Lab stays the projectile simulator for Projectile Motion. This matches blueprint D7.

## 2. Scenarios to avoid

From `mtb-research/used-concepts.md` and `lesson-library/index.md`:

| Used concept | Status | How this brief deals with it |
|---|---|---|
| Jump trajectories, airtime, takeoffs and landings (Jump Lab; Jump Trajectory Lab, Algebra 1; Trail Dynamics Lab, Algebra 2) | heavily used | Projectile motion is the physics home of the jump, the blueprint names Jump Lab the flagship, and the owner asked to reuse it. So the jump stays, but **only as the last fifth of the unit**, and through the existing tool rather than a fourth jump simulator. The new material is everything on the ground and the method: measuring motion from video frames. The math labs used the jump as a parabola-shape problem; here, independence of motion and data from frames are the point. |
| Race timing, splits and performance analytics (Split Report; Enduro Race Intelligence Lab; Strava Showdown) | heavily used | Not a race scenario. Timing appears only as one measuring tool (gates vs frames), not as a dataset of riders to rank. |
| Filming and production budgets (Frame the Line, Algebra 1) | used once | A clearly different angle: the camera is a **measuring instrument** (frame rate, scale calibration), not a budget. |
| Pump tracks, berms, braking and suspension | used | Left to Units 4, 6, 3 and 10 of this course. The braking zone here is only kinematics (a constant deceleration), not friction. |

## 3. Candidate applications

| # | Application (what the student does) | Area | Skills it exercises | Grounding found in pass 1 (tier, or "none found") | Repetition risk |
|---|---|---|---|---|---|
| 1 | **Frame by Frame:** analyze a slow-motion clip of one bike-park run, the way physics students use video-analysis software. Step through the frames, then: roll-in (speeding up), run-in (steady), takeoff (velocity vector), air (x and y separately), run-out (braking). Build x–t and v–t graphs from the frames. | riding technique and coaching data (with the industry's filming side) | all five topics: position from frames, average vs instantaneous velocity, acceleration, graphs, constant-acceleration equations, vectors at takeoff and landing, projectile independence (hand-off to Jump Lab) | Tier B: Tracker (Open Source Physics) video analysis for physics education; phone slow-motion frame rates (Apple). Tier A: NIST standard gravity. | jumps are heavily used (only one segment here); filming used once (different angle) |
| 2 | **Soft Landings:** design a jump line whose landing matches the takeoff, using the landing-impact research measure "equivalent fall height" (the part of the landing speed that's perpendicular to the landing slope). | parks and operations / trail building | projectile, vectors (components normal and parallel to a slope), free fall | Tier A guidance (IMBA Canada jump-park lengths and heights); Tier B preprint (Petrone, Cognolato, McNeil and Hubbard, arXiv) on constant-EFH jumps | jumps heavily used; landing impact is also Unit 5's subject |
| 3 | **Split Second:** downhill race sector times and a speed trap; average vs instantaneous speed, motion graphs of a run | racing and events | 1-D motion, graphs; little vectors or projectile | Tier A: UCI World Series results sheets list section times. Speed-trap placement and publication: none found. | race timing heavily used |
| 4 | **Switchback Map:** a GPS track of a switchback descent; distance ridden vs displacement, bearings as vector components, resultant | navigation and the outdoors (*bearings: "not yet used"*) | distance/displacement, vectors; weak on acceleration and projectile | Tier A: GPS.gov smartphone accuracy (~4.9 m) | low (bearings not yet used) |
| 5 | **Lift Line:** a bike-park chairlift ride; constant line speed, velocity split into horizontal and vertical parts, time to the top | parks and operations (*lift and shuttle logistics: "not yet used"*) | 1-D constant velocity, vector components; no acceleration or projectile | Tier B: Doppelmayr brochure, detachable chairlifts at speeds "up to 5 m/s" along the line | low (Uplift used park operations, not the lift's motion) |
| 6 | **Brake Test Track:** a standardized bicycle braking test; stopping distance and deceleration | components and mechanics | constant acceleration, stopping distance; no vectors or projectile | Tier A standard exists (ISO 4210-2 and 4210-4, track and machine methods), but its current distance values are paywalled: none found | overlaps Unit 3's signature Braking Lab |

The candidates cover six areas: technique/coaching data, parks and operations, trail building, racing, navigation and components. Two come from the "not yet used" list (bearings; lift and shuttle logistics).

**Scores:**

| # | Math is necessary | Real grounding | Low repetition | Engaging | Feasible | Total /25 |
|---|---|---|---|---|---|---|
| 1 Frame by Frame | 5 | 4 | 3 | 5 | 4 | **21** |
| 2 Soft Landings | 5 | 4 | 1 | 5 | 5 | **20** |
| 4 Switchback Map | 3 | 4 | 5 | 3 | 4 | 19 |
| 3 Split Second | 4 | 3 | 1 | 4 | 5 | 17 |
| 6 Brake Test Track | 4 | 2 | 3 | 3 | 5 | 17 |
| 5 Lift Line | 3 | 3 | 4 | 2 | 4 | 16 |

Pass 2 (deep sourcing) was done for #1 and #2.

**Why the others were set aside:**
- **4 Switchback Map:** good for distance vs displacement and vectors, but it can't reach acceleration, graphs of speeding up, or projectile motion without bolting on a second story.
- **3 Split Second:** race timing is heavily used, and no source was found for how speed traps work.
- **6 Brake Test Track:** braking is Unit 3's signature, and the standard's numbers couldn't be verified.
- **5 Lift Line:** constant speed only, so too thin for a whole unit. It's worth keeping as a short vector example (a lift's velocity split into components) if the author wants one.

## 4. Recommended application: Frame by Frame

**The student's role:** a junior ride-data analyst for a fictional bike park's film and coaching crew.

**The clip:** the crew has filmed one rider's run down an intermediate jump line in slow motion: drop-in ramp, run-in, tabletop, run-out. The coach's question: *"what exactly happened, and could we have predicted it?"*

**The method:** the student does what physics students do with video-analysis software such as Tracker. They step through the frames, calibrate the scale against a known length, mark the rider's position, and turn frames into times (one frame at 240 fps is 1/240 s).

**How the run covers every topic, one segment at a time:**
- **Motion in One Dimension:** the drop-in and run-in, with a coordinate system and sign convention, distance vs displacement, and average vs instantaneous velocity from frames.
- **Motion Graphs:** x–t and v–t graphs of the whole ground run. Slope is velocity or acceleration; the area under v–t is displacement.
- **Constant Acceleration and Free Fall:** speeding up on the drop-in, then braking to a stop in the run-out (stopping distance grows with v²; a two-stage problem). A dropped object in the frame gives a free-fall check of g.
- **Vectors:** the velocity at the lip, split into components, and the velocity at landing as a resultant.
- **Projectile Motion:** in the air, the frames show x changing evenly and y like a dropped ball. The student then takes the takeoff speed and angle they measured into **Jump Lab**, predicts the landing, and checks it against the clip.

**Why it's strongest:**
- It needs every skill.
- It teaches the experimental habit the PRD asks for: motion measured, not just calculated.
- It keeps the jump, the course's flagship moment, while spending most of the unit on the ground.
- It reuses Jump Lab exactly as the owner asked.

**The artifact:** a "Run Report", the clip's frame data, graphs and predictions on one sheet.

## 5. Verified facts

| # | Claim (exact, with units) | Source (title, organization, URL) | Tier | Where in the source | Accessed | Scope / limits |
|---|---|---|---|---|---|---|
| F1 | Tracker is "a free video analysis and modeling tool built on the Open Source Physics (OSP) Java framework", "designed to be used in physics education"; free and open source (GNU GPL v3) | Tracker home page, Open Source Physics, https://opensourcephysics.github.io/tracker-website/ | B | "What is Tracker?"; footer | 2026-12-08 | describes the software; the lab neither uses nor embeds it |
| F2 | Tracker provides "manual and automated object tracking with position, velocity and acceleration overlays and data", in SI units by default | same source as F1 | B | "Tracker Features" → Tracking; Data generation | 2026-12-08 | describes the method students imitate |
| F3 | The iPhone 16 rear camera records "slo-mo video support for 1080p at 120 fps or 240 fps"; the front camera does 120 fps | iPhone 16 Tech Specs, Apple, https://www.apple.com/iphone-16/specs/ | B | Camera → Video Recording; TrueDepth Camera | 2026-12-08 | one product's figure, not a general rule; used only to show that 240 fps phone video is real. The lab names no brand. |
| F4 | Standard acceleration of gravity g_n = 9.806 65 m s⁻² (exact, by definition) | CODATA 2022 value "standard acceleration of gravity", NIST, https://physics.nist.gov/cgi-bin/cuu/Value?gn | A | the value page | 2026-12-08 | a defined standard value; local g varies slightly, which is why a course rounds to 9.8 |
| F5 | "Jump length will be 4-7 feet from the lip to the landing for beginner jumps, and will increase with difficulty." | Building A Dirt Jump Or Freeride Park, IMBA Canada (Dean Campbell, 2018-09-20), https://imbacanada.com/?p=74686 | A | §12 "Measurements and Geometry" | 2026-12-08 | beginner jumps only; gives no numbers for intermediate jumps |
| F6 | "Jump height should be 2-3 feet for beginner jumps." | same source as F5 | A | §12 | 2026-12-08 | beginner only |
| F7 | "Jump length must be paired with jump height and takeoff angle so riders will hit the landing." | same source as F5 | A | §12 | 2026-12-08 | qualitative; the article gives no formula |
| F8 | "Table-tops are essential for beginner and lower-intermediate lines." | same source as F5 | A | §11 "Table-Tops or Gaps?" | 2026-12-08 | design guidance, cited as context only (no building advice in the lab) |
| F9 | Petrone, Cognolato, McNeil and Hubbard designed, built and tested a constant equivalent-fall-height terrain-park jump; equivalent fall height is "a measure of impact severity" | *Designing, Building, Measuring and Testing a Constant Equivalent Fall Height Terrain Park Jump*, arXiv:1611.04448, https://arxiv.org/abs/1611.04448 | B (preprint) | abstract | 2026-12-08 | snow terrain-park research, not MTB; a preprint (see §11 for the journal version) |
| F10 | Crankworx events include slopestyle, where "athletes ride a course built with jumps, drops, and wooden features, performing tricks in the air for points from judges" | Crankworx, https://www.crankworx.com/ | A | FAQ: "What is Slopestyle?" | 2026-12-08 | event description; context only, no affiliation |
| F11 | Red Bull Rampage "pits the world's best freeride mountain bikers against Utah's brutal desert cliffs" (Virgin, Utah) | Red Bull Rampage, Red Bull, https://www.redbull.com/us-en/events/red-bull-rampage | A | event header; "About the venue" | 2026-12-08 | context only; Red Bull is a real brand, named as an event organizer, never as part of the lab |

## 6. Modeling assumptions

| # | Assumption | What it simplifies | Why it's reasonable | Based on facts |
|---|---|---|---|---|
| A1 | The clip is filmed at 240 frames per second, and each frame is exactly 1/240 s apart. The lesson's data tables use every 24th frame (0.1 s apart) on the ground. | real cameras' timing jitter; real tracking every frame | 240 fps slow motion is a real phone capability; sampling every 24th frame keeps tables readable | F1–F3 |
| A2 | The camera is side-on, far away and still, so the rider moves in a plane the camera sees flat, and one known length (a 1.0 m marker board) sets the scale. | perspective, lens distortion, a panning camera | it's how video-analysis labs are set up (calibrate, then track) | F1, F2 |
| A3 | The rider is a point (the center of the bike and rider); body movement is ignored. | rider pumping, crouching and extension | kinematics describes one point's motion; Unit 5 treats the center of mass properly | — |
| A4 | Each ground segment has constant acceleration: speeding up on the drop-in, zero on the run-in, and steady braking in the run-out. | real, varying accelerations | it's the model every constant-acceleration equation needs; the "measured" frame data is generated from it, so the numbers agree exactly | — |
| A5 | In the air, the only acceleration is g = 9.8 m/s² downward; there's no air resistance. | drag, rider movement in the air | air time is short and speeds are moderate; Jump Lab makes the same assumption; drag is a Unit 3 topic | F4 |
| A6 | The jump is a fictional **intermediate** tabletop, longer and taller than IMBA's beginner sizes. The takeoff and landing are at the same height, with a downslope landing beyond the deck. | real jump shaping | F5 says length grows with difficulty, and F7 that length, height and takeoff angle must be matched; a same-height landing gives the cleanest projectile numbers | F5–F7 |
| A7 | A dropped object (a glove falling from the start-ramp deck) appears in the frames as a free-fall check. | — | gives a free-fall dataset inside the same clip, and is harmless (nobody falls) | F4 |

**Proposed classroom numbers.** These are fictional and labelled so, keeping realistic proportions. The author fixes the final values, and A10 recomputes them.
- **Drop-in:** from rest, a = 2.0 m/s² along the ramp for 4.0 s, giving 8.0 m/s after 16 m.
- **Run-in:** 8.0 m/s steady for 1.5 s, covering 12 m. Timing gates 4.0 m apart read 0.50 s.
- **Takeoff:** launch speed and lip angle chosen so the components are clean. For example, v₀ = 8.0 m/s at about 30°, or the author picks the angle from components such as v_x = 6.0 m/s and v_y = 4.9 m/s (a 0.50 s rise, 1.0 s airtime, 1.225 m peak and 6.0 m range). Either way the gap stays an intermediate size, several times IMBA's beginner 4–7 ft.
- **Run-out:** braking from 8.0 m/s to rest at 4.0 m/s² takes 2.0 s and 8.0 m. Doubling the speed would quadruple the distance (stopping-distance skill).
- **The glove drop:** 1.2 m, falling in about 0.49 s at g = 9.8 m/s².
- **Distance vs displacement:** the path length along ramp, deck and run-out vs the straight-line displacement from start to stop.

## 7. Fictional elements

- **The bike park** (a fictional name for the author to choose), its intermediate jump line, the film and coaching crew, the coach who briefs the student, and the rider in the clip.
- **"Clip 01" and every frame position and time in it.**
- **What students see:** "The park, the crew, the rider and the clip are made up for this lab. The numbers are classroom numbers in realistic proportions, not measurements of a real rider or jump."
- **No real rider's data,** and no brand: the camera is "a phone filming at 240 frames per second".

## 8. Careers

| Career | What they do | Math connection | Source |
|---|---|---|---|
| Camera Operators, Television, Video, and Film | "Operate television, video, or film camera to record images or scenes for … productions" | frame rate, slow motion, framing a moving subject | O*NET 27-4031.00, https://www.onetonline.org/link/summary/27-4031.00 (accessed 2026-12-08) |
| Physicists | "Conduct research into physical phenomena, develop theories on the basis of observation and experiments" | measurement, models, motion | O*NET 19-2012.00, https://www.onetonline.org/link/summary/19-2012.00 (accessed 2026-12-08) |
| Mechanical Engineers | "Perform engineering duties in planning and designing tools, engines, machines, and other mechanically functioning equipment" | motion analysis in product design and testing | O*NET 17-2141.00, https://www.onetonline.org/link/summary/17-2141.00 (accessed 2026-12-08) |

## 9. Events and industry examples

These are named as context, never as affiliation:
- **Crankworx slopestyle (F10):** a real competition built on jumps and drops.
- **Red Bull Rampage (F11):** freeride on Utah's cliffs.
- **Tracker (F1, F2):** a free physics video-analysis tool. Teachers may want to point students to it for their own safe experiments, such as a rolling ball or a dropped object.

## 10. Required disclaimers

The exact wording for the lesson:
1. "The bike park, the crew, the rider and the clip are made up for this lab. The numbers are classroom numbers in realistic proportions, not measurements of a real rider or jump."
2. "This lab is about physics, not riding. It doesn't teach you how to jump, how fast to go, or how to build or size a jump. Riding jumps takes skill, the right gear and the right place, and every real jump is different."
3. "The model leaves things out: air resistance, the rider's body moving, and the camera's perspective. Real motion is messier than the clip."
4. "Never film or measure a jump attempt for this lab. If you want to try video analysis yourself, film something safe, like a ball rolling off a table."

## 11. Open questions for the owner

1. **How Jump Lab joins the unit.** Two options:
   - The Projectile Motion mission links out to Jump Lab, with the clip's takeoff numbers to type in.
   - Jump Lab's simulation is brought inside the new lab's mission shell, so progress, hints and the final work the same as other labs.
   Either way Jump Lab stays live and its 10 tracked questions keep counting. This is an implementation choice for the spec.
2. **Value of g.** Jump Lab uses g = 9.81 m/s² (and 32.17 ft/s² in feet). The blueprint says 9.8 everywhere. Should Jump Lab change to 9.8, or should this unit say "9.8 here, 9.81 in Jump Lab, both round the standard 9.806 65 (F4)"?
3. **Name.** "Frame by Frame" is a working title. Does a name already exist for it?
4. **Not verified:**
   - **The journal version of the equivalent-fall-height research.** The Springer *Sports Engineering* article (https://link.springer.com/article/10.1007/s12283-015-0182-6) redirected to a login page, so its title, authors and abstract weren't read. F9 relies on the arXiv preprint only. This matters only if the runner-up (#2) is chosen, or in Unit 5.
   - **Where UCI downhill speed traps sit, and how their readings are published.** No official source was found (candidate #3).
   - **ISO 4210-2 braking distance limits.** These are paywalled (candidate #6).
   - **A "sports video analyst" career.** No official occupation profile was looked for; only the O*NET roles in §8 are used.
5. **Runner-up (#2, Soft Landings).** Equivalent fall height is landing-impact physics, which the blueprint places in Unit 5 (Impact Lab). It would also fit there as Unit 5's landing segment, so choosing #1 for Unit 2 doesn't waste it.
