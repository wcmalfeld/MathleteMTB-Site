---
slug: geometry-u2-reasoning-and-proof
stage: implementation
status: complete
previous: lesson-specifications/approved/geometry/geometry-u2-reasoning-and-proof.md
---

# Implementation report: Center Line: The Alignment Table

## 1. Gate check

- **The spec:**
  - at `lesson-specifications/approved/geometry/geometry-u2-reasoning-and-proof.md`
  - `status: approved`, approved by the owner on 2026-12-08
  - note: "Approved in chat (Gate B): chose “Approve, with hooks (Recommended)” for “Center Line: The Alignment Table”, including the four proposed Unit 2 topic hooks."
- **Read in full:** yes.
- **Not already built:** there was no earlier implementation report.

## 2. Spec verification (before coding)

The spec's A10.1 script was extracted from the approved file and run from the repository root:

```
$ node center-line-keys.mjs "$PWD"
Round C: {"f-lr-conj":"Every frame that has parallel dropouts passes inspection","f-lr-counter":"Frame 5","f-lr-deduce":"aligned","f-cs-truth":"True","f-gp-mid":75,"f-gp-solve":14,"f-cg-write":"GHK≅PQR","f-cg-part":"PR","f-cg-cpctc":117,"f-cg-cpctc-x":43}
Practice spaces: {"gpMid":55,"gpSolve":42,"cgCpctc":2663,"csForms":24,"lrLog":40}
Checks: 119 passed, 0 failed.
```

| Spec item | Spec value | Recomputed (lab and `test-center-line.mjs`) | Method | OK? |
|---|---|---|---|---|
| Log: inspection passes | frames 1, 2, 3, 5, 6, 9, 10 | same | rules F3–F5, F8 | ✓ |
| S1 family | false (frames 4, 8); converse and inverse true; contrapositive false | same | `logic.js` `family` | ✓ |
| S2 | true; converse false (frame 1) | same | `logic.js` | ✓ |
| Lesson numbers | 70, 60, 67.5, 74, 30, 65, 151, 35, 111, 679, 97 | same | `frac.js`, law of sines | ✓ |
| Triangles | 111°, 12°, 57°; HS 610, SL 151, HL 679 | same | law of sines | ✓ |
| Final A | 71 / 33.5 / △DEF ≅ △MNP / NP / 86 | same | | ✓ |
| Final B | 55 / 25 / △RST ≅ △WYX / ∠Y / 129 | same | | ✓ |
| Final C | 75 / 14 / △GHK ≅ △PQR / PR / 117 (truth True, deduce aligned) | same | | ✓ |
| Final D | 50 / 12 / △UVW ≅ △ZXY / ∠Y / 142 | same | | ✓ |
| Practice spaces | 40 / 24 / 55 / 42 / 36 per letter set / 2,663 | 40 / 24 / 55 / 42 / 108 (3 × 36) / 2,663 | rebuilt in the test | ✓ |

**Corrections found:** no answer in the spec is wrong. Two small points for the owner, neither changing any answer:

1. **The A10 script's gp-solve trap.** The script checks one gp-solve trap as 63.75, i.e. (135 − 7.5) ÷ 2. A7's trap is 26.25 (135 ÷ 4 − 7.5). The lab follows A7, which matches the misconception it names (`divide-first`). The script only checks that traps differ from the answer, so this doesn't affect its result.
2. **A 90° gap in the `p-cg-cpctc` space.** Its rule allows angles of exactly 90°, and on those 30 of 2,663 sheets the "180 − angle" trap equals the answer. B7 requires that no trap equals its answer, so the lab drops a trap that equals its answer. Those sheets keep their other trap (x).

## 3. What was built

A four-lesson lab on the shared mission shell, following Wheel Bench's structure and the shared Algebra 1 workbench, predict, tutor and report components. The lessons:

1. **The Log** (Logical Reasoning)
2. **The Rules** (Conditional Statements)
3. **The Proof** (Geometric Proofs)
4. **The Mirror** (Congruence Statements)

Each lesson has its objectives, a worked example, a predict-first step, an interactive bench, guided practice, a knowledge check and a practice set of new sheets.

- **The final:** "Alignment Inspector", 12 items, pass mark 10 first-try right, four rounds A–D.
- **The extension:** the printable Inspection Report.

Every answer is computed from the model (the log, the rules, `logic.js`, `congruence.js` and `frac.js`); none is typed in.

**Decisions within the spec's latitude** (details in `docs/CENTER-LINE.md`):
- **Speech:** the lab's reader adds ≠, · and degrees; the kit's own reader is unchanged.
- **Generated wording:** the if-then and form sentences come from `logic.js`, so a few are worded slightly differently from the A10 glosses. The meaning and the right option are the same.
- **Log table:** it has no "Side" column, so the deduction answers aren't given away.
- **Report frames:** the report picks from frames 4, 8 and 9, the frames with deduction items.
- **`p-cg-part`:** 3 letter sets × 36 sheets.
- **Traps:** a trap equal to its answer is dropped (§2).
- **Touch targets:** Fresh start and the proof selects are 44 px in this lab.
- **Drawings:** the hub drawing's caption sits below the center line, and the gauge label is clear of the gauge.

**Kit additions (planned before coding, for the owner's sign-off):**
- `lesson-kit/logic.js` and `lesson-kit/congruence.js`, both new and pure
- two question types in `lesson-kit/ask.js`: `congruence` (a typed statement in any vertex order) and `proof` (two-column blanks)

## 4. Every file created or modified

| File | New / modified | Why |
|---|---|---|
| `learning-lab/center-line/index.html` | new | the lab's page |
| `learning-lab/center-line/main.js` | new | connects the lab to progress and auth; back link |
| `learning-lab/center-line/center-line.js` | new | the four lesson pages, opening, LAB configuration |
| `learning-lab/center-line/logic/model.js` | new | shop, disclaimers, facts, sources, the log, rules, triangles, final rounds, practice spaces |
| `learning-lab/center-line/logic/questions.js` | new | the 59 lesson items, written answers, practice sheets, final, misconceptions, tracked kinds |
| `learning-lab/center-line/logic/workbench.js` | new | the 11 Math Workbench cards |
| `learning-lab/center-line/components/labs.js` | new | log tables, the five benches, frame and hub drawings |
| `learning-lab/center-line/components/report.js` | new | opening art and the Inspection Report |
| `learning-lab/center-line/styles/center-line.css` | new | styles scoped under `.cl`, print rules |
| `learning-lab/lesson-kit/logic.js` | new | the conditional-statement engine |
| `learning-lab/lesson-kit/congruence.js` | new | congruence statements and proof checking |
| `learning-lab/lesson-kit/ask.js` | modified | `congruence` and `proof` question types |
| `content/classes/activities.mjs` | modified | the `center-line` activity, its stages and skill tracking |
| `content/classes/curriculum.mjs` | modified | the four approved topic hooks |
| `supabase/rewards.sql` | modified | the activity row and the `center-line.final` assessment |
| `scripts/check-site.mjs` | modified | LABS entry; disclaimer, placement, topic-page, Ski and kit checks; kit-coupling names |
| `curriculum/mtb-research/used-concepts.md` | modified | frame alignment row |
| `scripts/test-center-line.mjs` | new | lab unit tests |
| `scripts/test-logic.mjs`, `scripts/test-congruence.mjs` | new | kit unit tests |
| `docs/CENTER-LINE.md` | new | build write-up |
| `lesson-specifications/reports/geometry-u2-reasoning-and-proof-implementation.md` | new | this report |

**Generated** (by `build-classes`, `build-catalog`, `build-teacher-curriculum` and `build-knowledge-base`):
- **MTB pages:** `classes/geometry/{index, logical-reasoning, conditional-statements, geometric-proofs, congruence-statements}/index.html`, `classes/index.html`, `classes/topic-index.json`
- **Ski pages:** the same five `ski/classes/geometry/…` pages
- **Home page:** `index.html` (course cards)
- **SQL:** `supabase/curriculum.sql`, `supabase/catalog.sql`
- **Teacher curriculum:** `teacher-curriculum/geometry/index.html`
- **Knowledge base:** `curriculum/course-map/geometry.md`, `curriculum/lesson-library/index.md`, `curriculum/mtb-research/sources.md`, `curriculum/standards/index.md`

**Uncommitted from before this step (not part of this build):**
- the Courses intro change: `scripts/build-classes.mjs` and its output in `classes/index.html`
- the research brief and the approved spec

## 5. Checks run (actual output)

| Check | Command | Result (pasted) |
|---|---|---|
| Lab unit tests | `node scripts/test-center-line.mjs` | `Center Line: 116 passed, 0 failed.` (also printed: `(2 trap values sit inside the kit's 1.5% window of their answer without equalling it; the answer is checked first.)`) |
| Kit unit tests | `node scripts/test-logic.mjs` · `node scripts/test-congruence.mjs` | `logic.js: 23 passed, 0 failed.` · `congruence.js: 28 passed, 0 failed.` |
| Site checks | `node scripts/check-site.mjs` | `653/653 checks passed.` |
| Offline unit suites | every `scripts/test-*.mjs` except the live-Supabase ones | all 38 exit 0, e.g. `test-wheel-bench … 198/198 checks passed.`, `test-whiteboard … 242/242`, `test-uplift … 124/124`, `test-calculator … 155 passed` |
| Spec key script | `node center-line-keys.mjs "$PWD"` | `Checks: 119 passed, 0 failed.` |
| Browser run-through | headless Chrome (puppeteer-core, scratchpad), local server | `Run-through: 33 passed, 0 failed.` |
| Screenshots reviewed | opening, board, the four lessons, final, report, 390 px phone | yes |

**What the browser run-through did:**
- **Opening:** checked for the four disclaimers.
- **Lessons:** locked every prediction, then answered all 59 graded items and the practice items through the page's own controls (radio, typed number, typed congruence in another vertex order, proof selects).
- **Wrong answers:** first tried a wrong answer on 8 items. Each got its trap feedback, for example "That’s the whole hub. The pattern halves it." and "That matches S with R. Keep partners in the same place."
- **Reload:** reloaded the page; answers stayed.
- **Final:** the final unlocked, the calculator stepped aside, and all 12 items were on screen. The run answered 10 right first try and 2 wrong, then finished those 2 on retry. The final passed at 10 of 12.
- **Report:** the Inspection Report read "Alignment Inspector: final 10 of 12, round 1. Signed off by Rue Okonjo (fictional)." The frame picker switched to frame 8 (left of center, 65 mm). Printed to PDF it is **1 Letter page**.
- **Phone width (390 px):** no sideways scroll on the lessons, and every control on the proof page is at least 44 px tall.
- **Keyboard and motion:** keyboard focus enters the page, and it renders with reduced motion on.
- **Errors:** no page errors, and no missing files. The one 404 is `js/supabase-config.js`, which is generated and git-ignored, so it's expected locally.

Fixed after the run-through found them:
- the Fresh start button was 40 px; it's now 44 px in this lab
- the "alignment gauge" label touched the gauge in the drawing

## 6. Incomplete or not verified

- **Signed-in progress:** saving to an account wasn't tested; that needs the live database, whose suites weren't run.
- **Screen reader:** no screen-reader pass. Speech text is checked by the unit tests only.
- **Written answers:** there's no automatic check on what students write. They're saved for the tutor, as the spec says.

## 7. Owner actions

1. **Re-run in the Supabase SQL Editor:** `supabase/curriculum.sql`, `supabase/catalog.sql` and `supabase/rewards.sql`.
2. **Sign off on the kit additions:** `logic.js`, `congruence.js`, and the `congruence` and `proof` types in `ask.js`.
3. **Note the spec points in §2:** the A10 script's gp-solve trap value, and the 90° sheets where the supplement trap is dropped.
4. **Nothing is committed.** Next step: `review-mathlete-lesson geometry-u2-reasoning-and-proof`.
