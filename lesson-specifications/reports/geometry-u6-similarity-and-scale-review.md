---
slug: geometry-u6-similarity-and-scale
stage: review
verdict: needs-revision
previous: lesson-specifications/reports/geometry-u6-similarity-and-scale-implementation.md
reviewed_on: 2026-12-06
---

# Review: Quad Sheet: The Cinder Ridge Ride Map

**Spec:** `lesson-specifications/approved/geometry/geometry-u6-similarity-and-scale.md` · **Lab:** `learning-lab/quad-sheet/` · **Rubric:** `curriculum/review-rubric.md`

## Summary

| # | Category | Rating | Key evidence |
|---|---|---|---|
| 1 | Mathematical accuracy | PASS | The spec's own A10 script, extracted verbatim and run against today's kit: 164/164. Every number in A7 was parsed from the spec and compared with the lab: 66 items agree. All 48 final items (rounds A–D) match the spec's A10.2 output. 2,400 practice items were recomputed from their **prompt text**: all agree. |
| 2 | Answer keys and checking | PASS | Each checker was run on 64 accepted forms (commas, fractions, the edges of the rounding ranges), 97 A7 traps (each returns its A7 code), 56 final traps and 98 random wrong values: no false accepts and no wrong codes. Every choice item has one right option, matching A7. The solution stays hidden until two tries (`ask.js:142`). Hint 3 is the first to give the computation. |
| 3 | Instructional quality | NEEDS REVISION | All four lessons follow the framework's sequence. But Lesson 3 has no "missing measures" explanation (A6 L3, concept 3), and two of the tools' details in A6 are only partly built (findings 2, 4, 5). |
| 4 | Sport authenticity and honesty | PASS | All six sources were opened: every quoted phrase is on the live page (USGS ×4, Whiteclouds, O*NET). The facts match the brief's F1–F7. The five disclaimers are word for word and placed as B6 says (check-site, the unit test and the browser). No riding, route or setup advice. A new concept in `used-concepts.md`. |
| 5 | Curriculum alignment | PASS | All 12 Unit 6 skills from the course map are tracked (5–12 kinds each); `questionKinds()` = 86 = the activity's tracking. Standards: the HSG-SRT and 7.G pages were read, and A.1–A.3, B.4 (including the parallel-line theorem and its converse), B.5 and 7.G.A.1 say what A2 claims. |
| 6 | Functionality | PASS | test-quad-sheet 55/55; check-site 575/575; 31/31 offline suites. The browser run-through: 74/74. Each topic page, MTB and Ski, opens its own route. A `?from=` link back to Ski works, and a foreign `?from=` is ignored. A reload keeps progress. The final certifies at 10 of 12, not at 9. The ride map prints on two Letter pages. No console errors. |
| 7 | Accessibility | PASS | Every tool works by keyboard, and no button drops focus. Inputs and drawings are labelled; feedback uses `aria-live="polite"`. The trails differ by line style and ✓/✗ marks carry words, so colour is never the only cue. Reduced motion is respected. At 390 px there's no sideways scroll on any view and every target is ≥ 44 px. |
| 8 | Student experience | NEEDS REVISION | The story holds, the tone is encouraging and the ride map is a real artifact. But in Lesson 2 the labels in the figures overlap (finding 1), including the figure for a graded question. |

**Overall verdict: NEEDS REVISION.** Two categories need revision and none fail. The math, the answer keys and the sources are sound; the problems are fixable presentation and teaching gaps.

## Findings (most severe first)

| # | Severity | Category | Where | What's wrong | Concrete failing case | Suggested fix |
|---|---|---|---|---|---|---|
| 1 | important | 8 (also 3) | `components/labs.js:70–72` (`network`), `:157` (connector planner) | With the Middle Line drawn, its label, the vertical "Creek Climb", the S and U labels and "Return Run" overlap. | `pr-ss-ur` (Lesson 2): "Middle Line" is written over "Creek Climb" and S, and U sits inside "Return Run". The same happens in the connector planner's drawing and the map table's "Two points" view. | Put S's label to the right of its point, and "Middle Line" just below the segment, start-anchored after U. Move "Return Run" lower along its line (around (2.6, 1.45)). Re-shoot the three figures. |
| 2 | important | 3 | `logic/workbench.js`, `quad-sheet.js` similarPage | A6 Lesson 3 has three concepts, and the third, **missing measures** ("find k from one matching pair, then multiply"; "k from big to small is less than 1; the angle doesn't change"), has no explanation. The `missing-measures` skill is practised in 8 kinds but taught only in passing. | A student opening Lesson 3 meets `sf-side`, `sf-k-upper` and `p-sf-missing` with no workbench card for the method. | Add a `missing` workbench card (simple and advanced, from A6) before `sf-side` in the enlarger activity. |
| 3 | important | report accuracy | implementation report §2 and §7.3, `docs/QUAD-SHEET.md`, the name of one test in `scripts/test-quad-sheet.mjs` | They state "⅓ × 2.5 × 0.6 × 4 = 1". That's false: it's **2**. The lab is right: A7's trap 1 is the pyramid formula on the triangle's area, ⅓ × 0.75 × 4 = 1, and A8's `prism-third` describes exactly that. The spec's A10 script computed ⅓ × 2.5 × 0.6 × 4 = 2, a different and unnamed slip. | The owner is asked (§7.3) to decide on a mismatch with false arithmetic. | Correct the wording in the report, the docs and the test. The owner's decision becomes: correct the spec's A10 script trap to ⅓ × ½ × 2.5 × 0.6 × 4 = 1, a spec change that needs approval. |
| 4 | nit | 3 | `components/labs.js:126–146` (map table) | A6 L1 item 6: the scale switch should redraw the scale bar and the chain. The chain does change ("On a 1:12,000 map: 12 in"), but the drawing and its scale bar stay at 1:24,000. | Pick 1:63,360: the bar still reads "1 in = 2,000 ft". | Pass the chosen scale to `sheetDrawing` for the bar's label (the drawing can stay the sheet), or caption the bar "the sheet's scale". |
| 5 | nit | 3 | `components/labs.js:184–187` (enlarger) | A6 L3 item 6 lists "the side ratios" as a readout. The enlarger shows the sides and the angle, but no ratio tile. After "stretch to fill", the mismatch shows only as "× 2.125 across, × 2.2 up" in the k tile. | — | Add a "ratios to the sheet" tile (2, 2, 2, or 2.125 / 2.2 / ≈ 2.15 when stretched). |
| 6 | nit | 8 | the enlarger's page drawing (`pageDrawing`, small scale) | "Return Run" touches its dotted line at 40 px per inch. | Lesson 3's enlarger, at k = 2. | Same move as finding 1. |

## Spec vs build

| Spec section | Asked for | Built | Deviation (approved?) |
|---|---|---|---|
| A1/B1 placement | `quad-sheet`, home Scale Drawings, four routes, Ski "Also in", Exit to Scale Drawings, Lock In | as asked; verified on the generated pages and in the browser | none |
| A2 objectives | 12 skills | 12 tracked; objectives on every lesson | none |
| A5 model | the sheet, the connector, the pocket map, the ridge | `logic/model.js`, exact via frac.js, transforms.js and triangles.js | the 53° angle is computed with `atan2` (display given only), allowed by check-site; reasonable, not yet approved |
| A6 lessons | the 10-step sequence × 4 | present | **L3 missing-measures explanation absent (F2)**; map-table scale bar (F4); enlarger ratios (F5) |
| A7 bank | 67 items including `sc-write` | 66 graded + `sc-write` as a written response | `sc-write` is ungraded, so 86 kinds, not B4's 87. Reported in the implementation report; same pattern as Halfturn; owner to confirm |
| A7 rounding ranges | inclusive ranges | tolerance = half-step + 10⁻⁹ | none (it implements the spec) |
| A8 codes | 40 | 40, all used by a trap, in six slip groups | none |
| A9 final | 12 items, 10 of 12 first try, rounds A–D, artifact | as asked; certifies at 10, not at 9 | none |
| A9 artifact | two pages; page 1 8 × 10 in at 1:12,000 | 768 × 960 CSS px frame, 96 px bar, 2 PDF pages (filled, blank, long answer) | none |
| A10 | script 164 checks | re-run 164/164 | the script's `prism-third` trap (2) disagrees with A7 (1); the build follows A7 (F3) |
| B5 kit | speakNotation additions allowed | ∛, ², ³, ∥, unspaced n:m | kit change awaiting the owner's sign-off |
| B6 disclaimers | five strings, placements | word for word, placed | none |
| B7 criteria 1–13 | — | all met except the figure legibility in criterion 8's spirit (F1) | — |

## Evidence log

- **The spec's A10 script, extracted from the spec verbatim (lines 566–824):**
  ```
  node spec-a10.mjs "$PWD"   →  Checks: 164 passed, 0 failed.
  ```
- **A7 parsed from the spec and compared with the lab** (`qsr/a7.mjs`):
  ```
  A7 rows 79; lab items checked 66; accepted forms 64; traps 97; random wrongs 98
  ```
  - The only differences were A7 abbreviating option text ("the map is a scale drawing…"), the 12 `f-` rows (checked separately) and one false positive from my hint regex: `kc-pr-1`'s hint 2 is "1.2/0.8 = 1.5/UR", which doesn't give the answer.
- **The final rounds against the spec's A10.2 output** (`qsr/finals.mjs`):
  ```
  final items 48, spec traps 56 → all match the spec’s A10.2 output
  ```
  - Spot checks: B `f-sc-k` accepts 6/5 and 1.2, and gives 5/6 → `k-inverted`; D `f-sc-volume` accepts 135/4.
- **Practice, recomputed from the prompt text:** 300 seeds × 8 kinds = 2,400 items, all agree, no trap equals its answer.
- **The prism trap:** `node -e "console.log(1/3*2.5*0.6*4, 1/3*0.5*2.5*0.6*4)"` → 2, 1.
- **Sources:** curl on all six links returns 200, and the quoted phrases are found. The trails page needed HTML tags stripped to find "US Topo and topoBuilder are your best options".
- **Standards:** the Common Core site returns 511 to scripts. A fetch agent read the HSG-SRT and 7.G pages, which loaded, and quoted A.1(a, b), A.2, A.3, B.4 (the parallel-line theorem and converse), B.5 and 7.G.A.1.
- **Tests and checks:**
  ```
  test-quad-sheet 55 passed, 0 failed · check-site 575/575 · offline suites 31 pass
  ```
- **Topic pages:** the generated links were read, and all eight (MTB and Ski) open the right route.
- **Browser:**
  - `qs-e2e.mjs`: 74 ok, 0 failed.
  - Review probes (`qsr-probe.mjs`):
    - The Ski link lands on #similar ("SAME SHAPE, BIGGER MAP"), and Exit goes to `../../ski/classes/geometry/similar-figures/`.
    - A foreign `?from` gives the default Exit.
    - "Show the solution" is hidden before any try and shown after two wrong tries.
    - Feedback is `aria-live="polite"`.
    - Hint 1 reads "1 in = 2,000 ft".
- **Screenshots looked at:** the enlarger card, the connector-planner card (F1 seen here), the resin bench, the 390 px report and board, and the earlier ride-map and print views.

## Not verified

- **Five of the seven standards pages** (7.RP, 8.G, HSG-MG, HSG-GMD, HSN-Q) couldn't be fetched by script (HTTP 511). They're cited as in the spec, which records them as confirmed on 2026-12-06.
- **A physical print at 100%:** checked only through Chrome's PDF output.
- **Screen readers:** not tested with VoiceOver or NVDA; only the spoken labels in the DOM were checked.
- **Signed-in progress** (the live-Supabase suites): not run, as the rules say.

## Changes made during review

None during the review itself. The fixes below were approved afterwards and applied on 2026-12-06.

## Fixes applied after review (2026-12-06)

The owner approved all six ("apply fixes 1-6").

| # | What changed | Where |
|---|---|---|
| F1 | The labels near the Middle Line no longer overlap. Their offsets are now in pixels, so they stay clear at every drawing size: S is below-right of its point, clear of the vertical "Creek Climb"; U is straight below its point; "Middle Line" sits on two short lines just above its segment, inside the triangle; "Return Run" is outside the triangle, under its own line. In the connector planner U moves, so its label sits straight above the point. | `components/labs.js` (`LABEL_AT`, `network`, `connectorPlanner`) |
| F2 | A new workbench card, **Missing measures**, comes before `sf-side` in the enlarger activity. Simple: "find k from one matching pair, then multiply" (Creek Climb 1.5 → 3 in, so k = 2; Return Run 2.5 × 2 = 5 in). Advanced: k from big to small is less than 1 (4 → 3, k = 0.75), angles don't change, use 1/k going back. Every number is computed. It doesn't give away any question's answer: its examples avoid `sf-side` (Ridge Traverse) and `sf-k-upper` (0.8). | `logic/workbench.js`, `quad-sheet.js` |
| F3 | The false "⅓ × 2.5 × 0.6 × 4 = 1" now reads ⅓ × (½ × 2.5 × 0.6) × 4 = ⅓ × 0.75 × 4 = 1, with a note that the A10 script's 2 is ⅓ × 2.5 × 0.6 × 4. **Still with the owner:** correcting the spec's A10 script (not changed). | the implementation report (§2, §7.3), `docs/QUAD-SHEET.md`, the test's name |
| F4 | The map table adds a second scale bar for the chosen scale: "At 1:n · 1,000 ft = x in" (0.5 in at 1:24,000, 1 in at 1:12,000, ≈ 0.19 in at 1:63,360). The sheet's own bar reads "Sheet 1:24,000 · 1 in = 2,000 ft". The drawing's description mentions both bars. | `components/labs.js` (`sheetDrawing` `altScale`, `mapTable`) |
| F5 | The enlarger has a new readout, **Ratios to the sheet** (image side ÷ sheet side, for Creek Climb, Ridge Traverse and Return Run): 2, 2, 2 for the pocket map; 2.125 × 3 for the largest fit; 2.2, 2.125, ≈ 2.15 when stretched, with a dashed warning border. | `components/labs.js` (`enlarger`) |
| F6 | Fixed by F1's move: "Return Run" sits clear of its dotted line in the enlarger's page drawing. | `components/labs.js` |

**Checks re-run after the fixes:**
```
node scripts/test-quad-sheet.mjs   →  58 passed, 0 failed.   (3 new checks for F2, F4 and F5; the card count is now 11)
node scripts/check-site.mjs        →  575/575 checks passed.
offline suites                     →  31 pass, 0 fail
spec A10 script (scratchpad)       →  Checks: 164 passed, 0 failed.
finals vs spec A10.2               →  final items 48, spec traps 56; all match
qs-e2e.mjs (headless Chrome)       →  74 ok, 0 failed
```
**Browser probe of the fixes** (`qs-fix.mjs`, `qs-bars.mjs`):
- No two labels' boxes overlap in any Lesson 1 or 2 drawing. That includes the connector planner at every S position from 0.1 to 1.4 in, both parallel and tilted.
- The second scale bar's label fits inside the drawing at all three scales, at both 1280 px and 390 px.
- The ratio readouts are as listed in F5.
- The Missing measures card comes before `sf-side`.
- No sideways scroll at 390 px.

**Screenshots I looked at:**
- the `pr-ss-ur` figure
- the connector planner at both ends of the range, straight and tilted
- the map table with both bars
- the stretched enlarger

**Noticed while checking, not changed:**
- When stretched, the enlarger's "Loop sides" reads Return Run as "0.05√11581 ≈ 5.38 in". It's correct, but an odd surd form for students. Showing only "≈ 5.38 in" when stretched would be clearer. This is a nit, left for the owner.

## Gate C

**Signed off 2026-12-06** by the owner, in chat: "I sign off on both." That covers:
- **Quad Sheet itself (Gate C).**
- **The kit change:** the `speakNotation` additions in `lesson-kit/triangles.js` (∛, ², ³, ∥, unspaced n:m).

The sign-off came before the fixes were approved. F1–F6 were then approved and applied the same day (see "Fixes applied after review"). Still open: the 86-vs-87 kinds deviation (`sc-write` ungraded) and the spec's A10 `prism-third` trap correction (F3).

**Still to do:** re-run `supabase/curriculum.sql`, `catalog.sql` and `rewards.sql` in the Supabase SQL Editor.
