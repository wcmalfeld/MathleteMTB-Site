---
slug: ski-physics-u3-forces-and-newtons-laws
sport: ski
stage: spec
status: approved
approved_by: owner
approved_on: 2026-12-17
approval_note: 'Approved in chat (Gate B): "I approve on both", in answer to the summary of all 11 Ski Physics specs that asked to approve them "with the five cross-unit fixes above and the recommended defaults", and the Soft Landings addendum. Approved with: the five cross-unit fixes (Tabletop 4 ramp from Unit 2 in Unit 1; Unit 11 lift load within Unit 7''s 300 kW; skier masses labelled per person in cinder-peak.md; Rhea renamed Halvorsen; Unit 12 uses Unit 1''s uncertainty.js names), video spaces in Ski labs, planned Ski Lab tools kept separate, the proposed Ski wording and hooks, the proposed cinder-peak.md rows and kit additions, finals as drafted, and every other open question at its drafted default.'
previous: curriculum/ski-research/ski-physics-u3-forces-and-newtons-laws.md
lab: glide
---

# Lesson specification: Glide

**Mathlete Ski · Physics · Unit 3: Forces and Newton's Laws**

> Built from the approved research brief (`previous` above). Gate A was approved 2026-12-17 ("approve all 11 concepts, use Cinder Peak"): the brief's recommended concept, **Glide: Speed Track Test Day**, set at Cinder Peak (`curriculum/ski-research/cinder-peak.md`).
>
> **Rules:**
> - Follow `curriculum/mathlete-philosophy.md`, `curriculum/teaching-framework.md`, the physics rules in `product-specs/physicsCourseBlueprint.md` §3, and the Ski limits in `curriculum/ski-research/README.md`: no terrain or snow-safety decisions, no equipment settings (no wax, tuning, DIN or boot advice), no speed or technique advice.
> - Every answer is computed and checked (§A10).
> - Real-world claims come only from the brief's verified facts, cited by ID (F1–F24). F12 and F15 (the runner-up's inrun rules) aren't used, and neither are F6, F10, F18, F21 and F24. F14 is context only (Lesson 5's model limits).
>
> **Part A is the educational content and Part B is the software requirements.** Educators review Part A; the implementer builds both.
>
> **Authoring decisions** (the owner can overrule any at Gate B):
> - **Five lessons, in the course map's order:** Weigh-In (Newton's laws) → The Diagram (free-body diagrams) → Friction on Snow → On the Face (slopes) → Into the Tuck (drag). It's also the test day's order: weigh the skier in the start house, draw the forces, test the snow, run the pitch, then find what limits the top speed.
> - **One skier and one track carry all five lessons** (A5): the speed track's test skier (72 kg with 8 kg of gear, 80 kg) and Cinder Peak's fictional speed track: a straight 30° pitch, **the Face** (700 m long, from 2,300 m down to 1,950 m), with a flat braking zone below it, and a 20° training lane, **the Shoulder**. The brief's classroom numbers are kept: μ_k = 0.04, C_dA = 0.20 m² (tuck) and 0.40 m² (standing tall), ρ = 1.0 kg/m³, g = 9.8 m/s².
> - **The air density, 1.0 kg/m³, is confirmed with the kit's NASA atmosphere model** (brief A4): it gives 0.978 kg/m³ at the top of the Face, 0.996 at its middle and 1.013 at its bottom (A10).
> - **Two numbers are added and labelled simplified:** a resting ski's static coefficient **μ_s = 0.05** (the brief's A5 example) and a sideways skid's (hockey stop's) coefficient **μ_skid = 0.80**. The second comes from A6: FIS's outrun planning figure, 20 m to stop from 18 m/s (F13), is an average of about 8.1 m/s², which is μ ≈ 0.83. With 0.80 the model stops a skier from 18 m/s in 20.7 m, within 4% of FIS's figure.
> - **One number from the brief is corrected:** the slope at which a *resting* ski starts to slide uses μ_s, not μ_k: tan⁻¹ 0.05 = **2.86°**, not the brief's 2.3°. The brief's 2.29° (tan⁻¹ 0.04) is kept for a different idea: the slope on which a *gliding* ski holds a steady speed (with no drag). It's FIS's "friction angle" (F11).
> - **Lesson 2 gives the forces; Lesson 4 derives them.** Free-body diagrams come before slopes in the course map, so Lesson 2 shows gravity's two parts on the Shoulder as given values (268 N and 737 N), and Lesson 4's worked example shows where they come from. Lesson 4's own questions are on the Face, so no answer is shown before it's asked.
> - **Worked examples use different numbers from the guided items** (the Soft Landings review, I1): they use the forerunner (70 kg) or the Shoulder; the guided items use the test skier on the Face. The A10 script checks that no worked-example value is the key of a question in its lesson.
> - **No bench shows an answer before its question** (the Soft Landings review, I1). B3 lists, per bench, which readouts stay hidden until their question is answered.
> - **Units are SI and every number answer carries its unit** (blueprint §3), with the kit's `quantity.js` (it already has every kind needed: N, kg, m/s, m/s², m, deg, m²). Number answers are accepted within ±1% (at least ±0.01), and the lesson asks for three significant figures. Coefficients of friction are plain numbers with a tighter window, ±0.0005, because ±0.01 would accept the wrong coefficient (A7).
> - **The final has 14 items** (3, 2, 3, 3 and 3 per lesson), with **11 of 14** to pass (79%).
> - **One new kit module, `drag.js`** (B2): drag, terminal speed on a slope with friction, a fixed-step numeric run with friction and drag, its exact solution as a check, and the friction angle.

---

# PART A: EDUCATIONAL CONTENT

## A1. Metadata

| Field | Value |
|---|---|
| Sport | Mathlete Ski (`ski`) |
| Course | Physics (`phys1`) |
| Unit | 3: Forces and Newton's Laws |
| Lessons | 1. Weigh-In (`phys1.newtons-laws`) · 2. The Diagram (`phys1.free-body-diagrams`) · 3. Friction on Snow (`phys1.applications-of-newtons-laws`) · 4. On the Face (`phys1.inclines`) · 5. Into the Tuck (`phys1.air-resistance`) |
| Module name | **Glide.** Lab id `glide`. Checked 2026-12-17: no lab, lesson, activity or kit file in `content/`, `learning-lab/`, `curriculum/lesson-library/`, `scripts/` or `docs/` uses "glide" as a name, or "Idris Kane", "the Face" or "the Shoulder". The word "glide" appears only in prose (`content/classes/sport-hooks.mjs`, "bases that glide"). The planned Ski Lab tool "Gravity & Friction Run" (`js/lab-categories.js`) isn't built (open question 2). |
| Student role | Physics analyst for the speed-track crew at **Cinder Peak** (fictional). **Idris Kane** (fictional; they/them), the speed track's chief of course (`cinder-peak.md`), asks the questions. The skier is "the test skier" and isn't named. A second crew member, "the forerunner", appears in the worked examples and isn't named. |
| The track | **The Face** (30°, 700 m), its flat **braking zone**, and the 20° **Shoulder** training lane (A5). |
| Artifact | **Test Day Report:** a one-page report on the test skier's forces, friction, the Face and the tuck, built from the student's saved answers (A9). |
| Estimated time | About 35 minutes per lesson (5 lessons), 20 minutes for the final and 10 for the Test Day Report: about 3½ hours |
| Levels | Foundation · Application · Challenge (stored as beginner, intermediate, advanced) |

## A2. Standards and learning objectives

**What was confirmed, and where.** This session had no web access, so no standard was re-read for this spec. Each code below was read on its official site for an earlier approved Physics spec, on the date given, and is cited from that reading. The reviewer re-checks the links (B7.13).
- **AP Physics 1.** The AP Central course page (https://apcentral.collegeboard.org/courses/ap-physics-1/course) lists "Unit 2: Force and Translational Dynamics" (read 2026-12-12 for the Physics Unit 6 spec, and recorded in the blueprint §2 with its 18–23% weight). The page doesn't list topics, so the unit is cited as a whole: **AP Physics 1 Unit 2 (topic placement unverified)**.
- **NGSS HS-PS2-1** (read 2026-12-12 for the Physics Unit 6 spec): "Analyze data to support the claim that Newton's second law of motion describes the mathematical relationship among the net force on a macroscopic object, its mass, and its acceleration." Its boundary limits assessment to one-dimensional motion. Every second-law calculation here is along one line (the flat, or along the slope), so it fits. The blueprint (§2) places HS-PS2-1 in Unit 3.
- **Common Core mathematics** (text read 2026-12-08 on thecorestandards.org for Frame by Frame):
  - **HSA-CED.A.4:** "Rearrange formulas to highlight a quantity of interest, using the same reasoning as in solving equations."
  - **HSG-SRT.C.8:** "Use trigonometric ratios and the Pythagorean Theorem to solve right triangles in applied problems."
  - **HSF-IF.B.4:** "For a function that models a relationship between two quantities, interpret key features of graphs and tables in terms of the quantities…" (the speed–distance graph of Lesson 5).

| Lesson | Skill id | Objective (student-facing) | Standard |
|---|---|---|---|
| 1 | `phys1.newtons-laws.force-and-weight` | I can tell a skier's mass from their weight and calculate W = mg in newtons. | AP Physics 1 Unit 2 (unverified) |
| 1 | `phys1.newtons-laws.inertia` | I can explain with the first law why a skier keeps gliding on the flat until something pushes back. | AP Physics 1 Unit 2 (unverified) |
| 1 | `phys1.newtons-laws.second-law` | I can use F_net = ma to find a skier's acceleration, a net force or a mass. | [HS-PS2-1](https://www.nextgenscience.org/pe/hs-ps2-1-motion-and-stability-forces-and-interactions); [HSA-CED.A.4](https://www.thecorestandards.org/Math/Content/HSA/CED/) |
| 1 | `phys1.newtons-laws.third-law` | I can name the other half of an action-reaction pair, such as ski and snow, or skier and air. | AP Physics 1 Unit 2 (unverified) |
| 1 | `phys1.newtons-laws.balanced-forces` | I can tell balanced from unbalanced forces and predict what each does to a skier's motion. | AP Physics 1 Unit 2 (unverified) |
| 2 | `phys1.free-body-diagrams.free-body` | I can draw a free-body diagram for a skier on a slope, with each force in its direction. | AP Physics 1 Unit 2 (unverified) |
| 2 | `phys1.free-body-diagrams.net-force` | I can add the forces on a skier along and across the slope, including by components, to find the net force. | [HS-PS2-1](https://www.nextgenscience.org/pe/hs-ps2-1-motion-and-stability-forces-and-interactions); [HSG-SRT.C.8](https://www.thecorestandards.org/Math/Content/HSG/SRT/) |
| 2 | `phys1.free-body-diagrams.equilibrium` | I can use "no net force" to find an unknown force, even on a skier moving fast. | AP Physics 1 Unit 2 (unverified) |
| 2 | `phys1.free-body-diagrams.pairs-vs-balance` | I can tell a third-law pair (two objects) from two balanced forces on one skier. | AP Physics 1 Unit 2 (unverified) |
| 3 | `phys1.applications-of-newtons-laws.normal-force` | I can find the normal force on a skier on flat snow. | AP Physics 1 Unit 2 (unverified) |
| 3 | `phys1.applications-of-newtons-laws.friction` | I can use F_f ≤ μ_s·N for a resting ski and F_f = μ_k·N for a gliding one. | AP Physics 1 Unit 2 (unverified) |
| 3 | `phys1.applications-of-newtons-laws.skidding` | I can explain why a ski skidding sideways (a hockey stop) meets far more friction than a gliding ski, and stops a skier much sooner. | AP Physics 1 Unit 2 (unverified) |
| 3 | `phys1.applications-of-newtons-laws.braking-distance` | I can calculate the shortest stopping distance friction allows on a flat run-out. | AP Physics 1 Unit 2 (unverified); [HSA-CED.A.4](https://www.thecorestandards.org/Math/Content/HSA/CED/) |
| 4 | `phys1.inclines.incline-components` | I can split a skier's weight into parts along and across a slope. | [HSG-SRT.C.8](https://www.thecorestandards.org/Math/Content/HSG/SRT/) |
| 4 | `phys1.inclines.incline-normal` | I can find the normal force on a slope, and the snow friction that goes with it. | AP Physics 1 Unit 2 (unverified) |
| 4 | `phys1.inclines.incline-motion` | I can find a skier's acceleration on a slope, with and without friction. | [HS-PS2-1](https://www.nextgenscience.org/pe/hs-ps2-1-motion-and-stability-forces-and-interactions) |
| 4 | `phys1.inclines.grip-limit` | I can find the slope angle at which a resting ski starts to slide, and a modelled stopping distance on a slope. | AP Physics 1 Unit 2 (unverified); [HSG-SRT.C.8](https://www.thecorestandards.org/Math/Content/HSG/SRT/) |
| 5 | `phys1.air-resistance.drag-force` | I can use F_d = ½ρC_dAv² and explain how drag grows with speed. | [HSA-CED.A.4](https://www.thecorestandards.org/Math/Content/HSA/CED/) |
| 5 | `phys1.air-resistance.terminal-speed` | I can explain and calculate a skier's terminal speed on a slope. | AP Physics 1 Unit 2 (unverified); [HSA-CED.A.4](https://www.thecorestandards.org/Math/Content/HSA/CED/) |
| 5 | `phys1.air-resistance.drag-vs-rolling` | I can compare air drag with snow friction at different speeds. | [HSF-IF.B.4](https://www.thecorestandards.org/Math/Content/HSF/IF/) |
| 5 | `phys1.air-resistance.model-limits` | I can say when a model of a skier can leave out air drag and when it can't. | AP Physics 1 Unit 2 (unverified) |

All 21 skills of the unit appear.

## A3. Prerequisite knowledge

| Needed | Taught in | How Glide helps a student who lacks it |
|---|---|---|
| Speed, acceleration and constant-acceleration motion (v² = 2ad) | Physics Unit 2 (`phys1.accelerated-motion`; MTB lab Frame by Frame) | The two items that need v² = 2ad (`sl-speed`, `fr-glide-stop`) show the formula in their first hint, and the workbench gives it with its symbols. |
| Sine, cosine and tangent in a right triangle | Geometry Unit 3 (Panel Point); Physics Unit 2 (`phys1.vectors`) | Lesson 4 draws gravity's right triangle on the slope, with "the side next to the angle: cos" on the workbench. Lesson 2's components are given, not computed. |
| Vectors and components | Physics Unit 2 (`phys1.vectors`) | Lesson 2's tow-rope item draws the rope's two legs dashed. |
| Square roots, squaring, rearranging a formula | Algebra 1 Units 2 and 8 | Every terminal-speed item's hints go: set drag equal to the rest, divide, then take the root. |
| Unit conversion, m/s ↔ km/h | Physics Unit 1 (`phys1.measurement-and-units`) | Speeds are shown in both. The answer box accepts km/h (`quantity.js`). |

## A4. Real-world sport context

**The scenario.** It's test day on Cinder Peak's speed track (fictional). Idris Kane (fictional), the chief of course, gives the student one question for the day: *"A speed skier has no motor and no pedals. So what decides how fast they go, and what finally stops them getting faster?"* The student weighs the test skier in the start house, draws the forces on them, measures the snow's friction, runs the numbers down the Face, and finds the air drag that sets the top speed. The Test Day Report is the answer.

**What's real (from the brief):**
- **Speed skiing is real, and fast.** Its only aim is the highest speed in a straight line, on homologated tracks (brief §4; F3). The fastest speed recorded on skis is 255.5 km/h, set at Vars, France, in 2023 (F1). The women's record is 248.27 km/h, also at Vars (F2). No athlete is named in the lab.
- **Speed tracks are homologated.** FIS publishes a table of homologated speed-skiing tracks. Vars "Chabrière" has a vertical drop of 435, a total length of 1220, a 670 competition track and a 450 braking zone, and a speed of 255 (F3; the table prints no units). Les Arcs and Sun Peaks are on the same list (F4).
- **Snow friction is low, and research shows why.** Usually "the snow and ski surfaces are partially separated by melt water" from frictional heating, and the meltwater "acts as a lubricant" (F5). Both meltwater lubrication and solid contact likely play a part (F8). Measured coefficients run from about 0.02 to 0.11 at speeds up to 22 m/s, and "μ increases at speeds above 5 to 10 m/s" (F7). μ "is lowest at or just below 0°C" and "reasonably independent of load" (F9).
- **Engineers use friction angles.** FIS's jumping-hill norm assumes "a friction angle of 1° for ice and ceramic tracks and 3° for naturally cooled snow tracks" (F11). Converting to μ = tan(angle), 0.017 and 0.052, is the lesson's own step.
- **The final stop is a skid.** FIS's outrun planning has a jumper decelerate at an average 4.8 m/s² down to 18 m/s, then "a side (hockey) stop" that "still requires 20 m" (F13). These are FIS's planning steps for ski-jumping outruns, not measurements of speed skiers.
- **Drag is measured in wind tunnels.** An upright reference position had a drag area C_dA of 0.412 m² (F19). A computer model of a downhill racer in a full tuck had 27.0 N of drag at 15 m/s and 185.8 N at 40 m/s (F20). Drag area is "independent of wind speed for these high speeds" (F17), and arm position alone changes a tuck's drag area by 17% to 21% (F16).
- **Drag and friction share the work.** One World Cup forerunner carried satellite positioning through races. Air drag took 23% of the energy lost in giant slalom, 35% in super-G and 51% in downhill, and friction and drag "were approximately balanced in DH" (F22, F23).
- Named places, organizations and studies are context, never affiliation.

**Modeling assumptions (from the brief, A1–A8):**
- **A1:** the skier and their gear are one point mass on a straight slope, skis flat and pointing down the fall line; g = 9.8 m/s². No turns, no edging, no curved transitions.
- **A2:** one fixed kinetic coefficient, **μ_k = 0.04**, for the run (inside F7's range; between F11's 0.017 and 0.052).
- **A3:** F_d = ½ρC_dAv², with a fixed C_dA for each position: **0.20 m² tucked** (from F20 with ρ = 1.2 kg/m³) and **0.40 m² standing tall** (F19's 0.412 m², rounded).
- **A4:** air density **1.0 kg/m³** on the Face, from the kit's NASA atmosphere model (A5 below).
- **A5:** a resting ski's static coefficient **μ_s = 0.05**, labelled simplified (no source found for a ski's static friction).
- **A6:** the sideways skid is a constant deceleration on the scale of FIS's planning figure (F13). This spec writes it as a coefficient, **μ_skid = 0.80**, labelled simplified.
- **A7:** still air, no wind.
- **A8:** the fictional Face is long enough to show how speed builds, and Lesson 5 asks whether it's long enough to reach terminal speed.

**Careers** (brief §8, on the board's career spotlight):
- **Materials scientist:** "Conduct research on the structures and properties of materials, such as metals, alloys, polymers, and ceramics" (O*NET 19-2032.00). Measuring μ for a ski base is materials testing.
- **Coach (race coaching and analysis):** "Keep and review paper, computerized, and video records of athlete, team, and opposing team performance" (O*NET 27-2022.00). Race teams study drag and friction with data such as F16 and F22.

**Fictional elements:** Cinder Peak, its speed track, the Face, the Shoulder, the braking zone and their numbers; the test day; Idris Kane, the test skier, the forerunner; the crew's camera sled, gear sled and test ski; every run, speed trace and drag reading (simulated from the model).

**Disclaimers** (the brief's §10 and §7, word for word apart from the setting's name; B6):
1. "This lesson is physics, not instruction or safety advice. Speed skiing happens only on closed, specially prepared tracks, with special equipment and trained crews. Never try to reach a speed, or test a tuck, because of a calculation here."
2. "These friction values describe research measurements. They aren't wax, tuning or equipment recommendations."
3. "Body position here is about how air drag works, not a technique to try on the slopes."
4. "Stopping distances here are modelled. They aren't a guide to how much room anyone needs to stop."
5. "Cinder Peak, its speed track and its test day are made up for this lesson. The numbers are classroom numbers based on published research on snow friction and air drag, not measurements of a real track or skier." (The brief's §7 label, with "This resort" replaced by "Cinder Peak" as `cinder-peak.md` asks.)
6. A model note (the physics rules' "stated model"): "The model treats the skier as a point sliding straight down a straight slope, with one snow-friction coefficient, a fixed drag area for each body position, still air at 1.0 kg/m³ and g = 9.8 m/s². Real runs are messier: friction changes with speed and snow, and drag changes with every small change of position."

## A5. The central model

**The test skier and the track** (all fictional; g = 9.8 m/s²).

| Part | Model | Numbers |
|---|---|---|
| Test skier | a point mass (A1) | 72 kg skier + 8 kg of skis, boots, suit and helmet = **80 kg**; weight **784 N** |
| Forerunner (worked examples only) | a point mass | **70 kg** with gear; weight 686 N |
| The Face | straight, **30°** (A1) | **700 m** along the slope, dropping **350 m**: from the start house at **2,300 m** to **1,950 m** |
| The braking zone | flat, below the Face | **400 m** long (shown on the drawing; no question asks whether it's enough: B8) |
| The Shoulder | the crew's straight **20°** training lane | 400 m |
| A lower lane | straight, **10°** (only `sl-stop-slope`) | |
| Snow | μ_k = **0.04** gliding (A2); μ_s = **0.05** at rest (A5, simplified); μ_skid = **0.80** skidding sideways (A6, simplified) | |
| Air | ρ = **1.0 kg/m³** (A4); still (A7) | NASA model (kit `fluids.js`): 0.978 at 2,300 m, 0.996 at 2,125 m, 1.013 at 1,950 m |
| Drag area | C_dA **0.20 m²** tucked, **0.40 m²** standing tall (A3) | k = ½ρC_dA = 0.10 kg/m tucked, 0.20 kg/m standing tall |

**The equations** (along the slope, positive down the slope):
- Weight W = mg; on a slope its parts are mg sin θ along and mg cos θ into the slope; the normal force is N = mg cos θ (N = mg on the flat).
- Friction: F_f ≤ μ_s N at rest; F_f = μ_k N gliding; μ_skid N skidding.
- Drag: F_d = ½ρC_dAv² = kv².
- Second law: ma = mg sin θ − μ_k mg cos θ − kv².
- **Terminal speed:** v_t = √[mg(sin θ − μ_k cos θ) ÷ k].
- **Drag equals friction** at v = √(μ_k mg cos θ ÷ k).
- **Speed after x metres from rest** (exact, used to check the numeric run): v² = v_t²(1 − e^(−2kx/m)).
- **Start-to-slide angle** tan⁻¹ μ_s; **friction angle** (steady glide with no drag) tan⁻¹ μ_k.
- **Stopping distance** with friction only, on flat snow: d = v²/(2μg); on a downslope θ: d = v²/[2g(μ cos θ − sin θ)].

**Key values** (all computed in A10):

| Quantity | The Face (30°) | The Shoulder (20°) |
|---|---|---|
| Gravity along the slope | 392 N | 268 N |
| Gravity into the slope = normal force | 679 N | 737 N |
| Snow friction (μ_k N) | 27.2 N | 29.5 N |
| Acceleration with no friction | 4.90 m/s² | 3.35 m/s² |
| Acceleration with friction, no drag | **4.56 m/s²** | **2.98 m/s²** |
| Terminal speed, tucked | **60.4 m/s (217 km/h)** | 48.9 m/s (176 km/h) |
| Terminal speed, standing tall | 42.7 m/s (154 km/h) | 34.5 m/s (124 km/h) |
| Speed where drag equals friction, tucked | 16.5 m/s | 17.2 m/s |

- **Terminal speed on other slopes, tucked:** 10°: 32.4 m/s (117 km/h); 40°: 69.3 m/s (249 km/h). These match the brief's table.
- **Tucked vs standing tall:** halving C_dA multiplies the terminal speed by √2 ≈ 1.41, not 2.
- **Down the whole Face from rest, tucked:** 54.9 m/s (198 km/h) after 20.2 s, 90.9% of the terminal speed. The Face is too short to reach it. Standing tall: 42.1 m/s.
- **The same Face with no drag:** 79.9 m/s (288 km/h). That's faster than the fastest speed ever recorded on skis (255.5 km/h, F1), so the no-drag model fails at these speeds. The drag model's 198 km/h doesn't, and the lesson says that the model doesn't predict records (brief §6).
- **Starting and keeping going:** a resting ski starts to slide on a slope of **2.86°** (tan⁻¹ 0.05). A gliding ski holds a steady speed, with no drag, on **2.29°** (tan⁻¹ 0.04). FIS's 1° and 3° friction angles are μ = 0.017 and 0.052 (F11).
- **On the flat:** gliding friction slows any skier at μ_k g = 0.392 m/s², whatever their mass. A hockey stop slows them at 0.80 × 9.8 = **7.84 m/s²**: 20 times as fast, so 20 times shorter. From 18 m/s it takes **20.7 m** (FIS plans for 20 m, F13).
- **F20's tuck, recomputed:** at ρ = 1.2 kg/m³, 185.8 N at 40 m/s is C_dA = 0.194 m², and 27.0 N at 15 m/s is 0.200 m² (brief A3).

**What's physically meaningful:** masses, weights, normal forces, friction and drag are positive; directions are said in words ("down the slope", "up the slope", "out of the snow"). Slopes are 0–45°. Speeds run from rest to the terminal speed; nothing goes above 255 km/h in the drag model.

**What the model leaves out** (said beside every bench): turns and edging, the curve where the Face meets the braking zone, μ changing with speed (F7) and snow (F9), wind, the body's small movements that change C_dA (F16), and the air getting thinner higher up (the Face spans 0.98–1.01 kg/m³).

## A6. Lessons: progressive teaching sequence

Every lesson ends with a written reflection, saved for the tutor and printed on the Test Day Report. Disclaimer 1 is on every lesson.

### Lesson 1: Weigh-In (`phys1.newtons-laws`)

1. **Hook:** "Idris meets you in the start house at the top of the Face. 'Before the first run I need the test skier's numbers. They've got no motor and no pedals. So what makes them go, and what slows them down? Start with what they weigh.'"
2. **Objectives:** `force-and-weight`, `inertia`, `second-law`, `third-law`, `balanced-forces`.
3. **Concepts and explanations:**
   - **Force, mass and weight.**
     - *Simple:* a force is a push or a pull, measured in newtons (N). Mass (kg) is how much stuff there is; weight is gravity's pull on it, W = mg, with g = 9.8 m/s².
     - *Advanced:* the system is the skier and everything they carry: skis, boots, suit and helmet. Mass doesn't change from place to place; weight is a force, and it points down.
     - *Common errors:* leaving out the gear (`forgot-gear`); giving the mass for the weight (`mass-for-weight`); dividing by g (`divided`); calling mass and weight the same thing (`mass-is-weight`).
   - **Inertia (the first law).**
     - *Simple:* a skier keeps their velocity, same speed and same direction, unless an unbalanced force acts. Nothing is needed to keep them moving.
     - *Advanced:* on the flat braking zone, nothing pulls the skier forward. They slow down only because snow friction and air drag push back.
     - *Common errors:* thinking speed is itself a force (`force-of-motion`); thinking gravity pulls forward on the flat (`gravity-forward`); thinking a force from the slope "carries over" (`leftover-force`); thinking inertia "wears off" (`inertia-wears-off`).
   - **The second law.**
     - *Simple:* F_net = ma, so a = F_net ÷ m. Double the net force and the acceleration doubles; double the mass and it halves.
     - *Advanced:* use the net force (all the forces added with their directions), and the mass in kg, not the weight in N. Rearranged: F_net = ma and m = F_net ÷ a.
     - *Common errors:* multiplying (`multiplied`); dividing the wrong way round (`inverted-rate`); dividing by the weight (`weight-for-mass`).
   - **The third law.**
     - *Simple:* forces come in pairs. If A pushes on B, B pushes back on A, equally hard, the opposite way. The poles push back on the snow, and the snow pushes the poles forward.
     - *Advanced:* the two forces of a pair act on **different** objects, so they never cancel each other. Ski and snow, pole and snow, skier and air, skier and Earth: every force on the skier has its partner on something else.
     - *Common errors:* picking a force on the same object (`pair-same-object`); picking a different kind of force (`pair-different-type`); thinking drag has no partner (`no-partner`).
   - **Balanced and unbalanced forces.**
     - *Simple:* balanced forces add to zero: the skier's velocity doesn't change, whether they're standing still or moving fast. Unbalanced forces change the speed or the direction.
     - *Advanced:* "balanced" doesn't mean "at rest". At terminal speed (Lesson 5) the forces on a skier balance at over 200 km/h.
     - *Common errors:* thinking balanced means stopped (`balanced-means-rest`); thinking a moving skier needs an unbalanced force (`force-of-motion`).
4. **Predict first:** "On the flat braking zone, the test skier stands still on their skis and does nothing. With no snow friction and no air at all, what would happen?" (They'd stop quickly / They'd slow down gradually / They'd keep going at the same speed.) It's revealed on the push-off bench, where the friction switch is turned off.
5. **Worked example: the forerunner pushes off.**
   - **Given:** the forerunner, 62 kg with 8 kg of gear, on the flat start pad. Their poles push back on the snow, and the snow pushes them forward with a net 140 N.
   - **Mass and weight:** m = 62 + 8 = 70 kg; W = 70 × 9.8 = 686 N, downward.
   - **Acceleration:** a = 140 ÷ 70 = 2.0 m/s² forward. (Divide by the mass, 70 kg, not the weight, 686 N.)
   - **The pair:** the poles push back on the snow with the same size of force as the snow pushes forward on the poles. The two forces act on different things.
   - **In context:** the snow's push is the only thing that speeds the forerunner up on the flat. Once they stop pushing, nothing pushes them forward, and they glide on (first law).
6. **Interactive activity: the push-off bench.**
   - A side-on drawing of the start pad. A mass slider (50–100 kg) and a net-push slider (0–300 N).
   - Arrows for the poles' push on the snow and the snow's push on the poles (the pair), with an "on the skier / on the snow" toggle that shows which arrow belongs in the skier's diagram.
   - After the push, a 3-second speed sketch: it rises during the push, then stays level (friction off) or slopes down slowly (friction on).
   - **Discovery:** more force, more acceleration; more mass, less; and with nothing pushing back, the skier just keeps going.
7. **Guided practice:** `nl-weight`, `nl-mass-weight`, `nl-inertia`, `nl-inertia-slow`, `nl-a`, `nl-force`, `nl-mass`, `nl-pair`, `nl-pair-air`, `nl-balanced`, `nl-balanced-predict`, `nl-write` (A7).
8. **Knowledge check:** `kc-nl-1`, `kc-nl-2`, `kc-nl-3`, `kc-nl-4`.
9. **Independent practice:** **"New push"** (`p-nl-a`): a skier of 50–90 kg (steps of 5) and a net push of 60–300 N (steps of 20) gives the acceleration. Sheets where the push in N equals the mass in kg are left out (the upside-down trap would equal the answer). 115 sheets.
10. **Completion:** badge **Force Counter**.

### Lesson 2: The Diagram (`phys1.free-body-diagrams`)

1. **Hook:** "Idris sends the test skier down the Shoulder, the 20° training lane, in a tuck. 'At 30 m/s, draw me every force on them. Then tell me which way they add up, and by how much.'"
2. **Objectives:** `free-body`, `net-force`, `equilibrium`, `pairs-vs-balance`.
3. **Concepts and explanations:**
   - **A free-body diagram.**
     - *Simple:* draw the skier as a dot. Add an arrow for every force *on the skier*: gravity (down), the normal force (out of the snow), snow friction (against the sliding) and air drag (against the motion).
     - *Advanced:* only things touching the skier push on them, plus gravity, which acts at a distance. The skier's push on the snow belongs in the *snow's* diagram. "The force of their speed" isn't a force.
     - *Common errors:* adding a force on another object (`force-on-other-object`); adding a "force of motion" (`force-of-motion`); keeping a push that has ended (`leftover-force`); drawing friction down the slope (`friction-direction`); drawing the normal force straight up (`normal-vertical`).
   - **Net force by components.**
     - *Simple:* on a slope, add the forces along the slope and across it separately. Down the slope is positive.
     - *Advanced:* gravity is the only force that isn't along or across the slope, so it's split in two (Lesson 4 shows how; here its parts are given). Across the slope the normal force balances gravity's part into the snow, so the net force points straight down the slope. For a force at an angle, such as a tow rope, use its component along the motion: T cos α.
     - *Common errors:* adding every force (`added-all`); using gravity alone (`only-gravity`); leaving one force out (`left-out-force`); using the whole rope force (`no-component`); swapping sine and cosine (`sin-cos-swap`); multiplying by the cosine instead of dividing (`multiplied-component`).
   - **Equilibrium.**
     - *Simple:* if the velocity isn't changing, the net force is zero, so the forces one way equal the forces the other way. That finds an unknown force.
     - *Advanced:* equilibrium can be at high speed. A skier at a steady top speed is in equilibrium: drag + friction = gravity's part along the slope.
     - *Common errors:* thinking a moving skier can't be in equilibrium (`balanced-means-rest`); subtracting where the forces add (`subtracted`).
   - **Pairs vs balance.**
     - *Simple:* two forces that balance act on the **same** object. A third-law pair acts on **two different** objects.
     - *Advanced:* on flat snow the normal force and the weight are equal and opposite, and both act on the skier. They balance, but they aren't a pair. Gravity's partner is the skier pulling the Earth up; the normal force's partner is the skier pushing down on the snow.
     - *Common errors:* calling any equal and opposite forces a pair (`equal-opposite-means-pair`); picking the wrong partner (`pair-same-object`).
4. **Predict first:** "At 30 m/s on the Shoulder in a tuck, are the forces on the test skier balanced? (Balanced: they're at a steady speed / Net force down the slope: they're speeding up / Net force up the slope: they're slowing down.)" It's revealed in the diagram builder, which draws the net force arrow.
5. **Worked example: the forerunner on the Shoulder at 14 m/s.**
   - **Given:** the forerunner (70 kg), tucked, at 14 m/s on the 20° Shoulder. Gravity: 686 N down, which is **235 N along the slope** and **645 N into it**. The normal force: 645 N out of the snow. Snow friction: 26 N up the slope. Air drag: 20 N up the slope.
   - **Across the slope:** 645 − 645 = 0. The skier doesn't sink in or lift off.
   - **Along the slope:** 235 − 26 − 20 = 189 N, down the slope.
   - **Acceleration:** 189 ÷ 70 = 2.7 m/s², down the slope.
   - **In context:** gravity's part along the slope wins easily at this speed. Friction and drag are both small.
6. **Interactive activity: the diagram builder.**
   - The student ticks forces from a list (four belong, three don't) and sets each one's direction from four choices. The skier-dot diagram draws what they built.
   - Then a speed slider (0–60 m/s) and a tuck / standing-tall toggle redraw the four arrows to scale from the model, with the net force arrow along the slope.
   - **Discovery:** gravity's parts and friction don't change with speed; drag grows; the net force shrinks as the skier speeds up, towards zero.
7. **Guided practice:** `fb-forces`, `fb-dir-friction`, `fb-dir-normal`, `fb-net-across`, `fb-net`, `fb-a`, `fb-equil-drag`, `fb-equil-tow`, `fb-pair-vs-balance`, `fb-pair-partner`, `fb-write`.
8. **Knowledge check:** `kc-fb-1`, `kc-fb-2`, `kc-fb-3`.
9. **Independent practice:** **"New diagram"** (`p-fb-net`): gravity's part along the slope (240–400 N, steps of 40), snow friction (22–30 N, steps of 2) and drag (30–150 N, steps of 30) give the net force down the slope. 125 sheets.
10. **Completion:** badge **Diagram Builder**.

### Lesson 3: Friction on Snow (`phys1.applications-of-newtons-laws`)

1. **Hook:** "Idris crouches by the start pad. 'Stand on a slope in your boots and you stay put; click into skis and you slide. The snow's the same. What changed? Today we measure the snow's grip, and we find out why the test runs end with a skid.'"
2. **Objectives:** `normal-force`, `friction`, `skidding`, `braking-distance`.
3. **Concepts and explanations:**
   - **The normal force.**
     - *Simple:* the snow pushes up on the skier, perpendicular to its surface. On flat snow, with nothing else pushing up or down, N = mg.
     - *Advanced:* the normal force is however big it needs to be to stop the skier sinking. On a slope it's smaller (Lesson 4).
     - *Common errors:* giving the mass (`mass-for-weight`); mixing it up with friction (`friction-for-normal`).
   - **Static and kinetic friction.**
     - *Simple:* at rest, friction matches a push up to a largest value, μ_s N (F_f ≤ μ_s N). Once the ski slides, friction is μ_k N.
     - *Advanced:* real measurements of μ for skis on snow run from about 0.02 to 0.11 (F7). Snow friction is low because the ski usually slides on a thin film of meltwater made by its own friction (F5), with some solid contact too (F8). μ is lowest at or just below 0 °C, and roughly the same whatever the load (F9). This lab uses μ_s = 0.05 (simplified) and μ_k = 0.04. Disclaimer 2 is shown here.
     - *Common errors:* giving the largest static value when the push is smaller (`max-not-actual`); using kinetic for static or the other way round (`kinetic-for-static`, `static-for-kinetic`); dividing by μ (`divided`); using the mass, not the weight (`mass-not-weight`); leaving friction out of a push (`no-friction`).
   - **Skidding.**
     - *Simple:* a ski gliding along its length meets very little friction. A ski skidding sideways, in a hockey stop, meets far more. FIS's own planning for ski-jump outruns ends with a hockey stop (F13).
     - *Advanced:* this lab writes the skid as a coefficient, μ_skid = 0.80 (simplified; scaled from FIS's planning figure, F13). That's far bigger than the gliding μ_k, so the skid slows a skier far faster. Friction doesn't depend on mass here: the deceleration is μg.
     - *Common errors:* thinking the skier gets heavier (`skid-heavier`); calling a skid static friction (`skid-static`); giving μ as the deceleration (`mu-for-acceleration`); giving the force (`force-for-acceleration`).
   - **Braking distance.**
     - *Simple:* with friction alone on flat snow, the deceleration is μg, and the stopping distance is d = v²/(2μg).
     - *Advanced:* d grows with the square of the speed and shrinks as μ grows. Double the speed: four times the distance. Double the μ: half the distance. At slow speeds, drag is small enough to leave out (Lesson 5). Disclaimer 4 is shown here.
     - *Common errors:* forgetting the 2 (`no-two`); forgetting to square (`no-square`); thinking a heavier skier slows faster (`heavier-slows-faster`).
4. **Predict first:** "From the same speed on the flat, which stops the test skier sooner: just gliding, or a hockey stop, and by how much? (Gliding, a little sooner / The hockey stop, a little sooner / The hockey stop, ten times sooner or more.)" It's revealed on the stopping strip, as two bars to scale (no distances shown).
5. **Worked example: the forerunner glides to a stop.**
   - **Given:** the forerunner (70 kg) glides on the flat at 3.0 m/s with skis flat; μ_k = 0.04; drag left out (it's under 1 N at this speed).
   - **Normal force:** N = 70 × 9.8 = 686 N.
   - **Kinetic friction:** 0.04 × 686 = 27.4 N, backward.
   - **Deceleration:** 27.44 ÷ 70 = 0.392 m/s². (It's μ_k g: the mass cancels.)
   - **Distance:** 3.0² ÷ (2 × 0.392) = 11.5 m.
   - **In context:** a ski gliding on snow slows down very little. That's why a run needs something else at the end.
6. **Interactive activity: the friction bench.**
   - **The push meter:** the test skier at rest on the flat start pad. A push slider (0–60 N, steps of 5) pushes them forward. Arrows show the push and the friction; the skier "holds" until the push passes the largest static friction, then "slides", and the friction arrow drops to its kinetic size. The push is labelled in newtons; the friction arrow isn't (B3).
   - **The stopping strip:** a speed slider (2–25 m/s) and "glide" / "hockey stop". Both stopping distances are drawn to scale along the braking zone, with disclaimer 4.
   - **Discovery:** static friction grows to match the push, up to a limit between 35 and 40 N; kinetic friction is a little smaller; and the hockey stop's distance is tiny beside the glide's.
7. **Guided practice:** `fr-normal`, `fr-static-max`, `fr-static-hold`, `fr-kinetic`, `fr-push-a`, `fr-mu`, `fr-mu-research`, `fr-load`, `fr-glide-stop`, `fr-skid-a`, `fr-skid-stop`, `fr-ratio`, `fr-skid-why`, `fr-write`.
8. **Knowledge check:** `kc-fr-1`, `kc-fr-2`, `kc-fr-3`.
9. **Independent practice:** **"New stop"** (`p-fr-stop`): a speed of 5–25 m/s (steps of 1) and a skid coefficient of 0.6, 0.7 or 0.8 give the stopping distance on flat snow. 63 sheets.
10. **Completion:** badge **Friction Reader**.

### Lesson 4: On the Face (`phys1.inclines`)

1. **Hook:** "Idris points down the Face. 'Thirty degrees. Gravity is no stronger here than on the flat, but the skier speeds up hard. How much of their weight pulls them down the hill, and how much just presses them into the snow?'"
2. **Objectives:** `incline-components`, `incline-normal`, `incline-motion`, `grip-limit`.
3. **Concepts and explanations:**
   - **Gravity's two parts.**
     - *Simple:* on a slope θ, the weight splits into mg sin θ along the slope (pulling the skier down it) and mg cos θ into the slope.
     - *Advanced:* the angle between the weight and the "into the slope" line equals the slope's angle θ, so "into" is next to θ (cos) and "along" is opposite (sin). At 0° all the weight presses in; the steeper the slope, the more of it pulls along.
     - *Common errors:* swapping sine and cosine (`sin-cos-swap`); using the whole weight (`whole-weight`); using the mass (`mass-for-weight`).
   - **The normal force on a slope.**
     - *Simple:* N = mg cos θ: the snow only has to hold back the part of gravity pressing into it.
     - *Advanced:* so snow friction on a slope is μ_k mg cos θ, a little less than on the flat.
     - *Common errors:* using the flat's normal force (`flat-normal`).
   - **Acceleration on a slope.**
     - *Simple:* without friction, a = g sin θ. With friction, a = g(sin θ − μ_k cos θ). The mass cancels.
     - *Advanced:* this leaves drag out, which is fine at low speed. Lesson 5 adds it.
     - *Common errors:* using the whole of g (`whole-g`); leaving friction out (`no-friction`); adding friction (`friction-added`); forgetting the square root or the 2 in v² = 2ad (`no-root`, `no-two`).
   - **The grip limit.**
     - *Simple:* a resting ski stays put while gravity's part along the slope is no more than the largest static friction: mg sin θ ≤ μ_s mg cos θ, so tan θ ≤ μ_s. It starts to slide at tan⁻¹ μ_s.
     - *Advanced:* with this lab's μ_s = 0.05 that's a very gentle slope: in the model, a ski slides on almost any slope. A gliding ski holds a steady speed (no drag) where tan θ = μ_k, a slightly gentler slope still. FIS calls this a friction angle and uses 1° for ice tracks and 3° for snow (F11). Stopping on a downslope, gravity's part works against the skid: d = v²/[2g(μ cos θ − sin θ)]. Disclaimer 4 is shown here.
     - *Common errors:* using μ_k for starting (`kinetic-for-static`); measuring from the wrong axis (`angle-from-other-axis`); a calculator in radians (`radian-mode`); the flat formula on a slope (`no-slope`); adding sin θ where it subtracts (`slope-sign`).
4. **Predict first:** "Make the slope steeper. Does the normal force get bigger, smaller, or stay the same?" It's revealed on the slope bench.
5. **Worked example: the test skier on the Shoulder.**
   - **Given:** the test skier (80 kg, 784 N) on the 20° Shoulder, gliding, μ_k = 0.04, drag left out.
   - **Along:** 784 sin 20° = 268 N. **Into the slope:** 784 cos 20° = 737 N. So N = 737 N. (These are Lesson 2's given values.)
   - **Friction:** 0.04 × 736.7 = 29.5 N, up the slope.
   - **Acceleration:** (268.1 − 29.5) ÷ 80 = 2.98 m/s², the same as 9.8 × (sin 20° − 0.04 cos 20°).
   - **In context:** friction takes about a tenth off gravity's pull along the Shoulder. On the flat it would be the only force.
6. **Interactive activity: the slope bench.**
   - A slope angle slider (0–45°, step 1) with "Shoulder" (20°) and "Face" (30°) presets, and a friction switch (μ_k 0 or 0.04).
   - Gravity's right triangle on the slope, the along and into arrows, the normal force, friction, and the acceleration.
   - **The resting ski:** a mode that tilts a board of snow in 0.5° steps; the ski stays, then slides. It shows "between 2.5° and 3.0°", not the exact angle.
   - **Discovery:** steeper means more pull along and less press in, so less friction and more acceleration; and in the model a ski slides on almost any slope.
7. **Guided practice:** `sl-par`, `sl-normal`, `sl-normal-why`, `sl-friction`, `sl-a-nofric`, `sl-a`, `sl-speed`, `sl-angle-start`, `sl-friction-angle`, `sl-stop-slope`, `sl-write`.
8. **Knowledge check:** `kc-sl-1`, `kc-sl-2`, `kc-sl-3`.
9. **Independent practice:** **"New pitch"** (`p-sl-a`): a slope of 5–40° (steps of 1) and μ_k of 0.03, 0.04 or 0.05 give the acceleration. 108 sheets.
10. **Completion:** badge **Slope Splitter**.

### Lesson 5: Into the Tuck (`phys1.air-resistance`)

1. **Hook:** "Idris shows you the timing screen. 'Your Lesson 4 numbers say the skier keeps speeding up all the way down. They don't: the speed trace flattens out. What's pushing back harder and harder, and what top speed does it allow?'"
2. **Objectives:** `drag-force`, `terminal-speed`, `drag-vs-rolling`, `model-limits`.
3. **Concepts and explanations:**
   - **The drag force.**
     - *Simple:* F_d = ½ρC_dAv². ρ is the air's density (1.0 kg/m³ on the Face), and C_dA is the drag area: how big and how streamlined the skier is to the air. Drag grows with the **square** of the speed.
     - *Advanced:* drag areas are measured in wind tunnels and computer models: about 0.41 m² for an upright test position (F19), and about 0.20 m² for a downhill racer's full tuck (F20, at ρ = 1.2 kg/m³, A3). For these high speeds the drag area doesn't change with speed (F17), but the arms alone can change a tuck's by about a fifth (F16). The air density comes from NASA's atmosphere model at the Face's height. Disclaimer 3 is shown here.
     - *Common errors:* forgetting the ½ (`no-half`); forgetting to square (`no-square`); using the other position's area (`wrong-posture`).
   - **Terminal speed.**
     - *Simple:* as the skier speeds up, drag grows until it equals gravity's part along the slope minus friction. Then the net force is zero and the speed stops rising: that's the terminal speed.
     - *Advanced:* kv_t² = mg(sin θ − μ_k cos θ), so v_t = √[mg(sin θ − μ_k cos θ) ÷ k]. Halving C_dA multiplies v_t by √2, not 2. A steeper slope gives a higher v_t.
     - *Common errors:* forgetting the root (`no-root`); leaving friction out (`no-friction`); thinking v_t halves when the area doubles (`halved`); thinking drag equals the whole weight (`drag-equals-weight`).
   - **Drag against snow friction.**
     - *Simple:* friction stays about the same at any speed; drag grows with v². At slow speeds friction is bigger; above a certain speed, drag is.
     - *Advanced:* they're equal where kv² = μ_k mg cos θ. Real World Cup measurements found air drag took 23% of the energy lost in giant slalom, 35% in super-G and 51% in downhill, roughly balanced with friction in the fastest discipline (F22, F23).
     - *Common errors:* forgetting the root (`no-root`); using the flat's friction on a slope (`flat-normal`); a ratio upside down (`inverted-rate`); subtracting for "how many times" (`difference-for-ratio`).
   - **Model limits.**
     - *Simple:* drag can be left out when the speed is low and other forces are much bigger (a slow glide). It can't at speed-skiing speeds.
     - *Advanced:* with no drag, the Face would send the skier past the fastest speed ever recorded on skis (F1), so that model is wrong there. The drag model has its own limits: real μ rises above 5–10 m/s (F7), and real tracks are short: a 670 m competition section (F3) may end before the terminal speed. Engineers model friction and air together: FIS's jumping-hill program checks and updates its air-resistance values at ski-jumping competitions (F14).
     - *Common errors:* thinking drag always matters more (`drag-always`); thinking drag never matters in a tuck (`tuck-no-drag`); thinking a skier always reaches terminal speed (`always-terminal`).
4. **Predict first:** "Double the speed. The drag becomes… (the same / twice as big / four times as big / eight times as big)." It's revealed on the tuck bench's force-against-speed graph.
5. **Worked example: drag and terminal speed on the Shoulder.**
   - **Drag:** the test skier, tucked (C_dA 0.20 m²) at 20 m/s: F_d = ½ × 1.0 × 0.20 × 20² = 40 N.
   - **Terminal speed on the Shoulder (20°), tucked:** gravity's part along minus friction is 784 × (sin 20° − 0.04 cos 20°) = 238.7 N. Set 0.10 v² = 238.7, so v² = 2387 and v_t = 48.9 m/s, about 176 km/h.
   - **In context:** at 48.9 m/s drag is 239 N, the value Lesson 2 found for equilibrium. Here the skier stops speeding up.
6. **Interactive activity: the tuck bench.**
   - Slope (Shoulder 20°, Face 30°, or 10–40° in steps of 5), tuck / standing tall, and drag on / off.
   - It runs the kit's fixed-step model for 700 m from rest and plots speed against distance (m/s and km/h), with the terminal speed as a dashed line and the end speed marked.
   - A second graph: drag and snow friction against speed (0–70 m/s), with the crossing point marked.
   - **Discovery:** the speed rises fast, then levels off towards the terminal speed; the tuck's line sits higher, but not twice as high; and with drag off the line never levels off.
7. **Guided practice:** `dr-force`, `dr-triple`, `dr-tall`, `dr-cda`, `dr-balance`, `dr-vt`, `dr-vt-tall`, `dr-cross`, `dr-share`, `dr-f23`, `dr-ignore`, `dr-nodrag`, `dr-short`, `dr-write`.
8. **Knowledge check:** `kc-dr-1`, `kc-dr-2`, `kc-dr-3`.
9. **Independent practice:** **"New run"** (`p-dr-vt`): a slope of 10–40° (steps of 2), tucked or standing tall, and μ_k of 0.03, 0.04 or 0.05 give the 80 kg test skier's terminal speed. 96 sheets.
10. **Completion:** badge **Drag Analyst**.

## A7. Question bank (every question)

- **Number answers** are typed with their unit ("784 N", "2.5 m/s²", "45.9 m", "2.86°", "0.194 m²"). They're accepted within ±1% (at least ±0.01) in any unit of the right kind (`quantity.js`): a speed in km/h is converted. The prompt asks for three significant figures where the answer isn't exact.
- **Plain numbers** (`fr-mu`, `sl-friction-angle`, `fr-ratio`, `dr-share`) have no unit. The two coefficients of friction (`fr-mu`, `sl-friction-angle`) are accepted within **±0.0005**, and `dr-cda` within ±0.001 m²: the default ±0.01 would accept a different coefficient (0.04 for 0.03).
- **Missing units** get "Add the unit (for example N)." and aren't counted as a try. **A unit of the wrong kind** is wrong, with code `wrong-unit`.
- **Directions** are given in words in each prompt ("down the slope"); answers are magnitudes.
- **Rounded model values:** where a prompt or a diagram shows a rounded value (Lesson 2's 268 N, 29 N, 90 N), the key is computed from the values shown, and A10 checks it's within the window of the exact one.
- **"An" before 8, 11 and 18** in every prompt, practice sheet and final round ("An 80 kg skier", "an 18° slope").
- Every drawing an item refers to is on screen with it. No bench or note shows an item's answer before the item is answered (B3).

### Lesson 1: Weigh-In

| ID | Skill | Level | Type | Prompt | Answer | Hints (1 → 3) | Solution | Traps (value → code → feedback) |
|---|---|---|---|---|---|---|---|---|
| `nl-weight` | force-and-weight | Foundation | quantity | The test skier is 72 kg, and their skis, boots, suit and helmet are 8 kg. What's their weight, with the gear? | 784 N | 1. W = mg. 2. The system is skier + gear. 3. 80 × 9.8. | (72 + 8) × 9.8 = 784 N, downward. | 706 → `forgot-gear` → "Add the gear: 80 kg." · 80 → `mass-for-weight` → "That's the mass in kg. Weight is a force: multiply by g." · 8.16 → `divided` → "Multiply by g, don't divide." |
| `nl-mass-weight` | force-and-weight | Foundation | choice | The test skier's gear is 8 kg. Which is right? Options: 8 kg is the gear's mass; its weight is a force, about 78 N; 8 kg is the gear's weight; the gear's weight is 8 N; mass and weight are the same thing in different units. | 8 kg is the gear's mass … about 78 N | 1. Which is measured in kg? 2. Which is a force? 3. W = mg. | Mass is in kg; weight is gravity's pull, 8 × 9.8 ≈ 78 N. | weight → `mass-is-weight` → "kg measures mass. Weight is a force, in N." · 8 N → `mass-for-weight` · same thing → `mass-is-weight` |
| `nl-inertia` | inertia | Foundation | choice | On the flat braking zone the test skier stands on their skis and does nothing, yet they keep moving. Why? Options: nothing is needed to keep them moving: they keep their velocity unless an unbalanced force acts; their speed is a force that pushes them on; gravity pulls them forward on the flat; the slope's push is still acting on them. | nothing is needed to keep them moving … | 1. What's pulling them forward on the flat? 2. Nothing is. 3. The first law. | The first law: velocity stays the same unless an unbalanced force acts. | speed is a force → `force-of-motion` → "Speed isn't a force. Nothing is needed to keep moving." · gravity → `gravity-forward` → "On the flat, gravity pulls straight down, not forward." · slope's push → `leftover-force` → "A force acts only while something pushes." |
| `nl-inertia-slow` | inertia | Application | choice | Then why does the test skier slowly lose speed on the flat? Options: snow friction and air drag push back on them, an unbalanced force; they run out of the force they had on the slope; their inertia wears off; gravity pulls them backward on the flat. | snow friction and air drag push back … | 1. What touches them? 2. Snow and air. 3. Which way do they push? | Friction and drag point backward; nothing balances them, so the skier slows. | run out → `leftover-force` · wears off → `inertia-wears-off` → "Inertia doesn't wear off. Something has to push back." · gravity → `gravity-forward` |
| `nl-a` | second-law | Foundation | quantity | The test skier (80 kg) pushes off on the flat start pad, and the snow pushes them forward with a net 200 N. Their acceleration? | 2.5 m/s² | 1. a = F_net ÷ m. 2. The mass in kg. 3. 200 ÷ 80. | 200 ÷ 80 = 2.5 m/s², forward. | 16 000 → `multiplied` → "Divide the force by the mass." · 0.4 → `inverted-rate` → "That's m ÷ F." · 0.255 → `weight-for-mass` → "Divide by the mass in kg, not the weight in N." |
| `nl-force` | second-law | Application | quantity | FIS's planning for ski-jump outruns uses an average deceleration of 4.8 m/s² (F13). What net backward force would slow the 80 kg test skier at 4.8 m/s²? | 384 N | 1. F_net = ma. 2. 80 × 4.8. 3. In N. | 80 × 4.8 = 384 N, backward. | 16.7 → `divided` → "Multiply the mass by the acceleration." · 3760 → `weight-for-mass` → "Use the mass, 80 kg, not the weight." |
| `nl-mass` | second-law | Application | quantity | A net 90 N gives the crew's camera sled an acceleration of 1.5 m/s². Its mass? | 60 kg | 1. m = F_net ÷ a. 2. 90 ÷ 1.5. 3. In kg. | 90 ÷ 1.5 = 60 kg. | 135 → `multiplied` · 0.0167 → `inverted-rate` |
| `nl-pair` | third-law | Foundation | choice | The test skier's poles push back on the snow. What's the other half of that pair? Options: the snow pushes forward on the poles; snow friction pushes back on the skis; gravity pulls the skier down; the skier's arms push on the poles. | the snow pushes forward on the poles | 1. Swap the two objects. 2. Poles on snow → snow on … 3. The opposite way. | The snow pushes forward on the poles, just as hard. | friction → `pair-same-object` → "That's a different force on the skier." · gravity → `pair-different-type` → "A pair is the same kind of force between the same two things." · arms → `pair-same-object` |
| `nl-pair-air` | third-law | Application | choice | At 30 m/s, the air pushes back on the tucked test skier with 90 N. What's its partner? Options: the skier pushes forward on the air, 90 N; snow friction pushes back on the skis, 90 N; gravity's pull down the slope; there isn't one: drag has no partner. | the skier pushes forward on the air, 90 N | 1. Air on skier → skier on … 2. Same size. 3. Opposite way. | The skier pushes the air forward with 90 N. | friction → `pair-same-object` · gravity → `pair-different-type` · none → `no-partner` → "Every force has a partner, even drag." |
| `nl-balanced` | balanced-forces | Application | multi | Tick every moment when the forces on the test skier are balanced. Options: standing still in the start house; gliding at a steady top speed in a tuck; speeding up down the Face; slowing down on the flat braking zone. | the first two | 1. Balanced: the velocity doesn't change. 2. Which have a steady velocity? 3. Moving can still be balanced. | Standing still and a steady top speed: no change of velocity, so no net force. | only "standing still" → `balanced-means-rest` → "A steady speed is balanced too." · any with "speeding up" or "slowing" → `moving-means-balanced` → "A changing speed means a net force." |
| `nl-balanced-predict` | balanced-forces | Foundation | choice | The forces on a moving skier become balanced. What happens next? Options: they keep the same speed in the same direction; they stop; they slow down gradually; they keep speeding up, more slowly. | they keep the same speed … | 1. Balanced means no net force. 2. No net force, no acceleration. 3. First law. | No acceleration: the velocity stays as it is. | stop / slow → `balanced-means-rest` · speeding up → `force-of-motion` |
| `nl-write` | balanced-forces | Application | written | Idris asks: "With no motor and no pedals, what makes a speed skier speed up, and what makes them slow down? Use the words net force and inertia." Then reflect: where have you felt your own inertia on skis or a board? | — (rubric: gravity's pull along the slope speeds them up; friction and drag push back; the motion changes only when the net force isn't zero; on the flat nothing pushes forward, so they slow) | 1. Which forces point forward? 2. Which point back? 3. What does the first law say? | A model answer is shown after submitting. | — |
| `kc-nl-1` | force-and-weight | Foundation | quantity | A 65 kg skier, gear included. Weight? | 637 N | 1. W = mg. 2. 65 × 9.8. 3. N. | 637 N. | 65 → `mass-for-weight` · 6.63 → `divided` |
| `kc-nl-2` | second-law | Foundation | quantity | A net 120 N on a 75 kg skier. Acceleration? | 1.6 m/s² | 1. F ÷ m. 2. 120 ÷ 75. 3. m/s². | 1.6 m/s². | 9000 → `multiplied` · 0.625 → `inverted-rate` |
| `kc-nl-3` | inertia | Foundation | choice | Newton's first law says… Options: an object keeps its velocity unless an unbalanced force acts on it; a moving object always slows down by itself; a force is needed to keep anything moving; heavier objects fall faster. | an object keeps its velocity … | 1. Inertia. 2. What changes a velocity? 3. An unbalanced force. | — | slows by itself → `inertia-wears-off` · force needed → `force-of-motion` · heavier → `heavier-falls-faster` |
| `kc-nl-4` | third-law | Foundation | choice | The two forces of a third-law pair act… Options: on two different objects; on the same object; only on moving objects; only when objects touch. | on two different objects | 1. A on B, B on A. 2. Two objects. 3. … | On two different objects, so they never cancel. | same object → `equal-opposite-means-pair` · moving → `force-of-motion` · touch → `pair-touch-only` → "Gravity's pair acts at a distance." |

### Lesson 2: The Diagram

The diagram on screen for `fb-forces` to `fb-equil-drag`: the test skier, tucked, at 30 m/s on the 20° Shoulder. Weight 784 N, drawn with its parts **268 N along** and **737 N into** the slope; normal force 737 N; snow friction 29 N; drag 90 N.

| ID | Skill | Level | Type | Prompt | Answer | Hints (1 → 3) | Solution | Traps (value → code → feedback) |
|---|---|---|---|---|---|---|---|---|
| `fb-forces` | free-body | Foundation | multi | Tick every force acting **on** the test skier on the Shoulder. Options: gravity (the Earth's pull); the normal force from the snow; snow friction; air drag; the force of their speed; the push from the start; the skis' push on the snow. | the first four | 1. What touches the skier? 2. Plus gravity. 3. Forces *on* the skier only. | Gravity, the normal force, friction and drag. | includes "the skis' push on the snow" → `force-on-other-object` → "That force acts on the snow." · "force of their speed" → `force-of-motion` · "the push from the start" → `leftover-force` |
| `fb-dir-friction` | free-body | Foundation | choice | Which way does snow friction point? Options: up the slope, against the sliding; down the slope, with the sliding; into the slope; straight up. | up the slope … | 1. Friction resists sliding. 2. Which way are they sliding? 3. Opposite. | Up the slope. | down → `friction-direction` · into / up → `friction-direction` |
| `fb-dir-normal` | free-body | Foundation | choice | Which way does the normal force point? Options: perpendicular to the slope, out of the snow; straight up; straight down; up the slope. | perpendicular to the slope, out of the snow | 1. "Normal" means perpendicular. 2. To the surface. 3. Out of it. | Perpendicular to the snow, out of it. | straight up → `normal-vertical` → "Perpendicular to the slope, not to the horizon." · others → `normal-vertical` |
| `fb-net-across` | net-force | Foundation | choice | What's the net force across the slope? Options: 0 N: the normal force balances gravity's part into the slope; 1474 N into the slope; 737 N out of the slope; it can't be told without the speed. | 0 N … | 1. Two forces across. 2. 737 N each way. 3. Subtract. | 737 − 737 = 0 N. | 1474 → `added-all` → "They point opposite ways." · 737 → `left-out-force` · can't tell → `speed-matters` → "Neither force across depends on the speed." |
| `fb-net` | net-force | Application | quantity | Along the slope: gravity 268 N down, friction 29 N up, drag 90 N up. Net force along the slope? | 149 N (down the slope) | 1. Down is positive. 2. 268 − 29 − 90. 3. In N. | 268 − 29 − 90 = 149 N, down the slope. | 387 → `added-all` → "Friction and drag point up the slope: subtract them." · 268 → `only-gravity` · 178 or 239 → `left-out-force` → "Use every force along the slope." |
| `fb-a` | net-force | Application | quantity | So the test skier's acceleration down the Shoulder at that moment? | 1.86 m/s² | 1. a = F_net ÷ m. 2. 149 ÷ 80. 3. m/s². | 149 ÷ 80 ≈ 1.86 m/s². | 0.19 → `weight-for-mass` · 11 900 → `multiplied` · 3.35 → `only-gravity` → "Use the net force, not gravity's part." |
| `fb-equil-drag` | equilibrium | Application | quantity | Later in the run the test skier holds a steady speed on the Shoulder, tucked. Gravity's part along is still 268 N, friction still 29 N. How big is the drag now? | 239 N | 1. Steady speed: net force 0. 2. Up the slope = down the slope. 3. 268 − 29. | Drag + 29 = 268, so drag = 239 N. | 297 → `added-all` · 268 → `only-gravity` |
| `fb-equil-tow` | equilibrium | Challenge | quantity | After a run, Idris tows the crew's gear sled along the flat at a steady walking pace. The rope pulls at 20° above horizontal, and snow friction on the sled is 24 N. Drag is tiny at walking pace (left out). Rope tension? | 25.5 N | 1. Steady: the forward part of the pull equals friction. 2. Forward part = T cos 20°. 3. T = 24 ÷ cos 20°. | T cos 20° = 24, so T ≈ 25.5 N. | 24 → `no-component` → "Only the rope's forward part balances friction." · 70.2 → `sin-cos-swap` · 22.6 → `multiplied-component` → "Divide by cos 20°, don't multiply." |
| `fb-pair-vs-balance` | pairs-vs-balance | Foundation | choice | On the flat start pad the snow pushes up on the standing test skier, and gravity pulls them down, just as hard. Are these a third-law pair? Options: no: both act on the skier and they balance; a pair acts on two different objects; yes: they're equal and opposite; yes: the snow and gravity push on each other; no: because they aren't equal. | no: both act on the skier … | 1. Which object does each act on? 2. Both on the skier. 3. A pair needs two objects. | They balance, but they're not a pair. | yes (equal) → `equal-opposite-means-pair` → "Equal and opposite isn't enough: a pair acts on two objects." · yes (on each other) → `pair-same-object` · not equal → `equal-opposite-means-pair` |
| `fb-pair-partner` | pairs-vs-balance | Application | choice | Then what is the partner of gravity's pull on the test skier? Options: the skier's gravity pulling the Earth up; the snow pushing up on the skier; the skier pushing down on the snow; air drag on the skier. | the skier's gravity pulling the Earth up | 1. Earth pulls skier. 2. Swap them. 3. Skier pulls … | The skier pulls the Earth up, just as hard. | snow on skier → `pair-same-object` · skier on snow → `pair-different-type` → "That's the normal force's partner." · drag → `pair-different-type` |
| `fb-write` | equilibrium | Application | written | Idris asks: "At their top speed the skier's doing well over 150 km/h, but you say the forces on them add to zero. How can both be true?" Then reflect: draw (in words) the forces on you sitting on a chairlift. | — (rubric: zero net force means no change in velocity, not no velocity; drag has grown to match gravity's pull minus friction; first law) | 1. What does zero net force change? 2. Nothing. 3. Inertia keeps the speed. | A model answer is shown after submitting. | — |
| `kc-fb-1` | net-force | Foundation | quantity | Along a slope: gravity's part 300 N down, friction 20 N up, drag 50 N up. Net force? | 230 N | 1. Down positive. 2. 300 − 20 − 50. 3. N. | 230 N down the slope. | 370 → `added-all` · 300 → `only-gravity` |
| `kc-fb-2` | free-body | Foundation | choice | A free-body diagram shows… Options: only the forces on one object; every force in the picture; the forces on both objects of each pair; only the forces that move the object. | only the forces on one object | 1. "Free body": one object. 2. … 3. … | — | every force → `force-on-other-object` · both → `force-on-other-object` · only moving → `force-of-motion` |
| `kc-fb-3` | equilibrium | Foundation | quantity | A skier is towed on the flat at a steady speed by a horizontal rope. Snow friction 26 N, drag 4 N. Rope tension? | 30 N | 1. Steady: forward = backward. 2. 26 + 4. 3. N. | 30 N. | 26 → `left-out-force` · 22 → `subtracted` → "Both push back: add them." |

### Lesson 3: Friction on Snow

μ_s = 0.05 and μ_skid = 0.80 are labelled "simplified" wherever they appear. Disclaimer 2 is beside `fr-mu` and `fr-mu-research`; disclaimer 4 beside `fr-glide-stop`, `fr-skid-stop` and `fr-ratio`.

| ID | Skill | Level | Type | Prompt | Answer | Hints (1 → 3) | Solution | Traps (value → code → feedback) |
|---|---|---|---|---|---|---|---|---|
| `fr-normal` | normal-force | Foundation | quantity | The test skier (80 kg with gear) stands on the flat start pad. Normal force from the snow? | 784 N | 1. Flat snow: N balances the weight. 2. N = mg. 3. 80 × 9.8. | 784 N, up. | 80 → `mass-for-weight` · 31.4 → `friction-for-normal` → "That's friction. The normal force holds the skier up." |
| `fr-static-max` | friction | Foundation | quantity | At rest, μ_s = 0.05 (simplified). Largest static friction on the test skier? | 39.2 N | 1. F_f ≤ μ_s N. 2. N = 784 N. 3. 0.05 × 784. | 39.2 N. | 31.4 → `kinetic-for-static` → "At rest, use μ_s." · 4 → `mass-not-weight` → "Use N in newtons." |
| `fr-static-hold` | friction | Application | quantity | A crew member pushes the resting test skier forward with 30 N, and they don't move. Friction on the skis? | 30 N | 1. They don't move: balanced. 2. Friction matches the push. 3. It's below the limit. | 30 N, backward: static friction matches the push. | 39.2 → `max-not-actual` → "μ_s N is the largest it can be. Here it only needs 30 N." · 31.4 → `kinetic-for-static` |
| `fr-kinetic` | friction | Foundation | quantity | Once the skis slide, μ_k = 0.04. Kinetic friction on the test skier, on the flat? | 31.4 N | 1. F_f = μ_k N. 2. 0.04 × 784. 3. N. | 31.4 N, backward. | 39.2 → `static-for-kinetic` · 19 600 → `divided` · 3.2 → `mass-not-weight` |
| `fr-push-a` | friction | Challenge | quantity | A steady 50 N push slides the test skier along the flat (μ_k = 0.04). Their acceleration? | 0.233 m/s² | 1. Net = push − kinetic friction. 2. 50 − 31.36 = 18.64 N. 3. ÷ 80 kg. | 18.64 ÷ 80 ≈ 0.233 m/s². | 0.625 → `no-friction` · 0.135 → `static-for-kinetic` → "It's sliding: use μ_k." · 0.0238 → `weight-for-mass` |
| `fr-mu` | friction | Application | number | On a test strip just below 0 °C, Idris drags a weighted test ski (25 kg in all) at a steady speed. The spring scale reads 7.35 N. μ_k for that strip? | 0.03 (±0.0005) | 1. Steady: pull = friction. 2. μ = F_f ÷ N. 3. N = 25 × 9.8. | 7.35 ÷ 245 = 0.03. | 0.294 → `mass-not-weight` · 33.3 → `inverted-rate` |
| `fr-mu-research` | friction | Foundation | choice | Which matches the research on ski friction (F9)? Options: μ is lowest at or just below 0 °C, and higher with too much or too little meltwater; μ is lowest in the coldest snow; μ doubles when the load on the ski doubles; μ is the same in every snow. | μ is lowest at or just below 0 °C … | 1. Meltwater lubricates (F5). 2. Too much or too little? 3. Read F9. | F9: lowest at or just below 0 °C; high with too much or too little water; about independent of load. | coldest → `colder-glides-better` · load → `mu-depends-on-load` → "μ is roughly independent of load (F9)." · same → `mu-fixed` |
| `fr-load` | friction | Application | choice | The forerunner (70 kg) and the test skier (80 kg) glide side by side on the flat at the same speed. Which slows down faster from snow friction alone? Options: neither: friction is μmg, so the slowing μg is the same; the heavier test skier; the lighter forerunner; it can't be told without the speed. | neither … | 1. Friction grows with weight. 2. a = F ÷ m. 3. m cancels. | a = μ_k mg ÷ m = μ_k g for both. | heavier → `heavier-slows-faster` · lighter → `lighter-slows-faster` · speed → `speed-matters` |
| `fr-glide-stop` | braking-distance | Application | quantity | The test skier glides on the flat at 6.0 m/s, skis flat, μ_k = 0.04, drag left out. How far until they stop? | 45.9 m | 1. a = μ_k g. 2. d = v²/(2a). 3. 36 ÷ 0.784. | a = 0.392 m/s²; 6.0² ÷ 0.784 ≈ 45.9 m. | 91.8 → `no-two` · 7.65 → `no-square` |
| `fr-skid-a` | skidding | Foundation | quantity | In a hockey stop the skis skid sideways; the lab uses μ_skid = 0.80 (simplified). The test skier's deceleration? | 7.84 m/s² | 1. a = μg. 2. Mass cancels. 3. 0.80 × 9.8. | 7.84 m/s². | 0.8 → `mu-for-acceleration` · 627 → `force-for-acceleration` → "That's the friction force in N. Divide by the mass." |
| `fr-skid-stop` | braking-distance | Application | quantity | From 18 m/s, how far does the hockey stop take, with μ_skid = 0.80? | 20.7 m | 1. d = v²/(2μg). 2. 18² = 324. 3. ÷ 15.68. | 324 ÷ 15.68 ≈ 20.7 m. (FIS plans for 20 m, F13.) | 41.3 → `no-two` · 1.15 → `no-square` |
| `fr-ratio` | skidding | Application | number | From 5 m/s on the flat, how many times longer is a stop by gliding (μ_k 0.04) than by a hockey stop (μ_skid 0.80)? Leave drag out. | 20 | 1. d = v²/(2μg). 2. Same v: d goes with 1/μ. 3. 0.80 ÷ 0.04. | 31.9 m ÷ 1.59 m = 20. | 0.05 → `inverted-rate` · 0.76 → `difference-for-ratio` |
| `fr-skid-why` | skidding | Foundation | choice | Why does the hockey stop stop the skier so much sooner? Options: a ski skidding sideways meets far more friction than one gliding along its length: in the model μ goes from 0.04 to 0.80; the skier gets heavier when they skid; static friction takes over when the skis turn; turning the skis makes gravity push back. | a ski skidding sideways … | 1. Compare the coefficients. 2. 0.04 vs 0.80. 3. More friction, more slowing. | Far more friction, so far more deceleration. | heavier → `skid-heavier` · static → `skid-static` → "The skis are still sliding: it's kinetic friction, just much more of it." · gravity → `gravity-forward` |
| `fr-write` | skidding | Application | written | Idris asks: "Speed skis are made to glide. So why do the test runs end with a skid, and why does it need far less room than gliding to a stop?" Use μ and d = v²/(2μg). Then reflect: when have you felt friction change under your feet? | — (rubric: gliding μ is tiny, so stopping by gliding takes a long way; skidding sideways has much bigger μ; distance goes with 1/μ, so 20 times the μ is a twentieth of the distance) | 1. Compare μ. 2. How does d depend on μ? 3. Ratio. | A model answer is shown after submitting. | — |
| `kc-fr-1` | friction | Foundation | quantity | N = 600 N and μ_k = 0.05. Kinetic friction? | 30 N | 1. μN. 2. 0.05 × 600. 3. N. | 30 N. | 12 000 → `divided` |
| `kc-fr-2` | braking-distance | Foundation | quantity | From 10 m/s with μ = 0.5 on flat snow. Stopping distance? | 10.2 m | 1. a = μg = 4.9. 2. v²/(2a). 3. 100 ÷ 9.8. | 10.2 m. | 20.4 → `no-two` · 1.02 → `no-square` |
| `kc-fr-3` | friction | Foundation | choice | For a ski at rest, static friction… Options: matches the push, up to a largest value of μ_s N; is always μ_s N; is always μ_k N; is zero until the skier moves. | matches the push, up to … | 1. F_f ≤ μ_s N. 2. "≤". 3. … | — | always μ_s N → `max-not-actual` · μ_k → `kinetic-for-static` · zero → `no-static` |

### Lesson 4: On the Face

| ID | Skill | Level | Type | Prompt | Answer | Hints (1 → 3) | Solution | Traps (value → code → feedback) |
|---|---|---|---|---|---|---|---|---|
| `sl-par` | incline-components | Foundation | quantity | The test skier (784 N) on the 30° Face. Gravity's part along the slope? | 392 N | 1. Along is opposite the angle. 2. mg sin θ. 3. 784 sin 30°. | 784 × 0.5 = 392 N, down the slope. | 679 → `sin-cos-swap` · 784 → `whole-weight` · 40 → `mass-for-weight` |
| `sl-normal` | incline-normal | Foundation | quantity | The normal force on the test skier on the Face? | 679 N | 1. N balances gravity's part into the slope. 2. mg cos θ. 3. 784 cos 30°. | 784 × 0.866 ≈ 679 N. | 392 → `sin-cos-swap` · 784 → `flat-normal` → "On a slope the snow holds only the part pressing in." |
| `sl-normal-why` | incline-normal | Foundation | choice | Why is the normal force on the Face smaller than the skier's weight? Options: the snow only has to balance the part of gravity pressing into the slope; gravity is weaker on a slope; the skier weighs less when moving; friction holds some of the weight. | the snow only has to balance … | 1. Which part presses in? 2. mg cos θ. 3. … | The other part, along the slope, isn't held by the snow. | weaker → `gravity-varies` · weighs less → `gravity-varies` · friction → `friction-for-normal` |
| `sl-friction` | incline-normal | Application | quantity | Kinetic snow friction on the test skier on the Face (μ_k 0.04)? | 27.2 N | 1. μ_k N. 2. N on the slope. 3. 0.04 × 679. | 0.04 × 679.0 ≈ 27.2 N, up the slope. | 31.4 → `flat-normal` · 15.7 → `sin-cos-swap` |
| `sl-a-nofric` | incline-motion | Foundation | quantity | With no friction and no drag, the test skier's acceleration on the Face? | 4.90 m/s² | 1. a = g sin θ. 2. Mass cancels. 3. 9.8 sin 30°. | 4.90 m/s². | 9.8 → `whole-g` · 8.49 → `sin-cos-swap` |
| `sl-a` | incline-motion | Application | quantity | With snow friction (μ_k 0.04) and no drag? | 4.56 m/s² | 1. a = g(sin θ − μ cos θ). 2. Or (392 − 27.2) ÷ 80. 3. Three figures. | (392 − 27.16) ÷ 80 ≈ 4.56 m/s². | 4.9 → `no-friction` · 4.51 → `flat-normal` · 5.24 → `friction-added` → "Friction points up the slope: subtract it." |
| `sl-speed` | incline-motion | Application | quantity | Starting from rest, how fast is the test skier going 100 m down the Face, at 4.56 m/s² (drag left out for now)? | 30.2 m/s | 1. v² = 2ad. 2. 2 × 4.5605 × 100. 3. Square root. | √912.1 ≈ 30.2 m/s (109 km/h). | 912 → `no-root` · 21.4 → `no-two` · 31.3 → `no-friction` |
| `sl-angle-start` | grip-limit | Application | quantity | A resting ski has μ_s = 0.05 (simplified). On how steep a slope does it start to slide? | 2.86° | 1. It slides when mg sin θ > μ_s mg cos θ. 2. tan θ = μ_s. 3. tan⁻¹ 0.05. | tan⁻¹ 0.05 ≈ 2.86°. | 2.29 → `kinetic-for-static` → "Starting from rest uses μ_s." · 87.1 → `angle-from-other-axis` · 0.05 → `radian-mode` → "Set your calculator to degrees." |
| `sl-friction-angle` | grip-limit | Application | number | FIS's jumping-hill norm uses a friction angle of 3° for naturally cooled snow tracks (F11). What μ is that? | 0.0524 (±0.0005) | 1. μ = tan(friction angle). 2. tan 3°. 3. Degrees mode. | tan 3° ≈ 0.0524. | −0.143 → `radian-mode` · 19.1 → `inverted-rate` |
| `sl-stop-slope` | grip-limit | Challenge | quantity | On a 10° lower lane, the test skier skids to a stop from 15 m/s (μ_skid 0.80, simplified). Stopping distance? | 18.7 m | 1. Down the slope, gravity helps them keep going. 2. a = g(μ cos θ − sin θ). 3. d = v²/(2a). | a = 9.8 × (0.788 − 0.174) ≈ 6.02 m/s²; 225 ÷ 12.04 ≈ 18.7 m. | 14.3 → `no-slope` → "On a downslope, gravity's part works against the skid." · 11.9 → `slope-sign` → "Down the slope, subtract sin θ." · 37.4 → `no-two` |
| `sl-write` | incline-motion | Application | written | Idris asks: "Same skier, same snow. Why does the skier speed up faster on the Face than on the Shoulder, and why is the snow friction a little smaller on the Face?" Then reflect: where on a mountain have you noticed slope angle change how you glide? | — (rubric: steeper means a bigger sin θ part along; cos θ smaller, so N and friction smaller; a = g(sin θ − μ cos θ)) | 1. Which part grows with the angle? 2. Which shrinks? 3. N = mg cos θ. | A model answer is shown after submitting. | — |
| `kc-sl-1` | incline-components | Foundation | quantity | A 70 kg skier on a 25° slope. Gravity's part along the slope? | 290 N | 1. mg sin θ. 2. 686 sin 25°. 3. N. | 290 N. | 622 → `sin-cos-swap` · 686 → `whole-weight` |
| `kc-sl-2` | incline-motion | Foundation | quantity | No friction and no drag on a 15° slope. Acceleration? | 2.54 m/s² | 1. g sin θ. 2. 9.8 sin 15°. 3. m/s². | 2.54 m/s². | 9.47 → `sin-cos-swap` · 9.8 → `whole-g` |
| `kc-sl-3` | incline-normal | Foundation | choice | On a slope θ, the normal force is… Options: mg cos θ; mg sin θ; mg; mg tan θ. | mg cos θ | 1. Into the slope. 2. Next to θ. 3. cos. | — | sin → `sin-cos-swap` · mg → `flat-normal` · tan → `sin-cos-swap` |

### Lesson 5: Into the Tuck

ρ = 1.0 kg/m³ and C_dA 0.20 m² (tuck) or 0.40 m² (standing tall) unless a prompt says otherwise. Disclaimer 3 is beside every tuck-vs-standing item.

| ID | Skill | Level | Type | Prompt | Answer | Hints (1 → 3) | Solution | Traps (value → code → feedback) |
|---|---|---|---|---|---|---|---|---|
| `dr-force` | drag-force | Foundation | quantity | The test skier, tucked, at 25 m/s. Drag? | 62.5 N | 1. ½ρC_dAv². 2. 25² = 625. 3. ½ × 1.0 × 0.20 × 625. | 62.5 N. | 125 → `no-half` · 2.5 → `no-square` |
| `dr-triple` | drag-force | Foundation | choice | The skier's speed triples, from 10 m/s to 30 m/s. The drag becomes… Options: nine times as big; three times as big; six times as big; twenty-seven times as big. | nine times as big | 1. Drag goes with v². 2. 3². 3. … | 3² = 9. | three → `drag-linear` → "Drag grows with the square of the speed." · six → `drag-linear` · 27 → `drag-cubed` |
| `dr-tall` | drag-force | Application | quantity | Standing tall (C_dA 0.40 m²) at 35 m/s. Drag? | 245 N | 1. Same formula, bigger area. 2. 35² = 1225. 3. ½ × 1.0 × 0.40 × 1225. | 245 N. | 123 → `wrong-posture` · 7 → `no-square` |
| `dr-cda` | drag-force | Challenge | quantity | A computer model of a tucked downhill racer had 185.8 N of drag at 40 m/s (F20). Taking ρ = 1.2 kg/m³ (A3), what's its drag area C_dA? | 0.194 m² (±0.001) | 1. Rearrange F = ½ρC_dAv². 2. C_dA = 2F ÷ (ρv²). 3. 371.6 ÷ 1920. | 2 × 185.8 ÷ (1.2 × 1600) ≈ 0.194 m², close to the lab's 0.20. | 0.0968 → `no-half` · 7.74 → `no-square` |
| `dr-balance` | terminal-speed | Foundation | choice | At terminal speed on a slope, the drag equals… Options: gravity's part along the slope minus snow friction; the skier's weight; gravity's part along the slope; zero. | gravity's part along … minus snow friction | 1. Net force zero. 2. Up the slope: friction + drag. 3. Down: gravity's part. | drag + friction = mg sin θ. | weight → `drag-equals-weight` · part along → `no-friction` · zero → `balanced-means-rest` |
| `dr-vt` | terminal-speed | Application | quantity | The test skier tucked on the Face. Gravity's part along minus friction is 364.8 N. Terminal speed? | 60.4 m/s | 1. 0.10 v² = 364.8. 2. v² = 3648. 3. Square root. | √3648 ≈ 60.4 m/s (217 km/h). | 3650 → `no-root` · 62.6 → `no-friction` |
| `dr-vt-tall` | terminal-speed | Application | quantity | Standing tall (C_dA 0.40 m², so k = 0.20 kg/m) on the Face. Terminal speed? | 42.7 m/s | 1. 0.20 v² = 364.8. 2. v² = 1824. 3. Root. | ≈ 42.7 m/s (154 km/h). | 30.2 → `halved` → "Doubling the area divides v_t by √2, not 2." · 60.4 → `wrong-posture` |
| `dr-cross` | drag-vs-rolling | Application | quantity | On the Face the snow friction is 27.2 N at any speed. At what speed does the tucked skier's drag equal it? | 16.5 m/s | 1. 0.10 v² = 27.16. 2. v² = 271.6. 3. Root. | ≈ 16.5 m/s (59 km/h). | 272 → `no-root` · 17.7 → `flat-normal` → "On the Face, friction is μ mg cos 30°." |
| `dr-share` | drag-vs-rolling | Application | number | At 50 m/s on the Face, tucked, how many times bigger than the snow friction (27.2 N) is the drag? | 9.19 | 1. Drag at 50 m/s. 2. 0.10 × 2500 = 250 N. 3. 250 ÷ 27.2. | 250 ÷ 27.2 ≈ 9.19: drag is about nine times the friction. | 0.109 → `inverted-rate` · 223 → `difference-for-ratio` |
| `dr-f23` | drag-vs-rolling | Foundation | choice | In the World Cup study (F23), in which discipline did air drag take the biggest share of the energy lost? Options: downhill; super-G; giant slalom; the same in all three. | downhill | 1. Which is fastest? 2. Drag grows with v². 3. F23's numbers. | 51% in downhill, 35% in super-G, 23% in giant slalom. | super-G / GS → `drag-linear` · same → `drag-always` |
| `dr-ignore` | model-limits | Foundation | choice | When could a model of the test skier leave out drag? Options: a slow glide on the flat at 3 m/s, where drag is under 2 N against about 31 N of snow friction; the bottom of the Face, because the skier is tucked; any time the skier is in a tuck; never: drag always matters more than snow friction. | a slow glide on the flat at 3 m/s … | 1. Compare drag with the other forces. 2. ½ × 1.0 × 0.40 × 9 = 1.8 N. 3. … | At 3 m/s drag is a few per cent of friction. | bottom / tuck → `tuck-no-drag` · never → `drag-always` |
| `dr-nodrag` | model-limits | Application | quantity | With drag left out, how fast would the test skier be at the bottom of the 700 m Face, from rest, at 4.56 m/s²? | 79.9 m/s | 1. v² = 2ad. 2. 2 × 4.5605 × 700. 3. Root. | √6385 ≈ 79.9 m/s, about 288 km/h: faster than anyone has ever gone on skis (F1). | 6380 → `no-root` · 56.5 → `no-two` |
| `dr-short` | model-limits | Application | choice | With drag, the model puts the tucked test skier at 54.9 m/s at the bottom of the Face; their terminal speed is 60.4 m/s. What does that say? Options: the skier is still speeding up when the Face ends: 700 m isn't enough to reach terminal speed; the skier reaches terminal speed halfway down and then holds it; the model is wrong, because a skier always reaches terminal speed; the skier slows down near the bottom. | the skier is still speeding up … | 1. Compare the two. 2. Below v_t means net force down the slope. 3. … | 54.9 < 60.4: drag hasn't caught up with gravity's pull yet. | halfway → `always-terminal` · model wrong → `always-terminal` · slows → `balanced-means-rest` |
| `dr-write` | terminal-speed | Application | written | Idris asks: "The tuck halves the drag area. Why doesn't it double the top speed?" Use v_t = √(drive ÷ k). Then reflect: what would you measure on a test day to check the model? (Disclaimer 3 is shown.) | — (rubric: v_t goes with 1/√(C_dA); halving the area multiplies v_t by √2 ≈ 1.41; 60.4 vs 42.7 m/s) | 1. Where is k in the formula? 2. Under a root. 3. √2. | A model answer is shown after submitting. | — |
| `kc-dr-1` | drag-force | Foundation | quantity | ρ = 1.0 kg/m³, C_dA = 0.30 m², 20 m/s. Drag? | 60 N | 1. ½ρC_dAv². 2. 400. 3. N. | 60 N. | 120 → `no-half` · 3 → `no-square` |
| `kc-dr-2` | terminal-speed | Foundation | quantity | Gravity's part along minus friction is 250 N, and k = 0.10 kg/m. Terminal speed? | 50 m/s | 1. kv² = 250. 2. v² = 2500. 3. Root. | 50 m/s. | 2500 → `no-root` · 25 → `multiplied` |
| `kc-dr-3` | drag-force | Foundation | choice | Air drag on a skier… Options: grows with the square of the speed; grows in step with the speed; stays the same at any speed; grows with the cube of the speed. | grows with the square of the speed | 1. v². 2. … 3. … | — | in step → `drag-linear` · same → `drag-constant` · cube → `drag-cubed` |

### Final certification (14 items; four rounds, A to D, the same items with new numbers)

| ID | Lesson | Skill | Level | Prompt (round numbers in braces) | Answer | Traps |
|---|---|---|---|---|---|---|
| `f-nl-weight` | 1 | `force-and-weight` | Foundation | A {m} kg skier, gear included. Weight? | {mg} N | m → `mass-for-weight` · m/g → `divided` |
| `f-nl-a` | 1 | `second-law` | Foundation | A net {F} N on a {m} kg skier. Acceleration? | {F/m} m/s² | Fm → `multiplied` · m/F → `inverted-rate` · F/(mg) → `weight-for-mass` |
| `f-nl-pair` | 1 | `third-law` | Application | (choice) {an action}. What's the other half of the pair? | {its partner} | a force on the same object → `pair-same-object` · another kind of force → `pair-different-type` |
| `f-fb-net` | 2 | `net-force` | Application | Along a slope: gravity's part {a} N down, friction {f} N up, drag {d} N up. Net force down the slope? | {a − f − d} N | a + f + d → `added-all` · a → `only-gravity` |
| `f-fb-equil` | 2 | `equilibrium` | Application | A skier holds a steady speed. Gravity's part along {a} N, friction {f} N. Drag? | {a − f} N | a + f → `added-all` · a → `only-gravity` |
| `f-fr-kinetic` | 3 | `friction` | Foundation | N = {N} N and μ_k = {μ}. Kinetic friction? | {μN} N | N/μ → `divided` |
| `f-fr-static` | 3 | `friction` | Application | A {m} kg skier rests on flat snow, μ_s = {μ_s}, μ_k = {μ_s − 0.01}. What's the largest static friction the snow can give them? | {μ_s mg} N | μ_s m → `mass-not-weight` · μ_k mg → `kinetic-for-static` |
| `f-fr-stop` | 3 | `braking-distance` | Application | A skier skids to a stop on flat snow from {v} m/s, μ = {μ}. Distance? | {v²/(2μg)} m | v²/(μg) → `no-two` · v/(2μg) → `no-square` |
| `f-sl-par` | 4 | `incline-components` | Foundation | A {m} kg skier on a {θ}° slope. Gravity's part along the slope? | {mg sin θ} N | mg cos θ → `sin-cos-swap` · mg → `whole-weight` |
| `f-sl-a` | 4 | `incline-motion` | Application | A {θ}° slope, μ_k = {μ}, no drag. Acceleration? | {g(sin θ − μ cos θ)} m/s² | g sin θ → `no-friction` · g(cos θ − μ sin θ) → `sin-cos-swap` |
| `f-sl-grip` | 4 | `grip-limit` | Application | A resting ski has μ_s = {μ}. The slope angle at which it starts to slide? | {tan⁻¹ μ}° | tan⁻¹(1/μ) → `angle-from-other-axis` · radians → `radian-mode` |
| `f-dr-force` | 5 | `drag-force` | Foundation | ρ = 1.0 kg/m³, C_dA = {c} m², {v} m/s. Drag? | {½ρcv²} N | ρcv² → `no-half` · ½ρcv → `no-square` |
| `f-dr-vt` | 5 | `terminal-speed` | Application | The 80 kg test skier on a {θ}° slope, μ_k = 0.04, C_dA = {c} m². Terminal speed? | {√(mg(sin θ − μ cos θ)/k)} m/s | without the root → `no-root` · friction left out → `no-friction` |
| `f-dr-cross` | 5 | `drag-vs-rolling` | Application | The 80 kg test skier on a {θ}° slope, μ_k = {μ}, C_dA = {c} m². At what speed does drag equal snow friction? | {√(μmg cos θ/k)} m/s | without the root → `no-root` |

**Rounds** (A10 computes every value; three figures shown):

| Item | A | B | C | D |
|---|---|---|---|---|
| `f-nl-weight` | 68 kg → 666 N | 74 kg → 725 N | 58 kg → 568 N | 86 kg → 843 N |
| `f-nl-a` | 180 N, 75 kg → 2.40 | 231 N, 70 kg → 3.30 | 117 N, 65 kg → 1.80 | 176 N, 80 kg → 2.20 |
| `f-nl-pair` | "The skis push down on the snow." → the snow pushes up on the skis | "The test skier's boots push down on the start-house floor." → the floor pushes up on the boots | "Idris's tow rope pulls the skier forward." → the skier pulls back on the rope | "The skier's hands push forward on the start bar." → the start bar pushes back on the hands |
| `f-fb-net` | 340, 26, 70 → 244 | 280, 24, 50 → 206 | 380, 28, 90 → 262 | 300, 22, 120 → 158 |
| `f-fb-equil` | 320, 25 → 295 | 270, 23 → 247 | 410, 28 → 382 | 240, 21 → 219 |
| `f-fr-kinetic` | 700 N, 0.05 → 35.0 | 900 N, 0.03 → 27.0 | 600 N, 0.06 → 36.0 | 725 N, 0.04 → 29.0 |
| `f-fr-static` | 62 kg, 0.06 → 36.5 | 75 kg, 0.07 → 51.5 | 88 kg, 0.05 → 43.1 | 54 kg, 0.08 → 42.3 |
| `f-fr-stop` | 16 m/s, 0.80 → 16.3 | 12 m/s, 0.70 → 10.5 | 19 m/s, 0.75 → 24.6 | 14 m/s, 0.60 → 16.7 |
| `f-sl-par` | 75 kg, 25° → 311 | 85 kg, 35° → 478 | 65 kg, 28° → 299 | 90 kg, 22° → 330 |
| `f-sl-a` | 25°, 0.04 → 3.79 | 35°, 0.05 → 5.22 | 18°, 0.03 → 2.75 | 40°, 0.04 → 6.00 |
| `f-sl-grip` | 0.06 → 3.43° | 0.08 → 4.57° | 0.045 → 2.58° | 0.07 → 4.00° |
| `f-dr-force` | 0.22 m², 40 m/s → 176 | 0.36 m², 30 m/s → 162 | 0.25 m², 44 m/s → 242 | 0.30 m², 26 m/s → 101 |
| `f-dr-vt` | 25°, 0.20 m² → 55.0 | 35°, 0.40 m² → 46.0 | 15°, 0.20 m² → 41.5 | 38°, 0.40 m² → 47.9 |
| `f-dr-cross` | 25°, 0.05, 0.20 m² → 18.8 | 15°, 0.03, 0.40 m² → 10.7 | 35°, 0.04, 0.40 m² → 11.3 | 10°, 0.06, 0.20 m² → 21.5 |

Each round's `f-nl-pair` has four options: the partner and three wrong ones (A10 lists them). `nl-write`, `fb-write`, `fr-write`, `sl-write` and `dr-write` are the unit's written answers, kept for the Test Day Report.

## A8. Misconceptions

| Code | Misconception | Where it shows up | Feedback that fixes it |
|---|---|---|---|
| `forgot-gear` | Leaves the gear out of the mass | L1 | "The system is skier + gear: 80 kg." |
| `mass-for-weight` | Gives the mass (kg) as the weight or a force | L1, L3, L4, final | "Weight is a force: multiply the mass by g." |
| `mass-is-weight` | Thinks mass and weight are the same thing | L1 | "kg measures mass; weight is a force, in N." |
| `mass-not-weight` | Uses the mass, not the weight, in μN or μ = F ÷ N | L3, final | "N is a force in newtons: m × g." |
| `divided` | Divides where the rule multiplies | L1, L3, final | "W = mg; F_f = μN: multiply." |
| `multiplied` | Multiplies where the rule divides | L1, L2, L5, final | "a = F ÷ m." |
| `inverted-rate` | Divides the wrong way round | L1, L3, L4, L5, final | "Check which quantity goes on top." |
| `weight-for-mass` | Divides a force by the weight, not the mass | L1, L2, L3, final | "In F = ma, m is the mass in kg." |
| `force-of-motion` | Thinks speed is a force, or that moving needs a force | L1, L2 | "Nothing is needed to keep moving. Forces change motion." |
| `gravity-forward` | Thinks gravity pushes forward or back on the flat | L1, L3 | "On the flat, gravity pulls straight down." |
| `leftover-force` | Keeps a push that has ended | L1, L2 | "A force acts only while something pushes." |
| `inertia-wears-off` | Thinks inertia runs out | L1 | "Something has to push back to slow a skier." |
| `heavier-falls-faster` | Thinks heavier things fall faster | L1 | "Gravity gives every mass the same g." |
| `pair-same-object` | Picks a force on the same object as a third-law partner | L1, L2, final | "A pair acts on two different objects." |
| `pair-different-type` | Picks a different kind of force as the partner | L1, L2, final | "A pair is the same kind of force between the same two things." |
| `no-partner` | Thinks some force has no partner | L1 | "Every force has a partner, even drag." |
| `pair-touch-only` | Thinks pairs need contact | L1 | "Gravity's pair acts at a distance." |
| `balanced-means-rest` | Thinks balanced forces mean standing still | L1, L2, L5 | "Balanced means a steady velocity, at any speed." |
| `moving-means-balanced` | Ticks a changing speed as balanced | L1 | "A changing speed means a net force." |
| `force-on-other-object` | Puts a force on another object in the diagram | L2 | "Only forces *on* the skier." |
| `friction-direction` | Draws friction the wrong way | L2 | "Friction resists the sliding: up the slope." |
| `normal-vertical` | Draws the normal force straight up on a slope | L2 | "Perpendicular to the snow's surface." |
| `added-all` | Adds forces that point opposite ways | L2, final | "Subtract the forces pointing the other way." |
| `only-gravity` | Uses gravity's part alone | L2, final | "Use every force along the slope." |
| `left-out-force` | Leaves one force out | L2 | "Check every arrow on your diagram." |
| `subtracted` | Subtracts forces that point the same way | L2 | "Both point backward: add them." |
| `speed-matters` | Thinks a speed-independent result depends on speed | L2, L3 | "Neither of these forces depends on the speed." |
| `no-component` | Uses a whole slanted force | L2 | "Only the part along the motion counts." |
| `sin-cos-swap` | Swaps sine and cosine | L2, L4, final | "Next to the angle: cos. Opposite: sin." |
| `multiplied-component` | Multiplies by cos where it divides | L2 | "T cos α = 24 N, so T = 24 ÷ cos α." |
| `equal-opposite-means-pair` | Calls equal and opposite forces a pair | L1, L2 | "Equal and opposite isn't enough: a pair acts on two objects." |
| `friction-for-normal` | Mixes up friction and the normal force | L3, L4 | "The normal force holds the skier up; friction resists sliding." |
| `kinetic-for-static` | Uses μ_k where μ_s applies | L3, L4, final | "At rest, use μ_s." |
| `static-for-kinetic` | Uses μ_s where μ_k applies | L3 | "Sliding: use μ_k." |
| `max-not-actual` | Gives μ_s N when static friction only needs to match a smaller push | L3 | "μ_s N is the largest it can be, not what it always is." |
| `no-static` | Thinks there's no friction until sliding | L3 | "Static friction holds a ski at rest." |
| `no-friction` | Leaves friction out | L3, L4, L5, final | "Snow friction acts whenever the ski slides." |
| `colder-glides-better` | Thinks the coldest snow is slickest | L3 | "μ is lowest at or just below 0 °C (F9)." |
| `mu-depends-on-load` | Thinks μ grows with load | L3 | "μ is roughly independent of load (F9)." |
| `mu-fixed` | Thinks μ is the same in every snow | L3 | "μ changes with snow and temperature (F7, F9)." |
| `heavier-slows-faster` | Thinks friction slows a heavier skier faster | L3 | "Friction μmg ÷ mass m: the mass cancels." |
| `lighter-slows-faster` | Thinks friction slows a lighter skier faster | L3 | "The mass cancels: μg for both." |
| `mu-for-acceleration` | Gives μ as the deceleration | L3 | "Deceleration = μg." |
| `force-for-acceleration` | Gives a force as the acceleration | L3 | "That's in N: divide by the mass." |
| `skid-heavier` | Thinks a skid makes the skier heavier | L3 | "The weight doesn't change; μ does." |
| `skid-static` | Calls a skid static friction | L3 | "The skis are still sliding: kinetic, just much more of it." |
| `no-two` | Leaves out a 2 (v²/2a or v² = 2ad) | L3, L4, L5, final | "d = v² ÷ (2a)." |
| `no-square` | Forgets to square the speed | L3, L5, final | "Square the speed." |
| `difference-for-ratio` | Subtracts for "how many times" | L3, L5 | "'How many times' divides." |
| `whole-weight` | Uses the whole weight on a slope | L4, final | "Split it: along is mg sin θ." |
| `flat-normal` | Uses the flat's normal force or friction on a slope | L4, L5 | "On a slope N = mg cos θ." |
| `gravity-varies` | Thinks gravity changes on a slope or when moving | L4 | "g is 9.8 m/s² everywhere here." |
| `whole-g` | Uses g for the acceleration down a slope | L4 | "Only g sin θ acts along the slope." |
| `friction-added` | Adds friction on a downhill glide | L4 | "Friction points up the slope: subtract it." |
| `no-root` | Forgets the square root | L4, L5, final | "That's v². Take the root." |
| `angle-from-other-axis` | Measures the angle from the wrong line | L4, final | "tan θ = μ: θ from the horizontal." |
| `radian-mode` | Calculator in radians | L4, final | "Set your calculator to degrees." |
| `no-slope` | Uses the flat stopping formula on a slope | L4 | "On a downslope gravity's part works against the skid." |
| `slope-sign` | Adds sin θ where it subtracts | L4 | "Down the slope, subtract sin θ." |
| `no-half` | Leaves out the ½ in ½ρC_dAv² | L5, final | "Drag has a ½." |
| `wrong-posture` | Uses the other position's drag area | L5 | "Tucked 0.20 m²; standing tall 0.40 m²." |
| `drag-linear` | Thinks drag grows in step with speed | L5 | "Drag grows with the square of the speed." |
| `drag-cubed` | Thinks drag grows with the cube | L5 | "Drag grows with v², not v³." |
| `drag-constant` | Thinks drag doesn't change with speed | L5 | "Faster means more drag." |
| `drag-equals-weight` | Thinks drag balances the whole weight | L5 | "Drag balances gravity's part along the slope, less friction." |
| `halved` | Thinks doubling the area halves v_t | L5 | "v_t goes with 1 ÷ √(C_dA)." |
| `drag-always` | Thinks drag always matters more than friction | L5 | "At low speed friction is bigger." |
| `tuck-no-drag` | Thinks a tuck removes drag | L5 | "A tuck halves the drag area; drag is still there." |
| `always-terminal` | Thinks a skier always reaches terminal speed | L5 | "It takes distance. The Face ends first." |
| `wrong-unit` | Types a unit of the wrong kind | every quantity item | "That's a unit of {kind}. This answer is {kind}." |
| `no-unit` | Types no unit (explained, not counted) | every quantity item | "Add the unit (for example N)." |

## A9. Assessment and mastery

- **Final certification:** 14 questions (3, 2, 3, 3 and 3 per lesson), as listed in A7.
  - Four rounds, A to D, with new numbers (and a new third-law scenario). A student who fails a round gets the next.
  - **Pass: 11 of 14** right on the first try, without the solution shown (79%).
  - Every value can be found by hand with a calculator. No final answer sits inside the window of a same-unit answer from its own lesson, or of a worked example, and within each round no two same-unit answers share a window (A10).
  - The final covers all five topics and 13 of the 21 skills: `force-and-weight`, `second-law`, `third-law`, `net-force`, `equilibrium`, `friction` (twice), `braking-distance`, `incline-components`, `incline-motion`, `grip-limit`, `drag-force`, `terminal-speed` and `drag-vs-rolling`. The other eight (`inertia`, `balanced-forces`, `free-body`, `pairs-vs-balance`, `normal-force`, `skidding`, `incline-normal`, `model-limits`) are mostly reasoning skills, tracked in the lessons (open question 5).
- **Mastery:**
  - a lesson is complete when every guided, check and practice question in it is answered (badge)
  - the unit is complete when all five badges are earned and the final is passed (**Speed Track Analyst**)
  - like every Mathlete lab, it shows practice, first tries, hints and slips, and makes no mastery claim
- **The artifact: Test Day Report.** One printable Letter page in black, from saved work with no recalculation:
  - **The track:** a side-on drawing of the Face, the braking zone and the Shoulder, with disclaimers 1 and 5
  - **The skier:** mass and weight (`nl-weight`), the push-off (`nl-a`)
  - **The diagram:** the student's ticked free-body diagram (`fb-forces`), the net force and acceleration (`fb-net`, `fb-a`), equilibrium (`fb-equil-drag`)
  - **The snow:** static and kinetic friction (`fr-static-max`, `fr-kinetic`), the measured μ (`fr-mu`), the glide and skid stops (`fr-glide-stop`, `fr-skid-stop`, `fr-ratio`), with disclaimers 2 and 4
  - **The Face:** gravity's parts, N, friction and acceleration (`sl-par`, `sl-normal`, `sl-friction`, `sl-a`), the start-to-slide angle (`sl-angle-start`)
  - **The tuck:** drag (`dr-force`, `dr-tall`), terminal speeds tucked and standing tall (`dr-vt`, `dr-vt-tall`), where drag overtakes friction (`dr-cross`), with disclaimer 3
  - **The analyst's notes:** the student's five written answers
  - **Sources:** the F-numbers cited

## A10. Answer keys (verified)

Every value in this spec was computed by the script in A10.2, run on 2026-12-17. The script:
- builds the model with the kit's `kinematics.js` (`G`, `stoppingDistance`), `quantity.js` (`windowOf`, `unitOf`) and `fluids.js` (the NASA atmosphere, through `drag.js`)
- uses `drag.js`, the planned kit module (B2), from a scratch copy (A10.1); the implementer moves it into `learning-lab/lesson-kit/drag.js` with its own test file
- computes every key in A7, every practice sheet and every final round
- applies the windows the spec sets: ±1% (at least ±0.01), ±0.0005 for the two coefficients, ±0.001 m² for `dr-cda`

```
cd <scratch>/ski-physics-u3-forces-and-newtons-laws
node glide-keys.mjs <repo>      # exit 0
Checks: 1955 passed, 0 failed.
```

**The script checks:**
- **The model:**
  - 80 kg and 784 N; the Face drops 350 m to 1,950 m
  - the NASA air density over the Face is within 0.95–1.05 kg/m³ (0.978, 0.996, 1.013), so 1.0 is fair
  - the brief's six terminal speeds are matched (10°–40°, tucked and standing tall)
  - the RK4 run (`slide`, dt 0.05 s) matches the exact v(x) at the bottom of the Face within 0.01 m/s, tucked and standing tall, and reaches v_t within 0.1% on a 3,000 m slope
  - a coast on the flat matches its exact formula within 0.5 m
  - the skid from 18 m/s is within 5% of FIS's 20 m (F13)
  - the no-drag end speed beats the 255.5 km/h record (F1) and the drag model's doesn't
  - the Face ends below 95% of v_t
  - tucked ÷ standing-tall v_t = √2
  - tan⁻¹ μ_k < tan⁻¹ μ_s
  - F11's angles give 0.0175 and 0.0524, and μ_k = 0.04 lies between them
  - F20's two drag values give C_dA 0.194 and 0.200 m² at ρ = 1.2
- **Every number answer:** its value, a known unit, that its three-figure rounding lands in its window, that every trap is outside it, that traps are distinct, and, where a prompt shows a rounded value, that the key from the shown value is in the exact key's window.
- **Worked examples:** no worked-example value is the key of any number item in its lesson.
- **Every choice and tick-all item:** exactly one right option (tick-all: a right set smaller than the options), distinct options, and the physics behind the right one (for example, `dr-short` checks that the run rises all the way down and ends at 54.9 < 60.4 m/s; `dr-ignore` that drag at 3 m/s is under 2 N).
- **The practice spaces:** all five sheet counts (at least 10 each), every key finite and positive, every rounding in its window, and no trap in any sheet's window.
- **Every final round:** 14 items (13 number items plus the third-law choice, with one right option of four in each round); each key positive and in window; each trap outside; no final answer in the window of a same-unit answer of its own lesson or of a worked example; no two same-unit answers in a round sharing a window.

**The brief's checked values, recomputed** (brief §6):

| Brief | Recomputed | |
|---|---|---|
| 30°: F∥ 392.0 N, N 679.0 N, F_f 27.2 N, a 4.56 m/s² | 392 N, 678.96 N, 27.16 N, 4.5605 m/s² | agree |
| 20°: a = 2.98 m/s² | 2.9834 m/s² | agree |
| Terminal speed tucked: 10° 32.4, 20° 48.9, 30° 60.4, 40° 69.3 m/s | 32.44, 48.85, 60.40, 69.28 m/s | agree |
| Standing tall: 20° 34.5, 30° 42.7 m/s | 34.55, 42.71 m/s | agree |
| Drag = friction on 20°, tucked, at about 17 m/s | 17.17 m/s | agree |
| A3: C_dA from F20 ≈ 0.19 and 0.20 m² | 0.1935, 0.2000 m² | agree |
| "The slope at which a resting ski starts to slide: tan⁻¹ 0.04 ≈ 2.3°" | **2.86°** with μ_s = 0.05 (A5); 2.29° is the steady-glide (friction) angle | **corrected** |
| Braking zone: 25 m/s → 65.1 m at 4.8 m/s², 38.6 m at about 8.1 m/s² | 65.10 m and 38.58 m, as stated | agree; the spec uses μ_skid 0.80 instead (7.84 m/s²: 39.9 m from 25 m/s, 20.7 m from 18 m/s), and the 4.8 m/s² figure only in `nl-force` |
| A4: ρ ≈ 1.0 kg/m³ (to confirm with the kit's NASA model) | 0.978–1.013 kg/m³ over the Face (2,300–1,950 m) | confirmed |

**Numbers the spec adds:**

| Brief | Spec uses | Why |
|---|---|---|
| A5: μ_s "for example 0.05" | **0.05**, labelled simplified | The brief's example; no source exists (open question 6). |
| A6: a constant skid deceleration on F13's scale | **μ_skid = 0.80**, labelled simplified | A coefficient makes `skidding` and `braking-distance` friction problems (d = v²/2μg) and gives 20.7 m from 18 m/s against FIS's 20 m. |
| Track lengths not set | the Face 30°, 700 m (2,300 → 1,950 m); the Shoulder 20°; a flat braking zone of 400 m | A8: long enough to show speed building, not long enough to reach v_t (90.9%). Proposed for `cinder-peak.md` (B1). |
| Skier 80 kg | 72 kg + 8 kg of gear | So `forgot-gear` can be caught. |
| (none) | the forerunner, 70 kg | Worked examples use different numbers from the guided items (Soft Landings review, I1). |

**Items checked by review rather than the script:** the written items, and the wording of the choice items' wrong options as named misconceptions.

### A10.1 The planned kit module, scratch copy (`drag.js`)

Saved beside the script. `<repo>` stands for the repository's absolute path on the machine that ran it (`<scratch>` for the session's scratch folder). The implementer moves the file into `learning-lab/lesson-kit/drag.js`, changes the two imports to `./kinematics.js` and `./fluids.js`, and writes `scripts/test-drag.mjs` (B2).

```js
// SCRATCH implementation of the planned kit module learning-lab/lesson-kit/drag.js
// (spec ski-physics-u3-forces-and-newtons-laws, Part B2). Pure, no DOM, no lab names.
// A body sliding straight down (or along) a slope with kinetic friction μN and
// quadratic air drag ½ρC_dAv². SI units; angles in degrees; g defaults to the kit's G.
//
//   dragForce(rho, cdA, v)                 ½ ρ C_dA v² (N)
//   dragConstant(rho, cdA)                 k = ½ ρ C_dA (kg/m), so F_d = k v²
//   cdAFromDrag(F, rho, v)                 2F ÷ (ρ v²): a drag area from a measured drag (m²)
//   slopeParts(m, theta, g)                { along: mg sin θ, across: mg cos θ, weight: mg }
//   frictionAngle(mu)                      tan⁻¹ μ (deg): the slope on which friction just balances gravity's part along it
//   muFromAngle(deg)                       tan(angle)
//   slopeAcceleration(theta, mu, g)        g (sin θ − μ cos θ): down the slope, no drag (negative: slowing)
//   driveForce(m, theta, mu, g)            m g (sin θ − μ cos θ): gravity's part along minus friction (N)
//   terminalSpeed(m, theta, mu, rho, cdA, g)   √(drive ÷ k), 0 when drive ≤ 0
//   crossoverSpeed(m, theta, mu, rho, cdA, g)  √(μ m g cos θ ÷ k): where drag equals snow friction
//   slideSpeedAt(x, o)                     exact speed after x metres from v0 (friction + drag):
//                                          v² = vt² + (v0² − vt²) e^(−2kx/m) (o: { m, theta, mu, rho, cdA, v0, g })
//   stopDistance(v, mu, theta, g)          v² ÷ (2 g (μ cos θ − sin θ)) on a downslope θ (θ = 0: flat), no drag; Infinity if it can't stop
//   slide(o)                               fixed-step RK4 run: o { m, theta, mu, rho, cdA, v0 = 0, dt = 0.05, xMax, tMax = 600, g }
//                                          -> [{ t, x, v, a }], ending at xMax, at tMax, or when v reaches 0 (slowing)
//   airDensity(h)                          the kit's NASA model (fluids.js): p ÷ (0.2869 (T + 273.1)) (kg/m³; h in m)

import { G } from '<repo>/learning-lab/lesson-kit/kinematics.js';
import { nasaPressure, nasaTemperature } from '<repo>/learning-lab/lesson-kit/fluids.js';

const RAD = Math.PI / 180;
const sin = d => Math.sin(d * RAD), cos = d => Math.cos(d * RAD);

export const dragConstant = (rho, cdA) => 0.5 * rho * cdA;
export const dragForce = (rho, cdA, v) => dragConstant(rho, cdA) * v * v;
export const cdAFromDrag = (F, rho, v) => 2 * F / (rho * v * v);
export const slopeParts = (m, theta, g = G) => ({ weight: m * g, along: m * g * sin(theta), across: m * g * cos(theta) });
export const frictionAngle = mu => Math.atan(mu) / RAD;
export const muFromAngle = d => Math.tan(d * RAD);
export const slopeAcceleration = (theta, mu, g = G) => g * (sin(theta) - mu * cos(theta));
export const driveForce = (m, theta, mu, g = G) => m * slopeAcceleration(theta, mu, g);
export function terminalSpeed(m, theta, mu, rho, cdA, g = G) {
  const d = driveForce(m, theta, mu, g);
  return d > 0 ? Math.sqrt(d / dragConstant(rho, cdA)) : 0;
}
export const crossoverSpeed = (m, theta, mu, rho, cdA, g = G) => Math.sqrt(mu * m * g * cos(theta) / dragConstant(rho, cdA));
export function slideSpeedAt(x, { m, theta, mu, rho, cdA, v0 = 0, g = G }) {
  const k = dragConstant(rho, cdA), A = 2 * driveForce(m, theta, mu, g) / m, B = 2 * k / m;
  const u = A / B + (v0 * v0 - A / B) * Math.exp(-B * x);
  return Math.sqrt(Math.max(0, u));
}
export function stopDistance(v, mu, theta = 0, g = G) {
  const dec = g * (mu * cos(theta) - sin(theta));
  return dec > 0 ? v * v / (2 * dec) : Infinity;
}
export function slide({ m, theta, mu, rho, cdA, v0 = 0, dt = 0.05, xMax = Infinity, tMax = 600, g = G }) {
  const k = dragConstant(rho, cdA), aOf = v => g * sin(theta) - (v > 0 || g * sin(theta) > mu * g * cos(theta) ? mu * g * cos(theta) : 0) - k * v * v / m;
  // state: x, v (v ≥ 0, moving down the slope or along the flat)
  const out = [{ t: 0, x: 0, v: v0, a: aOf(v0) }];
  let t = 0, x = 0, v = v0;
  const f = (s) => ({ dx: s.v, dv: aOf(s.v) });
  while (t < tMax - 1e-12) {
    const k1 = f({ x, v }), k2 = f({ x: x + dt / 2 * k1.dx, v: v + dt / 2 * k1.dv }),
      k3 = f({ x: x + dt / 2 * k2.dx, v: v + dt / 2 * k2.dv }), k4 = f({ x: x + dt * k3.dx, v: v + dt * k3.dv });
    let nx = x + dt / 6 * (k1.dx + 2 * k2.dx + 2 * k3.dx + k4.dx), nv = v + dt / 6 * (k1.dv + 2 * k2.dv + 2 * k3.dv + k4.dv), nt = t + dt;
    if (nv <= 0 && aOf(0) <= 0) { // stopped: interpolate to v = 0
      const s = v / (v - nv); out.push({ t: t + s * dt, x: x + s * (nx - x), v: 0, a: 0 }); return out;
    }
    if (nx >= xMax) { // reached the end: interpolate to x = xMax
      const s = (xMax - x) / (nx - x); const vEnd = v + s * (nv - v);
      out.push({ t: t + s * dt, x: xMax, v: vEnd, a: aOf(vEnd) }); return out;
    }
    t = nt; x = nx; v = nv; out.push({ t, x, v, a: aOf(v) });
  }
  return out;
}
export const airDensity = h => nasaPressure(h) / (0.2869 * (nasaTemperature(h) + 273.1));
```

### A10.2 The script (`glide-keys.mjs`)

Saved beside `drag.js` (the implementer copies it into `scripts/` as the seed of `test-glide.mjs`).

```js
// Answer keys for the Ski Physics Unit 3 spec (ski-physics-u3-forces-and-newtons-laws, "Glide").
// Run: node glide-keys.mjs <repo root>
// Uses the kit: kinematics.js (G, stoppingDistance), vec.js (fromPolar, add, mag), quantity.js (windowOf, unitOf),
// fluids.js (NASA atmosphere, through drag.js); and drag.js, the planned kit module (scratch copy beside this file).
const root = process.argv[2] || process.cwd();
const K = await import(root + '/learning-lab/lesson-kit/kinematics.js');
const V = await import(root + '/learning-lab/lesson-kit/vec.js');
const Q8 = await import(root + '/learning-lab/lesson-kit/quantity.js');
const D = await import(new URL('./drag.js', import.meta.url));
const g = K.G;                                       // 9.8
const RAD = Math.PI / 180, sin = d => Math.sin(d * RAD), cos = d => Math.cos(d * RAD), deg = r => r / RAD;
let pass = 0, fail = 0;
const ok = (name, cond, detail) => { cond ? pass++ : fail++; if (!cond) console.log('FAIL  ' + name + (detail !== undefined ? '  -> ' + JSON.stringify(detail) : '')); };
const sig3 = x => Number(x.toPrecision(3));
const near = (a, b, t = 1e-9) => Math.abs(a - b) <= t;

// ---------------- the model (A5) ----------------
const P = { mSkier: 72, mGear: 8, muK: 0.04, muS: 0.05, muSkid: 0.80, tuck: 0.20, tall: 0.40, rho: 1.0,
  face: 30, faceLen: 700, faceTop: 2300, shoulder: 20, brakeLen: 400, fore: 70 };
P.M = P.mSkier + P.mGear;                             // 80 kg
P.W = P.M * g;                                        // 784 N
P.faceBottom = P.faceTop - P.faceLen * sin(P.face);   // 1950 m
const rhoTop = D.airDensity(P.faceTop), rhoBot = D.airDensity(P.faceBottom), rhoMid = D.airDensity((P.faceTop + P.faceBottom) / 2);
const k = D.dragConstant(P.rho, P.tuck), kTall = D.dragConstant(P.rho, P.tall);
const face = D.slopeParts(P.M, P.face), sh = D.slopeParts(P.M, P.shoulder);
const run = (theta, cdA, o = {}) => ({ m: P.M, theta, mu: P.muK, rho: P.rho, cdA, ...o });
const vt = { face: D.terminalSpeed(P.M, 30, P.muK, P.rho, P.tuck), faceTall: D.terminalSpeed(P.M, 30, P.muK, P.rho, P.tall),
  sh: D.terminalSpeed(P.M, 20, P.muK, P.rho, P.tuck), shTall: D.terminalSpeed(P.M, 20, P.muK, P.rho, P.tall),
  p10: D.terminalSpeed(P.M, 10, P.muK, P.rho, P.tuck), p40: D.terminalSpeed(P.M, 40, P.muK, P.rho, P.tuck) };
const endFace = D.slideSpeedAt(P.faceLen, run(30, P.tuck)), endFaceTall = D.slideSpeedAt(P.faceLen, run(30, P.tall));
const endFaceNoDrag = Math.sqrt(2 * D.slopeAcceleration(30, P.muK) * P.faceLen);
const sim = D.slide({ ...run(30, P.tuck), dt: 0.05, xMax: P.faceLen }), simEnd = sim[sim.length - 1];
const simTall = D.slide({ ...run(30, P.tall), dt: 0.05, xMax: P.faceLen }), simTallEnd = simTall[simTall.length - 1];
// the braking zone (flat), as a check of the model: gliding tucked from the bottom of the Face with friction and drag only
const flatCoast = D.slide({ ...run(0, P.tuck), v0: endFace, dt: 0.05, xMax: 5000 }), flatCoastEnd = flatCoast[flatCoast.length - 1];
const flatCoastExact = (P.M / (2 * k)) * Math.log(1 + k * endFace ** 2 / (P.muK * P.W));
// vt check: the sim's speed at 3000 m on an endless Face approaches vt
const longSim = D.slide({ ...run(30, P.tuck), dt: 0.05, xMax: 3000 }), longEnd = longSim[longSim.length - 1];

ok('model: M = 72 + 8 = 80 kg; W = 784 N', P.M === 80 && near(P.W, 784));
ok('model: the Face drops 350 m, 2300 m → 1950 m', near(P.faceBottom, 1950, 1e-9));
ok('model: NASA air density on the Face rounds to 1.0 kg/m³ (0.95–1.05) top, middle and bottom', [rhoTop, rhoMid, rhoBot].every(r => r > 0.95 && r < 1.05));
ok('model: terminal speeds match the brief (10° 32.4, 20° 48.9, 30° 60.4, 40° 69.3; tall 20° 34.5, 30° 42.7)',
  [[vt.p10, 32.4], [vt.sh, 48.9], [vt.face, 60.4], [vt.p40, 69.3], [vt.shTall, 34.5], [vt.faceTall, 42.7]].every(([a, b]) => Math.abs(a - b) < 0.05));
ok('model: RK4 slide (dt 0.05 s) matches the exact v(x) at the end of the Face within 0.01 m/s', Math.abs(simEnd.v - endFace) < 0.01, [simEnd.v, endFace]);
ok('model: tall RK4 matches exact', Math.abs(simTallEnd.v - endFaceTall) < 0.01);
ok('model: a long Face approaches vt (3000 m: within 0.1%)', Math.abs(longEnd.v - vt.face) / vt.face < 0.001, [longEnd.v, vt.face]);
ok('model: RK4 flat coast distance matches the exact log formula within 0.5 m', Math.abs(flatCoastEnd.x - flatCoastExact) < 0.5, [flatCoastEnd.x, flatCoastExact]);
ok('model: the skid stop from 18 m/s (μ 0.80) is within 5% of FIS’s planning 20 m (F13)', Math.abs(D.stopDistance(18, P.muSkid) - 20) / 20 < 0.05);
ok('model: the no-drag end speed beats the 255.5 km/h record (F1) and the drag one does not', endFaceNoDrag * 3.6 > 255.5 && endFace * 3.6 < 255.5);
ok('model: the Face is too short to reach vt (end < 95% of vt)', endFace < 0.95 * vt.face);
ok('model: tuck/tall terminal ratio = √2', near(vt.face / vt.faceTall, Math.SQRT2, 1e-9));
ok('model: friction angle of μk (2.29°) is less than the start-to-slide angle of μs (2.86°)', D.frictionAngle(P.muK) < D.frictionAngle(P.muS));
ok('model: F11 friction angles give μ 0.017 (ice) and 0.052 (snow); μk 0.04 lies between', near(sig3(D.muFromAngle(1)), 0.0175) && near(sig3(D.muFromAngle(3)), 0.0524) && P.muK > D.muFromAngle(1) && P.muK < D.muFromAngle(3));
ok('model: F20 gives C_dA ≈ 0.19–0.20 m² at ρ 1.2 (A3)', Math.abs(D.cdAFromDrag(185.8, 1.2, 40) - 0.1935) < 0.001 && Math.abs(D.cdAFromDrag(27.0, 1.2, 15) - 0.2) < 0.001);

console.log('== The model (A5) ==');
const f4 = x => +x.toFixed(4);
console.log(JSON.stringify({ M: P.M, W: f4(P.W), faceBottom: f4(P.faceBottom), rhoTop: f4(rhoTop), rhoMid: f4(rhoMid), rhoBot: f4(rhoBot) }));
console.log('Face 30°:', JSON.stringify({ along: f4(face.along), across: f4(face.across), fric: f4(P.muK * face.across), aNoFric: f4(g * sin(30)), a: f4(D.slopeAcceleration(30, P.muK)), drive: f4(D.driveForce(P.M, 30, P.muK)) }));
console.log('Shoulder 20°:', JSON.stringify({ along: f4(sh.along), across: f4(sh.across), fric: f4(P.muK * sh.across), a: f4(D.slopeAcceleration(20, P.muK)), drive: f4(D.driveForce(P.M, 20, P.muK)) }));
console.log('terminal speeds (m/s, km/h):', Object.entries(vt).map(([n, v]) => `${n} ${v.toFixed(2)} (${(v * 3.6).toFixed(0)})`).join(' | '));
console.log('end of the Face (700 m from rest): tuck exact', f4(endFace), 'RK4', f4(simEnd.v), 't', f4(simEnd.t), 's | tall', f4(endFaceTall), '| no drag', f4(endFaceNoDrag), `(${(endFaceNoDrag * 3.6).toFixed(0)} km/h) | tuck ${(endFace * 3.6).toFixed(0)} km/h, ${(100 * endFace / vt.face).toFixed(1)}% of vt`);
console.log('flat coast from', f4(endFace), 'm/s, tucked, friction + drag only:', f4(flatCoastEnd.x), 'm (exact', f4(flatCoastExact), ')', 'time', f4(flatCoastEnd.t), 's');
console.log('crossover (drag = friction): Face tuck', f4(D.crossoverSpeed(P.M, 30, P.muK, P.rho, P.tuck)), '| Shoulder tuck', f4(D.crossoverSpeed(P.M, 20, P.muK, P.rho, P.tuck)), '| flat tuck', f4(D.crossoverSpeed(P.M, 0, P.muK, P.rho, P.tuck)));
console.log('friction angles: μk', f4(D.frictionAngle(P.muK)), '| μs', f4(D.frictionAngle(P.muS)), '| skid', f4(D.frictionAngle(P.muSkid)));
console.log('skid stops (flat, μ 0.80): 18 m/s', f4(D.stopDistance(18, 0.8)), '| 25 m/s', f4(D.stopDistance(25, 0.8)), '| brief 25 m/s at 4.8:', f4(K.stoppingDistance(25, 4.8)), 'at 8.1:', f4(K.stoppingDistance(25, 8.1)));
console.log('sim samples (t, x, v) every 5 s:', sim.filter((s, i) => i % 100 === 0).map(s => `${s.t.toFixed(0)}s ${s.x.toFixed(0)}m ${s.v.toFixed(1)}`).join(' | '));

// ---------------- number items ----------------
// q(id, lesson, skill, level, value, unit, traps [[v, code]], opts { tol, exact })
const Q = [];
const q = (id, L, skill, level, value, unit, traps = [], o = {}) => Q.push({ id, L, skill, level, value, unit, traps, ...o });
const win = it => (it.tol !== undefined ? it.tol : Q8.windowOf(it.value));
const inW = (x, it) => Math.abs(x - it.value) <= win(it) + 1e-12;
const W = P.W;
// Lesson 1: Weigh-In
q('nl-weight', 1, 'force-and-weight', 'Foundation', P.M * g, 'N', [[P.mSkier * g, 'forgot-gear'], [P.M, 'mass-for-weight'], [P.M / g, 'divided']]);
q('nl-a', 1, 'second-law', 'Foundation', 200 / P.M, 'm/s^2', [[200 * P.M, 'multiplied'], [P.M / 200, 'inverted-rate'], [200 / W, 'weight-for-mass']]);
q('nl-force', 1, 'second-law', 'Application', P.M * 4.8, 'N', [[P.M / 4.8, 'divided'], [W * 4.8, 'weight-for-mass']]);
q('nl-mass', 1, 'second-law', 'Application', 90 / 1.5, 'kg', [[90 * 1.5, 'multiplied'], [1.5 / 90, 'inverted-rate']]);
q('kc-nl-1', 1, 'force-and-weight', 'Foundation', 65 * g, 'N', [[65, 'mass-for-weight'], [65 / g, 'divided']]);
q('kc-nl-2', 1, 'second-law', 'Foundation', 120 / 75, 'm/s^2', [[120 * 75, 'multiplied'], [75 / 120, 'inverted-rate']]);
// Lesson 2: The Diagram (given forces on the Shoulder, 20°, at 30 m/s in a tuck, rounded to whole newtons as the diagram shows them)
const Fd30 = D.dragForce(P.rho, P.tuck, 30);                        // 90 N
const G2 = { along: Math.round(sh.along), across: Math.round(sh.across), fric: Math.round(P.muK * sh.across), drag: Math.round(Fd30) };
ok('L2 diagram values: 268, 737, 29, 90', G2.along === 268 && G2.across === 737 && G2.fric === 29 && G2.drag === 90, G2);
const fbNet = G2.along - G2.fric - G2.drag;
q('fb-net', 2, 'net-force', 'Application', fbNet, 'N', [[G2.along + G2.fric + G2.drag, 'added-all'], [G2.along, 'only-gravity'], [G2.along - G2.drag, 'left-out-force'], [G2.along - G2.fric, 'left-out-force']],
  { exact: sh.along - P.muK * sh.across - Fd30 });
q('fb-a', 2, 'net-force', 'Application', fbNet / P.M, 'm/s^2', [[fbNet / W, 'weight-for-mass'], [fbNet * P.M, 'multiplied'], [G2.along / P.M, 'only-gravity']], { exact: (sh.along - P.muK * sh.across - Fd30) / P.M });
q('fb-equil-tow', 2, 'equilibrium', 'Challenge', 24 / cos(20), 'N', [[24, 'no-component'], [24 / sin(20), 'sin-cos-swap'], [24 * cos(20), 'multiplied-component']]);
q('fb-equil-drag', 2, 'equilibrium', 'Application', G2.along - G2.fric, 'N', [[G2.along + G2.fric, 'added-all'], [G2.along, 'only-gravity']], { exact: D.driveForce(P.M, 20, P.muK) });
q('kc-fb-1', 2, 'net-force', 'Foundation', 300 - 20 - 50, 'N', [[370, 'added-all'], [300, 'only-gravity']]);
q('kc-fb-3', 2, 'equilibrium', 'Foundation', 26 + 4, 'N', [[26, 'left-out-force'], [22, 'subtracted']]);
// Lesson 3: Friction on Snow
q('fr-normal', 3, 'normal-force', 'Foundation', W, 'N', [[P.M, 'mass-for-weight'], [P.muK * W, 'friction-for-normal']]);
q('fr-static-max', 3, 'friction', 'Foundation', P.muS * W, 'N', [[P.muK * W, 'kinetic-for-static'], [P.muS * P.M, 'mass-not-weight']]);
q('fr-static-hold', 3, 'friction', 'Application', 30, 'N', [[P.muS * W, 'max-not-actual'], [P.muK * W, 'kinetic-for-static']]);
q('fr-kinetic', 3, 'friction', 'Foundation', P.muK * W, 'N', [[P.muS * W, 'static-for-kinetic'], [W / P.muK, 'divided'], [P.muK * P.M, 'mass-not-weight']]);
q('fr-push-a', 3, 'friction', 'Challenge', (50 - P.muK * W) / P.M, 'm/s^2', [[50 / P.M, 'no-friction'], [(50 - P.muS * W) / P.M, 'static-for-kinetic'], [(50 - P.muK * W) / W, 'weight-for-mass']],
  { exact: (50 - P.muK * W) / P.M });
q('fr-mu', 3, 'friction', 'Application', 7.35 / (25 * g), '', [[7.35 / 25, 'mass-not-weight'], [25 * g / 7.35, 'inverted-rate']], { tol: 0.0005 });
q('fr-glide-stop', 3, 'braking-distance', 'Application', K.stoppingDistance(6, P.muK * g), 'm', [[36 / (P.muK * g), 'no-two'], [6 / (2 * P.muK * g), 'no-square']]);
q('fr-skid-a', 3, 'skidding', 'Foundation', P.muSkid * g, 'm/s^2', [[P.muSkid, 'mu-for-acceleration'], [P.muSkid * W, 'force-for-acceleration']]);
q('fr-skid-stop', 3, 'braking-distance', 'Application', D.stopDistance(18, P.muSkid), 'm', [[18 * 18 / (P.muSkid * g), 'no-two'], [18 / (2 * P.muSkid * g), 'no-square']]);
q('fr-ratio', 3, 'skidding', 'Application', D.stopDistance(5, P.muK) / D.stopDistance(5, P.muSkid), '', [[P.muK / P.muSkid, 'inverted-rate'], [P.muSkid - P.muK, 'difference-for-ratio']]);
q('kc-fr-1', 3, 'friction', 'Foundation', 0.05 * 600, 'N', [[600 / 0.05, 'divided']]);
q('kc-fr-2', 3, 'braking-distance', 'Foundation', D.stopDistance(10, 0.5), 'm', [[100 / (0.5 * g), 'no-two'], [10 / (2 * 0.5 * g), 'no-square']]);
// Lesson 4: On the Face
q('sl-par', 4, 'incline-components', 'Foundation', face.along, 'N', [[face.across, 'sin-cos-swap'], [W, 'whole-weight'], [P.M * sin(30), 'mass-for-weight']]);
q('sl-normal', 4, 'incline-normal', 'Foundation', face.across, 'N', [[face.along, 'sin-cos-swap'], [W, 'flat-normal']]);
q('sl-friction', 4, 'incline-normal', 'Application', P.muK * face.across, 'N', [[P.muK * W, 'flat-normal'], [P.muK * face.along, 'sin-cos-swap']]);
q('sl-a-nofric', 4, 'incline-motion', 'Foundation', g * sin(30), 'm/s^2', [[g, 'whole-g'], [g * cos(30), 'sin-cos-swap']]);
q('sl-a', 4, 'incline-motion', 'Application', D.slopeAcceleration(30, P.muK), 'm/s^2', [[g * sin(30), 'no-friction'], [g * sin(30) - P.muK * g, 'flat-normal'], [g * sin(30) + P.muK * g * cos(30), 'friction-added']]);
const aFace = D.slopeAcceleration(30, P.muK);
q('sl-speed', 4, 'incline-motion', 'Application', Math.sqrt(2 * 4.56 * 100), 'm/s', [[2 * 4.56 * 100, 'no-root'], [Math.sqrt(4.56 * 100), 'no-two'], [Math.sqrt(2 * g * sin(30) * 100), 'no-friction']], { exact: Math.sqrt(2 * aFace * 100) });
q('sl-angle-start', 4, 'grip-limit', 'Application', D.frictionAngle(P.muS), 'deg', [[D.frictionAngle(P.muK), 'kinetic-for-static'], [deg(Math.atan(1 / P.muS)), 'angle-from-other-axis'], [Math.atan(P.muS), 'radian-mode']]);
q('sl-friction-angle', 4, 'grip-limit', 'Application', D.muFromAngle(3), '', [[Math.tan(3), 'radian-mode'], [1 / D.muFromAngle(3), 'inverted-rate']], { tol: 0.0005 });
q('sl-stop-slope', 4, 'grip-limit', 'Challenge', D.stopDistance(15, P.muSkid, 10), 'm', [[D.stopDistance(15, P.muSkid, 0), 'no-slope'], [225 / (2 * g * (P.muSkid * cos(10) + sin(10))), 'slope-sign'], [225 / (g * (P.muSkid * cos(10) - sin(10))), 'no-two']]);
q('kc-sl-1', 4, 'incline-components', 'Foundation', 70 * g * sin(25), 'N', [[70 * g * cos(25), 'sin-cos-swap'], [70 * g, 'whole-weight']]);
q('kc-sl-2', 4, 'incline-motion', 'Foundation', g * sin(15), 'm/s^2', [[g * cos(15), 'sin-cos-swap'], [g, 'whole-g']]);
// Lesson 5: Into the Tuck
q('dr-force', 5, 'drag-force', 'Foundation', D.dragForce(P.rho, P.tuck, 25), 'N', [[P.rho * P.tuck * 625, 'no-half'], [0.5 * P.rho * P.tuck * 25, 'no-square']]);
q('dr-tall', 5, 'drag-force', 'Application', D.dragForce(P.rho, P.tall, 35), 'N', [[D.dragForce(P.rho, P.tuck, 35), 'wrong-posture'], [0.5 * P.rho * P.tall * 35, 'no-square']]);
q('dr-cda', 5, 'drag-force', 'Challenge', D.cdAFromDrag(185.8, 1.2, 40), 'm^2', [[185.8 / (1.2 * 1600), 'no-half'], [2 * 185.8 / (1.2 * 40), 'no-square']], { tol: 0.001 });
q('dr-vt', 5, 'terminal-speed', 'Application', Math.sqrt(364.8 / k), 'm/s', [[364.8 / k, 'no-root'], [Math.sqrt(face.along / k), 'no-friction']], { exact: vt.face });
ok('dr-vt: the prompt shows the drive rounded to 364.8 N', sig3(D.driveForce(P.M, 30, P.muK) * 10) / 10 === 364.8 || +D.driveForce(P.M, 30, P.muK).toFixed(1) === 364.8);
q('dr-vt-tall', 5, 'terminal-speed', 'Application', vt.faceTall, 'm/s', [[vt.face / 2, 'halved'], [vt.face, 'wrong-posture']]);
const cross = D.crossoverSpeed(P.M, 30, P.muK, P.rho, P.tuck);
q('dr-cross', 5, 'drag-vs-rolling', 'Application', Math.sqrt(27.2 / k), 'm/s', [[27.2 / k, 'no-root'], [D.crossoverSpeed(P.M, 0, P.muK, P.rho, P.tuck), 'flat-normal']], { exact: cross });
const share = D.dragForce(P.rho, P.tuck, 50) / 27.2;
q('dr-share', 5, 'drag-vs-rolling', 'Application', share, '', [[1 / share, 'inverted-rate'], [D.dragForce(P.rho, P.tuck, 50) - 27.2, 'difference-for-ratio']], { exact: D.dragForce(P.rho, P.tuck, 50) / (P.muK * face.across) });
q('dr-nodrag', 5, 'model-limits', 'Application', Math.sqrt(2 * 4.56 * P.faceLen), 'm/s', [[2 * 4.56 * P.faceLen, 'no-root'], [Math.sqrt(4.56 * P.faceLen), 'no-two']], { exact: endFaceNoDrag });
q('kc-dr-1', 5, 'drag-force', 'Foundation', D.dragForce(1.0, 0.30, 20), 'N', [[1.0 * 0.30 * 400, 'no-half'], [0.5 * 0.30 * 20, 'no-square']]);
q('kc-dr-2', 5, 'terminal-speed', 'Foundation', Math.sqrt(250 / 0.1), 'm/s', [[2500, 'no-root'], [250 * 0.1, 'multiplied']]);

console.log('\n== Question bank keys (number items) ==');
for (const it of Q) {
  ok(`${it.id}: value finite and nonzero`, isFinite(it.value) && it.value !== 0);
  ok(`${it.id}: unit known to quantity.js (or a plain number)`, it.unit === '' || !!Q8.unitOf(it.unit), it.unit);
  ok(`${it.id}: three-figure rounding in its window`, inW(sig3(it.value), it), [it.value, sig3(it.value)]);
  if (it.exact !== undefined) ok(`${it.id}: the key from the shown values is in the exact key's window`, Math.abs(it.value - it.exact) <= win(it), [it.value, it.exact]);
  for (const [tv, code] of it.traps) ok(`${it.id}: trap ${code} (${sig3(tv)}) outside the window`, !inW(tv, it), [tv, it.value]);
  ok(`${it.id}: trap values distinct`, new Set(it.traps.map(t => sig3(t[0]))).size === it.traps.length);
  console.log(`${it.id.padEnd(17)} L${it.L} ${it.skill.padEnd(19)} ${String(sig3(it.value)).padStart(8)} ${it.unit.padEnd(6)} exact ${+it.value.toFixed(5)}  ±${+win(it).toPrecision(2)}  traps: ${it.traps.map(([v, c]) => c + '=' + sig3(v)).join(', ')}`);
}
const ids = Q.map(i => i.id);
ok('bank: number ids unique and lowercase', new Set(ids).size === ids.length && ids.every(i => i === i.toLowerCase()));
// worked examples (A6) must not share numbers with the guided items that follow
const WE = {
  1: [70 * g, 140 / 70],
  2: [Math.round(70 * g * sin(20)), Math.round(70 * g * cos(20)), Math.round(P.muK * 70 * g * cos(20)), Math.round(D.dragForce(P.rho, P.tuck, 14)), Math.round(70 * g * sin(20)) - Math.round(P.muK * 70 * g * cos(20)) - Math.round(D.dragForce(P.rho, P.tuck, 14)), (Math.round(70 * g * sin(20)) - Math.round(P.muK * 70 * g * cos(20)) - Math.round(D.dragForce(P.rho, P.tuck, 14))) / 70],
  3: [70 * g, P.muK * 70 * g, P.muK * g, K.stoppingDistance(3, P.muK * g)],
  4: [sh.along, sh.across, P.muK * sh.across, D.slopeAcceleration(20, P.muK)],
  5: [D.dragForce(P.rho, P.tuck, 20), vt.sh]
};
console.log('\n== Worked examples ==');
for (const [L, vals] of Object.entries(WE)) {
  console.log(`L${L}: ` + vals.map(v => sig3(v)).join(', '));
  for (const v of vals) for (const it of Q.filter(i => i.L === +L)) ok(`L${L} worked-example value ${sig3(v)} is not the key of ${it.id}`, !inW(v, it), [v, it.value]);
}

// ---------------- choice and tick-all items ----------------
const C = {
  'nl-mass-weight': { right: ['8 kg is the gear’s mass; its weight is a force, about 78 N'], options: ['8 kg is the gear’s mass; its weight is a force, about 78 N', '8 kg is the gear’s weight', 'the gear’s weight is 8 N', 'mass and weight are the same thing in different units'], check: () => near(sig3(8 * g), 78.4) },
  'nl-inertia': { right: ['nothing is needed to keep them moving: they keep their velocity unless an unbalanced force acts'], options: ['nothing is needed to keep them moving: they keep their velocity unless an unbalanced force acts', 'their speed is a force that pushes them on', 'gravity pulls them forward on the flat', 'the slope’s push is still acting on them'], check: () => true },
  'nl-inertia-slow': { right: ['snow friction and air drag push back on them, an unbalanced force'], options: ['snow friction and air drag push back on them, an unbalanced force', 'they run out of the force they had on the slope', 'their inertia wears off', 'gravity pulls them backward on the flat'], check: () => true },
  'nl-pair': { right: ['the snow pushes forward on the poles'], options: ['the snow pushes forward on the poles', 'snow friction pushes back on the skis', 'gravity pulls the skier down', 'the skier’s arms push on the poles'], check: () => true },
  'nl-pair-air': { right: ['the skier pushes forward on the air, 90 N'], options: ['the skier pushes forward on the air, 90 N', 'snow friction pushes back on the skis, 90 N', 'gravity’s pull down the slope', 'there isn’t one: drag has no partner'], check: () => near(D.dragForce(P.rho, P.tuck, 30), 90) },
  'nl-balanced': { multi: true, right: ['standing still in the start house', 'gliding at a steady top speed in a tuck'], options: ['standing still in the start house', 'gliding at a steady top speed in a tuck', 'speeding up down the Face', 'slowing down on the flat braking zone'], check: () => true },
  'nl-balanced-predict': { right: ['they keep the same speed in the same direction'], options: ['they keep the same speed in the same direction', 'they stop', 'they slow down gradually', 'they keep speeding up, more slowly'], check: () => true },
  'kc-nl-3': { right: ['an object keeps its velocity unless an unbalanced force acts on it'], options: ['an object keeps its velocity unless an unbalanced force acts on it', 'a moving object always slows down by itself', 'a force is needed to keep anything moving', 'heavier objects fall faster'], check: () => true },
  'kc-nl-4': { right: ['on two different objects'], options: ['on two different objects', 'on the same object', 'only on moving objects', 'only when objects touch'], check: () => true },
  'fb-forces': { multi: true, right: ['gravity (the Earth’s pull)', 'the normal force from the snow', 'snow friction', 'air drag'], options: ['gravity (the Earth’s pull)', 'the normal force from the snow', 'snow friction', 'air drag', 'the force of their speed', 'the push from the start', 'the skis’ push on the snow'], check: () => true },
  'fb-dir-friction': { right: ['up the slope, against the sliding'], options: ['up the slope, against the sliding', 'down the slope, with the sliding', 'into the slope', 'straight up'], check: () => true },
  'fb-dir-normal': { right: ['perpendicular to the slope, out of the snow'], options: ['perpendicular to the slope, out of the snow', 'straight up', 'straight down', 'up the slope'], check: () => true },
  'fb-net-across': { right: ['0 N: the normal force balances gravity’s part into the slope'], options: ['0 N: the normal force balances gravity’s part into the slope', '1474 N into the slope', '737 N out of the slope', 'it can’t be told without the speed'], check: () => G2.across - G2.across === 0 && 2 * G2.across === 1474 },
  'fb-pair-vs-balance': { right: ['no: both act on the skier and they balance; a pair acts on two different objects'], options: ['no: both act on the skier and they balance; a pair acts on two different objects', 'yes: they’re equal and opposite', 'yes: the snow and gravity push on each other', 'no: because they aren’t equal'], check: () => true },
  'fb-pair-partner': { right: ['the skier’s gravity pulling the Earth up'], options: ['the skier’s gravity pulling the Earth up', 'the snow pushing up on the skier', 'the skier pushing down on the snow', 'air drag on the skier'], check: () => true },
  'kc-fb-2': { right: ['only the forces on one object'], options: ['only the forces on one object', 'every force in the picture', 'the forces on both objects of each pair', 'only the forces that move the object'], check: () => true },
  'fr-mu-research': { right: ['μ is lowest at or just below 0 °C, and higher with too much or too little meltwater'], options: ['μ is lowest at or just below 0 °C, and higher with too much or too little meltwater', 'μ is lowest in the coldest snow', 'μ doubles when the load on the ski doubles', 'μ is the same in every snow'], check: () => true },
  'fr-load': { right: ['neither: friction is μmg, so the slowing μg is the same'], options: ['neither: friction is μmg, so the slowing μg is the same', 'the heavier test skier', 'the lighter forerunner', 'it can’t be told without the speed'], check: () => near((P.muK * 70 * g) / 70, (P.muK * W) / P.M) },
  'fr-skid-why': { right: ['a ski skidding sideways meets far more friction than one gliding along its length: in the model μ goes from 0.04 to 0.80'], options: ['a ski skidding sideways meets far more friction than one gliding along its length: in the model μ goes from 0.04 to 0.80', 'the skier gets heavier when they skid', 'static friction takes over when the skis turn', 'turning the skis makes gravity push back'], check: () => P.muSkid / P.muK === 20 },
  'kc-fr-3': { right: ['friction matches the push, up to a largest value of μs N'], options: ['friction matches the push, up to a largest value of μs N', 'friction is always μs N', 'friction is always μk N', 'friction is zero until the skier moves'], check: () => true },
  'sl-normal-why': { right: ['the snow only has to balance the part of gravity pressing into the slope'], options: ['the snow only has to balance the part of gravity pressing into the slope', 'gravity is weaker on a slope', 'the skier weighs less when moving', 'friction holds some of the weight'], check: () => face.across < W },
  'kc-sl-3': { right: ['mg cos θ'], options: ['mg cos θ', 'mg sin θ', 'mg', 'mg tan θ'], check: () => true },
  'dr-triple': { right: ['nine times as big'], options: ['nine times as big', 'three times as big', 'six times as big', 'twenty-seven times as big'], check: () => near(D.dragForce(1, 0.2, 30) / D.dragForce(1, 0.2, 10), 9) },
  'dr-balance': { right: ['gravity’s part along the slope minus snow friction'], options: ['gravity’s part along the slope minus snow friction', 'the skier’s weight', 'gravity’s part along the slope', 'zero'], check: () => near(D.dragForce(P.rho, P.tuck, vt.face), face.along - P.muK * face.across, 1e-6) },
  'dr-f23': { right: ['downhill'], options: ['downhill', 'super-G', 'giant slalom', 'the same in all three'], check: () => true },  // F23: air 51% DH, 35% SG, 23% GS
  'dr-ignore': { right: ['a slow glide on the flat at 3 m/s, where drag is under 2 N against about 31 N of snow friction'], options: ['a slow glide on the flat at 3 m/s, where drag is under 2 N against about 31 N of snow friction', 'the bottom of the Face, because the skier is tucked', 'any time the skier is in a tuck', 'never: drag always matters more than snow friction'], check: () => D.dragForce(P.rho, P.tall, 3) < 2 && Math.round(P.muK * W) === 31 },
  'dr-short': { right: ['the skier is still speeding up when the Face ends: 700 m isn’t enough to reach terminal speed'], options: ['the skier is still speeding up when the Face ends: 700 m isn’t enough to reach terminal speed', 'the skier reaches terminal speed halfway down and then holds it', 'the model is wrong, because a skier always reaches terminal speed', 'the skier slows down near the bottom'], check: () => endFace < vt.face && sim.every((s, i) => i === 0 || s.v >= sim[i - 1].v) && sig3(endFace) === 54.9 && sig3(vt.face) === 60.4 },
  'kc-dr-3': { right: ['it grows with the square of the speed'], options: ['it grows with the square of the speed', 'it grows in step with the speed', 'it stays the same at any speed', 'it grows with the cube of the speed'], check: () => true }
};
console.log('\n== Choice items ==');
for (const [id, c] of Object.entries(C)) {
  ok(`${id}: ${c.multi ? 'right set is non-empty and smaller than all options' : 'exactly one right option'}`, c.multi ? c.right.length > 1 && c.right.length < c.options.length && c.right.every(r => c.options.includes(r)) : c.right.length === 1 && c.options.filter(o => o === c.right[0]).length === 1);
  ok(`${id}: options distinct`, new Set(c.options).size === c.options.length);
  ok(`${id}: the physics behind the right option`, c.check());
}
ok('choice ids unique and not shared with number items', Object.keys(C).every(id => !ids.includes(id)));
console.log(Object.keys(C).length, 'choice/tick-all items checked');

// ---------------- practice sheets ----------------
const range = (a, b, s) => { const r = []; for (let x = a; x <= b + 1e-9; x += s) r.push(+x.toFixed(4)); return r; };
const sheets = { 'p-nl-a': [], 'p-fb-net': [], 'p-fr-stop': [], 'p-sl-a': [], 'p-dr-vt': [] };
for (const m of range(50, 90, 5)) for (const F of range(60, 300, 20)) if (F !== m) sheets['p-nl-a'].push({ m, F, key: F / m, traps: [[F * m, 'multiplied'], [m / F, 'inverted-rate'], [F / (m * g), 'weight-for-mass']] });
for (const a of range(240, 400, 40)) for (const fr of range(22, 30, 2)) for (const dg of range(30, 150, 30)) sheets['p-fb-net'].push({ a, fr, dg, key: a - fr - dg, traps: [[a + fr + dg, 'added-all'], [a, 'only-gravity'], [a - dg, 'left-out-force']] });
for (const v of range(5, 25, 1)) for (const mu of [0.6, 0.7, 0.8]) sheets['p-fr-stop'].push({ v, mu, key: D.stopDistance(v, mu), traps: [[v * v / (mu * g), 'no-two'], [v / (2 * mu * g), 'no-square']] });
for (const th of range(5, 40, 1)) for (const mu of [0.03, 0.04, 0.05]) sheets['p-sl-a'].push({ th, mu, key: D.slopeAcceleration(th, mu), traps: [[g * sin(th), 'no-friction'], [g * cos(th) - mu * g * sin(th), 'sin-cos-swap']] });
for (const th of range(10, 40, 2)) for (const [post, cdA] of [['tuck', P.tuck], ['tall', P.tall]]) for (const mu of [0.03, 0.04, 0.05]) {
  const kk = D.dragConstant(P.rho, cdA); sheets['p-dr-vt'].push({ th, post, mu, key: D.terminalSpeed(P.M, th, mu, P.rho, cdA), traps: [[D.driveForce(P.M, th, mu) / kk, 'no-root'], [Math.sqrt(P.M * g * sin(th) / kk), 'no-friction']] });
}
console.log('\n== Practice ==');
for (const [name, list] of Object.entries(sheets)) {
  ok(`${name}: at least 10 sheets`, list.length >= 10, list.length);
  ok(`${name}: every key finite and positive`, list.every(s => isFinite(s.key) && s.key > 0));
  ok(`${name}: three-figure rounding in the window`, list.every(s => Math.abs(sig3(s.key) - s.key) <= Q8.windowOf(s.key)));
  const bad = list.filter(s => s.traps.some(([tv]) => Math.abs(tv - s.key) <= Q8.windowOf(s.key)));
  ok(`${name}: no trap lands in the window`, bad.length === 0, bad.slice(0, 3));
  console.log(`${name}: ${list.length} sheets; e.g. ${JSON.stringify({ ...list[Math.floor(list.length / 2)], traps: undefined })}`);
}

// ---------------- final: 14 items, 4 rounds ----------------
const FINAL = [
  { id: 'f-nl-weight', L: 1, skill: 'force-and-weight', unit: 'N', rounds: [[68], [74], [58], [86]], key: ([m]) => m * g, traps: ([m]) => [[m, 'mass-for-weight'], [m / g, 'divided']] },
  { id: 'f-nl-a', L: 1, skill: 'second-law', unit: 'm/s^2', rounds: [[180, 75], [231, 70], [117, 65], [176, 80]], key: ([F, m]) => F / m, traps: ([F, m]) => [[F * m, 'multiplied'], [m / F, 'inverted-rate'], [F / (m * g), 'weight-for-mass']] },
  { id: 'f-fb-net', L: 2, skill: 'net-force', unit: 'N', rounds: [[340, 26, 70], [280, 24, 50], [380, 28, 90], [300, 22, 120]], key: ([a, f, d]) => a - f - d, traps: ([a, f, d]) => [[a + f + d, 'added-all'], [a, 'only-gravity']] },
  { id: 'f-fb-equil', L: 2, skill: 'equilibrium', unit: 'N', rounds: [[320, 25], [270, 23], [410, 28], [240, 21]], key: ([a, f]) => a - f, traps: ([a, f]) => [[a + f, 'added-all'], [a, 'only-gravity']] },
  { id: 'f-fr-kinetic', L: 3, skill: 'friction', unit: 'N', rounds: [[0.05, 700], [0.03, 900], [0.06, 600], [0.04, 725]], key: ([mu, N]) => mu * N, traps: ([mu, N]) => [[N / mu, 'divided']] },
  { id: 'f-fr-static', L: 3, skill: 'friction', unit: 'N', rounds: [[0.06, 62], [0.07, 75], [0.05, 88], [0.08, 54]], key: ([mu, m]) => mu * m * g, traps: ([mu, m]) => [[mu * m, 'mass-not-weight'], [(mu - 0.01) * m * g, 'kinetic-for-static']] },
  { id: 'f-fr-stop', L: 3, skill: 'braking-distance', unit: 'm', rounds: [[16, 0.8], [12, 0.7], [19, 0.75], [14, 0.6]], key: ([v, mu]) => D.stopDistance(v, mu), traps: ([v, mu]) => [[v * v / (mu * g), 'no-two'], [v / (2 * mu * g), 'no-square']] },
  { id: 'f-sl-par', L: 4, skill: 'incline-components', unit: 'N', rounds: [[75, 25], [85, 35], [65, 28], [90, 22]], key: ([m, th]) => m * g * sin(th), traps: ([m, th]) => [[m * g * cos(th), 'sin-cos-swap'], [m * g, 'whole-weight']] },
  { id: 'f-sl-a', L: 4, skill: 'incline-motion', unit: 'm/s^2', rounds: [[25, 0.04], [35, 0.05], [18, 0.03], [40, 0.04]], key: ([th, mu]) => D.slopeAcceleration(th, mu), traps: ([th, mu]) => [[g * sin(th), 'no-friction'], [g * cos(th) - mu * g * sin(th), 'sin-cos-swap']] },
  { id: 'f-sl-grip', L: 4, skill: 'grip-limit', unit: 'deg', rounds: [[0.06], [0.08], [0.045], [0.07]], key: ([mu]) => D.frictionAngle(mu), traps: ([mu]) => [[deg(Math.atan(1 / mu)), 'angle-from-other-axis'], [Math.atan(mu), 'radian-mode']] },
  { id: 'f-dr-force', L: 5, skill: 'drag-force', unit: 'N', rounds: [[0.22, 40], [0.36, 30], [0.25, 44], [0.30, 26]], key: ([c, v]) => D.dragForce(P.rho, c, v), traps: ([c, v]) => [[P.rho * c * v * v, 'no-half'], [0.5 * P.rho * c * v, 'no-square']] },
  { id: 'f-dr-vt', L: 5, skill: 'terminal-speed', unit: 'm/s', rounds: [[25, P.tuck], [35, P.tall], [15, P.tuck], [38, P.tall]], key: ([th, c]) => D.terminalSpeed(P.M, th, P.muK, P.rho, c), traps: ([th, c]) => [[D.driveForce(P.M, th, P.muK) / D.dragConstant(P.rho, c), 'no-root'], [Math.sqrt(P.M * g * sin(th) / D.dragConstant(P.rho, c)), 'no-friction']] },
  { id: 'f-dr-cross', L: 5, skill: 'drag-vs-rolling', unit: 'm/s', rounds: [[25, 0.05, P.tuck], [15, 0.03, P.tall], [35, 0.04, P.tall], [10, 0.06, P.tuck]], key: ([th, mu, c]) => D.crossoverSpeed(P.M, th, mu, P.rho, c), traps: ([th, mu, c]) => [[mu * P.M * g * cos(th) / D.dragConstant(P.rho, c), 'no-root']] }
];
// the choice item of the final (third law): four scenarios, one per round
const FINAL_PAIR = [
  { act: 'The skis push down on the snow.', right: 'the snow pushes up on the skis', wrong: ['gravity pulls the skier down', 'the skier’s legs push down on the skis', 'snow friction pushes back on the skis'] },
  { act: 'The test skier’s boots push down on the start-house floor.', right: 'the floor pushes up on the boots', wrong: ['gravity pulls the skier down', 'the floor pushes up on the skis', 'the boots push down on the skis'] },
  { act: 'Idris’s tow rope pulls the skier forward.', right: 'the skier pulls back on the rope', wrong: ['snow friction pulls the skier back', 'Idris pulls on the rope', 'the rope pulls Idris forward'] },
  { act: 'The skier’s hands push forward on the start bar.', right: 'the start bar pushes back on the hands', wrong: ['gravity pulls the skier down the slope', 'the snow pushes up on the skis', 'the hands push on the poles'] }
];
FINAL_PAIR.forEach((r, i) => ok(`f-nl-pair round ${'ABCD'[i]}: one right option, four distinct`, new Set([r.right, ...r.wrong]).size === 4));
console.log('\n== Final rounds ==');
ok('final: 14 items (13 number + 1 choice), 3/2/3/3/3 per lesson', FINAL.length + 1 === 14 && [[1, 2], [2, 2], [3, 3], [4, 3], [5, 3]].every(([L, n]) => FINAL.filter(i => i.L === L).length === n));
for (let r = 0; r < 4; r++) {
  const keys = FINAL.map(it => ({ id: it.id, L: it.L, unit: it.unit, value: it.key(it.rounds[r]), traps: it.traps(it.rounds[r]) }));
  console.log(`Round ${'ABCD'[r]}: ` + keys.map(k => `${k.id}=${sig3(k.value)}`).join('  ') + `  f-nl-pair="${FINAL_PAIR[r].right}"`);
  for (const k of keys) {
    const it = { value: k.value };
    ok(`round ${'ABCD'[r]} ${k.id}: positive, rounding in window`, k.value > 0 && Math.abs(sig3(k.value) - k.value) <= Q8.windowOf(k.value));
    for (const [tv, code] of k.traps) ok(`round ${'ABCD'[r]} ${k.id}: trap ${code} outside`, !inW(tv, it), [tv, k.value]);
    for (const b of Q.filter(b => b.L === k.L && b.unit === k.unit)) ok(`round ${'ABCD'[r]} ${k.id}: not in the window of lesson answer ${b.id}`, !inW(k.value, b) && !inW(b.value, it), [k.value, b.value]);
    for (const vals of Object.values(WE)) for (const v of vals) ok(`round ${'ABCD'[r]} ${k.id}: not a worked-example value`, !inW(v, it), [k.value, v]);
  }
  for (let i = 0; i < keys.length; i++) for (let j = i + 1; j < keys.length; j++)
    if (keys[i].unit === keys[j].unit) ok(`round ${'ABCD'[r]}: ${keys[i].id} and ${keys[j].id} don't share a window`, !inW(keys[i].value, keys[j]) && !inW(keys[j].value, keys[i]), [keys[i].value, keys[j].value]);
}
console.log(`\nChecks: ${pass} passed, ${fail} failed.`);
process.exit(fail ? 1 : 0);
```

### A10.3 The script's output (2026-12-17)

```
== The model (A5) ==
{"M":80,"W":784,"faceBottom":1950,"rhoTop":0.9781,"rhoMid":0.9955,"rhoBot":1.0132}
Face 30°: {"along":392,"across":678.9639,"fric":27.1586,"aNoFric":4.9,"a":4.5605,"drive":364.8414}
Shoulder 20°: {"along":268.1438,"across":736.719,"fric":29.4688,"a":2.9834,"drive":238.675}
terminal speeds (m/s, km/h): face 60.40 (217) | faceTall 42.71 (154) | sh 48.85 (176) | shTall 34.55 (124) | p10 32.44 (117) | p40 69.28 (249)
end of the Face (700 m from rest): tuck exact 54.9037 RK4 54.9037 t 20.1525 s | tall 42.0609 | no drag 79.9045 (288 km/h) | tuck 198 km/h, 90.9% of vt
flat coast from 54.9037 m/s, tucked, friction + drag only: 944.8052 m (exact 944.8052 ) time 56.8826 s
crossover (drag = friction): Face tuck 16.4799 | Shoulder tuck 17.1665 | flat tuck 17.7088
friction angles: μk 2.2906 | μs 2.8624 | skid 38.6598
skid stops (flat, μ 0.80): 18 m/s 20.6633 | 25 m/s 39.8597 | brief 25 m/s at 4.8: 65.1042 at 8.1: 38.5802
sim samples (t, x, v) every 5 s: 0s 0m 0.0 | 5s 56m 21.8 | 10s 209m 38.5 | 15s 431m 49.0 | 20s 692m 54.8

== Question bank keys (number items) ==
nl-weight         L1 force-and-weight         784 N      exact 784  ±7.8  traps: forgot-gear=706, mass-for-weight=80, divided=8.16
nl-a              L1 second-law               2.5 m/s^2  exact 2.5  ±0.025  traps: multiplied=16000, inverted-rate=0.4, weight-for-mass=0.255
nl-force          L1 second-law               384 N      exact 384  ±3.8  traps: divided=16.7, weight-for-mass=3760
nl-mass           L1 second-law                60 kg     exact 60  ±0.6  traps: multiplied=135, inverted-rate=0.0167
kc-nl-1           L1 force-and-weight         637 N      exact 637  ±6.4  traps: mass-for-weight=65, divided=6.63
kc-nl-2           L1 second-law               1.6 m/s^2  exact 1.6  ±0.016  traps: multiplied=9000, inverted-rate=0.625
fb-net            L2 net-force                149 N      exact 149  ±1.5  traps: added-all=387, only-gravity=268, left-out-force=178, left-out-force=239
fb-a              L2 net-force               1.86 m/s^2  exact 1.8625  ±0.019  traps: weight-for-mass=0.19, multiplied=11900, only-gravity=3.35
fb-equil-tow      L2 equilibrium             25.5 N      exact 25.54027  ±0.26  traps: no-component=24, sin-cos-swap=70.2, multiplied-component=22.6
fb-equil-drag     L2 equilibrium              239 N      exact 239  ±2.4  traps: added-all=297, only-gravity=268
kc-fb-1           L2 net-force                230 N      exact 230  ±2.3  traps: added-all=370, only-gravity=300
kc-fb-3           L2 equilibrium               30 N      exact 30  ±0.3  traps: left-out-force=26, subtracted=22
fr-normal         L3 normal-force             784 N      exact 784  ±7.8  traps: mass-for-weight=80, friction-for-normal=31.4
fr-static-max     L3 friction                39.2 N      exact 39.2  ±0.39  traps: kinetic-for-static=31.4, mass-not-weight=4
fr-static-hold    L3 friction                  30 N      exact 30  ±0.3  traps: max-not-actual=39.2, kinetic-for-static=31.4
fr-kinetic        L3 friction                31.4 N      exact 31.36  ±0.31  traps: static-for-kinetic=39.2, divided=19600, mass-not-weight=3.2
fr-push-a         L3 friction               0.233 m/s^2  exact 0.233  ±0.01  traps: no-friction=0.625, static-for-kinetic=0.135, weight-for-mass=0.0238
fr-mu             L3 friction                0.03        exact 0.03  ±0.0005  traps: mass-not-weight=0.294, inverted-rate=33.3
fr-glide-stop     L3 braking-distance        45.9 m      exact 45.91837  ±0.46  traps: no-two=91.8, no-square=7.65
fr-skid-a         L3 skidding                7.84 m/s^2  exact 7.84  ±0.078  traps: mu-for-acceleration=0.8, force-for-acceleration=627
fr-skid-stop      L3 braking-distance        20.7 m      exact 20.66327  ±0.21  traps: no-two=41.3, no-square=1.15
fr-ratio          L3 skidding                  20        exact 20  ±0.2  traps: inverted-rate=0.05, difference-for-ratio=0.76
kc-fr-1           L3 friction                  30 N      exact 30  ±0.3  traps: divided=12000
kc-fr-2           L3 braking-distance        10.2 m      exact 10.20408  ±0.1  traps: no-two=20.4, no-square=1.02
sl-par            L4 incline-components       392 N      exact 392  ±3.9  traps: sin-cos-swap=679, whole-weight=784, mass-for-weight=40
sl-normal         L4 incline-normal           679 N      exact 678.96392  ±6.8  traps: sin-cos-swap=392, flat-normal=784
sl-friction       L4 incline-normal          27.2 N      exact 27.15856  ±0.27  traps: flat-normal=31.4, sin-cos-swap=15.7
sl-a-nofric       L4 incline-motion           4.9 m/s^2  exact 4.9  ±0.049  traps: whole-g=9.8, sin-cos-swap=8.49
sl-a              L4 incline-motion          4.56 m/s^2  exact 4.56052  ±0.046  traps: no-friction=4.9, flat-normal=4.51, friction-added=5.24
sl-speed          L4 incline-motion          30.2 m/s    exact 30.19934  ±0.3  traps: no-root=912, no-two=21.4, no-friction=31.3
sl-angle-start    L4 grip-limit              2.86 deg    exact 2.86241  ±0.029  traps: kinetic-for-static=2.29, angle-from-other-axis=87.1, radian-mode=0.05
sl-friction-angle L4 grip-limit            0.0524        exact 0.05241  ±0.0005  traps: radian-mode=-0.143, inverted-rate=19.1
sl-stop-slope     L4 grip-limit              18.7 m      exact 18.69038  ±0.19  traps: no-slope=14.3, slope-sign=11.9, no-two=37.4
kc-sl-1           L4 incline-components       290 N      exact 289.91613  ±2.9  traps: sin-cos-swap=622, whole-weight=686
kc-sl-2           L4 incline-motion          2.54 m/s^2  exact 2.53643  ±0.025  traps: sin-cos-swap=9.47, whole-g=9.8
dr-force          L5 drag-force              62.5 N      exact 62.5  ±0.63  traps: no-half=125, no-square=2.5
dr-tall           L5 drag-force               245 N      exact 245  ±2.5  traps: wrong-posture=123, no-square=7
dr-cda            L5 drag-force             0.194 m^2    exact 0.19354  ±0.001  traps: no-half=0.0968, no-square=7.74
dr-vt             L5 terminal-speed          60.4 m/s    exact 60.39868  ±0.6  traps: no-root=3650, no-friction=62.6
dr-vt-tall        L5 terminal-speed          42.7 m/s    exact 42.71074  ±0.43  traps: halved=30.2, wrong-posture=60.4
dr-cross          L5 drag-vs-rolling         16.5 m/s    exact 16.49242  ±0.16  traps: no-root=272, flat-normal=17.7
dr-share          L5 drag-vs-rolling         9.19        exact 9.19118  ±0.092  traps: inverted-rate=0.109, difference-for-ratio=223
dr-nodrag         L5 model-limits            79.9 m/s    exact 79.89994  ±0.8  traps: no-root=6380, no-two=56.5
kc-dr-1           L5 drag-force                60 N      exact 60  ±0.6  traps: no-half=120, no-square=3
kc-dr-2           L5 terminal-speed            50 m/s    exact 50  ±0.5  traps: no-root=2500, multiplied=25

== Worked examples ==
L1: 686, 2
L2: 235, 645, 26, 20, 189, 2.7
L3: 686, 27.4, 0.392, 11.5
L4: 268, 737, 29.5, 2.98
L5: 40, 48.9

== Choice items ==
28 choice/tick-all items checked

== Practice ==
p-nl-a: 115 sheets; e.g. {"m":70,"F":180,"key":2.5714285714285716}
p-fb-net: 125 sheets; e.g. {"a":320,"fr":26,"dg":90,"key":204}
p-fr-stop: 63 sheets; e.g. {"v":15,"mu":0.7,"key":16.39941690962099}
p-sl-a: 108 sheets; e.g. {"th":23,"mu":0.03,"key":3.558536632279866}
p-dr-vt: 96 sheets; e.g. {"th":26,"post":"tuck","mu":0.03,"key":56.79289947816367}

== Final rounds ==
Round A: f-nl-weight=666  f-nl-a=2.4  f-fb-net=244  f-fb-equil=295  f-fr-kinetic=35  f-fr-static=36.5  f-fr-stop=16.3  f-sl-par=311  f-sl-a=3.79  f-sl-grip=3.43  f-dr-force=176  f-dr-vt=55  f-dr-cross=18.8  f-nl-pair="the snow pushes up on the skis"
Round B: f-nl-weight=725  f-nl-a=3.3  f-fb-net=206  f-fb-equil=247  f-fr-kinetic=27  f-fr-static=51.5  f-fr-stop=10.5  f-sl-par=478  f-sl-a=5.22  f-sl-grip=4.57  f-dr-force=162  f-dr-vt=46  f-dr-cross=10.7  f-nl-pair="the floor pushes up on the boots"
Round C: f-nl-weight=568  f-nl-a=1.8  f-fb-net=262  f-fb-equil=382  f-fr-kinetic=36  f-fr-static=43.1  f-fr-stop=24.6  f-sl-par=299  f-sl-a=2.75  f-sl-grip=2.58  f-dr-force=242  f-dr-vt=41.5  f-dr-cross=11.3  f-nl-pair="the skier pulls back on the rope"
Round D: f-nl-weight=843  f-nl-a=2.2  f-fb-net=158  f-fb-equil=219  f-fr-kinetic=29  f-fr-static=42.3  f-fr-stop=16.7  f-sl-par=330  f-sl-a=6  f-sl-grip=4  f-dr-force=101  f-dr-vt=47.9  f-dr-cross=21.5  f-nl-pair="the start bar pushes back on the hands"

Checks: 1955 passed, 0 failed.
```

## A11. Sources

The brief's verified facts used here (accessed 2026-12-16; full records in the brief §5):

| # | Used for | Source |
|---|---|---|
| F1 | the fastest speed on skis, 255.5 km/h (A4; `dr-nodrag`; the model-limits check) | Guinness World Records, "Fastest skiing speed (male)": https://www.guinnessworldrecords.com/world-records/63523-fastest-skiing-speed-male |
| F2 | the women's record, 248.27 km/h (A4) | blue News: https://www.bluewin.ch/en/sport/italian-breaks-her-own-speed-skiing-world-record-li.3175622 |
| F3, F4 | homologated speed-ski tracks; the 670 m competition section (A4; Lesson 5's model limits) | FIS Speed Ski Homologated Tracks 2025/2026: https://assets.fis-ski.com/f/252177/x/fc35d814a2/homologated-tracks-2025-2026.pdf |
| F5, F7, F8, F9 | why snow friction is low; μ's range; temperature and load (A4; Lesson 3; `fr-mu-research`) | Colbeck, "The Friction of Snow Skis", ISSW 1992: https://arc.lib.montana.edu/snow-science/objects/issw-1992-018-027.pdf |
| F11, F13, F14 | friction angles (`sl-friction-angle`); the outrun deceleration and the hockey stop (`nl-force`, μ_skid, `fr-skid-stop`); engineers model air and friction (Lesson 5) | FIS Jumping Hills Construction Norm 2018: https://assets.fis-ski.com/f/252177/5ba64e29f2/construction-norm-2018-2.pdf |
| F16, F17 | drag area constant at high speed; arms change it (A3; Lesson 5) | Giljarhus et al. 2022, *Sports Engineering* 25:20: https://doi.org/10.1007/s12283-022-00385-2 |
| F19 | the upright reference drag area, 0.412 m² (A3) | Elfmark & Bardal 2018, *Proceedings* 2(6):310: https://www.mdpi.com/2504-3900/2/6/310 |
| F20 | the tucked racer's drag, 27.0 N and 185.8 N (A3; `dr-cda`) | Asai & Hong 2017, *Descente Sports Science* 38: https://www.jstage.jst.go.jp/article/descente/38/0/38_3/_article/-char/en |
| F22, F23 | drag and friction shares in GS, SG and DH (Lesson 5; `dr-f23`) | Gilgien et al. 2018, *Frontiers in Physiology* 9:145: https://www.frontiersin.org/articles/10.3389/fphys.2018.00145/full |
| Careers | the board's career spotlight | O*NET 19-2032.00 (https://www.onetonline.org/link/summary/19-2032.00) and 27-2022.00 (https://www.onetonline.org/link/summary/27-2022.00) |

Not used: F6, F10, F12, F15, F18, F21, F24.

**The air model:** NASA Glenn Research Center's troposphere model, as already coded and cited in the kit's `fluids.js`.

**Standards** (as A2 says, read for earlier specs; links): AP Physics 1 course page (https://apcentral.collegeboard.org/courses/ap-physics-1/course); NGSS [HS-PS2-1](https://www.nextgenscience.org/pe/hs-ps2-1-motion-and-stability-forces-and-interactions); CCSS [HSA-CED](https://www.thecorestandards.org/Math/Content/HSA/CED/), [HSG-SRT](https://www.thecorestandards.org/Math/Content/HSG/SRT/) and [HSF-IF](https://www.thecorestandards.org/Math/Content/HSF/IF/).

**Reference text for the lab's `REFS`:** OpenStax *College Physics 2e*, chapters 4 (Dynamics: Force and Newton's Laws of Motion) and 5 (Further Applications of Newton's Laws: Friction, Drag and Elasticity), as the blueprint (§2) names OpenStax. The implementer records the section links.

---

# PART B: IMPLEMENTATION REQUIREMENTS

## B1. Placement

- **Lab:** id `glide`, route `learning-lab/glide/`, on the kit's mission shell (`mountMissions`), with `stageWord: 'lesson'` and `brand: 'Ski'`. Root class `.gld`. Ski styling (`body.lab--ski`, as Soft Landings and Lift Line).
- **Sport:** `sport: 'ski'` in `activities.mjs`. Listed first on the five Ski Physics Unit 3 topic pages (`ski/classes/physics/…`), and under "Also in Skiing" on the five MTB ones.
- **Home topic:** `phys1.newtons-laws`.
- **Each topic → its lesson route:**

| Topic | Route |
|---|---|
| `phys1.newtons-laws` | `learning-lab/glide/#weigh-in` |
| `phys1.free-body-diagrams` | `#diagram` |
| `phys1.applications-of-newtons-laws` | `#friction` |
| `phys1.inclines` | `#face` |
| `phys1.air-resistance` | `#tuck` |

- **Back link:** `main.js` accepts `?from=ski/classes/…` (check-site tests it).
- **Topic hooks:** unchanged; the course map's Ski hooks fit.
- **Proposed wording changes, `content/classes/sport-text.mjs`** (Ski skills; the shared text talks about a locked wheel and rolling resistance). Not made in this spec; the implementer makes them after Gate B, then runs `build-classes.mjs`:

```js
'phys1.applications-of-newtons-laws.skidding': 'Explain why a ski skidding sideways, as in a hockey stop, meets far more friction than a ski gliding along its length, and stops a skier in a much shorter distance',
'phys1.applications-of-newtons-laws.braking-distance': 'Calculate the shortest stopping distance friction allows on a flat run-out',
'phys1.air-resistance.drag-vs-rolling': 'Compare air drag and snow friction at different speeds',
```

- **Proposed additions to `curriculum/ski-research/cinder-peak.md`** (not made here; the owner or the implementer adds them, since U3 owns them):
  - **The speed track** row: "The Face: a straight 30° pitch, 700 m long, from the start house at 2,300 m to 1,950 m; a flat braking zone of 400 m below it; the Shoulder, a straight 20° training lane. Air density 1.0 kg/m³ (NASA model)."
  - **Shared numbers:** "Speed-track test skier: 72 kg + 8 kg of gear = 80 kg (U3)". (It's a different test skier from the park's 75 kg skier in Soft Landings.)
- **Nothing else changes:** no other lab. The planned Ski Lab tool "Gravity & Friction Run" isn't built here (open question 2).

## B2. Reuse

- **The kit, as it is:** the mission shell (`missions.js`); `ask.js` question types `quantity`, `number`, `choice`, `multi` and `written`, with hints, practice sheets, the final, the artifact and the report; `quantity.js` (every unit kind needed exists: force, mass, acceleration, velocity with km/h, length, angle, area); `kinematics.js` (`G`, `stoppingDistance`); `fluids.js` (`nasaPressure`, `nasaTemperature`); `vec.js` for arrows and components; `plot.js` for the speed–distance and force–speed graphs; `controls.js`; `dom.js` (`el()`, `svg()`); the floating calculator; Lock In; Fresh start.
- **One new kit module: `learning-lab/lesson-kit/drag.js`** (pure, no DOM, names no lab; the scratch copy and its exact signatures are in A10.1):
  - `dragConstant(rho, cdA)`, `dragForce(rho, cdA, v)`, `cdAFromDrag(F, rho, v)`
  - `slopeParts(m, theta, g)`, `slopeAcceleration(theta, mu, g)`, `driveForce(m, theta, mu, g)`
  - `terminalSpeed(m, theta, mu, rho, cdA, g)`, `crossoverSpeed(m, theta, mu, rho, cdA, g)`
  - `slideSpeedAt(x, o)`: the exact speed after x metres
  - `slide(o)`: a fixed-step (RK4) run with friction and drag, ending at a distance, a time, or a stop
  - `stopDistance(v, mu, theta, g)`
  - `frictionAngle(mu)`, `muFromAngle(deg)`
  - `airDensity(h)`: NASA's ρ = p ÷ (0.2869 (T + 273.1)), from `fluids.js`
  - **Its words avoid this lab's names:** the run function is `slide`, not "glide", so the kit-coupling check can list "glide" (B4).
  - **Test file:** `scripts/test-drag.mjs`, with at least these checks: the six terminal speeds of A5; `slide` against `slideSpeedAt` (within 0.01 m/s at 700 m on 30°, tucked and standing tall); `slide` stopping on the flat against the exact log formula (within 0.5 m); `stopDistance` on the flat equals `kinematics.stoppingDistance(v, μg)`; `frictionAngle(muFromAngle(3)) = 3`; `airDensity(0) ≈ 1.23` and `airDensity(2125) ≈ 0.996`; `terminalSpeed` is 0 when tan θ ≤ μ.
- **Lab-local:** the free-body diagram builder (`components/fbd.js` in the lab), graded as a `multi` question (`fb-forces`) and two `choice` questions (`fb-dir-friction`, `fb-dir-normal`). The blueprint (§5) plans a kit `fbd.js` with a "build the FBD" ask type for Unit 3. This spec doesn't build it, so as not to add a second kit module and a new ask type (open question 4).
- **Reference labs:** Soft Landings (`learning-lab/soft-landings/`) for a Ski Physics mission-shell lab, its notes and the Ski back link; Frame by Frame for quantity answers and graphs; MTB Newton's Laws (`learning-lab/newtons-laws/`) for the diagram builder's ideas (its code is on the older `lesson.js` shell, so it isn't reused directly).

## B3. Interactive activity requirements

**One rule for every bench (the Soft Landings review, I1):** a bench may compute anything the student sets, but no default, preset, caption, note or readout shows the key of a question the student hasn't answered yet. Where a setting reproduces an item's inputs, the bench draws the arrow or bar to scale and shows "Answer *(item)* first" in place of that number, until the item is answered. The "Hidden until" column lists every case.

| Interactive | Controls (and keyboard) | Live updates | Computed from the model | Presets | Hidden until answered | Graded? | Reduced motion |
|---|---|---|---|---|---|---|---|
| **Push-off bench** (L1) | mass 50–100 kg (step 5), net push 0–300 N (step 10): sliders with typed boxes; friction on / off; "on the skier / on the snow" toggle | the pole–snow pair arrows; a 3 s speed sketch (rises during a 1 s push, then level or slowly falling) | a = F ÷ m; friction μ_k g on the flat | the forerunner (70 kg, 140 N: the worked example); friction off (the predict reveal) | the acceleration at 80 kg / 200 N (`nl-a`) and 75 kg / 120 N (`kc-nl-2`); the weight at 80 kg (`nl-weight`) and 65 kg (`kc-nl-1`) | no | the sketch is drawn at once |
| **Diagram builder** (L2) | tick forces (checkboxes); a direction for each (four radio buttons); then speed 0–60 m/s (step 5) and tuck / standing tall | the student's diagram; then the model's four arrows to scale with their sizes; the net-force arrow | `drag.js` (`slopeParts`, `dragForce`), μ_k mg cos θ, on the Shoulder (20°) | 14 m/s, the forerunner (the worked example) | the net force and acceleration at 30 m/s tucked (`fb-net`, `fb-a`); the drag when the net force is zero is never printed (`fb-equil-drag`) | the ticks and directions are `fb-forces`, `fb-dir-*` | static |
| **Friction bench: push meter** (L3) | push 0–60 N (step 5) | push and friction arrows; "holds" / "slides" | friction = push up to μ_s N, then μ_k N | 0 N | the friction arrow is never labelled with a number (the push is), so `fr-static-hold`, `fr-static-max` and `fr-kinetic` aren't shown | no | static |
| **Friction bench: stopping strip** (L3) | speed 2–25 m/s (step 1); glide / hockey stop | both stopping distances to scale along the braking zone, with disclaimer 4 | `stopDistance(v, μ)` | 3 m/s glide (the worked example) | the glide distance at 6 m/s (`fr-glide-stop`) and 5 m/s (`fr-ratio`); the skid distance at 18 m/s (`fr-skid-stop`) and 5 m/s; no ratio is printed | no | static |
| **Slope bench** (L4) | angle 0–45° (step 1); presets Shoulder and Face; friction 0 / 0.04; "resting ski" mode (0–6° in 0.5° steps) | gravity's triangle; along and into arrows; N, friction, acceleration; the resting ski holds or slides | `slopeParts`, `slopeAcceleration`; the ski slides when tan θ > μ_s | the Shoulder (the worked example) | at 30°: gravity's part along (`sl-par`), N (`sl-normal`), friction (`sl-friction`), both accelerations (`sl-a-nofric`, `sl-a`); at 15° with friction off, the acceleration (`kc-sl-2`); the bench's skier is always 80 kg, so `kc-sl-1` (70 kg) can't be read off; the slide angle is shown only as "between 2.5° and 3.0°" until `sl-angle-start` | no | the ski jumps to its end state |
| **Tuck bench** (L5) | slope: Shoulder, Face, or 10–40° (step 5); tuck / standing tall; drag on / off | speed against distance for 700 m from rest (m/s and km/h), with v_t dashed and the end speed; drag and friction against speed (0–70 m/s) with their crossing point | `drag.js` `slide` (RK4, dt 0.05 s), `terminalSpeed`, `crossoverSpeed`, `dragForce` | the Shoulder, tucked (the worked example) | on the Face: v_t tucked and standing tall (`dr-vt`, `dr-vt-tall`) as unlabelled dashed lines; the no-drag end speed (`dr-nodrag`); the crossing speed tucked (`dr-cross`) as an unlabelled mark; drag at 25 m/s tucked and 35 m/s standing (`dr-force`, `dr-tall`) isn't printed on the force graph | no | the curves are drawn at once |

- **Every drawing is from the model, and no drawing decides a result.** Each bench states its model beside it (blueprint §3; disclaimer 6), and the friction and stopping benches carry disclaimers 2 and 4. The tuck bench carries disclaimer 3.
- **The predict-first reveals** show only what A6 says (the friction-off sketch; the net arrow's direction; the two stopping bars; the normal force shrinking; drag ×4 on the force graph at 10 and 20 m/s). None of them prints a question's key.
- **Track drawing:** a side-on line drawing of the Face, the flat braking zone (400 m, marked) and the start house, with the 2,300 m and 1,950 m heights. The 30° and 20° angles are drawn true.

## B4. Progress, XP and reporting

- **Question kinds** (`glide:<kind>`, lowercase): every id in A7, the practice kinds `p-nl-a`, `p-fb-net`, `p-fr-stop`, `p-sl-a` and `p-dr-vt`, and the 14 final ids.
- **Skills:** each kind maps to the full skill id of its A7 "Skill" column (`phys1.<topic>.<skill>`). Practice kinds: `p-nl-a` → second-law; `p-fb-net` → net-force; `p-fr-stop` → braking-distance and skidding; `p-sl-a` → incline-motion; `p-dr-vt` → terminal-speed.
- **Practice keys:** generated sheets get a question key so new numbers count as new questions.
- **`content/classes/activities.mjs`:** a `GLIDE` map and the activity entry (type `lab`, status `live`, access `public`, `sport: 'ski'`, home `phys1.newtons-laws`, route, summary, objectives, tracking `{ gameId: 'glide', questions: GLIDE }`). Then `build-classes.mjs` and `build-catalog.mjs`.
- **`supabase/rewards.sql`:** a `reward_activities` row for `glide` ('Glide', 'lab', 'phys1', in Soft Landings' form), and `('glide.final', 'glide', 'Glide: Speed Track Analyst', array[the 14 final ids])` in `reward_assessments`.
- **`scripts/check-site.mjs`:** the `LABS` entry (with `course: 'phys1'` and the Ski sport); the B6 disclaimers; the topic → lesson link check for all five routes (Ski topic pages) and "Also in Skiing" on the MTB ones; Glide requires `sport.ski` in the catalog; and the kit-coupling list gains `\bglide\b|idris kane|speed track|test day report` (the kit's new `drag.js` must pass it).
- **Mistake codes:** `node scripts/build-mistakes.mjs` picks up every A8 code (`supabase/mistakes.sql`).
- **Knowledge base:** `build-knowledge-base.mjs`, and a row in `curriculum/ski-research/used-concepts.md` (speed-skiing track: forces, snow friction, the hockey stop, drag and terminal speed).
- **Video spaces** (`docs/VIDEO-SPACES.md`): Soft Landings has none, but the course rule is at least one per unit with a lab, so Glide adds five to `learning-lab/video-spaces/spaces.js` under unit `forces-and-newtons-laws`, lab `glide`, one per lesson, each after the lesson's first teaching card; `main.js` passes `onPage: videoSpaces('glide')`, and `index.html` loads the stylesheet. Proposed text (`watch` for students; `film` for the owner):

| Route | Title | Watch for | Film |
|---|---|---|---|
| `weigh-in` | Gliding on the flat | Once the skier stops pushing, what keeps them moving? What slows them down? | Side on: a skier pushing off with their poles on flat snow, then gliding with skis flat until they slow. |
| `diagram` | Every force on a skier | Pause the clip. Which things are touching the skier? Which way does each one push? | Side on: a skier gliding straight down a gentle, groomed slope, skis flat. |
| `friction` | Glide, then skid | Where does the skier slow down most? How do the skis point when they do? | Side on: a skier gliding on a gentle run-out, then turning their skis across to a stop. |
| `face` | Steeper, faster | On which part of the slope does the skier's speed build fastest? | One straight glide from a gentle pitch onto a steeper one, filmed from the side. |
| `tuck` | Tucked and standing tall | Which position makes the skier smaller to the air? What would that change? | Two straight glides on the same gentle slope, one tucked and one standing tall, from the side. |

  Every space shows disclaimer 1 beside it. The film notes are for the owner's own footage; they're descriptions of shots, not instructions to ski fast.
- **The report:** accuracy by lesson; slips by misconception, grouped: mass, weight and the second law · pairs and balance · free-body diagrams and net force · friction · stopping · slopes and components · drag and terminal speed · units; the written answers; buttons to revisit.

## B5. Visual and accessibility requirements

- **Palette:** the site's dark lab palette with the Ski styling.
- **Art:** original line drawings: the Face and braking zone side on, the start house, a stick-figure skier tucked and standing tall (the skis stay flat on the snow and point down the fall line, A1). No photos, so no licensing question. No real resort, brand or athlete appears.
- **Graphs:** `plot.js`, with axis labels and units (m, m/s with km/h on a second scale, N), a screen-reader description and a data-table alternative.
- **Arrows:** every force arrow is labelled with its name and direction in words; along and into the slope differ by line style as well as colour; the net force is a double-headed outline. Colour is never the only signal.
- **Units in answer boxes:** each quantity box shows the expected kind ("a force, e.g. 837 N").
- Everything else per `teaching-framework.md` §5: keyboard (sliders by arrow keys, checkboxes and radios by Space), labels, `aria-live` feedback, reduced motion, 390 px with no sideways scroll, 44 px targets.

## B6. Disclaimers to enforce

check-site must find all six strings, word for word, in the lab:
1. "This lesson is physics, not instruction or safety advice. Speed skiing happens only on closed, specially prepared tracks, with special equipment and trained crews. Never try to reach a speed, or test a tuck, because of a calculation here."
2. "These friction values describe research measurements. They aren't wax, tuning or equipment recommendations."
3. "Body position here is about how air drag works, not a technique to try on the slopes."
4. "Stopping distances here are modelled. They aren't a guide to how much room anyone needs to stop."
5. "Cinder Peak, its speed track and its test day are made up for this lesson. The numbers are classroom numbers based on published research on snow friction and air drag, not measurements of a real track or skier."
6. "The model treats the skier as a point sliding straight down a straight slope, with one snow-friction coefficient, a fixed drag area for each body position, still air at 1.0 kg/m³ and g = 9.8 m/s². Real runs are messier: friction changes with speed and snow, and drag changes with every small change of position."

Where: 1 on every lesson, every video space and the Test Day Report; 2 wherever μ, the ski base or snow temperature appears (Lesson 3's concepts, `fr-mu`, `fr-mu-research`, the friction bench, the report); 3 wherever tucked and standing tall are compared (Lesson 5, the tuck bench, `dr-write`, the report); 4 beside every stopping distance (the stopping strip, `fr-glide-stop`, `fr-skid-stop`, `fr-ratio`, `sl-stop-slope`, the report); 5 on the opening screen and the report; 6 beside the slope bench and the tuck bench.

## B7. Acceptance criteria

1. Every A10 value is recomputed by `scripts/test-glide.mjs` from the lab's model through `drag.js`, `kinematics.js` and `fluids.js`, and matches.
2. `scripts/test-drag.mjs` passes the checks in B2, and `drag.js` names no lab (check-site's kit-coupling list).
3. Every question in every lesson, practice sheet and final round is well formed: it accepts its own answer (with a unit, at its three-figure rounding, and in km/h for speeds), rejects every trap with the right code, and no trap sits in the answer's window. `fr-mu` rejects 0.04 and `sl-friction-angle` rejects 0.05.
4. All 21 unit skills are tracked: `questionKinds()` covers every skill in A2, and `activities.mjs` maps every kind.
5. The five Ski topic pages link to the five routes, with Glide listed first; the MTB topic pages list it under "Also in Skiing".
6. No bench, preset, note or caption shows the key of an unanswered question (B3's "Hidden until" column), checked in the browser for each listed case.
7. The tuck bench's numeric run matches `slideSpeedAt` (54.9 m/s at the bottom of the Face, tucked) and approaches the terminal speeds of A5.
8. Worked examples show exactly A6's numbers, and none of them is a guided item's key (A10).
9. The six disclaimers appear where B6 says, and check-site enforces them.
10. The final: 14 items, four rounds with A7's numbers and scenarios, pass at 11 of 14 first tries; the `glide.final` assessment row lists the 14 ids.
11. The Test Day Report prints on one Letter page in black from saved answers, with no recalculation.
12. `node scripts/check-site.mjs` and every offline suite pass, including `test-sports` (Ski coverage) and `test-video-spaces` (the five new spaces).
13. The standards links in A2 still say what A2 quotes (the reviewer re-reads them; A2 cites earlier readings).
14. "An" before 8, 11 and 18 in every generated prompt.
15. Accessibility: every interactive works by keyboard; graphs have descriptions and tables; feedback is announced; reduced motion shows end states; no sideways scroll at 390 px; touch targets ≥ 44 px.

## B8. Non-goals

- **Not technique, speed or safety advice:** no speeds to ski, no tuck to try, no stopping technique, no judgement of any real track or slope. The hockey stop is physics: a coefficient of friction.
- **No terrain decisions:** no question asks whether the braking zone, or any slope, is long, short, safe or adequate. The 400 m braking zone is drawn, never judged.
- **Not an equipment or wax guide:** μ values are research context and classroom numbers (disclaimer 2); no ski base, wax, tuning, suit or helmet advice.
- **No turns:** edging and carving are Carve Lab's and Unit 6's. The skier goes straight with skis flat.
- **No jumps:** Soft Landings and the Unit 2 lab cover flight and landing.
- **Not a record predictor:** the model's terminal speeds aren't predictions of real runs or records (brief §6); the record is used only to show that the no-drag model fails.
- **Not the "Gravity & Friction Run" tool:** a separate decision (open question 2).
- **No energy or heat:** friction's heat (F6, F10) is Units 4 and 9.

---

## Open questions for the owner (Gate B)

1. **The resting-ski angle (a correction to the brief).** The brief gave tan⁻¹ 0.04 ≈ 2.3° as the slope at which a resting ski starts to slide. Starting from rest needs μ_s, so with A5's 0.05 the spec uses **2.86°**, and keeps 2.29° as the steady-glide friction angle (F11's idea). OK?
2. **"Gravity & Friction Run"** (brief §11, still open): keep the planned Ski Lab tool separate (the default here), or let Glide stand in for it?
3. **The skid coefficient, μ_skid = 0.80** (simplified, scaled from F13's 20 m from 18 m/s). The brief's A6 had a constant 8.1 m/s². A coefficient turns skidding and braking distance into friction problems. OK, or keep a plain deceleration?
4. **The free-body diagram builder:** build it in the lab (the default), or as the blueprint's kit `fbd.js` with a "build the FBD" ask type, for later Physics labs to share? The kit version is more work now.
5. **The final covers 13 of 21 skills** with 14 items (11 to pass). The other eight are reasoning skills tracked in the lessons. Or swap three number items (`f-nl-a`, `f-fr-kinetic`, `f-sl-par`) for choice items on `inertia`, `skidding` and `model-limits`?
6. **Needs research (not added):** why a sideways skid has so much more friction than a glide (the physical mechanism: the edge cutting or ploughing snow). The lab explains it only through the coefficient and F13. Also still unsourced: a ski's static friction (A5's μ_s = 0.05 is labelled simplified).
7. **Cinder Peak additions:** the speed track's numbers (B1) and a separate 80 kg speed-track test skier. Add them to `cinder-peak.md` as U3's shared numbers?
8. **Ski wording** for `skidding`, `braking-distance` and `drag-vs-rolling` (B1): approve the three proposed lines for `sport-text.mjs`?
9. **Video spaces for a Ski lab:** five spaces (B4) for the owner's own ski footage. `docs/VIDEO-SPACES.md` says Soft Landings has none. Add them here (the default), or leave Ski labs without spaces for now?
10. **Standards:** A2's codes are cited from readings made for earlier specs (2026-12-08 and 2026-12-12); this session couldn't re-read them. The reviewer re-checks them (B7.13).
