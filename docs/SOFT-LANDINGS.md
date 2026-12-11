# Soft Landings

**Mathlete Ski · Physics · Unit 5: Momentum, Impulse, and Collisions** · `learning-lab/soft-landings/` · built 2026-12-11

The spec is `lesson-specifications/approved/physics/ski-physics-u5-momentum-and-collisions.md` (Gate B 2026-12-11). The research brief is `curriculum/ski-research/ski-physics-u5-momentum-and-collisions.md`. The implementation report is `lesson-specifications/reports/ski-physics-u5-momentum-and-collisions-implementation.md`.

Cinder Peak Terrain Park's crew has just shaped Tabletop 3. Marlo Senn, the crew lead, has three test runs and one question: why was the run that went furthest the one that hurt? The student works as the park's impact analyst. They follow the skier's momentum off the kicker, measure each landing, rebuild a slow bump with the crew's gear sled on the run-out, check that a spin can't change the center of mass's path, and finish with a one-page Landing Report.

## The spec check

The spec's own key script recomputes every A10 value with the kit's `kinematics.js` and `vec.js`: 688 passed, 0 failed. I re-ran it before building and again after. No spec number needed correcting.

The lab's model (`logic/model.js`) builds Tabletop 3 and the three runs on the same kit engines, and `scripts/test-soft-landings.mjs` recomputes it independently. The test also checks the A5 table and every A10 key, and compares every question's skill, level and type with the spec's A7 rows.

## The experience

- **The opening:** the line drawing of Tabletop 3 with the three test runs, the fiction note and the safety note.
- **Mission 1, Momentum:** a momentum bench with takeoff speed 7–13 m/s (slider and typed box), mass 75 or 50 kg, and a toggle that compares a skier with the same momentum. It shows the momentum arrow with its across and up legs, and momentum and kinetic-energy bars with a doubled-speed ghost (× 2 against × 4).
- **Mission 2, The landing:**
  - The landing bench: takeoff speed 7–13 m/s and impact time 0.10–0.40 s (labelled simplified).
  - The drawing shows where the run lands (deck, landing slope or flat). It draws the touchdown velocity split into a dashed arrow along the snow and a solid one into it.
  - An EFH bar shows the 0.5 m research design value (F4) and the 1.5 m figure researchers cite (F9).
  - A force–time triangle shows the average force, with a text description and a table.
  - The EFH note and the model note sit beside the bench.
- **Mission 3, Run-out bump:** a bump table with sticky, springy and push-off bumps in 1-D, and a sticky bump in 2-D (from above). It shows before-and-after momentum arrows, the center of mass, and total momentum and energy bars.
- **Mission 4, The spin check:** a spin strobe (straight air, 360 or grab) whose center-of-mass traces lie on top of each other, and a balance beam for the center of mass.
- **Each mission:**
  - a hook, word for word from A6
  - objectives
  - the safety note
  - predict-first on the bench
  - worked examples
  - the A7 questions
  - a practice sheet
  - one written answer
  - a badge: Momentum Reader, Impact Analyst, Bump Reconstructor or Center Finder
- **The final, Park Impact Analyst:** 12 items, 3 per lesson. A pass is 10 right on the first try, and a failed round offers a new round (4 checked rounds). The calculator steps aside on the final.
- **The Landing Report:** one Letter page in black, filled only from saved answers. It has the jump drawing, the safety and fiction notes, momentum, the landings (with the EFH note), the bump, the spin check, the four written answers and the sources.
- **Answers:** typed quantities carry units. A bare number asks for the unit and isn't counted. A unit of the wrong kind is named, and any unit of the right kind is converted (N·s is accepted for kg·m/s).

## Kit changes

`learning-lab/lesson-kit/quantity.js` gained four new unit kinds:
- mass: kg, g
- momentum: kg·m/s, with N·s as the same kind
- force: N, kN
- energy: J, kJ

Each has its kind words and examples, and displays as kg·m/s, N·s, N or J. `scripts/test-quantity.mjs` covers them, including a check that no unit spelling resolves to two kinds (71/71). The kit names no lab.

## Wiring

- `content/classes/activities.mjs`: the activity, `sport: 'ski'`, at home on `phys1.momentum-and-collisions`. Its stages are momentum, landing, bump and spin, mapped to the unit's skills.
- **Placement:** it is listed first on the four Ski topic pages (`ski/classes/physics/…`), with links to `#momentum`, `#landing`, `#bump` and `#spin`. On the MTB pages it appears under "Also in Skiing". The Ski Physics page no longer shows Unit 5 as "Coming to Mathlete Ski".
- `main.js`: the back link accepts `classes/`, `ski/classes/` and `teacher-curriculum/` and defaults to the Ski momentum topic. The breadcrumb is Mathlete Ski → Courses → Physics.
- `supabase/rewards.sql`: the activity row `('soft-landings', …, 'phys1', 'session', 5, 0, 0)` and the `soft-landings.final` assessment row with the 12 final ids.
- `scripts/check-site.mjs`:
  - the LABS entry
  - the B6 disclaimer strings
  - topic-page placement and links
  - "Also in Skiing" on the MTB pages
  - the catalog's sport
  - the kit-coupling names (soft-landings, Cinder Peak, Marlo Senn, Tabletop 3)
- `scripts/test-sports.mjs`: its "Lift Line is the only Ski lab" checks now cover each Ski lab and its unit.
- `curriculum/ski-research/used-concepts.md`: a Soft Landings row.

## Setup SQL

Re-run in the Supabase SQL Editor: `supabase/curriculum.sql`, `supabase/catalog.sql`, `supabase/rewards.sql`.

## Files and tests

- **The lab (`learning-lab/soft-landings/`):**
  - `index.html`, `main.js`, `soft-landings.js`
  - `logic/model.js`, `logic/questions.js`, `logic/workbench.js`
  - `components/labs.js`, `components/sheet.js`
  - `styles/soft-landings.css`
- **Unit tests:** `node scripts/test-soft-landings.mjs`, 168 checks:
  - the model and the A5 table, plus all 52 A10 number items, with the shown-value keys
  - every item against A7
  - choices, practice pools, final rounds, signs and units, slips, curriculum, rewards, disclaimers, wiring and number display
- **Browser run-through** (scratchpad puppeteer, not a repo dependency): 46/46 checks pass. The run covered:
  - every mission through the page, with wrong and right answers
  - the benches, a reload, and the final failed at 9/12 then passed at 10/12
  - the Landing Report on one printed page (filled, long answers, blank)
  - 390 px width
