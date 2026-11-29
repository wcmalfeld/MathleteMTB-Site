# Process notes

## Decision on the "write the full spec too" request
The old skill says "Never author the spec in this skill" and to stop at the brief and wait for Gate A. `curriculum/workflow.md` says a request to go ahead with the next stage counts as approval only if it names the item; here the concept didn't exist yet. So only the research brief was written, and the spec was deferred until Gate A. No spec file was produced.

## Repo files read
- .claude/skills/research-mtb-lesson-workspace/skill-snapshot/SKILL.md
- .claude/skills/research-mtb-lesson-workspace/skill-snapshot/kb-old/source-guidelines.md (substituted for curriculum/mtb-research/source-guidelines.md)
- .claude/skills/research-mtb-lesson-workspace/skill-snapshot/kb-old/research-brief-template.md (substituted for lesson-specifications/templates/research-brief-template.md)
- curriculum/workflow.md
- curriculum/mathlete-philosophy.md
- curriculum/course-map/precalculus.md
- curriculum/mtb-research/used-concepts.md
- curriculum/lesson-library/index.md
- curriculum/mtb-research/sources.md
- curriculum/mtb-research/README.md
- Directory listings: curriculum/, curriculum/mtb-research/ (I checked that no existing precalculus-u5 brief exists: none does)

I did not read .claude/skills/research-mtb-lesson/ (the newer skill).

## Web searches
1. "mountain bike crank length pedal strike bottom bracket height"
2. "Shimano Deore XT FC-M8100 crank arm length options 165 170 175 mm"
3. "mountain bike cadence rpm study journal of science and cycling cross-country"
4. "mountain bike geometry chart \"BB height\" mm trail bike 29 manufacturer"
5. "29 inch mountain bike tire wheel circumference mm chart 29x2.4 ISO 622"
6. "Garmin wheel size and circumference table 29 x 2.2 2288"
7. "Garmin bike speed sensor how it works magnet revolution wheel circumference"
8. "Park Tool wheel truing lateral radial true repair help"
9. "bicycle crank arms 180 degrees apart opposite each other cranks explained"
10. "bike.shimano.com FC-M8100-1 crankset specifications crank arm length"

## Web fetches
| URL | Result |
|---|---|
| https://pmc.ncbi.nlm.nih.gov/articles/PMC7101247 | OK: cadence Table 2 (F7) |
| https://www.bikeradar.com/advice/sizing-and-fit/what-is-the-best-crank-length-for-cycling/ | OK (F1) |
| https://www.singletracks.com/blog/mtb-gear/is-there-a-consensus-on-ideal-trail-bike-geometry-top-brands-compared/ | 301 redirect |
| http://www.singletracks.com/mtb-gear/is-there-a-consensus-on-ideal-trail-bike-geometry-top-brands-compared/ | OK (F4) |
| https://www.mbr.co.uk/news/bike-geometry-chart-accuracy-392462 | OK (F3) |
| https://support.wahoofitness.com/hc/en-us/articles/26243161988882-Tire-Size-Wheel-Circumference-Chart | 403: not used |
| https://www.parktool.com/en-us/blog/repair-help/tire-wheel-and-inner-tube-fit-standards | OK, but no 29" entry: not used |
| https://www8.garmin.com/manuals/webhelp/edge830/EN-US/GUID-DB0BC20A-DADF-41EB-A61C-14BEC158B43C.html | OK (F8, F9) |
| https://www.bls.gov/ooh/installation-maintenance-and-repair/small-engine-mechanics.htm | OK, but no bicycle repairer content: not used |
| https://www.parktool.com/en-us/blog/repair-help/wheel-truing | 404 |
| https://www.bls.gov/oes/current/oes493091.htm | index page only: not used |
| https://www.bls.gov/oes/2024/may/oes493091.htm | no occupation data: not used |
| https://www.onetonline.org/link/summary/49-3091.00 | OK (F11) |
| https://gml.noaa.gov/grad/solcalc/ | OK (F12) |
| https://www.parktool.com/en-us/blog/repair-help/ts-2di-dial-indicator-use-in-wheel-truing | OK (F10) |
| https://www.princeton.edu/~humcomp/bikes/design/desi_83.htm | 403: not used |
| https://si.shimano.com/de/pdfs/ev/FC-M8100-4508/EV-FC-M8100-4508C.pdf | 403: not used |
| https://bike.shimano.com/en-US/product/component/deore-xt-m8100/FC-M8100-1.html | 403: not used |
| https://www.outsideonline.com/outdoor-gear/bikes-and-biking/shorter-crank-arms-mountain-biking | redirect to login: not used |
| https://road.cc/offroad/content/feature/what-is-the-best-crank-length-for-off-road-cycling-15377 | OK (F2) |

## Computations
- arcsin(120/170) = 44.90°; the fraction of a revolution with the pedal axle below 200 mm (BB 320, crank 170) = (315.10 − 224.90)/360 ≈ 0.2506.
- 2300 mm / 2π ≈ 366 mm; 60/80 = 0.75 s; 2.3 m / 4.6 m/s = 0.5 s.

## Outputs (in place of repo writes)
- precalculus-u5-trigonometric-functions.md (would be curriculum/mtb-research/precalculus-u5-trigonometric-functions.md)
- response.md
- process-notes.md
