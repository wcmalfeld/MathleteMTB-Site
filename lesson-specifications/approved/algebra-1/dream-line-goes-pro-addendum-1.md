---
slug: dream-line-goes-pro
sport: mtb
stage: spec
status: approved
approved_by: owner
approved_on: 2026-12-05
approval_note: "Approved in chat: “I approve the addendum with option (a)”"
previous: lesson-specifications/approved/algebra-1/solvingEquationsandInequalities.md
review: lesson-specifications/reports/dream-line-goes-pro-review.md (finding G3)
---

# Spec addendum 1: The Dream Line Goes Pro, aligned with the teaching framework

**Algebra 1 · Unit 2: Solving Equations and Inequalities** · lab `learning-lab/dream-line-goes-pro/`

> **What this is.** The Dream Line Goes Pro was specified and built before `curriculum/teaching-framework.md` existed. Its 2026-12-05 review (finding G3) found two steps the framework now requires inside every mission were missing. This addendum adds them. It **adds to** the approved spec (`solvingEquationsandInequalities.md`); it doesn't replace it. Everything not mentioned here stays as specified and built.
>
> **What's being added:**
> 1. **Objectives at the start of each stage** (framework §3 step 1)
> 2. **A knowledge check in each stage:** 3 questions, or 4 in Stage 5, which has four skills (§3 step 7)
>
> Every stage already has independent practice (§3 step 8), so none is added. It follows Unit 1's addendum 1 (approved 2026-12-04) in shape and wording.
>
> **Approved 2026-12-05 with option (a): badges already earned are kept.** See "Owner decisions" at the end.
>
> No new real-world claims. Every scenario reuses the spec's fictional park, credits and crew, or is a plain hypothetical with fictional numbers. Every number below was computed with the kit's engines (A10).

---

# PART A: EDUCATIONAL CONTENT

## A2. Learning objectives, shown at the start of each stage

Each stage page opens (after its hook, before Activity 1) with "In this stage you will:" and one objective per skill of its topic. The wording is student-facing, and the skill ids come from the course map.

| Stage | Skill id | Objective (student-facing) |
|---|---|---|
| 1 · The Setup Garage | `inverse-operations` | Solve one-step equations using inverse operations |
| | `check-solutions` | Check a solution by substituting it into the original equation |
| | `write-one-step` | Write a one-step equation from a situation, then solve it |
| 2 · The Build Crew | `solve-multi-step` | Solve equations that need two or more steps |
| | `distribute-and-combine` | Distribute and combine like terms before solving |
| | `model-and-solve` | Write and solve multi-step equations from construction situations |
| 3 · The Design Showdown | `collect-variables` | Solve equations with the variable on both sides |
| | `special-cases` | Recognize equations with no solution or infinitely many solutions |
| | `catch-up-problems` | Find when two plans, or two riders, are equal, and decide whether the answer fits |
| 4 · The Formula Garage | `solve-for-variable` | Solve a formula for the letter you need |
| | `rearrange-formulas` | Rearrange real MTB formulas: speed, trail grade and sag |
| | `use-rearranged` | Use a rearranged formula to answer a question, with the right units |
| 5 · Park Operations | `solve-inequalities` | Solve inequalities, reversing the sign when you multiply or divide by a negative |
| | `graph-inequalities` | Graph inequalities on a number line, with open and closed circles |
| | `compound-inequalities` | Solve and graph compound inequalities (AND and OR) |
| | `model-constraints` | Write inequalities for real-world limits like budgets |

The standards are unchanged from the spec (HSA-REI.A and B, HSA-CED.A.4, 8.EE.C.7).

## A6. Teaching sequence: what changes in each stage

The order inside every stage becomes:

> hook → **objectives (new)** → the spec's activities (unchanged) → **knowledge check (new)** → independent practice (existing) → badge

| Stage | Knowledge check (new) | Independent practice (existing, unchanged) |
|---|---|---|
| 1 | `kc-ga-1` to `kc-ga-3` | "More setup sheets" |
| 2 | `kc-cr-1` to `kc-cr-3` | "More crew jobs" |
| 3 | `kc-sd-1` to `kc-sd-3` | "More comparisons" |
| 4 | `kc-fm-1` to `kc-fm-3` | "Engineering formula assessment" |
| 5 | `kc-op-1` to `kc-op-4` | "More constraints" |

**The knowledge-check card:**
- the kicker "Knowledge check" and the title "Check your understanding"
- the line "A few questions on this stage's objectives. Hints are there if you need them."
- one question per objective, in the order of A2

The questions are new, not repeats of the activities.

**Completion:** a stage's badge needs every activity question, the knowledge check and the current practice sheet, as now. See "Owner decision needed" for students who earned a badge before this change.

## A7. New questions

The same rules apply as for every existing question:
- three progressive hints
- a worked solution, offered after two tries or all three hints
- traps named with the lab's existing misconception codes, so no new codes are needed
- levels: beginner, intermediate or advanced

All numbers are fictional classroom values.

| ID | Level | Type | Prompt | Answer | Accepted forms | Hints (1 → 3) | Solution | Traps (→ code → feedback) |
|---|---|---|---|---|---|---|---|---|
| `kc-ga-1` | beginner | number (m) | A roll of cable housing is cut into 6 equal pieces of 4.5 m each. Solve x/6 = 4.5 for the length of the roll. | 27 | 27, 27.0 | What's being done to x? · x is divided by 6. · Multiply both sides by 6. | x = 4.5 × 6 = 27 m. Check: 27 ÷ 6 = 4.5. | 0.75 → `wrong-inverse` → "x is divided by 6, so multiply by 6 to undo it." · 10.5 → `wrong-inverse` → "Dividing is undone by multiplying, not adding." |
| `kc-ga-2` | intermediate | choice | A mechanic solved 5p = 42.5 and got p = 8.4. Check it by substituting into the original equation. Is 8.4 a solution? | No: the left side doesn't come to 42.5 | n/a | Replace p with 8.4 in 5p = 42.5. · Work out 5 × 8.4. · Compare it with 42.5. | 5(8.4) = 42, and 42 ≠ 42.5, so p = 8.4 isn't a solution. (The solution is p = 8.5.) | "Yes, it's a solution" → `arithmetic` → "Work out 5 × 8.4 and compare it with 42.5." · "Yes, because it's close" → `not-original` → "Close isn't equal: the two sides must match exactly." · "You can't tell without solving again" → `not-original` → "Substituting is the check: put 8.4 in for p." |
| `kc-ga-3` | intermediate | equation | A tire started a ride at 26 psi and finished at 19 psi. It lost p psi. Write an equation for p. | 26 − p = 19 | either way round; 19 + p = 26 is also accepted | What's unknown? The pressure lost. · It started at 26 and some was taken away. · Start − lost = finish. | 26 − p = 19, so p = 7 psi. | p − 26 = 19 → `equation-setup` → "Start with 26 psi, then take p away: 26 − p." · 26 + p = 19 → `equation-setup` → "The tire lost pressure, so p is subtracted." |
| `kc-cr-1` | beginner | number | Solve 7 + 4x = 35. | 7 | 7 | Undo the + 7 first. · 4x = 28. · Divide both sides by 4. | 4x = 35 − 7 = 28, so x = 7. Check: 7 + 4(7) = 35. | 10.5 → `wrong-inverse` → "The 7 is added, so subtract it from both sides." · 1.75 → `divide-before-constant` → "Undo the + 7 before dividing by 4." |
| `kc-cr-2` | intermediate | expression, simplified | Before solving, simplify the left side of 2(3x + 5) + 4x = 50. | 10x + 10 | 10 + 10x; must be simplified (6x + 10 + 4x isn't accepted, and isn't counted as an attempt) | Distribute first: 2 times each part in the brackets. · 2(3x + 5) = 6x + 10. · Combine the like terms 6x and 4x. | 2(3x + 5) + 4x = 6x + 10 + 4x = 10x + 10. | 10x + 5 → `distribute-partial` → "The 2 multiplies the 5 as well: 2 × 5 = 10." · 6x + 9 → `distribute-partial` → "Multiply both terms in the brackets by 2." · 20x → `combine-unlike` → "10 is a constant: it can't join the x terms." |
| `kc-cr-3` | advanced | number (m) | Four crews each lay x + 2.5 m of boardwalk, and a 6 m ramp is added: 40 m in all. Write the equation, then find x. | 6 | 6, 6.0 | Each crew lays x + 2.5, four times over: 4(x + 2.5). · 4(x + 2.5) + 6 = 40. · Distribute: 4x + 10 + 6 = 40. | 4(x + 2.5) + 6 = 40 → 4x + 16 = 40 → 4x = 24 → x = 6 m. | 7.875 → `distribute-partial` → "The 4 multiplies the 2.5 as well: 4x + 10." · 8.5 → `equation-setup` → "Each crew lays x + 2.5 m: include the 2.5." |
| `kc-sd-1` | intermediate | number | Solve 9n − 4 = 5n + 22. | 6.5 | 6.5, 13/2 | Collect the n terms: subtract 5n from both sides. · 4n − 4 = 22. · Add 4, then divide by 4. | 9n − 4 = 5n + 22 → 4n − 4 = 22 → 4n = 26 → n = 6.5. | 4.5 → `wrong-inverse` → "The 4 is subtracted, so add 4 to both sides." |
| `kc-sd-2` | advanced | choice (one / none / infinitely many) | How many solutions does 2(3f + 6) = 6f + 10 have? | No solution | n/a | Distribute the left side. · 6f + 12 = 6f + 10. · Subtract 6f: is 12 = 10 ever true? | 6f + 12 = 6f + 10 → 12 = 10, which is never true: no solution. The lines are parallel. | One solution / Infinitely many → `none-vs-all` → "The f terms vanish and leave 12 = 10, which is never true." |
| `kc-sd-3` | advanced | number (h) | A hypothetical climb: Rider A is already 3 km up and rides at 9 km/h; Rider B starts from the bottom at 15 km/h. After how many hours t does B catch A? Solve 3 + 9t = 15t. | 0.5 | 0.5, 1/2 | Set the two distances equal (already done). · Subtract 9t from both sides. · 3 = 6t. | 3 + 9t = 15t → 3 = 6t → t = 0.5 h. Both are 7.5 km up. | 0.125 → `equation-setup` → "B gains 15 − 9 = 6 km every hour, not 24." · 30 → `time-units` → "That's minutes. The question asks for hours." |
| `kc-fm-1` | intermediate | expression (w = …) | A rectangular staging area has area A = lw. Solve for w. | A/l | A ÷ l | What is done to w? · w is multiplied by l. · Divide both sides by l. | A = lw → w = A/l. | l/A → `rearrange-flip` → "Upside down: w = A ÷ l." · A − l, A·l → `rearrange-wrong-op` → "l multiplies w, so divide by l." |
| `kc-fm-2` | advanced | expression (t = …) | A climb's vertical speed is v = h/t: h metres climbed in t hours. Rearrange for t. | h/v | h ÷ v | Clear the fraction: multiply both sides by t. · vt = h. · Divide both sides by v. | v = h/t → vt = h → t = h/v. | v/h → `rearrange-flip` → "Upside down: vt = h, so t = h ÷ v." · hv → `rearrange-wrong-op` → "v multiplies t after clearing the fraction, so divide by v." |
| `kc-fm-3` | intermediate | number (min) | Use t = h/v: a 540 m climb at a vertical speed of 900 m/h. How many minutes does it take? | 36 | 36 | t = 540/900 hours. · That's 0.6 h. · Multiply by 60 for minutes. | t = 540/900 = 0.6 h = 0.6 × 60 = 36 minutes. | 0.6 → `time-units` → "That's in hours: multiply by 60 for minutes." · 60 → `time-units` → "An hour has 60 minutes, not 100." · 100 → `rearrange-flip` → "t = h/v: 540 ÷ 900." |
| `kc-op-1` | advanced | inequality | Solve 14 − 3x > 2. | x < 4 | 4 > x | Subtract 14 from both sides. · −3x > −12. · You're dividing by a negative. | 14 − 3x > 2 → −3x > −12 → x < 4 (dividing by −3 reverses >). | x > 4 → `no-flip` (the kit's sign-reversal message) · x ≤ 4 → `open-closed` (the kit's message) |
| `kc-op-2` | intermediate | number line | Graph x ≥ −2. | a closed circle at −2, arrow to the right | n/a | Is −2 itself included? · ≥ includes it: closed circle. · Bigger values: to the right. | A closed circle at −2 and an arrow to the right. | the number line's existing endpoint, direction and open-closed feedback |
| `kc-op-3` | advanced | inequality (compound) | A crew's daily shaping time must be at least 9 and at most 21 crew-hours: 9 ≤ 3x + 3 ≤ 21 for x features. Solve it. | 2 ≤ x ≤ 6 | must be solved (6 ≤ 3x ≤ 18 isn't accepted, and isn't counted as an attempt) | Do each step to all three parts. · Subtract 3: 6 ≤ 3x ≤ 18. · Divide all three parts by 3. | 9 ≤ 3x + 3 ≤ 21 → 6 ≤ 3x ≤ 18 → 2 ≤ x ≤ 6: from 2 to 6 features. | 2 < x < 6 → `open-closed` → "“At least” and “at most” include the endpoints." |
| `kc-op-4` | intermediate | equation (inequality) | A trail-day budget is at most 150 credits. Entry costs 30 and each shuttle ride costs 8. Write an inequality for r rides. | 30 + 8r ≤ 150 | either way round (150 ≥ 30 + 8r) | Cost = entry + rides. · Each ride is 8, so 8r. · “At most” means ≤. | 30 + 8r ≤ 150, so r ≤ 15 rides. | 30 + 8r ≥ 150 → `direction` → "“At most 150” means 150 or less: ≤." · 30r + 8 ≤ 150 → `equation-setup` → "8 is per ride; 30 is paid once." · 8r ≤ 150 → `equation-setup` → "Include the 30-credit entry." |

`kc-op-4` relies on the 2026-12-05 kit fix (review G5), which accepts an inequality written either way round.

## A9. Assessment and mastery

- **The final:** no change. It already counts first-attempt answers only (G1, applied 2026-12-05).
- **Mastery:** a stage counts as complete when every question in it is answered, including the knowledge check and the current practice sheet. The report adds nothing new; the new ids feed its accuracy-by-topic table through their ideas.

## A10. Answer keys (verified)

Every value in this addendum was computed by a Node script, `addendum-keys.mjs`. It's kept in the session scratchpad and will be folded into `scripts/test-dream-line-goes-pro.mjs` at build time. It uses:
- `lesson-kit/equation.js`: `solve`, `solution`, `checkEquation`, `checkInequality` and `relationAt`
- `lesson-kit/expr.js`: `value` and `checkExpression` (simplified form)
- `lesson-kit/validate.js`: `checkNumber`
- the lab's `MISCONCEPTIONS`

**Result:** `103 passed, 0 failed`.

**What the script checks:**
- every answer is accepted in each of its listed forms
- every trap differs from its answer, is rejected, and returns its own code
- every code exists in the lab
- **`kc-ga-2`:** 5(8.4) = 42 ≠ 42.5, and the true solution is 8.5
- **`kc-ga-3`:** p = 7 isn't accepted as the equation
- **`kc-cr-2`:** the unsimplified form isn't counted, and the answer agrees with the original at x = 3
- **`kc-sd-2`:** the equation has no solution
- **`kc-sd-3`:** both riders are at 7.5 km at t = 0.5
- **`kc-fm-2`:** t = h/v satisfies v = h/t
- **`kc-op-1`:** reports no-flip and open-closed correctly
- **`kc-op-2`:** the set is a closed ray to the right at −2
- **`kc-op-3`:** reports open-closed, and rejects the unsolved form
- **`kc-op-4`:** accepts the inequality either way round, and gives r ≤ 15
- none of the new equations repeats an activity's

**Corrections:** none to the approved spec's numbers (the `= 38` row was annotated separately, as review G9).

---

# PART B: IMPLEMENTATION REQUIREMENTS

## B1. Placement

Routes are unchanged (#garage, #crew, #showdown, #formula, #operations). The topic pages already open these stages.

## B2. Reuse

- **Objectives:** the same block Unit 1 uses: an `aside.ls-note.ls-note--key` with "In this stage you will:" and a list. Use a `STAGE_OBJECTIVES` table in `questions.js`.
- **Knowledge-check card:** `act(ctx, 'gp-<stage>-kc', 'Knowledge check', 'Check your understanding', …)`, placed after the last activity and before the practice card.
- **Question types:**
  - `kc-op-2` uses the lab's own `numberline` type.
  - All other new questions use the kit's `ask()` types (number, choice, equation, expression, inequality).
- **The tutor's jump links:** each stage's `SECTIONS` gains "Knowledge check".
- **Kit:** no kit changes, beyond the one already made for G5.

## B4. Progress, XP and reporting

**Question kinds:** 16 new kinds:
- `kc-ga-1` to `kc-ga-3`
- `kc-cr-1` to `kc-cr-3`
- `kc-sd-1` to `kc-sd-3`
- `kc-fm-1` to `kc-fm-3`
- `kc-op-1` to `kc-op-4`

That takes the total from 104 to 120. They join their stages' `graded` lists.

**Ideas:** each question's ideas are the ones matching its skill, through the existing `PRO_IDEAS` map in `activities.mjs`, so no new mapping code is needed:
- inverse
- check
- write-one
- multi-step
- distribute
- write-multi
- both-sides
- special
- when-equal
- rearrange
- use-formula
- inequality and flip
- graph-inequality
- compound
- constraints

**After building:** rebuild with `build-classes.mjs`. The owner re-runs `supabase/curriculum.sql`.

## B5. Visual and accessibility

- No new art.
- Keyboard: the new questions use `ask()` and the number line, both of which keep focus (G4).
- At 390 px: no sideways scroll, and targets are at least 44 px.

## B6. Disclaimers

Unchanged. The board's fictional-numbers note covers the new questions. `kc-sd-3` and `kc-fm-2` are plain hypotheticals; they give no real riding speeds or performance figures.

## B7. Acceptance criteria

1. Each stage shows "In this stage you will:" with its A2 objectives, before Activity 1.
2. Each stage has a knowledge-check card with its A7 questions, after the activities and before the practice. Every answer, accepted form, trap and code is as in A7.
3. `scripts/test-dream-line-goes-pro.mjs`:
   - recomputes every A10 value independently
   - checks every new question is well formed, accepts its answer, has no trap equal to its answer, and names only known codes
   - still passes all existing tests
4. Option (a): a student who completed a stage before this change keeps its badge (and the final stays unlocked) without answering the new questions. The tests cover both a new student (the badge needs the knowledge check) and a returning one.
5. `check-site.mjs` gains a structure check (objectives first, knowledge check before the practice, on all five stages), and it and every offline suite pass.
6. The browser run-through covers each stage's knowledge check, the badge, keyboard use and 390 px.

## B8. Non-goals

- No changes to the existing activities, practice sets, final, park page or report.
- No new real-world claims and no new photos.

## Owner decisions (2026-12-05)

**Decided: (a) keep them.** The lab records the stages already complete under the old question lists (`LAB.migrate`, with a `LEGACY_STAGES` table) and counts them as complete (`mission.kept`), using the kit options signed off on 2026-12-04, as Unit 1 does.

The options as they were put to the owner:


**Badges already earned.** Adding graded questions to a stage makes a stage that's already complete look incomplete again. It would also re-lock the final for anyone who finished all five stages but hasn't certified. Certification itself is kept either way, because it's stored separately.

- **(a) Keep them (recommended, and what Unit 1 chose).** When the updated lab first loads, it records which stages were already complete under the old question lists (`LAB.migrate`). Those stages keep their badges, and the final stays unlocked (`mission.kept`). The kit already supports this (signed off 2026-12-04), so no kit change is needed. The new questions show as unanswered but not required. The rule works per device, as in Unit 1.
- **(b) Reopen them.** Returning students answer the new knowledge-check questions to earn the badge back. It's simpler, but the final may re-lock for students who haven't certified.
