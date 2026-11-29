---
slug: geometry-u1-foundations-of-geometry
stage: research
status: proposed
approved_by:
approved_on:
approval_note:
---

# Research brief: Geometry Unit 1, Foundations of Geometry

> Rules: `curriculum/workflow.md` (gates) and `curriculum/mtb-research/source-guidelines.md` (sources, facts vs assumptions). This is the first Geometry brief. No Geometry lab exists yet, apart from Map the Line, which covers Unit 9's Slope Review.

## 1. Scope

- **Course and unit:** Geometry (`geo`), Unit 1: Foundations of Geometry (`curriculum/course-map/geometry.md`)
- **Topics and their skills to exercise:**

| Topic (id) | Skills |
|---|---|
| Points, Lines, and Planes (`geo.points-lines-and-planes`) | `name-figures`, `intersections`, `postulates` |
| Segments and Angles (`geo.segments-and-angles`) | `segment-addition`, `measure-angles`, `angle-addition` |
| Angle Relationships (`geo.angle-relationships`) | `complementary-supplementary`, `vertical-angles`, `solve-angle-equations` |
| Parallel and Perpendicular Lines (`geo.parallel-and-perpendicular-lines`) | `transversal-angles`, `prove-parallel`, `perpendicular` |

- **Already covered by:** nothing yet. All four topics are gaps in the course map.
- **Existing topic hooks** (`content/classes/curriculum.mjs`): Segments and Angles says "Head-tube and seat-tube angles are the first numbers on any bike geometry chart." Angle Relationships says "A slacker head angle changes the angle between fork and ground: supplementary angles at work." The recommendation below builds on both hooks.
- **Standards (confirmed on thecorestandards.org, 2026-11-28):**
  - HSG-CO.A.1: precise definitions of angle, perpendicular line, parallel line and line segment, based on point, line and distance along a line
  - HSG-CO.C.9: vertical angles are congruent; when a transversal crosses parallel lines, alternate interior and corresponding angles are congruent
  - HSG-CO.D.12 is a possible extension (constructing parallel and perpendicular lines)
  - The skill-to-standard mapping is still unconfirmed by the owner (`curriculum/standards/README.md`).

## 2. Scenarios to avoid

| Close concept (from `used-concepts.md`) | How this brief stays clear |
|---|---|
| Jump trajectories, takeoff and landing angles. These are heavily used, and most Geometry hooks already lean on them. | Jump-lip angles are not used. The angles in this unit belong to a bike, not a feature. |
| Bike parks, trail crews and building features (heavily used) | The recommended concept isn't trail building. The drainage runner-up would touch it (section 3). |
| Suspension and sag (Suspension & Systems Lab, Race-Day Workshop) | Sag is mentioned only as a stated simplification: chart numbers are static. It is not modeled. |
| Gearing and drivetrain (Ride Systems Lab, Gear Ratio Lab) | Not used |
| Trail profiles, slope and grade (Map the Line) | Grade appears only as an optional extension: a 10% climb tilts the chart's angles. Slope is not computed. |

"Bike fit and frame geometry" is on the **not yet used** list. This brief uses only its frame-geometry half. It leaves out fit, because fit would mean giving riders setup advice.

## 3. Candidate applications

| # | Application | Skills it exercises | Real-world grounding found (tier) | Repetition risk | Fit (1–5) |
|---|---|---|---|---|---|
| 1 | **Geometry chart studio.** The student drafts the side-view drawing and geometry chart for a fictional trail bike. They name the key points, lines and planes. They build wheelbase from rear-centre and front-centre, and read the head angle, the seat angle and their supplements. They use the axle line parallel to the ground, with the steering axis and seat tube as transversals, and stack perpendicular to reach. | All 12. Points and planes: the frame plane is fixed by three non-collinear points, and the ground plane meets it in a line. Segment addition: wheelbase. Supplementary angles: head angle vs fork-to-ground angle. Complementary angles: steering axis from vertical. Vertical angles: where the steering axis crosses the ground line. Transversal angle pairs. Perpendicular: stack and reach, and trail measured at 90° to the steering axis. | Tier B. The definitions and ranges agree across MBR, BikeRadar and Canyon (F1–F10). | Low. The concept isn't used yet, and the hook text already points here. | **5** |
| 2 | **Water-bar drainage layout.** The student sets water bars across a trail tread. The trail edges are modeled as parallel lines, and each bar is a transversal at 45–60° to the trail. Students find alternate-interior, same-side and supplementary angles, and solve angle equations. | Transversal pairs, supplementary angles, angle equations, perpendicular (the bar at 90° as a bad case). It's weak on points and planes and on segment addition. | Tier A: USFS *Trail Construction and Maintenance Notebook* (F12) | Medium. It sits close to the heavily used trail-crew concept, and it risks reading as construction advice. | 4 |
| 3 | **Map-and-compass route card.** North lines on a map are parallel, and each straight trail leg is a transversal. Bearings at successive turns give corresponding and supplementary angles, and declination is an angle-addition problem. | Transversal pairs, angle addition, supplementary angles, angle equations. Points, lines and planes only lightly. | Tier A: USGS map-and-compass guidance (F14) | Low ("navigation, maps and bearings" is unused) | 4 |
| 4 | **Switchback and climbing-turn geometry.** Angles of direction change at turns, and parallel legs on a fall line. | Supplementary angles, parallel lines | Tier A/B: USFS climbing-turn guidance; IMBA Canada (F13) | Medium: berms and cornering, and trail building | 3. The real numbers are radii, which belong to Unit 7 (Circles). |
| 5 | **Trail-bridge or boardwalk framing.** Parallel stringers, perpendicular decking, diagonal bracing as a transversal. | Parallel and perpendicular lines, transversal angles | Tier A: USFS trail bridge plans exist. Not opened for this brief. | Medium: trail building, plus construction-advice risk | 2 |
| 6 | **Jump-lip and landing angles** | Supplementary and complementary angles | Many sources | **High.** This is the most used concept in the catalogue. | 1 |

**Why the others were set aside:**
- **(2) Water bars** has the strongest Tier A source. But it covers only half the unit, and it sits beside the heavily used trail-crew theme. It would make a good later lesson or practice set.
- **(3) Map and compass** is a strong, unused concept. It is a better fit for Unit 6 (Scale Drawings) and Unit 9 (Coordinate Geometry), where map distances also appear. Keeping it for those units avoids spending it here.
- **(4) Switchbacks** is mostly circle and radius work, which belongs to Unit 7.
- **(5) Boardwalk framing** risks reading as construction plans, and I didn't verify its sources.
- **(6) Jump angles** is ruled out by the repetition rule.

## 4. Recommended application

**Geometry chart studio.** The student is a junior frame-geometry designer at a fictional bike studio, drafting the chart for a fictional trail bike. The central question is: **"Every number on a geometry chart is a point, a segment or an angle. Can you draw the bike so the chart and the drawing agree?"**

Each mission adds one layer to the same side-view drawing:

1. **Layout (Points, Lines, and Planes).** Place and name the rear axle R, bottom bracket B, front axle F, head-tube top H and the two tire contact points.
   - The two contact points determine the ground line.
   - R, B and F are not collinear, so they fix the frame's plane.
   - That plane meets the ground plane in a line.
   - The steering axis is a line, and the seat tube is drawn as a ray from B.
2. **Measure (Segments and Angles).**
   - Wheelbase = rear-centre + front-centre: segment addition along the axle line, measured horizontally.
   - Classify the chart angles: the head angle is acute, its partner across the steering axis is obtuse, and the stack-to-reach corner is right.
   - Use angle addition at the bottom bracket.
3. **Relate (Angle Relationships).**
   - The fork's angle to the ground on the rear side is the supplement of the head angle (180° − 65° = 115°).
   - The steering axis leans 90° − 65° = 25° from vertical (complement).
   - Opposite angles where the steering axis crosses the ground line are vertical angles.
   - "Slacker by x°" becomes an angle equation.
4. **Align (Parallel and Perpendicular Lines).**
   - The axle line runs parallel to the ground (a stated assumption: equal wheel sizes on level ground).
   - The steering axis and seat tube are transversals, so corresponding and alternate-interior angles match the chart's head and seat angles.
   - Stack is perpendicular to reach, and trail is measured perpendicular to the steering axis.
   - **Prove-parallel:** if the corresponding angles at the axle line and at the ground both equal the head angle, the lines are parallel.
   - **Counterexample:** a mixed-wheel ("mullet") bike's axle line is not parallel to the ground.

The artifact is a printable **annotated geometry chart**: the student's own labelled drawing plus the chart table, built from saved answers.

It is the strongest option for three reasons:
- It uses every Unit 1 skill naturally, without decoration.
- It realizes the two existing topic hooks.
- It opens the unused frame-geometry concept, and that same bike can carry into Unit 3 (the frame's front and rear triangles; see question 2 in section 11).

## 5. Verified facts

All accessed 2026-11-28.

| # | Claim (exact, with units) | Source (title, organization, URL) | Tier | Where in the source | Scope / limits |
|---|---|---|---|---|---|
| F1 | Head angle is the angle, measured from horizontal, of the fork's steerer tube (the steering axis). | Seb Stott, "The ultimate guide to bike geometry and handling," BikeRadar (2020-09-11). https://www.bikeradar.com/features/the-ultimate-guide-to-bike-geometry-and-handling | B | Head angle definition | Definition only |
| F2 | Head angle is "the angle between the ground and the head tube"; trail bikes 64–66°, enduro around 63°, downhill low 60s, XC steeper. | Jamie Darlow, "Mountain bike geometry explained in 9 measurements," MBR (2020-09-01). https://www.mbr.co.uk/how-to-2/tech-advice/mountain-bike-geometry-326498 | B | Head angle section | Trade-press typical ranges, not a standard. A 2020 article, and angles have trended slacker. |
| F3 | Example size-medium head angles: 63° (downhill), 64° and 67° (trail), 68.5° (XC). Seat angles 75° (XC) and 78° (enduro). | Matt Wragg, "Mountain bike geometry: a beginner's guide," Canyon (2023-01-12). https://www.canyon.com/en-us/blog-content/mountain-bike-news/mountain-bike-geometry/b11012023.html | B | Head angle and seat angle sections | One manufacturer's own models. Product figures, not general rules. |
| F4 | Effective seat angle is the angle of the line from the bottom bracket to the centre-top of the seatpost at pedalling height. About 72–73° is described as most comfortable for most people on static bikes; full-suspension bikes often run steeper. | BikeRadar (F1) | B | Seat angle section | Context only. **Must not be presented as fit advice.** |
| F5 | Stack is the vertical distance, and reach the horizontal distance, from the centre of the bottom bracket to the centre-top of the head tube. | BikeRadar (F1); Canyon (F3) | B ×2 | Stack and reach sections | Vertical and horizontal, so they meet at a right angle (by definition) |
| F6 | Wheelbase is the rear-centre plus the front-centre. | BikeRadar (F1) ("the sum of the rear-centre plus the front-centre"); MBR (F2) ("chainstay length plus the front centre") | B ×2 | Wheelbase sections | BikeRadar and MBR measure chainstay/rear-centre horizontally. MBR defines front-centre as axle to BB without saying horizontal, so the lesson uses horizontal projections (A3). |
| F7 | Chainstay (rear-centre) is the horizontal distance from the BB centre to the rear axle. Typical: 430–450 mm on 29ers (MBR). Canyon examples: 432–445 mm. | MBR (F2); Canyon (F3) | B ×2 | Chainstay sections | Typical values |
| F8 | A typical mountain bike's rear-centre is about 35% of its wheelbase. Wheelbase approaching 1,300 mm in size large counts as long. | BikeRadar (F1); MBR (F2) | B | Rear-centre; wheelbase | Rules of thumb |
| F9 | BB drop is the vertical distance from the line connecting the wheel axles to the BB centre. | BikeRadar (F1) | B | BB drop definition | No typical value given, so any number used is an assumption (A5) |
| F10 | Mechanical trail is the distance between the front contact patch and the steering axis, measured at 90° to the steering axis. Fork offset is the distance between the front axle and the steering axis. Examples: 42 or 51 mm (29 in forks). | BikeRadar (F1) | B | Trail and offset sections | Gives a real perpendicular-distance definition |
| F11 | Climbing a 10% gradient slackens the effective seat angle by about 6°. | BikeRadar (F1) | B | Seat angle section | Consistent with arctan(0.10) ≈ 5.71°. Extension only. |
| F12 | "Waterbars need to be constructed at a 45- to 60-degree angle to the trail." They are "mostly useless for grades steeper than 20 percent." | USDA Forest Service, *Trail Construction and Maintenance Notebook*, 0723-2806-MTDC. https://www.fs.usda.gov/t-d/pubs/htmlpubs/htm07232806/page06.htm | A | Figure 18 caption; drainage text | For candidate 2 only. The same notebook elsewhere says "at least 45°", and a figure says 24–60°. |
| F13 | Climbing turns are built on slopes of 15% or less, with a 4–6 m (13–20 ft) radius. | USDA Forest Service Trail Construction and Maintenance Notebook (MTDC 0723-2806), climbing turns page. https://www.fs.usda.gov/t-d/pubs/htmlpubs/htm07232806/page12.htm | A | Climbing turns section | From search-result extracts only; I didn't open the page. **Not verified.** Candidate 4 only. |
| F14 | USGS topographic maps show true, grid and magnetic north arrows. A map bearing is corrected for declination by adding or subtracting it. | USGS, "Finding Your Way with Map and Compass." https://pubs.usgs.gov/fs//0079-99/report.pdf | A | Declination section | From search-result extracts only; I didn't open the PDF. **Not verified.** Candidate 3 only. |
| F15 | MADE, a handmade-bicycle show in Portland, Oregon, had more than 6,500 attendees in 2025. The 2026 dates are August 21–23 at Zidell Yards, with "more than 200 exhibitors." | Cycling Weekly (updated 2026-01-27). https://www.cyclingweekly.com/news/after-its-biggest-year-yet-made-confirms-2026-dates-and-return-to-portlands-zidell-yards | B | Article body | Event context. As of today (2026-11-28), the 2026 show has already happened, so check for later news. |

## 6. Modeling assumptions

| # | Assumption | What it simplifies | Why it's reasonable | Based on facts |
|---|---|---|---|---|
| A1 | The bike is drawn as a 2D side view in one plane, the frame plane. | Real frames have width and offset parts. | Geometry charts are side-view numbers. | F1–F10 |
| A2 | The bike stands on level ground, unloaded and unsagged, with equal-size wheels. Its axle line is therefore parallel to the ground line. | Rider weight, sag and tire squash, all of which change angles in reality. | Charts are quoted static. Equal radii put both axles at the same height above level ground. | F9; geometry |
| A3 | Rear-centre and front-centre are measured horizontally along the axle line, so wheelbase = rear-centre + front-centre exactly. | Some charts quote front-centre as a direct (diagonal) distance. | Projecting B onto the axle line gives three collinear points, which is what segment addition needs. | F6, F7 |
| A4 | The steering axis is a straight line through the head tube and the fork steerer. The head tube length and the fork's axle-to-crown length lie on it as collinear segments. | Fork offset puts the front axle slightly off the steering axis. | The offset is introduced only in mission 4, as a perpendicular distance. | F1, F10 |
| A5 | The BB sits a fixed distance below the axle line (fictional BB drop). | No source value | Only needed for a segment-addition question (axle height = BB height + BB drop). | F9 |
| A6 | A mixed-wheel bike is the counterexample to "the axle line is parallel to the ground". | Real wheel radii depend on tires. | It only needs "the two radii are unequal", not a value. | F3 mentions a mixed-wheel option. Radii are not sourced. |

**Proposed classroom numbers** (fictional bike, size M, chosen inside the sourced ranges):

| Value | Number | Sourced range it sits in |
|---|---|---|
| Head angle | 65° | 64–66° (F2) |
| Effective seat angle | 77° | 75–78° examples (F3) |
| Reach | 460 mm | Canyon examples (F3, F5) |
| Stack | 620 mm | Canyon examples (F3, F5) |
| Rear-centre | 440 mm | 430–450 mm (F7) |
| Front-centre (horizontal) | 790 mm | Gives the wheelbase below |
| Wheelbase | 1,230 mm | Rear-centre is 35.8% of it, close to F8's ~35% |
| BB drop | 30 mm | Fictional (A5) |
| Fork offset | 44 mm | Fictional, near F10's examples |

Derived values, checked:
- Supplement of the head angle: 115°
- Steering axis from vertical: 25°
- Supplement of the seat angle: 103°
- Practice variants use head angles of 62–68° and seat angles of 74–79°.

## 7. Fictional elements

- A fictional frame studio and a fictional trail bike (model name to be chosen; see question 4 in section 11).
  - Avoid any real brand name; the brand rule in `CLAUDE.md` applies.
  - Students see: "Fictional studio and bike. Numbers are chosen to look like real trail-bike charts, but they are not any real bike."
- A fictional lead designer who writes the opening brief.
- The chart dataset and the practice-set bikes are all fictional.

## 8. Careers

| Career | What they do | Math connection | Source |
|---|---|---|---|
| Mechanical engineer (bike product and frame design) | "Design, develop, build, and test mechanical and thermal sensors and devices," using analysis and computer-aided design. Median pay $104,110 (May 2025). Typical entry: bachelor's degree. | Every chart dimension is a segment or an angle set in CAD. | BLS Occupational Outlook Handbook. https://www.bls.gov/ooh/architecture-and-engineering/mechanical-engineers.htm |
| Mechanical drafter | Convert engineers' designs into technical drawings specifying dimensions. Median pay $71,550 for mechanical drafters (May 2025). Typical entry: associate's degree. | Precise naming of points and lines, with parallel and perpendicular reference lines | BLS OOH, Drafters. https://www.bls.gov/ooh/architecture-and-engineering/drafters.htm |
| Bicycle repairer / mechanic | "Repair and service bicycles." Median annual wage $38,320; 13,980 employed (May 2023; excludes self-employed). | Reading geometry charts when checking frames and fitting parts | BLS OEWS 49-3091. https://www.bls.gov/oes/2023/may/oes493091.htm |
| Frame builder (independent) | Hand-builds frames in a jig to a drawn geometry | Angles and lengths set the jig | Context only: the MADE show (F15). I found no Tier A/B career source. Name as context, not with pay figures. |

## 9. Events and industry examples

- **MADE handmade bike show** (Portland, OR): where independent frame builders show their work (F15). Named as context only.
- **Manufacturers' published geometry charts:** the Canyon guide (F3) is one example. The lesson can say "real brands publish charts like this" without presenting any brand's bike as the lab's.

## 10. Required disclaimers

The lesson must show this wording:

> "The bike, the studio and every number on its chart are fictional. They are chosen to look like real trail-bike charts but are not any real bike. Real brands are named only as context, not affiliation."

> "This is a geometry model, not bike-fit or setup advice. Real angles change with rider weight, suspension sag, tires and terrain. Don't choose or adjust a bike from these numbers."

> "Ranges quoted from cycling publications describe typical bikes at the time they were written, not rules."

## 11. Open questions for the owner

1. **Approve the concept?** Choose the Geometry chart studio (recommended), or switch to water-bar drainage (candidate 2) or map and compass (candidate 3).
2. **One bike through the Geometry course?** Should this fictional bike be the continuing model for Unit 3 (Triangles: the front and rear triangles, the angle sum, where the head-tube and seat-tube lines meet at 180° − 65° − 77° = 38°)? If yes, Unit 1 shouldn't use triangle angle sums.
3. **Mixed-wheel counterexample:** include it in mission 4 as the prove-parallel and counterexample case, or leave it out to keep Unit 1 simple?
4. **Studio and bike names:** any preference? They need checking against real brands before use.
5. **Angle precision:** whole degrees only, or half degrees (63.5°, as real charts often use)?
