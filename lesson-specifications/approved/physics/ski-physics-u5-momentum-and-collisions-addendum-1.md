---
slug: ski-physics-u5-momentum-and-collisions
sport: ski
stage: spec
status: approved
approved_by: owner
previous: lesson-specifications/approved/physics/ski-physics-u5-momentum-and-collisions.md
written: 2026-12-16
fixes: review finding B1 (blocker), and records N6 (already applied)
approved_on: 2026-12-17
approval_note: 'Approved in chat (Gate B): "I approve on both", in answer to "Do you also approve the Soft Landings addendum?". Approved as written; open question 1 keeps the drafted wording, and open question 2 (new numbers for the guided items) is not taken up.'
---

# Spec addendum 1: Soft Landings, the same-momentum question

**Mathlete Ski · Physics · Unit 5: Momentum, Impulse, and Collisions** · lab `learning-lab/soft-landings/` (id `soft-landings`)

> **What this is.** The review (`lesson-specifications/reports/ski-physics-u5-momentum-and-collisions-review.md`, 2026-12-11) failed the lab on one sentence of the approved spec: blocker B1. Lesson 1's written question `mo-write` says that of two skiers with the same momentum, the heavier one is "harder to stop in a short distance". **That's false.** This addendum rewrites that one question, with its sample answer, rubric and hints. It also records review finding N6, the change to `cm-line` hint 2, which the owner approved and which is already built.
>
> Everything else in the approved spec stays as it is. The addendum adds no real-world claims and changes no numbers: the 50 kg and 75 kg skiers and 600 kg·m/s are the spec's own.

## 1. Why the old wording is wrong

For two skiers with the same momentum p:

- **Same impulse.** Stopping either one takes the same impulse, J = Δp = p. With the same push, it takes the same time.
- **Different energy.** KE = p² ÷ 2m, so at the same momentum **the lighter skier carries more energy**.
- **Different distance.** A steady push F stops a skier in a distance d = KE ÷ F. So with the same push, the lighter skier needs **more** distance, not less.

With the spec's numbers, 600 kg·m/s each:

| | 50 kg at 12 m/s | 75 kg at 8 m/s |
|---|---|---|
| Momentum | 600 kg·m/s | 600 kg·m/s |
| KE | 3600 J | 2400 J |
| Stopping distance with the same push | 1.5 × the 75 kg skier's | 1 × |

So the heavier skier is *easier* to stop in a short distance. The old sample answer got around this by switching to "a heavier skier at the same speed", which is a different comparison, and it's dropped.

## 2. The new A7 row (replaces `mo-write`)

| id | skill | level | type | Prompt | Answer | Hints | Feedback | Traps |
|---|---|---|---|---|---|---|---|---|
| `mo-write` | momentum-vs-energy | Application | written | Marlo asks: "Two skiers have the same momentum. Why does stopping each one take the same impulse, but the lighter, faster one needs more room (a longer run-out or a deeper pad) to stop with the same push?" Explain with p and KE. Then reflect: where in skiing have you noticed mass and speed mattering differently? | **Rubric:** (1) the same momentum needs the same impulse, so the same push for the same time; (2) KE = ½mv², and speed is squared, so the lighter, faster skier carries more energy; (3) a push works over a distance, so more energy needs more distance (or more padding) for the same push. | 1. What does stopping each one take: what has to change, and by how much? 2. Impulse is push × time; work is push × distance. Which one does each quantity decide? 3. Compare ½mv² for each skier: which number gets squared? | A model answer is shown after submitting. | none |

**Model answer** (shown after submitting; its numbers come from the lab's model, as now):

> The same momentum needs the same impulse to stop, so the same push for the same time. But KE = ½mv², and speed is squared, so the lighter, faster skier carries more energy: 3600 J against 2400 J at 600 kg·m/s each. A push takes energy away over a distance, so with the same push the lighter skier needs 1.5 times as far to stop. That's why a run-out or a crash pad has to be sized for energy, not just momentum.

The "cat track" sentence of the old sample answer is removed.

## 3. Recorded: `cm-line` hint 2 (review N6, already built)

A7's hint 2 for `cm-line` was "(0 + 100) ÷ 100", which is effectively the answer. The owner approved the change on 2026-12-11, and the built lab already reads:

> Put the skier at 0: (75 × 0 + 25 × 4) ÷ (75 + 25).

This addendum makes that the spec's wording.

## 4. A10: the numbers

Recomputed on 2026-12-16 with the lab's own model, `learning-lab/soft-landings/logic/model.js`:

```
node --input-type=module -e "import * as m from './learning-lab/soft-landings/logic/model.js'; …"
p 600 600 KE 3600 2400 ratio 1.5 M 75
```

- p = 50 × 12 = 75 × 8 = 600 kg·m/s
- KE = ½ · 50 · 12² = 3600 J; ½ · 75 · 8² = 2400 J
- distance ratio at the same push = 3600 ÷ 2400 = 1.5

## 5. Part B: what to build

- In `logic/questions.js` (`WRITTEN['mo-write']`), replace the prompt, the hints and the `sample` with §2. The `sample` computes its numbers (`ke(50, 12)`, `ke(M, 8)`, `momentum(50, 12)`, and the ratio `ke(50, 12) / ke(M, 8)`), never as typed values.
- `scripts/test-soft-landings.mjs`:
  - The prompt no longer says the heavier skier is harder to stop in a short distance.
  - The sample's ratio is 1.5, computed.
  - The "cat track" sentence is gone.
- The Landing Report prints the new prompt (no code change expected).
- **Acceptance:** `test-soft-landings`, check-site and the offline suites pass. A re-review of B1 changes the verdict from FAIL.

## 6. Recorded after review 2 (2026-12-17): the order of `mo-ke-light` and `mo-compare`

Review 2 (`lesson-specifications/reports/ski-physics-u5-momentum-and-collisions-review-2.md`, finding I2) found that `mo-compare`'s solution, "½·50·12² = 3600 J > ½·75·8² = 2400 J", appears as soon as it's answered, just before `mo-ke-light` asks for the same 3600 J. The owner approved the fix on 2026-12-17 ("I approve"): **A7 now lists `mo-ke-light` before `mo-compare`**, and the lab asks them in that order. The student works out 3600 J first, and `mo-compare`'s solution then confirms it. No wording or number changes.

## Open questions for the owner (Gate B)

1. **The wording.** "more room (a longer run-out or a deeper pad)" keeps the snow-park setting without giving any safety advice. Is that wording OK?
2. **Optional, from review finding I1 (spec part).** A6's worked examples use the same numbers as the guided items that follow (`mo-p/px/py`, `im-perp/efh-slope/j/favg`, `co-total/stick/ke-before/ke-lost`, `cm-height`). This addendum leaves them as they are. Giving the guided items new numbers would be a second, larger addendum.
