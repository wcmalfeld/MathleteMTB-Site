# Lift Line: Plan the Summit Express

**Mathlete Ski · Algebra 1 · Unit 3: Linear Relationships** · `learning-lab/lift-line/` · the first Mathlete Ski course lab (the multi-sport pilot, Step 5).

Spec: `lesson-specifications/approved/algebra-1/ski-algebra-1-u3-linear-relationships.md` (approved 2026-11-29). Implementation report: `lesson-specifications/reports/ski-algebra-1-u3-linear-relationships-implementation.md`.

## The spec check

The spec's A10 script (A10.1) was run against the kit before coding: exit 0, all checks pass. The lab's own tests (`scripts/test-lift-line.mjs`) recompute every A10 value independently and compare with the spec's numbers written out as literals. No spec corrections were needed.

## The experience

The student is the junior lift planner at Ptarmigan Ridge (fictional), presenting a new detachable quad chairlift, the Summit Express (fictional: 250 m rise over 600 m across, 650 m of cable, 5.2 m/s, 2,400 riders an hour), to the mountain operations team.

| # | Route | Lesson | Interactive | Badge |
|---|---|---|---|---|
| 1 | `#map` | Read the Mountain Map | Map reader (cursor by keys or tap, live coordinates and quadrant); profile reader with a 50 / 100 m-per-square toggle | Map Reader |
| 2 | `#towers` | Survey the Towers | Plotting the survey (the kit's new `points` question); "show the ground" toggle | Tower Surveyor |
| 3 | `#grade` | How Steep Is the Line? | Slope triangle (two point pickers, presets, rise, run, fraction, decimal, grade); real-lift comparison chart with a table | Grade Checker |
| 4 | `#signs` | Up, Down, Flat, Straight Up | Sorting board (radio group per segment, with the rise ÷ run working) | Slope Sorter |
| 5 | `#speed` | Constant Cable Speed | Ride: time slider 0–125 s, chair on the profile, live table, d–t and E–t graphs, a fictional "real ride" slowdown table | Cable Pacer |
| 6 | `#capacity` | Riders per Minute | Capacity planner: minutes slider, riders and chairs, R–m graph; real lifts' published capacities as a table | Capacity Planner |

Each lesson follows the framework: objectives, workbench cards (Simple / Advanced), a prediction step, a worked example, guided questions, a three-question knowledge check, and a seeded "new numbers" practice sheet (24 sheets per lesson). Finishing all six unlocks the **Lift Planner Certification**: 12 items, 2 per lesson, in four rounds (Cirque Quad, Ridge Six, Bowl Express, Summit Spur, all fictional). It passes at **10 of 12 right on the first try**. The extension is the printable **Summit Express proposal**, built only from the student's saved answers, with disclaimers 1–3.

Where it's listed: first on the six Ski Unit 3 topic pages (`ski/classes/algebra-1/<topic>/`), and under "Also in Skiing" on the MTB ones. Map the Line stays the MTB lab for the unit, unchanged.

## Kit changes (all generic; the kit names no lab)

- **`lesson-kit/line.js` (new):** exact slope helpers on `frac.js`: `slopeBetween`, `slopeKind`, `gradePercent`, `tableRate`, `proportionalK`, `quadrant`.
- **`lesson-kit/points.js` (new) and the `points` type in `ask.js`:** plot ordered pairs on a grid.
  - The cursor snaps to a lattice (half a gridline).
  - Pointer: tap to place or remove a point. Keyboard: arrow keys move the cursor (Shift: one gridline), and Enter places or removes a point.
  - Every move and every placed point is announced, and the placed points are listed as text.
  - Answers are checked against the model's coordinates, never pixels.
- **`validate.js` `checkMulti(options, chosen, setTraps)`:** optional exact-set traps ("ticked A and B" → `sign-meaning`), so the tick-all questions name the spec's misconceptions. Without `setTraps`, the behaviour is unchanged.
- **`missions.js`:**
  - `brand` sets the logo's second word ("Ski"; the default stays "MTB").
  - `final.firstTry` makes the pass mark count only answers right on the first attempt (spec A9). Labs without it are unchanged.
- **`missions.css`:** styles for the points grid.
- **Shared Algebra 1 workbench (`dream-line-project/components/labs.js`):** an optional `contextLabel` replaces "In your park:" (Lift Line: "On the Summit Express:"). The Dream Line labs are unchanged.

## Setup SQL (run in the Supabase SQL Editor)

Re-run `supabase/curriculum.sql` (the `lift-line:*` question kinds → skills), `supabase/catalog.sql` (the `lift-line` resource, which requires `sport.ski`) and `supabase/rewards.sql` (the `lift-line` activity row and the `lift-line.final` assessment).

## Files

`index.html`, `main.js` (the only file that talks to the site; the `?from=` rule accepts `ski/classes/…`, `classes/…` and `teacher-curriculum/…`), `lift-line.js` (config and lesson pages), `logic/model.js` (the model, map, towers, segments, real lifts F1–F5, rounds, practice generators, disclaimers), `logic/questions.js` (every question, kinds, misconceptions), `logic/workbench.js`, `components/labs.js` (interactives), `components/proposal.js` (opening art and proposal), `styles/lift-line.css` (scoped under `.lift`).

## Tests

- `node scripts/test-lift-line.mjs`: 54 checks.
  - The kit helpers.
  - Every A10 value, every lesson key and named trap.
  - 400 seeded practice sheets per lesson through the kit's own checkers, plus 1,000 sheets per generator against the rules.
  - All four final rounds.
  - Presets, the disclaimers and the curriculum mapping.
- `node scripts/check-site.mjs` adds Lift Line to the mission-lab list (scoped CSS, site independence, kinds in `curriculum.sql`, rewards rows), plus checks for:
  - the five B6 disclaimers and where they appear
  - the Ski listing and Unit 3 no longer marked "Coming to Mathlete Ski"
  - "Also in Skiing" on the MTB pages, with Map the Line still first
  - `sport.ski` in the catalog
  - the new kit modules
- `scripts/test-sports.mjs`: four checks that described the pre-pilot state ("Ski has no activities yet") now describe the pilot.

## Naming (2026-12-18)

Display names now follow the curriculum (owner rule: labs take their unit's title, lessons their topic's). Ids, routes, question ids and storage keys are unchanged.

- Lab: Lift Line (Plan the Summit Express) → **Linear Relationships** (Mathlete Ski, Algebra 1 Unit 3)
- Lessons: Read the Mountain Map → Coordinate Plane; Survey the Towers → Graphing Ordered Pairs; How Steep Is the Line? → Slope and Rate of Change; Up, Down, Flat, Straight Up → Positive and Negative Slope; Constant Cable Speed → Linear Relationships; Riders per Minute → Proportional Relationships
- Badges: Map Reader, Tower Surveyor, Grade Checker, Slope Sorter, Cable Pacer, Capacity Planner → the lesson's topic name
- Final: Lift Planner Certification → **Unit 3 Final** ("Lift Planner Certified" → "Unit 3 Final passed")
- Report: Summit Express proposal → **Unit 3 Report** (sheet heading "Unit 3 Report: the Summit Express")
- Kept as story: Ptarmigan Ridge, the Summit Express, the junior lift planner role, and lesson text about "your proposal" to mountain operations.
