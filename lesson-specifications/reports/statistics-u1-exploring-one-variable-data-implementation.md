---
slug: statistics-u1-exploring-one-variable-data
stage: implementation
status: complete
previous: lesson-specifications/approved/statistics/statistics-u1-exploring-one-variable-data.md
---

# Implementation report: Trailhead Count

Built 2026-12-16. Lab id `trailhead-count`, at `learning-lab/trailhead-count/`. Write-up: `docs/TRAILHEAD-COUNT.md`.

## 1. Gate check

- **The spec** is at `lesson-specifications/approved/statistics/statistics-u1-exploring-one-variable-data.md`, with `status: approved`. It was approved on 2026-12-16, with the note: "Approved in chat (Gate B): “approve the Unit 2 plans, Unit 3 plans and Trailhead Count spec”. Approved as written: the authoring decisions in the header, the new lesson-kit statistics functions and statplots.js, and the 12 of 15 pass mark."
- **Read in full:** yes.
- **No earlier implementation report** existed.

## 2. Spec verification (before coding)

The spec's A10.1 script was run again in the scratchpad with the kit's `stats.js`. The lab's model was then compared with its output. `scripts/test-trailhead-count.mjs` now does the same comparison against the spec file itself, every time it runs:
- it parses A10.2 (the script's printed output) and the A7 tables
- it checks the lab against them

| Spec item | Spec value | Recomputed | Command / method | OK? |
|---|---|---|---|---|
| All 28 days | n 28, mean 144.79, median 107, Q1 95, Q3 166.5, IQR 71.5, SD 97.29, fences −12.25 to 273.75, flagged 412, 486, whiskers 41–238 | same | `stats.js` summary, fences, flagged, whiskers, sampleSd | yes |
| Weekdays (20) | mean 112.70, median 100, Q1 91.5, Q3 109, IQR 17.5, SD 72.49, fences 65.25–135.25, flagged 41, 412 | same | as above | yes |
| Weekdays without the web day (19) | mean 96.95, median 99, Q1 91, Q3 108, IQR 17, SD 17.54, fences 65.5–133.5, flagged 41 | same | as above | yes |
| Weekends (8) | mean 225, median 190.5, Q1 166.5, Q3 226, IQR 59.5, SD 109.33, fences 77.25–315.25, flagged 486 | same | as above | yes |
| Season without day 74 (100) | mean 126.11, median 108, Q1 91.5, Q3 168.5, IQR 77, SD 57.89, fences −24 to 284, flagged 486 | same | as above | yes |
| The season | 101 values (seed 21), day 74 = 412 | identical, value for value | the model against A10.2's list | yes |
| Season bins of 25 and of 100; log bins of 50 | 0 2 7 25 35 2 8 14 5 1 …; 34 59 6 0 1; 1 9 10 4 2 0 0 0 1 1 | same | `histogram` | yes |
| Days below 50 … 500 | 2 34 71 93 99 99 99 99 99 100 | same | `cumulative` | yes |
| Night shares | 5 of 102, 1 of 486, 182 of 412, 1 of 41 | same | `night()` on the hourly logs | yes |
| Weeks 1–4: weekday mean, median, SS, SD, ÷n SD | e.g. week 1: 103.6, 101, 393.2, 9.91, 8.87 | same | `stats.js` | yes |
| The 71 checked lesson items | A7: answer, window and traps | same type, answer, window and traps (trap values to 2 places) | the A7 tables parsed by the test | yes |
| Practice sheets (share, axis, stem, cum, center, sd, fence) × 8 | A10.2 "Practice …" lines | same | the lab's `PRACTICE` sheets | yes |
| Final rounds A–D (share, bar, axis, stem, cum, center, sd, fence) | A10.2 "Final …" lines | same | `finalQuestions(1–4)` | yes |
| Final histogram shapes | one of each: skewed right, skewed left, two peaks, roughly symmetric | same | `shapeOf` on each round's bin counts | yes |

**Corrections found:** none. No number in the spec was changed.

**A checking problem found while building, and the decision made (§3, decision 1):** the two fence traps in `p-o-fence` and `f-o-fence` overlap. In the final rounds they are 0.5 apart, inside the default 1.5% trap window. On practice sheets 1 and 6 they are equal; on the other six they are 0.5 or 1 apart. (Corrected after review, N2: this said every practice sheet.) The lab applies the spec's own A10 rule for `o-fence`: a 0.1 window when traps are close. No answer or trap value changed. The owner can confirm this at review.

## 3. What was built

A five-lesson mission lab on the kit's shell. Each lesson has its own route (`#log`, `#who`, `#shape`, `#typical`, `#flag`), opened from its Statistics topic page. It has:
- **seven interactives:** the counter bench, count or percent, the flyer, the bin bench, the cumulative reader, drag a day and the evidence board
- **the final**, Trail Data Analyst: 15 items, four rounds, first try counts, 12 to pass
- **the Trail Use Brief:** one printable Letter page from the student's own work, which follows their keep-or-remove decisions
- **the report:** slips in five groups, the flagged-day decisions and reasons, and the written answers

**Reused:**
- the mission shell, `ask.js` and `validate.js`
- `controls.js` (sliders, segs)
- Dream Line's workbench, predict, written-response, tutor and report components, and the `park.js` badges
- Map the Line's table styles

**New in the kit:**
- seven pure functions in `stats.js`
- `statplots.js`: six SVG graphs with descriptions and tables
- the `.ls-sp-*` styles in `lesson-kit.css`

**Decisions within the spec's latitude:**
1. **Fence traps** (`p-o-fence`, `f-o-fence`):
   - When the two traps are close, each gets a 0.1 window, the rule the spec gives for `o-fence`.
   - When they are equal (Q3 − median = IQR ÷ 2, which is true of practice sheets 1 and 6 only; corrected after review, N2), one trap carries both feedback sentences ("Multiply the IQR by 1.5 first. Start from Q3, not the median."). It is coded `fence-no-1.5`.
   - Without this, typing 116.5 in round A got the wrong mistake's feedback.
2. **Concealment** (B3), using `ctx.live`. These stay hidden until their questions are answered:
   - the survey percents
   - the log at bins of 50
   - the evidence board's quartiles, fences and "Show fences"
   - the summaries after a removal (until `o-clean`)
   - the web day's night percent (until `o-night`)
3. **Flagged days** stay visible as hollow points with their counts (B5), even before `o-flags` is answered. That item asks which days the rule flags, so the board partly shows its answer. B5 asks for the points, and B3's list of hidden values doesn't include them, so the points stay. This is flagged for review.
4. **Final feedback:** a wrong final answer shows its A8 feedback at once, as the shell does on every lab, and the round's brief says so ("a wrong answer shows what to check"). The final has no hints.
5. **The brief's survey section** shows the computed tables (labelled "Computed") with the student's own w-write, rather than echoing their typed answers.
6. **The opening** shows string 1 beside the art. Strings 2 and 3 are on the brief, and also in the report's footer.
7. **Styles version:** `lesson-kit.css?v=8` is loaded by this lab only. The other labs keep `?v=7`, because they don't use the new rules.

**Found by the browser run and fixed in the kit:**
- **The problem:** striped bars rendered solid. The stylesheet's `.ls-sp-bar` fill overrode the SVG `fill="url(#…)"` attribute, so Mill Creek's bars and the weekends had no stripes. That breaks B5's "colour is never the only signal".
- **The fix:** `statplots.js` and the lab's hourly chart now set the pattern inline, and the print rules keep the stripes black on white.
- **The check:** the run-through now confirms the computed fill is the pattern.

## 4. Every file created or modified

| File | New / modified | Why |
|---|---|---|
| `learning-lab/trailhead-count/index.html` | new | the lab's page (from Runoff's), loads `lesson-kit.css?v=8` and `styles/trailhead-count.css` |
| `learning-lab/trailhead-count/main.js` | new | the site connection: progress, sessions, Exit to `classes/statistics/questions-and-variables/` |
| `learning-lab/trailhead-count/trailhead-count.js` | new | the five lesson pages and the LAB config |
| `learning-lab/trailhead-count/logic/model.js` | new | the log, season, hourly logs, surveys, cases, summaries, disclaimers, facts and sources |
| `learning-lab/trailhead-count/logic/questions.js` | new | every question, practice sheet and final round, the misconceptions, `questionKinds()` |
| `learning-lab/trailhead-count/logic/workbench.js` | new | 16 workbench cards |
| `learning-lab/trailhead-count/components/labs.js` | new | the opening art, the log table, the seven interactives and the hourly chart |
| `learning-lab/trailhead-count/components/brief.js` | new | the Trail Use Brief |
| `learning-lab/trailhead-count/styles/trailhead-count.css` | new | styles under `.thc`, with the print rules |
| `learning-lab/lesson-kit/stats.js` | modified | `sampleVariance`, `sampleSd`, `fences`, `flagged`, `whiskers`, `cumulative`, `stemplot` (existing functions unchanged) |
| `learning-lab/lesson-kit/statplots.js` | new | six data graphs with descriptions and tables; `conceal`; inline stripe patterns |
| `learning-lab/lesson-kit/lesson-kit.css` | modified | the `.ls-sp-*` rules, with stripes kept in print |
| `scripts/test-stats-kit.mjs` | new | the kit's statistics additions, on neutral data |
| `scripts/test-trailhead-count.mjs` | new | the lab against the spec (A10.2 and A7, parsed from the spec) |
| `scripts/check-site.mjs` | modified | the LABS entry, the Unit 1 block, and the lab's names on the kit-coupling list |
| `content/classes/activities.mjs` | modified | the activity, its stages and its 101 tracked kinds (21 skills) |
| `supabase/rewards.sql` | modified | the `trailhead-count` row and `trailhead-count.final` (15 ids) |
| `curriculum/mtb-research/used-concepts.md` | modified | a row for trail counts and visitor surveys; the "not yet used" note narrowed |
| `docs/TRAILHEAD-COUNT.md` | new | the build write-up |
| `lesson-specifications/reports/statistics-u1-exploring-one-variable-data-implementation.md` | new | this report |

**Generated:**
- by `build-classes.mjs`: `classes/statistics/*` (the five Unit 1 topic pages, the course page, and one Unit 2 page's "nearby topics" line), `classes/index.html`, `classes/topic-index.json`, `index.html` (the course card's count), `js/assignables.js` and `supabase/curriculum.sql`
- by `build-catalog.mjs`: `supabase/catalog.sql`
- by `build-knowledge-base.mjs`: `curriculum/course-map/statistics.md`, `curriculum/lesson-library/index.md` and `curriculum/mtb-research/sources.md`

## 5. Checks run (actual output)

| Check | Command | Result (pasted) |
|---|---|---|
| Lab unit tests | `node scripts/test-trailhead-count.mjs` | `281/281 checks passed.` |
| Kit tests | `node scripts/test-stats-kit.mjs` | `31/31 checks passed.` |
| Site checks | `node scripts/check-site.mjs` | `855/855 checks passed.` (Trailhead lines below) |
| Offline unit suites | every `scripts/test-*.mjs` except the eleven live-Supabase suites | 61 suites, all exit 0 (below) |
| Browser run-through | `thc-e2e.mjs` in the scratchpad: puppeteer-core with local Chrome, against a local server that refuses `private-content/` | `49/49 passed` (listed below) |
| Screenshots reviewed | the opening, the log, count or percent, bins, the evidence board, 390 px log and board, the printed brief (PDF) | read and checked; the stripe bug was found this way and fixed |

**check-site, the Trailhead Count lines:**
```
PASS  Trailhead Count styles are all scoped under .thc, braces balanced
PASS  Trailhead Count module doesn’t depend on the site (only its page connects it)
PASS  Trailhead Count page loads progress tracking in order, then the kit and mission-shell styles, then its own, then the module
PASS  Trailhead Count runs on the shared mission shell
PASS  Trailhead Count practice sets are wired the way the shell expects
PASS  Trailhead Count never builds HTML from strings
PASS  Trailhead Count question kinds are registered in supabase/curriculum.sql (101)  (lab: 101 | sql: 101)
PASS  Trailhead Count is linked from its home topic and a related one
PASS  Trailhead Count earns lab XP on certification, and its final counts as an assessment
PASS  Trailhead Count carries its disclaimers word for word (fiction, passes not people, a classroom report, the invented fault pattern)
PASS  Trailhead Count shows the disclaimers where the spec says: string 1 on the opening, beside the log and on the brief; string 2 beside the counter bench and on the brief; string 3 on the brief; the fault note on the evidence board
PASS  Trailhead Count’s season graphs say day 74 is left out (spec B7 #7)
PASS  Trailhead Count never says trail managers use the 1.5 × IQR rule (spec B7 #8)
PASS  Each Statistics Unit 1 topic page opens Trailhead Count at its own lesson, listed first
PASS  Trailhead Count computes every statistic with the kit (stats.js) and draws every graph with it (statplots.js)
PASS  Statistics graphs live in the kit (lesson-kit/statplots.js), drawn from stats.js values, with a description and a table
PASS  Statistics are computed once, in the kit (lesson-kit/stats.js), with the median-of-halves quartile convention; both statistics labs use it, and no lab hardcodes r
855/855 checks passed.
```

**Offline suites (exit code, suite, last line):**
```
0  test-assist-mode :: Assist Mode: 1922 passed, 0 failed.
0  test-berm-lab :: 67/67 passed
0  test-bike-park-blueprint-lab :: 66/66 checks passed.
0  test-calculator :: 155 passed, 0 failed.
0  test-carve-lab :: 83/83 passed
0  test-center-line :: Center Line: 124 passed, 0 failed.
0  test-circles :: 37 passed, 0 failed.
0  test-circular :: 25/25 passed
0  test-class-students :: 28 passed, 0 failed
0  test-congruence :: congruence.js: 28 passed, 0 failed.
0  test-cycle-count :: 53 passed, 0 failed.
0  test-drawing-board :: 51/51 checks passed.
0  test-dream-line-goes-pro :: 86/86 checks passed.
0  test-dream-line-project :: 90/90 checks passed.
0  test-enduro-route-lab :: 71/71 checks passed.
0  test-energybars :: 22/22 passed
0  test-fluids :: fluids.js: 23 passed, 0 failed
0  test-frame-by-frame :: 190/190 passed
0  test-frame-the-line :: 96/96 checks passed.
0  test-glacier-to-valley :: Checks: 1369 passed, 0 failed.
0  test-good-vibrations :: Checks: 2543 passed, 0 failed.
0  test-halfturn :: 59 passed, 0 failed.
0  test-hot-rotor :: Checks: 3395 passed, 0 failed.
0  test-intro-to-physics :: 87/87 passed
0  test-jump-lab :: 42/42 passed
0  test-kinematics :: 36/36 passed
0  test-lift-line :: 54/54 checks passed.
0  test-logic :: logic.js: 23 passed, 0 failed.
0  test-map-the-line :: 82/82 checks passed.
0  test-newtons-laws :: 97/97 passed
0  test-panel-point :: 64/64 checks passed.
0  test-project-evolve :: 72/72 checks passed.
0  test-pump-track-architect :: 36/36 checks passed.
0  test-pump-track-lab :: 48/48 checks passed.
0  test-quad-sheet :: 58 passed, 0 failed.
0  test-quantity :: 158/158 passed
0  test-race-day-workshop :: 92/92 checks passed.
0  test-race-intelligence-lab :: 54/54 checks passed.
0  test-ride-systems-lab :: 70/70 checks passed.
0  test-rotation :: rotation.js: 35 passed, 0 failed
0  test-runoff :: 195/195 checks passed.
0  test-slope-lab :: 161/161 passed
0  test-soft-landings :: 178/178 passed
0  test-solids :: 29/29 checks passed.
0  test-speed-by-design :: 44/44 checks passed.
0  test-speed-without-pedals :: 169/169 passed
0  test-split-report :: 42/42 checks passed.
0  test-sports :: 57 passed, 0 failed
0  test-stats-kit :: 31/31 checks passed.
0  test-suspension-systems-lab :: 48/48 checks passed.
0  test-thermal :: 19/19 passed
0  test-trail-dynamics-lab :: 49/49 checks passed.
0  test-trailhead-count :: 281/281 checks passed.
0  test-two-bodies :: 73/73 passed
0  test-uplift :: 124/124 checks passed.
0  test-vec :: 17/17 passed
0  test-waves :: Checks: 28 passed, 0 failed.
0  test-wayfinder :: 66 passed, 0 failed.
0  test-wheel-bench :: 198/198 checks passed.
0  test-whiteboard :: 242/242 checks passed.
0  test-wrap-lab :: 43/43 checks passed.
```
These ran before the stripe fix. After it, `test-stats-kit`, `test-trailhead-count`, `test-split-report`, `test-race-intelligence-lab` and check-site were re-run, and all passed. The stripe fix touched only `statplots.js`, the lab and the print CSS.

**Browser run-through:**
```
PASS  Opening: title, the story and string 1 (B6)
PASS  Lesson 2: in percent mode the percents stay hidden until the four questions are answered
PASS  Lesson 5: the quartiles and fences are hidden and “Show fences” is off until o-five and o-fence are answered; the fault note is on the board
PASS  log / who / shape / typical / flag: a trap answer is marked wrong with its misconception feedback (5)
PASS  log / who / shape / typical / flag: predictions, every card answered (lesson + one practice sheet), none missing (5)
PASS  log / who / shape / typical / flag: the notes the spec puts there are on the page (5)
PASS  log / who / shape / typical / flag: the hook is on the page and nothing reads "undefined" or "NaN" (5)
PASS  log / who / shape / typical / flag: the lesson's badge is earned (5)
PASS  Lesson 2: once answered, the percents (61%, 35%, 24%, 37.5%) are shown
PASS  Striped bars really draw their stripe pattern (computed fill is the pattern, not the plain bar colour)
PASS  Flyer: at an axis start of 40 the drawn ratio is 1.5 beside the true 1.25, and focus stays on the slider
PASS  Bin bench: the season at bins of 25 says day 74 is left out
PASS  Drag a day: Tuesday at 400 leaves the median at 102
PASS  Evidence board: a one-word reason is refused
PASS  Evidence board: keeping the web day leaves 20 weekdays in the summaries
PASS  Brief: a decision unlike the lesson’s adds “Check this decision against the hourly log”
PASS  Evidence board: removing the web day leaves 19 weekdays, and its summaries (median 99, IQR 17) show once o-clean is answered
PASS  A reload keeps the decisions (the list says removed and kept) and the board still uses them
PASS  After a reload the board shows all five lessons done and the final unlocked
PASS  Final: 15 items answered (12 right, 3 wrong)
PASS  Final: 12 of 15 passes, Trail Data Analyst
PASS  Brief: the final line, the decisions with reasons, the three disclaimers, and the limits box
PASS  Brief prints on one Letter page with a long answer (asking for page 2 fails)
PASS  Report: slips by kind (five groups), the flagged-day decisions with reasons, the written work
PASS  A blank brief (no work yet) prints on one Letter page
PASS  390 px: no page scrolls sideways
PASS  390 px: the log table scrolls inside its own box
PASS  390 px: bench controls are at least 44 px tall
PASS  No page errors

49/49 passed
```
(The five per-lesson lines are grouped here; the run printed each one.)

## 6. Incomplete or not verified

- **Keyboard-only and screen-reader passes** weren't done by hand. What was checked:
  - the run-through confirmed focus stays on the flyer slider after a redraw
  - every graph has a description and a table, by construction and by the check-site kit check
  - controls are native inputs, segs and buttons

  A full keyboard walk is left for the review.
- **Reduced motion** was emulated at 390 px with no errors. Nothing in the lab animates, so there was nothing more to see.
- **The whiteboard and scratch buttons print** on the brief's page. This is the site-wide whiteboard print rule, still open from Runoff (N10). The brief still fits on one page.
- **The flagged points** stay visible before `o-flags` (§3, decision 3): for the review to judge.
- **The hook appears twice** on each lesson: in the shell's header and in the first card. Runoff does the same.

## 7. Owner actions

- **SQL**, in the Supabase SQL Editor, in this order: `supabase/curriculum.sql`, then `supabase/catalog.sql`, then `supabase/rewards.sql`.
- **Decisions to confirm at review:**
  - the fence-trap windows (§3, decision 1)
  - the flagged points left visible (§3, decision 3)
- **Nothing is committed.** The next step is `review-mathlete-lesson statistics-u1-exploring-one-variable-data`.
