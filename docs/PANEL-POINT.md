# Panel Point: Lay Out a Trail Bridge

**Mathlete MTB · Geometry · Unit 3: Triangles** · `learning-lab/panel-point/` · the second Geometry lab.

Spec: `lesson-specifications/approved/geometry/geometry-u3-triangles.md` (approved 2026-12-03). Implementation report: `lesson-specifications/reports/geometry-u3-triangles-implementation.md`. Review: `lesson-specifications/reports/geometry-u3-triangles-review.md` (fixes F1–F9 applied 2026-12-04, with the spec revised to match).

## The spec check

Before coding, the spec's A10 script (A10.1) was run against the kit: exit 0, "Practice combinations checked: 414 … Checks: all passed". The lab's own tests (`scripts/test-panel-point.mjs`) recompute every A10 value independently and compare each with the spec's number, written out as a literal. These cover all 78 lesson answers, the model's values and the four final rounds. No numbers were corrected and no question or answer was changed.

## The experience

The student joins the **Fernback Trail Crew** (fictional) and lays out one side truss of the **Fernback Creek bridge** on the Ridgeback Loop (also fictional). The truss:
- 64 ft span, 8 panels of 8 ft, 6 ft deep, so every diagonal is 10 ft
- 4 ft deck, railing 54 in above the deck
- a 1:16 scale model, and 3 ft outriggers with 45° braces

The span, width and railing height follow the U.S. Forest Service figures in the brief (F3–F6). The truss layout itself is a classroom model.

| # | Route | Lesson | Interactive | Badge |
|---|---|---|---|---|
| 1 | `#classify` | The Cut List | **Triangle builder:** three member sliders (2–16 ft) and five presets: 6-8-10, Warren 8-8-8, shallow 10-10-16, 4-5-9, 3-4-8. It shows whether the members meet (the triangle inequality, with the gap drawn when they don't) and classifies the triangle by sides and by angles, using the exact longest² test, not the picture | Cut List Checker |
| 2 | `#angles` | Reading the Angles | **Angle reader:** four triangles (end panel, Warren, shallow Warren, outrigger). Put the "?" on any interior or exterior angle and the equation solving for it is shown | Angle Reader |
| 3 | `#congruence` | Matching Panels | **Panel matcher:** push a hinged panel with no diagonal and it leans; add the diagonal and it's rigid. Then tick the parts known equal in three pairs of triangles (the mirror pair can be flipped over and slid onto the left-end panel, step by step), and the matcher names SSS, SAS, ASA, AAS or HL, or says "not enough" (SSA and AAA explained). Written response `tg-why` | Panel Matcher |
| 4 | `#similar` | The Scale Model | **Scale bench:** 1:8, 1:12, 1:16 and 1:24, with the railing toggle. Shadows: the post's shadow slider and a 33 ft tree, with equal height ÷ shadow ratios | Scale Modeler |
| 5 | `#pythagoras` | Sizing the Diagonals | **Squaring tape:** two legs and a measured diagonal, compared exactly (c² against a² + b²), with presets 6-8-10, 6-8-9.8, 6-8-10.4 and 9-12-15. Below it, a turning 8 × 4 × 6 deck box shows the floor diagonal 4√5 and the space diagonal 2√29 | Diagonal Sizer |
| 6 | `#special` | Special Panels | **Layout switcher:** the crew's panel, a Warren panel (depth 4√3) and a 45° panel (diagonal 8√2), side by side with a table | Special Panel Pro |

Each lesson follows the framework:
- objectives
- workbench cards (Simple / Advanced); the cards that use Unit 1 (angle sum, exterior angles, similar triangles) link to Drawing Board
- a prediction step and a worked example
- guided questions and a three-question knowledge check
- a seeded "new numbers" practice sheet: 24 per lesson, with new triangles, angles, known parts, scales, legs and panels each time

Finishing all six lessons unlocks the **Truss Layout Certification**. It has 12 items, 2 per lesson, covering 16 of the 18 skills; the spec keeps two skills to the lessons only. There are four rounds, A–D, each a different fictional truss inside F3's span ranges. It passes at **10 of 12 right on the first try**.

The extension is the printable **Fernback Creek bridge layout sheet**. It is built only from the student's saved answers:
- the truss
- the end panel's angles and exterior angle
- the facts that prove the panels match, and their `tg-why` text
- the railing cut, the 1:16 model sizes, the Warren height and the 45° diagonal

It carries all four disclaimers.

Where it's listed:
- **MTB:** first on the six Geometry Unit 3 topic pages (`classes/geometry/<topic>/`), each opening its own lesson
- **Ski:** under "Also in Mountain Biking" on the six Ski ones
- **Exit:** back to the page the student came from, or else to Triangle Classification

It replaces nothing.

## Kit changes (all generic; the kit names no lab)

- **`lesson-kit/triangles.js` (new):** exact triangle facts on `frac.js`, with no trigonometry and no eval:
  - `sqrtExact`, `surdText`, `scaleSurd`, `isWhole`
  - classification: `bySides`, `byAnglesSq`, `byAngles`, `byAngleMeasures`
  - the triangle inequality: `canForm`, `thirdSideRange`
  - Pythagoras: `hypotenuse`, `legOf`, `spaceDiagonal`
  - special right triangles: `special45`, `special45FromHyp`, `special3060`, `shortFromLong`, `shortFromHyp`
- **`sqrtExact` and `surdText` moved into the kit** from the Enduro Route lab's `logic/rational.js`. That file now re-exports them, so it behaves exactly as before (its 71 checks pass).
- **`lesson-kit/validate.js`:**
  - typed numbers may now be square roots: `8√2`, `√80`, `12/√2`, `sqrt(80)`, `−√4` (a bare `√` or `2√` is unreadable)
  - they may end in `ft`, `feet`, `foot`, `in` or `inches`
  - every other lab's suite still passes
- **`lesson-kit/triangles.js` `speakNotation` and `lesson-kit/ask.js` `q.speak` (review fix F3):** a question may carry `speak`, a function from text to words. ask.js then shows the prompt, options, hints, feedback and solution as written, but hides the symbols from screen readers and gives them the words instead. `speakNotation` reads △U0L0L1 as "triangle U0 L0 L1", ∠T′ as "angle T prime", ≅ as "is congruent to", a spaced ~ or SSS~ as similarity, 8√2 as "8 root 2", ² as "squared" and ↔ as "matches". It's opt-in, because ~ means "is distributed as" in the statistics labs. Without `speak`, ask.js renders exactly as before.

## The drawings

The model is exact (fractions and surds). The drawings use floating point for **placement only**. The end panel's angles are not exact whole numbers (53.13° and 36.87°), so the drawing gives its protractor readings as data: `DRAWN = { L1: 37, U0: 53, shallowBase: 37 }`. They're labelled "drawing" wherever they appear, and the tests check them against the exact angles.

Visual conventions:
- members are solid lines and extension lines are dashed
- equal sides carry ticks, right angles a square and parallel lines arrows, and every caption says the same in words
- each drawing has an `aria-label` and a text description or table
- no figure shows the answer to the question it sits under (an unknown is marked "?")

The lab's own text (worked examples, workbench cards, tiles, tables, notes, the layout sheet) goes through `voice()`, and drawing labels through `speakNotation`, so a screen reader hears the same words as in the questions. The ∠ ≅ ~ √ △ symbols come from a system math font loaded for those characters only ("Panel Symbols"), because Public Sans has none of them.

## Setup SQL

Re-run in the Supabase SQL Editor:
- `supabase/curriculum.sql`: the 104 question kinds → skills
- `supabase/catalog.sql`: the resource row
- `supabase/rewards.sql`: the `panel-point` activity row and the `panel-point.final` assessment

## Files

- **`learning-lab/panel-point/`:**
  - `index.html`
  - `main.js`, the only file that talks to the site
  - `panel-point.js`: the LAB config and the six lesson pages
  - `logic/model.js`: the bridge, the rounds, the notes and the references
  - `logic/questions.js`: the question bank, practice generators and final
  - `logic/workbench.js`
  - `components/labs.js`: the drawings and the six interactives
  - `components/sheet.js`: the opening art and the layout sheet
  - `styles/panel-point.css`, scoped under `.panel`
- It shares the Algebra 1 workbench, prediction, written-response, tutor-panel and report components (`dream-line-project/components/`), and Map the Line's table styles.

## Tests

- **`node scripts/test-panel-point.mjs`, 63 checks:**
  - the kit's triangles.js and the root/unit parser
  - every A10 value, all 78 lesson answers with their exact forms, and the 56 misconception codes
  - every lesson question, and 400 seeded practice sheets per lesson
  - 1,000 sheets of each generator's rules
  - the four final rounds and the final's skill coverage
  - answer-position variety
  - the matcher's criterion logic and the presets
  - the workbench, the disclaimers, the curriculum mapping and rewards.sql
  - the review fixes: tg-ssa's two-triangle numbers, the 33-member count, no dropped angle-sheet traps, q.speak on every question, the spoken words, the wording fixes, the sheet's rounding, the flip and the Drawing Board links
- **`node scripts/check-site.mjs`:**
  - adds the lab to the LABS list
  - the four disclaimers word for word, and where they must appear
  - the six topic pages and the Ski "Also in" listing
  - no trigonometry in the lab's logic or sheet, with the drawing readings kept as data
  - triangles.js in the kit, with the Enduro re-export
  - the kit-coupling check now also forbids "panel-point", "panel point", "fernback" and "ridgeback" in the kit

## References

- U.S. Forest Service: Trail Bridge Catalog (F1), https://www.fs.usda.gov/eng/bridges/
- U.S. Forest Service: Trail Bridge Catalog, Deck Truss (F2), https://www.fs.usda.gov/eng/bridges/types/deck_truss.htm
- U.S. Forest Service: Trail Bridge Catalog, Side Truss (F3), https://www.fs.usda.gov/eng/bridges/types/side_truss.htm
- U.S. Forest Service: A Guide to Fiber-Reinforced Polymer Trail Bridges, 2006 (F4, F5), https://www.fs.usda.gov/eng/pubs/htmlpubs/htm06232824/page04.htm
- U.S. Forest Service: Locating Your Trail Bridge for Longevity, 2010, Appendix B (F6), https://www.fs.usda.gov/t-d/pubs/htmlpubs/htm10232808/page12.htm
- U.S. Bureau of Labor Statistics: Civil Engineers (F7), https://www.bls.gov/ooh/architecture-and-engineering/civil-engineers.htm

## Naming (2026-12-18)

Display names changed to the curriculum's own (owner rule: labs take the unit title, lessons the topic names). Ids, routes, question ids and the gameId are unchanged.

- Lab: Panel Point → **Triangles**
- Lessons (and their badges): The Cut List (Cut List Checker) → **Triangle Classification**; Reading the Angles (Angle Reader) → **Triangle Angle Relationships**; Matching Panels (Panel Matcher) → **Triangle Congruence**; The Scale Model (Scale Modeler) → **Similar Triangles**; Sizing the Diagonals (Diagonal Sizer) → **Pythagorean Theorem**; Special Panels (Special Panel Pro) → **Special Right Triangles**
- Final: Truss Layout Certification → **Unit 3 Final**
- Printable report: Fernback Creek bridge layout sheet → **Unit 3 Report**
- Unit 1 recap links now read "Foundations of Geometry, …" (was "Drawing Board, …").
- Kept as story: the volunteer trail crew, the Fernback Creek bridge, "Lay Out a Trail Bridge" opening tagline, the practice "new … sheet" buttons.
