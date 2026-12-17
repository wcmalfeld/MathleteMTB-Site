---
slug: ski-physics-u7-rotation-torque-and-mechanical-advantage
sport: ski
stage: research
status: approved
approved_by: owner
approved_on: 2026-12-17
approval_note: 'Approved in chat (Gate A): "approve all 11 concepts, use Cinder Peak", in answer to the summary listing the recommended concept for each unit. The recommended concept is approved, set at Cinder Peak (the fictional mountain and terrain park of Soft Landings).'
---

# Research brief: Mathlete Ski, Physics Unit 7, Rotation, Torque, and Mechanical Advantage

> Rules: `curriculum/workflow.md` (gates) and `curriculum/source-guidelines.md` (sources, facts vs assumptions), plus `curriculum/ski-research/README.md` (areas, source examples and limits). Written 2026-12-16, second unit of the Ski Physics course plan (`product-specs/skiPhysicsCourse.md` §3–4: park and freeride first). The plan's starting idea was "Spin Theory: spin rate from airtime, moment of inertia from body shape, conservation of angular momentum; lift drive for torque and gear ratio". Research on it began on 2026-12-10 (plan §4 item 2). This brief finishes it and tests it against six other candidates.

## 1. Scope

- **Course and unit:** Physics, Unit 7: Rotation, Torque, and Mechanical Advantage (`curriculum/course-map/physics.md`). Ski's own unit question (`content/classes/sport-text.mjs`): "How does a skier spin in the air, and how does a lift turn a motor's rotation into cable speed?"
- **Topics and their skills to exercise** (ids shared with MTB; Ski wording from `sport-text.mjs` where it exists):

| Topic (id) | Skills |
|---|---|
| Rotational Motion (`phys1.rotational-kinematics`) | `angle-units` (radians, degrees, revolutions); `angular-speed` (rpm ↔ rev/s ↔ rad/s); `linear-angular` (v = ωr); `angular-acceleration` |
| Torque and Levers (`phys1.torque-and-levers`) | `torque` (τ = rF sin θ); `crank-torque` (Ski wording: how the torque from a pole push changes with the pole's angle); `mechanical-advantage` |
| Gearboxes and Lift Drives (`phys1.rotational-dynamics`) | `gear-ratio` (a gearbox's ratio and mechanical advantage); `drivetrain` (motor → gearbox → bullwheel → cable speed); `wheel-torque` (the torque at the bullwheel and the pull on the cable); `gear-choice` (a lift drive's torque-for-speed trade-off); `angular-velocity` |
| Static Equilibrium (`phys1.static-equilibrium`) | `equilibrium-conditions` (ΣF = 0, Στ = 0); `weight-distribution` (Ski topic text: how a skier's weight is shared along the skis); `pitch-over` (Ski topic text: the torque that tips a skier; the skill line still reads "pitching over") |
| Rotational Inertia and Angular Momentum (`phys1.rotational-inertia`) | `moment-of-inertia`; `rotational-energy`; `angular-momentum` (spinning faster in a tuck); `bike-stability` (Ski wording: evaluate claims about why a skier spins faster when they pull their arms in) |

- **Already covered in this sport by:** nothing yet (course map: "Covered by (Ski): nothing yet" for all five topics). **Context, not coverage:** MTB's Assist Mode (`learning-lab/assist-mode/`, an e-MTB mid-drive motor) covers all five topics for MTB.

## 2. Scenarios to avoid

| Concept | Where it's used | How this brief handles it |
|---|---|---|
| Terrain-park landing impact and **the center of mass in a spin** | Soft Landings (Ski Physics U5), Lesson 4 "Spin Check" | Soft Landings teaches that a spin can't change the center of mass's *path* (`com-in-air`), and its own workbench says "Why a skier spins faster in a tuck is Unit 7 (rotation)" (`learning-lab/soft-landings/logic/workbench.js`). This brief does that other half: the *spin rate*, moment of inertia and angular momentum. No landing impact, no EFH, no center-of-mass path. |
| Chairlift planning: profile, slope, **cable speed and hourly capacity** | Lift Line (Ski Algebra 1 U3) | Lift Line uses cable speed as a linear rate. Here the cable speed is only the *output* of a rotating drive: bullwheel ω and v = ωr, the gearbox, the torque and the rope pull. No tower survey, no slope profile, no capacity. |
| Ski carving: sidecut, edge angle, turn forces | Carve Lab (Ski tool) | Not used. Edge-angle torque was a candidate (#6) and was set aside. |
| Planned Ski Lab tool **"Kicker Air Time"** (Slope Physics) | `js/lab-categories.js`, not built | The recommended concept uses airtime only as an input ("how long is there to spin?"), not as a trajectory lab. The owner may still want them kept apart (§11 Q3). |
| **MTB:** Assist Mode's motor, drivetrain and gears; MTB U7's "Spin Theory" candidate | MTB Physics U7 | Not a move of Assist Mode onto snow: no e-bike, no legal power cap, no pedal stroke. The MTB U7 brief scored its own "Spin Theory" low (16/25) for **no sourced numbers** and because jumps were heavily used on MTB. Ski is different on both counts: Tier A spin data exists for freestyle snow sports (F1–F11), and Ski has only one jump lab. The shared skill ids force a gear topic on both sides; Ski's is a chairlift drive, a big industrial gearbox, not a bike. |

## 3. Candidate applications (at least five)

**Variety rule:** seven candidates from six areas of skiing: terrain parks and freestyle (#1), racing and events (#2), mountain operations (#1, #3, #7), ski and equipment design (#4, #5), technique and coaching data (#6). From the "Not yet used" list: **#3** (grooming) and **#4** (ski length, flex and fit).

**Pass 1 (quick check, every candidate):**

| # | Application (what the student does) | Area | Skills it exercises | Grounding found in pass 1 | Repetition risk |
|---|---|---|---|---|---|
| 1 | **Spin Theory:** the student is a "spin analyst" for a fictional freestyle team. How fast must a skier spin to finish a 1080 in the air they get? Why does tucking speed up a spin, and why do skis slow it? Then the same rotation physics on the park's own chairlift: motor → gearbox → bullwheel → cable, and the torque balance that keeps it at constant speed. The skier's fore-aft balance on the skis is the equilibrium model. | 6 terrain parks; 3 mountain operations | all five topics (park: rotational kinematics, inertia, angular momentum, torque from a pole plant; lift: gears, v = ωr, torque, Στ = 0, angular acceleration at start-up) | **Tier A:** Jiang et al. 2025 (big-air flight times and takeoff moment of inertia); Löfquist & Björklund 2020 (airtime); Mikl 2014 (tuck vs layout inertia); Yeadon 2013 (skis raise the moment of inertia); FIS aerials chart. **Tier B:** two ropeway makers' drive data (bullwheel diameters, torques, gearbox), two lift speed sources | spins touched by Soft Landings (path only); cable speed used by Lift Line (as a rate). New angle in both. |
| 2 | **Triple Twist:** an aerials analyst studies the FIS jump chart: somersaults and twists per jump, kicker heights, airtime, and why equipment limits twisting | 4 racing and events | Rotational Motion; Rotational Inertia (2 of 5 topics) | **Tier A:** FIS Aerial Jump Code and DD chart (2023); FIS "Aerials 101" (kicker heights, hill angles, scoring); Yeadon 2013 (PubMed abstract) | not used; overlaps #1 (which borrows its data) |
| 3 | **Winch Cat:** a grooming analyst models a winch snowcat on a steep pitch: the winch rope's pull, the drum torque, the engine's torque and rpm, the cat's balance on the slope, and the tiller's spin | 3 mountain operations (grooming, **not yet used**) | Torque; Static Equilibrium; Rotational Motion; some Gears (3–4 of 5) | **Tier B only:** PistenBully brochure and data sheet (winch 45 kN / 4.6 t, 11 mm rope, 1,050 m; engine 450 kW, 2,900 N·m at 1,100 rpm) | not used; Rotational Inertia only by stretch |
| 4 | **Swing Weight:** a ski-design analyst compares skis' moments of inertia about the boot (why long, heavy-tipped skis are slow to swing and slow a spin), with the parallel-axis idea | 2 equipment (ski length, **not yet used**) | Rotational Inertia; Rotational Motion | **Tier A:** a 1983 ISBS paper measuring ski moments of inertia, citing Shonle & Nordick (1972) for alpine skis (0.80 and 1.154 kg·m²); ISO 6003 / ASTM F1722 exist (paywalled; not opened) | not used; 1–2 topics; near "ski fit" advice |
| 5 | **Release Torque:** the physics of a binding's release: twisting and forward-lean torques at the boot, τ = rF | 2 equipment | Torque and Levers; Static Equilibrium | **Tier A (existence only):** ISO 8061 / ISO 11088 are paywalled; only search snippets | not used; **breaks the Ski limit** on equipment settings (DIN) |
| 6 | **Stance:** fore-aft balance on skis, the boot as a lever, edge-angle torque | 5 technique and coaching | Static Equilibrium; Torque | **Tier A/B, partial:** boot-flex research found (Petrone et al., Sports Engineering 2023), not read; no stance numbers | not used; reads as technique advice |
| 7 | **Bullwheel:** a lift-maintenance analyst follows the chairlift drive alone: motor, planetary gearbox, bullwheel, rope pull, start-up and stopping | 3 mountain operations | Gears; Rotational Motion; Torque; Equilibrium; Inertia | **Tier B:** the same drive data as #1 (F13–F17) | Lift Line used the lift (new angle: the drive) |

**Scores** (1–5 each):

| # | Math is necessary | Real grounding | Low repetition | Engaging for students | Feasible as an interactive | Total /25 |
|---|---|---|---|---|---|---|
| 1 | 5 | 4 | 4 | 5 | 5 | **23** |
| 2 | 3 | 5 | 5 | 4 | 4 | **21** |
| 3 | 4 | 3 | 5 | 3 | 4 | 19 |
| 4 | 3 | 3 | 5 | 3 | 4 | 18 |
| 5 | 3 | 2 | 5 | 2 | 4 | 16 |
| 6 | 3 | 2 | 5 | 3 | 4 | 17 |
| 7 | 5 | 3 | 3 | 2 | 4 | 17 |

Scoring notes: #1's grounding is 4, not 5, because the lift-drive numbers are Tier B (makers' data) and the skier-balance model has no source (A8). #2 has the best sources but needs only two of the five topics.

**Pass 2 (deep sourcing):** #1 and #2. #2's sources (F1–F5) are also the backbone of #1's park half, so the two share most of §5.

Why each lower-scoring candidate was set aside:
- **#2 Triple Twist** (runner-up): the cleanest Tier A data in the set, and aerials is a real Olympic discipline. But gears, torque and equilibrium have no place in it. Its data lives on inside #1.
- **#3 Winch Cat:** fresh (grooming is unused) and good Tier B data, but nothing Tier A, and moment of inertia and angular momentum would be forced. A strong candidate for a later Unit 8 or Unit 3 tool; its pass-1 facts are kept in §11.
- **#4 Swing Weight:** real measurements exist, but they're old (1972, 1983), the standards are paywalled, and it covers one or two topics. Its idea (skis add moment of inertia) is kept in #1 through Yeadon's finding (F5).
- **#5 Release Torque:** binding torque is a setting a technician makes; the Ski limits rule out anything that looks like DIN advice. ISO 8061 / 11088 could only be cited, not read.
- **#6 Stance:** no numbers found, and "lean like this" is technique advice. A labelled model of it survives in #1 for `weight-distribution` (A8).
- **#7 Bullwheel:** well grounded but a worksheet in costume on its own; it becomes #1's second half.

## 4. Recommended application

**Spin Theory.** The student joins the fictional Cinder Peak freestyle team (§7; the same fictional resort as Soft Landings, if the owner agrees, §11 Q4) as its spin analyst. The central question: *a skier has about two seconds in the air: how fast do they have to spin to finish a 1080, why does pulling in make them spin faster, and what does all that turning have in common with the chairlift that carried them up?* The park half is the "Spin Lab"; the lift half is the "Lift Room", the park chairlift's drive station.

- **Rotational Motion:** spins are named in degrees (720, 1080, 1440: F9), aerials in somersaults and twists (F1, F4). 1080° = 3 rev = 6π rad. Published freestyle airtimes give the time available: "just below 2 seconds" for freeski big air (F11), 2.33–2.64 s for elite snowboard big air (F9). A 1080 in 2.0 s averages 1.5 rev/s = 540°/s = 9.42 rad/s = 90 rpm (model: the whole airtime spent spinning, A3). On the lift: a 5.0 m bullwheel (inside F13's 4.20–5.30 m) driving a cable at 5.0 m/s (F17; up to 6 m/s, F16) turns at ω = v/r = 2.0 rad/s = 19.1 rpm. Ramping the lift from 0 to 5 m/s in a model 10 s is α = 0.2 rad/s².
- **Torque and Levers:** τ = rF sin θ at the drive (rope pull × bullwheel radius) and for a pole plant (Ski skill wording: torque from a pole push at different angles; a labelled model force, A7). Mechanical advantage: the gearbox (A5).
- **Gearboxes and Lift Drives:** a conventional lift drive is a motor plus a "4-stage planetary gearbox" with up to 440 kN·m at the bullwheel and 95% efficiency (F13); the alternative is a slow motor bolted straight to the sheave, no gearbox, 144–630 kN·m (F14, F15). That contrast is exactly `gear-choice`: a fast, low-torque motor needs a big reduction; a slow, high-torque motor needs none. Classroom chain (A5, A6): a 300 kW model load at 5 m/s is a rope-pull difference of 60 kN, so 150 kN·m at the bullwheel (inside F15's range). Through a model 75 : 1 gearbox at 95% (F13), the motor turns at 1,432 rpm with 2,105 N·m.
- **Static Equilibrium:** at constant cable speed the bullwheel is in rotational equilibrium: motor torque = (tight-side tension − slack-side tension) × r, Στ = 0 (`equilibrium-conditions`, A6). For the skier: a standing skier's weight shared between the front and back of the boot sole from Στ = 0 (`weight-distribution`), and how far the center of mass can shift (or how hard a stop can be) before the torques stop balancing (`pitch-over`), as a labelled model (A8).
- **Rotational Inertia and Angular Momentum:** in the air L = Iω is fixed (A2). Gymnasts' and divers' tuck postures have a moment of inertia about 0.46 of their layout value (median, F6), so a tuck spins about 2.2× faster. Skis make it harder: aerials research found the main limit on twisting was "the increased whole body frontal moment of inertia due to the equipment" (F5). Rotational energy ½Iω² *rises* when the skier pulls in (133 J → 290 J in the classroom numbers): the muscles do that work. `bike-stability`, in Ski wording, becomes "evaluate claims about why a skier spins faster when they pull their arms in": students weigh "pulling in adds speed" against L = Iω. Jiang et al. found that elite riders' moment of inertia at *takeoff* rose with harder tricks (F10), a real puzzle for the "tuck = faster" rule that students can explain (more angular momentum is built at takeoff with an extended body).

Why it's the strongest option: it's the unit's own Ski question, it uses real freestyle research for the numbers students care about (airtime, spins, tuck vs layout), and the chairlift half gives the gear and torque topics a genuine Ski machine with published drive specs. It also completes Soft Landings' story (Unit 5 said what a spin can't change; Unit 7 says what it can).

## 5. Verified facts

Access date for every row: 2026-12-16. PDFs were downloaded and their text extracted locally (macOS PDFKit); the rest were read on the page. PubMed was read through NCBI's E-utilities (the PubMed web page requires cookies).

**For #1 Spin Theory and #2 Triple Twist (shared):**

| # | Claim (exact, with units) | Source (title, organization, URL) | Tier | Where in the source | Accessed | Scope / limits |
|---|---|---|---|---|---|---|
| F1 | Each aerials jump has a code and a degree of difficulty (DD), men / women: "Back Full bF 2.300 2.300"; "Back Full-Double Full bFdF 3.525 3.525"; "Back Lay-Tuck-Tuck bLTT 3.200 3.392"; "Back Full-Double Full-Full bFdFF 4.425 4.690"; "Back Full-Triple Full-Double Full bFtFdF 5.775 6.1215" | FIS, *Aerial Jump Code and Degree of Difficulty Chart* (dated 23.06.2023), https://assets.fis-ski.com/f/252177/12a2c25de0/aerial-jump-code-and-degree-of-difficulty-chart_062023.pdf | A | §1 "Jump Code with Degree of Difficulty", pp. 1–2 | 2026-12-16 | the chart names somersault positions (tuck, pike, lay) and twists (Full = one twist, Double Full = two, Triple Full = three) per somersault; numbers of twists are read from the names |
| F2 | "Single kicker (approx. 2.4 m tall): launches skiers up to 6 meters"; "Double kicker (approx. 3.6 m tall): launches skiers up to 9 meters, allowing for more advanced tricks with up to four twists"; triple kicker approx. 4.1 m tall, "sends skiers up to 14–15 meters" | FIS, "Aerials 101: Understanding aerials and aerials mixed team" (17 Feb 2026), https://www.fis-ski.com/freestyle/news/moguls-aerials-2025-26/aerials-101-understanding-aerials-and-aerials-mixed-team | A | "kickers" section | 2026-12-16 | FIS's own explainer; "up to … meters" isn't defined (height above the kicker or the landing?), so it isn't used for a computed airtime (§11) |
| F3 | "Inrun: 70–80 meters long, 22 meters wide, 20–25° slope"; "Landing hill: 25–30 meters long, 22 meters wide, with a steep angle of 36–38°"; athletes do speed checks with radar "to ensure they're within 1 km/h of their target in-run speed" | same source as F2 | A | venue section | 2026-12-16 | context |
| F4 | "Total Score (max 150.0 points) = (Air + Form + Landing, max 30.0) × DD (max 5.0)"; "Air – 20%", "Form – 50%", "Landing – 30%"; The Hurricane is "A triple backflip with five twists: one in the first flip, three in the second, and one in the third" | same source as F2 | A | scoring and "famous jumps" sections | 2026-12-16 | context |
| F5 | "In the aerials event of freestyle skiing, athletes perform three somersaults with up to five twists." Using "a computer simulation model of aerial movement … It was found that 4-6 twists could be produced during three somersaults. The main limiting factor was the increased whole body frontal moment of inertia due to the equipment which restricted the amount of tilt resulting from an asymmetrical arm movement." | Yeadon M.R., "The limits of aerial twisting techniques in the aerials event of freestyle skiing", *J Biomech* 46(5):1008–1013 (2013), doi:10.1016/j.jbiomech.2012.11.029, PMID 23235111. Record: https://pubmed.ncbi.nlm.nih.gov/23235111/ (read through https://eutils.ncbi.nlm.nih.gov/entrez/eutils/efetch.fcgi?db=pubmed&id=23235111&rettype=abstract&retmode=text) | A | abstract | 2026-12-16 | **abstract only**: the full text (Loughborough repository) returned 403; no moment-of-inertia values were read |
| F6 | "While holding a posture the athlete is quasi-rigid, so H ≈ Iyyω"; relative difficulty "τr becomes Iyy/Iyy_Layout". Median τr (Table 2): layout (L) 1.00; pike (P) 0.49; tuck (T) 0.46; tight tuck (TT) 0.34; layout with arms up (LAU) 1.16. Worked example: "if the median τr for a tuck was found to be 0.46 … If for a particular athlete their τr for tuck was 0.51 then their equivalent somersaults for tuck would be 0.46/0.51 = 0.90 … making them 360*(1-0.9) = 36o under-rotated." | Mikl J., "Do some athlete's inertial properties give them a natural advantage when performing pure somersaults?", 32nd International Conference of Biomechanics in Sports (ISBS 2014), https://ojs.ub.uni-konstanz.de/cpa/article/view/6056 (PDF: https://ojs.ub.uni-konstanz.de/cpa/article/view/6056/5536) | A | Introduction; Methods ("Equivalent somersaults"); Table 2, p. 719 | 2026-12-16 | **gymnasts and divers, about the somersault axis, without skis**; ratios, not kg·m² |
| F7 | 34 current divers and gymnasts took part, recruited "through the NSW Institute of Sport"; "Males and females were found to represent distinct sub-populations" | same source as F6 | A | Abstract; Methods, Table 1 | 2026-12-16 | |
| F8 | "Eleven athletes from the Chinese national snowboard team performed multiple backside tricks (720°, 1080°, 1440°, and 1800°) at an outdoor dry slope with airbag landings", measured with "Three-dimensional motion capture" | Jiang L., Chen X., Gao X., Li Y., Gao T., Sun Q., Huo B., "Biomechanical Factors for Enhanced Performance in Snowboard Big Air: Takeoff Phase Analysis Across Trick Difficulties", *Applied Sciences* 15(12):6618 (2025), https://www.mdpi.com/2076-3417/15/12/6618 | A | Abstract | 2026-12-16 | **snowboard**, dry slope, airbag landings |
| F9 | Table 1, Bs 720 / 1080 / 1440 / 1800: flight time 2.33 ± 0.1, 2.47 ± 0.06, 2.58 ± 0.08, 2.64 ± 0.04 s; departure combined velocity 14.7 ± 0.5, 15.3 ± 0.3, 15.9 ± 0.3, 16.4 ± 0.5 m/s; flight height 3.26 ± 0.27, 3.68 ± 0.19, 4.03 ± 0.48, 3.98 ± 0.46 m. "flight time was measured from takeoff to landing" | same source as F8 | A | §2 Methods (definitions); §3.1, Table 1 | 2026-12-16 | |
| F10 | "Contrary to conventional expectations, the moment of inertia during the takeoff phase increased as trick difficulty rose." Table 2, maximum moment of inertia during takeoff: 7.84 ± 1.48, 9.24 ± 0.95, 10.65 ± 1.8, 11.79 ± 1.43 kg·m² (Bs 720 to Bs 1800); minimum 4.81 ± 0.78 down to 4.15 ± 0.29 kg·m² | same source as F8 | A | §3.3, Table 2; §4 Discussion | 2026-12-16 | **takeoff phase, not flight**; the axis wasn't confirmed in the Methods (§11) |
| F11 | Slopestyle athletes' air time was "just below 2 seconds in the present study"; ten male freeskiers each performed "five 180 jumps and five switch 180 jumps"; the tabletop's kicker-to-knuckle distance was 14 m | Löfquist I., Björklund G., "What Magnitude of Force is a Slopestyle Skier Exposed to When Landing a Big Air Jump?", *Int J Exerc Sci* 13(1):1563–1573 (2020), https://pmc.ncbi.nlm.nih.gov/articles/PMC7745909 | A | Discussion; Abstract; Methods ("Big air jump") | 2026-12-16 | the same paper Soft Landings cites; one jump, 180s only |
| F12 | Shonle and Nordick (1972) measured slalom and downhill skis: "For slalom skis the moment of inertia was .80 kg-m 2 and the value of 1.154 kg-m 2 was obtained for the downhil ski." Cross-country skis (no bindings): mean 696.11 ± 50.0 g, I about the center of gravity 0.1794 ± 0.017 kg·m² | Lundin P., Stoner L.J., "Internal [inertial] properties of cross-country ski equipment", 1st International Symposium on Biomechanics in Sports (ISBS 1983), https://ojs.ub.uni-konstanz.de/cpa/article/view/905 (PDF: https://ojs.ub.uni-konstanz.de/cpa/article/view/905/823) | A | p. 373 (introduction); Table 1, p. 375 | 2026-12-16 | the alpine values are a **citation** (Shonle & Nordick, *The Physics Teacher* 10:491–497, 1972; not read); the axis for the alpine values isn't stated |

**For #1's lift half (Tier B, two makers and two lift-speed sources):**

| # | Claim (exact, with units) | Source | Tier | Where | Accessed | Scope / limits |
|---|---|---|---|---|---|---|
| F13 | Overhead (geared) drive: "4-stage planetary gearbox"; "max. drive torque 440 kNm"; "Ø drive bullwheel: 4.20 m to 5.30 m (5-piece)"; "The planetary gearbox achieves an efficiency of 95%"; motor "AC or DC as required, up to 2 motors in series" | LEITNER, DirectDrive and drive-system page, https://www.leitner.com/en/products/ropeway-components/directdrive/ | B | overhead-drive section | 2026-12-16 | one maker's product range; the lab names no brand |
| F14 | DirectDrive: "Maximum torque: 630 kNm"; "Nominal power: 250 kW"; a "permanently excited synchronous motor (DirectDrive) without gearbox" whose "output shaft is connected directly to the sheave" | same source as F13 | B | DirectDrive section | 2026-12-16 | the 630 kN·m and 250 kW are not one operating point (§11) |
| F15 | "DirectDrive is a technology which, instead of a conventional drive chain (geared motor), allows the direct drive of the drive sheave without requiring an intermediate gearbox"; "A wide range made up of 7 sizes with a range of torques from 144 to 630 kNm" | POMA, *DirectDrive product data sheet*, https://www.poma.net/wp-content/uploads/2023/04/DIRECTDRIVE-EN.pdf | B | p. 2, "Description" and "Features & benefits" | 2026-12-16 | a second maker, independent of F13 for the gearless option and the torque scale |
| F16 | Detachable chairlifts: operating speed "up to 6 m/s (21 km/h)"; "up to 4000 persons per hour"; "1–6 seats" | BARTHOLET, "Detachable chairlifts", https://bartholet.swiss/en/ropeway-systems/detachable-chairlifts/ | B | technical data | 2026-12-16 | one maker's maximums |
| F17 | A "Detachable chairlift for 4 persons with canopy": speed "5 m/s", built 2010 | Plose ski area, a lift page (URL slug "sessellift-rossalmpfannspitze"; the lift name wasn't read on the page), https://www.plose.org/en/lift/sessellift-rossalmpfannspitze/ | B | lift data | 2026-12-16 | one resort's lift, context only |

## 6. Modeling assumptions

| # | Assumption | What it simplifies | Why it's reasonable | Based on facts |
|---|---|---|---|---|
| A1 | g = 9.8 m/s²; no air drag | real flight | course rule | blueprint §3 |
| A2 | In the air, the skier's angular momentum about the spin axis is constant (no outside torque from gravity about the center of mass); while a posture is held, L = Iω | twisting-somersault coupling, real 3D rotation | F6's own "H ≈ Iyyω"; the course teaches one axis at a time | F5, F6 |
| A3 | Average spin rate = rotation ÷ airtime, with the whole airtime spent spinning | the real spin-up at takeoff and spot-down before landing | gives the *minimum* average rate; the lab says real spins are faster mid-air | F9, F11 |
| A4 | A **model** skier's moment of inertia: e.g. 12 kg·m² laid out with skis, × 0.46 in a tuck (F6's median ratio), with skis adding a labelled amount (two skis as rods about the body, parallel-axis) | a real body (gymnasts' ratios, not skiers'), the axis, the skis' real mass | F6 gives the ratio, F10 gives the scale for a real freestyle athlete (≈ 4–12 kg·m² at takeoff), F5 and F12 say skis matter | F5, F6, F10, F12 |
| A5 | The lift drive is one motor, one gearbox of a **model** ratio (e.g. 75 : 1, 95% efficient) and one bullwheel of 5.0 m diameter | real multi-stage gearboxes and motor speeds | F13 gives the 4-stage gearbox, 95% and the 4.20–5.30 m range; no published motor speed or overall ratio was found (§11), so the ratio is labelled a model | F13–F15 |
| A6 | At constant speed the bullwheel is in rotational equilibrium: drive torque = (T_tight − T_slack) × r; a **model** power demand (e.g. 300 kW) sets the rope-pull difference through P = ΔT × v | real friction, loading, the return terminal | the standard torque balance; checked that 150 kN·m lies in F15's 144–630 kN·m range | F13, F15, F17 |
| A7 | A pole plant as a **model** push (e.g. 150 N) at a lever arm and angle; τ = rF sin θ | real pole forces | Ski's own skill wording; labelled model, never a technique cue | — |
| A8 | A **model** standing skier: one point mass over a rigid boot sole; weight shared between the heel and toe ends by Στ = 0; "tipping" when the center of mass passes the end of the base, or (a hard stop) a/g = ℓ/H as in MTB's model | real ankles, boot stiffness, skis' length | no Tier A/B stance numbers were found (#6); used only to teach Στ = 0, labelled "a model skier, not a stance" | — |
| A9 | Lift start-up as a constant angular acceleration over a **model** time | real drive ramps | teaches α = Δω/Δt; no published ramp time was read | F17 |

**Proposed classroom numbers** (the author recomputes all of them; checked in Node 2026-12-16):

| Quantity | Value | Basis |
|---|---|---|
| airtime | 2.0 s (freeski, F11), 2.33–2.64 s (snowboard, F9) | F9, F11 |
| spin rates (A3) | 360 in 1.0 s = 1 rev/s = 6.28 rad/s; 1080 in 2.0 s = 1.5 rev/s = 540°/s = 9.42 rad/s = 90 rpm; 1440 in 2.58 s = 9.74 rad/s | F9, F11 |
| model skier (A4) | layout 12 kg·m² → tuck 5.52 kg·m²; 0.75 rev/s (4.71 rad/s) becomes 1.63 rev/s (10.24 rad/s); L = 56.5 kg·m²/s; rotational energy 133 J → 290 J | F6, F10 |
| bullwheel | 5.0 m diameter, cable 5.0 m/s → ω = 2.00 rad/s = 19.1 rpm | F13, F17 |
| gearbox (A5) | 75 : 1 → motor 1,432 rpm; 60 : 1 → 1,146 rpm (a `gear-choice` comparison) | A5 |
| torque (A6) | 300 kW at 5 m/s → ΔT = 60 kN → 150 kN·m at the bullwheel → 2,105 N·m at the motor (95%), 316 kW in | F13, F15 |
| start-up (A9) | 0 → 5 m/s in 10 s → α = 0.20 rad/s² | — |

## 7. Fictional elements

- **The team and resort:** a fictional freestyle team at the fictional Cinder Peak (the resort Soft Landings already uses: "Cinder Peak Terrain Park"), or a new fictional resort if the owner prefers (§11 Q4). Label: "Cinder Peak and its team are made up for this lesson. Spin times and rates come from published freestyle research; the skier's body numbers are a model."
- **The team's coach** (neutral name, they/them) and the student's role as "spin analyst".
- **The park chairlift and its drive:** fictional, built from published makers' ranges (F13–F17). Label: "a fictional lift; the bullwheel size, torque range and speeds are typical published values, not one real lift." No maker is named.
- **The model skier's moment of inertia, pole push and stance** (A4, A7, A8): labelled "model value, not measured, and never a target".

## 8. Careers

| Career | What they do | Math connection | Source |
|---|---|---|---|
| Lift technician | "Diagnose, troubleshoot, and repair mechanical, electrical, hydraulic, control, and structural lift system issues"; "Perform and document scheduled inspections, testing, preventative maintenance, and seasonal service of lift systems"; work "in accordance with ANSI B77" | the drive: gears, torque, rpm | Lutsen Mountains, "Lift Technician (I, II, III-Senior)" job listing, https://www.lutsen.com/employment/lift-technician-1, accessed 2026-12-16 (Tier B; already in Ski `sources.md` via Lift Line) |
| Mechanical engineer | "Perform engineering duties in planning and designing tools, engines, machines, and other mechanically functioning equipment"; "Design test control apparatus or equipment or develop procedures for testing products" | ropeway drives are mechanical engineering | O*NET OnLine 17-2141.00, https://www.onetonline.org/link/summary/17-2141.00, accessed 2026-12-16 (Tier A) |
| Coach (sports) | "Instruct or coach groups or individuals in the fundamentals of sports for the primary purpose of competition"; "Keep and review paper, computerized, and video records of athlete, team, and opposing team performance" | video analysis of spins and airtime | O*NET OnLine 27-2022.00, Coaches and Scouts, https://www.onetonline.org/link/summary/27-2022.00, accessed 2026-12-16 (Tier A; a general profile, not ski-specific) |

Sports biomechanist (the researchers behind F5–F10) is a real role, but no official profile or listing was opened (§11).

## 9. Events and industry examples

- **FIS freestyle aerials** (World Cup and Olympic): the jump chart, kickers and scoring (F1–F4), named as context, never as affiliation.
- **Big air and slopestyle:** the measured airtimes (F9, F11). The Jiang study is snowboard, on a dry slope with airbag landings (F8); the lab says so.
- **Biomechanics research:** Loughborough University's aerial-movement work (F5) and the ISBS proceedings (F6, F12).
- **Ropeway industry:** geared and gearless lift drives (F13–F15) as industry practice. The lab names no maker.

## 10. Required disclaimers

- **On every mission and the artifact:** "This lesson is physics, not coaching. Spin rates and airtimes here are model outputs from published research, never targets. Freestyle tricks are learned with qualified coaches, on features built and inspected by trained park crews; never try a trick because of a calculation here."
- **Lift Room:** "A fictional lift. Real lifts are designed, inspected and maintained by trained lift technicians to standards such as ANSI B77. These numbers are typical published values, not any real lift's settings."
- **Where equipment appears (skis' moment of inertia):** "This is about how mass far from the axis slows a spin. It isn't advice about choosing skis, bindings or settings."
- **Research data:** "The snowboard numbers come from a study on a dry slope with airbag landings; the gymnast and diver ratios aren't measured on skiers."
- **Fiction label:** see §7.

## 11. Open questions for the owner

1. **Pick the concept (Gate A):** Spin Theory (recommended, park spins plus the park chairlift's drive) or Triple Twist (aerials only; strongest sources, but only two of the five topics).
2. **Two halves:** is the park-and-lift pairing right, or should the lift be a short tool and the static-equilibrium topic stay with the skier only? (The lift is where the gear topic's real numbers are.)
3. **"Kicker Air Time":** the recommended concept uses airtime only as an input. Keep the planned Ski Lab tool separate, or let this lab stand in for it?
4. **Continuity with Soft Landings:** reuse Cinder Peak (and its crew), or a new fictional resort?
5. **Snowboard data in a Ski lab:** F8–F10 are snowboard big-air measurements. Use them with the label in §10, or keep to the freeski airtime (F11) and aerials (F1–F5) only?
6. **Ski skill wording:** on `ski/classes/physics/static-equilibrium/` and `…/rotational-inertia/`, `weight-distribution`, `pitch-over`, `moment-of-inertia` and `rotational-energy` still read with bike words ("between the two wheels", "rim", "rolling wheel"). A site wording decision (`sport-text.mjs`), not research; flagged in case the owner wants Ski wording before the spec.
7. **Not verified:**
   - **Yeadon 2013 full text:** the Loughborough repository PDF and record returned 403/202-empty, core.ac.uk returned 403. Only the PubMed abstract (F5) was read; no moment-of-inertia values from it.
   - **Yeadon 1989, "Twisting techniques used in freestyle aerial skiing":** seen only as a search snippet (of six competitors, some started the twist at takeoff, some in the air). Not opened.
   - **Loughborough's freestyle aerial skiing page:** 404 again on 2026-12-16.
   - **Doppelmayr's chairlift brochure** (Sesselbahnen2013_ENG) and its D-Line PDF: the www host didn't resolve and the bare domain timed out. Not read.
   - **France's ropeway regulator (STRMTG) chairlift page:** a search summary said speed "is limited to 6m/s" and most new detachable six-seaters run at 5 m/s. The page returned 403 to the fetch tool and wasn't read.
   - **Motor speed and overall gearbox ratio of a real lift drive:** none found. A5's 75 : 1 is a model.
   - **F13/F14 operating point:** the same page gives DirectDrive "Maximum torque: 630 kNm" and "Nominal power: 250 kW"; together these would mean about 3.8 rpm, which may not be one operating point. Don't combine them in a question.
   - **F2's "up to 14–15 meters":** FIS doesn't say measured from where; not used for a computed airtime.
   - **F10's axis:** the Jiang paper's Methods describe segment inertia "calculated using a multi-step approach"; the axis of the reported whole-body values wasn't confirmed.
   - **Shonle & Nordick (1972):** cited inside F12; the *Physics Teacher* article wasn't read, and its axis isn't stated.
   - **ISO 6003 / ASTM F1722** (ski mass and polar moment of inertia) and **ISO 8061 / ISO 11088** (binding release torques): seen only as search results; iso.org returned 403. Not used.
   - ***The Conversation*** (Netto, Curtin University, 9 Feb 2022): read on 2026-12-10 for the plan; qualitative only (rotation is set before takeoff; tucking changes spin rate). Tier C orientation; not re-read, not in the tables.
   - **Sports biomechanist** as a career: no official profile or listing opened.
   - **Winch Cat leads (candidate #3, read in pass 1, Tier B):** PistenBully 800 brochure (https://www.pistenbully.com/_Resources/Persistent/8/1/6/e/816ed91018abda68e42a3195be88dbee83e5a4aa/260416__PB800-en-web.pdf): winch "constant pulling force of up to 4.6 t", ropes "up to 1,400 meters"; engine "ECE power rating 450 kW/612 metric HP", "Max. torque 2,900 Nm @ 1,100 rpm". PB 600 Polar data sheet (https://www.pistenbully.com/_Resources/Persistent/7/7/1/7/7717940ef3ff72d02d9662034d0c782232008343/Datenblatt_600Polar_EN.pdf): winch "45 kN / 4.6 t", rope 11 mm, 1,050 m, breaking strength 135 kN. Its weight table came through the text extraction garbled, so no vehicle mass is recorded. Kept here in case the owner prefers grooming for a later unit.
