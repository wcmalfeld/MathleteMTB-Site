---
slug: geometry-u4-quadrilaterals-and-polygons
stage: review
verdict: needs-revision
previous: lesson-specifications/reports/geometry-u4-quadrilaterals-and-polygons-implementation.md
reviewed_on: 2026-12-04
---

# Review: Wayfinder: Sign the Basin Loop

**Spec:** `lesson-specifications/approved/geometry/geometry-u4-quadrilaterals-and-polygons.md` · **Lab:** `learning-lab/wayfinder/` · **Rubric:** `curriculum/review-rubric.md`

## Summary

| # | Category | Rating | Key evidence |
|---|---|---|---|
| 1 | Mathematical accuracy | PASS | Every A5/A10 value was recomputed by hand in plain JS (no lab code, no `polygons.js`). All 73 lesson answers match the spec. 300 practice sheets per lesson were recomputed from each sheet's own numbers with an independent classifier, and all four final rounds match the A10 table. **16,601 checks, 0 failed.** |
| 2 | Answer keys and checking | PASS | The kit's own checkers were run on every question with the right answer, the spec's typed accepted forms (`6√17`, `√612`, `4√2`, `√29`, `81√3`, `268.45` …), every spec trap (each returns its A8 code) and a random wrong value. Each choice has exactly one right option, and each tick-all accepts only the exact set. Solutions are held back until two tries (kit). |
| 3 | Instructional quality | PASS | Each lesson has the hook, objectives, Simple/Advanced workbench, a prediction that gates its reveal, a worked example, an interactive, guided questions, a three-item check, 24 seeded practice sheets and a badge. Difficulty rises from Beginner to Advanced, and the traps name the misconception. The final covers all five lessons; it passes at 8 of 10 first try, stated on screen. |
| 4 | Sport authenticity and honesty | NEEDS REVISION | Every real-world statement traces to F1–F10 or the careers; the links resolve (MUTCD, IMBA Canada, MN DNR and O*NET directly; Common Core and BLS read through the fetch agent). All four disclaimers show where B6 says. **But** the shared-use-path placement sentence drops F6's "over the entire width of the path", so it seems to contradict F7's 4 ft (finding 1). |
| 5 | Curriculum alignment | PASS | 95 question kinds cover all 15 skills (4–10 kinds each); `activities.mjs` tracks them and `curriculum.sql` registers 95. The standards were checked on the Common Core pages (CO.C.11, GPE.B.4/B.5, 5.G.B.3/B.4, CO.D.13). The course map now lists Wayfinder on all five Unit 4 topics. |
| 6 | Functionality | PASS | test-wayfinder 60/60, check-site 521/521, 27 offline suites pass. The topic pages open `#quads`, `#parallelograms`, `#rectangles`, `#regular` and `#angles`, and the Ski and teacher `?from=` back links work (an outside `?from` is ignored). The run-through passes 67/67: every mission, wrong then right answers, a reload, 7/10 not certifying then 8/10 certifying, the schedule and the report. No console errors and no NaN/undefined text. |
| 7 | Accessibility | NEEDS REVISION | Labels, `aria-live` feedback, labelled SVGs with captions or tables, visible focus rings on all 60 Tab stops, 390 px with no sideways scroll, 44 px targets and reduced motion all pass. **But** focus drops to the page body after 23 of 71 interactive buttons (the shape sorter, the diagonal tester's views and presets), so a screen-reader user loses their place (finding 2). |
| 8 | Student experience | NEEDS REVISION | The story holds, the student builds a real artifact, the tone is encouraging, and the phone layout reads well. **But** the printed sign schedule has near-white headings and sign names on white (finding 3) and runs to 3 pages where A9 says one (finding 4). The generated practice text also has "a 80°", "a 8-corner", "a octagon" and similar slips (finding 5). |

**Overall verdict: NEEDS REVISION.** No category fails. Four need revision, and every finding is fixable without changing a question, an answer or a number.

## Findings (most severe first)

| # | Severity | Category | Where | What's wrong | Concrete failing case | Suggested fix |
|---|---|---|---|---|---|---|
| 1 | important | 4 | `learning-lab/wayfinder/logic/model.js:41` (`PLACEMENT_FACTS`, shown in Lesson 3 beside the mounting-height question). It's the same in spec A4 (line 112). | F6 says no part of a sign should be "less than 8 feet vertically **over the entire width of the shared-use path**": that's overhead clearance. The lab says "no part of a sign should be … less than 8 ft above the path", then "a post-mounted sign's bottom should be at least 4 ft up". | A student reads that a sign must be at least 8 ft up, then that its bottom need only be 4 ft up, and then mounts the diamond at 4 ft in `rr-diamond-height`. That misstates the MUTCD guidance. | Reword both the lab and spec A4 to keep F6's scope: "…no part of a sign should be less than 2 ft from the path's edge, and a sign that hangs over the path should leave at least 8 ft of clearance above it; a post-mounted sign's bottom should be at least 4 ft up." No new claim: this is F6's own wording. |
| 2 | important | 7 | `components/labs.js:311–330` (`shapeSorter`'s `draw()` rebuilds every button with `put`) and `labs.js:436` onward (`diagonalTester`'s view and preset buttons). The Simple/Advanced workbench toggles on those two pages lose focus too. | Redrawing replaces the focused button, so focus falls to `<body>`. The grid builder already calls `pad.focus()` after a redraw; these two don't. | Lesson 1: focus "Arrow marker" and press Enter, and `document.activeElement` is `BODY`; then choose "kite", and it's `BODY` again. 23 of 71 interactive buttons on the five pages do this (audit script `focus4.mjs`). Tab then resumes nearby, but a screen reader announces nothing about where the user is. | After `draw()`, return focus to the control with the same key (for example, a `data-key` on each shape, family and view button, then `querySelector(...).focus()`), as the grid builder does. Add a browser check that focus stays off `<body>`. |
| 3 | important | 8 | `styles/wayfinder.css:132–135` (`@media print`) | The print rules set the page background to white and its text to black, but headings (`.ls-h2`, `.ls-h3`), row headers (`th[scope=row]`) and the disclaimer box keep the dark theme's light colours. | Print `#extension` (or Chrome's print preview): the title "BASIN LOOP SIGN SCHEDULE", the section headings "1. The signs" to "4. The square and the diamond", and the sign names in the first column (STOP, YIELD, Trail Crossing warning…) print near-white on white. The disclaimers print pale grey. Screenshot: `review/shots/rv-print.png`. | In `@media print`, set `color: #000` on `.wayf .wf-sheet h2, h3, th, td, .ls-kicker, .wf-notes p` (or on `.wf-sheet *`) and give the disclaimer box a light border instead of the dark fill. Panel Point has the identical rule and the same problem (see "Not in scope" below), so a shared print rule may be better. |
| 4 | important | 8 | `components/sheet.js` (and its header comment, lines 4–5: "prints on one page"); `wayfinder.css` print rules | A9 asks for "One printable page". The schedule is 2,806 px tall at Letter width, and Chrome's PDF of `#extension` is **3 pages**. The header comment's claim is untrue. | `page.pdf({ format: 'letter' })` on `#extension` gives `/Count 3`. The loop drawing alone is 474 px, and the sign lineup is 405 px. | In print: cap the figures (for example, `.wf-sheet svg { max-height: 2.3in }`), use a 10 pt base size, and put the loop table beside its drawing (two columns), or drop the symbols figure (section 4 is text). Check with a one-page PDF test. If one page isn't achievable, the owner amends A9. |
| 5 | nit | 8 | `logic/questions.js:56` (`nameChoice` feedback), and the practice and regular-polygon text builders | "a"/"an" is hard-coded before generated words and numbers. | Practice text, over 400 seeds: "a 80° base angle", "a 85° corner", "a 18/16 in trapezoid", "A 8 × 15 in blank", "A 8-corner loop", "a octagon", "It isn't a isosceles trapezoid", "a isosceles trapezoid has more". | Add a small `an(word)` helper (vowel sound, plus 8, 11, 18, 80–89 and 800s) and use it wherever a generated word follows an article. Re-run the scan in this report's evidence. |
| 6 | nit | 4 | `logic/model.js:42` (`SYMBOL_FACTS`) | F10's scope note says the Minnesota DNR page is about off-highway vehicle trails, not mountain biking. The lab drops that. | "A public land agency, the Minnesota DNR, uses the same three shapes" could be read as its mountain-bike trails. | "…the Minnesota DNR, uses the same three shapes on its off-highway vehicle trails." |
| 7 | nit | 1 | `components/labs.js:454` (the diamond turned 15°) | The label says "about 22.05 in (read from the drawing)", but the value is computed with `Math.cos`/`Math.sin`. That's correct (18(cos 15° + sin 15°) = 9√6 ≈ 22.05), but the label doesn't describe how it was made, and B8's spirit is "no trigonometry in the lab". | — (the number is right) | Store it as given data, as Panel Point's `DRAWN` does (`{ 15: 22.05 }`), or show the exact `9√6 ≈ 22.05 in` without the "read from the drawing" wording. check-site's no-trig rule could then cover `components/` too. |

**Not in scope (pre-existing, Panel Point):** `learning-lab/panel-point/styles/panel-point.css:134–137` has the same print rule. Its layout sheet prints its title, headings and first-column labels near-white (`review/shots/pp-print.png`), and it is 2+ pages. This review doesn't change it. It's for the owner to schedule, ideally with finding 3's shared fix.

## Spec vs build

| Spec section | Asked for | Built | Deviation? |
|---|---|---|---|
| A1 | `wayfinder`; five lessons; Beginner / Intermediate / Advanced | as specified | none |
| A2 | 15 skills, all practised | 15 skills, 95 kinds | none |
| A4 | the real facts F1–F10, careers, disclaimers 1–4 word for word | present; check-site enforces the disclaimers | the placement paraphrase (finding 1, also in the spec); the DNR scope (finding 6) |
| A5 | the model (octagon, YIELD, diamond, plaque, trapezoids, board, kite, slash, rhombus, loop, hexagon) | all in `model.js`, exact | none |
| A6 | the ten-step sequence per lesson | present; each prediction gates its reveal; worked examples match the spec's text | none |
| A6 L1 | the kite family | the lab treats the kite as exclusive (opposite sides not equal), as the spec's `qp-diamond-name` feedback implies; the sorter explains why a rhombus isn't placed there | **an interpretation:** A6's "two pairs of equal adjacent sides" alone would include the rhombus. It's recorded in the implementation report. The owner may want A6's Simple text to say "…and opposite sides not equal" so the spec states it |
| A7 | 73 graded items with hints, solutions and traps | all 73, matching values, traps and codes (plus `qp-why` written) | none |
| A8 | 41 codes | 41, word for word; the report groups them as in B4 | none |
| A9 | final 10 items × 4 rounds, pass 8/10 first try; one-page schedule | final as specified; the schedule's content as specified | **3 pages, not one** (finding 4) |
| A10 | values and practice ranges | every value and range confirmed independently | none |
| B1 | placement, routes, back link, hooks untouched | as specified | none |
| B2 | the kit reuse; new `polygons.js` (needs sign-off) | as specified; `polygons.js` pure and free of lab names | owner sign-off still pending |
| B3 | seven interactives with their presets and keyboard controls | all present, with the presets (including the 48 × 36 board) and keyboard use | the stretcher shows exact angles only at 45° and 90°, with the relation elsewhere (B8 justifies this); the 15° height uses trig in display code (finding 7) |
| B4 | question kinds, rewards rows, report slip groups and `qp-why` | as specified | none |
| B5 | words for ∥ ⊥; `speak`; marks with words; descriptions and tables | as specified; the √ and ∠ glyphs render | none |
| B6 | disclaimer placement | the opening, the schedule, string 3 at the sorter and the diamond, string 2 at mounting, string 1 at the grid builder | none (enforced by check-site) |
| B7 | the acceptance criteria | 1–6 and 8–12 met; 7 (keyboard) works, but focus is lost (finding 2) | partly |
| B8 | the non-goals and the MUTCD Revision 1 re-check | met: no sign faces, no white-circle or double-black symbols, no linkage content; the re-check is recorded in the implementation report | finding 7 (spirit only) |

## Evidence log

**Gate:** the implementation report exists with `status: complete`, and no earlier review existed.

**Math and answer keys:** `node wf-review.mjs <repo>` (scratchpad `review/`) → `16601 passed, 0 failed.` It checks:
- the model, recomputed by hand: the octagon both ways (5.27, 7.46, 59.65, 268.41), 9√3 and 81√3, 4 + 1.5√2 ≈ 6.12 ft, 6√13, 6√2 / 6√17 / 24 / 144 / 162, 60, the kite (5, √34, 3/4/5, 27), the slash (6, 4√2, 2√29, 2√5, (5, 2)), the rhombus (10, 96), the loop (540 and 360), 54√3
- all 73 lesson items against values transcribed from A7; each answer accepted to the hundredth, each spec form accepted, each spec trap returning its code, and a random wrong value rejected; each choice with one right option; each tick-all exact; points on the grid
- 300 practice sheets for each of the five lessons, recomputed from the sheet's own numbers: an independent classifier for `qpx-name`; (b + t)/2; 180 − base; P + R − Q; 180 − θ; the triples × 1–3; half-diagonals; (n − 2)·180/n; rows of the apothem table; the missing loop corner; 360 ÷ e. All seven names appear.
- rounds A–D against the A10 table, with each trap named; f-classify positions 4, 6, 7, 3

**Suites (re-run by the reviewer):**
```
test-wayfinder exit 0 :: 60 passed, 0 failed.
check-site exit 0 :: 521/521 checks passed.
offline suites: 27 run, 0 failed
```

**Links:**
- `curl` returned 200 for the MUTCD Chapter 2A, Part 9, 2009 2C, Chapter 2B and Revision 1 pages, the two IMBA Canada pages, the MN DNR page and O*NET.
- Common Core returned 511 and BLS returned 403 to `curl`. Both were read through the fetch agent: CO.C.11 "Prove theorems about parallelograms", GPE.B.4, GPE.B.5, 5.G.B.3 and 5.G.B.4 match the spec. The BLS duties list includes "Design layouts…", and civil engineers "plan, design, and supervise…".

**Browser:**
- **The build's run-through, re-run:** `67 ok, 0 failed`.
- **The review audit** (`wf-audit.mjs`): 19 ok, 3 failed (the focus-ring check was a measuring error, superseded by `focus.mjs`; the other two are the print findings):
  - the Ski back link works, and an outside `?from` is ignored
  - the sorter is gated by its prediction
  - Tab and Enter sorting works and is announced (`aria-live=polite`)
  - the stretcher at 30 → rectangle, with "leaves the trapezoid branch"
  - the question feedback is a live region
  - every figure (38 across the five lessons) has a caption, description or table; every SVG is labelled; highlighted readouts carry text
  - an answer survives a reload
  - the print button is hidden in print, and the disclaimers stay
  - no console errors
- **`focus.mjs`:** 60 Tab stops on Lesson 1, each with a visible focus ring.
- **`focus4.mjs`:** focus is lost on 23 of 71 interactive buttons (finding 2).
- **`print.mjs`:** the schedule is 2,806 px tall at 816 px, the PDF is 3 pages, and the headings and row labels are near-white (finding 3).
- **The article scan** (lesson bank, 400 sheets per practice set, four rounds): finding 5's strings.

**Screenshots looked at:**
- `review/shots/rv-regular.png`: Lesson 4 in full; the layout, the cutter and the fan read clearly
- `review/shots/rv-print.png`: the schedule in print mode
- `review/shots/pp-print.png`: Panel Point in print mode, for comparison
- the run-through's own shots (`review/shots/wf-*.png`)

## Not verified

- **A real screen reader:** not used (DOM checks only).
- **A signed-in run against Supabase,** the XP and badge triggers, and the `wayfinder.final` row: the SQL isn't run yet, and the live suites are off-limits unprompted.
- **Safari and Firefox:** only Chrome was used.
- **Printing on paper:** the print checks used Chrome's print emulation and PDF.
- **Pacing against the stated minutes:** not timed with students.

## Changes made during review

None. Everything above is reported for approval. The scripts live in the session scratchpad only.

## Fixes applied (2026-12-04)

The owner approved all seven fixes in chat ("I approve all the fixes"). The verdict above is the review as written, and is left unchanged. **Gate C is the owner's call.**

| # | Fix | Where |
|---|---|---|
| F1 | The placement facts now say a sign over the path leaves at least 8 ft of clearance **across the path's whole width** (F6). The spec's A4 bullet now says the same. | `logic/model.js` `PLACEMENT_FACTS`; spec A4 |
| F2 | Buttons keep keyboard focus after a press. The kit's `segs` builds its buttons once and only re-marks `aria-checked`. The shape sorter and the diagonal tester redraw through a `keepFocus` helper that puts focus back on the matching button. | `lesson-kit/controls.js` (**kit change: needs owner sign-off**); `components/labs.js` |
| F3 | The print rules force every heading, row header, label and the notes box to black on white. | `styles/wayfinder.css` |
| F4 | The sign schedule now prints on **one** Letter page, even with an 80-word written answer. The figures and type are compacted for print, sections 3 and 4 sit side by side, and sections don't split across pages. The `sheet.js` comment is now true. | `styles/wayfinder.css`; `components/sheet.js` |
| F5 | `an()` and `An()` choose "a" or "an" by sound (an 8, an 80°, an 18, an octagon, an isosceles trapezoid; a 5, a regular hexagon). All 39 generated article sites use them. | `logic/model.js`; `logic/questions.js`, `logic/workbench.js`, `components/labs.js`, `wayfinder.js` |
| F6 | The symbol facts now say the Minnesota DNR uses the three shapes **on its off-highway vehicle trails** (F10). The spec's A4 bullet now says the same. | `logic/model.js` `SYMBOL_FACTS`; spec A4 |
| F7 | The 15° diamond height comes from given drawing data (`DRAWN.diamond15 = 22.05`), as Panel Point does, instead of `Math.cos`/`Math.sin`. Trig remains only for drawing the shapes. | `logic/model.js` `DRAWN`; `components/labs.js` |

**Spec revision:** `approved/geometry/geometry-u4-quadrilaterals-and-polygons.md` gained `revised_on: 2026-12-04` and a `revision_note` quoting the approval. Only the two A4 bullets changed (F1, F6).

**New tests:** six regression checks in `scripts/test-wayfinder.mjs`:
- the F1 and F6 wording
- `DRAWN` in the height table, with no trig
- the `an()` cases
- a scan of the lessons, 200 sheets of every practice set and the four final rounds for a/an slips
- the print rules

### Checks re-run after the fixes

- **`node scripts/test-wayfinder.mjs`:** `66 passed, 0 failed.` (60 before, plus 6 new)
- **`node scripts/check-site.mjs`:** `521/521 checks passed.`
  - The first run failed `Wayfinder styles are all scoped under .wayf` because the scope check splits selectors on commas, which `:is(…)` lists confuse.
  - The selectors are now written out in full.
- **Every offline suite,** re-run because the kit's `segs` is shared. All exit 0:
  - berm-lab 67/67, bike-park-blueprint-lab 66/66, carve-lab 83/83, drawing-board 51/51
  - dream-line-goes-pro 64/64, dream-line-project 64/64, enduro-route-lab 71/71, frame-the-line 59/59
  - intro-to-physics 80/80, jump-lab 42/42, lift-line 54/54, map-the-line 44/44
  - newtons-laws 92/92, panel-point 63/63, project-evolve 46/46, pump-track-architect 36/36
  - pump-track-lab 48/48, race-day-workshop 92/92, race-intelligence-lab 54/54, ride-systems-lab 70/70
  - slope-lab 161/161, split-report 42/42, sports 53/53, suspension-systems-lab 48/48
  - trail-dynamics-lab 49/49, uplift 54/54, wayfinder 66/66, wrap-lab 43/43
  - The live-Supabase suites were not run.
- **The independent audit (`wf-review.mjs`):** `16601 passed, 0 failed.`
- **The focus audit:** `buttons pressed 71 focus lost on 0` (23 before).
  - The first run listed the workbench's Simple and Advanced buttons. That was an artefact of the audit script: it tried to focus buttons inside a closed `<details>`.
  - With the panels opened, all 71 buttons keep focus.
- **The browser run-through (`wf-e2e.mjs`):** `67 ok, 0 failed`.
- **Panel Point's run-through,** re-run for the kit change: `69 ok, 0 failed`.
- **Print:** the PDF is `/Count 1` both without and with the 80-word written answer (the sheet is 788 px and 809 px tall at print width).
  - The rendered page was looked at: everything is black and legible, and all four sections and the notes fit on the page.
- **The article scan:** 0 slips in the lab's text. The scan's only hits were correct "an 18 in" phrases that the pattern itself caught.

**Status:** every finding is fixed.

## Gate C

**Signed off 2026-12-04** by the owner, in chat: "do 1, 2 and 4 now. I sign off on all of them." That covers:
- the kit changes: `lesson-kit/polygons.js` (from the build) and the `controls.js` `segs` focus fix (from this review)
- Wayfinder itself (Gate C)
- the fix to Panel Point's print bug, which is recorded in `reports/geometry-u3-triangles-review.md`
