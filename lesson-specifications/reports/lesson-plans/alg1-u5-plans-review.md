---
course: alg1
unit: 5
stage: lesson-plans-review
status: signed-off
verdict: needs-revision (fixes applied; re-check PASS)
reviewed_on: 2026-12-14
fixes_approved: "approve all fixes, split over two nights" (2026-12-14); "approve option b and all five nits" (2026-12-15)
signed_off_by: owner
signed_off_on: 2026-12-15
sign_off_note: "Unit 5 plans signed off"
plans: private-content/lesson-plans/alg1/u5-systems-of-equations.mjs   # git-ignored
planning_report: lesson-specifications/reports/lesson-plans/alg1-u5-plans.md
lab: learning-lab/uplift/ (stages #shuttle, #fleet, #workshop, #mountain)
---

# Algebra 1 Unit 5: Systems of Equations, lesson plans review

> No answers in this file. The repository is public, and the answers live only in the private plans.

**Verdict: NEEDS REVISION.** There is no blocker, and every answer was recomputed and is correct. But seven important findings need fixing before sign-off:
- The homework instructions misdescribe the lab: the badge needs the "optional" extra practice.
- The homework minutes are above P11.
- 5.4 teaches a lab item's answer using the lab's own number, and it teaches only one direction of "which quantities are the unknowns".
- Several class lines are the same lines as lab lines.
- Three stages are over-full.
- Three teacher notes that aren't stripped give away part of an answer.

**How the review was done:**
- The reviewer was independent and did not read the planner's `checks/u5.mjs`.
- Every Uplift item was read in `logic/questions.js` (the four stages, the knowledge checks, the worked examples, the practice generators and the certification rounds), along with `uplift.js`, `logic/park.js`, `logic/workbench.js` and the shared badge rule in `dream-line-project/components/park.js`.
- The reviewer's own scripts were in the scratchpad: a math check, an equivalent-line scan, a trap-code census and a leak scan.

## 1. Ratings

| # | Category | Rating | Key evidence |
|---|---|---|---|
| 1 | Math | **PASS** | All 212 assertions match, recomputed with the kit's `lineOf`, `solve`, `value` and `Frac`. They cover every warm-up, launch, check, foundation example, guided step, activity card and answer, practice item, exit item, homework review, challenge and extension. Every find-the-mistake wrong result reproduces. One design slip is not a math error: a 5.1 card's crossing is off the printed grid (see I6). |
| 2 | Evidence alignment | **PASS** (nits N1, N6) | Each warm-up has 4 retrieval items from earlier topics, plus 2 timed minutes for the last lab's review. Each plan has two all-student whiteboard checks, each with what to do if many miss it. Examples fade model → together → try → find the mistake. Why-questions, misconceptions and a 3-item exit appear throughout. Nits: one teaching stage shows an activity card's exact system, and several answers repeat. |
| 3 | Lab fit | **NEEDS REVISION** (I1, I2, I3, I4, I5; nits N2–N5, N7) | Every trap code each stage uses is taught in that topic's plan, with one exception: 5.2 never names the `unaligned-add` distractor, though the planning report says it does (N4). Every item kind is prepared. But the homework instructions are wrong about the badge (I1), the minutes are above P11 (I2), 5.4 pre-empts a lab item (I3) and misses a lab case (I4), and nine class lines are lab lines (I5). |
| 4 | Timing | **NEEDS REVISION** (I6; nit in N6) | All four plans total 50 minutes. But 5.1's activity, and 5.4's Teach 1 and activity, hold more than their minutes allow. 5.3 Teach 2 is tight. |
| 5 | Curriculum | **PASS** (nits N11, N12) | Every course-map skill maps to an objective and is taught. All five standards codes exist and fit (checked on thecorestandards.org). Every warm-up `from` is a real earlier topic or `prior`. HSA-REI.C.5 is only partly taught. |
| 6 | Sport honesty | **PASS** (nits N10, N13) | MTB practice is 17–20% in each plan. Every price, rate and mixture is labelled made-up. No sweeping factual claims. No real brand appears as a fictional one, though one card uses a common real business name. Uplift has no research brief (it predates the workflow), so claims were checked against its spec and `park.js` notes. |
| 7 | Access | **PASS** (nits N8, N9) | Support, extension and ELL notes are concrete and topic-specific. Lab words are glossed (one citation is wrong, N3). The figure has a plain-words caption. Some non-US words remain, and one letter does two jobs. |
| 8 | Technical and privacy | **NEEDS REVISION** (I7) | Build passes and check-site passes 837/837. 0 of 124 answer strings appear in `lessons.json` or the four pages. The SQL strips every answer field the plans use. But three teacher notes that `lesson_without_answers()` does not strip give away part of an assessed answer, and unverified teacher accounts can see them (I7). |

## 2. Findings

### Blockers

None.

### Important

- **I1. All four plans: the homework instructions say the extra practice is optional, but the badge needs it.**
  - The plans' `homework.assign` says to work "up to the … badge" and calls the extra practice (the "Independent challenge") optional.
  - In the lab, the badge is only earned once that practice set is done: `earnedBadges` includes each mission's practice ids, and the badge card says "including the independent challenge".
  - 5.4 then offers the certification to "students who have all four badges". A student who skips the practice gets no badge and can't reach it.
  - **Fix:** in each `homework.assign`, name the independent challenge (2 questions) as part of the stage, and drop "optional". Re-estimate `homework.minutes` with it in (see I2).
- **I2. All four plans: the homework minutes are above P11, and the stated minutes understate the real time.**
  - `homework.minutes` is 40, 35, 40 and 45, against P11's 15–35. The planner left this as open question 1.
  - With the required practice set added (I1), each stage takes about 5 minutes more. That fits the lab's own labels (45–60 minutes a stage). Each stage has 22–27 graded items plus predictions, simulators and written responses.
  - **Judgement:** one stage is more than one night's homework. Keeping it as one night breaks P11 for three of the four topics, and leaves the minutes inaccurate.
  - **Fix (the planner's option b):** split each stage over two nights, each within 15–35 minutes. Night 1: the first activities. Night 2: the last activity, the knowledge check and the independent challenge. Give `homework.minutes` the per-night figure, and say so in `assign` and in the unit report.
  - Option (a), keeping the times, needs the owner to record an explicit exception to P11 in the unit report.
- **I3. 5.4: the foundation and Teach 1 give away a lab item's answer, using the lab's own number.**
  - These are `foundation[4]` (the "Quantity, not percentage" note), `stages[2].teach` and `homework.before[5]`.
  - They explain what a fractional catch-up time means, using exactly the lab's crew catch-up time. That sentence is the right option of the lab's Stage 4 item `cr-mean`.
  - The overlap script doesn't flag it, because the number is in prose.
  - **Fix:** teach the idea with a different half-day time that is not any lab catch-up time. Update all three places.
- **I4. 5.4: "which quantities are the unknowns" is taught in one direction only, and the lab asks the other.**
  - Teach 2 says that when a story gives prices and a total, "the unknowns are the counts, not the prices". `resources.misconceptions[4]` answers "The counts are the unknowns". `homework.before[0]` cites only count-unknown items.
  - The lab's operations challenge (`op-a-vars`) gives the counts in two orders and asks for the prices. Its trap, `var-mixup`, is choosing the counts, which is what this rule of thumb suggests.
  - **Fix:**
    - In Teach 2, say that the unknowns are whatever the story doesn't give: counts when it gives prices and a total, and prices when it gives the counts in two orders and their totals (link it to 5.3's orders or activity card 5).
    - Add a part (c) to the Teach 2 check: a two-order story, asking what $x$ and $y$ stand for.
    - Reword the misconception response to "What does the story not tell you?", and update `homework.before[0]`.
- **I5. Class lines that are the same lines as lab lines (the planning report's "none" doesn't hold).**
  - The reviewer's scan built 173 distinct lab lines, keyed by slope and intercept, from the four stages, the worked examples, the knowledge checks, every practice variant, the four certification rounds, `park.js`, `workbench.js` and the source text. It matches 9 class lines. No whole system is shared.
  - The ones that matter most:
    - **5.1 `guided[2]`** (the "try" example on two passes with the same rate): one pass is the same line as a line in the lab's Stage 1 `ty-none` and `ty-why`. That is tonight's homework, and the same kind of item with the same rate.
    - **5.2 `activity.teacher[0]` card 4** (also used in `investigate[2]`): both of its lines are lab lines. One is in the Stage 2 knowledge check (`kc-fl-1`, tonight's homework), and the other is in Stage 3 (`me-1`).
  - Single lines also shared:
    - 5.1 card 2 and 5.1 `exit[0]` (one each, with Stage 2's `kc-fl-3` and Stage 3's `me-2`)
    - 5.3 `stages[3].teach` (the parallel pair: one line is in Stage 2's `cs-sol-3`)
    - 5.2 `practice[10]` and 5.3 `resources.challenge[0]` (both use a line in `kc-fl-3`)
  - **Fix:** change the numbers in 5.1 `guided[2]` (keep the same-rate idea with a different rate and fees) and in 5.2 card 4. Preferably change the single shared lines too. Then re-run an equivalent-line scan and correct §3 of the planning report.
- **I6. Over-full stages.**
  - **5.1 activity (9 minutes; about 6 for the cards):**
    - Pairs sort 8 cards (three need rewriting first), then graph every one-solution card, which is four systems.
    - Card 8's crossing is far outside the printed grid ($-2$ to 8 on both axes), so it can't be graphed on it.
    - **Fix:** graph cards 1, 2 and 7 only. Solve card 8 by setting the costs equal (or give it its own scaled grid), and change `materials`.
  - **5.4 Teach 1 (9 minutes):**
    - It holds the routine, the parking example with the shortcut, a reminder of the same-rate and same-model cases, the catch-up example, the fractional-time idea, and a two-part check with two full word problems.
    - **Fix:** move the same-rate and same-model reminder into the warm-up's review discussion or the guided stage. Trim the check's part (a) to the break-even only.
  - **5.4 activity (about 6 minutes for the cards):**
    - Pairs write a system and a method for all five stories, then solve two.
    - **Fix:** write systems for four cards and solve card 1. Make card 3's solution the extension.
  - **5.3 Teach 2 (10 minutes) is tight, but feasible:** scale one, the one-side trap, scale both, a negative multiplier, $0 = 0$ and a false statement, and the method table, then a check with a full solve. If it runs over, move the method table to the start of the method debate, which uses it.
- **I7. Partial answers in fields the SQL doesn't strip** (`stages[].expect` and `check.ifWrong`), which unverified teacher accounts can see:
  - **5.4 `stages[2].check.ifWrong`:** the "comes back as … hours" case names the check's distance answer.
  - **5.2 `stages[5].expect`:** it states the outcome of card 5's second version, which is the answer to `activity.investigate[1]`.
  - **5.1 `stages[5].expect`:** it says card 5 is not the same line, which is the answer to `activity.investigate[0]`.
  - **Fix:** reword each without the result. For example: "If (b) comes back with the distance given as the time…"; "Card 5's second version is where pairs stall…"; "Card 5 splits the room. Ask for both intercepts."

### Nits

- **N1.** 5.1 `stages[3].teach` (Teach 2) uses exactly the system on activity card 4, and rewrites card 5's first equation. The card sort then becomes recall. Use another bracketed pair and another rewrite in Teach 2.
- **N2.** 5.1's homework launch (`stages[6].teach`) and `resources.notes[2]` say the lab's cost axis goes up in steps of 10. The strategy challenge graph (`sc-plot`) is in 15s, and the knowledge check graph is in 2s. Say "read each graph's scale; the first graphs go up in 10s".
- **N3.** 5.1 `homework.before[8]` cites "booking fee" and "pass" to the vocabulary and the homework launch. Neither has them. Add them to the launch.
- **N4.** Two 5.2 gaps:
  - The homework launch doesn't say that a fraction answer can be typed as a decimal or a fraction (the lab's `cs-sol-3`).
  - The planning report says 5.2's misconceptions name `unaligned-add`, but they don't. Add a line ("adding the equations as they are: nothing cancels"), or correct the report.
- **N5.** 5.4 `homework.before[7]` cites "Teach 2, activity" for checking a claimed answer in both conditions. Neither 5.4 stage does it; it was taught in 5.2. Add a claimed mix to Teach 2, or cite 5.2 as retrieval.
- **N6.** Repeated answers:
  - In 5.4, the catch-up foundation example, `guided[1]` (the same head start and the same closing speed) and `exit[1]` all have the same answer. Students can pattern-match it.
  - In 5.3, the same solution pair (or its swap) is the answer to about ten items.
  - In 5.2, `exit[0]`'s answer is the pair shown in `activity.investigate[2]`. This goes away if card 4 changes (I5).
  - Vary the numbers.
- **N7.** The planning report's §3 statement that no class line is a lab line, and its statement on `unaligned-add`, need correcting after the fixes (I5, N4).
- **N8.** Non-US words:
  - "practises": 5.1 and 5.4 `activity.connection`
  - "hire": 5.1 card 8, `investigate[1]`, `answers[1]`, `practice[7]`. US English, like the lab, says "rent" or "rental".
  - "brackets": 5.1 `foundation[5]`, `homework.before[5]`
  - "cancelled/cancelling" is acceptable US spelling, but "canceled" is more common.
- **N9.** Letter clash: 5.3 `guided[0]` and `practice[8]` use $t$ for a trail speed or a trail ride's time, in problems measured in hours. Elsewhere in the unit, $t$ is time. Use another letter for the trail.
- **N10.** 5.4 `activity.teacher[3]` card 2: only "Print Co." is labelled fictional. "Quick Print" is a common real business name. Rename it, and label both shops fictional.
- **N11.** 5.3 cites HSA-REI.C.5. The foundation shows that adding gives a true equation, but not that the new system has the same solutions; only `resources.extend[0]` asks why. Add one sentence to Teach 1: the step can be undone by subtracting back, so no solution is gained or lost.
- **N12.** 5.2 `resources.challenge[0]` needs factoring a quadratic, which is Unit 7. Add "guess and check" as a route, or replace it.
- **N13.** 5.4 `mtb.assumptions` hedges the sports-drink numbers well. But the made-up strengths are far from any real drink. Consider calling them "concentrate" or "juice" mixes, as the launch does, so no number reads as drink advice.

## 3. Lab fit, stage by stage

| Stage | Lab lesson (graded items) | Trap codes used | Taught in class | Gaps |
|---|---|---|---|---|
| 1 #shuttle | 23 + 2 practice: cost expressions in $r$, two line plots, a crossing to place, solve, interpret, one/none/infinite (one written with brackets), a strategy challenge, a knowledge check (graph read, standard form, sessions) | rate-fee-swap, swap-xy, no-interpret, always-solution, slope-compare, none-vs-infinite, arithmetic | All, in 5.1's notation (input first, the cost box in $r$, two-point plotting) | I1, I2, I5, N2, N3 |
| 2 #fleet | 22 + 2: count and revenue equations, isolate, choose the substitution (no-parens trap), distribute, solve, verify, one-condition fleet, fractional fleet, choose the variable, a fraction solution, a fleet challenge, a knowledge check | var-mixup, isolate-error, no-parens, sign, arithmetic, swap-xy, one-equation, no-verify, fractional-count, inefficient-choice, unaligned-add | All except unaligned-add, which is named only in 5.3 (a minor distractor) | I1, I5, N4 |
| 3 #workshop | 24 + 2: invoice equations, subtract, both prices, verify, add fails, multipliers (one negative), scale every term, method for four systems (one placed on a graph), a knowledge check | var-mixup, unaligned-add, sign-subtract, one-side-scale, sign, arithmetic, swap-xy, one-equation, inefficient-choice, always-solution | All | I1, I2 |
| 4 #mountain | 27 + 2: soil mixture (total, clay quantity, clay equation, solve, percentage check, a second mix), crew catch-up (expressions, time, distance, meaning, mph), break-even (including same rate and same model), operations challenge (unknowns, method, count and revenue, crews, a claimed mix), a knowledge check | quantity-concentration, var-mixup, rate-time, swap-xy, arithmetic, no-interpret, always-solution, none-vs-infinite, inefficient-choice, one-equation, no-verify | All except prices as the unknowns | I1, I2, I3, I4, N5 |

The certification uses the same codes, plus `one-side-scale`, `slope-compare` and `rate-fee-swap`, all taught.

## 4. Category 8 evidence

| Check | Result |
|---|---|
| `node scripts/build-teacher-curriculum.mjs` | wrote 60 files and `private-content/build/teacher-lessons.json` (54 lessons) |
| `node scripts/check-site.mjs` | 837/837 checks passed |
| `node scripts/lesson-plan-overlap.mjs … uplift` | "No calculations shared with the lab." Decimals flagged: 5.2: 4.5. 5.3: 0.5 and 2.5. 5.4: 0.5, 5.5, 1.2, 0.4 and 3.5. Each was read in context and is a coincidence. The text search misses I3 and I5. |
| Reviewer's math script | 212 passed. Its only failure was the deliberate grid-fit assertion behind I6. |
| Equivalent-line scan | 9 class lines equal a lab line (I5); 0 whole systems shared. Controls pass. Letter-swapped-only matches are listed separately and are different lines. |
| SQL `lesson_without_answers()` | Strips `warmup[].a`, `stages[].check.a`, `guided[].steps` and `answer`, `practice[].a`, `exit[].a` and `why`, `activity.answers`, `homework.review[].a` and `resources.challenge[].a`: every answer field the plans use. No `work` field is used. It does not strip `teach`, `expect`, `ifWrong`, `investigate` or `foundation` (I7). |
| Answer leak search | 124 answer strings, 0 found in `lessons.json` or the four pages |
| Stripped-lesson simulation (solution pairs) | One pair is left, in a 5.2 investigate question, where it is part of the question (N6) |
| Planning report | No answers, other than the generic form "$y = mx + b$" |
| Git | `private-content/` is ignored. Nothing staged. |

## 5. What wasn't verified

- **Rendering:** not repeated by this reviewer. The planner rendered 8 of 8 from disk.
- **The lab's live interface:** not run. It was read in code. The badge rule (I1) was read in `earnedBadges` and the badge card text.
- **Research brief:** Uplift has none. Real-world claims were checked against its spec and the lab's data notes. The plans make no factual claims beyond labelled made-up numbers.
- **Standards:** the wording was read from thecorestandards.org through a page summary, not verbatim.
- **Timing:** judged from the content, not from a delivered lesson.

## 6. Proposed fixes (awaiting the owner's approval)

All fixes go in the private plans only, apart from I1 and I2's note in the unit report and N7. After the fixes:
- rebuild
- re-run the reviewer's math script (or `checks/u5.mjs`), the overlap search and an equivalent-line scan
- re-run the leak search and the stripped-lesson simulation
- render, and append the results here

1. **I1–I7:** as written in §2. I2 needs the owner to choose: split each stage over two nights (recommended), or record an exception to P11.
2. **Nits N1–N13:** as written.

## 7. Fixes applied (2026-12-14)

The owner approved every fix on 2026-12-14: "approve all fixes, split over two nights". All were made in the private plans. Each change is described by its location only (no answers).

| Finding | What changed |
|---|---|
| I1, I2 | All four `homework.assign` texts now set the stage over two nights, with each night's stopping point named, and say the badge needs every part, including the independent challenge. `homework.minutes` is the per-night time: 25, 25, 25 and 30. Each homework launch tells students where night 1 stops. Every follow-up says both review questions come from night 1. |
| I3 | 5.4: the foundation note, Teach 1 and `homework.before` now use a different non-whole time, not the lab's. |
| I4 | 5.4 Teach 2 teaches "the unknowns are what the story doesn't give" in both directions (counts or prices). Its check gains a part (c), where the counts are given and the prices are unknown, with an `ifWrong` line. The misconception row and `homework.before` are updated to match. |
| I5 | Every class line the review's scan found shared with the lab was changed: 5.1 guided example 3, card 2 and exit 1; 5.2 card 4 (with its investigate question and answer) and a practice item; 5.3 Teach 2's no-solution example and a challenge. Two lines introduced while fixing were found and changed too (5.1 exit 1; 5.2 practice), as was one wrong-answer example in a 5.1 misconception. |
| I6 | 5.1 activity: three cards are graphed, and card 8 is solved algebraically (its crossing is off the printed grid). 5.4 Teach 1: the same-rate and same-model reminder moved to the guided-practice stage, and check (a) lost its comparison part. 5.4 activity: systems for four cards, one solved, and card 3 is an extension. |
| I7 | The three hints were reworded so they no longer give part of an answer: 5.4 Teach 1 `ifWrong`, and the 5.2 and 5.1 activity `expect`. |
| N1 | 5.1 Teach 2 uses its own same-line pair and rewrite, not the activity's. |
| N2 | 5.1: "read each graph's scale" in the launch and in the notes. |
| N3 | 5.1 homework launch glosses "booking fee" and "pass". |
| N4 | 5.2 launch: fraction or decimal answers. 5.2 misconceptions: adding unmatched equations. |
| N5 | 5.4 Teach 2 ends with a claimed mix to check against both conditions; `homework.before` cites it. |
| N6 | 5.4 guided example 2 and exit 2 have new head starts and times. 5.3 together, activity C, exit 1, Kim's example and try example 3 have new solutions. |
| N7 | The planner's unit report is corrected: the two-night homework, the badge rule, the split points, the `unaligned-add` line, the line-scan claim, and open question 1 (resolved). |
| N8 | "practises" is now "practices"; "hire" is "rental"; "brackets" is "parentheses". |
| N9 | 5.3 guided example 1 and practice 9 use $w$ for the trail quantity. |
| N10 | Card 2's shops are "fictional Print Shop A" and "fictional Print Shop B". |
| N11 | 5.3 Teach 1 says why elimination is safe: adding gives a true equation, and subtracting back undoes it. |
| N12 | 5.2 challenge 1 allows guess and check, or factoring if students have met it. |
| N13 | 5.4 `mtb.assumptions` calls the strengths classroom numbers for a concentrate mix, not advice. |

**Checks after the fixes** (`export PATH=~/.nvm/versions/node/v20.20.2/bin:$PATH`):

```
$ node private-content/lesson-plans/alg1/checks/u5.mjs
216 passed, 0 failed

$ node scripts/build-teacher-curriculum.mjs
wrote 60 files and private-content/build/teacher-lessons.json (54 lessons). Upload with: node scripts/admin.mjs lessons-upload

$ node scripts/check-site.mjs
837/837 checks passed.

$ node scripts/lesson-plan-overlap.mjs private-content/lesson-plans/alg1/u5-systems-of-equations.mjs uplift
No calculations shared with the lab.
```

The overlap search's decimal matches are the same coincidences listed in §4. One shared calculation came in with the new Kim example; its check was reworded.

**The review's own scripts, re-run:**
- `lines.mjs` (equivalent lines): no class line is the same as a lab line. Its only remaining hits are the words "if $A = B$ and $C = D$" in the 5.3 foundation, and $y + z$ taken out of the three-variable extension $x + y + z$. Neither is a line. The 12 letter-swapped pairs are different lines.
- `math.mjs`: 212 passed. The one failure is the deliberate card-8 grid test; card 8 is no longer graphed.
- Leak scans: 0 of 124 full answer strings appear in `lessons.json` or the four pages. The pair left after stripping in 5.2 is the pair the investigate question asks students to check, which is by design. The planner's scans find 0 of 176 answer strings in the public output, and 0 left outside answer fields after simulating `lesson_without_answers()`.
- Render: 8 of 8 renders (4 plans at 1280 px and 390 px) have 0 errors, no overflow and no clipped elements.

Awaiting an independent re-check, then the owner's sign-off (Gate Q).

## 8. Independent re-check (2026-12-14)

The same reviewer re-checked every fix with its own scripts. It changed no files except this report.

### What was re-run

| Check | Result |
|---|---|
| Reviewer's math script, updated for every changed number | 221 passed, 0 failed. Every new or changed answer was recomputed with the kit: the 5.1 cards, guided example 3, Teach 2 pairs and exit item; the 5.2 card 4 and its investigate question, and a practice item; the 5.3 Teach 2 false-statement pair, the together and try examples, Kim's slip, activity C, an exit item, the extension and a challenge; the 5.4 Teach 2 check part (c) and its claimed mix, guided example 2 and an exit item. The three graphed 5.1 cards now cross on the printed grid. |
| Equivalent-line scan (173 lab lines) | 0 class lines equal a lab line (9 before). The only hits left are scan artifacts: the letters in the 5.3 foundation's "if $A = B$ …" and part of the three-variable extension. Controls pass. |
| Leak scan | 0 of 124 answer strings in `lessons.json` or the four pages. The one solution pair left after stripping is part of a 5.2 investigate question, by design. |
| Teacher notes not stripped (`teach`, `expect`, `ifWrong`, `investigate`) | Read again: none now gives part of an assessed answer. |
| `node scripts/build-teacher-curriculum.mjs` | wrote 60 files (54 lessons) |
| `node scripts/check-site.mjs` | 837/837 |
| `node scripts/lesson-plan-overlap.mjs … uplift` | "No calculations shared with the lab." The decimal coincidences are unchanged from §4. |
| Two-night split points against the lab's order in `uplift.js` | Every split falls between activities in the lab's order. Every review question comes from night 1. One description misplaces a tool (NEW-2). |
| Render | Not repeated: the coordinator's 8/8 is in §7. |

### The original findings

I1–I7 and N1–N13 are all **resolved**:
- **I1, I2:** the badge rule is stated, and each night is 25–30 minutes.
- **I3:** a non-lab time is used.
- **I4:** both directions are taught, with a check part.
- **I5:** no shared lines.
- **I6:** the 5.1 activity and 5.4 Teach 1 and activity are trimmed.
- **I7:** the hints are reworded.

N6 is resolved, with one small knock-on effect (NEW-5).

### New findings

- **NEW-1 (important). The two nights of homework don't say how they fit the lesson schedule.**
  - Each plan's warm-up uses night-1 review questions in the next lesson. That assumes the next lesson comes the day after night 1.
  - If lessons are daily, night 2 of one stage falls on the same night as night 1 of the next stage. That is 50–55 minutes a night, which breaks P11 again.
  - Neither the plans (`homework.assign`) nor the unit report (§1) say how the nights fit the lessons.
  - **Fix (owner's choice):**
    - (a) Schedule the lessons every other day, so night 2 falls on a day with no lesson.
    - (b) Keep daily lessons, set only night 1 after each lesson, and give the four night-2 parts their own homework slots after 5.4 (for example a unit review day).
  - Write the choice into each `homework.assign` and the unit report.
- **NEW-2 (nit). 5.2 `homework.assign`** puts the substitution workbench in night 2 ("choosing what to substitute (with the substitution workbench)"). In the lab, the workbench is at the end of Activity 2, which is night 1. **Fix:** drop the parenthesis, or say the workbench comes in night 1.
- **NEW-3 (nit). 5.1 `homework.assign`:** "through the solution classifier and the written 'why'" is ambiguous. The lab's written response comes before the classifier (Activity 3, then Activity 4). **Fix:** name the stopping point by the lab's heading: "through Activity 4, One solution, no solution, infinitely many".
- **NEW-4 (nit). 5.4 timing has moved, not shrunk.**
  - Teach 2 (10 minutes) now also teaches the unknowns both ways and a claimed-mix test, and its check has three parts.
  - The guided stage (8 minutes) gained the special-case recall.
  - Teach 1 is now lighter.
  - **Fix:** move a minute from Teach 1 to Teach 2 (9/10 → 8/11), or move the claimed-mix test into the activity's discussion.
  - The 5.1 homework launch, about 2 minutes after the exit ticket, now holds a lot. Its booking-fee and pass gloss could go into Teach 1's plan talk.
- **NEW-5 (nit). 5.4 repeated answer.** The new `exit[1]` has the same catch-up time as Teach 1's check (b) and `resources.challenge[1]`. **Fix:** change the exit item's speeds so its time differs.
- **NEW-6 (nit). 5.4 `guided[1]`** now has a rider catch-up with the same head start as the lab's fire-road rider item (`cr-mph`), in other units and at other speeds. It is not the same line. **Fix:** change the head start if the owner wants no echo.

### Ratings after the fixes

| # | Category | Rating |
|---|---|---|
| 1 | Math | **PASS** |
| 2 | Evidence alignment | **PASS** |
| 3 | Lab fit | **NEEDS REVISION** (NEW-1; nits NEW-2, NEW-3, NEW-6) |
| 4 | Timing | **PASS** (nits NEW-4, NEW-5) |
| 5 | Curriculum | **PASS** |
| 6 | Sport honesty | **PASS** |
| 7 | Access | **PASS** |
| 8 | Technical and privacy | **PASS** |

**Verdict after the re-check: NEEDS REVISION.** This is only because of NEW-1, the two-night schedule. Once the owner chooses the schedule and it is written into the plans and the unit report, the unit rates **PASS**.

## 9. Re-check fixes applied (2026-12-15)

The owner approved them on 2026-12-15: "approve option b and all five nits".

| Finding | What changed |
|---|---|
| NEW-1 | Option (b). Lessons stay daily, and only night 1 follows each lesson. After 5.4 and its night 1, the four night-2 parts follow as spaced review, one a night, Stages 1 to 4 in order. Each `assign` says which review night (1 to 4) its night 2 is. Each homework launch tells students that night 2 comes later. 5.4's follow-up tells the teacher to set the four parts. The unit report §1 states the schedule. |
| NEW-2 | 5.2 `assign`: the workbench is no longer placed in night 2. |
| NEW-3 | 5.1 `assign`: night 1 ends at the lab's own activity title (Activity 4, "One solution, no solution, infinitely many"). |
| NEW-4 | 5.4: Teach 1 is now 8 minutes and Teach 2 is 11; the total is still 50. 5.1: the "booking fee" and "pass" glosses moved from the homework launch into Teach 1, and `homework.before` cites Teach 1. |
| NEW-5 | 5.4 `exit[1]` has a new head start and speeds, and an answer not used elsewhere in the lesson. |
| NEW-6 | 5.4 `guided[1]` has a new head start and speeds, which no longer echo the lab's fire-road rider. |

**Checks after these fixes:**

```
$ node private-content/lesson-plans/alg1/checks/u5.mjs
216 passed, 0 failed

$ node scripts/build-teacher-curriculum.mjs
wrote 60 files and private-content/build/teacher-lessons.json (54 lessons). Upload with: node scripts/admin.mjs lessons-upload

$ node scripts/check-site.mjs
837/837 checks passed.

$ node scripts/lesson-plan-overlap.mjs private-content/lesson-plans/alg1/u5-systems-of-equations.mjs uplift
No calculations shared with the lab.
```

| Further check | Result |
|---|---|
| `lines.mjs` | No class line is the same as a lab line. The only remaining hits are the same two scan artifacts as in §8. |
| The planner's equivalent-line scan | The new lines are clear. |
| Leak scans | 0 of 176 answer strings in the public output. |
| Simulated stripping by `lesson_without_answers()` | 0 answer strings left. |
| Renders | 8 of 8 with 0 errors. |

With NEW-1 decided and written in, §8 rates every category PASS. Awaiting the owner's sign-off (Gate Q).

## 10. Sign-off (Gate Q)

The owner signed off on 2026-12-15: "Unit 5 plans signed off". All four plans were set to `status: 'published'`. The checks were re-run: `checks/u5.mjs` 216 passed, 0 failed; the build wrote 54 lessons; check-site passed 837/837. The owner runs `node scripts/admin.mjs lessons-upload`.
