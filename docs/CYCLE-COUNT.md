# Cycle Count: The Kestrel Ridge Battery Log

**Mathlete MTB · Algebra 2 · Unit 8: Sequences and Series** · `learning-lab/cycle-count/` · the first lab for Unit 8.

Spec: `lesson-specifications/approved/algebra-2/algebra-2-u8-sequences-and-series.md` (approved 2026-12-05). Implementation report: `lesson-specifications/reports/algebra-2-u8-sequences-and-series-implementation.md`.

## The spec check

- **The spec's A10 script (A10.1)** was run against the kit before coding and again after the build. Both times it exited 0 with "Checks: 2093 passed, 0 failed".
- **The lab's own tests** (`scripts/test-cycle-count.mjs`) recompute every A10 value independently. The geometric values use exact BigInt rationals, because 0.98¹² is too big for the kit's whole-number fractions. Each value is compared with the spec's number, written out in the test.
- **No numbers were corrected,** and no question or answer was changed. (The spec already carried its own corrections to the brief: 12 working blocks, not 11, and 807.3 kWh, not 747.)

## The experience

The student is the battery technician for **Kestrel Ridge eMTB Tours**, a fictional guided e-mountain-bike tour company. **Jo Okafor**, the fleet manager (also fictional), sends the briefs.
- **The guest battery:** 750 Wh, using 45 Wh per lap. The guides turn back at a 20% reserve (150 Wh).
- **The fade model:** the battery keeps 98% of its capacity every block of 100 cycles, and is retired at 80% (600 Wh). The linear comparison model loses 15 Wh per block.

| # | Route | Lesson | Interactive | Badge |
|---|---|---|---|---|
| 1 | `#laps` | Lap by Lap (Arithmetic Sequences) | Lap planner: step through laps on a gauge with a dashed reserve line | Lap Planner |
| 2 | `#fade` | Hundreds of Charges (Geometric Sequences) | Fade bench: the geometric and linear models side by side, with the 80% line | Fade Tracker |
| 3 | `#lifetime` | Lifetime Energy (Series) | Recharge tally (pair the bikes) and lifetime meter (running total, end of life, the ceiling) | Lifetime Analyst |
| 4 | `#sigma` | The Fleet Log (Summation Notation) | Sigma builder: build a term, set the limits, compare term-by-term with the properties | Sigma Scribe |

- **Each lesson** follows the framework: hook (Jo), objectives, workbench cards (simple and advanced), a locked prediction, a worked example, the tool, guided questions, a knowledge check, then an independent practice set of 24 sheets.
- **The prediction reveals:** each prediction hides its worked example, its tool and the items that would answer it until the student commits.
- **Lesson 3's written answer** (`se-explain`, "What 807 kWh means, and why 3,750 kWh isn't a forecast") is saved for the tutor and printed on the card. It isn't marked.
- **The final, "Fleet Battery Certified":** 12 items, three per lesson, four rounds of new numbers (A to D). It passes at **10 of 12 right on the first attempt**, once all 12 are answered.
- **The artifact, the Battery Life Card:** one printable Letter page built only from the student's saved answers. It holds today's ride, the fade (with a small chart of both models), lifetime energy, the two Σ terms, the note for Jo, and all five disclaimers.
- **Accessibility:**
  - **Σ notation:** drawn with stacked limits for the eye, and read in words for a screen reader ("the sum, for k from 1 to 8, of 45k"). aₙ₋₁, S∞, |r| and powers are spoken as words too.
  - **Controls:** buttons with 44 px targets. Toggles report `aria-pressed`, and nothing animates.
  - **Charts:** told apart by dash as well as colour, each with a "Describe the chart in words" panel and a data table.

## Disclaimers (B6)

All five appear word for word, with typographic apostrophes, on the opening screen and the Battery Life Card. String 1 also sits beside the lap planner, string 2 beside the fade bench, and string 4 beside the lifetime meter and in `se-infinite`'s solution. check-site and the tests both enforce this.
1. Fiction: the battery, the company and every number are fictional classroom data.
2. The models are simplified, and Bosch's 80%-after-1,000-cycles figure is one manufacturer's.
3. Not battery-care, charging or riding advice.
4. The infinite total is a ceiling no real battery reaches.
5. Real companies are context only.

## Kit changes

At the build, none. After the review (owner-approved, 2026-12-05):
- `expr.js` `equivalent()` compares a sample too big for exact fractions in floating point (relative 1e-9), so rewritten exponential forms such as 735(0.98)^(k − 2) are accepted.
- `validate.js` `parseNumber` strips "Wh" and "kWh".
- Disclosure headings (`.dl-wb`, `.dl-tutor` in the Dream Line styles, and `.ms-explain` in `missions.css`) are at least 44 px tall.

The lab uses the kit as it is: `missions.js`, `ask.js`, `validate.js`, `expr.js`, `plot.js`, `controls.js` and `dom.js`. It also uses the shared Algebra components from `dream-line-project/components/`: the workbench, prediction, written response, tutor panel and report.

## Decisions within the spec

- **Unit words sit beside the inputs** (Wh, kWh, %, laps), so students type numbers only. Since the review, a unit typed after the number ("612.8 Wh") is read as well.
- **The F# citation tags** of the spec's hooks and facts are left out of student-facing text. The facts themselves are quoted from the brief, with their sources in the board's reference list.
- **Lesson 2's "arithmetic, geometric or neither" items** share one line of instructions above them; their prompts are word for word.
- **`kc-ge-3`'s prompt** names its own log, so it reads on its own.
- **Short worked solutions** fill the A7 rows marked "—", each derived from the same model.
- **`p-ge-term`'s linear trap** is offered only when it sits more than 1.5% from both the answer and the index-shift trap. That's 8 of the 168 sheets, not the spec's 40. Otherwise a typed linear value would be named as an index shift.
- **`sg-infinite`'s options** write the infinite sum as "Σ (k = 1 to ∞)", because Unicode has no superscript ∞.
- **Listing order:** the activity sits before the Suspension & Systems Lab in `activities.mjs`, so Cycle Count lists first on all four Unit 8 topic pages. The Suspension lab still lists after it (B1).
- **Topic hooks:** the three MTB training-plan hooks were replaced, and a Summation Notation hook added, with the B1 text (the owner's Gate B decision).

## Review corrections

- **Rewritten exponential forms** (735(0.98)^(k − 2) for 750(0.98)^(k − 1)) used to be marked wrong. The kit now compares such samples in floating point (above).
- **`ar-two-terms-a1`:** 624 (a₂, one step back) is now named as `two-term-gap`, and 480 as `diff-sign`. Recorded in the spec's A10.3.

The review is at `lesson-specifications/reports/algebra-2-u8-sequences-and-series-review.md`.

## Setup SQL

Re-run in the Supabase SQL Editor: `supabase/curriculum.sql` (the 83 `cycle-count:*` question kinds and their skills, plus the new topic hooks), `supabase/catalog.sql` (the activity), and `supabase/rewards.sql` (the `cycle-count` lab row and `cycle-count.final`).

## Files

- `learning-lab/cycle-count/`
  - `index.html`, `main.js`, `cycle-count.js`
  - `logic/`: `model.js`, `questions.js`, `workbench.js`
  - `components/`: `labs.js`, `card.js`
  - `styles/cycle-count.css`
- **Wiring:** `content/classes/activities.mjs`, `content/classes/curriculum.mjs` (hooks), `supabase/rewards.sql`, `scripts/check-site.mjs`, `curriculum/mtb-research/used-concepts.md`.
- **Generated:** `classes/` and `ski/classes/` (Algebra 2 pages), `index.html`, `supabase/curriculum.sql`, `supabase/catalog.sql`, `teacher-curriculum/algebra-2/index.html`, and the knowledge base's generated files.
- **Tests:** `scripts/test-cycle-count.mjs` (53 checks).

## Naming (2026-12-18)

Display names now follow the curriculum (owner rule: labs take their unit's title, lessons and badges their topics' names). Ids, routes, question ids and the `cycle-count` event prefix are unchanged; the fictional Kestrel Ridge eMTB Tours and Jo Okafor stay as the setting.

| Was | Now |
|---|---|
| Cycle Count: The Kestrel Ridge Battery Log | Sequences and Series |
| Lesson 1: Lap by Lap (badge Lap Planner) | Lesson 1: Arithmetic Sequences (badge Arithmetic Sequences) |
| Lesson 2: Hundreds of Charges (badge Fade Tracker) | Lesson 2: Geometric Sequences (badge Geometric Sequences) |
| Lesson 3: Lifetime Energy (badge Lifetime Analyst) | Lesson 3: Series (badge Series) |
| Lesson 4: The Fleet Log (badge Sigma Scribe) | Lesson 4: Summation Notation (badge Summation Notation) |
| Final: Fleet Battery Certified | Unit 8 Final (done: “Unit 8 Final passed”) |
| Battery Life Card | Unit 8 Report |
