---
slug: project-evolve-addendum-1
stage: implementation
status: complete
previous: lesson-specifications/approved/algebra-1/project-evolve-addendum-1.md
---

# Implementation report: Project Evolve, addendum 1

**Algebra 1 · Unit 6: Exponents and Exponential Relationships** · lab `learning-lab/project-evolve/` (id `project-evolve`, unchanged) · built 2026-12-06

This addendum covers five findings from the Project Evolve review (`reports/project-evolve-review.md`):
- F2: objectives
- F3: knowledge checks
- F4: worked examples
- F5: predictions in Stages 2 and 4
- F7: times

It also adds a source to the spec (F11, A11). The review's build fixes F1, F8, F9, F10, F11 and F12 were applied earlier the same day and are recorded in the review report.

## 1. Gate check

- **Spec approved:** `lesson-specifications/approved/algebra-1/project-evolve-addendum-1.md`, `status: approved`, `approved_on: 2026-12-06`, with the note "I approve the Project Evolve addendum, (a), keep Stage 1".
- **Not already built:** no `project-evolve-addendum-1-implementation.md` existed.

## 2. Spec verification (before coding)

The addendum's key script was run against the lab before any change:

```
$ node <scratchpad>/ev/ev-addendum-keys.mjs "$PWD"
82 passed, 0 failed
```

Every A10 value matches; nothing in the spec needed correcting. The script's no-repeat check reads the lab's source, so it only applies before the build. The unit tests now carry their own version of it, which skips the addendum's own block (§5).

## 3. What was built

**Objectives (A2).** `STAGE_OBJECTIVES` in `logic/questions.js` holds the spec's wording. Each stage page now opens with an `aside.ls-note.ls-note--key.dl-objectives` "In this stage you will:" block, before Activity 1, as Uplift does.

**Worked examples (A6).** `WORKED` in `logic/questions.js`. Every number in the steps is computed:
- `mono`/`monoText` for 15a⁶ and the two slips
- `sciTextToFrac` and `sciText` for 1.2 × 10⁵ and 120,000 ms
- `model` and `factorOf` for 350, 490 and 686
- `model` and `firstPast` for the $4,500 table and year 4

`worked(ctx, mid)` in `evolve.js` renders each one through the shell's `ctx.explain`, open, with the intro as its first paragraph:
- **Stage 1:** first in the `product` prediction's reveal (Activity 2).
- **Stage 2:** first in the new `powers` prediction's reveal (Activity 4). The intro opens with the spec's reveal line, "Multiplying 10⁵ by 10³ is 5 tens times 3 more tens…".
- **Stage 3:** open at the end of Activity 1, after `gw-500`.
- **Stage 4:** the only item in the new `zero-value` prediction's reveal, at the end of Activity 1. The intro opens with the spec's reveal line.

**Predictions (A6, F5).**
- `powers`: three options, "10⁸: add the exponents" right.
- `zero-value`: three options, "No: it keeps falling, but never reaches $0" right.

Both use the shared `predict` component and aren't marked.

**Knowledge checks (A7).**
- `KC1`–`KC4` (12 questions) are built with the lab's existing `mq`, `sciQ`, `exprQ`, `numQ` and `choice` helpers, with the spec's prompts, hints, solutions, traps and codes.
- `knowledgeCheck(ctx, mid, id)` renders a card per stage (`ev-p-kc`, `ev-t-kc`, `ev-l-kc`, `ev-m-kc`): "Knowledge check · Check your understanding", the spec's line, and "Question n of 3". It sits after the last activity and before the independent challenge.
- The ids join each stage's `graded` list and `QUESTIONS`, so there are now 133 kinds. Their ideas map through the existing `EVOLVE_IDEAS`.
- `SECTIONS` gained "Knowledge check" in each stage.

**Times (A9a).** `minutes` is '75–85', '55–65', '40–50' and '40–50'. The opening meta says "about 4 hours, over several sessions".

**Badges already earned (owner decision a).**
- `LEGACY_STAGES` keeps the old question lists.
- `keepEarlierBadges` is set as `LAB.migrate`. On first load it records, once, the stages whose old questions and current practice sheet are done (`kept-before-addendum-1`).
- Each mission's `kept(P)` counts those stages as complete.
- This is the same code as Uplift's.

**Kit:** no changes.

**One deviation (wording only).** In `kc-tl-1` (72 × 10⁻⁵) and `kc-tl-2` (0.4 × 10⁷), the spec gives custom feedback for a right value typed without normalizing. The kit's `checkSci` handles that case before it reads a question's traps. So students get the code `not-normalized`, as specified, but with the kit's standard message: "That's equal, but not normalized: the number in front must be at least 1 and less than 10. Move the decimal point and adjust the exponent to match." That says the same thing at more length. Showing the spec's exact words would need a kit change, which this addendum rules out (B2), so it's left for the review to judge. The traps stay in the data, so the code is named in tests and reports.

## 4. Every file created or modified

| File | Change |
|---|---|
| `learning-lab/project-evolve/logic/questions.js` | `STAGE_OBJECTIVES`, `WE_DATA`, `WORKED`, `KC_DATA`, `KC1`–`KC4`, `KNOWLEDGE_CHECKS`, `LEGACY_STAGES`; `MISSIONS` graded lists and minutes; `QUESTIONS` includes the knowledge checks. (Earlier the same day, review fixes F8–F10.) |
| `learning-lab/project-evolve/evolve.js` | `objectives`, `worked`, `knowledgeCheck`; the two new predictions; the worked examples and knowledge-check cards placed; `SECTIONS`; `KEPT`, `keepEarlierBadges`, `kept`, `migrate`; meta "about 4 hours". (Earlier: F1, F11, F12.) |
| `scripts/test-project-evolve.mjs` | 23 new checks (addendum A10, A7 traps, structure, times, kinds, option a). `checkQ` now allows a same-value sci trap only when it's a `not-normalized` form trap that the checker rejects. (Earlier: 3 review-fix checks.) |
| `scripts/check-site.mjs` | one structure check: objectives, a prediction, a worked example, then the knowledge check before the independent challenge, in every stage; `migrate` and `kept` wired. |
| `supabase/curriculum.sql` | regenerated by `build-classes.mjs`: the 12 new kinds' skills. |
| `curriculum/standards/index.md`, `curriculum/mtb-research/sources.md` | regenerated by `build-knowledge-base.mjs` (the OpenStax 6.7 link and the SRAM reference). |
| `docs/PROJECT-EVOLVE.md` | the addendum section, test count, and the review-fixes section. |
| `lesson-specifications/reports/project-evolve-addendum-1-implementation.md` | this report. |

`catalog.sql` and `rewards.sql` are unchanged (`build-catalog.mjs` produced no diff).

## 5. Checks run (actual output)

```
$ node scripts/test-project-evolve.mjs
72/72 checks passed.

$ node scripts/build-classes.mjs
wrote 383 files (classes/, supabase/curriculum.sql, docs/PHYSICS-ROADMAP.md, the home page’s course cards)
$ node scripts/build-catalog.mjs          (no change to supabase/catalog.sql)
$ node scripts/build-knowledge-base.mjs
knowledge base: 5 course maps, 31 activities in the library, 174 references indexed

$ node scripts/check-site.mjs
599/599 checks passed.

offline suites (34; the seven live-Supabase suites skipped)
suites 34 failing: 0

$ node <scratchpad>/e2e/ev-add1.mjs http://localhost:8766 <scratchpad>/e2e/shots
27 ok, 0 failed
  - at 1280 and 390 px, every stage: objectives first (3), a prediction, the worked example open
    (after the prediction; Stage 3 at the end of Activity 1), the knowledge check before the
    independent challenge; no sideways scroll, no NaN/null
  - kc-tl-1: trap 7.2e4 → "negative exponent"; 72e-5 → not normalized; 7.2e-4 right
  - kc-tl-3: the coefficient-only option gives its feedback
  - kc-mk-3: three hints, one at a time
  - keyboard: the worked example's summary takes focus; Enter folds and unfolds it
  - board: the stage times and Knowledge check jump links; the opening says "about 4 hours"
  - returning student (old lists + practice done): all four badges kept, certification open
  - new student with only the old questions: certification stays locked
  - report: accuracy by topic, no NaN/undefined; no page errors
  words per stage at 390 px after predicting: prototype 1355, testlab 1418, launch 1157, market 1415
```

The A9a word estimates (about 1,470, 1,420, 1,180 and 1,430) are close to these measurements, so the times stand.

**Screenshots looked at (390 px):** each stage's worked example and knowledge-check card. They're readable, nothing is cut off, and the steps are numbered.

During the run, three test-script problems were fixed in the script, not the lab:
- a case-sensitive match against a CSS-uppercased title
- the opening meta being looked for on the board
- predictions carried over between the 1280 and 390 px passes

The page's only failed request is `js/supabase-config.js`, the git-ignored local config, which is absent on the test server.

## 6. Incomplete or not verified

- **The two `not-normalized` messages** use the kit's wording, not the spec's (§3). The code is as specified.
- **A real screen reader, real phones, Safari and Firefox:** not tested; only headless Chrome.
- **Live Supabase saving:** the live suites weren't run, by rule.

## 7. Owner actions

- **Re-run `supabase/curriculum.sql`** in the Supabase SQL Editor (the 12 new kinds' skills). `catalog.sql` and `rewards.sql` need nothing for this addendum.
- **Record the photos' source and licence** (review F6), still open.
- **Next step:** `/review-mathlete-lesson project-evolve-addendum-1`. Nothing is committed.
