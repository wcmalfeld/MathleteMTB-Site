---
slug: geometry-u1-foundations-of-geometry
sport: mtb
stage: research
status: approved
approved_by: owner
approved_on: 2026-12-02
approval_note: "Approved: frame geometry studio"
---

# Research brief: Mathlete MTB, Geometry Unit 1, Foundations of Geometry

> Rules: `curriculum/workflow.md` (gates) and `curriculum/source-guidelines.md` (sources, facts vs assumptions), plus `curriculum/mtb-research/README.md` (areas, source examples and limits). Every section is filled. "None found" is written where nothing was found.
>
> **Checked:** every quoted fact and career (F1–F12, and the mechanical-engineer row in §8) was re-opened and confirmed on its page on 2026-12-02. BikeRadar, MBR, Canyon, O*NET and the Forest Service pages were fetched directly; the two BLS pages were read through a browser fetch, since they refuse scripted requests. The classroom numbers in §6 were rechecked: 440 + 800 = 1240 mm, and 440 ÷ 1240 ≈ 35.5%.

## 1. Scope

- **Course and unit:** Geometry, Unit 1: Foundations of Geometry (`curriculum/course-map/geometry.md`)
- **Topics and their skills to exercise:**

| Topic (id) | Skills |
|---|---|
| Points, Lines, and Planes (`geo.points-lines-and-planes`) | `name-figures`: name points, lines, rays, segments and planes · `intersections`: describe intersections of lines and planes · `postulates`: use basic postulates about points, lines and planes |
| Segments and Angles (`geo.segments-and-angles`) | `segment-addition`: use the segment addition postulate · `measure-angles`: measure and classify angles · `angle-addition`: use the angle addition postulate |
| Angle Relationships (`geo.angle-relationships`) | `complementary-supplementary`: use complementary and supplementary angles · `vertical-angles`: use vertical angles · `solve-angle-equations`: write and solve equations from angle relationships |
| Parallel and Perpendicular Lines (`geo.parallel-and-perpendicular-lines`) | `transversal-angles`: name and use angle pairs formed by a transversal · `prove-parallel`: use angle pairs to show lines are parallel · `perpendicular`: use properties of perpendicular lines |

- **Already covered in this sport by:** nothing yet. All four Unit 1 topics are marked "nothing yet" in the course map. (Geometry is not completely empty: Map the Line, an Algebra 1 lab, also serves Geometry Unit 9, Coordinate Geometry. Mathlete Ski doesn't offer Geometry.)
- **Existing topic hooks** (`content/classes/curriculum.mjs`): Segments and Angles: "Head-tube and seat-tube angles are the first numbers on any bike geometry chart." Angle Relationships: "A slacker head angle changes the angle between fork and ground: supplementary angles at work." The recommended concept matches both hooks.

## 2. Scenarios to avoid

From `mtb-research/used-concepts.md` and `lesson-library/index.md`:

- **Jump trajectories** (heavily used: Jump Lab, Jump Trajectory Lab, Trail Dynamics Lab, and most Geometry and Precalculus hooks). Angles at a takeoff lip would be the obvious Unit 1 idea. It is avoided as the central scenario.
- **Trail profiles, slope and grade** (Map the Line, which also serves Geometry Unit 9). Grade as an angle is set aside, so the brief doesn't repeat it.
- **Bike parks, trail crews and features** (heavily used). Candidate 2 (water bars) is a trail-crew setting but a different job (drainage, not features). It is the runner-up, and that closeness counts against it.
- **Gearing and drivetrain** (Gear Ratio Lab, Ride Systems Lab). Not used.
- **Suspension and sag** (used once). The recommended concept uses the frame's static geometry only: no travel, sag or settings.

The recommended concept, **frame geometry**, is on the "Not yet used" list ("bike fit and frame geometry").

## 3. Candidate applications (at least five)

Six candidates from six of the eight MTB areas. Candidates 1, 2 and 3 are all on the "Not yet used" list.

**Pass 1 (quick check, every candidate):**

| # | Application (what the student does) | Area | Skills it exercises | Grounding found in pass 1 (tier, or "none found") | Repetition risk (what it's close to) |
|---|---|---|---|---|---|
| 1 | **Frame geometry studio.** Read and build a side-view geometry drawing of a fictional frame. Name its points, lines and planes (bottom bracket, axles, steering axis, ground line, frame plane). Find wheelbase and ground trail by segment addition. Measure and classify head and seat angles. Use linear pairs, vertical angles and a transversal across parallel horizontals (ground line and reach line) to find hidden angles. Show stack is perpendicular to reach. | 2. Bike design and fit | All 12 | Tier B: trade-press definitions of head angle, seat angle, stack, reach, wheelbase and trail (MBR, BikeRadar), and a manufacturer's guide (Canyon) | Not yet used. Matches the existing Unit 1 hooks |
| 2 | **Water-bar layout.** Lay out drainage structures skewed across a trail. The trail edges are parallel lines, the water bar a transversal at 45–60° to the trail. Find the angle pairs and spacing, and show the outsloped tread plane meets the trail centreline. | 1. Trail building and maintenance | Transversals, parallel lines, supplementary angles, angle equations, intersections of planes; segment addition is thin | Tier A: USDA Forest Service *Trail Construction and Maintenance Notebook* | Not yet used, but close to "trail crews and features" (heavily used) |
| 3 | **Junction bearings.** Navigate a trail network by map and compass. Bearings at junctions, angle addition between bearings, back-bearings with parallel north lines, vertical angles where two trails cross. | 7. Navigation and the outdoors | Angle measure and addition, supplementary, vertical, transversal (north lines); planes and postulates are thin | Tier A: USGS map-and-compass fact sheets and educational pages | Not yet used. Generic to all outdoor sports, not MTB-specific |
| 4 | **Cockpit angles.** Stem rise, handlebar backsweep and upsweep, cranks at 180° (a straight angle). | 3. Components and mechanics | Measure and classify angles, angle addition, supplementary | Tier B only, and weak: BikeRadar gives stem rise as typically 6–20° relative to the steerer. Pinkbike (an opinion piece) says sweep and rise aren't defined consistently across brands | Close to bike setup advice |
| 5 | **Rider body angles from video.** Measure knee and hip angles from side-view stills of a fictional rider. | 5. Riding technique and coaching data | Measure and classify angles, angle addition; little on lines, planes or parallels | Tier A: peer-reviewed bike-fit studies (knee angle at bottom dead centre, about 25–40°), but on road and stationary bikes, not MTB | Reads as saddle-height (setup) advice, which the MTB limits forbid |
| 6 | **XC lap map.** Add a cross-country lap's sections by segment addition; angles at course turns. | 4. Racing and events | Segment addition; the angle work is decoration | Tier B, conflicting: a 2018 paper cites UCI rules of 4–6 km per lap, the UCI's explainer says typically 5–10 km, and the current UCI rule text couldn't be opened | Close to race timing (heavily used) |

**Scores** (1–5 each):

| # | Math is necessary | Real grounding | Low repetition | Engaging for students | Feasible as an interactive | Total /25 |
|---|---|---|---|---|---|---|
| 1 Frame geometry studio | 5 | 3 | 5 | 5 | 5 | **23** |
| 2 Water-bar layout | 4 | 5 | 4 | 3 | 4 | **20** |
| 3 Junction bearings | 4 | 5 | 5 | 2 | 4 | **20** |
| 4 Cockpit angles | 3 | 2 | 4 | 3 | 4 | 16 |
| 5 Rider body angles | 3 | 4 | 4 | 3 | 3 | 17 |
| 6 XC lap map | 2 | 3 | 3 | 3 | 4 | 15 |

Notes on scores:
- **Candidate 1, grounding 3:** the definitions and typical ranges are Tier B (trade press and a manufacturer). No Tier A source defines frame geometry. That's enough here because the lesson's numbers are fictional, set inside ranges two independent Tier B sources agree on (§6). The geometry of lines and angles itself needs no source.
- **Candidates 2 and 3 tie at 20.** Water bars went to pass 2 because it's an MTB community job (trail crews) and it uses planes, the outsloped tread. Bearings is navigation for any outdoor activity. Most riders use GPS, so for MTB students it's closer to "a worksheet in costume" (engaging 2).

**Pass 2 (deep sourcing):** candidates 1 and 2. Their facts are in §5 (F1–F9 for candidate 1, F10–F12 for candidate 2).

Why each lower-scoring candidate was set aside:
- **3 Junction bearings:** well sourced and on the not-yet-used list, but not specific to mountain biking, and it covers planes and postulates only by stretching. It's a good backup if the owner wants a navigation unit.
- **4 Cockpit angles:** there's no consistent industry definition to source (sweep and rise vary by brand), and it sits right on bike setup, which the MTB limits rule out.
- **5 Rider body angles:** the research is on road and stationary bikes, and knee angle is used to set saddle height, which is setup advice. It also has little to do with lines, planes or parallels.
- **6 XC lap map:** only segment addition is really needed. The rule figures conflict, and it's close to race timing (heavily used).

## 4. Recommended application

**Frame geometry studio.** Students are design interns at a fictional frame studio. They're drafting the side-view geometry drawing, the "geometry chart" every bike brand publishes, for a new fictional trail bike. The central question: *what do the numbers on a geometry chart actually measure, and how do you work out the ones that aren't listed?* Every chart number is a point, a segment or an angle in one plane. That makes the chart a real document where Unit 1 vocabulary is the working language, not decoration. It fits every topic:

- **Points, lines and planes:** the side view is the frame's plane. The axles are lines perpendicular to it. The ground is a second plane, meeting the frame plane in the ground line. The steering axis is a line that meets the ground line at one point. "Through two points there is exactly one line" gives the axle-to-axle line.
- **Segments and angles:** wheelbase = rear-centre + front-centre, a definition two sources state (F5, F6), and ground trail is a segment on the ground line. Head and seat angles are measured from horizontal and classified (acute). Angles at the bottom bracket combine by angle addition.
- **Angle relationships:** the head angle and the angle on the other side of the steering axis form a linear pair (the existing hook). The steering axis's angle from vertical is the head angle's complement. Extending the steering axis below the ground line makes vertical angles. A design change written as an expression ("slacken by x°") gives angle equations.
- **Parallel and perpendicular lines:** the ground line and the horizontal reach line through the top of the head tube are parallel. The steering axis and seat tube are transversals across them, so corresponding and alternate interior angles find the angle at the top of the head tube. Stack (vertical) is perpendicular to reach (horizontal).

It's the strongest option because the math is the job itself: you can't read or complete the drawing without these skills. It's new for Mathlete MTB, and it matches the hooks already on the topic pages. It also maps cleanly onto an SVG drawing with draggable points and angle readouts.

## 5. Verified facts

All accessed 2026-11-29.

| # | Claim (exact, with units) | Source (title, organization, URL) | Tier | Where in the source | Accessed | Scope / limits |
|---|---|---|---|---|---|---|
| F1 | Head angle is "the angle (measured from horizontal) of the steerer tube of the fork". | "The ultimate guide to bike geometry and handling", Seb Stott, BikeRadar, 2020-09-11, https://www.bikeradar.com/mtb/gear/article/the-ultimate-guide-to-bike-geometry-and-handling-52778/ | B | Section "Head angle" | 2026-11-29 | Trade-press definition. The article gives 63° and 70° as examples |
| F2 | Head angle is "the angle between the ground and the head tube (and therefore the fork)". Typical values: trail bikes 64–66°, enduro around 63°, downhill "in the low 60s". | "Mountain bike geometry explained in 9 measurements", Jamie Darlow, MBR, 2020-09-01, https://www.mbr.co.uk/how-to-2/tech-advice/mountain-bike-geometry-326498 | B | Section 7, "Head angle" | 2026-11-29 | Typical ranges as of 2020, not a standard |
| F3 | Reach is "the horizontal distance from the bottom bracket to the centre of the top of the head tube". Stack is "the vertical distance from the centre of the bottom bracket to the centre-top of the head tube". | Same source as F1 | B | Sections "Reach" and "Stack height" | 2026-11-29 | Definitions. A second independent source agrees: Canyon (manufacturer) says stack runs "from the bottom bracket, running vertically to the top of the head tube" and reach is "the horizontal length of the front of the bike, measured from the bottom bracket to the headtube" (https://www.canyon.com/en-us/blog-content/mountain-bike-news/mountain-bike-geometry/b11012023.html, sections "Why is stack important…" and "Why is reach important…") |
| F4 | Actual seat angle is "the angle (measured from horizontal) of the seatpost". Effective seat angle is "the angle of the line connecting the bottom bracket to the centre-top of the seatpost when set at pedalling height", and "around 72 to 73 degrees" is described as a common comfortable value. | Same source as F1 | B | Sections "Actual seat angle" and "Effective seat angle" | 2026-11-29 | Fit value varies by rider, so it isn't a recommendation. MBR (F2's page, section 1) says of seat angle: "An angle in the low 70s is good. Mid-70s is better." |
| F5 | Wheelbase is "the horizontal distance between the front and rear axles or contact patches", made up of the rear-centre plus the front-centre. Rear-centre (chainstay length) is "the horizontal distance from the centre of the bottom bracket to the rear axle", "about 35 per cent of its wheelbase" on a typical mountain bike. | Same source as F1 | B | Sections "Wheelbase" and "Rear-centre" | 2026-11-29 | The basis for segment addition. "About 35 per cent" is the article's general statement |
| F6 | Chainstay length is "the horizontal measurement between the centre of the rear wheel and the centre of the BB": "430mm-450mm is the norm on 29ers". Wheelbase is chainstay plus front centre: "anything approaching 1,300mm in size large is a long bike". Front centre is "the distance from the centre of the front axle to the middle of the BB": "780mm+ is long on a size large". Reach for a large: "480mm upwards is a decent size". | Same source as F2 | B | Sections 3 (Chainstay), 4 (Wheelbase), 8 (Front centre), 5 (Reach) | 2026-11-29 | Typical values, 2020. MBR doesn't say front centre is horizontal (see A2) |
| F7 | Ground trail is "the horizontal distance between the front tyre's contact patch and the point at which the steering axis meets the ground". In the article's example, changing fork offset changes trail "from 92mm to 106mm". | Same source as F1 | B | Sections "Ground trail" and "How much difference does fork offset make in practice?" | 2026-11-29 | One worked example, not a typical range |
| F8 | Industrial designers "combine art, business, and engineering to develop the concepts for manufactured products"; "other designers develop ideas for products such as new bicycles…"; they use CADD software. Median pay $83,910 (May 2025). | Occupational Outlook Handbook: Industrial Designers, U.S. Bureau of Labor Statistics, https://www.bls.gov/ooh/arts-and-design/industrial-designers.htm | A | Summary and "What Industrial Designers Do" | 2026-11-29 | National US figures |
| F9 | Bicycle Repairers (SOC 49-3091.00) "Repair and service bicycles". Tasks include "Make adjustments to bicycles to improve customer fit and riding position", "Help customers select bicycles that fit their body sizes and intended bicycle uses" and "Align wheels". | O*NET OnLine: Bicycle Repairers, U.S. Department of Labor, https://www.onetonline.org/link/summary/49-3091.00 | A | Tasks | 2026-11-29 | Occupation profile, US |
| F10 | (Runner-up) "Waterbars need to be constructed at a 45- to 60-degree angle to the trail." Figure 18 reads "skew waterbar 45 to 60 degrees" and "outslope 5%". | *Trail Construction and Maintenance Notebook* (0723-2806-MTDC), USDA Forest Service Technology and Development Program, https://www.fs.usda.gov/t-d/pubs/htmlpubs/htm07232806/page06.htm | A | Section "Waterbars", Figure 18 | 2026-11-29 | Forest Service practical guide. The page gives no publication year (see §11) |
| F11 | (Runner-up) On steeper grades waterbars clog if they're at less than 45° to the trail. Waterbars are mostly useless above a 20 percent grade. Log waterbars extend "at least 300 millimeters (12 inches) into the bank". | Same source as F10 | A | Section "Waterbars", Figure 17 | 2026-11-29 | Same document |
| F12 | (Runner-up) "Grade reversals should be placed frequently, about every 6 to 15 meters (20 to 50 feet)". "Keep the grade of each uphill and downhill section less than 10 percent." | F10's page for grade reversals. The 10-percent guideline is a different page: https://www.fs.usda.gov/t-d/pubs/htmlpubs/htm07232806/page03.htm (section "The 10-Percent Guideline") | A | Section "Grade Reversals" / "The 10-Percent Guideline" | 2026-11-29 | Guidance for Forest Service trails |

## 6. Modeling assumptions

| # | Assumption | What it simplifies | Why it's reasonable | Based on facts |
|---|---|---|---|---|
| A1 | The side-view drawing is one plane (the frame plane). Tubes are drawn as segments along their centrelines, and the ground is a straight line (level ground). | Real frames have tube diameters, curves and offsets; real ground isn't flat | Geometry charts are measured in this side view, from centrelines and horizontal/vertical references | F1, F3, F5 |
| A2 | Front-centre is taken as horizontal, so wheelbase = rear-centre + front-centre exactly (segment addition on one line). | MBR measures front centre axle to BB, which isn't quite horizontal if the axles and BB aren't level | BikeRadar defines wheelbase as horizontal and as the sum of the two | F5, F6 |
| A3 | Both axles are at the same height, so the axle line is parallel to the ground line. | Real wheel and tyre sizes can differ front and rear | Same wheel size front and rear is the simple case, and it gives a clean parallel pair | F5 |
| A4 | The head angle is the same at the ground and at the top of the head tube (it's one straight steering axis cut by two parallel horizontals). | Ignores fork bend and offset, which move the axle off the steering axis | Head angle is defined along the steerer, measured from horizontal | F1, F2, F7 |
| A5 | The bike is static, unweighted and on level ground: no sag, no suspension travel. | Real geometry changes as the bike moves | Geometry charts quote static numbers. Keeps the lesson clear of setup | F1–F6 |

**Proposed classroom numbers** (fictional, inside the sourced ranges): head angle 65° (F2: trail 64–66°); effective seat angle 76° (F4: "mid-70s"); rear-centre 440 mm (F6: 430–450 mm on 29ers); front-centre 800 mm (F6: "780mm+ is long"), so wheelbase 1240 mm (F6: under 1300 mm). Rear-centre is 440/1240 ≈ 35.5% of the wheelbase (F5: about 35%). Reach 480 mm (F6). Ground trail 100 mm (F7: 92–106 mm example). Angle-equation items use expressions such as (3x + 5)° and (2x + 15)° forming a linear pair at the steering axis. Those are invented puzzles, not real design rules.

## 7. Fictional elements

- **The studio:** a fictional frame-design studio (working name "Contour Frame Studio", to be checked against real brands, §11), labelled "a fictional studio" for students.
- **The bike:** a fictional trail bike and its geometry chart in one size. Students see: "Fictional bike. Numbers are simplified but sit within the ranges real trail bikes use."
- **Design brief and colleagues:** a fictional lead designer who sets the tasks. No real people.
- **No real brand's geometry** is reproduced or presented as the fictional bike's (Canyon's figures in F3's scope note describe Canyon's own bikes only).

## 8. Careers

| Career | What they do | Math connection | Source |
|---|---|---|---|
| Industrial designer | Develop concepts for manufactured products, including new bicycles; sketch and render in CAD | Designs start as dimensioned drawings: points, segments, angles | BLS Occupational Outlook Handbook (F8), https://www.bls.gov/ooh/arts-and-design/industrial-designers.htm |
| Mechanical engineer | "Design, develop, build, and test mechanical and thermal sensors and devices"; median pay $104,110 (May 2025); bachelor's degree | Frame design engineering works from geometry drawings in 3D CAD | BLS Occupational Outlook Handbook: Mechanical Engineers, https://www.bls.gov/ooh/architecture-and-engineering/mechanical-engineers.htm (accessed 2026-11-29, summary and "How to Become One") |
| Bicycle repairer / shop fitter | Repair bikes, adjust bikes for customer fit, help customers choose a bike that fits, align wheels | Reading geometry charts and measuring angles and lengths | O*NET OnLine (F9), https://www.onetonline.org/link/summary/49-3091.00 |

## 9. Events and industry examples

- **Published geometry charts.** Bike makers publish geometry charts using these definitions. Canyon's beginner's guide is one example (Tier B, F3 scope note). It's named as context only, never as the fictional bike's maker.
- **Trade press explainers.** BikeRadar's and MBR's geometry guides (F1, F2) are the real-world reading.
- **No event is named.** None was needed, and none was verified for this concept.

## 10. Required disclaimers

Exact wording for the lesson:

1. "The studio, the bike and its numbers are fictional. The measurements are simplified, but they sit within the ranges real trail bikes use."
2. "This isn't advice on choosing, sizing or setting up a bike. Fit depends on the rider, so talk to a qualified bike shop or fitter."
3. "The drawing is a model: tubes are drawn as straight lines, the ground is flat and the bike is standing still, with no rider and no suspension movement."
4. "Real bike brands and magazines are mentioned as context only. Mathlete isn't affiliated with them."

(MTB limits, from `mtb-research/README.md`: no riding, bike setup, trail construction or training advice. Disclaimer 2 covers setup and fit. If the owner picks the water-bar runner-up, add: "This isn't trail-building guidance. Real trail work follows the land manager's standards and a trained crew leader.")

## 11. Open questions for the owner

1. **Approve a concept (Gate A):** the frame geometry studio (recommended), the water-bar runner-up, or another candidate.
2. **The studio name.** "Contour Frame Studio" is a working name. It hasn't been checked against real bike or component brands (**not verified**). Do you have a preferred name?
3. **One bike or a comparison?** The lesson could compare two fictional bikes (say a 65° trail bike and a 63° downhill bike) to make "slacker" concrete. That's an authoring decision, but your preference helps.
4. **Not verified: design-engineer job listings.** A search turned up frame "Design Engineer" postings at bike companies (Cannondale, Rocky Mountain, SRAM, Specialized). The listing page I opened (job-boards.greenhouse.io/cannondale/jobs/6010428004) showed only other roles, with no frame-design text. These listings are left out of §8. The careers table uses BLS and O*NET profiles instead.
5. **Not verified: "angle-adjust" headsets** (which change head angle by a degree or so) would make a good angle-equation context. They weren't sourced in this brief, so they aren't in §5. They could be sourced later if wanted.
6. **Not verified: the publication year** of the Forest Service *Trail Construction and Maintenance Notebook* (0723-2806-MTDC). The pages opened don't show it; a search snippet called it the 2007 edition, and a 2025 edition (FS-1262) exists but wasn't opened. Only matters if the runner-up is chosen.
7. **Not verified: XC lap-length rules** (candidate 6). The current UCI rule text wasn't opened. Secondary sources conflict (4–6 km, 3.5–6 km, "typically 5 to 10km"). It isn't used.
