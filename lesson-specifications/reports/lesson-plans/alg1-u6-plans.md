---
course: alg1
unit: 6
stage: lesson-plans
status: approved         # draft → approved (Gate P) → review signed off (Gate Q)
approved_on: 2026-12-15
approval_note: "approve the Unit 6 plans"
written_on: 2026-12-15
plans: private-content/lesson-plans/alg1/u6-exponents-and-exponential-relationships.mjs   # git-ignored
checks: private-content/lesson-plans/alg1/checks/u6.mjs                                   # git-ignored
replaces: nothing (Unit 6 had no plans)
---

# Algebra 1 Unit 6: Exponents and Exponential Relationships, lesson plans

> No answers in this file. The repository is public, and the answers live only in the private plans.

Four format-2 plans, one per topic (`curriculum/lesson-plans/framework.md`). Each is a 50-minute class lesson. Afterwards, students do that topic's stage of **Project Evolve** (`learning-lab/project-evolve/`) as homework.

**These are new plans.** Unit 6 had no plans before, in any course file.

The lessons from the Unit 2 to Unit 5 reviews were applied while writing:
- **Lab items read from the code.** Every Project Evolve item was read from `logic/questions.js`, including:
  - the four stages
  - the addendum's worked examples and knowledge checks
  - the four practice generators, all six sheets each
  - the four certification rounds
  - the workbench text
- **Taught in class.** Everything the lab assumes is taught inside the 50 minutes.
- **Traps.** Every trap code a stage uses is taught in that topic's plan (§2).
- **No lab items in any form.** Letter-blind scans (this report's and the reviewer's, which also catches swapped factors) compare every exponent expression, scientific-notation number and growth or decay model in class against the lab's, including its question text (§3).
- **No spoilers.** No teaching stage works a check or a guided "try" example in advance, and no unstripped teacher note (`expect`, `ifWrong`, `investigate`, `connection`, `outcomes`) gives part of an answer. The draft got this wrong; see the correction in §3.
- **Lab words.** Every lab-specific word is glossed, in the vocabulary or the homework launch.
- **Open answers.** Answers to open questions say "for example".
- **Letters and spelling.** No letter means two things, $t$ is only time, and the spelling is US.
- **Homework length.** Planned up front from the lab's own times and the badge rule (§1).

## 1. The unit at a glance

| Topic | Class lesson (50 min) | Homework: lab lesson | Homework nights |
|---|---|---|---|
| 6.1 Exponent Rules | "Count the Factors": an exponent counts factors. The product and quotient rules come from writing them out, then power of a power against the product rule, then power of a product (the number inside too). Zero and negative exponents come from a dividing pattern (reciprocal, still positive), with what an exponent is attached to and answers with positive exponents. Activity: "Which law?" | Project Evolve, Stage 1: Prototype Design Lab | 3 nights × 25–30 |
| 6.2 Scientific Notation | "Huge and Tiny": converting both ways (sign and count), normalizing in both directions, a unit conversion inside a count, multiplying and dividing (then normalizing), and comparing by powers of ten first, in the same units. Activity: "Magnitude line-up". | Stage 2: Engineering Test Lab | 2 nights × 30 |
| 6.3 Exponential Growth | "Same Factor Every Time": the growth factor $1 + r$ (not the rate), the starting value at $t = 0$, building and evaluating a model (power first, people rounded for display), and linear against exponential in tables, graphs, equations and words, including why exponential pulls ahead. Activity: "Growth sort". | Stage 3: Product Launch | 2 nights × 25 |
| 6.4 Exponential Decay | "What's Left Each Year": the retention factor $1 - r$ (not the rate, not above 1), building and evaluating a decay model, why it never reaches 0 while a linear decrease does, a target from a table (between which periods, and the first whole period below), why the midpoint isn't the crossing, and a model as an estimate. Activity: "Coin decay". | Stage 4: The Used Market | 2 nights × 25 |

**Every plan has:**
- a 4-question retrieval warm-up from earlier topics and units, with the last lesson's two review questions timed into its 5 minutes
- two or three checks for understanding
- four guided examples that fade (model → together → try → try), with at least one MTB and one non-MTB example, and a find-the-mistake example
- 11–13 practice problems from concept to challenge, with 2 MTB items
- a 3-question exit ticket
- a homework section with 2 next-day review questions drawn from the lab

**How the homework nights were set.** Project Evolve's stages are labelled 75–85, 55–65, 40–50 and 40–50 minutes (spec addendum 1). The labels are realistic for the work in each stage:

| Stage | Graded items (with the knowledge check) | Independent challenge | Mostly typed |
|---|---|---|---|
| 1 Prototype | 41 | 3 | 22 simplified terms |
| 2 Test Lab | 29 | 2 | 19 numbers in scientific or standard form |
| 3 Launch | 22 | 2 | 3 models, 4 tables or part sets |
| 4 Used Market | 20 | 2 | 2 models, a 5-year table |

A stage's badge needs every part, including the independent challenge (`earnedBadges` counts the practice ids, and the badge card says so). P11 sets 15–35 minutes a night. So:
- Stage 1 is split over **three nights**:
  - night 1: Activities 1–4
  - night 2: Activities 5–7
  - night 3: the design challenge, the knowledge check and the independent challenge
- The other stages are split over **two nights**. §2 gives each split point.

Both next-day review questions in each plan come from night 1. `homework.minutes` holds the per-night time (30, 30, 25, 25).

**The schedule** follows the pattern the owner chose for Unit 5 (a stage's night 1 after each lesson, the later nights as spaced review), with the cross-unit rule the review asked for (I1, option (a), owner 2026-12-15):
- Lessons stay daily.
- After each lesson, students do that stage's night 1.
- After 6.4 and its night 1, the later nights follow as spaced review, one an evening, **only on evenings with no new lab night** (weekends, the unit review and test days). A review night never lands on top of a lesson's night 1, so no evening holds 50–60 minutes of lab:
  1. Stage 1 night 2
  2. Stage 1 night 3
  3. Stage 2 night 2
  4. Stage 3 night 2
  5. Stage 4 night 2
- That is five review nights (Unit 5 had four), because Stage 1 is the longest stage in any Algebra 1 lab so far.
- Each `assign` names its review night, and 6.4's follow-up and homework launch tell the teacher to set them on such evenings, so they don't stack onto Unit 7's night 1s.
- 6.1's `assign` says the same rule holds for any Unit 5 review nights not yet done. Unit 5's published plans still say "one a night" after 5.4; their wording is unchanged (see §5).

The MTB Product Innovation Certification (12 questions, 4 rounds) is mentioned in 6.4 as something students can try once they have all four badges.

## 2. Each topic

### 6.1 Exponent Rules (`alg1.exponent-rules`)

**The arc:**
- **Warm-up:**
  - order of operations with a power
  - $x^2$ against $-x^2$ for a negative $x$
  - regrouping numbers and letters with the commutative and associative properties
  - simplifying a fraction, including one equal to 1
- **Launch:** folding paper, with layers doubling each fold. Students predict the layers after six folds, then argue whether four folds and three more are $2^4 \cdot 2^3$ or $2^{12}$. This is the pre-question.
- **Teach 1:** the product rule by writing out and counting factors; a letter alone has exponent 1; different bases don't combine; coefficients regrouped; the quotient rule by cancelling pairs (subtract, don't divide); the base can't be 0. Check: three items, one with coefficients.
- **Teach 2:** power of a power by writing out copies, contrasted with the product rule; power of a product, including the number; the two together; the lab's word "brackets". Check: three items.
- **Teach 3** (7 minutes): a base-3 table read downward gives the zero and negative exponents; the zero rule from the quotient rule; what an exponent is attached to; reciprocals that stay positive, with one power of ten as a decimal; a quotient that comes out negative; a coefficient that stays on top. A negative inside a power of a power, and longer negative powers of ten, are in the foundation and the practice set. Check: three items.
- **Then:**
  - the guided examples: three rules in one, a quotient with a negative result, a cube-shaped parts crate, and Jo's swapped rules
  - "Which law?": 6 cards to mark right or wrong, fix and name (about half a minute a card)
  - the exit ticket and a 6-minute homework launch

**What the lab lesson asks** (Stage 1 in the code):
- units in a cube, base against exponent, the meaning of a power, and evaluating a power
- the product rule (with a prediction and a worked example), different bases, coefficients
- the quotient rule, starting with how many pairs cancel
- power of a power, power of a product
- zero exponents, including a coefficient outside the power, a product inside parentheses, and zero to the zero
- negative exponents: rewriting with positive exponents, powers of ten as decimals, a fraction, a negative inside a power of a power, and why $x \ne 0$
- the design challenge: name the law behind three simplifications, evaluate two powers, and a written answer on the product rule against the power of a power
- the knowledge check: a quotient with coefficients, a power of a product with a power inside, a zero and a negative exponent together
- the independent challenge (needed for the badge): a product or quotient, a power rule, and a quotient with a negative result

**The three nights:**
- night 1: Activities 1–4 (exponents, product rule, quotient rule, power of a power)
- night 2: Activities 5–7 (power of a product, zero exponents, negative exponents)
- night 3: the design challenge, the knowledge check and the independent challenge

**What class teaches:**
- every `homework.before` item
- the traps, every code Stage 1 uses: `times-exponent`, `base-exponent-swap`, `multiply-exponents`, `different-bases`, `add-coefficients`, `coefficient`, `divide-exponents`, `add-in-power`, `outside-only`, `zero-is-zero`, `zero-coef`, `zero-zero`, `negative-value`, `denominator-zero`, `decimal-count`
- how the lab's answer box works: ^ for exponents, 1/ for a reciprocal, the "Reads as" line, unsimplified answers sent back with a reason (homework launch)

**Principles:**
- P1, P2: the warm-up reaches back to Unit 1.
- P3, P5: three chunks, each with a whole-class check.
- P4: Jo's swapped rules.
- P6: "why must the bases match?"
- P7: written-out factors, the pattern table and symbols.
- P9: the misconceptions table.
- P10–P12: exit ticket, homework and next-day review.

**Standards:** 8.EE.A.1, HSA-SSE.A.2.

### 6.2 Scientific Notation (`alg1.scientific-notation`)

**The arc:**
- **Warm-up:**
  - powers of ten as standard numbers (6.1)
  - a one-step equation with a decimal (Unit 2), which retrieves dividing a decimal
  - the quotient rule on powers of ten, with a negative exponent (6.1)
  - multiplying and dividing by powers of ten (prior knowledge)
- **Launch:** the seconds in 30 days. Students predict thousands, millions or billions, then multiply with both 60s. This is the pre-question, and it sets up the lab's unit-conversion trap.
- **Teach 1:** the definition, converting large and small numbers both ways with the sign and the count, normalizing in both directions, and "not more accurate, just easier to read". Check: four items.
- **Teach 2:** multiplying (coefficients and powers of ten separately, then normalizing), doubling changes only the coefficient, and dividing with a negative exponent. Check: three items.
- **Teach 3:** comparing by powers of ten first, including negative exponents; comparing in the same units.
- **Then:**
  - the guided examples: GPS points on a ride, files in an archive, ordering small numbers, and Kai's multiplied exponents
  - "Magnitude line-up": 8 cards in mixed forms, plus a ninth in millimeters
  - the exit ticket

**What the lab lesson asks** (Stage 2 in the code):
- the readings in a long test (rate × hours × 60 × 60), written in scientific notation, and why
- two tiny measurements in scientific notation, and which is larger
- converting both ways with the converter
- multiplying (coefficient, then exponent, with a prediction and a worked example), including a product that needs normalizing
- dividing, including a negative exponent, a result written as a standard number, and doubling a dataset
- comparing two pairs and ordering three small numbers, and keeping the units
- the test challenge: two conversions, a product and a quotient
- the knowledge check: a small number, a quotient that needs normalizing, and a comparison with a coefficient trap
- the independent challenge (needed for the badge): a conversion and a product or quotient

**The two nights:**
- night 1: Activities 1–4 (through multiplication)
- night 2: division, comparing, the test challenge, the knowledge check and the independent challenge

**What class teaches:**
- every `homework.before` item
- the traps, every code Stage 2 uses: `missing-conversion`, `exp-sign`, `decimal-count`, `not-normalized`, `add-coefficients`, `exp-arith`, `coef-only`, `lost-units`
- how the answer box reads 4.7x10^6, 4.7e6 or a standard number, and which form each question wants
- the words test rig, bushing and seal (homework launch)

**Principles:**
- P1, P2: Unit 2, Unit 6.1 and prior knowledge.
- P3, P5: three chunks, two with checks.
- P4: Kai's slip.
- P6: "why do the exponents add?"
- P7: standard numbers, scientific notation and a place-value chart.
- P9, P10–P12.

**Standards:** 8.EE.A.3, 8.EE.A.4.

### 6.3 Exponential Growth (`alg1.exponential-growth`)

**The arc:**
- **Warm-up:**
  - percents as decimals, one over 100%
  - a power before multiplying (order of operations)
  - a linear table and its rate of change (Unit 3)
  - a product in scientific notation (6.2)
- **Launch:** two offers, \$50 a day against a penny that doubles. Students predict, then build the doubling table. This is the pre-question.
- **Teach 1:** the growth factor from 100% kept plus the rate; a club's volunteers as a table and a model, checked with the formula; people rounded for display only; a rate–factor table; reading a model's parts; why $a$ is the starting value; how a model is typed. Check: write a model, read one, evaluate.
- **Teach 2:** differences against ratios, situations in words (including a percent of the original amount, which is linear), and why exponential pulls ahead after matching at first, on the graph. Check: a table, a sentence, two plans.
- **Then:**
  - the guided examples: a trail's rides, a savings balance, a table to a model, and Sam's rate used as the factor
  - "Growth sort": 8 situations, one a trap
  - the exit ticket

**What the lab lesson asks** (Stage 3 in the code):
- the growth factor for the waitlist (not the rate), the model typed with tiles, what the starting value means, and a worked example
- the growth table, a model value, and how many riders to show
- a linear campaign against the exponential one (with a prediction), a table, a graph, a sentence about doubling, and why one pulls ahead
- the starting value, factor and rate of three models
- writing and evaluating a model from a description
- the launch growth tracker
- the knowledge check: which model is exponential (one option is decay), writing a model, and linear against exponential
- the independent challenge (needed for the badge): writing and evaluating a model

**The two nights:**
- night 1: Activities 1–3 (through linear or exponential)
- night 2: the growth factors, writing a model, the simulator, the knowledge check and the independent challenge

**What class teaches:**
- every `homework.before` item
- the traps, every code Stage 3 uses: `rate-as-factor`, `add-percent`, `initial-factor-swap`, `times-exponent`, `indivisible`, `linear-exponential`, `decay-multiplier` (a factor below 1 shrinks: named in the foundation), `decimal-count` (a small rate such as 5%)
- how the model box works, after "N =" with the factor in parentheses and ^t, and the words early-access waitlist and campaign (homework launch)

**Principles:**
- P1, P2: Unit 1, Unit 3 and 6.2.
- P3, P5: two chunks with checks.
- P4: Sam's slip.
- P6: "why is the factor 1.30 and not 0.30?"
- P7: tables, graphs, equations and words.
- P9, P10–P12.

**Standards:** HSF-LE.A.1a, HSF-LE.A.1c, HSF-LE.A.2, HSF-LE.A.3.

### 6.4 Exponential Decay (`alg1.exponential-decay`)

**The arc:**
- **Warm-up:**
  - 1 minus a rate
  - writing a growth model (6.3)
  - when a linear decrease reaches 0 (Unit 4)
  - comparing two small numbers in scientific notation (6.2)
- **Launch:** a jacket marked down a percent each week. Students predict whether it is free after enough weeks, then build the table. This is the pre-question, and it prepares for the lab's own opening prediction.
- **Teach 1:** the retention factor (not the rate, not above 1), the rate–factor table, growth or decay from the factor, the worked example's model and table (money to the cent), a linear decrease beside it, how a model is typed, and the words depreciation and retention factor. Check: a model with a value, a factor read as a rate, and sorting growth, decay and linear.
- **Teach 2:** a target from a table, with both answers the lab asks for (between which years, and the first whole year below); the last-year-above trap; why the midpoint isn't the crossing, using the graph; linear against exponential on the graph; a model as an estimate. Check: a table and its target.
- **Then:**
  - the guided examples: a demo bike's markdown and a target, algae under treatment, a halving model, and Lee's rate used as the factor
  - "Coin decay": real data against a model that is close but never exact
  - the exit ticket

**What the lab lesson asks** (Stage 4 in the code):
- the retention factor (with rate, growth and percent traps), the model typed with tiles, what the factor means, and a prediction (does the value ever reach \$0?) followed by a worked example
- the depreciation table and a model value
- a linear model's value, which model is worth more later, the two graphs' shapes, and which model a table shows
- the target: between which years, the first whole year below, and why a midpoint isn't exact
- different rates with the simulator
- what the model leaves out, whether a modeled value is a sale price, and a written answer
- the knowledge check: what a factor means, writing a model, and a first year below a target
- the independent challenge (needed for the badge): a model and a target year

**The two nights:**
- night 1: Activities 1–3 (through linear against exponential decay)
- night 2: the target, the rates, the limitations, the knowledge check and the independent challenge

**What class teaches:**
- every `homework.before` item
- the traps, every code Stage 4 uses: `rate-retention-swap`, `decay-multiplier`, `subtract-constant`, `initial-factor-swap` (from 6.3), `times-exponent`, `linear-exponential`, `exact-crossing`, `guaranteed-value`
- how the model box works, after "V =" (homework launch)

**Principles:**
- P1, P2: Unit 4, 6.2 and 6.3.
- P3, P5: two chunks with checks.
- P4: Lee's slip.
- P6: "why can't we say the crossing is at exactly 2.5 years?"
- P7: tables, a graph, equations and real data.
- P9, P10–P12.

**Standards:** HSF-LE.A.1c, HSF-LE.A.2, HSF-LE.B.5, HSF-IF.C.8b.

## 3. Checks

**Math check** (`node private-content/lesson-plans/alg1/checks/u6.mjs`) recomputes every numeric answer:
- **Exponent-rule terms:** with the kit's `powers.js`. `mono` and `monoText` reduce both the question and the stated answer to the same simplified term.
- **Scientific notation:** exactly with `frac.js` and `fpow`. It also confirms that every scientific-notation answer is normalized.
- **Growth and decay:** tables from exact models. Target years are found by stepping through the table, as the lab does (no logarithms).
- **The plans' own wording:** a sample of answers is also looked for in the plans' text.

```
326 passed, 0 failed
```

It also checks that each plan's stages total 50 minutes, that MTB items are under 60% of practice, that each plan has `status: 'review'`, and that its homework lab is `project-evolve`. The script was confirmed to fail on a wrong term.

**Checked by hand** (the script can't recompute them):
- the word answers: why a rule works, what a factor means, why a model is an estimate
- the card-sort verdicts in 6.1 and 6.3
- the coin activity's discussion answers, which depend on each group's data

**Build** (`node scripts/build-teacher-curriculum.mjs`):

```
wrote 64 files and private-content/build/teacher-lessons.json (58 lessons). Upload with: node scripts/admin.mjs lessons-upload
```

**Site checks** (`node scripts/check-site.mjs`):

```
837/837 checks passed.
```

Unit 6 is in Quarter 3, so check-site's current-quarter check (Quarter 2) doesn't depend on it. Until Gate Q:
- the `teacher-curriculum/` pages and `lessons.json` shouldn't be committed
- lessons-upload shouldn't be run

**Lab overlap** (`node scripts/lesson-plan-overlap.mjs <plans> project-evolve`):

```
alg1.exponent-rules
  calculations also in the lab: none
  decimals also in the lab (check context): 0.1
alg1.scientific-notation
  calculations also in the lab: none
  decimals also in the lab (check context): 5.0 6.0 3.0 2.0 3.5 1.8 4.0 4.5 1.5 1.3 1.1 5.5 2.5 9.0 3.2 1.2 1.25
alg1.exponential-growth
  calculations also in the lab: none
  decimals also in the lab (check context): 1.30 1.3 1.5 0.3 1.15 1.05 1.25 0.25 2.5 1.1 5.0
alg1.exponential-decay
  calculations also in the lab: none
  decimals also in the lab (check context): 0.70 0.3 0.5 0.15 0.85 0.75 1.25 0.25 1.15

No calculations shared with the lab.
```

Every decimal was read in context:
- **6.2:** coefficients such as 2.0 or 3.5 used with different powers of ten, or inside different products, than the lab's.
- **6.3 and 6.4:** the growth and retention factors of common rates (5%, 10%, 15%, 25%, 30%) with different starting values and stories than the lab's.

The first run found five shared calculations: the cube with edge 2, $3^3$ in two places, and three scientific-notation factors. All were changed.

**Letter-blind scan.** A scratchpad scan reads everything the lab generates:
- the question text, options, solutions and hints
- the worked examples
- all practice sheets and certification rounds

It then compares the plans (leaving out the homework review) in three ways:
- exponent expressions, with every letter treated as the same letter
- scientific-notation numbers, by exact value
- growth and decay models, by starting value and factor

| Run | Shared items |
|---|---|
| First draft | 19: the lab's own $(x^2)^3$ and $x^4 \cdot x^2$ in other letters, a model that matched a practice sheet, a coin model that matched one of the lab's wrong options, and several scientific-notation factors, one very close to the lab's worked example |
| After changing them | none, by this scan |
| Review (independent scan, with swapped factors) | 6.1: Jo's find-the-mistake pair was a lab product with its factors swapped, and an activity question and inner steps in Teach 1, Teach 2 and the first guided example matched practice-sheet shapes. 6.2: one check's coefficient pair, the easy case and a challenge's story mirrored lab items. |
| After the review fixes | none: the reviewer's scan, this scan and the overlap script all clean (one check number that was the lab worked example's, found on re-check, also changed) |

**By hand:**
- The class stories avoid the lab's: the fictional company and bike, the CAD calibration block, the test rig and its readings, the inspection measurements, the launch waitlist and campaigns, and the used bike's resale value.
- Class uses paper folding, a parts crate, a trail-map zoom, seconds in a month, GPS points, an archive, a 3D printer's layers, a trail-building club, a savings account, a new trail's rides, season passes, online riding clubs, a jacket markdown, a phone's modeled value, a demo e-bike markdown, algae, shop stock, video views and coins.

**Render.** Each plan was rendered from disk with puppeteer at 1280 px and 390 px. Nothing was served from `private-content/`.

| Result | Value |
|---|---|
| Renders | 8 of 8, with 12 sections each and no console errors |
| Horizontal overflow or clipped elements | none, after long inline equations were split (two in drafting, one after the review fixes) |
| Homework buttons | open `learning-lab/project-evolve/` at `#prototype`, `#testlab`, `#launch` and `#market` |

The two figures were checked in screenshots: 6.3's line against curve, and 6.4's line, curve and target. They were recoloured so the two models differ, and their labels were moved off the lines and the axis label. 6.4's graph was redrawn for the new phone example and now runs 0 to 4 years, so the curve stays clear of the axis label.

**Privacy:**

| Check | Result |
|---|---|
| Answer strings checked | 177 |
| Found in `lessons.json` or the four public pages | 0 |
| Left outside answer fields after simulating `lesson_without_answers()` (with foundation and teach text, which are teacher content by design, excluded) | 2 |

The 2 left are an exit question and a warm-up question that ask which of two numbers is larger. The answer is necessarily one of the numbers in the question. One other hit (a practice answer that appeared inside a concept question) was fixed by changing the concept question.

The activity's investigate questions and two `expect` notes were reworded so they no longer give away which cards are right or where a table stops.

**Correction (after the review, I2).** The draft of this report said no `expect`, `ifWrong` or `investigate` text gave part of an answer. That was wrong. `lesson_without_answers()` doesn't strip `ifWrong`, `expect`, `connection`, `outcomes` or `notes`, and several of them did:
- 6.3 Teach 2's `ifWrong` named the wrong option of each two-way part.
- 6.4 Teach 1's `ifWrong` named a wrong classification and the tempting wrong percent.
- 6.1 Teach 3's and 6.2 Teach 2's `ifWrong` pointed to an answer.
- 6.3's activity `connection`, its activity-stage `expect` and a resources note named the trap card.
- 6.4's activity `outcomes` hinted at an investigate answer.

Each is now worded by the student's working ("if (a) is wrong, ask for both tables' differences and ratios"), not by the option chosen. Every unstripped field in the four plans was read again. This report contains no answers.

## 4. Lab problems found

For the lab workflow, not fixed here:

1. **Stage 1 is long.** It is labelled 75–85 minutes and has 44 graded items with the challenge. It needs three nights under P11, the longest stage in an Algebra 1 lab so far. See §5, question 1.
2. **UK wording in the lab.** These conflict with the site's US spelling:
   - "maths": `evolve.js` (2), `logic/questions.js`, `components/visuals.js` and `components/labs.js`
   - "brackets": `logic/questions.js` (14) and `logic/workbench.js` (3)
   6.1 glosses "brackets" for students.
3. **Order of the review nights.** With the schedule above, students do Stage 2 night 1 (which uses negative powers of ten) before the lab's own negative-exponent activity (Stage 1 night 2). 6.1 and 6.2 teach negative exponents in class, so the homework is still prepared. This is a note, not a fault.
4. **Photo licences, still open.** The lab's review (F6) and its addendum review leave the four photos' source and licence for the owner to record. One shows a real race bike with visible brand logos, captioned as context. The plans use no photos.

## 5. Open questions for the owner

1. **Five review nights.** Resolved by the owner's choice in the review (I1, option (a)): review nights go only on evenings with no new lab night. **Unit 5's published plans** still say "one a night" after 5.4. Under the same rule their wording would change too; that needs a fix to signed-off plans, a rebuild and a lessons-upload, so it waits for the owner.
2. **The certification.** As in 5.4, 6.4 mentions the MTB Product Innovation Certification as something students can try once they have all four badges. Should it be a set assignment instead?
3. **Coin decay materials.** The activity needs 48 coins or two-colored counters per group. Is that practical, or would dice (remove the ones) be easier? The investigate questions already cover dice.
4. **Worked examples with the lab's structure.** Reviewed (N2): keeping the structure is reasonable because it is the skill. 6.4's phone example now uses a different rate, factor and answer year from the lab's worked example, and 6.3's "trail apps" practice story was renamed.
