---
slug: dream-line-project
sport: mtb
stage: spec
status: approved
approved_by: owner
approved_on: 2026-12-04
approval_note: "Approved in chat: “I approve the addendum with option (a) and Part 4.”"
previous: lesson-specifications/approved/algebra-1/foundationsOfAlgebra.md
review: lesson-specifications/reports/dream-line-project-review.md (finding F2)
---

# Spec addendum 1: The Dream Line Project, aligned with the teaching framework

**Algebra 1 · Unit 1: Foundations of Algebra** · lab `learning-lab/dream-line-project/`

> **What this is.** The Dream Line Project was specified and built before `curriculum/teaching-framework.md` existed. Its 2026-12-04 review (finding F2) found it was missing three steps the framework now requires inside every mission. This addendum adds those steps. It **adds to** the approved spec (`foundationsOfAlgebra.md`); it doesn't replace it. Everything not mentioned here stays as specified and built.
>
> **What's being added:**
> 1. **Objectives at the start of each stage** (framework §3 step 1)
> 2. **A knowledge check in each stage:** 3 questions (§3 step 7)
> 3. **Independent practice for Stage 2,** which has none (§3 step 8)
> 4. **Optional: longer practice sets for Stages 1, 3 and 4,** so they don't repeat after 6–8 sheets (§3 step 8)
>
> **Approved 2026-12-04 with option (a) (badges already earned are kept) and Part 4 (longer practice sets).** See "Owner decisions" at the end. No new real-world claims: every scenario reuses the spec's fictional park, crew-hours and map, with labelled fictional numbers. Every number below was computed with the kit's engines (A10).

---

# PART A: EDUCATIONAL CONTENT

## A2. Learning objectives, shown at the start of each stage

Each stage page opens (after its hook, before Activity 1) with "In this stage you will:" and three objectives, one per Unit 1 skill. The wording is student-facing; the skill ids come from the course map.

| Stage | Skill id | Objective (student-facing) |
|---|---|---|
| 1 · Create the Blueprint | `write-expressions` | Write an expression from a builder's note in words |
| | `identify-parts` | Name the variables, coefficients, constants and terms in an expression |
| | `interpret-expressions` | Explain what each part of the build-plan expression means for the park |
| 2 · Plan the Build | `substitute-values` | Substitute values into an expression before working it out |
| | `evaluate-with-negatives` | Evaluate expressions with negatives, fractions and decimals |
| | `evaluate-formulas` | Use real-world formulas like H = 4t + 3b + 5 and Ef = Ei + ΔE |
| 3 · Organize the Materials | `apply-order` | Simplify an expression using the order of operations |
| | `grouping-symbols` | Work with parentheses, brackets, exponents and fraction bars |
| | `spot-errors` | Find the first wrong line in someone's working, and fix it |
| 4 · The Builder's Math Toolkit | `classify-numbers` | Sort numbers into natural, whole, integer, rational and irrational |
| | `name-properties` | Name and use the commutative, associative, identity and inverse properties |
| | `distributive-property` | Use the distributive property, and combine like terms |

The standards are unchanged from the spec (HSA-SSE.A.1, 6.EE.A). Finding F8 (linking 8.NS.A.1 for classifying numbers) is a separate decision.

## A6. Teaching sequence: what changes in each stage

The order inside every stage becomes:

> hook → **objectives (new)** → the spec's Activities 1–5 (unchanged) → **knowledge check (new)** → independent practice (**new for Stage 2**) → badge

| Stage | Knowledge check (new) | Independent practice |
|---|---|---|
| 1 | `kc-bp-1` to `kc-bp-3` | "More builder's notes" (existing). Part 4 widens it from 6 to 12 notes. |
| 2 | `kc-pl-1` to `kc-pl-3` | **New: "Crew sheets".** One formula per sheet: substitute first (`cx-sub`), then evaluate (`cx-val`). 12 sheets, 4 each of whole-number formulas, fractions and decimals, and negatives. Button: "New crew sheet". |
| 3 | `kc-mt-1` to `kc-mt-3` | "Another inventory sheet" (existing). Part 4 widens it from 6 to 12 sheets. |
| 4 | `kc-tk-1` to `kc-tk-3` | "New workshop cards" (existing). Part 4 widens it from 8 to 12 cards. |

**Knowledge-check card:** the kicker "Knowledge check", the title "Check your understanding", and the line "Three questions on this stage's objectives. Hints are there if you need them." Each question checks one of the stage's three objectives, in the order of A2. They are new questions, not repeats of the activities.

**Completion:** a stage's badge needs every Activity question, the three knowledge-check questions and the current practice sheet. That's the framework rule, and it is how Stages 1, 3 and 4 already work. See B4 for students who earned a badge before this change.

## A7. New questions

The same rules apply as for every existing question:
- three progressive hints
- a worked solution, offered after two tries or all three hints
- traps named with the lab's existing misconception codes, so no new codes are needed
- levels: beginner, intermediate or advanced

### Knowledge checks

| ID | Level | Type | Prompt | Answer | Accepted forms | Hints (1 → 3) | Solution | Traps (→ code → feedback) |
|---|---|---|---|---|---|---|---|---|
| `kc-bp-1` | intermediate | expression | Builder's note: "Each drop takes 5 crew-hours and each wall ride takes 6, plus 4 hours to clear the landing zone." Write an expression for the total crew-hours, using d for drops and w for wall rides. | 5d + 6w + 4 | any equivalent arrangement (6w + 5d + 4, 4 + 5d + 6w…) | What repeats for every drop? For every wall ride? · 5 hours, d times; 6 hours, w times. · Add the 4 fixed hours at the end. | 5d + 6w + 4: 5d hours for the drops, 6w for the wall rides, and 4 fixed hours for the landing zone. | 11dw + 4 → `combine-unlike` → "Drops and wall rides are different features, so 5d and 6w stay separate." · 5d + 6w → `missing-constant` → "Add the 4 hours for the landing zone." · 6d + 5w + 4 → `variable-meaning` → "Check which letter goes with which feature: 5 hours for each drop (d), 6 for each wall ride (w)." · d + 5 + w + 6 + 4 → `wrong-operation` → "Each drop takes 5 hours, so the 5 multiplies d: 5d." |
| `kc-bp-2` | beginner | tick all | In 2r + 7s + 9, select every coefficient. | 2 and 7 | n/a | A coefficient multiplies a variable. · Look at the number written right before each letter. · 2r means 2 × r. | Coefficients: 2 and 7. r and s are variables, and 9 is the constant. | r, s → `coefficient-constant` → "That's a variable. Its coefficient is the number in front of it." · 9 → `coefficient-constant` → "9 isn't attached to a letter, so it's the constant." |
| `kc-bp-3` | intermediate | number (hours) | H = 4t + 3b + 5. The crew adds two more berms and nothing else. By how many crew-hours does H go up? | 6 | 6, 6.0 | Which term changes when b goes up? · Only 3b changes. · Two more berms at 3 hours each. | H goes up by 2 × 3 = 6 hours. The coefficient of b is the change for each extra berm. | 3 → `variable-meaning` → "That's one berm. The crew adds two." · 5 → `coefficient-constant` → "The 5 is fixed: it doesn't grow when you add features." · 2 → `variable-meaning` → "b goes up by 2, but each berm costs 3 hours." · 11 → `missing-constant` → "The 5 hours of site preparation don't change. Only 3b goes up." |
| `kc-pl-1` | beginner | expression, substitution shape | Substitute t = 5 and b = 4 into H = 4t + 3b + 5. Write it with the numbers in place; don't work it out yet. | 4(5) + 3(4) + 5 | the same shape with spaces or × (4 × 5 + 3 × 4 + 5) | Replace each letter with its value. · Keep each value in brackets where its letter was. · t becomes (5) and b becomes (4). | H = 4(5) + 3(4) + 5, which is 37 crew-hours once it's worked out. | 45 + 34 + 5 → `concatenate` → "4t means 4 × t, so 4(5) is 4 × 5, not forty-five." · 4(4) + 3(5) + 5 → `variable-meaning` → "t = 5 and b = 4: check which value goes with which letter." · the bare value 37 → not counted as an attempt: "That's the right value, but show the substitution first." |
| `kc-pl-2` | intermediate | number (ft) | A connector starts at 1,850 ft, drops 62.5 ft, then climbs 18 ft. Evaluate Ef = 1850 + (−62.5) + 18. | 1805.5 | 1805.5, 1,805.5 | Positive changes are gains; negative changes are losses. · Work from left to right. · 1850 − 62.5 = 1787.5, then add 18. | 1850 + (−62.5) = 1787.5; 1787.5 + 18 = 1,805.5 ft. | 1930.5 → `sign-error` → "The drop is a negative change: it lowers the elevation." · 1769.5 → `sign-error` → "The climb is a positive change: add 18." |
| `kc-pl-3` | advanced | number (mi) | The crew has mapped two-fifths of an L = 6.5-mile trail network, plus a w = 0.4-mile warm-up loop. Evaluate D = (2/5)L + w. | 3 | 3, 3.0 | Substitute first: D = (2/5)(6.5) + 0.4. · Two-fifths "of" means multiply: 2/5 = 0.4. · 0.4 × 6.5 = 2.6, then add the warm-up. | D = (2/5)(6.5) + 0.4 = 2.6 + 0.4 = 3 miles. | 2.76 → `grouping-write` → "Only L is multiplied by 2/5; the warm-up is added once." · 16.65 → `fraction-error` → "That divides by 2/5. Two-fifths of 6.5 means multiply." · 2.6 → `missing-constant` → "Add the 0.4-mile warm-up." |
| `kc-mt-1` | beginner | number | Evaluate 20 − 3 × 2². | 8 | 8 | Exponents first. · 2² = 4. · Multiply before subtracting: 3 × 4 = 12. | 2² = 4; 3 × 4 = 12; 20 − 12 = 8. | 68 → `add-before-multiply` → "That subtracts first. Multiplication comes before subtraction." · −16 → `exponent-order` → "The exponent belongs to the 2 only: work out 2² before multiplying." |
| `kc-mt-2` | intermediate | number | A supply order splits 36 markers, minus 6 kept back, equally between 3 + 2 crews. Evaluate the fraction with 36 − 6 on top and 3 + 2 underneath. | 6 | 6 | The fraction bar groups the top and the bottom. · Top: 36 − 6. Bottom: 3 + 2. · 30 ÷ 5. | Top 30, bottom 5: 30 ÷ 5 = 6 markers per crew. | 36 → `fraction-bar` → "The bar groups the top and the bottom: work out 36 − 6 and 3 + 2 first." · 12 → `fraction-bar` → "The bar groups the bottom too: divide by 3 + 2 = 5." |
| `kc-mt-3` | advanced | choice (first wrong line) | Taylor simplified 2(9 − 4)². Line 1: = 2 × 5². Line 2: = 10². Line 3: = 100. Where did Taylor first go wrong? | Line 2 | n/a | Check each line against the one before. · After the bracket comes the exponent, then the multiplication. · Look at line 2. | Line 2 multiplies before squaring. Correctly: 9 − 4 = 5; 5² = 25; 2 × 25 = 50. | Line 1 → "That line is right: 9 − 4 = 5." · Line 3 → "There's an earlier line that's already wrong." · "Every line is right" → `exponent-order` → "The exponent belongs to the 5 only: 5² comes before × 2." |
| `kc-tk-1` | intermediate | tick all (number sets) | Card −3/4 (a change of −3/4 ft). Select every set it belongs to. | Rational only | n/a | The sets nest: natural ⊂ whole ⊂ integers ⊂ rationals. · Is it a whole number of feet, positive or negative? · Can it be written as a fraction of integers? | −3/4: rational. It's a fraction of integers, but not a whole number, so it isn't an integer, whole or natural. | Integer → `set-membership` → "Integers are …, −2, −1, 0, 1, 2, …: no fractions." · Natural / Whole → `set-membership` (the existing set messages) · Irrational → `decimal-irrational` → "−3/4 can be written as a fraction of integers, so it's rational." |
| `kc-tk-2` | beginner | choice (property, inline) | (t + 4) + 2 = t + (4 + 2). Which property is this? | Associative | n/a | What changed from the left side to the right side? · The order stayed the same. · The brackets moved. | Associative: the grouping changes, (a + b) + c = a + (b + c), and the sum doesn't. | Commutative / Identity / Inverse / Distributive → `property-names` (the existing PROP_FB message for each) |
| `kc-tk-3` | advanced | expression, simplified | Simplify the berm plan 3(b + 2) + 4b. | 7b + 6 | 6 + 7b; must be simplified (3b + 6 + 4b isn't accepted, and isn't counted as an attempt) | Distribute first: 3 times each part in the brackets. · 3(b + 2) = 3b + 6. · Then combine the like terms 3b and 4b. | 3(b + 2) + 4b = 3b + 6 + 4b = 7b + 6. Check with b = 5: 3(7) + 20 = 41, and 7(5) + 6 = 41. | 7b + 2 → `distribute-partial` → "The 3 multiplies the 2 as well: 3 × 2 = 6." · 13b → `combine-unlike` → "6 is a constant; it can't join the b terms." · 7b² + 6 → `like-terms-exponent` → "Adding like terms adds the coefficients; b isn't squared." |

### Stage 2 practice: crew sheets (`cx-sub`, then `cx-val`)

Each sheet shows a short brief (the formula and the values), then two questions:
- **`cx-sub` (substitute):** "Substitute … into ⟨formula⟩. Write it with the numbers in place; don't work it out yet." Same type, shape check and hints as the existing challenge items (`ch1-sub` …). The trap writes `+` for a hidden multiplication (`wrong-operation`), built by the same rule as `CH_QS`.
- **`cx-val` (evaluate):** "Now evaluate." A number, with the traps in the table.

**Levels:**
- whole-number sheets: beginner
- fraction and decimal sheets: intermediate
- negatives: advanced

**Ideas tracked:**
- `cx-sub`: `substitute`
- `cx-val`: the sheet's idea, plus `substitute`

**Hints for `cx-val`:**
1. "Multiply each coefficient by its value first."
2. "Then add and subtract from left to right."
3. The first step of the worked solution.

| Sheet | Brief (fictional crew numbers) | Formula and values | `cx-sub` answer | `cx-val` answer | `cx-val` traps |
|---|---|---|---|---|---|
| 1 | Tabletops 4 crew-hours, berms 3, site prep 5 | H = 4t + 3b + 5; t = 6, b = 5 | 4(6) + 3(5) + 5 | 44 crew-hours | 39 → `missing-constant` |
| 2 | 3.5 m of tape per flag line, plus 2.25 m to tie off | T = 3.5n + 2.25; n = 4 | 3.5(4) + 2.25 | 16.25 m of tape | 14 → `missing-constant` |
| 3 | Three-fifths of the L-mile network is mapped | D = (3/5)L; L = 4.5 | (3/5)(4.5) | 2.7 mi | 7.5 → `fraction-error` |
| 4 | Start gate 2,060 ft; each of 3 rollers changes elevation by d ft | E = 2060 + 3d; d = −4.5 | 2060 + 3(−4.5) | 2,046.5 ft | 2073.5 → `sign-error` |
| 5 | Pump sections 2 crew-hours, rollers 1, wall rides 6, site prep 5 | H = 2p + r + 6w + 5; p = 5, r = 4, w = 1 | 2(5) + 4 + 6(1) + 5 (also with (4) or 1(4)) | 25 crew-hours | 20 → `missing-constant` |
| 6 | 4 laps of an L-mile loop plus a w-mile warm-up | D = 4L + w; L = 1.8, w = 0.35 | 4(1.8) + 0.35 | 7.55 mi | 8.6 → `grouping-write`; 6.15 → `wrong-operation` |
| 7 | Half the j jumps and a quarter of the b berms need re-shaping | R = (1/2)j + (1/4)b; j = 10, b = 12 | (1/2)(10) + (1/4)(12) | 8 features | 68 → `fraction-error` |
| 8 | A descent from Ei = 3,125 ft with change ΔE = −240.75 ft | Ef = Ei + ΔE | 3125 + (−240.75) (also 3125 − 240.75) | 2,884.25 ft | 3365.75 → `sign-error` |
| 9 | Start 1,640 ft, drop 55.5 ft, climb 22 ft | Ef = Ei + a + c; Ei = 1640, a = −55.5, c = 22 | 1640 + (−55.5) + 22 (also 1640 − 55.5 + 22) | 1,606.5 ft | 1717.5 → `sign-error` |
| 10 | 2.5 m of tape per line, minus 0.75 m reused from last season | T = 2.5n − 0.75; n = 9 | 2.5(9) − 0.75 | 21.75 m of tape | 22.5 → `missing-constant` |
| 11 | Three-eighths of an L-mile network plus a 1.5-mile connector | D = (3/8)L + 1.5; L = 16 | (3/8)(16) + 1.5 | 7.5 mi | 6 → `missing-constant` |
| 12 | Start 2,400 ft; each of 5 sections changes elevation by d ft; the last cut takes off 10 ft more | E = 2400 + 5d − 10; d = −12.5 | 2400 + 5(−12.5) − 10 | 2,327.5 ft | 2337.5 → `missing-constant`; 2452.5 → `sign-error` |

**Trap feedback** (the same messages as in the lesson):
- `missing-constant`: "Add the ⟨fixed part⟩."
- `sign-error`: "⟨d⟩ is negative: the ⟨rollers⟩ lower the elevation."
- `fraction-error`: "⟨a/b⟩ of ⟨L⟩ means multiply, not divide."
- `grouping-write`: "Only the laps are multiplied by 4; the warm-up is ridden once."
- `wrong-operation`: "4L means 4 × L."

## Part 4: longer practice sets (approved)

It keeps every existing sheet, in the same order, and adds new ones after them, using the same question shapes and ids (`bx-expr`/`bx-mean`, `ox-val`/`ox-line`, `px-prop`/`px-class`).

**Stage 1: six more builder's notes (sheets 7–12)**

| # | Note (fictional) | Letters | Answer | `bx-mean` asks about | Right meaning | Wrong options |
|---|---|---|---|---|---|---|
| 7 | Each drop takes 5 crew-hours and each berm takes 3, plus 4 hours to rake the landing. | d, b | 5d + 3b + 4 | coefficient 3 | the crew-hours for each berm | the number of berms · the hours to rake the landing · the number of drops |
| 8 | Each skinny takes 2 crew-hours, plus 7 hours to build the approach ramp. | s | 2s + 7 | variable s | the number of skinnies | the crew-hours for one skinny · the hours for the approach ramp · a skinny |
| 9 | Each gap jump takes 9 crew-hours and each roller takes 2. | g, r | 9g + 2r | coefficient 9 | the crew-hours for each gap jump | the number of gap jumps · the total crew-hours · the hours for the rollers |
| 10 | Each sign post needs 3 bolts, plus 12 spare bolts for the toolbox. | p | 3p + 12 | constant 12 | the 12 spare bolts, however many posts there are | the number of sign posts · the bolts on each post · the total number of bolts |
| 11 | Each table needs 6 shovel-loads of dirt and each kicker needs 2, but 5 loads are left over from the last build. | t, k | 6t + 2k − 5 | constant −5 | the 5 loads already on site | the number of kickers · the loads for each table · the total loads needed |
| 12 | Each of n crew members carries 2 rakes and 1 shovel. | n | 3n (2n + n is also accepted) | variable n | the number of crew members | the tools one person carries · the number of rakes · a crew member |

**Stage 3: six more inventory sheets (sheets 7–12)**

| # | Expression | Value | Correct steps | Crew working (the first wrong line in bold) | Code |
|---|---|---|---|---|---|
| 7 | 50 − 2 × 3² | 32 | 3² = 9; 2 × 9 = 18; 50 − 18 = 32 | Dev: **48 × 3²** → 48 × 9 → 432 | `add-before-multiply` |
| 8 | (9 + 7) ÷ 4 × 2 | 8 | 16 ÷ 4 = 4; 4 × 2 = 8 | Sky: 16 ÷ 4 × 2 → **16 ÷ 8** → 2 | `left-to-right` |
| 9 | 6 + 18 ÷ 3² | 8 | 3² = 9; 18 ÷ 9 = 2; 6 + 2 = 8 | Rae: **6 + 6²** → 6 + 36 → 42 | `exponent-order` |
| 10 | (40 − 4)/(3 × 4), a fraction bar | 3 | 36 ÷ 12 = 3 | Max: 36 ÷ (3 × 4) → **36 ÷ 3 × 4** → 12 × 4 → 48 | `fraction-bar` |
| 11 | 3[10 − (2 + 1)²] | 3 | 2 + 1 = 3; 3² = 9; 10 − 9 = 1; 3 × 1 = 3 | Bo: 3[10 − 3²] → **3[10 − 6]** → 3 × 4 → 12 | `exponent-multiply` |
| 12 | 2 × 5² − 4 × 3 | 38 | 5² = 25; 2 × 25 = 50; 4 × 3 = 12; 50 − 12 = 38 | Jo: **10² − 4 × 3** → 100 − 12 → 88 | `exponent-order` |

**Stage 4: four more workshop cards (cards 9–12)**

| # | Property statement | Property | Number card | Sets |
|---|---|---|---|---|
| 9 | (b + 2) + 6 = b + (2 + 6) | associative | −15 (a 15 ft drop) | integer, rational |
| 10 | 7 × (1/7) = 1 | inverse | √2 (the diagonal of a 1 m square tile) | irrational |
| 11 | 0 + 3.5 = 3.5 | identity | 2/5 (two-fifths of the crew) | rational |
| 12 | 6(b − 1) = 6b − 6 | distributive | 0 (no features yet) | whole, integer, rational |

## A9. Assessment and mastery

- **The final:** no change to the content (10 questions, 4 rounds). It already uses the first-try pass rule (F1, applied 2026-12-04).
- **Mastery:** a stage counts as complete when every question in it is answered. That includes the knowledge check and the current practice sheet. The report adds nothing new, but the new ids feed its accuracy-by-objective table through their ideas.

## A10. Answer keys (verified)

Every value in this addendum was computed by a Node script (`addendum-keys.mjs`, kept in the session scratchpad and to be folded into `scripts/test-dream-line-project.mjs` at build time), which uses:
- `lesson-kit/expr.js`: `value`, `solveSteps` and `checkExpression` (shape and simplified forms)
- `lesson-kit/validate.js`: `checkNumber`
- `lesson-kit/frac.js`
- the lab's `numbers.js`: `setsOf` and `sqrtCard`

**Result:** `238 passed, 0 failed`.

**What the script checks:**
- **Knowledge checks:** each answer is accepted. Every trap differs from its answer and is rejected. Every misconception code exists in the lab. `kc-pl-1` rejects the bare value 37. `kc-tk-3` rejects the unsimplified 3b + 6 + 4b and agrees at b = 5. `kc-mt-3` has Taylor's line 1 equal to the true value (50), line 2 wrong, and line 3 following from line 2.
- **Crew sheets:** each substitution has the formula's value, is accepted in the shape check, and rejects the bare value. Every answer has at most 2 decimal places, and all 12 answers are different. There are 4 sheets of each kind. Every sheet has at least one trap, and no trap equals its answer.
- **Builder's notes 7–12:** each answer is accepted, the asked-about part appears in it, and note 12 accepts 2n + n.
- **Inventory sheets 7–12:** every crew line before the first mistake equals the true value. The mistake line doesn't. Every later line follows from the line before it. The crew's final answer is wrong.
- **Workshop cards 9–12:** each statement holds at b = −3, 0, 2 and 7.5. The sets come from `setsOf`.

The values are the ones in the A7 tables above, as printed by the script.

**Corrections:** none to the approved spec's numbers.

---

# PART B: IMPLEMENTATION REQUIREMENTS

## B1. Placement

The routes are unchanged: #blueprint, #plan, #materials, #toolkit. Topic links already open these stages (F5, applied 2026-12-04).

## B2. Reuse

**Objectives:** the kit's `ctx.note('key', …)` block, placed right after each stage's hook. Halfturn wraps it in a one-line `objectives(ctx, list)` helper (`halfturn.js:49`), and this lab can do the same.

**Knowledge-check card:** the same `act(…, 'Knowledge check', 'Check your understanding', …)` pattern.

**Stage 2 practice:** the kit's `practiceBox()` with a `practiceFor.plan` entry: `{ ids: ['cx-sub', 'cx-val'], count: 12, questions: crewSheet, button: 'New crew sheet', note: 'A new formula and new numbers.', kicker: 'Independent challenge' }`.

**Variable names:** the kit's expression parser reads letters in lower case. Use l for L and e for Ei internally, and show the capitals in prompts, as the lesson already does with numbers substituted.

**Part 4:** append rows to `BUILD_PRACTICE`, `ORDER_PRACTICE` and `PROP_PRACTICE`. The counts follow from `.length`.

No kit changes.

## B4. Progress, XP and reporting

**Question kinds:** the new kinds are:
- `kc-bp-1` to `kc-bp-3`
- `kc-pl-1` to `kc-pl-3`
- `kc-mt-1` to `kc-mt-3`
- `kc-tk-1` to `kc-tk-3`
- `cx-sub` and `cx-val`

That's 14 kinds, 104 → 118. They join their stages' `graded` lists. The practice ids are keyed `v<n>` like the others. `activities.mjs` maps them to skills through their ideas, so no new mapping code is needed.

**After building:** rebuild with `build-classes.mjs`. The owner re-runs `supabase/curriculum.sql`, because the tracked question list changes.

**Students who already earned badges: option (a), keep them.** Adding graded questions to a stage would make a stage that's already complete look incomplete again. That would also re-lock the final for anyone who finished all four stages but hasn't certified. Certification itself is kept either way, because it's stored separately.

## B5. Visual and accessibility

- **No new art.**
- **Keyboard:** the knowledge-check and crew-sheet questions use the kit's `ask()`, which is already keyboard-accessible.
- **Phone:** at 390 px there's no sideways scroll, and touch targets are at least 44 px.

## B6. Disclaimers

Unchanged. The existing check-site disclaimer check still applies. Crew sheets use the lesson's own fictional crew-hours, tape lengths and elevations, which are covered by the existing "fictional classroom planning numbers" note on the stage.

## B7. Acceptance criteria

1. Each stage shows "In this stage you will:" with the three A2 objectives, before Activity 1.
2. Each stage has a knowledge-check card with its three A7 questions, after the activities and before the practice. Every answer, accepted form, trap and code is as in A7.
3. Stage 2 has a "Crew sheets" practice set with 12 sheets as in A7. It has a "New crew sheet" button, and the substitute step comes before the evaluate step on every sheet.
4. Stage 1, 3 and 4 practice sets have 12 sheets each (Part 4), the existing ones first and unchanged.
5. `scripts/test-dream-line-project.mjs` recomputes every A10 value independently. It also checks that every new question is well formed, accepts its answer, has no trap equal to the answer, and names only known codes. All existing tests still pass.
6. Option (a): a student who completed a stage before this change keeps its badge (and the final stays unlocked) without answering the new questions; the tests cover both a new student (badge needs the knowledge check and practice) and a returning one.
7. `check-site.mjs` and every offline suite pass. The browser run-through covers each stage's knowledge check, two crew sheets, the badge, and 390 px.

## B8. Non-goals

- No changes to the existing activities, questions, final, park studio or artifact.
- No new real-world claims and no new photos.
- Not a rewrite toward the newer labs' layout. The house mission shell stays as it is.

## Owner decisions (2026-12-04)

1. **Badges already earned: (a) keep them.** The first time a stage is complete, the lab records it (for example `P.setData('badge:<stage>', date)`). The record is written as soon as the updated lab loads for any stage that is already complete under the old question list, before the new questions count.
   - From then on, a stage counts as complete if it is complete under the new rule **or** has that record.
   - This applies both to the stage badges (`earnedBadges` in `components/park.js`) and to the final's unlock, so it needs the mission state to accept the lab's own rule. If that turns out to need a kit option, the implementer reports it before changing the kit.
   - For these students the new knowledge-check and practice questions show as unanswered but not required.
2. **Part 4: approved.** All three practice sets grow to 12 sheets.
