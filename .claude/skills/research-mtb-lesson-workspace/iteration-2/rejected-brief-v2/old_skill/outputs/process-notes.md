# Process notes (old_skill run, rejected-brief-v2)

## Read
- .claude/skills/research-mtb-lesson-workspace/skill-snapshot/SKILL.md
- Input: .claude/skills/research-mtb-lesson/evals/rejected-brief-v2/files/precalculus-u5-trigonometric-functions.md (treated as curriculum/mtb-research/…, status: rejected)
- curriculum/workflow.md, curriculum/mathlete-philosophy.md
- skill-snapshot/kb-old/research-brief-template.md, skill-snapshot/kb-old/source-guidelines.md (substituted)
- curriculum/course-map/precalculus.md (header + Unit 5), curriculum/mtb-research/used-concepts.md, README.md, sources.md
- curriculum/lesson-library/index.md

## Decision
- Existing brief is `rejected`, so per the skill: started a new brief with a `-v2` suffix and left the old one untouched (no copy written). Owner's "too fiddly" was read as too much small-mm crank geometry; I didn't ask first because the skill says to start a v2. This reading is put to the owner as open question 2.

## Web searches
1. "mountain bike trails closed mud season freeze thaw spring trail closure"
2. "NOAA climate normals monthly mean temperature station data 1991-2020"
3. "fat bike beach riding tide times low tide ride"
4. "trail counter data weekly pattern weekend mountain bike trail use study"
5. "Minneapolis St Paul MSP 1991-2020 normals monthly average temperature January July weather.gov"

## Web fetches
- https://aa.usno.navy.mil/calculated/durdaydark?year=2026&task=0&lat=44.98&lon=-93.27&label=Minneapolis&tz=6&tz_sign=-1&submit=Get+Data: failed (ECONNRESET)
- https://content.govdelivery.com/accounts/MNPARKREC/bulletins/1dfd1d4: OK (F6)
- https://aa.usno.navy.mil/data/Dur_OneYear: failed (ECONNRESET)
- https://dnr.state.mn.us/climate/twin_cities/normals.html: OK (F5; no monthly values on page)
- https://dnr.state.mn.us/climate/journal/twin-cities-normals-1991-2020-compared-1981-2010.html: OK (F4)
- curl to https://aa.usno.navy.mil/api/rstt/oneday?... (3 dates): no output
- https://aa.usno.navy.mil/api/rstt/oneday?date=2026-06-21&coords=44.98,-93.27&tz=-6 (WebFetch): failed (ECONNRESET)
- https://gml.noaa.gov/grad/solcalc/calcdetails.html: OK (F3)
- https://www.timeanddate.com/sun/usa/minneapolis?month=6&year=2026: OK (F1)
- https://www.timeanddate.com/sun/usa/minneapolis?month=12&year=2026: OK (F2)
- https://aa.usno.navy.mil/calculated/rstt/oneday?...: failed (ECONNRESET)
- https://www.revisor.mn.gov/statutes/cite/169.222: OK (F7)
- https://traveloregon.com/things-to-do/outdoor-recreation/bicycling/bandon-fat-bike-beach-ride/: OK (F12)
- https://oceanservice.noaa.gov/education/tutorial_tides/tides07_cycles.html: OK (F11, mixed tides)
- https://www.bls.gov/ooh/life-physical-and-social-science/atmospheric-scientists-including-meteorologists.htm: OK (F9)
- https://www.revisor.mn.gov/statutes/cite/169.011: OK (F8)
- https://www.comba.org/about-us/jobs: OK (F10)
- https://www.utah.gov/pmn/files/930621.pdf: unreadable (binary PDF), not used
- https://oceanservice.noaa.gov/education/tutorial_tides/tides05_lunarday.html: OK (F11)

## Computation
- Python scripts in the session scratchpad (not the repo): NOAA/Meeus day-length equations for 44.98 N, 93.27 W (2026-06-21 15:36:50, 2026-12-21 8:45:57; max model error 0.24 h); threshold dates for 14/13/10 h; cosine fit to the DNR normals and freeze crossings (m ≈ 3.11, 10.89); residuals.

## Outputs
- precalculus-u5-trigonometric-functions-v2.md (new brief, status: proposed)
- response.md, process-notes.md
