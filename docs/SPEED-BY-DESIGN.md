# Speed by Design

**Mathlete MTB · Physics · Unit 6: Circular Motion and Gravitation** · `learning-lab/speed-by-design/` · built 2026-12-12

- **Spec:** `lesson-specifications/approved/physics/physics-u6-circular-motion-and-gravitation.md` (Gate B 2026-12-12).
- **Research brief:** `curriculum/mtb-research/physics-u6-circular-motion-and-gravitation.md`.
- **Implementation report:** `lesson-specifications/reports/physics-u6-circular-motion-and-gravitation-implementation.md`.

The student is a physics analyst for Wren Hollow State Park, which is fictional. Teo Varga, the park's trail lead, is also fictional (they/them). The park is planning a new descent, the Corvid Line, with six features:
- two switchbacks (2.4 m and 5.0 m)
- a 9% switchberm
- a 35° berm
- a grade-reversal crest
- a rolling grade dip

The turn radii and inslopes come from published guidance: California State Parks, the USDA Forest Service and IMBA Canada. Teo's question: the handbooks say these features manage riders' speed, so what speed does each one actually allow, and why?

Five lessons answer it:
1. the turn as a circle
2. the grip limit on a flat turn
3. inslopes and berms
4. crests and dips
5. the same trail on Mars

The student finishes with a one-page Line Review.

## The spec check

- **The spec's own key script (A10.1):** copied from the spec unchanged (a diff against the embedded copy was identical) and run from the repository root. It builds the model on the kit's `kinematics.js` and applies `quantity.js`'s windows. Result: `Checks: 768 passed, 0 failed.`
- **No spec number needed correcting.** Four printed values differ from the lab's in the last figure. All four are inside the ±1% answer window, and the lab's keys are exact:

| Item | Spec prints | Lab shows | Why |
|---|---|---|---|
| `bk-slow-f` (A5 and A7) | 294 N | 293 N | Exact: 85 × (9.8 sin 35° − (9 ÷ 3.4) cos 35°) = 293.48 N. The spec rounded its intermediate steps. |
| `uc-half` | 2.51 | 2.52 | Its key is the shown period 5.03 s ÷ 2, from the rounded value the prompt shows. |
| `f-ft-lean` round A | 22.4° | 22.5° | Exact 22.45°. |
| `f-bk-design` round D | 5.37 m/s | 5.36 m/s | Exact 5.365 m/s. |

- **The lab's model** (`logic/model.js`) computes every value on the kit's new `circular.js`. Nothing is typed in. Where a prompt shows a rounded value, its key is computed from that shown value (`SHOWN`).
- **The unit tests** (`scripts/test-speed-by-design.mjs`):
  - recompute the model with their own formulas
  - read A5, A7 and the B6 disclaimers straight from the spec
  - compare the recomputed values, the spec's values and the lab's values

## The experience

- **The opening:** the Corvid Line's plan from above, with its six features marked, plus the fiction note and the ride note.
- **Lesson 1, The Turn as a Circle** (`#circle`):
  - **Facts and notes:** the radius facts (F3, F4) with the guidance note, and a units card (Hz, rpm, rad/s).
  - **The turn bench:**
    - Controls: speed 2–8 m/s and radius 1.5–8 m, each a slider with a typed box.
    - It draws the turn from above, a dot riding it, a solid velocity arrow and a dashed acceleration arrow to scale, and a 29er wheel spinning at the matching rate.
    - A pause button stops the motion. Under reduced motion it's still and the button is gone.
    - Presets: switchback 1 at 3.0 m/s, and the wide turn at 3.0 m/s.
  - **Predict first:** double the speed, and the acceleration…
  - **Worked example:** a 4.0 m turn at 2.5 m/s.
- **Lesson 2, Grip Limit** (`#grip`):
  - **The grip bench:**
    - Controls: turn (switchback 1, the wide turn, the berm's radius on flat ground), grip μ 0.2–0.8 (a model value), speed 2–8 m/s and mass 60–100 kg.
    - It draws the turn from above, with a dashed "straight off the turn" path when grip runs out.
    - It draws two bars, friction needed and friction available, with no numbers; past the limit the needed bar is hatched.
    - It draws the rider from behind, leaning from vertical.
  - **Predict first:** the wide turn's grip limit.
  - **Worked example:** a 3.0 m turn, μ 0.5, at 3.0 m/s.
- **Lesson 3, Inslope and Berm** (`#berm`):
  - **The bank cross-section:**
    - Controls: turn (switchberm 2.4 m or berm 3.4 m), bank 0–45° and speed 1–9 m/s.
    - It draws the tread tilted by the bank, and the weight, normal and friction arrows to scale, all from one scale per drawing so the longest fits.
    - Friction's direction is named in words: down the slope, up the slope, or none needed.
    - A grip-needed bar is drawn against the model grip line.
    - Presets: the switchberm (9% inslope, to the nearest degree, so the exact angle stays a question) and the berm (35°).
  - **The Berm Lab card:**
    - It links to the site's full berm simulator (`../berm-lab/`, new tab).
    - It reads out the berm's given radius, bank and grip.
    - It says Berm Lab uses g = 9.81 m/s² and km/h, so its readings differ slightly.
  - **Predict first:** the switchberm's design speed.
  - **Worked example:** a 4.0 m, 30° bank at 6.0 m/s.
- **Lesson 4, Over the Reversal** (`#crest`):
  - **The profile bench:** the top of the crest and the bottom of the dip, side on, as arcs. It shows weight and normal arrows, and "× weight" bars against a 1 × weight line. When the crest's push would go below zero, the normal arrow disappears, a cross says "wheels light" and a dashed path leaves the crest.
  - **Predict first:** a 6 m crest against an abrupt 2 m crest.
  - **Worked example:** 70 kg over an 8.0 m crest at 5.0 m/s.
- **Lesson 5, The Same Trail on Mars** (`#mars`):
  - **Facts and notes:** the gravity facts (F14–F17) with the planet note.
  - **The planet switch:**
    - Controls: Earth, Mars or the Moon, plus speed and distance from the center (1–5 R).
    - It redraws switchback 1's grip bars and the crest and dip with that world's g.
    - It draws a planet with a weight arrow that shrinks as 1/d², beside a 1/d² curve.
    - No g value is printed: the lesson asks for it.
  - **Predict first:** switchback 1's grip limit on Mars.
  - **Worked example:** the Moon's g, from G, M and R. It's the only place the Moon's g is computed.
- **Every lesson** follows the framework's sequence:
  - hook and objectives
  - simple and advanced explanations
  - predict-first and the bench
  - worked example and guided practice
  - knowledge check
  - independent practice: a table of new numbers (117, 143, 49, 294 and 18 sheets)
  - a written reflection
  - the badge
- **The workbench** has 15 cards, from turning to the inverse square. Each example uses the worked-example numbers, not a question's.
- **The final, Line Reviewer** (`#final`):
  - 15 items, 3 per lesson, covering 15 of the 16 skills. `speed-and-radius` is tracked in Lesson 1.
  - Every number answer needs its unit. The pass mark is 12 right on the first try.
  - It has four rounds of numbers (A–D). `f-bk-off` is a choice item: friction up or down the slope.
  - The floating calculator is hidden here, as on every mission-shell final.
- **The Line Review** (`#extension`), one printable Letter page in black from saved answers:
  - Teo's question, the six features and the three notes
  - the turn table: radius, a at 3.0 m/s, flat grip limit, on Mars
  - the inslope and berm, crests and dips, and gravity, each with its note
  - the five written answers, each clamped to four lines in print
  - careers (O*NET) and sources
- **The session report** (`#report`): slips grouped by kind (circles, forces, angles, banks, crests, gravity, units), written work and accuracy by objective.

## Disclaimers (B6)

All five notes are word for word in `logic/model.js`. check-site enforces their text and where they appear.

| Note | Where |
|---|---|
| RIDE_NOTE | the opening, every lesson, the final, the Line Review |
| GUIDE_NOTE | Lessons 1–4 beside the guidance facts; the turn, grip, bank and profile benches; the Line Review |
| MODEL_NOTE | the grip, bank and profile benches; Lesson 3's page; the Line Review's inslope block |
| FICTION_NOTE | the opening, the Line Review |
| PLANET_NOTE | Lesson 5, the planet switch, the Line Review's gravity block |

Every bench also states its model: "One point mass · steady speed · μ is a model value · arcs are model shapes · g = 9.8 m/s² (Earth)".

## Kit changes

- **`lesson-kit/quantity.js`:** two new kinds.
  - *frequency*: Hz, rev/s, rps, 1/s, and rpm (= 1/60 Hz)
  - *angular velocity*: rad/s
  - Tests: `scripts/test-quantity.mjs` 118/118.
- **`lesson-kit/circular.js` (new):**
  - centripetal acceleration, period, frequency and angular velocity, and a wheel's spin rate
  - the flat grip limit and lean angle
  - a grade's bank angle, the matched bank, design speed, bank forces (friction, normal, grip needed) and the banked grip limit
  - crest and dip normal forces and the go-light speed
  - G, gravity force, surface gravity and the inverse square
  - It names no lab. Tests: `scripts/test-circular.mjs` 25/25.
- **`vec.js`** (named in B2) isn't needed. The force components come from `circular.js`'s trigonometry.

## Setup SQL

Re-run in the Supabase SQL Editor:
- `supabase/curriculum.sql`
- `supabase/catalog.sql`
- `supabase/rewards.sql`: the `speed-by-design` activity row (5 sessions) and the `speed-by-design.final` row with its 15 ids.

## Files

- **`learning-lab/speed-by-design/`:**
  - `index.html`
  - `main.js`: the only file that talks to the site.
  - `speed-by-design.js`: the five pages and the LAB config.
  - `logic/model.js`: story, notes, facts, references, given values, computed review values and practice spaces.
  - `logic/questions.js`: lessons, misconceptions, practice, written items, missions and the final.
  - `logic/workbench.js`
  - `components/labs.js`: the benches.
  - `components/sheet.js`: the opening art and the Line Review.
  - `styles/speed-by-design.css`: scoped under `.sbd`.
- **Wiring:**
  - `content/classes/activities.mjs`: after Two Bodies, before Berm Lab. Berm Lab stays listed.
  - `supabase/rewards.sql`
  - `scripts/check-site.mjs`
  - `curriculum/mtb-research/used-concepts.md`

## Tests

- `node scripts/test-speed-by-design.mjs`: 44/44. It covers:
  - the model against independent formulas, and A5's printed values
  - every A7 row's skill, level and type
  - every key and trap
  - every practice sheet and final round
  - choices, units and the mapping
  - topic pages and rewards
  - no bench numbers, the disclaimers and kit purity
- `node scripts/test-circular.mjs`: 25/25. `node scripts/test-quantity.mjs`: 118/118.
- `node scripts/check-site.mjs`: 747/747.
- **Browser run-through:** a scratchpad puppeteer script with local Chrome. The results are in the implementation report.

## Naming (2026-12-18)

Owner rule: labs take their unit's title, lessons their topic's name, and badges, finals and reports plain names. Display text only; every id, route, question id, gameId and storage key is unchanged.

- Lab: Speed by Design → **Circular Motion and Gravitation** (Physics Unit 6)
- Lessons (badge = lesson name): The Turn as a Circle (Circle Reader) → Uniform Circular Motion; Grip Limit (Grip Limiter) → Flat Turns and Friction; Inslope and Berm (Berm Checker) → Banked Turns and Berms; Over the Reversal (Crest Gauge) → Crests and Compressions; The Same Trail on Mars (Planet Hopper) → Universal Gravitation
- Final: Line Reviewer → Unit 6 Final
- Report: Line Review → Unit 6 Report
- Links to other labs: Berm Lab → Banked Turns Lab
