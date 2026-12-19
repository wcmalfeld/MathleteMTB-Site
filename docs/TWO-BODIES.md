# Two Bodies

**Mathlete MTB · Physics · Unit 5: Momentum, Impulse, and Collisions** · `learning-lab/two-bodies/` · built 2026-12-11

- **Spec:** `lesson-specifications/approved/physics/physics-u5-momentum-and-collisions.md` (Gate B 2026-12-11).
- **Research brief:** `curriculum/mtb-research/physics-u5-momentum-and-collisions.md`.
- **Implementation report:** `lesson-specifications/reports/physics-u5-momentum-and-collisions-implementation.md`.

The student is a data analyst at the Larch Hill Ride Lab, which is fictional. The lab's lead is Tamsin Oduya, also fictional (they/them). Two published studies are on the desk:
- a digitized bunny hop over a 33 cm box (Madigan & Barthels, ISBS 1995)
- force-plate landings from three drop heights (Phillips, Kilgas & Jensen, ISBS 2015)

The lab's question: the rider and bike's center of mass rises only 28 cm, so how does the bike clear a 33 cm box?

Four lessons treat rider and bike as two bodies:
1. their momentum
2. the landing
3. the pull between them
4. their center of mass

The student finishes with a one-page Hop Report.

## The spec check

- **The spec's own key script (A10.1):** copied from the spec unchanged. It builds the model on the kit's `kinematics.js` and `vec.js` and applies `quantity.js`'s windows. Result: 783 passed, 0 failed, both before building and after.
- **No spec number needed correcting.**
- **The lab's model** (`logic/model.js`) computes every value; nothing is typed in.
- **The unit tests** (`scripts/test-two-bodies.mjs`):
  - recompute the model with their own formulas on `kinematics.js` and `vec.js`
  - read A10.2 (the script's printed output) straight from the spec
  - compare the recomputed values, the spec's values and the lab's values with one another

## The experience

- **The opening:** a side-on line drawing of the test rider and bike rolling toward the 33 cm box, with the center of mass marked. Beside it sit the fiction note and the "study, not a guide" note.
- **Lesson 1, Two Momenta** (`#momentum`):
  - **Facts and notes:** the hop facts (F1–F8) with the "what they measured" note.
  - **The momentum bench:**
    - Controls: rider 50–90 kg, bike 10–16 kg, speed 3–7 m/s and a 0–40 N·s pull on the carts, each a slider with a typed box.
    - It draws a momentum arrow for the rider, the bike and the pair, to scale.
    - After the pull, it draws the two bodies' momentum bars (equal and opposite) and kinetic-energy bars (unequal). None of them carries a number.
    - Presets: the test pair at 4.6 m/s, and the 30 N·s pull.
  - **Predict first:** who gets more kinetic energy?
- **Lesson 2, Drop Test** (`#landing`):
  - **Mass first (Addendum 1, I1):** the study's mass question (weight ÷ g) sits on the first card, right after the landing workbench, before any item that uses 90.3 kg.
  - **Facts and notes:** the drop study (F9–F14) with the "what they measured" note, and the test bike's 130 mm travel (F15) beside the bikes' note.
  - **The drop bench:**
    - Controls: 29 / 48 / 67 cm, a stop time of 0.05–0.20 s (step 0.01) and flat / 25° downslope.
    - It draws the drop and the touchdown velocity split into a dashed "along the ground: kept" arrow and a solid "into the ground: stopped" arrow.
    - Below that is a `plot.js` force–time triangle of area Δp + W·Δt, with the study's measured peak as a labelled dashed line (F11) and the weight dotted.
    - It shows no Δp, force or v⊥ value. The graph's table gives the triangle's corners in words.
  - **Static figures:** the triangle trace for `im-area` (6800 N over 0.11 s) and the 25° slope drawing for `im-perp`, showing only the given values.
  - **Predict first:** how much bigger is the 67 cm peak?
- **Lesson 3, Push and Pull** (`#pull`):
  - **The pull table:**
    - Modes: carts (from rest) / in the air (both rising at 2.35 m/s) / 2-D.
    - It draws a before-and-after strip of momentum arrows from each stage's center-of-mass dot, with the dot's velocity. In carts mode it draws the two carts instead (bike on the left, rider on the right), with the arrows pointing towards each other and the center-of-mass dot between them (Addendum 1, B1).
    - It draws total-momentum bars that stay level and kinetic-energy bars that rise after a pull and fall after a catch, with no numbers.
    - Presets: the cart pull (2.0 m/s), the in-air pull and catch (bike to 5.0 m/s), and the 2-D push.
  - **Static figure:** the 2-D velocities for `co-2d-x`, without the rider's result.
  - **Predict first:** does the body rise faster, slower or the same?
- **Lesson 4, Clear the Box** (`#box`):
  - **The hop strobe:**
    - A balance beam carries the two masses at their center-of-mass heights; the balance point moves with them, with no number.
    - The strobe is drawn on one vertical scale. It has a center-of-mass dot every 0.04 s on one parabola, and the rider and bike every 0.08 s, so the figures don't overlap.
    - With "Tuck", the bike rises relative to the dot, the legs bend and the body dips, and the wheels clear the box ("✓"). With "No tuck" they hit it ("✕").
    - It shows no heights or times.
  - **Predict first:** can the wheels get higher than the center of mass's rise?
  - **Card order (Addendum 1, I1):** the center of mass in the air (workbench + peak time, upward speed, rise), then the hop strobe (predict, then clear-the-box, tuck and in-air questions, then the written answer), so no answer appears before its question.
  - **Careers:** a card linking the BLS bioengineers and mechanical engineers profiles.
- **Each lesson:**
  - the A6 hook, word for word
  - objectives
  - the "study, not a guide" note
  - the units note
  - workbench cards (simple and advanced)
  - worked examples (A6)
  - every A7 question
  - a knowledge check and a practice sheet
  - one written answer
  - a badge: Momentum Mapper, Impact Reader, Pull Reconstructor or Box Clearer
- **Every bench:**
  - states its model line beside it
  - draws a "+" direction arrow (the plots have labelled axes instead)
  - is static (nothing animates)
- **The final, Two-Body Analyst:**
  - 12 items, 3 per lesson, covering 12 of the 13 skills (all but interaction-time, as A9 says).
  - A pass is 10 right on the first try. A failed round offers the next of four.
- **The Hop Report:** one Letter page in black, filled only from saved answers (nothing is recalculated):
  - the tucked strobe and the question, with notes 1 and 5
  - two momenta
  - the landing, with notes 3 and 4
  - push and pull
  - clearing the box
  - the four written answers
  - careers and sources
- **Answers:**
  - Typed quantities carry units (kg·m/s or N·s, N or kN, J or kJ, m/s, m, s, kg, °).
  - A bare number asks for the unit and isn't counted. A unit of the wrong kind is named.
  - Velocities carry their sign: −0.32 m/s is right for `co-recoil`, and +0.32 m/s gets the sign message.
  - Ratios are plain numbers.

## Kit changes

None. The lab uses these kit modules as they are: `missions.js`, `ask.js`, `quantity.js`, `kinematics.js`, `vec.js`, `plot.js`, `controls.js` and `dom.js`. It also reuses the Dream Line workbench, predict, tutor and report components.

**Deviation from B2:** the momentum and kinetic-energy bars are drawn by the lab, not by `energybars.js`. That chart always prints each bar's value, and B3 forbids numbers on the benches. The spec also forbids kit changes, so the lab draws its own unnumbered bars.

## Wiring

- **`content/classes/activities.mjs`:**
  - The `TWO_BODIES` map and the activity. It is MTB, so it has no `sport` field.
  - Its home is `phys1.momentum-and-collisions`, and its stages are `#momentum`, `#landing`, `#pull` and `#box`.
  - Every one of the 88 question kinds is mapped to its skills (13 in all).
- **Placement:**
  - It is listed first on the four MTB Physics Unit 5 topic pages.
  - It appears under "Also in Mountain Biking" on the four Ski ones.
  - Soft Landings stays first on the Ski pages and is under "Also in Skiing" on the MTB ones.
- **`main.js`:**
  - The back link accepts `classes/`, `ski/classes/` and `teacher-curriculum/`, and defaults to Momentum and Impulse.
  - The breadcrumb is Courses → Physics → Momentum and Impulse → Two Bodies.
- **`supabase/rewards.sql`:**
  - the activity row `('two-bodies', 'Two Bodies', 'lab', 'phys1', 'session', 5, 0, 0)`
  - the `two-bodies.final` assessment row with the 12 final ids
- **`scripts/check-site.mjs`:**
  - the LABS entry
  - the five B6 disclaimers, word for word, and their placements
  - a check that no bench prints an answer
  - the four topic-page links, listed first
  - "Also in Mountain Biking" on the Ski pages
  - the model on `kinematics.js` and `vec.js`
  - the kit-coupling names (two-bodies, Larch Hill, Tamsin Oduya, Hop Report)
- **`curriculum/mtb-research/used-concepts.md`:** a "rider and bike as two bodies" row.

## Setup SQL

Re-run these in the Supabase SQL Editor:
- `supabase/curriculum.sql`
- `supabase/catalog.sql`
- `supabase/rewards.sql`

## Files and tests

- **The lab (`learning-lab/two-bodies/`):**
  - `index.html`, `main.js`, `two-bodies.js`
  - `logic/model.js`, `logic/questions.js`, `logic/workbench.js`
  - `components/labs.js`, `components/sheet.js`
  - `styles/two-bodies.css`
- **Unit tests: `node scripts/test-two-bodies.mjs`, 73 checks:**
  - the model, recomputed and compared with A10.2 and the lab
  - all 54 lesson number items against A10.2 (answer, unit, skill and traps)
  - every item against its A7 row, and the choices
  - every practice sheet (324 / 13 / 100 / 180 / 180) against the recomputed spaces
  - the four final rounds against A10.2
  - worked examples and predictions
  - B7's units and signs
  - slips and A8, curriculum, rewards, disclaimers, no bench numbers and wiring
  - the 9 review fixes of Addendum 1 (B1 wording and drawing, I1 order, a/an, labels, hints)
- **Browser run-through:** scratchpad puppeteer, not a repo dependency. It covered:
  - every lesson with wrong answers first, then every answer right
  - badges, a reload, the final failed at 9/12 and then passed at 10/12 on a new round
  - the Hop Report and the session report
  - 390 px width (no sideways scroll, labelled controls, 44 px targets)
  - keyboard focus on the drop bench
  - the Hop Report printed to one Letter page

## Naming (2026-12-18)

Owner rule: labs take their unit's title, lessons their topic's name, and badges, finals and reports plain names. Display text only; every id, route, question id, gameId and storage key is unchanged.

- Lab: Two Bodies → **Momentum, Impulse, and Collisions** (Physics Unit 5)
- Lessons (badge = lesson name): Two Momenta (Momentum Mapper) → Momentum and Impulse; Drop Test (Impact Reader) → Impact Time and Force; Push and Pull (Pull Reconstructor) → Conservation of Momentum; Clear the Box (Box Clearer) → Center of Mass
- Final: Two-Body Analyst → Unit 5 Final
- Report: Hop Report → Unit 5 Report
