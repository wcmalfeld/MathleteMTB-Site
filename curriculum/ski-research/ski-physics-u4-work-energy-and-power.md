---
slug: ski-physics-u4-work-energy-and-power
sport: ski
stage: research
status: approved
approved_by: owner
approved_on: 2026-12-17
approval_note: 'Approved in chat (Gate A): "approve all 11 concepts, use Cinder Peak", in answer to the summary listing the recommended concept for each unit. The recommended concept is approved, set at Cinder Peak (the fictional mountain and terrain park of Soft Landings).'
---

# Research brief: Mathlete Ski, Physics Unit 4, Work, Energy, and Power

> Rules: `curriculum/workflow.md` (gates) and `curriculum/source-guidelines.md` (sources, facts vs assumptions), plus `curriculum/ski-research/README.md` (areas, source examples and limits). Written 2026-12-16 from the course plan `product-specs/skiPhysicsCourse.md` §3 (Unit 4 ★, starting concept "Halfpipe: height above the deck from speed at the bottom, pumping, energy lost to friction"; park and freeride first, owner's request of 2026-12-10). The plan's idea is tested here against five other candidates, not assumed.

## 1. Scope

- **Course and unit:** Physics, Unit 4: Work, Energy, and Power (`curriculum/course-map/physics.md`). Ski's unit question (`content/classes/sport-text.mjs`): "Where does a skier's energy come from, and where does it go?"
- **Topics and their skills to exercise:**

| Topic (id) | Skills |
|---|---|
| Work and the Work–Energy Theorem (`phys1.work-energy-theorem`) | `work` (W = Fd cos θ), `sign-of-work` (positive, negative, zero), `work-energy` (W_net = ΔKE to find a speed or a force) |
| Forms of Energy (`phys1.energy-and-gravitation`) | `kinetic-energy`, `potential-energy` (choosing a zero level), `elastic-energy` (½kx²) |
| Conservation of Energy (`phys1.conservation-of-energy`) | `bar-charts`, `conservation`, `energy-losses`, `pumping` (Ski wording: "how a skier's legs can add energy in a halfpipe or over rollers without pushing with poles") |
| Power and Efficiency (`phys1.work-and-power`) | `power` (P = W/t, P = Fv), `climbing-power`, `power-to-weight` (Ski wording: "compare skiers climbing uphill"), `efficiency` |

- **Already covered in this sport by:** nothing yet (all four topics are "nothing yet" for Ski in the course map). MTB covers all four with **Speed Without Pedals** (`learning-lab/speed-without-pedals/`, a dirt pump track and a climb); that's context, not coverage.

## 2. Scenarios to avoid

| Concept | Where | How this brief handles it |
|---|---|---|
| **MTB's pump-track energy ledger** (Speed Without Pedals, MTB U4) | MTB, same unit | The recommended halfpipe also has pumping, so it must not be a pump track on snow. It differs in four physical ways, each one a lesson moment (§4, "How the halfpipe differs"): (1) the walls rise to **vertical** at the coping (F5), so the skier leaves the snow straight up and flies **above the deck**; a pump track keeps the rider on the ground; (2) speed is read from **airtime** (F11), a free-fall measurement MTB never uses; (3) gravity is a deliberate **energy source**: the pipe is pitched at 18° (F1), whereas the pump-track rules say speed must come "not by gravity" (MTB brief F2); (4) the losses are **snow friction** (F15) and the **landing** on the transition, not rolling resistance. Lesson 4 (the climb) echoes MTB's "The Climb", but its data are ski-mountaineering race data, not cycling. |
| Terrain-park landing impact (Soft Landings, Ski U5, used once) | Ski | No EFH, impulse or landing force here. The landing appears only as an **energy loss** (kinetic energy absorbed by the legs and snow), and the lab can point forward to Unit 5. |
| Planned Ski Lab tool "Kicker Air Time" (Slope Physics) and Unit 2 "Landing Zone" (plan) | Ski | Flight is used only to turn a measured airtime into a height above the coping (h = g t²/8, straight up and down). No projectile trajectories, no landing zones. |
| Chairlift profile and capacity (Lift Line, Alg 1 U3, used once) | Ski | Set aside as candidate #3; the lab doesn't use lifts. |
| Ski carving (Carve Lab) | Ski | Not used. |
| Jump trajectories (four MTB labs) | MTB | No jumps or kickers. |

## 3. Candidate applications (at least five)

**Variety rule:** six candidates from four areas (6 terrain parks; 4 racing and events; 5 technique and training data; 3 mountain operations). Three come from the "Not yet used" list: #1 (ski jumping and halfpipe geometry), #4 (snowmaking water and energy use), #6 (ski jumping).

**Pass 1 (quick check, every candidate):**

| # | Application (what the student does) | Area | Skills it exercises | Grounding found in pass 1 | Repetition risk |
|---|---|---|---|---|---|
| 1 | **Halfpipe Energy Ledger:** a park crew's analyst follows one skier through a 22-ft superpipe run: work on the drop-in, speed at the flat, height above the coping from airtime, the energy each hit needs, what snow friction and the landing take, what the 18° pitch and pumping put back; then the hike back up and a ski-mountaineering race for watts | 6 terrain parks; 4 events | all 14: every topic, including `pumping` (named for the halfpipe in Ski's own skill wording) | **Tier A:** FIS World Cup Halfpipe Venue Requirements (wall 6.7 m, pitch 18°, length >150 m); peer-reviewed airtime data (Gorges et al. 2024, 626 tricks); peer-reviewed review naming halfpipe pumping (Turnbull et al. 2011); peer-reviewed ski–snow friction (Wolfsperger et al. 2021) | Halfpipe: not used. Pumping echoes MTB's pump track (§2) |
| 2 | **Skin Track:** read a (fictional) skin-track climb from a ski-mountaineering race: work against gravity, watts, W/kg, efficiency, food energy; compare a sprint and a long race | 4 racing; 5 training data | work, GPE, all of Power and Efficiency; little KE, no elastic, no `pumping`, weak bar charts | **Tier A:** Lasshofer et al. 2021 (simulated race, 532 m gain, 27:15 elite); Kayser & Mariani 2022 (3.1 W/kg climbing, 1,228 m/h); Tier B: NBC Olympics (Olympic sprint ≈70 m gain) | Not used in Ski; mirrors MTB's Lesson 4 (cycling climb) |
| 3 | **Lift Power:** the chairlift does the climbing: GPE per skier, motor power for a full line of chairs, efficiency | 3 mountain ops | GPE, work, power, efficiency | **Tier B only, search results:** Doppelmayr publications (an 800 hp chairlift at Vail; a 3S gondola's 1,450 kW nominal output); Wikipedia (not a source) | Chairlifts used once (Lift Line) |
| 4 | **Snow Budget:** a resort's snowmaking energy: pumping water uphill (mgh), compressor and fan energy per acre-foot, power and efficiency | 3 mountain ops (snowmaking energy: not yet used) | work, GPE, power, efficiency; no KE ledger, no `pumping` | **Tier B, search results only:** a Quebec ski-industry submission to the Régie de l'énergie (≈3,000 kWh/acre-ft); ACEEE conference papers | Not used; but Unit 9 (Thermal) plans snowmaking |
| 5 | **Winch Cat:** a winch-assisted snowcat grooming a steep pitch (or shaping the pipe): rope force × distance, the angle in W = Fd cos θ, gravity's negative work, winch power | 3 mountain ops | work, sign of work, GPE, power; no `pumping`, weak KE | **Tier B, search results only:** PistenBully datasheets (40–45 kN pulling force, 1,050 m rope); the FIS venue document (opened) requires an "HP-preparation machine (with winch)" | Not used |
| 6 | **In-Run:** a ski jumper's in-run: height lost, friction in the track and air drag, takeoff speed | 4 racing (ski jumping: not yet used) | work–energy, conservation, losses, power; no `pumping`, no elastic | **Tier A, search result only:** FIS *Standards for the Construction of Jumping Hills* (not opened); Wolfsperger et al. (friction, opened) | Close to jumps (MTB), Unit 2 and "Kicker Air Time" |

**Scores** (1–5 each):

| # | Math is necessary | Real grounding | Low repetition | Engaging for students | Feasible as an interactive | Total /25 |
|---|---|---|---|---|---|---|
| 1 | 5 | 4 | 4 | 5 | 4 | **22** |
| 2 | 3 | 5 | 4 | 4 | 5 | **21** |
| 5 | 4 | 3 | 5 | 3 | 4 | 19 |
| 6 | 4 | 4 | 3 | 4 | 4 | 19 |
| 3 | 3 | 3 | 3 | 3 | 5 | 17 |
| 4 | 2 | 3 | 5 | 3 | 4 | 17 |

Notes on the scores:
- **#1 grounding 4, not 5:** the pipe's dimensions and the airtimes are Tier A, but the measured airtimes and the pumping description come from **snowboard** studies (F5–F12). The FIS pipe is the same for freestyle skiers (F3), and the physics doesn't depend on the board, but no ski-specific halfpipe dataset was found (§11).
- **#1 low repetition 4:** halfpipes aren't on Ski's used list, but `pumping` repeats MTB's idea; §2 and §4 give the four physical differences.
- **#1 feasibility 4:** `energybars.js` exists; the pipe's cross-section drawing and an airtime-to-height readout are new.
- **#2 math 3:** strong on power, thin on the other three topics.

**Pass 2 (deep sourcing):** #1 and #2. Their facts are in §5. As in MTB's brief, the runner-up's best part becomes the recommendation's fourth lesson, so it isn't lost.

Why each lower-scoring candidate was set aside:
- **#5 Winch Cat:** good W = Fd cos θ practice and not yet used, but only manufacturer data (not opened), no kinetic-energy story, no `pumping`. A snowcat winch could be a single worked example in Lesson 1 if the owner likes it (F3 shows the FIS pipe needs one).
- **#6 In-Run:** the FIS jumping-hill standard wasn't opened, and it sits close to jumps, Unit 2 and the planned "Kicker Air Time" tool.
- **#3 Lift Power:** Tier B only, mostly mgh and power, and chairlifts are Lift Line's scenario.
- **#4 Snow Budget:** the math is mostly unit conversion, the sources are a regulatory filing and conference papers (not opened), and Unit 9 (Thermal) plans snowmaking.

## 4. Recommended application: Halfpipe Energy Ledger

Students join the **park crew of a fictional resort's terrain park** as its energy analyst. The crew is opening a World-Cup-sized superpipe (built to the FIS's published World Cup measurements, F1) and wants a board at the drop-in that answers the question every skier asks: *you drop in 6.7 m and then fly higher than the wall itself, hit after hit, with no poles and no pushing. Where does that energy come from, and where does it go?* Across four lessons the student keeps an **Energy Ledger** for one fictional test skier:

1. **Work (the drop-in).** Gravity does positive work down the wall; the snow's normal force does zero work (always perpendicular to the motion); snow friction always does negative work (cos 180°). W = Fd cos θ on the 18° pitch: gravity's work along 20 m of the pipe's fall line uses θ = 72° between the force and the motion (A6). Then W_net = ΔKE: the speed reaching the flat with friction (A5), or the friction force from a speed change.
2. **Forms of energy.** Kinetic energy at the flat; gravitational energy with a choice of zero (the flat bottom, or the coping and deck, F1–F2), so that height **above the deck** is negative-to-positive and only *changes* matter. Elastic energy ½kx² with a fictional spring (A10; owner choice in §11).
3. **Conservation, losses and pumping.** Energy bar charts for one hit: flat → coping → peak (height above the coping from the measured airtime, F6, F11, A3) → landing → flat. Losses: snow friction (F15) and the kinetic energy the legs and snow absorb on landing (F10, A7). Sources: the drop of about 6 m along the pitch between hits (A6) and the skier's pumping, extending the legs where the transition pushes back hardest (F7, F13, F14, A8). Students balance the ledger for a hit that keeps the same height, and find what the legs must add.
4. **Power and efficiency (the hike, then the skin track).** The pipe's length on its pitch means about 46 m of climbing per hike-up (A12), 10–20 times a training day (F9): watts, W/kg, and food energy at 20% efficiency (F16). Then a real ski-mountaineering race (532 m in about 27 minutes for elite athletes, F18; 3.1 W/kg climbing in a long race, F19): P = mg·v_vertical, power-to-weight, and the measured efficiency on skis (12–17%, F19) against the textbook's 20%.

**How the halfpipe differs from MTB's pump track** (the brief's answer to the "don't move the MTB scenario" rule):

| | MTB pump track (Speed Without Pedals) | Ski halfpipe (this brief) |
|---|---|---|
| Shape | rollers and berms; rider stays on the ground | two walls rising to vertical at the coping (F1, F5); skier flies above the deck |
| Gravity | forbidden as a speed source by the rules ("not by gravity", MTB F2) | the 18° pitch is built in (F1): each hit drops several metres along the fall line (A6) |
| Measuring energy | speed from lap times | height from airtime in free flight (F11) |
| Main losses | rolling resistance (C_rr ≈ 0.02) | snow friction (μ measured 0.023–0.139, F15) and the landing |
| Pumping | push into the backside of rollers | extend the legs as forces rise leaving the transition (F7); crouch on the flat, push up the curve (F14) |
| The climb | an XC race lap (cycling power) | hiking the pipe, and a ski-mountaineering race (F18, F19) |

**Runner-up: Skin Track** (#2), fully sourced (F16–F21). If the owner would rather avoid a second pumping lab, it can be finished as a standalone power lab without new research; `pumping` and `elastic-energy` would then need a short explainer from F7, F13 and F14.

## 5. Verified facts

All accessed 2026-12-16.

| # | Claim (exact, with units) | Source (title, organization, URL) | Tier | Where in the source | Accessed | Scope / limits |
|---|---|---|---|---|---|---|
| F1 | "Measurements for World Cup standard": "Height of walls: 22ft wall = 6.7 meters"; "Pitch of Halfpipe measured through fall line of the flat: 18° ± 1°"; "Length of ridable wall >150 meters"; "Width from coping to coping 19-21m. (tighter if less steep, wider if steeper)"; "Depth of snow in the bottom of the pipe > 50cm"; "Width of decks minimum 8 meters" | *FIS World Cup Halfpipe (HP) Venue Requirements*, International Ski and Snowboard Federation (FIS), https://assets.fis-ski.com/f/252177/83cfe3584c/hp-venue-requirements.pdf | A | p. 1, "Measurements for World Cup standard" | 2026-12-16 | World Cup venues only; the document refers to a separate "Technical Information for Halfpipe Construction" (not opened, §11); undated |
| F2 | "The decks have to be at the same height and length"; "Copings have to be straight and parallel to each other"; "The flat has to have a round shape in order to not create unexpected bumps and changes of pitches"; "The Ideal snow type to use ... is dryer man-made snow" | same source as F1 | A | p. 1, "HP Building principles" | 2026-12-16 | construction principles, used only as context; the lab gives no building advice |
| F3 | Staff and material include "2 snow-cats for around 10-15 days", "1 with HP-preparation machine (with winch)", "A FIS approved 22Ft HP grooming (finishing) machine is required at all WC venues", "1 Experienced HP Shaper", and "Slippers: 15 experienced skiers minimum (ideally 10 skiers and 5 snowboarders)"; music "should be related to Snowboard and Freestyle Skiing" | same source as F1 | A | p. 2 "Preparations – Staff / Material"; p. 2 "Training – Competition"; p. 5 "DJ" | 2026-12-16 | shows the same pipe serves freestyle skiers and snowboarders |
| F4 | "Chief of Halfpipe: Is responsible for all technical aspects and working procedures on the field of play in direct contact with slippers, color crew, maintenance crew"; "Maintenance Crew dedicate in taking specific care of the Hp during all moments" | same source as F1 | A | p. 6, "Job descriptions" | 2026-12-16 | event roles at FIS World Cups |
| F5 | "Competitive 'runs' take around 20-30 seconds and involve 6-8 'hits' where tricks are performed." The rider "drops in" and enters "the eccentric transition (ET) just below the vertical (where the pipe wall is vertical)", crosses the flat, then enters the concentric transition, "aiming to initiate the trick as close to the lip as possible". | Turnbull J., Keogh J.W.L., Kilding A.E., "Strength and Conditioning Considerations for Elite Snowboard Half Pipe", *The Open Sports Medicine Journal* 5:1–11 (2011), Bentham Open (open access), https://benthamopenarchives.com/contents/pdf/TOSMJ/TOSMJ-5-1.pdf | A (peer-reviewed review) | p. 1, "What is snowboard halfpipe?" | 2026-12-16 | snowboard; a review, not a measurement study |
| F6 | The FIS judging criteria quoted in the review: "Amplitude is the distance measured from the lip of the pipe to the rider's center of mass. The amplitude score is derived from the sum of all hits, divided by the number of hits taken." | same source as F5 (quoting the FIS Snowboard Judges Manual 2006–07, ref. 6) | A (secondary quote of a 2006 FIS manual) | p. 3, Fig. 3 "Judging Criteria for Snowboard Halfpipe" | 2026-12-16 | an older snowboard manual quoted by the review; the current FIS wording wasn't opened (§11) |
| F7 | "HP rider amplitude (i.e. jump height) is determined by the vertical velocity of the CoM at take off, which dependant on the horizontal in-run velocity". "To increase propulsive forces into and out of the ET the rider will 'pump' the snow similar to a BMX rider." "'Pumping' involves forceful lower limb extension when ground reaction forces (GRF) increase as the rider exits the ET onto the flat". | same source as F5 | A | p. 5, "Resisting Centripetal Force: Maintaining and Creating Horizontal Velocity" | 2026-12-16 | qualitative description; no numbers |
| F8 | "Halfpipe usually have a fall line gradient of 15-20°" | same source as F5 | A | p. 2, Fig. 1 caption | 2026-12-16 | the PDF text renders the degree sign as "15-200"; read as 15–20° (consistent with F1's 18°) |
| F9 | "an average training day may consist of 10-20 runs down and hikes up the pipe taking place over 2-4 hours"; this "may often be sustained for around 4-5 months" | same source as F5 | A | p. 9, "Seasonal Stamina" | 2026-12-16 | the authors' description of elite snowboard training |
| F10 | "HP riders often attain amplitudes of more than several metres above the lip, so that if landing some distance from the lip, they may fall a distance in excess of 3 metres." An optimal landing is "high on the ET wall" so that "maximum gravitational potential energy is converted to kinetic energy (velocity) of the rider." | same source as F5 | A | p. 6, "Optimal Landing Positions"; p. 5–6 | 2026-12-16 | qualitative; the lab uses it for the landing loss, not for impact forces |
| F11 | "Eight elite snowboard freestyle riders" performed 626 halfpipe tricks; "Riders performed 1–10 hits per run characterized by 1.24 ± 0.19 s (max: 1.91 s ; min: 0.4 s ) airtime." Data were recorded in superpipes at Kitzsteinhorn (Austria) and Laax (Switzerland). | Gorges T., Davidson P., Boeschen M., Hotho A., Merz C., "IMU Airtime Detection in Snowboard Halfpipe: U-Net Deep Learning Approach Outperforms Traditional Threshold Algorithms", *Sensors* 24(21):6773 (2024), MDPI, https://www.mdpi.com/1424-8220/24/21/6773 | A (peer-reviewed, open access) | §3.1 "Subjects"; Table 1 | 2026-12-16 | snowboard; eight riders; airtime measured by IMU |
| F12 | The authors refer to "world-class performances with mean airtimes of 2.1 s" | same source as F11 | A | §5 "Limitations, Applicability, and Outlook" | 2026-12-16 | a cited figure; the original study wasn't read |
| F13 | Skateboard pumping on a halfpipe is modeled mechanically to "derive an optimal control strategy to maximize amplitude by dynamically adjusting the center of mass"; comparison with a skilled and an unskilled skateboarder found the skilled one follows the optimal strategy "more closely". | Kogelbauer F., Koyama S., Callan D.E., Shinomoto S., *Mechanical Optimization of Skateboard Pumping*, arXiv:2312.17671 (v2, 2024), https://arxiv.org/abs/2312.17671 | B (preprint; journal version in §11) | abstract | 2026-12-16 | skateboard, not snow; used only for the qualitative mechanism |
| F14 | The skateboard-pumping research describes "crouching down as the skateboard travels across the flat bit of the halfpipe" and "pushing up from the board during the curved ascent of the ramp"; published in *Physical Review Research*. | "Pumping on a half-pipe: physicists model a skateboarding skill", *Physics World* (IOP Publishing), 9 Aug 2024, https://physicsworld.com/a/pumping-on-a-half-pipe-physicists-model-a-skateboarding-skill/ | B (established science press) | article body | 2026-12-16 | trade-press summary of F13; agrees with F7's snow description |
| F15 | "The friction coefficients for ski (snowboard) ranged from 0.023 ± 0.006 (0.026 ± 0.008) to 0.139 ± 0.018 (0.143 ± 0.017)." Point-mass kinematics of athletes were recorded on more than 200 straight gliding runs with differential GNSS, with air drag and lift from wind-tunnel measurements, on groomed tracks at Davos (Switzerland). | Wolfsperger F., Meyer F., Gilgien M., "The Snow-Friction of Freestyle Skis and Snowboards Predicted From Snow Physical Quantities", *Frontiers in Mechanical Engineering* 7 (2021), doi 10.3389/fmech.2021.728722, https://www.frontiersin.org/journals/mechanical-engineering/articles/10.3389/fmech.2021.728722/full | A (peer-reviewed, open access) | Abstract; Methods ("Test Design") | 2026-12-16 | **freestyle** skis and snowboards gliding straight; not measured in a halfpipe; varies strongly with snow |
| F16 | "Efficiency (Eff) = useful energy or work output / total energy input". Table 7.2 "Efficiency of the Human Body and Mechanical Devices": "Cycling and climbing" 20%; "Electric motor" 98%. | Urone & Hinrichs, *College Physics 2e*, §7.6 "Conservation of Energy", OpenStax (Rice University), https://openstax.org/books/college-physics-2e/pages/7-6-conservation-of-energy | B (open textbook) | "Efficiency"; Table 7.2 | 2026-12-16 | representative textbook values |
| F17 | Table 7.5: "Climbing stairs (116/min)" 685 W; "Approximately 20 kJ of energy are produced for each liter of oxygen consumed, independent of the type of food." | Urone & Hinrichs, *College Physics 2e*, §7.8 "Work, Energy, and Power in Humans", OpenStax, https://openstax.org/books/college-physics-2e/pages/7-8-work-energy-and-power-in-humans | B (open textbook) | Table 7.5; text | 2026-12-16 | metabolic (energy used), not mechanical output |
| F18 (runner-up / Lesson 4) | 21 male ski-mountaineering athletes in two groups (elite and sub-elite) raced a simulated competition with "a length of 2710 m" and "an altitude gain of 532 m"; times "27:15 ± 1:16 min" (elite) and "32:31 ± 2:13 min" (sub-elite); mean VO2 corresponded to "82.5%" of VO2max; the course was "labelled as a red ski run". | Lasshofer M., Seifert J., Wörndle A.-M., Stöggl T., "Physiological Responses and Predictors of Performance in a Simulated Competitive Ski Mountaineering Race", *Journal of Sports Science and Medicine* 20:250–257 (2021), https://jssm.org/jssm-20-250.xml-Fulltext | A (peer-reviewed) | Abstract; Methods; Results | 2026-12-16 | **the abstract gives 523 m, the Methods 532 m** (§11); no power or body mass in the text read |
| F19 (runner-up / Lesson 4) | In the Patrouille des Glaciers (Zermatt to Verbier, "a total distance of 53 km with a cumulated 4,386 m of ascent"), the winning team's athlete #1 (69 kg, about 6 kg of gear) finished in 5 h 35 min; "On average #1 developed 3.1 Watt/kg while climbing on his skis" (amateurs #2 and #3: 2.0 and 1.4 W/kg). Ascent rates on the three main climbs: 1,004, 1,228 and 780 m/h (Table 2). Gross efficiency (IMU mechanical power ÷ metabolic rate) for #1 was mostly 12–17% by climb section (Table 3). | Kayser B., Mariani B., "Exceptional Performance in Competitive Ski Mountaineering: An Inertial Sensor Case Study", *Frontiers in Sports and Active Living* 4:854614 (2022), https://www.frontiersin.org/articles/10.3389/fspor.2022.854614/full | A (peer-reviewed; a 2023 correction exists, §11) | Abstract; Results ("Race Times", "Comparison Between Athletes"); Tables 2–3; Methods | 2026-12-16 | a case study of three athletes; power estimated by a ski-mounted sensor (no formula given) |
| F20 (runner-up) | Ski-mountaineering competitions involve "altitude gains of ~80 m in a sprint, up to ~2,000 m in long individual races" and last "from 30 to 600 min". | Sunde A., Christoffersen F., Johansen J.-M., Støren Ø., "Steeper or Faster? Tactical Dispositions to Minimize Oxygen Cost in Ski Mountaineering", *Frontiers in Sports and Active Living* 3:828389 (2022), https://pmc.ncbi.nlm.nih.gov/articles/PMC8841821/ | A (peer-reviewed) | Introduction | 2026-12-16 | general ranges cited by the authors |
| F21 (runner-up) | The Milan Cortina 2026 ski-mountaineering sprint has heats, semifinals and a final; elevation gain "70 meters (230 feet)"; duration "~2:30-3 minutes". | "What are the official rules for Olympic ski mountaineering?", NBC Olympics, https://www.nbcolympics.com/post/304866 | B (official U.S. Olympic broadcaster; not the IOC or ISMF) | article body | 2026-12-16 | undated page; the IOC and Olympics.com pages timed out (§11) |

## 6. Modeling assumptions

| # | Assumption | What it simplifies | Why it's reasonable | Based on facts |
|---|---|---|---|---|
| A1 | The skier plus skis and boots is one point mass of 75 kg (70 kg + 5 kg) | body motion, skis | Same as Soft Landings (Ski U5), so the park thread stays consistent | — |
| A2 | g = 9.8 m/s²; no air drag in flight | real flight | Course rule; flights last about 1–2 s | F11 |
| A3 | Height above the coping from airtime: the skier leaves the coping moving straight up and lands back at coping height, so h = g t²/8 and the vertical launch speed is g t/2 | the along-pipe speed, landing lower on the wall, the CoM above the boots | Turnbull: amplitude depends on the vertical velocity at takeoff (F7) and is measured lip-to-CoM (F6) | F6, F7, F11 |
| A4 | The pipe's cross-section is two curved transitions rising 6.7 m to vertical at the coping, with a flat between; transition radius is a classroom number | the real shape | F1 gives height and width; F2 a rounded flat; F5 vertical walls; no transition radius was sourced | F1, F2, F5 |
| A5 | Snow friction is a constant μ = 0.05 times the weight's component into the snow, along the path | μ varies with snow; the normal force is larger than mg cos θ in the curved transitions (labelled: the model underestimates friction there) | 0.05 is inside F15's measured range 0.023–0.139 | F15 |
| A6 | Between hits the skier travels about 20 m down the pipe, so the 18° pitch lowers them about 20 × sin 18° ≈ 6.2 m | a real line | 150 m of wall (F1) ÷ about 7 hits (F5's 6–8) ≈ 21 m | F1, F5 |
| A7 | On landing, the kinetic energy of the velocity component into the transition is absorbed by the legs and snow (a loss); the author chooses a fixed loss per hit or computes it from a landing angle | real landings | F10 describes landing high on the wall to keep energy; Unit 5 owns the impact itself | F10 |
| A8 | Pumping is positive work W_pump added by the skier's legs per hit (a number, or force × leg extension), not a body simulation | the mechanics of F13 | F7 and F14 describe the motion; the lesson needs the energy | F7, F13, F14 |
| A9 | Air drag is left out of Lessons 1–2 and lumped into "other losses" in Lesson 3, as a stated share | drag ∝ v² | no drag area was opened (§11) | — |
| A10 | Elastic energy uses a fictional spring with a labelled classroom stiffness (options in §11), never a setting | real equipment stiffness | Ski limits forbid equipment settings; MTB used a fictional coil spring the same way | — |
| A11 | Climb power P = m g v_vertical; body efficiency 20% (textbook) compared with measured 12–17% on skis | friction and the gait | F16, F19 | F16, F18, F19 |
| A12 | The hike back up is the pipe's ridable length on its pitch: 150 m × sin 18° ≈ 46 m of climbing | the real path to the top | from F1; F9 says riders hike the pipe 10–20 times a day | F1, F9 |

**Proposed classroom numbers** (checked in Node 2026-12-16, point mass, g = 9.8; the author recomputes every one):

| Quantity | Value | Basis |
|---|---|---|
| Drop-in, frictionless | 6.7 m → v ≈ 11.46 m/s; mgh ≈ 4,925 J | F1 |
| Drop-in on a quarter-circle wall, μ = 0.05 (normal force taken as mg) | arc ≈ 10.5 m, friction work ≈ 387 J, v ≈ 11.0 m/s | A4, A5 |
| Airtime 1.24 s (F11 mean) | h ≈ 1.88 m above the coping; launch ≈ 6.08 m/s up; speed needed at the flat ≈ 12.97 m/s | A3 |
| Airtime 1.91 s (F11 max) / 2.1 s (F12) | h ≈ 4.47 m / 5.40 m | A3 |
| Classroom hit, airtime 1.2 s | h ≈ 1.76 m; KE needed at the flat ≈ 6,221 J | A3 |
| Pitch drop between hits | 20 m along the pipe → 6.18 m down → 4,543 J (also as W = mg·d·cos 72°) | A6 |
| Friction across one hit (25 m path, μ 0.05, cos 18°) | ≈ 874 J | A5 |
| Hike-up per run | ≈ 46.35 m, ≈ 34,069 J; 10–20 runs ≈ 464–927 m a day; in 8 min ≈ 71 W (≈ 1.0 W/kg for 70 kg) | A12, F9 |
| Skin track (F18 elite) | 532 m in 27:15 → ≈ 0.325 m/s ≈ 1,171 m/h → ≈ 3.19 W/kg (≈ 223 W for 70 kg) | F18, A11 |
| Skin track (F19 fastest climb) | 1,228 m/h → ≈ 3.34 W/kg of body mass climbing alone; compare the paper's 3.1 W/kg average | F19 |
| Food energy for 532 m at 20% (75 kg) | ≈ 1.96 MJ | F16, A11 |
| Fictional spring | k = 20,000 N/m compressed 5 cm → 25 J | A10 |

The ledger is meant to show students that the pitch drop (≈4.5 kJ) is larger than friction (≈0.9 kJ) alone, so something else (landing, drag) must take the rest when heights stay steady; the author sets the loss and pumping numbers so one hit balances.

## 7. Fictional elements

- **The resort, park and pipe:** a fictional terrain park and its 22-ft pipe. Option: reuse Soft Landings' "Cinder Peak Terrain Park" for a park thread (§11). Label: "The park, its pipe, skier and crew are made up for this lesson. The pipe's size follows the FIS's published World Cup measurements; the airtimes come from published research on elite riders."
- **The crew lead** (neutral name, they/them) and **the test skier** (no real athlete's data).
- **The spring** (A10), **the pumping work** (A8), **the landing loss** (A7) and **the hike times**: fictional classroom numbers, labelled.
- **The skin-track file** in Lesson 4: fictional, built to match F18's race (labelled "simplified numbers based on a published study, not a training plan").

## 8. Careers

| Career | What they do | Math connection | Source |
|---|---|---|---|
| Terrain park worker | "plays a hands-on role in the daily setup, maintenance, and safe operation of the terrain parks and halfpipe" | features are built to dimensions (F1); crews keep the pipe consistent | Aspen Skiing Company, "Terrain Park Worker – Winter 25-26" (Snowmass), https://jobs.smartrecruiters.com/AspenSkiingCompany/744000072296923, accessed 2026-12-16 (Tier B; **the listing has expired**, deadline 1 Oct 2025, but the page opens) |
| Chief of Halfpipe; halfpipe shaper; snowcat driver (event roles) | the Chief of Halfpipe "is responsible for all technical aspects ... on the field of play"; World Cup venues need "1 Experienced HP Shaper" and snowcat drivers | building to 6.7 m walls and an 18° pitch | FIS World Cup Halfpipe Venue Requirements (F3, F4), Tier A |
| Exercise physiologist | "Exercise physiologists develop fitness and exercise programs to help people improve their health." | power, W/kg and efficiency (F18, F19 are exercise-physiology studies) | BLS Occupational Outlook Handbook, https://www.bls.gov/ooh/healthcare/exercise-physiologists.htm, accessed 2026-12-16 (Tier A) |

## 9. Events and industry examples

- **FIS World Cup halfpipe** (F1–F4): the venue rules that fix the pipe's size, as context; never as affiliation.
- **Superpipes at Kitzsteinhorn and Laax** (F11): where the airtime data were recorded; named as research venues only.
- **Ski mountaineering:** the Patrouille des Glaciers, Zermatt–Verbier (F19), and the Olympic sprint format at Milan Cortina 2026 (F21, Tier B; the IOC's own pages wouldn't load, §11).
- **Research groups** behind F11, F13, F15, F18, F19: cited as research, not endorsement.

## 10. Required disclaimers

1. **On every mission and the artifact:** "This lesson is physics, not instruction or safety advice. Halfpipes are built and maintained by trained park crews. Never try a drop-in, a height or a trick because of a calculation here."
2. **Numbers:** "The heights and speeds here are model outputs, not targets. The airtimes come from published studies of elite riders."
3. **Fiction:** see §7.
4. **Snowboard data:** "Some of the research here measured snowboarders. The pipe and the physics are the same for skiers."
5. **Spring and power:** "The spring stiffness and power numbers are classroom numbers, not equipment settings or training plans. Skis and bindings are set up by qualified technicians."
6. **Lesson 4:** "Ski mountaineering happens in the mountains. Nothing here is advice about where, when or how to climb; that takes training and avalanche education."

## 11. Open questions for the owner

1. **Pick the concept (Gate A):** Halfpipe Energy Ledger (recommended, with the skin track as Lesson 4) or Skin Track as a standalone power lab.
2. **A second pumping lab?** MTB's Speed Without Pedals already teaches `pumping` on a pump track. §2 and §4 explain why the halfpipe is different physics (vertical walls, flight above the deck, a pitch that adds energy, landing losses). Is that enough difference for you?
3. **Elastic energy:** which fictional spring? Options: (a) a ski in the crew's shop flex bench, labelled "not a setting"; (b) a spring bumper on the crew's gear sled (Soft Landings' sled); (c) the skier's legs modeled as a spring on landing. (b) avoids any equipment-setting reading.
4. **Park name:** reuse Soft Landings' "Cinder Peak Terrain Park" to make a park thread, or a new name?
5. **Kicker Air Time and Unit 2:** this lab uses airtime only to get a height (t → h). OK to keep that, or should flight wait for Unit 2?
6. **Not verified:**
   - **FIS "Technical Information for Halfpipe Construction"** (named in F1's source as the place for "further details"): not found or opened. Transition radius and wall shape stay assumptions (A4).
   - **Current FIS freeski/snowboard halfpipe judging wording** for amplitude: the 2023 judges handbook link returned a non-PDF error and the old snowboard manual link returned an error; F6 is the 2006 wording quoted by a 2011 review. A 2025 FIS judges document that did open covers moguls and aerials only.
   - **Ski-specific halfpipe airtimes:** none found; F11–F12 are snowboard data.
   - **Wolfsperger et al. averages** (about 0.054 ± 0.018 for skis; "winter snow" COFs of about 0.04–0.06; aerodynamic forces dominating at high speed): read only in a fetch summary of the full text, not quoted. Re-check before the spec uses them. The companion paper on air drag in slopestyle in-runs (*J Sci Med Sport* 24(10), 2021) wasn't opened.
   - **The journal version of F13** (*Physical Review Research*, 2024): seen in search results and named by F14, not opened.
   - **F18's elevation gain:** 532 m (Methods) vs 523 m (abstract). The classroom numbers use 532 m; the author should pick one and say so.
   - **F19's correction** (*Front Sports Act Living* 2023, 5:1186995): mentioned on the PMC page, not opened.
   - **The IOC and Olympics.com pages** on ski mountaineering at Milan Cortina 2026 (events, venue at Bormio, results) timed out twice; F21 is the broadcaster's page.
   - **Set-aside candidates' sources** (PistenBully winch datasheets, Doppelmayr lift power, the Quebec snowmaking filing at about 3,000 kWh/acre-ft, the FIS jumping-hill standards) were seen only in search results.
   - **Turnbull Fig. 1** prints "15-200"; read as 15–20° (F8).
   - **Careers:** the Aspen listing has expired; a live park-crew or snowcat-operator listing would be better before the lab ships.
