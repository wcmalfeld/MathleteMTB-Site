---
stage: course-blueprint
status: approved
approved_by: owner
approved_on: 2026-12-08
approval_note: "approve the physics blueprint"
previous: product-specs/PhysicsCourse.md
written_on: 2026-12-08
---

# Physics course blueprint: the Physics of Mountain Biking

**This is the Phase 1 deliverable of `PhysicsCourse.md` (the PRD).** It is the full-year course map: units, topics (one lesson each), outcomes, standards, the signature lab for every unit, and where each idea is grounded. Nothing in the site changes until the owner approves it, because topic and skill ids become permanent the moment they're published (student progress is stored against them).

**After approval,** each unit goes through the same four gates as every other Mathlete unit (`curriculum/workflow.md`): research brief → spec → build → review. This blueprint is the map those briefs start from; it doesn't replace them. The facts listed here are leads for the unit's brief, which has to source every number again before anything is taught.

---

## 1. Decisions this blueprint proposes

| # | Decision | Why |
|---|---|---|
| D1 | **One full-year course, "Physics"**, laid out like Algebra 1 and Geometry: Course → 12 Units → Topics (one lesson each) → Skills. One signature lab per unit on the mission shell, one lesson per topic, a unit final, and an artifact. | The owner asked for the same structure as the other courses. One course is also how high schools offer physics. |
| D2 | **Keep the course id `phys1` and every existing `phys1` topic id** that still fits (17 of them, marked ♻ below). The course is renamed "Physics" and moves to `/classes/physics/`. | Progress already stored against those skills (Intro to Physics, Newton's Laws, Jump Lab, Berm Lab, Gear Ratio Lab) carries over. |
| D3 | **Retire Trail Technology (`phys2`) and the separate "Physics pathway" page.** Its electricity, magnetism and light modules become Unit 11. Old URLs (`/classes/trail-physics/…`, `/classes/trail-technology/…`) redirect. | No activity or progress uses a `phys2` id (checked: nothing in `activities.mjs` maps to one). One course, one page. |
| D4 | **Light is folded into Unit 11** as "Electromagnetic Waves and Light". | NGSS HS-PS4-3/4/5 expect it. The PRD's list had dropped it, and the old Trail Technology had a whole unit on it. One topic keeps the course complete without padding it. |
| D5 | **Braking moves to Unit 3** (forces and friction) and **cornering to Unit 6** (circular motion). | The PRD put a "Cornering Lab" in Unit 3 and a "Berm Lab" in Unit 6, which is one lab twice. Its signature "Braking Lab" had no unit. Braking is the best force-and-friction problem in the sport, and turning needs centripetal ideas first. |
| D6 | **Suspension is the signature of Unit 10** ("Oscillations, Waves and Sound"), not a waves add-on. | AP Physics 1 gives oscillations its own unit. A suspension fork is the cleanest real spring-mass-damper a student owns. |
| D7 | **The existing tools are reused, not rebuilt from nothing.** Jump Lab, Berm Lab and Gear Ratio Lab become tools inside the Unit 2, 6 and 7 labs. The Intro to Physics and Newton's Laws lessons stay linked until Units 1 and 3 ship, then are hidden (`listed: false`, as Jump Trajectory Lab was). | It's the PRD's "don't rebuild existing infrastructure". It also means nothing goes dark in between. |
| D8 | **Build order follows the PRD's lab priority:** Unit 2 (Jump) first, then 6 (Berm), 10 (Suspension), 4 (Pump track), 3 (Braking), then 5, 7 and 1 to finish mechanics, then 8, 9, 11 and 12. | The PRD asks for Jump, Cornering, Suspension, Pump Track and Braking first, and a polished mechanics sequence (Units 1–7) for the first release. The Unit 2 pilot also builds the physics kit engines every later lab needs (§5). |

---

## 2. Standards and depth

**Depth benchmark: AP Physics 1: Algebra-Based.** It is used as a benchmark, not reproduced. College Board's current course has eight units ([AP Central](https://apcentral.collegeboard.org/courses/ap-physics-1/course)), with these weights in the multiple-choice section:

| Unit | Weight |
|---|---|
| 1 Kinematics | 10–15% |
| 2 Force and Translational Dynamics | 18–23% |
| 3 Work, Energy, and Power | 18–23% |
| 4 Linear Momentum | 10–15% |
| 5 Torque and Rotational Dynamics | 10–15% |
| 6 Energy and Momentum of Rotating Systems | 5–8% |
| 7 Oscillations | 5–8% |
| 8 Fluids | 10–15% |

Its unit list has no circuits, waves or sound. Those come from NGSS, below, which is why this course is broader than AP Physics 1.

**Coverage: NGSS high-school physical science.** Every one of these performance expectations is placed in a unit. They were confirmed on the official topic pages, for [forces](https://www.nextgenscience.org/topic-arrangement/hsforces-and-interactions), [energy](https://www.nextgenscience.org/topic-arrangement/hsenergy), [waves](https://www.nextgenscience.org/topic-arrangement/hswaves-and-electromagnetic-radiation) and [engineering design](https://www.nextgenscience.org/topic-arrangement/hsengineering-design):

| PE | In short | Unit |
|---|---|---|
| HS-PS2-1 | Newton's second law from data | 3 |
| HS-PS2-2 | Momentum conservation | 5 |
| HS-PS2-3 | Design a device that lowers the force in a collision | 5 (helmet and landing challenge) |
| HS-PS2-4 | Gravitation and Coulomb's law | 6, 11 |
| HS-PS2-5 | A current makes a magnetic field, and a changing field makes a current | 11 |
| HS-PS3-1 | Computational model of energy change | 4, 9 |
| HS-PS3-2 | Energy as motion and position | 4 |
| HS-PS3-3 | Design a device that converts energy | 11, 12 |
| HS-PS3-4 | Thermal energy spreads out (second law) | 9 |
| HS-PS3-5 | Forces and energy in fields | 11 |
| HS-PS4-1 | Frequency, wavelength and speed | 10 |
| HS-PS4-2 | Digital information | 11 (extension) |
| HS-PS4-3 | Wave and particle models of EM radiation | 11 |
| HS-PS4-4 | EM radiation absorbed by matter | 11 |
| HS-PS4-5 | Devices that use waves | 10, 11 |
| HS-ETS1-1 to 4 | Engineering design, including computer simulation | 12 (with challenges in every unit) |

**Free reference text:** OpenStax *College Physics 2e* (algebra-based). It plays the same role OpenStax plays for the math courses. Its section links are recorded per lab in `REFS`.

**Math the course assumes:** Algebra 1 and right-triangle trigonometry. Unit 1 reteaches the tools (rearranging, ratios, scientific notation, sine, cosine and tangent). No calculus, as the PRD requires.

---

## 3. How every lesson and unit is shaped

The PRD's §4 lesson architecture maps onto the mission shell that every Mathlete lab already uses (`curriculum/teaching-framework.md` §3), so physics needs no new lesson format:

| PRD §4 | Mission shell |
|---|---|
| A Hook | Hook and the riding question |
| B Objectives (2–4) | Objectives, in plain words |
| C Core physics instruction | **Physics Workbench** cards: a simple view and an advanced view, each with terms, the equation, units and a diagram |
| (predict) | Predict first: commit before the reveal |
| D Worked example | The worked example: given, asked, principle, equation, substitution with units, steps, answer, what it means |
| E Interactive practice | The lab tool, then guided questions rising Foundation → Application → Challenge, with three hints, a solution and named traps |
| F Real-world MTB application | The mission's real-world panel (sourced; numbers labelled fictional or simplified) |
| G Knowledge check | Knowledge check, 3–5 questions |
| H Reflection | Written answer: "Where have you felt this on a ride?", saved for the tutor and printed on the artifact |

**Per unit:**
- **Missions:** one per topic.
- **Unit Challenge:** a harder multi-concept problem. It is the last mission's capstone question set, which the PRD calls the "unit challenge".
- **Unit Assessment:** the unit final, 12–15 new items across every topic, in four rounds of fresh numbers. The pass mark is about 80% right on the first try.
- **Artifact:** a printable engineering sheet built from the student's own saved answers.
- **Report:** accuracy by topic and slips by misconception.

**Difficulty:** Foundation, Application and Challenge map onto the existing question levels (beginner, intermediate, advanced). Every unit has all three.

**Physics-specific rules:** these go into the specs and the kit, and need owner sign-off as part of this blueprint.
- **Units are part of the answer.** A typed answer may carry a unit (`12 m/s`, `12 m s^-1`). A wrong or missing unit gets its own feedback and is never silently accepted.
- **g = 9.8 m/s²** everywhere unless a lesson says otherwise. Answers are checked to a stated tolerance (normally ±1% or the stated significant figures), never by exact string.
- **Every simulation states its model:** no air resistance, point mass, ideal spring, constant μ, and so on, on screen beside the tool. Every drawing comes from the model, and the drawing never decides a result.
- **Numbers are labelled.** Real numbers are sourced, and classroom numbers are labelled fictional or simplified (the CLAUDE.md rule).
- **No dangerous experiments.** Students never test anything by riding. Measuring activities use a parked bike, a ruler, a scale, a phone or provided data.
- **Not advice.** Labs are physics, not setup, maintenance or safety advice: no suspension setup, brake bleeding, protective-gear ratings or riding technique instruction. Each lab carries that disclaimer where students see it.

---

## 4. The course map

♻ marks a topic id kept from Trail Physics (progress carries). Everything else is new. The topic count per unit is set by the material, not by a quota. The ~55 lessons fit a 36-week year at about 1½ lessons a week, plus labs, challenges and the capstone.

### Unit 1: Measuring the Mountain
**Central question:** how can we measure a ride well enough to reason about it?

| Topic (lesson) | Id | Outcomes (become skills) |
|---|---|---|
| What Physics Is | ♻ `introduction-to-physics` | observation vs explanation vs prediction; models, laws and theories; the bike and rider as a system |
| Measurement and Uncertainty | ♻ `scientific-measurement` | SI units; conversions (m/s ↔ km/h ↔ mph); scientific notation; significant figures; accuracy vs precision; absolute and percent uncertainty |
| The Physicist's Toolkit | ♻ `mathematics-review` | rearranging equations; dimensional analysis; ratios and proportional reasoning; right triangles, sin, cos and tan; grade ↔ angle |
| Investigations and Data | `investigations-and-data` | independent, dependent and controlled variables; repeated trials and the mean; graphing data; best-fit line, and the meaning of its slope |

- **Signature lab: Trail Science: Survey Day.** A fictional bike-park crew measures one line before a race.
  - **Measurements:** the bike's mass on a hanging scale; a timing-gate run against a phone-GPS run; a jump's height and gap with a tape and inclinometer; sag with an O-ring.
  - **Student's work:** choose the instrument, report the value with uncertainty, and say which measurement to trust.
  - **Artifact:** the Survey Sheet.
- **Grounding:** [GPS.gov](https://www.gps.gov/systems/gps/performance/accuracy/) states that GPS-enabled smartphones are typically accurate to within 4.9 m under open sky, worse near trees. A great "why does Strava disagree with the timing gate?" hook.
- **Other ideas considered:** a downhill race's elevation profile, already used (Map the Line); a bike-fit measurement session.

### Unit 2: Kinematics: The Science of Motion ★ pilot
**Central question:** what exactly happens to a rider's position and speed, on the ground and in the air?

| Topic | Id | Outcomes |
|---|---|---|
| Motion in One Dimension | ♻ `kinematics` | position, distance and displacement; speed vs velocity; average and instantaneous velocity |
| Motion Graphs | `motion-graphs` | read and sketch x–t, v–t and a–t graphs; slope = velocity or acceleration; area under v–t = displacement |
| Constant Acceleration and Free Fall | `accelerated-motion` | the four kinematic equations; braking distance d = v²/2a; free fall; choosing the equation from knowns and unknowns |
| Vectors | ♻ `vectors` | scalars vs vectors; components; adding vectors; resultant magnitude and direction |
| Projectile Motion | ♻ `projectile-motion` | independence of x and y; horizontal launch (a drop); angled launch; airtime, peak and range; landing on a downslope; why the takeoff angle and the landing slope matter |

- **Signature lab: Send It: The Airtime Lab.** The PRD's flagship. A fictional slopestyle course's drop, step-down and gap.
  - **Students set** the takeoff speed and angle, predict the landing, then watch the trajectory drawn with its velocity vectors and its x–t and y–t graphs.
  - **Ground half:** the roll-in, a timing gate and a braking zone, giving motion graphs from a real-looking run.
  - **Challenge:** match a takeoff speed to a landing ramp so the rider lands on the downslope, not on the knuckle or the flat.
  - **Artifact:** a Jump Card.
- **Builds on** the existing Jump Lab (`learning-lab/jump-lab/`) and the PRD's Jump Lab brief.
- **Why jumps again:** jumps are "heavily used" in the math labs, but there they were parabola-shape problems. Here, independence of motion is the physics itself, and the PRD names it as the flagship. The research brief must say so (`used-concepts.md`).
- **Leads to source:** Hubbard and McNeil's "equivalent fall height" work on jump landings (published for terrain-park jumps); jump-line design dimensions from a bike-park trail standard.

### Unit 3: Forces and Newton's Laws
**Central question:** why does a rider speed up, slow down, slide, or stay in control?

| Topic | Id | Outcomes |
|---|---|---|
| Forces and Newton's Laws | ♻ `newtons-laws` | force and the newton; mass vs weight (W = mg); the first, second and third laws; F_net = ma |
| Free-Body Diagrams and Equilibrium | `free-body-diagrams` | draw and read FBDs; net force from components; balanced forces and constant velocity; third-law pairs vs balanced pairs |
| Friction and Traction | ♻ `applications-of-newtons-laws` | normal force; static vs kinetic friction; μ; why a locked, skidding wheel stops worse and steers not at all |
| Slopes and Inclines | `inclines` | gravity's components on a slope; climbing and descending; the steepest slope a tire can hold; grade → angle |
| Air Resistance and Drag | `air-resistance` | F_d = ½ρC_dAv²; terminal speed; why the tuck works; drag vs rolling resistance at trail speeds |

- **Signature lab: Stopping Distance: The Braking and Traction Lab.** A fictional bike park's steep braking zone into a corner.
  - **Students set** speed, slope and surface (μ), then compare a threshold stop with a skid.
  - **Model:** d = v²/(2μg) on the flat, and v²/(2g(μ cos θ − sin θ)) on a downslope.
  - **Tool:** a live FBD.
  - **Challenge:** where must braking start on a wet descent?
  - **Artifact:** a Braking-Zone Card.
- **Grounding lead:** a peer-reviewed field study of aerodynamic and rolling resistance in mountain biking ([PubMed 23713547](https://pubmed.ncbi.nlm.nih.gov/23713547/)); tire-surface μ ranges must be sourced in the brief.
- **Limit:** not braking technique instruction.

### Unit 4: Work, Energy, and Power
**Central question:** where does a rider's energy come from, and where does it go?

| Topic | Id | Outcomes |
|---|---|---|
| Work and the Work–Energy Theorem | `work-energy-theorem` | W = Fd cos θ; positive, negative and zero work; W_net = ΔKE |
| Forms of Energy | ♻ `energy-and-gravitation` | KE = ½mv²; GPE = mgh; elastic PE = ½kx²; choosing the zero level |
| Conservation of Energy | `conservation-of-energy` | energy bar charts; closed vs open systems; mechanical energy with and without losses; speed at the bottom of a drop-in |
| Power and Efficiency | ♻ `work-and-power` | P = W/t = Fv; watts and watts per kilogram; efficiency; the power to climb (mg·v_vertical, plus losses) |

- **Signature lab: Pump Track Physics: Speed Without Pedals.** Energy bar charts follow a rider along a roller line.
  - **Students toggle** "pump" and see the rider's legs doing positive work: pushing down into the backside of each roller, where the normal force is largest, and unweighting over the crests.
  - **Losses:** rolling resistance and drag come out as heat.
  - **Second tool:** "The Climb", turning watts and mass into climbing speed.
  - **Artifact:** an Energy Ledger.
- **Grounding:**
  - Golembiewski et al., *The Dynamics of a Bicycle on a Pump Track* ([arXiv 2311.07251](https://arxiv.org/pdf/2311.07251)): a two-mass Lagrangian model, validated on a real pump track.
  - Energy pumping in roller sports, *Sports* 2023 ([PMC9964864](https://pmc.ncbi.nlm.nih.gov/articles/PMC9964864)).
  - Both are research models. The lab simplifies them transparently.
- **Why pump tracks again:** the math labs used the profile's shape (quadratics and polynomials). Energy is the reason pump tracks work at all.

### Unit 5: Momentum, Impulse, and Collisions
**Central question:** why are some impacts so much harder than others, and how does safety engineering soften them?

| Topic | Id | Outcomes |
|---|---|---|
| Momentum and Impulse | ♻ `momentum-and-collisions` | p = mv; impulse J = FΔt = Δp; momentum vs kinetic energy |
| Impact Time and Force | `impulse-and-force` | F_avg = Δp/Δt; force–time graphs (area = impulse); stopping distance vs stopping time; why bending your knees and using suspension stroke helps |
| Conservation of Momentum | `conservation-of-momentum` | isolated systems; elastic and inelastic collisions in 1-D; kinetic energy lost; a 2-D glancing collision |
| Center of Mass | `center-of-mass` | the CoM of a rider plus bike; the system's CoM follows a parabola in the air even as the rider moves |

- **Signature lab: Impact Lab: The Science of Landing.**
  - **Part 1:** a rider lands on a downslope vs to flat. The velocity is split normal and parallel to the landing, and the normal part is what has to be absorbed.
  - **Part 2:** the helmet bench. In a simplified constant-deceleration model, how much foam crush distance keeps the peak below the standard's limit? This is HS-PS2-3's "design a device that minimizes force".
  - **Artifact:** a Landing and Protection Report.
- **Grounding:** the CPSC bicycle helmet standard, 16 CFR 1203 ([CPSC](https://www.cpsc.gov/FAQ/Bicycle-Helmets), [eCFR text](https://www.law.cornell.edu/cfr/text/16/part-1203)): an impact of about 4.8 m/s, and a peak acceleration that must not exceed 300 g.
- **Limit (in every view):** simplified physics, not a rating of real gear or a prediction of injury. No experiments with people.

### Unit 6: Circular Motion and Gravitation
**Central question:** what keeps a rider on the line through a berm, and why do you get light over a crest?

| Topic | Id | Outcomes |
|---|---|---|
| Uniform Circular Motion | ♻ `uniform-circular-motion` | period, frequency, angular speed; v = ωr; a_c = v²/r, pointing to the center |
| Flat Turns and Friction | `flat-turns` | the inward force must come from somewhere; v_max = √(μgr); lean angle tan θ = v²/(rg) |
| Banked Turns and Berms | `banked-turns` | the normal force's inward component; the design speed of a berm; faster and slower than the design speed |
| Crests and Compressions | `vertical-circles` | N = mg ∓ mv²/r; feeling light over a roller and heavy in a compression; leaving the ground over a crest when v² > gr |
| Universal Gravitation | `gravitation` | F = Gm₁m₂/r²; where g comes from; g on the Moon and Mars, and what a jump would look like there |

- **Signature lab: Berm Lab: How Fast Can You Corner?** A rebuild of the existing Berm Lab on the mission shell.
  - **Students set** line radius, speed, bank angle and surface, and see a live FBD with the friction needed vs available.
  - **Second tool:** a crest-and-compression profile showing the normal force.
  - **Challenge:** design a berm for a beginner line's design speed.
  - **Artifact:** a Berm Spec.
- **Grounding lead:** NASA's planetary fact sheets for g on the Moon and Mars (to source); Berm Lab's existing references.

### Unit 7: Rotation, Torque, and Mechanical Advantage
**Central question:** how do the bike's spinning parts turn a pedal stroke into speed, and why do you go over the bars?

| Topic | Id | Outcomes |
|---|---|---|
| Rotational Motion | `rotational-kinematics` | θ, ω and α; rpm and cadence; v = ωr; wheel rpm at trail speed |
| Torque and Levers | `torque-and-levers` | τ = rF sin θ; crank torque through the stroke; lever ratio and mechanical advantage (brake lever, crank) |
| Gears and Drivetrains | ♻ `rotational-dynamics` | gear ratio; torque at the wheel vs at the cranks; cadence → speed; the power stays the same while torque and speed trade |
| Static Equilibrium | `static-equilibrium` | Στ = 0 and ΣF = 0; weight distribution on the wheels; the over-the-bars braking limit a_max ≈ g·(b/h); why it changes on a steep descent |
| Rotational Inertia and Angular Momentum | `rotational-inertia` | I depends on where the mass sits; wheel KE; rolling; L = Iω is conserved in the air, so tucking spins a 360 faster; why bikes stay up isn't mainly gyroscopic |

- **Signature lab: Drivetrain Engineering: Gears, Torque and Speed.** It builds on the existing Gear Ratio Lab.
  - **Students set** chainring, cog, crank length, pedal force and cadence, and see wheel torque, the force at the contact patch and speed.
  - **Challenge:** pick a gear range for a steep climbing race (no motor).
  - **Second tool:** "Over the Bars", a static-equilibrium model of hard front braking on a slope.
  - **Artifact:** a Drivetrain Spec.
- **Grounding:**
  - Kooijman et al., "A Bicycle Can Be Self-Stable Without Gyroscopic or Caster Effects", *Science*, 2011. A lead to source, and a perfect "common belief vs evidence" moment.
  - Bicycle pitch-over analyses: an engineering preprint ([engrXiv](https://engrxiv.org/preprint/download/8066/13083/11338)) and NIST's 1975 bicycle braking report ([NBSIR 75-786](https://nvlpubs.nist.gov/nistpubs/Legacy/IR/nbsir75-786.pdf)).
- **Avoiding a repeat:** Ride Systems Lab (Algebra 2) used gear ratios as functions. Physics adds torque and equilibrium.

### Unit 8: Fluids, Pressure, and Hydraulics
**Central question:** how does a two-finger squeeze stop a bike and rider?

| Topic | Id | Outcomes |
|---|---|---|
| Density and Pressure | `pressure-and-density` | ρ = m/V; P = F/A; psi, bar and kPa; gauge vs absolute pressure; contact patch ≈ load ÷ tire pressure (simplified) |
| Pascal's Principle and Hydraulic Brakes | ♻ `fluids` | pressure transmitted through a fluid; F₂ = F₁·A₂/A₁; piston travel trade-off; lever ratio × hydraulic ratio |
| Fluid Statics, Altitude and Buoyancy | `fluid-statics` | P = P₀ + ρgh; atmospheric pressure falls with altitude, so a tire's gauge reading rises at the top of the lift; buoyancy |
| Fluid Flow and Damping | `fluid-flow` | continuity A₁v₁ = A₂v₂; viscosity; oil forced through a damper's small port moves fast and resists; Bernoulli (introduction) |

- **Signature lab: Hydraulic Brake Lab: Squeeze to Stop.** One chain from finger to dirt:
  - lever force × lever ratio
  - → master piston → line pressure
  - → caliper pistons → clamp force
  - → pad friction at the rotor's radius
  - → braking force at the tire (rotor radius ÷ wheel radius)
  It ties Units 3, 7 and 8 together.
- **Artifact:** a Brake System Sheet, for a fictional brand's brake.
- **Grounding:** published piston sizes, such as Brembo's 9 mm master piston ([Brembo FAQ](https://www.bremboparts.com/europe/en/support/bicycle/bicycle-faq)) and a 4 × 16 mm caliper listing. The brief must source a consistent set or use labelled classroom numbers.
- **Avoiding a repeat:** Halfturn used rotor geometry (transformations). This lab uses the force chain.

### Unit 9: Thermal Physics
**Central question:** where does all that speed go on a long descent?

| Topic | Id | Outcomes |
|---|---|---|
| Temperature, Heat and Thermal Energy | `temperature-and-heat` | temperature vs heat vs internal energy; °C, K and °F; thermal equilibrium |
| Specific Heat | `specific-heat` | Q = mcΔT; why a small rotor heats fast; braking energy → ΔT |
| Heat Transfer | `heat-transfer` | conduction, convection and radiation; fins and surface area; airflow at speed |
| Gas Laws and the First Law | ♻ `thermodynamics` | PV = nRT; tire and air-shock pressure vs temperature; ΔU = Q − W |
| Efficiency and Entropy | `entropy` | heat flows hot → cold; why rotor heat can't spin the wheel back up; human and motor efficiency |

- **Signature lab: Brake Heat Lab: Where Does the Energy Go?**
  - A fictional 600 m descent turns mgh into heat, with a stated fraction reaching the front rotor.
  - **Students change** rotor size and mass, add fins, and use continuous vs on-off braking, watching temperature against fluid boiling limits.
  - **Artifact:** a Descent Heat Report.
- **Grounding:**
  - Feier, Way and Redfield, 2020: a dynamometer plus an instrumented MTB, with a thermal model that predicted field rotor temperatures ([MDPI Proceedings](https://mdpi.com/2504-3900/49/1/100)).
  - DOT 4 fluid minimum boiling points: 230 °C dry and 155 °C wet ([49 CFR 571.116](https://www.law.cornell.edu/cfr/text/49/571.116)).
  - Shimano's finned-rotor claims ([Shimano ICE Technologies](https://bike.shimano.com/en-NA/technologies/details/ice-technologies-freeza.html)), labelled as manufacturer claims.
  - A BIKE magazine field test (pad temperatures up to 346 °C), labelled as a magazine test.

### Unit 10: Oscillations, Waves, and Sound
**Central question:** why does a fork bounce, a trail buzz, and a hub sing?

| Topic | Id | Outcomes |
|---|---|---|
| Springs and Simple Harmonic Motion | ♻ `oscillations` | Hooke's law F = −kx; sag; spring rate; T = 2π√(m/k); energy in an oscillator |
| Damping and Resonance | `damping-and-resonance` | under-, critical and over-damping (qualitative + graphs); rebound; forcing frequency = speed ÷ bump spacing; resonance |
| Wave Properties | ♻ `waves` | transverse vs longitudinal; v = fλ; superposition; standing waves on a string (a spoke, a cable) |
| Sound | `sound` | pitch = frequency; freehub buzz frequency = engagement points × wheel revolutions per second; intensity and decibels; Doppler from a passing rider |

- **Signature lab: Suspension Lab: Spring, Sag and Rebound.**
  - **Students set** spring rate, mass and damping, and watch the fork oscillate with x–t graphs.
  - **They then** ride a fictional run of braking bumps at increasing speed and find the resonant speed.
  - **Second tool: "Hub Sound Studio"**, where tooth count and speed give the buzz frequency.
  - **Artifact:** a Suspension Tune Sheet. It's physics, not a setup guide.
- **Grounding:**
  - Setup guides' sag ranges and the sag-percentage definition, from a manufacturer or a shop. The brief must use Tier A/B, and note that leverage ratio exists without teaching it.
  - The engagement angle = 360° ÷ points ([DT Swiss](https://www.dtswiss.com/en/wheels/wheels-technology/engagement-angle-technology)), plus the click rate as our own physics.
- **Avoiding a repeat:** Suspension & Systems Lab (Algebra 2) used damping as exponential decay. This lab uses the spring-mass system and resonance.
- **Honesty note:** no study was found that measures braking-bump spacing, so bump spacing is a labelled classroom number.

### Unit 11: Electricity, Magnetism, and the E-MTB
**Central question:** how does a battery and a motor carry a rider up a climb, and how do bike sensors talk?

| Topic | Id | Outcomes |
|---|---|---|
| Charge and Electric Fields | `electric-charge-and-field` | charge; Coulomb's law; field lines; potential difference as energy per charge |
| Current, Resistance and Ohm's Law | `ohms-law` | I, V, R; V = IR; resistance of a wire; heating |
| Series and Parallel Circuits | `circuits` | series and parallel rules; a battery pack as cells in series and parallel (e.g. 10s4p); bike-light circuits |
| Electrical Power and Energy | `electrical-power` | P = IV = I²R; Wh vs Ah; range estimates; motor power on a climb; the 750 W / 20 mph federal low-speed e-bike definition |
| Magnetism, Motors and Generators | `magnetism-and-induction` | the force on a current; how a motor turns; induction; dynamo hubs; the wheel-magnet speed sensor; regenerative braking (extension) |
| Electromagnetic Waves and Light | `electromagnetic-waves` | the spectrum; λ = c/f; GPS L1 at 1575.42 MHz (λ ≈ 19 cm); Bluetooth; light, lumens vs watts; wave vs particle models |

- **Signature lab: E-MTB Engineering: Power the Climb.**
  - Build a fictional battery pack from cells (series → voltage, parallel → capacity).
  - Set assist and climb.
  - Compute current, power, energy per lap and heat in the wires.
  - See how a hub-magnet sensor measures speed.
  - **Artifact:** an E-MTB Spec Sheet.
- **Grounding:**
  - Bosch Performance Line CX: 85 Nm and 600 W ([Bosch](https://www.bosch-ebike.com/us/products/performance-line-cx-bdu480cx)), named as context only.
  - The federal low-speed electric bicycle definition: under 750 W and under 20 mph on the motor alone ([CPSC](https://www.cpsc.gov/)). The brief must cite the statute, 15 U.S.C. 2085.
  - The GPS L1 frequency ([GPS.gov](https://gps.gov/systems/gps/modernization/civilsignals)).
- **Avoiding a repeat:** Cycle Count (Algebra 2) used battery capacity fade as sequences. This lab uses circuits, power and motors.

### Unit 12: Engineering, Experimental Physics, and the Future of MTB
**Central question:** can you use physics to make a real riding problem better, and prove it?

| Topic | Id | Outcomes |
|---|---|---|
| Experiments and Uncertainty | `experimental-design` | controlled experiments; uncertainty in a calculated result; linearizing data; evidence-based claims |
| Models and Their Limits | `models-and-limits` | what each course model ignores (air, flex, rider motion); when a simple model is good enough |
| The Engineering Design Process | `engineering-design` | criteria and constraints; trade-offs; iteration; testing with a simulation (HS-ETS1-1 to 4) |
| Capstone: Build a Better Mountain Bike | `capstone` | choose a brief, apply three or more units, analyze, and present an evidence-based recommendation |

- **Signature lab: Prototype Studio: Build a Better Mountain Bike.** Each brief runs on the course's own lab tools as a simulation bench (HS-ETS1-4). The briefs:
  - a beginner jump line
  - a brake package for a long descent
  - gearing for a climbing race
  - suspension for a light rider
  - a protective-foam design
  - an e-MTB range target
- **Artifact:** a Design Review, printable, built from saved work.

---

## 5. What gets built once and reused: the physics kit

Pure engines in `learning-lab/lesson-kit/`, named for no lab, each with its own test file. They're designed in the Unit 2 pilot spec and grown unit by unit, as the math engines were.

| Module | Does | First needed |
|---|---|---|
| `quantity.js` | a number with a unit: parse "12 m/s", convert, check dimensions, tolerance and significant figures; the `quantity` ask type | Unit 2 |
| `vec.js` | 2-D vectors: components, magnitude, angle, sums | Unit 2 |
| `kinematics.js` | constant-acceleration solver; projectile flight, peak, range, and landing on a slope | Unit 2 |
| `sim.js` | a fixed-step time loop for animations, with a reduced-motion fallback that shows the end state | Unit 2 |
| `fbd.js` | a free-body diagram drawing, and a "build the FBD" ask type (choose forces and directions) | Unit 3 |
| `energybars.js` | energy bar charts (before / work / after) | Unit 4 |
| `oscillator.js` | spring-mass-damper response, closed form | Unit 10 |
| `circuit.js` | series and parallel networks, Ohm's law | Unit 11 |

**Graphs** use the existing `plot.js`. The mission shell, ask types, hints, practice sheets, finals, artifacts, reports, the calculator and Lock In are all reused as they are.

---

## 6. Platform integration (Phase 4)

**Already in place:**
- Physics topics already behave like math topics: topic pages, the lab's `?from=` back link, skill mastery, curriculum.sql, the catalog, rewards and streaks.
- So student progress, XP, streaks, teacher and tutor views and the topic search all work with each new lab automatically, through the same wiring as every math lab.

**Changes after approval:**
- `content/classes/physics.mjs` becomes one course with 12 units and the topics above. `phys2` and the pathway page are removed, with redirects.
- `scripts/build-classes.mjs` drops its pathway branch, so Physics renders exactly like Algebra 1 (unit cards, a Continue card, My course).
- The course map and knowledge base are regenerated.
- The owner re-runs `supabase/curriculum.sql` and `catalog.sql`.

**Teachers and tutors:**
- Every lab already has a tutor panel, objectives and worked examples.
- Teacher Curriculum lesson plans (`private-content/`, git-ignored) can be added per unit later.

---

## 7. Sources found while planning (leads, by tier)

Each unit's research brief re-checks and expands these. **A** is official, standards or peer-reviewed; **B** is manufacturer or reputable trade.

| Tier | Source | Supports |
|---|---|---|
| A | [AP Physics 1 course page](https://apcentral.collegeboard.org/courses/ap-physics-1/course) | depth benchmark, unit list and weights |
| A | [NGSS HS forces](https://www.nextgenscience.org/topic-arrangement/hsforces-and-interactions), [energy](https://www.nextgenscience.org/topic-arrangement/hsenergy), [waves](https://www.nextgenscience.org/topic-arrangement/hswaves-and-electromagnetic-radiation), [engineering](https://www.nextgenscience.org/topic-arrangement/hsengineering-design) | the PE map in §2 |
| A | [GPS.gov accuracy](https://www.gps.gov/systems/gps/performance/accuracy/) | Unit 1: phone GPS ~4.9 m |
| A | [arXiv 2311.07251](https://arxiv.org/pdf/2311.07251), [PMC9964864](https://pmc.ncbi.nlm.nih.gov/articles/PMC9964864) | Unit 4: pumping models |
| A | [PubMed 23713547](https://pubmed.ncbi.nlm.nih.gov/23713547/) | Unit 3: MTB aero and rolling resistance in the field |
| A | [16 CFR 1203](https://www.law.cornell.edu/cfr/text/16/part-1203), [CPSC FAQ](https://www.cpsc.gov/FAQ/Bicycle-Helmets) | Unit 5: helmet impact test, 300 g |
| A | [NBSIR 75-786](https://nvlpubs.nist.gov/nistpubs/Legacy/IR/nbsir75-786.pdf) | Unit 7: bicycle braking and pitch-over |
| A | [MDPI Proceedings 49/1/100](https://mdpi.com/2504-3900/49/1/100) | Unit 9: measured MTB rotor temperatures |
| A | [49 CFR 571.116](https://www.law.cornell.edu/cfr/text/49/571.116) | Unit 9: DOT 4 boiling points |
| A | [GPS.gov civil signals](https://gps.gov/systems/gps/modernization/civilsignals) | Unit 11: L1 1575.42 MHz |
| B | [Bosch Performance Line CX](https://www.bosch-ebike.com/us/products/performance-line-cx-bdu480cx) | Unit 11: 85 Nm, 600 W |
| B | [Shimano ICE Technologies](https://bike.shimano.com/en-NA/technologies/details/ice-technologies-freeza.html) | Unit 9: fins and claimed cooling |
| B | [DT Swiss engagement angle](https://www.dtswiss.com/en/wheels/wheels-technology/engagement-angle-technology) | Unit 10: 360° ÷ points |
| B | [Brembo bicycle FAQ](https://www.bremboparts.com/europe/en/support/bicycle/bicycle-faq) | Unit 8: master piston size |

**Leads still to verify** (not usable until a brief confirms them):
- Kooijman et al. 2011 (*Science*), on bicycle self-stability
- Hubbard and McNeil's equivalent fall height, for jump landings
- NASA planetary fact sheets, for g on the Moon and Mars
- the federal statute text for the e-bike definition, 15 U.S.C. 2085
- tire-on-dirt friction coefficient ranges
- human cycling efficiency

---

## 8. What the owner approves here

1. **The structure:** one 12-unit "Physics" course with the topics in §4, keeping `phys1` and the ♻ ids, and retiring `phys2` and the pathway page (D1–D4).
2. **The signature lab per unit,** and the build order (D8: Unit 2 first).
3. **The physics rules in §3:** units in answers, g = 9.8, tolerance, stated models, no riding experiments, not advice.
4. **The physics kit plan in §5.** Each module is still approved in its unit's spec.

**Then, in order:**
- **Restructure the course data** (`physics.mjs`, the builder, redirects, check-site), with no SQL until the owner runs it.
- **Research Unit 2:** `research-mathlete-lesson physics unit 2`.
