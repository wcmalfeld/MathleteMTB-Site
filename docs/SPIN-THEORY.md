# Spin Theory

**Mathlete Ski · Physics · Unit 7: Rotation, Torque, and Mechanical Advantage.** `learning-lab/spin-theory/` (id `spin-theory`, root class `.spt`). Built 2026-12-17 from the approved spec `lesson-specifications/approved/physics/ski-physics-u7-rotation-torque-and-mechanical-advantage.md`.

## The story

The student is the new spin analyst for the crew at the fictional Cinder Peak Terrain Park. Marlo Senn, the crew lead, asks: "A skier gets about two seconds in the air. How fast do they have to turn to finish a 1080? Why do they spin faster when they pull their arms in, and slower with skis on? And what does all that turning have in common with the chairlift that carried them up?" Sol Varga, the lift maintenance lead, opens the Park Chair's drive station for the second half. Every number is a classroom or model value, labelled. No maker, resort or athlete is named outside the source list.

## The experience

Five missions on the kit's mission shell, a final and a printable sheet:

| Route | Mission (badge) | Topic | Benches |
|---|---|---|---|
| `#spin` | Spin Count (Rev Counter) | `phys1.rotational-kinematics` | spin counter (plan strobe and side frames, upright about the vertical axis), the Park Chair's bullwheel with a start-up |
| `#torque` | Pole Plant (Lever Hand) | `phys1.torque-and-levers` | pole bench (push split along and across the pole, unnumbered torque bar and curve), Sol's pry bar |
| `#drive` | Lift Room (Drive Reader) | `phys1.rotational-dynamics` | drive bench (50, 60, 75, 90 : 1 or gearless), and the **Drive Sheet**: a graded table of motor rpm and torque for five drives (filling one sheet is needed for the badge) |
| `#balance` | Balance Point (Balance Keeper) | `phys1.static-equilibrium` | bullwheel free-body diagram (steady when Στ = 0), model skier on two ski contacts with slope and slowing ("⚠ tips here") |
| `#inertia` | Spin Lab (Spin Theorist) | `phys1.rotational-inertia` | spin bench (arms in or wide, skis on or off; I, ω, L, KE as unnumbered bars), claim cards, the flip card (side-to-side axis) |

Each mission follows the framework: hook, objectives, workbench cards, a prediction that unlocks the bench, worked examples (A6's numbers), guided items, a written answer, a knowledge check and a practice table with new numbers.

- **Final, "Spin Analyst":** 15 items, three per lesson, four rounds (A–D) of new numbers. Pass: 12 of 15 right on the first try.
- **Spin Sheet** (`#extension`): one Letter page in black, filled only from saved answers. It holds the spin, the Lift Room with the last Drive Sheet, balance, the Spin Lab, the five written answers, careers, the sources and seven of the disclaimers.
- **Report:** accuracy by lesson, slips grouped (angles and spin rates, torque and levers, the drive, balance, spinning bodies, units), written answers.
- **Video spaces:** five, one per lesson (`spin-theory.<route>.1`, unit `rotation-and-torque`).

## The model

Everything is computed in `logic/model.js` with the kit's `rotation.js` and `quantity.js`:
- **Skier:** 75 kg and center of mass 0.94 m up (from Soft Landings); ski contacts 1.50 m apart, with the center of mass 0.70 m ahead of the tail contact.
- **Spinning body:** 2.8 kg·m² arms wide, 1.2 kg·m² arms in; each ski is a 2.0 kg, 1.70 m rod with its middle 0.15 m off the axis.
- **Park Chair:** bullwheel 5.0 m across, rope 5.0 m/s, 75 : 1 at 95%, 300 kW demand, rope tensions 180 / 120 kN. These give 2.00 rad/s, 60 kN of pull, 150 kN·m at the bullwheel, and a motor at 1432 rpm and 2105 N·m.

## Kit changes

- **`rotation.js`:** `degToRev`, `degToRad`, `spinRate`, `pitchOverLimitDeg`, `rodInertia`, `parallelAxis`, `pulleyTorque`, `pulleyPull`, `gearboxIn` (pure functions, tested in `scripts/test-rotation.mjs`).
- **`quantity.js`:** kN·m (also "kN m", "kNm") read as a torque with `kind: 'torque'` (tested in `scripts/test-quantity.mjs`).

The kit names no lab.

## Wiring

- **`content/classes/activities.mjs`:** `SPIN_THEORY` and the activity: Ski, home `phys1.rotational-dynamics`, with five stages.
- **`content/classes/sport-text.mjs`:** the four Ski skill texts of spec B9.
- **`supabase/rewards.sql`:** the activity row and `spin-theory.final`.
- **`scripts/check-site.mjs`:**
  - the LABS entry
  - the eight disclaimers and where they appear
  - the five Ski topic pages and "Also in Skiing"
  - the catalog
  - the kit names
- **`scripts/test-sports.mjs`:** Spin Theory joins Ski's own labs.
- **`learning-lab/video-spaces/spaces.js` (since 2026-12-18 `labs/spin-theory.js`):** the five spaces, also listed in `docs/MEDIA-SPACES.md`.

## Tests

`node scripts/test-spin-theory.mjs` runs 60 checks. It compares:
- the model against its own formulas
- every lesson item against the spec's A7 table (prompt, answer, trap codes)
- every practice sheet and Drive Sheet cell
- the four final rounds against A10.2

It also covers the B7.3 unit checks, the upright spins, the answer leaks, the skills, the disclaimers, the brand names and the video spaces.

## Setup SQL (the owner approves, then run in order)

`supabase/curriculum.sql`, `supabase/catalog.sql`, `supabase/rewards.sql`, `supabase/mistakes.sql`.

## Naming (2026-12-18)

Owner rule: labs take their unit's title, lessons their topic's name (the Ski wording where Mathlete Ski has its own), and badges, finals and reports plain names. Ids, routes, question ids and storage keys are unchanged; the setting (the Lift Room, the Park Chair, the Drive Sheet worksheet, Marlo and Sol) is kept.

| | Old | New |
|---|---|---|
| Lab | Spin Theory | Rotation, Torque, and Mechanical Advantage |
| Lesson 1 (and badge) | Spin Count (Rev Counter) | Rotational Motion |
| Lesson 2 (and badge) | Pole Plant (Lever Hand) | Torque and Levers |
| Lesson 3 (and badge) | Lift Room (Drive Reader) | Gearboxes and Lift Drives |
| Lesson 4 (and badge) | Balance Point (Balance Keeper) | Static Equilibrium |
| Lesson 5 (and badge) | Spin Lab (Spin Theorist) | Rotational Inertia and Angular Momentum |
| Final | Spin Analyst | Unit 7 Final |
| Report | Spin Sheet | Unit 7 Report |

The lesson item bl-weight's "(Soft Landings’ model)" now reads "(the Unit 5 lab’s model)"; scripts/test-spin-theory.mjs applies that one swap to the spec's A7 prompt before its word-for-word check.
