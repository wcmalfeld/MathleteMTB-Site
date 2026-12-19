# Drawing Board: Draft a Trail Bike

**Mathlete MTB · Geometry · Unit 1: Foundations of Geometry** · `learning-lab/drawing-board/` · the first Geometry lab.

Spec: `lesson-specifications/approved/geometry/geometry-u1-foundations-of-geometry.md` (approved 2026-12-03). Implementation report: `lesson-specifications/reports/geometry-u1-foundations-of-geometry-implementation.md`.

## The spec check

The spec's A10 script (A10.1) was run against the kit before coding: exit 0, all checks pass, all 7,920 practice combinations clean. The lab's own tests (`scripts/test-drawing-board.mjs`) recompute every A10 value independently and compare it with the spec's numbers, written out as literals. No numbers were corrected. One mismatch was raised with the owner before building: `kc-ar-3` solves to a seat angle of 73°, outside the 74–77° range that A5 says the lab uses (73° is still within MBR's "low 70s is good", F4). The owner chose to build it as written.

## The experience

The student is a design intern at Frame Studio (fictional; name confirmed by the owner 2026-12-03), drafting the side-view geometry drawing and the geometry chart for a fictional trail bike, Prototype P1: head angle 65°, seat angle 76°, rear-centre 440 mm, front-centre 800 mm, wheelbase 1240 mm, reach 480 mm, ground trail 100 mm. Stack is drawn but has no value.

| # | Route | Lesson | Interactive | Badge |
|---|---|---|---|---|
| 1 | `#plane` | The Drawing Board | Drawing explorer: tap a figure, or click the drawing and use the arrow keys. Shows its notation, kind, spoken name and meaning. A "3-D view" sketches the frame plane standing on the ground plane, meeting it in g, with the rear axle through R | Plane Reader |
| 2 | `#chart` | The Geometry Chart | Protractor and ruler: the protractor sits on any of eight angles (tap S, B or V in the drawing, the buttons, or ← →), "put 0 on the other ray" (↑ ↓) shows both scales, and the ruler shows any segment of the axle or ground line. Readouts come from the model | Chart Measurer |
| 3 | `#angles` | Slacker by Degrees | Head-angle slider, 63–66° in 0.5° steps (presets 63–66): the steering axis turns, ∠5, ∠6, ∠8 and the angle from vertical update, with both sums shown. Disclaimer 2 sits beside it | Angle Finder |
| 4 | `#parallel` | Parallel Lines, One Steering Axis | Transversal explorer: pick any two of ∠1–∠8 to see the pair's name and relationship. Toggles for the intern's draft (reach line 1° off, so 64° ≠ 65°) and the seat line as a second transversal (76°/104°). Includes an angle table | Parallel Prover |

Each lesson follows the framework: objectives, workbench cards (Simple / Advanced, including a "solve ax + b = c" card), a prediction step, a worked example, guided questions, a three-question knowledge check, and a seeded "new numbers" practice sheet (24 per lesson). Lesson 1's sheet reletters every point of the drawing at random. Lesson 3 adds the written response `ar-why`, saved for the tutor. Finishing all four lessons unlocks the **Frame Drafter Certification**: 12 items, 3 per lesson and one per skill, in four rounds (P2–P5, all fictional). It passes at **10 of 12 right on the first try**. The extension is the printable **P1 geometry chart sheet**. It's built only from the student's saved answers: the drawing, the chart with the wheelbase and trail they computed, the angles they found (with blanks for ∠2 and ∠7, which no question asks), their `pp-prove` reason and their `ar-why` text. It carries disclaimers 1–4.

Where it's listed: first on the four Geometry Unit 1 topic pages (`classes/geometry/<topic>/`), and under "Also in Mountain Biking" on the four Ski ones. It replaces nothing. Exit goes back to the page the student came from (`?from=classes/…`, `ski/classes/…` or `teacher-curriculum/…`), or else to Segments and Angles.

## Kit changes (all generic; the kit names no lab)

- **`lesson-kit/angles.js` (new):** exact angle facts with no trigonometry: `angleKind`, `supplement`, `complement`, `transversalAngles(theta, theta2?)` (∠1–∠8 numbered upper-left, upper-right, lower-left, lower-right at each crossing), `pairName(i, j)`, `pairRule(name)`, and the angle-equation solvers `linearPairX` and `equalX`, all on `frac.js`. Later Geometry labs and the Ski Geometry units can use it.
- **`lesson-kit/ask.js`:** a choice or tick-all option can carry `said`, words a screen reader hears in place of its symbols (↔RF is read as "R F with a double-headed arrow"). Options without it render exactly as before, and every older lab's suite still passes.

## The opening photo

Changed 2026-12-06 at the owner's request. `assets/photos/drawingBoardBlueprint.jpg` (1223 × 719, about 149 KB) sits at the top of the opening screen, above the P1 drawing. It's Colin Reay's CAD geometry drawing of his own full-suspension frame (2021), from his portfolio page "Full Suspension Bike (2021)" (colinreay.org).
- **Rights:** used with Colin Reay's permission (confirmed by the owner, 2026-12-06), and credited by name in the caption. The drawing shows no brand or person.
- **Shown whole:** the kit's hero style crops to 3:2, so `styles/drawing-board.css` keeps the drawing's own shape (1223 / 719, `object-fit: contain`, white behind it). Nothing is cropped.
- **Captioned as real, and kept apart from the lab's numbers:** "A real frame builder's drawing: Colin Reay's geometry for his own full-suspension bike (2021), used with permission. Its numbers are his bike's, not the lab's; the design studio and its P1 bike are fictional."
- **Metadata:** the file carries none (JFIF only).
- **Also at the top of Mission 1** (owner, 2026-12-06): the same figure and caption open `planePage`, just under the mission's title, capped at 760 px wide there (`.board .ms-mission .ms-photo--hero`). Students who come in from a topic page's lesson link skip the opening screen, so this is where they first see it.
- **The earlier photo,** `assets/photos/drawingBoard.webp` (a frame builder in a workshop, licensing never recorded), was replaced and deleted on 2026-12-06, since its licence was never recorded. So was a saved copy of Colin Reay's web page (`bikeBluepring.html`), committed by mistake in c742982.

## The drawing

`logic/model.js` `layout()` places the side view with floating-point trigonometry, **for rendering only**. The wheel radius, the stack's height and the head tube's length are drawing values and are never shown as numbers. No graded answer reads a drawn position. The tests check the drawing agrees with the model where it's labelled (∠PSH 65°, ∠RBT 76°, ∠KBF 45°, ∠BVH 90°, VH 480, QS 100). Parallel lines carry the same arrow mark and the right angle at V carries a square, with words in every caption. The drawing has an `aria-label`, a "Describe the drawing in words" panel and, in Lesson 4, an angle table.

## Setup SQL

Re-run in the Supabase SQL Editor: `supabase/curriculum.sql` (the 83 question kinds → skills), `supabase/catalog.sql` (the resource row, `requires sport.mtb`, `part_of course.geo`) and `supabase/rewards.sql` (the `drawing-board` activity row and the `drawing-board.final` assessment).

## Files

- `learning-lab/drawing-board/`: `index.html`, `main.js` (the only file that talks to the site), `drawing-board.js` (the LAB config and the four lesson pages), `logic/model.js`, `logic/questions.js`, `logic/workbench.js`, `components/labs.js` (the drawing and the four interactives), `components/sheet.js` (the opening art and the chart sheet), `styles/drawing-board.css` (scoped under `.board`).
- It shares the Algebra 1 workbench, prediction, written-response, tutor-panel and report components (`dream-line-project/components/`), and Map the Line's table styles.

## Tests

- `node scripts/test-drawing-board.mjs`: 49 checks covering the kit's angles.js, the model, every A10 value and trap, every lesson question, 400 seeded practice sheets per lesson, all 7,920 chart-sheet combinations, 1,000 sheets of each generator's rules, the four final rounds, the interactives' presets, the disclaimers and the curriculum mapping.
- `node scripts/check-site.mjs` adds the lab to the mission-board LABS list (scope, isolation, load order, shell, practice wiring, no HTML strings, question kinds in curriculum.sql, links, rewards). It also adds the disclaimer and placement checks, the four topic pages and the Ski "Also in" listing, the single studio name, and the kit's angles.js. The kit-coupling check now also forbids "drawing-board", "contour frame" and "prototype p1" in the kit.

## References

- BikeRadar: The ultimate guide to bike geometry and handling (F1, F3, F4, F5, F7), https://www.bikeradar.com/mtb/gear/article/the-ultimate-guide-to-bike-geometry-and-handling-52778/
- MBR: Mountain bike geometry explained in 9 measurements (F2, F6), https://www.mbr.co.uk/how-to-2/tech-advice/mountain-bike-geometry-326498
- Canyon: mountain bike geometry guide (F3), https://www.canyon.com/en-us/blog-content/mountain-bike-news/mountain-bike-geometry/b11012023.html
- U.S. Bureau of Labor Statistics: Industrial Designers (F8), https://www.bls.gov/ooh/arts-and-design/industrial-designers.htm
- U.S. Bureau of Labor Statistics: Mechanical Engineers, https://www.bls.gov/ooh/architecture-and-engineering/mechanical-engineers.htm
- O*NET OnLine: Bicycle Repairers 49-3091.00 (F9), https://www.onetonline.org/link/summary/49-3091.00

## Naming (2026-12-18)

Display names changed to the curriculum's own (owner rule: labs take the unit title, lessons the topic names). Ids, routes, question ids and the gameId are unchanged.

- Lab: Drawing Board → **Foundations of Geometry**
- Lessons (and their badges): The Drawing Board (Plane Reader) → **Points, Lines, and Planes**; The Geometry Chart (Chart Measurer) → **Segments and Angles**; Slacker by Degrees (Angle Finder) → **Angle Relationships**; Parallel Lines, One Steering Axis (Parallel Prover) → **Parallel and Perpendicular Lines**
- Final: Frame Drafter Certification → **Unit 1 Final**
- Printable report: P1 geometry chart sheet → **Unit 1 Report**
- Kept as story: Frame Studio, Prototype P1, "the drawing board" (the studio's board), the practice "new chart sheet" buttons.
