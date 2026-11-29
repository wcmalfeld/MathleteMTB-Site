# Process notes: rejected-brief-v2 (with skill)

## Read
- .claude/skills/research-mtb-lesson/SKILL.md
- Input: evals/rejected-brief-v2/files/precalculus-u5-trigonometric-functions.md (treated as curriculum/mtb-research/precalculus-u5-trigonometric-functions.md; status: rejected → per skill, new brief with -v2 suffix, old one kept unchanged)
- curriculum/workflow.md
- curriculum/mtb-research/source-guidelines.md
- curriculum/mathlete-philosophy.md (Honesty about the real world section)
- curriculum/course-map/precalculus.md (Unit 5 section)
- curriculum/mtb-research/used-concepts.md
- curriculum/lesson-library/index.md
- curriculum/mtb-research/sources.md
- curriculum/mtb-research/README.md
- lesson-specifications/templates/research-brief-template.md
- Checked: no existing precalculus brief other than the rejected one in curriculum/mtb-research/

## Pass 1 (quick check, every candidate): WebSearch
1. "mud season trail closure mountain bike freeze thaw spring trails closed" (candidate 2): snippets from content.govdelivery.com/accounts/MNPARKREC/bulletins/1dfd1d4 (Minneapolis Wirth trails), fpr.vermont.gov
2. "trail counter data mountain bike weekly daily pattern report agency" (candidate 3): catalog.data.gov/dataset/trail-counters-daily-totals, utah.gov/pmn/files/930621.pdf (Central Wasatch), magutah.gov/at-counts
3. "24 Hours of Old Pueblo race night laps lights required" (candidate 5): no official source in results
4. "wheel speed sensor magnet one revolution per pass bike computer circumference" (candidate 4): forums, sheldonbrown.com (Tier C only)
5. "24 Hours in the Old Pueblo Epic Rides official rules lights" (candidate 5): epicrides.com rules page found
6. "NOAA NCEI U.S. climate normals 1991-2020 monthly normal temperature station data" (candidate 2): ncei.noaa.gov/products/land-based-station/us-climate-normals (not opened)
(Candidate 1 pass-1 grounding came from the v1 brief's NOAA rows and search 7 below.)

## Pass 2 (deep sourcing, candidates 1 and 5)
WebSearch:
7. "USNO duration of daylight darkness table one year astronomical applications"
8. "mountain bike trails open dawn to dusk park hours night riding prohibited city parks"

WebFetch:
- https://gml.noaa.gov/grad/solcalc/ : OK (F2)
- https://portal.ct.gov/deep/state-parks/recreation-information/mountain-biking : OK (F1)
- https://broward.org/Parks/Pages/MountainBikeTrailRules.aspx : HTTP 403, not used
- https://aa.usno.navy.mil/data/Dur_OneYear : ECONNRESET
- https://aa.usno.navy.mil/calculated/durdaydark?year=2026&task=0&lat=41.7658&lon=-72.6734&... : ECONNRESET
- https://aa.usno.navy.mil/faq/RST_defs : ECONNRESET
- https://gml.noaa.gov/grad/solcalc/calcdetails.html : OK (F3)
- https://www.timeanddate.com/sun/usa/hartford?month=6&year=2026 : OK (F4)
- https://www.timeanddate.com/sun/usa/hartford?month=12&year=2026 : OK (F5)
- https://epicrides.com/events/24-hours-in-the-old-pueblo/event-guide/rules-and-expectations/ : OK (F7)
- https://epicrides.com/events/24-hours-in-the-old-pueblo/ : OK (F6)
- https://www.timeanddate.com/sun/usa/tucson?month=2&year=2027 : OK (F8)
- https://www.bls.gov/ooh/personal-care-and-service/recreation-workers.htm : OK (F9)
- https://www.bls.gov/ooh/life-physical-and-social-science/conservation-scientists.htm : OK, not used (no parks/recreation duties)

Bash curl to aa.usno.navy.mil (API and table) failed silently (no network from the sandbox); no workaround attempted.

## Computation
- Scratchpad scripts noaa.py, check.py, tucson.py: implemented the NOAA spreadsheet (Meeus) equations for Hartford 2026 and Tucson Feb 2027; least-squares sinusoid fits; arcsin threshold windows vs data windows. Results match timeanddate tables to within 1 minute. Values are in brief §5 (computed values) and §6.

## Outputs
- precalculus-u5-trigonometric-functions-v2.md (new brief, status: proposed; frontmatter slug kept as the unit slug, with `previous:` pointing at the rejected brief)
- Rejected brief not changed, so no copy written.
- response.md
