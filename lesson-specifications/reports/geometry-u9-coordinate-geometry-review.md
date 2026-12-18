---
slug: geometry-u9-coordinate-geometry
stage: review
verdict: needs-revision
fixes_approved_on: 2026-12-18
fixes_approval_note: "approve all fixes as recommended, and re-check the test account"
fixes_status: applied
gate_c: signed-off
signed_off_by: owner
signed_off_on: 2026-12-18
sign_off_note: "Lap Map signed off, run mistakes.sql, then commit and push"
previous: lesson-specifications/reports/geometry-u9-coordinate-geometry-implementation.md
reviewed_on: 2026-12-18
---

# Review: Lap Map: Race-Day Venue (Geometry Unit 9, Coordinate Geometry)

**Spec:** `lesson-specifications/approved/geometry/geometry-u9-coordinate-geometry.md` · **Lab:** `learning-lab/lap-map/` (plus the new kit module `learning-lab/lesson-kit/coords.js`) · **Rubric:** `curriculum/review-rubric.md`

## Summary

| # | Category | Rating | Key evidence |
|---|---|---|---|
| 1 | Mathematical accuracy | PASS | I wrote my own exact-arithmetic recomputation (separate from the builder's tests): 2,776 checks, 0 failed. It covers every A10 key, all 143 practice sheets recomputed from their prompt text, and all 60 final values. The model is consistent: the lap is convex and the arrows and directions are correct. |
| 2 | Answer keys and checking | PASS | I ran 859 probes through the kit checkers. Every trap gives its spec code and feedback, every choice item has exactly one right answer, and every A8 code is named and in a slip group. In the browser, all 69 right answers were accepted (including "200√13", "100 = y" and "705 = x") and every trap was marked wrong with its message. |
| 3 | Instructional quality | NEEDS REVISION | I1: the workbench concept cards give away the answers to the items that follow them (d-box, m-end-2, s-bw1, s-class-2, l-start-si, l-med, c-slopes/c-product/c-sides, c-meets, c-tri). |
| 4 | Sport authenticity and honesty | PASS | I fetched the sources and they match. Every UCI Part 4 (E0126) quote is word for word (4.2.001, .002, .008, .016, .019, .021, .023, .031, .032, .036, .037). The USGS FS 077-01 quotes and its worked example are exact. The Pal Arinsal C14 figures match (4.0 km; 7/6/6/5/5/4 laps; "1 double Feed & Tech zone"; GPS tracker). TxDOT §18.5.5 and both BLS pay figures (May 2025) match. Disclaimers are shown. |
| 5 | Curriculum alignment | PASS | All five topic pages link to Lap Map with `?from=` and the right mission route. On slope-review, Lap Map comes before Map the Line. The Ski pages carry the "Also in" block. The course map has a Unit 9 row and the SQL files have lap-map rows. The 98 tracked kinds, all lowercase, cover 15 skills. |
| 6 | Functionality | PASS | Unit tests: test-lap-map 195/195 and test-coords 33/33. check-site: 946/946. All 69 offline suites exit 0. Browser walk: badges, reload, the final with its pass/fail rule (11/15 → new round, 12/15 → pass in round 2), the sheet, and print to one Letter page. |
| 7 | Accessibility | PASS | All five tools work from the keyboard and keep focus, and arrow keys work in every radiogroup. Focus is visible. Nothing moves when reduced motion is on. At 390 px no route scrolls sideways. The square-root symbol and "m" units are spoken in words. |
| 8 | Student experience | PASS | The story holds together (Marisol, Dev, one venue map through all five lessons). There is one prediction per lesson, and the report and the Venue Map Sheet are clear. There are minor nits below. |

**Overall verdict: NEEDS REVISION.** No category fails, and one category (Instructional quality) needs revision.

## Findings (most severe first)

| # | Severity | Category | Where | What's wrong | Concrete failing case | Suggested fix |
|---|---|---|---|---|---|---|
| I1 | important (build) | Instructional quality | `learning-lab/lap-map/logic/workbench.js` lines 23, 32, 36, 41, 49, 54, 62, 71, 75 | The workbench concept-card examples use the same numbers as the graded items that come after them, so a student can copy the answer. The spec's own worked examples (L1 B→W1 300 m, L2 J, L3 corner at W2, L4 X₁, L5 placing the box) are deliberate. These card examples are not in the spec. | L23 "150 + 10 + 150 + 10 = 320 m" is the answer to `d-box`. L32 "2 × E − B = (330, 340)" is `m-end-2`. L41 "240 ÷ 180 = 4/3" is `s-bw1`. L49 "a rectangle" (start box) is `s-class-2`. L54 "y = 4/3x − 100" is `l-start-si`. L36 both diagonal midpoints (195, 160) is the diagonals item. L71 "slopes 4/3 and −3/4 (product −1), sides 150 and 10 … at least 8 m wide" covers `c-slopes`, `c-product`, `c-sides` and `c-meets`. L75 "M, B, W1 … isosceles … acute" is `c-tri`. L62 gives X₁, and M on X₁ leads straight to `l-med`. | Use different points or sections for each card example: for example the bottom straight, W3→W4, or a fictional pad that is used in no item. Then add a test that no card example's numeric result equals a graded answer. |
| N1 | nit (deviation, my judgement: acceptable) | Functionality / Spec vs build | `components/labs.js` ARROW_MODES (line 162); spec B3 line 1253, A6 L2 | The arrow placer has no "section picker" or typed junction on a section, only J, J₂, the lost-stake modes and the diagonals presets. The builder recorded this as deviation B3. | You can't pick a point on, say, W3→W4 and see its three arrows. | I judge this acceptable: the midpoint tool (any two points) and "Lose a stake" (typed x, y) cover the same discovery, and every L2 item is reachable. The owner should approve it in Gate C, and the spec should be amended. No rebuild is needed. |
| N2 | nit (spec) | Sport authenticity | spec A9 line 612 vs B6; `components/sheet.js` | A9 says the sheet shows "the four disclaimers". B6 puts string 4 ("This placement rule is the lab's model, not a UCI rule", MODEL_NOTE) beside the feed zone and crossing tools only. The sheet shows strings 1–3 and the officials note, and labels the feed zone "(the lab's rule)". | The printed sheet lists the feed zone, medical post and announcer line without MODEL_NOTE. | Either add MODEL_NOTE under "The arrows/The crossings" on the sheet, or change A9 to say "three". |
| N3 | nit (spec) | Sport authenticity | L4 hook (`lap-map.js` / model hooks, F6/F8) | The hook quotes the rule of "at least 6 crossing points for spectators" (World Champs/World Cup), but the venue has 4 crossings (X₁–X₄) while L5 holds the box to the World Cup standard. | A careful student may ask why the venue fails F8. | Add one line: Fallow Ridge is not a World Cup venue and other events have no minimum, or this map shows only the crossings on these sections. |
| N4 | nit (spec) | Instructional quality | `logic/questions.js` line 469; spec line 395 | The L5 badge is "Proved Square", but the lesson proves a rectangle and teaches that a rectangle is not a square (`rectangle-is-square`). | — | Rename it, for example "Proved Square-Cornered" or "Box Proved". |
| N5 | nit (build) | Mathematical accuracy | proof-bench classifier, `components/labs.js` (verdict/tests) and `coords.js` classifyBySlopes | Degenerate or crossed input gets a name. | Four equal points → "square". Collinear points → "parallelogram". The bowtie (0,0),(4,0),(0,3),(4,3) → "isosceles trapezoid". | Refuse fewer than 4 distinct corners, three collinear corners, and self-crossing order, with a short message. |
| N6 | nit (build) | Answer keys | `logic/questions.js` final round B `f-s-class` | The "Rectangle" option is coded `too-many-pairs`, but its feedback is about angles. The code name and the message don't match. | — | Recode it as `wrong-class` or adjust the feedback. |
| N7 | nit (spec) | Answer keys | `questions.js` line 105; spec A8 line 530 | `real-grid-digits` is named and grouped, but no graded item can produce it (the spec places it only in the workbench and the grid reader). | — | Add a trap to an L1 real-grid item, or drop the code. |
| N8 | nit (build) | Student experience | proof bench presets | Corner letters on the figures (finish zone A, B, C, D; pad 1 G, H, I, J) reuse venue labels B and J. | Selecting "B" on the bench is not the venue's B. | Use P/Q/R/S-style or primed letters. |
| N9 | nit (spec) | Student experience | student text throughout, e.g. "(F9, A4)", "(A3)", "(F10)" | Brief and spec reference ids appear in student-facing text, and nothing explains them. | "halfway between its arrows (F9, A4)" | Keep F# (the sheet's Sources list them), but drop the A# assumption ids or explain them as "the lab's assumption". |
| N10 | nit (build) | Mathematical accuracy (rule "answers computed") | `logic/workbench.js` line 19 ("√90,000"), some explain() text, the L2 predict option "(566, 517)" | A few numbers are typed literally rather than computed from the model. They are correct now, but they would go stale if the model changed. | — | Build them from the model, as the rest of the file does. |

**Spec problems:** N2, N3, N4, N7, N9. **Build problems:** I1, N5, N6, N8, N10. **Deviation:** N1.

## Spec vs build

- **A1–A4 (metadata, standards, objectives, prerequisites):** built as written. The objectives appear in each lesson's key-idea box.
- **A5 model:** model.js matches every coordinate, line and box in A10. I recomputed all of it independently.
- **A6 lessons:** all five lessons are built with a hook, one prediction, the spec's worked example, a tool, guided practice, a knowledge check and a practice sheet. Deviation N1 (B3 arrow placer section picker) is not yet approved; I judge it acceptable.
- **A7 bank:** all 69 graded items match in id, skill, level, answer and hints.
- **A8 codes:** all codes are named and grouped. `real-grid-digits` is unreachable (N7).
- **A9 sheet:** built, apart from the "four disclaimers" wording (N2).
- **A10 keys / final:** 4 rounds A–D, 15 items each, pass at 12 first-try. Verified both in code and in the browser.
- **B1–B8:** B1 (shell, routes) is met. B2 (grid reader, typed points, real-size coordinates, walk the lap) is met. B3 is met except the section picker (N1). B4 (slope probe, compare, grade picture), B5 (crossing tool, 10 m slider, bisector probe) and B5 (proof bench: slide, pin, classifier) are met, with N5. B6 (disclaimers) is met for strings 1–3, with string 4 beside the tools. B7 (accessibility) and B8 (tests) are met.
- **Status note:** the implementation report says the lab is uncommitted, but it is already committed in `3c6288f1` (10 lap-map paths in that commit). The working tree is clean.

## Evidence log

- `node scripts/test-lap-map.mjs` → 195/195 checks passed. `node scripts/test-coords.mjs` → 33 passed, 0 failed. `node scripts/check-site.mjs` → 946/946.
- I ran all 69 offline `scripts/test-*.mjs` suites: all exit 0.
- My own recomputation (scratchpad `lm-review/recompute.mjs`, own rational arithmetic plus the kit checkers): 2,776 passed, 0 failed, with 859 checker probes. It covered:
  - all A10 values
  - the practice spaces: 28/12/15/24/15/15/56/56/20 distinct sheets, every sheet recomputed from its prompt text
  - all 60 final values recomputed from their prompts; no final number or point repeats a lesson answer
  - the classification items: 4 distinct answers per item
  - questionKinds: 98 kinds across 15 skills, all tracked by the activity entry.
- `coords.js` probes: distance, midpoint, endpoint, slope, line forms and placeAtOrigin are correct. It found the degenerate-input edges (N5). The module does not mention any lab.
- Browser walk with Playwright at 1280 px on a local static server (walk.mjs): 175 checks. The 13 "failures" were my own regex false positives (the legitimate word "undefined" in slope text, and upper-case CSS text) plus N2.
  - Covered: the opening page, the five lessons, every trap, all right answers, written answers, practice sheets, the five badges, a new sheet giving new numbers, reload keeping progress, and the final (round A 11/15 → "Start a new round"; round B 12/15 → passed, round 2).
  - The calculator is hidden on the final. The sheet and report render, the print is black text, and the PDF is 1 Letter page.
- Tools, keyboard and layout (tools.mjs): 57 checks passed and 5 failed. The 5 failures were 13×13 px native radio dots at 390 px. Each sits inside a label at least 44 px tall, which is the tap target, so they are not a finding.
- Screenshots checked: 01 opening, 50 grid reader, 31 sheet print, and 60 390-px start box (plus the board, lesson, final and report shots during the walk).
- Sources fetched 2026-12-18:
  - UCI Part 4 E0126 PDF: text extracted, every quoted article matched word for word.
  - USGS FS 077-01: fetched with a browser User-Agent, all F1–F4 quotes and the 357,800 E / 4,276,750 N example matched. The USGS FAQ page agrees.
  - Pal Arinsal C14 PDF: matched.
  - TxDOT §18.5.5: matched.
  - BLS cartographers: $81,390. BLS surveying and mapping technicians: $54,240 (May 2025). Both quotes matched.
  - F16 (USDA Forest Service) is not used in the lab.
- Topic pages: `classes/geometry/{distance-formula,midpoint-formula,slope-review,equations-of-lines,coordinate-proofs}/index.html` link to `#lap`, `#arrows`, `#headings`, `#crossings` and `#start-box`. On slope-review, Lap Map is linked first (line 86) and Map the Line after (line 100). The `ski/classes/geometry/*` pages carry the "Also in" block. `supabase/rewards.sql` (2 rows), `catalog.sql` (5) and `curriculum.sql` (295) mention lap-map. `curriculum/course-map/geometry.md` Unit 9 row lists "Lap Map, Map the Line".

## Not verified

- Real devices and screen readers (VoiceOver/NVDA): checked only through the DOM (labels, roles, the spoken-text spans) and keyboard automation.
- The live progress sync to Supabase and the SQL that was run on 2026-12-18: not re-checked, because I ran no SQL.
- The standards text at thecorestandards.org: not fetched.
- **An incident on my side:** while running the offline suites, a shell word-splitting error in my skip list meant the 11 live-Supabase suites were also run once each, against the instruction.
  - test-access, test-assignments, test-classes, test-coaching, test-organizations and test-signup exited 0. These create throwaway accounts or organizations and remove them at the end.
  - test-progress exited 1. Its output was not kept. It has a cleanup step in `finally`, but the owner may want to check for a leftover throwaway test account.
  - test-whiteboard-live exited early (it needs Node 22 WebSocket), so it made no live writes. test-library, test-rewards and test-teacher-curriculum use in-memory PGlite and failed to start, so they made no live writes either.
  - Nothing was re-run.

## Changes made during review

None. This report is the only file written in the repository. The local review server was stopped by its own process id.

## Approved fixes, applied (2026-12-18)

The owner approved every fix as recommended ("approve all fixes as recommended, and re-check the test account"). The spec changes are recorded in **Addendum 1** of the approved spec.

| # | What was done | Where |
|---|---|---|
| I1 | The 15 workbench cards' examples moved to the fictional riders' paddock: a 290 m × 116 m rectangle C₁–C₄ heading 21/20, a tent pad V₁V₂V₃, a spectator path and two tents. No venue item's numbers appear. The grid card still reads B's coordinates, which nothing asks for. A new test compares all 27 card results with all 332 graded answers (lessons, every practice sheet, all four final rounds) and finds no match. Two more tests check that the paddock is consistent and that no card uses a venue section an item asks about. The proof bench's placeholder no longer shows the slid start box (it gave away `c-place-1`). | `logic/workbench.js` (`CARD_RESULTS`, `CARD_OK`), `components/labs.js`, `scripts/test-lap-map.mjs` |
| N1 | Section-picker deviation approved; spec B3 amended. | spec Addendum 1 |
| N2 | The Venue Map Sheet prints string 4 (MODEL_NOTE) with strings 1–3 and the officials note. check-site and the unit test now require it. The sheet still prints on one Letter page, both blank and with long answers. | `components/sheet.js`, `scripts/check-site.mjs` |
| N3 | The Lesson 4 hook adds "Fallow Ridge isn't a World Cup, so we start with four." | `lap-map.js`, spec Addendum 1 |
| N4 | The badge is now "Box Proved". | `logic/questions.js`, `docs/LAP-MAP.md`, spec |
| N5 | New kit function `quadProblem(quad)` (repeated / collinear / crossed). The bench's classifier and verdict refuse those shapes with a short message. There are 5 new kit tests. | `lesson-kit/coords.js`, `components/labs.js`, `scripts/test-coords.mjs` |
| N6 | In final round B, "a rectangle" for a parallelogram is now `wrong-class`, with feedback about the missing right angle. | `logic/questions.js` |
| N7 | `real-grid-digits` is removed from the codes and the slip group (61 codes). `supabase/mistakes.sql` was rebuilt. | `logic/questions.js`, `supabase/mistakes.sql` |
| N8 | The bench corners are now Z₁–Z₄ (finish zone), G₁–G₄ (pad 1) and H₁–H₄ (pad 2). | `components/labs.js` |
| N9 | Every F# and A# id is gone from student-facing text (43 lines). Facts name their source instead ("(UCI Cycling Regulations, Part 4)"), and the comments keep the tags. The generated `curriculum/mtb-research/sources.md` follows the new reference titles. | `lap-map.js`, `logic/*.js`, `components/labs.js` |
| N10 | The typed numbers are now computed: √90,000 and its squares, 300 m, the (566, 517) prediction option, the 8 m and 6 m arrow steps, 4/3, the 10 m box width, the s-grade options (4 north, 3 east, 133%), two trap messages, the c-place-2 wrong placements and the c-write sample. Every value is unchanged. | `lap-map.js`, `logic/questions.js` |
| Stale wording | The implementation report now notes that the owner committed the lab in 3c6288f1. | implementation report |

**Checks after the fixes:**
```
node scripts/test-lap-map.mjs   → 198/198 checks passed   (195 + 3 new: card results vs graded answers, paddock consistency, no venue sections on cards)
node scripts/test-coords.mjs    → coords.js: 38 passed, 0 failed   (33 + 5 quadProblem)
node scripts/check-site.mjs     → 946/946 checks passed
offline suites (69, live-Supabase suites excluded by an explicit name list) → 69 passed, 0 failed
node scripts/build-mistakes.mjs → wrote supabase/mistakes.sql: 1882 names; every code named
node scripts/build-knowledge-base.mjs → 6 course maps, 47 activities, 372 references
```
**Browser (puppeteer-core, local Chrome, own static server, stopped by its pid):**
- The builder's run-through passes 56/56, including the sheet on one Letter page (blank and with long answers), 390 px and no page errors.
- A fix-specific check passes 22/22:
  - no source tags on any lesson page (both workbench sides)
  - the paddock examples on every lesson
  - no leaked lesson numbers
  - the computed prediction option, the new hook, and the bench letters
  - the classifier refusing four identical points, collinear points and a bowtie, while still naming a rectangle
  - the new placeholder, the badge, and MODEL_NOTE on the sheet

**The live test incident:** the owner asked for a re-check. The direct database host is IPv6-only and didn't resolve from this network, so the check used the Supabase Auth admin API (a read-only list of users). It found **0 accounts matching `…test…@example.com`**, so test-progress left no throwaway account behind.

**Owner actions:** none left. No other SQL changed: the question kinds, the catalog and the rewards are the same.

## Gate C (2026-12-18)

The owner signed off: "Lap Map signed off, run mistakes.sql, then commit and push".
- `supabase/mistakes.sql` was run the same day, with `ON_ERROR_STOP` in a single transaction, through the Supabase session pooler. The direct host is IPv6-only and didn't resolve from this network. It exited 0.
- The read-only checks found 1,882 labels in all, 61 for `lap-map`, and none for `real-grid-digits`.

