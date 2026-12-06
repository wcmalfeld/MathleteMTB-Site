---
slug: geometry-u7-circles
sport: mtb
stage: spec
status: approved
approved_by: owner
approved_on: 2026-12-06
approval_note: "Approved in chat: “approve the True Round fixes, go with your recommendations” (finding 1 by this addendum; build nits 2, 3 and 4 fixed; nits 5 and 6 left as they are)"
previous: lesson-specifications/approved/geometry/geometry-u7-circles.md
review: lesson-specifications/reports/geometry-u7-circles-review.md (finding 1)
---

# Spec addendum 1: True Round, final round A rolling distance

> **Renamed 2026-12-06 (owner, at Gate C):** this lab was specified, built and reviewed as **True Round**. It's now **Wheel Bench: Measure Every Circle**, id `wheel-bench`, at `learning-lab/wheel-bench/` (tests `scripts/test-wheel-bench.mjs`, write-up `docs/WHEEL-BENCH.md`). Lesson 5's badge is now **Ledge Line**. The text below keeps the original name; file paths are updated.

**Geometry · Unit 7: Circles** · lab `learning-lab/wheel-bench/` (id `wheel-bench`, was `true-round`)

> **What this is.** The 2026-12-06 review of True Round found one weak final item (finding 1). In round A of `f-cf-roll`, a 2,100 mm wheel rolls 1,000 turns, and the answer, 2,100 m, is the same number as the circumference in the prompt. A student who copies the prompt's number is marked right first try without converting units.
>
> This addendum **changes one value** in the approved spec (`geometry-u7-circles.md`). Everything else stays as specified and built.
>
> **No new real-world claims.** The rolling distance is a plain hypothetical with fictional numbers.

---

# PART A: EDUCATIONAL CONTENT

## A9 / A10. Final round A, `f-cf-roll`

| | Before | After |
|---|---|---|
| Round A numbers | C = 2,100 mm, n = 1,000 turns | C = 2,100 mm, **n = 900 turns** |
| Prompt | "A wheel rolls 2,100 mm per turn. How far does it go in 1,000 turns, in metres?" | "A wheel rolls 2,100 mm per turn. How far does it go in 900 turns, in metres?" |
| Answer | 2,100 m | **1,890 m** |
| Trap `half-circumference` | 1,050 | **945** |
| Trap `turns-units` | 2,100,000 | **1,890,000** |
| Hints | 2,100 × 1,000 mm. | 2,100 × 900 mm. |
| Solution | 2,100 × 1,000 = 2,100,000 mm = 2,100 m. | 2,100 × 900 = 1,890,000 mm = 1,890 m. |

Rounds B, C and D are unchanged: 2,250 × 800 → 1,800; 2,000 × 1,200 → 2,400; 2,300 × 600 → 1,380. None of their answers appears in its own prompt.

**Checks on the new value (A10 method):**
- The spec's key script (`A10`, the round data in its Node block) with round A's `roll: [2100, 900]`: **459 passed, 0 failed**. That includes no trap equal to an answer, and no final answer repeating a lesson answer.
- 1,890 isn't a number in its prompt, and it isn't an answer anywhere else in the lab.
- The answer stays a whole number of metres, as the calculator-free final requires.

The A10 "Final rounds" table row for `f-cf-roll` round A, and the key script's round A line (`roll: [2100, 1000]`) and recorded output (`"f-cf-roll":2100`, traps `[1050,2100000]`), are superseded by this addendum.

---

# PART B: IMPLEMENTATION

- `logic/model.js` `ROUNDS` A: `roll: [2100, 900]`. The prompt, hints, traps and solution all derive from it.
- `scripts/test-wheel-bench.mjs`: the round A numbers and the A10 value (1,890), plus a new check that in every round no circumference item's answer appears as a number in its own prompt.

## Owner decisions (2026-12-06)

Approved with the review's recommendations:
- **Finding 1:** this addendum.
- **Build nits fixed** (not spec changes):
  - 2: the opening says "about 3 hours with the final and Know Your Wheel".
  - 3: the BikeRadar quote ends "easier …", marking the cut.
  - 4: π coefficients of 1,000 or more show a thousands comma in the lab (1,361.61π). Typed answers are unaffected.
- **Left as they are:** 5 (the hook in the mission header and the first card is the shared shell pattern) and 6 (`kc-cf-3` hint 2 matches the spec).
