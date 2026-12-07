---
slug: uplift
sport: mtb
stage: spec
status: approved
approved_by: owner
approved_on: 2026-12-06
approval_note: "Approved in chat: “I approve the Uplift addendum, (a), corrected times”"
previous: lesson-specifications/approved/algebra-1/UPLIFT.md
review: lesson-specifications/reports/uplift-review.md (findings F2, F3, F4 and F7)
---

# Spec addendum 1: Uplift, aligned with the teaching framework

**Algebra 1 · Unit 5: Systems of Equations** · lab `learning-lab/uplift/` (id `uplift`)

> **What this is.** Uplift was specified and built before `curriculum/teaching-framework.md` existed. Its 2026-12-06 review found four gaps that need spec changes:
> - **F2:** no learning objectives at the start of each stage.
> - **F3:** no knowledge check in any stage.
> - **F4:** no worked example before practice in any stage.
> - **F7:** the time estimates are far too short.
>
> This addendum **adds to** the approved spec (`UPLIFT.md`); it doesn't replace it. Everything not mentioned here stays as specified and built, including the review's build fixes applied on 2026-12-06 (listed at the end).
>
> **What's being added:**
> 1. **Objectives at the start of each stage** (framework §3 step 1): one per skill, 12 in all.
> 2. **A worked example in each stage** (§3 step 4), revealed after the stage's existing prediction, with new numbers.
> 3. **A knowledge check in each stage** (§3 step 7): one question per objective, so 3 per stage and 12 in all.
> 4. **Realistic times**, using the course rule from the Algebra 1 review.
>
> Every stage already has a prediction and independent practice, so neither is added. It follows the Map the Line addendum (approved 2026-12-05) in shape and wording.
>
> **No new real-world claims.** Every scenario is a plain hypothetical in the lab's fictional park, with fictional numbers. Every number below was computed with the lab's `systems.js` and the kit's checkers (A10).

---

# PART A: EDUCATIONAL CONTENT

## A2. Learning objectives, shown at the start of each stage

Each stage opens (after its mission text, before Activity 1) with "In this stage you will:" and one objective per skill of its topic. The skill ids come from the course map (`curriculum/course-map/algebra-1.md`, Unit 5). The wording is student-facing and follows the spec's §4.

| Stage | Skill id | Objective (student-facing) |
|---|---|---|
| 1 · The Uplift Showdown | `solve-by-graphing` | Solve a system of two equations by graphing them and finding where they cross |
| | `number-of-solutions` | Tell whether a system has one solution, no solution or infinitely many |
| | `interpret-intersection` | Explain what the point where two lines cross means in the situation |
| 2 · Build the Rental Fleet | `solve-by-substitution` | Solve a system by substitution, using parentheses when you substitute an expression |
| | `choose-variable` | Choose the variable that is quickest to isolate |
| | `check-system-solution` | Check a solution in both equations |
| 3 · Stock the Workshop | `solve-by-elimination` | Solve a system by adding or subtracting the equations to eliminate a variable |
| | `scale-equations` | Multiply every term of an equation to line up the coefficients |
| | `choose-method` | Choose between graphing, substitution and elimination |
| 4 · Run the Mountain | `model-with-systems` | Write a system of equations from a situation |
| | `break-even` | Solve break-even and comparison problems |
| | `mixture-and-rate` | Solve mixture and rate problems |

## A6. Teaching sequence: what changes in each stage

The order inside every stage becomes:

> mission → **objectives (new)** → the spec's activities, with the existing prediction followed by **a worked example (new)** → **knowledge check (new)** → independent challenge (existing) → badge

### Worked examples (new; shown in the prediction's reveal)

Each worked example sits inside the reveal of the stage's existing prediction, before the questions that follow it. The student commits to a prediction, sees the method modelled once on **different numbers**, then does the activity's own system. The numbers aren't used anywhere else in the lab.

Each one has a title, numbered steps, and a closing line that says what the answer means.

**Stage 1, after the "Where will the lines cross?" prediction (Activity 2).**
*Worked example: graphing two shuttle passes.* Fictional Pass P costs $20 plus $5 a ride. Pass Q costs $8 plus $8 a ride.
1. Write each plan as an equation: P: C = 20 + 5r. Q: C = 8 + 8r.
2. Make a table: at 0 rides, $20 and $8. At 2 rides, $30 and $24. At 4 rides, $40 and $40. At 6 rides, $50 and $56.
3. Graph both lines. They cross at (4, 40).
4. Check in both equations: 20 + 5(4) = 40 ✓ and 8 + 8(4) = 40 ✓.
5. Interpret: at 4 rides both passes cost $40. Below 4 rides Q is cheaper; above 4, P is cheaper.

Closing line: "The crossing point is the break-even: the ride count where the two plans cost the same."

**Stage 2, after the "Which fleet hits both targets?" prediction (Activity 1).**
*Worked example: the kids' bike corner.* A fictional corner of the shop rents 14 kids' bikes: x at $25 a day and y at $15 a day, for $290 a day when all are out.
1. The system: x + y = 14 and 25x + 15y = 290.
2. Isolate the easier variable. y has a coefficient of 1 in the first equation: y = 14 − x.
3. Substitute, **with parentheses**: 25x + 15(14 − x) = 290.
4. Distribute and solve: 25x + 210 − 15x = 290, so 10x + 210 = 290, 10x = 80 and x = 8.
5. Back-substitute: y = 14 − 8 = 6.
6. Check both conditions: 8 + 6 = 14 ✓, and 25(8) + 15(6) = 200 + 90 = 290 ✓.

Closing line: "8 bikes at $25 and 6 at $15. Without the parentheses, 15 × 14 − x would give 24x = 80: not a whole number of bikes."

**Stage 3, after the "Which variable is easiest to eliminate?" prediction (Activity 2).**
*Worked example: scaling to eliminate.* Two fictional parts invoices: 3 tool kits and 4 cable sets cost $47; 5 tool kits and 2 cable sets cost $41.
1. The system: 3x + 4y = 47 and 5x + 2y = 41.
2. Neither variable lines up yet. Multiply **every term** of the second equation by 2: 10x + 4y = 82.
3. Now the y terms match. Subtract the first equation: (10x + 4y) − (3x + 4y) = 82 − 47, so 7x = 35 and x = 5.
4. Back-substitute: 3(5) + 4y = 47, so 4y = 32 and y = 8.
5. Check the other invoice: 5(5) + 2(8) = 25 + 16 = 41 ✓.

Closing line: "A tool kit is $5 and a cable set is $8. Scaling only the left side (10x + 4y = 41) would break the equation."

**Stage 4, after the "How much of each stockpile?" prediction (Activity 1).**
*Worked example: a smaller soil order.* The crew needs 12 yd³ at 65% clay, from a fictional Stockpile A at 80% clay and Stockpile B at 60% clay.
1. Let x = yd³ from A and y = yd³ from B.
2. Volume: x + y = 12.
3. Clay: 0.80x + 0.60y = 0.65 × 12 = 7.8.
4. Substitute y = 12 − x: 0.80x + 0.60(12 − x) = 7.8, so 0.20x + 7.2 = 7.8, 0.20x = 0.6 and x = 3.
5. Back-substitute: y = 12 − 3 = 9.
6. Check the clay: 0.80(3) + 0.60(9) = 2.4 + 5.4 = 7.8 ✓.

Closing line: "3 yd³ from A and 9 yd³ from B. The target, 65%, is closer to B's 60%, so most of the mix comes from B."

Stage 4's second prediction (the crew race) keeps its reveal as it is. The rate method is practised in the knowledge check (`kc-mt-3`).

### Knowledge checks (new)

| Stage | Knowledge check | Then |
|---|---|---|
| 1 | `kc-sh-1` to `kc-sh-3` | "More shuttle packages" (existing) |
| 2 | `kc-fl-1` to `kc-fl-3` | "More fleets" (existing) |
| 3 | `kc-ws-1` to `kc-ws-3` | "More service orders" (existing) |
| 4 | `kc-mt-1` to `kc-mt-3` | "More operations" (existing) |

**The knowledge-check card:**
- the kicker "Knowledge check" and the title "Check your understanding"
- the line "A few questions on this stage's objectives. Hints are there if you need them."
- one question per objective, in the order of A2, each labelled "Question n of 3"

The questions are new, not repeats of the activities: no system, plan or crew in them is used anywhere else in the lab.

**Completion:** a stage's badge needs every activity question, the knowledge check and the current practice sheet. See "Owner decisions" for students who earned a badge before this change.

## A7. New questions

The same rules apply as for every existing question:
- three progressive hints
- a worked solution, offered after two tries or all three hints
- traps named with the lab's existing misconception codes, so no new codes are needed
- levels: beginner, intermediate or advanced

All numbers are fictional classroom values. Choice options are shuffled by the lab's existing `arrange()`.

| ID | Level | Type | Prompt | Answer | Hints (1 → 3) | Solution | Traps (→ code → feedback) |
|---|---|---|---|---|---|---|---|
| `kc-sh-1` | beginner | fields (x, y), with both lines graphed | The graph shows y = x + 5 and y = −2x + 14. Where do they cross? | (3, 8) | Find the point on both lines. · Try x = 3 in each. · 3 + 5 and −6 + 14. | They cross at (3, 8): 3 + 5 = 8 ✓ and −2(3) + 14 = 8 ✓. | (8, 3) → `swap-xy` → "Those are the right numbers in the wrong places: x first, then y." |
| `kc-sh-2` | intermediate | choice | y = −3x + 5 and 6x + 2y = 10. How many solutions? | Infinitely many: they're the same line | Rewrite the second in y = form. · 2y = −6x + 10. · y = −3x + 5. | Dividing 6x + 2y = 10 by 2 and rearranging gives y = −3x + 5: the same line, so every point on it is a solution. | "None: they're parallel" → `none-vs-infinite` → "Same slope **and** same intercept: the same line, not parallel ones." · "Exactly one" → `always-solution` → "Equivalent equations share every point." |
| `kc-sh-3` | intermediate | choice | Two fictional pump-track session passes are graphed with sessions (x) across and total cost in dollars (y) up. The lines cross at (9, 72). What does that point mean? | After 9 sessions, both passes cost $72 | Which axis is sessions? · x = 9, y = 72. · Read it as a sentence. | x is sessions and y is cost: at 9 sessions, both passes cost $72. (Pass A: $27 + $5 a session; Pass B: $8 a session; 27 + 45 = 72 = 8 × 9.) | "After 72 sessions, both cost $9" → `swap-xy` → "x is the sessions: 9 sessions, $72." · "Each session costs $9 on both passes" → `no-interpret` → "The point is a total cost at one session count, not a price per session." · "The passes cost $72 for any number of sessions" → `no-interpret` → "They're equal only at 9 sessions." |
| `kc-fl-1` | intermediate | fields (x, y) | Solve by substitution: y = 2x − 1 and 3x + 2y = 33. | (5, 9) | y is already isolated. · 3x + 2(2x − 1) = 33. · 7x − 2 = 33. | 3x + 2(2x − 1) = 33 → 7x − 2 = 33 → 7x = 35 → x = 5; y = 2(5) − 1 = 9. Check: 15 + 18 = 33 ✓. | (9, 5) → `swap-xy` |
| `kc-fl-2` | intermediate | choice | 4x + 3y = 22 and x − 2y = −11. Which variable is quickest to isolate? | x in the second equation | Look for a coefficient of 1. · In x − 2y = −11, x has coefficient 1. · x = 2y − 11. | x = 2y − 11, so 4(2y − 11) + 3y = 22 → 11y = 66 → y = 6 and x = 1. Isolating x avoids fractions. | "y in the first equation" → `inefficient-choice` → "y = (22 − 4x)/3 brings in fractions." · "x in the first equation" → `inefficient-choice` → "x = (22 − 3y)/4 brings in fractions; the second equation has x on its own." |
| `kc-fl-3` | advanced | choice | Is (4, 3) a solution of 2x + y = 11 and x − y = 2? | No: it fits the first equation but not the second | Test the first equation. · 2(4) + 3 = 11 ✓. · Now test the second: 4 − 3. | 2(4) + 3 = 11 ✓, but 4 − 3 = 1, not 2. A solution must make both true, so (4, 3) isn't one. | "Yes: 2(4) + 3 = 11" → `one-equation` → "That's only the first equation: check the second too." · "No: it fits neither equation" → `no-verify` → "Check the first again: 8 + 3 = 11 ✓." |
| `kc-ws-1` | beginner | fields (x, y) | Solve by elimination: 5x + 2y = 31 and 3x − 2y = 9. | (5, 3) | The y terms are +2y and −2y. · Add the equations. · 8x = 40. | Add: 8x = 40, x = 5. Then 5(5) + 2y = 31, 2y = 6, y = 3. Check: 15 − 6 = 9 ✓. | (3, 5) → `swap-xy` |
| `kc-ws-2` | intermediate | choice | To eliminate y from 2x + 3y = 19 and 5x − y = 5, what should you do first? | Multiply every term of the second equation by 3, then add | Compare 3y and −y. · −y × 3 = −3y. · +3y and −3y cancel when you add. | 15x − 3y = 15; adding gives 17x = 34, so x = 2 and y = 5. | "Multiply only the left side of the second by 3" → `one-side-scale` → "Multiply every term, including the 5." · "Add the equations as they are" → `unaligned-add` → "3y + (−y) = 2y: y isn't eliminated yet." · "Multiply the second by 3, then subtract" → `sign-subtract` → "3y − (−3y) = 6y: subtracting doubles y. Add instead." |
| `kc-ws-3` | intermediate | choice | y = 4x − 3 and 2x + 5y = 73. Which method is most efficient? | Substitution: y is already isolated | Is a variable already on its own? · y = 4x − 3. · Substitute it straight in. | 2x + 5(4x − 3) = 73 → 22x = 88 → x = 4, y = 13. | "Elimination: the coefficients already match" → `unaligned-add` → "The y coefficients are 1 and 5: they don't match." · "Graphing: read it off the graph" → `inefficient-choice` → "(4, 13) is hard to read exactly, and y is already isolated." |
| `kc-mt-1` | intermediate | choice | A fictional shuttle carries 40 riders one day: x on day tickets at $18 and y on youth tickets at $12, for $624 in all. Which system? | x + y = 40 and 18x + 12y = 624 | One equation counts riders. · One counts dollars. · Match each price to its ticket. | Riders: x + y = 40. Dollars: 18x + 12y = 624. (24 day and 16 youth tickets: 432 + 192 = 624.) | "x + y = 624 and 18x + 12y = 40" → `var-mixup` → "The count equation totals riders; the money equation totals dollars." · "18x + 12y = 624" → `one-equation` → "Two unknowns need two equations." · "x + y = 40 and 12x + 18y = 624" → `var-mixup` → "x is the day tickets, at $18." |
| `kc-mt-2` | intermediate | fields (washes r, cost C) | Fictional bike-wash plans: Plan A costs $30 + $4 a wash; Plan B costs $6 + $7 a wash. When do they cost the same, and how much? | r = 8 washes, C = $62 | Set the costs equal. · 30 + 4r = 6 + 7r. · 24 = 3r. | 30 + 4r = 6 + 7r → 24 = 3r → r = 8; C = 30 + 32 = $62. | r = 62 → `swap-xy` · r = 24 → `rate-time` → "24 is the difference in fees: divide by the difference in rates." · r = 3 → `rate-time` → "3 is the difference in rates: divide 24 by it." · C = 8 → `swap-xy` |
| `kc-mt-3` | advanced | number (days) | Fictional Crew A has 280 ft of trail built and adds 60 ft a day. Crew B starts at 0 and builds 100 ft a day. After how many days does Crew B catch up? | 7 | 280 + 60t = 100t. · 280 = 40t. · Divide. | 280 = 40t, so t = 7 days. Both are at 700 ft. | 700 → `rate-time` → "That's the distance; the question asks for days." · 40 → `rate-time` → "That's how fast B gains. Divide the head start by it." · 2.8 → `rate-time` → "Divide 280 by the gain per day, 40, not by 100." |

## A9. Assessment and mastery

- **The certification:** unchanged. 10 questions, 4 rounds, **8 of 10 right on the first try** (hints allowed): the review's F1 fix, already built.
- **Mastery:** a stage counts as complete when every question in it is answered, including the knowledge check and the current practice sheet. The new ids feed the report's accuracy-by-topic table through their ideas.

## A9a. Time estimates (F7)

**The course rule** (Algebra 1 review, 2026-12-06): about **1.5 min per graded question** (counting one practice sheet), plus **1 min per 150 words** of reading, plus **2 min per interactive**, rounded to 5 min.

| Stage | Graded (incl. 3 new) | Practice sheet | Words (incl. ~300 new) | Interactives | Rule | Shown |
|---|---|---|---|---|---|---|
| 1 · The Uplift Showdown | 23 | 2 | ~1,435 | 3 (pricing graph, plan explorer, classifier) | 37.5 + 9.6 + 6 = 53 | **about 50–55 min** |
| 2 · Build the Rental Fleet | 22 | 2 | ~1,160 | 2 (fleet builder, substitution workbench) | 36 + 7.7 + 4 = 48 | **about 45–50 min** |
| 3 · Stock the Workshop | 24 | 2 | ~1,330 | 2 (invoices, scaler) | 39 + 8.9 + 4 = 52 | **about 50–55 min** |
| 4 · Run the Mountain | 27 | 2 | ~1,350 | 2 (mix station, crew simulator) | 43.5 + 9 + 4 = 56.5 | **about 55–60 min** |
| Certification and Command Center | 10 | | | 1 | 15 + about 5 | about 20 min |

**The opening:** "about 4 hours, over several sessions" (was "40–55 minutes"). The total is about 230 minutes.

**Correction to the review.** The review's F7 estimate (35–40 min per stage, about 3 hours) counted only the 15, 19, 18 and 14 questions visible before each prediction is made. Counting every graded question, including those that unlock after a prediction, gives the figures above. The rule is unchanged; only the count is corrected.

## A10. Answer keys (verified)

Every value in this addendum was computed by a Node script, `addendum-keys.mjs`. It's kept in the session scratchpad and will be folded into `scripts/test-uplift.mjs` at build time. It uses:
- the lab's `logic/systems.js`: `solve`, `satisfies`, `scale`, `addEq`, `subEq`, `isolate`, `breakEven`, `mixture`, `rateMeet` (exact fractions)
- `lesson-kit/validate.js`: `checkChoice`, `checkNumber`, `checkFields`
- the lab's `MISCONCEPTIONS`, `QUESTIONS`, the four practice generators and `finalQuestions` for each round

**Result:** `131 passed, 0 failed`.

**What the script checks:**
- **Worked example 1:** break-even at r = 4, C = 40; the table rows; Q cheaper below 4 rides and P above
- **Worked example 2:** (8, 6); the steps 10x + 210 = 290 and 10x = 80; both conditions; the no-parentheses slip doesn't give a whole number
- **Worked example 3:** (5, 8); scaled 10x + 4y = 82; subtracting gives 7x = 35; 4y = 32; the other invoice checks
- **Worked example 4:** x = 3, y = 9; 0.80(3) + 0.60(9) = 7.8 = 0.65 × 12; the steps 0.20x + 7.2 = 7.8
- **`kc-sh-1`:** (3, 8), and both lines pass through grid points for drawing
- **`kc-sh-2`:** the engine classifies the system as infinitely many
- **`kc-sh-3`:** the passes meet at (9, 72)
- **`kc-fl-1`:** (5, 9); 7x = 35; the no-parentheses slip gives no whole answer
- **`kc-fl-2`:** (1, 6); isolating gives x = 2y − 11; 11y = 66
- **`kc-fl-3`:** (4, 3) satisfies the first equation only; the system's real solution is (13/3, 7/3)
- **`kc-ws-1`:** (5, 3); adding gives 8x = 40; subtracting wouldn't eliminate y
- **`kc-ws-2`:** (2, 5); ×3 gives 15x − 3y = 15 and adding gives 17x = 34; each distractor's route fails as its feedback says
- **`kc-ws-3`:** (4, 13); 22x = 88; the y coefficients (1 and 5) don't match
- **`kc-mt-1`:** the system gives 24 and 16 tickets; the swapped-price distractor gives a different answer
- **`kc-mt-2`:** (8, 62)
- **`kc-mt-3`:** t = 7, D = 700
- **every key:** exactly one right option per choice question; every answer accepted; every trap different from its answer, rejected, and returning its own code; every code exists in the lab; a random wrong value is rejected
- **no repeats:** no new solution pair is among the lab's 50 existing answer pairs (lessons, practice sheets, final rounds), the new pairs all differ from each other, and no new plan, crew or mix appears in the lab's source

Two first choices clashed and were replaced before this draft: (2, 4) and then (3, 5) for `kc-sh-1` were already answers in the lab, and `kc-ws-3` was moved off (3, 9), which worked example 4 uses.

**Corrections:** none to the approved spec's numbers. The review's time estimate is corrected in A9a.

---

# PART B: IMPLEMENTATION REQUIREMENTS

## B1. Placement

Routes are unchanged (`#shuttle`, `#fleet`, `#workshop`, `#mountain`). The topic pages already open these stages.

## B2. Reuse

- **Objectives:** the block the Dream Line labs and Map the Line use: an `aside.ls-note.ls-note--key` labelled "Learning objectives", with "In this stage you will:" and a list. Use a `STAGE_OBJECTIVES` table in `questions.js`.
- **Worked examples:** the shell's `ctx.explain(title, steps, closing)`, as Pump Track Architect uses, placed first in each prediction's `reveal()`.
- **Knowledge-check card:** `act(ctx, 'up-<s|f|w|m>-kc', 'Knowledge check', 'Check your understanding', …)`, placed after the last activity and before the independent challenge.
- **Question types:** the lab's existing `pair`, `choice` and `num` helpers. `kc-sh-1` draws its two lines with the lab's `slopeLine` figure on a 0–10 grid. `kc-mt-2` is a `pair` with the labels "Washes r" and "Cost C" and the extra `rate-time` traps on r.
- **The tutor's jump links:** each stage's `SECTIONS` gains "Knowledge check".
- **Kit:** no kit changes.

## B4. Progress, XP and reporting

**Question kinds:** 12 new kinds, taking the total from 102 to 114. They join their stages' `graded` lists.

**Ideas** map through the existing `UPLIFT_IDEAS` in `activities.mjs`, so no mapping code changes:

| Kinds | Ideas |
|---|---|
| `kc-sh-1` | graph-solve |
| `kc-sh-2` | num-solutions |
| `kc-sh-3` | interpret |
| `kc-fl-1` | substitute |
| `kc-fl-2` | choose-var |
| `kc-fl-3` | verify |
| `kc-ws-1` | eliminate |
| `kc-ws-2` | scale |
| `kc-ws-3` | method |
| `kc-mt-1` | model |
| `kc-mt-2` | break-even |
| `kc-mt-3` | rate |

**Times:** `MISSIONS[].minutes` becomes '50–55', '45–50', '50–55' and '55–60', and the opening meta says "about 4 hours, over several sessions".

**After building:**
- Rebuild with `build-classes.mjs`, `build-catalog.mjs` and `build-knowledge-base.mjs`.
- The final is unchanged, so `rewards.sql` needs nothing.
- The owner re-runs `supabase/curriculum.sql` (the new kinds' skills).

## B5. Visual and accessibility

- No new art or photos.
- The worked examples are text: numbered steps, readable without the graph. `kc-sh-1`'s graph has a text description naming both lines.
- At 390 px: no sideways scroll, and targets are at least 44 px.

## B6. Disclaimers

Unchanged, including the F6 wording applied on 2026-12-06. Worked example 4 sits under Stage 4's existing soil note, and `kc-mt-3` is labelled "fictional" and covered by the existing crew note.

## B7. Acceptance criteria

1. Each stage shows "In this stage you will:" with its A2 objectives, before Activity 1.
2. Each stage's prediction reveal opens with its A6 worked example, step for step, before the questions that follow it. Predictions still aren't marked.
3. Each stage has a knowledge-check card with its A7 questions, after the activities and before the independent challenge. Every answer, trap and code is as in A7.
4. The times are as in A9a, in the stage cards and the opening.
5. `scripts/test-uplift.mjs`:
   - recomputes every A10 value independently
   - checks every new question is well formed, accepts its answer, has no trap equal to its answer, and names only known codes
   - checks no knowledge-check pair repeats an existing answer pair
   - still passes all existing tests, including the F1, F6 and F8 checks
6. Badges already earned are handled as decided in "Owner decisions", with a test for a new student and a returning one.
7. `check-site.mjs` gains a structure check on all four stages: objectives first, then a worked example, then the knowledge check before the independent challenge. It and every offline suite pass.
8. The browser run-through covers each stage's objectives, worked example, knowledge check (a trap and a right answer), the badge, keyboard use and 390 px.

## B8. Non-goals

- No changes to the existing activities, practice generators, the certification or the Command Center.
- No new real-world claims and no new photos. The photo licences (review F5) are a separate owner action.

---

## Build fixes already applied (2026-12-06, not spec changes)

Approved with the review: "approve the Uplift fixes, go with your recommendations".
- **F1:** the certification counts first tries only (`LAB.final.firstTry`); pass mark 8 of 10, hints allowed.
- **F8:** the right option in `fa-interp` and `fd-verify` moves between rounds.
- **F6:** the soil and crew notes no longer cite the City of Davis or IMBA; both are described as classroom or hypothetical values. This supersedes the spec's attributions in Stage 4 (the soil blend and the crew-rate notes).
- **F9** (no drag-and-drop in the final): accepted as it is.
- **F5** (the photos' source and licence): open, the owner's to record.

## Owner decisions (2026-12-06)

**1. Badges already earned.** Adding three graded questions to every stage makes a stage that's already complete look incomplete again, and re-locks the certification for anyone who finished all four stages but hasn't certified. Certification itself is kept either way, because it's stored separately.
- **(a) Keep them (chosen).** When the updated lab first loads, it records which stages were already complete under the old question lists (`LAB.migrate`, a `LEGACY_STAGES` table) and counts them as complete (`mission.kept`). The new questions show as unanswered but not required. This is what both Dream Line labs and Map the Line do.
- **(b) Reopen them.** Returning students answer the new questions to earn the badge back.

**2. The time estimate.** The review recommended 35–40 min per stage and about 3 hours; with the full count, the same rule gives 45–60 min per stage and about 4 hours (A9a). Recommended: use the corrected figures.

**Approved (Gate B), 2026-12-06:** "I approve the Uplift addendum, (a), corrected times". Badges already earned are kept (option a), and the corrected times in A9a are used. The build is started with `/implement-mathlete-lesson uplift-addendum-1`.

**Signed off (Gate C), 2026-12-06:** "I sign off on Uplift addendum 1, fix N1 and N2" (`reports/uplift-addendum-1-review.md`). With that approval, A6's Stage 3 worked example opens with one extra line before its intro: "Your invoices already line up. Here's what to do when they don't." (N1). Stage 1's steps use the A6 wording as written (N2, a build fix).
