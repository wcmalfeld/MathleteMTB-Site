# Process notes (baseline, without skill)

## Output files and intended repo paths
- `precalculus-u5-trigonometric-functions.md` → intended repo path `curriculum/mtb-research/precalculus-u5-trigonometric-functions.md` (status: proposed)
- No spec written. The intended path after approval would be `lesson-specifications/drafts/precalculus-u5-trigonometric-functions.md`.
  - **Why:** `curriculum/workflow.md` says a "go ahead" counts as approval only if it names the item, and CLAUDE.md says "never skip a gate". The user's request ("once you've got it, go ahead and write up the full spec") couldn't name the concept in advance.
  - **So:** I stopped at Gate A and asked the owner to approve by name (in response.md).
- `response.md`: the final message to the user.

## Repo files read
- CLAUDE.md
- lesson-specifications/README.md, lesson-specifications/drafts/README.md
- lesson-specifications/templates/research-brief-template.md, lesson-spec-template.md
- content/classes/curriculum.mjs (the Precalculus section, lines ~540–700); grep of activities.mjs and physics.mjs for trig
- curriculum/workflow.md, mathlete-philosophy.md, teaching-framework.md
- curriculum/mtb-research/source-guidelines.md, used-concepts.md, README.md
- curriculum/course-map/precalculus.md (overview and Unit 5)
- curriculum/standards/README.md
- curriculum/lesson-library/index.md
- grep of docs/RIDE-SYSTEMS-LAB.md and lesson-specifications/approved/algebra-2/functionsLesson.md (cadence and crank overlap)
- grep of curriculum/mtb-research/sources.md

## Web searches
1. mountain bike pedal strike bottom bracket height crank length shorter cranks clearance
2. preferred pedaling cadence mountain bike cross-country study rpm
3. Pinkbike shorter cranks pedal strike bottom bracket height 165mm 170mm test
4. trail bike geometry chart "BB height" mm 29er 2025
5. "bottom bracket height" "sag" pedal strike dynamic BB height explained mountain bike geometry
6. Fox or RockShox rear shock sag setting recommended percentage of travel mountain bike
7. ratcheting pedals technique mountain bike rock garden avoid pedal strike explained
8. bicycle product engineer job frame design geometry kinematics mountain bike job listing
9. crank arms 180 degrees apart left right pedal Park Tool crank
10. wheel speed sensor magnet spoke one pulse per revolution wheel circumference setting bike computer

## Web fetches
Used:
- https://road.cc/offroad/content/feature/what-is-the-best-crank-length-for-off-road-cycling-15377 (F4)
- https://www.singletracks.com/mtb-gear/is-there-a-consensus-on-ideal-trail-bike-geometry-top-brands-compared/ (F2; the /blog/ URL redirected here)
- https://www.singletracks.com/mtb-gear/quick-question-how-does-bottom-bracket-height-affect-my-mountain-bikes-handling/ (F3)
- https://www.bikeradar.com/features/qa-bb-height (F1)
- https://www.cyclinguk.org/cycle-magazine/review-hope-technology-evo-crankset-155mm (F5, F6)
- https://www.parktool.com/en-us/blog/repair-help/crank-removal-and-installation-two-piece-compression-slotted (F7)
- https://pmc.ncbi.nlm.nih.gov/articles/PMC7101247 (F8)
- https://tech.ridefox.com/fox_tech_center/owners_manuals/012/Content/Rear_Shocks/Measuring_Sag.html (F9)
- https://www.trekbikes.com/us/en_US/boost-your-skills-for-technical-trail-climbs/ (F10)
- https://www.bls.gov/ooh/architecture-and-engineering/mechanical-engineers.htm (F11)

Failed or not used:
- https://www.ridefox.com/.../Measuring_Sag.html: 404
- https://www.marinbikes.com/ca/bikes/2025-alpine-trail-xr-axs: 429, three tries
- https://geometrygeeks.bike/bike/marin-alpine-trail-2025/: garbled values
- https://www.santacruzbicycles.com/en-US/bikes/hightower: no geometry table in the content
- https://www.pinkbike.com/news/hope-say-their-super-short-155-mm-cranks-are-the-sweet-spot.html: 403
- https://support.wahoofitness.com/hc/en-us/articles/26243161988882-Tire-Size-Wheel-Circumference-Chart: 403
- https://www8.garmin.com/manuals/webhelp/.../GUID-DB0BC20A-DADF-41EB-A61C-14BEC158B43C.html: no MTB values
- https://www.sram.com/en/company/careers/current-openings/suspension-specialist3 and .../design-engineer: 404
- https://job-boards.greenhouse.io/cannondale/jobs/5499418004: only a list of sales and support roles
- https://www.bls.gov/oes/current/oes493091.htm, /oes/2024/may/oes493091.htm, /oes/2025/may/oes493091.htm: index or group pages, not the bicycle repairers profile
- https://www.bls.gov/ooh/installation-maintenance-and-repair/small-engine-mechanics.htm: not relevant

## Computation
- python3 one-liner: strike angles, danger fractions (170/165/160 mm, sagged and static), inch→mm conversions, cadence→period.
