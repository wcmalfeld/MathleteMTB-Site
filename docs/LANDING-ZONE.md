# Landing Zone

**Mathlete Ski · Physics · Unit 2: Kinematics (Motion in One and Two Dimensions)** · `learning-lab/landing-zone/` · built 2026-12-17

The spec is `lesson-specifications/approved/physics/ski-physics-u2-kinematics.md` (Gate B 2026-12-17). The research brief is `curriculum/ski-research/ski-physics-u2-kinematics.md`. The implementation report is `lesson-specifications/reports/ski-physics-u2-kinematics-implementation.md`.

Cinder Peak Terrain Park's crew has the test-day sheet for Tabletop 4: a speed trap at the lip, five start poles up the inrun, and a camera side on. The student is the crew's line analyst. Marlo Senn, the crew lead, asks one question: before anyone drops in, how fast is the skier at the lip, and where does each start pole land? Five lessons take the student from the trap to the landing zones. They finish with the Line Sheet. The Engineer benches and Test Run 7 are optional, for the Lead Line Analyst badge.

## The spec check

The spec's A10 scripts (`model.mjs`, `items.mjs`, `check.mjs`) were run before building and again after: 1705 passed, 0 failed. No spec number needed correcting.

The lab's model (`logic/model.js`) builds Tabletop 4 on the kit's `kinematics.js` and `vec.js`. `scripts/test-landing-zone.mjs` recomputes it independently, with its own piecewise deck, slope and flat touchdown. It checks:
- the A5 table;
- the window edges (9.1304 and 10.1853 m/s);
- Test Run 7;
- the worked examples;
- every key, against the spec's A7 rows.

## The experience

- **The opening:** Tabletop 4 to scale, the fiction and safety notes, and "Pick your level" (Explore, Apply or Engineer; Apply is the default).
- **Lesson 1, Speed Trap:**
  - The trap bench offers the five start poles, "Run it again", "Flip the frame" and "Filmer's view". It shows only the trap time, never a speed.
  - A filmer strip, then acceleration and signs.
  - Badge: Trap Reader.
- **Lesson 2, Lap Graphs:**
  - The graph bench stacks x–t, v–t and a–t on one time axis.
  - Controls: a time cursor (step 0.1 s), Tangent, Chord, and Shade area. Chord and area use marked times in steps of 0.5 s. Shaded pieces show base and heights only.
  - Badge: Lap Reader.
- **Lesson 3, Inrun to Run-out:**
  - An equation picker; the inrun bench (two stages, with speed bars); the run-out stop with a doubled-speed ghost; a snowball drop.
  - Badge: Two-Stage Solver.
- **Lesson 4, Arrows at the Lip:**
  - The vector board: inrun, ramp, foot and lip velocities and touchdown, on a grid with no printed values.
  - Badge: Vector Builder.
- **Lesson 5, Landing Zones:**
  - The zone bench offers a lip speed from 5 to 12 m/s in steps of 0.5 (slider and typed box), plus start-pole presets.
  - It shows the path with dots every 0.10 s, projections onto both axes, and a speed band that shades the settings landing on the slope. It reports the zone only.
  - Badge: Zone Finder.
- **Every lesson has:**
  - the hook and objectives;
  - "In plain words" (open at Explore) and "Go deeper" (open at Engineer);
  - the safety note;
  - a predict-first step with its reveal;
  - worked examples computed from the model;
  - the workbench cards, guided practice and a knowledge check;
  - independent practice (fresh sheets);
  - an optional Engineer bench (open at Engineer);
  - a written reflection. Its sample response opens only after the student saves an answer of their own, and the sample explains the method without quoting any computed answer (review F1);
  - the badge card.
- **Engineer challenge, Test Run 7:** eight graded parts and a note to Marlo. It's optional and needs the note.
- **Final, Line Analyst:** 15 items (three per lesson) over four rounds, A to D. The pass mark is 12, on the first try.
- **Line Sheet:** one Letter page built from saved answers, plus an Engineer page that prints second once Engineer work is saved.

## Phone width

On screens 640 px wide or less, each drawing keeps a minimum width (540 px for the jump, 460 px for the bars, strips and vector board, 380 px for the ramp), so its labels stay at 9 px or more. The drawing's frame scrolls sideways, and takes keyboard focus only while it overflows (review F2). Small labels have a halo so they stay readable where they cross a line.

## Kit changes

`lesson-kit/kinematics.js` gained `touchdownOnProfile(vx, vy, g, points)`: the first touchdown of a drag-free flight on a piecewise-linear ground profile. `scripts/test-kinematics.mjs` has 5 new tests for it. It matches Soft Landings' own `run()` at 121 speeds, and Soft Landings is unchanged.

## Wiring

- `content/classes/activities.mjs`: a Ski lab, home `phys1.kinematics`. Its lessons route to `#trap`, `#graphs`, `#inrun`, `#arrows` and `#zones` on the five Unit 2 topics.
- `content/classes/sport-text.mjs`: the Ski wording for `phys1.accelerated-motion.multi-stage`.
- `supabase/rewards.sql`: the activity row and `landing-zone.final`.
- `learning-lab/video-spaces/spaces.js`: six rider-video spaces, one per lesson and one for the challenge.
- `scripts/check-site.mjs`: the LABS entry, the disclaimers word for word and where they go, the topic links, "Also in Skiing", the catalog, the levels, the model on the kit, and kit coupling.
- `scripts/test-sports.mjs`: Landing Zone added to Ski's own labs.
- `curriculum/ski-research/used-concepts.md`: terrain-park jump kinematics.

## Setup SQL

Re-run in the Supabase SQL Editor: `supabase/curriculum.sql`, `supabase/catalog.sql`, `supabase/rewards.sql`, `supabase/mistakes.sql`.

## Tests

- `node scripts/test-landing-zone.mjs`: 60 checks, including one that no written sample quotes a computed answer.
- `node scripts/check-site.mjs`.
- `node scripts/test-kinematics.mjs`.

## Naming (2026-12-18)

Owner rule: labs take their unit's title, lessons their topic's name, and badges, finals and reports plain names. Ids, routes, question ids and storage keys are unchanged; the setting (Cinder Peak Terrain Park, Tabletop 4, Marlo Senn, Test Run 7) is kept.

| | Old | New |
|---|---|---|
| Lab | Landing Zone | Kinematics: The Science of Motion |
| Lesson 1 (and badge) | Speed Trap (Trap Reader) | Motion in One Dimension |
| Lesson 2 (and badge) | Lap Graphs (Lap Reader) | Motion Graphs |
| Lesson 3 (and badge) | Inrun to Run-out (Two-Stage Solver) | Constant Acceleration and Free Fall |
| Lesson 4 (and badge) | Arrows at the Lip (Vector Builder) | Vectors |
| Lesson 5 (and badge) | Landing Zones (Zone Finder) | Projectile Motion |
| Optional challenge badge | Lead Line Analyst | Unit 2 Challenge |
| Final | Line Analyst | Unit 2 Final |
| Report | Line Sheet | Unit 2 Report |
