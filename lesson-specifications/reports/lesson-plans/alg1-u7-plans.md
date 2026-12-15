---
course: alg1
unit: 7
stage: lesson-plans
status: approved         # draft → approved (Gate P) → review signed off (Gate Q)
approved_on: 2026-12-15
approval_note: "approve the Unit 7 plans"
written_on: 2026-12-15
plans: private-content/lesson-plans/alg1/u7-polynomials-and-factoring.mjs   # git-ignored
checks: private-content/lesson-plans/alg1/checks/u7.mjs                     # git-ignored
replaces: nothing (Unit 7 had no plans)
---

# Algebra 1 Unit 7: Polynomials and Factoring, lesson plans

> No answers in this file. The repository is public, and the answers live only in the private plans.

Four format-2 plans, one per topic (`curriculum/lesson-plans/framework.md`). Each is a 50-minute class lesson. Afterwards, students do that topic's stage of **Wrap Lab** (`learning-lab/wrap-lab/`) as homework.

**These are new plans.** Unit 7 had no plans before, in any course file.

The lessons from the Unit 2 to Unit 6 reviews were applied while writing:
- **Lab items read from the code.** Every Wrap Lab item was read from `logic/questions.js`, including:
  - the four stages
  - the four practice generators, all six sheets each
  - the four certification rounds
  - the workbench text and the interactives' presets (`components/labs.js`)
- **Taught in class.** Everything the lab assumes is taught inside the 50 minutes.
- **Traps.** Every trap code a stage uses, and the factored answer box's two send-backs (a common factor left in a bracket, a factor that still factors), is taught in that topic's plan (§2).
- **No lab items in any form.** A new polynomial scan expands every expression in the lab (sources, answers, traps, options, presets, practice sheets, certification rounds and quoted text) and compares each class expression, its expansion and its primitive part (after a GCF), with any single letter read as $x$ (§3).
- **No spoilers.** No teaching stage works a check, exit or guided "try" item in advance. The first draft missed four cases (review I3), all changed. Every `ifWrong` hint is worded by the student's working, never by naming a wrong answer, and activity notes and investigate questions give no verdicts (review I2). A piece-by-piece scan looks for every part of every answer in the fields `lesson_without_answers()` keeps (§3).
- **Lab words.** Every lab-specific word is glossed, in the vocabulary, a teaching stage or the homework launch.
- **Letters and spelling.** No letter means two things; the spelling is US (the review found seven UK spellings, all changed).
- **Homework length.** Planned up front from the lab's own times (§1).
- **Phone width.** Long polynomial lines are split so they wrap at 390 px (§3).

## 1. The unit at a glance

| Topic | Class lesson (50 min) | Homework: lab lesson | Homework |
|---|---|---|---|
| 7.1 Adding and Subtracting Polynomials | "Like Terms Only": degree, number of terms and standard form; what isn't a polynomial; like terms with algebra tiles; adding; subtracting by distributing the negative to every term; testing a result by substituting a value. Activity: "Same or not?" | Wrap Lab, Stage 1: Design the Protection Kit | 1 night, about 15 min |
| 7.2 Multiplying Polynomials | "Every Term Times Every Term": a monomial times a polynomial; the area model (FOIL as its four regions); signs and leading coefficients; a binomial times a trinomial in a grid; the square of a sum and the difference of squares, with the cut-out picture. Activity: "Sign detective". | Stage 2: Expand the Graphics | 1 night, about 15 min |
| 7.3 Factoring Expressions | "Undo the Multiplication": the greatest common factor (number and smallest power), dividing every term, a common binomial, grouping (including a negative pair and a grouping that doesn't work), multiplying back and "complete". Activity: "Factor and check". | Stage 3: Optimize the Cut Sheets | 1 night, about 15 min |
| 7.4 Factoring Quadratics | "Find the Pair": $x^2 + bx + c$ by product and sum with the sign rules; $ax^2 + bx + c$ by $a \times c$, splitting the middle term and grouping; perfect squares and differences of squares; GCF first; quadratics that don't factor over the integers. Activity: "Which tool?" | Stage 4: Reverse Engineer the Panel | 1 night, about 15–20 min |

**Every plan has:**
- a 4-question retrieval warm-up from earlier topics and units (Units 1, 6 and earlier Unit 7 topics, and prior knowledge), with the last lesson's two review questions timed into its 5 minutes
- two or three checks for understanding
- four guided examples that fade (model → together → try → try), with one MTB and three non-MTB examples, and a find-the-mistake example
- 12–14 practice problems from concept to challenge, with 2 MTB items
- a 3- or 4-question exit ticket
- a homework section with 2 next-day review questions drawn from the lab

**How the homework was set.** Wrap Lab's stages are labelled 9–12, 10–13, 9–12 and 11–14 minutes, and have 18, 17, 17 and 24 graded items, with a short independent challenge each. Most items are choices or short typed expressions. Each stage is one night of about 15 minutes; Stage 4, with 24 graded items that are mostly typed factorizations, is planned at 15–20 minutes (review N6). All are inside P11's 15–35 minutes. No stage needs spaced-review nights.

**Unit 6's review nights.** Unit 6's later lab nights go only on evenings with no new lab night (the owner's choice in the Unit 6 review). Every Unit 7 lesson sets a night, so any Unit 6 review night still outstanding goes to a weekend or the unit review and test days. Each Unit 7 plan's homework says so.

## 2. Each topic

### 7.1 Adding and Subtracting Polynomials (`alg1.adding-and-subtracting-polynomials`)

**The arc:**
- **Warm-up:**
  - distributing and combining like terms (Unit 1)
  - the product rule and a product of monomials (6.1)
  - evaluating a quadratic expression at a negative value (Unit 1)
  - subtracting a negative (prior knowledge)
- **Launch:** is a binomial equal to one combined term? Students predict, then substitute a value. This is the pre-question, and it sets up the "test a value" habit the whole unit uses.
- **Teach 1:** term, coefficient, polynomial and degree from a table; standard form first; degree names (constant, linear, quadratic, cubic); a variable in a denominator isn't a polynomial. Check: degrees and names, and one non-polynomial.
- **Teach 2:** adding with algebra tiles (large square, long tile, small square), then symbols; the slips of combining unlike terms and adding exponents. Check: like terms, a sum, and testing a slip with a value.
- **Teach 3:** subtracting: the minus reaches every term; the order in "subtract … from …"; the words that mean subtract; "brackets" glossed. Check: a subtraction, an ordered subtraction, and explaining a sign.
- **Then:**
  - the guided examples: a sum and difference across degrees, a triangle's perimeter, a bike park's profit, and Sam's first-sign-only slip
  - "Same or not?": six claimed simplifications tested at one value, with a question on why one passing value isn't proof
  - the exit ticket

**What the lab lesson asks** (Stage 1 in the code):
- classifying panel cards by degree and terms, including one that isn't a polynomial
- like terms, then adding two panel areas with the tile organizer
- the remaining material: subtracting a batch from the stock
- distributing the negative (choosing the right line, then simplifying twice)
- a material kit: classify, add, subtract, and what a coefficient means; a written explanation of a first-sign-only slip
- the independent challenge (needed for the badge): add two panels, then subtract them

**What class teaches:**
- every `homework.before` item
- the traps, every code Stage 1 uses: `degree-terms`, `degree-wrong`, `not-polynomial`, `unlike-terms`, `add-exponents`, `added-instead`, `negative-first-only`
- how the answer box reads typed powers, and that an equal but unsimplified answer is sent back
- the words panel card, design units, film stock and batch, and the lab's function notation for panels, from Unit 4 (homework launch)

**Principles:**
- P1, P2: Unit 1, 6.1 and prior knowledge.
- P3, P5: three chunks, each with a check.
- P4: Sam's slip.
- P6: "why does the minus change every sign?", "is one passing value proof?"
- P7: tiles, symbols and substitution for one idea.
- P9: seven misconceptions with responses; the first-sign slip is built into the worked example, a check and a guided example.
- P10: three exit questions on the three objectives.
- P11, P12: one 15-minute night; two review questions from the lab.

**Standards:** HSA-APR.A.1.

### 7.2 Multiplying Polynomials (`alg1.multiplying-polynomials`)

**The arc:**
- **Warm-up:**
  - monomial products (6.1)
  - a subtraction of polynomials (7.1)
  - distributing a negative (Unit 1)
  - a two-digit product split into four parts (prior knowledge), which is the area model in numbers
- **Launch:** is the square of a binomial the sum of the squares? Students predict, then substitute. This is the pre-question, and it sets up the lab's opening prediction and its square-of-a-sum trap.
- **Teach 1:** a monomial times a polynomial; the area model for two binomials and FOIL as its four regions; negatives in the area model. Check: three products.
- **Teach 2:** leading coefficients; a binomial times a trinomial in a 2-by-3 grid; checking by substitution. Check: two products and one grid cell.
- **Teach 3:** the square of a sum (two identical strips, middle $2ab$), the square of a difference, the difference of squares (the middle cancels), and the cut-out picture, which needs room while the algebra works for every value. Check: three special products.
- **Then:**
  - the guided examples: a binomial times a trinomial, a photo border, a pump track's start pad, and Ana's squared terms
  - "Sign detective": six products built from the same two numbers with different signs, matched to eight expansions
  - the exit ticket

**What the lab lesson asks** (Stage 2 in the code):
- predicting a binomial product, then the area model
- a monomial times a binomial (four items)
- why two binomials need four products, and two binomial products
- the square of a sum, and why its middle term is $2ab$
- the difference of squares, and why its picture needs room
- one cell of a multiplication grid, then a binomial times a trinomial
- the expansion challenge: a work-order error, a missing number found from a sum and a product, and a difference of squares with coefficients
- the independent challenge (needed for the badge): a binomial product and a special product

**What class teaches:**
- every `homework.before` item
- the traps, every code Stage 2 uses: `foil-missing`, `foil-add`, `distribute-one`, `add-exponents`, `square-no-middle`, `single-middle`, `dos-sign`, `degree-wrong`, and `pair-sum-only` and `pair-product-only` (the missing-number item; activity investigate 1)
- how the answer box works (homework launch)
- the words graphics order, region and strip (homework launch)

**Principles:**
- P1, P2: Unit 1, 6.1, 7.1 and prior knowledge.
- P3, P5: three chunks with checks.
- P4: Ana's slip.
- P6: "where do the two middle terms come from?", "why does the picture need room when the algebra doesn't?"
- P7: numbers, area model, grid and symbols.
- P9: seven misconceptions; the missing middle term is built into the launch, a check and a guided example.
- P10, P11, P12 as in 7.1.

**Standards:** HSA-APR.A.1.

### 7.3 Factoring Expressions (`alg1.factoring-expressions`)

**The arc:**
- **Warm-up:**
  - the greatest common factor of two numbers (prior knowledge)
  - the quotient rule (6.1)
  - a binomial product (7.2)
  - two distributive expansions (Unit 1), which the launch runs backwards
- **Launch:** three different "factored" forms of one binomial, all equal. Which is greatest? This is the pre-question for "complete".
- **Teach 1:** the GCF (number and smallest power), dividing every term and keeping the 1, a three-term GCF whose bracket doesn't factor further (review I1), and the partial-GCF slip; "multiply back" glossed. Check: a GCF and two factorizations.
- **Teach 2:** a common binomial, grouping four terms, a negative pair, the same grouping paired the other way round, the "not yet a product" slip, and a grouping whose brackets differ. Check: three groupings.
- **Then:**
  - the guided examples: a three-term GCF with a check, grouping with two variables, a bike park's missing side, and Rosa's dropped 1
  - "Factor and check": a partner relay in which one factors and the other multiplies back, ending with a grouping that doesn't factor
  - the exit ticket

**What the lab lesson asks** (Stage 3 in the code):
- the GCF of two terms, then factoring it out
- five more GCF factorizations, number and variable
- grouping: a first step, factoring each group, finishing
- the grouping workshop: four groupings and one with no common binomial
- checking by multiplying back (two items)
- the independent challenge (needed for the badge): a GCF and a grouping

**What class teaches:**
- every `homework.before` item
- the traps, every code Stage 3 uses: `partial-gcf`, `distribute-one`, `grouping-no-common`, `unlike-terms` (from 7.1), `no-verify`, plus the factored box's `incomplete-gcf` send-back
- how the factored answer box works (homework launch)
- the word cut sheet (homework launch)

**Principles:**
- P1, P2: Unit 1, 6.1, 7.2 and prior knowledge.
- P3, P5: two chunks, each with a check, and a longer guided and activity block.
- P4: Rosa's slip.
- P6: "why the smallest power?", "is it equal but not complete?"
- P7: factoring as multiplication reversed, checked both ways.
- P9: six misconceptions; the dropped 1 is in the foundation, a guided example and the activity.
- P10, P11, P12 as in 7.1.

**Standards:** HSA-SSE.A.2.

### 7.4 Factoring Quadratics (`alg1.factoring-quadratics`)

**The arc:**
- **Warm-up:**
  - a binomial product (7.2)
  - a common binomial (7.3)
  - integer pairs with a negative product, and the pair with a given sum (prior knowledge)
  - evaluating a quadratic (Unit 1)
- **Launch:** a tile rectangle from a trinomial. Students predict the sides, then build. This is the pre-question for "product and sum". "Reverse-engineer" is glossed here, and the optional certification is mentioned.
- **Teach 1:** why the pair has product $c$ and sum $b$, the sign rules, the two pair traps, a quadratic with no pair ("over the integers" glossed), and GCF first. Check: three trinomials.
- **Teach 2:** $a \times c$ (multiply $a$ by $c$, don't add), splitting the middle term, grouping (from 7.3), and the as-if-$a = 1$ trap; "leading coefficient" glossed. Check: two non-monic trinomials.
- **Teach 3** (7 minutes, slimmed after review I4): one perfect square, differences of squares (including a coefficient), a sum of squares, and a reminder to take out a GCF first; the second perfect square and the GCF-first difference of squares are in the foundation. Check: spotting a perfect square, a difference of squares, and a sum.
- **Then:**
  - the guided examples: GCF then a trinomial, a negative split, a bike park's jump-line plan, and Max's swapped signs
  - "Which tool?": six polynomials sorted by method, then one factored, with two investigate questions
  - a 4-question exit ticket

**What the lab lesson asks** (Stage 4 in the code):
- recovering a panel's sides: a pair choice, then a factorization
- four trinomials with the factor pair finder
- leading coefficients: $a \times c$, the split, three factorizations
- perfect squares (two items and an identification)
- differences of squares (four items, two with coefficients) and a sum of squares
- the reverse engineering challenge: mixed types, one that doesn't factor, and a panel's dimensions
- the independent challenge (needed for the badge): a monic and a non-monic trinomial

**What class teaches:**
- every `homework.before` item
- the traps, every code Stage 4 uses: `pair-product-only`, `pair-sum-only`, `non-monic-error`, `foil-add` (adding $a$ and $c$), `middle-term`, `sign`, `always-factors`, `single-middle`, `dos-sign`, `sum-of-squares`, `grouping-no-common`, plus the factored box's `not-fully-factored` and `incomplete-gcf` send-backs
- how the factored answer box works (homework launch)
- the words reverse-engineer (Launch) and "over the integers" (Teach 1)

**Principles:**
- P1, P2: Unit 1, 7.2, 7.3 and prior knowledge.
- P3, P5: three chunks with checks.
- P4: Max's slip.
- P6: "why the pair multiplies to $a \times c$", "how do you know it doesn't factor, not just that you haven't found the pair?"
- P7: tiles, the pair table and multiplying back.
- P9: seven misconceptions; the sum of squares is in the foundation, Teach 3 and a check; a quadratic that doesn't factor is in the activity and the exit.
- P10: four exit questions.
- P11: one night of about 15–20 minutes. As in Units 5 and 6, 7.4 mentions the certification as something students can try once they have all four badges; the mention is now at the launch.
- P12: the review questions go with the first Unit 8 lesson.

**Standards:** HSA-SSE.A.2.

## 3. Checks

**Math check** (`node private-content/lesson-plans/alg1/checks/u7.mjs`), in two passes with the kit's polynomial engine (`factor.js`, `expr.js`):
1. Every written equality in the plans (`A = B = C` inside math, anywhere, steps and tables included) is checked term by term. The equalities that are meant to be wrong (students' slips in misconceptions, launches and find-the-mistake examples) are listed, and each must really be false.
2. Every question is paired with its answer:
   - expansions must be equal
   - factorizations must multiply back and pass the kit's own "complete" check (`checkFactored`, which the lab uses)
   - "doesn't factor" claims are confirmed by the kit's factor search
   - classifications and evaluations are recomputed
   - each answer is found in the plan as written

```
equalities checked: 103; skipped (not polynomial): 33
601 passed, 0 failed
```

The 33 skipped are values and definitions, not identities (the value substituted, the values of $a$, $b$ and $c$, the products $a$ times $c$, and the steps for an unknown $k$). The $a \times c$ values and the $k$ item are checked directly in pass 2.

The check now also confirms that the misconception rows quote the right terms and that every three-term GCF bracket passes the kit's "complete" check. Before the review it passed while a teacher response quoted the wrong first term (B1) and a table row called an incomplete factorization "factored" (I1). Both were fixed, and both are now checked.

**Checked by hand:** the wording answers (why a term doesn't combine, what a coefficient means, why a picture needs room, why a sum of squares doesn't factor).

**Build** (`node scripts/build-teacher-curriculum.mjs`):
```
wrote 68 files and private-content/build/teacher-lessons.json (62 lessons). Upload with: node scripts/admin.mjs lessons-upload
```

**Site checks** (`node scripts/check-site.mjs`):
```
837/837 checks passed.
```

**Lab overlap** (`node scripts/lesson-plan-overlap.mjs <plans> wrap-lab`):
```
No calculations shared with the lab.
```
That script reads numbers only, so it can't see polynomials.

**Polynomial scan.** A scratchpad scan builds 550 signatures from everything the lab can show. For each expression it records its expansion and its primitive part, with any single letter read as $x$. The sources are:
- every question's source, answer, traps, options and prompt
- all practice sheets and certification rounds
- the presets and quoted text in `workbench.js`, `studio.js`, `components/labs.js` and `wrap.js`

It then checks the 672 class expressions in the plans.
- **The first draft shared these real items**, and all were changed:
  - one practice zone's area
  - a worked example's slip, one of the lab's practice panels
  - a challenge's inner step
  - a three-binomial challenge and two support items
  - the 7.4 worked example, a guided model, three practice items and a check's wrong answer
  - a sum of squares used as a trap in the lab's practice
  - a teacher note quoting a lab grouping item
- **Wording.** One discussion question repeated a lab question's wording about the middle term of a square, and was reworded.
- **After the review.** The reviewer's scan by location found three more coincidences (N3). One was changed: a practice item had repeated the modeled example's bracket. The other two were kept, because neither is an item in the same topic. The scan also caught four numbers introduced by the review fixes that matched lab items, all changed before this report.
- **What is left** (21 hits) is general notation, not items:
  - the pattern formulas $(a + b)^2$, $a^2 - b^2$ and $ax^2 + bx + c$
  - single binomials such as $x + 3$
  - two lab question ids that read as polynomials ("mm-1", "mm-4")
  - monomials: Rosa's wrong answer and a misconception's wrong answer equal monomials that appear in lab hints

**By hand:**
- The class stories differ from the lab's. The lab uses panel cards, film stock, graphics orders, cut sheets and customer panels. The class uses bike park zones and profit, a start pad, a photo border, a landing area, a display board, gravel bags, a skills area, a wash pad, a jump-line plan and a start platform.
- Two class ideas share a method with lab items, by design, with different numbers: testing a claimed identity with a small value, and asking why two binomials need four products.

**Render.** Each plan was rendered from disk with puppeteer at 1280 px and 390 px. Nothing was served from `private-content/`.
- 8 of 8 renders: no errors, no page overflow, nothing clipped.
- The site's inline math doesn't wrap (`.m { white-space: nowrap }`), so 72 long expressions were split at a top-level "=" or between bracket groups (for example "$A$ = $B$"). The math check rejoins them before checking.
- Four headings held math, which headings don't render; they were reworded. In the screenshots these were the 7.4 worked example's title and three stage names.

**Privacy:**
- The leak scan finds 0 of 183 answer strings in `lessons.json` or the four generated pages.
- The strip simulation (what `lesson_without_answers()` leaves) finds no whole answer outside the foundation and teaching text.
- The piece-by-piece scan looks for every part of every answer in the fields that are kept: `teach`, `expect`, `ask`, `ifWrong`, the activity, `homework.before` and `followup`, resources and the foundation. It found four real cases, all fixed:
  - a launch that repeated the warm-up's answers
  - a misconception that duplicated a practice item
  - an activity card whose answer appeared in a worked example
  - an investigate question that repeated a Teach 3 question with its answer
- The review (I2) found that kept fields still implied answers: `ifWrong` hints that named a wrong answer, activity notes giving a card's verdict, and two misconception rows that were the find-the-mistake items themselves. All were reworded or given other numbers.
- What is left is the activity's own expansion cards (the material, not the matching), questions restated inside their answers, and substrings of longer expressions.

## 4. Lab problems found

For the lab workflow, not fixed here:

1. **UK wording in the lab.** These conflict with the site's US spelling:
   - "maths": `wrap.js` and `components/visuals.js` (1 each)
   - "bracket(s)": `logic/workbench.js` (8), `logic/questions.js` (6), `components/labs.js` (3), `wrap.js` (2), `components/visuals.js` (1)
   - The kit's factored answer box also says "bracket" in its send-back messages.

   7.1 glosses "brackets", and every launch uses the word as the lab does.
2. **The spec names a real company.** The approved spec's industry section names a real frame protection company and quotes its kit sizes. The lab's code doesn't, and the plans don't. Noted only, in case the spec is reused.
3. **Photos.** The lab's stage photos are the owner's own, from real installs, captioned as context, with no brand or person named (`logic/studio.js`). The plans use no photos.

## 5. Open questions for the owner

1. **The certification.** As in Units 5 and 6, 7.4 mentions the Custom Frame Designer Certification as something students can try once they have all four badges. Should it be a set assignment instead?
2. **Algebra tiles.** 7.1 and 7.4 use algebra tiles: paper ones are listed in support, and sketches work. Do classes have tile sets, or should the plans assume sketches only?
3. **Math that doesn't wrap on phones.** The plans split long expressions so they fit at 390 px. A site-wide fix would be to let `.m` wrap at a narrow width. That is a site change, not made here; do you want it?
