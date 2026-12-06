---
slug: geometry-u7-circles
stage: implementation
status: complete
previous: lesson-specifications/approved/geometry/geometry-u7-circles-addendum-1.md
built_on: 2026-12-06
---

# Implementation: True Round, addendum 1 and review fixes

> **Renamed 2026-12-06 (owner, at Gate C):** this lab was specified, built and reviewed as **True Round**. It's now **Wheel Bench: Measure Every Circle**, id `wheel-bench`, at `learning-lab/wheel-bench/` (tests `scripts/test-wheel-bench.mjs`, write-up `docs/WHEEL-BENCH.md`). Lesson 5's badge is now **Ledge Line**. The text below keeps the original name; file paths are updated.

## Gate check
- The addendum is approved: `approved/geometry/geometry-u7-circles-addendum-1.md`, `status: approved`, 2026-12-06 ("approve the True Round fixes, go with your recommendations").

## What was built
| Item | Change | File |
|---|---|---|
| Finding 1 (addendum) | Final round A, `f-cf-roll`: 900 turns → 1,890 m (traps 945, 1,890,000). The prompt, hints and solution derive from the round data. | `learning-lab/wheel-bench/logic/model.js` |
| Nit 2 | The opening: "Five lessons (about 3 hours with the final and Know Your Wheel)" | `learning-lab/wheel-bench/true-round.js` |
| Nit 3 | `CURVE_FACT` ends "…roll over obstacles easier …”" | `learning-lab/wheel-bench/logic/model.js` |
| Nit 4 | `PT` (the lab's display form) adds a thousands comma to π coefficients: "1,361.61π". The kit's `piText`, used for accepted answers, is unchanged. | `learning-lab/wheel-bench/logic/model.js` |
| Test | Round A numbers and the A10 value updated; a new check per round that no circumference item's answer appears in its own prompt (it fails on the old 1,000 turns: checked). | `scripts/test-wheel-bench.mjs` |

Nits 5 and 6 were left as they are, as recommended.

## Checks (pasted)
```
$ node <scratchpad>/tra/keys-a1.mjs "$PWD"        # the spec's key script with roll A = [2100, 900]
Round A: {… "f-cf-roll":1890 …}   traps A: {… "f-cf-roll":[945,1890000] …}
Checks: 459 passed, 0 failed.

$ node scripts/test-wheel-bench.mjs                 → 198/198 checks passed.
  (with the old value restored as a test: FAIL  Final round A: no circumference item's answer appears as a number in its own prompt (addendum 1) -> ["f-cf-roll"]; 196/198)
$ node scripts/test-circles.mjs                    → 37 passed, 0 failed.
$ node scripts/check-site.mjs                      → 597/597 checks passed.
offline suites (34, the live-Supabase seven skipped) → failing: 0
$ node e2e/tr-e2e.mjs http://localhost:8766 …     → 81 ok, 0 failed
browser text check: opening "about 3 hours with the final and Know Your Wheel"; Lesson 4 shows "1,361.61π"; Lesson 5 quote ends "easier …”"
```

## Not verified
- Real phones and screen readers (as in the review).
- Live Supabase saving: the question kinds are unchanged (still 100), so no SQL changes. The pending re-runs from the build still apply.

## Owner actions
- Gate C sign-off on True Round with addendum 1.
- Re-run in the Supabase SQL Editor (pending since the build): `supabase/curriculum.sql`, `supabase/catalog.sql`, `supabase/rewards.sql`.
