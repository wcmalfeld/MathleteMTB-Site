---
slug: project-evolve
sport: mtb
stage: spec
status: approved
approved_by: owner
approved_on: 2026-12-06
approval_note: "Approved in chat: “I approve the Project Evolve addendum, (a), keep Stage 1”"
previous: lesson-specifications/approved/algebra-1/EVOLVE.md
review: lesson-specifications/reports/project-evolve-review.md (findings F2, F3, F4, F5, F7 and F11)
---

# Spec addendum 1: Project Evolve, aligned with the teaching framework

**Algebra 1 · Unit 6: Exponents and Exponential Relationships** · lab `learning-lab/project-evolve/` (id `project-evolve`)

> **What this is.** Project Evolve was specified and built before `curriculum/teaching-framework.md` existed. Its 2026-12-06 review found five gaps that need spec changes:
> - **F2:** no learning objectives at the start of each stage.
> - **F3:** no knowledge check in any stage.
> - **F4:** no worked example before practice in any stage.
> - **F5:** no prediction in Stages 2 and 4.
> - **F7:** the time estimates are far too short.
>
> It also records one source (F11) for the spec's own reference list.
>
> This addendum **adds to** the approved spec (`EVOLVE.md`); it doesn't replace it. Everything not mentioned here stays as specified and built, including the review's build fixes applied on 2026-12-06 (listed at the end).
>
> **What's being added:**
> 1. **Objectives at the start of each stage** (framework §3 step 1): one per skill, 12 in all.
> 2. **A worked example in each stage** (§3 step 4), with new numbers, placed before the graded work it models.
> 3. **A prediction in Stages 2 and 4** (§3 step 3), so every stage has one.
> 4. **A knowledge check in each stage** (§3 step 7): one question per objective, so 3 per stage and 12 in all.
> 5. **Realistic times**, using the course rule.
>
> It follows the Uplift addendum (approved and signed off 2026-12-06) in shape and wording.
>
> **No new real-world claims.** Every scenario is a plain hypothetical in the lab's fictional company, with fictional numbers. Every number below was computed with the lab's `product.js` and the kit's `powers.js`, `scinot.js`, `expr.js` and `validate.js` (A10).

---

# PART A: EDUCATIONAL CONTENT

## A2. Learning objectives, shown at the start of each stage

Each stage opens (after its mission text, before Activity 1) with "In this stage you will:" and one objective per skill of its topic. The skill ids come from the course map (`curriculum/course-map/algebra-1.md`, Unit 6).

| Stage | Skill id | Objective (student-facing) |
|---|---|---|
| 1 · Prototype Design Lab | `product-quotient-rules` | Multiply and divide powers with the same base using the product and quotient rules |
| | `power-rules` | Raise a power to a power, and raise a product to a power |
| | `zero-negative-exponents` | Simplify zero and negative exponents, and write answers with positive exponents |
| 2 · Engineering Test Lab | `convert-notation` | Convert between standard numbers and scientific notation |
| | `compute-scientific` | Multiply and divide in scientific notation, and normalize the answer |
| | `compare-magnitudes` | Compare very large and very small measurements written in scientific notation |
| 3 · Product Launch | `identify-growth` | Recognize exponential growth in a table, a graph or an equation, and name its growth factor |
| | `write-growth-model` | Write and evaluate a growth model from a starting value and a percent rate |
| | `linear-vs-exponential` | Tell linear growth (adding the same amount) from exponential growth (multiplying by the same factor) |
| 4 · The Used Market | `identify-decay` | Recognize exponential decay and tell the decay rate from the retention factor |
| | `write-decay-model` | Write and evaluate a decay model |
| | `half-life-style` | Use a table to find when a decaying value first drops below a target |

## A6. Teaching sequence: what changes in each stage

The order inside every stage becomes:

> mission → **objectives (new)** → the spec's activities, with **a worked example (new)** before the graded work it models, and a prediction in every stage (**new in Stages 2 and 4**) → **knowledge check (new)** → independent challenge (existing) → badge

### New predictions (F5)

Predictions are not marked, as for the existing ones. Each reveal opens with the stage's worked example.

**Stage 2, Activity 4 (Multiplication), before its questions.** *"Before you multiply (3.0 × 10⁵)(2.0 × 10³): what happens to the powers of ten?"*
- 10⁸: add the exponents (right)
- 10¹⁵: multiply the exponents
- 10⁵: keep the bigger power

Reveal line: "Multiplying 10⁵ by 10³ is 5 tens times 3 more tens: 8 tens in all, so 10⁸."

**Stage 4, Activity 1 (The starting value), after its workbench, before Activity 2's table.** *"The modeled bike loses 20% of its value every year. Does its value ever reach $0?"*
- No: it keeps falling, but never reaches $0 (right)
- Yes, after 5 years: 5 × 20% = 100%
- Yes, eventually, once it's old enough

Reveal line: "Each year it keeps 80% of what it had *then*, so the drops get smaller: 80% of something is never zero. Only a linear model, taking the same $1,200 every year, reaches $0."

### Worked examples (new)

Each worked example has a title, numbered steps, and a closing line that says what the answer means. It uses **different numbers** from everything else in the lab.

**Stage 1, in the reveal of the existing `product` prediction (Activity 2), before the product-rule questions.**
*Worked example: scaling a CAD part.* The design software multiplies two scale terms, (3a⁴)(5a²).
1. Regroup: numbers together, letters together: (3 × 5)(a⁴ × a²).
2. Multiply the numbers: 3 × 5 = 15.
3. Same base, so add the exponents: a⁴ × a² = a⁴⁺² = a⁶ (4 factors of a, then 2 more).
4. Put it together: 15a⁶.

Closing line: "Multiply the numbers, add the exponents. Multiplying the exponents (15a⁸) or adding the numbers (8a⁶) are the two slips to watch."

**Stage 2, in the reveal of the new prediction (Activity 4), before the multiplication questions.**
*Worked example: processing a sensor file.* A fictional file holds 4.0 × 10⁶ readings, and each takes 3.0 × 10⁻² milliseconds to process. How long does the whole file take?
1. Multiply: (4.0 × 10⁶)(3.0 × 10⁻²).
2. Coefficients: 4.0 × 3.0 = 12.
3. Powers of ten: add the exponents, 6 + (−2) = 4, so 10⁴.
4. That gives 12 × 10⁴, which isn't normalized: 12 isn't between 1 and 10.
5. Normalize: 12 = 1.2 × 10¹, so 12 × 10⁴ = 1.2 × 10⁵.

Closing line: "1.2 × 10⁵ ms is 120,000 ms: 120 seconds, or 2 minutes for the whole file."

**Stage 3, at the end of Activity 1 (The launch waitlist), shown open, before Activity 2's growth table.** (It sits outside the `month4` prediction, which comes later and stays unspoiled.)
*Worked example: a rental fleet's bookings.* A fictional rental partner has 250 bookings, and bookings grow 40% a month.
1. Starting value: a = 250.
2. Growth factor: 1 + 0.40 = 1.40 (not 0.40: the bookings keep all of last month's and add 40%).
3. The model: B(t) = 250(1.40)ᵗ.
4. Table: month 1, 250 × 1.40 = 350; month 2, 350 × 1.40 = 490; month 3, 490 × 1.40 = 686.
5. Check with the formula: 1.40³ = 2.744, and 250 × 2.744 = 686 ✓.

Closing line: "Each month multiplies by the same factor, 1.40. The increase gets bigger every month: +100, then +140, then +196."

**Stage 4, in the reveal of the new prediction (Activity 1), before Activity 2's depreciation table.**
*Worked example: an e-MTB's modeled value.* A fictional e-MTB costs $4,500 new and loses 30% of its modeled value each year. When does the model first put it below $1,500?
1. Retention factor: 1 − 0.30 = 0.70 (the bike keeps 70% each year).
2. The model: V(t) = 4500(0.70)ᵗ.
3. Table: year 1, $3,150; year 2, $2,205; year 3, $1,543.50; year 4, $1,080.45.
4. Year 3 is still above $1,500. Year 4 is the first below.

Closing line: "The model first drops below $1,500 in year 4. It's an estimate, not a price: real resale values depend on condition and demand."

### Knowledge checks (new)

| Stage | Knowledge check | Then |
|---|---|---|
| 1 | `kc-pr-1` to `kc-pr-3` | "More CAD expressions" (existing) |
| 2 | `kc-tl-1` to `kc-tl-3` | "More test files" (existing) |
| 3 | `kc-gr-1` to `kc-gr-3` | "More campaigns" (existing) |
| 4 | `kc-mk-1` to `kc-mk-3` | "More listings" (existing) |

**The knowledge-check card:**
- the kicker "Knowledge check" and the title "Check your understanding"
- the line "A few questions on this stage's objectives. Hints are there if you need them."
- one question per objective, in the order of A2, each labelled "Question n of 3"

The questions are new: no expression, number or model in them is used anywhere else in the lab (A10 checks this).

**Completion:** a stage's badge needs every activity question, the knowledge check and the current practice sheet. See "Owner decisions" for students who earned a badge before this change.

## A7. New questions

The same rules apply as for every existing question:
- three progressive hints, with hints 1 and 2 giving the method, not the answer (as fixed for review F10)
- a worked solution, offered after two tries or all three hints
- traps named with the lab's existing misconception codes, so no new codes are needed
- levels: beginner, intermediate or advanced

All numbers are fictional classroom values. Choice options are shuffled by the lab's existing `arrange()`.

| ID | Level | Type | Prompt | Answer | Hints (1 → 3) | Solution | Traps (→ code → feedback) |
|---|---|---|---|---|---|---|---|
| `kc-pr-1` | intermediate | monomial | Simplify 12w⁷ / (3w²) (w ≠ 0). | 4w⁵ | Numbers and letters separately. · Divide the numbers; for the w's, subtract the exponents. · 12 ÷ 3, and 7 − 2. | 12 ÷ 3 = 4 and w⁷ / w² = w⁵, so 4w⁵. | 4w⁹ → `divide-exponents` → "For division, subtract the exponents." · 9w⁵ → `coefficient` → "Divide the numbers: 12 ÷ 3, not 12 − 3." · 36w⁵ → `coefficient` → "Divide the numbers: 12 ÷ 3, not 12 × 3." |
| `kc-pr-2` | intermediate | monomial | Simplify (3p⁴)³. | 27p¹² | The power applies to every factor inside. · Raise the number; for p⁴, multiply the exponents. · 3³, and 4 × 3. | 3³ = 27 and (p⁴)³ = p¹², so 27p¹². | 3p¹² → `outside-only` → "The 3 is inside the brackets too: 3³ = 27." · 27p⁷ → `add-in-power` → "A power of a power multiplies the exponents: 4 × 3." · 9p¹² → `times-exponent` → "3³ means 3 × 3 × 3, not 3 × 3." |
| `kc-pr-3` | advanced | monomial (positive exponents) | Simplify 5h⁰k⁻³ and write it with positive exponents (h, k ≠ 0). | 5/k³ | What is any nonzero number to the power 0? · h⁰ = 1, so only 5 and k⁻³ are left. · A negative exponent means a reciprocal, and only k is raised to −3. | h⁰ = 1, and k⁻³ = 1/k³, so 5h⁰k⁻³ = 5/k³. | 5k³ → `negative-value` → "k⁻³ is the reciprocal of k³: it goes in the denominator." · 0 → `zero-is-zero` → "h⁰ is 1, not 0." · 1/(5k³) → `zero-coef` → "The −3 belongs to k only; the 5 stays on top." |
| `kc-tl-1` | beginner | sci | A fictional bearing gap measures 0.00072 m. Write it in scientific notation. | 7.2 × 10⁻⁴ m | Move the decimal until one nonzero digit is in front. · That digit gives 7.2; count how many places you moved. · Small number: negative exponent. | Moving the point 4 places right gives 7.2, so 0.00072 = 7.2 × 10⁻⁴ m. | 7.2 × 10⁴ → `exp-sign` → "A number smaller than 1 has a negative exponent." · 72 × 10⁻⁵ → `not-normalized` → "The coefficient must be between 1 and 10: 7.2." · 7.2 × 10⁻³ → `decimal-count` → "Count again: 0.00072 needs 4 moves to reach 7.2." |
| `kc-tl-2` | advanced | sci | A fictional rig logs 3.6 × 10⁵ readings over 9.0 × 10⁻² hours of one test. Compute (3.6 × 10⁵) ÷ (9.0 × 10⁻²), normalized. | 4.0 × 10⁶ | Divide the coefficients; subtract the exponents. · 3.6 ÷ 9.0 = 0.4, and 5 − (−2) = 7. · 0.4 × 10⁷ isn't normalized yet. | 3.6 ÷ 9.0 = 0.4 and 10⁵ ÷ 10⁻² = 10⁷, so 0.4 × 10⁷ = 4.0 × 10⁶ readings per hour. | 0.4 × 10⁷ → `not-normalized` → "Right value: now make the coefficient between 1 and 10." · 4.0 × 10⁷ → `not-normalized` → "Moving 0.4 to 4.0 takes one power of ten away: 10⁶." · 4.0 × 10³ → `exp-arith` → "5 − (−2) is 7, not 3." |
| `kc-tl-3` | intermediate | choice | Two fictional seal-wear readings: 8.9 × 10⁻⁶ m and 1.2 × 10⁻⁵ m. Which is larger? | 1.2 × 10⁻⁵ m | Compare the powers of ten first. · −5 is greater than −6. · Write both out: 0.0000089 and 0.000012. | 10⁻⁵ is ten times 10⁻⁶, so 1.2 × 10⁻⁵ m (0.000012) is larger than 8.9 × 10⁻⁶ m (0.0000089). | "8.9 × 10⁻⁶ m: 8.9 is bigger than 1.2" → `coef-only` → "Compare the powers first: 10⁻⁵ > 10⁻⁶." · "8.9 × 10⁻⁶ m: −6 is bigger than −5" → `exp-sign` → "−6 is less than −5: 10⁻⁶ is the smaller power." |
| `kc-gr-1` | beginner | choice | Which fictional sign-up model shows exponential growth? | y = 40(1.5)ˣ | Exponential means multiplying by the same factor. · Look for a factor greater than 1 raised to x. · 40, 60, 90, 135: each is × 1.5. | y = 40(1.5)ˣ multiplies by 1.5 each step: 40, 60, 90, 135. | "y = 40 + 1.5x" → `linear-exponential` → "That adds 1.5 each step: linear." · "y = 40(0.5)ˣ" → `decay-multiplier` → "A factor below 1 shrinks: that's decay." |
| `kc-gr-2` | intermediate | expression | A fictional trail app has 900 users and grows 15% a month. Write U(t). | U(t) = 900(1.15)ᵗ | What's the starting value? · Factor = 1 + rate. · a(factor)ᵗ. | a = 900 and the factor is 1 + 0.15 = 1.15, so U(t) = 900(1.15)ᵗ. | 900(0.15)ᵗ → `rate-as-factor` → "The factor is 1 + 0.15 = 1.15." · 900 + 135t → `linear-exponential` → "That adds 135 each month: linear." · 900(15)ᵗ → `rate-as-factor` → "15% is 0.15: the factor is 1.15." |
| `kc-gr-3` | advanced | choice | Two fictional campaigns both start at 600. L adds 60 riders a month; E grows 10% a month. Both reach 660 at month 1. Which is bigger at month 3? | E: 798.6 vs 780 | L: 600 + 60 × 3. · E: 600 × 1.10 × 1.10 × 1.10. · Compare. | L(3) = 780. E(3) = 600(1.10)³ = 798.6. 10% of a growing number grows: +60, then +66, then +72.6. | "They stay equal: 10% of 600 is 60" → `linear-exponential` → "10% of a growing number grows: month 2 adds 66, not 60." · "L: it adds 60 every month" → `linear-exponential` → "E adds 10% of a growing total, so it pulls ahead after month 1." |
| `kc-mk-1` | beginner | choice | A fictional model: V = 3200(0.85)ᵗ. What happens to the value each year? | It keeps 85% of its value: it loses 15% a year | 0.85 is the retention factor. · What fraction is kept? · Lost = 1 − 0.85. | Multiplying by 0.85 keeps 85%, so the value loses 15% a year. | "It loses 85% a year" → `rate-retention-swap` → "0.85 is what's kept, not what's lost." · "It loses $85 a year" → `subtract-constant` → "The model multiplies by 0.85; it doesn't subtract a fixed amount." |
| `kc-mk-2` | intermediate | expression | A fictional used enduro bike: $5,400, losing 25% of its modeled value a year. Write V(t). | V(t) = 5400(0.75)ᵗ | Starting value. · Kept = 1 − rate. · a(factor)ᵗ. | a = 5400 and the bike keeps 1 − 0.25 = 0.75, so V(t) = 5400(0.75)ᵗ. | 5400(0.25)ᵗ → `rate-retention-swap` → "Multiply by what's kept: 0.75." · 5400 − 1350t → `subtract-constant` → "That subtracts a fixed amount: multiply by 0.75 instead." · 5400(1.25)ᵗ → `decay-multiplier` → "1.25 grows; a value that's falling keeps 0.75." |
| `kc-mk-3` | advanced | number (year) | Using a table of V(t) = 5400(0.75)ᵗ, in which whole year does the modeled value first drop below $2,000? | 4 | Make a table, multiplying by 0.75 each year. · Compare each value with $2,000. · Look for the first year below. | $4,050, $3,037.50, $2,278.13, $1,708.59: year 4 is the first below $2,000. | 3 → `exact-crossing` → "V(3) = $2,278.13 is still above $2,000." |

**Ideas** (for tracking and the report): `kc-pr-1` quotient · `kc-pr-2` power-product, power-power · `kc-pr-3` zero, negative · `kc-tl-1` to-sci · `kc-tl-2` sci-divide · `kc-tl-3` compare · `kc-gr-1` growth-identify · `kc-gr-2` growth-model · `kc-gr-3` lin-vs-exp · `kc-mk-1` decay-factor · `kc-mk-2` decay-model · `kc-mk-3` target.

## A9. Assessment and mastery

- **The certification:** unchanged. 12 questions, 4 rounds, **10 of 12 right on the first try** (hints allowed): the review's F1 fix, already built.
- **Mastery:** a stage counts as complete when every question in it is answered, including the knowledge check and the current practice sheet. The new ids feed the report's accuracy-by-topic table through their ideas.

## A9a. Time estimates (F7)

**The course rule** (Algebra 1 review, 2026-12-06): about **1.5 min per graded question** (counting one practice sheet), plus **1 min per 150 words** of reading, plus **2 min per interactive**, rounded to 5 min. Word counts were measured in the browser (review evidence log), plus about 300 new words per stage.

| Stage | Graded (incl. 3 new) | Practice sheet | Words (incl. new) | Interactives | Rule | Shown |
|---|---|---|---|---|---|---|
| 1 · Prototype Design Lab | 41 | 3 | ~1,470 | 3 | 66 + 9.8 + 6 = 82 | **about 75–85 min** |
| 2 · Engineering Test Lab | 29 | 2 | ~1,420 | 3 | 46.5 + 9.5 + 6 = 62 | **about 55–65 min** |
| 3 · Product Launch | 22 | 2 | ~1,180 | 1 | 36 + 7.9 + 2 = 46 | **about 40–50 min** |
| 4 · The Used Market | 20 | 2 | ~1,430 | 1 | 33 + 9.5 + 2 = 44.5 | **about 40–50 min** |
| Certification and Lifecycle Report | 12 | | | 1 | 18 + about 5 | about 25 min |

**The opening:** "about 4 hours, over several sessions" (was "35–50 minutes"). The total is about 255 minutes.

## A10. Answer keys (verified)

Every value in this addendum was computed by a Node script, `ev-addendum-keys.mjs`. It's kept in the session scratchpad and will be folded into `scripts/test-project-evolve.mjs` at build time. It uses:
- the lab's `logic/product.js`: `model`, `factorOf`, `firstPast`, `V` (exact fractions)
- the kit: `powers.js` (`mono`, `monoText`, `checkMonomial`), `scinot.js` (`parseSci`, `sciText`, `normalize`, `checkSci`), `expr.js` (`checkExpression`), `validate.js` (`checkNumber`)
- the lab's `MISCONCEPTIONS` and its source files, for the no-repeat check

**Result:** `82 passed, 0 failed`.

**What the script checks:**
- **Worked example 1:** (3a⁴)(5a²) = 15a⁶; the slips 15a⁸ and 8a⁶ differ from it
- **Worked example 2:** (4.0 × 10⁶)(3.0 × 10⁻²) = 1.2 × 10⁵; 120,000 ms = 2 min
- **Worked example 3:** 350, 490, 686; 1.40³ = 2.744
- **Worked example 4:** $3,150, $2,205, $1,543.50, $1,080.45; first below $1,500 in year 4; the value never reaches 0
- **The predictions:** (3.0 × 10⁵)(2.0 × 10³) has power 10⁸; the 20% model stays above $0 while 6000 − 5 × 1200 = 0
- **`kc-pr-1` to `kc-pr-3`:** 4w⁵, 27p¹², 5/k³
- **`kc-tl-1` to `kc-tl-3`:** 7.2 × 10⁻⁴; 4.0 × 10⁶; 1.2 × 10⁻⁵ > 8.9 × 10⁻⁶
- **`kc-gr-1` to `kc-gr-3`:** the ratio 1.5; U(1) = 1,035; E and L equal at 660 in month 1, then 726 vs 720, then 798.6 vs 780
- **`kc-mk-1` to `kc-mk-3`:** 0.85 keeps 85%; $4,050, $3,037.50, $2,278.13, $1,708.59; year 4
- **every typed key:** the answer is accepted, with its equivalent forms (7.2 × 10^-4, 5/k^3, 900·1.15^t, 5400·0.75^t); every trap is rejected and returns its own code; every code exists in the lab; a random wrong answer is rejected
- **no repeats:** none of the new expressions or numbers (12w⁷, (3p⁴)³, k⁻³, 0.00072, 3.6 × 10⁵, 9.0 × 10⁻², 8.9 × 10⁻⁶, 1.2 × 10⁻⁵, 900, 5,400, 4,500, (3a⁴)(5a²), 4.0 × 10⁶, 3.0 × 10⁻², 250(1.40)ᵗ) appears in the lab's source

One trap was replaced before this draft: `kc-pr-1`'s 4w^3.5 (dividing the exponents) can't be typed, since the lab uses whole-number exponents only. 36w⁵ replaced it.

**Corrections:** none to the approved spec's numbers.

## A11. Sources (F11)

Add to the spec's sources, as real-world context only (no affiliation):
- SRAM, "Proving Grounds": https://sram.com/en/life/stories/zebs-proving-grounds. It describes suspension tested on rigs that replay recorded ride data, which supports the lab's TEST_NOTE.

The spec's §3 mention of a 28–52-hour test length couldn't be confirmed on a primary page, so it stays out of the lab. The lab's 28-hour test is already labelled fictional.

---

# PART B: IMPLEMENTATION REQUIREMENTS

## B1. Placement

Routes are unchanged (`#prototype`, `#testlab`, `#launch`, `#market`). The topic pages already open these stages.

## B2. Reuse

- **Objectives:** the block Uplift uses: an `aside.ls-note.ls-note--key` labelled "Learning objectives", with "In this stage you will:" and a list. Use a `STAGE_OBJECTIVES` table in `questions.js`.
- **Worked examples:** the shell's `ctx.explain(title, steps, closing)`, as Uplift uses. Stages 1, 2 and 4 place it first in the prediction's `reveal()`; Stage 3 places it open at the end of Activity 1. Build the steps from the engine (`model`, `firstPast`, `mono`, `sciText`), not as typed numbers.
- **The new predictions:** the lab's existing `predict(ctx, id, …)` from the shared components, ids `powers` (Stage 2) and `zero-value` (Stage 4).
- **Knowledge-check card:** `act(ctx, 'ev-<p|t|l|m>-kc', 'Knowledge check', 'Check your understanding', …)`, placed after the last activity and before the independent challenge.
- **Question types:** the lab's existing `mq`, `sciQ`, `exprQ`, `numQ` and `choice` helpers.
- **The tutor's jump links:** each stage's `SECTIONS` gains "Knowledge check".
- **Kit:** no kit changes.

## B4. Progress, XP and reporting

**Question kinds:** 12 new kinds, taking the total from 121 to 133. They join their stages' `graded` lists. Their ideas (A7) already map to the Unit 6 skills through `EVOLVE_IDEAS` in `activities.mjs`, so no mapping code changes.

**Times:** `MISSIONS[].minutes` becomes '75–85', '55–65', '40–50' and '40–50', and the opening meta says "about 4 hours, over several sessions".

**After building:**
- Rebuild with `build-classes.mjs`, `build-catalog.mjs` and `build-knowledge-base.mjs`.
- The final is unchanged, so `rewards.sql` needs nothing.
- The owner re-runs `supabase/curriculum.sql` (the new kinds' skills).

## B5. Visual and accessibility

- No new art or photos.
- The worked examples are text: numbered steps, with superscripts readable by screen readers as in the existing questions.
- At 390 px: no sideways scroll, and targets are at least 44 px.

## B6. Disclaimers

Unchanged. Worked example 4 and the Stage 4 knowledge check sit under the existing MARKET_NOTE (the 20% rate isn't a valuation), and their own models are labelled fictional. Worked example 2 and `kc-tl-2` are covered by the existing TEST_NOTE.

## B7. Acceptance criteria

1. Each stage shows "In this stage you will:" with its A2 objectives, before Activity 1.
2. Each stage shows its A6 worked example, step for step, before the graded work it models: in the prediction's reveal (Stages 1, 2 and 4), or open at the end of Activity 1 (Stage 3).
3. Stages 2 and 4 have their new predictions, unmarked, as worded in A6.
4. Each stage has a knowledge-check card with its A7 questions, after the activities and before the independent challenge. Every answer, trap and code is as in A7.
5. The times are as in A9a, in the stage cards and the opening.
6. `scripts/test-project-evolve.mjs`:
   - recomputes every A10 value independently
   - checks every new question is well formed, accepts its answer, has no trap equal to its answer, and names only known codes
   - checks no knowledge-check value repeats one elsewhere in the lab
   - still passes all existing tests, including the F1, F8 and F9 checks
7. Badges already earned are handled as decided in "Owner decisions", with a test for a new student and a returning one.
8. `check-site.mjs` gains a structure check on all four stages: objectives first, a worked example, a prediction, then the knowledge check before the independent challenge. It and every offline suite pass.
9. The browser run-through covers each stage's objectives, worked example, prediction, knowledge check (a trap and a right answer), the badge, keyboard use and 390 px.

## B8. Non-goals

- No changes to the existing activities, practice generators, the certification or the Lifecycle Report.
- No new real-world claims and no new photos. The photo licences (review F6) are a separate owner action.

---

## Build fixes already applied (2026-12-06, not spec changes)

Approved with the review: "approve the Project Evolve fixes, go with your recommendations".
- **F1:** the certification counts first tries only (`LAB.final.firstTry`); pass mark 10 of 12, hints allowed.
- **F8:** the right option in `fb-compare` and `fc-linexp` moves between rounds.
- **F9:** certification round 2 uses new growth and decay numbers, not a practice sheet's.
- **F10:** hint 2 of `gw-table`, `dk-table` and `dv-std` gives the method, not the answer.
- **F11:** the SRAM "Proving Grounds" page is in the lab's references (A11 adds it to the spec).
- **F12:** the OpenStax link points to section 6.7.
- **F13** (no graph item in the final): accepted as it is.
- **F6** (the photos' source and licence): open, the owner's to record.

## Owner decisions (2026-12-06)

**1. Badges already earned.** Adding three graded questions to every stage makes a stage that's already complete look incomplete again, and re-locks the certification for anyone who finished all four stages but hasn't certified. Certification itself is kept either way, because it's stored separately.
- **(a) Keep them (chosen).** When the updated lab first loads, it records which stages were already complete under the old question lists (`LAB.migrate`, a `LEGACY_STAGES` table) and counts them as complete (`mission.kept`). The new questions show as unanswered but not required. This is what Uplift, both Dream Line labs and Map the Line do.
- **(b) Reopen them.** Returning students answer the new questions to earn the badge back.

**2. Stage 1's length.** With the additions, Stage 1 is about 80 minutes: it teaches seven rules, with 38 graded questions. Recommended: keep all of it, and let the time estimate say so. Trimming questions would be a separate change.

**Approved (Gate B), 2026-12-06:** "I approve the Project Evolve addendum, (a), keep Stage 1". Badges already earned are kept (option a), and Stage 1 keeps all its questions, with the A9a time. The build is started with `/implement-mathlete-lesson project-evolve-addendum-1`.
