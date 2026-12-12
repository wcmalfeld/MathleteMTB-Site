---
slug: physics-u5-momentum-and-collisions
sport: mtb
stage: research
status: approved
approved_by: owner
approved_on: 2026-12-11
approval_note: 'Gate A 2026-12-11: "approve Two Bodies"'
---

# Research brief: Mathlete MTB, Physics Unit 5, Momentum, Impulse, and Collisions

> Rules: `curriculum/workflow.md` (gates) and `curriculum/source-guidelines.md` (sources, facts vs assumptions), plus `curriculum/mtb-research/README.md` (areas, source examples, limits). Fill every section. Write "none found" rather than guessing.

## 1. Scope

- **Course and unit:** Physics, Unit 5: Momentum, Impulse, and Collisions (`curriculum/course-map/physics.md`).
- **Topics and their skills to exercise:**

| Topic (id) | Skills |
|---|---|
| Momentum and Impulse (`phys1.momentum-and-collisions`) | `momentum` (with direction), `impulse` (J = FΔt = Δp), `momentum-vs-energy` |
| Impact Time and Force (`phys1.impulse-and-force`) | `interaction-time`, `average-force` (from Δp and Δt), `force-time-graphs` (impulse as area), `landing-slope` (a downslope landing is softer than landing to flat) |
| Conservation of Momentum (`phys1.conservation-of-momentum`) | `conservation`, `collision-types` (elastic vs inelastic, KE lost), `two-d` (by components) |
| Center of Mass (`phys1.center-of-mass`) | `find-com` (two-part system), `com-motion` (moves as if the external force acted there), `com-in-air` (body moves can't change the path of the center of mass) |

- **Already covered in MTB by:** nothing yet; all four topics are MTB gaps. **Context, not coverage:** Mathlete Ski's Soft Landings (`learning-lab/soft-landings/`) covers this unit for Ski: a skier's landing on a sloped landing vs the flat, a sled bump on the run-out, and a spin off a kicker.

## 2. Scenarios to avoid

From `mtb-research/used-concepts.md`, `lesson-library/index.md` and the Ski lab for this unit:

| Concept | Status | How this brief handles it |
|---|---|---|
| Jump trajectories, airtime, takeoffs and landings (Jump Lab, Jump Trajectory Lab, Trail Dynamics Lab, Frame by Frame L5) | **heavily used** | Two skills (`landing-slope`, `com-in-air`) need something in the air and something landing, so this can't be avoided entirely; the reason is stated here. The recommended candidate uses **no ramp and no jump**. It uses a bunny hop over a 33 cm box on flat ground, which by definition has "no ramp or other means of launching" (F1), and drop-offs onto force platforms. The question changes from *where does the rider go?* (a trajectory) to *what are the two bodies, rider and bike, doing to each other?* Nothing is about a flight path's shape. |
| Ski's Soft Landings (same unit, other sport) | context | Not carried over. Soft Landings is one body (a skier) landing on snow terrain. This brief is two bodies (a rider and a bike) passing momentum between them, with measured forces from force platforms. Only the `landing-slope` skill overlaps, as it must. |
| Video analysis of a ride (Frame by Frame) | used once | Frame by Frame steps through a clip for kinematics. Here the data are published lab measurements (a force-platform table, a digitized hop's phase times), read for momentum, not position. No frame stepping. |
| Suspension, sag and damping (Suspension & Systems Lab) | used once | Suspension appears only as "something that lengthens the stop" (interaction time). No sag, no settings (MTB limit). |
| Pump tracks (Speed Without Pedals, the previous unit) | heavily used | Not used. |

## 3. Candidate applications (at least five)

**Variety rule:** five candidates from four areas: riding technique and coaching data (#1, #3), the industry and careers (#2, materials and load testing), components and mechanics (#4) and racing and events (#5). Two touch the "Not yet used" list: #2 (materials and load testing) and #4 (tire pressure and volume).

**Pass 1 (quick check, every candidate):**

| # | Application (what the student does) | Area | Skills it exercises | Grounding found in pass 1 | Repetition risk |
|---|---|---|---|---|---|
| 1 | **Two Bodies:** as an analyst in a (fictional) ride biomechanics lab, treat the rider and the bike as two bodies. Find the impulse of drop-off landings from force-platform data, the momentum the rider and bike pass between them in a bunny hop, and the one center of mass that keeps its parabola while the bike clears a box the center of mass alone couldn't | riding technique and coaching data | all 13: every topic | **Tier A:** two peer-reviewed ISBS biomechanics papers, full text read: a digitized bunny hop (Madigan & Barthels 1995) and force-platform drop-off landings (Phillips, Kilgas & Jensen 2015) | jumps and landings heavily used; new angle (two bodies, no ramp, measured forces) |
| 2 | **Drop Tower:** as a test technician in a (fictional) helmet test lab, run the US bicycle-helmet impact test: impact speed from drop height, Δp, the 300 g pass line, the liner's crush time, a force-time pulse, the 45° oblique anvil by components, rebound as an inelastic collision | the industry and careers (materials and load testing: not yet used) | strong on Momentum and Impulse and Impact Time and Force (oblique anvil = `landing-slope` physics); `collision-types` and `two-d` via rebound and the oblique anvil; weak on `conservation` (the anvil is fixed to a 135 kg base) and on Center of Mass | **Tier A:** 16 CFR 1203.17 and CPSC guidance; Virginia Tech Helmet Lab method; peer-reviewed oblique-impact studies (found but bot-blocked) | not used; but crash and head-injury framing |
| 3 | **Drop Zone:** force-platform landings only: how drop height raises the impact, the rear wheel taking more, what lengthening the stop does | riding technique and coaching data | Momentum and Impulse; Impact Time and Force; nothing for conservation or center of mass | **Tier A:** Phillips, Kilgas & Jensen 2015 (same as #1) | landings heavily used; covers 2 topics of 4 |
| 4 | **Rim Strike:** a falling-weight rig hits a wheel's edge to compare tire inserts: impact energy vs momentum, average force over the insert's crush | components and mechanics (tire pressure and volume: not yet used) | `momentum`, `impulse`, `interaction-time`, `average-force`, `momentum-vs-energy`; nothing for conservation or center of mass | **Tier B only:** trade-press rigs (a 19 kg hard-edged weight dropped onto a wheel; a wheel maker's impact jig). Brand-heavy; no peer-reviewed numbers found | not used; close to setup advice (pressures) |
| 5 | **Contact:** two four-cross racers lean into each other in a turn: momentum by components before and after | racing and events | `conservation`, `two-d`, `collision-types` only | **Tier A** for the event's rules (the UCI has a four-cross chapter and a card penalty system), **none found** for any contact's speeds or masses | racing analytics heavily used; makes crashes the content |

**Scores** (1–5 each):

| # | Math is necessary | Real grounding | Low repetition | Engaging for students | Feasible as an interactive | Total /25 |
|---|---|---|---|---|---|---|
| 1 | 5 | 5 | 3 | 5 | 4 | **22** |
| 2 | 3 | 5 | 5 | 4 | 4 | **21** |
| 3 | 3 | 5 | 2 | 4 | 5 | 19 |
| 4 | 3 | 3 | 4 | 3 | 4 | 17 |
| 5 | 3 | 2 | 2 | 3 | 3 | 13 |

**Pass 2 (deep sourcing):** #1 and #2. Their facts are in §5 (F1–F15 for #1; R1–R6 for #2, kept so the owner can choose it without starting over).

Why each lower-scoring candidate was set aside:
- **#2 Drop Tower** (runner-up): excellent sources and a fresh area, but momentum conservation between two moving bodies and all of Center of Mass would have to be bolted on: a helmet drop is one body hitting the Earth. Its head-injury framing also needs care with students. It would make a strong second tool or a later lab (§11, Q2).
- **#3 Drop Zone:** a subset of #1 (same study), covering only two topics.
- **#4 Rim Strike:** only trade-press tests with named products, and it sits next to tire-pressure advice, which the MTB limits forbid.
- **#5 Contact:** no source for any contact's numbers; the physics would be invented, and crashes would be the subject.

## 4. Recommended application

**Two Bodies.** The student joins a fictional ride biomechanics lab as its data analyst. The central question: *a rider and bike bunny-hop a 33 cm box with no ramp, but the pair's center of mass only rises about 28 cm in the time they're airborne (A3). How does the bike get over?* The answer is the whole unit: momentum passes between two bodies, rider and bike, through their hands and feet, while the center of mass of the pair does only what gravity and the ground allow.

- **Momentum and Impulse:** the momentum of the rider (75 kg) and bike (12.0 kg) at 4.6 m/s (F1, F2, F4), and the ground's impulse that launches them. Momentum vs kinetic energy: the same impulse given to the 12 kg bike and the 75 kg rider gives them very different speeds and energies (F6).
- **Impact Time and Force:** the drop-off study's force platforms (F10–F14). The peak summed force at three drop heights, 6.1 to 8.9 times the rider-and-bike weight. The momentum to stop from each height, an average force over a modelled stop (A5), why average is less than peak, impulse as the area under a force-time graph, and why a downslope landing (A6) stops only part of the velocity.
- **Conservation of Momentum:** in the air, the only external force is gravity, so pushes between rider and bike are internal. When the rider pulls the bike up, the bike's momentum gain is the rider's loss. The lighter bike moves more than the heavier body (F6, F7). Horizontal and vertical are handled separately by components (the study's own 2D plane, F4, F5). The landing, as the body settles onto the bike, is a perfectly inelastic "rejoin" with kinetic energy lost (A8).
- **Center of Mass:** the center of mass of rider plus bike (A9), the system's parabola (A3) and the study's own conclusion. The body's downward move lifts the bike, and must happen before the center of mass peaks (F7). Nothing the rider does in the air changes where the center of mass goes.

It's the strongest option because every topic is *required* by one real, measured situation. The numbers come from two peer-reviewed studies whose full texts were read (Tier A), and the bunny hop is a skill riders actually care about. It is also the clearest MTB case of `com-in-air` there is: a bike rising relative to the rider's center of mass, measured.

## 5. Verified facts

Access date for all rows: 2026-12-11. Both papers' full texts were read from the ISBS proceedings PDFs (the text extracted from the PDFs; the HTML abstract pages were read too).

**For #1, Two Bodies:**

| # | Claim (exact, with units) | Source (title, organization, URL) | Tier | Where in the source | Accessed | Scope / limits |
|---|---|---|---|---|---|---|
| F1 | A bunny hop is "a jump (usually over an obstacle) performed by a mountain biker riding a bicycle in which there is no ramp or other means of launching the cyclist." The study analysed one skilled rider, "21 years, 185 cm and 75 kg", hopping a "12 x 23 x 33 cm (length x width x height)" obstacle (a shoe box). | P.J. Madigan & K.M. Barthels, "A two-dimensional kinematic analysis of a 'bunny hop' performed by a skilled mountain biker", ISBS 1995 proceedings (13th International Symposium on Biomechanics in Sports), https://ojs.ub.uni-konstanz.de/cpa/article/view/2920 | A | Introduction; Methods and Procedures | 2026-12-11 | One rider, one representative trial, in a lab (the authors list both as assumptions). |
| F2 | "The trials were performed with a 12.0 kg … mountain bike equipped with toe clips"; it had front suspension. | same source as F1 | A | Methods and Procedures | 2026-12-11 | That bike's mass only. The paper names the bike's brand; the lab won't. |
| F3 | Phases: "The pre-jump phase was 0.578 seconds, the airborne phase lasted 0.476 seconds, and the post-jump phase 0.340 seconds" (total 1.394 s, 82 fields, "0.017 seconds" between fields). The airborne phase runs "from which the second wheel left the ground to when the first wheel returned to the ground". | same source as F1 | A | Results; Methods | 2026-12-11 | The abstract prints the pre-jump phase as 0.547 s. The results text gives 0.578 s, and 0.578 + 0.476 + 0.340 = 1.394 s matches the stated total, so 0.578 s is used (§11). |
| F4 | "The subject and bicycle traveled at an average horizontal velocity of 4.6032 ± 0.1052 meters/second"; "Horizontal velocities did not tend to vary during the 1.394 seconds for all of the points analyzed" (no pedalling or braking). | same source as F1 | A | Results | 2026-12-11 | Measured at the rear hub, one trial. |
| F5 | "the subject lifted the front wheel 0.034 seconds prior to lifting the rear wheel yet landed the front at the same time as the rear"; in the air "there was no upward or downward tilting of the bicycle". | same source as F1 | A | Results | 2026-12-11 | One trial. |
| F6 | "The early airborne data show the greater upward displacement of the 12.0 kg bike compared to a lesser downward displacement of the upper portion of the bike-rider system which had more mass." | same source as F1 | A | Results | 2026-12-11 | Qualitative (from the paper's Figure 1); no displacement values are given. |
| F7 | "during the airborne phase, a downward movement of the upper body causes upward movement of the rest of the bike-rider system. This downward movement must be done prior to the vertical peak of the system's center of gravity to result in lifting of the bicycle relative to the cyclist." | same source as F1 | A | Discussion | 2026-12-11 | The authors' interpretation of their data. |
| F8 | "It is likely that transfer of momentum within an airborne system is a key element in the performance of a bunny hop." | same source as F1 | A | Introduction | 2026-12-11 | Worded by the authors as a likelihood (a hypothesis the study set out to examine), and quoted that way. |
| F9 | Drop-off study: "Eight male mountain bikers participated"; "Mean age, height, and weight were 23.3 ± 1.5 years, 180.3 ± 6.8 cm, and 76.6 ± 6.3 kg". Drops: "29 cm, 48 cm, and 67 cm above the force platforms". Riders were told to "attempt to land flat on the force platforms". | K.C. Phillips, M.A. Kilgas & R.L. Jensen, "The influence of drop height on ground reaction forces in mountain biking", ISBS 2015 proceedings (33rd International Conference on Biomechanics in Sports, Poitiers), pp. 1157–1160, https://ojs.ub.uni-konstanz.de/cpa/article/view/6619 | A | Abstract; Methods | 2026-12-11 | Lab platform onto a level floor; eight riders, all on one test bike. |
| F10 | Three force platforms: the rear tire landed on two (recorded at "1,000 Hz"), the front tire on one ("400 Hz"). | same source as F9 | A | Methods | 2026-12-11 | |
| F11 | Mean summed peak vertical forces: **5442.343 N** (29 cm), **6799.632 N** (48 cm), **7877.567 N** (67 cm) (Table 1, ± 247.970, 240.112, 368.333 N). Each increase was significant. | same source as F9 | A | Results, Table 1 | 2026-12-11 | Peaks, not averages; no force-time curves or durations are published. |
| F12 | Rear vs front peaks (Table 2): rear **3358.254**, **3867.732**, **4424.670 N**; front **2084.089**, **2931.900**, **3452.896 N**. The rear tire's peak was significantly higher at each height. | same source as F9 | A | Results, Table 2 | 2026-12-11 | Rear and front add to Table 1's sums. |
| F13 | "When examining the combined average weight of the riders and the mountain bike, 884.8 N, summed peak GRFs were 6.1, 7.6, and 8.9 times higher" at the low, medium and high drops. | same source as F9 | A | Discussion | 2026-12-11 | 6799.632 ÷ 884.8 = 7.68; the paper prints 7.6. |
| F14 | "When landing from such features, impact forces are absorbed through both the suspension system and the rider"; "it is unknown how much of these forces were absorbed through the bike or the rider". | same source as F9 | A | Introduction; Discussion | 2026-12-11 | |
| F15 | The test bike's fork and rear shock each had 130 mm of travel and were "kept in the trail setting"; tires "193053 pascal (28 PSI)". | same source as F9 | A | Methods | 2026-12-11 | Recorded only to describe the study. Not a setting to show students as advice (MTB limit), and the paper's brand names aren't used. |

**For #2, Drop Tower (runner-up, kept for the owner's choice):**

| # | Claim | Source | Tier | Where | Accessed | Scope / limits |
|---|---|---|---|---|---|---|
| R1 | Impact velocity: flat anvil "6.2 m/s±3% … (Typically, this requires a minimum drop height of 2 meters…)"; hemispherical and curbstone anvils "4.8 m/s±3% … (Typically, this requires a minimum drop height of 1.2 meters…)". | 16 CFR § 1203.17, Impact attenuation test, via Cornell LII, https://www.law.cornell.edu/cfr/text/16/1203.17 | A | (b)(3) Impact velocity | 2026-12-11 | US bicycle-helmet standard. |
| R2 | "The combined mass of the drop assembly … shall be 5.0±0.1 kg"; the base is "a solid mass of at least 135 kg". | same source as R1 | A | (a)(4), (a)(1) | 2026-12-11 | |
| R3 | "A helmet fails the test if any of the samples tested under any of the conditions described above shows a peak acceleration of more than 300 g." | CPSC, Bicycle Helmets FAQ, https://www.cpsc.gov/FAQ/Bicycle-Helmets | A | "How do I know if a helmet fails the impact attenuation test?" | 2026-12-11 | |
| R4 | Conditioning: cold "between 1 °F and 9 °F (-17 °C and -13 °C)", hot "between 117 °F and 127 °F (47 °C and 53 °C)", and water immersion "for 4 to 24 hours". | same source as R3 | A | Conditioning | 2026-12-11 | |
| R5 | Scope: "any headgear marketed as protecting a bicycle rider from head injury while riding"; "Bicycle helmets that fail any of the requirements violate the Consumer Product Safety Act." | same source as R3 | A | Scope | 2026-12-11 | |
| R6 | Virginia Tech Helmet Lab: "We rate each bike helmet based on the results of 24 impact tests"; "We test 6 locations … at medium and high impact energies"; "We measure linear acceleration and rotational velocity for each impact." | Virginia Tech Helmet Lab, Bicycle Helmet Ratings, https://www.helmet.beam.vt.edu/bicycle-helmet-ratings.html | A | Method | 2026-12-11 | Its speeds and anvil angle aren't on the page. |

## 6. Modeling assumptions

| # | Assumption | What it simplifies | Why it's reasonable | Based on facts |
|---|---|---|---|---|
| A1 | g = 9.8 m/s² | gravity | The course standard (Jump Lab and the kit use 9.8). | — |
| A2 | Two bodies: the rider (75 kg) and the bike (12.0 kg), 87 kg in all. Each is treated as one rigid body. | The study's "upper" and "lower" portions (legs and arms move with the bike) | Two masses keep conservation to one equation; F6 already contrasts "the 12.0 kg bike" with the heavier body. | F1, F2, F6 |
| A3 | In the air, the pair's center of mass is a projectile; takeoff and landing heights are equal. With airtime 0.476 s it rises g t²/8 ≈ 0.278 m, at a launch vertical speed g t/2 ≈ 2.33 m/s. | Wheels leave and return at slightly different times (F5); the center of mass isn't measured in the paper. | A textbook projectile; it explains, in the study's own words, why the bike must rise *relative to* the center of mass (F7) to clear 0.33 m. Labelled as a model. | F3, F5, F7 |
| A4 | A drop-off: the pair leaves a platform edge and falls the drop height; the vertical speed at touchdown is √(2gh) (0.29 m → 2.38 m/s; 0.48 m → 3.07 m/s; 0.67 m → 3.62 m/s). Horizontal speed doesn't change. | The riders' own absorbing moves before contact; the platform lip | Free fall from rest vertically, the simplest honest model. | F9 |
| A5 | The stop after touchdown: a modelled duration Δt with a triangular force pulse. Its peak is the study's summed peak, so the average force is less than the peak. At 48 cm, a triangle peaking at 6799.6 N whose area covers Δp (87 kg × 3.07 m/s) plus the weight's impulse lasts about 0.10 s. | The real force-time curve isn't published (F11 is peaks only) | Gives `force-time-graphs` and `average-force` real anchors (the peaks) while labelling the time as a model. | F11, F13 |
| A6 | A downslope landing (a fictional transition, e.g. 25°): only the velocity component perpendicular to the ground is stopped; the component along it is kept. | Friction, the wheels' rolling | The physics of `landing-slope`. The study's riders landed flat (F9), which is the comparison case. | F9 |
| A7 | In the air, no horizontal external force acts (air resistance ignored), so horizontal momentum is conserved. Gravity acts on the whole system, so vertical pushes between rider and bike change their individual momenta but not the system's. | Air drag | Matches F4: horizontal velocities didn't vary across the hop. | F4, F6, F7 |
| A8 | Landing "rejoin": as the body settles onto the bike, the two are treated as a perfectly inelastic collision (they end at one speed), with the kinetic energy lost going into legs and suspension. A rebound example (a dropped wheel) shows the elastic end of the scale. | Muscles doing negative work over time | Gives `collision-types` a natural pair; F14 says the energy goes into rider and suspension. | F14 |
| A9 | Center-of-mass heights: rider's center of mass ~1.0 m and bike's ~0.45 m above the ground while riding (classroom numbers). | The real values vary by rider and bike and aren't in the sources | Only needed for a two-part `find-com` calculation; labelled fictional. | — |
| A10 | Classroom rounding: 75 kg, 12 kg, 4.6 m/s, airtime 0.48 s, drops 0.29 / 0.48 / 0.67 m, the summed peaks to 3 significant figures (5440, 6800, 7880 N), and the combined weight 884.8 N kept as published. | Real values carry more digits | Keeps real proportions; every value traces to F1–F13. | F1–F13 |

The proposed classroom numbers: rider 75 kg, bike 12 kg (87 kg); horizontal speed 4.6 m/s; airtime 0.48 s; box 0.33 m. Drops 0.29, 0.48 and 0.67 m with summed peaks 5440, 6800 and 7880 N (rear 3360 / 3870 / 4420 N; front 2080 / 2930 / 3450 N). Combined weight 884.8 N; downslope 25° (fictional).

## 7. Fictional elements

- **The lab:** a fictional ride biomechanics lab and its analyst role (the student). Label: "a fictional lab; its data are from two published studies, credited where shown."
- **The test rider and bike** in worked examples are composites built from the studies' numbers. Label: "classroom numbers based on published research".
- **The downslope landing (A6), the stop time (A5), and the center-of-mass heights (A9)** are modelled. Label: "model value, not measured".
- No real brands: the studies' bike and suspension brands aren't named in the lab.

## 8. Careers

| Career | What they do | Math connection | Source |
|---|---|---|---|
| Bioengineer / biomedical engineer (including biomechanics engineers) | "Bioengineers and biomedical engineers combine engineering principles with sciences to design and create equipment, devices, computer systems, and software." The page lists "Biomechanics engineers" as one type. | impulse, forces and the motion of bodies, as the two studies measure | BLS Occupational Outlook Handbook, https://www.bls.gov/ooh/architecture-and-engineering/biomedical-engineers.htm (Summary; What They Do), accessed 2026-12-11 |
| Mechanical engineer | "Mechanical engineers design, develop, build, and test mechanical and thermal sensors and devices." | impact loads on frames and suspension | BLS Occupational Outlook Handbook, https://www.bls.gov/ooh/architecture-and-engineering/mechanical-engineers.htm (Summary), accessed 2026-12-11 |

## 9. Events and industry examples

- **The International Society of Biomechanics in Sports (ISBS)**, whose conference proceedings published both studies (1995 and 2015). Named as the source, never as affiliation.
- **The two universities' studies** (California Polytechnic State University, San Luis Obispo; Northern Michigan University) are credited as the research, not as partners.
- No race events are needed. For #2, the US Consumer Product Safety Commission's helmet standard (R1–R5) and the Virginia Tech Helmet Lab (R6) would be the named context.

## 10. Required disclaimers

- **Not riding advice:** "This lab studies published measurements of a bunny hop and of drop-off landings. It isn't a guide to doing either. Don't try a hop, a drop or a landing because of a number here." (MTB limit. The 1995 paper includes how-to instructions; the lab must not reproduce them.)
- **Not bike setup:** "The study bikes' suspension and tire details describe the research, not settings to copy." (MTB limit.)
- **Models labelled:** "The stop time, the downslope landing and the center-of-mass heights are model values, not measurements."
- **Small studies:** "One rider (the bunny hop) and eight riders (the drops): what they measured, not what every rider does."
- **Fiction:** "The lab and its analyst are fictional; the data come from two published studies."

## 11. Open questions for the owner

1. **Concept:** Two Bodies (recommended, 22/25) or Drop Tower, the helmet test lab (runner-up, 21/25)? Drop Tower uses a scenario not yet used and has excellent sources, but has no natural two-body conservation or center of mass.
2. **Drop Tower later?** It could become a second tool for Impact Time and Force, or a lab in Unit 12 (Engineering). Its head-injury framing would need a careful tone either way.
3. **Jumps and landings repetition:** the brief argues the angle is new (two bodies, no ramp, measured forces). Is that enough, given four labs already do jumps?
4. **Working name:** "Two Bodies"; authoring will propose the module name.
5. **Not verified:**
   - **The peer-reviewed oblique helmet-impact studies** (PMC6743977, PMC6928098) returned a bot-check page, and the Springer article 10.1007/s10439-021-02785-0 redirected to a login. They matter only to the runner-up. The 45° anvil and 6.2–6.5 m/s speeds come from search summaries and are **not verified**.
   - **ASTM F1952 (downhill helmet standard):** paywalled; its numbers (6.2 m/s flat, 300 g) came from a search snippet of the 2000 edition only. **Not verified.**
   - **Madigan & Barthels' abstract** prints the pre-jump phase as 0.547 s, against 0.578 s in the results text. The results value is used because it sums to the stated total (F3).
   - **The bike mass in the drop study** isn't stated. 884.8 N less the riders' mean 76.6 kg × 9.8 suggests about 13.7 kg, but that's an inference, not a fact. The lab uses the hop study's 12.0 kg bike instead (A2).
   - **Careers:** a sports biomechanist with a sport-specific official profile wasn't found; the BLS bioengineer page's "biomechanics engineers" is used instead.
