---
slug: dream-line-goes-pro-addendum-1
stage: implementation
status: complete
previous: lesson-specifications/approved/algebra-1/dream-line-goes-pro-addendum-1.md
---

# Implementation report: The Dream Line Goes Pro, addendum 1

**Algebra 1 · Unit 2: Solving Equations and Inequalities** · lab `learning-lab/dream-line-goes-pro/` · built 2026-12-05

This addendum adds two steps the teaching framework requires, which the lab was missing (review finding G3):
- objectives at the start of every stage
- a knowledge check in every stage

It also keeps badges for students who finished stages before the change (the owner's option (a)).

## 1. Gate check

- **The spec is approved:** it's at `lesson-specifications/approved/algebra-1/dream-line-goes-pro-addendum-1.md`, with `status: approved`, approved on 2026-12-05. Its approval note is "I approve the addendum with option (a)".
- **Read in full:** yes.
- **Not already built:** there was no `reports/dream-line-goes-pro-addendum-1-implementation.md`.

## 2. Spec verification (before coding)

| Spec item | Spec value | Recomputed | Command / method | OK? |
|---|---|---|---|---|
| kc-ga-1 x/6 = 4.5 | 27 m (traps 0.75, 10.5) | 27 (0.75, 10.5) | `equation.js` `solve`; `expr.js` `value` | ✓ |
| kc-ga-2 5(8.4) vs 42.5 | 42 ≠ 42.5, not a solution; true p = 8.5 | 42; 8.5 | `value`, `solve` | ✓ |
| kc-ga-3 26 − p = 19 | p = 7; either way round and 19 + p = 26 accepted | as stated | `checkEquation` | ✓ |
| kc-cr-1 7 + 4x = 35 | 7 (10.5, 1.75) | 7 (10.5, 1.75) | `solve`, `value` | ✓ |
| kc-cr-2 2(3x + 5) + 4x | 10x + 10, simplified only | equal at x = 3; unsimplified not counted | `checkExpression` | ✓ |
| kc-cr-3 4(x + 2.5) + 6 = 40 | 6 m (7.875, 8.5) | 6 (7.875, 8.5) | `solve` | ✓ |
| kc-sd-1 9n − 4 = 5n + 22 | 6.5 (4.5) | 6.5 (4.5) | `solve` | ✓ |
| kc-sd-2 2(3f + 6) = 6f + 10 | no solution | none | `solve` | ✓ |
| kc-sd-3 3 + 9t = 15t | 0.5 h (0.125, 30); both at 7.5 km | 0.5; 7.5 | `solve`, `value` | ✓ |
| kc-fm-1 / kc-fm-2 | A/l, h/v, with flip and wrong-operation traps | as stated; h/v satisfies v = h/t | `checkExpression`, `relationAt` | ✓ |
| kc-fm-3 540/900 h | 36 min (0.6, 60, 100) | 36 (0.6, 60, 100) | `value` | ✓ |
| kc-op-1 14 − 3x > 2 | x < 4; reversed sign → no-flip; ≤ → open-closed | as stated | `solution`, `checkInequality` | ✓ |
| kc-op-2 | closed ray right from −2 | as stated | `solve` | ✓ |
| kc-op-3 9 ≤ 3x + 3 ≤ 21 | 2 ≤ x ≤ 6; unsolved not counted | as stated | `solution`, `checkInequality` | ✓ |
| kc-op-4 30 + 8r ≤ 150 | either way round; 3 traps; r ≤ 15 | as stated | `checkEquation`, `solution` | ✓ |

`addendum-keys.mjs` (scratchpad) → `103 passed, 0 failed` before the build, and the same after it. Corrections found: none.

## 3. What was built

- **Objectives (`STAGE_OBJECTIVES`, A2):** an aside "In this stage you will:" with one item per skill of the stage's topic. It comes right after the project card and before Activity 1. It reuses Unit 1's `dl-objectives` style; the lab already loads `dream-line.css`.
- **Knowledge checks (`KC1`…`KC5`, A7):** a card `gp-<stage>-kc`, "Knowledge check · Check your understanding", with the line "A few questions on this stage's objectives. Hints are there if you need them." It sits after the last activity and before the independent practice.
  - Each question is labelled "Question n of 3", or "of 4" in Stage 5.
  - `kc-op-2` uses the lab's number-line type; the rest use the kit's `ask()` types.
  - Answers come from the engines: for example `ans('x/6 = 4.5')`, `setText(solution('9 ≤ 3x + 3 ≤ 21').set)` and `TYPE_OPTS(kindOf(...))`.
  - The questions join each stage's `graded` list.
- **Ideas:** each question uses its skill's idea, as B4 lists, so `activities.mjs` maps it with no new code.
- **Option (a):**
  - `keepEarlierBadges` (`LAB.migrate`) runs once and records in `kept-before-addendum-1` the stages complete under `LEGACY_STAGES` (the old question lists, plus the practice sheet).
  - Each mission has `kept`, which the kit's `missionState` and Unit 1's `earnedBadges` already honour, so the badges and the final's unlock both follow it.
  - There was no kit change.
- **Tutor jump links and badge note:** each stage's `SECTIONS` gains "Knowledge check", and the badge note now says "including the knowledge check and the independent challenge".
- **Question kinds:** 104 → 120.

## 4. Every file created or modified

| File | New / modified | Why |
|---|---|---|
| `learning-lab/dream-line-goes-pro/logic/questions.js` | modified | KC1–KC5, `KNOWLEDGE_CHECKS`, `LEGACY_STAGES`, `STAGE_OBJECTIVES`, the graded lists, `QUESTIONS` |
| `learning-lab/dream-line-goes-pro/goes-pro.js` | modified | the `objectives` and `knowledgeCheck` cards on all five stages, `keepEarlierBadges` / `migrate` / `kept`, `SECTIONS`, the badge note |
| `learning-lab/dream-line-goes-pro/index.html` | modified | `main.js?v=3`, so returning browsers load the new code |
| `scripts/test-dream-line-goes-pro.mjs` | modified | addendum section, 17 checks: A10 values by hand, accepted forms, traps, attempts not counted, no repeats, and badge keeping for returning and new students. Total 68 → 85. |
| `scripts/check-site.mjs` | modified | new check: on every stage the objectives come before the knowledge check, which comes before the practice, and `migrate` is set |
| `supabase/curriculum.sql` | regenerated | +16 Goes Pro question rows (50 lines) |
| `docs/DREAM-LINE-GOES-PRO.md` | modified | "Addendum 1" section; test count |
| `lesson-specifications/approved/algebra-1/dream-line-goes-pro-addendum-1.md` | moved from `drafts/` (Gate B) | approval |
| `lesson-specifications/reports/dream-line-goes-pro-addendum-1-implementation.md` | new | this report |

**Not changed:** the kit, `activities.mjs`, `rewards.sql` and `catalog.sql` (the activity and its final already exist), the topic pages, and the Teacher Curriculum (rebuilt, with no changes).

## 5. Checks run (actual output)

```
node scripts/test-dream-line-goes-pro.mjs → 85/85 checks passed.
node scripts/check-site.mjs               → 539/539 checks passed.
  PASS  Every Dream Line Goes Pro stage opens with its objectives and has a knowledge check before its independent practice (spec addendum 1)
addendum-keys.mjs (spec A10, after the build) → 103 passed, 0 failed
reviewer probe gp-review.mjs (all questions, now including kc-*) → 455 passed, 0 failed
node scripts/build-classes.mjs     → wrote 383 files (classes/, supabase/curriculum.sql, …)
node scripts/build-catalog.mjs     → ran (catalog.sql unchanged)
node scripts/build-teacher-curriculum.mjs → wrote 47 files (no changes)
node scripts/build-knowledge-base.mjs     → 5 course maps, 28 activities in the library, 151 references indexed
git diff --stat supabase/          → supabase/curriculum.sql | 50 +++
```

The first runs of the two scratchpad scripts showed 3 failures, and all three were in the probes themselves:
- The review probe applied a single-inequality "swap the sides" test to the compound answer `2 ≤ x ≤ 6`.
- The key script's "not a repeat" check found `kc-op-4`, which is now in the lab itself.

Both probes were narrowed and re-run with the results above. The lab's own suite covers these cases.

**Every offline suite** (the live-Supabase suites weren't run):

```
berm-lab 67/67 · bike-park-blueprint-lab 66/66 · carve-lab 83/83 · drawing-board 51/51 · dream-line-goes-pro 85/85 ·
dream-line-project 90/90 · enduro-route-lab 71/71 · frame-the-line 59/59 · halfturn 59/0 · intro-to-physics 80/80 ·
jump-lab 42/42 · lift-line 54/54 · map-the-line 44/44 · newtons-laws 92/92 · panel-point 64/64 · project-evolve 46/46 ·
pump-track-architect 36/36 · pump-track-lab 48/48 · race-day-workshop 92/92 · race-intelligence-lab 54/54 ·
ride-systems-lab 70/70 · slope-lab 161/161 · split-report 42/42 · sports 53/0 · suspension-systems-lab 48/48 ·
trail-dynamics-lab 49/49 · uplift 54/54 · wayfinder 66/0 · wrap-lab 43/43
```

**Browser** (headless Chrome, puppeteer-core in the scratchpad, local server):

```
gp-addendum.mjs → 28 ok, 0 failed
  every stage: objectives (3, or 4 in Stage 5) before Activity 1; knowledge check (3 or 4 kc-* questions) after the last activity, before the practice
  by keyboard: kc-ga-1 0.75 → "…multiply by 6…", 27 right; kc-ga-3 "19 = 26 - p" right; kc-op-1 "x > 4" → the reversal message;
  kc-op-4 "150 >= 30 + 8r" right; kc-op-2 closed ray right from −2 (range input by arrow keys) right
  tutor jump links: "Knowledge check" for all five stages
  returning student (old lists + practice complete): all five badges kept, the final unlocked, the knowledge check there to try, record lists all five
  new student: record empty; 390 px: no sideways scroll on any stage, no target under 44 px in the Stage 5 check; no page errors or failed requests
Regression: gp-fixes 15/0 · gp-review walkthrough 9/0 · Unit 1 dlp-e2e 53/0 · Unit 1 dlp-addendum 28/0
```

**Screenshots looked at:**
- Stage 1's objectives above Activity 1, at desktop width
- the Stage 5 knowledge check at 390 px

## 6. Incomplete or not verified

- **Signed-in students:** the badge-keeping record is stored per device (local storage), as in Unit 1. A student who finished stages on another device will see them reopen on this one. Signed-in progress and the live-Supabase suites weren't exercised.
- **Real devices:** no real phone or screen reader was used; headless Chrome only.

## 7. Owner actions

1. **SQL:** re-run `supabase/curriculum.sql` in the Supabase SQL Editor, so the 16 new questions save to accounts. `catalog.sql` and `rewards.sql` are unchanged.
2. **Next step:** run `review-mathlete-lesson dream-line-goes-pro-addendum-1`, then Gate C. Gate C for the lab as a whole is also still open from the original review.

Nothing has been committed or staged.
