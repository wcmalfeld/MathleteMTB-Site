# Process notes

## Decision on "write up the full lesson spec too"

The skill says to stop at a research brief and never author the spec ("Never author the spec in this skill"). `curriculum/workflow.md` says the authoring stage must not start until Gate A, and that a request to go ahead counts as approval only if it names the item. The user's request came before any concept existed, so it can't name one. I stopped at the brief and asked for approval in response.md. No spec was written.

## Pre-checks

- No existing brief at `curriculum/mtb-research/precalculus-u5-trigonometric-functions.md` (the directory holds only README.md, source-guidelines.md, sources.md and used-concepts.md).
- Unit 5 isn't covered: the course map shows 0 of 41 Precalculus topics with an activity.
- `lesson-specifications/drafts/` holds only README.md.

## Repo files read

- `.claude/skills/research-mtb-lesson/SKILL.md`
- `curriculum/workflow.md`
- `curriculum/mtb-research/source-guidelines.md`
- `curriculum/mathlete-philosophy.md`
- `curriculum/course-map/precalculus.md`
- `curriculum/mtb-research/used-concepts.md`
- `curriculum/lesson-library/index.md`
- `curriculum/mtb-research/sources.md`
- `curriculum/mtb-research/README.md`
- `lesson-specifications/templates/research-brief-template.md`
- Directory listings of `curriculum/`, `curriculum/mtb-research/` and `lesson-specifications/drafts/`; a grep of `content/classes/curriculum.mjs` for "precalc" (lines 544–551 only)

## Pass 1: quick check of every candidate (web searches)

1. Pedal clearance: search "mountain bike crank arm length 165mm 170mm 175mm bottom bracket height pedal strike" (results: road.cc / off-road.cc, Red Bull, Singletracks, Vital MTB, Competitive Cyclist, TrainerRoad forum)
2. Valve-stem height: search "ISO 5775 ETRTO 29er bead seat diameter 622 mm 27.5 584 mm" (results: Wikipedia, BikeRadar, Park Tool, Schwalbe, Sheldon Brown and others)
3. Wheel truing: search "Park Tool wheel truing lateral runout tolerance" (results: parktool.com wheel-and-rim-truing, BikeRadar)
4. Daylight: search "NOAA solar calculator sunrise sunset day length" (results: gml.noaa.gov/grad/solcalc/ pages, timeanddate)
5. Speed sensor: search "bike speed sensor wheel circumference revolutions how it works magnet hub" (results: Garmin manual, Wahoo, COROS support, forums)
6. Chairlift: search "bike park chairlift bullwheel diameter lift rope speed m/s chairlift specifications" (results: Wikipedia Chairlift, Doppelmayr, Leitner, MND)
- Careers: search "BLS Bicycle Repairers 49-3091 occupational employment wages"
- Fetched https://www.bls.gov/ooh/installation-maintenance-and-repair/small-engine-mechanics.htm (doesn't cover bicycle repairers; not used)

## Pass 2: deep sourcing, top two (candidates 1 and 2)

Searches:
- "Shimano Deore XT FC-M8100 crank arm length 165 170 175 specifications"
- "mountain bike geometry chart "BB height" mm 29 trail bike Trek Fuel EX geometry"
- "cross-country mountain bike race cadence rpm study Journal of Science and Cycling"
- "Santa Cruz Hightower geometry bottom bracket height mm crank length"
- "Specialized Stumpjumper geometry "BB height" mm 29 official"
- "SRAM GX Eagle crankset crank arm length options 165 170 175 mm sram.com"
- "Transition Bikes Sentinel geometry BB height mm"

Fetches, and how each went:
- https://www.bls.gov/oes/current/oes493091.htm: an index page only; not used
- https://www.bls.gov/oes/2023/may/oes493091.htm: OK (F9)
- https://support.wahoofitness.com/hc/en-us/articles/26243161988882-Tire-Size-Wheel-Circumference-Chart: 403; not used
- https://www8.garmin.com/manuals/webhelp/legacy/EN-US/GUID-DB0BC20A-DADF-41EB-A61C-14BEC158B43C.html: OK (F11)
- https://www.thieme-connect.com/products/ejournals/html/10.1055/a-1101-5750: bot check; not used
- https://si.shimano.com/de/pdfs/ev/FC-M8100-4508/EV-FC-M8100-4508C.pdf: 403; not used
- https://pmc.ncbi.nlm.nih.gov/articles/PMC7101247: OK (F7, F8)
- https://www.santacruzbicycles.com/products/hightower-r-2025: 429; not used
- https://www.santacruzbicycles.com/pages/product-support/hightower-4-my-27: OK (F1, F2)
- https://www.parktool.com/en-us/blog/repair-help/tire-wheel-and-inner-tube-fit-standards: OK (F10)
- https://support.sram.com/hc/en-us/articles/34720328953627-What-crank-lengths-does-the-Eagle-90-Transmission-crankset-come-in: 403; not used
- https://support.specialized.com/stumpjumper/en/features-compatibility/frame-fork-rear-suspension: 403; not used
- https://www.bls.gov/ooh/architecture-and-engineering/mechanical-engineers.htm: failed on the first try (session usage limit); OK after the reset (F12)
- https://www.specialized.com/us/en/p/170396: 403; not used
- https://www.parktool.com/en-us/blog/repair-help/wheel-and-rim-truing: OK (context for set-aside candidate 3)
- https://www.transitionbikes.com/SupportFiles/SentinelCarbon2022.pdf: binary only; text couldn't be extracted locally (no pdftotext or pypdf); not used
- https://transitionbikes.com/Bikes_Sentinel.cfm: OK (F3)
- https://www.redbull.com/int-en/how-long-should-mtb-cranks-be: empty content; not used
- https://road.cc/offroad/content/feature/what-is-the-best-crank-length-for-off-road-cycling-15377: OK (F4, F5)

## Computation

A local Python check of the classroom numbers:
- period = 60 / 80 = 0.75 s
- arccos(−14/17) = 2.5384 rad, so t = 0.3030 s
- time below 200 mm per revolution = 0.1440 s
- r = 2326 / 2π = 370.2 mm
- wheel period at 4 m/s = 0.5815 s

## Outputs

- `outputs/precalculus-u5-trigonometric-functions.md`: the brief (it would go to `curriculum/mtb-research/` in the repo)
- `outputs/response.md`: the message to the user
- `outputs/process-notes.md`: this file
