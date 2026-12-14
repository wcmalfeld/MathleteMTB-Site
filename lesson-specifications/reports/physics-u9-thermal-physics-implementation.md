---
slug: physics-u9-thermal-physics
stage: implementation
status: complete
previous: lesson-specifications/approved/physics/physics-u9-thermal-physics.md
---

# Implementation report: Hot Rotor

**Mathlete MTB · Physics · Unit 9: Thermal Physics** · built 2026-12-14 at `learning-lab/hot-rotor/`

## 1. Gate check

- **The spec** is at `lesson-specifications/approved/physics/physics-u9-thermal-physics.md`, with `status: approved`, approved on 2026-12-14. Approval note: 'Gate B in chat: "approve Hot Rotor spec with all defaults"…'.
- The owner started this stage with `/implement-mathlete-lesson physics-u9-thermal-physics`.
- No implementation report existed before this one.
- The spec was read in full: yes.

## 2. Spec verification (before coding)

I extracted the spec's A10.1 script unchanged, ran it from the repository root with `--show`, and compared its output with the spec's printed A10.2:

```
$ node <scratchpad>/a101.mjs "$PWD" --show > a101-out.txt
$ diff <(sed '/^$/d' a101-out.txt) <(sed '/^$/d' <spec's A10.2 block>) && echo IDENTICAL
IDENTICAL
(last line) Checks: 3337 passed, 0 failed.
```

| Spec item | Spec value | Recomputed | Command / method | OK? |
|---|---|---|---|---|
| The whole A10.2 output (model, the bank with traps, 5 practice spaces, final rounds A–D, worked examples) | as printed | identical, line for line | the A10.1 script, then `diff` | ✓ |
| Valley and start air (NASA model, F17) | 10.5 °C; −6.572 °C | the same | `thermal.js` + the model in `test-hot-rotor.mjs` | ✓ |
| One stop from 15 m/s, 100 kg, front 60% | KE 11,250 J; front 6,750 J; rear 4,500 J | the same | `heat`, model | ✓ |
| Ring's heat capacity; the rise; the centre | 45.2 J/°C; 149.3 °C; 41.4 J/°C | the same | `heatCapacity`, `riseFrom` | ✓ |
| Steep section (20%, 10 m/s) | PE 1,922 W; drag 205.3 W; brakes 1,717 W; front 1,030 W; 20 s rise 455.8 °C | the same | model | ✓ |
| The study's halt; to reach it | 276.9 °C; 12,040 J; 20.03 m/s | the same | `kToC`, `heat` | ✓ |
| Steady plateau at h = 4.0 W/°C | 268 °C | the same | `steadyTemp` | ✓ |
| Radiation at the halt | 52.16 W (0.02011 m² band) | the same | `radiationPower` | ✓ |
| Tire: tent → start (sealed, 7.0 L) | absolute 273.3 → 248.5 kPa; gauge 181.2 kPa; n 0.7853 mol; warm in the valley, 194 kPa | the same | `pressureAtFixedVolume`, `moles` | ✓ |
| The descent's PE | 2,577,000 J | the same | model (g = 9.8) | ✓ |

**Corrections:** none. No spec number needed correcting.

## 3. What was built

The lab is the Unit 9 sequel to Glacier to Valley. It has the same fictional team: Ardoise Racing, Sacha Vidal (they/them) and Inès. It is built on the kit's mission shell (`mountMissions`) and on the shared Algebra/Physics components (workbench, predict, written response, tutor, report blocks, badges).

**The five lessons**, one per topic, each with its own route, so every topic page opens its own lesson:

| Lesson | Route | Bench | Badge |
|---|---|---|---|
| The Readout | `#readout` | readout | Scale Reader |
| One Hard Stop | `#stop` | stop | Heat Counter |
| Cool Down | `#cool` | cooling | Cooling Designer |
| Cold Start | `#cold` | lift | Gas Law Mechanic |
| One Way Down | `#oneway` | one-way | One-Way Thinker |

**The final, Heat Mechanic:** 15 items, four rounds, passes at 12 right on the first try.

**The Heat Sheet** is one Letter page in print.

**The report** groups slips into eight kinds.

**Kit:**
- `lesson-kit/thermal.js` is new. It is pure, names no lab, and has its own tests.
- `quantity.js` gained the specific-heat and heat-capacity kinds. A temperature unit is recognised but isn't a quantity kind, so "149 °C" in a quantity box is `wrong-unit`.

**The bank:** 87 A7 items, practice sheets for 5 kinds and 18 worked-example cards, giving 112 tracked kinds over all 15 skills.

**Decisions within the spec's latitude:**

1. **No `energybars.js` on the benches (B2 said reuse it where it fits).** Its `energyChart` prints bar values, and B3 says no bench prints a number a question asks for. The stop and one-way benches therefore draw their own unnumbered bars and strips.
2. **Narrower readout drawing.** The readout drawing is narrower (460 × 380) than the other benches, so the three scales stay readable at phone width. At ≤ 640 px it keeps a 420 px minimum and scrolls inside its own box, as in Glacier to Valley.
3. **The conduction arrow.** Its size takes the centre to be halfway between the ring and the air. This is a drawing choice only: no answer uses it.
4. **The cooling trace models convection only.** That is the spec's plateau model, T = T_air + P/h. The radiation and conduction arrows beside it are drawn to the model but don't feed the trace, and the bench's "Left out" line says so.
5. **The lift bench's first-law ledger** (ring or air spring) uses illustrative arrow sizes, labelled "illustrative sizes", because the spec gives no numbers for them.
6. **"Run backwards" on the one-way bench waits for the student's guess** (often / now and then / practically never), as its predict-first. It then runs 10,000 seeded shuffles.
7. **Answer-box examples.** Each quantity box's example ("a pressure, e.g. …") is chosen so it never falls inside its own answer's window. For the gauge-pressure practice the example is "3.5 bar".
8. **Practice hints at t = 0.** The Lesson 1 temperature-conversion practice hints describe the offset instead of printing the value, so no hint gives its own answer when the start is 0 °C.

## 4. Every file created or modified

| File | New / modified | Why |
|---|---|---|
| `learning-lab/hot-rotor/index.html` | new | the page |
| `learning-lab/hot-rotor/main.js` | new | site wiring (progress, auth, breadcrumb, Exit → `classes/physics/specific-heat/`) |
| `learning-lab/hot-rotor/hot-rotor.js` | new | the LAB config: five pages, final, Heat Sheet, report |
| `learning-lab/hot-rotor/logic/model.js` | new | story, notes, facts, references, careers, model |
| `learning-lab/hot-rotor/logic/questions.js` | new | A7 bank, misconceptions, practice, written items, missions, final rounds |
| `learning-lab/hot-rotor/logic/workbench.js` | new | 18 worked-example cards |
| `learning-lab/hot-rotor/components/labs.js` | new | the five benches |
| `learning-lab/hot-rotor/components/sheet.js` | new | opening drawing and the Heat Sheet |
| `learning-lab/hot-rotor/styles/hot-rotor.css` | new | styles scoped under `.hr`, print rules |
| `learning-lab/lesson-kit/thermal.js` | new | the kit's thermal engine (B2) |
| `learning-lab/lesson-kit/quantity.js` | modified | specific-heat and heat-capacity kinds; the temperature unit as `wrong-unit` (B7 #3) |
| `learning-lab/glacier-to-valley/glacier-to-valley.js` | modified | the report's next-unit line links to Hot Rotor (B1) |
| `content/classes/activities.mjs` | modified | the `HOT_ROTOR` map and the activity entry (B4) |
| `supabase/rewards.sql` | modified | the `hot-rotor` activity row and the `hot-rotor.final` assessment (15 ids) |
| `scripts/check-site.mjs` | modified | the LABS entry; the Hot Rotor block (disclaimers and placement, no bench numbers, topic links, brands, kit); kit-coupling words |
| `scripts/test-hot-rotor.mjs` | new | lab unit tests (A10.1 port + lab checks) |
| `scripts/test-thermal.mjs` | new | `thermal.js` tests |
| `scripts/test-quantity.mjs` | modified | 5 checks for the new kinds and the temperature unit |
| `curriculum/mtb-research/used-concepts.md` | modified | the Hot Rotor row; the tire-volume line mentions Hot Rotor |
| `docs/HOT-ROTOR.md` | new | build write-up |
| `lesson-specifications/reports/physics-u9-thermal-physics-implementation.md` | new | this report |

**Generated files**, by `build-classes.mjs`, `build-catalog.mjs` and `build-knowledge-base.mjs`:

- **Course pages:** `classes/index.html` and `classes/physics/index.html` (the Unit 9 card is now Hot Rotor).
- **Topic pages:** `classes/physics/{temperature-and-heat,specific-heat,heat-transfer,thermodynamics,entropy}/index.html`, plus `classes/physics/oscillations/index.html` (its "Nearby topics" text).
- **Ski pages:** `ski/classes/physics/index.html` and the five `ski/classes/physics/…` Unit 9 topic pages (where the lab appears under "Also in …").
- **Site files:** `classes/topic-index.json`, `index.html`, `js/assignables.js`.
- **SQL:** `supabase/curriculum.sql`, `supabase/catalog.sql`.
- **Knowledge base:** `curriculum/course-map/physics.md`, `curriculum/lesson-library/index.md`, `curriculum/mtb-research/sources.md`, `curriculum/standards/index.md`.

## 5. Checks run (actual output)

| Check | Command | Result (pasted) |
|---|---|---|
| Spec key script vs A10.2 | the A10.1 script with `--show`, then `diff` | `IDENTICAL` · `Checks: 3337 passed, 0 failed.` |
| Lab unit tests | `node scripts/test-hot-rotor.mjs` | `Checks: 3395 passed, 0 failed.` |
| Kit engine | `node scripts/test-thermal.mjs` | `19/19 passed` |
| Quantity | `node scripts/test-quantity.mjs` | `155/155 passed` |
| Site checks | `node scripts/check-site.mjs` | `824/824 checks passed.` (17 of them Hot Rotor's) |
| Offline unit suites | every `scripts/test-*.mjs` except the 11 live-Supabase suites in CLAUDE.md | `suites run: 57; failed: none` |
| Browser run-through | headless Chrome (puppeteer-core in the scratchpad) against a local static server, 1280 px and 390 px | `46/46 passed` |
| Screenshots reviewed | opening, each lesson, each bench, the final, the Heat Sheet, the report, 390 px pages | reviewed; see below |

**The browser run-through covered:**

- **Every lesson:** the story hook, nothing reading "undefined" or "NaN", a trap answer marked wrong with its misconception feedback, every card answered, predictions locked, the lesson's disclaimers on the page, and the badge earned.
- **Every bench:**
  - the readout line moves 5 K a key press, the halt preset is named, and the swap settles
  - the steep section passes the study's mark
  - both cooling presets flatten below the line
  - the lift bench's needle sits below Unit 8's ghost needle at the start
  - "Run backwards" waits for a guess, then 10,000 shuffles bring none back
- **No bench shows an answer:** every bench's text was scanned for every answer at three figures.
- **A reload** keeps the progress.
- **The final:** 15 answered, 3 slips then corrected, passed at 12 of 15 as Heat Mechanic.
- **The Heat Sheet:** built from the saved answers, with all six disclaimers and the DOT note; a request for page 2 of the print PDF fails, so it is one Letter page.
- **The report:** eight slip groups, the notes, and no longer "so far".
- **Glacier to Valley's** link to `../hot-rotor/`.
- **At 390 px:** no sideways page scroll, controls at least 44 px tall, and drawing labels readable.
- **Reduced motion:** the trace is drawn at once.
- **No page errors.**

**What the screenshots led to fixing.** Four drawing details were fixed and the run-through re-run (46/46 again):

- the cooling bench's "radiation" label was clipped at the right edge
- "ring (°C)" overlapped the 600 tick
- the readout's heat marks were clipped at the left edge
- the opening's rotor caption sat on the dashed route line

**Two run-through checks were adjusted rather than the lab:**

- **Two links read from the source.** The shared report component shows `nextUnit` only inside its "Suggested next" card, which appears only when an idea needs practice. So both "Next in Physics: Unit 10." and Glacier to Valley's Hot Rotor link are checked in the source; check-site also checks the latter.
- **The 20 m/s slider end is exempt.** The stop bench's speed slider runs 5–20 m/s, as B3 sets it, so its end label "20 m/s" equals `sp-speed`'s answer (20.03 → 20.0 m/s). This exemption is noted in the run-through script.

## 6. Incomplete or not verified

Nothing the spec asks for is left undone. Observations for the review:

1. **`ht-steady-big` (216.5 °C) is close to a worked example's plateau (215 °C).** Both numbers are the spec's, and they are within 1% of each other. `test-hot-rotor.mjs` exempts this pair from its "worked example doesn't give the answer" check, with a comment.
2. **`gl-top-gauge`'s third hint, "Compare with 180.",** prints the tent gauge (180 kPa), a given value, not the answer. It is the spec’s wording and was kept; the test exempts it from the hint-leak check.
3. **The stop bench's 20 m/s slider end** matches `sp-speed`'s rounded answer (see above). The range is the spec's.
4. **Three-option choice items.** `ht-mode-pads`, `ht-mode-air`, `ht-mode-glow` and `kc-ht-1` have three options, as the spec writes them; the test's four-option rule exempts them.
5. **Large joule values on the Heat Sheet** show as the student saved them (for example "2580000 J", without thousands separators), because the sheet doesn't recalculate or reformat.
6. **Not tested against the live database.** The run-through used a local static server with progress on the device, so saving progress to an account wasn't exercised. The live suites weren't run, per CLAUDE.md.
7. **A screen reader was not used.** Accessible names, live regions and keyboard paths were checked by script only.

## 7. Owner actions

- **Re-run in the Supabase SQL Editor:**
  - `supabase/curriculum.sql`
  - `supabase/catalog.sql`
  - `supabase/rewards.sql`
- **Nothing is committed.** Commit when you're ready, after the review.
- **Next step:** `review-mathlete-lesson physics-u9-thermal-physics`.
