---
slug: physics-u8-fluids-pressure-and-hydraulics
stage: implementation
status: complete
previous: lesson-specifications/approved/physics/physics-u8-fluids-pressure-and-hydraulics.md
---

# Implementation report: Glacier to Valley

**Mathlete MTB · Physics · Unit 8: Fluids, Pressure, and Hydraulics** · built 2026-12-14 at `learning-lab/glacier-to-valley/`

## 1. Gate check

- **The spec** is at `lesson-specifications/approved/physics/physics-u8-fluids-pressure-and-hydraulics.md`, with `status: approved`, approved on 2026-12-14.
  - The approval was given in advance on 2026-12-13: "I want you to do research, implement, and review (based on your own recommendations) the next physics unit. … I approve all of your recommendations. … run with it."
  - The owner then started this stage themselves with `/implement-mathlete-lesson physics-u8-fluids-pressure-and-hydraulics`.
- No implementation report existed before this one.
- The spec was read in full: yes.

## 2. Spec verification (before coding)

The spec's A10.1 script was extracted unchanged and run from the repository root with `--show`. Its output was then compared with the spec's printed A10.2:

```
$ node <scratchpad>/a10.mjs "$PWD" --show > a10.out; echo rc=$?; diff <spec's A10.2 block> a10.out && echo IDENTICAL
rc=0
IDENTICAL
(last line) Checks: 1325 passed, 0 failed.
```

| Spec item | Spec value | Recomputed | Command / method | OK? |
|---|---|---|---|---|
| The whole A10.2 output (model, 61 keys with traps, 4 practice spaces, final rounds A–D, worked examples) | as printed | identical, line for line | the A10.1 script, then `diff` | ✓ |
| NASA air at 700, 3,330 and 1,860 m | 93.28, 67.31, 80.98 kPa | the same | `fluids.js` `nasaPressure` in `test-glacier-to-valley.mjs` | ✓ |
| Tire at the start: absolute; gauge | 273.3 kPa; 206.0 kPa (2.06 bar) | the same | `toAbsolute`, `gaugeAfterMove` | ✓ |
| Rear contact patch, 588 N at 180 kPa | 32.7 cm² | 32.67 cm² | `contactPatch` | ✓ |
| Brake chain (9 mm and 18 mm pistons, 4 : 1, 100 N) | 63.62 / 254.47 mm², 6.288 MPa, 1,600 N, 3,200 N, 2,560 N, 230.4 N·m, 622 N, 6.22 m/s² (0.635 g) | the same | `brakeChain`, `hydraulicForce` | ✓ |
| Caliper travel per 8 mm of master stroke | 0.5 mm | 0.5 mm | `pistonTravel` | ✓ |
| Bolt A density from weighing | 4.54 g/cm³ (20.0 cm³) | the same | `volumeFromWeighing`, `densityFromWeighing` | ✓ |
| Damper: area ratio; oil at 0.2 and 2 m/s; three ports | 28.4; 5.69 and 56.9 m/s; 75.9 m/s | the same | `continuitySpeed` | ✓ |
| ρgh per 100 m; across the climb (ρ = 1.15 as shown) | 1.13 kPa; 29.6 kPa | the same | `pressureAtDepth` with the shown ρ | ✓ |

**Corrections:** none needed.

## 3. What was built

Four lessons on the kit's mission shell, one per Unit 8 topic:
- **Start Gate** (`#gate`), badge Gauge Reader
- **The Squeeze** (`#squeeze`), badge Force Multiplier
- **The Lift** (`#lift`), badge Summit Reader
- **The Fork** (`#fork`), badge Flow Tracer

They lead to the final, **Glacier Mechanic** (12 items, four rounds, pass at 10 on the first try), and the one-page **Pressure Sheet**. `docs/GLACIER-TO-VALLEY.md` describes the experience in full.

**Decisions within the spec's latitude:**
- **The benches:**
  - a patch bench (Lesson 1)
  - a brake bench (Lesson 2)
  - a lift ride and a parts box (Lesson 3)
  - a damper bench with a Bernoulli pipe (Lesson 4)
  - None shows a number a question asks for, and check-site and the browser run both check this.
- **Question ids** follow A7 and are lowercase. There are 78 bank items and 98 tracked kinds over the unit's 15 skills.
- **The report** groups slips into seven kinds: units, pressure, gauges, hydraulics, air, buoyancy and flow.
- **Reused:** the Algebra 1 workbench, predict, written-response, tutor and report components (`dream-line-project/components/`), plus `ask.js`, `quantity.js`, `kinematics.js` and the floating calculator (hidden on the final).
- **The kit:**
  - A new `lesson-kit/fluids.js` holds the pressure, atmosphere, buoyancy, hydraulic and flow formulas. It names no lab.
  - `quantity.js` gained the pressure, area, volume and density kinds, and reads `cm2` as cm². This is B2's kit work.

**Deviations, for the reviewer:**
1. **Lesson 1's route is `#gate`, not B1's `#start`.**
   - The shell's routes are `start, board, <missions>, final, extension, report`. A mission called `start` collided with the shell's opening page, so `#start` showed the opening instead of Lesson 1. The browser run found this.
   - The mission was renamed `gate`: it keeps the title "Start Gate", and the topic pages link `#gate`.
   - The unit tests now check that no mission id is a shell route. The lesson's story hook was also left on the old key, and is fixed and checked too (§5).
2. **The brake bench's arrows use a square-root scale, not a linear one.** On a linear scale, the 3,200 N clamp would be 32 times the finger's arrow. Square-root lengths keep both on one drawing. The description says so, and no numbers are shown.
3. **The parts box shows the spacer's reading in water** (34.00 g). The spec gives the spacer's volume; the reading is derived from it with the shown water density, not typed in.
4. **SETUP_NOTE also appears on the lift ride**, besides the places B6 lists.
5. **The contact patch is drawn as an oval of fixed 5.0 cm width** that grows longer with the area. This is a drawing choice; the area is to scale on the 1 cm grid.

## 4. Every file created or modified

| File | New / modified | Why |
|---|---|---|
| `learning-lab/glacier-to-valley/index.html` | new | the lab page |
| `learning-lab/glacier-to-valley/main.js` | new | the only file that talks to the site: progress, auth, Exit (default `classes/physics/fluids/`) |
| `learning-lab/glacier-to-valley/glacier-to-valley.js` | new | the LAB config: four pages, the final, the Pressure Sheet, the report |
| `learning-lab/glacier-to-valley/logic/model.js` | new | story, the six notes, facts, references, careers, the model on `fluids.js`, shown values |
| `learning-lab/glacier-to-valley/logic/questions.js` | new | A7 items, A8 misconceptions, practice, written items, missions, final rounds |
| `learning-lab/glacier-to-valley/logic/workbench.js` | new | 15 workbench cards |
| `learning-lab/glacier-to-valley/components/labs.js` | new | patch bench, brake bench, lift ride, parts box, damper bench |
| `learning-lab/glacier-to-valley/components/sheet.js` | new | the opening drawing and the Pressure Sheet |
| `learning-lab/glacier-to-valley/styles/glacier-to-valley.css` | new | styles scoped under `.gtv`, print rules for one Letter page |
| `learning-lab/lesson-kit/fluids.js` | new (kit) | fluids formulas; names no lab |
| `learning-lab/lesson-kit/quantity.js` | modified (kit) | pressure, area, volume, density kinds; `cm2` → cm² |
| `content/classes/activities.mjs` | modified | the Glacier to Valley activity, 98 kinds → 15 skills; home `phys1.fluids`; `#gate`, `#squeeze`, `#lift`, `#fork` |
| `supabase/rewards.sql` | modified | the `glacier-to-valley` activity row and the `glacier-to-valley.final` row (12 ids) |
| `scripts/check-site.mjs` | modified | the LABS entry, the Glacier to Valley block (disclaimers and where they appear, no bench numbers, topic links, no brands, kit checks), the kit-coupling regex |
| `scripts/test-glacier-to-valley.mjs` | new | the lab's unit tests, seeded from A10.1 |
| `scripts/test-fluids.mjs` | new | `fluids.js` tests |
| `scripts/test-quantity.mjs` | modified | the new kinds and the digit-power rule |
| `curriculum/mtb-research/used-concepts.md` | modified | a row for Glacier to Valley; the "not yet used" tire contact and tire pressure entries updated |
| `docs/GLACIER-TO-VALLEY.md` | new | the build write-up |
| `lesson-specifications/reports/physics-u8-fluids-pressure-and-hydraulics-implementation.md` | new | this report |

**Generated** (by `build-classes.mjs`, `build-catalog.mjs` and `build-knowledge-base.mjs`):
- **Course and topic pages:**
  - `index.html`, `classes/index.html`, `classes/physics/index.html`
  - the Unit 8 topic pages (`fluids`, `pressure-and-density`, `fluid-statics`, `fluid-flow`), plus `temperature-and-heat` (the builder's "nearby topics" wording)
  - `classes/topic-index.json`, `js/assignables.js`
  - `ski/classes/physics/` (the index and the Unit 8 pages, which list Glacier to Valley under "Also in MTB")
- **SQL:** `supabase/curriculum.sql` and `supabase/catalog.sql`
- **Knowledge base:** `curriculum/course-map/physics.md`, `curriculum/lesson-library/index.md`, `curriculum/mtb-research/sources.md` and `curriculum/standards/index.md`

The research brief (`curriculum/mtb-research/physics-u8-fluids-pressure-and-hydraulics.md`) and the approved spec were written in the earlier stages.

## 5. Checks run (actual output)

| Check | Command | Result (pasted) |
|---|---|---|
| Spec key script | A10.1, extracted and run with `--show` | `Checks: 1325 passed, 0 failed.` (identical to A10.2) |
| Lab unit tests | `node scripts/test-glacier-to-valley.mjs` | `Checks: 1366 passed, 0 failed.` |
| Kit: fluids | `node scripts/test-fluids.mjs` | `fluids.js: 23 passed, 0 failed` |
| Kit: quantity | `node scripts/test-quantity.mjs` | `149/149 passed` |
| Site checks | `node scripts/check-site.mjs` | `807/807 checks passed.` |
| Offline unit suites | every `scripts/test-*.mjs` except the 11 live-Supabase suites in CLAUDE.md | `offline suites: 55 run, failures: none` |
| Browser run-through | headless Chrome (`puppeteer-core`, scratchpad script `gtv-e2e.mjs`), the site served locally | `35/35 passed` (below) |
| Screenshots reviewed | opening, patch, brake, lift, sheet at 1280 px; damper at 390 px | two drawing fixes, below |

**The browser run (final output):**

```
PASS  Opening: title, the race disclaimer (B6 #4) and the setup disclaimer
PASS  gate: a trap answer (sg-psi) is marked wrong with its misconception feedback
PASS  gate: 1 prediction(s) locked in, every card answered (18), none missing
PASS  gate: the disclaimers the spec puts here are on the page
PASS  gate: the story hook is on the page and nothing reads "undefined"
PASS  gate: the lesson's badge is earned
   (the same five checks for squeeze (23 cards), lift (24) and fork (17))
PASS  Lift ride: the arrow key moves the car 100 m (700 → 800 m), the Start preset goes to 3330 m, and the change is announced
PASS  Parts box: lowering bolt A into water shows its given reading (70.80 g)
PASS  No bench shows a lesson answer with its unit (B3)
PASS  After a reload the board keeps the progress: 4 of 4 missions, final unlocked, the written answers
PASS  Final: 12 items answered right on the first try
PASS  Final: passed, Glacier Mechanic
PASS  Pressure Sheet: saved answers (e.g. the clamp 3200 N, the gauge at the start) and the final line
PASS  Pressure Sheet: all six disclaimers
PASS  Pressure Sheet prints on one Letter page (asking for page 2 fails)
PASS  Report: slips by kind (seven groups) and the mechanic’s notes
PASS  390 px: no page scrolls sideways
PASS  Reduced motion: the damper bench is still (no pause button, arrows shown)
PASS  390 px: bench controls are at least 44 px tall
PASS  No page errors
35/35 passed
```

**What the run-through and the screenshots found, and what was fixed:**
1. **The mission id `start`** collided with the shell's route, so Lesson 1 never opened. It was renamed `gate` (deviation 1), and a unit check was added.
2. **Lesson 1's story hook was missing.** After the rename, the page still read `HOOKS.start`, which no longer existed. It now reads `HOOKS.gate`.
   - A unit check now requires every `HOOKS.<id>` to name a mission. It was confirmed to fail on the old line: `FAIL … ["start","squeeze","lift","fork"]`.
   - The browser run now checks each lesson's hook text, and that no page shows "undefined".
3. **The brake drawing ran off its right edge** with the larger forces, and cut off the label "caliper: two pistons a side".
   - The drawing is now 780 wide, with arrow scale 2.2·√F.
   - Worst case (150 N, 5 : 1, 8 mm → 22 mm): the right edge reaches 767 of 780, and the left arrows stop at 273, clear of the travel strip at 226.
   - The label sits above the caliper.
4. **The lift graph's "ρgh line (dashed)" label sat on the line.** It now sits below it, at 1,000 m.

All checks above were re-run after these fixes.

## 6. Incomplete or not verified

- **The browser run is not in the repository.** It's a scratchpad script, so the reviewer should re-run their own.
- **Keyboard:** the browser run exercised the lift ride's keyboard control only. There was no keyboard-only pass of every bench.
- **Live data was not tested.** Saving progress to Supabase, XP and the badge rows were not run (the live suites are off-limits unprompted). The run used local progress only.
- **No real printer was used.** "Prints on one Letter page" was checked with Chrome's PDF output.
- **Phone width:** at 390 px the damper drawing is small but readable. Its labels are the smallest text in the lab, and the reviewer may want them larger.

## 7. Owner actions

- **SQL to re-run** in the Supabase SQL Editor, in this order:
  1. `supabase/curriculum.sql`
  2. `supabase/catalog.sql`
  3. `supabase/rewards.sql`
- **Nothing is committed.** The lab, the kit changes, the generated pages and SQL, the brief, the spec, the docs and this report are all uncommitted.
- **Decision needed:** whether to accept Lesson 1's route as `#gate` (deviation 1). The alternative is a shell change to allow `start`, which would touch every lab.
- **Next step:** `review-mathlete-lesson physics-u8-fluids-pressure-and-hydraulics`.
