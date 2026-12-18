---
slug: geometry-u9-coordinate-geometry
sport: mtb
stage: research
status: approved
approved_by: owner
approved_on: 2026-12-18
approval_note: "Approved in chat (Gate A), candidate 3, laying out an XCO race venue on the map grid: “approve the Unit 4 plans and the race-venue concept”"
---

# Research brief: Mathlete MTB, Geometry Unit 9, Coordinate Geometry

> Rules: `curriculum/workflow.md` (gates) and `curriculum/source-guidelines.md` (sources, facts vs assumptions), plus `curriculum/mtb-research/README.md` (areas, source examples and limits). Fill every section. Write "none found" rather than guessing.
>
> **Pages that wouldn't open** (all in §11): the USGS FAQ on reading UTM coordinates (timed out twice), American Trails' survey-tools page (HTTP 403), pedbikesafe.org's crossing countermeasure (error page), Red Bull's XCO guide (empty to automated reading). The USGS fact sheet (F1–F4) covers everything the FAQ would have.

## 1. Scope

- **Course and unit:** Geometry, Unit 9: Coordinate Geometry (`curriculum/course-map/geometry.md`). It's the course's last unit.
- **Topics and their skills to exercise:**

| Topic (id) | Skills |
|---|---|
| Distance Formula (`geo.distance-formula`) | `use-distance` (distance between two points), `distance-and-pythagoras` (connect the formula to the Pythagorean theorem), `perimeter-on-grid` (perimeters on a grid) |
| Midpoint Formula (`geo.midpoint-formula`) | `find-midpoint`, `find-endpoint` (an endpoint from a midpoint), `midpoint-applications` |
| Slope Review (`geo.slope-review`) | `calculate-slope` (from two points), `parallel-perpendicular-slopes`, `classify-with-slope` (classify figures using slope) |
| Equations of Lines (`geo.equations-of-lines`) | `write-line-equations` (slope-intercept and point-slope), `parallel-perpendicular-lines`, `perpendicular-bisectors` |
| Coordinate Proofs (`geo.coordinate-proofs`) | `place-figures` (on a coordinate plane), `prove-with-coordinates` (with distance, midpoint and slope), `classify-on-grid` (triangles and quadrilaterals) |

- **Already covered in this sport by:** only Slope Review, by Map the Line (`learning-lab/slope-lab/`, Algebra 1, Stage 3: Measure the Grade). Distance, Midpoint, Equations of Lines and Coordinate Proofs have nothing. Mathlete Ski has nothing for any Geometry unit.

## 2. Scenarios to avoid

From `mtb-research/used-concepts.md` and `lesson-library/index.md`:

| Close concept | Used by | How this brief stays clear |
|---|---|---|
| Trail profiles, slope and grade | Map the Line (Algebra 1) | Map the Line's slope is a trail's **grade**: rise over run in a side view. Here slope is a **direction on a map** (northing over easting, a plan view). The lab should say so: the same formula, a different picture. |
| Trail maps and map scale, a 1:24,000 sheet | Quad Sheet (Geometry U6) | Quad Sheet is about scale (similarity). This unit reads the map's **grid** (coordinates in metres), not its scale. |
| Trail signs, markers and a loop map | Wayfinder (Geometry U4) | Wayfinder's signs are shapes (polygons). Here the course arrows are **positions** (midpoints and distances along a line). |
| Race timing, splits and analytics (heavily used) | Split Report, Race Intelligence, Strava Showdown | The recommended concept is a race **course's layout on a map**, not results or times. No timing data. |
| Bike parks, trail crews and building features (heavily used) | Dream Line, Bike Park Blueprint, Uplift | The setting is a race venue's map for one event, not building features. |
| UTM grid coordinates as translations | considered and set aside in the Geometry U5 brief (candidate 3) | Never built. Here the grid is the coordinate plane itself, and the U5 idea (moving between the real grid and a local one) is a one-step recap. |

## 3. Candidate applications (at least five)

**Variety rule:** five candidates from five areas (navigation and the outdoors; bike design and fit; racing and events; trail building and maintenance; parks and operations). Two are from the "Not yet used" list: candidate 1 (navigation and bearings) and candidate 5 (lift and shuttle logistics).

**Pass 1 (quick check):**

| # | Application (what the student does) | Area | Skills it exercises | Grounding found in pass 1 (tier, or "none found") | Repetition risk (what it's close to) |
|---|---|---|---|---|---|
| 1 | **Trail network on the map grid.** A trail alliance's GIS mapper reads trail junctions as UTM grid coordinates (metres east and north), finds straight-line distances between them, halfway points, the direction of straight sections, a new connector's equation, and proves a parcel is a rectangle. | navigation and the outdoors (not yet used: navigation and bearings) | all 15 | **Tier A:** USGS Fact Sheet 077-01 (the UTM grid is a perpendicular grid in metres, 1,000 m lines on 1:24,000 maps); USFS Trail Construction and Maintenance Notebook (flagging, GPS as a scouting tool); BLS career pages | Quad Sheet's map (scale) and Wayfinder's loop map: same kind of picture, different maths |
| 2 | **The frame in coordinates.** Put the bottom bracket at the origin: stack and reach are the head tube's coordinates. Distances give the front centre and wheelbase, slopes give tube directions, line equations the head tube's axis. | bike design and fit | distance, midpoint, slope, lines; proofs weaker (a linkage as a parallelogram) | **Tier B only:** manufacturers' and retailers' geometry guides define stack and reach (Canyon, BikeRadar, road.cc) | Drawing Board (Geometry U1) already uses the frame's side view and geometry chart (used once) |
| 3 | **Laying out a cross-country race venue on the map grid.** A race organiser's mapping crew plots a fictional XCO venue on the grid: the start zone (a rectangle the UCI sizes), the course arrows 10 m either side of each junction, feed zones spaced around the lap, straight sections' directions, spectator crossings perpendicular to the course, and a proof that the start box is a rectangle. | racing and events | all 15, each one needed by a rule or a map task | **Tier A:** UCI Cycling Regulations Part 4 (2026 edition), with start-zone, arrow and feed-zone rules in metres; the 2024 UCI MTB World Championships' official XCO communiqué (4.0 km lap, one double feed/tech zone, GPS trackers on elite riders); USGS Fact Sheet 077-01 for the grid | Race timing is heavily used, but this is the course's **layout**, with no times |
| 4 | **Flagging a new trail corridor.** A crew's GPS waypoints along a proposed line become coordinates; distances and directions between flags; the corridor's centre line. | trail building and maintenance | distance, midpoint, slope, lines; proofs thin | **Tier A:** USFS Trail Construction and Maintenance Notebook (flagging marks the layout; GPS among scouting tools). American Trails' tools page didn't open (§11). | Trail crews are heavily used (Dream Line, Bike Park Blueprint, Uplift, Panel Point, Runoff) |
| 5 | **Shuttle and lift logistics.** Pickup and drop-off points on a park map; a pickup equidistant from two trailheads (a perpendicular bisector); route lengths. | parks and operations (not yet used: lift and shuttle logistics) | distance, midpoint, perpendicular bisectors; little need for slope or proof | **Operator pages only** (Waitangi, Coronet Peak, Falls Creek shuttle pages): Tier B at best, no layout rules | Uplift (bike-park operations) |

**Scores** (1–5 each):

| # | Math is necessary | Real grounding | Low repetition | Engaging for students | Feasible as an interactive | Total /25 |
|---|---|---|---|---|---|---|
| 1 | 5 | 5 | 4 | 3 | 5 | **22** |
| 2 | 4 | 3 | 3 | 4 | 5 | **19** |
| 3 | 5 | 5 | 4 | 5 | 5 | **24** |
| 4 | 4 | 4 | 2 | 3 | 5 | **18** |
| 5 | 3 | 2 | 5 | 3 | 4 | **17** |

**Pass 2 (deep sourcing):** candidates 3 and 1. Both rest on the same USGS grid facts (F1–F4); candidate 3 adds the UCI rules (F5–F14) and the Worlds communiqué (F15).

Why the others were set aside:
- **2, the frame in coordinates:** only Tier B sources define stack and reach (each maker measures them its own way), and it repeats Drawing Board's frame chart. Coordinate proof is weak there.
- **4, flagging a corridor:** trail crews are the most-used MTB setting, and a flag line gives few honest uses for line equations or proofs.
- **5, shuttle logistics:** no Tier A grounding found, and it barely needs slope or proof.

## 4. Recommended application

**Candidate 3: laying out a cross-country race venue on the map grid.** The student is the junior mapper on a fictional race organiser's course crew, preparing the venue map for a fictional XCO event. The central question: *"Where does everything go, and can we prove the layout meets the rules?"* The UCI's regulations state the layout rules in metres: a start zone at least 8 m wide for 50 m before the line and 100 m after it (F10), an arrow 10 m before each junction, at it and 10 m after (F9), and feed zones on slow sections, "reasonably evenly spaced around the course" (F12). A map grid makes those rules into coordinate geometry, and the USGS grid really is a perpendicular grid in metres (F1–F2). It's the strongest option because every skill answers a real layout question, it has the best (Tier A) sources, and racing is what riders talk about. It also stays away from timing (heavily used): the student maps the course and never times it.

How it covers every topic:
- **Distance:** straight-line distances between course points, from the 1,000 m grid lines (F3), and a lap's straight-line perimeter against the official lap length (F15). The distance formula is the Pythagorean theorem on the grid's right angles (F1).
- **Midpoint:** the junction is the midpoint of its two arrows (F9), so students find a missing arrow (an endpoint) from the junction and the other arrow. A feed zone's position comes from midpoints, as an assumption (A5).
- **Slope review:** straight sections' directions on the map (north over east), parallel course sections, and perpendicular spectator crossings (A6). The lab contrasts this with grade (Map the Line).
- **Equations of lines:** the start straight's line, a crossing perpendicular to it, and a perpendicular bisector to place a point equidistant from two others (A7).
- **Coordinate proofs:** place the start zone on the grid and prove from its four corner stakes that it's a rectangle meeting the minimum size (F10). Classify the triangle between three course points, and prove that a section between two midpoints is parallel to a third side (the midsegment theorem with coordinates).

The **runner-up** (candidate 1, the trail network on the map grid) uses the same grid facts and the same maths, without the race. If the owner prefers it, §5's F1–F4, F16 and the careers carry over, and only the race rules drop out.

## 5. Verified facts

All accessed 2026-12-17.

| # | Claim (exact, with units) | Source (title, organization, URL) | Tier | Where in the source | Accessed | Scope / limits |
|---|---|---|---|---|---|---|
| F1 | To simplify maps, "cartographers superimpose on the map a rectangular grid consisting of two sets of straight, parallel lines, uniformly spaced, each set perpendicular to the other." | *The Universal Transverse Mercator (UTM) Grid*, USGS Fact Sheet 077-01 (August 2001), U.S. Geological Survey, https://pubs.usgs.gov/fs/2001/0077/report.pdf | A | p. 1, "Grids" | 2026-12-17 | Describes map grids in general and the UTM grid. A flat grid on a projected map. |
| F2 | "In each zone, coordinates are measured north and east in meters." Northing is "measured continuously from zero at the Equator"; "A central meridian through the middle of each 6° zone is assigned an easting value of 500,000 meters." | Same source as F1 | A | p. 1, "The Universal Transverse Mercator Grid" | 2026-12-17 | The conterminous 48 states are in zones 10–19. Easting and northing are always positive in the US. |
| F3 | On 7.5-minute quadrangle maps (1:24,000 and 1:25,000 scale), "the UTM grid lines are indicated at intervals of 1,000 meters, either by blue ticks in the margins of the map or with full grid lines." | Same source as F1 | A | p. 1, "Determining a UTM Grid Value for a Map Point" | 2026-12-17 | USGS quadrangles. |
| F4 | A point's northing is "the value of the nearest grid line south of it plus its distance north of that line; its easting is the value of the nearest grid line west of it plus its distance east of that line." Worked example: point P is 800 m east and 750 m north of the grid lines 357,000 m E and 4,276,000 m N, so its coordinates are "north 4,276,750 and east 357,800". | Same source as F1 | A | p. 2 and Figure 2 | 2026-12-17 | One worked example. |
| F5 | XCO: "The duration and lap length of cross-country Olympic event in the different race classifications in the table below must lie within the following ranges or as close as possible to the race length." | *UCI Cycling Regulations, Part 4: Mountain Bike*, edition E0126 (2026), Union Cycliste Internationale, https://assets.ctfassets.net/761l7gh5x5an/6qYIYIddcAPjN248n7tVDI/952938d168fc58dff91242d076230446/4-MTB-20260101-E.pdf | A | art. 4.2.001, p. 13 | 2026-12-17 | The table's cells couldn't be read reliably from the PDF's text (§11). Use F15 for a real lap length, not this table. |
| F6 | "The course for a cross-country Olympic event should use an attractive lay-out to encourage easy viewing for spectators and any television coverage. Double feed/technical assistance zones are strongly recommended." | Same source as F5 | A | art. 4.2.002, p. 13 | 2026-12-17 | |
| F7 | XCC (short track): "The start and finish must be in the same area. The distance of the course must not be more than 2 km with a race duration of 20 to 30 minutes." | Same source as F5 | A | art. 4.2.008, p. 14 | 2026-12-17 | |
| F8 | At UCI World Championships, continental championships, UCI World Cup and hors class events, "provision must be made for at least 6 crossing points for spectators. The crossings must be marshalled on each side." | Same source as F5 | A | art. 4.2.019, p. 17 | 2026-12-17 | Says how many, not at what angle (see A6). |
| F9 | "An arrow is located 10 m before each junction, at the junction and 10 m after the junction to confirm that the correct route has been followed." Direction arrows are at least "40 cm by 20 cm" and "not sited more than 1.5m above ground level." | Same source as F5 | A | arts. 4.2.021 and 4.2.023, p. 17 | 2026-12-17 | Distances along the course. On a straight section they are straight-line distances (A4). |
| F10 | The start zone (massed start) must, at UCI World Championships and World Cups, "be at least 8 metres wide for at least 50 metres before the start line" and "at least 8 metres wide for at least 100 metres after the start line"; for all other events, 6 m wide for the same lengths. "For all events the start must be on a flat or uphill section of the course." | Same source as F5 | A | art. 4.2.031, p. 19 | 2026-12-17 | Minimums. |
| F11 | The finish zone must "be at least 4 metres wide for at least 50 metres before the finish line; for UCI World Championships and UCI World Cup events this zone is at least 8 metres wide for at least 80 metres." | Same source as F5 | A | art. 4.2.032, p. 19 | 2026-12-17 | Minimums. |
| F12 | "Each feed/technical assistance zone must be located on flat or uphill sections which are slow and wide enough for the purpose. The zones must be long enough and reasonably evenly spaced around the course." XCO: "at least 1 single feed/technical assistance zone shall be set up." XCC: "a feed/technical assistance zone is not allowed." | Same source as F5 | A | art. 4.2.036, p. 21 | 2026-12-17 | "Evenly spaced" is along the course, not in a straight line (A5). |
| F13 | "The UCI technical delegate or, in his absence, the president of the commissaires' panel, in collaboration with the organiser, decides on the distribution and location of feed/technical assistance zones." | Same source as F5 | A | art. 4.2.037, p. 21 | 2026-12-17 | A role in the rules, used in §8. |
| F14 | "Paved or tarred/asphalt roads cannot exceed 15% of the total course." | Same source as F5 | A | art. 4.2.016, p. 17 | 2026-12-17 | |
| F15 | At the 2024 UCI Mountain Bike World Championships (Pal Arinsal, Andorra), the XCO laps were 4.0 km: Men Elite 7 laps, Women Elite 6, Men Under 23 6, Women Under 23 5, Men Juniors 5, Women Juniors 4. "1 double Feed & Tech zone". "For elite XCO races a GPS tracker will also be distributed for TV graphics purpose and must be installed." | *Communiqué n°14: XCO Race configuration*, 2024 UCI Mountain Bike World Championships, Pal Arinsal Andorra (official event communication, 29.08.2024), https://events.palarinsal.com/sites/default/files/2024-08/2024_UCI_MTB_WCH_Pal_Arinsal_C14_XCO_Race_Configuration.pdf | A | pp. 1–2 | 2026-12-17 | One event. Named only as context (§9). |
| F16 | "Flagging marks your intended trail layout on the ground." Tools to scout the route include "clinometer, compass, altimeter, GPS receiver, flagging of different colors". | *Trail Construction and Maintenance Notebook* (0723-2806-MTDC), USDA Forest Service, https://www.fs.usda.gov/t-d/pubs/htmlpubs/htm07232806/page04.htm | A | "Flagging"; "Scouting the Route in the Field" | 2026-12-17 | A practical guide, not policy. Support for the runner-up, and context for marking a course. |
| F17 | "It is preferable for mid-block crossings to intersect the roadway at a 90 degree angle to minimize the crossing distance and maximize sight distance." | *Roadway Design Manual* §18.5.5, Mid-Block Shared Use Path Crossings, Texas Department of Transportation, https://www.txdot.gov/manuals/des/rdw/chapter-18-bicycle-facilities-/18-5-intersections-and-crossings/18-5-5-mid-block-shared-use-path-crossings.html | A | §18.5.5 | 2026-12-17 | One state's road manual, for path–road crossings. It isn't a race rule: the lab uses it only as the reason a perpendicular crossing is shortest (A6). |

## 6. Modeling assumptions

| # | Assumption | What it simplifies | Why it's reasonable | Based on facts |
|---|---|---|---|---|
| A1 | The venue map is a flat grid in metres, and a distance between two points on it is the straight-line horizontal distance. | Ignores the map projection's tiny distortion and the ground's slope (a climb's length along the ground is longer). | The grid is designed for measuring in metres (F1–F4). The lab says the real course is longer than any straight line. | F1, F2, F4 |
| A2 | A **local site grid**: subtract a corner's UTM values (for example 357,000 E and 4,276,000 N) so venue points have short coordinates in metres. | Six- and seven-digit numbers. | It's the fact sheet's own reading method: a grid line's value plus the distance past it (F4). A translation, revisiting Unit 5. | F4 |
| A3 | Straight sections of the course are modelled as segments between waypoints. A lap's map perimeter is the sum of its segments. | Real course curves. | A polygon is how a lap's straight-line length is estimated. The lab compares it with the official 4.0 km (F15) and explains the difference. | F15 |
| A4 | Where a junction lies on a straight section, its two arrows (10 m before and 10 m after) are 10 m from it in a straight line. So the junction is the midpoint of the two arrows. | Arrows on a bend. | F9 states the 10 m. On a straight, distance along the course is the straight-line distance. | F9 |
| A5 | Feed zones are placed so the course between them is shared fairly. In the model, two zones sit at points that split a straight section evenly, or one sits at a segment's midpoint. | "Reasonably evenly spaced" is a judgement made by the technical delegate (F13), on slow sections (F12). | Keeps the rule's idea (even spacing) with a clean midpoint. The lab says real placement also needs slow, wide sections. | F12, F13 |
| A6 | Spectator crossings (at least 6, F8) are drawn perpendicular to the course, because a perpendicular crossing is the shortest. | The real angle is the organiser's choice. | F17's reason (shortest crossing) is a geometric fact the lab proves; F8 sets the number, not the angle. | F8, F17 |
| A7 | A medical post or announcer's tower is placed equidistant from two points (two crossings, or the start and a feed zone): on their perpendicular bisector. | Real siting decisions (terrain, access, power). | A clean, honest use of perpendicular bisectors. Labelled as the model's rule, not a regulation. | — (model choice) |
| A8 | The start zone is drawn exactly as a rectangle at least as big as F10's minimum. | Real start boxes are taped areas on uneven ground. | F10 sets width and length minimums, so a rectangle is the simplest shape meeting them. The proof checks right angles and side lengths. | F10 |

**Proposed classroom numbers** (local grid in metres, A2). Clean, with the real proportions:
- **Straight sections along 3–4–5 directions**, so distances come out whole. For example, start line S(120, 80) to junction J(360, 400) is √(240² + 320²) = 400 m.
- **The start straight** runs along direction (3, 4), slope 4/3. A 10 m-wide start box has corners (0, 0), (90, 120), (82, 126), (−8, 6). That makes sides 150 m and 10 m, at least F10's 8 m × 150 m, and its proof uses slopes 4/3 and −3/4 (their product is −1).
- **Arrows (F9):** on a (3, 4) straight, 10 m is (6, 8). A junction at (360, 400) has arrows at (354, 392) and (366, 408).
- **One lap's map polygon** of about 6–8 waypoints, with a straight-line perimeter of about 3–3.5 km, compared with the official 4.0 km (F15).
- **Event lengths:** elite men 7 × 4.0 km = 28 km, elite women 6 × 4.0 = 24 km (F15).
- The authoring stage recomputes every value in A10.

## 7. Fictional elements

- **The organiser and its crew:** a fictional race organiser (name to be chosen at authoring) and its course crew: the student's mentor, a course designer and a timing-and-mapping lead. Label: "a fictional race organiser and crew".
- **The venue and event:** a fictional XCO race at a fictional venue, with an invented site grid and course. Label: "a fictional venue and course; the rules quoted are the UCI's real ones".
- **Every coordinate** on the venue map is invented. Label: "fictional map coordinates on a local grid".

## 8. Careers

| Career | What they do | Math connection | Source |
|---|---|---|---|
| Cartographers and photogrammetrists | "collect, analyze, and interpret geographic information to create and update maps"; "Develop maps that integrate Geographic Information System (GIS) data". Median pay $81,390 (May 2025); typically a bachelor's degree in cartography, geography, geomatics, surveying or a related field. | Coordinates, distances and lines on map grids | BLS Occupational Outlook Handbook, https://www.bls.gov/ooh/architecture-and-engineering/cartographers-and-photogrammetrists.htm (accessed 2026-12-17) |
| Surveying and mapping technicians | "collect data and make maps of the Earth's surface"; they "combine data from Geographic Information System (GIS) technology, images, notes, and other sources". Median pay $54,240 (May 2025); typically a high school diploma. | Measuring and plotting points; checking right angles and lengths | BLS Occupational Outlook Handbook, https://www.bls.gov/ooh/architecture-and-engineering/surveying-and-mapping-technicians.htm (accessed 2026-12-17) |
| UCI technical delegate (a role in the rules, not a job listing) | With the organiser, "decides on the distribution and location of feed/technical assistance zones" | Even spacing around a course | UCI Regulations Part 4, art. 4.2.037 (F13) |

## 9. Events and industry examples

- **The 2024 UCI Mountain Bike World Championships, Pal Arinsal, Andorra**: XCO laps of 4.0 km, laps per category, one double feed and tech zone, and GPS trackers on elite riders for TV graphics (F15). Named as context only, never as affiliation.
- **The UCI Cycling Regulations, Part 4**: the real rules for course marking, start and finish zones, feed zones and short-track length (F5–F14). Quoted as rules; Mathlete isn't affiliated with the UCI.
- **USGS topographic maps and the UTM grid** (F1–F4): the map grid every lesson uses.

## 10. Required disclaimers

The exact wording the lesson must show:

1. **Fiction:** "The race organiser, its crew, the venue, the course and every map coordinate in this lab are fictional. The race rules quoted are the UCI's real ones (UCI Cycling Regulations, Part 4, 2026 edition); Mathlete isn't affiliated with the UCI or any event."
2. **Model, not the ground:** "Map distances here are straight lines on a flat grid. A real course bends, climbs and descends, so the distance you ride is longer than any straight line on the map."
3. **Not a course-design guide:** "This lab practises coordinate geometry. It isn't guidance for designing, marking or making a race course safe: real courses are laid out by organisers and approved by the race officials under the rules."
4. **Where model rules appear (A5–A7):** "This placement rule is the lab's model, not a UCI rule."
5. **The MTB limit:** no riding, training, bike-setup or trail-construction advice anywhere in the lab.

## 11. Open questions for the owner

**Decisions:**
1. **Concept:** approve candidate 3 (the race venue on the map grid), or the runner-up, candidate 1 (a trail network on the map grid, no race)?
2. **Map the Line on the Slope Review page:** the new lab would cover Slope Review too. Keep Map the Line listed there as well (it's the Algebra 1 lab, and grade is a useful contrast), or show only the new lab? Recommended: keep both, with the new lab first.
3. **Real-size coordinates:** start Lesson 1 with real-size UTM values (six and seven digits, as on a USGS map, F4), then move to the local site grid (A2)? Recommended: yes, once, so students see the real thing.
4. **Photos:** do you have photos from XC races (start boxes, course arrows, feed zones)? Otherwise the visual-researcher skill can look for openly licensed ones later.

**Not verified:**
- **USGS FAQ** "How are UTM coordinates measured on USGS topographic maps?" (https://www.usgs.gov/faqs/how-are-utm-coordinates-measured-usgs-topographic-maps): timed out twice (HTTP 504). The fact sheet (F1–F4) states the same things and is used instead.
- **UCI 4.2.001's table of race times and lap lengths by class:** the PDF's text came out with the table's cells out of order, so no lap-length range is recorded as a fact. The real lap used is F15's 4.0 km.
- **American Trails, "Trail Tools: Survey, Layout, and Measuring Tools"** (GPS waypoints along a corridor): HTTP 403.
- **pedbikesafe.org countermeasure 32** (path crossings near 90°): returned an error page. TxDOT (F17) is used instead.
- **Red Bull's guide to XCO and XCC racing:** the page returned no readable text.
- **The UTM grid's scale distortion** (how far grid distance differs from ground distance): not sourced. A1 ignores it, and the lab shouldn't give a number for it.
- **The ASTM F2099 standard** on UTM grids for field searches: only seen in search results (it's a paid standard); not used.
