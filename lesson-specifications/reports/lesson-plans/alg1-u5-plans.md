---
course: alg1
unit: 5
stage: lesson-plans
status: approved         # draft → approved (Gate P) → review signed off (Gate Q)
approved_by: owner
approved_on: 2026-12-14
approval_note: "approve the Unit 5 plans"
written_on: 2026-12-14
plans: private-content/lesson-plans/alg1/u5-systems-of-equations.mjs   # git-ignored
checks: private-content/lesson-plans/alg1/checks/u5.mjs               # git-ignored
replaces: nothing (Unit 5 had no plans)
---

# Algebra 1 Unit 5: Systems of Equations, lesson plans

> No answers in this file. The repository is public, and the answers live only in the private plans.

Four format-2 plans, one per topic (`curriculum/lesson-plans/framework.md`). Each is a 50-minute class lesson; afterwards, students do that topic's stage of **Uplift** (`learning-lab/uplift/`) as homework.

**These are new plans.** Unit 5 had no Algebra 1 plans before. The only existing systems plan is Algebra 2's (`private-content/lesson-plans/alg2/linear-systems-and-matrices.mjs`), a different course, and it was left alone.

The lessons from the Unit 2 to Unit 4 reviews were applied while writing:
- **Lab items read from the code.** Every Uplift item was read from `logic/questions.js` (the four stages, the addendum's worked examples and knowledge checks, the four practice generators and the certification rounds) and from `logic/park.js`.
- **Taught in class.** Everything the lab assumes is taught inside the 50 minutes, not left to practice.
- **Traps.** Every trap code a stage uses is taught in that topic's plan (§2).
- **No lab lines in any form.** An equivalent-line scan compares every class line against every lab line, whatever form each is written in (§3).
- **No teaching stage works a check or a guided "try" example in advance.**
- **Lab words.** Every lab-specific word is glossed, in the vocabulary or the homework launch.
- **Open answers.** Answers to open questions say "for example".
- **Timing.** The two review questions are timed inside the warm-up stage.
- **Letters and spelling.** No letter means two things in one item, and the spelling is US.

## 1. The unit at a glance

| Topic | Class lesson (50 min) | Homework: lab lesson | Homework minutes |
|---|---|---|---|
| 5.1 Graphing Systems | "Where the Lines Meet": the solution is the point on both lines; graph, read the point input first, check in both equations; one, none or infinitely many, by comparing slopes and intercepts after rewriting. Activity: "Meet, never or always". | Uplift, Stage 1: The Uplift Showdown | 2 nights × 25 |
| 5.2 Substitution | "Swap It In": isolate, substitute in parentheses, solve, back-substitute, verify both; choose the variable with a coefficient of 1 or $-1$; count-and-value systems; a non-whole count. Activity: "Substitution relay". | Stage 2: Build the Rental Fleet | 2 nights × 25 |
| 5.3 Elimination | "Cancel It Out": add opposites, subtract equal coefficients (every term, signs included), scale every term (including by a negative), read $0 = 0$ and a false statement, choose a method. Activity: "Method debate". | Stage 3: Stock the Workshop | 2 nights × 25 |
| 5.4 Applications of Systems | "Two Facts, Two Equations": a four-step routine; break-even (and the same-rate and same-model cases); catch-up with a head start; mixtures (quantity = percentage × amount); count-and-value unknowns. Activity: "System sort". | Stage 4: Run the Mountain | 2 nights × 30 |

**Every plan has:**
- a 4-question retrieval warm-up from earlier topics and units, with the last lesson's two review questions timed into its 5 minutes
- two checks for understanding
- four guided examples that fade (model → together → try → try), with at least one MTB and one non-MTB example, and a find-the-mistake example
- 10–12 practice problems from concept to challenge, with 2 MTB items
- a 3-question exit ticket
- a homework section with 2 next-day review questions drawn from the lab

**How the homework minutes were set.** Uplift's stages are labelled 50–55, 45–50, 50–55 and 55–60 minutes (spec addendum 1). These are realistic, because each stage has 22–27 graded items plus its tools:

| Stage | Graded items (with the knowledge check) | Typed and plotted items | Tools |
|---|---|---|---|
| 1 Showdown | 23 | 4 cost expressions, 2 lines to plot, 2 points to place | the pricing graph, the solution classifier |
| 2 Fleet | 22 | 4 equations, 7 pairs | the fleet builder, the substitution workbench |
| 3 Workshop | 24 | 2 equations, 7 pairs, 1 point to place | the invoices, the coefficient scaler |
| 4 Mountain | 27 | 2 equations, 2 expressions, 9 pairs | the dirt-mixing station, the crew simulator |

A stage's badge needs every part, including the independent challenge (the generated practice): `earnedBadges` counts the practice ids, and the badge card says so. The draft wrongly called that practice optional (review I1). A whole stage is 45–50 minutes, more than one night under P11 (15–35 minutes), so **each stage is split over two nights** (owner, 2026-12-14: "approve all fixes, split over two nights"). Night 1 runs from the start of the stage through its first half (§2 gives each split point); night 2 is the rest, the knowledge check and the independent challenge. That is about 25 minutes a night, 30 for Stage 4. Both next-day review questions in each plan come from night 1. `homework.minutes` holds the per-night time.

**The schedule** (review NEW-1, option (b), owner 2026-12-15: "approve option b and all five nits"): lessons stay daily. After each lesson, students do that stage's night 1. After 5.4 and its night 1, the four night-2 parts follow as spaced review, one a night: Stage 1 first, then Stages 2, 3 and 4. Every night is about 25–30 minutes, and each night-2 part finishes that stage's badge. Each `assign` names its review night (1 to 4), and 5.4's follow-up tells the teacher to set them.

The Mountain Operations Certification (10 questions, 4 rounds) is set as optional in 5.4, for students with all four badges. The certification needs all four badges, and so every stage's independent challenge.

## 2. Each topic

### 5.1 Graphing Systems (`alg1.graphing-systems`)

**The arc:**
- **Warm-up:** evaluating with function notation, variables on both sides, rewriting into $y = mx + b$, and testing a point on a line.
- **Launch:** two e-bike batteries draining at different rates. Students predict whether they ever show the same charge; a table and a sketch show the crossing. This is the pre-question.
- **Teach 1:** a system and its solution; the foundation's two phone plans, graphed on an axis in steps of 6, read input first, checked both ways (substitute, or set equal), with the cheaper plan on each side. Check: graph and check a crossing, then interpret one in context.
- **Teach 2:** crossing, parallel and same-line pairs; rewriting before comparing; the "every system has one solution" trap; parallel versus the same line; plans with the same rate. Check: three systems, one written in standard form.
- **Then:** the guided examples (two riders meeting on a trail, a graphing system, two passes with the same rate, Mo's swapped coordinates), "Meet, never or always" (8 cards, including one where a matching slope hides different intercepts, and a kayak-hire break-even), and the exit ticket.

**What the lab lesson asks** (Stage 1 in the code):
- two shuttle plans as cost expressions (fee plus rate × rides)
- graph each by placing two points, then place the crossing
- solve the two costs set equal, and the cost there
- what the crossing means, and which plan is cheaper below and above it
- one, none or infinitely many, including one system written with brackets, and a written "why can parallel lines never be equal?"
- the strategy challenge: two new plans, their break-even, a choice for a rider, and two plans with the same rate
- the knowledge check: read a crossing from a graph, a system where one equation is in standard form, and interpreting a point with sessions and cost
- the independent challenge (needed for the badge): new packages, their break-even and which is cheaper

**The two nights:** night 1 runs through the solution classifier and the written "why"; night 2 is the strategy challenge, the knowledge check and the independent challenge.

**What class teaches:**
- every `homework.before` item
- the traps named: `rate-fee-swap`, `swap-xy`, `no-interpret`, `always-solution`, `slope-compare`, `none-vs-infinite`, `arithmetic`
- how the lab's cost box and plotting work, the cost axis in steps of 10, and that rides are whole numbers (homework launch)

**Principles:**
- P1, P2: the warm-up reaches back to Units 2–4.
- P3, P5: two chunks, each with a whole-class check.
- P4: Mo's swapped coordinates.
- P6: "why must the point be checked in both equations?"
- P7: tables, graphs, equations and words.
- P9: the misconceptions table.
- P10–P12: exit ticket, homework and next-day review.

**Standards:** 8.EE.C.8, HSA-REI.C.6, HSA-REI.D.11.

### 5.2 Substitution (`alg1.substitution`)

**The arc:**
- **Warm-up:** solving for $y$, distributing over a bracket, a multi-step equation, and the number of solutions (from 5.1).
- **Launch:** a bag of $2 and $5 tokens. Students guess and check, then are asked whether guessing would work for 300 tokens. This is the pre-question.
- **Teach 1:** the five steps on an already-isolated system, then the token bag with the count and value equations, and the no-parentheses version beside it (it gives half a token). Check: an already-isolated system, and substituting an expression with a coefficient.
- **Teach 2:** choosing the variable (coefficient 1 or $-1$), a pair that fits one equation only, a fraction solution that is fine in algebra but not in a story, and counts as the unknowns. Check: choose and solve, then decide whether a pair is a solution.
- **Then:** the guided examples (riders on two loop lengths, an isolated $x$, choose-then-solve, Lee's missing parentheses), the "Substitution relay" (5 systems, including a camp whose second version has no whole-number answer), and the exit ticket.

**What the lab lesson asks** (Stage 2 in the code):
- the fleet-size and revenue equations
- isolate $x$, then choose the correct substitution (the no-parentheses trap)
- distribute and combine, solve for both, and verify in both equations
- whether a suggested fleet that meets one condition is a solution
- what to do when the answer is 7.5 bikes
- what to substitute when a variable is already isolated, which variable is easiest to isolate, and a system with a fraction solution
- the fleet challenge: write both equations, solve, and verify
- the knowledge check: an isolated $y$, which variable is quickest, and a pair that fits one equation only
- the independent challenge (needed for the badge): isolate, then solve for a fleet

**The two nights:** night 1 runs through the fleet that comes out at 7.5 bikes; night 2 is choosing what to substitute (with the workbench), the fleet challenge, the knowledge check and the independent challenge.

**What class teaches:**
- every `homework.before` item
- the traps named: `var-mixup`, `isolate-error`, `no-parens`, `sign`, `arithmetic`, `swap-xy`, `one-equation`, `no-verify`, `fractional-count`, `inefficient-choice`, and `unaligned-add` (a distractor that adds the equations unaligned: named in the misconceptions since the review (N4), and taught fully in 5.3)
- the answer boxes: a whole equation, or $x$ then $y$ (homework launch)

**Principles:**
- P1, P2: Units 1–2, plus 5.1.
- P3, P5: two chunks with checks.
- P4: Lee's slip.
- P6: "why $x = 11 - y$ and not $y - 11$?"
- P7: equations, a story and a guess-and-check table.
- P9, P10–P12.

**Standards:** 8.EE.C.8, HSA-REI.C.6, HSA-CED.A.3.

### 5.3 Elimination (`alg1.elimination`)

**The arc:**
- **Warm-up:** substitution (from 5.2), scaling every term, combining like terms, and a graphing crossing (from 5.1).
- **Launch:** two race-fuel orders with the same number of bars. Students predict the price of a gel before any algebra. This is the pre-question.
- **Teach 1:** the launch written as equations and subtracted; the add/subtract table; the add example; the subtract example with negatives. Check: one add, one subtract.
- **Teach 2:** scaling one equation, the one-side trap beside it, scaling both, a negative multiplier (on a system that is not a check), $0 = 0$ and a false statement, and the method table. Check: choose multipliers and solve, then choose methods with reasons.
- **Then:** the guided examples (two training days on road and trails, an add, a scale-both, Kim's one-side scaling), the "Method debate" (6 systems), and the exit ticket.

**What the lab lesson asks** (Stage 3 in the code):
- two invoice equations, then what subtracting them does (the sign trap), and the subtraction written out
- both prices, verified in both invoices
- new orders where adding doesn't help, which multipliers eliminate $y$ (one of them negative), scaling every term of each, then adding to solve
- the most efficient method for four systems, and solving each, one by placing its crossing on a graph
- the coefficient scaler, including a system that gives a false statement
- the knowledge check: an add, choosing a multiplier (with one-side and wrong-operation traps), and choosing a method
- the independent challenge (needed for the badge): which multipliers, then both prices

**The two nights:** night 1 is the invoices and the new orders, through scaling and solving; night 2 is the coefficient scaler, the method challenge, the knowledge check and the independent challenge.

**What class teaches:**
- every `homework.before` item
- the traps named: `var-mixup`, `unaligned-add`, `sign-subtract`, `one-side-scale`, `sign`, `arithmetic`, `swap-xy`, `one-equation`, `inefficient-choice`, `always-solution`
- what an invoice is, and the coefficient scaler (homework launch)

**Principles:**
- P1, P2: Unit 1, plus 5.1 and 5.2.
- P3, P5: two chunks with checks.
- P4: Kim's slip.
- P6: "why would adding not help?"
- P7: orders, equations and a method table.
- P9, P10–P12.

**Standards:** HSA-REI.C.5 (the reason elimination works, in the foundation's first line), HSA-REI.C.6, 8.EE.C.8.

### 5.4 Applications of Systems (`alg1.applications-of-systems`)

**The arc:**
- **Warm-up:** elimination, substitution, a percentage as a decimal (prior knowledge), and writing a linear model (Unit 4).
- **Launch:** two juice drinks poured together. Students predict the strength of the mix, then see that percentages don't add but quantities do. This is the pre-question.
- **Teach 1:** the four-step routine; break-even with the shortcut (difference in fees ÷ difference in rates); the same-rate and same-model cases; catch-up with a head start (the rate multiplies $t$; a time versus a distance; what 7.5 days means). Check: a break-even with a comparison, and a catch-up.
- **Teach 2:** the mixture with its total and quantity equations, the three wrong right sides students write, and counts as the unknowns. Check: a quantity, then a full mixture system.
- **Then:** the guided examples (a feed-zone drink mixture, a rider catch-up, a roof-rack break-even, Sam's swapped totals), the "System sort" (5 stories, including two people meeting from opposite ends, which the lab doesn't use), and the exit ticket.

**What the lab lesson asks** (Stage 4 in the code):
- a soil mixture: the total equation, the clay quantity (with traps for the percentage, the decimal and the sand), the clay equation, solving, checking the blend's percentage, and a second mix
- two trail crews: each crew's distance expression (rate × time plus a head start), when one catches the other, the distance then, what the point means, and a rider catch-up in miles and hours
- break-even: the lab's own shuttle plans, a higher-fee/lower-rate pair, which is cheaper beyond it, the same rate, and the same model written two ways
- operations: choosing the unknowns, choosing a method, writing a count-and-revenue system, solving, a crew catch-up, and verifying a claimed mix
- the knowledge check: writing a system from a story, a break-even with fee-and-rate traps, and a catch-up with distance traps
- the independent challenge (needed for the badge): a mixture and a crew catch-up

**The two nights:** night 1 is the soil mixes, the crew simulator and the rider catch-up; night 2 is the break-even challenge, the operations challenge, the knowledge check and the independent challenge.

**What class teaches:**
- every `homework.before` item
- the traps named: `quantity-concentration`, `var-mixup`, `rate-time`, `swap-xy`, `arithmetic`, `no-interpret`, `always-solution`, `none-vs-infinite`, `inefficient-choice`, `one-equation`, `no-verify`
- the lab's words: stockpile, clay, sand, cubic yard (yd³), berm, crew, draw level (homework launch)

**Principles:**
- P1, P2: Unit 4, prior percentages, plus 5.2 and 5.3.
- P3, P5: two chunks with checks.
- P4: Sam's swapped totals.
- P6: "why is the catch-up time the head start divided by the difference in speeds?"
- P7: stories, tables, equations and the routine.
- P9, P10–P12.

**Standards:** HSA-CED.A.3, HSA-REI.C.6, 8.EE.C.8.

## 3. Checks

**Math check** (`node private-content/lesson-plans/alg1/checks/u5.mjs`) recomputes every numeric answer. Every 2×2 system is solved exactly with the kit's `frac.js`, each line is read with `equation.js` (`lineOf`), and the kit's `solve` and `expr.js` handle the rest. One, none and infinitely many come from the equations' structure.

```
211 passed, 0 failed (at drafting; 216 passed, 0 failed after the review fixes, see the review report)
```

It also checks that each plan's stages total 50 minutes, that each plan has `status: 'review'` and that its homework lab is `uplift`. Drafting found two slips in the plans, both now fixed: a letter clash ($c$ for classes beside $C$ for cost) and a teaching sentence that called equal terms "opposites".

**Checked by hand** (the script can't recompute them): the word answers, such as what a crossing means, why a method fits, and why parallel lines never meet; and the method choices in the activities, which can have more than one right answer.

**Build** (`node scripts/build-teacher-curriculum.mjs`):

```
wrote 60 files and private-content/build/teacher-lessons.json (54 lessons). Upload with: node scripts/admin.mjs lessons-upload
```

**Site checks** (`node scripts/check-site.mjs`):

```
837/837 checks passed.
```

Unit 5 is in Quarter 3, so check-site's current-quarter check (Quarter 2) doesn't depend on it. Until Gate Q, the `teacher-curriculum/` pages and `lessons.json` shouldn't be committed and lessons-upload shouldn't be run.

**Lab overlap** (`node scripts/lesson-plan-overlap.mjs <plans> uplift`):

```
alg1.graphing-systems
  calculations also in the lab: none
  decimals also in the lab (check context): none
alg1.substitution
  calculations also in the lab: none
  decimals also in the lab (check context): 4.5
alg1.elimination
  calculations also in the lab: none
  decimals also in the lab (check context): 0.5 2.5
alg1.applications-of-systems
  calculations also in the lab: none
  decimals also in the lab (check context): 0.5 5.5 1.2 0.4 3.5
No calculations shared with the lab.
```

Every decimal was read in context. Each is a coincidence: half a token in a wrong working, prices and speeds, a half hour, and mixture steps in other problems. None is the same problem as the lab's. A first run found one shared calculation (a point test in a find-the-mistake step), which was reworded.

**Equivalent lines** (a scratchpad scan that reads every equation in the lab's code, generated practice, certification rounds and data, keys each by its slope and intercept, and compares the plans, leaving out the homework review):
- **First draft:** 35 class lines matched a lab line. Most were generic totals such as $x + y = n$ for an $n$ the lab also uses, plus a few certification-round lines.
- **After changing the numbers:** my scan reported none, but it was wrong. The review's independent scan (it reads the lab's question text as well as its data) found nine class lines that were the same as lab lines (review I5), and the fixes removed them. Its final run finds no shared line. The only hits left are words in the elimination foundation ("if $A = B$ and $C = D$") and part of a three-variable extension, which are not lines.
- **Letters swapped only:** five class lines, such as $x + 2y = c$ where the lab has $2x + y = c$, are different lines and stay.

**By hand:**
- The class stories avoid the lab's: shuttle passes, rental fleets of trail, downhill, e-bike and kids' bikes, workshop parts (tubeless kits, brake pads, grip sets, chains, tool kits, cable sets), soil stockpiles, trail-crew catch-up, bike-wash plans, pump-track session passes, shuttle tickets and the fire-road rider.
- Class uses e-bike batteries, riders meeting from opposite ends, phone plans, tokens, loop rides, race fuel, training days, drink mixes, parking permits and roof racks.
- Two class items echo the *kind* of item the lab uses (§5, question 2).

**Render:** each plan was rendered from disk with puppeteer at 1280 px and 390 px. Nothing was served from `private-content/`.

| Result | Value |
|---|---|
| Renders | 8 of 8, with 12 sections each and no console errors |
| Horizontal overflow or clipped elements | none |
| Homework buttons | open `learning-lab/uplift/` at `#shuttle`, `#fleet`, `#workshop` and `#mountain` |

The one figure (5.1's phone plans) was checked in a screenshot, and its labels were moved off the lines.

**Privacy:**

| Check | Result |
|---|---|
| Answer strings checked | 176 |
| Found in `lessons.json` or the four public pages | 0 |
| Left outside answer fields after simulating `lesson_without_answers()` (with foundation and teach text, which are teacher content by design, excluded) | 0 |

One challenge answer had matched an activity card, which stays visible, so the challenge was given a new point. Two `ifWrong` hints that came close to an answer were reworded. This report contains no answers.

## 4. Lab problems found

For the lab workflow, not fixed here:

1. **The stages are long for homework.** Each Uplift stage is honestly labelled 45–60 minutes. That suits a lab done over several sessions, but it is more than one night's homework under the framework (P11: 15–35 minutes). See §5, question 1.
2. **Stage 2 includes a choice whose trap is taught in Stage 3.** A distractor that adds equations with unmatched coefficients (`unaligned-add`) appears in Stage 2. Its feedback explains the error, and 5.2 names it, so this is a note, not a fault.
3. **Photo licences** for the three department photos are still open as F5 on the lab's review.

## 5. Open questions for the owner

1. **Homework length.** Resolved: each stage is split over two nights (review I1–I2, owner 2026-12-14).
2. **Echoes of the lab's item kinds.** 5.1's guided example 3 (two passes with the same rate) and 5.4's teaching of "the same model written two ways" prepare for lab items of the same kind, with new numbers and stories. Is that the intended preparation, or should class avoid even the kind?
3. **The certification.** 5.4 sets the Mountain Operations Certification as optional. Should it instead be a set assignment after the unit?
4. **Opposite-direction meetings.** 5.1 and 5.4 use riders or volunteers meeting from opposite ends, which Uplift doesn't practise. It is there for transfer. Keep it?

## 6. Approval (Gate P)

Approved by the owner on 2026-12-14: "approve the Unit 5 plans". The open questions in §5 were not answered, so the plans stood as drafted (homework 35–45 minutes, extra practice and the certification optional). The plans stay in review until Gate Q.
