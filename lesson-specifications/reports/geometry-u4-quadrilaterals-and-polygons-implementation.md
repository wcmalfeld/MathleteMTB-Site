---
slug: geometry-u4-quadrilaterals-and-polygons
stage: implementation
status: complete
previous: lesson-specifications/approved/geometry/geometry-u4-quadrilaterals-and-polygons.md
---

# Implementation report: Wayfinder: Sign the Basin Loop

**Mathlete MTB · Geometry · Unit 4: Quadrilaterals and Polygons** · `learning-lab/wayfinder/` · built 2026-12-04. Build write-up: `docs/WAYFINDER.md`.

## 1. Gate check

- **The spec:** `lesson-specifications/approved/geometry/geometry-u4-quadrilaterals-and-polygons.md`, `status: approved`, approved on 2026-12-04. The note reads: "Approved in chat: “Spec approved: geometry-u4-quadrilaterals-and-polygons” (authoring decisions kept as drafted: exclusive trapezoid definition; lesson-kit/polygons.js proposed; square-properties lesson-only in the final; topic hooks left as they are; apothems given except the octagon and hexagon; MUTCD Revision 1 re-check before building)".
- **Not already built:** no implementation report existed for this slug.
- **The spec was read in full:** yes.

## 2. Spec verification (before coding)

### The MUTCD Revision 1 re-check (required by the approval note and B8)

FHWA's current edition is the 11th Edition with Revision 1, December 2025 (https://mutcd.fhwa.dot.gov/kno_11th_Editionr1.htm). The Revision 1 PDFs were downloaded to the scratchpad and searched for every fact the spec uses:

| Fact | What the spec uses | Revision 1 | OK? |
|---|---|---|---|
| F1: Table 2A-1, use of sign shapes | octagon STOP, triangle YIELD, diamond warning, rectangle, trapezoid "isosceles or right-angled" | unchanged | ✓ |
| F2, F3: Part 9, 9A.02 Std 02 and Table 9A-1 | off-road STOP 18 × 18, YIELD 18 × 18 × 18, W11-1 and W11-15 18 × 18, W11-15P 18 × 12 | unchanged | ✓ |
| F5: Table 2B-1 | R1-1 30 × 30 and the rest of the conventional sizes | unchanged | ✓ |
| F6, F7: Chapter 9A placement guidance | as quoted in the brief | unchanged | ✓ |
| F4: warning signs are diamond-shaped | the 2009 Section 2C.03 quote | 2C.02 Std 01 still can't be extracted from the PDF; Option 02 is unchanged | the 2009 quote stands, as the spec allows |

Nothing needed to go back to the owner, so the build went ahead.

### The answer keys

The spec's own script (A10.1) was extracted to the scratchpad and run against the current kit before coding. It was re-run after the build, with the same result:

```
$ node wayfinder-keys.mjs
Model:
  octagon: x = 18 − 9√2 ≈ 5.27, s = 18√2 − 18 ≈ 7.46, P ≈ 59.65, apothem 9, area = 648√2 − 648 ≈ 268.41 in²; 135/45, sum 1080
  yield: height 9√3 ≈ 15.59, area 81√3 ≈ 140.3 in²
  diamond: diagonal 18√2 ≈ 25.46 in, area 324, top on a 4 ft mount ≈ 6.12 ft
  plaque: diagonal 6√13 ≈ 21.63; trapezoid legs 6√2 ≈ 8.49, diagonals 6√17 ≈ 24.74, midsegment 24, area 144; right version area 162
  slash: diagonals 2√29 ≈ 10.77, 2√5 ≈ 4.47; kite area 27; rhombus side 10, area 96; hexagon 54√3 ≈ 93.53 ft²

Lesson items:
  qp-diamond-name      square
  qp-plaque-name       rectangle
  qp-trap-name         isosceles trapezoid
  qp-kite-name         kite
  qp-trap-midsegment   24                                 midseg-sum=48, midseg-one-base=15
  … (all 73 lesson items with their traps, matching A10) …
  kc-ie-3              10                                 find-n-180=5

Final rounds:
  A | square | 32, 20 → 26 (trap 52) | 65 → 115 (trap 65) | D = (3, 3) (trap (13, 3)) | 24 × 32 → 40 (trap 56) | 18, 80 → 41 (trap 82) | nonagon → 140 (trap 40) | n 5, s 10, a 6.88 → 172 (trap 344) | n 5: 105, 115, 90, 120 → 110 (trap 470) | ext 72 → 5 (trap 2.5)
  B | isosceles trapezoid | 22, 14 → 18 (trap 36) | 80 → 100 (trap 80) | D = (5, 5) (trap (13, 5)) | 16 × 30 → 34 (trap 46) | 30, 72 → 39 (trap 78) | pentagon → 108 (trap 72) | n 6, s 8, a 6.93 → 4158/25 (trap 332.64) | n 6: 120, 130, 110, 125, 115 → 120 (trap 480) | ext 18 → 20 (trap 10)
  C | kite | 36, 24 → 30 (trap 60) | 58 → 122 (trap 58) | D = (0, 5) (trap (10, 5)) | 12 × 35 → 37 (trap 47) | 30, 16 → 17 (trap 34) | decagon → 144 (trap 36) | n 8, s 5, a 6.04 → 604/5 (trap 241.6) | n 4: 85, 95, 100 → 80 (trap 440) | ext 60 → 6 (trap 3)
  D | rhombus | 26, 14 → 20 (trap 40) | 104 → 76 (trap 104) | D = (2, 4) (trap (10, 2)) | 20 × 21 → 29 (trap 41) | 14, 48 → 25 (trap 50) | dodecagon → 150 (trap 30) | n 10, s 4, a 6.16 → 616/5 (trap 246.4) | n 7: 130, 125, 140, 120, 135, 128 → 122 (trap 482) | ext 20 → 18 (trap 9)

Practice combinations checked: 352; checks: 542

Checks: all passed
exit 0
```

`scripts/test-wayfinder.mjs` recomputes every value below independently, with the kit's `frac.js` and the new `polygons.js`, and compares each with the spec's number written out as a literal.

| Spec item | Spec value | Recomputed | Command / method | OK? |
|---|---|---|---|---|
| Octagon corner, side, apothem, area | 18 − 9√2 ≈ 5.27; 18√2 − 18 ≈ 7.46; 9; 648√2 − 648 ≈ 268.41 in² | same, and the area is equal both ways (square minus corners, and ½ × P × a) | `regularArea`, test | ✓ |
| Octagon angles | 135°, 45°, sum 1080° | same | `regularInterior(8)`, `regularExterior(8)`, `interiorSum(8)` | ✓ |
| YIELD height and area | 9√3 ≈ 15.59; 81√3 ≈ 140.3 in² | same | `frac.js` surds | ✓ |
| Diamond diagonal, area, top height | 18√2 ≈ 25.46 in; 324; 4 + 1.5√2 ≈ 6.12 ft | same | test | ✓ |
| Plaque diagonal | 6√13 ≈ 21.63 | same | `dist2` | ✓ |
| Trapezoid legs, diagonals, midsegment, area; right version | 6√2; 6√17; 24; 144; 162 | same | `dist2`, `frac.js` | ✓ |
| Slash diagonals, midpoint, fourth corner | 2√29, 2√5; (5, 2); (4, 4) | same | `midpoint`, `fourthVertex` | ✓ |
| Kite area; rhombus side, area; hexagon | 27; 10, 96; 54√3 ≈ 93.53 ft² | same | test | ✓ |
| Basin Loop | corners 100, 120, 95, 110, 115 (540); turns 80, 60, 85, 70, 65 (360) | same | `interiorSum(5)` | ✓ |
| Lesson answers (73 items) | A10 table | all match | test KEY literals | ✓ |
| Spec traps and misconception codes | A7, A8 | every trap present and different from its answer; every code used and named | test | ✓ |
| Final rounds A–D (10 items each) | A9/A10 tables | all match; no final value repeats a lesson value | test RV tables | ✓ |
| Practice combinations | clean | 352 by the spec script; 400 sheets × 5 lessons and 125 marker sets by the test | both | ✓ |

**Corrections:** none. No number in the spec was wrong, and no question or answer was changed.

## 3. What was built

A five-lesson lab on the kit's mission shell. The student designs the sign set for the fictional Basin Loop trail network.

| Lesson | Route | Interactive | Badge |
|---|---|---|---|
| Sorting the Sign Shapes | `#quads` | shape sorter and trapezoid stretcher | Shape Sorter |
| The Slash Marker | `#parallelograms` | grid builder with proof panel | Slash Prover |
| Square and True | `#rectangles` | diagonal tester (plaque blank, turning diamond, rhombus) | Square and True |
| The STOP Octagon | `#regular` | corner cutter and polygon fan | Octagon Expert |
| Closing the Loop | `#angles` | loop walker | Loop Closer |

- **The final:** Wayfinding Certified. It has 10 items, 2 per lesson, in four rounds, and passes at 8 of 10 on the first try. It covers 14 of the 15 skills; `square-properties` is lesson-only, as the spec says.
- **The artifact:** the printable Basin Loop sign schedule, built only from saved answers and `qp-why`, with all four disclaimers.
- **Practice:** 24 seeded sheets per lesson, with 12 practice sets across the five lessons.
- **Question kinds:** 95, covering all 15 skills, mapped in `activities.mjs` and `curriculum.sql`.

**Decisions within the spec's latitude** (also in `docs/WAYFINDER.md`):
- **No trigonometry (B8):**
  - The trapezoid stretcher shows an exact base angle only at 45° and 90°, and states the relation elsewhere.
  - The diamond's height at 15° is labelled as read from the drawing. At 30° it's exact (9 + 9√3).
  - The apothems are given data, except the octagon's and the hexagon's.
- **The kite is exclusive** (its opposite sides aren't equal), as the spec's feedback implies, so the sorter explains why a rhombus isn't placed as a kite. The trapezoid is exclusive, as the spec decides.
- **The naming questions use the spec's own option feedback** (for example, parallelogram on the guide sign → `trap-inclusive`). Other wrong options get "true, but not the most exact name" for an ancestor family, and the missing property otherwise.
- **"Parallel" and "perpendicular" are words,** with no ∥ or ⊥ (B5). √ and ∠ come from a system math font, as in Panel Point.
- **Reused:**
  - the mission shell
  - the `ask.js` types (choice, multi, number, fields, points)
  - `validate.js` with roots
  - `points.js`, `frac.js`, `controls.js` and `dom.js`
  - the Algebra 1 workbench, prediction, written-response, tutor and report components
  - `speakNotation` from `triangles.js`

**The new kit module, `lesson-kit/polygons.js`** (planned in the spec, B2; signed off by the owner 2026-12-04). It holds exact polygon facts on `frac.js`, with no trigonometry and no eval:
- `interiorSum`, `regularInterior`, `regularExterior`
- `sidesFromExterior`, `sidesFromInterior`, `sidesFromSum`
- `midpoint`, `dist2`, `isParallel`, `quadName`, `fourthVertex`, `regularArea`

No other kit file changed.

## 4. Every file created or modified

| File | New / modified | Why |
|---|---|---|
| `learning-lab/lesson-kit/polygons.js` | new | the kit's polygon engine (above) |
| `learning-lab/wayfinder/index.html` | new | the lab page |
| `learning-lab/wayfinder/main.js` | new | site connection (progress, auth, Exit back link) |
| `learning-lab/wayfinder/wayfinder.js` | new | the LAB config and the five lesson pages |
| `learning-lab/wayfinder/logic/model.js` | new | the network, the signs, the markers, the loop, the rounds, the disclaimers and the references |
| `learning-lab/wayfinder/logic/questions.js` | new | the 73 lesson items, the practice generators, the final and the skills map |
| `learning-lab/wayfinder/logic/workbench.js` | new | 15 workbench cards |
| `learning-lab/wayfinder/components/labs.js` | new | the drawings and the seven interactives |
| `learning-lab/wayfinder/components/sheet.js` | new | the opening art and the sign schedule |
| `learning-lab/wayfinder/styles/wayfinder.css` | new | the lab's styles, scoped under `.wayf` |
| `scripts/test-wayfinder.mjs` | new | the lab's 60 unit checks |
| `docs/WAYFINDER.md` | new | the build write-up |
| `lesson-specifications/reports/geometry-u4-quadrilaterals-and-polygons-implementation.md` | new | this report |
| `content/classes/activities.mjs` | modified | the `wayfinder` activity, its five stages and the skills map |
| `supabase/rewards.sql` | modified | the `wayfinder` activity row and the `wayfinder.final` assessment row |
| `scripts/check-site.mjs` | modified | the LABS entry, a Wayfinder block (disclaimers and placement, topic pages, Ski "Also in", no trigonometry, polygons.js in the kit, no ∥ or ⊥), and "wayfinder" and "basin loop" added to the kit-coupling list |
| `curriculum/mtb-research/used-concepts.md` | modified | the row "Trail signs and wayfinding…", and the navigation bullet updated |

**Generated by the builders** (`build-classes`, `build-catalog`, `build-teacher-curriculum`, `build-knowledge-base`):
- `classes/geometry/index.html`, and the five Unit 4 topic pages (`properties-of-quadrilaterals`, `parallelograms`, `rectangles-and-rhombuses`, `regular-polygons`, `interior-and-exterior-angles`)
- `classes/geometry/translations/index.html`: only the empty-topic wording changes now that nearby topics have activities
- `classes/index.html` and `index.html`: the Geometry count, now 4 learning activities
- `ski/classes/geometry/index.html` and the five Ski Unit 4 topic pages ("Also in Mountain Biking")
- `teacher-curriculum/geometry/index.html` and the five Unit 4 teacher pages, which now list Wayfinder
- `supabase/curriculum.sql`, `supabase/catalog.sql`
- `curriculum/course-map/geometry.md`, `curriculum/lesson-library/index.md`, `curriculum/mtb-research/sources.md`

Two untracked files come from the earlier stages, not this one: the research brief, `curriculum/mtb-research/geometry-u4-quadrilaterals-and-polygons.md`, and the approved spec.

## 5. Checks run (actual output)

| Check | Command | Result (pasted) |
|---|---|---|
| Spec key script | `node wayfinder-keys.mjs` (the spec's A10.1, in the scratchpad) | `Practice combinations checked: 352; checks: 542` · `Checks: all passed` · exit 0 |
| Lab unit tests | `node scripts/test-wayfinder.mjs` | `60 passed, 0 failed.` · exit 0 |
| Site checks | `node scripts/check-site.mjs` | `521/521 checks passed.` · exit 0 (the Wayfinder lines are below) |
| Offline unit suites | every `scripts/test-*.mjs` except the seven live-Supabase suites | all exit 0 (below) |
| Browser run-through | headless Chrome (puppeteer-core in the scratchpad, not a repo dependency) against a local server | `67 ok, 0 failed` (below) |
| Screenshots reviewed | opening, the five missions, final, sign schedule, 390 px grid, √ and ∠ at 3× | reviewed: correct layout; disclaimers present; glyphs render; no clipping at 390 px |

**check-site, the Wayfinder lines:**

```
PASS  Wayfinder styles are all scoped under .wayf, braces balanced
PASS  Wayfinder module doesn’t depend on the site (only its page connects it)
PASS  Wayfinder page loads progress tracking in order, then the kit and mission-shell styles, then its own, then the module
PASS  Wayfinder runs on the shared mission shell
PASS  Wayfinder practice sets are wired the way the shell expects
PASS  Wayfinder never builds HTML from strings
PASS  Wayfinder question kinds are registered in supabase/curriculum.sql (95)  (lab: 95 | sql: 95)
PASS  Wayfinder is linked from its home topic and a related one
PASS  Wayfinder earns lab XP on certification, and its final counts as an assessment
PASS  Wayfinder carries its four disclaimers word for word (fiction and MUTCD shapes, not sign guidance, ratings are relative, no affiliation)
PASS  Wayfinder shows the disclaimers where the spec says: all four on the opening and the sign schedule, string 3 beside the shape sorter and the diamond, string 2 beside the mounting-height question, string 1 beside the grid builder
PASS  Each Geometry Unit 4 topic page opens Wayfinder at its own lesson, listed first
PASS  Wayfinder is under “Also in Mountain Biking” on the five Ski Geometry Unit 4 topic pages, opening the same lesson
PASS  Wayfinder never computes an apothem, side or angle with trigonometry in its logic or sheet (B8), and its measured apothems are given data
PASS  Polygon facts live in the kit (lesson-kit/polygons.js), exact and with no eval, and Wayfinder uses them
PASS  Wayfinder writes “parallel” and “perpendicular” as words: no ∥ or ⊥ anywhere in the lab (B5)
…
521/521 checks passed.
```

**The offline suites** (the live-Supabase suites test-access, test-coaching, test-organizations, test-progress, test-library, test-rewards and test-teacher-curriculum were not run):

```
test-berm-lab exit 0 :: 67/67 passed
test-bike-park-blueprint-lab exit 0 :: 66/66 checks passed.
test-carve-lab exit 0 :: 83/83 passed
test-drawing-board exit 0 :: 51/51 checks passed.
test-dream-line-goes-pro exit 0 :: 64/64 checks passed.
test-dream-line-project exit 0 :: 64/64 checks passed.
test-enduro-route-lab exit 0 :: 71/71 checks passed.
test-frame-the-line exit 0 :: 59/59 checks passed.
test-intro-to-physics exit 0 :: 80/80 passed
test-jump-lab exit 0 :: 42/42 passed
test-lift-line exit 0 :: 54/54 checks passed.
test-map-the-line exit 0 :: 44/44 checks passed.
test-newtons-laws exit 0 :: 92/92 passed
test-panel-point exit 0 :: 63/63 checks passed.
test-project-evolve exit 0 :: 46/46 checks passed.
test-pump-track-architect exit 0 :: 36/36 checks passed.
test-pump-track-lab exit 0 :: 48/48 checks passed.
test-race-day-workshop exit 0 :: 92/92 checks passed.
test-race-intelligence-lab exit 0 :: 54/54 checks passed.
test-ride-systems-lab exit 0 :: 70/70 checks passed.
test-slope-lab exit 0 :: 161/161 passed
test-split-report exit 0 :: 42/42 checks passed.
test-sports exit 0 :: 53 passed, 0 failed
test-suspension-systems-lab exit 0 :: 48/48 checks passed.
test-trail-dynamics-lab exit 0 :: 49/49 checks passed.
test-uplift exit 0 :: 54/54 checks passed.
test-wrap-lab exit 0 :: 43/43 checks passed.
```

**The browser run-through** (a student session: wrong then right answers, every mission, a reload, the final at its pass mark, the sign schedule, the report, the keyboard, 390 px and reduced motion):

```
ok   opening shows all four disclaimers
ok   opening has no NaN/undefined/null text
ok   trap 295 for ie-missing names the mistake (540°, not 720°)  (It’s a pentagon: 540°, not 720°.)
ok   115 accepted  (Right.)
ok   trap 30 for rr-plaque-diag: Pythagoras, not the sum  (Use the Pythagorean theorem, not the sum.)
ok   the exact form 6√13 is accepted as typed  (Right.)
ok   placing (16, 4) for pg-coord-fourth names the wrong corner (opposite P)  (That corner is opposite P. S sits opposite Q: P + R − Q.)
ok   #quads: answered 18 questions through the page (2 wrong first)
ok   #quads: nothing left unanswered  (0)
ok   #quads: mission complete message  (Mission 1 complete.)
ok   #quads: no NaN/undefined/null text
ok   #parallelograms: answered 17 questions … mission complete … no NaN/undefined/null text
ok   #rectangles: answered 17 questions … mission complete … no NaN/undefined/null text
ok   #regular: answered 17 questions … mission complete … no NaN/undefined/null text
ok   #angles: answered 16 questions … mission complete … no NaN/undefined/null text
ok   board shows 5 of 5 missions
ok   after a reload the board still shows 5 of 5
ok   round 1 at 7 of 10 first try does not certify
ok   a failed round offers a new round
ok   round 2 at 8 of 10 first try certifies (saved state; page says Wayfinding Certified)
ok   sign schedule renders from saved work (midsegment 24, slope 1, the written answer, 540° and 360°) with all 4 disclaimers
ok   report renders with the seven slip groups and the written answer block
ok   shape sorter by keyboard: black diamond → square accepted; both symbols “the same families”; diamond → kite refused (rhombus); plaque → trapezoid refused (two pairs)
ok   shape sorter: string 3 (ratings are relative) sits in the same card
ok   trapezoid stretcher: arrow key moves the top 18 → 20 and the midsegment reads 25
ok   grid builder by keyboard: S up to (4, 5) breaks the proof (not a parallelogram), back down restores it
ok   grid builder: string 1 (the network is fictional) sits beside it
ok   diagonal tester by keyboard: the true plaque reads equal diagonals; one inch of skew and it isn’t a rectangle
ok   diagonal tester: the diamond on its point stays a square, stands 18√2 ≈ 25.46 in, top 4 + 1.5√2 ≈ 6.12 ft
ok   corner cutter: x = 5.27 is a regular octagon (area ≈ 268.41 both ways); thirds are not
ok   corner cutter: Page Down moves the corner by 0.5 (6 → 5.5)
ok   loop walker by keyboard: five corners turn 360° and the rider is back facing the start
ok   sliders are at least 44 px tall  (44)
ok   no sideways scroll at 390 px on #board, #quads, #parallelograms, #rectangles, #regular, #angles, #final, #extension, #report  (390 vs 390)
ok   touch targets ≥ 44 px at 390 px on the same nine views
ok   reduced motion: nothing animating after moving a slider  (0)
ok   every input and select in the lab has a label  (0)
ok   every drawing (svg role=img) is labelled  (0)
ok   no console errors besides the git-ignored supabase-config.js 404

67 ok, 0 failed
```

The first runs failed only on the harness's side, and nothing in the lab changed:
- The harness remembered a grid cursor across a page reload.
- Two text checks matched case-sensitively against headings the CSS displays in capitals.

## 6. Incomplete or not verified

- **Signed-in run:** not tested. The browser run used local progress (no Supabase config), so these weren't exercised against the live database: saving answers to Supabase, the XP and badge triggers, and the `wayfinder.final` assessment row. They need the SQL below to be run first. The live-Supabase suites weren't run, as the working rules say.
- **Screen readers:** no real screen reader was used. Labels, `aria-label`s and the spoken notation were checked in the DOM and in the tests only.
- **Printing:** the print layout of the sign schedule was checked through its print CSS, not on paper or in a print preview.
- **Browsers:** only headless Chrome was tested; Safari and Firefox weren't.
- **Teacher pages:** the Unit 4 teacher-curriculum pages were regenerated and now list Wayfinder. The lesson-plan content itself is unchanged, and `lessons-upload` wasn't run.

## 7. Owner actions

1. **Re-run in the Supabase SQL Editor:**
   - `supabase/curriculum.sql` (the 95 question kinds → skills)
   - `supabase/catalog.sql` (the resource row)
   - `supabase/rewards.sql` (the `wayfinder` activity and the `wayfinder.final` assessment)
2. **Sign off the new kit module** `learning-lab/lesson-kit/polygons.js`.
3. **No `lessons-upload` needed:** the teacher pages only gained the Wayfinder listing, and the lesson-plan content is unchanged.
4. **Commit** when you're ready. Nothing has been staged or committed.
5. **Next step:** `review-mathlete-lesson geometry-u4-quadrilaterals-and-polygons` (Gate C).
