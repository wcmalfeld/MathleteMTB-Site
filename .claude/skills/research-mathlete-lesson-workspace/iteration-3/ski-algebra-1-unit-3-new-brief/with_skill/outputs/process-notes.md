# Process notes: ski-algebra-1-unit-3-new-brief (with skill)

## 1. What I read, in order

1. `.claude/skills/research-mathlete-lesson/SKILL.md`
2. `curriculum/workflow.md`: the slug rule for other sports (`ski-algebra-1-u3-linear-relationships`), the frontmatter, the gates, and the rule that coverage is per sport.
3. `content/sports.mjs`: `ski` is `available` and `courses: ['alg1']`, so Algebra 1 is offered. No stop needed.
4. `curriculum/ski-research/README.md` (the 8 areas, tier examples, Ski limits), `used-concepts.md` (Carve Lab used once, 5 planned tools, 12 not-yet-used ideas) and `sources.md` (no Ski course lab cites sources yet).
5. `curriculum/source-guidelines.md`.
6. `curriculum/course-map/algebra-1.md`, Unit 3: 6 topics and 19 skills. Ski coverage is "nothing yet" for all six. MTB has Map the Line.
7. `lesson-specifications/templates/research-brief-template.md`.
8. `curriculum/mathlete-philosophy.md` → Honesty about the real world.
9. `curriculum/lesson-library/index.md` (no Ski course labs) and `curriculum/mtb-research/used-concepts.md` (Map the Line = trail profiles, slope and grade; Uplift = bike-park operations).
10. `js/lab-categories.js`, for what the planned Ski tools are about. Mountain Ops says "rate a run by its steepest pitch".
11. `docs/UPLIFT.md` (first part), to check that Uplift doesn't model lifts. It prices shuttle plans as systems of equations.
12. The eval's `eval_metadata.json` in the workspace folder.

## 2. Checks before starting

- **Sport:** Mathlete Ski, named in the request. It's available and offers Algebra 1.
- **Research folder:** `curriculum/ski-research/` exists, with its README and used-concepts list.
- **Existing brief:** `curriculum/ski-research/ski-algebra-1-u3-linear-relationships.md` doesn't exist, so this is a new brief.
- **Coverage:** Ski has nothing for Unit 3. MTB's Map the Line covers it, which is context only (the skill says not to ask whether to continue), so I carried on.

## 3. Candidates (6, from 5 areas; 4 on the Ski "not yet used" list)

| # | Candidate | Area |
|---|---|---|
| 1 | Lift Line | 3 operations |
| 2 | Snow Desk (SNOTEL) | 1 snow science |
| 3 | Rate the Run | 3 and 7 |
| 4 | Snowmaking Math | 3 |
| 5 | Course Check | 4 racing |
| 6 | Pipe Profile | 6 terrain park |

## 4. Pass 1 (one web search each)

1. **Lifts:** a search for Forest Service ski-area lift specs. It found Forest Service master development plans and environmental analyses with lift tables and definitions (Tier A).
2. **SNOTEL:** a search for SWE, depth and density. It found NRCS, Drought.gov and EPA (Tier A).
3. **Trail ratings:** a search for the NSAA system. NSAA says ratings are relative to each area (Tier B). Grade ranges appeared only in Wikipedia-type summaries (Tier C).
4. **Snowmaking:** a search for water per acre-foot. Only resort blogs and press turned up, with 139k to 200k gal (Tier B/C, inconsistent).
5. **FIS vertical drop:** the ICR exists (Tier A), but only the Masters slalom range (120–180 m) surfaced.
6. **FIS halfpipe:** the FIS venue requirements (Tier A): 22 ft walls, 18° ± 1°, more than 150 m long.

## 5. Scoring

- Lift Line 23, Snow Desk 23, Pipe Profile 21, Course Check 19, Rate the Run 18, Snowmaking 17.
- **The tie was broken openly** in favour of Lift Line. It needs all 19 skills, including undefined slope (a tower) and a real proportional-or-not decision. Snow Desk's data is mostly non-linear.

## 6. Pass 2 (top two only)

**Lift Line:**
- **Forest Service plan pages:** the Copper Mountain environmental assessment and `fs.usda.gov/media/233337` were fetched as binary PDFs. No local PDF tools were available (no pdftotext, pypdf or poppler), so I wrote a small zlib text extractor in the scratchpad.
  - The Copper Mountain assessment is images only, so I didn't use it.
  - Media/233337 (a 2009 master development plan appendix) gave readable **table headings only**: lift slope length, vertical rise and design capacity; trail plan length, slope length, average and max grade (%) and ability level. Its numbers are images, and the resort isn't named in the text. I used the headings as F8, with that scope.
- **White Pass appendix:** the archived page came back empty, so it went to §11.
- **Doppelmayr Yearbook 2023:** fetched, and the text was extracted. It has 34 detachable chairlift entries (inclined length, vertical rise, speed, capacity) and yields F1–F6. I computed the ranges myself: speed 3.0–6.0 m/s, capacity 1,420–4,000 PPH, rise/length 0.156–0.412.
- **Sunday River:** the fact sheet returned 404 (§11). The Jordan 8 page has only the manufacturer. The Signature Lifts page gives a 4.5-minute ride and 8 seats (F7), an independent Tier B source next to Doppelmayr's figures.
- **VTF:** a search turned up only liftblog (Tier C), so it went to §11.
- **Careers:**
  - O*NET 39-3091.00, which lists "Ski Lift Operator" (F9, Tier A). The BLS handbook page returned 403.
  - Lift technician: alta.com returned 404. The Lutsen Mountains listing (F10, Tier B) has the ANSI B77 line.
  - Colorado Tramway Board: 403, so it went to §11.

**Snow Desk:**
- nrcs.usda.gov timed out three times, by WebFetch and by curl.
- I used three other sources instead:
  - Drought.gov's SNOTEL page (F11, F12)
  - EPA's snowpack technical documentation, a PDF whose text I extracted (F13)
  - Hill et al. 2019, *The Cryosphere* (F14), which gives ρ = SWE/h and density rising through the season
- I found the USAJOBS NRCS hydrologist listing (F15).

## 7. Decisions

- **Slug and file:** `ski-algebra-1-u3-linear-relationships.md`, with `sport: ski`, `stage: research` and `status: proposed`. The file went to outputs, not to `curriculum/ski-research/` (test rule).
- **Recommended concept:** Lift Line, a chairlift profile and rates. I chose it to avoid moving Map the Line's trail grade onto snow. A ski run appears only as the negative-slope contrast.
- **Horizontal length is given in the lesson** (A2), so students never need Pythagoras. It's a 5–12–13 triangle (500/1,200/1,300 m), so the numbers are consistent. The rise/inclined ratio of 0.385 falls inside the real range.
- **The ride-time gap is kept visible** (A3): F1 ÷ speed gives about 4.0 min, against the 4.5 min published (F7). This is a non-linear contrast, not something hidden.
- **Disclaimers** cover the Ski limits:
  - no terrain or conditions decisions (the lift and slope wording)
  - no speed or technique advice (the run-steepness wording)
  - equipment settings aren't touched, which the disclaimers note
- **Kept out of the tables** and listed as not verified: everything unopened or Tier C (VTF, the White Pass definitions, the Jordan 8 fact sheet, NRCS pages, density range, FIS ranges, trail grade ranges, the Colorado Tramway Board).

## 8. Self-check

- Sport, folder and slug follow `workflow.md`: yes.
- Every fact row has its own URL and tier: yes. F12 is "same source as F11", and it is the same page.
- Nothing Tier C or unverified is in the fact or career tables: yes.
- No assumption is worded as a fact: A1–A6 are each labelled.
- At least five candidates from at least four areas, one not yet used: yes (6 candidates, 5 areas, 4 not yet used).
- All candidates are scored on all five criteria: yes.
- All 19 skills are addressed in §4: yes.
- No template placeholders remain: yes.
- No spec and no code written: yes.
