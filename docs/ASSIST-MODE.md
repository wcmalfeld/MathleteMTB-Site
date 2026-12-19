# Assist Mode

**Mathlete MTB · Physics · Unit 7: Rotation, Torque, and Mechanical Advantage** · `learning-lab/assist-mode/` · built 2026-12-12

- **Spec:** `lesson-specifications/approved/physics/physics-u7-rotation-torque-and-mechanical-advantage.md` (Gate B 2026-12-12).
- **Research brief:** `curriculum/mtb-research/physics-u7-rotation-torque-and-mechanical-advantage.md`.
- **Implementation report:** `lesson-specifications/reports/physics-u7-rotation-torque-and-mechanical-advantage-implementation.md`.

The student is a new drivetrain test engineer at Torvane Bikes, which is fictional. Mika Varela, the test lead, is also fictional (they/them). Torvane is testing the TR-1, an e-MTB with a mid-drive motor. Mika's question: the law caps the motor's power and the speed it assists to, yet customers want to climb the steepest trails the Forest Service allows, so what can the motor actually do through the gears, and what does all that weight and drive do to the bike's balance?

Five lessons answer it, one per Unit 7 topic:
1. **Spin Rates** (`#spin`, rotational kinematics)
2. **Crank Torque** (`#torque`, torque and levers)
3. **Test Loop** (`#loop`, rotational dynamics): Gear Ratio Lab's round, ported and extended with the motor
4. **Tip Point** (`#balance`, static equilibrium)
5. **Spinning Mass** (`#inertia`, rotational inertia)

The student finishes with a one-page **Assist Spec**.

## The spec check

- **The spec's own key script (A10.1):** extracted from the spec unchanged and run from the repository root. Its output is identical to the spec's printed A10.2 (a `diff` showed no differences): `Checks: 2685 passed, 0 failed.`
- **No spec number needed correcting.** A single printed value differs in the last figure: `tl-speed`'s prompt gives 32 × 21's development as 3.545 m, but it is 3.544 m (the spec's own A10.2 output prints 3.544). The lab's prompt shows 3.544 m. The key is the same either way, 4.73 m/s.
- **The lab's model** (`logic/model.js`) computes every value on the kit's new `rotation.js`, plus `kinematics.js` and `quantity.js`. Nothing is typed in. Where a prompt shows a rounded value, its key comes from that shown value (`SHOWN`).
- **The unit tests** (`scripts/test-assist-mode.mjs`) are seeded from the A10.1 script. They:
  - recompute everything with their own, independent formulas
  - compare those with the lab's model, items, sheets, final rounds and loops

## The experience

- **The opening:** the TR-1 drawn side-on, with the fiction note and the ride note.
- **Every lesson** follows the framework's sequence:
  - hook and objectives
  - simple and advanced explanations
  - predict-first and the bench
  - worked example with different numbers
  - guided practice and a knowledge check
  - independent practice (6 sheets of new numbers per lesson)
  - a written reflection
  - the badge
- **Every bench** prints its model line ("Model rider 150 W · motor 3.4 × rider, up to 85 N·m and 600 W, off above 25 km/h · 25 N rolling and air · benchmark geometry · g = 9.8 m/s²") and what it leaves out. No bench shows a number a question asks for.
- **Lesson 1, Spin Rates** (`#spin`), the spin bench:
  - Controls: cadence 40–120 rpm, a chainring (30, 32 or 34 T), a cog (F8's 10–50 cassette), and a 36- or 54-point freehub.
  - It draws the crank and wheel spinning, a "motor on / motor off" badge, and a speed gauge with the EU 25 km/h cut-off and the US 20 mph line, without numbers. It also draws the freehub dial with one engagement gap shaded.
  - Predict first: at the legal 25 km/h, which spins faster, the crank in 32 × 14 or the wheel?
- **Lesson 2, Crank Torque** (`#torque`), the crank bench:
  - Controls: crank angle 0–345° (15° steps, and the crank can be dragged), push 100–600 N (a model value), crank length (F7) and cog.
  - It splits the push into "turns it" and "along the crank" arrows, shows a torque bar and a torque-through-one-turn trace, and draws the pedal-to-tire lever chain with a shorter arrow at the tire.
  - Predict first: the same push at 30° past the top, against level.
- **Lesson 3, Test Loop** (`#loop`): Gear Ratio Lab's round, ported in SI units, with its push limit replaced by the torque the rider and motor can deliver.
  - **Phases:** Spec (pick one of three loops) → Plan (a ring and a cog per section; no numbers shown) → Lab (fill the lab sheet: ratio, development, speed, time; each cell checked, ±1%) → Race (a replay against the rival, a per-section verdict "⚡ motor on / motor off ✓ turns / ✕ walk") → Tune (one change and a predicted time, graded at ±5%) → Results (points, a medal and a test-rider rank).
  - **Lesson completion:** the lesson finishes only when every question is answered *and* one round has run to the end. The kit's new `requires` hook does this.
  - Each round lands in a test log, and the best run per loop is kept for the Assist Spec.
- **Lesson 4, Tip Point** (`#balance`), the tip bench:
  - Controls: slope −60% to 45%, braking 0–1 g (model), center-of-mass height 0.7–1.1 m, and motor and battery on or off.
  - It draws the bike on the slope, a plumb line from the center of mass, unnumbered front- and rear-wheel load bars, and the moment the front lifts or the rear unloads.
  - Predict first: the hardest braking before pitch-over on a 50% descent, against flat ground.
- **Lesson 5, Spinning Mass** (`#inertia`), the spin-up bench:
  - Controls: a ring, a disc, the benchmark wheel, or mass placement 0.1–1, plus a spin-up button.
  - It compares the student's wheel with the benchmark wheel after the same push, and a model rider spinning open or tucked.
  - It ends with claim cards: gyroscopes, trail, and what does make a bike stable (F4, F5).
  - Predict first: heavy rims or mass near the hub, which spins up more easily?
- **The workbench** has 19 cards, from rpm to rad/s through to angular momentum. Each example uses the worked-example numbers, not a question's.
- **The final, Assist Engineer** (`#final`):
  - 15 items, 3 per lesson, covering 15 of the 19 skills (the other 4 are tracked in their lessons).
  - Every number answer needs its unit. The pass mark is 12 right on the first try.
  - It has four rounds of numbers (A–D). `f-tl-cog` is a choice of cog.
  - The floating calculator is hidden here, as on every mission-shell final.
- **The Assist Spec** (`#extension`): one printable Letter page in black, built from saved answers with no recalculation. It holds:
  - the motor and the limits as spin rates
  - the Test Loop's best run against each rival, with that round's lab sheet
  - the climb, balance and spinning-mass results
  - the five written answers and the mechanic's answer
  - careers and sources
- **The session report** (`#report`): slips grouped by kind, Test Loop bests, written work and accuracy by objective.

## Disclaimers (B6)

All eight notes are word for word in `logic/model.js`. check-site enforces their text and where they appear.

| Note | B6 | Where |
|---|---|---|
| RIDE_NOTE | 1 | the opening, every lesson, the final, the Assist Spec |
| GEAR_NOTE | 2 | the spin bench, the crank bench, the Test Loop, the Assist Spec |
| PEDAL_NOTE | 3 | the crank bench, the Test Loop |
| GRADE_NOTE | 4 | beside every published grade (Lessons 3 and 4), the Assist Spec |
| LAW_NOTE, LIMIT_NOTE | 5, 6 | Lessons 1 and 3 wherever the limits appear, the Assist Spec |
| FICTION_NOTE | 7 | the opening, the Assist Spec |
| BENCH_NOTE | 8 | the tip bench, the spin-up bench, the Test Loop, the Assist Spec |

**No brand name appears in the lab** (B7 #12). The published motor data sheet is cited by its numbers and described generically; the maker isn't named.

## Kit changes

- **`lesson-kit/quantity.js`:**
  - a *torque* kind (N·m, N m, Nm), which rejects joules with "Torque is in N·m, not joules."
  - *angular acceleration* (rad/s²), *moment of inertia* (kg·m²) and *angular momentum* (kg·m²/s)
  - mph as a speed unit
  - Unit examples shown under answer boxes (review I1): torque 92.0 N·m, angular acceleration 1.80 rad/s², moment of inertia 0.350 kg·m², angular momentum 4.50 kg·m²/s, frequency 2.4 Hz. None equals an answer; `test-assist-mode.mjs` checks every key against them. Assist Mode shows its own speed example, 13.5 m/s.
  - An energy answer typed in N·m is still accepted, as before. Tests: `scripts/test-quantity.mjs` 140/140.
- **`lesson-kit/rotation.js` (new):**
  - rpm and rad/s, wheel spin from speed, angular acceleration
  - torque F·L·sin θ, gear ratio, development, cadence speed, mechanical advantage
  - slope force, wheel loads, the front-lift grade and the pitch-over limit
  - ring and disc inertia, rotational kinetic energy, angular momentum
  - It names no lab. Tests: `scripts/test-rotation.mjs` 35/35.
- **`lesson-kit/ask.js`:** passes a quantity's `kind` through to the checker, so a torque key can reject joules.
- **`lesson-kit/missions.js`:** a mission may now have `requires(progress)` and `requiresNote`. A mission with every question answered but its requirement unmet isn't complete, and its status line shows the note. Existing labs have no `requires`, so they're unchanged.
- **`learning-lab/dream-line-project/components/park.js`** (shared with every mission-shell lab): `earnedBadges` honours `requires` the same way.

## Setup SQL

Re-run in the Supabase SQL Editor:
- `supabase/curriculum.sql`
- `supabase/catalog.sql`
- `supabase/rewards.sql`: the `assist-mode` activity row (5 sessions) and the `assist-mode.final` row with its 15 ids.

## Files

- **`learning-lab/assist-mode/`:**
  - `index.html`
  - `main.js`: the only file that talks to the site. Test Loop cells send their key too.
  - `assist-mode.js`: the five pages and the LAB config.
  - `logic/model.js`: story, notes, facts, references, the model, the loops, given values and shown values.
  - `logic/questions.js`: lessons, misconceptions, practice, Test Loop cells, written items, missions and the final (114 question kinds).
  - `logic/workbench.js`: 19 cards.
  - `components/labs.js`: the spin, crank, tip and spin-up benches.
  - `components/loop.js`: the Test Loop.
  - `components/sheet.js`: the opening art and the Assist Spec.
  - `styles/assist-mode.css`: scoped under `.asm`.
- **Wiring:**
  - `content/classes/activities.mjs`: home `phys1.rotational-dynamics`, after Speed by Design and before Gear Ratio Lab. Gear Ratio Lab stays listed until Gate C.
  - `supabase/rewards.sql`
  - `scripts/check-site.mjs`
  - `curriculum/mtb-research/used-concepts.md`

## Tests

- `node scripts/test-assist-mode.mjs`: 1922 passed, 0 failed (after the review fixes, Spec Addendum 1). It covers:
  - the A10.1 formulas, against the lab's model
  - every item, key and trap, and every practice sheet and final round
  - the loops' rival times and best setups
  - units, choices and the mapping
  - topic pages and rewards
  - no bench numbers, the disclaimers and kit purity
- `node scripts/test-rotation.mjs`: 35/35. `node scripts/test-quantity.mjs`: 140/140.
- `node scripts/check-site.mjs`: 766/766.
- **Browser run-through:** a scratchpad puppeteer script with local Chrome. The results are in the implementation report.

## Naming (2026-12-18)

Owner rule: labs take their unit's title, lessons their topic's name, and badges, finals and reports plain names. Display text only; every id, route, question id, gameId and storage key is unchanged.

- Lab: Assist Mode → **Rotation, Torque, and Mechanical Advantage** (Physics Unit 7)
- Lessons (badge = lesson name): Spin Rates (Spin Counter) → Rotational Motion; Crank Torque (Torque Turner) → Torque and Levers; Test Loop (Loop Tuner) → Gears and Drivetrains; Tip Point (Tip Checker) → Static Equilibrium; Spinning Mass (Spin Keeper) → Rotational Inertia and Angular Momentum
- The Test Loop (the timed gearing round inside Lesson 3) keeps its name: it's a tool, not a lesson.
- Final: Assist Engineer → Unit 7 Final
- Report: Assist Spec → Unit 7 Report
