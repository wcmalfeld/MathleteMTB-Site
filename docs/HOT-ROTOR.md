# Hot Rotor

**Mathlete MTB · Physics · Unit 9: Thermal Physics** · `learning-lab/hot-rotor/` · built 2026-12-14

- **Spec:** `lesson-specifications/approved/physics/physics-u9-thermal-physics.md` (Gate B 2026-12-14, "approve Hot Rotor spec with all defaults").
- **Research brief:** `curriculum/mtb-research/physics-u9-thermal-physics.md` (Gate A 2026-12-14).
- **Implementation report:** `lesson-specifications/reports/physics-u9-thermal-physics-implementation.md`.

Hot Rotor is the sequel to Glacier to Valley (Unit 8), with the same fictional team: the student is the team mechanic at Ardoise Racing, Sacha Vidal (they/them) is the team manager, and Inès rides. The race is real: the Megavalanche starts on a glacier at 3,330 m and finishes at 700 m (F17). It is named only to set the scene, and the lab says it has no connection to the race.

Sacha's question is where 2,630 metres of descent goes: into the brakes as heat, out into the air, and never back. There are five lessons, one for each Unit 9 topic:

1. **The Readout** (`#readout`, temperature, thermal energy and heat)
2. **One Hard Stop** (`#stop`, specific heat)
3. **Cool Down** (`#cool`, heat transfer)
4. **Cold Start** (`#cold`, gas laws and the first law)
5. **One Way Down** (`#oneway`, the second law and entropy)

The student finishes with a one-page **Heat Sheet**.

## The spec check

- **The spec's own key script (A10.1):** extracted from the spec unchanged and run from the repository root with `--show`. Its output is identical to the spec's printed A10.2: a `diff` found no differences, and it ends `Checks: 3337 passed, 0 failed.`
- **No spec number needed correcting.**
- **The lab's model** (`logic/model.js`) computes every value with the kit's new `thermal.js`, plus `kinematics.js` (g = 9.8) and `quantity.js`. Nothing is typed in.
- **The unit tests** (`scripts/test-hot-rotor.mjs`) have two parts:
  - **Part 1** is the A10.1 script, ported. It recomputes everything with its own formulas.
  - **Part 2** checks the lab against Part 1: the model, every item, every practice sheet, every final round, the units in B7 #3, the answer boxes' examples and labels, hints, skills, the activity entry, the worked examples, the benches' pure parts and the disclaimers.

## The experience

- **The opening:** the race's mountain drawn side-on, from the glacier start to the valley finish, with a two-part rotor in front, plus the race note, the brake note and the race fact.
- **Every lesson** follows the framework's sequence:
  - hook and objectives
  - simple and advanced explanations
  - predict-first and the bench
  - a worked example with different numbers
  - guided practice and a knowledge check
  - independent practice (sheets of new numbers)
  - a written reflection
  - the badge
- **Every bench** states its model and what the model leaves out, and has a text description. No bench prints a number that a question asks for. Thermometers, bars, arrows and needles carry no values, only named marks.
- **Lesson 1, The Readout** (`#readout`), the readout bench. Badge: Scale Reader.
  - **Controls:** a line across the K, °C and °F scales, 250–600 K. Drag it, or use the arrow keys (5 K a step; PageUp/PageDown, Home and End also work). Presets: the study's halt, the pads' best grip, the start's air.
  - **Named landmarks:** the start's air, water boils, pads grip best (study), study stopped here.
  - **Equilibrium:** two bars (the ring and the centre, or the ring and the air) settle to one level on "Let them swap". Width is joules per degree; height is how hot.
- **Lesson 2, One Hard Stop** (`#stop`), the stop bench. Badge: Heat Counter.
  - **One stop:** speed 5–20 m/s, ring material, ring mass 0.060–0.150 kg, front share 50–70%, and "Stop". An energy bar empties into the front and rear rings' heat, and the front ring's thermometer rises.
  - **The steep section:** a 20% slope at a steady 10 m/s. Per-second bars show the PE lost, the part drag takes and the part the brakes take. "Run 20 seconds" runs the timer (5 s of animation), and the thermometer passes the study's mark with no cooling at all.
- **Lesson 3, Cool Down** (`#cool`), the cooling bench. Badge: Cooling Designer.
  - **Controls:** airflow past the rotor, 0, 5, 10 or 15 m/s, which sets h only (spec Addendum 1). With the brake on, the brake power is held at the steep section's 10 m/s value, and a note beside the control says the bench isn't about riding speed. At 0 m/s the brake is off. Also: an aluminium or stainless centre; ring mass; "more fin area"; brake on or off. Presets: the steep section at 10 m/s, and the bigger-area design.
  - **Drawing:** a temperature-time trace over 120 s, with gridlines every 50 °C and 10 s and the study's 550 K line dashed and named. Beside it, the rotor with three unnumbered heat arrows (convection, conduction to the centre, radiation), sized to the model.
- **Lesson 4, Cold Start** (`#cold`), the lift bench. Badge: Gas Law Mechanic.
  - **Controls:** altitude (valley, mid-station or the start) and the tire's air temperature, −10 to 45 °C. Presets: in the tent; at the start, cold; back in the valley, warm.
  - **Drawing:** the tire's absolute bar and the outside air's bar; an unnumbered gauge needle; and a ghost needle for Unit 8's answer with no cold.
  - **Ledger:** a first-law ledger for the brake ring or the fork's air spring, with Q, W and ΔE_int arrows and direction words. Its sizes are illustrative.
- **Lesson 5, One Way Down** (`#oneway`), the one-way bench. Badge: One-Way Thinker.
  - **Packets:** 40 energy packets spread from the hot ring into the air. The student first guesses how often they all come back. "Run backwards" then runs 10,000 seeded shuffles and counts the ones with every packet back (zero).
  - **Strips:** unnumbered strips for the descent's energy, for pedalling back up (20% work, the rest heat) and for an electric motor.
- **The final, Heat Mechanic:** 15 items in four rounds (A–D) of new numbers. It passes at 12 right on the first try, without hints. The calculator is hidden, as on every mission-shell final.
- **The Heat Sheet** (the extension) is one Letter page built from the student's saved answers, with nothing recalculated. It has these parts:
  - the limit
  - one hard stop
  - the steep section
  - the tires, with Unit 8's 206.0 kPa as a given value
  - one way
  - the student's five written notes
  - all six disclaimers and the DOT note
  - the careers (O*NET) and the sources
- **The report** groups slips into eight kinds: scales; heat and Q = mcΔT; braking energy; conduction and radiation; convection and plateaus; the gas law; the first law and signs; efficiency and entropy. It also shows the student's notes and "Next in Physics: Unit 10." (in the shared report's "Suggested next" card).
- **Glacier to Valley's** report now links on to Hot Rotor (spec B1).

## Disclaimers (B6)

| Note | Where it appears |
|---|---|
| 1. Brake: physics, not braking or riding advice | opening; Lessons 2 and 3; the final; the sheet |
| 2. Service: never open, bleed or adjust a real brake | Lesson 1 (beside the brake-fluid items); Lesson 3; the sheet |
| 3. Model numbers, not product measurements or settings | the stop, cooling and lift benches; the sheet |
| 4. Study: one published study on one bike and course | Lesson 1; the cooling bench; the sheet |
| DOT: a US motor-vehicle standard, used as context | Lesson 1 (with the DOT items); the sheet |
| 5. Race: the Megavalanche is named only as context | opening; the sheet |
| 6. Body: the rider's efficiency is a textbook value | Lesson 5; the sheet |

`check-site.mjs` checks the exact strings and where they appear.

## Kit changes

- **`lesson-kit/thermal.js`** (new). It names no lab.
  - Constants: `ABS_ZERO_C`, `SIGMA`, `R_GAS`, `SPECIFIC_HEAT`, `CONDUCTIVITY`.
  - Functions: `cToK`, `kToC`, `cToF`, `fToC`, `changeCToF`, `heat`, `riseFrom`, `specificHeatFrom`, `heatCapacity`, `equilibriumTemp`, `conductionRate`, `radiationPower`, `convectionPower`, `steadyTemp`, `coolingRate`, `pressureAtFixedVolume`, `moles`, `firstLaw`, `efficiency`, `heatFromEfficiency`, `inputFromEfficiency`, `entropyChange`.
  - Tested by `scripts/test-thermal.mjs`.
- **`lesson-kit/quantity.js`:**
  - New kinds: specific heat (J/(kg·°C), J/(kg·K), kJ/(kg·K)) and heat capacity (J/°C, J/K, kJ/K), each with its words and its example.
  - A temperature unit (°C, K, °F) is recognised but isn't a quantity kind, so "149 °C" typed in a quantity box is marked `wrong-unit`.
  - Run-together and spelled-out forms read too: "J/kgK", "J/kg°C", and "per" for "/" ("J per °C"), added after the review.
  - Every existing kind parses as before.
  - `scripts/test-quantity.mjs` covers these.

## Setup SQL

After pulling, re-run these in the Supabase SQL Editor:

- `supabase/curriculum.sql`: the activity and its skills.
- `supabase/catalog.sql`: the catalog entry.
- `supabase/rewards.sql`: the `hot-rotor` activity row, and the `hot-rotor.final` assessment with its 15 ids.

## Files

- `index.html` and `main.js`: the page.
  - `main.js` is the only file that talks to the site.
  - Exit goes to `classes/physics/specific-heat/` by default.
- `hot-rotor.js`: the LAB configuration (five pages, the final, the Heat Sheet and the report).
- `logic/model.js`: the story, the six notes and the DOT note, facts, references, careers and the model.
- `logic/questions.js`:
  - the A7 bank (87 items), misconceptions, practice sheets, written items, missions and the final's four rounds
  - 112 tracked kinds over 15 skills
- `logic/workbench.js`: 18 worked-example cards.
- `components/labs.js`: the readout, stop, cooling, lift and one-way benches.
- `components/sheet.js`: the opening drawing and the Heat Sheet.
- `styles/hot-rotor.css`: scoped under `.hr`, with print rules for one Letter page.

## Tests

- `node scripts/test-hot-rotor.mjs`: 3395 checks.
- `node scripts/test-thermal.mjs`: 19 checks.
- `node scripts/test-quantity.mjs`: 156 checks.
- `node scripts/check-site.mjs` includes the lab's LABS entry and its own block, which checks:
  - the disclaimers, the DOT note and where they appear
  - no numbers on the benches
  - the five topic links, Hot Rotor first
  - no brands
  - the kit imports and exports
  - Glacier to Valley's link on to Hot Rotor
- **On a phone (≤ 640 px):** the readout drawing keeps a 420 px minimum width and scrolls sideways inside its bench. The page itself never scrolls sideways.
- **A headless-Chrome run-through** (in the scratchpad, not the repository): 46 checks. It covers:
  - every lesson: its story hook, a trap answer, its disclaimers and its badge
  - every bench
  - no bench showing an answer
  - a reload
  - the final passed at 12 of 15
  - the sheet on one page
  - the report
  - 390 px and reduced motion

## After the review

The review (`lesson-specifications/reports/physics-u9-thermal-physics-review.md`) found the cooling bench's speed control misleading (B1), along with four other important findings and 11 nits. All the fixes were approved on 2026-12-14 and applied. The spec changes are recorded as Addendum 1 in the spec, and the results are appended to the review.

## Naming (2026-12-18)

Plain curriculum names (owner rule): display text only; ids, routes, question ids and the `hot-rotor` gameId are unchanged.

- Lab: Hot Rotor → **Thermal Physics** (Physics Unit 9)
- Lessons and badges (each badge = its lesson's topic): The Readout / Scale Reader → **Temperature, Heat, and Thermal Energy**; One Hard Stop / Heat Counter → **Specific Heat**; Cool Down / Cooling Designer → **Heat Transfer**; Cold Start / Gas Law Mechanic → **Gas Laws and the First Law**; One Way Down / One-Way Thinker → **Efficiency and Entropy**
- Final: Heat Mechanic → **Unit 9 Final**
- Report: Heat Sheet → **Unit 9 Report**
- References to "Glacier to Valley" in the lab now say "Unit 8". The story (Ardoise Racing, the same race) is unchanged.
