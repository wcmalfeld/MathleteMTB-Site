---
slug: geometry-u1-foundations-of-geometry
stage: research
status: proposed
approved_by:
approved_on:
approval_note:
---

# Research brief: Geometry Unit 1, Foundations of Geometry

> Rules: `curriculum/workflow.md` (gates) and `curriculum/mtb-research/source-guidelines.md` (sources, facts vs assumptions). Fill every section. Write "none found" rather than guessing.

## 1. Scope

- **Course and unit:** Geometry (`geo`), Unit 1: Foundations of Geometry (from `curriculum/course-map/geometry.md`). This is the first Geometry lesson; the only live Geometry coverage is Map the Line on Unit 9 Slope Review.
- **Topics and their skills to exercise:**

| Topic (id) | Skills |
|---|---|
| Points, Lines, and Planes (`geo.points-lines-and-planes`) | `name-figures`: Name points, lines, rays, segments and planes · `intersections`: Describe intersections of lines and planes · `postulates`: Use basic postulates about points, lines and planes |
| Segments and Angles (`geo.segments-and-angles`) | `segment-addition`: Use the segment addition postulate · `measure-angles`: Measure and classify angles · `angle-addition`: Use the angle addition postulate |
| Angle Relationships (`geo.angle-relationships`) | `complementary-supplementary`: Use complementary and supplementary angles · `vertical-angles`: Use vertical angles · `solve-angle-equations`: Write and solve equations from angle relationships |
| Parallel and Perpendicular Lines (`geo.parallel-and-perpendicular-lines`) | `transversal-angles`: Name and use angle pairs formed by a transversal · `prove-parallel`: Use angle pairs to show lines are parallel · `perpendicular`: Use properties of perpendicular lines |

- **Already covered by:** nothing yet (all four topics are listed as gaps in the course map).

## 2. Scenarios to avoid

From `curriculum/mtb-research/used-concepts.md` and `curriculum/lesson-library/index.md`:

- **Jump trajectories** (heavily used, and already the hook for most Geometry topics in `content/classes/curriculum.mjs`). This brief does not use jumps.
- **Bike parks, trail crews and building features** (heavily used: Dream Line Project, Bike Park Blueprint Lab, Uplift, Trail Builder). The runner-up (drainage) touches trail crews, which is one reason it is not first choice.
- **Trail profiles, slope and grade** (Map the Line; also the only live Geometry coverage, Unit 9). The recommendation measures angles from the ground, never grade or slope.
- **Suspension, sag and damping** (Suspension & Systems Lab, Race-Day Workshop). Candidate 5 (instant centre) leans on suspension and is set aside partly for this.
- **Bike product development** (Project Evolve) and **frame protection film** (Wrap Lab) involve bikes as products, but neither uses frame geometry. The recommendation is about reading the shape of a frame, a clearly different angle.

The recommended concept, **bike fit and frame geometry**, is on the "Not yet used" list.

## 3. Candidate applications (at least five)

| # | Application | Skills it exercises | Real-world grounding found (tier) | Repetition risk | Fit (1–5) |
|---|---|---|---|---|---|
| 1 | **Reading a geometry chart.** Students decode a frame's geometry chart and side-view drawing: name the steering axis, seat-tube line, ground line and frame plane; use head angle and seat angle with their supplements and complements; add segments (front centre + rear centre = wheelbase); add angles (actual vs effective seat angle); and use the ground line and the horizontal reach line as parallels cut by the head-tube and seat-tube transversals. | All 12: name-figures, intersections (steering axis meets the ground plane; frame plane meets the ground plane), postulates, segment-addition, measure-angles, angle-addition, complementary-supplementary, vertical-angles, solve-angle-equations, transversal-angles, prove-parallel, perpendicular (stack is perpendicular to reach) | Yes: definitions and typical ranges from trade press and a manufacturer (Tier B, several independent): F1–F12 | Low ("bike fit and frame geometry" is unused) | **5** |
| 2 | **Drainage crew: waterbars.** Students lay out waterbars across a trail tread, treating the tread edges as parallel lines and each bar as a transversal set at 45–60° to the trail; they find the other seven angles, check that bars are set within the range, and use angle equations. | transversal-angles, prove-parallel, complementary-supplementary, vertical-angles, solve-angle-equations, measure-angles; segment-addition (bar spacing along the trail) only lightly; little on points/lines/planes or angle-addition | Yes: USFS *Trail Construction and Maintenance Notebook* (2007), Tier A: waterbars at 45–60° to the trail (F13) | Medium (trail drainage itself is unused, but trail crews and building are heavily used) | 4 |
| 3 | **Trail junctions and map navigation.** Students describe where trails cross on a map as intersecting lines and use vertical angles and linear pairs at junctions. | intersections, vertical-angles, complementary-supplementary, name-figures | Weak: no IMBA figure for a junction angle found. The only degree figure is an FHWA right-angle rule for a trail's final approach to a road crossing (stock/equestrian guidance), which is not MTB-specific | Low ("navigation, maps and bearings" unused), though bearings belong more to Precalculus | 2 |
| 4 | **Boardwalks and puncheon bridges.** Students treat stringers as parallel lines and decking as perpendicular crosspieces, and check angles. | parallel, perpendicular, transversal-angles | Partial: USFS *Wetland Trail Design and Construction* (2007) covers stringers and decking (e.g. "the deck should extend at least 4 inches beyond the stringers") but does not state their orientation in what was read; the FRP trail-bridge guide describes crosspieces spanning the trusses but no angles. Orientation would have to be an assumption | Medium (trail building is heavily used) | 2 |
| 5 | **Suspension instant centre.** Students draw lines through linkage pivots and find where they intersect (the instant centre). | intersections, name-figures, postulates (two points determine a line) | Yes: BikeRadar (Tier B, 2010): the instant centre is where a line through the upper pivots meets a line through the lower pivots, and it moves through the travel | Medium (suspension already used; Geometry Unit 4 already hooks four-bar linkages) | 2 |

Why each candidate that isn't recommended was set aside:

- **2, Drainage (runner-up):** the strongest Tier A grounding of all, and a very clean transversal picture. But it really only serves one topic and a half (Angle Relationships, Parallel and Perpendicular Lines); points, lines and planes and segment/angle addition would be decoration. It also sits inside the heavily used "trail crews" family. It would make an excellent focused mission inside a later Geometry lab, or a second Unit 1 lesson.
- **3, Junctions:** no MTB-specific source gives a junction angle, so any angle would be invented. The math (vertical angles at a crossing) is real but thin.
- **4, Boardwalks:** grounding doesn't state the geometry we'd need (orientation), so the core relationship would be an assumption, and the context is trail building again.
- **5, Instant centre:** good for one skill (intersecting lines) and real, but too narrow for a unit; the mechanics (anti-squat, migrating IC) are beyond Unit 1 and the honest version would need lots of caveats. Suspension is already used.

## 4. Recommended application

**"Read the Numbers": decoding a mountain bike geometry chart.** The student plays a junior frame designer at a fictional frame studio (or a shop's fit specialist) who has to read, check and explain the geometry charts of three fictional trail bikes for a rider deciding between them. The central question: *what do the numbers on a geometry chart actually measure, and how do they fit together?* Every number on a real geometry chart is a point, line, segment or angle on one drawing, so the unit's skills are necessary, not decoration: you can't say what "head angle 64°" means without naming the steering axis and the ground line (Points, Lines, and Planes); wheelbase and saddle height are built from segments that add (Segments and Angles); the angle a fork makes with the ground in front of the bike, or with a vertical, comes from linear pairs and complements (Angle Relationships); and stack and reach are perpendicular measurements whose horizontal reference is parallel to the ground, so the head-tube line is a transversal that makes the head angle reappear at the reach line (Parallel and Perpendicular Lines). It's the strongest option because it uses a real, documented artefact riders actually read when they buy a bike (F1–F9), it covers every one of the 12 skills, the concept is unused, and it builds naturally as an interactive: a side-view frame drawing where students drag the steering axis or seat tube and watch the linked angles update. It also sets up later Geometry units (the front triangle in Unit 3, linkages in Unit 4), which is good for a first Geometry lesson.

**How it covers every topic:**
- **Points, Lines, and Planes:** name the bottom-bracket point B, the axles, the steering axis (line), the seat-tube ray from B, the segments stack and reach, the ground plane and the frame's centre plane. The steering axis (a line) meets the ground plane at one point (F10); the bike's centre plane meets the ground plane in a line through both tyre contact points (model, A2). Postulates: two points determine a line (two axle points determine the wheelbase line); three non-collinear points determine a plane.
- **Segments and Angles:** wheelbase = front centre + rear (chainstay) centre along one line (F6, with A4); seat tube length + exposed seatpost along one line (A5). Head angle and seat angle are measured and classified (acute; their supplements obtuse). Angle addition: effective seat angle = actual seat angle + the angle between the two lines from B (F4, A6).
- **Angle Relationships:** the angle between the fork line and the ground on the other side of the contact point is the supplement of the head angle (linear pair); the angle between the head tube and a vertical line is its complement; where the steering axis crosses the ground line, opposite angles are vertical angles. Angle equations come from these: for example, if the fork-to-ground angle is (2x + 25)° and the head angle is (x + 20)°, they form a linear pair, so 3x + 45 = 180, x = 45, giving a 65° head angle and a 115° supplement.
- **Parallel and Perpendicular Lines:** reach is horizontal and stack is vertical, so they are perpendicular (F3). The horizontal reference line through the bottom bracket is parallel to the ground line (A1), so the head-tube line and the seat-tube line are transversals cutting two parallels: corresponding and alternate interior angles all equal the head angle (or seat angle). Students use the converse to check whether a drawing's reference line really is parallel to the ground.

## 5. Verified facts

| # | Claim (exact, with units) | Source (title, organization, URL) | Tier | Where in the source | Accessed | Scope / limits |
|---|---|---|---|---|---|---|
| F1 | Head angle is "the angle between the ground and the head tube (and therefore the fork)". Typical head angles: trail bikes 64–66°, enduro around 63°, downhill in the low 60s. | "Mountain bike geometry explained", Jamie Darlow, MBR (mbr.co.uk), 1 Sep 2020. https://www.mbr.co.uk/how-to-2/tech-advice/mountain-bike-geometry-326498 | B | "Head angle" section | 2026-11-28 | One magazine's typical ranges, 2020; not a standard |
| F2 | "The head angle is the angle of the head tube in relation to the ground." In the '90s "it was common for mountain bikes to have a 71-degree head angle, give or take a degree", and "over time we have slowly seen head angles get slacker even on cross-country race bikes." | "Geometry School: Head-on with head angles", Ron Koch, Mountain Bike Action, 10 Nov 2022. https://mbaction.com/?p=128761 | B | Opening paragraphs | 2026-11-28 | Approximate historical value ("give or take a degree"); general trend, not a dataset |
| F3 | Stack is the vertical distance from the bottom bracket to the top of the head tube; reach is the horizontal length from the bottom bracket to the head tube. | "Mountain bike geometry: a beginner's guide", Canyon (manufacturer), 12 Jan 2023. https://www.canyon.com/en-us/blog-content/mountain-bike-news/mountain-bike-geometry/b11012023.html ; and "The bike geometry Bible", Liam Mercer, off.road.cc, 10 May 2022 (stack: "measurement taken vertically from the bottom bracket to the top of the head tube"). https://road.cc/offroad/content/feature/the-bike-geometry-bible-everything-you-need-to-know-about-the-shape-of-your-bike | B (two independent) | Canyon: "Reach" and "Stack" sections; road.cc: "Stack" section | 2026-11-28 | Definitions only. road.cc doesn't define reach; MBR defines reach as horizontal distance from the top of the head tube centre to "an imaginary vertical line" (through the BB) |
| F4 | Actual seat angle is "the angle of the seat tube relative to the ground"; effective seat angle "uses a line drawn through the centre of the bottom bracket to the centre of the seat post" (at saddle height), and the effective angle is always steeper than the actual. | MBR, Darlow 2020 (as F1) | B | "Seat angle" section | 2026-11-28 | One source for the "always steeper" statement; road.cc (F3 source) separately says kinked or curved seat tubes are slacker but "tailored to achieve the effect of a steeper angle", which is consistent |
| F5 | Canyon's own medium-size examples: head angles Sender 63°, Spectral 64°, Neuron 67°, Lux 68.5°; seat angles Lux 75°, Strive 78°; reach Neuron 433 mm, Spectral 460 mm, Strive 480 mm; stack Lux 582 mm, Neuron 614 mm, Torque 632 mm; chainstay Lux 432 mm, Sender 445 mm. | Canyon, 2023 (as F3) | B | Per-measurement sections | 2026-11-28 | Those products' figures (medium frames) as published in that article, never a general rule; may differ from current model years |
| F6 | Front centre is "the distance from the centre of the front axle to the middle of the BB"; chainstay length is given as "the horizontal measurement between the centre of the rear wheel and the centre of the BB"; "add the chainstay and front centre measurements together to get the wheelbase." Long: wheelbase approaching 1,300 mm in size large. | MBR, Darlow 2020 (as F1) | B | "Front centre", "Chainstay", "Wheelbase" sections | 2026-11-28 | The article's simplified description; real charts often give chainstay as the straight axle-to-BB distance, so the sum is exact only for horizontal distances (see A4). road.cc says wheelbase is "very much the sum of a range of other measurements" (consistent, less specific) |
| F7 | Bottom bracket height is measured from the ground to the centre of the BB; BB drop "denotes how low the BB sits underneath the wheel hubs". | road.cc, Mercer 2022 (as F3); MBR 2020 (BB height: "the distance from the centre of the bottom bracket to the ground") | B (two) | "BB height/drop" sections | 2026-11-28 | Definitions; road.cc notes BB height is measured with suspension uncompressed |
| F8 | In a tracked sample of 43 top-selling trail bikes (size large) from two dozen brands, average head tube angle was 68° in 2016 and 64.8° in early 2026; by fork travel: 140 mm 65.3°, 150 mm 64.7°, 160 mm 64.3°. | "2026 trail bike geo: The end of longer, lower, slacker? Not so fast.", Jeff Barber, Singletracks, 8 Jan 2026. https://www.singletracks.com/mtb-gear/2026-trail-bike-geo-the-end-of-longer-lower-slacker-not-so-fast/ | B | Head tube angle section and fork-travel table | 2026-11-28 | One outlet's own sample, size large, default flip-chip settings; a trend in one category, not all bikes |
| F9 | Head angles of 2016 trail bikes: "most manufacturers have found the sweet spot to be around 67 degrees" (27.5"), with 29ers about one degree steeper; seat tube angles "have settled around 74 degrees across the board". | "Is there a consensus on ideal trail bike geometry? Top brands compared", Aaron Chamberlain, Singletracks, 5 Dec 2016. https://www.singletracks.com/mtb-gear/is-there-a-consensus-on-ideal-trail-bike-geometry-top-brands-compared/ | B | Head tube angle and seat tube angle sections | 2026-11-28 | 2016 snapshot of selected full-suspension trail bikes; not the same sample as F8 |
| F10 | Trail is "the horizontal distance between the contact point of the front wheel" and "the point at which the imaginary extension of the steering axle meets the ground"; fork offset is the distance between the wheel axle and the straight line through the head tube; offset, steering angle and wheel size together influence trail. | "Fork offset – bike technology quickly explained", Dimitri Lehner, BIKE Magazin (English edition), 2 Sep 2022. https://www.bike-magazin.de/en/components/forks-or-damper/fork-offset-bike-technology-quickly-explained/ ; and "Trail: the often overlooked number that defines how a bike feels", Ronan Mc Laughlin, Escape Collective, 9 Mar 2025 (same definition: where an imaginary line through the head tube would meet the ground). https://escapecollective.com/trail-the-often-overlooked-number-that-defines-how-a-bike-feels/ | B (two independent) | BIKE: definition paragraphs; Escape Collective: opening (rest paywalled) | 2026-11-28 | Escape Collective's examples are road and gravel bikes, so the MTB application rests on BIKE Magazin; the definition is general. Use only qualitatively (the steering axis line meets the ground at a point); no trail formula is used |
| F11 | Bespoked is a handmade bicycle show celebrating "the craft of frame building", begun in the UK in 2011, with shows in London, Dresden and Osaka; it says "independent framebuilders shape the future of cycling". | Bespoked, "About" (event organizer). https://bespoked.cc/about | A (organizer's own page) | About page | 2026-11-28 | Organizer's self-description; 2026 dates not on that page (trade press reports London, Dresden, Osaka in 2026: https://escapecollective.com/made-and-bespoked-shows-announce-2026-dates/ — not opened, so not used as a fact) |
| F12 | The International Bike Fitting Institute (IBFI), a not-for-profit founded by fitter Andy Brooke, set up a points-based certification placing fitters in one of four levels, with certified fitters listed in a find-a-fitter database. | "International Bike Fitting Institute aims for new global standard and qualification", Mark Sutton, Cycling Industry News, 30 May 2016. https://cyclingindustry.news/bikefittingqualification/ | B | Whole article | 2026-11-28 | 2016 launch report; the scheme has since been revised (not verified what it looks like now) |
| F13 (runner-up) | "Waterbars need to be constructed at a 45- to 60-degree angle to the trail"; on steeper grades they "are prone to clogging if they are at less than a 45-degree angle to the trail"; grade reversals are "much more effective than waterbars". | *Trail Construction and Maintenance Notebook*, 0723-2806-MTDC, USDA Forest Service, July 2007 (Hesselbarth, Vachowski, Davies). https://www.fs.usda.gov/t-d/pubs/htmlpubs/htm07232806/page06.htm | A | Page 6, Figure 18 caption and text; Figure 11 caption | 2026-11-28 | Federal trail guidance for all trail users, not MTB-specific; for the runner-up only |

## 6. Modeling assumptions

| # | Assumption | What it simplifies | Why it's reasonable | Based on facts |
|---|---|---|---|---|
| A1 | The bike stands upright on flat, level ground with suspension unsagged, so the ground is a straight line in the side view and the horizontal reference through the bottom bracket (the line reach is measured along) is parallel to it. | Real bikes sit at sag, on uneven ground; charts are drawn static and unsagged | Geometry charts are defined from horizontal and vertical reference lines (F1, F3) and BB height is measured with suspension uncompressed (F7) | F1, F3, F7 |
| A2 | The frame, wheels and both tyre contact points lie in one flat "centre plane" that meets the ground plane in a straight line. | Real tyres have contact patches, not points; frames aren't perfectly flat | A side-view chart treats the bike as a 2-D drawing; contact points as points is the usual idealisation | F10 (contact point), F3 |
| A3 | The steering axis is the straight line through the head tube; the fork leg is drawn along it. | Real forks have offset: the axle sits ahead of the steering axis (F10) | Head angle is defined as the head tube's (and so the fork's) angle to the ground (F1); offset is acknowledged in the lesson but not used in calculations | F1, F10 |
| A4 | Front centre and rear centre are taken as horizontal distances from the BB, so front centre + rear centre = wheelbase exactly (segment addition on the ground-parallel line). | Real charts often give chainstay as a straight axle-to-BB length and the BB sits below the axles (BB drop), so the true sum differs slightly | MBR describes exactly this sum (F6) and defines chainstay horizontally; BB drop (F7) is named as the reason real numbers don't add exactly | F6, F7 |
| A5 | The seatpost extends along the seat-tube line, so seat tube length + exposed seatpost = BB-to-saddle distance along that line. | Real saddles have setback and clamp offsets; curved seat tubes aren't straight | Makes a clean collinear segment-addition example; curved/kinked seat tubes are mentioned as why effective and actual differ (F4) | F4 |
| A6 | Effective and actual seat-tube lines both start at the BB, so effective seat angle = actual seat angle + the small angle between the two lines (angle addition). | Real effective angle depends on saddle height and, on full-suspension bikes, on sag | Matches MBR's definitions (both measured from the BB; effective steeper) (F4) | F4 |
| A7 | All bikes in the lesson are fictional, with numbers chosen inside the documented ranges. | Real model-year charts | Avoids presenting a real product as ours while keeping proportions real | F1, F2, F5, F8, F9 |

The proposed classroom numbers (nice values that keep real proportions), all fictional:

- **Bike A ("trail"):** head angle 65°, actual seat angle 74°, effective seat angle 77°, reach 470 mm, stack 620 mm, front centre 800 mm, rear centre 435 mm (wheelbase 1,235 mm). Within F1 (trail 64–66°), F5, F6, F8.
- **Bike B ("cross-country"):** head angle 68°, effective seat angle 75°, front centre 760 mm, rear centre 430 mm. Within F5 (Lux 68.5°, 75°).
- **Bike C ("gravity"):** head angle 63°, effective seat angle 78°, front centre 830 mm, rear centre 445 mm. Within F1 (enduro around 63°), F5.
- **Historical comparison:** a 71° head angle (F2) beside today's average 64.8° (F8), a 6.2° change, for angle-equation work.
- **Derived angles students find** (these are computed from the assumptions, not facts): fork-to-ground supplement for 65° is 115°; head tube to vertical is 25°; corresponding angle at the reach line 65°.

## 7. Fictional elements

- **The studio and its bikes:** an invented frame studio and three invented bikes (A, B, C above). The name must be checked not to match a real brand (see open questions). Students see: *"Fictional frame studio and bikes. Numbers are made up but sit inside real ranges published by bike magazines and manufacturers."*
- **The rider/client:** an invented rider choosing between bikes, with no real person's data. Label: *"Fictional rider."*
- **Drawings:** simplified side-view drawings. Label: *"Simplified drawing: real bikes have fork offset, curved tubes and suspension sag."*
- No real product is presented as one of ours. If Canyon's figures (F5) are shown, they are shown as Canyon's published examples, as context with a link.

## 8. Careers

| Career | What they do | Math connection | Source |
|---|---|---|---|
| Framebuilder (independent / custom) | Designs and builds bicycle frames; exhibits at handmade bike shows | Chooses tube angles and lengths; every frame drawing is points, lines and angles | Bespoked, About (Tier A, organizer): https://bespoked.cc/about (F11) |
| Bike fitter | Fits riders to bikes; certified through schemes such as IBFI's four-level certification | Compares fit numbers such as stack, reach and seat angle across bikes | Cycling Industry News, 2016 (Tier B): https://cyclingindustry.news/bikefittingqualification/ (F12) |
| Bike product / frame design engineer at a manufacturer | Sets a bike's published geometry | Same as above, at production scale | **Not verified:** no official job listing or Tier A/B careers page was opened. Canyon's guide (F5) shows manufacturers publish and explain geometry, but not who does the work. Mention only after sourcing |

## 9. Events and industry examples

- **Geometry charts as a real artefact:** manufacturers publish and explain them (Canyon guide, F3/F5); magazines teach readers to read them (MBR, F1; road.cc, F3).
- **The "longer, lower, slacker" trend:** from about 71° head angles in the 1990s (F2) to a 64.8° trail-bike average in 2026 (F8). A real, documented change students can quantify with angle equations.
- **Bespoked handmade bicycle show** (London, Dresden, Osaka): framebuilding as a craft (F11). Named as context only.
- No affiliation with any of these organizations is implied.

## 10. Required disclaimers

- *"The bikes, studio and rider in this lesson are fictional. Their numbers are made up but sit inside ranges published by real bike magazines and manufacturers."*
- *"These drawings are simplified models: real bikes have fork offset, curved tubes, tyre contact patches and suspension sag, so real charts won't add up exactly."*
- *"This lesson isn't bike-fit or buying advice. Choosing or adjusting a bike is a job for a qualified fitter or shop and the manufacturer's own guidance."*
- Where real figures are shown: *"Real figures are cited as context, with links. Mathlete isn't affiliated with these organizations."*

## 11. Open questions for the owner

1. **Approve the concept?** Geometry-chart decoding ("Read the Numbers") as recommended, or the runner-up (waterbar drainage)? Or fold drainage in as one short mission inside the geometry lab?
2. **Student role:** junior frame designer at a fictional studio, or fit specialist at a fictional shop? (Affects the careers framing; the manufacturer-engineer career still needs a source.)
3. **Fictional studio name:** do you have one? Any name will be checked against real bicycle brands before use.
4. **Real chart figures:** show Canyon's published example numbers (F5) as cited context, or keep every number on screen fictional?
5. **Trail (fork offset):** include the qualitative idea that the steering axis meets the ground ahead of the tyre contact point (a line meeting a plane), or leave fork offset out entirely to keep Unit 1 simple?
6. **Scope:** all four Unit 1 topics in one lab (as other units have done), or split Parallel and Perpendicular Lines into its own lesson?
7. **Owner lead, not verified: "70% of riders don't know their bike's head angle."** Supplied by the owner on 2026-11-29 as a possible hook, from a Reddit thread (https://www.reddit.com/r/MTB/comments/1abc23/do_you_know_your_head_angle/). Reddit is a Tier C source (a forum), so it can't support a stated fact. What was tried on 2026-11-29: the thread couldn't be opened (reddit.com refuses automated fetches), so its wording, sample and method are unknown; a web search for a survey of how many riders know their head angle found none. Related findings that do **not** confirm it: an Enduro MTB reader survey on how well buyers had their bikes explained (https://enduro-mtb.com/en/performance-gap/, not opened, and not about head angle), a Singletracks reader poll on reach, and the Vital MTB 2021 audience survey (demographics and buying habits only). It stays out of the fact table, and no lesson may present it as a statistic. **Question:** do you know of a Tier A or B source for it (a published survey with its sample)? If not, the hook can be made honestly without the number, for example: a question with no number in it (*"Do you know your bike's head angle, and what it actually measures? By the end of this lab, you will."*), or a fictional class poll, labelled fictional.
