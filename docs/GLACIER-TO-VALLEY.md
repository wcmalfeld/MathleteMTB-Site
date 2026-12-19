# Glacier to Valley

**Mathlete MTB · Physics · Unit 8: Fluids, Pressure, and Hydraulics** · `learning-lab/glacier-to-valley/` · built 2026-12-14

- **Spec:** `lesson-specifications/approved/physics/physics-u8-fluids-pressure-and-hydraulics.md` (Gate B 2026-12-14, given in advance on 2026-12-13).
- **Research brief:** `curriculum/mtb-research/physics-u8-fluids-pressure-and-hydraulics.md`.
- **Implementation report:** `lesson-specifications/reports/physics-u8-fluids-pressure-and-hydraulics-implementation.md`.

The student is the team mechanic at Ardoise Racing, which is fictional. Sacha Vidal, the team manager, is fictional too (they/them), and so is Inès, the rider. The race is real: the Megavalanche starts on a glacier at 3,330 m and finishes in the valley at 700 m (F1, F2). It is named only to set the scene, and the lab says it has no connection to the race.

Sacha's question: what happens to every fluid on the bike between the glacier and the valley? That covers the tire's air, the brake's oil, the air outside and the fork's oil. Four lessons answer it, one per Unit 8 topic:

1. **Start Gate** (`#gate`, pressure and density)
2. **The Squeeze** (`#squeeze`, Pascal's principle and hydraulic brakes)
3. **The Lift** (`#lift`, fluid statics, altitude and buoyancy)
4. **The Fork** (`#fork`, fluid flow and damping)

The student finishes with a one-page **Pressure Sheet**.

## The spec check

- **The spec's own key script (A10.1):** extracted from the spec unchanged and run from the repository root with `--show`. Its output is identical to the spec's printed A10.2 (a `diff` showed no differences): `Checks: 1325 passed, 0 failed.`
- **No spec number needed correcting.**
- **The lab's model** (`logic/model.js`) computes every value on the kit's new `fluids.js`, plus `kinematics.js` (g = 9.8) and `quantity.js`. Nothing is typed in. Where a prompt shows a rounded value, its key comes from that shown value (`SHOWN`): for example ρ = 1.15 kg/m³ for the ρgh items.
- **The unit tests** (`scripts/test-glacier-to-valley.mjs`) are in two parts:
  - **Part 1** is the A10.1 script, ported. It recomputes everything with its own formulas.
  - **Part 2** compares that with the lab: the model, `fluids.js`, every item, every practice sheet, every final round and the shown values.

## The experience

- **The opening:** the course drawn side-on from the glacier to the valley, with the cable car, plus the fiction note and the setup note.
- **Every lesson** follows the framework's sequence:
  - hook and objectives
  - simple and advanced explanations
  - predict-first and the bench
  - a worked example with different numbers
  - guided practice and a knowledge check
  - independent practice (sheets of new numbers)
  - a written reflection
  - the badge
- **Every bench** prints its model line and what the model leaves out. No bench shows a number that a question asks for.
- **Lesson 1, Start Gate** (`#gate`), the patch bench. Badge: Gauge Reader.
  - **Controls:** load 300–800 N, gauge pressure 1.2–2.6 bar, the dial's scale (kPa, bar or psi), and an "absolute" toggle. Presets for the rear and front wheel at 1.80 bar.
  - **Drawing:** the tire side on, flattened at the ground; its footprint from above, drawn to scale on a 1 cm grid (an oval of fixed width that grows longer); a gauge with round numbers only; and gauge and absolute bars without numbers.
  - **Predict first:** a softer tire, a bigger or smaller patch?
- **Lesson 2, The Squeeze** (`#squeeze`), the brake bench. Badge: Force Multiplier.
  - **Controls:** finger force 50–150 N (a model value), master piston 8–12 mm, caliper piston 14–22 mm, and the lever ratio (3, 4 or 5 : 1). A "published sizes" preset (9 mm and 18 mm, F8).
  - **Drawing:** a lever, the master piston, the hose with one oil-pressure bar that is the same height all along it (Pascal), and a caliper cut-away with two pistons a side. "Squeeze" animates the stroke, with a travel strip that magnifies the pads' travel 10 times.
  - **Arrow scale:** arrow lengths grow with the square root of each force, so the finger and the caliper both fit on one drawing.
  - **Predict first:** a smaller master piston, more clamp or less?
- **Lesson 3, The Lift** (`#lift`), the lift ride and the parts box. Badge: Summit Reader.
  - **Lift ride:**
    - Controls: altitude 700–3,330 m. Drag the car, use the slider (arrow keys move it 100 m), or pick a preset (Valley, Mid-station, Start).
    - Drawing: two dials without numbers (the air outside falls, the tire's gauge rises) and an absolute bar that stays the same, because the tire is sealed.
    - A graph of NASA's model against the ρgh straight line, with the car's altitude marked on both.
  - **Parts box:** weigh bolt A, bolt B or a spacer in air and in water on a spring scale. The readings are given; the spacer's water reading comes from its given volume.
  - **Predict first:** at the top, does the tire gauge read more, less or the same?
- **Lesson 4, The Fork** (`#fork`), the damper bench. Badge: Flow Tracer.
  - **Controls:** shaft speed 0.1–3 m/s (a model value), ports open (1–4), and thin or thick oil. Presets for a slow push and a hard hit.
  - **Drawing:** a damper cut away, with the oil slow above the piston and fast in the ports (not to scale); an illustrative force bar that grows with a faster shaft, fewer open ports or thicker oil; and a pipe that narrows, with its pressure tubes (Bernoulli).
  - Under reduced motion the oil is drawn still, with arrows.
  - **Predict first:** close a port, does the oil in the others go faster or slower?
- **The final, Glacier Mechanic:** 12 items, three per lesson, 12 different skills, in four rounds (A–D) of new numbers. It passes at 10 on the first try. The calculator is hidden, as on every mission-shell final.
- **The Pressure Sheet** (the extension): one Letter page built from the student's saved answers, with nothing recalculated. It has sections for the tire, the brake chain, the lift, the parts box and the damper, plus the student's four written notes, all six disclaimers, the careers (O*NET) and the sources.
- **The report** groups slips into seven kinds (units, pressure, gauges, hydraulics, air, buoyancy, flow) and shows the student's notes.

## Disclaimers (B6)

| Note | Where it appears |
|---|---|
| Setup: the numbers are for physics, not settings for any bike | opening; Lessons 1 and 3; the patch, brake, lift and damper benches; the final; the sheet |
| Brake: physics, not braking or riding advice | Lesson 2 (twice); the sheet |
| Service: never open, bleed or adjust a real brake or damper | Lessons 2 and 4; the sheet |
| Race: the Megavalanche is named only as context | opening; the sheet |
| Model: a simplified contact patch; NASA's average-day air | the patch bench; Lesson 3 and the lift ride; the sheet |
| Sizes: one maker's published piston sizes, used as numbers | the brake bench, parts box and damper bench; the sheet |

`check-site.mjs` checks the exact strings and where they appear.

## Kit changes

- **`lesson-kit/fluids.js`** (new). It names no lab.
  - Exports: `circleArea`, `pressure`, `density`, `contactPatch`, `toAbsolute`, `toGauge`, `gaugeAfterMove`, `nasaTemperature`, `nasaPressure`, `pressureAtDepth`, `buoyantForce`, `volumeFromWeighing`, `densityFromWeighing`, `hydraulicForce`, `pistonTravel`, `brakeChain`, `continuitySpeed`, `flowRate`.
  - Constants: `BAR_KPA`, `PSI_KPA`, `ATM_KPA`.
  - Tested by `scripts/test-fluids.mjs`.
- **`lesson-kit/quantity.js`:**
  - New kinds: pressure (Pa, kPa, MPa, bar, psi), area (mm², cm², m²), volume (mm³, cm³, mL, L, m³) and density (kg/m³, g/cm³, g/mL).
  - A digit after a unit is read as a power, so `cm2` means cm².
  - Decimals grouped in threes after the point join up ("0.003 27 m²"), as spec B7 #3 asks. Added after the review.
  - `scripts/test-quantity.mjs` covers both.

## Setup SQL

After pulling, re-run in the Supabase SQL Editor:
- `supabase/curriculum.sql` (the activity and its skills)
- `supabase/catalog.sql` (the catalog entry)
- `supabase/rewards.sql` (the `glacier-to-valley` activity row and the `glacier-to-valley.final` assessment with its 12 ids)

## Files

- `index.html`, `main.js`: the page. `main.js` is the only file that talks to the site; Exit goes to `classes/physics/fluids/` by default.
- `glacier-to-valley.js`: the LAB configuration (four pages, the final, the Pressure Sheet, the report).
- `logic/model.js`: the story, the six notes, facts, references, careers, the model and the shown values.
- `logic/questions.js`: the A7 bank (78 items), misconceptions, practice, written items, missions, final rounds; 98 tracked kinds over 15 skills.
- `logic/workbench.js`: 15 workbench cards.
- `components/labs.js`: the patch bench, brake bench, lift ride, parts box and damper bench.
- `components/sheet.js`: the opening drawing and the Pressure Sheet.
- `styles/glacier-to-valley.css`: scoped under `.gtv`, with print rules for one Letter page.

## Tests

- `node scripts/test-glacier-to-valley.mjs`: 1369 checks.
- `node scripts/test-fluids.mjs`: 23 checks.
- `node scripts/test-quantity.mjs`: 150 checks.
- `node scripts/check-site.mjs`: includes the lab's LABS entry and its own block (disclaimers and where they appear, no numbers on the benches, topic links to `#gate`, `#squeeze`, `#lift` and `#fork`, no brands, the kit).
- **On a phone (≤ 640 px)**, the bench drawings keep a 560 px minimum width and scroll sideways inside their bench, with larger labels. The page itself never scrolls sideways.
- A headless-Chrome run-through (scratchpad, not in the repo): 35 checks. It covers every lesson (its story hook, a trap answer), a reload, the final, the sheet on one page, 390 px and reduced motion.
- A second scratchpad run, after the review fixes: 12 checks. It covers the damper bar's direction, no clipped text or bars at the extreme settings, label size at 390 px, and the drawings' accessible names.

The review (`lesson-specifications/reports/physics-u8-fluids-pressure-and-hydraulics-review.md`) and the fixes made after it are listed at the end of that report.

## Naming (2026-12-18)

Plain curriculum names (owner rule): display text only; ids, routes, question ids and the `glacier-to-valley` gameId are unchanged.

- Lab: Glacier to Valley → **Fluids, Pressure, and Hydraulics** (Physics Unit 8)
- Lessons and badges (each badge = its lesson's topic): Start Gate / Gauge Reader → **Density and Pressure**; The Squeeze / Force Multiplier → **Pascal’s Principle and Hydraulic Brakes**; The Lift / Summit Reader → **Fluid Statics, Altitude, and Buoyancy**; The Fork / Flow Tracer → **Fluid Flow and Damping**
- Final: Glacier Mechanic → **Unit 8 Final**
- Report: Pressure Sheet → **Unit 8 Report**
- The story (Ardoise Racing, Sacha Vidal, Inès, the glacier-to-valley race) is unchanged; the report's link to Hot Rotor now reads "Thermal Physics".
