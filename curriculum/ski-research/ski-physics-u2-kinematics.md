---
slug: ski-physics-u2-kinematics
sport: ski
stage: research
status: approved
approved_by: owner
approved_on: 2026-12-17
approval_note: 'Approved in chat (Gate A): "approve all 11 concepts, use Cinder Peak", in answer to the summary listing the recommended concept for each unit. The recommended concept is approved, set at Cinder Peak (the fictional mountain and terrain park of Soft Landings).'
---

# Research brief: Mathlete Ski, Physics Unit 2, Kinematics: The Science of Motion

> Rules: `curriculum/workflow.md` (gates) and `curriculum/source-guidelines.md` (sources, facts vs assumptions), plus `curriculum/ski-research/README.md` (areas, source examples and limits). Written 2026-12-16 from the course plan `product-specs/skiPhysicsCourse.md` (§3: Unit 2 "Landing Zone", a park unit, researched in the park-and-freeride-first order the owner asked for on 2026-12-10). The owner was away while it was written, so every decision is listed in §11.

## 1. Scope

- **Course and unit:** Physics, Unit 2: Kinematics: The Science of Motion (`curriculum/course-map/physics.md`). The Ski unit question: *where, when and how fast does a skier move on a jump line: on the inrun, in the air and on the run-out?*
- **Topics and their skills to exercise:**

| Topic (id) | Skills |
|---|---|
| Motion in One Dimension (`phys1.kinematics`) | `distance-displacement`, `average-velocity`, `instantaneous-velocity`, `acceleration`, `reference-frames` |
| Motion Graphs (`phys1.motion-graphs`) | `read-xt`, `read-vt`, `area-displacement`, `sketch-graphs` |
| Constant Acceleration and Free Fall (`phys1.accelerated-motion`) | `kinematic-equations`, `stopping-distance`, `free-fall`, `multi-stage` |
| Vectors (`phys1.vectors`) | `scalars-vectors`, `components`, `add-vectors`, `resultant` |
| Projectile Motion (`phys1.projectile-motion`) | `components`, `independence`, `flight`, `predict-landing` (including on a downslope), `launch-variables` |

- **Already covered in this sport by:** nothing yet (the course map lists "nothing yet" for Ski on all five topics). MTB covers the unit with **Frame by Frame** (`learning-lab/frame-by-frame/`: video analysis of one bike-park run, five lessons, three levels) and **Jump Lab** (Projectile Motion). Those are context, not coverage.

## 2. Scenarios to avoid

| Close concept | Where | How this brief deals with it |
|---|---|---|
| **Terrain-park landing impact:** Tabletop 3's three test runs, where each lands (deck, landing slope, flat), EFH, impulse | Soft Landings (Ski Physics Unit 5, live) | **The biggest overlap.** Soft Landings already computes a flight to touchdown on a deck–slope–flat tabletop as a step to the impact. A Unit 2 park lab must not re-teach that. The recommended concept uses the flight for different questions: *where and when* (position, time, the speed window, the inrun length that gives a speed, the stop on the run-out), never *how hard*. No EFH, impulse or force appears in it. See §4 for the split, and §11 Q2 for the owner's choice between a separate jump and a deliberate prequel. |
| Planned Ski Lab tool **"Kicker Air Time"** (Slope Physics) | `js/lab-categories.js` (not built) | A course lab about kicker flight is close to it. §11 Q3 asks whether to keep them distinct. |
| **MTB jumps:** Jump Lab, Jump Trajectory Lab (Algebra 1), Trail Dynamics Lab (Algebra 2), Frame by Frame | MTB labs | Not moved onto snow: no video-frame method (Frame by Frame's core), and no "parabola shape" algebra. The snow-specific content is the engineering of the *line* (start points, design speed, the knuckle, the sloped landing), which is documented for snow parks (F1–F14) and not for bikes. |
| Chairlift profile and capacity | Lift Line (Algebra 1) | Only candidate 6 touches lifts; it was set aside. |

## 3. Candidate applications

Six candidates from four areas of skiing (README): 3 mountain operations, 4 racing and events, 5 technique and coaching data, 6 terrain parks. Two come from the "Not yet used" list: **ski jumping and halfpipe geometry** (candidates 2 and 4) and **terrain-park feature design: jump shaping, sizing and kicker air time** (candidate 1).

**Pass 1 (quick check, every candidate):**

| # | Application (what the student does) | Area | Skills it exercises | Grounding found in pass 1 | Repetition risk |
|---|---|---|---|---|---|
| 1 | **Landing Zone:** the park crew's line analyst checks a new jump on a fictional park's line: where on the inrun a skier must start to reach a takeoff speed, what the speed trap at the lip reads, the flight (components, airtime, peak), which speeds land on the deck, the landing slope or the flat bottom, and how far the run-out needs to stop. | 6 terrain parks | all five topics; `predict-landing` on a downslope is the centre, `launch-variables` (the narrow speed window) the payoff | **Tier A:** Levy et al. 2015 (open access: drag-free flight valid for jumps under ~12 m, design speed, tabletop parts); Petrone et al. 2017 (photo-gates, start points every 5 m) | Soft Landings uses the same flight as a step (§2); the planned "Kicker Air Time" tool |
| 2 | **K-Point:** a ski-jumping hill certification: inrun speed, the 8 m speed trap before the takeoff, takeoff angle, flight, the landing hill's K and HS points, and the outrun's braking | 4 racing and events | 1-D motion (inrun, outrun), average vs instantaneous velocity (speed trap), stopping distance (the norm's outrun rule), vectors at takeoff; projectile only as "the model vs reality" | **Tier A:** FIS Jumping Hills Construction Norm 2018; FIS inspection-report template; FIS World Cup official results (speed and distance columns) | Not used (ski jumping is on the "Not yet used" list), but it's a jump |
| 3 | **Speed Trap:** an alpine downhill run's interval times and speed trap; average vs instantaneous speed, x–t and v–t graphs of a run | 4 racing and events / 5 technique data | 1-D motion, graphs; little vectors, no projectile | Tier A documents exist (FIS Alpine timing booklet; GNSS research by Gilgien et al.), but only titles and abstracts were seen | Planned "Gate Timing Challenge" tool; MTB race timing heavily used |
| 4 | **Halfpipe Air:** a skier leaves the wall nearly straight up while drifting down the pipe's pitch: vertical free fall and along-the-pipe motion as two independent motions | 6 terrain parks | free fall, independence, components, vectors; weak on 1-D graphs and stopping | **Tier A:** FIS World Cup halfpipe venue requirements (22 ft = 6.7 m walls, pitch 18° ± 1°). No measured speeds or air heights found | Not used, but the course plan gives the halfpipe to Unit 4 (energy) |
| 5 | **Start Gate:** ski-cross start: speeding up out of the gate over the first section | 5 technique and coaching data | acceleration, v–t graphs, kinematic equations; no projectile or vectors | Conference proceedings (ISBS 2017, 2018) and a *Sports Biomechanics* paper, seen as abstracts in search results only | Not used |
| 6 | **Station Slowdown:** a detachable chair slows from line speed to loading speed in the terminal; relative motion of a skier and a chair | 3 mountain operations | acceleration, multi-stage, reference frames; no projectile | Weak: line speed ~5 m/s in search snippets; loading speed ~1 m/s only on Wikipedia ("citation needed"); patents | Lift Line used the chairlift |

**Scores** (1–5 each):

| # | Math is necessary | Real grounding | Low repetition | Engaging | Feasible | Total /25 |
|---|---|---|---|---|---|---|
| 1 Landing Zone | 5 | 5 | 3 | 5 | 5 | **23** |
| 2 K-Point | 4 | 5 | 4 | 4 | 4 | **21** |
| 4 Halfpipe Air | 4 | 4 | 3 | 5 | 4 | 20 |
| 3 Speed Trap | 4 | 3 | 3 | 4 | 5 | 19 |
| 5 Start Gate | 3 | 3 | 5 | 4 | 4 | 19 |
| 6 Station Slowdown | 3 | 2 | 3 | 2 | 4 | 14 |

Notes on the two close scores:
- **Landing Zone, repetition 3, not higher:** it's a jump, in a park, like Soft Landings. It earns a 3 (used once, new angle) only if the lab keeps to kinematics and leaves impact to Unit 5 (§4). If the owner sees it as the same lab twice, it drops to 2 and ties with K-Point.
- **K-Point, math 4, not 5:** ski jumpers fly on air forces. The FIS norm models them with "air resistance and lift coefficients" (K5). A drag-free check (my own arithmetic, not a fact: §6 A9) lands a typical World Cup takeoff about 54 m down a straight model hill, against a K-point of 125 m (K9). So the unit's core skill, `predict-landing`, can't be practised honestly on a real ski-jumping hill; it can only be shown failing. Park jumps are the opposite: Levy et al. say drag can be ignored "at about the 10 % level" for jumps under about 12 m (F2).

**Pass 2:** candidates 1 and 2.

Why the others were set aside:
- **#4 Halfpipe Air:** a lovely independence example, but the course plan gives the halfpipe to Unit 4, no speed or height data was found, and it can't reach the 1-D and graph topics. It would make a strong practice context inside #1 or Unit 4.
- **#3 Speed Trap:** good for 1-D and graphs only; the timing rules and GNSS numbers weren't readable (§11), and race timing is the planned "Gate Timing Challenge".
- **#5 Start Gate:** only the first seconds of a run; sources seen as abstracts only.
- **#6 Station Slowdown:** constant-speed and one slowdown only, too thin for a unit; its key number is unsourced.

## 4. Recommended application: Landing Zone

**The student's role:** the line analyst for the park crew at a fictional resort's terrain park. The crew has shaped a new medium tabletop on a jump line and must sign off on how it *runs* before it opens. (Whether it's a new jump at Cinder Peak, the Soft Landings park, is §11 Q2.)

**The central question:** *from where on the inrun does a skier reach the landing slope, and how narrow is that window?* The research says a jump's size is set by its **design speed**, "the maximum takeoff velocity (resulting from the highest start point and minimum snow friction μ and air drag η)" (F5). The analyst finds it, and finds the speeds that land on the deck, the landing slope, or the flat bottom.

**How one lap covers every topic:**
- **Motion in One Dimension:** the inrun, marked with start points every 5 m as the research crew marked theirs (F11): position, distance vs displacement along the line (up the takeoff, down the landing), and a sign convention down the fall line. The **speed trap** at the lip is two photo-gates 1 m apart (F10): it reads an *average* velocity, which the student compares with the instantaneous speed at the lip (`average-velocity`, `instantaneous-velocity`). The skier slows on the uphill takeoff ramp (F6), so the two differ.
- **Motion Graphs:** x–t and v–t graphs of a whole lap: speeding up on the inrun, slowing on the takeoff ramp, the air, the run-out stop. The area under v–t is distance along the snow.
- **Constant Acceleration and Free Fall:** the inrun at a modelled constant acceleration (`kinematic-equations`: which start point gives 10 m/s?); the run-out stop (`stopping-distance`, growing with v²); a `multi-stage` problem from start gate to stop; the vertical part of the flight as free fall.
- **Vectors:** the takeoff velocity split into components along the 18° ramp angle (F6), the landing velocity rebuilt from its parts (`resultant`), and a filmer skiing alongside at a steady speed for `reference-frames` (relative velocity, kept at walking-pace numbers).
- **Projectile Motion:** the drag-free flight equations the jump designers use (F3), the peak and airtime, where each speed lands on the deck, the landing slope or the flat bottom (`predict-landing` on a downslope), and the payoff: the slope window is only about 1 m/s wide in the proposed numbers (§6), so a small change in start point moves the landing a long way (`launch-variables`).

**How it differs from Soft Landings (Unit 5), and how they connect:**

| | Landing Zone (Unit 2) | Soft Landings (Unit 5) |
|---|---|---|
| Question | Where and when? How fast at each point of the lap? | How hard is the landing? |
| Ground motion | inrun start points, speed trap, run-out stop, graphs of a lap | none |
| Flight | the whole topic: components, independence, peak, airtime, landing point, speed window | one step, to get the touchdown velocity |
| Touchdown velocity | an endpoint (a resultant vector) | the start: split along and into the snow, EFH, impulse, force |
| Never appears | EFH, impulse, force | inrun, speed trap, graphs of position and speed |

They connect as a sequence: Unit 2 ends with the touchdown velocity and the word "knuckle"; Unit 5 opens by asking what that velocity does to the skier's legs. Unit 12's capstone (a better park jump, in the course plan) uses both.

**Why it's the strongest option:** the drag-free model is honest for park jumps of this size (F2), so every prediction the student makes is one the real designers make (F3, F5). The research gives the method too: photo-gates, marked start points, a side-on camera (F10–F13). And it's the park, which the owner asked for first.

## 5. Verified facts

All accessed 2026-12-16. "Levy" = Levy D., Hubbard M., McNeil J.A., Swedberg A., "A design rationale for safer terrain park jumps that limit equivalent fall height", *Sports Engineering* 18:227–239 (2015), **open access (CC BY 4.0)**, read in full at https://link.springer.com/article/10.1007/s12283-015-0182-6 (the full-text page; the plain article URL redirects to a login page for some clients, so use `/fulltext.html` if it does: https://link.springer.com/article/10.1007/s12283-015-0182-6/fulltext.html). "Petrone" = the arXiv preprint already used by Soft Landings, read at https://ar5iv.labs.arxiv.org/html/1611.04448.

**Recommended concept (Landing Zone):**

| # | Claim (exact, with units) | Source (title, organization, URL) | Tier | Where in the source | Accessed | Scope / limits |
|---|---|---|---|---|---|---|
| F1 | Fig. 1 shows the "Components of a standard terrain park jump"; the standard tabletop landing area is "composed of two straight lines"; "the typical table top design … has a generally horizontal deck (table top) and a constant slope landing area" | Levy (2015), *Sports Engineering*, https://link.springer.com/article/10.1007/s12283-015-0182-6/fulltext.html | A | Introduction; Fig. 1 caption | 2026-12-16 | the shape of a standard tabletop; supports the deck + straight slope + flat model |
| F2 | "for small to medium-sized jumps (say less than ∼12 m) the drag can also be ignored at about the 10 % level (with lift effects at the ∼1 % level)" | same source as F1 | A | Sec. 2 (theory), text before Eq. 7 | 2026-12-16 | justifies the drag-free model for park jumps under ~12 m only |
| F3 | With drag ignored, "the classical drag-free closed-form analytic solutions": v = v₀cos θ_T x̂ + (v₀ sin θ_T − gt) ŷ and r = v₀cos θ_T t x̂ + (v₀ sin θ_T t − ½gt²) ŷ, origin at the takeoff, giving "the classic parabolic relation for the jumper flight path" y(x) = x tan θ_T − g x²/(2v₀² cos²θ_T) | same source as F1 | A | Eqs. 7–9 | 2026-12-16 | exactly the unit's projectile equations |
| F4 | v₀ is "initial speed at takeoff ignoring rider 'pop' ('pop' refers to the component of skier takeoff velocity perpendicular to the takeoff ramp due to propulsion from the jumping skier's legs)" | same source as F1 | A | text after Eq. 8 | 2026-12-16 | the model's takeoff velocity points along the ramp |
| F5 | "The maximum takeoff velocity (resulting from the highest start point and minimum snow friction μ and air drag η) is called the design speed. This important parameter determines the maximum distance a jumper can cover and thus the overall size of the jump." | same source as F1 | A | Sec. 2, after Eq. 4 | 2026-12-16 | a definition |
| F6 | Worked design example: parent slope θ_A = 18°, takeoff ramp θ_T = 18°, design speed v₀ = 10.2 m/s, speed at the beginning of the approach transition v = 13.7 m/s; "the takeoff with its uphill segment and increased friction in the curved transition will reduce this maximum speed by as much as 40 % before reaching the lip" | same source as F1 | A | Fig. 3 captions; Sec. 3 (design speed) | 2026-12-16 | one example design; the 40 % is an upper figure |
| F7 | "Landing just before the knuckle or deep into the landing area can result in unsafe impacts characterized by large EFH." | same source as F1 | A | Introduction | 2026-12-16 | context for why landing position matters; the impact itself is Unit 5 |
| F8 | The US Terrain Park Council "has proposed that the straight section of the takeoff be at least the nominal design takeoff speed times 1.5 human reaction times, or about 0.3 s. A comparative requirement (using a time of 0.25 s) is contained in the design rules provided by FIS for large Nordic jumping hills" | same source as F1 | A | Sec. 3, discussion of Fig. 3 | 2026-12-16 | a design proposal reported by the paper (the USTPC document itself wasn't read); a distance = speed × time example, never advice |
| F9 | In a jump line, "the terminal point for one jump (and the corresponding velocity there) would become the start point for the next jump and used to determine its design speed" | same source as F1 | A | Discussion | 2026-12-16 | supports a `multi-stage` lap |
| F10 | "The take off velocity was recorded by two MICROGATE POLIFEMO photo-gates spanning 1 m distance, placed at the last portion of the takeoff ramp." | Petrone N., Cognolato M., McNeil J.A., Hubbard M., *Designing, Building, Measuring and Testing a Constant Equivalent Fall Height Terrain Park Jump*, arXiv:1611.04448, https://ar5iv.labs.arxiv.org/html/1611.04448 | B (preprint of a peer-reviewed paper: §11) | Sec. III | 2026-12-16 | the speed-trap method; the lab names no brand |
| F11 | "different starting points were marked: from 10 m to 40 m at 5 m intervals up the run-in of the jump"; the approach "was then groomed and marked with poles at 5 m intervals from the takeoff point" | same source as F10 | B | Sec. III; Sec. II.B | 2026-12-16 | one research build |
| F12 | "To simplify the analysis and have the experiment comport with the assumption of the theory that the takeoff velocity vector is parallel to the takeoff ramp, jumpers were instructed not to 'pop' (jump) or rotate at takeoff." | same source as F10 | B | Sec. III | 2026-12-16 | supports A3 |
| F13 | "each jump was recorded by a 50 fps video camera, set up approximately 30 m away from the jump providing a good profile view"; landing marks were "made at 2 m intervals" | same source as F10 | B | Sec. III | 2026-12-16 | how the landing point was measured |
| F14 | "Currently, snow park jumps at ski resorts in the U.S. are not engineered, but rather sculpted from the snow based largely on the previous experience of the resort staff. Some resorts have used ballistic calculators to predict jump trajectories" | same source as F10 | B | Sec. I | 2026-12-16 | the authors' view as of the preprint |
| F15 | Snow friction estimate "μ≃0.06", which causes "a systematic offset of approximately 2μ≃12%" in their EFH values | same source as F10 | B | Sec. IV | 2026-12-16 | quoted exactly this time (Soft Landings' brief had it as not verified); used for A2 |
| F16 | A big-air tabletop "had a distance of 14 m from the kicker to the knuckle" and was "categorized as a black feature that is the most advanced jump in a snow park"; air time: "slopestyle athletes had just below 2 seconds in the present study" | Löfquist I., Björklund G., "What Magnitude of Force is a Slopestyle Skier Exposed to When Landing a Big Air Jump?", *Int J Exerc Sci* 13(1) (2020), https://pmc.ncbi.nlm.nih.gov/articles/PMC7745909 | A | Methods ("Big air jump"); Discussion | 2026-12-16 | one advanced jump; shows the lab's medium jump is smaller than a real big-air feature. Read via WebFetch (the page blocks curl). |
| F17 | "The tricks are executed at speeds of up to 90 km per hour." | same source as F16 | A | Introduction | 2026-12-16 | a general statement about slopestyle in the paper, not a measurement; context only |

**Runner-up (K-Point).** "Norm" = FIS, *Jumping Hills Construction Norm 2018: Implementing Provisions for Art. 411 of the ICR Ski Jumping* (H.-H. Gasser, edition November 2018), https://assets.fis-ski.com/f/252177/5ba64e29f2/construction-norm-2018-2.pdf

| # | Claim (exact, with units) | Source | Tier | Where | Accessed | Scope / limits |
|---|---|---|---|---|---|---|
| K1 | HS is the "Nominal Size (Hill Size) of the hill as the distance between the takeoff and the end of the landing area L"; K is the "Construction point"; HS = w/0.9, where w is the distance from the takeoff to K | Norm | A | Sec. 2; Sec. 6.4 | 2026-12-16 | definitions |
| K2 | Classes by HS: small ≤ 49 m; middle 50–84 m; normal 85–109 m; large 110–145 m; flying ≥ 185 m | Norm | A | Sec. 3 table | 2026-12-16 | |
| K3 | Table (takeoff) angle α: w/30 + 6.9 ≤ α ≤ w/30 + 7.9; "The program calculates with α = w/30 + 7.4" | Norm | A | Sec. 4.1 | 2026-12-16 | the table slopes down; α is below horizontal |
| K4 | The inrun angle γ "may not exceed 37°, but it is recommended that it not exceed 35°" | Norm | A | Sec. 6.4 | 2026-12-16 | |
| K5 | Gliding and flight are "described mathematically by differential equations, which the program solves with the Runge-Kutta algorithm"; dry friction "with a friction angle of 1° for ice and ceramic tracks and 3° for naturally cooled snow tracks"; "Air resistance and lift coefficients are periodically checked and updated" | Norm | A | Sec. 6.2 | 2026-12-16 | ski-jumping flight is not drag-free |
| K6 | Outrun length a: "1. The jumper travels after U for one second with a mean deceleration force of 0.003*v². 2. The jumper continues with an average deceleration of 4.8 m/s² … until a speed of 18 m/s is reached. 3. At 18 m/s, the jumper performs a side (hockey) stop. For this action the jumper still requires 20 m. 4. a ≥ 45 m." | Norm | A | Sec. 6.4 | 2026-12-16 | a design rule for ski-jumping outruns only |
| K7 | "The knoll should be adapted in a manner that the highest point of the flight trajectory of the jumper is reached about halfway through"; the landing area uses "An upward open circular arc, which is a counterpart to the trajectory's downward open arc" | Norm | A | Sec. 4.2 | 2026-12-16 | |
| K8 | Inrun-speed measurement: "The measured distance between the two photocells should be 8 m"; "The second photocell (located 10 m before the edge of the take-off)"; "The photocell must be situated 0,20 m above the snow profile" | FIS, Jumping hill inspection report template (docx), https://assets.fis-ski.com/f/252177/x/8566a20741/ddmmyy_place_hs_inspection-report.docx | A | "Inrun-speed measurement" | 2026-12-16 | a form inspectors fill in |
| K9 | FIS Ski Jumping World Cup, Bischofshofen (AUT), Large Hill, 6 Jan 2018: HS 140 m, K-point 125 m; 1st round (gate 10, 50 athletes): distance min 97.5, max 132.5, avg 119.0 m; speed min 89.9, max 92.1, avg 91.1 km/h | FIS Official Results, https://assets.fis-ski.com/f/252177/c2d7f6dfe2/2018jp3066rl.pdf | A | p. 1 "Hill Data"; p. 3 "Statistics" | 2026-12-16 | one event; use the round statistics only, never an athlete's own row |
| K10 | When landing, the impact "can be quantified with the equivalent landing height (e.LH)", compared "to the impact of dropping from the e.LH onto a horizontal landing surface" | Norm | A | Sec. 6.3 | 2026-12-16 | the ski-jumping counterpart of EFH; a link to Unit 5 |

## 6. Modeling assumptions

| # | Assumption | What it simplifies | Why it's reasonable | Based on facts |
|---|---|---|---|---|
| A1 | The skier is a point (center of mass); flight is drag-free with g = 9.8 m/s² (course rule) | air drag, lift, body motion | The designers' own model for jumps under ~12 m, good to about 10 % | F2, F3 |
| A2 | On the straight inrun the skier speeds up at a **constant** acceleration, labelled modelled (proposed 2.5 m/s² on an 18° inrun) | snow friction and drag that vary with speed | Without drag, a = g(sin θ − μ cos θ) on a slope; with F6's 18° and F15's μ ≈ 0.06 that's 9.8 × (0.309 − 0.057) ≈ 2.47 m/s². Drag makes the real value smaller at speed, so it's labelled a model. | F6, F15 (and Levy Eq. 1) |
| A3 | Takeoff velocity points along the ramp (no "pop") | the skier's jump at the lip | The research tests did exactly this | F4, F12 |
| A4 | The takeoff ramp slows the skier at a modelled constant rate, so the speed trap's average over its 1 m differs a little from the lip speed | the curved transition | F6 reports real losses up to 40 %; the lab uses a small, labelled loss | F6, F10 |
| A5 | The jump is a standard tabletop of straight lines: flat deck at lip height, straight landing slope, flat bottom | real shaped profiles | Matches the standard tabletop the papers describe | F1 |
| A6 | The run-out stop is a constant deceleration (proposed 3.0 m/s², labelled modelled) | real braking (turning, snow) | The kinematics needs one constant; K6's 4.8 m/s² ski-jumping outrun figure can be shown as a real comparison from another discipline | K6 |
| A7 | The filmer skiing alongside (`reference-frames`) moves at a steady speed on flat snow | — | Keeps relative motion to vector subtraction at low speeds | — |
| A8 | The sweet spot is defined in the lab as "on the landing slope", not by any real rule | — | No source gives a sweet-spot definition (§11) | F7 for context |
| A9 | **Only for the runner-up:** a drag-free check of a World Cup takeoff (91.1 km/h = 25.3 m/s at α = 125/30 + 7.4 = 11.57° below horizontal, onto a straight model hill with h/n = 0.58, inside the norm's limits) lands about 47 m across, 54 m down the hill, in 1.9 s | real hill shape, jumper's "pop", air forces | It is my arithmetic, not a fact: it shows the drag-free model is far from the real 97.5–132.5 m (K9) | K3, K9; the norm's h/n limits (Sec. 4.2) |

**Proposed classroom numbers** (fictional, labelled; the author fixes them and recomputes everything in A10). Checked with a short Node script (no drag, point mass, g = 9.8):

| Quantity | Value | Basis |
|---|---|---|
| inrun | 18°, start poles every 5 m, a = 2.5 m/s² (modelled) | F6, F11, A2 |
| takeoff | 18° above horizontal, lip speed 7–12 m/s; 20.0 m of inrun from rest gives 10.0 m/s (v² = 2a·d) | F6 (design speed 10.2 m/s) |
| speed trap | two gates 1.0 m apart ending at the lip | F10 |
| tabletop | 5.0 m flat deck at lip height, a 27° landing slope dropping 3.5 m (to x ≈ 11.87 m), then flat bottom | F1; under the 30° snowcat limit already used in Soft Landings |
| run-out | 3.0 m/s² deceleration: from 10 m/s, 16.7 m and 3.33 s | A6 |

Results of the check:
- **Deck** below about 9.13 m/s: at 8 m/s, airtime 0.505 s, landing at x = 3.84 m, peak 0.312 m above the lip.
- **Landing slope** from about 9.13 to 10.19 m/s: at 10 m/s, airtime 1.18 s, landing at x = 11.21 m, touchdown 12.7 m/s at 41.6° below horizontal.
- **Flat bottom** above about 10.19 m/s: at 11 m/s, x = 13.19 m.
- **The payoff:** the slope window is about 1 m/s wide, and a skier who just clears the deck flies a long way down the slope (the landing point jumps from the deck's end to the slope's lower half within a fraction of a m/s). That's `launch-variables` in one picture.
- The jump is about 12 m from lip to the bottom of the slope, within F2's ~12 m range for a drag-free model, and smaller than F16's 14 m kicker-to-knuckle black feature.

## 7. Fictional elements

- **The park, its jump line and the new jump** (name for the author, or Cinder Peak: §11 Q2), the park crew lead (they/them), the test skier, every start point, speed-trap reading, lap and graph.
- **Label students see:** "The park, the crew, the jump and every run are made up for this lesson. The numbers are classroom numbers based on published terrain-park research, not measurements of a real jump or skier."
- No real resort, rider or brand: the speed trap is "two timing gates 1 m apart".

## 8. Careers

| Career | What they do | Math connection | Source |
|---|---|---|---|
| Terrain Park Crew | "Safely construct and maintain terrain park features and open / close the park"; "Set up and tear down of terrain park features for events on and off site"; requires "Advanced ski or snowboard ability to test terrain features of safety and use" | features are built to sizes and tested; speeds and distances on the line | Job listing, Terrain Park Crew, CMR F&B LLC, Chewelah, WA (Paylocity), https://recruiting.paylocity.com/recruiting/jobs/Details/383834 (accessed 2026-12-16), Tier B: one employer's listing |
| Mechanical Engineers | "Perform engineering duties in planning and designing tools, engines, machines, and other mechanically functioning equipment" | the jump-design research (F1–F15) is engineering of motion | O*NET 17-2141.00, https://www.onetonline.org/link/summary/17-2141.00 (accessed 2026-12-16), Tier A |
| Physicists | "Conduct research into physical phenomena, develop theories on the basis of observation and experiments, and devise methods to apply physical laws and theories" | the kinematic model and testing it | O*NET 19-2012.00, https://www.onetonline.org/link/summary/19-2012.00 (accessed 2026-12-16), Tier A |

## 9. Events and industry examples

Named as context, never as affiliation:
- **The constant-EFH research jump** in Italy (Petrone et al.), as the example of researchers timing takeoffs with photo-gates and marking start points (F10–F13). Soft Landings already names it.
- **Big air and slopestyle** as the disciplines whose jumps are studied (F16, F17).
- **FIS ski jumping** (runner-up, or a short "same physics, much bigger" panel in the recommended lab): hills are certified by size (K1, K2), inrun speed is timed over 8 m before the takeoff (K8), and outruns are sized with a braking rule (K6). A World Cup round's average speed and distances (K9) can show students why the lab's drag-free model is limited to small jumps.

## 10. Required disclaimers

1. "This lesson is physics, not instruction or safety advice. Real terrain-park features are designed, built and inspected by trained park crews. Never choose a start point, a speed or a jump because of a calculation here."
2. "Speeds in this lab are model outputs, not targets. Real takeoff speeds depend on snow, wind, the skier and the jump."
3. Fiction label (§7).
4. Model note: "The model treats the skier as a point, with no air drag and no 'pop' at the lip, and gives the inrun and the run-out a constant acceleration. Researchers use this model for small and medium jumps; bigger jumps, like ski-jumping hills, need air forces."
5. Where Petrone's spinal-injury context or "unsafe impacts" (F7) is mentioned: once, calmly, pointing to Unit 5.

## 11. Open questions for the owner

1. **Gate A:** Landing Zone (recommended, 23) or K-Point (runner-up, 21). A hybrid is possible: Landing Zone with a short ski-jumping panel (K-facts) showing where the drag-free model stops working.
2. **Soft Landings overlap.** Options: (a) a new jump on a different park, with no shared numbers; (b) **a prequel at Cinder Peak:** a new jump on the same park's line, same crew, so Unit 5 picks up where Unit 2 ends; (c) reuse Tabletop 3 itself (not recommended: Soft Landings already computes its landing zones, 9.56 and 10.32 m/s). The brief leans to (b).
3. **"Kicker Air Time"** (planned Ski Lab tool): keep it separate, or let this lab stand in for it?
4. **Three levels?** MTB's Frame by Frame has Explore/Apply/Engineer levels. Should the Ski lab match that structure? That's an authoring decision, flagged here.
5. **Not verified** (left out of the tables):
   - **Shealy, Scher, Stepan & Harley (2010), "Jumper Kinematics on Terrain Park Jumps: Relationship between Takeoff Speed and Distance Traveled"**, *J. ASTM Int.* 7(10), DOI 10.1520/JAI102885. A search summary said takeoff speeds were measured with a laser speed trap (±0.11 m/s) at two tabletops, and that landing distances differed significantly from ballistic predictions. The ASTM page (https://store.astm.org/jai102885.html) shows an empty abstract, and Semantic Scholar has the abstract elided. If confirmed, it's an important honesty point (real riders "pop" and vary); the spec should not use it until read.
   - **Radar speeds in a terrain park** (*Wilderness & Environmental Medicine* 18(2), "Speeds Associated With Skiing and Snowboarding"): a search snippet said 94 % of observed terrain-park speeds were under 15 mph. Not opened.
   - **NSAA zone names** (deck, knuckle, landing, run-out) and the "Freestyle Terrain Park Notebook" (2008): seen only as a citation in Petrone and in a search summary of a thesis. Levy's Fig. 1 confirms the parts' existence, but its labels were an image and weren't read. The lab's words "knuckle" and "deck" rest on F1 and F7's text.
   - **A "sweet spot" definition:** none found in a Tier A or B source; A8 defines it for the lab.
   - **Levy Table 1** (ranges of μ and drag): an image; not read. The drag-length range 167 < η⁻¹ < 333 m was read in the text but isn't needed.
   - **The USTPC document** behind F8 wasn't read; F8 is the paper's report of it.
   - **Swedberg (2010) thesis**, Naval Postgraduate School (https://calhoun.nps.edu/entities/publication/7b4be840-04a5-4074-88c4-8f812b8b9aa0): the connection reset; only search-result details were seen.
   - **Journal version of Petrone:** *Sports Engineering* (2017), DOI 10.1007/s12283-017-0253-y, listed as open access on Levy's page but not opened; F10–F15 cite the preprint.
   - **Candidates 3, 5, 6:** FIS Alpine timing booklet text, Gilgien GNSS results, ski-cross start papers and detachable-lift loading speeds were seen only as titles, abstracts or snippets.
   - **The Aspen Skiing Company terrain-park listing** opened but had expired (deadline Oct. 1, 2025), so it isn't used.
