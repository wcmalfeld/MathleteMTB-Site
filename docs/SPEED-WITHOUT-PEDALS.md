# Speed Without Pedals

**Mathlete MTB · Physics · Unit 4: Work, Energy, and Power** · `learning-lab/speed-without-pedals/` · built 2026-12-11

The spec is `lesson-specifications/approved/physics/physics-u4-work-energy-and-power.md` (Gate B 2026-12-11). The research brief is `curriculum/mtb-research/physics-u4-work-energy-and-power.md`. The implementation report is `lesson-specifications/reports/physics-u4-work-energy-and-power-implementation.md`.

Kettle Creek Bike Park's crew is opening Line 2, a fictional dirt pump track. Jules Arden (fictional; they/them), the crew lead, wants a board at the entrance that answers the question every new rider asks: how do you go fast with no pedaling and no hill? The student is the track analyst. They follow the crew's test rider through four lessons: the forces on one roller, the energy the rider carries, the ledger along the whole line, and the climb back up. They finish with a one-page Energy Ledger.

## The spec check

The spec's own key script (A10.1) recomputes every A10 value with g from the kit's `kinematics.js` and the windows from `quantity.js`: 1028 passed, 0 failed. I ran it before building and again after the kit changes. No spec number needed correcting.

The lab's model (`logic/model.js`) builds Line 2 and its ledger, coasting and pumping. `scripts/test-speed-without-pedals.mjs` recomputes the model and every key independently; it is seeded from the A10.1 script.

## The experience

- **The opening:** a side-on line drawing of Line 2 (the start deck, ten rollers, the climb trail), the fiction note and the physics-not-riding note.
- **Mission 1, Forces on a Roller:**
  - The work bench: force 0–1000 N, distance 0–30 m and angle 0–180°, each a slider with a typed box.
  - It draws the force and motion arrows on a roller, with the F cos θ "shadow" dashed. It shows W with its sign in symbols and words.
  - Presets: rolling resistance (15.68 N, 10 m, 180°), the normal force (784 N, 90°), gravity up the face and down the back, and the 60 N push at 25°.
- **Mission 2, Energy on the Line:**
  - The energy bench: the rider's position along two rollers, speed 0–12 m/s, the zero level (valley, deck or crest), the roller height (0.5 m or the UCI's 0.8 m), and spring compression 0–40 mm.
  - It shows KE, GPE and spring bars with values, and the zero line on the drawing.
- **Mission 3, The Ledger:**
  - The Line 2 ledger: coast or pump, entry speed 4–8 m/s, C_rr 0.010–0.030 (0.02 marked as about the measured off-road value, F13), valley and crest pushes 400–1500 N, and a stroke of 0.10–0.40 m.
  - Step through the rollers with buttons, or with the arrow keys on the focused stepper; Run plays them through (static under reduced motion).
  - At each roller it shows an `energybars.js` chart (before; work in from the legs; work out to rolling resistance → heat; after), "heat so far", "legs so far", and "stalls on roller n" where a crest can't be reached. A table of every roller is the text alternative.
  - Presets: coast at 6.0 m/s (stalls on roller 9), pump 150 J (speeds up every roller), and break-even (125.44 J per roller: 1092 N, 700 N, 0.32 m).
  - The pumping note sits beside the bench.
- **Mission 4, The Climb:**
  - The climb bench: rider 45–100 kg, bike 8–20 kg, power 50–400 W, climb 10–150 m, efficiency 15–25%.
  - It shows the climbing rate, time, W/kg, food energy, and a W/kg bar with the 3.6 W/kg line labelled "a race average from one study (F9)".
  - Presets: the test rider, Riders A and B, and the XCO lap's 101 m climb (F9).
  - The careers card links to the BLS Occupational Outlook Handbook.
- **Each mission:**
  - the hook, word for word from A6
  - objectives
  - the physics note
  - predict-first on the bench
  - worked examples
  - the A7 questions
  - a knowledge check and a practice sheet
  - one written answer
  - a badge: Work Spotter, Energy Counter, Ledger Keeper or Watt Reader
- **Every bench** states its model beside it (the model line and the model note).
- **The final, Line 2 Energy Analyst:** 16 items (3, 3, 4 and 6 per lesson), covering all 14 skills. A pass is 13 right on the first try, and a failed round offers a new one (4 checked rounds). `f-wk-sign` is a positive / negative / zero choice whose situation changes each round.
- **The Energy Ledger:** one Letter page in black, filled only from saved answers (nothing is recalculated). It has:
  - Line 2 with the F2 rule line
  - the fiction and physics notes
  - four blocks (forces, energies, the ledger with the pumping note, the climb)
  - the four written answers
  - the sources
- **Answers:**
  - Typed quantities carry units: J, kJ, N, m/s, s, W, kW, W/kg, N/m, N/mm.
  - A bare number asks for the unit and isn't counted. A unit of the wrong kind is named, and any unit of the right kind is converted.
  - Work and energy changes carry their sign.
  - Percents are number boxes with a visible "%".

## Kit changes

- **`lesson-kit/quantity.js`:**
  - Three new kinds:
    - power: W, kW, watt, watts
    - power per mass: W/kg
    - stiffness: N/m, N/mm (× 1000), kN/m (× 1000)
    - Each has its kind words and examples.
  - Thousands typed with spaces ("70 000 N/m", including thin and no-break spaces) now parse.
  - `quantityText` no longer shows e-notation from 1000 up (1631.35 J showed as "1.63e+3 J"; it is now "1630 J").
  - After review (2026-12-11): newton-metres (N·m, N m, Nm) read as energy and J/s as power, since the workbench teaches 1 J = 1 N·m and 1 W = 1 J/s. MJ and minutes (min, minutes) convert too.
  - `scripts/test-quantity.mjs` covers all of it, including a check that no unit spelling resolves to two kinds, and that N·m stays apart from N, N/m and N·s (102/102).
- **`lesson-kit/energybars.js` (new):**
  - A pure `ledger()`: totals, solving the KE after, a balance check, negative GPE allowed, and a negative work amount refused.
  - `barGroups()`.
  - `energyChart()` / `energyLedgerChart()`: an SVG bar chart through `dom.js`, with signed values, a zero line, a screen-reader description and a table alternative. Work in and work out differ by position, title and outline (solid or dashed), not by colour.
  - Its own test file, `scripts/test-energybars.mjs` (22/22).
- **`lesson-kit/lesson-kit.css`:** `.ls-eb-*` styles for the charts, with 44 px summaries and a print rule.

The kit names no lab; check-site enforces this.

## Wiring

- **`content/classes/activities.mjs`:** the activity (MTB, so no `sport` field), at home on `phys1.conservation-of-energy`. Its four stages are `#work`, `#energy`, `#ledger` and `#climb`, and every question kind is mapped to its skills.
- **Placement:**
  - It is listed first on the four MTB Physics Unit 4 topic pages.
  - It appears under "Also in Mountain Biking" on the four Ski ones.
  - Nothing else was unlisted.
- **`main.js`:** the back link accepts `classes/`, `ski/classes/` and `teacher-curriculum/`, and defaults to Conservation of Energy. The breadcrumb is Courses → Physics → Conservation of Energy.
- **`supabase/rewards.sql`:** the activity row `('speed-without-pedals', …, 'phys1', 'session', 5, 0, 0)` and the `speed-without-pedals.final` assessment row with the 16 final ids.
- **`scripts/check-site.mjs`:**
  - the LABS entry
  - the B6 disclaimer strings and their placements
  - the topic-page links and order
  - "Also in Mountain Biking" on the Ski pages
  - the kit's new units and `energybars.js`
  - the kit-coupling names (speed-without-pedals, Kettle Creek, Jules Arden, Energy Ledger)
- **`curriculum/mtb-research/used-concepts.md`:** a pump-track energy row, and the "Pump tracks and rollers" row now notes the energy angle.

## Setup SQL

Re-run in the Supabase SQL Editor: `supabase/curriculum.sql`, `supabase/catalog.sql`, `supabase/rewards.sql`.

## Files and tests

- **The lab (`learning-lab/speed-without-pedals/`):**
  - `index.html`, `main.js`, `speed-without-pedals.js`
  - `logic/model.js`, `logic/questions.js`, `logic/workbench.js`
  - `components/labs.js`, `components/sheet.js`
  - `styles/speed-without-pedals.css`
- **Unit tests:**
  - `node scripts/test-speed-without-pedals.mjs`, 169 checks:
    - the model, the Line 2 ledger and `ledger()` balance on every roller
    - all 55 A10 number items, with their traps
    - every item against its A7 row
    - choices, every practice sheet against A10.1's spaces, the four final rounds against A10.2's printed values
    - signs and units, slips and A8, curriculum, rewards, disclaimers and wiring
  - `node scripts/test-energybars.mjs`: 22 checks.
  - `node scripts/test-quantity.mjs`: 89 checks.
- **Browser run-through** (scratchpad puppeteer, not a repo dependency). It covered:
  - every route
  - a prediction and its bench on each lesson
  - right and wrong answers, with trap feedback and a unit conversion
  - keyboard stepping on the ledger
  - 390 px width with no sideways scroll
  - the Energy Ledger printed on one Letter page with long answers

  It did not play the final through to its pass mark in the browser; the unit tests cover the final's keys and pass mark.

## Naming (2026-12-18)

Owner rule: labs take their unit's title, lessons their topic's name, and badges, finals and reports plain names. Display text only; every id, route, question id, gameId and storage key is unchanged.

- Lab: Speed Without Pedals → **Work, Energy, and Power** (Physics Unit 4)
- Lessons (badge = lesson name): Forces on a Roller (Work Spotter) → Work and the Work–Energy Theorem; Energy on the Line (Energy Counter) → Forms of Energy; The Ledger (Ledger Keeper) → Conservation of Energy; The Climb (Watt Reader) → Power and Efficiency
- Final: Line 2 Energy Analyst → Unit 4 Final
- Report: Energy Ledger → Unit 4 Report (the "Line 2 ledger" bench keeps its name)
