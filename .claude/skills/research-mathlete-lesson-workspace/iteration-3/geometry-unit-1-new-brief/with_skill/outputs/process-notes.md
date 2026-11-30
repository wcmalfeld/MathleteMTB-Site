# Process notes: Geometry Unit 1 research brief

## 1. What I read (in order)

1. `.claude/skills/research-mathlete-lesson/SKILL.md`
2. `curriculum/workflow.md`: stages, gates, slug rule (`geometry-u1-foundations-of-geometry`), frontmatter.
3. `curriculum/source-guidelines.md`: tiers, recording sources, facts vs assumptions.
4. `content/sports.mjs`: MTB is `available` and `courses: null` (offers every course). Ski offers only `alg1`.
5. `curriculum/mtb-research/README.md` (8 areas, MTB limits), `used-concepts.md`, `sources.md`.
6. `curriculum/course-map/geometry.md`: Unit 1 has 4 topics and 12 skills, all "nothing yet". Map the Line covers Unit 9, so geometry isn't fully empty (noted to the owner).
7. `curriculum/lesson-library/index.md`: no geometry-specific lab.
8. `lesson-specifications/templates/research-brief-template.md`.
9. `curriculum/mathlete-philosophy.md`: Honesty about the real world.
10. `curriculum/standards/README.md`: standards codes belong to the author stage. None added.

## 2. Checks before starting

- **Sport:** none named beyond "MTB", so `mtb`. Available, and offers Geometry.
- **Slug:** `geometry-u1-foundations-of-geometry`, path `curriculum/mtb-research/geometry-u1-foundations-of-geometry.md`.
- **Existing brief:** none in `curriculum/mtb-research/` (`ls` shows only README, sources, used-concepts). Copies exist only in skill eval fixtures and earlier workspace iterations. I deliberately didn't open those, to keep this test independent.
- **Coverage:** Unit 1 isn't covered by any MTB lab, so there was no need to ask whether to continue.

## 3. Pass 1 (one search per candidate)

| # | Candidate | Area | Search | Result |
|---|---|---|---|---|
| 1 | Frame geometry studio | Bike design and fit | "mountain bike geometry chart head tube angle seat tube angle reach stack explained" | Tier B: MBR, BikeRadar, Canyon, road.cc |
| 2 | Water-bar layout | Trail building | "Forest Service trail construction maintenance notebook water bar angle 45 degrees" | Tier A: USFS notebook (fs.usda.gov) |
| 3 | Junction bearings | Navigation | "USGS compass bearings topographic map azimuth declination" | Tier A: USGS fact sheets and pages |
| 4 | Cockpit angles | Components | "stem angle head tube angle stem rise … backsweep upsweep" | Weak Tier B (BikeRadar stem rise 6–20°); definitions inconsistent across brands |
| 5 | Rider body angles | Technique/coaching | "knee angle bottom dead center cycling bike fit study" | Tier A peer-reviewed, but road/stationary and setup-adjacent |
| 6 | XC lap map | Racing | "UCI regulations XCO course lap length km" | Conflicting secondary figures; UCI text not opened |

Six areas covered. Candidates 1, 2 and 3 are on the "Not yet used" list.

## 4. Scoring

Frame geometry 23, water bars 20, bearings 20, rider angles 17, cockpit 16, XC lap 15. Water bars and bearings tied. I broke the tie for water bars because it's MTB-specific and uses planes; bearings is generic outdoors (engaging 2).

## 5. Pass 2 (top two only)

**Frame geometry:**
- Fetched the MBR "9 measurements" article: head angle, seat angle, chainstay, wheelbase = chainstay + front centre, front centre, reach, with typical ranges. It has no stack or trail.
- Fetched the BikeRadar "ultimate guide": head angle from horizontal, actual and effective seat angle, reach, stack, wheelbase = rear-centre + front-centre (horizontal), rear-centre about 35% of the wheelbase, ground trail and mechanical trail, the 92→106 mm example.
- Fetched Canyon's beginner's guide (manufacturer): a second source for stack and reach. Its head-angle examples are its own products, so scope is noted.
- Careers:
  - BLS OOH Industrial Designers: mentions bicycles, $83,910.
  - BLS OOH Mechanical Engineers: $104,110.
  - O*NET 49-3091 Bicycle Repairers: fit tasks.
  - The BLS OEWS pages for 49-3091 (2025 and 2024 URLs) returned only index or summary pages, so I didn't use them.
  - Searched for design-engineer job listings. The Cannondale greenhouse page I opened showed other roles only, so this is **not verified** (§11).

**Water bars:**
- Fetched USFS notebook page06: waterbars at 45–60° to the trail, outslope 5% (Fig. 18), clogging below 45°, useless above 20% grade, 300 mm into the bank, grade reversals every 6–15 m.
- Fetched page03: the 10-percent guideline.
- Fetched the TOC: publication number 0723-2806-MTDC, but no year shown. Year **not verified**.

## 6. Decisions

- **Recommended frame geometry:** all 12 skills are needed, it's not yet used, and it matches the existing hooks.
- **Kept the bike's numbers fictional,** chosen inside ranges two independent Tier B sources support. A2 makes front-centre horizontal, because MBR's definition isn't explicitly horizontal.
- **Disclaimers:** I included no-setup or fit advice, the model simplifications, fictional labelling and no affiliation. I added a trail-building disclaimer in case the runner-up is chosen.
- **Kept out of the tables:** job listings, angle-adjust headsets, the USFS year and the UCI lap rules all went to §11 as **not verified**.
- **Process limits:** no spec, no code, no standards codes, and no repo files changed. The brief was written to outputs only.
- **Self-check:**
  - Slug and folder are right.
  - Each fact row has a URL (or same-page reference) and a tier.
  - No Tier C source in the tables (Pinkbike and Vital forums used only in pass-1 notes).
  - Assumptions are worded as assumptions.
  - Six candidates from six areas, all scored on five criteria.
  - All 12 skills are mapped in §4.
  - No placeholders remain.
