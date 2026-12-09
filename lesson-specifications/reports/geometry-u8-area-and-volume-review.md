---
slug: geometry-u8-area-and-volume
stage: review
verdict: needs-revision
previous: lesson-specifications/reports/geometry-u8-area-and-volume-implementation.md
reviewed_on: 2026-12-08
---

# Review: Runoff: Drainage Day

**Spec:** `lesson-specifications/approved/geometry/geometry-u8-area-and-volume.md` · **Lab:** `learning-lab/runoff/` · **Rubric:** `curriculum/review-rubric.md`

**A note on independence:** the same assistant that built this lab wrote this review, so it isn't independent in the usual sense. To make up for that:
- Nothing is taken from the implementation report.
- Every number was recomputed by new scripts written for this review, which read the dimensions from each question's **prompt text** and apply textbook formulas in plain floating point. They don't use the lab's model, its tests or the spec's A10 script.
- Every checker probe, browser probe and source check was run again.

## Summary

| # | Category | Rating | Key evidence |
|---|---|---|---|
| 1 | Mathematical accuracy | NEEDS REVISION | All 648 numeric answers recompute correctly from their prompt text (10 practice sets × 60 sheets + 4 final rounds), and the lesson values check by hand. But the spinner draws a **cone** for a torus and for two cones base to base, and a plain cylinder for a hollow tube (F2). |
| 2 | Answer keys and checking | PASS | 1,383 checker probes on 134 numeric and 38 choice questions, 0 failures. Each was given the answer, a 2-dp decimal, the π form, "pi", every trap (rejected with its own code), a random wrong value and garbage input. Each choice has exactly one right option, and all options are distinct. |
| 3 | Instructional quality | NEEDS REVISION | The framework sequence is there in all five lessons. But several of A6's "interactive intent" items weren't built: net dimensions, the slant triangle, the slice shape, the folded solid, grid taps, unit cubes (F3). L3/L4 put guided questions before predict-first (N6). |
| 4 | Sport authenticity and honesty | PASS | 12 source links return 200. Quoted facts were checked against downloaded pages and the F11/F12/F13 drawings, and all match. One O*NET quote drops a comma (N4). The four disclaimers appear word for word where the spec puts them (check-site). No trail-building advice. |
| 5 | Curriculum alignment | PASS | `questionKinds()` covers all 15 unit skills. The five Geometry topic pages link to `#cut`, `#wrap`, `#haul`, `#backfill` and `#drawings`. The Ski pages show Runoff under "Also in". The standards links return HTTP 511 to scripts, so they're not verified here. |
| 6 | Functionality | PASS | test-runoff 195/195, test-solids 29/29, check-site 668/668, 40 offline suites all pass, browser run-through 46/46 with no console errors. |
| 7 | Accessibility | NEEDS REVISION | A keyboard probe shows focus drops to the page body after changing 7 kinds of control: the slicer's solid and cut, the spinner's shape, the unroller's checkbox and Unroll button, the trench builder's selects, the dip's number boxes, and the net matcher's select (F1). Labels, the 44 px controls and the 390 px layout are fine. |
| 8 | Student experience | PASS | The story holds together, the tone is encouraging, and the Work-Day Sheet prints on one page. Minor wording nits (N1–N3, N7). |

**Overall verdict: NEEDS REVISION.** No category fails. Three categories need revision, two because of build problems (F1, F2) and one because interactive features were left out (F3). There are no blockers.

## Findings (most severe first)

| # | Severity | Category | Where | What's wrong | Concrete failing case | Suggested fix |
|---|---|---|---|---|---|---|
| F1 | important | Accessibility | `components/labs.js` lines 161–162 (unroller), 230–231 (trench), 237 (dip), 259–260 (slicer), 268 (spinner), 274 (net matcher) | `keepFocus` puts focus back on the old element only if it's still on the page. These controls are themselves rebuilt by `put(body, …)`, so the old element is gone and focus falls to `<body>`. | Keyboard only: Tab to the slicer's "The pipe" and press →. The view changes, but focus is now on the page body, so the next → does nothing and Tab starts again from the top. The probe gave the same result for the "Ends capped" checkbox, "Roll it back up", the pipe-diameter select, the dip's L1 box and the net matcher's select. | Build these controls once, outside the redrawn area, and redraw only the drawing, tiles and table (as the fill bench already does, where the probe shows focus kept). Or rebuild, then move focus to the new control with the same role and value. |
| F2 | important | Mathematical accuracy | `components/labs.js:270` | The spinner chooses its drawing from `{cylinder, cone, sphere}`, else a cylinder for "hollow tube", else **a cone**. So the picture contradicts the answer shown beside it. It also never draws the flat shape or its axis. | Spinner → "a circle round a line beside it": the tile says "a torus", but the picture is a cone. "A right triangle round its hypotenuse": the tile says "two cones base to base", but the picture is one cone. "A rectangle round a line beside it": the tile says "a hollow tube", but the picture is a solid cylinder. | Add torus, double-cone and hollow-tube drawings to `solidSvg`, or show only the shape and its axis. Then draw the flat shape and its axis beside the solid, as A6 L5 and B3 ask. |
| F3 | important | Instructional quality | `components/labs.js` (the five tools) | Some of A6's "interactive intent" and B3 behaviours weren't built. (a) **Unroller:** the nets show no dimensions, and no right triangle shows the slant height for the sump or the pile. (b) **Slicer:** the plane is drawn, but not the slice itself. (c) **Net matcher:** there's no folded solid beside the net. (d) **Survey grid:** stakes can only be typed, not tapped on the grid, and the axes have no "ft" label (B5). (e) **Fill bench:** no unit-cube drawing, no in³/ft³/yd³ tabs, and no sump preset. Its first slider stays labelled "Radius" after switching to "Pyramid and prism" (`rS` is made once, line 194). | Lesson 2: a student opens the sump liner to see where the 2.5 ft slant comes from, and sees four bare triangles with no numbers and no triangle showing the slant. Lesson 3: "Pyramid and prism" shows a slider still called "Radius". | Add the dimensions and the slant triangle to the unroller. Draw the slice shape beside the plane. Draw the solid next to the net. Relabel the slider when the pair changes. Grid taps, unit tabs and the sump preset can be built now, or recorded as deviations the owner accepts. |
| N1 | nit | Student experience | `logic/workbench.js:30` | The slant card says "Every slant here is a whole-number triple (3-4-5 and its multiples)", but practice and final Round B use 5-12-13 (and the sump's 2.5 comes from 1.5-2-2.5). | The final's Round B `f-s-cone`: r 5, h 12, slant 13. | "Every slant here comes out whole (3-4-5, 5-12-13 and their multiples)." |
| N2 | nit | Student experience | `components/labs.js:264` | The slicer calls real cuts "not a cut this solid has (try another)" when the table leaves them out. | A rock (sphere) sliced "across" is a circle; a cone sliced "along" (through the axis) is a triangle; the pipe "through the tip" really has no tip. | Add the missing pairs to the lab's slicer table (not the kit's), or hide cuts that don't apply. |
| N3 | nit | Sport authenticity | `components/labs.js:231`; `runoff.js:128` | The option "12 in each side (the minimum)", where top = D + 2 ft, gives 12 in at the **top** only. At the pipe's middle the gap is narrower: 7.5 in with this option, and 9 in for the lesson's 3.5 ft top. F12's "12 inch minimum" is beside the pipe. It's covered by the "simplified shapes" disclaimer, so this is about the label. | Trench builder: 12 in pipe, "12 in each side (the minimum)". The trapezoid is 3 ft across at the top, but only 2.25 ft across at mid-pipe, leaving (2.25 − 1)/2 = 0.625 ft ≈ 7.5 in each side. | Say "12 in each side at the top", and the same in the worked example. |
| N4 | nit | Sport authenticity | `logic/model.js:50` | The O*NET 17-3022.00 quote drops a comma. The page reads "material quantities, using calculator or computer". | — | Restore the comma. |
| N5 | nit | Functionality | `scripts/test-runoff.mjs:46` | One check's label is garbled ("…≥ 2 × 1 ft? no: the top …"), and the check doesn't test what its label says. | — | Rewrite it as "the top leaves 12 in each side (top − D ≥ 2 ft)" and test exactly that. |
| N6 | nit | Instructional quality | `logic/questions.js` (L3 `v-cut`, `v-yards`, `v-pipe`; L4 `c-endview`) | These guided questions come before the predict-first card and the worked example, where the framework puts prediction first. | Lesson 3 opens with "the cut's volume" before the "how many cones fill the cylinder?" prediction. | Move the predict and worked-example cards ahead of these questions. |
| N7 | nit | Student experience | `logic/model.js` P_CUT (from the spec) | With a 1:2 hillside and a 2:1 backslope, the top stake lands on thirds, e.g. B (10/3, 5/3). That's hard to picture on a grid. | `p-a-cut`, sheets 1, 9, 13 and 21: "B (14/3, 7/3)". | A spec choice: either keep it, or drop that pairing (leaving 21 sheets). |
| N8 | nit | Instructional quality | `v-pile`; `f-v-pyr` (round 3); `p-a-cut` sheet 26 | Hint 1 or 2 shows a number equal to the answer, by coincidence: with h = 3, the base equals the volume. | `v-pile` hint 1 "Base 16π." when the answer is 16π. | Leave it, or reword the hint to "Base: π · 4²" so it doesn't show the value. |
| N9 | nit | Student experience | trench and dip tables | The table's "End area 5" and "Pipe circle π/4" have no units, although the tiles above them do. | — | Add ft² to the table cells. |
| N10 | nit | Accessibility (site-wide, pre-existing) | `css/whiteboard.css` | The Whiteboard/Scratch button prints on the Work-Day Sheet, as on every lab's printable page. | Print preview of the sheet (bottom right). | `@media print { .mwb-fab { display: none !important; } }` (an owner decision: it's outside this lab). |
| N11 | nit (spec) | Answer keys | `d-xs-sump` (as written in the spec) | One wrong option is "a rectangle", but a square **is** a rectangle. | — | Send it back to the spec: replace it with "a triangle" or "a trapezoid". |

## Spec vs build

- **A1–A3, metadata and objectives:** as specified. The id is `runoff`, the root class `.ro`, with 15 skills across five topics.
- **A4–A5, context and model:** as specified. The bench cut is O (0, 0), T (3, 0), B (6, 3): 4.5 ft², 540 ft³ = 20 yd³. The pipe is 12 in × 8 ft: wrap 8π, volume 2π. The trench is 1.5, 3.5 and 2 ft, so the backfill is 40 − 2π. The dip is 15 ft² and 45 ft³. The sump is 15 and 6. The pile is 20π, 16π and 16π/27 yd³. The rock is 144π and 288π. All were checked by hand. The trench's "12 in each side" label is N3.
- **A6, lessons:** every lesson has the hook, objectives, workbench, predict-first, worked example, tool, guided questions, a written answer, a knowledge check, practice and completion. **Deviations not approved:**
  - the missing interactive features (F3)
  - the spinner's drawings (F2)
  - the ordering in L3/L4 (N6)
  - one combined practice button per lesson where the spec named 2–3 sets. All the spec's sets are in it. This is a limit of the mission shell, already noted in the implementation report.
- **A7–A8, questions and misconceptions:** every question has three hints, a solution and named traps. No trap equals its answer (traps closer than 1.6% are dropped by design, and the implementation report records this).
- **A9, the final:** 15 items, pass mark 12, first try, 4 rounds, with all 60 answers recomputed. As specified.
- **A10, answer keys:** the spec's 238 values. This review recomputed the lesson values by hand, plus 648 practice and final answers by script.
- **B1–B2, placement and hooks:** as specified.
- **B3, interactive behaviour:** see F1, F2 and F3.
- **B5, visuals:** the grid's axes have no "ft" label (F3d). The rest is as specified.
- **B6, disclaimers:** word for word, in the specified places (check-site enforces this).
- **B7, acceptance criteria:**
  - B7.8 (full keyboard use) is not met (F1).
  - The other criteria were checked by the suites and the browser run.
- **B8, non-goals:** respected: no photos, no trail-building instructions, no new dependencies.

## Evidence log

The commands below were run on 2026-12-08. The scripts are in the session scratchpad (`rv/` and `e2e/`).

```
$ node scripts/test-runoff.mjs        → 195/195 checks passed.
$ node scripts/test-solids.mjs        → 29/29 checks passed.
$ node scripts/check-site.mjs         → 668/668 checks passed.
$ (all offline scripts/test-*.mjs, the live-Supabase suites skipped) → offline suites run: 40; failing: none
$ node rv/recompute.mjs <repo>        → recompute from prompt text: 648 pass, 0 fail
    (an earlier run reported 21 "failures": all p-a-cut sheets whose stake is a fraction like 10/3;
     the review script read only decimals. After fixing the script: 0 failures. Checked by hand: ½ · 2.5 · 5/3 = 2.083.)
$ node rv/probe.mjs <repo>            → {"num":134,"choice":38} → 1383 pass, 0 fail
                                         hint 1–2 containing the exact answer text: 3 (v-pile, p-a-cut#26, f-v-pyr round 3; see N8)
$ node e2e/ro-e2e.mjs http://127.0.0.1:8780 ro → 46/46 browser checks passed. console errors: []
$ node e2e/ro-kbd.mjs / ro-kbd2.mjs / ro-kbd3.mjs (keyboard focus):
    the slicer's solid → LOST (body); the slicer's cut → LOST; spinner shape → LOST; "Ends capped" checkbox → LOST;
    "Roll it back up" → LOST; trench pipe select → LOST (rebuilt); dip L1 number → LOST (rebuilt);
    net matcher select → LOST (rebuilt).
    Kept: grid presets and buttons, the outer tool tabs, the fill bench sliders and buttons, the trench length slider.
```

**By hand:**
- **The final's Round A, all 12 numeric items:**
  - f-a-grid: shoelace for (1, 0), (6, 1), (5, 5), (0, 3) = 19, with a box of 30
  - f-s-cone: r 6, h 8, slant 10, so 60π
  - f-c-pile: 18π + 9π = 27π
  - f-c-backfill: (1.5 + 3.5)/2 · 2 · 10 − π/4 · 10 = 50 − 2.5π
  - f-v-pyr: 9 · 4/3 = 12
- **Grids from Rounds B–D:** 27, 21.5 and 22.
- **Lesson extras:**
  - tank 5π + 2π = 7π
  - pipe wall π/4 · (196 − 144) · 96 = 1248π
  - box liner 18 + 12 + 6 = 36
  - two-part pile 16π + 16π = 32π
  - sump slant √(2² + 1.5²) = 2.5, liner 15, volume 6
- **Backslope convention:** the model's 2:1 rises 2 per 1 across, matching F7's "1:1 … 1 meter vertical rise to 1 meter horizontal run" and its "steeper 2:1".

**Sources:**
- All 12 FS and O*NET links return HTTP 200.
- **Quotes checked word for word against downloaded copies:** notebook pages 04, 06, 08 and 11, the trail-plans page, and O*NET 47-2061, 19-4071, 45-4011 and 17-3022 (N4).
- **Drawings viewed:**
  - F12: "12 INCH MINIMUM", "MINIMUM BEDDING WIDTH EQUALS 1.5X DIAMETER OF PIPE", "PIPE BEDDING 6 INCH MINIMUM WHEN SPECIFIED", "6 INCHES MINIMUM"
  - F13: L1 20, L2 10 and L3 20 foot minimums; DD1–DD4; "OVER 10% NOT RECOMMENDED"
  - F11: "FULL BENCH SECTION", "BALANCED SECTION" and "FLAT SECTION"

**Topic pages:** the five Geometry pages link to `?from=…#cut`, `#wrap`, `#haul`, `#backfill` and `#drawings`. Each Ski page has 3 links to Runoff under "Also in".

**Screenshots looked at:**
- the slicer: the plane drawn, the slice only in words
- the trench builder: drawn to scale, the table missing units
- the filled Work-Day Sheet: one page, the answers in place, the whiteboard button printed (N10)
- the 390 px pages: no sideways scroll

## Not verified

- **Standards links (Common Core):** they return HTTP 511 to scripted requests (bot protection), so they weren't opened here. The codes match the spec's A2.
- **Screen readers** (VoiceOver/NVDA) weren't tested. Only the accessible names and `aria-live` regions were checked in the DOM.
- **Keyboard-driven select changes** were simulated by setting the value and firing `change`. On macOS, ArrowDown on a closed select opens the list instead. Windows and ChromeOS change the value directly, which is where F1 bites.
- **Live Supabase saving** (progress, XP, `runoff.final`) wasn't tested, because the live suites run only when the owner asks. The SQL re-runs are still pending.
- **Real printers:** only Chrome's PDF output was checked.

## Changes made during review

None.

## Approved fixes (2026-12-08)

The owner approved the fixes ("approve the Runoff review fixes"). Applied: F1–F3 and N1–N6, N8 and N9. Left as they were:
- **N7:** stakes on thirds. Changing it would change the spec's practice space, so it's a spec decision.
- **N10:** the site-wide whiteboard print rule, an owner decision outside this lab.
- **N11:** the `d-xs-sump` distractor, which goes back to authoring.

| # | What was done | Where |
|---|---|---|
| F1 | **Focus:** `keepFocus` now finds a rebuilt control again in the same tool: a radio group by its name (focus goes to its checked option), anything else by a `data-fk` key. `field()` gives every labelled select and number box its key, and the unroller's checkbox and button have their own. | `components/labs.js` |
| F2 | **Spinner:** new drawings of a hollow tube, two cones base to base and a torus, each standing on its dashed axis. The flat shape and its axis are drawn beside the solid for all six choices. | `solidSvg`, `spinShapeSvg` |
| F3a | **Unroller:** the nets show their dimensions: length and distance around, the slant, the edge, and the box's faces. The sump and the pile show the right triangle inside (height, half the edge or radius, slant), with the slant as a thick line. | `UNROLL`, `netSvg`, `solidSvg` |
| F3b | **Slicer:** the slice itself is drawn beside the solid. | `sliceSvg` |
| F3c | **Net matcher:** the folded solid is drawn beside the net. | `NET_SOLID` |
| F3d | **Survey grid:** tap the grid to place a stake at the nearest whole point (typing still works), plus a "Clear stakes" button. Both axes are labelled "ft". | `surveyGrid`, `gridSvg` |
| F3e | **Fill bench:** "ft³ / yd³ / in³" tabs with a unit-cube drawing (1 ft; 3 × 3 × 3 = 27 ft³; 12 × 12 × 12 = 1,728 in³), and a sump preset (3 ft square, 2 ft deep, so 6 ft³). The first slider is relabelled "Half the base edge" for the pyramid, and now goes 1.5–6 ft in halves. | `fillBench`, `cubeSvg` |
| N1 | **Slant card:** "Every slant here is a whole number (3-4-5, 5-12-13 and their multiples)". | `logic/workbench.js` |
| N2 | **Slicer cuts:** the cuts the kit's table leaves out are added in the lab (not the kit): a sphere sliced any way gives a circle, a cone sliced along gives a triangle and slanted an ellipse, and so on. A cut that really doesn't apply now says why: "This solid has no tip", or "Only a sphere gives the same slice anywhere". | `components/labs.js` |
| N3 | **Trench wording:** "12 in each side at the top (the minimum)" and "15 in each side at the top". The worked example now says "12 in each side at the top is the minimum; this one leaves 15 in". | `components/labs.js`, `runoff.js` |
| N4 | **O*NET quote:** the comma is restored. | `logic/model.js` |
| N5 | **Test label:** it now says what it tests, and tests exactly that: (top − D)/2 = 1.25 ft ≥ 1 ft. | `scripts/test-runoff.mjs` |
| N6 | **Order:** `v-cut`, `v-yards`, `v-pipe` and `c-endview` moved after the prediction and the worked example, which is the spec's A6 order. | `runoff.js` |
| N8 | **Hints:** `v-pile` hint 2 now reads "Base: π · 4²" and `f-v-pyr` hint 1 "Base: 5 × 5", so neither shows the answer. The `p-a-cut` sheet 26 hint ("B is 0.8 above the tread") was kept, because the height is a step the student needs. | `logic/questions.js` |
| N9 | **Units:** the trench table shows ft². | `components/labs.js` |
| — | **Side-by-side layout:** `.ro-pad.ro-pair` now really lays its drawings out side by side, as the unroller always meant to. `.ro-pad`'s `display: block` had been overriding the grid. | `styles/runoff.css` |

### Checks after the fixes

```
$ node scripts/test-runoff.mjs        → 195/195 checks passed.
$ node scripts/test-solids.mjs        → 29/29 checks passed.
$ node scripts/check-site.mjs         → 668/668 checks passed.
$ (offline suites)                    → offline suites run: 40; failing: none
$ node rv/recompute.mjs               → recompute from prompt text: 648 pass, 0 fail
$ node rv/probe.mjs                   → 1383 pass, 0 fail; hint 1–2 containing the answer: 1 (p-a-cut#26, kept, see N8)
$ node e2e/ro-e2e.mjs                 → 46/46 browser checks passed. console errors: []
$ node e2e/ro-kbd.mjs / ro-kbd2.mjs   → lost: 0 of 21; lost: 0 of 11
$ node e2e/ro-kbd3.mjs                → trench select, dip number, net matcher select: "kept" (rebuilt, focus on the new one)
$ node e2e/ro-n6.mjs                  → before the prediction, v-cut and c-endview are absent; after it, they appear below the worked example
$ node e2e/ro-fixcheck.mjs            → 26 ok, including:
    focus lands on the newly checked "The pile", and a second arrow goes on to "The sump"
    the new checkbox is focused and checked; the Unroll button keeps focus
    all six spinner choices draw their own solid; the sump's slant triangle and net labels show
    the sump preset gives 6 ft³ with "Half the base edge"; yd³ gives 2/9; in³ gives 10,368
    three taps place (1, 1) (5, 1) (3, 4), area 6; both axes say "ft"; the trench table has ft²
    no sideways scroll at 390 px
```

Two `ro-fixcheck` items reported FAIL. Both were the probe's fault, not the lab's: it re-visited lessons after an earlier step had already made the prediction, because the lab saves its state again on unload. The clean-browser check (`ro-n6.mjs`) is the valid one, and it passed.

The only console error is a 404 for `js/supabase-config.js`, the local config file git ignores. It is unrelated to this lab.

**Screenshots looked at:**
- the spinner: torus, two cones, hollow tube and sphere, each beside its shape and axis
- the unroller: the sump, the pile and the box, with labels and the slant triangle
- the slicer: the sump with its slice drawn
- the net matcher: with the folded solid
- the fill bench: the sump preset with the in³ cube
- the grid: after taps

**Status:** the build findings F1–F3 and N1–N9 (except N7) are fixed. Still open: N7 and N11 (spec) and N10 (site-wide). Gate C is the owner's.

## Gate C

**Signed off 2026-12-08** by the owner, in chat: "Gate C: sign off Runoff". That covers what was put to the owner for this gate:
- Runoff itself, with the approved fixes above (F1–F3, N1–N6, N8, N9)
- the kit change from the build: `lesson-kit/solids.js`, and check-site's whole-word `\bevolve\b` match

Left open, outside this sign-off:
- N7 (practice stakes on thirds) and N11 (the `d-xs-sump` "rectangle" distractor): spec items, for `author-mathlete-lesson` if wanted
- N10: the site-wide whiteboard print rule, the owner's decision
- the SQL re-runs: `supabase/curriculum.sql`, `supabase/catalog.sql` and `supabase/rewards.sql`
- the commit
