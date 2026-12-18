---
slug: ski-physics-u8-fluids-pressure-and-hydraulics
stage: implementation
status: complete
previous: lesson-specifications/approved/physics/ski-physics-u8-fluids-pressure-and-hydraulics.md
---

# Implementation report: Float

## 1. Gate check

- **The spec:** `lesson-specifications/approved/physics/ski-physics-u8-fluids-pressure-and-hydraulics.md`, `status: approved`, approved on 2026-12-17.
  - Approval note: "Approved in chat (Gate B): "I approve on both" … video spaces in Ski labs, … the proposed Ski wording and hooks, the proposed cinder-peak.md rows and kit additions, finals as drafted, and every other open question at its drafted default."
- **Read in full:** yes.
- **Not already built:** no implementation report existed for this slug.

## 2. Spec verification (before coding)

The spec's own A10.1 key script was re-run against the live kit after the kit additions (B2) were written. It printed `Checks: 3150 passed, 0 failed.`

| Spec item | Spec value | Recomputed | Command / method | OK? |
|---|---|---|---|---|
| Model skier's weight | 784 N | 784 N | `M.W` (80 × 9.8) | ✓ |
| Snowcat ground pressure | 7.12 kPa | 7.1227 kPa | `pressure(10780 g, 2 × 1.648 × 4.5)` | ✓ |
| Holding pressure (two 80 mm cylinders, 1,500 kg) | 1.46 MPa | 1.4622 MPa | `holdPressure(14700, 80, 2)` | ✓ |
| Pump-piston push | 459 N | 459.375 N | `HOLD_P × circleArea(20)` | ✓ |
| Chain output | 14,700 N | 14,700 N | `hydraulicChain(...).forceTotal` | ✓ |
| Strokes to lift 0.30 m | 384 | 384 | `OIL ÷ (circleArea(20) × 25)` | ✓ |
| Water column over 500 m | 4,900 kPa | 4,900 kPa | `pressureAtDepth(0, 1000, 500)` | ✓ |
| Air at 1,800 m / 2,300 m | 81.6 / 76.7 kPa | 81.577 / 76.668 kPa | `nasaPressure` | ✓ |
| Hose / nozzle speed | 0.849 / 113 m/s | 0.8488 / 113.18 m/s | `continuitySpeed` | ✓ |
| Damper port ratio | 48 | 48 | `circleArea(24) ÷ (3 × circleArea(2))` | ✓ |
| Buoyancy in powder, 0.080 m³ at 70 kg/m³ | 54.9 N | 54.88 N | `buoyantForce` | ✓ |
| All 85 A7 answers | A7 table | match to printed figures | `test-float.mjs` §2 | ✓ |
| Practice spaces | 33, 45, 33, 24 sheets | 33, 45, 33, 24 | `test-float.mjs` §4 | ✓ |
| Final rounds A–D | A9 round table | all 44 number answers match; `f-sq-bern` right in every round | `test-float.mjs` §5 | ✓ |

**Corrections found:** none. No spec number was wrong.

## 3. What was built

- **The lab:** `learning-lab/float/`, on the kit's mission shell. It has four lessons, each with its own route:
  - `#air`, Mostly Air
  - `#blade`, The Blade
  - `#line`, The Line
  - `#squeeze`, The Squeeze
- **After the lessons:**
  - the final, "Snow Lab Analyst": 12 items in four rounds, pass mark 10, first try
  - the printable Snow Lab Notebook
  - the session report, with slips in eight groups
- **Benches:**
  - footprint bench and snow core
  - blade bench, with the travel strip
  - line bench, with the NASA graph and its data table, and the pond
  - nozzle bench, with qualitative Bernoulli tubes
  - damper bench
  - snow view
- **Reused:** the Algebra 1 workbench, predict, written-response, tutor and report components, the same way Spin Theory uses them. Also reused are Spin Theory's review patterns:
  - one guided item at a time (`seq`)
  - later activities gated until earlier items are answered (`gate`)
  - written samples that wait for the saved answer and the items they quote

**Decisions within the spec's latitude** (the reviewer should confirm these):
1. **A-codes in prompts.** The spec's reference codes ("(A4)", "A11") were left out of what students read. The test compares prompts with A7 with those codes removed.
2. **Hints the spec left as "…".** These were written: `sq-bern` hint 3, `kc-sq-2` hints 2–3 and `kc-sq-3` hints 2–3. `kc-sq-3`'s wrong options each got their own feedback; the spec writes "others → `faster-higher-pressure` / `same-everywhere`".
3. **Feedback on every wrong option.** Every wrong choice option has its own feedback, written within A8's wording.
4. **Footprint bench.** The load slider steps by 2 N (500–1,000), so 784 N can be reached, and there is also a typed load box. The unit switch (kPa / psi / kgf/cm²) changes only the axis words, because the bars carry no numbers.
5. **Blade bench.** The cylinder slider runs from 40 to 100 mm, so the prediction's 40 mm preset fits.
6. **Snow-core grid.** It stays closed until `ai-air` and `ai-machine-air` are answered, because its 100 squares can be counted.
7. **NASA table.** It lists 0, 500, 1,000, 3,500 and 4,000 m, heights no question asks about. The line's own heights are left to the student.
8. **Workbench examples of my own.** Three examples first matched an answer, and the test caught each one:
   - the gauge example now uses 90.0 kPa air (it was 80.0, inside `f-ln-air` round A's window)
   - the damper example now uses a 30 mm piston and a 6.0 mm port (a 4.0 mm port matched `kc-bl-2`'s 4 mm)
   - the buoyancy card now says "New snow is far less dense than water" (it quoted 70 kg/m³, `ai-core`'s answer)
   - The Bernoulli card's example is a stream between two rocks, not a thumb over a hose, which is round D's case.
9. **Booster example.** The worked example's p(2,050 m) = 79.1 kPa sits inside `f-ln-air` round A's ±1% window (79.6 at 2,000 m). It is a different height, and the spec's A10 checks exact values only, so it was kept. The test lists it as allowed.
10. **`ai-machine`.** Its two spec traps, 0.00238 (`inverted-rate`) and 0.00263 (`multiplied`), fall in one 0.01 window, so the lab keeps only the first. A student who multiplies gets the inverted-rate feedback.
11. **`sq-damp-fast`.** It has exactly the spec's two traps. An extra `ratio-upside-down` trap was removed while testing.
12. **The kit's `no-unit` code.** A8 lists it, so the lab names it (`KIT_CODES`) and groups it under Units.
13. **The Notebook's source list.** Each source shows its label as the link text, not the URL. B7.11 asks that no maker's name appear, and three source URLs (F8, F9, F13) contain makers' names. The links still work.
14. **The kit-coupling list** gets `learning-lab/float`, `float.js` and the crew and artifact names, not the bare word "float", which the kit uses as "floating point".

## 4. Every file created or modified

| File | New / modified | Why |
|---|---|---|
| `learning-lab/float/index.html` | new | The page (from Spin Theory's) |
| `learning-lab/float/main.js` | new | Site glue: progress, auth, back link, video spaces |
| `learning-lab/float/float.js` | new | The four lessons, the final, the Notebook and the report config |
| `learning-lab/float/logic/model.js` | new | A5 model, disclaimers, facts, sources, practice spaces, rounds |
| `learning-lab/float/logic/questions.js` | new | A7 items, A8 codes, practice, finals, missions, skills |
| `learning-lab/float/logic/workbench.js` | new | Workbench cards and worked examples |
| `learning-lab/float/components/labs.js` | new | The benches and drawings |
| `learning-lab/float/components/sheet.js` | new | Opening art and the Snow Lab Notebook |
| `learning-lab/float/styles/float.css` | new | Styles under `.flt`, including phone and print |
| `learning-lab/lesson-kit/quantity.js` | modified | kgf/cm² and ksc as pressures (B2) |
| `learning-lab/lesson-kit/fluids.js` | modified | `KGF_CM2_KPA`, `voidFraction`, `submergedFraction`, `holdPressure`, `hydraulicChain` (B2) |
| `scripts/test-quantity.mjs`, `scripts/test-fluids.mjs` | modified | Checks for the kit additions |
| `scripts/test-float.mjs` | new | The lab's unit tests (62 checks) |
| `content/classes/activities.mjs` | modified | `FLOAT` map and the activity |
| `content/classes/sport-text.mjs` | modified | Ski wording of `phys1.fluids.pascal` |
| `content/classes/sport-hooks.mjs` | modified | Ski hooks for `fluid-statics` and `fluid-flow` |
| `supabase/rewards.sql` | modified | Activity row and `float.final` |
| `scripts/check-site.mjs` | modified | LABS entry, B6 checks, topic pages, catalog, kit coupling |
| `scripts/test-sports.mjs` | modified | Float among Ski's own labs |
| `learning-lab/video-spaces/spaces.js` | modified | Four spaces |
| `docs/VIDEO-SPACES.md` | modified | Float listed, 79 spaces |
| `curriculum/ski-research/used-concepts.md` | modified | Float's row |
| `docs/FLOAT.md` | new | The build write-up |
| this report | new | |

**Generated** (by `build-classes`, `build-catalog`, `build-mistakes` and `build-knowledge-base`):
- the Ski and MTB Physics topic and unit pages: `ski/classes/physics/{pressure-and-density,fluids,fluid-statics,fluid-flow}/`, `classes/physics/…` and the course indexes
- `ski/classes/topic-index.json`, `ski/index.html`, `js/assignables.js`
- `supabase/curriculum.sql`, `catalog.sql`, `mistakes.sql`
- `curriculum/course-map/physics.md`, `lesson-library/index.md`, `standards/index.md`, `ski-research/sources.md`

`cinder-peak.md` needed no change: it already lists the unit's shared numbers.

## 5. Checks run (actual output)

| Check | Command | Result (pasted) |
|---|---|---|
| Spec key script | `node float-keys.mjs <repo>` (spec A10.1) | `Checks: 3150 passed, 0 failed.` |
| Lab unit tests | `node scripts/test-float.mjs` | `Float: 62 passed, 0 failed` |
| Kit tests | `test-quantity`, `test-fluids` | `166/166 passed`; `fluids.js: 30 passed, 0 failed` |
| Site checks | `node scripts/check-site.mjs` | `930/930 checks passed.` |
| Offline unit suites | all 67 `scripts/test-*.mjs` except the 11 live-Supabase suites | every one passes, for example `test-glacier-to-valley: Checks: 1369 passed, 0 failed.`, `test-sports: 57 passed, 0 failed`, `test-video-spaces: 13 passed, 0 failed.`, `test-spin-theory: 72 passed, 0 failed`, `test-mistakes: 23 passed, 0 failed` |
| Builders | `build-classes`, `build-catalog`, `build-mistakes`, `build-knowledge-base` | `wrote 550 files …`; catalog written; `wrote supabase/mistakes.sql: 1820 names; every code named`; `knowledge base: 6 course maps, 46 activities in the library, 366 references indexed` |
| Browser run-through | headless Chrome (puppeteer-core in the scratchpad), served locally | `40/40 passed` |
| Screenshots reviewed | opening at 1280 px; every bench at 1280 and 390 px | Label collisions fixed: the footprint band label over the axis caption, "pump piston" over "push" and over "joystick", the travel-strip labels, the nozzle labels under the droplets, the marker label, and an oversized thick-oil toggle. Re-captured and clean. |

**What the browser run-through covered:**
- the opening, with its fiction and snow-safety notes
- each lesson:
  - one trap answer marked wrong, with its own feedback
  - only the first guided item open until it is answered
  - every prediction locked in, and every item opened in turn and answered right
  - the written sample opening only after the answers
  - the B6 disclaimers on the page
  - no "undefined" or "NaN"
  - the badge earned
- after a reload: 4 of 4 missions kept
- the final at exactly the pass mark: two traps first, then 10 of 12 right on the first try, passed
- the Notebook: the four pages, the written answers, the seven disclaimers and OpenStax, printing on one Letter page
- the report: every slip group and the written answers
- at 390 px: no page scrolls sideways, and the bench controls are 44 px or taller
- reduced motion: the Play buttons read "Motion is off" and are disabled
- the toggles carry `aria-pressed`
- no page errors

The script and screenshots are in `/private/tmp/claude-501/s/105793505876/scratchpad/flt/`.

## 6. Incomplete or not verified

- **Optional photos (B5):** no cover or night-grooming photo was placed. The spec makes them optional, and they would need `mathlete-visual-researcher` and licence checks.
- **Keyboard:** no full keyboard-only walk-through was done. Toggles are buttons with `aria-pressed` and sliders are native ranges, but tab order was not walked.
- **Screen reader:** not tested with one.
- **The live database:** not touched. The SQL below has not been run.
- **Video spaces:** they exist, but the clips are the owner's to upload.

## 7. Owner actions

- **SQL to run, in order, once you approve:** `supabase/curriculum.sql`, `supabase/catalog.sql`, `supabase/rewards.sql`, `supabase/mistakes.sql`.
- **Commit:** nothing is committed or staged.
- **Decisions to confirm at review:** the build choices in §3, especially:
  - item 9, the booster example inside `f-ln-air` round A's window
  - item 10, `ai-machine`'s second trap dropped
  - item 13, source labels shown instead of URLs in the Notebook
- **Next step:** `review-mathlete-lesson ski-physics-u8-fluids-pressure-and-hydraulics`.
