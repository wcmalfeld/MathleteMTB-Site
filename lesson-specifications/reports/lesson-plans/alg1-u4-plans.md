---
course: alg1
unit: 4
stage: lesson-plans
status: approved         # draft → approved (Gate P) → review signed off (Gate Q)
approved_by: owner
approved_on: 2026-12-14
approval_note: "approve the Unit 4 plans"
written_on: 2026-12-14
plans: private-content/lesson-plans/alg1/u4-linear-equations-and-functions.mjs   # git-ignored
checks: private-content/lesson-plans/alg1/checks/u4.mjs                          # git-ignored
replaces: private-content/lesson-plans/alg1/linear-equations-and-functions.mjs (format 1, archived in private-content/lesson-plans-archive/alg1/)
---

# Algebra 1 Unit 4: Linear Equations and Functions, lesson plans

> No answers in this file. The repository is public, and the answers live only in the private plans.

Six format-2 plans, one per topic (`curriculum/lesson-plans/framework.md`). Each is a 50-minute class lesson; afterwards, students do that topic's stage of **Frame the Line** (`learning-lab/frame-the-line/`) as homework.

**This rewrites existing plans.** Unit 4 had six published format-1 plans in one file. That file was moved out of the build to `private-content/lesson-plans-archive/alg1/` (still git-ignored); it is kept, not deleted.

What was kept from the old plans:
- most standards codes (changes are listed per topic below)
- "check the equation with a second point"
- the trail-elevation framing, now used for point-slope form (a trail sign partway up a climb)
- the misconception of using a point's coordinate as $b$

What changed:
- **The lab.** The old plans ran Frame the Line *in class*, and their activity questions copied the lab's own items, numbers and budget equation. The new plans teach first and set the lab as homework. Every class number, equation and story is new.
- **Contexts.** The old plans were almost all trail grades. The new ones mix MTB contexts (a bike shop, coaching, a trail crew, a pump-track club, e-bike batteries, a rider's water) with non-MTB ones (a plumber, a taxi, a gym, a print shop, concert tickets). No class context is the film studio.

The lessons from the Unit 2 and Unit 3 reviews were applied while writing:
- **Lab items from the code.** Every item was read from `logic/questions.js` (the stages, knowledge checks, practice generators and the certification), `logic/film.js`, `logic/workbench.js` and `frame-the-line.js` (each stage's activities, predictions and tools). The lab has no separate original question bank.
- **Traps.** Every trap code a stage uses is taught in the plan for that stage (§2).
- **New numbers.** Every check for understanding uses new numbers.
- **Figures.** Captions are in plain words.
- **Lab echoes.** Story echoes were checked by hand (§3).
- **Hints.** No `ifWrong` hint states the answer.
- **Timing.** Rechecked after every change.

## 1. The unit at a glance

| Topic | Class lesson (50 min) | Homework: lab lesson | Homework minutes |
|---|---|---|---|
| 4.1 Writing Linear Equations | "One Equation, Any Day": paid once ($b$) and added each time ($m$), slope and a point, then two points ("divide the change"), tables and graphs. Activity: "Receipt match". | Frame the Line, Stage 1: Plan the Production | 30 |
| 4.2 Slope-Intercept Form | "Read the Rule": $m$ and $b$ in any order and letters, meanings with units, steeper and parallel, then rewriting ("output alone, divide every term"). Activity: "What the numbers mean". | Stage 2: Understand the Budget | 25 |
| 4.3 Point-Slope Form | "Pick Up Mid-Ride": $y - y_1 = m(x - x_1)$ with the signs right, converting by distributing to both terms, and choosing a form. Activity: "Same line, different clues". | Stage 3: Calculate Mid-Project Costs | 25 |
| 4.4 Graphing Linear Equations | "Draw It Fast": from the intercept and slope (down for negative, scaled axes), from intercepts (standard form), horizontal and vertical lines. Activity: the problem "The trail-crew graph". | Stage 4: Build the Production Graph | 30 |
| 4.5 Domain and Range | "What Makes Sense?": reading domain and range from graphs (open and filled ends), tables and points, three notations, then domains from the situation (interval or set) and ranges from the endpoints, smaller first. Activity: "Sense check". | Stage 5: Manage the Production Limits | 30 |
| 4.6 Function Notation | "f of What?": one output for each input (outputs may repeat), the vertical line test, then evaluating $f(x)$ (brackets aren't multiplication), reading from tables and graphs, and interpreting $f(a) = b$. Activity: "Function machines". | Stage 6: Direct the Film | 30 |

**Every plan has:**
- a 4-question retrieval warm-up from earlier topics
- two checks for understanding
- four guided examples that fade (model → together → try → try), with at least one MTB and one non-MTB example; five of the six plans include a find-the-mistake example
- 10–11 practice problems from concept to challenge, with 2 MTB items
- a 3-question exit ticket
- a homework section with 2 next-day review questions drawn from the lab

**How the homework minutes were set.** The lab labels its stages "6–8" to "8–10 min" (`MISSIONS` in `questions.js`), which is too short (see §4). The minutes here come from the counts in the code:

| Stage | Graded items | Knowledge check | Extra practice | Other |
|---|---|---|---|---|
| 1 Plan | 15 (six typed equations) | 3 typed equations | 2 items | a prediction |
| 2 Budget | 13 (three rewrites) | 3 | 2 items | the budget explorer |
| 3 Checkpoint | 13 (point-slope equations and conversions) | 3 | 2 items | the point-slope builder |
| 4 Graph | 17 (five plots) | 3 (one plot) | 2 items (one plot) | a prediction |
| 5 Limits | 13 | 3 | 2 items | the model builder, a written explanation |
| 6 Direct | 15 (one with four fields) | 3 | 2 items | the vertical line test, the director's dashboard |

- **25 minutes:** Stages 2 and 3.
- **30 minutes:** Stages 1, 4, 5 and 6, which add more typed equations, plotting, a written answer or two tools.

The Film Producer Certification (12 questions) is set as optional in 4.6, for students who have all six badges.

## 2. Each topic

### 4.1 Writing Linear Equations (`alg1.writing-linear-equations`)

**The arc:**
- **Warm-up:** a slope from two points, a one-step equation for $b$, a table's rate and start, evaluating with a negative.
- **Launch:** two bike-wash receipts that both include a card fee. Students predict whether a total divided by its washes gives the price of one wash; then the reveal shows why it doesn't. This is the pre-question.
- **Teach 1:** "paid once? added each time?", a description in the situation's letters, a slope and a point (a later total is not $b$). Check: a description and a slope-and-point line.
- **Teach 2:** two points ("divide the change", and why a total divided by its input is wrong), a table that doesn't start at 0, and a graph with a scaled axis. Check: two points with a negative slope, and a table starting at $x = 1$.
- **Then:** the guided examples, "Receipt match" (12 cards, 4 lines, including a fee of 15 against a rate of 15, and a falling water tank), and the exit ticket.

**What the lab lesson asks** (Stage 1 in the code):
- a budget from a producer's note, and which part is fixed
- $b$ from a daily rate and one day's total, then the equation
- the slope and $b$ from two checkpoints, after predicting whether a total divided by its days is the daily rate
- the start, the rate and the equation from a table
- a second crew's equation from a graph
- four more costs with their own letters
- the knowledge check: a rate and one point, two points, and a description
- extra practice: two checkpoints, then the equation

**What class teaches:**
- every `homework.before` item
- the traps named: `m-b-swap`, `missing-intercept`, `two-point-sub`, `reciprocal`, `slope-as-start`, `sign`
- how the lab's equation box works (type the right side only, in the lab's letter), shown in the homework launch

**Principles:**
- P1, P2: the warm-up reaches back to Units 1 and 3.
- P3, P5: two chunks, each with a whole-class check.
- P4: Ana's run-over-rise slip.
- P6: "why is $(6, 290)$ not the intercept?"
- P7: words, points, a table and a graph give one equation.
- P9: the misconceptions table.
- P10–P12: exit ticket, homework and next-day review.

**Standards:** unchanged (8.F.B.4, HSA-CED.A.2, HSF-LE.A.2).

### 4.2 Slope-Intercept Form (`alg1.slope-intercept-form`)

**The arc:**
- **Warm-up:** writing a line from two points, solving for $y$ (literal equations), the sign of a slope, dividing every term.
- **Launch:** two passes with the same start and different rates: which grows faster? This is the pre-question.
- **Teach 1:** $m$ and $b$ with the constant first, a hidden 1 and an intercept of 0, then meanings with units. Check: three equations, one written constant-first.
- **Teach 2:** steeper and parallel, then rewriting, including a term that changes sign. Check: a divide-every-term rewrite.
- **Then:** the guided examples (Kai's divide-one-term slip), "What the numbers mean" (four models to rewrite and match to meaning cards, with a decoy), and the exit ticket.

**What the lab lesson asks** (Stage 2 in the code):
- the slope and intercept of the budget, and what each means
- a prediction and the explorer: which model grows faster, and two models with the same slope
- three rewrites: divide every term, a negative slope, and a coefficient on the output
- the meanings of $m$ and $b$ in a runtime, a storage and a remaining-budget model, including a constant written first
- the knowledge check: $m$ and $b$ of a falling model, the meaning of a negative slope, and a rewrite
- extra practice: rewrite a memo, then give $m$ and $b$

**What class teaches:**
- every `homework.before` item
- the traps named: `m-b-swap`, `slope-as-start`, `swap-xy` (units), `graph-needed`, `parallel-cross`, `distribute-error`, `sign`, `slope-direction`

**Principles:** P1–P2 warm-up; P3, P5 two chunks with checks; P4 Kai's slip; P6 "what are the units of a slope?"; P7 equation, graph and words; P9 misconceptions; P10–P12.

**Standards:** 8.F.B.4 and HSF-LE.B.5 kept. HSF-IF.C.7a (graphing) moved to 4.4. HSA-CED.A.4 (rearranging to highlight a quantity) added for the rewriting skill.

### 4.3 Point-Slope Form (`alg1.point-slope-form`)

**The arc:**
- **Warm-up:** distributing a negative, $m$ and $b$, a line from a slope and a point, subtracting negatives.
- **Launch:** a trail sign partway up a climb: where was the trailhead, and can you write the climb without finding it?
- **Teach 1:** the form, what each number is, and a negative coordinate turning a minus into a plus. Check: two lines, each with a negative coordinate.
- **Teach 2:** converting by distributing to both terms (two wrong answers shown), then the choice table. Check: convert with a negative slope.
- **Then:** the guided examples (Mo's added signs), "Same line, different clues" (six clue cards in three matching pairs), and the exit ticket.

**What the lab lesson asks** (Stage 3 in the code):
- a point-slope equation from a checkpoint
- distributing, then converting (after predicting whether two forms are one line)
- choosing the form for two situations, and what the numbers in the form mean
- three departments' checkpoints, one with a negative slope and one at $x = 0$, each converted
- the point-slope builder
- the knowledge check: write, convert, and choose a form
- extra practice: write, then convert, including negative slopes

**What class teaches:**
- every `homework.before` item
- the traps named: `ps-sign`, `swap-xy`, `distribute-error`, `sign`, `form-choice`, `m-b-swap`
- how point-slope answers are typed in the lab (the whole equation), shown in the homework launch

**Principles:** P1–P2 warm-up; P3, P5 two chunks with checks; P4 Mo's slip; P6 "which number is a distance, which an elevation?"; P7 the form, the graph and the choice table; P9; P10–P12.

**Standards:** HSA-CED.A.2 kept. 8.F.B.4 dropped (it is cited in 4.1 and 4.2). HSF-LE.A.2 (construct a linear function from a point and a rate) added. HSA-SSE.A.1 changed to HSA-SSE.A.2 (rewriting an expression using its structure), which fits converting forms better.

### 4.4 Graphing Linear Equations (`alg1.graphing-linear-equations`)

**The arc:**
- **Warm-up:** a rewrite, two one-step equations, whether a point is on a line, the slope of a vertical pair.
- **Launch:** three equations to sketch as fast as possible; which method suits which?
- **Teach 1:** from $(0, b)$ and the slope (right, then up or down), and reading a scaled axis. Check: three points for a negative slope.
- **Teach 2:** intercepts (standard form gives the same line as Teach 1), horizontal and vertical lines and their slopes, and why a vertical line gives many outputs for one input. Check: intercepts, plus the slopes of a vertical and a horizontal line.
- **Then:** the guided examples (Lia stepping up for a negative slope), "The trail-crew graph" (a falling tank from its intercepts, a horizontal minimum and a vertical end of shift on one scaled grid), and the exit ticket.

**What the lab lesson asks** (Stage 4 in the code):
- plot the budget from the intercept and slope on a scaled grid, and say what a point means
- a storage model's intercepts, plotted and explained, after predicting which intercept means "full"
- intercepts of standard-form lines, checked by substitution, and a graph
- a horizontal line's slope, then a vertical line's slope, its graph and whether it is a function of $x$
- a falling graph's slope, trend and $x$-intercept
- the knowledge check: plot from the slope and intercept, both intercepts, and a vertical deadline line
- extra practice: intercepts, then the graph

**What class teaches:**
- every `homework.before` item
- the traps named: `slope-direction`, `intercept-swap`, `vertical-function`, `hv-swap`, `scale-count`, `m-b-swap`, `reciprocal`, `swap-xy`

**Principles:** P1–P2; P3, P5; P4 Lia's slip; P6 "how can you check your third point?"; P7 equation, points and graph, and one line in two forms; P9; P10–P12.

**Standards:** unchanged (8.F.A.3, HSF-IF.C.7a, HSA-REI.D.10).

### 4.5 Domain and Range (`alg1.domain-and-range`)

**The arc:**
- **Warm-up:** an inequality from words, evaluating at two inputs, an $x$-intercept, solving an inequality.
- **Launch:** a bike light's battery model at 30 hours and at −2 hours: does it make sense? This is the pre-question.
- **Teach 1:** domain across and range up and down, open and filled endpoints, three notations, and a list of points (a repeated output listed once). Check: a segment with one open end, and a list of points.
- **Teach 2:** interval or set from the situation, the range from the endpoints (smaller first for a falling model), and a domain that doesn't start at 0. Check: whole passes, and a tank used until empty.
- **Then:** the guided examples, "Sense check" (three cards: interval or set?), and the exit ticket.

**What the lab lesson asks** (Stage 5 in the code):
- the budget's domain as an interval or inequality, after predicting whether negative days make sense; its cost at the maximum; its range
- whole days only: a set domain and a set range
- a falling storage model's domain and range
- a segment with an open end, separate points (a repeated output), a table, and "is it all real numbers?"
- the model builder and a written explanation
- the knowledge check: a range from a segment, a whole-number domain, and a range whose domain starts above 0
- extra practice: domains and ranges of costed models

**What class teaches:**
- every `homework.before` item
- the traps named: `all-reals`, `ignore-constraints`, `discrete-continuous`, `swap-xy`, `shared-output`, `open-closed`, `reversed-interval`, `fn-multiply`
- the lab writes $C(8)$ before Stage 6 teaches function notation, so the homework launch explains it in one line (see §4)
- the written explanation is rehearsed with a sentence starter in the notes

**Principles:** P1–P2; P3, P5; P4 the guided examples, with a domain that doesn't start at 0 taught in Teach 2 (a pond model) and practised in guided example 4 (a generator); P6 "who decides, the equation or the situation?"; P7 graph, notation table and words; P9; P10–P12.

**Standards:** HSF-IF.A.1 and HSF-IF.B.5 kept. HSF-IF.A.2 (function notation) moved to 4.6, where it is taught.

### 4.6 Function Notation (`alg1.function-notation`)

**The arc:**
- **Warm-up:** evaluating, a domain and range with a repeated output, a vertical line's slope, a line from its intercept.
- **Launch:** two vending machines, one that sometimes gives different snacks for one button.
- **Teach 1:** the definition (outputs may repeat), checking lists, and the vertical line test with a sideways curve, a rising line, a horizontal line and a vertical line. Check: two lists, a description and a vertical line.
- **Teach 2:** $f(x)$ read aloud, evaluating with negatives, the multiplication misreading, interpreting $f(a) = b$, and reading values from tables and graphs. Check: two evaluations and an interpretation sentence.
- **Then:** the guided examples (Sam's multiplication slip), "Function machines" (including a broken machine and a constant one), and the exit ticket.

**What the lab lesson asks** (Stage 6 in the code):
- evaluating the budget function, and why the brackets aren't multiplication
- two more functions: evaluate each, and name the input and output
- function or not, after predicting whether repeated outputs matter
- the vertical line test on four graphs
- notation in context: meaning, a table, a graph, and writing a described quantity
- the director's dashboard
- the knowledge check: a list with repeated outputs, an evaluation with a negative coefficient, and an interpretation
- extra practice: evaluate, then test a relation

**What class teaches:**
- every `homework.before` item
- the traps named: `fn-multiply`, `every-relation`, `shared-output`, `vertical-function`, `swap-xy`, `read-wrong-x`, `missing-intercept`, `slope-direction`

**Principles:** P1–P2; P3, P5; P4 Sam's slip; P6 "which is the input in a pair?"; P7 lists, graphs, notation and words; P9; P10–P12.

**Standards:** HSF-IF.A.1 and HSF-IF.A.2 kept. HSF-IF.B.4 (key features) dropped. 8.F.A.1 (a function assigns exactly one output to each input) added.

## 3. Checks

**Math check** (`node private-content/lesson-plans/alg1/checks/u4.mjs`), which recomputes every numeric answer with the kit's `equation.js` (`lineOf`, `solve`), `expr.js` and `line.js`:

```
247 passed, 0 failed (at drafting; 259 passed, 0 failed after the review fixes, see the review report §7)
```

It also checks that each plan's stages total 50 minutes, that each plan has `status: 'review'` and that its homework lab is `frame-the-line`.

**Checked by hand** (the script can't recompute them): the word answers, such as what a slope means, why a relation isn't a function, and interval or set; and the example situation in one 4.5 challenge, which has many right answers.

**Build** (`node scripts/build-teacher-curriculum.mjs`):

```
wrote 56 files and private-content/build/teacher-lessons.json (50 lessons). Upload with: node scripts/admin.mjs lessons-upload
```

**Site checks** (`node scripts/check-site.mjs`):

```
FAIL  Every topic in the current quarter (2) has a published lesson plan  (6 missing: alg1.writing-linear-equations, alg1.slope-intercept-form, alg1.point-slope-form, alg1.graphing-linear-equations, alg1.domain-and-range, alg1.function-notation)
836/837 checks passed.
```

This failure is expected. Unit 4 is in Quarter 2, the current quarter, and its plans stay in review (unpublished) until Gate Q. It passes when the plans are published. Until then, the `teacher-curriculum/` pages and `lessons.json` shouldn't be committed and lessons-upload shouldn't be run.

**Lab overlap** (`node scripts/lesson-plan-overlap.mjs <plans> frame-the-line`), for each of the six topics:

```
  calculations also in the lab: none
  decimals also in the lab (check context): none
No calculations shared with the lab.
```

**By hand:**
- I grepped the plans for the lab's numbers, equations, points and relations. A text search can't catch the same line written in another form: the review found three such 4.4 lines. After the fixes, an equivalent-line scan (`lineOf` over every lab line) finds none outside the homework review questions, which quote the lab on purpose.
- Three near-echoes were changed:
  - 4.6's warm-up and a practice item had repeated-output lists like the lab's own prediction
  - a 4.5 activity card was an e-bike rental in whole numbers, like a lab knowledge-check item
- Two launches use the same *idea* as a lab prediction, with different numbers and stories. This is deliberate (§5).

**Render:** each plan was rendered from disk with puppeteer at 1280 px and 390 px. Nothing was served from `private-content/`.

| Result | Value |
|---|---|
| Renders | 12 of 12, with 12 sections each and no console errors |
| Horizontal overflow or clipped elements | none |
| Homework buttons | open `learning-lab/frame-the-line/` at `#plan`, `#budget`, `#checkpoint`, `#graph`, `#limits` and `#direct` |

Every figure was looked at in a screenshot, and five label or legibility fixes were made. Two display formulas were wider than 390 px and were shortened; nothing now goes past the edge at phone width.

**Privacy:**

| Check | Result |
|---|---|
| Answer strings checked | 254 |
| Found in `lessons.json` or the six public pages | 0 |
| Left outside answer fields after simulating `lesson_without_answers()` (with foundation and teach text, which are teacher content by design, excluded) | 0 |

Two coincidental matches in warm-up text were changed to get there. Three `ifWrong` hints that came close to stating the answer were reworded. This report contains no answers.

## 4. Lab problems found

For the lab workflow, not fixed here:

1. **Stage minutes are too short.** Frame the Line's stages say "6–8" to "8–10 min", but each has 13–17 graded items, a knowledge check, extra practice and a tool. Map the Line and the Dream Line labs have the same issue (Unit 3 report).
2. **Function notation appears before it is taught.** Stage 5 asks for $C(8)$ and whether a repeated output stops a relation being a function, and Stage 4 asks whether a vertical line is a function, all before Stage 6 teaches functions. The plans prepare for each (4.4 Teach 2; 4.5 Teach 1 and the homework launch), but the lab could add a one-line note in those stages.
3. **Photo credits are still blank** (check-site's existing note on Frame the Line's photos). This is already open as F4 on the lab's review.

## 5. Open questions for the owner

1. **Launch predictions that mirror the lab.**
   - 4.1's launch (does a total divided by its count give the rate?) prepares students for the lab's own prediction in Stage 1.
   - 4.2's launch (same start, different rates: which grows faster?) prepares them for the lab's prediction in Stage 2.

   Both use new numbers and stories. Is it all right that the homework then asks a question students have already met in class, or would you prefer different launches?
2. **Homework of 30 minutes** for four of the six stages. That matches the item counts, but it is the longest homework so far. Should any stage be split, or its extra practice made optional?
3. **The certification.** 4.6 sets the Film Producer Certification as optional, for students with all six badges. Should it instead be a set assignment after the unit?

## 6. Approval (Gate P)

Approved by the owner on 2026-12-14: "approve the Unit 4 plans". The plans stay in review until Gate Q.
