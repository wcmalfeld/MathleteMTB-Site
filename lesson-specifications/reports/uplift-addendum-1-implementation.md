---
slug: uplift-addendum-1
stage: implementation
status: complete
previous: lesson-specifications/approved/algebra-1/uplift-addendum-1.md
---

# Implementation report: Uplift, addendum 1

**Algebra 1 · Unit 5: Systems of Equations** · lab `learning-lab/uplift/` (id `uplift`, unchanged) · built 2026-12-06

This addendum covers four findings from the Uplift review (`reports/uplift-review.md`):
- F2: objectives
- F3: knowledge checks
- F4: worked examples
- F7: times

The review's build fixes F1, F6 and F8 were applied earlier the same day and are recorded in the review report.

## 1. Gate check

- **Spec approved:** `lesson-specifications/approved/algebra-1/uplift-addendum-1.md`, `status: approved`, `approved_on: 2026-12-06`, with the note "I approve the Uplift addendum, (a), corrected times".
- **Not already built:** no `uplift-addendum-1-implementation.md` existed.

## 2. Spec verification (before coding)

The addendum's key script (`<scratchpad>/upl/addendum-keys.mjs`), re-run against the lab before any change:

```
$ node <scratchpad>/upl/addendum-keys.mjs "$PWD"
existing solution pairs in the lab: 50 …
graded per stage now: shuttle 20, fleet 19, workshop 21, mountain 24 · practice per sheet: 2 each
kinds now: 102 → after: 114
131 passed, 0 failed
```

| Item | Spec value | Recomputed |
|---|---|---|
| Worked example 1 | P $20 + $5, Q $8 + $8 → (4, 40) | (4, 40) ✓ |
| Worked example 2 | x + y = 14, 25x + 15y = 290 → (8, 6), via 10x = 80 | ✓ |
| Worked example 3 | 3x + 4y = 47, 5x + 2y = 41; ×2 → 10x + 4y = 82; 7x = 35 → (5, 8) | ✓ |
| Worked example 4 | 12 yd³ at 65% from 80% / 60% → 3 and 9 yd³ | ✓ |
| `kc-sh-1` … `kc-sh-3` | (3, 8); infinitely many; (9, 72) | ✓ |
| `kc-fl-1` … `kc-fl-3` | (5, 9); x in the second, (1, 6); (4, 3) fits the first only | ✓ |
| `kc-ws-1` … `kc-ws-3` | (5, 3); ×3 then add, 17x = 34, (2, 5); substitution, (4, 13) | ✓ |
| `kc-mt-1` … `kc-mt-3` | 24 + 16 tickets; (8, 62); t = 7, 700 ft | ✓ |
| Times (A9a) | 50–55, 45–50, 50–55, 55–60 min; about 4 hours | graded counts 23, 22, 24, 27 after the build, as in A9a ✓ |

No spec problems were found, so the owner wasn't asked about any.

## 3. What was built

- **Objectives.** `STAGE_OBJECTIVES` (12, the A2 wording) render as the "Learning objectives" note ("In this stage you will:") at the top of each stage, before Activity 1. It's the same block as Map the Line's.
- **Worked examples.**
  - `WORKED` holds each example's title, intro, steps and closing line.
  - Every number in them is built from the engine: `breakEven`, `solve`, `scale`, `subEq`, `mixture`, `isolatedText`, `eqText`.
  - Each one renders with the shell's `ctx.explain()`, set **open** with the intro above the steps. It sits first in the stage's first prediction reveal: Stage 1 "meet", Stage 2 "fleet", Stage 3 "elim", Stage 4 "mix".
  - Stage 4's crew prediction is unchanged, as the spec says.
- **Knowledge checks.**
  - The 12 `kc-*` questions are built with the lab's existing `pair`, `choice` and `num` helpers, from engine values (`KC_DATA`).
  - `kc-sh-1` draws both lines on a 0–8 by 0–16 grid, with a text label naming them.
  - `kc-mt-2` adds the two `rate-time` traps on r.
  - A "Knowledge check · Check your understanding" card (`up-<stage>-kc`) sits just before each independent challenge, labelled "Question n of 3".
  - The new ids join each stage's `graded` list. They're also in `QUESTIONS`, so `arrange()` shuffles their options and `questionKinds()` tracks them.
- **Times.** `MISSIONS[].minutes` are '50–55', '45–50', '50–55' and '55–60'. The opening meta reads "about 4 hours, over several sessions".
- **Option (a), badges kept.**
  - `LEGACY_STAGES` holds the old graded lists, and `keepEarlierBadges(P)` is `LAB.migrate`.
  - On first load it records, once per device, the stages that were complete under the old lists, including each stage's current practice sheet. It stores them in `kept-before-addendum-1`.
  - `mission.kept` then counts those stages as complete. This is the same pattern as Map the Line.
- **Tutor jump links.** Each stage's `SECTIONS` gains "Knowledge check".
- **Kit:** no changes. **New real-world claims:** none.

**Deviations from the spec:** none. (`kc-sh-2`'s right option uses A7's wording, "Infinitely many: they're the same line", rather than the lab's `KIND_TEXT` label "Infinitely many solutions".)

## 4. Every file created or modified

| File | Change |
|---|---|
| `learning-lab/uplift/logic/questions.js` | `STAGE_OBJECTIVES`, `WORKED`, `KC_DATA`, `KC1`–`KC4`, `KNOWLEDGE_CHECKS`, `LEGACY_STAGES`; `MISSIONS` graded lists and minutes; `QUESTIONS` gains the 12 kinds; imports `addEq`, `subEq`, `isolatedText`, `lhsText`. (Also holds the review's F1/F8 edits, made earlier.) |
| `learning-lab/uplift/uplift.js` | `objectives()`, `worked()`, `knowledgeCheck()`; the four stage pages; `SECTIONS`; `keepEarlierBadges`, `kept`, `migrate`; the opening meta. (Also the F1 edits, made earlier.) |
| `scripts/test-uplift.mjs` | The addendum block: A10 recomputed independently, every new question through the kit checkers, the no-repeat check, times, kinds, jump links, and the option (a) tests for a returning and a new student. |
| `scripts/check-site.mjs` | New structure check: every Uplift stage has objectives, then a worked example, then a knowledge check before its independent challenge, plus `migrate` and `kept`. |
| `supabase/curriculum.sql` | GENERATED (build-classes): the 12 `uplift:kc-*` kinds and their skills. |
| `docs/UPLIFT.md` | A "Spec addendum 1" section; the curriculum.sql re-run note. |
| `lesson-specifications/reports/uplift-addendum-1-implementation.md` | This report. |

`catalog.sql`, `rewards.sql` and `activities.mjs` are unchanged. The certification is unchanged, and the new kinds map to skills through the existing `UPLIFT_IDEAS`.

## 5. Checks run (actual output)

```
$ node scripts/test-uplift.mjs
123/123 checks passed.          (57 before the addendum)

$ node scripts/build-classes.mjs
wrote 383 files (classes/, supabase/curriculum.sql, docs/PHYSICS-ROADMAP.md, the home page’s course cards)
$ node scripts/build-catalog.mjs          (no change to catalog.sql)
$ node scripts/build-knowledge-base.mjs
knowledge base: 5 course maps, 31 activities in the library, 173 references indexed

$ node scripts/check-site.mjs
598/598 checks passed.          (596/598 before the rebuild: the generated files were stale)

offline suites (34, the live-Supabase seven skipped), by exit code → 34 run, 0 failing
```

**Browser run-through** (headless Chrome via puppeteer-core in the scratchpad, local server):

```
$ node e2e/upl-add1.mjs http://localhost:8766 …
ok   the opening says about 4 hours, over several sessions
ok   the board shows 50–55, 45–50, 50–55 and 55–60 min
ok   <stage>: objectives before Activity 1                                    (×4)
ok   <stage>: the knowledge check is the card just before the independent challenge   (×4)
ok   <stage>: after the prediction, the worked example "…" is open with its steps, before the questions   (×4)
ok   <stage>: knowledge check shows "Question 1 of 3" to "Question 3 of 3"     (×4)
ok   kc-…: a wrong option / trap gets its feedback, then the right answer is accepted   (×12)
ok   kc-sh-1 draws both lines with a text description
ok   the knowledge-check answers survive a reload
ok   <stage> at 390 px: no sideways scroll, no NaN/undefined, new controls ≥ 44 px   (×4)
ok   keyboard: focus moves within the knowledge check and is visible
ok   a new student who skipped the knowledge checks: the certification stays locked
ok   a returning student (old lists complete): the certification is unlocked
ok   a returning student keeps all four badges on the board
ok   no page or console errors
41 ok, 0 failed

$ node e2e/upl-review.mjs http://localhost:8766 …     (the review walkthrough, for regressions)
27 ok, 0 failed
```

The first run had 6 failures, all in the test script itself:
- The kicker is uppercased by CSS, and `innerText` reflects that.
- The times are shown on the board, not the stage page.
- The seeded progress was built from scratch instead of edited.

The script was fixed; the lab wasn't changed.

**Screenshots looked at (390 px):**
- Stage 2's worked example: open, numbered steps, no overflow.
- Stage 2's knowledge check: "Question 1 of 3", with the worked solution after a right answer.
- The board for a returning student.

## 6. Incomplete or not verified

- **Live Supabase saving:** not run, by rule.
- **A real screen reader, real phones, Safari and Firefox:** not tested; only headless Chrome.
- **The word counts behind the times (A9a):** estimates, from the review's measured counts plus about 300 new words. The graded counts are exact.
- **Review finding F5 (the photos' source and licence):** still open, the owner's to record.

## 7. Owner actions

- **Re-run `supabase/curriculum.sql`** in the Supabase SQL Editor (the 12 new kinds). `catalog.sql` and `rewards.sql` are unchanged by this addendum.
- **F5:** record the Uplift photos' source and licence, or have them replaced.
- **Next:** the addendum review (`review-mathlete-lesson uplift-addendum-1`), then Gate C.
- Nothing is committed.
