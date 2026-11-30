# Process notes: Precalculus Unit 5 (Trigonometric Functions), research then spec request

## 1. Read (in order)

1. `.claude/skills/research-mathlete-lesson/SKILL.md`
2. `curriculum/workflow.md` (gates, slugs, approvals: "go ahead with the next stage" counts only if it names the approved item)
3. `curriculum/source-guidelines.md`
4. `curriculum/mtb-research/README.md` (8 areas, tiers, MTB limits)
5. `curriculum/mtb-research/used-concepts.md` (heavy / once / not yet used)
6. `curriculum/course-map/precalculus.md` (Unit 5 topics, ids, skills, hooks; MTB 0 of 41 covered; Ski doesn't offer Precalculus)
7. `content/sports.mjs` (mtb available, courses null = all; ski courses ['alg1'])
8. `lesson-specifications/templates/research-brief-template.md`
9. `curriculum/lesson-library/index.md` (no Precalculus labs; Gear Ratio Lab and Ride Systems Lab use drivetrain)
10. `curriculum/mathlete-philosophy.md` → Honesty about the real world
11. `curriculum/mtb-research/sources.md` (Wahoo circumference chart already cited by Ride Systems Lab; Pleasanton roller drawings)
12. `curriculum/course-map/physics.md` (grep: Rotational Dynamics topic covers drivetrain/wheels in physics)

I did not open the eval folder (`.claude/skills/research-mathlete-lesson/evals/`).

## 2. Resolve sport and slug; don't repeat work

- Sport: none named → Mathlete MTB (default). Available, offers all courses.
- Slug: `precalculus-u5-trigonometric-functions`; brief path `curriculum/mtb-research/precalculus-u5-trigonometric-functions.md`.
- Existing brief: `ls curriculum/mtb-research/` shows only README.md, sources.md, used-concepts.md. No brief exists (nor -v2) → research as normal.
- Coverage: Unit 5 has no MTB activity → no need to ask whether to continue.

## 3. Candidates (6, from 5 areas; 3 from "not yet used")

1. Crank Clearance (bike design and fit) – not-yet-used "bike fit and frame geometry"
2. Valve stem + speed sensor (components; wheels) – not-yet-used "wheels, rotation and tire contact" (owner's suggestion)
3. Daylight / night-riding windows (navigation and outdoors) – not-yet-used "lighting for night riding"
4. Pedal force through the stroke (riding technique and coaching data)
5. Braking-bump vibration frequency (components / suspension)
6. Rhythm-section profile (trail building; heavily used)

## 4. Pass 1 (quick searches)

- "mountain bike pedal strike bottom bracket height crank length 165mm" → road.cc features, Red Bull, forums (Tier B + C)
- "bike computer speed sensor wheel circumference magnet … Garmin" → Garmin manual pages (Tier B)
- "NOAA solar calculator sunrise sunset day length data" → NOAA GML calculator + glossary (Tier A)
- "mountain bike vibration frequency braking bumps study Journal of Science and Cycling" → JSC vibration papers (Tier A); nothing on bump spacing
- "pedal force profile crank angle sinusoidal torque" → peer-reviewed pedal force studies (Tier A); none models torque as a sinusoid
- "rhythm section mountain bike trail design roller spacing guidelines IMBA" → nothing relevant (indoor rollers only)

## 5. Scoring

1 = 23, 3 = 20, 2 = 18, 4 = 17, 5 = 17, 6 = 16. Top two for pass 2: candidates 1 and 3.
Decision: scored the owner's wheel idea honestly (18). It lost on repetition (wheel circumference already in Ride Systems Lab; rolling point reserved by the Unit 8 cycloid hook) and on inverse trig having no natural question. The winner still satisfies "rotation". Offered a wheel mission as an open question.

## 6. Pass 2 (deep sourcing, candidates 1 and 3)

Candidate 1:
- Fetched road.cc crank-length feature (author, date, quotes on 170/172.5/175 mm, pedal strikes, low BB) → F2, F3
- Search SRAM Eagle crank lengths → fetched sram.com FC-S100-B1 (155–175 mm) → F1; SRAM support article → HTTP 403 (§11)
- Search Park Tool crank length measurement → no Park Tool page; fetched Race Face crank guide (measurement definition) → F4
- Searched BB heights; Bike Insights / Geometry Geeks are aggregators, so used manufacturer pages: Santa Cruz Hightower MY25 (344/341) → F5; Hightower 1 (337) → F6; Giant Trance X 29 1 (BB drop 30/40, cranks 165/170 by size) → F8; Trek page 404; BikeRadar Yeti SB120 table (335) → F7. Two independent Tier B for BB height (Santa Cruz; Yeti via BikeRadar) → classroom B = 340 mm.
- Search "180 degrees" cranks → fetched Park Tool two-piece crank article → F9
- Cadence: search → PubMed 29688109 blocked (cookies), Thieme blocked (bot check); confirmed Granier et al. 2018 via Europe PMC REST API → F10; fetched PMC7101247 (Schneeweiss et al. 2020) → F11
- Careers: searched design-engineer listings; Cannondale Greenhouse link showed a different board (not verified); BLS Mechanical Engineers fetched → §8; BLS Bicycle Repairers 403 (§11)

Candidate 3:
- Fetched NOAA GML Solar Calculator (status, outputs, use restriction) → F12; glossary (declination ±23.44°, refraction) → F13
- Search trail hours "sunrise to sunset" → fetched Boise bike park (F14) and Boulder County hours (F15)
- USNO duration-of-daylight table → connection reset (§11)

## 7. Computation

Ran node to compute strike windows arccos((340 − R)/L) for L = 170/165, R = 200/180, and periods/frequencies for 60/68/75/90 rpm. Results in brief §6.

## 8. Decisions

- Wrote exactly one file: the brief, `status: proposed` (saved to outputs instead of the repo, per test rules).
- **Did not write the lesson spec.** The owner asked for it in the same message, but the skill says "Never author the spec in this skill" and workflow Gate A requires an explicit approval naming the concept, which can't exist before the owner has seen the concept. Asked for approval in response.md.
- `other-trig-graphs` covered via crank-arm slope tan θ as a labelled math extension; flagged as open question.
- Kept unverified items (career listings, BLS repairers, SRAM support page, USNO, ratcheting technique) in §11 only.

## 9. Self-check

- Sport, folder, slug follow workflow.md: yes.
- Every fact row has its own URL and tier: yes (F3 "same source as F2" is the same page).
- No Tier C or unverified items in fact/career tables: yes.
- No assumption worded as fact: assumptions A1–A6 in §6 only.
- ≥5 candidates from ≥4 areas, ≥1 not yet used: 6 candidates, 5 areas, 3 not yet used.
- All candidates scored on all five criteria: yes.
- Every topic skill addressed: yes (§1 skill table).
- No template placeholder remains: yes.
