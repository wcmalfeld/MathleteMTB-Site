---
slug: geometry-u3-triangles
sport: mtb
stage: research
status: approved
approved_by: owner
approved_on: 2026-12-03
approval_note: "Approved in chat: “I approve the concept and will go with your recommendation” (trail bridge truss; open questions taken as recommended: feet, vertical-post truss plus 45° and Warren panels)"
---

# Research brief: Mathlete MTB, Geometry Unit 3, Triangles

> Rules: `curriculum/workflow.md` (gates) and `curriculum/source-guidelines.md` (sources, facts vs assumptions), plus `curriculum/mtb-research/README.md` (areas, source examples and limits). Every section is filled. "None found" is written where nothing was found.
>
> **Checked:** every fact (F1–F12) and career was opened on its page on 2026-12-03. The Forest Service pages were read directly. The BLS page was read through a browser fetch, since it refuses scripted requests.

## 1. Scope

- **Course and unit:** Geometry, Unit 3: Triangles (`curriculum/course-map/geometry.md`)
- **Topics and their skills to exercise:**

| Topic (id) | Skills |
|---|---|
| Triangle Classification (`geo.triangle-classification`) | `by-sides`: classify triangles by sides · `by-angles`: classify triangles by angles · `triangle-inequality`: use the triangle inequality |
| Triangle Angle Relationships (`geo.triangle-angle-relationships`) | `angle-sum`: use the triangle angle sum theorem · `exterior-angle`: use the exterior angle theorem · `isosceles-angles`: use base angles of isosceles triangles |
| Triangle Congruence (`geo.triangle-congruence`) | `congruence-criteria`: choose SSS, SAS, ASA, AAS or HL · `prove-congruent`: prove triangles congruent · `use-congruence`: use congruent triangles to find measures |
| Similar Triangles (`geo.similar-triangles`) | `similarity-criteria`: prove triangles similar · `proportions`: use proportional sides to find lengths · `indirect-measurement`: solve indirect-measurement problems |
| Pythagorean Theorem (`geo.pythagorean-theorem`) | `find-sides`: find a missing side of a right triangle · `converse`: use the converse to test for right triangles · `pythagorean-applications`: solve distance and length problems |
| Special Right Triangles (`geo.special-right-triangles`) | `forty-five`: use 45-45-90 ratios · `thirty-sixty`: use 30-60-90 ratios · `special-applications`: solve problems with special right triangles |

- **Already covered in this sport by:** nothing yet. All six Unit 3 topics are marked "nothing yet" for MTB in the course map. Geometry's only MTB lab so far is Drawing Board (Unit 1).
- **Existing topic hooks** (`content/classes/curriculum.mjs`):
  - Triangle Classification: "A bike's main frame is two triangles: the front triangle and the rear triangle."
  - Triangle Angle Relationships: "Knowing two angles of a frame's front triangle fixes the third."
  - Similar Triangles: "Measure a tall tree for a trail feature using shadows and similar triangles."
  - Pythagorean Theorem: "A trail's length along the surface is the hypotenuse of its rise and run."
  
  The recommended concept doesn't use the frame hooks; see §2 for why.

## 2. Scenarios to avoid

From `mtb-research/used-concepts.md` and `lesson-library/index.md`:

- **Frame geometry (used once, by Drawing Board, Geometry Unit 1, a day ago).** The frame-triangle hooks are the obvious idea for this unit. Using them would make two Geometry units in a row about the same drawing. That's the main reason candidate 5 is set aside.
- **Bike parks, trail crews and building features (heavily used).** The recommended trail bridge is trail infrastructure built by crews, which is close to this. It's a different job from building jumps or park features: spanning a creek safely for riders. The math (trusses are made of triangles) is specific to it. The brief takes the closeness into account in the score (low repetition 4, not 5).
- **Jump trajectories (heavily used).** Not used.
- **Trail profiles, slope and grade (Map the Line).** The runner-up's grade work touches this. The recommended concept doesn't use grade.

The recommended concept fits "materials and load testing" on the "Not yet used" list, and the runner-up is "trail drainage and water bars", also on that list.

## 3. Candidate applications (at least five)

Six candidates from four of the eight MTB areas (1 trail building, 2 bike design, 3 components, 7 navigation). Candidates 1, 2, 3 and 4 are on or near the "Not yet used" list.

**Pass 1 (quick check, every candidate):**

| # | Application (what the student does) | Area | Skills it exercises | Grounding found in pass 1 (tier, or "none found") | Repetition risk (what it's close to) |
|---|---|---|---|---|---|
| 1 | **Trail bridge truss.** Lay out the side truss of a fictional mountain-bike trail bridge. The panels are triangles: posts, chords and diagonals. Classify them, check a cut list with the triangle inequality, find angles, show the panels are congruent, scale a model by similar triangles, size the diagonals by Pythagoras, and compare 45° and 60° diagonals. | 1. Trail building (and "materials and load testing") | All 18 | Tier A: Forest Service Trail Bridge Catalog (truss types and spans), the Forest Service FRP trail bridge guide (assembly of chords, posts and diagonals), and the Forest Service bridge design criteria table with a "Mountain Bike" row | Close to trail crews (heavily used), but a different job |
| 2 | **Water-bar layout.** Skew drainage bars across a trail at 45–60° (Forest Service). The triangles between the bar and the trail edges are 45-45-90 or 30-60-90. Find the bar lengths, angle sums and exterior angles, and repeat the bars congruently down the trail. | 1. Trail building | Special right triangles, Pythagoras, angle sum and exterior angle, congruence. Similar triangles only through grade; the triangle inequality is thin | Tier A: Forest Service *Trail Construction and Maintenance Notebook* (already sourced for Geometry Unit 1) | Not yet used; close to trail crews; grade overlaps Map the Line |
| 3 | **Map and compass resection.** Find your position from bearings to two or three landmarks. The "triangle of error", angle sums from bearings, distances on the map grid. | 7. Navigation | Angle sum, Pythagoras, similar triangles (map scale); congruence is thin | Tier A: NWCG "6.9 Resection"; USGS *Finding Your Way with Map and Compass* (body not readable in pass 1) | Not yet used, but not MTB-specific (any outdoor sport) |
| 4 | **Spoke bracing.** The triangle made by the hub flange, the wheel's centre plane and a spoke. Find the spoke length and bracing angle with right triangles. | 3. Components | Pythagoras, similar triangles, angle sum; classification and congruence thin | Only forums (Bike Forums) and patents | Not yet used ("wheels"), but no Tier A or B source |
| 5 | **Frame triangles.** Front and rear triangle of the frame. Classify, find angles, use the triangle inequality on tube lengths. | 2. Bike design | Classification, angle sum, triangle inequality, Pythagoras | Encyclopedias only (Wikipedia, Britannica) | Repeats Drawing Board (same drawing, one unit earlier) |
| 6 | **Tree height for a trail feature.** Measure tree heights with a clinometer or shadows. | 1. Trail building | Similar triangles, special right triangles (45° method), Pythagoras | Tier A-ish: university extension guides (Iowa State, Illinois); Forest Service research notes on height methods | Close to trail crews; only 2 of 6 topics |

**Scores** (1–5 each):

| # | Math is necessary | Real grounding | Low repetition | Engaging for students | Feasible as an interactive | Total /25 |
|---|---|---|---|---|---|---|
| 1 Trail bridge truss | 5 | 4 | 4 | 4 | 5 | **22** |
| 2 Water-bar layout | 4 | 5 | 4 | 3 | 5 | **21** |
| 3 Map and compass resection | 3 | 5 | 5 | 2 | 4 | 19 |
| 4 Spoke bracing | 4 | 2 | 5 | 3 | 4 | 18 |
| 5 Frame triangles | 4 | 2 | 2 | 4 | 5 | 17 |
| 6 Tree height | 3 | 4 | 4 | 2 | 4 | 17 |

Notes on scores:
- **Candidate 1, math 5:** a truss *is* triangles. Every one of the six topics is a working question about it: Is the panel rigid? How long is the diagonal? Are the panels identical? What does the model scale to?
- **Candidate 1, grounding 4, not 5:** the Forest Service sources confirm truss trail bridges, their parts, their spans and the mountain-bike width and railing. No source gives a truss's panel angles or depth, so those are modeling assumptions (§6). The triangle geometry itself needs no source.
- **Candidate 2, math 4:** the 45–60° skew is a perfect special-right-triangle setting, but congruence and the triangle inequality are forced, and similar triangles would need grade (close to Map the Line).
- **Candidate 2, engaging 3:** drainage matters to riders ("Cyclists of all sorts hate waterbars", F11) but it's less of a draw than a bridge.

**Pass 2 (deep sourcing):** candidates 1 and 2. Their facts are in §5 (F1–F7 for candidate 1, F8–F12 for candidate 2).

Why each lower-scoring candidate was set aside:
- **3 Resection:** well sourced, but it's navigation for any outdoor sport. Most riders use GPS, and congruence and classification would be forced.
- **4 Spoke bracing:** no Tier A or B source was found (only forums and patents), so the numbers couldn't be grounded.
- **5 Frame triangles:** it repeats Drawing Board, one unit earlier, and only encyclopedia sources were found in pass 1.
- **6 Tree height:** it covers only two of the six topics.

## 4. Recommended application

**Trail bridge truss.** A fictional trail crew is replacing a washed-out creek crossing on a fictional mountain-bike trail with a side-truss ("pony truss") bridge. The student is the crew's layout lead, drafting the truss for the engineer's review. The Forest Service builds trail bridges like this (F2, F3), and its design criteria give a mountain-bike bridge a 4-foot clear width and 54-inch railings (F6). A truss is built from bottom chords, posts, diagonals and top chords (F4), and every panel is a triangle or two. That makes the unit's math the working language of the drawing. It fits every topic:

- **Triangle classification:** panels with a vertical post and a diagonal make right scalene triangles; a Warren layout makes equilateral or isosceles triangles. The triangle inequality checks whether three cut members can make a panel at all.
- **Triangle angle relationships:** angle sum in each panel, the exterior angle where a diagonal meets a chord, and the base angles of isosceles panels.
- **Triangle congruence:** a truss repeats one panel along its length. SSS shows the panels are congruent, which is also why a triangle holds its shape. SAS, ASA and HL find the hidden members.
- **Similar triangles:** a scale model or drawing of the truss (similar panels), and a second, longer bridge with the same proportions. Indirect measurement: the height of the far bank from a known post.
- **Pythagorean theorem:** each diagonal's length from the panel length and truss depth. The converse checks whether a laid-out corner is square.
- **Special right triangles:** a 45° diagonal (a square panel, d = s√2) against a 60° Warren panel (height = s√3/2).

It's the strongest option because the math is needed, not decorative. It's on the not-yet-used list ("materials and load testing"), riders cross these bridges, and it keeps well away from the frame drawing Drawing Board just used.

## 5. Verified facts

All accessed 2026-12-03.

| # | Claim (exact, with units) | Source (title, organization, URL) | Tier | Where in the source | Accessed | Scope / limits |
|---|---|---|---|---|---|---|
| F1 | "The Trail Bridge Catalog Web site is intended to help land managers and engineers select trail bridge types, decks, rail systems, abutment systems, and materials." | Trail Bridge Catalog, USDA Forest Service (with the Federal Highway Administration's Recreational Trails Program), https://www.fs.usda.gov/eng/bridges/ | A | Home page, introduction | 2026-12-03 | A selection guide, not a design manual. Credits: 2000 original catalog, 2007 update |
| F2 | Deck truss: "Deck truss bridges are supported by two or more longitudinal trusses." Typical spans: timber truss "50 to 80 feet", steel truss "50 to 100 feet", fiberglass truss "50 to 80 feet". | Trail Bridge Catalog, "Deck Truss", https://www.fs.usda.gov/eng/bridges/types/deck_truss.htm | A | Page text and type list | 2026-12-03 | Typical spans for trail bridges |
| F3 | Side truss: "Side truss (pony truss) bridges are supported by two longitudinal trusses." Typical spans: timber log "40 to 80 feet", timber sawn "50 to 100 feet", steel "50 to 240 feet", fiberglass "20 to 80 feet". | Trail Bridge Catalog, "Side Truss", https://www.fs.usda.gov/eng/bridges/types/side_truss.htm | A | Page text and type list | 2026-12-03 | Typical spans |
| F4 | Trusses are assembled from chords, posts and diagonals: "Bottom chords, posts, diagonals, and the top chords are added in sequence until the bridge is fully constructed on the foundations." Also: "A small crew can install a 50-foot side truss trail bridge easily in 2 to 3 days." "For spans of 30 feet or more, side-truss FRP bridges should have outriggers at all panel points." | *A Guide to Fiber-Reinforced Polymer Trail Bridges* (0623-2824-MTDC), J. Groenier, M. Eriksson, S. Kosmalski, USDA Forest Service Missoula Technology and Development Center, July 2006, https://www.fs.usda.gov/eng/pubs/htmlpubs/htm06232824/page04.htm (cover: …/index.htm) | A | "Planning, Ordering, and Installing FRP Trail Bridges": "Types of Composite Bridges" and the construction steps | 2026-12-03 | For fiberglass (FRP) bridges. The parts (chords, posts, diagonals, panel points) are general truss terms |
| F5 | Two basic types: "The two basic types of FRP pedestrian bridges are the deck-truss and side-truss (pony-truss) bridges." "Side-truss bridges have the superstructure trusses on the sides of the bridge." | Same source as F4 | A | Same section | 2026-12-03 | Same |
| F6 | Trail bridge design criteria by trail design use: Hiker/Pedestrian, clear width 3 feet, railing height 42 inches. **Mountain Bike, clear width 4 feet, railing height 54 inches.** Pack and Saddle, 5 feet without railing / 6 feet with railing, 54 inches. Note: "Railing height is the minimum if railing is required." | *Locating Your Trail Bridge for Longevity* (1023-2808P-MTDC), J. Groenier and R. Gubernick, USDA Forest Service, June 2010, https://www.fs.usda.gov/t-d/pubs/htmlpubs/htm10232808/page12.htm. The table is quoted from FSH 7709.56b (Transportation Structures Handbook), chapter 7, section 7.69, exhibit 01 | A | Appendix B, table "Trail Bridge Design Criteria" | 2026-12-03 | Forest Service criteria as printed in 2010. The handbook itself wasn't opened (§11) |
| F7 | Civil engineers "plan, design, and supervise the construction and maintenance of building and infrastructure projects", which "may include facilities, bridges, roads, tunnels, and water and sewage systems". Structural engineers "design and assess major projects, such as buildings, bridges, and dams". Median pay $100,840 (May 2025); typical entry: bachelor's degree. | Occupational Outlook Handbook: Civil Engineers, U.S. Bureau of Labor Statistics, https://www.bls.gov/ooh/architecture-and-engineering/civil-engineers.htm | A | Summary, "What Civil Engineers Do", Pay, "How to Become One" | 2026-12-03 | National US figures |
| F8 | (Runner-up) "Waterbars need to be constructed at a 45- to 60-degree angle to the trail." Figure 18 reads "skew waterbar 45 to 60 degrees" and "outslope 5%". | *Trail Construction and Maintenance Notebook* (0723-2806-MTDC), USDA Forest Service, July 2007, https://www.fs.usda.gov/t-d/pubs/htmlpubs/htm07232806/page06.htm | A | "Waterbars", Figure 18 caption and its description | 2026-12-03 | Forest Service practical guide, 2007 edition (a 2025 edition exists, §11) |
| F9 | (Runner-up) Log waterbars are "extended at least 300 millimeters (12 inches) into the bank". "Grade reversals should be placed frequently, about every 6 to 15 meters (20 to 50 feet)." | Same source as F8 | A | Figure 17 caption; "Grade Reversals" | 2026-12-03 | Same |
| F10 | (Runner-up) On steeper grades, waterbars clog at less than 45° to the trail, and are mostly useless above a 20 percent grade. | Same source as F8 | A | "Waterbars" | 2026-11-29 (Geometry Unit 1 brief, F11) | Same |
| F11 | (Runner-up) "Cyclists of all sorts hate waterbars because the exposed surface can be very slippery…" | Same source as F8 | A | "Waterbars" | 2026-12-03 | Riders' view, as the notebook describes it |
| F12 | (Runner-up) The notebook's new references include IMBA's *Trail Solutions* and the DVD *Building Mountain Bike Trails: Sustainable Singletrack*, "which show how to plan, design, and build fun, sustainable trails". | Same document, https://www.fs.usda.gov/t-d/pubs/htmlpubs/htm07232806/page02.htm | A | Introduction | 2026-12-03 | Shows the notebook covers mountain-bike trails |

## 6. Modeling assumptions

| # | Assumption | What it simplifies | Why it's reasonable | Based on facts |
|---|---|---|---|---|
| A1 | The side truss is drawn as a flat figure in one vertical plane, members as segments along their centrelines, joints as points. | Real members have width, and joints have plates and bolts | Trusses are drawn and analysed this way. The parts (chords, posts, diagonals, panel points) are the source's own terms | F4, F5 |
| A2 | The truss repeats one panel along its length (every panel the same length and depth), with parallel top and bottom chords. | Real trusses can vary panel sizes and have sloped ends | A repeating panel is what makes congruence the working question. "Panel points" implies a regular layout | F4 |
| A3 | Panel shapes: a vertical-post panel with one diagonal (right triangles), and a Warren-style panel of equilateral triangles for comparison. Diagonals at 45° or at about 53° (a 6-8-10 panel). | No source gives a trail-bridge truss's panel angles or depth | These are common textbook truss shapes; the numbers are labelled classroom values, not a design | none (fictional, labelled) |
| A4 | The triangle's rigidity (SSS) is the reason a truss is made of triangles. | Real stiffness also depends on joints and materials | SSS says three sides fix a triangle, so a triangle can't change shape with its sides fixed. That's geometry, not a load claim | geometry (no source needed) |
| A5 | No loads, forces or strengths are computed. The bridge is a geometry drawing only. | Real design is structural engineering | Keeps the lesson clear of design advice (MTB limits) | F1, F7 |

**Proposed classroom numbers** (fictional; spans and widths inside the sourced ranges):
- **The bridge:** a timber side-truss bridge with a 64 ft span (F3: timber sawn 50–100 ft), 8 panels of 8 ft.
- **Truss depth 6 ft,** so each diagonal is 10 ft (6-8-10, a 3-4-5 triangle). The diagonal makes about 36.9° with the chord, so no clean angle; angle questions use the special panels instead.
- **Clear width 4 ft and railing 54 in** (F6, the "Mountain Bike" row). The 6 ft truss stands above the 54 in rail height.
- **Comparison panels:** a 45° square panel, 8 ft × 8 ft, with a diagonal 8√2 ≈ 11.31 ft; and a Warren panel of 8 ft equilateral triangles, height 4√3 ≈ 6.93 ft.
- **Scale model:** 1:16, so an 8 ft panel is 6 in.
- **Triangle-inequality cut list:** 6, 8, 10 ft works; 3, 4, 8 ft doesn't (3 + 4 < 8).

The authoring stage finalizes these numbers.

## 7. Fictional elements

- **The trail, the creek and the crew:** a fictional mountain-bike trail and a fictional volunteer crew, labelled "fictional" for students.
- **The bridge and its numbers:** a fictional side-truss bridge. Students see: "Fictional bridge. The span, width and railing height follow published Forest Service trail-bridge figures; the truss layout is a classroom model, not a design."
- **The engineer who reviews the drawing:** fictional, unnamed. No real people.
- **No real bridge** is presented as the fictional one.

## 8. Careers

| Career | What they do | Math connection | Source |
|---|---|---|---|
| Civil engineer (structural engineer) | "plan, design, and supervise the construction and maintenance of building and infrastructure projects", including bridges; structural engineers "design and assess major projects, such as buildings, bridges, and dams". Median pay $100,840 (May 2025); bachelor's degree | Truss layouts are triangles: lengths by Pythagoras, angles, congruent panels | BLS Occupational Outlook Handbook (F7), https://www.bls.gov/ooh/architecture-and-engineering/civil-engineers.htm |

(No trail-crew or bridge-builder job listing was verified; see §11.)

## 9. Events and industry examples

- **The Forest Service Trail Bridge Catalog and its guides** (F1–F6) are the real-world reading. They're named as context, never as the fictional bridge's designer.
- **No event is named.** None was needed, and none was verified.

## 10. Required disclaimers

Exact wording for the lesson:

1. "The trail, the crew, the bridge and its numbers are fictional. The span, width and railing height follow published U.S. Forest Service trail-bridge figures; the truss layout is a classroom model."
2. "This isn't bridge design or trail-building guidance. Real trail bridges are designed and checked by qualified engineers to the land manager's standards, and built by trained crews."
3. "The drawing is geometry only: no loads, forces or strengths are calculated, and members are drawn as straight lines meeting at points."
4. "Real agencies are mentioned as context only. Mathlete isn't affiliated with them."

(MTB limits, from `mtb-research/README.md`: no riding, bike setup, trail construction or training advice. Disclaimer 2 covers construction. If the owner picks the water-bar runner-up, disclaimer 2 becomes: "This isn't trail-building guidance. Real trail work follows the land manager's standards and a trained crew leader.")

## 11. Open questions for the owner

1. **Approve a concept (Gate A):** the trail bridge truss (recommended), the water-bar runner-up, or another candidate.
2. **Units:** the Forest Service sources use feet and inches (F2, F3, F6). Lessons in feet keep the real figures; metres would need converting. Feet is recommended.
3. **One truss layout or two?** A vertical-post panel (right triangles) for most of the unit, with the 45° and Warren (60°) panels for special right triangles, is proposed. A Warren-only truss would lose the right triangles.
4. **Not verified: *Sustainable Trail Bridge Design* (2020, Forest Service and FHWA).** Its PDF couldn't be read as text here, so nothing from it is used. It may describe truss layouts, if the owner wants a source for panel shapes.
5. **Not verified: FSH 7709.56b itself.** F6's table is quoted from it in a 2010 Forest Service publication. The handbook's current edition wasn't opened, so the criteria are dated 2010.
6. **Not verified: the "3-4-5" method of squaring a layout.** It's a common trades practice, but no Tier A or B source was opened, so the converse questions use it as math only.
7. **Not verified: trail-crew or bridge-builder job listings.** None was opened; the careers table uses BLS only.
8. **Not verified (runner-up only): the 2025 edition of the trail notebook (FS-1262).** It exists, but only the 2007 edition was opened.
