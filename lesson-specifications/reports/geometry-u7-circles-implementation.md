---
slug: geometry-u7-circles
stage: implementation
status: complete
previous: lesson-specifications/approved/geometry/geometry-u7-circles.md
---

# Implementation report: True Round: The Wheel Bench

> **Renamed 2026-12-06 (owner, at Gate C):** this lab was specified, built and reviewed as **True Round**. It's now **Wheel Bench: Measure Every Circle**, id `wheel-bench`, at `learning-lab/wheel-bench/` (tests `scripts/test-wheel-bench.mjs`, write-up `docs/WHEEL-BENCH.md`). Lesson 5's badge is now **Ledge Line**. The text below keeps the original name; file paths are updated.

## 1. Gate check

- The spec is at `lesson-specifications/approved/geometry/geometry-u7-circles.md`, `status: approved`, approved on 2026-12-06. The note: "Approved in chat: “I approve the True Round spec, go with your recommendations” (…)".
- There was no earlier implementation report for this slug.
- The spec was read in full: yes. That includes Part A (A1–A11) and Part B (B1–B8).

## 2. Spec verification (before coding)

Before any code was written, the spec's own key script (A10.1, `true-round-keys.mjs`) was run from the repository root with the kit's `frac.js`, `polygons.js` and `triangles.js`. The result was `Checks: 459 passed, 0 failed.` After the build, `scripts/test-wheel-bench.mjs` recomputed the values independently, using the new `circles.js` and the A7 and A10 tables written out in the test.

| Spec item | Spec value | Recomputed | Command / method | OK? |
|---|---|---|---|---|
| Tire height | 2.3 in = 58.42 → 58 mm | 58 | `r(2.3 × 25.4)` | ✓ |
| Diameters | 738 and 700 mm | 738, 700 | 622 + 2 × 58; 584 + 2 × 58 | ✓ |
| Circumferences | 738π ≈ 2,318.5; 700π ≈ 2,199.1 | same | `circles.circumference` | ✓ |
| Chart check | 2,326 − 2,318.5 ≈ 7.5 mm (0.3%) | 7.5, 0.3% | float, rounded at the end | ✓ |
| Spoke-hole gap | 11.25°, 61.1 mm on the 622 mm circle | 45/4, 61.1 | `polygons.regularExterior(32)`; 622π ÷ 32 | ✓ |
| Bands | 394.4π ≈ 1,239.0; 372.36π ≈ 1,169.8 cm² | exact Fracs, same | `annulusArea` (36.9, 31.1) and (35, 29.2) | ✓ |
| Quarter band (90° graphic) | ≈ 309.8 cm² | 309.8 | `sectorArea` difference | ✓ |
| Ledge reach, h = 100 | 252.6 and 244.9 mm | 10√638, 100√6 | `edgeReach` (`sqrtExact`) + a coordinate check | ✓ |
| Tangent from P | 120 mm; 20 × 720 = 120² | 120 | `tangentLength(370, 350)`, `secantTangent(20, 720)` | ✓ |
| Rollout | 2,262 → d 720, r 360, tire 49 | same | 2,262 ÷ π | ✓ |
| Loop | 2,070 and 2,180 turns (nearest ten) | same | 4,800,000 ÷ 738π, ÷ 700π | ✓ |
| Rim template | triangle 67.5/67.5/45; quad opposite sums 180; octagon 135° | same | `inscribedAt`, `regularInterior(8)` | ✓ |
| Every lesson number answer (A7) | 67 values (plus 7 choice items, each with exactly one right option) | all match | test-true-round §3 (table and formulas) | ✓ |
| Final rounds A–D (A10 table) | 60 values | all match | test-true-round §5, recomputed from each round's inputs | ✓ |
| Practice spaces | 27, 26, 29, 24, 28, 33, 28, 34, 32, 114 sheets | same sizes; every sheet right by formula | test-true-round §4 | ✓ |

Corrections found: none. The spec's numbers are correct.

## 3. What was built

**True Round** (`learning-lab/wheel-bench/`) is a five-mission lab on the kit's mission shell (`mountMissions`). The student works the wheel bench at a fictional bike shop, Kettle Gap Cycles, for the head mechanic Ari Lindqvist.

- **The lessons:**

  | Route | Lesson | Badge | Tool |
  |---|---|---|---|
  | `#circumference` | What "29" Means | Rollout | rollout bench, with its speed-sensor chart card |
  | `#arcs` | Part of a Turn | Arc Reader | turning wheel (a dial in 11.25° steps) |
  | `#angles` | Angles in the Rim | Template Reader | rim template (hole pickers, the triangle, quadrilateral and octagon) |
  | `#area` | The Sidewall Band | Band Width | graphic planner (a sector dial, the strips view) |
  | `#tangents` | Ground, Wall and Ledge | True Round | ground, wall and ledge scenes |

- **The final,** Wheel Bench Technician: 15 number items in four rounds, passed at 12 of 15 on the first try, calculator-free, with π answers accepted.
- **The extension,** Know Your Wheel: one printable Letter page, both wheels' cards filled from saved answers, plus the written answer, the sources and all five disclaimers.
- **The report:** accuracy by lesson, slips in the seven A8 groups, and the written answer.

**New kit module: `lesson-kit/circles.js`.** As B2 plans, it holds exact circle facts, π multiples as `{ coef: Frac, value }`, arcs and inscribed angles for numbered points, and tangent, chord and secant lengths through `sqrtExact`. It reuses `frac.js`, `triangles.js` and `polygons.js`. It doesn't mention any lab, and check-site enforces that.

**Kit changes:**
- **`validate.js`:**
  - `parseNumber` reads multiples of π (738π, 738 pi, 738*π, π, −π, 45π/2).
  - It strips cm, cm² and sq cm units.
  - A trap may carry its own `tolerance`.
- **`triangles.js` `speakNotation`:** π is read "pi" and ⊥ "is perpendicular to".

**Decisions within the spec's latitude:**
- **Ids:** lab id `true-round`, root class `.tr`, question ids exactly as A7.
- **`ts-write`:** a written response, registered as a kind but not graded. The total is still B4's 100 kinds.
- **The `cf-turns` units trap:** 2.07, with a tolerance of 0.5 so it also catches 2 and 2.1. The spec lists it as 2.
- **Reading ° aloud:** "degrees" is done by the lab's own reader, not the kit (see §6).
- **Reused components:** the shared Algebra 1 workbench, predict, tutor and report components (`dream-line-project/components`), and `controls.js` (`slider`, `segs`). The lab adds a keyboard `dial` (a slider role, with − and + buttons) for the 11.25° and 15° steps.

**Found and fixed during the build:**
- **The area practice sheet's record:** `areaPractice` stored `{ r, ...X }`, so the sector's radius overwrote the circle's. The questions were right; only the record was wrong. It now stores `{ r, sr, t }`.
- **Focus in Lesson 5's scenes:** pressing a wheel button or "Show point P" rebuilt the controls and dropped keyboard focus. The controls are now built only when the scene changes.
- **On the cards:** "11.25 °" lost its stray space, and the print button got space below it.
- **Print:** the page background turns white in print.

## 4. Every file created or modified

| File | New / modified | Why |
|---|---|---|
| `learning-lab/wheel-bench/index.html` | new | the lab page: fonts, kit, shell, shared and lab styles, progress scripts, Lock In, the calculator; a white print background |
| `learning-lab/wheel-bench/main.js` | new | the only site link: answers to `MathleteProgress` as `true-round:<id>`, session end on certification, the back and exit links |
| `learning-lab/wheel-bench/true-round.js` | new | the five lesson pages, the opening, the hooks, and the LAB configuration (missions, final, extension, report) |
| `learning-lab/wheel-bench/logic/model.js` | new | the wheels, the constants, the disclaimers and facts, the sources, the practice spaces and the final rounds A–D |
| `learning-lab/wheel-bench/logic/questions.js` | new | 74 lesson items plus `ts-write`, 10 practice kinds, 15 final items × 4 rounds, the misconceptions, the slip groups, `questionKinds()`, and the lab's reader `say` |
| `learning-lab/wheel-bench/logic/workbench.js` | new | 15 Math Workbench cards |
| `learning-lab/wheel-bench/components/labs.js` | new | the wheel drawing, the dial, and the five interactives |
| `learning-lab/wheel-bench/components/card.js` | new | the opening art and the Know Your Wheel page |
| `learning-lab/wheel-bench/styles/wheel-bench.css` | new | `.tr` styles: the symbol font (π, ⊥, √, ≈ …), the drawings, 44 px targets, the one-page print |
| `learning-lab/lesson-kit/circles.js` | new | the kit's circle rules (B2) |
| `learning-lab/lesson-kit/validate.js` | modified | π forms, cm units, a per-trap tolerance |
| `learning-lab/lesson-kit/triangles.js` | modified | `speakNotation`: π and ⊥ |
| `scripts/test-wheel-bench.mjs` | new | the lab's unit tests (194 checks) |
| `scripts/test-circles.mjs` | new | `circles.js` and `parseNumber` π tests (37 checks) |
| `scripts/check-site.mjs` | modified | the LABS entry, the B6 wording and placement, the five topic pages and Ski "Also in", no trigonometry, `circles.js`, π parsing and speech, the kit-coupling names |
| `content/classes/activities.mjs` | modified | the `true-round` activity, its stages and tracking |
| `supabase/rewards.sql` | modified | the `true-round` activity row and `true-round.final` |
| `curriculum/mtb-research/used-concepts.md` | modified | the wheels-and-tires row; the "not yet used" line updated |
| `docs/WHEEL-BENCH.md` | new | the build write-up |
| `lesson-specifications/reports/geometry-u7-circles-implementation.md` | new | this report |

**Generated** (by `build-classes.mjs`, `build-catalog.mjs`, `build-teacher-curriculum.mjs` and `build-knowledge-base.mjs`):
- the five Geometry Unit 7 topic pages, plus `classes/geometry/index.html`, `classes/index.html` and `classes/geometry/area-of-two-dimensional-figures/index.html` (a "nearby topics" line)
- the five Ski Geometry Unit 7 topic pages and `ski/classes/geometry/index.html`
- the home page's course count (`index.html`) and `teacher-curriculum/geometry/index.html`
- `supabase/curriculum.sql` and `supabase/catalog.sql`
- `curriculum/course-map/geometry.md`, `curriculum/lesson-library/index.md` and `curriculum/mtb-research/sources.md`

The brief and the approved spec (`curriculum/mtb-research/geometry-u7-circles.md` and `lesson-specifications/approved/geometry/geometry-u7-circles.md`) come from the earlier stages and are also uncommitted.

## 5. Checks run (actual output)

| Check | Command | Result (pasted) |
|---|---|---|
| Lab unit tests | `node scripts/test-wheel-bench.mjs` | `194/194 checks passed.` |
| Kit circle tests | `node scripts/test-circles.mjs` | `37 passed, 0 failed.` |
| Spec key script | `node true-round-keys.mjs "$PWD"` (spec A10.1, scratchpad copy) | `Checks: 459 passed, 0 failed.` |
| Site checks | `node scripts/check-site.mjs` | `597/597 checks passed.` |
| Offline unit suites | every `scripts/test-*.mjs` except the seven live-Supabase suites | all exit 0 (below) |
| Browser run-through | `tr-e2e.mjs` (puppeteer-core + local Chrome, scratchpad; static server on :8765) | `81 ok, 0 failed` (below) |
| Screenshots reviewed | opening, Lesson 1 (after a roll), Know Your Wheel (screen and print view), 390 px Lesson 2, the zoomed symbols | looked right; the fixes in §3 came from them |

```
== test-true-round

194/194 checks passed.
exit=0
== test-circles

37 passed, 0 failed.
== keys
Checks: 459 passed, 0 failed.
== check-site
PASS  True Round styles are all scoped under .tr, braces balanced
PASS  True Round module doesn’t depend on the site (only its page connects it)
PASS  True Round page loads progress tracking in order, then the kit and mission-shell styles, then its own, then the module
PASS  True Round runs on the shared mission shell
PASS  True Round practice sets are wired the way the shell expects
PASS  True Round never builds HTML from strings
PASS  True Round question kinds are registered in supabase/curriculum.sql (100)  (lab: 100 | sql: 100)
PASS  True Round is linked from its home topic and a related one
PASS  True Round earns lab XP on certification, and its final counts as an assessment
PASS  True Round carries its five disclaimers word for word (fiction and sources, tires vary, no riding advice, the ledge a geometry case, no affiliation)
PASS  True Round shows the disclaimers where the spec says: all five on the opening and on Know Your Wheel, string 2 beside the rollout bench’s chart card, strings 3 and 4 beside the ledge scene
PASS  Each Geometry Unit 7 topic page opens True Round at its own lesson, listed first
PASS  True Round is under “Also in Mountain Biking” on the five Ski Geometry Unit 7 topic pages, opening the same lesson
PASS  True Round computes every answer from the model: no trigonometry in its logic or cards (degrees only; the drawings use it only to place points)
PASS  Circle rules live in the kit (lesson-kit/circles.js), exact and with no eval, built on frac.js, triangles.js and polygons.js, and True Round uses them
PASS  The kit reads multiples of π as numbers (738π, 738 pi, π/3) and speaks π and ⊥ as words (True Round, spec B2 and B5)
597/597 checks passed.
== suites
test-berm-lab exit=0 :: 67/67 passed
test-bike-park-blueprint-lab exit=0 :: 66/66 checks passed.
test-calculator exit=0 :: 155 passed, 0 failed.
test-carve-lab exit=0 :: 83/83 passed
test-circles exit=0 :: 37 passed, 0 failed.
test-cycle-count exit=0 :: 53 passed, 0 failed.
test-drawing-board exit=0 :: 51/51 checks passed.
test-dream-line-goes-pro exit=0 :: 86/86 checks passed.
test-dream-line-project exit=0 :: 90/90 checks passed.
test-enduro-route-lab exit=0 :: 71/71 checks passed.
test-frame-the-line exit=0 :: 96/96 checks passed.
test-halfturn exit=0 :: 59 passed, 0 failed.
test-intro-to-physics exit=0 :: 80/80 passed
test-jump-lab exit=0 :: 42/42 passed
test-lift-line exit=0 :: 54/54 checks passed.
test-map-the-line exit=0 :: 82/82 checks passed.
test-newtons-laws exit=0 :: 92/92 passed
test-panel-point exit=0 :: 64/64 checks passed.
test-project-evolve exit=0 :: 46/46 checks passed.
test-pump-track-architect exit=0 :: 36/36 checks passed.
test-pump-track-lab exit=0 :: 48/48 checks passed.
test-quad-sheet exit=0 :: 58 passed, 0 failed.
test-race-day-workshop exit=0 :: 92/92 checks passed.
test-race-intelligence-lab exit=0 :: 54/54 checks passed.
test-ride-systems-lab exit=0 :: 70/70 checks passed.
test-slope-lab exit=0 :: 161/161 passed
test-split-report exit=0 :: 42/42 checks passed.
test-sports exit=0 :: 53 passed, 0 failed
test-suspension-systems-lab exit=0 :: 48/48 checks passed.
test-trail-dynamics-lab exit=0 :: 49/49 checks passed.
test-true-round exit=0 :: 194/194 checks passed.
test-uplift exit=0 :: 54/54 checks passed.
test-wayfinder exit=0 :: 66 passed, 0 failed.
test-wrap-lab exit=0 :: 43/43 checks passed.
```

**Browser run-through** (headless Chrome, 1280 × 900 and 390 × 844). Long details are trimmed to "(…)":

```
ok   opening shows all five disclaimers
ok   opening names the shop and the mechanic, and the Lock In and calculator buttons are present
ok   opening has no NaN/undefined/null text
ok   cf-29: 2,317.3 (π as 3.14) gets the pi-rounded feedback  (That’s π as 3.14. Use the π key and round at the end.
ok   cf-29: 1,159.2 (πr) is named  (That’s πr.
ok   cf-29: 738π accepted  (Right.)
ok   cf-27: 2,199 with a comma accepted  (Right, first try.)
ok   ca-inscribed: 90 (inscribed = arc) is named  (That’s the central angle. An inscribed angle is half its arc.
ok   ar-band: “394.4 pi” accepted  (Right, first try.)
ok   #circumference: answered 20 questions through the page (2 wrong first)
ok   #circumference: nothing left unanswered  (0)
ok   #circumference: badge earned  (Lesson complete: ROLLOUT badge earned.)
ok   #circumference: no NaN/undefined/null text
ok   #arcs: answered 15 questions through the page (2 wrong first)
ok   #arcs: nothing left unanswered  (0)
ok   #arcs: badge earned  (Lesson complete: ARC READER badge earned.)
ok   #arcs: no NaN/undefined/null text
ok   #angles: answered 18 questions through the page (2 wrong first)
ok   #angles: nothing left unanswered  (0)
ok   #angles: badge earned  (Lesson complete: TEMPLATE READER badge earned.)
ok   #angles: no NaN/undefined/null text
ok   #area: answered 14 questions through the page (2 wrong first)
ok   #area: nothing left unanswered  (0)
ok   #area: badge earned  (Lesson complete: BAND WIDTH badge earned.)
ok   #area: no NaN/undefined/null text
ok   #tangents: answered 17 questions through the page (2 wrong first)
ok   #tangents: nothing left unanswered  (0)
ok   #tangents: badge earned  (Lesson complete: TRUE ROUND badge earned.)
ok   #tangents: no NaN/undefined/null text
ok   Lesson 1: the tires note beside the rollout bench and its chart card
ok   Lesson 5: the riding and ledge notes beside the ledge scene
ok   board shows 5 of 5 missions  (5/5 missions)
ok   after a reload the board still shows 5 of 5, and the written answer is kept
ok   the calculator is on the board, and steps aside on the final  ({"final":true,"fabHidden":true,"open":false})
ok   round 1 at 11 of 15 first try does not certify  (right 11/15, certified null)
ok   a failed round offers a new round
ok   final round 2: f-cf-c accepts 680π  (Right, first try.)
ok   round 2 at 12 of 15 first try certifies (saved state; page says Wheel Bench Technician)  (right 12/15, certified {"at":"2026-12-06T20:57:51.780Z","round":2,"right":12,"firstTry":12,"total":15})
ok   Know Your Wheel renders from saved work (738, 2,318.5, 7.5, 700, 2,199, 11.25, 61.1, 1,239, 1,170, 310, 253, 245, the written answer) with all 5 disclaimers and the Sources  (One Letter page, built from your saved answers: nothing is recalculated. Print it in black and white.
ok   report renders with the seven slip groups and the written answer
ok   the filled Know Your Wheel prints on one Letter page  (1)
ok   in print, every heading, cell and paragraph is black  (0)
ok   with a long written answer it still prints on one page  (1 pages, 1104 chars)
ok   the blank Know Your Wheel prints on one Letter page  (1)
ok   rollout bench: the 29er is 622 + 2 × 58 = 738 mm, C = 738π ≈ 2,318.5 mm  (…)
ok   rollout bench chart card: 2,326 against 2,318.5, a 7.5 mm (0.3%) difference  (…)
ok   rollout bench: the customer’s rollout preset is 622 + 2 × 49 = 720 mm, 720π ≈ 2,261.9  (…)
ok   turning wheel dial by keyboard: → adds one gap (90 → 101.25°), spoken in degrees, keeps focus  (90 | 101.25 | 101.25 degrees (9 gaps) | tr-dial-knob)
ok   turning wheel: a quarter turn of the 29er rolls 184.5π ≈ 579.6 → 580 mm  (…)
ok   rim template: triangle 0-8-20 → 67.5°, 67.5°, 45° (sum 180°); quad 0-6-14-24 → opposite sums 180°  (…)
ok   rim template: a hole picker moves by keyboard and keeps focus  ([["0",true],["5","SELECT"]])
ok   graphic planner: the 29er’s band 394.4π ≈ 1,239.0 cm², a 90° graphic ≈ 309.8 cm²  (…)
ok   scenes: ledge h = 100 → x ≈ 252.6 on the 29er; the wall makes a 350 mm square; the floor’s radius ⊥ floor  (…)
ok   focus check: no tool button drops keyboard focus to the page after it’s pressed
ok   no sideways scroll at 390 px on the opening  (390 vs 390 )
ok   touch targets ≥ 44 px at 390 px on the opening
ok   no sideways scroll at 390 px on #board  (390 vs 390 )
ok   touch targets ≥ 44 px at 390 px on #board
ok   no sideways scroll at 390 px on #circumference  (390 vs 390 )
ok   touch targets ≥ 44 px at 390 px on #circumference
ok   no sideways scroll at 390 px on #arcs  (390 vs 390 )
ok   touch targets ≥ 44 px at 390 px on #arcs
ok   no sideways scroll at 390 px on #angles  (390 vs 390 )
ok   touch targets ≥ 44 px at 390 px on #angles
ok   no sideways scroll at 390 px on #area  (390 vs 390 )
ok   touch targets ≥ 44 px at 390 px on #area
ok   no sideways scroll at 390 px on #tangents  (390 vs 390 )
ok   touch targets ≥ 44 px at 390 px on #tangents
ok   no sideways scroll at 390 px on #final  (390 vs 390 )
ok   touch targets ≥ 44 px at 390 px on #final
ok   no sideways scroll at 390 px on #extension  (390 vs 390 )
ok   touch targets ≥ 44 px at 390 px on #extension
ok   no sideways scroll at 390 px on #report  (390 vs 390 )
ok   touch targets ≥ 44 px at 390 px on #report
ok   reduced motion: Roll one turn jumps straight to the end with the whole trace drawn  ([true,true])
ok   with motion allowed, the wheel rolls over about 1.6 s and ends rolled  ([true,true])
ok   every input and select in the lab has a label  (0)
ok   every drawing is labelled, and every interactive has a text description  (0 unlabelled, 0 without description)
ok   drawing labels read π as “pi” and ⊥ as words, with no raw π or ⊥
ok   the symbols use the lab’s symbol font first (zoomed screenshot tr-glyphs.png)  ("True Round Symbols", "Public Sans", -apple-system, "system-ui", "Segoe UI", sans-serif)
ok   no console errors besides the git-ignored supabase-config.js 404
81 ok, 0 failed
```

It covered:
- every mission through the page, two wrong answers first
- traps: the 3.14 slip, πr, inscribed = arc
- π forms (738π, "394.4 pi", 680π on the final) and a comma form
- a reload
- the final: round 1 at 11 of 15 (not certified), then round 2 at 12 of 15 (certified)
- the calculator hidden on the final
- Know Your Wheel filled from saved answers
- one-page print three ways (filled, a long written answer of more than 1,000 characters, and blank), in black
- the interactives' values and keyboard use (the dial, the hole picker by typing)
- a focus check on 38 tool buttons
- no sideways scroll and ≥ 44 px targets at 390 px
- reduced motion, labels and descriptions
- the symbol font

## 6. Incomplete or not verified

- **° as "degrees" in the kit (B2 and B5).** Adding it to `speakNotation` broke Panel Point's suite, which expects "45°" unchanged, and B7 requires existing suites to pass unchanged. So the kit doesn't read °. True Round reads it as "degrees" through its own `say` (tested). The owner may want this in the kit later, which would mean updating Panel Point's test.
- **Screen readers were not tested.** The spoken forms were checked as text (aria-labels, `ls-sr` spans and `aria-valuetext`); no real screen reader was run.
- **Real devices were not tested.** Touch and phone width were checked only in headless Chrome at 390 px.
- **The hole pickers' arrow keys.** They are native selects. In headless Chrome on macOS, ↓ opens the menu instead of changing the value, so the run changed the value by typing "hole 5". Arrow keys on a closed select work on Windows and in most browsers.
- **The source links (F1–F6)** were verified at the research stage (2026-12-06) and were not re-opened here.
- **The repeated hook:** each lesson's hook shows in the mission header and again in its first card. That matches Quad Sheet and the other mission-shell labs, so it was left as it is.

## 7. Owner actions

- **Re-run in the Supabase SQL Editor:**
  1. `supabase/curriculum.sql` (the 100 `true-round:*` question kinds and the 15 Geometry Unit 7 skills)
  2. `supabase/catalog.sql`
  3. `supabase/rewards.sql` (the `true-round` activity row and `true-round.final`)
- **Sign off on the kit changes:**
  - the new `circles.js`
  - π answers, cm units and per-trap tolerances in `validate.js`
  - π and ⊥ speech in `speakNotation`
  - and decide whether ° should be read in the kit (§6)
- **Nothing is committed.** Commit when ready, after the review.
- **Next:** `review-mathlete-lesson geometry-u7-circles`.
