# Center Line: The Alignment Table

Mathlete MTB lab for **Geometry Unit 2: Reasoning and Proof** (all four topics), at `learning-lab/center-line/`. Built 2026-12-08 from the approved spec `lesson-specifications/approved/geometry/geometry-u2-reasoning-and-proof.md` (research brief: `curriculum/mtb-research/geometry-u2-reasoning-and-proof.md`). Implementation report: `lesson-specifications/reports/geometry-u2-reasoning-and-proof-implementation.md`.

The student is the inspection tech at **Fennwick Cycle Works**, a fictional bike shop with a frame-inspection table. **Rue Okonjo** (fictional; they/them), the head mechanic, signs off each frame. The real-world part is Park Tool's published frame-alignment gauge instructions, quoted as examples of if-then rules (F3–F10). The shop, its frames, its log and every measurement are made up.

## The spec check

The spec's own key script (A10.1) was extracted from the approved file and run before building: **119 passed, 0 failed**. `scripts/test-center-line.mjs` recomputes the same values independently and compares them with the lab.

## The experience

An opening screen (a generic frame drawn from above, plus all four disclaimers), a mission board, four lessons, a final with four rounds, and a printable report.

| Lesson | Topic | What the student does | Interactive | Practice (sheets) |
|---|---|---|---|---|
| 1. The Log | Logical Reasoning | Conjectures from frames 1–6, frame 7 as the counterexample, deductions from the gauge rules | the log bench (add frames, test conjectures, pick the frame that breaks one) and the rule bench (read a gauge reading, pick the rule, conclude) | `p-lr-log` (40) |
| 2. The Rules | Conditional Statements | Rules in if-then form; converse, inverse and contrapositive; truth checked against the log; biconditionals | the statement builder (any rule or log statement, every form, its family table) | `p-cs-forms` (24) |
| 3. The Proof | Geometric Proofs | Properties of equality and congruence, the half-hub two-column proof, the template proof, paragraph proofs | the proof bench (hub, template and center-line proofs; check; read as a paragraph) | `p-gp-mid` (55), `p-gp-solve` (42) |
| 4. The Mirror | Congruence Statements | △HSL ≅ △HSR, corresponding parts, CPCTC with algebra | the mirror (two pairs, △HSL ≅ △HSR and △ABC ≅ △EFD: pick a part and see its partner marked; type a statement and see how it reads) | `p-cg-part` (108), `p-cg-cpctc` (2,663) |

- **Final, "Alignment Inspector":** 12 items, three per lesson, each round with its own five-frame mini-log. The pass mark is 10, counting only items right on the first try. There are four rounds (A–D) of new content, and the calculator steps aside.
- **Inspection Report:** one Letter page in black for frame 4, 8 or 9 (the frames that have deduction items). It shows the log row, the student's conclusion, their contrapositive of R2, the half-hub proof, the center distance, their congruence statement and paragraph proof, why both checks matter, the sources and the four disclaimers. It's filled only from saved answers and recalculates nothing.

## Disclaimers (B6)

The four strings are in `logic/model.js` (`FICTION_NOTE`, `AFFILIATION_NOTE`, `REPAIR_NOTE`, `NUMBERS_NOTE`):
- All four are on the opening screen and in the report's footer.
- Strings 2 and 3 sit beside the rules in Lesson 2, and string 4 beside the hub in Lesson 3.

check-site enforces the wording and the placement. The lab writes apostrophes typographically (’); the check treats ’ and ' as the same character, and every other character must match exactly.

## Kit changes (need the owner's sign-off)

The kit had no logic or congruence engine, so two new modules were added. Both are pure (no DOM, no eval) and mention no lab.

- **`lesson-kit/logic.js`:**
  - statements with their negations
  - `conditional`
  - `form` (converse, inverse, contrapositive, plus the half-negated slip)
  - `sentence`, `biconditional`
  - `verdict` / `counterexamples` / `holdsOver` / `family` over a set of cases
- **`lesson-kit/congruence.js`:**
  - `parseCongruence`: reads △, Δ, "triangle" or nothing, with ≅, =~, ~=, ≃ or "cong", in any case and spacing
  - `correspondence` / `pairs` / `orders` / `partner` / `mismatches`
  - `checkCongruence`: accepts any of the 6 vertex orders, either triangle first, and names the mismatched pairs
  - `checkProof`: two-column blanks, with accepted alternatives and per-choice traps
- **`lesson-kit/ask.js`:** two new question types.
  - `congruence`: a typed statement with a "Reads as" preview and △ / ≅ keys.
  - `proof`: a Statement | Reason | mark table with a select for each blank, ✓/✗ per row. Each select's label names its row ("Reason for statement 3: LM = MR"), so a screen reader hears what the blank belongs to (review I3).
- **`lesson-kit/controls.js` `segs`** (review N1): the radio group is now one Tab stop (a roving tabindex), and the arrow keys, Home and End move and pick, as native radios do. It's used by most labs; the click behaviour is unchanged, and all 38 offline suites pass.

Tests: `scripts/test-logic.mjs` and `scripts/test-congruence.mjs`, on neutral data.

## Decisions within the spec

- **Lab speech:** the lab speaks ≠ as "is not equal to", · as "times" and ° as "degrees", in its own reader. The kit's reader is unchanged, so other labs' speech stays the same.
- **f-cs-ifthen and f-cs-form wording:** these sentences are generated by `logic.js` from the rules, so a few differ slightly from the A10 glosses (for example, R2's converse ends "…the gauge touches the head tube and dropout with a gap at the seat tube"). The meaning and the right option are the same.
- **No Side column in the log:** the log table has no "Side" column, so it doesn't give away the deduction answers.
- **Report frames:** the report's frame picker offers frames 4, 8 and 9, the frames that have a deduction item.
- **`p-cg-part` letter sets:** three letter sets of 36 sheets each (108 sheets).
- **A trap that equals its answer is dropped.**
  - On the 30 `p-cg-cpctc` sheets whose angle is exactly 90°, the "supplement" trap (180 − angle) is the answer itself, so it's left off those sheets. That keeps B7's rule that no trap equals its answer.
  - On 2 `p-gp-solve` sheets a trap differs from the answer but is within the kit's 1.5% trap window. The answer is always checked first, so these were left as the spec defines them.
- **Touch targets:** Fresh start and the proof selects are enlarged to 44 px in this lab only.

## Setup SQL

The owner runs these in the Supabase SQL Editor:
- `supabase/curriculum.sql`: the 81 question kinds
- `supabase/catalog.sql`: the new activity
- `supabase/rewards.sql`: the `center-line` activity and the `center-line.final` assessment

## Review fixes (approved 2026-12-08)

The review (`lesson-specifications/reports/geometry-u2-reasoning-and-proof-review.md`) asked for these; the owner approved them all ("apply all the fixes, use aluminum"). Spec addendum 1 records the wording changes.
- **I1, the 2 mm rule:** Park Tool's "under 2mm" (F8) is about the gap between the pointer and the dropout. The lab now calls the pass line **the shop's rule (fictional), adapted from F8** everywhere (`SHOP_RULE` in `logic/model.js`), and F8 names its gap. No answer changed.
- **I2, keyboard focus:** the benches redraw through `reput` in `components/labs.js`, which puts focus back on the same control (matched by its name, else its position).
- **I3:** the kit's proof labels (above), and the proof bench's own selects.
- **I4:** the mirror's second pair, △ABC ≅ △EFD, with its own plain drawing (`pairSvg`).
- **N1:** arrow keys in `segs` (above).
- **N2:** the log bench marks the frames meeting the hypothesis (•) and asks "Which frame breaks it?" (ungraded) before it names the counterexample.
- **N3:** "aluminum" throughout, including disclaimer 3.
- **N4:** only a section's first log opens; the copies under each question start closed.
- **N5:** unused code removed.

## Files

**Spec:** `lesson-specifications/approved/geometry/geometry-u2-reasoning-and-proof.md` and its addendum 1.

**Lab:**
- `learning-lab/center-line/`: `index.html`, `main.js`, `center-line.js`
- `logic/`: `model.js`, `questions.js`, `workbench.js`
- `components/`: `labs.js`, `report.js`
- `styles/center-line.css`

**Kit:** `lesson-kit/logic.js`, `lesson-kit/congruence.js`, `lesson-kit/ask.js`, `lesson-kit/controls.js` (`segs`, review N1)

**Wiring:**
- `content/classes/activities.mjs`
- `content/classes/curriculum.mjs` (the four approved hooks)
- `supabase/rewards.sql`
- `scripts/check-site.mjs`
- `curriculum/mtb-research/used-concepts.md`

**Tests:** `scripts/test-center-line.mjs`, `scripts/test-logic.mjs`, `scripts/test-congruence.mjs`.

## The photos (added 2026-12-16)

The spec (B5) asks for original drawings and needs no photos, but allows a photo of a frame being aligned if its licence is recorded and no brand shows. Two photos of real steel frames being built were added at the owner's request, from the visual researcher's Center Line pack (photos 4 and 6). They're in `assets/photos/Geometry/center-line/`, and `components/photos.js` holds each one's description, caption and credit.

| Where | Photo | Credit and licence |
|---|---|---|
| Lesson 3, "Where the center line runs" | A steel frame clamped in a builder's jig, which holds every tube on the frame's center plane | 4300streetcar, CC BY 4.0 (Wikimedia Commons) |
| Lesson 4, first card | A part-built frame on a workshop floor: the two chainstays are mirror images either side of the center line | 4300streetcar, CC BY 4.0 (Wikimedia Commons) |

- Each licence was checked on the photo's own Commons page (2026-12-16). Both are credited under References ("Photo credits"), and the References note says the photos are real, resized for the web, and not the shop's frames.
- The web copies are 1200 × 900, re-saved without EXIF or location data, and under 400 KB. check-site checks this.
- No bike or tool brand shows. A US Postal Service shipping box leans against the jig in the Lesson 3 photo; its small badge can't be read at the size shown.
- Photos are hidden when the Inspection Report is printed, so it stays on one page.

## Naming (2026-12-18)

Display names changed to the curriculum's own (owner rule: labs take the unit title, lessons the topic names). Ids, routes, question ids and the gameId are unchanged.

- Lab: Center Line → **Reasoning and Proof**
- Lessons (and their badges): The Log (Counterexample) → **Logical Reasoning**; The Rules (Contrapositive) → **Conditional Statements**; The Proof (QED) → **Geometric Proofs**; The Mirror (Mirror Match) → **Congruence Statements**
- Final: Alignment Inspector → **Unit 2 Final**
- Printable report: Inspection Report → **Unit 2 Report**
- Kept as story: the fictional shop, Rue Okonjo, the inspection table and log, "The Alignment Table" opening tagline, the bike's center line in the questions.
