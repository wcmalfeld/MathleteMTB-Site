---
slug: physics-u6-circular-motion-and-gravitation
sport: mtb
stage: research
status: approved
approved_by: owner
approved_on: 2026-12-12
approval_note: 'Gate A 2026-12-12: "approve Speed by Design"'
---

# Research brief: Mathlete MTB, Physics Unit 6, Circular Motion and Gravitation

> Rules: `curriculum/workflow.md` (gates) and `curriculum/source-guidelines.md` (sources, facts vs assumptions), plus `curriculum/mtb-research/README.md` (areas, source examples, limits). Fill every section. Write "none found" rather than guessing.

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

- **Already covered in MTB by:** **Berm Lab** (`learning-lab/berm-lab/`), an existing single-page cornering simulator, covers Uniform Circular Motion (its home topic), Flat Turns and Banked Turns. **Crests and Compressions** and **Universal Gravitation** are MTB gaps. The physics blueprint (`product-specs/physicsCourseBlueprint.md`, D7) already decided that Berm Lab becomes a tool inside the Unit 6 lab rather than being rebuilt from nothing, as Jump Lab did for Unit 2. This brief therefore designs the unit **around** Berm Lab. Whether the new lab links out to it or rebuilds it on the mission shell is an open question (§11, Q2).
- **Context, not coverage:** Mathlete Ski has nothing for this unit yet.

## 2. Scenarios to avoid

From `mtb-research/used-concepts.md` and `lesson-library/index.md`:

| Concept | Status | How this brief handles it |
|---|---|---|
| Berms and cornering (Berm Lab) | used once | A cornering unit can't avoid corners, so this is stated openly. The angle here is new: corners and dips as a **public trail designer's speed controls**, read from land agencies' published design rules (turn radii, inslopes, grade reversals), not a bike-park berm sandbox. Berm Lab is reused as the cornering tool (blueprint D7) rather than repeated. |
| Pump tracks and rollers (Pump Track Profile Lab, Pump Track Architect, Speed Without Pedals) | **heavily used** | The recommended candidate uses no pump track. Its crests and compressions are **grade reversals and rolling grade dips** on a descending trail, which land agencies build to shed water (F7–F9). The runner-up (#2) would use a pump-track berm, which is why it scores lower on repetition. |
| Bike parks, trail crews and building features (Dream Line, Bike Park Blueprint, Uplift, Trail Builder) | **heavily used** | Nothing is built here. The student **checks** a proposed trail's curves against physics; no construction amounts, no budgets, no crew. It also carries the MTB limit: no construction advice (§10). |
| Trail drainage (Runoff) | used once | Runoff used a drain dip as a volume problem (cross-sections). Here the dip is the **curve a rider rolls over**, for the normal force, not its earthwork. |
| Jump trajectories (four labs) | **heavily used** | Not used. `leave-ground` is about a wheel going light over a crest, not a jump. |
| Wheels (Wheel Bench) | used once | Wheel Bench did circumference and rollout (Geometry). Here the wheel only supplies one rotation-speed calculation (v = ωr), a "not yet used" angle (rotation speed). |

## 3. Candidate applications (at least five)

**Variety rule:** six candidates from five areas: trail building and maintenance (#1), parks and operations (#2, #4), components and mechanics (#3), racing and events (#5) and the industry and careers (#6, aerospace). Two come from the "Not yet used" list: #3 (wheels: rotation speed) and #4 (lift and shuttle logistics).

**Pass 1 (quick check, every candidate):**

| # | Application (what the student does) | Area | Skills it exercises | Grounding found in pass 1 | Repetition risk |
|---|---|---|---|---|---|
| 1 | **Speed by Design:** as an analyst for a (fictional) state-park trail team, check a proposed descending trail's curves with physics. The turns' radii come from published minimums, its insloped turns from published inslopes, and its grade reversals from the Forest Service notebook. Find the speed each turn allows on flat ground and with inslope, how much lighter and heavier riders get over each crest and dip, and how the same trail would ride on Mars. | trail building and maintenance | all 16: every topic | **Tier A:** California State Parks Trails Handbook ch. 6 (minimum radii; designing to reduce speed; drain dips); USFS *Trail Construction and Maintenance Notebook* (turn radii; grade reversals; rolling grade dips; insloped turns "to keep up enough speed"); NASA fact sheets; NIST's G. IMBA Canada's turn guidance (Tier A per the MTB README). **None found** for a dirt tire's grip coefficient. | berms used once (new angle); trail building heavy (but nothing is built) |
| 2 | **Berm Lab rebuilt** (the blueprint's signature lab): a bike-park berm sandbox with radius, speed, bank and surface, plus a crest-and-compression profile and a Moon/Mars comparison; artifact a Berm Spec | parks and operations | all 16 | **Tier A:** UCI Pump Track Guide (turn height minimum, roller heights; no berm angles or radii, "not built to any particular standard"); NASA fact sheets. Berm Lab's existing numbers aren't recorded as sourced in `sources.md`. | berms used once (this would repeat Berm Lab); pump tracks heavy |
| 3 | **Wheel at Speed:** a wheel's spin at riding speed: revolutions per second, angular speed, the tread's centripetal acceleration, a brake rotor's | components and mechanics (wheels: rotation speed, not yet used) | Uniform Circular Motion only | **Tier B:** Michelin and Garmin on 29er size and circumference (Wheel Bench's sources) | new; covers 1 topic of 5 |
| 4 | **Lift Line:** the chairlift's bullwheel at a bike park: rope speed, the chair's turn around the bullwheel, period and centripetal acceleration | parks and operations (lift and shuttle logistics, not yet used) | Uniform Circular Motion only | **Tier B only:** a lift maker's "operating speed up to 6 m/s"; **none found** for bullwheel diameters | new; covers 1 topic |
| 5 | **Worlds Berm:** the UCI Pump Track World Championships' berms and rollers: a 130 cm turn, rollers 30–80 cm, a real lap speed | racing and events | Banked Turns, Crests and Compressions, Uniform Circular Motion | **Tier A:** UCI Pump Track Guide; UCI results (both already used by Speed Without Pedals) | pump tracks heavily used, and the last lab used this exact track data |
| 6 | **Moon Ride:** the Apollo Lunar Roving Vehicle cornering and bouncing at low g, against a mountain bike on Earth | the industry and careers (aerospace engineering) | Gravitation; Flat Turns; Crests (leaving the ground at low g) | **Tier A:** NASA LRV handbook (turning radius 3.1 m / 6.2 m) and NASA's LRV page (81.8 cm wheels); top speeds only on Wikipedia (Tier C) | new; but it isn't mountain biking |

**Scores** (1–5 each):

| # | Math is necessary | Real grounding | Low repetition | Engaging for students | Feasible as an interactive | Total /25 |
|---|---|---|---|---|---|---|
| 1 | 5 | 4 | 4 | 4 | 5 | **22** |
| 2 | 5 | 3 | 2 | 4 | 5 | **19** |
| 3 | 3 | 3 | 4 | 3 | 4 | 17 |
| 4 | 2 | 3 | 5 | 2 | 4 | 16 |
| 5 | 4 | 4 | 1 | 4 | 5 | 18 |
| 6 | 3 | 5 | 5 | 2 | 4 | 19 |

**Pass 2 (deep sourcing):** #1 and #2. #2 and #6 tie at 19; #2 goes to pass 2 because it is the blueprint's own plan, so the owner can choose it without new research. #1's facts are F1–F17; #2's extra facts are R1–R2.

Why each lower-scoring candidate was set aside:
- **#2 Berm Lab rebuilt** (runner-up): the blueprint's plan, and it would be a good lab, but it repeats Berm Lab's own scenario, and there's no Tier A source for a bike-park berm's angle or radius (the UCI says tracks follow no standard, R1). Its numbers would all be assumptions.
- **#6 Moon Ride:** fine NASA sources and a fresh idea, but it isn't mountain biking, and its speeds rest on Wikipedia. The Moon and Mars still appear in #1, as the gravitation "what if".
- **#5 Worlds Berm:** the same track data Speed Without Pedals (the previous unit) just used.
- **#3 Wheel at Speed** and **#4 Lift Line:** one topic each. #3's wheel survives inside #1 as one `angular-velocity` example.

## 4. Recommended application

**Speed by Design.** The student joins a fictional state-park trail team as its physics analyst, reviewing a proposed descending mountain-bike trail before it's built. The central question: *land agencies publish minimum turn radii, inslopes and grade reversals for mountain-bike trails, and say those features are there to manage riders' speed (F1, F2). What speed does each feature actually allow, and why?* Every topic is needed to answer it.

- **Uniform Circular Motion:** a rider on a switchback of radius 2.4 m (8 ft, the California minimum, F3) at a steady speed has a period, a frequency and an angular speed for the turn, and a centripetal acceleration toward the turn's center; the same speed through a 5 m climbing turn (F4) needs far less. The wheel itself (a 29er, 2.326 m around, F13) spins at a rate found with v = ωr. `speed-and-radius`: doubling speed quadruples the acceleration; doubling radius halves it.
- **Flat Turns and Friction:** on a flat turn, only tire friction supplies the inward force. With a modelled grip (A2), v_max = √(μgr) gives each published radius a speed limit. This is the physics behind designing turns to slow riders (F1, F2). Lean angle from tan θ = v²/(rg).
- **Banked Turns and Berms:** a published inslope of 6–9% (F6) gives a bank angle of about 3–5°, so the matched (design) speed for a switchback is slow, and friction does almost all the work. A bigger bike-park-style berm (Berm Lab, the reused tool; a modelled angle, A4) shows the design speed rising, and what friction must do above and below it. Sources say insloped turns let riders "keep up enough speed for control" (F5) and "carry momentum" (F10).
- **Crests and Compressions:** the Forest Service's grade reversals reverse the trail's grade for 3–5 m before it "rolls" back over (F7), and its rolling grade dips have a long ramp (F8). Modelled as arcs (A5), each crest makes the normal force N = mg − mv²/r (lighter) and each dip N = mg + mv²/r (heavier), and a rider's wheels go light at v = √(gr). California's handbook asks for drain dips without "abrupt grade changes" (F9): a tighter curve makes riders go light at a lower speed.
- **Universal Gravitation:** g on Earth from G, Earth's mass and radius (F14, F15), then on the Moon and Mars (F16, F17). Every speed limit in the review has g under a square root, so the same trail on Mars allows √0.38 ≈ 0.62 times each speed. The inverse square: twice as far from a planet's center, a quarter of the pull.

It's the strongest option because every topic is *required* by the same real document set. Land agencies' published radii, inslopes and grade reversals are Tier A, and the question (why do designers bend and dip trails to manage speed?) is one riders feel on every descent. It reuses Berm Lab as the blueprint asks, and adds the two missing topics.

## 5. Verified facts

Access date for all rows: 2026-12-12. The two PDFs (California State Parks chapter 6, UCI Pump Track Guide) were read from their full text, extracted locally.

**For #1, Speed by Design:**

| # | Claim (exact, with units) | Source (title, organization, URL) | Tier | Where in the source | Accessed | Scope / limits |
|---|---|---|---|---|---|---|
| F1 | "an important element in mountain bike trail design is reducing the speed of cyclists. High rates of speed can lead to increased user conflicts (even with other cyclists), safety issues, resource degradation, and trail sustainability issues." The listed techniques include "Increasing trail sinuosity", "Reducing tread width" and "Avoiding flat ground". | *California State Parks Trails Handbook*, Chapter 6, "Mountain Bike Trail Design", California Department of Parks and Recreation, https://www.parks.ca.gov/pages/1324/files/Chapter%206%20-%20Mountain%20Bike%20Trail%20Design.FINAL.02.04.19.pdf | A | §6.3.3, "Trail Layout and Tread Construction" (PDF page 5) | 2026-12-12 | one state agency's handbook; the printed date wasn't read (the file's metadata says 2019) |
| F2 | Riders on straight segments "will accelerate through that segment. When they come to the end of that segment and encounter a curve in the trail … they will apply their brakes hard. This braking action causes the bike to go into a skid." Repeated skids leave "an entrenched trail tread … with a berm on the outside edge." | same source as F1 | A | §6.3.3.2, "Reducing Long Sight Lines" (PDF page 6) | 2026-12-12 | qualitative |
| F3 | "The minimum radius of a switchback is 8 feet and a climbing turn is 6 feet." "The grade of the upper and lower legs of the turn should not exceed 12%". | same source as F1 | A | §6.3.6, "Switchbacks and Climbing Turns" (p. 6-13) | 2026-12-12 | minimums for California State Parks trails |
| F4 | Climbing turns: "a wider radius turn of 4 to 6 meters (13 to 20 feet) is relatively easy to construct"; they "work best when built on slopes of 15 percent or less." Switchbacks: "The turn can be a smooth radius ranging from 1.5 to 3 meters (5 to 10 feet)"; "The turn platform is nearly flat, reaching no more than a 5-percent grade." | *Trail Construction and Maintenance Notebook* (0723-2806-MTDC), USDA Forest Service, https://www.fs.usda.gov/t-d/pubs/htmlpubs/htm07232806/page12.htm | A | "Climbing Turns"; "Switchbacks" | 2026-12-12 | the HTML edition's printed year wasn't found on the page; a 2025 edition exists (§11) |
| F5 | "Trails that serve off-highway-vehicle traffic often use insloped, or banked turns so that riders can keep up enough speed for control." "Climbing turns are also easier than switchbacks for packstock and bikes to negotiate." | same source as F4 | A | "Climbing Turns" | 2026-12-12 | the insloped sentence is about off-highway vehicles, not bikes; quoted that way |
| F6 | A switchberm: "the turn is on a nearly level platform and slightly bermed (insloped 6%-9%)"; "the turning diameter is between 14 feet and 18 feet depending on width of trail, sideslope and intended users"; the leg above the turn "is a gentle grade, keeping speeds in check for descending riders (5%-8%)." "Bike park turns, and turns designed for one-way bike traffic with higher speeds" allow "a much bigger turning radius with a diameter of 22 feet or more." | "Advanced trail building: introducing the switchberm", IMBA Canada (2016-12-29), https://imbacanada.com/advanced-trail-building-introducing-the-switchberm/ | A | article body | 2026-12-12 | one builder's method published by IMBA Canada; diameters, not radii (14–18 ft diameter = 7–9 ft radius; 22 ft = 11 ft radius) |
| F7 | Grade reversals: "The grade of the trail is reversed for about 3 to 5 meters (10 to 15 feet), then 'rolled' back over to resume the descent. Grade reversals should be placed frequently, about every 6 to 15 meters (20 to 50 feet)." | *Trail Construction and Maintenance Notebook* (0723-2806-MTDC), USDA Forest Service, https://www.fs.usda.gov/t-d/pubs/htmlpubs/htm07232806/page06.htm | A | "Grade Reversals" | 2026-12-12 | lengths only; no curve radius is given |
| F8 | "A rolling grade dip is a knick with a long ramp about 4 1/2 meters (15 feet) built on its downhill side." For a trail descending at 7 percent: "A short climb of 3 to 5 meters (10 to 20 feet) at 3 percent", then "A return to the descent." | same source as F7 | A | "Rolling Grade Dips" | 2026-12-12 | the figure's labels (a 3–6 m ramp) differ from the text (§11) |
| F9 | Drain dips, "also known as grade reversals", "must be designed and constructed to avoid abrupt grade changes that can lead to increased mechanical wear, tread degredation, and soil erosion." | same source as F1 | A | §6.3.5, "Trail Drainage" (p. 6-12) | 2026-12-12 | the reason given is wear and erosion, not rider physics; the lab adds the physics as its own model (A5) |
| F10 | "Insloped turns, usually called berms by mountain bikers, help riders carry momentum through corners." "The faster a rider enters the corner, the taller, longer, and wider the berm should be." "A series of two or three insloped turns, also known as berms, work well to slow riders smoothly". | "Building Excellent Downhill Trails" (15 Tips For Building Excellent Downhill Trails), IMBA Canada (2018-09-20), https://imbacanada.com/?p=74696 | A | tips on berms | 2026-12-12 | qualitative; written for downhill trails |
| F11 | Inside turns are concave, where "the hillside helps keep the rider on the trail by providing a berm"; ups and downs "help manage rider speed". | "Build Twists and Turns", IMBA Canada (2018-09-25), https://imbacanada.com/build-twists-and-turns/ | A | article body | 2026-12-12 | qualitative |
| F12 | Downhill-trail tips: "Design short uphill sections of about 20 to 100 feet in length every several hundred feet". | same source as F10 | A | tips list | 2026-12-12 | downhill trails |
| F13 | A 29er's rim has a "622mm bead seat diameter"; "29 inches is the overall diameter including the tire." A speed sensor's chart gives 2,326 mm for a 29 × 2.3 tire (Wheel Bench's F1 and F3). | Michelin, "Bike Tire Sizes explained", https://www.michelinman.com/bicycle/bicycle-tips-and-advice/bike-tire-basics/bike-tire-sizes; Garmin, Edge 830 Owner's Manual, "Wheel Size and Circumference", https://www8.garmin.com/manuals/webhelp/edge830/EN-US/GUID-DB0BC20A-DADF-41EB-A61C-14BEC158B43C.html | B (two independent) | Michelin: introduction; Garmin: the circumference table | 2026-12-12 (as recorded in `geometry-u7-circles.md`, 2026-12-06) | manufacturers' pages; two independent Tier B sources, as the rules require for a model number |
| F14 | Newtonian constant of gravitation, G = 6.674 30 × 10⁻¹¹ m³ kg⁻¹ s⁻² (standard uncertainty 0.000 15 × 10⁻¹¹), "2022 CODATA". | NIST, "CODATA Value: Newtonian constant of gravitation", https://physics.nist.gov/cgi-bin/cuu/Value?bg | A | the value table | 2026-12-12 | |
| F15 | Earth: mass 5.9722 × 10²⁴ kg; volumetric mean radius 6371.000 km; surface gravity (mean) 9.820 m/s² (equator 9.780, pole 9.832); "The standard acceleration of gravity for Earth is defined (CODATA 2018) as 9.80665 m/s2 (exact)." | NASA NSSDC, "Earth Fact Sheet", https://nssdc.gsfc.nasa.gov/planetary/factsheet/earthfact.html | A | bulk parameters | 2026-12-12 | the sheet's "surface gravity" includes the effect of Earth's rotation (the notes page) |
| F16 | Moon: mass 0.07346 × 10²⁴ kg; volumetric mean radius 1737.4 km; surface gravity 1.62 m/s². | NASA NSSDC, "Moon Fact Sheet", https://nssdc.gsfc.nasa.gov/planetary/factsheet/moonfact.html | A | bulk parameters | 2026-12-12 | |
| F17 | Mars: mass 0.64169 × 10²⁴ kg; volumetric mean radius 3389.5 km; surface gravity (mean) 3.73 m/s²; ratio to Earth: mass 0.107, radius 0.532, surface gravity 0.380. | NASA NSSDC, "Mars Fact Sheet", https://nssdc.gsfc.nasa.gov/planetary/factsheet/marsfact.html | A | bulk parameters; Ratio (Mars/Earth) column | 2026-12-12 | |

**For #2, Berm Lab rebuilt (runner-up, kept for the owner's choice):**

| # | Claim | Source | Tier | Where | Accessed | Scope / limits |
|---|---|---|---|---|---|---|
| R1 | "This guide does not contain specific dimensions for various types tracks. This is because such tracks are not built to any particular standard. Rather, the size, spacing, heights and curves used depends on the design of each individual Pump Track". | *UCI Pump Track Guide*, version 2.0, April 2023, UCI, https://assets.ctfassets.net/761l7gh5x5an/6WXzcUVrAjo9Qhw8bVkWn9/1b766a45c1da9c521d3cec1fe606ee92/2023_UCI_Pump_Track_Guide.pdf | A | p. 3 | 2026-12-12 | |
| R2 | "For international racing we require: • 2m minimum track width • 130cm minimum turn height • variable rollers heights from 30cm to minimum 80cm … • variable roller distances from 3m to 10m"; "we recommend a minimum size of 800m2". | same source as R1 | A | p. 5, "Requirements for international racing" | 2026-12-12 | racing tracks only; a turn's height, not its angle or radius |

## 6. Modeling assumptions

| # | Assumption | What it simplifies | Why it's reasonable | Based on facts |
|---|---|---|---|---|
| A1 | g = 9.8 m/s² on Earth (Moon 1.62, Mars 3.73 from the fact sheets) | the small variation of g with latitude | the course standard; within 0.3% of NASA's mean 9.820 and CODATA's 9.80665 | F15–F17 |
| A2 | Tire grip on dry dirt as a single friction coefficient μ, a **model value** (for example 0.6, inside Berm Lab's illustrative 0.2–0.8). Students vary it. | real grip depends on soil, moisture, tire and lean; no published coefficient for MTB tires on dirt was found (§11) | it's how textbooks model a flat turn, and the lab labels it as a model value, never a measured or advisable one | — |
| A3 | Rider and bike as one point mass on a circle of the turn's radius (for example 85 kg) | the rider's line, lean and body position | turns are given as radii (F3, F4, F6); the point-mass turn is the topic's standard model | F3, F4, F6 |
| A4 | Inslope as a bank angle: θ = arctan(grade), so 6–9% is about 3.4–5.1°. A bike-park-style berm for the Berm Lab tool uses a **model angle** (for example 30–40°) | a real berm's curved face | the percentages are published (F6); no published berm angle was found (R1 says tracks follow no standard) | F6, R1, R2 |
| A5 | Grade reversals and rolling grade dips as circular arcs: a crest radius and a dip radius chosen to fit the published lengths (for example a crest of radius about 6 m over a 3–5 m reversal) | the real, irregular profile | only lengths and grades are published (F7, F8); an arc is the simplest curve with a radius, and it's labelled as a model | F7, F8, F9 |
| A6 | Speeds for the review: a few steady speeds in a realistic range for a trail descent (for example 3–8 m/s), chosen by the lab | real speed varies along a turn | keeps every answer clean; not a measured or recommended speed | — |
| A7 | The wheel's rolling circumference 2.326 m (29 × 2.3), no slip | tire squash and slip | the published chart value (F13) | F13 |
| A8 | Mars and the Moon: the same trail, the same μ and the same radii, only g changes | soil, air and suits on Mars | isolates the one variable the gravitation topic is about; labelled a thought experiment | F16, F17 |

The proposed classroom numbers: switchback radius 2.4 m (8 ft, F3); climbing turn radius 5 m (F4); bike-park turn radius 3.4 m (a 22 ft diameter, F6); inslope 9% (θ ≈ 5.1°, F6); grip μ = 0.6 (A2); rider and bike 85 kg (A3); crest radius 6 m and dip radius 4 m (A5); wheel circumference 2.326 m (F13); g = 9.8 / 1.62 / 3.73 m/s² (A1). For example, the flat-turn speed limits at μ = 0.6 are about 3.8 m/s (switchback), 4.5 m/s (bike-park turn) and 5.4 m/s (climbing turn); on Mars, each is about 0.62 times that.

## 7. Fictional elements

- **The trail team, its park and the proposed trail** (its name, its turns and dips in order) are fictional. Label: "a fictional park and trail; the design rules come from published agency and IMBA guidance, credited where shown."
- **The grip value, the berm angle, the crest and dip radii, and the speeds** are model values. Label: "model value, not measured, and not a recommendation".
- **The student's role** (the team's physics analyst) is fictional.
- No real park is presented as this lab's park; California State Parks, the Forest Service and IMBA Canada are named only as the sources of their published guidance.

## 8. Careers

| Career | What they do | Math connection | Source |
|---|---|---|---|
| Civil engineer | "Plan and design transportation or hydraulic systems or structures, using computer-assisted design or drawing tools." "Compute load and grade requirements, water flow rates, or material stress factors to determine design specifications." | curves and grades on roads and paths, the same physics as a trail's turns and dips | O*NET OnLine 17-2051.00, https://www.onetonline.org/link/summary/17-2051.00 (Tasks), accessed 2026-12-12 |
| Landscape architect | Plans and designs land areas for projects such as "parks and other recreational facilities" (description, quoted in part); "Prepare site plans, specifications, or cost estimates for land development." | laying out paths and features in parks | O*NET OnLine 17-1012.00, https://www.onetonline.org/link/summary/17-1012.00, accessed 2026-12-12 |
| Astronomer | "Calculate orbits and determine sizes, shapes, brightness, and motions of different celestial bodies." | universal gravitation, g on other worlds | O*NET OnLine 19-2011.00, https://www.onetonline.org/link/summary/19-2011.00, accessed 2026-12-12 |

## 9. Events and industry examples

- **California State Parks** (its *Trails Handbook*), the **USDA Forest Service** (its *Trail Construction and Maintenance Notebook*) and **IMBA Canada** (its trail-building articles) are named as the sources of published design guidance, never as partners.
- **NASA** (planetary fact sheets) and **NIST** (the value of G) are named as data sources.
- For #2: the **UCI** Pump Track Guide.

## 10. Required disclaimers

- **Not riding advice:** "This lab works out what physics says about turns and dips. It isn't advice on how fast to ride any corner. Real grip changes with dirt, weather and tires: never use a number here to pick a speed." (MTB limit.)
- **Not trail building:** "The turn radii and inslopes are published guidance quoted for their physics. This isn't a guide to designing or building a trail." (MTB limit: no construction advice.)
- **Models labelled:** "The grip value, berm angle, crest and dip radii and speeds are model values, not measurements."
- **Fiction:** "The park, its trail and its team are fictional; the guidance and planet data are real and credited."
- **Mars and the Moon:** "The Mars and Moon comparisons change only gravity. They're a thought experiment."

## 11. Open questions for the owner

1. **Concept:** Speed by Design (recommended, 22/25) or the blueprint's Berm Lab rebuild (runner-up, 19/25)? Speed by Design keeps the blueprint's tools (Berm Lab, a crest-and-compression profile, Moon and Mars) but grounds them in land agencies' published turn and dip rules instead of a bike-park sandbox.
2. **Berm Lab:** link out to it from the Banked Turns lesson (as Frame by Frame links to Jump Lab), or rebuild it on the mission shell inside the new lab (the blueprint's wording)? Linking out is smaller and keeps its progress; rebuilding unifies the look.
3. **Grip:** no published friction coefficient for MTB tires on dirt was found, so μ is a model value students vary (A2). Is that acceptable?
4. **Working name:** "Speed by Design"; authoring will propose the module name.
5. **Not verified:**
   - **A grip coefficient for dirt:** searches found only rolling-resistance studies (Crr), not grip. One pilot study (Attalla, Robertson & Kodsi, *Accident Reconstruction Journal*, 2015, https://jsheld.com/uploads/Cyclists-Choice-of-Speed-Radius-and-Lateral-Acceleration-While-Negotiating-a-Curve.pdf) reports riders choosing about 0.23 g of lateral acceleration on **pavement**. It wasn't opened in full, and the journal's peer review couldn't be confirmed. **Not verified.**
   - **The Forest Service notebook's edition:** the HTML pages carry the number 0723-2806-MTDC but no year in the text read. A 2025 edition exists (an Appalachian Trail Conservancy copy lists "Rolling Grade Dips" at p. 102) but wasn't read. Its numbers might differ. **Not verified.**
   - **The rolling grade dip figure's labels** (a 3–6 m ramp at 5% outslope) differ from the text's "about 4 1/2 meters (15 feet)"; read from the image's alt text only. The text value is used. **Not verified.**
   - **The California chapter's printed date:** only the file's metadata (2019) was read.
   - **An adaptive-MTB standard's 6–7.5 m corner radius** (Kootenay Adaptive Sport Association, hosted by Vermont FPR) came from a search summary; not opened. **Not verified.**
   - **Apollo LRV numbers** (#6): the 3.1 m / 6.2 m turning radius comes from a search summary of NASA's handbook; top speeds only from Wikipedia. **Not verified** (not needed for #1).
   - **Careers:** no O*NET occupation mentions trails; civil engineers and landscape architects are the closest official profiles.
