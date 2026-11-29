# Process notes

## Repo files read (read-only)
- .claude/skills/research-mtb-lesson/SKILL.md
- curriculum/workflow.md
- curriculum/mtb-research/source-guidelines.md
- curriculum/mathlete-philosophy.md
- curriculum/course-map/precalculus.md
- curriculum/mtb-research/used-concepts.md
- curriculum/lesson-library/index.md
- curriculum/mtb-research/sources.md
- curriculum/mtb-research/README.md
- lesson-specifications/templates/research-brief-template.md
- Directory listings: curriculum/, curriculum/mtb-research/ (no existing brief for this slug), lesson-specifications/drafts/
- Grep for crank/cadence/valve in docs/RIDE-SYSTEMS-LAB.md and learning-lab/gear-ratio-lab/index.html (overlap check)

## Web searches
- "mountain bike bottom bracket height crank length pedal strike clearance"
- "Park Tool wheel truing lateral runout tolerance dial indicator"
- "mountain bike braking bumps formation spacing study trail corrugation"
- "SRAM Eagle crankset crank arm lengths available 155 160 165 170 175 mm"
- "Trek Fuel EX geometry bottom bracket height mm chart"
- "Santa Cruz Bicycles Hightower geometry \"BB height\" mm"
- "cross-country mountain bike race cadence rpm measured study Journal of Science and Cycling"
- "NOAA solar calculator sunrise sunset day length"

## Fetches
- OK https://www.bikeradar.com/features/qa-bb-height
- OK https://road.cc/offroad/content/feature/what-is-the-best-crank-length-for-off-road-cycling-15377
- OK https://road.cc/offroad/content/feature/why-are-mountain-bike-cranks-so-long-9335
- OK https://www.sram.com/en/sram/models/fc-s100-b1
- 403 https://support.sram.com/hc/en-us/articles/34720328953627-What-crank-lengths-does-the-Eagle-90-Transmission-crankset-come-in
- 403 https://bike.shimano.com/en-US/product/component/deore-xt-m8100/FC-M8100-1.html
- OK https://bikeinsights.com/bikes/60261661f6ff9a00171a197f-trek-bikes-fuel?version=2025-gen-7
- 404 https://www.trekbikes.com/us/en_US/bikes/mountain-bikes/trail-mountain-bikes/fuel-ex/fuel-ex-8/p/43134/
- OK https://www.santacruzbicycles.com/pages/product-support/hightower-4-my25
- OK https://pmc.ncbi.nlm.nih.gov/articles/PMC7101247
- OK https://www.parktool.com/en-int/blog/repair-help/ts-2di-dial-indicator-use-in-wheel-truing
- 403 https://support.wahoofitness.com/hc/en-us/articles/26243161988882-Tire-Size-Wheel-Circumference-Chart
- OK (wrong page: OEWS index) https://www.bls.gov/oes/current/oes493091.htm
- OK (wrong page: OEWS home) https://www.bls.gov/oes/2024/may/oes493091.htm
- OK https://www.bls.gov/ooh/architecture-and-engineering/mechanical-engineers.htm
- OK https://www.onetonline.org/link/summary/49-3091.00
- OK https://www.ucimtbworldseries.com/
- NOAA pages (https://gml.noaa.gov/grad/solcalc/, .../calcdetails.html) were cited from the search-result summary, not fetched directly.

## Computation
- Python: arccos((340−h)/170) for h = 200, 180, 250 mm; periods and frequencies for 84, 90 and 111 rpm.

## Decisions
- Stopped at Gate A: the user's "write up the full lesson spec too" doesn't name an approved concept, and the user hasn't seen the candidates. workflow.md says a "go ahead" counts only if it names the item, and the skill says never to author the spec here. No spec was written.
- Only one file was produced, per the skill (written to outputs/ instead of curriculum/mtb-research/, per the harness rules).
