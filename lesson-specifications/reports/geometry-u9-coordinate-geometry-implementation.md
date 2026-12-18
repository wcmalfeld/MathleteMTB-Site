---
slug: geometry-u9-coordinate-geometry
stage: implementation
status: complete
previous: lesson-specifications/approved/geometry/geometry-u9-coordinate-geometry.md
---

# Implementation report: Lap Map: Race-Day Venue

## 1. Gate check

- The spec is at `lesson-specifications/approved/geometry/geometry-u9-coordinate-geometry.md`, `status: approved`, approved on 2026-12-18 (note: "Approved in chat (Gate B): “approve the Lap Map spec and all Unit 4 fixes”. Approved as written: the new lesson-kit/coords.js module, the 12 of 15 pass mark, the B1 hooks (Midpoint replaced; Equations of Lines and Coordinate Proofs added; Distance and Slope Review kept), Map the Line kept on Slope Review, and no photos for now.").
- No earlier implementation report existed.
- The spec was read in full: yes.

## 2. Spec verification (before coding)

The spec's own A10.1 script (`lap-map-keys.mjs`, on the kit's `frac.js`, `line.js`, `polygons.js`, `triangles.js` and `equation.js` `checkLine`) was run before coding and again after the build. Both runs: `Checks: 248 passed, 0 failed.` The lab's tests then recompute everything a second, independent way (§5).

| Spec item | Spec value | Recomputed | Command / method | OK? |
|---|---|---|---|---|
| Lap sides B→W1→W2→W3→W4→B | 300, 600, 400, 350, 690 m | same | A10.1 script; `test-lap-map.mjs` (own `Math.hypot`) | ✓ |
| `d-lap` | 2,340 m | 2,340 | both | ✓ |
| `d-xcc` | 1,440 m | 300 + 300 + 420 + 420 = 1,440 | both | ✓ |
| `d-box`, `c-sides` | 320 m; 150, 10 | same | both | ✓ |
| `d-w1w3`, `c-midseg` | 200√13 ≈ 721.11; 100√13 ≈ 360.56 | same (midsegment from W2's two midpoints) | both | ✓ |
| `c-diag` | 10√226 ≈ 150.33 | same | both | ✓ |
| `m-arrows`, `m-fz`, `m-diag`, `m-qs` | (570, 520), (495, 100), (195, 160), (195, 160) | same | both | ✓ |
| `m-end-1..3`, `kc-m-2` | (936, 228), (330, 340), (176, 143), (682, 604) | same (2M − A) | both | ✓ |
| `m-bend` | arrows' midpoint (566, 512) ≠ J | same | both | ✓ |
| Slopes `s-bw1`, `s-w2w3`, `s-perp`, `kc-s-1`, `kc-s-2` | 4/3, −4/3, −4/3, −24/7, 7/24 | same (own fractions) | both | ✓ |
| Lines `l-start-si` … `kc-l-3` (12) | as A10 | same; each accepted by the kit's `checkLine` | both | ✓ |
| `l-med`, `l-bis-2` | 340; y = 3x − 600 | same | both | ✓ |
| `c-place-1`, `kc-c-1` | (82, 126); (80, 8) | same | both | ✓ |
| Classifications (`s-class-1/2`, `c-tri`, `c-tri-2`, `c-quad`, `kc-c-2`) | trapezoid, rectangle, isosceles acute, scalene right, square, rhombus | same (own classifier) | both | ✓ |
| Practice spaces | 28 · 12 · 15 · 24 · 15 · 15 · 56 · 56 · 20 | same; every sheet recomputed from its own prompt | `test-lap-map.mjs` | ✓ |
| Final rounds A–D (60 values) | A10 table | same, from each round's inputs | both | ✓ |

Corrections found: none. The spec needed no change after approval.

## 3. What was built

**The lab, `learning-lab/lap-map/`, on the kit's mission shell:**
- **Lessons:** five missions (`#lap`, `#arrows`, `#headings`, `#crossings`, `#start-box`) in the order of spec A6:
  - the hook, objectives, workbench cards (15) and a prediction first
  - the worked example and the tool
  - 69 checked questions with hints, solutions and named traps, plus a written answer
  - a knowledge check, seeded practice and the badge
- **The final, Venue Mapper:** 15 items, rounds A–D, 12 of 15 right on the first try.
- **The Venue Map Sheet:** one Letter page in black, from saved answers only.
- **The report:** slips by kind and the crew's notes.

**The five tools (spec B3):**
- **Grid reader:** distances on the grid, a real-size toggle, and walking the lap.
- **Arrow placer:** the arrows at J and J₂, the start-line stakes and the box diagonals. It has "Turn here" and "Lose a stake", plus a midpoint tool.
- **Slope probe:** section presets, the rise-and-run triangle, parallel and perpendicular comparison, and the grade picture.
- **Crossing tool:** crossings in 10 m steps, both line forms and the product −1. It also has a bisector mode with a probe point.
- **Proof bench:** slide to origin, a facts table with "Pin to proof", and a classifier.

Every value in every tool is computed by the kit. No graded answer reads a drawn position.

**The new kit module, `lesson-kit/coords.js` (spec B2):**
- It is pure and has its own offline tests.
- One decision within the spec's latitude: `pointSlopeText` always writes the slope, as in "y − 3 = −1(x − 3)", because the kit's point-slope check can't read "−(x − 3)".

**Decisions within the spec's latitude:**
- **Names and look:**
  - root class `lapmap mtl dlp`, CSS prefix `lm-`
  - the green-on-dark MTB palette, with the map on a light map sheet
- **Points are written without thousands commas:** (1050, 380), not (1,050, 380). The comma made a point read as three numbers. Lengths keep their commas (2,340 m).
- **Topic pages:** Lap Map leads on the four non-home Unit 9 topics through the activity's `leadsOn`. That is how it lists first, ahead of Map the Line on Slope Review.
- **The tile labels aren't upper-cased** (unlike Runoff's), so d, Δx and x₁ keep their case.

**Deviation to note (for the review):**
- B3 lists a "section picker" for the arrow placer. It isn't a separate control. The junction picker sets the section, and the midpoint tool's two point pickers cover any other section.

## 4. Every file created or modified

| File | New / modified | Why |
|---|---|---|
| `learning-lab/lap-map/index.html` | new | the lab's page (Lock In, calculator, whiteboard, progress scripts) |
| `learning-lab/lap-map/main.js` | new | the site connection (only file that talks to the site; ids `lap-map:<id>`; back link `?from=`) |
| `learning-lab/lap-map/lap-map.js` | new | lesson pages, hooks, final, sheet and report config (LAB) |
| `learning-lab/lap-map/logic/model.js` | new | the venue, the box, the crossings, the disclaimers, the practice spaces, rounds A–D |
| `learning-lab/lap-map/logic/questions.js` | new | every question, the practice and final builders, misconceptions, `questionKinds()` |
| `learning-lab/lap-map/logic/workbench.js` | new | 15 workbench cards |
| `learning-lab/lap-map/components/labs.js` | new | the venue map SVG and the five tools |
| `learning-lab/lap-map/components/sheet.js` | new | the opening art and the Venue Map Sheet |
| `learning-lab/lap-map/styles/lap-map.css` | new | the lab's styles, scoped under `.lapmap`, with the print rules |
| `learning-lab/lesson-kit/coords.js` | new | the coordinate-geometry kit module (B2) |
| `scripts/test-lap-map.mjs` | new | the lab's tests (195 checks) |
| `scripts/test-coords.mjs` | new | the module's tests (33 checks) |
| `docs/LAP-MAP.md` | new | the build write-up |
| `content/classes/activities.mjs` | modified | the `lap-map` activity: stages, `leadsOn`, tracking |
| `content/classes/curriculum.mjs` | modified | the three B1 hooks (Midpoint replaced; Equations of Lines and Coordinate Proofs added) |
| `supabase/rewards.sql` | modified | the `lap-map` activity row and `lap-map.final` |
| `scripts/check-site.mjs` | modified | the LABS entry; the Unit 9 block (disclaimers and placement, topic links, Map the Line second, Ski "Also in", the kit); the kit-coupling names |
| `curriculum/mtb-research/used-concepts.md` | modified | the Lap Map row |
| `lesson-specifications/reports/geometry-u9-coordinate-geometry-implementation.md` | new | this report |

**Generated files** (by `build-classes`, `build-catalog`, `build-mistakes`, `build-teacher-curriculum` and `build-knowledge-base`):
- **Geometry pages:** `classes/geometry/{distance-formula,midpoint-formula,slope-review,equations-of-lines,coordinate-proofs}/index.html`, `classes/geometry/index.html`, `classes/index.html`, `classes/topic-index.json`
- **Ski Geometry pages:** the same five topic pages and `ski/classes/geometry/index.html`
- **Site files:** `index.html` (the home page's course cards), `js/assignables.js`, `teacher-curriculum/geometry/index.html`
- **SQL:** `supabase/curriculum.sql`, `supabase/catalog.sql`, `supabase/mistakes.sql`
- **Knowledge base:** `curriculum/course-map/geometry.md`, `curriculum/lesson-library/index.md`, `curriculum/mtb-research/sources.md`

`private-content/build/teacher-lessons.json` was rewritten by the Teacher Curriculum build. It is git-ignored.

**Already uncommitted before this step** (all of it was later committed by the owner in 3c6288f1)**:**
- the brief, `curriculum/mtb-research/geometry-u9-coordinate-geometry.md`
- the approved spec
- the Unit 4 lesson-plan reports

## 5. Checks run (actual output)

| Check | Command | Result (pasted) |
|---|---|---|
| Spec A10 script | `node lap-map-keys.mjs "$PWD"` (scratchpad) | `Checks: 248 passed, 0 failed.` (exit 0) |
| Lab unit tests | `node scripts/test-lap-map.mjs` | `195/195 checks passed.` |
| Kit module tests | `node scripts/test-coords.mjs` | `coords.js: 33 passed, 0 failed` |
| Site checks | `node scripts/check-site.mjs` | `946/946 checks passed.` (run last, after every build and file in this report) |
| Offline unit suites | every `scripts/test-*.mjs` except the eleven live-Supabase suites in CLAUDE.md | 69 suites, every one exit 0 (the runner prints `exit <code> | <suite> | <last line>`; no line had a non-zero code). The suites: assist-mode, berm-lab, bike-park-blueprint-lab, calculator, carve-lab, center-line, circles, circular, class-students, congruence, coords, cycle-count, drawing-board, dream-line-goes-pro, dream-line-project, enduro-route-lab, energybars, float, fluids, frame-by-frame, frame-the-line, glacier-to-valley, good-vibrations, halfturn, hot-rotor, intro-to-physics, jump-lab, kinematics, landing-zone, lap-map, lift-line, logic, map-the-line, mistakes, newtons-laws, panel-point, project-evolve, pump-track-architect, pump-track-lab, quad-sheet, quantity, race-day-workshop, race-intelligence-lab, ride-systems-lab, rotation, runoff, slope-lab, soft-landings, solids, speed-by-design, speed-without-pedals, spin-theory, split-report, sports, stats-kit, suspension-systems-lab, thermal, trail-dynamics-lab, trailhead-count, two-bodies, uplift, vec, video-spaces, visual-researcher, waves, wayfinder, wheel-bench, whiteboard, wrap-lab. |
| Builds | `build-classes`, `build-catalog`, `build-mistakes`, `build-teacher-curriculum`, `build-knowledge-base` | `wrote 550 files (classes/, supabase/curriculum.sql, the home page’s course cards)`; `wrote supabase/mistakes.sql: 1883 names; every code named`; `wrote 85 files and private-content/build/teacher-lessons.json (79 lessons)`; `knowledge base: 6 course maps, 47 activities in the library, 372 references indexed` |
| Browser run-through | puppeteer-core (scratchpad) + local Chrome, `127.0.0.1:8791` (a static server that refuses `private-content/`) | `56/56 passed` |
| Screenshots reviewed | every tool at 1280 px; lap, crossings and start box at 390 px; the printed sheet (PDF) | reviewed (fixes below) |

**What the lab tests check (`test-lap-map.mjs`):**
- **The model:** recomputed with the test's own arithmetic, from the venue's points.
- **Every lesson item against the A10 table:**
  - number items accept the answer, its two-place decimal and its exact root, and every trap gives its own named code outside the 1.6% window
  - point and pair items accept the answer, and every combined trap gives its own code
  - lines are accepted in the form asked, and the other form is called "right line, wrong form"; lines with no form are accepted written either way round; every line trap is a different line with its own code
  - each choice item has exactly one right option
  - the proof accepts its reasons and refuses a wrong one
- **Every practice sheet (all 286):** recomputed from its own prompt.
- **Every final round:** recomputed from the A10 inputs and compared with the lab's fifteen answers. The rounds also share no number answer with a lesson, the `f-l-perp` traps are the ones A10 names, and the two classification items have four different answers across the rounds.
- **The rest:** kinds (98), skills (15), missions and badges, workbench (15), speech, the disclaimers and their placement, the activity and the hooks.

**The browser run-through (56 checks):**
- **The opening:** the map and disclaimers 1–3.
- **Each lesson:**
  - a trap answer first, marked wrong with its own feedback
  - then every card right, the written answer, the disclaimers the spec puts there, the hook and the badge
- **Typed forms:** 721.11, 10√226, 100√13, and the line `100 = y`.
- **The tools:** each tool's key results (350 m, the 2,340 m total, the real grid, "Turn here", the lost stake, the perpendicular comparison, X₃ x = 600, the announcer's line, the slid box, pins and the classifier).
- **Focus:** kept on "Walk the lap" after it redraws, and on a picker after an arrow key.
- **Saving and practice:** a reload keeps 5 of 5; a new practice sheet answered right.
- **The final:** 12 right first try, 3 finished on a second try, passed, with the calculator hidden; Lock In and Fresh start are present.
- **The sheet:**
  - prints on one Letter page filled, with a long written answer, and blank (a new student)
  - shows the lengths, arrows, proof, disclaimers, officials note, sources and written answers
- **The report:** every slip group, the written work, and 5 of 5 tools used.
- **Phone width:** at 390 px, no sideways scroll and every tool control at least 44 px tall.
- **Errors:** no page errors.

**Fixed after reviewing screenshots:**
- the "north (m)" label was cut off at the left
- upper-cased tile labels changed d and Δx to D and ΔX
- the start box's corner labels overlapped; each now sits outward along its corner's bisector
- a section label overlapped the crossing label
- the pickers had no visible label, so each now has one above it
- the sections weren't named on the map, so their names are added clear of the midpoint markers
- the crossings had no right-angle marks; added
- points had no coordinates on hover; added as SVG titles
- the slope probe had no presets; added

## 6. Incomplete or not verified

- **Screen reader:** not tested with a real screen reader. The spoken text (`say`), labels and live regions were checked in code and through the DOM only.
- **The map at 390 px:** the map is small at phone width. Its text description and points table carry every coordinate, as B5 allows ("zoom or a points table"). There is no pinch-zoom control of the lab's own.
- **Coordinates on tap:** each point's coordinates show on hover (an SVG title), but not on a touch tap. On touch, the points table is the way in.
- **The arrow placer's "section picker" (B3):** not a separate control; see the deviation in §3.
- **Live Supabase:** not exercised. No live-Supabase suite was run, and the SQL hasn't been applied (owner action).
- **Photos:** none, as approved at Gate B.

## 7. Owner actions

- **SQL to re-run,** in this order: `supabase/curriculum.sql`, `supabase/catalog.sql`, `supabase/rewards.sql`, `supabase/mistakes.sql`. Claude can run them with psql once you approve these four files by name.
  - **Done 2026-12-18** (owner: "run the four SQL files"): each ran with psql, `ON_ERROR_STOP=1 --single-transaction`, exit 0. Verified read-only: 98 `lap-map` questions, 98 skill links covering the 15 skills, the catalog row (available), the `lap-map` reward activity (lab, geo, session), `lap-map.final` with 15 ids, and 62 mistake labels.
- **Teacher Curriculum:** its pages were rebuilt for the new lab link. `node scripts/admin.mjs lessons-upload` is only needed if you want the rebuilt `teacher-lessons.json` uploaded now; no plan text changed.
- **Commit:** nothing is committed. The lab, its wiring, the brief, the spec and this report are ready to commit together after review.
- **Next step:** `review-mathlete-lesson geometry-u9-coordinate-geometry`.
