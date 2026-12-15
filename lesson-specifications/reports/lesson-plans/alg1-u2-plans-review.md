---
course: alg1
unit: 2
stage: lesson-plans-review
verdict: fail            # as first reviewed
fixes_approved_on: 2026-12-14
fixes_approval_note: "approve all fixes"
signed_off_by: owner
signed_off_on: 2026-12-14
sign_off_note: "Unit 2 plans signed off"
reviewed_on: 2026-12-14
reviews: lesson-specifications/reports/lesson-plans/alg1-u2-plans.md
plans: private-content/lesson-plans/alg1/u2-solving-equations-and-inequalities.mjs   # git-ignored
---

# Algebra 1 Unit 2 lesson plans: review

> No answers in this file. The repository is public, and the answers live only in the private plans.

**How this was reviewed:**
- Categories 1–7 were reviewed by a fresh agent. It had not seen the planner's report or check script. It wrote its own math script (229 assertions) and compared each plan with the lab's spec and code, item by item.
- Category 8 was checked directly.
- Each important finding was then re-checked against the plans and `learning-lab/dream-line-goes-pro/logic/` before being accepted.

## Verdict: FAIL, fixable in one pass

By the rubric, wrong math in a teacher-facing explanation is a FAIL. **One line is wrong:** the slip one check's guidance names. **Every answer key in the five plans is correct:** all 229 of the reviewer's recomputations match.

The rest is smaller than Unit 1's problems. The class no longer works the lab's own items, but some gaps remain:
- **Four lab items aren't prepared for in class** (I4–I7).
- **A few class contexts still echo the lab's stories** (I8, I9).
- **Two checks can be answered by copying the board** (I2, I3).
- **Three stages hold too much for their minutes** (I10, I11).
- **The two figures have no text alternative** (I12).

## Ratings

| # | Category | Rating | Key evidence |
|---|---|---|---|
| 1 | Mathematical accuracy | **FAIL** | 229 of 229 answers match the reviewer's recomputation (warm-ups, checks, foundation, guided, activities, practice, exit, homework review, challenge and extend, every rearranged formula). One check's guidance misnames a wrong answer's cause (B1). |
| 2 | Evidence alignment (P1–P12) | NEEDS REVISION | Every plan has a retrieval warm-up of earlier topics, two whole-class checks, model → together → try, deep questions, a misconceptions table, a 3-item exit and a next-day review from the lab. But two checks can be copied from the board (I2, I3), and 2.5 has no correct-vs-incorrect example (N8). |
| 3 | Lab fit | NEEDS REVISION | The overlap script finds no shared calculations. By hand: four lab items untaught (I4–I7), and lab expressions or stories reused in class (I8, I9, N4–N6). |
| 4 | Timing | NEEDS REVISION | Every plan totals 50. Teach 2 in 2.4 and 2.5 is overloaded (I10), and the 2.2 stations are too short (I11). Homework minutes are realistic by item count. |
| 5 | Curriculum | PASS | Every course-map skill for the five topics maps to an objective. Every warm-up `from` id is a real earlier topic. Standards codes exist and fit (N9, N10). |
| 6 | Sport honesty | PASS | MTB share of practice is 11–20%. Every plan carries the made-up-numbers note. Sag and grade caveats match the lab's own notes. No brands. Two generic, unsourced phrases (N11). |
| 7 | Access | NEEDS REVISION | Support, extension and ELL notes are concrete and topic-specific. But both figures have no caption, so a screen reader hears only "Diagram" (I12). Some vocabulary the lab uses is never defined (N12). |
| 8 | Technical and privacy | PASS | Build and site checks pass. No answers in public files. The SQL strips every answer field. The render is clean. One nit (N16). |

## Findings

### Blocker

**B1. 2.4, Teach 2 check, guidance.** It names one wrong answer as "multiplied instead of dividing". It actually comes from multiplying two of the letters and dropping the 100: multiplying instead of dividing gives a different number.
- **Fix:** name the slip correctly, and suggest testing with the foundation's numbers.

### Important

**I1. 2.4, Teach 2: the check repeats the case just worked.** The teach text works "if $p$ and $k$ are these values, how many were asked?", and the check asks the same thing with the same values.
- **Fix:** new numbers in the check.

**I2. 2.3, Teach 2 check, part (c).** The equation is row 1 of the foundation table, which the teacher has just used, with its classification printed beside it.
- **Fix:** a new one-solution equation.

**I3. 2.1: the "start minus lost" form is untaught.** The lab's knowledge check asks students to write an equation where the unknown is the amount taken away (start − unknown = finish). The class only models the unknown as the start, and the Teach 2 check's guidance calls a "number − unknown" form an error.
- **Risk:** students may reject the form the lab expects.
- **Fix:**
  - add one example where the unknown is the amount taken away
  - make the guidance say the form depends on which quantity is unknown

**I4. 2.4: dividing by a decimal below 1 is cited but not taught.** `homework.before` says it is taught in Guided example 4, but that example divides by a number above 1. No class item divides by a number below 1, and the lab has a trap for exactly this.
- **Fix:** one guided or practice item that divides by a half or a quarter, and correct the citation.

**I5. 2.5: multiplying an inequality by a positive is never shown.** Every class example divides. Two lab items need it, the grade-limit item and a practice inequality with a fraction. The grade-limit item also needs the Stage 4 grade formula, which 2.5 doesn't retrieve.
- **Fix:**
  - one item that multiplies both sides
  - a warm-up item retrieving the grade formula, with non-lab numbers

**I6. 2.5: checking against several conditions is never practised.** `homework.before` says "a plan must pass every condition", but the class never checks one candidate against several inequalities. The lab's final approval does: five plans against five conditions.
- **Fix:** a short item testing a few values against three conditions, or a round of the human number line.

**I7. 2.2: lab expressions reused.** The foundation note on repeated groups uses the same expression and story shape as a lab practice item (packs with a few spares). One MTB practice item uses the same bracket group as a lab solver item.
- **Fix:** different numbers and a different story.

**I8. 2.4: the lab's own grade task, worked in class.** One MTB practice item uses the lab's grade formula and its word "connector" in the shape of the lab's grade items. One practice item and the exit ticket use $t = d/r$ for a climb at a set speed, mirroring the lab's first formula-practice item.
- **Fix:** a different percentage formula and a non-climb speed context. This also keeps the plan's own design of teaching the form through a non-lab formula.

**I9. Homework minutes vs the lab's label** (recorded; nothing to fix in the plans). By item count, the plans' 25/25/25/30/30 minutes are realistic. The lab shows students "8–10 min" per stage, written before Addendum 1 added the knowledge checks.
- **Action:** the lab workflow should update the label. The planning report already notes this.

**I10. Timing: two Teach 2 stages are overloaded.**

| Plan | Minutes | What it holds |
|---|---|---|
| 2.4 | 8 | clearing fractions, testing, the upside-down form, hours to minutes, percentage formulas, using a rearranged form, run versus length, and a check |
| 2.5 | 9 | the flip, a solve with a test, "and", "or", whole numbers, and a check |

- **Fix:** move run versus length (2.4) to guided or practice, and "or" (2.5) into the human number line, which already practises it.

**I11. Timing: the 2.2 stations are too short.** At 2 minutes a station, pairs must find, name, re-solve and check. The three investigate questions get 2 minutes.
- **Fix:** three stations at 2.5 minutes, or drop one investigate question.

**I12. Access: the figures have no captions.** Both figures have no `caption`:
- the 2.3 savings graph
- the 2.5 number line

The renderer then labels them only "Diagram".
- **Fix:** add a caption to each, describing what it shows.

### Nits

**2.1**
- **N4.** The MTB text's spokes story is a lab practice story, and the "equal laps" practice item echoes a lab item. Change the contexts.

**2.2**
- **N10.** 8.EE.C.7b fits 2.2 as well.

**2.3**
- **N5.** Two items sit close to lab items: the Teach 1 equation, and the exit's "fee plus per class" plans. Vary the coefficients and the context.
- **N10.** It shows "parallel lines / same line" before Unit 3's linear graphs. Present the graph as plotted table values.
- **N14.** One warm-up item tagged as one-step is two-step. It is defensible as a "check a solution" item.

**2.4**
- **N1.** One guided-stage note expects a minutes slip on an example answered in km. Retarget it or drop it.
- **N2.** Letter clashes:
  - The cadence formula uses a different letter in the guided example and on the activity card.
  - $r$ means three different things across the lesson.
- **N3.** Two activity cards have only three letters, so the third student in a group of three has nothing to rearrange. Use pairs, or four-letter formulas.
- **N9.** It deliberately doesn't rearrange the lab's three formulas, though the course-map skill names them. Record the choice; the planning report raises it as an open question.
- **N11.** Two generic MTB phrases aren't in any brief: "a bike computer shows cadence" and "riders and mechanics use a handful of formulas again and again". Soften them.
- **N13.** The ELL bank says "per cent"; everywhere else says "percent".
- **N15.** $V = lwh$ is used three times (Teach 1, its check, and the exit). Vary it.

**2.5**
- **N6.** One foundation example has the same solution set as a lab knowledge-check item. Change it.
- **N7.**
  - The extend and challenge items are the same problem.
  - The flip demonstration lands on a number off the card line.
  - The launch question about half laps is muddled, because the half value already fails the budget.
- **N8.** No correct-vs-incorrect worked example. Add a "missed flip" solution to correct.
- **N12.** Two terms are never defined: "interval" and "ray".

**Several plans**
- **N12.** The lab's "O-ring", "stroke" and "compression" aren't in any plan's vocabulary list. Add them.
- **N16.** Some unstripped teacher notes give answers that are stripped elsewhere, so unverified teachers can see them. Unit 1's notes follow the same pattern. Reword the notes so they don't state those answers.
  - In 2.3 these are the note for guided example 4 and part of the classification check's guidance.
  - In 2.5 the guidance for both checks gives most of the answer.

## Lab-fit inventory

| Lab stage | Covered in class | Gaps |
|---|---|---|
| 1 Setup Garage | Solver with balance (incl. negative coefficient and fraction answer); checking (right, wrong, why the original); operation words; percent as a decimal (warm-up); traps `one-side`, `wrong-inverse`, `not-original`, `equation-setup`, `units`, `arithmetic` | "Start − unknown = finish" (I3) |
| 2 Build Crew | Fixed plus rate; distributing; combining; two-bracket equations; bracket-first check; decimals in brackets and rates; traps `distribute-partial`, `divide-before-constant`, `combine-unlike`, `dividing-early`, `skip-distribute` | none |
| 3 Design Showdown | Collect; one / none / infinitely many in the lab's words; keep fee with rate; non-whole crossing; catch-up with an hours unit (lightly) | none |
| 4 Formula Garage | Rearranging with a fraction; testing; choose the form; hours to minutes; percentages; run versus length; $A = lw$-type and $v = h/t$-type rearrangements | Dividing by a decimal below 1 (I4); O-ring, stroke and compression vocabulary (N12) |
| 5 Park Operations | Writing constraints; whole-number ranges; the flip and why; number-line building; "and", "or"; ticking values; all knowledge-check items | Multiplying by a positive and the grade limit (I5); several conditions at once (I6) |

## Technical and privacy (category 8)

**Build** (`node scripts/build-teacher-curriculum.mjs`):
```
wrote 56 files and private-content/build/teacher-lessons.json (50 lessons). Upload with: node scripts/admin.mjs lessons-upload
```

**Site checks** (`node scripts/check-site.mjs`):
```
837/837 checks passed.
```

**Public files:**
- For the five Unit 2 lessons, `content/teacher-curriculum/lessons.json` holds only counts (stages, guided, practice, exit, warm-up) and the homework's lab, minutes, assignment and reason.
- No answer field is present.
- Of 102 answer strings, none appears in `lessons.json` or the five public lesson pages.

**Answer stripping:**
- Answer-bearing fields the plans use: `warmup[].a`, `stages[].check.a`, `guided[].steps/answer`, `practice[].a/work`, `exit[].a/why`, `activity.answers`, `homework.review[].a`, `resources.challenge[].a`.
- `lesson_without_answers()` in `supabase/teacher-curriculum.sql` strips every one of them.
- The foundation's worked examples stay by design.
- Stage notes (`expect`, `check.ifWrong`) are not stripped; see N16.

**Render** (from disk with `renderLesson()`, headless Chrome, request interception, no web server):
- All five plans at 1280 and 390 px show 12 sections each, 0 script errors and no page overflow.
- Each homework link opens its stage (`#garage`, `#crew`, `#showdown`, `#formula`, `#operations`).
- The 2.3 table scrolls sideways inside its own box on a phone, as Unit 1's tables do.

## Not verified

- **Standards wording:** checked against the reviewer's knowledge of the Common Core text, not fetched. The codes exist and fit their plans.
- **The lab as a student:** not run in a browser after the class lesson. Lab fit was judged from the lab's code.
- **The lab's solver:** how its "choose each move" solver handles the "start − unknown" form. The kit solves it correctly.
- **Real classroom timing.**
- **Live Supabase suites:** not run.

## Fixes proposed (awaiting the owner's approval)

All fixes are in the private plans only. None changes the lab.

1. **B1** and the check-design findings **I1–I2**.
2. The lab-fit gaps **I3–I6**.
3. The lab echoes **I7–I8**.
4. Timing **I10–I11**.
5. Figure captions **I12**.
6. Nits **N1–N8** and **N10–N16**. N9 needs no change (it is recorded here and in the planning report).

## After the review: fixes

The owner approved all fixes on 2026-12-14 ("approve all fixes"). They were made in the private plans only; the lab was not changed.

| Finding | What changed |
|---|---|
| B1 | The 2.4 check's guidance now names the slip correctly, with a test to show it. |
| I1, I2 | New numbers in the 2.4 check; a new one-solution equation in the 2.3 check. |
| I3 | 2.1 gains a worked example and a practice item where the unknown is the amount taken away. The check guidance says when that form is right. |
| I4 | 2.4 guided example 4 now divides by a decimal below 1, with the reason the answer grows. The citation is corrected. |
| I5 | 2.5 teaches multiplying both sides by a positive, retrieves the grade formula in the warm-up, and practises both with non-lab numbers. |
| I6 | 2.5's human number line ends with an "all three at once" call and a question about it. A practice challenge checks values against three conditions. |
| I7, I8 | 2.2's repeated groups and 2.4's MTB items now use expressions and contexts not in the lab: a ramp, a bike path, chain lube. |
| I9 | No plan change (the lab's stage label belongs to the lab workflow). |
| I10 | Run versus length moved to the end of 2.4's guided practice and a practice item. "Or" moved into 2.5's human number line. |
| I11 | 2.2 has three stations at 2.5 minutes each, and two investigate questions. |
| I12 | Both figures have captions. |
| N1–N16 | All applied. N9 is recorded as a deliberate choice in 2.4's teacher notes. |

**Independent re-check:** the same reviewer re-checked the fixed file (248 assertions, 0 mismatches). It confirmed every finding resolved except N4 (one 2.1 story still had the lab's "equal pieces of a total time" shape) and one stale citation in 2.5. It also found four new issues:
- a stale "subtract $9x$" in 2.3's Teach 1 question
- two stages made too full by the fixes (2.1 Teach 2; 2.5's activity)
- figure captions containing math markup, which a screen reader would read aloud as symbols
- a repeated opening in 2.4's MTB text

All were fixed:
- 2.1 Teach 2 is now 9 minutes and its activity 8.
- One call was dropped from 2.5's human number line.
- The captions are in plain words.
- The 2.1 story is now a length of pipe.
- The citation and the 2.3 question are corrected.

### Checks after the fixes

```
node private-content/lesson-plans/alg1/checks/u2.mjs        → 310 passed, 0 failed
reviewer's own script (scratchpad)                         → checked 248, mismatches 0
node scripts/lesson-plan-overlap.mjs … dream-line-goes-pro  → No calculations shared with the lab.
node scripts/build-teacher-curriculum.mjs                   → wrote 56 files … (50 lessons)
node scripts/check-site.mjs                                 → 837/837 checks passed.
stage minutes per plan                                      → 50 50 50 50 50
render, 5 plans × 1280 and 390 px                           → 10 of 10: 12 sections, 0 errors, no overflow
privacy: answer strings in public files                     → 111 checked, 0 found
```

The decimals the overlap search still lists are coincidences, each a different item from the lab's:

| Plan | Shared decimals |
|---|---|
| 2.1 | 2.5, 6.5, 1.5, 10.5, 7.5 |
| 2.2 | 8.5, 1.5, 2.5, 7.5 |
| 2.3 | 4.5, 0.5 |
| 2.4 | 0.25, 0.3 |

### Ratings after the fixes

| # | Category | Rating |
|---|---|---|
| 1 | Mathematical accuracy | PASS |
| 2 | Evidence alignment | PASS |
| 3 | Lab fit | PASS |
| 4 | Timing | PASS |
| 5 | Curriculum | PASS |
| 6 | Sport honesty | PASS |
| 7 | Access | PASS |
| 8 | Technical and privacy | PASS |

## Sign-off (Gate Q)

Signed off by the owner on 2026-12-14: “Unit 2 plans signed off”. All five plans are set to `status: 'published'`, and the Teacher Curriculum is rebuilt. The owner uploads them with `node scripts/admin.mjs lessons-upload`.
