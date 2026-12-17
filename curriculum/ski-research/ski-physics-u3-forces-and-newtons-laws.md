---
slug: ski-physics-u3-forces-and-newtons-laws
sport: ski
stage: research
status: approved
approved_by: owner
approved_on: 2026-12-17
approval_note: 'Approved in chat (Gate A): "approve all 11 concepts, use Cinder Peak", in answer to the summary listing the recommended concept for each unit. The recommended concept is approved, set at Cinder Peak (the fictional mountain and terrain park of Soft Landings).'
---

# Research brief: Mathlete Ski, Physics Unit 3, Forces and Newton's Laws

> Rules: `curriculum/workflow.md` (gates) and `curriculum/source-guidelines.md` (sources, facts vs assumptions), plus `curriculum/ski-research/README.md` (areas, source examples and limits). Written 2026-12-16 for the Ski Physics course (`product-specs/skiPhysicsCourse.md` §3: the starting idea for Unit 3 is "Glide: friction on snow, inclines and drag in a tuck"). The owner was away. Their decisions are in §11.

## 1. Scope

- **Course and unit:** Physics, Unit 3: Forces and Newton's Laws (`curriculum/course-map/physics.md`). Ski's question for the unit (`content/classes/sport-text.mjs`): "Why does a skier speed up, slow down, slide, or hold an edge?"
- **Topics and their skills to exercise:**

| Topic (id) | Skills |
|---|---|
| Forces and Newton's Laws (`phys1.newtons-laws`) | force-and-weight (W = mg); inertia (the first law); second-law (F_net = ma); third-law (action-reaction pairs, "such as ski and snow" in Ski's wording); balanced-forces (balanced vs unbalanced, and the motion each gives) |
| Free-Body Diagrams and Net Force (`phys1.free-body-diagrams`) | free-body ("a free-body diagram for a skier"); net-force (including by components); equilibrium (no net force: find an unknown force); pairs-vs-balance (a third-law pair vs two balanced forces on one object) |
| Friction and Traction (`phys1.applications-of-newtons-laws`; Ski title "Friction on Snow") | normal-force (on flat ground); friction (F_f ≤ μ_s·N, F_f = μ_k·N); skidding; braking-distance (the shortest stopping distance friction allows on the flat) |
| Slopes and Inclined Planes (`phys1.inclines`) | incline-components; incline-normal; incline-motion ("a skier's acceleration on a slope, with and without friction"); grip-limit (Ski: "the slope angle at which a resting ski starts to slide, and a modeled stopping distance on a slope") |
| Air Resistance and Drag (`phys1.air-resistance`) | drag-force (F_d = ½ρC_dAv²); terminal-speed; drag-vs-rolling (Ski's topic wording: "drag versus snow friction"); model-limits |

- **Wording note:** `skidding` and `braking-distance` have no Ski wording in `sport-text.mjs` yet. The shared wording talks about a locked wheel. This brief reads them as a ski skidding sideways (a hockey stop) against a ski gliding along its length, and as the stopping distance on a flat run-out (§11).
- **Already covered in this sport by:** nothing yet. The course map shows "Covered by (Ski): nothing yet" for all five topics. MTB covers four of them with Newton's Laws of Motion (`learning-lab/newtons-laws/`) and friction with Berm Lab. Nothing covers Air Resistance and Drag in either sport.

## 2. Scenarios to avoid

- **Ski used concepts** (`ski-research/used-concepts.md`):
  - **Carve Lab:** the forces of a carved turn and edge angle. This brief stays on straight-line gliding, with skis flat and no turning, so edge grip in a turn is left to Carve Lab and Unit 6.
  - **Lift Line:** a chairlift profile and its capacity. The surface-lift candidate (#4) is close to it.
  - **Soft Landings:** landing impact. Nothing here involves a jump landing.
- **Planned Ski Lab tool "Gravity & Friction Run"** (Slope Physics, `js/lab-categories.js`, not built): this is the closest thing to the recommended concept. A course lab about gliding with friction would cover most of what the tool's name suggests. The owner may want the two kept distinct (§11).
- **MTB's Newton's Laws lesson** (`learning-lab/newtons-laws/`, `docs/NEWTONS-LAWS-LESSON.md`): a rider pedals, brakes and climbs, and the forces are traction, braking, resistance and Fg components, in a "Force Lab" with sliders. The recommended concept is not that lab moved onto snow, for three reasons:
  - **No engine:** a skier has no drivetrain. Gravity is the only thing that drives the motion, and every other force resists it.
  - **The friction is the subject:** snow friction is unusually low, and the research on why (meltwater, Colbeck) is the topic itself.
  - **Drag is the climax:** drag and terminal speed, which no Mathlete lab covers in either sport, end the lab.

  The MTB lesson's free-body diagram tools could still be reused (see the hand-off notes).
- **Jumps:** three MTB labs and Soft Landings already cover the flight and the landing. The runner-up (#2, the ski-jump inrun) stays on the inrun and the outrun, the parts where skis slide on the track. It never covers the flight.

## 3. Candidate applications (at least five)

Candidate 2 comes from the "Not yet used" list ("ski jumping and halfpipe geometry"), and so does candidate 3 ("grooming"). The six candidates come from five areas: 1, 3, 4, 5 and 6.

**Pass 1 (quick check, every candidate)**

| # | Application (what the student does) | Area | Skills it exercises | Grounding found in pass 1 | Repetition risk |
|---|---|---|---|---|---|
| 1 | **Glide: Speed Track Test Day.** The student is the physics analyst for a fictional resort's speed-skiing track. They weigh a skier and their gear, draw the free-body diagram on the slope, and split gravity into parts. They find the acceleration with snow friction (μ from snow-friction research), then add air drag in a tuck and standing tall, and find the terminal speed. They check why gravity and drag balance there, and stop the skier on the flat braking zone with a sideways skid. | 4 racing (speed skiing); 1 snow science (snow friction); 2 equipment (the ski base, as physics only) | all 21 skills: W = mg, inertia on the flat, F = ma, pairs (ski–snow, skier–air), FBD, components, equilibrium at terminal speed, μN, skidding, braking distance, the slope at which a ski starts to slide, drag, terminal speed, drag vs snow friction, model limits | Tier A: FIS speed-ski track table; FIS jumping-hill norm (snow friction angle); peer-reviewed drag and friction studies (Giljarhus 2022, Gilgien 2018); Colbeck's CRREL paper | Not on the Ski list. Close to the planned "Gravity & Friction Run" tool |
| 2 | **Inrun: a ski-jump hill's inrun and outrun.** The student models a jumper sliding down a fictional normal hill's inrun at its FIS angle, with the FIS friction angle for ice and snow tracks. They find the speed at the takeoff, compare an ice track with a snow track, and work out why the start gate matters. They check the outrun's stopping distance with FIS's own deceleration steps. | 4 racing (Nordic); 6 jumps (the inrun only) | incline components, normal force, incline motion with friction, FBD, F = ma, braking distance and skidding (the hockey stop), drag (lightly) | Tier A: FIS Construction Norm 2018; FIS inrun-track guideline | Not used ("ski jumping" is on the Not-yet-used list). Jumps are common, but the inrun isn't |
| 3 | **Winch Cat:** a snowcat grooming a steep run, held by a winch cable anchored at the top. Find the cable tension in equilibrium, and the steepest slope the tracks could hold alone. | 3 mountain operations (grooming) | equilibrium, tension on an incline, components, grip-limit, third law | Tier B: a manufacturer's operating manual (seen as a manualslib copy), a snow-groomer patent, resort press. Cable and tractive-force numbers only on Wikipedia (Tier C) | Not used ("grooming" is on the Not-yet-used list) |
| 4 | **T-Bar:** a surface lift pulls a skier uphill at a steady speed. Find the rope tension from the slope angle, friction and the rope's angle. | 3 mountain operations | equilibrium, components, friction, FBD, tension | Weak: only general textbook pages, and a scanned 1930s thesis that was mostly unreadable | Close to Lift Line (lifts) |
| 5 | **Grip or Glide:** why a boot holds on a slope but a ski slides. Static and kinetic friction on groomed, fresh and icy snow, by grain size and temperature | 1 snow science | normal force, static and kinetic friction, grip-limit | Tier A: Colbeck (snow-friction figures by grain size and temperature). No source for a boot's static friction | Not used. Risk: "icy vs groomed" drifts toward judging conditions |
| 6 | **Double Pole:** a cross-country skier pushes on their poles, and the snow pushes back | 5 technique and training data | third law, F = ma, components of a pole force | Tier A (PMC treadmill studies of pole force) | Not used. Risk: reads as technique advice. Covers few of the unit's skills |

**Scores**

| # | Math is necessary | Real grounding | Low repetition | Engaging | Feasible | Total /25 |
|---|---|---|---|---|---|---|
| 1 | 5 | 5 | 4 | 5 | 5 | **24** |
| 2 | 5 | 5 | 4 | 4 | 4 | **22** |
| 3 | 4 | 3 | 5 | 4 | 4 | 20 |
| 5 | 4 | 4 | 4 | 2 | 4 | 18 |
| 6 | 3 | 4 | 5 | 3 | 3 | 18 |
| 4 | 4 | 2 | 3 | 3 | 5 | 17 |

**Pass 2:** candidates 1 and 2. The FIS jumping-hill norm turned out to serve both. Its snow-friction angle (F11) is one of the friction sources for #1.

Why the others were set aside:
- **#3 Winch Cat:** a good equilibrium problem, but its numbers rest on Tier C or snippet-only sources, and it covers no drag. A winch cat could be a short equilibrium example inside #1.
- **#4 T-Bar:** no readable source for surface-lift forces, and it sits next to Lift Line.
- **#5 Grip or Glide:** the physics is folded into #1, through the slope at which a resting ski starts to slide (`grip-limit`). On its own it's a worksheet, and comparing "icy" with "groomed" slides toward judging conditions.
- **#6 Double Pole:** it covers only one topic well, and reads as technique coaching.

## 4. Recommended application

**Glide: Speed Track Test Day.** The student joins a fictional resort's speed-skiing track crew as its physics analyst on a test day. Speed skiing is the FIS discipline whose only goal is the highest speed in a straight line: the men's record is 255.5 km/h (F1). The central question is the unit's own: *with no motor and no pedals, what decides how fast a skier goes, and what finally stops them getting faster?* The answer is a balance of three forces: gravity's pull along the slope, a surprisingly small snow friction, and an air drag that grows with the square of the speed.

- **Forces and Newton's Laws:** the skier's weight with their gear (W = mg). In a push-off from the start, the poles push on the snow and the snow pushes back (a third-law pair), and so do ski and snow, and skier and air. On the flat braking zone the skier keeps going until something pushes back (inertia). On the slope, F_net = ma.
- **Free-Body Diagrams:** a skier on the track, with gravity, the normal force, snow friction and drag. Students add the forces by components. At terminal speed the forces balance (equilibrium) even though the skier is moving fast. Students also tell that balance (all on the skier) apart from the third-law pairs (on two objects).
- **Friction on Snow:**
  - **The normal force on the flat**, and F_f = μ_k·N with research values of μ (F5–F11).
  - **Static friction:** the steepest slope on which a resting ski stays put is tan⁻¹μ_s. It comes out at only a couple of degrees, which is why you slide the moment you click in (Ski's `grip-limit` wording).
  - **Skidding:** a sideways skid (a hockey stop) brings in much more friction than a gliding ski. FIS's own outrun planning figures give the scale (F13).
  - **Braking distance** on the flat braking zone (F3, F13).
- **Slopes:** components along and across the slope at the track's angles, the normal force on the slope, and the acceleration with and without friction.
- **Air Resistance and Drag:**
  - **The drag formula:** F_d = ½ρC_dAv², with drag areas measured in wind tunnels (F16–F21). Tuck and standing tall are compared as physics, never as technique.
  - **Terminal speed**, and how it changes with the slope and the body position.
  - **Drag against snow friction:** the speed at which drag overtakes friction. Real World Cup data show the two roughly balanced in downhill and friction dominating in giant slalom (F22, F23).
  - **Model limits:** when drag can be ignored (a slow glide) and when it can't (anything near speed-skiing speeds). And why a real 670 m competition section (F3) may end before the skier reaches the terminal speed.

It's the strongest option for five reasons:
- It needs every one of the unit's 21 skills.
- Its numbers come from Tier A sources: FIS documents, peer-reviewed wind-tunnel and field studies, and a CRREL snow-friction paper.
- It gives Ski the first Mathlete lab on air resistance in either sport.
- It's what the plan proposed.
- It belongs to the world of skiing: the gravity-only glide, the meltwater film and the tuck have no bike equivalent.

## 5. Verified facts

| # | Claim (exact, with units) | Source (title, organization, URL) | Tier | Where in the source | Accessed | Scope / limits |
|---|---|---|---|---|---|---|
| F1 | "255.500 km/h (158.760 mph)" was "achieved by Simon Billy (France) in Vars, France on 22 March 2023" | Fastest skiing speed (male), Guinness World Records, https://www.guinnessworldrecords.com/world-records/63523-fastest-skiing-speed-male | B | record entry | 2026-12-16 | A record body, not FIS. Name the athlete only as the record holder, never with personal data |
| F2 | Valentina Greggio set a women's speed-skiing world record of 248.27 km/h at Vars, beating her own 247.083 km/h. The route is "over a kilometer long with a gradient of up to 98 percent" | "Italian breaks her own speed skiing world record", blue News, https://www.bluewin.ch/en/sport/italian-breaks-her-own-speed-skiing-world-record-li.3175622 | B (press) | article text | 2026-12-16 | The article gives no date (search results said 3 April 2026; not confirmed: §11) |
| F3 | FIS's homologated speed-ski tracks (updated 2025-11-05). Vars, track "Chabrière": elevation max 2720, min 2285, vertical drop 435, total length 1220, competition track 670, braking zone 450, speed 255 | FIS Speed Ski Homologated Tracks 2025/2026, FIS, https://assets.fis-ski.com/f/252177/x/fc35d814a2/homologated-tracks-2025-2026.pdf | A | the table, row "FRA Vars" | 2026-12-16 | The table prints no units. Metres and km/h are implied by the figures, but not stated |
| F4 | The same table lists 17 tracks. Examples: Les Arcs "Aiguille Rouge" (drop 565, length 1740, competition track 800, braking zone 940, speed 240); Sun Peaks "Headwall" (drop 225, length 650, competition track 450, braking zone 200, speed 180) | same source as F3 | A | rows "FRA Les Arcs", "CAN Sun Peaks" | 2026-12-16 | context only. Every braking zone is at least 150 (units not printed) |
| F5 | "Usually the snow and ski surfaces are partially separated by melt water but, when too much water is present, the contact area and friction increase." Heat is generated by friction and solar radiation, and "the remaining heat generates melt water, which acts as a lubricant." | Colbeck S.C., "The Friction of Snow Skis", Proceedings of the International Snow Science Workshop 1992, pp. 18–27 (author at U.S. Army CRREL), https://arc.lib.montana.edu/snow-science/objects/issw-1992-018-027.pdf | A (research proceedings by a government laboratory scientist; not a journal article) | Abstract, p. 18 | 2026-12-16 | the mechanism |
| F6 | "The rate of heat generation by a ski is μ times the speed times the normal force on the snow." | same source as F5 | A | p. 19, "Sliding mechanisms" | 2026-12-16 | links friction to Unit 9 |
| F7 | Measured coefficients of friction against speed (0–22 m/s) from four studies, plotted between about 0.02 and 0.11. "For snow it is usually found that μ increases at speeds above 5 to 10 m/s." | same source as F5 | A | p. 22, Fig. 4 and the text above it | 2026-12-16 | The range is read off the figure's axis, not printed as numbers. Lab and field data, various snows |
| F8 | "it is likely that both melt-water lubrication and solid-to-solid interaction take place in most cases of skis on snow" | same source as F5 | A | p. 21 | 2026-12-16 | The mechanism is still debated (§11) |
| F9 | "μ is high with either too much water or too little; it is lowest at or just below 0°C." "Under most conditions μ is reasonably independent of load because the contact area increases proportionately." | same source as F5 | A | p. 25, Summary | 2026-12-16 | supports modelling friction as μN with μ fixed |
| F10 | "friction can produce 120 W of heat at 10 m/s", and "a downhill racer typically generates 200 or 300 W of heat under each ski" | same source as F5 | A | p. 25, "Friction adjustments" | 2026-12-16 | optional link to Units 4 and 9 |
| F11 | "Dry friction is assumed for the sliding phases, with a friction angle of 1° for ice and ceramic tracks and 3° for naturally cooled snow tracks." | Jumping Hills Construction Norm 2018 (Implementing Provisions for Art. 411 of the ICR Ski Jumping), H.-H. Gasser, FIS, https://assets.fis-ski.com/f/252177/5ba64e29f2/construction-norm-2018-2.pdf | A | §6.2 Physical Laws, p. 8 | 2026-12-16 | ski-jump inrun tracks. μ = tan(friction angle) gives 0.017 and 0.052: that conversion is ours, not the document's |
| F12 | "The inrun angle γ may not exceed 37°, but it is recommended that it not exceed 35°." For hills with w ≥ 90, γ "should be at least 30°" | same source as F11 | A | §6.4, p. 9 | 2026-12-16 | runner-up |
| F13 | Outrun length: the jumper "travels after U for one second with a mean deceleration force of 0.003*v²"; then "continues with an average deceleration of 4.8 m/s²" until "a speed of 18 m/s is reached"; "At 18 m/s, the jumper performs a side (hockey) stop. For this action the jumper still requires 20 m."; "a ≥ 45 m" | same source as F11 | A | §6.4, p. 10 | 2026-12-16 | FIS's planning steps for jumping-hill outruns, not measurements of speed skiers |
| F14 | "Air resistance and lift coefficients are periodically checked and updated at ski jumping competitions." The program solves the gliding and flight "with the Runge-Kutta algorithm" | same source as F11 | A | §6.2, p. 8 | 2026-12-16 | context: real engineers model air and friction together |
| F15 | Ice inrun tracks shall be modified so that "at least 50 % of the inrun track surface is flat"; "With this change we would have more friction in the track and therefore slightly reduced inrun speed." | Guideline for Inrun track profile, FIS, https://assets.fis-ski.com/f/252177/x/d3dc008ef1/guideline-inrun-track-structure.pdf | A | p. 1 | 2026-12-16 | runner-up; a qualitative link between friction and speed |
| F16 | Wind-tunnel and CFD study of two Norwegian national-team alpine skiers (67 kg and 97 kg); wind speeds "30 ms⁻¹ for participant A and 35 ms⁻¹ for participant B". In a high tuck, arms wide raise drag area by "17% to 21%"; in flight, "a maximum difference in drag area of 64%" between arm postures | Giljarhus K.E.T., Reid R., Liland F.F., Oggiano L., Elfmark O., "Aerodynamic influence of an alpine skier's arms", *Sports Engineering* 25:20 (2022), https://doi.org/10.1007/s12283-022-00385-2 (PDF read at https://rd.springer.com/content/pdf/10.1007%2Fs12283-022-00385-2.pdf) | A | Abstract; §2.1; §2.2; §3.2 | 2026-12-16 | two athletes. CC BY 4.0. Relative values only |
| F17 | "Previous wind tunnel experiments have found the drag area to be independent of wind speed for these high speeds" | same source as F16 | A | §2.2 | 2026-12-16 | supports a constant C_dA in the model |
| F18 | In flight, "Since there is no friction force from the skis, all the resistance is due to aerodynamic drag" | same source as F16 | A | §2 Methods | 2026-12-16 | context for model limits |
| F19 | "The C_DA value for the reference position (at 100%) for the test subject was measured to 0.412 m²". The reference position is "an upright position with both arms to the sides"; the wind tunnel ran at "approximately 20 m/s" | Elfmark O., Bardal L.M., "An Empirical Model of Aerodynamic Drag in Alpine Skiing", *Proceedings* 2(6):310 (2018), MDPI, https://www.mdpi.com/2504-3900/2/6/310 | A (conference proceedings) | §4.1; §2.1 | 2026-12-16 | one test subject. CC BY |
| F20 | CFD of a downhill racer model in a "full tuck position": total drag 27.0 N at 15 m/s and 185.8 N at 40 m/s; racers "often exceed speeds of 120 km/h" | Asai T., Hong S., "Research and Development for a Sports Aerodynamic Analysis System…", *Descente Sports Science* 38:3–9 (2017), https://www.jstage.jst.go.jp/article/descente/38/0/38_3/_article/-char/en | B (peer review not stated) | Abstract | 2026-12-16 | one model. C_dA ≈ 0.20 m² follows only if ρ = 1.2 kg/m³ is assumed (A3) |
| F21 | The head, upper arms, upper legs and thighs are "particular sources of drag" for a tucked downhill skier; the simulation was checked against wind-tunnel tests on a mannequin. Published as Asai, Hong & Ijuin, *European Journal of Physics*, DOI 10.1088/1361-6404/38/2/024002 | University of Tsukuba research news (2017-01-16), https://www.tsukuba.ac.jp/en/research-news/20170116120800.html | B (university news) | article text | 2026-12-16 | the journal article itself wasn't opened |
| F22 | One World Cup forerunner carrying dGNSS in GS, SG and DH races. Median air drag in DH 0.13 body weights and ski–snow friction 0.10 BW; in GS 0.07 BW and 0.20 BW | Gilgien M., Kröll J., Spörri J., Crivelli P., Müller E., "Application of dGNSS in Alpine Ski Racing: Basis for Evaluating Physical Demands and Safety", *Frontiers in Physiology* 9:145 (2018), https://www.frontiersin.org/articles/10.3389/fphys.2018.00145/full | A | Methods; Table 1 ("median ± IQR") | 2026-12-16 | one forerunner. CC BY |
| F23 | Energy dissipated: "23% (EDISS_AIR) and 77% (EDISS_SKI) in GS, 35% … and 65% … in SG and 51% … and 49% … in DH"; friction and drag "were approximately balanced in DH" | same source as F22 | A | Results; Discussion | 2026-12-16 | the evidence for `drag-vs-rolling` |
| F24 | A Cambridge engineering student used wind-tunnel data with the British Speed Ski Team. Equipment changes, including leg fairings ("streamlined shapes fitted around the legs to reduce their drag"), cut drag in the wind tunnel by "as much as 38 per cent" | "The Aerodynamics of Speed Skiing", Department of Engineering, University of Cambridge (2013-03-05), https://www.eng.cam.ac.uk/news/aerodynamics-speed-skiing | B (university news) | article text | 2026-12-16 | context only: speed-ski equipment is designed against drag |

## 6. Modeling assumptions

| # | Assumption | What it simplifies | Why it's reasonable | Based on facts |
|---|---|---|---|---|
| A1 | The skier and their gear are one point mass on a straight slope, skis flat and pointing down the fall line, g = 9.8 m/s² | turning, edging, body flex, a curved track profile | The course's rule is g = 9.8. A speed track is skied straight | F3 |
| A2 | Kinetic snow friction is F_f = μ_k·N with one fixed μ_k for the run | μ really changes with speed, temperature and snow (F7, F9) | μ is roughly independent of load (F9), and FIS's own engineering uses a single friction angle (F11) | F7, F9, F11 |
| A3 | Drag is F_d = ½ρC_dAv², with C_dA fixed for each posture | drag area varies with arms, legs and small posture changes | Drag area is independent of wind speed at these speeds (F17). The tuck value comes from F20 with ρ = 1.2 kg/m³: 2 × 185.8 / (1.2 × 40²) ≈ 0.19 m², and 2 × 27.0 / (1.2 × 15²) = 0.20 m² | F17, F19, F20 |
| A4 | Air density at the fictional high track is about 1.0 kg/m³ | the real density on the day | The kit's NASA atmosphere model (`fluids.js`, used by Glacier to Valley) can give it from the altitude. The author confirms or replaces 1.0 with the kit's value. No density source was opened for this brief | F3 (altitudes) |
| A5 | A resting ski's static friction is modelled with a small μ_s (for example 0.05), labelled simplified | real start-gate conditions | none found: no source for μ_s of a ski or a boot (§11) | F5, F7 (kinetic only) |
| A6 | The sideways skid (hockey stop) on the flat braking zone is a constant deceleration | a real skid's changing force | Uses the scale of FIS's own outrun planning (F13): 18 m/s in 20 m is an average of about 8.1 m/s², our calculation. Labelled simplified, and as jumping-hill planning figures, not speed-skiing data | F13 |
| A7 | Still air, no wind | real wind on the track | keeps drag a function of speed alone | — |
| A8 | The fictional track is longer than a real competition section where needed, so that the terminal speed can be shown | real tracks (670 m competition section at Vars, F3) | The `model-limits` mission then asks whether a real track is long enough | F3, F4 |

**Proposed classroom numbers** (nice values that keep the research's proportions; checked in Node with g = 9.8 and no rounding until the end; the author recomputes every one):

| Quantity | Value | Basis |
|---|---|---|
| skier with gear | 80 kg (W = 784 N) | A1 |
| μ_k on the track | 0.04 | inside F7's range; between F11's 0.017 (ice) and 0.052 (snow) |
| C_dA, tuck / standing tall | 0.20 m² / 0.40 m² | A3 (F20); F19 (0.412 m², rounded) |
| air density | 1.0 kg/m³ | A4 |
| slopes | 10°, 20°, 30°, 40° | F12 and F2 for scale (98% ≈ 44.4°, our conversion) |

Checked while writing:
- **On a 30° slope:** F∥ = 392.0 N, N = 679.0 N, F_f = 27.2 N, and a = 4.56 m/s² with no drag.
- **On a 20° slope:** a = 2.98 m/s².
- **The slope at which a resting ski starts to slide:** with μ = 0.04 it's tan⁻¹ 0.04 ≈ 2.3°.
- **Terminal speed in a tuck:**

  | Slope | Terminal speed |
  |---|---|
  | 10° | 32.4 m/s (117 km/h) |
  | 20° | 48.9 m/s (176 km/h) |
  | 30° | 60.4 m/s (217 km/h) |
  | 40° | 69.3 m/s (249 km/h) |

- **Terminal speed standing tall:** 34.5 m/s at 20°, 42.7 m/s at 30°.
- **Drag against friction:** on 20° in a tuck, drag equals snow friction at about 17 m/s, and above that drag dominates. This matches F23's message that drag matters most in the fastest discipline.
- **Braking zone:** from 25 m/s it takes 65.1 m at 4.8 m/s², and 38.6 m at about 8.1 m/s².

The tuck value at 40° lands close to the real record (F1). That's a coincidence of the chosen numbers, not evidence. The lab must not say that the model predicts records.

## 7. Fictional elements

- **The resort and track:** a speed track at a fictional resort. Reusing "Cinder Peak" from Soft Landings would make it one fictional mountain across the Ski Physics course (§11). Label: "This resort, its speed track and its test day are made up for this lesson. The numbers are classroom numbers based on published research on snow friction and air drag, not measurements of a real track or skier."
- **The test skier and the track crew lead:** neutral names, they/them.
- **Runs, speed traces and drag readings:** generated from the model and labelled simulated.

## 8. Careers

| Career | What they do | Math connection | Source |
|---|---|---|---|
| Materials scientist | "Conduct research on the structures and properties of materials, such as metals, alloys, polymers, and ceramics" | Ski bases are polyethylene, which Colbeck singles out for its low friction (F5 source, p. 26). Measuring μ is materials testing | O*NET OnLine 19-2032.00, Materials Scientists, https://www.onetonline.org/link/summary/19-2032.00 (accessed 2026-12-16) |
| Coach (race coaching and analysis) | "Keep and review paper, computerized, and video records of athlete, team, and opposing team performance" | Race teams study drag and friction with data such as F16 and F22 | O*NET OnLine 27-2022.00, Coaches and Scouts, https://www.onetonline.org/link/summary/27-2022.00 (accessed 2026-12-16) |

## 9. Events and industry examples

Named as context, never as affiliation:
- **FIS speed skiing:** its homologated tracks, such as Vars Chabrière, Les Arcs and Sun Peaks (F3, F4), and the speed records set at Vars (F1, F2).
- **FIS jumping-hill engineering**, which builds snow friction and air resistance into hill design (F11, F14, F15).
- **Wind-tunnel research** with the Norwegian national team (F16) and the British Speed Ski Team (F24), and World Cup force measurements with a forerunner (F22, F23). Name no athletes beyond the record holders in F1 and F2, and give no personal data.

## 10. Required disclaimers

- **On every mission and the artifact:** "This lesson is physics, not instruction or safety advice. Speed skiing happens only on closed, specially prepared tracks, with special equipment and trained crews. Never try to reach a speed, or test a tuck, because of a calculation here."
- **Where μ, the ski base or snow temperature appear:** "These friction values describe research measurements. They aren't wax, tuning or equipment recommendations."
- **Where tuck vs standing tall appears:** "Body position here is about how air drag works, not a technique to try on the slopes."
- **Where the braking zone appears:** "Stopping distances here are modelled. They aren't a guide to how much room anyone needs to stop."
- **Fiction label:** see §7.

## 11. Open questions for the owner

1. **Pick the concept (Gate A):** Glide: Speed Track Test Day (recommended, 24/25), or Inrun (22/25). The plan asks for park and freeride first, and neither is park. A park version of Glide (speed on the inrun to a big-air kicker) would overlap the planned "Kicker Air Time" tool and Units 2 and 5.
2. **"Gravity & Friction Run":** this lab would cover most of that planned Ski Lab tool. Keep the tool separate, or let this lab stand in for it?
3. **One fictional mountain?** Reuse Cinder Peak (Soft Landings) for the speed track?
4. **Ski wording for `skidding` and `braking-distance`:** `content/classes/sport-text.mjs` has none, and the shared wording mentions a locked wheel. Should Ski get its own wording (a site change, outside this brief)?
5. **Not verified:**
   - **Vars's own pages:** the speed-skiing pages (track length "1400 metres", max gradient 98%, average 52.5%, "0 to 200 km/h in less than 6 seconds") returned 404 to automated fetches. These numbers come from search snippets only. The FIS table (F3) gives a total length of 1220, which disagrees with 1400.
   - **FIS's "the fastest non-motorized person" page:** 100.fis-ski.com redirected to fis-ski.com, which returned 404.
   - **The date of Greggio's 248.27 km/h:** search results said 3 April 2026; the article opened doesn't say.
   - **Colbeck (1988, J. Glaciol.):** "film thickness never exceeds about 2 μm in snow skiing", from a search snippet only.
   - **Dissent on meltwater lubrication:** search snippets attribute evidence of solid-to-solid contact at low friction to Tjørstad et al. (arXiv 2212.08524, 2022) and a 2017 *J. Glaciol.* study (no films thicker than 50 nm). The arXiv abstract opened doesn't say this, and the full texts weren't read. F8 already says the mechanism is mixed.
   - **Elfmark et al. 2021 (J. Biomech.):** a low tuck has 23% less drag than a high tuck, and drag area rises 0.8% and 1.2% per degree of torso and thigh angle. Search snippets only.
   - **The Asai, Hong & Ijuin article itself** (*Eur. J. Phys.* 2017): not opened. F20 and F21 rest on the abstract page and the university news.
   - **FIS speed-skiing equipment rules** (suits, helmets, fairings): not looked up.
   - **Static friction of a ski or a boot on snow:** none found. A5 is labelled simplified.
   - **Air density at altitude:** no source opened (A4). Use the kit's NASA model.
   - **The FIS "Standards for the Construction of Jumping Hills" (2012) PDF:** the download wasn't a PDF.
   - **Winch cats (#3):** 1,200 m cables and 4.8 t tractive force (Wikipedia, Tier C); "10,000 pounds of tension" (a press snippet); the manufacturer's manual was seen only through a manualslib copy in search results.
   - **Careers:** O*NET Aerospace Engineers (17-2011.00) was opened, but no task mentions wind tunnels, so it isn't used. No speed-track crew or ski-service job listing was found.
