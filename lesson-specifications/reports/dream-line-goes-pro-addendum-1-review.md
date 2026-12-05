---
slug: dream-line-goes-pro-addendum-1
stage: review
verdict: pass
previous: lesson-specifications/reports/dream-line-goes-pro-addendum-1-implementation.md
reviewed_on: 2026-12-05
---

# Review: The Dream Line Goes Pro, addendum 1

**Spec:** `lesson-specifications/approved/algebra-1/dream-line-goes-pro-addendum-1.md` · **Lab:** `learning-lab/dream-line-goes-pro/` · **Rubric:** `curriculum/review-rubric.md`

**Independence.** The same assistant wrote this addendum, built it and is now reviewing it. To make up for that, the review recomputes every value with a script separate from the lab's tests. It also adds browser probes for things the build's run didn't cover: choice questions by keyboard, hints and solutions, reload persistence, partly finished old stages, and the report. The owner may want a second pair of eyes on the student-facing wording.

## Summary

| # | Category | Rating | Key evidence |
|---|---|---|---|
| 1 | Mathematical accuracy | PASS | All 16 A7 answers were recomputed with the kit's engines (`addendum-keys.mjs` 103/0) and by plain arithmetic in the lab's suite. Every solution and computed text agrees: 27, 42 ≠ 42.5 (8.5), p = 7, 7, 10x + 10, 6, 6.5, none, 0.5 h, A/l, h/v, 36 min, x < 4, a ray from −2, 2 ≤ x ≤ 6, r ≤ 15. |
| 2 | Answer keys and checking | PASS | Every accepted form is accepted, and every trap returns its code. Wrong forms are explained without counting as a try: the bare `p = 7`, the unsimplified `6x + 10 + 4x` and the unsolved `6 ≤ 3x ≤ 18`. `kc-op-4` accepts `150 ≥ 30 + 8r` (the G5 kit fix). In the browser, `kc-ga-2` "Yes" gave "Work out 5 × 8.4 and compare it with 42.5." and recorded `arithmetic`. |
| 3 | Instructional quality | PASS | Each stage now runs hook → objectives → activities → knowledge check → practice → badge (framework §3). There is one question per objective, and each stage's check covers all of its topic's skills (3/3, 3/3, 3/3, 3/3, 4/4). Hints build up step by step, and the three-hint scan's matches were all false positives (the 7 in "+ 7", the 6 in "+ 6"). |
| 4 | Sport authenticity and honesty | PASS | No new real-world claims. `kc-sd-3`'s riders are labelled "A hypothetical climb", `kc-fm-2` defines vertical speed as h/t with no real figures, and the credits and crew-hours are the lab's fictional ones. The board's fictional-numbers note still covers them (B6). |
| 5 | Curriculum alignment | PASS | 16 new kinds (104 → 120), each tracked to its skill. `kc-fm-1` and `kc-fm-2` map to both literal-equation skills through the `rearrange` idea, as before. `curriculum.sql` gained the 16 rows. Topic links are unchanged and still open each stage. |
| 6 | Functionality | PASS | Tests 85/85, check-site 539/539, all offline suites pass. Browser checks: build run 28/0, regression runs 15/0, 9/0, 53/0 and 28/0, and this review's probes found nothing wrong. Option (a) works for a returning student, a new student and a partly finished stage. |
| 7 | Accessibility | PASS | The objectives are an `aside` labelled "Learning objectives". Knowledge-check questions work by keyboard: radio + Space, Check by Enter, and focus stays on Check. The number-line question works with arrow keys. At 390 px there's no sideways scroll and no target under 44 px. |
| 8 | Student experience | PASS | Short, clear cards ("Question n of 3"), the familiar card style, encouraging feedback, and the badge note mentions the knowledge check. Returning students keep their badges but can still try the new questions. |

**Overall verdict: PASS.** No category needs revision. Two nits follow.

## Findings (most severe first)

| # | Severity | Category | Where | What's wrong | Concrete failing case | Suggested fix |
|---|---|---|---|---|---|---|
| N1 | nit | Student experience | `logic/questions.js` `kc-cr-3` | The prompt says "Write the equation, then find x", but the card has only an answer box for x. The equation isn't asked for or saved. This follows the spec's prompt, so it isn't a build deviation. | The card's only label is "x". | Add the kit's `working: true` box ("Your working, saved with your answer"), so the equation is kept for the tutor. Or reword the prompt to "Set up the equation, then find x." |
| N2 | nit | Functionality (tests) | `scripts/test-dream-line-goes-pro.mjs`, check "each stage's objectives cover its topic's skills" | The check's second half is always true (`size >= counts[m] - 0`), so it only tests the objective counts. Skill coverage was confirmed separately in this review (all 16 skills). | It would still pass if a knowledge-check question were mapped to the wrong skill. | Compare each stage's knowledge-check skills with the topic's skill list exactly. |

## Spec vs build

| Spec section | Built | Deviation |
|---|---|---|
| A2 objectives | All 16, word for word, before Activity 1 on each stage | none |
| A6 order and card text | Objectives → activities → `gp-<stage>-kc` → practice; "Knowledge check · Check your understanding"; "A few questions on this stage's objectives…" | none |
| A7 questions | All 16 prompts match the spec word for word (checked by script), with three hints, solutions, accepted forms and traps as listed | none (N1 is the spec's own wording) |
| A9 | Final unchanged; stage completion includes the knowledge check | none |
| B2 reuse | Unit 1's objectives style; `ask()` types and the lab's number line; "Knowledge check" in the tutor's jump links; no kit change | none |
| B4 | 120 kinds; ideas map through `PRO_IDEAS`; `curriculum.sql` regenerated | none |
| B7 / option (a) | `LAB.migrate` + `kept`; tests and browser runs cover returning, new and partly finished students | none |

## Evidence log

```
node scripts/test-dream-line-goes-pro.mjs → 85/85 checks passed.
node scripts/check-site.mjs               → 539/539 checks passed.
addendum-keys.mjs (A10)                   → 103 passed, 0 failed
gp-review.mjs (every question, including kc-*) → 455 passed, 0 failed
Wording and skills probe: all 16 objectives and prompts appear in the spec; skills covered per stage 3/3, 3/3, 3/3, 3/3, 4/4
Offline suites (build run, unchanged since): all pass (29 suites, listed in the implementation report)

Browser, reviewer probes (e2e/gpa-review.mjs), no page errors:
  kc-ga-2 by keyboard: "Yes" → "Work out 5 × 8.4 and compare it with 42.5." (focus stays on Check); 3 hints in order;
    "Show the solution" offered; "No" → "Right."; record: 2 attempts, 3 hints, codes [arithmetic]
  kc-cr-2 "6x + 10 + 4x" → "That's equal to the answer, but it isn't simplified yet…", no attempt recorded
  kc-cr-3 right, then reload → "You've already got this one."; the card's only input label is "x" (N1)
  old garage list complete but practice not, crew complete → kept ["crew"], badges ☆★☆☆☆;
    after the garage knowledge check + practice → ★★☆☆☆
  report: accuracy-by-topic counts include the new questions
  objectives: ASIDE, aria-label "Learning objectives", 3 items on Stage 4
Build's browser run (gp-addendum.mjs) re-run during the build: 28 ok, 0 failed
```

Screenshots looked at: Stage 1's objectives (desktop) and the Stage 5 knowledge check (390 px), from the build. The review probes were checked through their text output.

## Not verified

- **Signed-in progress:** the live-Supabase suites weren't run, so signed-in progress wasn't exercised. The badge record is per device, as in Unit 1.
- **Real devices:** no real phone or screen reader was used.
- **The final:** it wasn't re-run end to end here. It's unchanged by the addendum, and gp-fixes (15/0) covers its pass rule.

## Changes made during review

None.

## Fixes applied after review (2026-12-05)

The owner approved both nits in chat: "I approve N1 and N2, and sign off Gate C".

| # | What changed | Where |
|---|---|---|
| N1 | `kc-cr-3` now has the kit's working box ("Your working (saved with your answer)"), so the student's equation is saved with the answer for the tutor. The prompt and grading are unchanged. | `logic/questions.js` (`working: true`) |
| N2 | The check now compares each stage's knowledge-check skills exactly with its topic's skills, and checks one objective per skill. A second check confirms `kc-cr-3` keeps its working. | `scripts/test-dream-line-goes-pro.mjs` |

### Checks after the fixes

```
node scripts/test-dream-line-goes-pro.mjs → 86/86 checks passed.
node scripts/check-site.mjs               → 539/539 checks passed.
node scripts/build-classes.mjs            → curriculum.sql unchanged by these fixes (still +16 rows from the build)
Browser gpa-n1.mjs: kc-cr-3 labels ["x", "Your working (saved with your answer)"]; recorded answer
  "6 | Working: 4(x + 2.5) + 6 = 40", correct; no page errors
Browser gp-addendum.mjs (re-run) → 28 ok, 0 failed
```

## Gate C

**Signed off by the owner on 2026-12-05** ("I approve N1 and N2, and sign off Gate C"). This covers addendum 1 and, with review fixes G1–G9 applied (`dream-line-goes-pro-review.md`), The Dream Line Goes Pro as a whole.

Owner action still open: re-run `supabase/curriculum.sql`, so the 16 knowledge-check questions save to accounts.
