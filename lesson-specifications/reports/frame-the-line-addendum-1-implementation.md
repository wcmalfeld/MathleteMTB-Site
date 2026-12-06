---
slug: frame-the-line-addendum-1
stage: implementation
status: complete
previous: lesson-specifications/approved/algebra-1/frame-the-line-addendum-1.md
---

# Implementation report: Frame the Line, addendum 1

**Algebra 1 · Unit 4: Linear Equations and Functions** · lab `learning-lab/frame-the-line/` (id `frame-the-line`, unchanged) · built 2026-12-05

The addendum closes two findings from the Frame the Line review:
- **F3:** it adds what the teaching framework requires and the lab was missing: objectives, predictions, knowledge checks, and independent practice in Stage 4.
- **F5:** it adds one written explanation, not marked, to the final.

Students who finished stages before the change keep their badges (the owner's option (a)).

## 1. Gate check

- **The spec is approved:** it's at `lesson-specifications/approved/algebra-1/frame-the-line-addendum-1.md`, with `status: approved`, approved by the owner on 2026-12-05. The approval note reads: "Yes, I approve." It also records the recommended options, option (a) for badges, and matching as an accepted deviation.
- **Read in full:** yes.
- **Not already built:** there was no `reports/frame-the-line-addendum-1-implementation.md`.

## 2. Spec verification (before coding)

A10 was recomputed with the kit's engines (`expr.js`, `equation.js` `lineOf`/`checkLine`, `interval.js`, `validate.js`, `frac.js`) in `addendum-keys.mjs` in the scratchpad, before the build: **75 passed, 0 failed**. The same numbers are now checked again inside the lab's own test suite (section 11, against the built questions).

| Spec item | Spec value | Recomputed | OK? |
|---|---|---|---|
| kc-wr-1 | b = 1030 − 260·3 = 250 → R = 260d + 250; traps 250d + 260, 260d, 260d + 1030 | as stated | ✓ |
| kc-wr-2 | m = (3650 − 1700) ÷ (5 − 2) = 650, b = 1700 − 1300 = 400 → E = 650w + 400; trap 730w (3650 ÷ 5) | as stated | ✓ |
| kc-wr-3 | M = 45s + 900 | as stated | ✓ |
| kc-si-1 | m = −35, b = 1400; traps swapped (m-b-swap), 35 (slope-direction) | as stated | ✓ |
| kc-si-2 | −150 per flight; 2400 ÷ 150 = 16 flights | as stated | ✓ |
| kc-si-3 | 5C − 2000d = 7500 → C = 400d + 1500; trap 2000d + 7500 | `lineOf` → m 400, b 1500 | ✓ |
| kc-ps-1 / kc-ps-2 | C − 980 = 75(d − 4) → C = 75d + 680; traps 75d + 976, 75d − 1280 | as stated | ✓ |
| kc-ps-3 | point-slope form | one right option | ✓ |
| kc-gr-1 | y = 3x + 2 → (0, 2), (1, 5), (2, 8) | as stated | ✓ |
| kc-gr-2 | 3x + 5y = 30 → (10, 0), (0, 6) | as stated | ✓ |
| kc-gr-3 | d = 6, undefined slope | one right option | ✓ |
| kc-dr-1 | range [20, 100]; trap [0, 4] → swap-xy | as stated | ✓ |
| kc-dr-2 | whole numbers 0 to 12 | one right option | ✓ |
| kc-dr-3 | L(2) = 110, L(10) = 350 → [110, 350]; traps [2, 10], [50, 350] | as stated | ✓ |
| kc-fn-1 / kc-fn-2 / kc-fn-3 | a function; P(6) = 1250 − 75·6 = 800 (traps 7050, 1700); A(5) = 42 reading | as stated | ✓ |
| Stage 4 practice | 2x + 5y = 20 → (10, 0), (0, 4); 4x + 3y = 24 → (6, 8); x + 2y = 8 → (8, 4); 5x + 2y = 10 → (2, 5); 3x + y = 9 → (3, 9); 2x + 3y = 12 → (6, 4) | as stated; all on the 0–10 grid; no repeat of a stage, check or final equation | ✓ |
| fb-explain | each round's note states its b and m | rounds 1–4: 480/135, 300/75, 650/220, 200/160 | ✓ |
| Final | 12 marked questions, pass 10 right on the first try | unchanged | ✓ |

Corrections found: none.

**Re-run after the build:** the same script gives 74 passed, 1 failed. The one failure is the pre-build check "new ids … clash with nothing", which now finds the ids because they've been added. Uniqueness is covered by the lab test instead (126 distinct kinds).

## 3. What was built

- **Objectives (A2):**
  - An aside, "In this stage you will:", heads each stage, labelled "Learning objectives" for screen readers.
  - It has three items per stage (`STAGE_OBJECTIVES`, 18 in all), in the A2 wording, before Activity 1.
  - It reuses Unit 1's `dl-objectives` style.
- **Predictions (A6),** five new ones through the shared `predict()`. Nothing in the activity, questions or key note, shows until the student locks in:
  - **Stage 1, Activity 3 (`per-day`):** "Is the cost per day 3,900 ÷ 5 = $780?" The reveal divides the change.
  - **Stage 3, Activity 2 (`same-line`):** are the point-slope and slope-intercept equations the same line? The old "one line, two forms" note moved inside the reveal.
  - **Stage 4, Activity 2 (`full-card`):** when is the memory card full?
  - **Stage 5, Activity 1 (`neg-days`):** can d be negative?
  - **Stage 6, Activity 4 (`repeat-out`):** (1, 5), (2, 5), (3, 5): is it a function? The old "function" note moved inside the reveal.
  - Stage 2 keeps its existing prediction (`faster`).
- **Knowledge checks (A7):**
  - A "Knowledge check · Check your understanding" card (`ft-<stage>-kc`) sits before each stage's independent practice.
  - Each has three questions, labelled "Question n of 3", with hints and solutions.
  - They are part of each stage's graded list, so a new student needs them for the badge.
- **Stage 4 practice:**
  - "Independent challenge · More graphs" (`ft-g-6`) cycles through the six `GRAPH_PRACTICE` equations with a "New graph" button, like the other stages.
  - Each asks for both intercepts (`gx-ints`, with the intercept-swap trap), then has the student plot them (`gx-plot`, the shared plotter).
  - The practice counts toward the Stage 4 badge, as practice does in the other stages.
- **The final (F5):**
  - After Part B there's a short written answer, `fb-explain:r<round>`: "In your own words: what do the two numbers in D = 135d + 480 mean for this production?"
  - It uses the existing `writtenResponse`. The sample answer is computed from the round's `desc`, e.g. "480 is the fixed cost: $480 before any days. 135 is the rate: each day adds $135."
  - It is saved per round, listed in the tutor panel (`WRITTEN`) and shown on the session report.
  - It doesn't change the score: 12 marked questions, pass at 10 right on the first try.
- **Badges (option (a)):**
  - `keepEarlierBadges` (the LAB's `migrate`) runs once per device. It records which stages the student had already completed under the old question lists (`LEGACY_STAGES`), plus the old practice where a stage had one.
  - The stage's `kept` keeps those badges, and the unlocked final, without the new questions.
  - A student who starts after the addendum needs the knowledge checks, and in Stage 4 the practice.
- **Within the spec's latitude:**
  - **Card ids** follow the lab's pattern (`ft-plan-kc` … `ft-direct-kc`, `ft-g-6`).
  - **Segment figure (`kc-dr-1`):** the lab's figure now takes its axes from the question (0–5 days × 0–120 batteries by 20), defaulting to the old 0–7 × 0–6.
  - **Cache bump:** `index.html` now loads `main.js?v=4`, and the lab version is 1.1.0.

### Kit change for the owner's sign-off

`lesson-kit/interval.js` gained **opt-in named traps**: `traps: [{ text: '[0, 4]', code, message }]`.
- They are checked after the right answer and before the built-in codes (open-closed, all-reals, reversed-interval…).
- With no `traps` the behaviour is byte-for-byte as before.
- Frame the Line is the only lab that uses intervals.

**Why it was needed:** A8/A10 give `kc-dr-1` ([0, 4] → `swap-xy`) and `kc-dr-3` ([2, 10] → `swap-xy`, [50, 350] → `ignore-constraints`) their own trap codes and feedback. The kit had no way to name a wrong interval, so without this, those answers would have got a generic message.

B2 says no kit changes were expected, so this is a **deviation** to approve or send back.

## 4. Every file created or modified

| File | New / modified | Why |
|---|---|---|
| `learning-lab/frame-the-line/logic/questions.js` | modified | `STAGE_OBJECTIVES`; 18 knowledge-check questions (`KC1`–`KC6`, `KNOWLEDGE_CHECKS`); `GRAPH_PRACTICE`, `graphPractice`, `GRAPH_PRACTICE_IDS`; `LEGACY_STAGES`; graded lists, `QUESTIONS` and `questionKinds` extended |
| `learning-lab/frame-the-line/frame-the-line.js` | modified | objectives, predictions, knowledge-check cards, Stage 4 practice, `fb-explain` box and report block, `keepEarlierBadges` / `kept`, sections, `WRITTEN`; version 1.1.0 |
| `learning-lab/frame-the-line/components/labs.js` | modified | the segment figure takes its axes from the question |
| `learning-lab/frame-the-line/index.html` | modified | cache bump (`main.js?v=4`) |
| `learning-lab/lesson-kit/interval.js` | modified | opt-in named traps (**deviation, see §3**) |
| `content/classes/activities.mjs` | modified | finer skills for `kc-wr-1`, `kc-wr-2`, `kc-ps-3` |
| `scripts/test-frame-the-line.mjs` | modified | section 11 (28 checks); interval traps in `checkQ`; the graph practice in the practice loop |
| `scripts/check-site.mjs` | modified | the new check: objectives and a knowledge check before practice on every stage, plus the migration and `fb-explain` wiring |
| `docs/FRAME-THE-LINE.md` | modified | "Spec addendum 1" section |
| `lesson-specifications/reports/frame-the-line-addendum-1-implementation.md` | new | this report |

**Generated:** `supabase/curriculum.sql` (by `build-classes.mjs`, which wrote 383 files; only `curriculum.sql` changed, with the 20 new question kinds). `build-knowledge-base.mjs` ran (28 activities, 151 references) with no change. `catalog.sql` and `rewards.sql` are unchanged: the activity and the final (`FINAL_IDS`) are the same.

## 5. Checks run (actual output)

| Check | Command | Result (pasted) |
|---|---|---|
| Lab unit tests | `node scripts/test-frame-the-line.mjs` | `96/96 checks passed.` |
| Site checks | `node scripts/check-site.mjs` | `PASS  Every Frame the Line stage opens with its objectives and has a knowledge check before its independent practice (spec addendum 1)` … `541/541 checks passed.` |
| Offline unit suites | every `scripts/test-*.mjs` except the seven live-Supabase suites | berm-lab 67/67 · bike-park-blueprint-lab 66/66 · carve-lab 83/83 · drawing-board 51/51 · dream-line-goes-pro 86/86 · dream-line-project 90/90 · enduro-route-lab 71/71 · frame-the-line 96/96 · halfturn 59 passed, 0 failed · intro-to-physics 80/80 · jump-lab 42/42 · lift-line 54/54 · map-the-line 82/82 · newtons-laws 92/92 · panel-point 64/64 · project-evolve 46/46 · pump-track-architect 36/36 · pump-track-lab 48/48 · race-day-workshop 92/92 · race-intelligence-lab 54/54 · ride-systems-lab 70/70 · slope-lab 161/161 · split-report 42/42 · sports 53 passed, 0 failed · suspension-systems-lab 48/48 · trail-dynamics-lab 49/49 · uplift 54/54 · wayfinder 66 passed, 0 failed · wrap-lab 43/43 |
| A10 keys | `node addendum-keys.mjs` (scratchpad) | before the build: `75 passed, 0 failed`; after: `74 passed, 1 failed` (the pre-build id-clash check; see §2) |
| Browser run-through (Chrome, puppeteer-core, local server) | `e2e/ftr-addendum.mjs` (scratchpad) | `25 ok, 0 failed`, below |
| Earlier review-fix checks, re-run | `e2e/ftr-fixes.mjs` | `9 ok, 0 failed` |

Browser run-through output:

```
ok   plan: 3 objectives at the top, 3 KC questions ("Question n of 3") before ft-p-7
ok   budget: … before ft-b-6
ok   checkpoint: … before ft-c-6
ok   graph: … before ft-g-6
ok   limits: … before ft-l-6
ok   direct: … before ft-d-8
ok   Stage 1 prediction: w-2p-m hidden until locked; locked by keyboard (Space, Tab, Enter)
ok   checkpoint / graph / limits / direct: has a "Predict first" box
ok   kc-wr-1: 260d + 1030 gets its trap message, 250 + 260d is right  (["$1,030 is the cost after 3 days, not at d = 0.","Right."])
ok   kc-dr-1: [0, 4] gets the swap message, [20, 100] is right  (["That’s the domain: the inputs.","Right."])
ok   gx-ints (2x + 5y = 20): swapped gets the intercept message, (10, 4) is right
ok   gx-plot: (10, 0) and (0, 4) placed and right  ("Right, first try: every point is in place.")
ok   "New graph" gives the next equation  ("Equation 2: 4x + 3y = 24.")
ok   Graph stage badge earned once its KC and practice are done
ok   Final: fb-explain box sits in Part B with the round 1 prompt and a $ sample
ok   fb-explain saved across a reload; the score still counts 12 marked questions  ("Round 1 · 0 of 12 answered · 0 right on the first try · pass mark 10 of 12 right on the first try")
ok   Option (a): old-stage progress keeps the final open (badges kept)  ({"locked":false,"hasQ":true,"kept":true})
ok   390 px plan / graph / limits / final: no sideways scroll
ok   no page errors or failed requests
25 ok, 0 failed
```

**Screenshots reviewed:**
- the Stage 1 prediction
- the Stage 5 knowledge check
- Stage 4's "More graphs" with the intercepts right
- the final's written box after Part B
- the Stage 4 knowledge check at 390 px
- the final at 390 px

All read cleanly. The written box sits between `fb-mean` and Part C.

**Caught by the tests and fixed during the build:** the `fb-explain` sample answer had lost its "$" signs. It now reads "$480 … $135".

## 6. Incomplete or not verified

- **The "new student" side of option (a)** is verified in the unit tests only:
  - The migration runs first, so the old questions alone earn no badge.
  - With the knowledge checks and practice, the student earns all six.
  - The browser test covers the returning student.
- **Signed-in sync of the `kept-before-addendum-1` record** to Supabase wasn't tested. It's ordinary lab data through the existing `setData`, and the live suites weren't run, per CLAUDE.md.
- **The sample uses the unit word from the variable** ("before any days"), not the note's longer phrase ("flight days") as in the spec's illustrative round 1 sample. The b and m values match the spec, as A10 requires.
- **Screen-reader output** wasn't checked with a real screen reader. Labels and roles are reused from existing components.

## 7. Owner actions

1. **Re-run `supabase/curriculum.sql`** in the Supabase SQL Editor: 20 new question kinds, and finer skills for three of them. `catalog.sql` and `rewards.sql` don't need re-running.
2. **Approve or send back the kit deviation:** opt-in interval traps in `lesson-kit/interval.js` (§3).
3. **Still open from the review:**
   - **F4:** confirm the rights to the three stage photos.
   - **Commit:** the build is uncommitted, and nothing has been staged.
4. **Next:** `/review-mathlete-lesson frame-the-line-addendum-1`.
