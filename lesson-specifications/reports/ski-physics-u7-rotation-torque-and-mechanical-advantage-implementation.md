---
slug: ski-physics-u7-rotation-torque-and-mechanical-advantage
stage: implementation
status: complete
previous: lesson-specifications/approved/physics/ski-physics-u7-rotation-torque-and-mechanical-advantage.md
---

# Implementation report: Spin Theory

## 1. Gate check

- **Spec:** `lesson-specifications/approved/physics/ski-physics-u7-rotation-torque-and-mechanical-advantage.md`, `status: approved`. It was approved on 2026-12-17 with every open question at its drafted default. The owner's words were "I approve on both".
- **Reading:** the spec was read in full.
- **Earlier reports:** there was no earlier implementation report.

## 2. Spec verification (before coding)

| Spec item | Spec value | Recomputed | Command / method | OK? |
|---|---|---|---|---|
| All A10 values: the model, 84 items, the practice spaces, the Drive Sheet, final rounds A–D | as A10.2 | `Checks: 6674 passed, 0 failed.` | the spec's A10.1 script, run against the repo's kit | yes |
| The A7 tables | 89 rows | `--tables` output equal to A7 | same script | yes |
| The kit additions (B2) | seven pure functions plus kN·m | the script's SCRATCH formulas, cross-checked against the kit | same script, plus `test-rotation.mjs` and `test-quantity.mjs` | yes |

No corrections were needed.

## 3. What was built

`learning-lab/spin-theory/` runs on the kit's mission shell. It has:
- **five lessons:** Spin Count, Pole Plant, Lift Room, Balance Point and Spin Lab, with eight benches between them;
- **the Drive Sheet:** a graded table of five drives that Lesson 3's badge needs;
- **the final:** Spin Analyst, 15 items in 4 rounds, passed at 12 on the first try;
- **the Spin Sheet:** one Letter page;
- **five video spaces.**

`docs/SPIN-THEORY.md` describes the experience. Every answer comes from `logic/model.js`, which uses the kit's `rotation.js` and `quantity.js`. The kit gained nine pure functions in `rotation.js` (B2) and kN·m as a torque in `quantity.js`.

Decisions within the spec's latitude:
- **Expected-unit hints:** each answer box shows the kind it expects, with an example (e.g. "37.0 N·m"). The kit's own examples (2.5 rad/s and others) equal answers here, so the lab has its own table, and a test checks that no example equals an answer.
- **Drive Sheet:** each cell is checked with Enter or its Check button. A row's bars, which carry no numbers, appear once both its cells are answered. "New sheet" never offers the guided items' 5.0 m/s at 300 kW.
- **Final retries:** as in every mission-shell lab, a final round stays open after a wrong answer, so the student can still put it right; it counts only first tries. "Start a new round" appears once all 15 items are answered.

## 4. Every file created or modified

| File | New / modified | Why |
|---|---|---|
| `learning-lab/spin-theory/index.html`, `main.js`, `spin-theory.js` | new | page, site glue (progress, back link, video spaces), the lab |
| `learning-lab/spin-theory/logic/model.js`, `questions.js`, `workbench.js` | new | model, question bank (84 graded items, 5 written answers, 58 mistake codes, 111 question kinds), workbench cards |
| `learning-lab/spin-theory/components/labs.js`, `drive.js`, `sheet.js` | new | drawings and benches; the Drive Sheet; the opening art and the Spin Sheet |
| `learning-lab/spin-theory/styles/spin-theory.css` | new | styles scoped under `.spt`, and print |
| `learning-lab/lesson-kit/rotation.js` | modified | `degToRev`, `degToRad`, `spinRate`, `pitchOverLimitDeg`, `rodInertia`, `parallelAxis`, `pulleyTorque`, `pulleyPull`, `gearboxIn` |
| `learning-lab/lesson-kit/quantity.js` | modified | kN·m (also "kN m", "kNm") as a torque |
| `scripts/test-rotation.mjs`, `scripts/test-quantity.mjs` | modified | tests for the kit additions |
| `scripts/test-spin-theory.mjs` | new | the lab's unit tests |
| `scripts/check-site.mjs` | modified | LABS entry; the eight disclaimers and where they appear; the five Ski topic pages and "Also in Skiing"; the catalog; the kit functions; kit coupling names |
| `scripts/test-sports.mjs` | modified | Spin Theory is one of Ski's own labs |
| `content/classes/activities.mjs` | modified | the activity and its skills map |
| `content/classes/sport-text.mjs` | modified | the four Ski skill texts (B9) |
| `supabase/rewards.sql` | modified | activity row and `spin-theory.final` |
| `learning-lab/video-spaces/spaces.js`, `docs/VIDEO-SPACES.md` | modified | five spaces (B10); the doc's count and Ski list |
| `curriculum/ski-research/used-concepts.md` | modified | new row |
| `curriculum/ski-research/cinder-peak.md` | modified | the test-skier row (B11; the Park Chair rows were already there from Gate B) |
| `docs/SPIN-THEORY.md` | new | build write-up |

**Generated files:**
- the Ski and MTB Physics course and topic pages: `ski/classes/physics/…`, `classes/physics/…`, `ski/classes/index.html`, `ski/index.html`, `ski/classes/topic-index.json`
- `supabase/curriculum.sql`, `catalog.sql`, `mistakes.sql`
- `js/assignables.js`
- `curriculum/course-map/physics.md`, `curriculum/lesson-library/index.md`, `curriculum/ski-research/sources.md`, `curriculum/standards/index.md`

## 5. Checks run (actual output)

| Check | Command | Result (pasted) |
|---|---|---|
| Spec A10 script | `node spin-theory-keys.mjs <repo>` | `Checks: 6674 passed, 0 failed.` |
| Lab unit tests | `node scripts/test-spin-theory.mjs` | `Spin Theory: 60 passed, 0 failed` |
| Kit tests | `node scripts/test-rotation.mjs`, `test-quantity.mjs` | `rotation.js: 43 passed, 0 failed` · `163/163 passed` |
| Site checks | `node scripts/check-site.mjs` | `915/915 checks passed.` |
| Mistake names | `node scripts/build-mistakes.mjs` | `wrote supabase/mistakes.sql: 1751 names; every code named` |
| Offline unit suites | every `scripts/test-*.mjs` except the live-Supabase ones (66 suites) | all pass. Among them: `test-sports 57 passed, 0 failed`, `test-soft-landings 191/191 passed`, `test-landing-zone 60 passed, 0 failed`, `test-assist-mode 1922 passed, 0 failed`, `test-video-spaces 13 passed, 0 failed` |
| Browser run-through | puppeteer-core with local Chrome, served from a local server that refuses `private-content/` | `41/41 passed` (details below) |
| Screenshots reviewed | the opening; every bench at 1280 and 390 px; the Drive Sheet; the failed and passed final; the Spin Sheet in print and as a PDF | reviewed (details below) |

**What the browser run-through covered:**
- the opening, with the fiction and safety notes;
- **every lesson:**
  - predictions locked in, including Lesson 5's two
  - one trap answer marked wrong with its feedback
  - every card right, and the written answer
  - the disclaimers the spec puts there
  - no "undefined" or "NaN"
  - the badge earned
- **the Drive Sheet:** a trap marked ✕, all 10 cells right, the bars shown, and the sheet counted toward the badge;
- **a reload**, which kept the progress (5 of 5 missions);
- **the final:**
  - round A with 4 trap answers: 11 of 15 on the first try, not passed
  - "Start a new round": 15 of 15, Spin Analyst
- **the Spin Sheet:** its blocks, the Drive Sheet, the written answers, the seven disclaimers, the sources and the saved answers as typed; one Letter page;
- **the report**, with every slip group;
- **at 390 px:** no sideways scroll on any page, and bench and Drive Sheet controls at least 44 px tall;
- **reduced motion:** "Motion is off" and the Play button disabled;
- **toggles** are buttons with `aria-pressed`;
- **no page errors.**

**Fixed during the checks:**
1. **A workbench example used an answer.** The energy card's 2.0 rad/s equalled `sc-bull-omega`'s answer. It now uses 3.0 rad/s.
2. **The drawings had layout problems:**
   - The opening's spin frames ran off the top. They were rescaled, and a landing was added.
   - The plan-view skier was small. It was enlarged.
   - The along-the-pole arrow was hidden under the pole. It is now drawn beside it.
   - The pry bar's labels were clipped and crossed its arrows. The bar was laid out again.
   - The pole drawing's push label was clipped.
   - The balance drawing was small. It was enlarged, with room for 30°.
   - The bar "never changes" mark was clipped.
   - Small drawings filled the card, so their labels came out oversized. Each drawing now has a width cap.
3. **The drive-torque arc had no direction.** It now has an arrowhead and the words "turning this way".
4. **check-site:** the kit-function check now accepts `export const` as well as `export function`.

## 6. Not verified

- **Real devices:** Safari, Firefox and phone browsers weren't tested; only headless Chrome was.
- **Screen readers** weren't tested; only the labels and `aria` attributes were checked.
- **Progress sync:** saving to the signed-in account in Supabase wasn't run. Live-Supabase suites aren't run without the owner's go-ahead.

## 7. Owner actions

- **SQL to re-run, in order** (once you approve, I can run them with psql): `supabase/curriculum.sql`, `supabase/catalog.sql`, `supabase/rewards.sql`, `supabase/mistakes.sql`.
- **Next step:** `review-mathlete-lesson ski-physics-u7-rotation-torque-and-mechanical-advantage`.
- **Video spaces:** the five spaces are empty until you upload clips (`docs/VIDEO-SPACES.md`).
- **Nothing is committed.**
