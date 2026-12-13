---
slug: physics-u7-rotation-torque-and-mechanical-advantage
stage: implementation
status: complete
previous: lesson-specifications/approved/physics/physics-u7-rotation-torque-and-mechanical-advantage.md
---

# Implementation report: Assist Mode

**Mathlete MTB · Physics · Unit 7: Rotation, Torque, and Mechanical Advantage** · built 2026-12-12 at `learning-lab/assist-mode/`

## 1. Gate check

- The spec is at `lesson-specifications/approved/physics/physics-u7-rotation-torque-and-mechanical-advantage.md`, `status: approved`, approved on 2026-12-12. The approval note reads: "Approved in chat (Gate B): "approve the Assist Mode spec". Approved as written; the eight open questions keep their drafted defaults…"
- No implementation report existed before this one.
- The spec was read in full: yes.

## 2. Spec verification (before coding)

The spec's A10.1 script was extracted unchanged and run from the repository root:

```
$ node <scratchpad>/a10.mjs "$PWD" > a10.out; diff <spec's A10.2 block> a10.out && echo IDENTICAL
IDENTICAL
(last line) Checks: 2685 passed, 0 failed.
```

| Spec item | Spec value | Recomputed | Command / method | OK? |
|---|---|---|---|---|
| The whole A10.2 output (model, worked examples, items, sheets, final rounds A–D, loops) | as printed | identical, line for line | the A10.1 script, then `diff` | ✓ |
| Wheel radius; 70 rpm | 0.3702 m; 7.33 rad/s | 0.3702 m; 7.33 rad/s | `rotation.js` in `test-assist-mode.mjs` | ✓ |
| 25 km/h as wheel rpm | 179.1 rpm | 179.1 rpm | same | ✓ |
| Motor torque at 600 W, 70 rpm | 81.85 N·m | 81.85 N·m | same | ✓ |
| Benchmark loads; pitch-over (0%, 35%, 50%) | 245 / 588 N; 0.8, 0.4247, 0.2683 | the same | same | ✓ |
| TR-1 center of mass; pitch-over | (0.33, 0.81); 0.8519, 0.4737, 0.3147 | the same | same | ✓ |
| Wheel spin share at 5 m/s | 45.24 J of 1250 J (3.619%) | the same | same | ✓ |
| Loops: rivals and bests | Sol 668.4 s / best 569.3 s; Juno 642.6 / 593.4; Bram 1109 / 661 | the same | same, through the lab's `runLoop` | ✓ |
| `tl-speed` prompt: 32 × 21's development | 3.545 m | 3.544 m | `development(32, 21)` | last figure only: see below |

**Corrections:** none needed. A single printed value differs in the last figure:
- `tl-speed`'s prompt gives 32 × 21's development as 3.545 m. It is 3.544 m, and the spec's own A10.2 output prints 3.544.
- The lab's prompt shows 3.544 m (`SHOWN.dev`). The key, 4.73 m/s, is the same either way.
- Nothing in the spec changed.

## 3. What was built

Five lessons on the kit's mission shell, one per Unit 7 topic, each on its own route:
- **Spin Rates** (`#spin`)
- **Crank Torque** (`#torque`)
- **Test Loop** (`#loop`)
- **Tip Point** (`#balance`)
- **Spinning Mass** (`#inertia`)

They lead to the final, **Assist Engineer** (15 items, four rounds, pass at 12 on the first try), and the one-page **Assist Spec**. `docs/ASSIST-MODE.md` describes the experience in full.

**Decisions within the spec's latitude:**
- **Test Loop (owner decision 1):** Gear Ratio Lab's round is copied into Lesson 3, not linked.
  - The phases are Spec → Plan → Lab → Race → Tune → Results, with lab-sheet cells, a ±5% one-change prediction, points, medals, test-rider ranks and a test log.
  - It uses F7's rings, F8's cassette and the 29er only. Gear Ratio Lab itself is unchanged.
- **Lesson 3 completion:** Lesson 3 needs one full Test Loop round as well as its questions (B3/B4).
  - The kit had no way to say this, so `missions.js` gained an optional `requires(progress)` / `requiresNote` hook, and `park.js`'s `earnedBadges` honours it.
  - Labs without `requires` are unchanged, and all 52 offline suites still pass.
- **Question ids:** they follow A7 and are lowercase. Test Loop cells are recorded as `loop-ratio`, `loop-dev`, `loop-speed` and `loop-time` (with a per-cell key), and the prediction as `loop-predict`.
- **Reused:** the Algebra 1 workbench, predict, written-response and tutor components (`dream-line-project/components/labs.js`), the report, `ask.js`, `quantity.js`, `kinematics.js` and the floating calculator (hidden on the final).

**Deviations, for the reviewer:**
1. **`tl-speed`'s shown development:** 3.544 m, not the spec's 3.545 (above).
2. **No brand names:** the motor data sheet (R2) is cited in `MAKER_REFS` by its numbers and a generic description, without the maker's name (B7 #12). Its URL is still listed as the source.
3. **Knowledge-check hints:** A7 gives each knowledge-check item a solution line but no hints. The shell shows three hints on every question, so the build wrote short ones that step toward each solution. No answer, trap or number changed.
4. **`kc-sr-1` reuses the worked example's numbers.** It asks for 90 rpm in rad/s (9.42), which is also Lesson 1's worked example. This comes from the spec itself (A6 and A7), so it was built as written. The test's "worked examples use different numbers" check applies only to final answers (A9's rule). It's flagged here for the review.
5. **`test-quantity.mjs`:** mph was in its list of "unknown units". It's a speed unit now (B2), so it was removed from that list, and a rotation block was added.
6. **`ask.js`:** it now passes a quantity's `kind` to the checker, so a torque key can reject joules (B7 #3). It's a kit change the spec implies but doesn't name.
7. **The `requires` hook** in `missions.js` and `park.js` (above). It's a kit change the spec implies (B3, a round must finish) but doesn't name.

## 4. Every file created or modified

| File | New / modified | Why |
|---|---|---|
| `learning-lab/assist-mode/index.html` | new | the lab page (root `#assist-mode`) |
| `learning-lab/assist-mode/main.js` | new | the only file that talks to the site: progress, auth, Exit (default `classes/physics/rotational-dynamics/`) |
| `learning-lab/assist-mode/assist-mode.js` | new | the LAB config: five pages, the final, the extension, the report |
| `learning-lab/assist-mode/logic/model.js` | new | story, the eight notes, facts, references, the model on `rotation.js`, the loops, shown values |
| `learning-lab/assist-mode/logic/questions.js` | new | A7 items, A8 misconceptions, practice, Test Loop cells, written items, missions, final rounds; 114 kinds |
| `learning-lab/assist-mode/logic/workbench.js` | new | 19 workbench cards |
| `learning-lab/assist-mode/components/labs.js` | new | the spin, crank, tip and spin-up benches |
| `learning-lab/assist-mode/components/loop.js` | new | the Test Loop |
| `learning-lab/assist-mode/components/sheet.js` | new | the opening art and the Assist Spec |
| `learning-lab/assist-mode/styles/assist-mode.css` | new | styles scoped under `.asm`, with print rules |
| `learning-lab/lesson-kit/rotation.js` | new (kit) | rotation, torque, drivetrain, balance and inertia formulas; names no lab |
| `learning-lab/lesson-kit/quantity.js` | modified (kit) | torque, angular acceleration, moment of inertia, angular momentum; mph |
| `learning-lab/lesson-kit/ask.js` | modified (kit) | passes `kind` through |
| `learning-lab/lesson-kit/missions.js` | modified (kit) | the optional `requires` / `requiresNote` hook |
| `learning-lab/dream-line-project/components/park.js` | modified (shared) | `earnedBadges` honours `requires` |
| `content/classes/activities.mjs` | modified | the Assist Mode activity, 114 kinds → 19 skills; home `phys1.rotational-dynamics` |
| `supabase/rewards.sql` | modified | the `assist-mode` activity row and the `assist-mode.final` row (15 ids) |
| `scripts/check-site.mjs` | modified | the LABS entry, the Assist Mode block (disclaimers and placements, no bench numbers, Test Loop, topic links, no brands, kit checks), the kit-coupling regex |
| `scripts/test-assist-mode.mjs` | new | the lab's unit tests, seeded from A10.1 |
| `scripts/test-rotation.mjs` | new | `rotation.js` tests |
| `scripts/test-quantity.mjs` | modified | the new kinds and mph |
| `curriculum/mtb-research/used-concepts.md` | modified | a row for Assist Mode; Gear Ratio Lab's gearing row notes the port |
| `docs/ASSIST-MODE.md` | new | the build write-up |
| `lesson-specifications/reports/physics-u7-rotation-torque-and-mechanical-advantage-implementation.md` | new | this report |

**Generated** (by `build-classes.mjs`, `build-catalog.mjs` and `build-knowledge-base.mjs`):
- **Course and topic pages:**
  - `index.html` (Physics: 10 learning activities)
  - `classes/index.html` and `classes/physics/index.html`
  - the five Unit 7 topic pages, plus `pressure-and-density` (the builder's "nearby topics" wording)
  - `classes/topic-index.json`
  - `ski/classes/physics/` (the index and five Unit 7 pages, which list Assist Mode under "Also in MTB")
- **SQL:** `supabase/curriculum.sql` and `supabase/catalog.sql`
- **Knowledge base:** `curriculum/course-map/physics.md`, `curriculum/lesson-library/index.md`, `curriculum/mtb-research/sources.md` and `curriculum/standards/index.md`

## 5. Checks run (actual output)

| Check | Command | Result (pasted) |
|---|---|---|
| Spec key script | A10.1, extracted and run | `Checks: 2685 passed, 0 failed.` (identical to A10.2) |
| Lab unit tests | `node scripts/test-assist-mode.mjs` | `Assist Mode: 1920 passed, 0 failed.` |
| Kit: rotation | `node scripts/test-rotation.mjs` | `rotation.js: 35 passed, 0 failed` |
| Kit: quantity | `node scripts/test-quantity.mjs` | `140/140 passed` |
| Site checks | `node scripts/check-site.mjs` | `766/766 checks passed.` |
| Offline unit suites | every `scripts/test-*.mjs` except the live-Supabase ones (test-access, test-coaching, test-organizations, test-progress, test-library, test-rewards, test-teacher-curriculum, test-whiteboard-live) | `suites run: 52, failed: 0` |
| Knowledge base | `node scripts/build-knowledge-base.mjs` | `knowledge base: 5 course maps, 39 activities in the library, 259 references indexed` |
| Browser run-through | scratchpad puppeteer-core + local Chrome, reduced motion, local static server | passed: see below |
| Screenshots reviewed | full pages, the four benches, the Test Loop at each phase, the final, the Assist Spec, 390 px | reviewed; three fixes applied (below) |

**The browser run-through, as a student:**
- **Missions:** all five completed through the UI.
- **Lesson 3:**
  - With every question answered, it read "17 of 17 answered. Run one Test Loop round to the end to finish this lesson."
  - After one round it read "✓ Mission 3 complete."
- **A Test Loop round** on the Quarry Loop, 34 × [18, 16, 32, 18, 18]:
  - An upside-down ratio typed in a cell got the ratio-upside-down feedback.
  - The race verdicts read "⚡ motor on ✓ turns".
  - The banner read "✓ You beat Sol by 1:39".
  - The result was "Gold: 94 points".
- **Final:** 15 of 15 on round 1.
- **Assist Spec:** printed to PDF as one Letter page.
- **Phone width:** at 390 px, the page width was 390 on all 10 routes, so nothing scrolls sideways.
- **Errors:** no page errors and no console errors (`"errors": []`).

**Fixed after the screenshots, then re-checked** (test-assist-mode 1920/1920, check-site 766/766, the browser run with no errors):
- **Race table:** capped speeds printed as "23.7252 km/h". km/h now shows one decimal: "23.7 km/h".
- **Race chart:** the "you" label and the clock overlapped and were clipped at the top right. The clock moved to the top left and the labels are kept inside the frame.
- **Crank bench:** the "straight up" label was clipped at the top. It now sits left of the guide line.

## 6. Incomplete or not verified

- **Keyboard and screen readers:** the run-through used the mouse and typed answers. A keyboard-only pass and a screen-reader pass were not run; they're for the review (rubric category 7).
- **Signed-in progress:** saving to Supabase wasn't exercised, since the live suites weren't run. Signed-out local progress was.
- **Touch:** sizes are set to at least 44 px in CSS. Real-device touch wasn't tested.

## 7. Owner actions

1. **Re-run SQL** in the Supabase SQL Editor: `supabase/curriculum.sql`, `supabase/catalog.sql`, `supabase/rewards.sql`.
2. **Review next:** `review-mathlete-lesson physics-u7-rotation-torque-and-mechanical-advantage`.
3. **After Gate C:** set Gear Ratio Lab to `listed: false` in `content/classes/activities.mjs`, then re-run `build-classes.mjs` and `build-catalog.mjs` (your Gate B decision 2).
4. **Kit sign-off:** the `requires` hook in `missions.js` and `park.js`, and `ask.js` passing `kind` (deviations 6 and 7).
5. **`assets/photos/RidingContent/MilesTbog.png`:** still untracked (left over from the Unit 2 cover work). Commit it or delete it.
6. **Commit** when you're ready. Nothing has been staged or committed.
