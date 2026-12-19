# Halfturn: Design the H6 Rotor

**Mathlete MTB · Geometry · Unit 5: Transformations** · `learning-lab/halfturn/` · the fourth Geometry lab.

Spec: `lesson-specifications/approved/geometry/geometry-u5-transformations.md` (approved 2026-12-04). Implementation report: `lesson-specifications/reports/geometry-u5-transformations-implementation.md`.

## The spec check

- **The spec's A10 script (A10.1)** was run against the kit before coding and again after the build. Both times it exited 0 with "Checks: all 45307 passed".
- **The lab's own tests** (`scripts/test-halfturn.mjs`) recompute the A10 values independently and compare each with the spec's number, written out as a literal. Reflections, quarter turns and dilations are written out again in the test file. Symmetry is counted from the feature positions (bolts, cutouts and slots), not from a formula.
- **No numbers were corrected,** and no question or answer was changed.

## The experience

The student is a junior designer at **Halfturn Components**, a fictional studio drawing the **H6**, a six-bolt disc rotor family.
- **Sizes:** 160, 180 and 203 mm (radii 80, 90 and 101.5).
- **Designs:** the **Classic** has six kite cutouts and order 6 with six mirror lines. The **Sweep** has twelve slanted slots, order 6 with the bolts and no mirror line, so it needs a direction arrow.
- **Drawing conventions:** the hub is at O(0, 0) and 1 unit = 1 mm. Bolts sit on a radius-22 circle, B1(22, 0) and B2(11, 11√3). Turns are counterclockwise unless a question says otherwise.

| # | Route | Lesson | Interactive | Badge |
|---|---|---|---|---|
| 1 | `#translate` | Move the Caliper | **Caliper slide:** pick H6-160, 180 or 203, and front (post mount U(90, 37), L(90, −37)) or rear (pad R(64, −48), sliding along ⟨4/5, −3/5⟩). It shows the move (half the size change), the vector, the rule, the moved bolts and the 74 mm spacing. **Slot mover:** the arrow keys (Shift for 5 mm) or the arrow buttons move the Sweep's slot. The vector, the rule, every corner and every edge's slope update. | Caliper Mover |
| 2 | `#reflect` | The Other Side | **Mirror bench:** a first and a second mirror (the x-axis, y = x, the y-axis, y = −x, or the Classic's 30° line), with presets. It shows the image corners exactly (the 30° line is drawn only), the turn the two mirrors make, and a check against the rotation rule. **Flip the rotor** shows the Sweep from its other side: the slots lean the other way and the arrow points clockwise. | Mirror Checker |
| 3 | `#rotate` | Six Bolts Round | **Turntable:** Classic, Sweep or bolts only. It turns in 30° steps (buttons, or the arrow keys on the drawing), with ghost holes where they started. It shows which features land on a match, the matching turns found so far, the smallest matching turn, and where bolt 1 is. It also steps through Park Tool's star pattern. | Bolt Circle |
| 4 | `#dilate` | One Design, Three Sizes | **Size bench:** H6-160, 180 or 203 dilated from the hub. Choose "bolt circle fixed" (Halfturn's way) or "dilate everything" (bolt 1 lands off the hub's pattern), plus a half-size print. It shows k, the cutout corners, the side (× k), the area (× k²) and the angles (unchanged). | Size Shifter |
| 5 | `#symmetry` | Which Way It Turns | **Pattern designer:** 3–24 slots, symmetric or slanted, bolts on or off, with presets. Lines of symmetry, order (the greatest common factor with the six bolts), smallest turn, and whether it needs an arrow. | Symmetry Setter |

Each lesson follows the framework:
- objectives
- workbench cards (Simple / Advanced), each with "In the Halfturn studio"
- a prediction step that reveals the interactive and a worked example
- guided items rising in difficulty
- a three-question knowledge check
- 24 seeded practice sheets (two kinds per lesson)
- the badge

Lesson 3 links back to Panel Point's 30-60-90 lesson for bolt 2. Lesson 5 ends with the written brief to marketing (`sy-write`), which is saved, shown to the tutor, and printed on the sheet.

**The final, "H6 Design Certified":** ten items, two per lesson, in four rounds of new numbers (A–D, then round 5 repeats A). The pass mark is 8 of 10 right on the first try.

**The artifact** is the one-page H6 design sheet, built only from saved work:
- the two H6-160 drawings
- the sizes and scale factors
- the caliper moves
- the bolt angle and bolt 2
- the Sweep's other side, lines and order
- the student's written explanation
- the four disclaimers

**The report** has accuracy by lesson, slips by the spec's eight A8 groups, the written answer, and buttons to revisit each mission.

## Disclaimers (B6)

The four strings are in `logic/model.js`, word for word with typographic apostrophes:
- **All four:** on the opening and the design sheet.
- **Strings 2 and 3** (not brake setup advice; geometry only): beside the caliper slide.
- **String 2:** beside the star pattern.
- **String 1** (fiction): beside the size bench.

`scripts/check-site.mjs` enforces both the wording and the placement.

## Kit changes (need the owner's sign-off)

- **`lesson-kit/transforms.js` (new):** exact transformation rules on `frac.js`.
  - `translate`, `vectorBetween`, `vectorLength2`
  - `reflect` over the x-axis, the y-axis, y = x and y = −x (any other line throws), plus `reflectX` and `reflectY` over x = a and y = b
  - `rotate` by multiples of 90°, counterclockwise (anything else throws)
  - `dilate` from any centre
  - `LINE_ANGLES` and `composeReflections(a, b) = 2(b − a) mod 360`
  - `gcd`, `rotationalOrder(...counts)` and `smallestTurn(n)`
  - No trigonometry, no eval, no DOM, no lab names.
- **`lesson-kit/validate.js`:** `checkFields(fields, inputs, comboTraps)`. When every field is filled in, readable and not all right, a whole wrong point (`{ values: { x, y }, code, message }`) is named by its misconception. The per-field traps couldn't tell, for example, (90, 47) from (80, 37) apart. With no combos, nothing changes.
- **`lesson-kit/ask.js`:** passes `q.comboTraps` to `checkFields`.
- **`lesson-kit/triangles.js`:** `speakNotation` now reads ⟨a, b⟩ as "the vector a, b", " → " as " goes to ", and A′ as "A prime", for screen readers.

## Decisions within the spec

- **`sy-write` is written work, not a graded kind,** as in Wayfinder (`qp-why`). That gives **100 tracked kinds** (80 lesson, 10 practice, 10 final), not the spec's 101.
- **Points are typed as x and y (or a and b for vectors),** as the approval note says. Exact forms such as 11√3, 9√5 and 9/8 are accepted as typed.
- **Drawings are rendered with floating-point trigonometry** (turning the cutouts round the rotor) in `components/labs.js` only. No answer, model value or sheet value reads a drawn position; check-site and the tests both enforce this.
- **The Classic's 30° mirror line** has no simple coordinate rule, so the mirror bench draws its images and labels them "drawn only".

## Setup SQL

Re-run in the Supabase SQL Editor: `supabase/curriculum.sql` (the 100 `halfturn:*` question kinds and their skills), `supabase/catalog.sql` (the activity), and `supabase/rewards.sql` (the `halfturn` lab row and `halfturn.final`).

## Files

- `learning-lab/halfturn/`
  - `index.html`, `main.js`, `halfturn.js`
  - `logic/`: `model.js`, `questions.js`, `workbench.js`
  - `components/`: `labs.js`, `sheet.js`
  - `styles/halfturn.css`
- **Kit:** `transforms.js` (new), plus changes to `validate.js`, `ask.js` and `triangles.js`.
- **Wiring:** `content/classes/activities.mjs`, `supabase/rewards.sql`, `scripts/check-site.mjs`, `curriculum/mtb-research/used-concepts.md`.
- **Tests:** `scripts/test-halfturn.mjs` (59 checks).

## Naming (2026-12-18)

Display names changed to the curriculum's own (owner rule: labs take the unit title, lessons the topic names). Ids, routes, question ids and the gameId are unchanged.

- Lab: Halfturn → **Transformations**
- Lessons (and their badges): Move the Caliper (Caliper Mover) → **Translations**; The Other Side (Mirror Checker) → **Reflections**; Six Bolts Round (Bolt Circle) → **Rotations**; One Design, Three Sizes (Size Shifter) → **Dilations**; Which Way It Turns (Symmetry Setter) → **Symmetry**
- Final: H6 Design Certified → **Unit 5 Final**
- Printable report: H6 design sheet → **Unit 5 Report**
- The Unit 3 recap link now reads "Triangles, 30-60-90 triangles" (was "Panel Point, …").
- Kept as story: Halfturn Components (the fictional studio, so "Can Halfturn drop the arrow?", the Halfturn H badge and the 'Halfturn Symbols' font name stay), the H6 rotor family, "Design the H6 Rotor" opening tagline.
