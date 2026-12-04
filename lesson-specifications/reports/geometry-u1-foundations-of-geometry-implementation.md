---
slug: geometry-u1-foundations-of-geometry
stage: implementation
status: complete
previous: lesson-specifications/approved/geometry/geometry-u1-foundations-of-geometry.md
---

# Implementation report: Drawing Board: Draft a Trail Bike

**Mathlete MTB · Geometry · Unit 1: Foundations of Geometry** · `learning-lab/drawing-board/` · built 2026-12-03. Build write-up: `docs/DRAWING-BOARD.md`.

## 1. Gate check

- The spec is at `lesson-specifications/approved/geometry/geometry-u1-foundations-of-geometry.md`, `status: approved`, approved on 2026-12-03. The note reads: "Approved in chat: “Spec approved: geometry-u1-foundations-of-geometry” (authoring decisions kept as drafted: one bike, Prototype P1; working studio name; no stack value; lesson-kit/angles.js proposed)".
- No implementation report existed for this slug.
- The spec was read in full: yes.

## 2. Spec verification (before coding)

The spec's own script (A10.1) was extracted to the scratchpad and run from the repository root against the current kit:

```
$ node drawing-board-keys.mjs "$PWD"
… (every value printed; see A10) …
Practice combinations checked: 7920

Checks: all passed
exit 0
```

The final rounds' equations and traps were also checked by hand, and `scripts/test-drawing-board.mjs` recomputes every value below independently, with the kit's `frac.js` and the new `angles.js`:

| Spec item | Spec value | Recomputed | Command / method | OK? |
|---|---|---|---|---|
| Wheelbase RF, PS | 1240, 1340 | 1240, 1340 | test §2 | ✓ |
| RB ÷ RF | 1100/31 % ≈ 35.48 → 35.5 | 1100/31, 35.5 | test §2 | ✓ |
| ∠1–∠8 | 65, 115, 115, 65, 65, 115, 115, 65 | same | `transversalAngles(65)` | ✓ |
| ∠HSG, from vertical, seat from vertical | 115, 25, 14 | 115, 25, 14 | `supplement`, `complement` | ✓ |
| ∠TBF, ∠TBK, ∠RBK; 76 + 59 + 45 | 104, 59, 135; 180 | same | test §2 | ✓ |
| Lesson answers (54 graded items) | A10 table | all match | test §3 (KEY literals) | ✓ |
| Lesson traps | A10 table | all present, none equal its answer, each reaches its code | test §3–4 | ✓ |
| `sa-algebra`, `sa-angle-algebra` | x = 200, RB 440; x = 13, ∠TBK 59 | same; traps 248, 296, 200; 104/7, 117/7, 13 | `linearPairX` | ✓ |
| `ar-linear-eq`, `ar-comp-eq`, `ar-vert-eq`, `kc-ar-3` | 20/65, 20/25, 20/65, 18/73 | same; traps −5, 35/4; 85/2; 85/3; 36 | `linearPairX`, `equalX` | ✓ |
| `ar-slacken` | 233/2 = 116.5 (trap 113.5) | 116.5 (trap 113.5) | `supplement(63.5)` | ✓ |
| `pp-converse-eq` | 30 (trap 40/3) | 30 (trap 40/3) | `linearPairX`, `equalX` | ✓ |
| Tick-all sets | {RBF, PQS, HKS}; {↔PQ, ↔QS, ↔PS}; {(1,5), (4,5), (3,6), (2,7)} | same | `collinear`, `pairRule(pairName)` | ✓ |
| Final rounds A–D | A10 table (chart, 12 keys, traps) | every value, key and trap matches | test §6 | ✓ |
| Rounds inside the brief's ranges | head 63–66, seat 74–77, rc 430–450, fc 780–820, wb < 1300, trail 92–106 | all inside | test §6 | ✓ |
| Chart-sheet combinations | 7,920, all whole-number | 7,920, 0 failures | test §5 | ✓ |

**Corrections found, and how they were raised with the owner:** no numbers were wrong. One inconsistency was raised before building. `kc-ar-3` solves to a seat angle of **73°**, but A5 says the seat angles used anywhere in the lab are 74–77°. (73° is still within MBR's "an angle in the low 70s is good", F4, so no fact is wrong.) Asked in chat, the owner chose **"Build as written"**. The question is unchanged. A5's range sentence could be reworded at review ("74–77° for the bikes; knowledge checks may use other low-70s values").

## 3. What was built

A four-lesson lab on the kit's mission shell. The student is a design intern at Contour Frame Studio (fictional, a working name, set once as `STUDIO` in `logic/model.js`), drafting Prototype P1's side-view drawing and geometry chart.

- **Lesson 1, The Drawing Board (`#plane`):** the drawing explorer (tap a figure, or arrow keys in the drawing; Previous/Next and one-of-each-kind buttons) and the 3-D view (the frame plane on the ground plane, meeting in g, with the rear axle through R). It has 13 graded questions, and its practice sheet reletters the drawing at random.
- **Lesson 2, The Geometry Chart (`#chart`):** segment addition. The protractor and ruler work by tapping S, B or V, by buttons for eight angles, or by ← → to step and ↑ ↓ to put 0 on the other ray. Both scales are shown, and the scale with 0 on the first ray is highlighted. The ruler covers six segments of ℓ and g. Then angle addition at B. 14 graded questions.
- **Lesson 3, Slacker by Degrees (`#angles`):** supplements and complements, then the head-angle slider (63–66° in 0.5° steps, presets 63–66) with disclaimer 2 beside it. Then vertical angles and angle equations, and the written response `ar-why`, saved for the tutor. 12 graded questions.
- **Lesson 4, Parallel Lines, One Steering Axis (`#parallel`):** angle pairs and proving r ∥ g. The transversal explorer offers any two of ∠1–∠8, the intern's draft (1° off), the seat line as a second transversal, and an angle table. Then perpendicular lines. 15 graded questions.
- **Each lesson** has objectives, workbench cards, a prediction step, a worked example, a knowledge check, a 24-sheet seeded practice set and a badge (Plane Reader, Chart Measurer, Angle Finder, Parallel Prover).
- **The final, Frame Drafter Certification:** 12 items, one per skill, in rounds A–D (P2–P5). It passes at 10 of 12 right on the first try (`final.firstTry`, as Lift Line).
- **The extension, the P1 geometry chart sheet:** printable and built only from saved answers. ∠2 and ∠7 are left as blanks to fill in, because no question asks for them and the sheet mustn't recalculate. It carries disclaimers 1–4.
- **The report:** accuracy by lesson, slips in the six B4 groups, the written work, and buttons to revisit each mission.

**Decisions within the spec's latitude:**

- **`ar-why`** is the shared written-response component, the way Lift Line saves written work. It's saved for the tutor and printed on the chart sheet. It isn't a graded question kind and isn't needed for the badge (B4 lists every A7 id as a question kind; written answers aren't sent as attempts in any lab).
- **The badges** need every graded question, the knowledge check and the current practice sheet, the same rule as the other labs.
- **Lesson question → skill mapping:** each lesson question maps to one or two skills of its own lesson. A7 doesn't list them per question.
- **The final's `f-transversal`** for round D asks ∠2 with ∠5 given. That pair has no name (∠2 is vertical to ∠3). The hint says so, and the trap is `pair-supp-wrong`, as A10 lists.
- **The intern's draft** says the lines "meet, off the page" without a distance. A distance would be a length computed from an angle, which B8 rules out.
- **The drawing's values** (rendering only): wheel radius 300, head tube about 91 mm, stack height from P1's head angle. The fork is drawn from K to the axle, and the steering axis is a separate dashed line (A4 ignores offset).
- **Notation:** ↔RF, →BR and R̅B̅ (a combining overline) appear on screen. Through the kit's new `said`, screen readers hear "R F with a double-headed arrow", "B R with a single arrow" and "R B with a bar over it" (B5).
- **Look:** the MTB palette under `.board`, with the shared Dream Line and Map the Line styles loaded the way Lift Line loads them.

**Kit changes, planned before writing (B2):**

1. **`lesson-kit/angles.js` (new),** as the spec proposed and the approval note kept. It holds `angleKind`, `supplement`, `complement`, `transversalAngles`, `pairName`, `pairRule`, `linearPairX` and `equalX`. It's exact, with no trigonometry and no lab names. **The owner's sign-off on keeping it in the kit is requested here (B2).**
2. **`lesson-kit/ask.js`:** an optional `said` on choice and tick-all options gives screen readers words for notation symbols. Options without it render exactly as before.

Both pass check-site's kit-independence check, which now also forbids "drawing-board", "drawing board", "contour frame" and "prototype p1" in the kit.

## 4. Every file created or modified

| File | New / modified | Why |
|---|---|---|
| `learning-lab/drawing-board/index.html` | new | The page; loads the kit, shell, shared and lab styles, then the module |
| `learning-lab/drawing-board/main.js` | new | Site connection: progress, `?from=` back link (classes, ski/classes, teacher-curriculum), breadcrumb |
| `learning-lab/drawing-board/drawing-board.js` | new | LAB config, the four lesson pages, final, extension, report |
| `learning-lab/drawing-board/logic/model.js` | new | P1, disclaimers, figures, render-only layout, rounds, seeded sheets, refs |
| `learning-lab/drawing-board/logic/questions.js` | new | Every A7 question, practice generators, final rounds, A8 codes, slip groups |
| `learning-lab/drawing-board/logic/workbench.js` | new | Math Workbench cards |
| `learning-lab/drawing-board/components/labs.js` | new | The drawing, explorer, 3-D sketch, protractor and ruler, slider, transversal explorer |
| `learning-lab/drawing-board/components/sheet.js` | new | Opening art, P1 geometry chart sheet |
| `learning-lab/drawing-board/styles/drawing-board.css` | new | Lab styles under `.board` |
| `learning-lab/lesson-kit/angles.js` | new | Kit angle facts (see §3) |
| `learning-lab/lesson-kit/ask.js` | modified | Optional `said` for options (see §3) |
| `content/classes/activities.mjs` | modified | The `drawing-board` activity (MTB, home `geo.segments-and-angles`, 12 skills, 4 stages, tracking) |
| `supabase/rewards.sql` | modified | `drawing-board` activity row (lab, `geo`, session) and `drawing-board.final` |
| `scripts/check-site.mjs` | modified | LABS entry; disclaimer, placement, topic → lesson, Ski "Also in", studio-name and angles.js checks; kit-coupling list |
| `scripts/test-drawing-board.mjs` | new | The lab's unit tests (49 checks) |
| `curriculum/mtb-research/used-concepts.md` | modified | Row for frame geometry; "bike fit and frame geometry" candidate narrowed to "bike fit" |
| `docs/DRAWING-BOARD.md` | new | Build write-up |
| `lesson-specifications/reports/geometry-u1-foundations-of-geometry-implementation.md` | new | This report |

**Generated** (by `build-classes.mjs`, `build-catalog.mjs`, `build-teacher-curriculum.mjs`, `build-knowledge-base.mjs`):

- `classes/geometry/{points-lines-and-planes, segments-and-angles, angle-relationships, parallel-and-perpendicular-lines}/index.html`
- `ski/classes/geometry/` (the same four topics). This folder is untracked as a whole from the earlier multi-sport work, so it doesn't show in `git diff`.
- `index.html` (the Geometry card: "2 learning activities")
- `supabase/curriculum.sql`, `supabase/catalog.sql`
- `teacher-curriculum/geometry/index.html`
- `curriculum/course-map/geometry.md`, `curriculum/lesson-library/index.md`, `curriculum/mtb-research/sources.md`

Note: the working tree already had many uncommitted changes before this build, some in the same files (`check-site.mjs`, `curriculum.sql`, the course maps). Only the changes listed above are this build's.

## 5. Checks run (actual output)

| Check | Command | Result (pasted) |
|---|---|---|
| Spec script | `node drawing-board-keys.mjs "$PWD"` | `Practice combinations checked: 7920` · `Checks: all passed` · exit 0 |
| Lab unit tests | `node scripts/test-drawing-board.mjs` | `49/49 checks passed.` (full list below) |
| Site checks | `node scripts/check-site.mjs` | `490/490 checks passed.` (baseline before the build: `475/475 checks passed.`) |
| Offline unit suites | every `scripts/test-*.mjs` except the 7 live-Supabase ones | all 26 exit 0 (list below) |
| Browser run-through | headless Chrome via `puppeteer-core` in the scratchpad (not a repo dependency), site served locally | Passed; log below |
| Screenshots reviewed | opening, explorer, 3-D view, protractor, slider, intern's draft, certification, chart sheet, report, 390 px views | Reviewed. Fixed what they showed: angle numbers overlapping H, Q, S and U; a crowded protractor; small drawing text at 390 px |

`node scripts/test-drawing-board.mjs -v`:

```
PASS  angles.js: angleKind gives acute, right, obtuse, straight, reflex and none
PASS  angles.js: supplement and complement are exact, and keep Frac in as Frac out
PASS  angles.js: transversalAngles(65) = 65, 115, 115, 65, 65, 115, 115, 65 (A5 numbering); a second angle sets ∠5–∠8
PASS  angles.js: pairName names every spec pair (A5) both ways round, and calls the rest none
PASS  angles.js: with parallel lines, every congruent pair is equal and every supplementary pair sums to 180 (θ = 63…66, 76)
PASS  angles.js: linearPairX and equalX solve exactly (8x + 20 = 180 → 20; 3x + 5 = 5x + 15 → −5; 4x − 15 = 2x + 25 → 20), null with no single solution
PASS  The kit doesn’t mention this lab
PASS  Prototype P1: head 65°, seat 76°, rear-centre 440, front-centre 800, trail 100, down tube 45° (drawing value), reach 480
PASS  RF = 440 + 800 = 1240; PS = 1340; RB ÷ RF = 1100/31 % ≈ 35.48 → 35.5
PASS  ∠1–∠8 = 65, 115, 115, 65, 65, 115, 115, 65; ∠HSG 115; from vertical 25; seat from vertical 14
PASS  At B: ∠TBF 104, ∠TBK 59, ∠RBK 135, and 76 + 59 + 45 = 180
PASS  Every P1 chart number sits inside the brief’s ranges (A9: head F2, seat F4, rear-centre and front-centre F6, wheelbase under 1,300, trail F7)
PASS  The figures: R, B, F collinear; P, Q, S collinear; H, K, S collinear; R, B, H not; every point named once (A5)
PASS  The drawing agrees with the model (rendering only): ∠PSH 65°, ∠RBT 76°, ∠KBF 45°, ∠BVH 90°, H on the reach line at VH = 480, QS = 100, P and Q below R and F
PASS  The head tube has positive length across the slider (63–66°): K sits below H
PASS  Every one of the spec’s 54 graded lesson questions has the A10 answer
PASS  The lab has exactly the spec’s graded lesson questions (A7, with ar-why as the written response), no more
PASS  Every numeric trap the spec lists (A10) is in the lab, and no others
PASS  Field traps (A10): sa-algebra x 248, 296 and RB 200; sa-angle-algebra x 104/7, 117/7 and 13; ar-linear-eq −5, 35/4 and 20; ar-comp-eq 85/2 and 20; ar-vert-eq 85/3 and 20; kc-ar-3 x 36
PASS  Tick-all sets (A10): pl-collinear {RBF, PQS, HKS}; kc-pl-1 {↔PQ, ↔QS, ↔PS}; pp-congruent {(1,5), (4,5), (3,6), (2,7)}; each names its wrong option and every “missed one” set
PASS  Notation options carry words for screen readers (B5): ↔RF is “R F with a double-headed arrow”
PASS  The misconception list is exactly the spec’s 36 codes (A8)
PASS  Every A8 code is in one of the report’s slip groups (B4)
PASS  All 54 lesson questions are well-formed, accept their own answer, every trap is reached with its code, and every code is in A8
PASS  Practice: 400 seeded sheets per lesson (1600 sheets), every question well-formed and accepting its own answer
PASS  Practice ids don’t collide with lesson or final ids, and every lesson has a set of 24
PASS  Final: all 12 items in all four rounds are well-formed, accept their own answer, and no trap equals it
PASS  Final: pass mark 10 of 12 on the first try; 12 items, three per lesson, one per skill; round 5 repeats round 1
PASS  All 7,920 chart-sheet combinations give whole-number answers with the wheelbase under 1,300 mm (A6, A10)
PASS  1,000 seeded sheets of each kind keep the rules: chart numbers inside the ranges, angle equations with a whole x landing on the head angle, a same-side x that makes r ∥ g, a named pair, and unique random letters with three collinear sets and one not
PASS  Relettered drawing sheets: every “collinear” option is checked against the original drawing
PASS  Final rounds A–D (P2–P5): every A10 value, every key and every named trap, all inside the brief’s ranges
PASS  Protractor presets (B3): the head angle, ∠RBT, ∠TBK, ∠BVH, with readouts 65, 76, 59, 90 from the model; the other scale is 180 − the reading
PASS  Protractor readouts agree with the drawing (rendering only) for every angle it measures
PASS  Ruler lengths come from the model: RB 440, BF 800, RF 1240, PQ 1240, QS 100, PS 1340
PASS  Head-angle slider presets 63, 64, 65, 66 (F2’s range) and every 0.5° step keeps ∠5 + ∠6 = 180 and from-vertical + ∠5 = 90
PASS  Transversal presets (4, 5), (1, 5), (3, 5) are alternate interior, corresponding and same-side interior; the intern’s draft makes ∠1 = 64 and ∠5 = 65
PASS  The seat line as a second transversal: ∠RBT and the angle at Z are alternate interior, both 76; its pair 76/104
PASS  The explorer lists every figure kind in A5 (points, lines, segments, rays, planes) with an accessible name
PASS  Every workbench card has its simple and advanced parts
PASS  The four B6 disclaimer strings are the model’s, word for word
PASS  The studio’s working name appears once (A1), as STUDIO
PASS  Activity: an MTB lab at learning-lab/drawing-board/, home Segments and Angles, gameId drawing-board, replaces nothing
PASS  All 12 of the unit’s skills are practised and tracked
PASS  Every question kind (lesson, practice, final) is mapped to skills
PASS  Each lesson’s questions practise only that lesson’s skills, and each final item exactly its one skill
PASS  Mission routes (B1): #plane #chart #angles #parallel, one per topic
PASS  Badges (A6): Plane Reader, Chart Measurer, Angle Finder, Parallel Prover
PASS  Question ids are lowercase and unique across lessons, practice and the final

49/49 checks passed.
```

(The first run failed 2 of these checks and found a real bug: `Frac.of(3, 2)` ignores its second argument, so `ar-slacken` gave 118 instead of 116.5. It was fixed with `new Frac(3, 2)` before any of the output above.)

`node scripts/check-site.mjs`, the new and Drawing Board lines:

```
PASS  Drawing Board styles are all scoped under .board, braces balanced
PASS  Drawing Board module doesn’t depend on the site (only its page connects it)
PASS  Drawing Board page loads progress tracking in order, then the kit and mission-shell styles, then its own, then the module
PASS  Drawing Board runs on the shared mission shell
PASS  Drawing Board practice sets are wired the way the shell expects
PASS  Drawing Board never builds HTML from strings
PASS  Drawing Board question kinds are registered in supabase/curriculum.sql (83)  (lab: 83 | sql: 83)
PASS  Drawing Board is linked from its home topic and a related one
PASS  Drawing Board earns lab XP on certification, and its final counts as an assessment
PASS  Drawing Board carries its four disclaimers word for word (fiction and ranges, not fit advice, the drawing is a model, no affiliation)
PASS  Drawing Board shows the disclaimers where the spec says: all four on the opening and the chart sheet, string 2 beside the Lesson 3 slider, string 3 in Lessons 1 and 2
PASS  Each Geometry Unit 1 topic page opens Drawing Board at its own lesson, listed first
PASS  Drawing Board is under “Also in Mountain Biking” on the four Ski Geometry Unit 1 topic pages, opening the same lesson
PASS  Drawing Board’s studio name is a working name set in one place (STUDIO), and the lab never computes a length from an angle outside the drawing
PASS  Angle facts live in the kit (lesson-kit/angles.js), exact and with no eval, and Drawing Board uses them
PASS  Lesson kit doesn’t depend on the site or on any one lesson
…
490/490 checks passed.
```

(The first full run after wiring gave `489/490`: `FAIL Teacher Curriculum pages and lessons.json are up to date (teacher-curriculum/geometry/index.html)`. It passed after running `node scripts/build-teacher-curriculum.mjs`.)

Offline unit suites:

```
test-berm-lab exit=0 :: 67/67 passed
test-bike-park-blueprint-lab exit=0 :: 66/66 checks passed.
test-carve-lab exit=0 :: 83/83 passed
test-drawing-board exit=0 :: 49/49 checks passed.
test-dream-line-goes-pro exit=0 :: 64/64 checks passed.
test-dream-line-project exit=0 :: 64/64 checks passed.
test-enduro-route-lab exit=0 :: 71/71 checks passed.
test-frame-the-line exit=0 :: 59/59 checks passed.
test-intro-to-physics exit=0 :: 80/80 passed
test-jump-lab exit=0 :: 42/42 passed
test-lift-line exit=0 :: 54/54 checks passed.
test-map-the-line exit=0 :: 44/44 checks passed.
test-newtons-laws exit=0 :: 92/92 passed
test-project-evolve exit=0 :: 46/46 checks passed.
test-pump-track-architect exit=0 :: 36/36 checks passed.
test-pump-track-lab exit=0 :: 48/48 checks passed.
test-race-day-workshop exit=0 :: 92/92 checks passed.
test-race-intelligence-lab exit=0 :: 54/54 checks passed.
test-ride-systems-lab exit=0 :: 70/70 checks passed.
test-slope-lab exit=0 :: 161/161 passed
test-split-report exit=0 :: 42/42 checks passed.
test-sports exit=0 :: 53 passed, 0 failed
test-suspension-systems-lab exit=0 :: 48/48 checks passed.
test-trail-dynamics-lab exit=0 :: 49/49 checks passed.
test-uplift exit=0 :: 54/54 checks passed.
test-wrap-lab exit=0 :: 43/43 checks passed.
```

Not run, as `CLAUDE.md` directs: test-access, test-coaching, test-organizations, test-progress, test-library, test-rewards, test-teacher-curriculum (live Supabase).

**Browser run-through.** I worked through it as a student, starting from the MTB topic page. Every mission had some answers wrong first, and every prediction was locked in. The page was reloaded after Mission 1. The explorer, protractor and slider were used by keyboard, and the protractor by tapping vertices. The intern's draft was toggled. The final had two items wrong first. Then the chart sheet and report, then every route at 390 px:

```
topic page link: learning-lab/drawing-board/?from=classes%2Fgeometry%2Fpoints-lines-and-planes%2F#plane
opened route: #plane | h1: The Drawing Board
opening disclaimers shown: 4
exit link: ../../classes/geometry/points-lines-and-planes/
#plane: answered 18, not right: none | ✓ Mission 1 complete.
explorer keyboard:  ↔RF (line ℓ) → ↔VH (line r)
3-D view shown: true
after reload, mission 1 status: ✓ Mission 1 complete. | meter: 1/4 missions
#chart: answered 18, not right: none | ✓ Mission 2 complete.
protractor keyboard →  ∠RBT (the seat angle)
protractor flipped scale tile: Scale at 0 on ray BT
#angles: answered 16, not right: none | ✓ Mission 3 complete.
slider after two ArrowLeft: 64 | ∠5 + ∠6 = 64 + 116 = 180 ; angle from vertical + ∠5 = 26 + 64 = 90
advice note beside slider: true
#parallel: answered 19, not right: none | ✓ Mission 4 complete.
intern draft verdict: In the intern’s draft r isn’t parallel to the ground: ∠4 = 64° and ∠5 = 65°, so the pair isn’t equal. Not parallel: extended far enough, r a
∠1, ∠5 in draft: In the intern’s draft r isn’t parallel to the ground: ∠1 = 64° and ∠5 = 65°, so the pair isn’t equal. Not parallel: extended far enough, r and g meet, off the p
board final card: Unlocked · 0 of 12
final: f-name:right f-intersect:right f-postulate:right f-segment:right f-classify:right f-angle-add:right f-supp:right f-vertical:right f-eq:right f-transversal:right f-parallel:right f-perp:right
score: 10 / 12 | certified: true
chart sheet: wheelbase/trail rows: Wheelbase RF1240your answer, Mission 2 | Ground trail QS100your answer, Mission 2 | disclaimers: 4 | ar-why shown: true
report slip groups: Naming, intersections and postulates slips, Segments slips, Angle measure slips, Angle relationships slips, Transversals slips, Perpendiculars slips, …
390px: start: width 390 | board: width 390 | plane: width 390 | chart: width 390 | angles: width 390 | parallel: width 390 | final: width 390 | extension: width 390 | report: width 390
tap B: ∠RBT (the seat angle) | tap B again: ∠TBK | tap V: ∠BVH (stack meets reach) | tap S: ∠PSH (the head angle) | errors: 0
console errors: 404 http://localhost:8765/js/supabase-config.js?v=7 (×5, and the matching "Failed to load resource" lines)
```

The "answered" counts include the wrong first tries. The only console errors are the 404s for `js/supabase-config.js`, which is generated at deploy and isn't in the repository, so the page ran signed out, as intended. At 390 px, no element in the lab (buttons, segmented controls, the slider) was under 44 px tall.

## 6. Incomplete or not verified

- **Protractor dragging (B3: "drag/rotate, or arrow keys").** The protractor moves by tapping a vertex (S, B, V), by buttons for all eight angles, or by ← →, and ↑ ↓ (or a button) puts 0 on the other ray. **Free drag-to-rotate isn't built.** The readout comes from the model either way, but this falls short of B3's wording, so the reviewer should decide whether the tap alternative is enough.
- **The ruler** is a segmented control (six segments), not a draggable tool.
- **`ar-why`** isn't a recorded question kind and isn't needed for the Angle Finder badge (see §3). If the owner wants written work to count toward the badge, that's a small change.
- **Screen readers weren't tested.** The run used pointer and keyboard events in headless Chrome. No screen reader (VoiceOver, NVDA) was used, so the spoken notation (`said`) and the live regions are verified only as text in the DOM.
- **Reduced motion:** nothing in the lab animates (the slider redraws without a transition), so there was nothing to switch off. It wasn't tested with the OS setting on.
- **The drawing at 390 px** keeps its proportions, and its letters were enlarged for narrow screens. It's still a small figure on a phone, but the text description and the angle table carry the same information.
- **The spec's A5 range sentence vs `kc-ar-3` (73°)** was built as written, by the owner's decision (§2).

## 7. Owner actions

1. **Re-run in the Supabase SQL Editor:** `supabase/curriculum.sql` (the 83 `drawing-board:` question kinds → skills), `supabase/catalog.sql` (the `drawing-board` resource, `requires sport.mtb`, `part_of course.geo`) and `supabase/rewards.sql` (the activity row and `drawing-board.final`).
2. **Sign off `lesson-kit/angles.js` as a kit module** (B2), and the `said` addition to `ask.js`.
3. **Decide:** is tap / buttons / keys enough for the protractor, or should drag-to-rotate be added (§6)? Optionally, reword A5's seat-range sentence for `kc-ar-3`.
4. **Confirm or replace the working studio name** "Contour Frame Studio" (one constant, `STUDIO` in `logic/model.js`). It hasn't been checked against real brands (brief §11 Q2).
5. **Commit** when ready. Nothing has been staged or committed.
6. **Next step:** `review-mathlete-lesson` for `geometry-u1-foundations-of-geometry`.
