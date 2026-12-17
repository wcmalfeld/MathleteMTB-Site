---
slug: ski-physics-u6-circular-motion-and-gravitation
sport: ski
stage: research
status: approved
approved_by: owner
approved_on: 2026-12-17
approval_note: 'Approved in chat (Gate A): "approve all 11 concepts, use Cinder Peak", in answer to the summary listing the recommended concept for each unit. The recommended concept is approved, set at Cinder Peak (the fictional mountain and terrain park of Soft Landings).'
---

# Research brief: Mathlete Ski, Physics Unit 6, Circular Motion and Gravitation

> Rules: `curriculum/workflow.md` (gates) and `curriculum/source-guidelines.md` (sources, facts vs assumptions), plus `curriculum/ski-research/README.md` (areas, source examples and limits). Written 2026-12-16 for the Ski Physics course (`product-specs/skiPhysicsCourse.md` §3: the plan's starting idea for this unit was "Banked Slalom: carved arcs, banked turns, rollers"). The owner was away; every decision is in §11.

## 1. Scope

- **Course and unit:** Physics, Unit 6: Circular Motion and Gravitation (`curriculum/course-map/physics.md`).
- **Topics and their skills to exercise:**

| Topic (id) | Skills |
|---|---|
| Uniform Circular Motion (`phys1.uniform-circular-motion`) | `period-frequency`, `angular-velocity` (v = ωr), `centripetal-acceleration` (a = v²/r), `speed-and-radius` |
| Flat Turns and Friction (`phys1.flat-turns`) | `centripetal-force` (and what supplies it), `max-speed` (v = √(μgr)), `lean-angle` (tan θ = v²/(rg)) |
| Banked Turns and Berms (`phys1.banked-turns`) | `banking` (the matched bank angle), `design-speed`, `off-design` (what friction does above and below it) |
| Crests and Compressions (`phys1.vertical-circles`) | `crest-normal`, `compression-normal`, `leave-ground` |
| Universal Gravitation (`phys1.gravitation`) | `law-of-gravitation` (F = Gm₁m₂/r²), `surface-gravity`, `inverse-square` |

- **Already covered in Ski by:** nothing yet (the course map lists every topic as a Ski gap). **Context, not coverage:** MTB covers all five topics with Speed by Design (`learning-lab/speed-by-design/`) and three with Berm Lab (`learning-lab/berm-lab/`). The Ski Lab tool **Carve Lab** (`learning-lab/carve-lab/`, Ski → Tuning Bench, not linked to a course) already teaches a = v²/R and lateral g for one carved turn.

## 2. Scenarios to avoid

| Concept | Where it's used | How this brief handles it |
|---|---|---|
| Ski carving: sidecut, turn radius from edge angle (R = Rsc cos θ), the forces of a carved turn | Carve Lab (Ski, used once) | The recommended concept never uses sidecut or edge angle to *make* a radius. Its radii come from the **course** (gate distances set by FIS rules, F1–F4) and from **measured race data** (F5–F10), and its main questions (turn rhythm, why grip alone can't explain a race turn, a speed-course crest, g at a venue) are ones Carve Lab doesn't ask. a = v²/r inevitably appears in both; here it's checked against forces measured on real racers, which Carve Lab doesn't do. |
| Gate Timing Challenge (planned Ski Lab tool, Race Room) | `js/lab-categories.js`, not built | Close in setting (a race course). This brief is about turn *forces and radii*, not timing; §11 asks whether to keep the two distinct. |
| Chairlift profile, cable speed (Lift Line) | Ski, used once | Candidate #4 (bullwheel) would revisit lifts; it was set aside. |
| MTB berms and cornering (Berm Lab; Speed by Design's insloped turns and 35° berm) | MTB | The plan's starting idea, **banked slalom / ski-cross banks and rollers (#2)**, is close to a straight move of Berm Lab and Speed by Design (berms) plus MTB's pump-track rollers (three labs) onto snow. That's why it scores lower on repetition. In the recommended concept a bank appears once, on a ski-cross section, as a labelled model, for the `banked-turns` skills only. |
| MTB Speed by Design's crests and dips | MTB | Speed by Design's crests are slow trail grade reversals (3–8 m/s) where a wheel "goes light". Here the crest is on a **speed course at racing speeds** (F10), where the published research reports jumps; the same physics, a different world and much bigger numbers. |
| MTB Speed by Design's "same trail on Mars" | MTB | Not repeated. Ski's gravitation angle is **g on the mountain itself**: how much weaker g is at a high-altitude venue than at sea level, and at the equator than near the pole (F13, F14), using the inverse square on Earth's own radius. |

## 3. Candidate applications (at least five)

**Variety rule:** six candidates from six areas: racing and events (#1, #2), terrain parks and freestyle (#3; #2 is also a FIS freestyle discipline), mountain operations (#4), snow and mountain science (#5), ski and equipment design (#6). One comes from the "Not yet used" list: #3 (ski jumping and halfpipe geometry).

**Pass 1 (quick check, every candidate):**

| # | Application (what the student does) | Area | Skills it exercises | Grounding found in pass 1 | Repetition risk |
|---|---|---|---|---|---|
| 1 | **Race Hill:** the course analyst for a fictional resort's race week checks a giant slalom set to FIS rules, a super-G crest and a ski-cross bank, then asks whether the venue's altitude changes g | 4 racing and events (with 5 technique data) | all 16 | **Tier A:** FIS ICR Book IV (GS vertical drop, gates, direction changes); four peer-reviewed GS/super-G studies with measured speed, turn radius and forces (Gilgien 2013, 2015, 2021; Spörri 2012, 2016; Bruhin 2020); NIST, NASA and NOAA NGS for g | Carve Lab (used once: a = v²/R); planned Gate Timing Challenge |
| 2 | **Banked Slalom / Ski Cross Course** (the plan's starting idea): design-speed of a ski-cross course's banks, the rollers' crests and dips, the turn radius between them | 4 racing / 6 freestyle (ski cross is a FIS freestyle discipline) | Uniform, Flat, Banked, Crests (not Gravitation) | **Tier A, overall only:** FIS news page (length 800–1200 m, drop 100–250 m, width ≥30 m, gradient 7–11°, "banked turns", up to 100 km/h). **None found** for bank angles, bank radii or roller sizes: the FIS Ski Cross Course Guidelines PDF wouldn't open (§11) | close to MTB Berm Lab, Speed by Design berms and three pump-track roller labs |
| 3 | **Halfpipe transition:** the transition as a circular arc; the push of the snow at the bottom (compression), at the wall, and leaving the lip | 6 terrain parks (halfpipe geometry: not yet used) | Uniform, Crests and Compressions; little for Flat and Banked | **Tier A:** FIS World Cup Halfpipe Venue Requirements (wall 6.7 m / 22 ft, pitch 18° ± 1°, width coping-to-coping 19–21 m, https://assets.fis-ski.com/f/252177/83cfe3584c/hp-venue-requirements.pdf, read 2026-12-16). **None found** for the transition radius (it points to a "Technical Information for Halfpipe Construction" not found) | not used in Ski, but the plan gives **Unit 4 (Energy)** the halfpipe |
| 4 | **Bullwheel:** a chair going around a lift terminal's bullwheel: period, ω, centripetal acceleration | 3 mountain operations | Uniform Circular Motion only | **None found** for bullwheel diameters (Tier C only); maker brochures not read | Lift Line (lifts used once) |
| 5 | **Gravity on the Mountain:** how g changes from the valley to a glacier summit and from the equator to the pole | 1 snow and mountain science | Gravitation only | **Tier A:** NASA Earth fact sheet (g at equator and pole), NOAA NGS free-air gradient 0.3086 mGal/m, NIST G | not used; but one topic of five |
| 6 | **Sidecut and the Race Ski:** how FIS-length sidecuts (30/35/40 m) change a GS turn's radius and force | 2 ski and equipment design | Uniform, Flat | **Tier A:** Spörri et al. 2016 (three sidecut radii, measured force and ski radius) | repeats Carve Lab's sidecut idea; borders on equipment choices (Ski limits) |

**Scores** (1–5 each):

| # | Math is necessary | Real grounding | Low repetition | Engaging for students | Feasible as an interactive | Total /25 |
|---|---|---|---|---|---|---|
| 1 | 5 | 5 | 4 | 4 | 5 | **23** |
| 2 | 4 | 3 | 2 | 5 | 5 | **19** |
| 3 | 3 | 4 | 3 | 5 | 4 | 19 |
| 4 | 2 | 1 | 3 | 2 | 4 | 12 |
| 5 | 2 | 5 | 5 | 2 | 4 | 18 |
| 6 | 3 | 5 | 1 | 3 | 5 | 17 |

**Pass 2 (deep sourcing):** #1 and #2. #2 and #3 tie at 19; #2 goes to pass 2 because it is the plan's own starting idea, so the owner can choose it without new research. #1's facts are F1–F14; #2's are R1–R3.

Why each lower-scoring candidate was set aside:
- **#2 Banked Slalom / Ski Cross** (runner-up): the most fun to watch and the plan's idea, but no bank angle, bank radius or roller size could be sourced, so every number would be an assumption (as MTB's berm rebuild was), and it's the closest to a straight move of MTB's berms and rollers onto snow. It has no gravitation angle. Its best piece (one bank) lives on inside #1.
- **#3 Halfpipe:** a strong park idea with Tier A venue numbers, but no sourced transition radius, it covers two of five topics, and the plan reserves the halfpipe for Unit 4. Recommended instead as Unit 4's lab, where the transition radius can be researched once.
- **#5 Gravity on the Mountain:** excellent Tier A sources, but only one topic. It becomes #1's final lesson.
- **#6 Sidecut:** repeats Carve Lab and edges toward equipment choices.
- **#4 Bullwheel:** one topic, and no source for the key number.

## 4. Recommended application

**Race Hill.** The student is the course analyst for a fictional resort's race week. The central question: *FIS rules fix how a giant slalom is set (gates at least 10 m apart, 11–15% as many direction changes as metres of drop, F1, F2), and researchers have measured what racers feel on courses set that way: about twice their body weight at the middle of a turn (F7, F8). Where does that number come from, and what changes it?* Each topic answers part of it:

- **Uniform Circular Motion:** a World Cup GS racer moves at about 17.75 m/s with gates about 26 m apart (F4, F5); the turn's apex is modelled as an arc of radius about 17–18 m (F7, A2). Students find the centripetal acceleration (about 1.7 g), the angular speed through the arc, and the turn rhythm: measured turns take about 1.4 s each (F9), so a frequency in turns per second and a period for a left-right pair. `speed-and-radius`: a U14 racer at 15 m/s (F9's 54 km/h) on the same arc needs about three-quarters of the acceleration; halving the radius doubles it.
- **Flat Turns and Friction:** on level snow with a skidding ski, only sideways grip (μ, a model value) supplies the inward force, so v_max = √(μgr) gives about 8–9 m/s on an 18 m arc at μ = 0.4–0.5. A racer at 17.5 m/s needs v²/(rg) ≈ 1.7, more than any sliding-grip value. The lean angle for the racer is tan θ = v²/(rg) ≈ 60° from vertical, close to the 67–69° edge angles measured (F7). The model's answer to the mismatch: a carving ski cuts a groove, and the snow pushes on the edge like a tiny bank (A4, labelled a model).
- **Banked Turns and Berms:** that "the snow can push inward" idea, made visible on the race week's ski-cross section: a bank (a model angle, A5) has a design speed √(gr tan θ); students find the matched angle, and whether friction must act up or down the bank for racers slower or faster than design. FIS names banked turns as a feature of ski cross (R1); no bank dimensions are published, so the bank is labelled a model.
- **Crests and Compressions:** a super-G section. Measured super-G entry speeds average about 24 m/s and courses average 2.3 jumps (F10). Over a crest of radius r the normal force is m(g − v²/r), so any crest tighter than v²/g ≈ 59 m at 24 m/s leaves the snow; a compression at the same speed pushes up to about 3 times body weight (A6), in the range measured on super-G (F10: GRF max averaged 2.38 BW, up to 4.43).
- **Universal Gravitation:** g from G and Earth's mass and radius (F12, F13); then, with the inverse square on (R + h), how much weaker g is at a 3000 m glacier start than at sea level (about 0.09%), checked against NOAA's measured free-air gradient (F14); and the equator-to-pole difference (F13, about 0.5%). The verdict, a proper "does it matter?" for an analyst: not for any turn on the course, which is why the lab can use g = 9.8 everywhere.

It's the strongest option because every topic is *required* by one real situation with Tier A sources: the governing body's own course-setting rules and five peer-reviewed studies that measured speed, turn radius, time per turn and force on racers. Students can check their circle model against forces measured on real athletes, which no other candidate allows. It also avoids moving MTB's berms onto snow: the bank is one lesson, honestly labelled.

**Note on the owner's park-and-freeride priority:** racing isn't park or freeride. The plan already lists Unit 6 in its later "carving and mountain" group (§4, item 5), and ski cross (#2) is the closest park-style option; §11 asks.

## 5. Verified facts

Access date for all rows: 2026-12-16. PDFs were downloaded and their text extracted locally (pdf.js) or read through the journal's PubMed Central page.

**For #1, Race Hill:**

| # | Claim (exact, with units) | Source (title, organization, URL) | Tier | Where in the source | Accessed | Scope / limits |
|---|---|---|---|---|---|---|
| F1 | Giant slalom vertical drop: men's courses "250 m - 450 m"; women's "250 m - 400 m"; "For Olympic Winter Games, FIS World Ski Championships and FIS World Cup the minimum vertical drop is 300 m (Women and Men)"; U16–U14 "200 m - 350 m". | *The International Ski Competition Rules (ICR), Book IV, Joint Regulations for Alpine Skiing*, FIS, edition July 2020, https://assets.fis-ski.com/f/252177/bfc1f5fe48/icr_02072020.pdf | A | Art. 901.1.1–901.1.4 (printed p. 97, PDF p. 102) | 2026-12-16 | the July 2020 edition; later editions not checked (§11) |
| F2 | "The gates must be at least 4 m and at most 8 m wide. The distance between the nearest turning poles of two successive gates must not be less than 10 m." The GS is set with "11% - 15% of the vertical drop in meters" as the number of direction changes (U16–U14: 13%–18%). | same source as F1 | A | Art. 901.2.3, 901.2.4 (p. 97) | 2026-12-16 | rule ranges, not a typical course |
| F3 | "The terrain should preferably be undulating and hilly. The competition course should normally have a width of approximately 40 m." "A Giant Slalom consists of a variety of long, medium and short turns. Competitor should be free to choose their own line between the gates." | same source as F1 | A | Art. 902.1 and 903.1.3 (p. 98) | 2026-12-16 | qualitative |
| F4 | Men's World Cup GS, median ± IQR: gate distance 26.24 ± 2.25 m; horizontal gate distance (offset) 7.47 ± 2.93 m; terrain inclination −17.8 ± 7.0°; vertical drop 407 ± 23 m; number of gates 53.8 ± 3.4. Seven GS races (14 runs), 2010/11 and 2011/12, measured with differential GNSS. | Gilgien M., Crivelli P., Spörri J., Kröll J., Müller E., "Characterization of Course and Terrain and Their Effect on Skier Speed in World Cup Alpine Ski Racing", *PLoS ONE* 10(3): e0118119 (2015), https://pmc.ncbi.nlm.nih.gov/articles/PMC4356573 | A | Table 1; Methods | 2026-12-16 | medians and IQRs (not means/SD); a correction was published (PLoS ONE 2015;10(5):e0128899), not read |
| F5 | Skier speed, median ± IQR: GS 17.75 ± 2.30 m/s; super-G 23.82 ± 2.70 m/s; downhill 25.61 ± 4.34 m/s. "Skier speed decreased with increasing steepness of terrain in all disciplines except for downhill." | same source as F4 | A | Table 3; Abstract | 2026-12-16 | one forerunner tracked per race |
| F6 | "The GS course was set on a 26° inclined, water-injected slope with an average gate distance of 27 m and an offset of 8 m"; six European Cup level athletes skied three pairs of skis (sidecut radii 30, 35 and 40 m). | Spörri J., Kröll J., Gilgien M., Müller E., "Sidecut radius and the mechanics of turning: equipment designed to reduce risk of severe traumatic knee injuries in alpine giant slalom ski racing", *Br J Sports Med* 50(1):14–19 (2016), https://pmc.ncbi.nlm.nih.gov/articles/PMC4717421/ | A | Methods, "Measurement protocol and data collection" | 2026-12-16 | one training course |
| F7 | In the main direction-change phase (COM DC II): calculated ground reaction force 2.05 ± 0.12, 2.02 ± 0.10 and 1.91 ± 0.15 N/BW (body weights) for the 30, 35 and 40 m skis; ski turn radius R_Ski 16.70 ± 1.43, 17.06 ± 1.60 and 19.08 ± 1.23 m; edge angle 68.6 ± 2.3°, 68.8 ± 3.1° and 67.2 ± 1.6°. Whole-turn average force: 1.56, 1.55 and 1.52 N/BW. | same source as F6 | A | Table 1 (F_calcGRF); Table 3 (R_Ski, θ_Edge) | 2026-12-16 | the radius is the *ski's* path, not the centre of mass's (A2) |
| F8 | GS course "26 m in vertical direction" with offsets of 12 m and 10 m, on a "constant slope inclination of 27.5°"; centre-of-mass speed v_COM(Turn) 17.63 ± 0.23 and 17.47 ± 0.32 m/s; maximum relative centripetal force F_cp(max) 2.17 ± 0.20 and 2.21 ± 0.19 N/BW. Turn phases were defined from "the first point where R_COM was ≤30 m". | Spörri J., Kröll J., Schwameder H., Schiefermüller C., Müller E., "Course setting and selected biomechanical variables related to injury risk in alpine ski racing: an explorative case study", *Br J Sports Med* 46(15):1072–1077 (2012), https://pmc.ncbi.nlm.nih.gov/articles/PMC3505866 | A | Methods (Data collection); Table 1 | 2026-12-16 | one skier-case study; the paper's labels for which setting is "modified" are inconsistent (§11), so the lab uses the shared range only |
| F9 | GS, medium terrain (13.5°–18.9°): speed U14 54.00 km/h, U21 65.33 km/h, Elite 61.30 km/h; time per turn U14 1.58 s, Elite 1.41 s. Elite gate distances 25.69–26.87 m across flat, medium and steep sections. | Bruhin B. et al., "Giant Slalom: Analysis of Course Setting, Steepness and Performance of Different Age Groups—A Pilot Study", *Front. Sports Act. Living* 2:107 (2020), https://www.frontiersin.org/journals/sports-and-active-living/articles/10.3389/fspor.2020.00107/full | A | Table 4; Table 3; Methods (steepness classes) | 2026-12-16 | a pilot study; GNSS speed and trajectory only, no forces |
| F10 | Super-G (World Cup): entry speed mean 24.16 m/s (SD 2.55); minimal turn radius mean 35.17 m (SD 15.66, range 9.94–128.33 m); maximal ground reaction force mean 2.38 BW (SD 0.57, max 4.43); "Super-G courses also include an average of 2.3 jumps (4.2 for downhill)." | Gilgien M., Crivelli P., Kröll J., Luteberget L.S., Müller E., Spörri J., "Injury prevention in Super-G alpine ski racing through course design", *Scientific Reports* 11:3637 (2021), https://pmc.ncbi.nlm.nih.gov/articles/PMC7878813/ | A | Table 1; Discussion | 2026-12-16 | the forces aren't split into crests and turns |
| F11 | Researchers measure racers' forces with a single differential GNSS: compared with a reference system, offset ± SD "−26 ±152 N for the ground reaction force". A GS course "set with a 27 m gate distance and an offset of 8 m on a 26° incline". | Gilgien M., Spörri J., Chardonnens J., Kröll J., Müller E., "Determination of External Forces in Alpine Skiing Using a Differential Global Navigation Satellite System", *Sensors* 13:9821–9835 (2013), https://infoscience.epfl.ch/record/196875/files/1424-8220-13-8-9821.pdf | A | Abstract; Methods | 2026-12-16 | how the numbers in F7–F10 are measured (context for the careers row) |
| F12 | Newtonian constant of gravitation G = 6.674 30 × 10⁻¹¹ m³ kg⁻¹ s⁻², 2022 CODATA. | NIST, "CODATA Value: Newtonian constant of gravitation", https://physics.nist.gov/cgi-bin/cuu/Value?bg | A | value table | 2026-12-16 | |
| F13 | Earth: mass 5.9722 × 10²⁴ kg; volumetric mean radius 6371.000 km; surface gravity (mean) 9.820 m/s²; surface acceleration at the equator 9.780 m/s² and at the pole 9.832 m/s²; standard gravity 9.80665 m/s² (exact, CODATA 2018). | NASA NSSDC, "Earth Fact Sheet", https://nssdc.gsfc.nasa.gov/planetary/factsheet/earthfact.html | A | bulk parameters; notes | 2026-12-16 | the equator and pole values include Earth's rotation and shape |
| F14 | "a linear (first-order) approximation of the vertical gravity gradient near the surface of the Earth: γ' = 0.3086 mGal/meter", described as "The least precise correction, but one derived from experimental data". | Damiani T.M., "Gravity Disturbances at Altitude and at the Surface" (poster G11A-0908, AGU 2013), NOAA National Geodetic Survey, https://geodesy.noaa.gov/web/science_edu/presentations_archive/files/damiani_agu_2013_v1.pdf | A | §2A, "Linear Free-Air Correction" | 2026-12-16 | 1 mGal = 10⁻⁵ m/s² (unit definition, not stated on the poster); linear approximation only |

**For #2, Banked Slalom / Ski Cross (runner-up, kept for the owner's choice):**

| # | Claim | Source | Tier | Where | Accessed | Scope / limits |
|---|---|---|---|---|---|---|
| R1 | Ski cross course requirements include "a length of 800m-1200m, a vertical drop of between 100m and 250m, and a minimum width of 30m"; "An average downhill gradient of 7°-11° is recommended"; "Banked turns and steep jumps make for spectacular viewing"; skiers reach "speeds of up to 100km/h". | "The appliance of science to Ski Cross", FIS (Inside FIS news, 4 Dec 2024), https://fis-ski.com/inside-fis/news/2024-25/the-appliance-of-science-to-ski-cross | A (governing body's own page) | article body | 2026-12-16 | no bank or roller dimensions |
| R2 | FIS ran "a Ski Cross Assessment Project to evaluate Ski Cross courses" at "Five venues - Alleghe, Innichen, Reiteralm, Veysonnaz and St. Moritz", including "simulations of jumps and turns which calculate the angle and speed of impact with netting". | same source as R1 | A | article body | 2026-12-16 | context |
| R3 | Snowboard cross World Cup venues need "B - net on all banks (around 1500 - 2500 meters – depending on course length and amount of banks)". | FIS, "SBX Venue Requirements", https://assets.fis-ski.com/f/252177/x/54d1265f25/sbx-venue-requirements.pdf | A | safety equipment list | 2026-12-16 | snowboard cross, not ski cross; shows banks are standard features |

## 6. Modeling assumptions

| # | Assumption | What it simplifies | Why it's reasonable | Based on facts |
|---|---|---|---|---|
| A1 | g = 9.8 m/s² on the course (course rule); the gravitation lesson uses G, M and R from the sources | the 0.5% variation with latitude and 0.1% with altitude | the gravitation lesson itself shows the variation is too small to matter for a turn | F12–F14 |
| A2 | The racer is a point mass at steady speed on a circular arc through the turn's apex, radius 18 m (model value) | the real path (radius changes through the turn; the centre of mass runs inside the skis' path) | measured ski radii in the main turn phase are 16.7–19.1 m (F7); research defines the turning phase as radius ≤ 30 m (F8) | F7, F8 |
| A3 | The apex of the turn is treated as on level snow (the slope's pull along the hill is left out of the circle model) | a turn on a 17–27° slope (F4, F6, F8) | isolates the inward force; the measured forces (F7, F8) are then a check, not an exact match. Labelled in the lab | F4, F7 |
| A4 | Two models of what pushes the skier inward: (a) a skidding ski on level snow, sideways grip μ = 0.3–0.5 (**model value**, no source); (b) a carving ski whose edge cuts a groove, so the snow's push acts like a small bank | real ski–snow mechanics (edge penetration, snow strength) | shows why sliding grip alone can't give 1.7 g, which motivates banking; both are labelled models, not findings | F7, F8 (the forces the models must explain) |
| A5 | The ski-cross bank: radius 12 m, bank 30° (**model values**) | real banks (no published geometry) | gives a design speed of about 8.2 m/s, inside ski-cross speeds (R1 up to 100 km/h ≈ 28 m/s at most) so racers run both above and below it | R1 |
| A6 | The super-G crest and compression as circular arcs: crest radius 40 m, compression radius 30 m (**model values**); speeds 18–24 m/s | real terrain | speeds from F10's measured mean (24.16 m/s); radii chosen so the crest's leave-the-snow speed (19.8 m/s) falls inside the speed range | F5, F10 |
| A7 | Racer and gear 80 kg (model value) | real racers | round number for forces | — |
| A8 | The venue altitudes (sea level, 1000 m, 3000 m) and latitudes are model values for a fictional race series | real venues | lets the inverse-square check use round heights | F13, F14 |

**Proposed classroom numbers** (checked with Node on 2026-12-16; the author recomputes every one):

| Quantity | Value | Result |
|---|---|---|
| GS apex | v = 17.5 m/s, r = 18 m | a = 17.0 m/s² ≈ 1.74 g; ω = 0.972 rad/s; one full circle would take 6.46 s (f = 0.155 Hz); lean tan θ = v²/(rg) → 60.1° from vertical; total snow push ≈ 2.0 × weight (compare F7: 1.91–2.05 BW) |
| turn rhythm | 1.41 s per turn (F9) | 0.71 turns/s; one left-right pair ≈ 2.8 s |
| U14 racer | 15 m/s on the same arc | a = 12.5 m/s², 0.735 of the racer's |
| flat-turn grip | μ = 0.3 / 0.4 / 0.5, r = 18 m | v_max = 7.3 / 8.4 / 9.4 m/s |
| ski-cross bank | r = 12 m, 30° | design speed 8.24 m/s; at 6 m/s friction acts up the bank (≈ 0.23 of N); at 10 and 12 m/s down the bank (≈ 0.18 and 0.38 of N) |
| super-G crest | r = 40 m | leaves the snow above 19.8 m/s; at 18 m/s the snow pushes 0.17 × weight; any crest tighter than 58.8 m leaves the snow at 24 m/s |
| super-G compression | r = 30 m, 24 m/s | N ≈ 2.96 × weight (compare F10: GRF max mean 2.38, max 4.43 BW) |
| g on the mountain | from G, M, R: g₀ = 9.820 m/s² | at 1000 m: −0.0031 m/s²; at 3000 m: −0.0092 m/s² (−0.094%); NOAA's 0.3086 mGal/m gives −0.0093 m/s² at 3000 m; twice Earth's radius: 2.46 m/s² (a quarter) |
| latitude check | 9.780 vs 9.832 m/s² (F13) | the bank's design speed changes from 8.232 to 8.253 m/s |

## 7. Fictional elements

- **The resort, its race week, its courses and its race series venues** (names, altitudes, the courses' gates and features) are fictional. Label: "A fictional resort and race week. The course rules come from FIS; the speeds and forces come from published studies of racers, credited where shown."
- **The race director** who asks the question: a neutral name, they/them.
- **The grip value, the bank, the crest and compression radii, the racer's mass and the turn's arc radius** are model values. Label: "model value, not measured, and not a recommendation".
- **The student's role** (the course analyst) is fictional. No real racer's data is shown as an individual's; only the published group averages.

## 8. Careers

| Career | What they do | Math connection | Source |
|---|---|---|---|
| Coaches and Scouts | "Instruct or coach groups or individuals in the fundamentals of sports for the primary purpose of competition." Tasks include "Plan, organize, and conduct practice sessions" and "Explain and enforce safety rules and regulations." | ski coaches set training courses (gates, distances) | O*NET OnLine 27-2022.00, https://www.onetonline.org/link/summary/27-2022.00 (summary, Tasks), accessed 2026-12-16 |
| Geodetic Surveyors | "Measure large areas of the Earth's surface using satellite observations, global navigation satellite systems (GNSS)…"; "Calculate the exact horizontal and vertical position of points on the Earth's surface." | GNSS positioning is how the studies in F4–F11 measured racers' paths and forces; geodesists also model how g changes with height (F14) | O*NET OnLine 17-1022.01, https://www.onetonline.org/link/summary/17-1022.01 (summary, Tasks), accessed 2026-12-16 |

## 9. Events and industry examples

- **FIS** (the International Ski and Snowboard Federation) and its Alpine competition rules (F1–F3), named as the source of the rules, never as a partner.
- **World Cup giant slalom and super-G** as the races the cited studies measured (F4, F5, F10), with research groups at the Norwegian School of Sport Sciences and the University of Salzburg (the authors' affiliations in F11), named as context only.
- **NIST, NASA and NOAA's National Geodetic Survey** as data sources (F12–F14).
- For #2: FIS ski cross and its 2024 course assessment at five venues (R1, R2).

## 10. Required disclaimers

- **Not skiing advice:** "This lab works out what physics says about turns, banks and crests. It isn't advice on how fast to ski or how to turn. Speeds and forces here are modelled or come from studies of elite racers on closed race courses; never use a number here to choose a speed or a line." (Ski limit: no speed or technique advice.)
- **Not course setting or terrain decisions:** "FIS rules are quoted for their physics. Real race courses are set, inspected and approved by qualified officials; this isn't a guide to setting or judging a course." (Ski limit: no terrain decisions.)
- **No equipment settings:** where skis or edges appear: "Nothing here is a recommendation about skis, edges, tuning or bindings."
- **Models labelled:** "The grip value, the bank, the crest and compression radii and the turn's radius are model values, not measurements."
- **Fiction:** see §7.
- **Injury context:** the studies (F6–F10) were done to reduce injuries. If the lesson mentions this, it does so once, calmly, as why engineers measure forces.

## 11. Open questions for the owner

1. **Pick the concept (Gate A):** Race Hill (recommended, 23/25) or Banked Slalom / Ski Cross (the plan's idea, 19/25). Race Hill is racing, not park or freeride; the plan already places Unit 6 in its later group, but if you'd rather keep Ski Physics in the park, Ski Cross is the closest, with every bank and roller number a labelled model.
2. **Gate Timing Challenge:** keep the planned Ski Lab tool separate from this lab (this lab is about forces and radii, not timing)?
3. **Carve Lab:** link to it from the Flat Turns lesson as "where a ski's radius comes from" (as Speed by Design links to Berm Lab), or keep them apart?
4. **The halfpipe:** recommended for Unit 4 (Energy), as the plan says, not here. Its transition radius needs a source either way.
5. **Not verified:**
   - **FIS Ski Cross Course Guidelines** (https://res.cloudinary.com/fis-production/image/upload/v1536920570/fis-prod/assets/Ski_Cross_Course_Guidelines.pdf): the host returned "cloud_name fis-production is disabled". A search snippet says it recommends an average of "11° (± 2°)", a preference for large, shallow banks and "a maximum of 3 bank-type turns per course". **Not verified.**
   - **Alpine Canada SX Course Guideline** (404) and the **FIS SBFSFK ICR** (403 on both the FIS and mirror copies): not read. **Not verified.**
   - **Ski-cross bank angles, radii and roller sizes:** none found in any readable source. **Not verified** (A5 is a model).
   - **Halfpipe transition radius:** the FIS venue requirements refer to "Technical Information for Halfpipe Construction", not found. A Tier C preview article gives an 82–83° wall top. **Not verified.**
   - **Gilgien et al. 2014, *BJSM* 48:742–747** (turn radius and forces by discipline, World Cup): the repository host (nih.brage.unit.no) didn't resolve; abstract-level summaries say turn forces were largest in GS. **Not verified.**
   - **The ICR edition:** the July 2020 edition of Book IV was read; newer editions (and the 2026 Precisions) weren't checked for changes to Art. 901.
   - **The Spörri 2012 labels:** its Methods and Results disagree about which of the 26/10 m and 26/12 m settings was the modified one; the lab should quote only the shared speed and force range (F8).
   - **The PLoS ONE correction** to F4–F5 (e0128899) wasn't read.
   - **Carving as a self-cut bank (A4b):** a standard way to explain carving, but no source was read that states it; kept as a labelled model.
   - **Bullwheel diameters** (candidate #4): no Tier A or B figure found.
   - **A real venue's altitude** (for example a glacier World Cup opener): not sourced; A8 uses model altitudes.
