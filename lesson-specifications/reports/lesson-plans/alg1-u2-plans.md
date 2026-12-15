---
course: alg1
unit: 2
stage: lesson-plans
status: signed-off       # draft → approved (Gate P) → review signed off (Gate Q)
approved_by: owner
approved_on: 2026-12-14
approval_note: "approve the Unit 2 plans"
written_on: 2026-12-14
plans: private-content/lesson-plans/alg1/u2-solving-equations-and-inequalities.mjs   # git-ignored
checks: private-content/lesson-plans/alg1/checks/u2.mjs                              # git-ignored
---

# Algebra 1 Unit 2: Solving Equations and Inequalities, lesson plans

> No answers in this file. The repository is public, and the answers live only in the private plans.

Five format-2 plans, one per topic (`curriculum/lesson-plans/framework.md`). Each is a 50-minute class lesson; afterwards, students do that topic's stage of **The Dream Line Goes Pro** as homework. Unit 2 had no plans before, so nothing was rewritten.

They were written with the skill steps added after the Unit 1 review:
- every lab item was read from the lab's code (`learning-lab/dream-line-goes-pro/logic/questions.js`, `project.js`, `formulas.js`, `workbench.js`), not from the spec
- every trap code in the lab's `MISCONCEPTIONS` is taught in the plan for its stage
- the overlap script ran before the build

> **Correction (2026-12-14, after review):** the claim below that class reuses nothing from the lab was too strong. The overlap script only catches calculations, and the review found several class stories and expressions that echoed lab items, plus four lab items class didn't prepare for. All were fixed; see `alg1-u2-plans-review.md`.

## 1. The unit at a glance

| Topic | Class lesson (50 min) | Homework: lab lesson | Homework minutes |
|---|---|---|---|
| 2.1 One-Step Equations | "Undo It": the balance and inverse operations, then checking in the original and writing from words; the class activity is "Story sort" | Dream Line Goes Pro, Stage 1: The Setup Garage | 25 |
| 2.2 Multi-Step Equations | "Tidy, Then Undo": undo in reverse order, then distribute and combine first, then fixed part plus repeated part; the class activity is "Find the slip" | Stage 2: The Build Crew | 25 |
| 2.3 Variables on Both Sides | "When Do They Meet?": collect the variable terms, then no solution, infinitely many and "does it fit?"; the class activity is "The candle problem" | Stage 3: The Design Showdown | 25 |
| 2.4 Literal Equations | "One Formula, Many Questions": the same moves with letters, then clearing a fraction, testing with numbers and units; the class activity is "One formula, three questions" | Stage 4: The Formula Garage | 30 |
| 2.5 Inequalities | "Limits, Not Targets": solve and graph, then the flip and compound inequalities; the class activity is "Human number line" | Stage 5: Park Operations | 30 |

**Every plan has:**
- a 4-question retrieval warm-up, two checks for understanding, and four guided examples that fade (model → together → try → try)
- 9–11 practice problems, from concept to challenge, with 1–2 MTB items
- a 3-question exit ticket, then a homework section with 3 next-day review questions drawn from the lab

**How the homework minutes were set.** The lab labels each stage "8–10 min", but that label is out of date (see §4). The minutes here come from the question counts in the code:

| Stage | Graded items | Practice sheet | Knowledge-check items |
|---|---|---|---|
| 1 | 18 | 1 | 3 |
| 2 | 14 | 1 | 3 |
| 3 | 15 | 1 | 3 |
| 4 | 17 | 1 | 3 |
| 5 | 19, across six activities | 1 | 4 |

Stages 4 and 5 add formulas with units and number-line building, so they get 30 minutes.

## 2. Each topic

### 2.1 One-Step Equations (`alg1.one-step-equations`)

**The arc:**
- **Warm-up:** evaluating, dividing negatives, a percentage as a decimal, coefficient and constant.
- **Launch:** a mystery bag on a balance, with a pre-question.
- **Teach 1:** inverse operations on both sides, including a negative coefficient and a fraction answer. Check: two one-step equations.
- **Teach 2:** checking in the original ("close isn't equal"), then the operation words. Check: write and solve "start minus what was drunk equals what is left".
- **Guided examples, then the story sort, then the exit ticket.**

**What the lab lesson asks** (Stage 1 in the code):
- solver items for all four operations, a negative coefficient and a fraction answer
- three checking items: right, wrong, and "why the original?"
- writing one-step equations from stories: each, shared equally, used, left, lost
- a sag equation with a percentage as a decimal
- the knowledge check: a decimal divisor, a near-miss check, and "start − lost = finish"

**What class teaches so the homework works:**
- each item in `homework.before` is matched to a stage
- every Stage 1 trap is named in class: `one-side`, `wrong-inverse`, `not-original`, `equation-setup`, `arithmetic`

**Principles:**
- P1, P2: the warm-up reaches back to Unit 1 and to earlier work.
- P3, P5: two chunks, each with a whole-class check.
- P4: Sam's wrong check is a correct-vs-incorrect example.
- P7: the balance picture and symbols side by side.
- P9: the misconceptions table.
- P10–P12: exit ticket, homework and next-day review.

### 2.2 Multi-Step Equations (`alg1.multi-step-equations`)

**The arc:**
- **Warm-up:** a one-step equation, distributing, combining like terms, order of operations.
- **Launch:** "think of a number" worked backwards.
- **Teach 1:** undo in reverse order, shown beside the divide-first route. Check: one two-step equation.
- **Teach 2:** tidy each side first. A wrong distribution is caught by a check in the original. Then a fixed part plus a repeated part. Check: simplify, then solve.
- **Guided examples, then the four "find the slip" stations, then the exit ticket.**

**What the lab lesson asks:**
- writing and solving a budget equation (a fixed fee plus a rate)
- distributing to fill a gap and to expand
- multi-step solver items with brackets, and a check that works out brackets first
- three challenges, including writing an equation with brackets
- a practice sheet of crew jobs with decimal rates
- the knowledge check: a two-step equation, simplifying before solving, and writing a bracket equation with a decimal

**What class teaches so the homework works:**
- each item in `homework.before` is matched to a stage
- the stations reproduce four of the lab's trap codes: `divide-before-constant`, `distribute-partial`, `combine-unlike`, `one-side`
- `skip-distribute` is addressed in Teach 2 and in a practice challenge (dividing first is allowed)

**Principles:**
- P4, P9: the stations are correct-vs-incorrect examples.
- P6: "why the reverse order?" and "can you divide first?".
- The rest are as in 2.1.

### 2.3 Variables on Both Sides (`alg1.variables-on-both-sides`)

**The arc:**
- **Warm-up:** two expressions that happen to be equal at one value, which sets up the lesson.
- **Launch:** two savings plans, worked with a table and then a graph.
- **Teach 1:** collect by subtracting the smaller variable term, and show the "moving across" slip. Check: one equation.
- **Teach 2:** never, always, and "does it fit?". Check: classify three equations.
- **Guided examples:**
  - a catch-up problem in a points contest
  - an equation with brackets
  - a no-solution equation
  - a non-whole crossing point for runs
- **The candle problem:** a table, a graph, the equation, then the never and always versions.
- **Exit ticket.**

**What the lab lesson asks:**
- comparing designs: one solution and its check, no solution, infinitely many
- writing the equation for two plans and classifying it
- a non-whole crossing point ("half a feature")
- a practice sheet that classifies comparisons
- the knowledge check: both sides, a hidden no-solution case, and a catch-up problem with an hours unit

**What class teaches so the homework works:** each trap code is covered:

| Trap code | Where class covers it |
|---|---|
| `none-vs-all` | Teach 2 and its check |
| `unrealistic` | Guided example 4 and the "does it fit?" note |
| `equation-setup` (keep each plan's fee with its own rate) | `homework.before` |
| `time-units` (read the variable's unit) | `homework.before` |

**Principles:**
- P7: table, graph and equation linked in the launch and the activity.
- P6: "why does Kai catch up?".
- The rest are as above.

### 2.4 Literal Equations (`alg1.literal-equations`)

**The arc:**
- **Warm-up:** a multi-step equation, a both-sides equation, hours to minutes, and evaluating $100a/b$, which has the same shape as grade and sag.
- **Launch:** a square pen, which leads to a formula for its side.
- **Teach 1:** a two-column table, equations with numbers beside the same moves with letters. Check: solve $V = lwh$ for a letter.
- **Teach 2:**
  - a survey formula $p = 100k/n$, with the same form as the lab's grade and sag formulas
  - clear the fraction, test with numbers, units (×60, percentages), and run versus sloping length
  - Check: rearrange, then use.
- **Guided examples:** temperature conversion, bike-computer cadence, simple interest, riding pace.
- **Activity:** groups rearrange one formula for every letter and test every form with one set of numbers.
- **Exit ticket.**

**What the lab lesson asks:**
- rearranging $d = rt$, $G = 100R/L$ and $P = 100S/T$ for each letter, and using them with units
- hours to minutes
- dividing by a decimal less than 1
- choosing the right form
- run versus trail length
- what the O-ring measures
- the knowledge check: $A = lw$, $v = h/t$, and a minutes answer

**What class teaches so the homework works:**
- each item in `homework.before` is matched to a stage
- traps covered: `rearrange-flip`, `rearrange-wrong-op`, `time-units`, `units`, `run-vs-length`
- `sag-parts` is covered by the vocabulary in the MTB connection and the misconceptions table; class doesn't measure sag

**Choices worth noting:**
- Class doesn't rearrange the lab's own three formulas. It uses formulas of the same shape (the survey formula for grade and sag), so the lab is a fresh application.
- One MTB practice item and the exit ticket use $t = d/r$ with new numbers, because the lab expects students to have used it.

**Principles:**
- P7: numbers beside letters.
- P6: "why does one set of test numbers check every form?".
- The rest are as above.

### 2.5 Inequalities (`alg1.inequalities`)

**The arc:**
- **Warm-up:** both sides, a literal equation, ordering negatives, a multi-step equation with a negative.
- **Launch:** a pump-track budget, with "one answer or many?".
- **Teach 1:** words to symbols, solve, graph, and test a point. Check: solve and sketch.
- **Teach 2:**
  - the flip, shown with $3 < 7$ and $-3 > -7$
  - compound "and" and "or"
  - whole-number counts
  - Check: an inequality that needs the flip.
- **Guided examples:** a budget constraint, a flip with a graph, an "and" inequality, a daylight limit that needs the flip.
- **Human number line:** endpoints, "and" versus "or", and the flip done by two students.
- **Exit ticket.**

**What the lab lesson asks:**
- writing and solving a budget inequality, with its greatest whole value
- a flip problem, and why the flip happens
- building number-line graphs
- compound "and" and "or", including ticking values
- a grade limit
- approving plans against five conditions
- the knowledge check: a flip, a graph with a negative endpoint, a compound inequality, writing a constraint

**What class teaches so the homework works:**
- each item in `homework.before` is matched to a stage
- traps covered: `no-flip`, `direction`, `open-closed`, `endpoint`, `or-and`, `whole-number`, `constraints`

**Principles:**
- P7: words, symbols and the number line, including students standing on one.
- P6: "why does the order reverse?".
- The rest are as above.

## 3. Checks

**Math check** (`node private-content/lesson-plans/alg1/checks/u2.mjs`):
```
266 passed, 0 failed
```
It solves every equation and inequality in the plans with the kit's `equation.js`, evaluates every expression with `expr.js`, and checks every rearranged formula by substituting the same values into both forms.
- **Checked by hand:** the wording answers (explanations, activity discussion answers) and the number-line descriptions. Their endpoints and directions are recomputed.
- The script also confirms that every slip on the "find the slip" stations fails a check in the original, and that the human-number-line calls give the groups stated.

**Overlap search** (`node scripts/lesson-plan-overlap.mjs private-content/lesson-plans/alg1/u2-solving-equations-and-inequalities.mjs dream-line-goes-pro`):
```
No calculations shared with the lab.
```
Decimals shared with the lab, read in context:

| Plan | Shared decimals | Verdict |
|---|---|---|
| 2.1 | 2.5, 6.5, 1.5, 10.5, 7.5 | Each is a different item in class. |
| 2.2 | 8.5, 1.5, 2.5, 7.5 | Each is a different item in class. |
| 2.3 | 4.5, 0.5 | Different items in class, not the lab's "half a feature" item. |
| 2.4 | 0.25 | A wrong-form test value. |

None is a lab item.

**Skimmed by hand against the lab's stories** (the script can't see these). Three class contexts echoed lab stories and were changed:

| Class context, before | Lab story it echoed | Changed to |
|---|---|---|
| crews digging drainage | crews laying boardwalk | race feed stations |
| a rental-plan identity | the lab's rental identity | a bike-wash identity |
| a grade item with the same answer as the lab's | the lab's grade item | a grade item with different numbers |

**Build** (`node scripts/build-teacher-curriculum.mjs`):
```
wrote 56 files and private-content/build/teacher-lessons.json (50 lessons). Upload with: node scripts/admin.mjs lessons-upload
```
The first build failed on two unsupported math commands (`\bullet`, `\dots`). Both were reworded.

**Site checks** (`node scripts/check-site.mjs`):
```
837/837 checks passed.
```

**Privacy:** 102 answer strings from the warm-ups, checks, guided examples, practice, exit tickets, activity answers and homework reviews were searched for in `content/teacher-curriculum/lessons.json` and the five public lesson pages. 0 found.

**Render:** each plan was rendered from disk with `renderLesson()` in headless Chrome, at 1280 and 390 px, through request interception with no web server.
- **Result:** 12 sections each, 0 script errors, no page overflow, and the homework link opens the right stage (`#garage`, `#crew`, `#showdown`, `#formula`, `#operations`).
- **Fixes after looking at the screenshots:**
  - Two overlapping graph labels in 2.3 were moved.
  - Two wide tables were cut to three columns.
  - Two long display formulas were shortened, so nothing goes past a phone's edge. The 2.3 table still scrolls sideways inside its own box on a phone, as Unit 1's tables do.

Live Supabase suites were not run.

## 4. Lab problems found

- **Outdated stage times.** The lab's stage labels say "8–10" minutes; the question counts suggest 25–30 (the same issue Unit 1 found). This belongs to the lab workflow.
- **No problem with the lab's math or answers.**

## 5. Open questions for the owner

1. **Homework load:** 25–30 minutes a night for five nights. Is that right for your classes, or should Stage 5, the longest, be split over two nights?
2. **The Final Park Engineer Certification:** 2.5's homework mentions it as optional for students who finish all five stages. Should it be set as a separate assignment instead?
3. **Class rearranges different formulas from the lab:** 2.4 doesn't rearrange the lab's speed, grade and sag formulas in class; it uses formulas of the same shape, so the lab stays fresh. Do you want a worked sag or grade example in class anyway?

## 6. Approval (Gate P)

Approved by the owner on 2026-12-14: “approve the Unit 2 plans”. The plans stay in review until the review skill's sign-off (Gate Q).
