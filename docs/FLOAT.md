# Float

Mathlete Ski, Physics, Unit 8: Fluids, Pressure, and Hydraulics. Lab id `float`, at `learning-lab/float/`, root class `.flt`. Built 2026-12-17 from the approved spec `lesson-specifications/approved/physics/ski-physics-u8-fluids-pressure-and-hydraulics.md`.

## The story

It's a powder morning at Cinder Peak (fictional). Before the lifts open, the student is the snow-lab analyst. Two fictional crew members (they/them) ask the questions: Tavi Okafor, the night-grooming snowcat operator, in Lessons 1 and 2, and Juno Arkell, the snowmaking lead, in Lessons 3 and 4. One question runs through the lab: new snow is more than 90% air, so why does a skier on wide skis stay near the top of it, and what else on the mountain is a fluids problem?

## The experience

The lab runs on the kit's mission shell. Each lesson is a mission with its own route, so each Ski topic page opens its own lesson.

| Route | Lesson | Topic | Bench | Badge |
|---|---|---|---|---|
| `#air` | Mostly Air | `phys1.pressure-and-density` | Footprint bench, snow core | Snow Reader |
| `#blade` | The Blade | `phys1.fluids` | Blade bench | Blade Raiser |
| `#line` | The Line | `phys1.fluid-statics` | Line bench (with the NASA graph and its table), the pond | Line Reader |
| `#squeeze` | The Squeeze | `phys1.fluid-flow` | Nozzle bench, damper bench, snow view | Squeeze Tracer |

Each lesson follows the same pattern:
- the hook, the objectives and the disclaimers
- the workbench cards, a prediction and the bench
- worked examples
- guided items, one at a time
- a written answer, whose sample waits for the student's own saved answer and for the items it quotes
- a knowledge check, independent practice and the badge

After the four lessons:
- **The final**, "Snow Lab Analyst": 12 items, three from each lesson, in four rounds of new numbers. To pass, a student needs 10 right on the first try.
- **The Snow Lab Notebook:** one printable Letter page built from the student's saved work. It carries all seven disclaimers, the careers and the sources.

The benches show unnumbered bars and words ("higher", "faster", "gauge = water − air"), never a number a question asks for. On a phone, the wide drawings scroll sideways inside their own box. Under reduced motion, the Play buttons read "Motion is off".

## The model

- **`logic/model.js`** holds every given value from spec A5, the seven disclaimers and the sourced facts. The values include:
  - the 784 N skier
  - the 10,780 kg cat
  - the blade circuit: 20 mm pump, two 80 mm cylinders, 1,500 kg
  - the line from 1,800 m to 2,300 m, with the hydrant, the booster and the pond
  - the 100 L/min gun with three 2.5 mm nozzles
  - the 24 mm damper with three 2.0 mm ports
- **The kit computes every number:** `lesson-kit/fluids.js` and `lesson-kit/quantity.js` (typed answers with units).
- **`logic/questions.js`** holds:
  - the 85 A7 items and four written answers
  - the four practice spaces (33, 45, 33 and 24 sheets)
  - the four final rounds and the misconception codes (A8), grouped into eight slip groups for the report
- **`logic/workbench.js`** holds the workbench cards and the worked examples.

## Kit changes

- **`quantity.js`** reads `kgf/cm²` (also typed `kgf/cm^2`) and `ksc` as pressures: 1 kgf/cm² = 98.0665 kPa, from NIST SP 811.
- **`fluids.js`** gained:
  - `KGF_CM2_KPA`
  - `voidFraction(ρ, ρsolid)`
  - `submergedFraction(ρbody, ρfluid)`
  - `holdPressure(load, dOut, n)`
  - `hydraulicChain({ input, dIn, dOut, n, stroke })`
- `test-quantity.mjs` and `test-fluids.mjs` gained checks for each addition.
- The kit names no lab.

## Wiring

- **`content/classes/activities.mjs`:** the `FLOAT` map and the activity. It is a Ski lab with home `phys1.pressure-and-density` and four stages.
- **`content/classes/sport-text.mjs`:** the Ski wording of `phys1.fluids.pascal`.
- **`content/classes/sport-hooks.mjs`:** new Ski hooks for `phys1.fluid-statics` and `phys1.fluid-flow`.
- **`supabase/rewards.sql`:** the activity row and `float.final`, with the 12 final ids.
- **`scripts/check-site.mjs`:**
  - the LABS entry
  - the seven disclaimers, and where each appears
  - the four Ski topic pages, and "Also in Skiing" on the MTB ones
  - the catalog row
  - the kit-coupling names
- **`scripts/test-sports.mjs`:** Float joins Ski's own labs.
- **`learning-lab/video-spaces/spaces.js` (since 2026-12-18 `labs/float.js`):** four spaces, one per lesson. Float is Ski's third lab with spaces; `docs/MEDIA-SPACES.md` is updated.
- **`curriculum/ski-research/used-concepts.md`:** a new row. `cinder-peak.md` already held the unit's shared numbers.

## Tests

`node scripts/test-float.mjs` runs 68 checks (62 at build, plus the review fixes). It compares:
- the model against the test's own formulas
- the kit's additions
- every lesson item against the spec's A7 table (skill, level, type, answer, trap codes), and that each item is well formed
- every practice sheet
- the four final rounds against the spec's round table

It also covers:
- the B7.3 unit checks
- answer leaks in the examples and hints
- the 15 skills and the wiring
- the disclaimers and maker names
- the video spaces
- the one-at-a-time and sample-waits patterns

## Setup SQL (the owner approves, then run in order)

`supabase/curriculum.sql`, `supabase/catalog.sql`, `supabase/rewards.sql`, `supabase/mistakes.sql`.

## After the review (2026-12-17)

The review rated the lab FAIL (one blocker: rounded ski widths in the "New footprint" sheets). Every approved fix is applied, with Spec Addendum 1 (`lesson-specifications/approved/physics/ski-physics-u8-fluids-pressure-and-hydraulics-addendum-1.md`). The main changes:
- The knowledge checks and independent practice open only after the lesson's guided items.
- Four workbench cards and two feedback lines no longer give later answers.
- `bl-chain` uses the floor jack.
- There is a new mistake code, `thicker-faster`.
- The lab says "Lesson".
- The three Lesson 4 drawings are described in words.

`test-float.mjs` reads the addendum.

## Naming (2026-12-18)

Owner rule: labs take their unit's title, lessons their topic's name (the Ski wording where Mathlete Ski has its own), and badges, finals and reports plain names. Ids, routes, question ids, storage keys and window.Float are unchanged; the setting (the Snow Lab, Tavi's snowcat, Juno, the snowmaking line) is kept.

| | Old | New |
|---|---|---|
| Lab | Float | Fluids, Pressure, and Hydraulics |
| Lesson 1 (and badge) | Mostly Air (Snow Reader) | Density and Pressure |
| Lesson 2 (and badge) | The Blade (Blade Raiser) | Pascal’s Principle and Hydraulics |
| Lesson 3 (and badge) | The Line (Line Reader) | Fluid Statics, Altitude, and Buoyancy |
| Lesson 4 (and badge) | The Squeeze (Squeeze Tracer) | Fluid Flow and Damping |
| Final | Snow Lab Analyst | Unit 8 Final |
| Report | Snow Lab Notebook | Unit 8 Report |
