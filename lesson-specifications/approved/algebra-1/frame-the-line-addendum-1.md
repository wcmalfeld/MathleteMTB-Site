---
slug: frame-the-line
sport: mtb
stage: spec
status: approved
approved_by: owner
approved_on: 2026-12-05
approval_note: "Approved in chat: “Yes, I approve.” (with the recommended options: badges already earned are kept, option (a); matching recorded as an accepted deviation)"
previous: lesson-specifications/approved/algebra-1/linearEquations_Functions.md
review: lesson-specifications/reports/frame-the-line-review.md (findings F3 and F5)
---

# Spec addendum 1: Frame the Line, aligned with the teaching framework

**Algebra 1 · Unit 4: Linear Equations and Functions** · lab `learning-lab/frame-the-line/` (id `frame-the-line`)

> **What this is.** Frame the Line was specified and built before `curriculum/teaching-framework.md` existed. Its 2026-12-05 review found two gaps:
> - **F3:** the framework's mission steps are missing.
> - **F5:** the final has none of the spec's short written explanations.
>
> This addendum **adds to** the approved spec (`linearEquations_Functions.md`); it doesn't replace it. Everything not mentioned here stays as specified and built, including the review fixes F1, F2 and F6–F12 applied on 2026-12-05.
>
> **What's being added:**
> 1. **Objectives at the start of each stage** (framework §3 step 1): one per skill, 18 in all.
> 2. **A prediction in each stage that lacks one** (§3 step 3): Stages 1, 3, 4, 5 and 6. Stage 2 keeps its own. Predictions aren't marked.
> 3. **A knowledge check in each stage** (§3 step 7): one question per objective, 3 per stage.
> 4. **Independent practice for Stage 4** (§3 step 8). The other five stages already have it.
> 5. **One short written explanation in the final** (F5). It is saved for the tutor and not marked, so the final stays at 12 marked questions with a pass mark of 10.
>
> It follows Map the Line's addendum 1 (approved 2026-12-05) in shape and wording.
>
> **No new real-world claims.** Every scenario reuses the lab's fictional studio, or is a plain hypothetical with fictional classroom credits. Every number below was computed with the kit's engines (A10).

---

# PART A: EDUCATIONAL CONTENT

## A2. Learning objectives, shown at the start of each stage

Each stage page opens (after its hook, before Activity 1) with "In this stage you will:" and one objective per skill of its topic. The skill ids come from the course map.

| Stage | Skill id | Objective (student-facing) |
|---|---|---|
| 1 · Plan the Production | `from-slope-and-point` | Write an equation from a rate and one point |
| | `from-two-points` | Write an equation from two points |
| | `from-context` | Write an equation from a description of a real situation |
| 2 · Understand the Budget | `identify-m-and-b` | Read the slope and y-intercept from y = mx + b |
| | `interpret-m-and-b` | Explain what m and b mean in a real situation |
| | `rewrite-to-slope-intercept` | Rewrite an equation in slope-intercept form |
| 3 · Mid-Project Costs | `write-point-slope` | Write an equation in point-slope form |
| | `convert-forms` | Convert between point-slope and slope-intercept form |
| | `choose-a-form` | Choose the form that fits the information you have |
| 4 · Production Graph | `graph-slope-intercept` | Graph a line from its slope and y-intercept |
| | `graph-intercepts` | Graph a line from its x- and y-intercepts |
| | `horizontal-vertical` | Graph horizontal and vertical lines |
| 5 · Production Limits | `find-domain-range` | Find the domain and range from a graph, table or set of points |
| | `reasonable-domain` | Choose a domain that makes sense for a real situation |
| | `interval-notation` | Write domains and ranges with inequalities or interval notation |
| 6 · Direct the Film | `is-it-a-function` | Decide whether a relation is a function |
| | `evaluate-f-of-x` | Evaluate a function written as f(x) |
| | `interpret-notation` | Explain what function notation means in context |

The standards are unchanged from the lab.

## A6. Teaching sequence: what changes in each stage

The order inside every stage becomes:

> hook → **objectives (new)** → the spec's activities, with **a prediction (new, where missing)** → **knowledge check (new)** → independent practice (existing, or **new** in Stage 4) → badge

### Predictions (new; not marked)

Each one uses the lab's existing predict-first step: the student commits to an answer, then the reveal shows what happens.

| Stage | Where | Prompt | Options (✓ = the reveal's answer) | Reveal |
|---|---|---|---|---|
| 1 | Activity 3 (Two checkpoints), before the questions | Day 1 cost $2,220 and day 5 cost $3,900. Is the cost per day 3,900 ÷ 5 = $780? | No ✓ · Yes | Both totals include the same $1,800 of fixed costs, so divide the *change*: (3,900 − 2,220) ÷ (5 − 1) = $420 per day. $780 counts the fixed costs as if they were daily. |
| 3 | Activity 2 (Convert forms), before the questions | C − 3060 = 420(d − 3) and C = 420d + 1800: one line or two? | The same line ✓ · Two parallel lines · Two lines that cross at day 3 | Distribute and add 3060: C = 420d − 1260 + 3060 = 420d + 1800. Two forms, one budget. |
| 4 | Activity 2 (The memory card), before the intercept questions | On S = 600 − 40h, which intercept tells you when the card is full? | Where the line meets the h-axis ✓ · Where it meets the S-axis · Neither | Full means no free storage: S = 0, at h = 15. The S-intercept, 600, is the free space before recording. |
| 5 | Activity 1 (The approved shoot), before the questions | The equation C = 1800 + 420d works for d = −2. Does a −2-day shoot make sense? | No ✓ · Yes, it costs less | C(−2) = $960, but nobody films for −2 days. The situation, not the equation, decides which inputs make sense: that's the domain. |
| 6 | Activity 4 (Is it a function?), before the questions | In (1, 5), (2, 5), (3, 5), every output is 5. Is it a function? | Yes ✓ · No, the outputs repeat | Each input has exactly one output, so it's a function. Outputs may repeat; an input may not have two outputs. |

Stage 2 keeps its existing prediction (which model gets more expensive more quickly).

### Knowledge checks and practice

| Stage | Knowledge check (new) | Independent practice |
|---|---|---|
| 1 | `kc-wr-1` to `kc-wr-3` | "More checkpoints" (existing) |
| 2 | `kc-si-1` to `kc-si-3` | "More budget memos" (existing) |
| 3 | `kc-ps-1` to `kc-ps-3` | "More checkpoints" (existing) |
| 4 | `kc-gr-1` to `kc-gr-3` | **"More graphs" (new):** `gx-ints`, `gx-plot` |
| 5 | `kc-dr-1` to `kc-dr-3` | "More models" (existing) |
| 6 | `kc-fn-1` to `kc-fn-3` | "More functions" (existing) |

**The knowledge-check card:**
- the kicker "Knowledge check" and the title "Check your understanding"
- the line "A few questions on this stage's objectives. Hints are there if you need them."
- one question per objective, in the order of A2, each labelled "Question n of 3"

The questions are new, not repeats of the activities. Their rates, points and equations aren't used anywhere else in the lab.

**Completion:** a stage's badge needs every activity question, the knowledge check and the current practice sheet, as now. See "Owner decisions" for students who earned a badge before this change.

## A7. New questions

The same rules apply as for every existing question:
- three progressive hints
- a worked solution, offered after two tries or all three hints
- traps named with the lab's existing misconception codes, so no new codes are needed
- levels: beginner, intermediate or advanced

All costs are fictional classroom production credits shown in dollars, as everywhere in the lab.

### Knowledge checks

| ID | Level | Type | Prompt | Answer | Accepted forms | Hints (1 → 3) | Solution | Traps (→ code → feedback) |
|---|---|---|---|---|---|---|---|---|
| `kc-wr-1` | beginner | expression (R =) | A crane-camera rental costs $260 per day, and 3 days cost $1,030. Write R, the cost for d days. | 260d + 250 | 250 + 260d | The rate is the slope: m = 260. · Substitute (3, 1030): 1030 = 260(3) + b. · b = 1030 − 780. | b = 1030 − 780 = 250, so R = 260d + 250. | 250d + 260 → `m-b-swap` → "The rate, 260, multiplies d." · 260d → `missing-intercept` → "Add the fixed part: 1030 − 780." · 260d + 1030 → `two-point-sub` → "$1,030 is the cost after 3 days, not at d = 0." |
| `kc-wr-2` | intermediate | expression (E =) | An editing suite: 2 weeks cost $1,700 and 5 weeks cost $3,650. Write E, the cost for w weeks. | 650w + 400 | 400 + 650w | Slope = change in cost ÷ change in weeks. · (3650 − 1700) ÷ (5 − 2) = 650. · Substitute (2, 1700) to find b. | m = 1950 ÷ 3 = 650; b = 1700 − 1300 = 400. E = 650w + 400. | 400w + 650 → `m-b-swap` · 650w → `missing-intercept` · 730w → `two-point-sub` → "3,650 ÷ 5 counts the fixed cost as weekly: divide the change." |
| `kc-wr-3` | advanced | expression (M =) | A music licence costs $900 up front plus $45 for each second of the track used. Write M, the cost for s seconds. | 45s + 900 | 900 + 45s | What changes with s, and what's fixed? · $45 per second multiplies s. · The $900 is added once. | M = 45s + 900. | 900s + 45 → `m-b-swap` · 45s → `missing-intercept` |
| `kc-si-1` | beginner | fields (m, b) | T = −35n + 1400. What are the slope and the y-intercept? | m = −35, b = 1400 | −35 or -35 | y = mx + b. · m multiplies n. · b stands alone. | m = −35, b = 1400. | m 1400 / b −35 → `m-b-swap` · m 35 → `slope-direction` → "Keep the minus sign: the total falls." |
| `kc-si-2` | intermediate | choice | A drone budget: B = 2400 − 150f, where f is the number of flights. What does −150 mean? | The budget goes down by $150 for each flight | n/a | Which number multiplies f? · What are its units? · What does the minus sign do? | −150 is the slope: each flight uses $150 of the budget (it runs out after 16 flights). | "The budget starts at $150" → `slope-as-start` → "The start is 2400; 150 is per flight." · "There are 150 flights" → `swap-xy` → "f counts flights; 150 is dollars per flight." · "Each flight adds $150" → `slope-direction` → "The minus sign means the budget falls." |
| `kc-si-3` | advanced | expression (C =) | Rewrite 5C − 2000d = 7500 in slope-intercept form. | 400d + 1500 | 1500 + 400d | Get C alone. · Add 2000d: 5C = 2000d + 7500. · Divide every term by 5. | 5C = 2000d + 7500, so C = 400d + 1500. | 1500d + 400 → `m-b-swap` · 2000d + 7500 → `distribute-error` → "Divide every term by 5." |
| `kc-ps-1` | beginner | line, point-slope (C and d) | A checkpoint: day 4 cost $980, at $75 per day. Write the point-slope equation. | C − 980 = 75(d − 4) | any equivalent point-slope form through (4, 980) | y − y₁ = m(x − x₁). · The point is (4, 980); m = 75. · C − 980 = 75(d − 4). | C − 980 = 75(d − 4). | C + 980 = 75(d + 4) → `ps-sign` · C − 4 = 75(d − 980) → `swap-xy` · slope-intercept form → the checker's "right line, wrong form" message |
| `kc-ps-2` | intermediate | expression (C =) | Convert C − 980 = 75(d − 4) to slope-intercept form. | 75d + 680 | 680 + 75d | Distribute: 75d − 300. · Add 980 to both sides. · −300 + 980. | C = 75d − 300 + 980 = 75d + 680. | 75d + 976 → `distribute-error` → "Multiply both d and 4 by 75." · 75d − 1280 → `ps-sign` → "Add 980: −300 + 980." |
| `kc-ps-3` | advanced | choice | You know the rate ($75 per day) and one checkpoint (day 4, $980). Which form can you write straight away, without calculating anything first? | Point-slope form | n/a | What do you know: a slope, a point, an intercept? · Which form uses a slope and any point? · Which needs b first? | Point-slope uses exactly a slope and one point. Slope-intercept would need b worked out first. | "Slope-intercept form" → `form-choice` → "You'd have to find b first." · "Standard form, Ax + By = C" → `form-choice` · "None yet: you need a second checkpoint" → `form-choice` → "A slope and one point are enough." |
| `kc-gr-1` | beginner | plot (0–5 across, 0–10 up) | Graph y = 3x + 2: plot the y-intercept, then use the slope for x = 1 and x = 2. | (0, 2), (1, 5), (2, 8), connected | snapped or typed | Start at (0, 2). · Slope 3: right 1, up 3. · Do it again. | (0, 2), (1, 5), (2, 8): up 3 for every 1 across. | the plotter's existing feedback (`plot-error`, `swap-xy`, `slope-direction`) |
| `kc-gr-2` | intermediate | fields (x-intercept, y-intercept) | Find both intercepts of 3x + 5y = 30. | x-intercept 10, y-intercept 6 | | x-intercept: set y = 0. · 3x = 30. · y-intercept: set x = 0: 5y = 30. | (10, 0) and (0, 6). | 6 / 10 → `intercept-swap` |
| `kc-gr-3` | advanced | choice | On a graph of cost C against shoot days d, the producer draws a line at the deadline: day 6. Which equation and slope does it have? | d = 6, undefined slope | n/a | Is it a fixed day or a fixed cost? · Every point has d = 6. · Rise over a run of 0? | d = 6 is vertical: its run is 0, so the slope is undefined. | "C = 6, slope 0" → `hv-swap` → "C = 6 is a horizontal line: a fixed cost, not a day." · "d = 6, slope 0" → `hv-swap` → "A vertical line's run is 0, so its slope is undefined, not 0." |
| `kc-dr-1` | beginner | interval, with the segment figure | A battery-charge graph B(t) is a segment from (0, 20) to (4, 100), both endpoints filled in. What is its range? | [20, 100] | 20 ≤ B ≤ 100 | Range: the outputs, up the vertical axis. · Lowest B, highest B. · Filled endpoints are included. | [20, 100]. | [0, 4] → `swap-xy` → "That's the domain: the inputs." · (20, 100) → `open-closed` |
| `kc-dr-2` | intermediate | choice | A crew rents e-bikes for the shoot at $35 each, up to 12 bikes. Which domain makes sense for n, the number of bikes? | Whole numbers from 0 to 12 | n/a | Can n be negative? · Can n be 2.5? · What's the most? | n can be 0, 1, 2, … 12: whole bikes, at most 12. | "All real numbers" → `all-reals` · "Any number from 0 to 12, such as 2.5" → `discrete-continuous` → "You can't rent half a bike." · "n ≥ 0" → `ignore-constraints` → "The crew can rent at most 12." |
| `kc-dr-3` | advanced | interval | A lighting rig costs L(h) = 50 + 30h, booked for 2 to 10 hours. What is the range? | [110, 350] | 110 ≤ L ≤ 350 | L(2). · L(10). · Smaller first, closed brackets. | L(2) = 110 and L(10) = 350: [110, 350]. | (110, 350) → `open-closed` · [2, 10] → `swap-xy` · [50, 350] → `ignore-constraints` → "The rig is booked for at least 2 hours: start at L(2)." |
| `kc-fn-1` | beginner | choice (Function / Not a function, fixed order) | Is (2, 5), (4, 5), (6, 9), (8, 9) a function? | Function | n/a | Any repeated inputs? · 2, 4, 6, 8: all different. · Repeated outputs are fine. | A function: no input has two outputs. | "Not a function" → `shared-output` |
| `kc-fn-2` | intermediate | number | A storage plan: P(m) = 1250 − 75m. Evaluate P(6). | 800 | | Replace m with 6. · −75 × 6 = −450. · 1250 − 450. | P(6) = 1250 − 450 = 800. | 7050 → `fn-multiply` → "Only −75 is multiplied by 6." · 1700 → `slope-direction` → "Subtract: −75 × 6 = −450." |
| `kc-fn-3` | advanced | choice | A(t) is the number of clips the editor has approved after t days. What does A(5) = 42 mean? | After 5 days, 42 clips have been approved | n/a | What's the input? · What's the output? · Read it as a sentence. | Input 5 days, output 42 clips. | "After 42 days, 5 clips" → `swap-xy` · "A times 5 is 42" → `fn-multiply` |

### New practice (generated, six sheets, "New graph" button as in the other stages)

**Stage 4, "More graphs":** each sheet is one of these equations, on a 0–10 grid:
1. 2x + 5y = 20: (10, 0) and (0, 4)
2. 4x + 3y = 24: (6, 0) and (0, 8)
3. x + 2y = 8: (8, 0) and (0, 4)
4. 5x + 2y = 10: (2, 0) and (0, 5)
5. 3x + y = 9: (3, 0) and (0, 9)
6. 2x + 3y = 12: (6, 0) and (0, 4)

| ID | Level | Type | Prompt | Answer | Traps |
|---|---|---|---|---|---|
| `gx-ints` | intermediate | fields (x-intercept, y-intercept) | Find both intercepts. | computed per sheet | each intercept given for the other → `intercept-swap` |
| `gx-plot` | intermediate | plot, connected | Now plot both intercepts; the line joins them. | the two intercepts | the plotter's existing feedback |

Hints: "Set y = 0 for the x-intercept.", "Set x = 0 for the y-intercept.", then the two divisions. Solution: the two points.

### Final: one written explanation (F5; not marked)

After Part B, a written-response box, `fb-explain`, using the lab's existing `writtenResponse` (as Stage 5's `explain-domain` does):

> **In your own words:** what do the two numbers in [the round's equation, e.g. D = 135d + 480] mean for this production?

**Sample answer, shown after saving (round 1):** "480 is the fixed cost: $480 to book the drone before any flight days. 135 is the rate: each flight day adds $135." Rounds 2–4 use their own `desc` values (A10).

It is saved per round for the tutor (it appears in the tutor panel and the session report with the lab's other written answers), and it doesn't count toward the pass mark.

**Matching:** the spec's §14 also lists drag-and-drop matching. §24 says no drag-and-drop should be mandatory, and the final already matches representations through choice questions. The proposal is to record this as an accepted deviation (Owner decision 2).

## A9. Assessment and mastery

- **The final:** unchanged at 12 marked questions, with a **pass mark of 10 right on the first attempt** (hints allowed), per the review's F1 fix. `fb-explain` is added but not marked.
- **Mastery:** a stage counts as complete when every question in it is answered, including the knowledge check and the current practice sheet.

## A10. Answer keys (verified)

Every value in this addendum was computed by a Node script, `addendum-keys.mjs`. It's kept in the session scratchpad and will be folded into `scripts/test-frame-the-line.mjs` at build time. It uses:
- `lesson-kit/expr.js`: `checkExpression`
- `lesson-kit/equation.js`: `lineOf`, `checkLine`
- `lesson-kit/interval.js`: `checkInterval`
- `lesson-kit/validate.js`: `checkNumber`, `checkFields`
- `lesson-kit/frac.js`: `Frac`
- the lab's `MISCONCEPTIONS`, `FINAL_SETS` and `isFunctionPairs`

**Result:** `75 passed, 0 failed`.

**What the script checks:**
- every answer is accepted in each listed form, and every trap is rejected with its own code, which exists in the lab
- **`kc-wr-1`:** b = 1030 − 780 = 250
- **`kc-wr-2`:** m = 1950 ÷ 3 = 650, b = 400; the trap 730 = 3650 ÷ 5
- **`kc-si-3`:** 5C − 2000d = 7500 → C = 400d + 1500
- **`kc-ps-1`:** accepts C − 980 = 75(d − 4) and an equivalent ordering; turns away the slope-intercept form
- **`kc-ps-2`:** → C = 75d + 680; traps 976 and −1280
- **`kc-gr-1`:** (0, 2), (1, 5), (2, 8) lie on y = 3x + 2
- **`kc-gr-2`:** 3x + 5y = 30 → (10, 0), (0, 6)
- **Stage 4 practice:** all six intercepts, both within 0–10 and different from each other; no equation repeats a stage, knowledge-check or final equation
- **`kc-dr-3`:** L(2) = 110, L(10) = 350
- **`kc-fn-1`:** a function; **`kc-fn-2`:** P(6) = 800
- **the predictions:** 420 and 780; the two forms are the same line; S = 0 at h = 15; C(−2) = 960; (1, 5), (2, 5), (3, 5) is a function
- **`fb-explain`:** in every round, the note states the round's b and m
- **ids:** all 21 new ids are lowercase and clash with nothing; the pass mark is still 10 of 12

**Corrections:** none to the approved spec's numbers.

---

# PART B: IMPLEMENTATION REQUIREMENTS

## B1. Placement

Routes are unchanged (`#plan`, `#budget`, `#checkpoint`, `#graph`, `#limits`, `#direct`).

## B2. Reuse

- **Objectives:** the block Map the Line and both Dream Line labs use: an `aside.ls-note.ls-note--key` labelled "Learning objectives", from a `STAGE_OBJECTIVES` table in `questions.js`.
- **Predictions:** the shared `predict()` from `dream-line-project/components/labs.js`, as Stage 2 already does. As there, the tutor's `predict` setting can turn them off.
- **Knowledge-check card:** `act(ctx, 'ft-<stage>-kc', 'Knowledge check', 'Check your understanding', …)`, after the last activity and before the practice card.
- **Question types:** the existing helpers (`expr`, `ps`, `num`, `iv`, `mean`, the plot type), with the segment figure for `kc-dr-1`.
- **Stage 4 practice:** the kit's practice box only draws `ask()` types, so `gx-plot` needs a lab-local practice box that can draw `plot`. Use the same approach as Map the Line's `labPractice` (in this lab's own code; no kit change).
- **`fb-explain`:** the existing `writtenResponse`, with a key per round; add it to `WRITTEN` so the tutor panel lists it.
- **The tutor's jump links:** each stage's `SECTIONS` gains "Knowledge check", and Stage 4 gains "More graphs".
- **Kit:** no kit changes.

## B4. Progress, XP and reporting

**Question kinds:** 20 new kinds, taking the total from 106 to 126:
- 18 knowledge-check kinds, which join their stages' `graded` lists
- 2 practice kinds, `gx-ints` and `gx-plot`, which become Stage 4's `practice`

**Ideas** map through the existing `FILM_IDEAS` in `activities.mjs`, plus `FILM_EXTRA` for the finer skills:

| Kinds | Ideas | `FILM_EXTRA` |
|---|---|---|
| `kc-wr-1` | write-eq | from-slope-and-point |
| `kc-wr-2` | write-eq | from-two-points |
| `kc-wr-3` | write-eq | |
| `kc-si-1` | slope-int | |
| `kc-si-2` | context-mb | |
| `kc-si-3` | rearrange | |
| `kc-ps-1` | point-slope | |
| `kc-ps-2` | convert | |
| `kc-ps-3` | point-slope | choose-a-form |
| `kc-gr-1` | graph | |
| `kc-gr-2`, `gx-ints` | intercepts | |
| `gx-plot` | graph, intercepts | |
| `kc-gr-3` | hv-lines | |
| `kc-dr-1` | range | |
| `kc-dr-2` | domain | |
| `kc-dr-3` | range, interval | |
| `kc-fn-1` | is-function | |
| `kc-fn-2` | evaluate | |
| `kc-fn-3` | fn-context | |

**The final:** `FINAL_IDS` and `PASS_MARK` are unchanged, so `supabase/rewards.sql` needs no change.

**After building:** rebuild with `build-classes.mjs` and `build-catalog.mjs`. The owner re-runs `supabase/curriculum.sql`.

## B5. Visual and accessibility

- No new art and no new photos.
- Keyboard: the new questions use `ask()` and the shared plotter, both of which keep focus. Each prediction is answered by radio buttons and a button, as in Stage 2.
- At 390 px: no sideways scroll, and targets are at least 44 px.

## B6. Disclaimers

Unchanged. The board's notes cover the new questions: fictional classroom production credits, the simplified storage model, and fictional riders and concepts.

## B7. Acceptance criteria

1. Each stage shows "In this stage you will:" with its A2 objectives, before Activity 1.
2. Stages 1, 3, 4, 5 and 6 each have the A6 prediction in the stated place, with its reveal. Predictions aren't recorded as answers.
3. Each stage has a knowledge-check card with its A7 questions, after the activities and before the practice. Every answer, accepted form, trap and code is as in A7.
4. Stage 4 has a "More graphs" practice card with six sheets and a "New graph" button.
5. The final shows `fb-explain` after Part B. It saves per round, appears in the tutor panel and report, and doesn't affect the score. The final still passes at 10 of 12 right on the first attempt.
6. `scripts/test-frame-the-line.mjs`:
   - recomputes every A10 value independently
   - checks every new question is well formed, accepts its answer, has no trap equal to its answer, and names only known codes
   - still passes all existing tests
7. Option (a): a student who completed a stage before this change keeps its badge (and the final stays unlocked) without answering the new questions, tested for a new student and a returning one.
8. `check-site.mjs` gains a structure check on all six stages: objectives first, then the knowledge check before the practice. It and every offline suite pass.
9. The browser run-through covers each stage's prediction and knowledge check, the new practice, a badge, the final with `fb-explain`, keyboard use and 390 px.

## B8. Non-goals

- No changes to the existing activities, the production board or the final's 12 marked questions.
- No new real-world claims and no new photos (the photo question, F4, is separate).

## Owner decisions (2026-12-05)

1. **Badges already earned.** Adding graded questions to every stage, and practice to Stage 4, makes a stage that's already complete look incomplete again. It would also re-lock the final for anyone who finished all six stages but hasn't certified. Certification itself is kept either way, because it's stored separately.
   - **(a) Keep them (chosen).** When the updated lab first loads, it records which stages were already complete under the old question lists (`LAB.migrate`, with a `LEGACY_STAGES` table) and counts them as complete (`mission.kept`). The new questions show as unanswered but not required.
   - **(b) Reopen them.** Returning students answer the new questions to earn the badge back.
2. **Matching (F5): accepted as a deviation** from §14, as proposed in A7.

**Approved (Gate B), 2026-12-05:** "Yes, I approve." The build is started with `/implement-mathlete-lesson frame-the-line-addendum-1`.
