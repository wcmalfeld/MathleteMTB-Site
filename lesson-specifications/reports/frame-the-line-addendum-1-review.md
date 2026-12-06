---
slug: frame-the-line-addendum-1
stage: review
verdict: pass
previous: lesson-specifications/reports/frame-the-line-addendum-1-implementation.md
reviewed_on: 2026-12-05
---

# Review: Frame the Line, addendum 1

**Spec:** `lesson-specifications/approved/algebra-1/frame-the-line-addendum-1.md` · **Lab:** `learning-lab/frame-the-line/` · **Rubric:** `curriculum/review-rubric.md`

**Independence.** The same assistant wrote this addendum, built it and is now reviewing it. To make up for that, the review:
- recomputes every A10 value and every new question with scripts separate from the lab's tests
- compares the A7 fields (prompts, hints, solutions, options, codes and feedback) with the spec by script
- adds browser probes the build's run didn't cover: hints and solutions one at a time, the keyboard, reload persistence, partly finished old stages, the tutor panel and settings, the final's pass mark, the written explanation in the report, reduced motion, 390 px, and a NaN/null scan of every page

The owner may want a second pair of eyes on the student-facing wording.

## Summary

| # | Category | Rating | Key evidence |
|---|---|---|---|
| 1 | Mathematical accuracy | PASS | All A10 values recomputed independently, including `kc-wr-2` = (3650 − 1700) ÷ (5 − 2) = 650. All 18 knowledge-check questions and all 6 "More graphs" sheets re-checked (`addendum-review.mjs`: 245 passed, 2 wording differences, N1). Prediction reveals are computed from the model, not typed in. |
| 2 | Answer keys and checking | PASS | Every listed form is accepted, every trap is rejected with its code, random wrong values are rejected, and each choice question has exactly one right option. The interval questions' new traps return their own messages. Two hint wordings differ from A7 (N1). One right option carries feedback that is never shown (N4). |
| 3 | Instructional quality | PASS | Every stage now runs objectives → activities (with a prediction) → knowledge check → independent practice → badge, as A6 sets out. Hints show one at a time, and the solution is offered only after two tries. Wrong picks name the mistake. The written explanation sits in the final's Part B. One nit: some predictions can be answered from the workbench's *Advanced* view (N2). |
| 4 | Sport authenticity and honesty | PASS | No new real-world claims. The new scenarios (e-bike rentals, the drone booking, storage cards) are fictional and labelled, and the lab's cost and storage disclaimers still show on the board and in Stages 3 and 4. |
| 5 | Curriculum alignment | PASS | 126 kinds in `questionKinds()`, all 126 mapped in `activities.mjs` (none unmapped, none extra). Each stage's knowledge check covers its topic's skills (the 18 mappings are listed in the evidence). `curriculum.sql` lists 126 kinds (check-site). Standards unchanged. |
| 6 | Functionality | PASS | Tests 96/96, check-site 541/541, all 29 offline suites pass. Browser: this review's probes 27 passed, and the 3 failures were problems in the probes themselves (explained in the evidence); the build's runs were 25/0 and 9/0; no page errors. Reload keeps predictions, answers and the practice sheet. The final certifies at 10 of 12 on the first try. |
| 7 | Accessibility | PASS | Choice questions work by keyboard. Plot points can be placed by keyboard: Tab to "Place point", then Enter. The objectives aside is labelled. With reduced motion on, nothing animates. At 390 px there's no sideways scroll, and every new button is at least 44 px. |
| 8 | Student experience | PASS | The new cards match the rest of the lab: "Question n of N", an encouraging line, "New graph". Returning students keep their badges. The written explanation appears on the report as "Certification · written explanation (not marked)". One nit on the sample answer's wording (N3). |

**Overall verdict: PASS.** All eight categories pass. There are four nits, and one deviation needs the owner's sign-off: the `interval.js` kit change (D1).

## Findings (most severe first)

| # | Severity | Category | Where | What's wrong | Concrete failing case | Suggested fix |
|---|---|---|---|---|---|---|
| D1 | deviation (sign-off) | Spec vs build | `learning-lab/lesson-kit/interval.js` | B2 said "no kit changes". The build added opt-in `traps: [{ text, code, message }]` to the kit's interval checker so that `kc-dr-3`'s A7 traps get their own messages. It's opt-in: nothing changes for other labs, and every offline suite passes. The kit names no lab (check-site). | Without it, `kc-dr-3`'s trap "(0, 8]" got only the generic "not quite" message instead of the spec's feedback. | Sign off on the kit change (recommended), or ask for the traps to move into the lab. |
| N1 | nit | Answer keys / instructional | `logic/questions.js` `kc-ps-1` (via the `ps()` helper) | Hints 1 and 2 come from the lab's shared point-slope helper, not A7's wording. Neither is wrong. This is the same pattern as Map the Line's N1. | Hint 1: "Point-slope form: y − y₁ = m(x − x₁)." (spec: "y − y₁ = m(x − x₁)."). Hint 2: "The point is (4, 980); the slope is 75." (spec: "… m = 75."). | Pass A7's hints to `ps()` (it takes `hint` options), and add `kc-ps-1` to the suite's wording check. |
| N2 | nit | Instructional quality | `frame-the-line.js`: the workbenches in Stages 3, 4 and 6 | Each workbench sits above the stage's prediction and has an *Advanced* view, off by default, that already gives the answer. Unlike Map the Line's R1, a student has to open the Advanced toggle to see it, so it's a nit, not a blocked step. The workbenches predate the addendum, and A6 put the predictions where they are. | Stage 3, Advanced: "C − 3060 = 420(d − 3) = 420d − 1260 → C = 420d + 1800" and "Point-slope and slope-intercept forms can describe the same line", above "one line or two?". Stage 4, Advanced: "(0, 600) and (15, 0)", above "which intercept tells you when the card is full?". Stage 6: "Repeated outputs are fine…", above "is it a function?". | Optionally, keep the Advanced view's last line locked until the prediction is made, or move those lines into the reveal. Or leave as is. |
| N3 | nit | Student experience | `frame-the-line.js` `explainBox` sample | The sample answer uses the unit's general wording, not the spec's. | Built: "480 is the fixed cost: $480 before any days. 135 is the rate: each day adds $135." Spec: "$480 to book the drone before any flight days…" | Pass the round's own nouns ("flight days") to the sample. |
| N4 | nit | Answer keys | `kc-fn-1` (and the older `fx-func`, `ff-func`) | The right option carries wrong-answer feedback ("An input repeats with a different output."). It's never shown, because `ask.js` shows feedback only for wrong picks. This pattern predates the addendum. | None that a student sees. | Remove the dead feedback when the file is next edited. |

## Spec vs build

| Spec section | Built | Deviation |
|---|---|---|
| A2 objectives | Every stage opens with its objectives aside, word for word | none |
| A6 predictions | Six predictions in the stated places, with computed reveals, stored as `pred:` data | N2 (Advanced view, pre-existing) |
| A6 order and card text | objectives → activities → knowledge check → practice → badge; "Knowledge check · Check your understanding" | none |
| A7 knowledge checks | All 18: prompts, levels, answers, forms, traps and codes | N1 (two hint wordings) |
| A7 new practice | "More graphs", six computed sheets with "New graph" | none |
| A7 written explanation (F5) | `fb-explain` in Part B of the final, not marked, shown on the report and in the tutor panel | N3 (sample wording) |
| A9 | Pass at 10 of 12 on the first try, unchanged | none |
| B2 reuse | The kit's `predict()`, `ask()`, `plotPoints` and practice box | D1 (`interval.js` traps) |
| B4 | 126 kinds tracked; `curriculum.sql` regenerated | none |
| B5 | Keyboard, labels, 390 px, reduced motion | none |
| B7 / option (a) | Badges already earned are kept (`keepEarlierBadges`), tested for new and returning students; partly finished stages behave as specified | none |

## Evidence log

```
node scripts/test-frame-the-line.mjs → 96/96 checks passed.
node scripts/check-site.mjs          → 541/541 checks passed.
Offline suites (all 29; live-Supabase suites not run) → 29 run, 0 failed

addendum-review.mjs (independent: 18 knowledge checks, 6 graph sheets, A7 fields)
  → 245 passed, 2 failed: both are kc-ps-1 hint wording (N1)

Curriculum mapping (activities.mjs vs questionKinds()):
  kinds 126, mapped 126, unmapped [], extra []
  kc-wr-1 → from-context, from-slope-and-point   kc-wr-2 → from-context, from-two-points   kc-wr-3 → from-context
  kc-si-1 → identify-m-and-b   kc-si-2 → interpret-m-and-b   kc-si-3 → rewrite-to-slope-intercept
  kc-ps-1 → write-point-slope   kc-ps-2 → convert-forms   kc-ps-3 → write-point-slope, choose-a-form
  kc-gr-1 → graph-slope-intercept   kc-gr-2 → graph-intercepts   kc-gr-3 → horizontal-vertical
  kc-dr-1 → find-domain-range   kc-dr-2 → reasonable-domain   kc-dr-3 → find-domain-range, interval-notation
  kc-fn-1 → is-it-a-function   kc-fn-2 → evaluate-f-of-x   kc-fn-3 → interpret-notation

Browser, reviewer probes (e2e/ftr-add-review.mjs) → 27 passed, 3 failed; all 3 failures were the probe's own:
  - the tutor-panel check first opened the wrong route (the board is #board); re-run → passed:
    the panel lists "Certification round 1: what m and b mean: 480 is the booking fee and 135 is added each flight day."
  - the NaN/"undefined" scan on #graph and #final matched the maths text "the slope is undefined" and
    "vertical, slope undefined"; no NaN, null or [object Object] on any page
  Hints one at a time; "Show the solution" only after two tries; wrong picks name the mistake
  Choice by keyboard; plot point by Tab to "Place point" + Enter
  Reload keeps the prediction and its reveal, the knowledge-check answer and the practice sheet
  Tutor turns predictions off → the activity shows straight away
  Option (a), partly finished: plan and budget kept, final still locked
  Final certifies at 10 of 12 first try; the report shows the written explanation
  Reduced motion: 0 animated elements; 390 px: no sideways scroll, new buttons ≥ 44 px; no page errors
Build's runs (code unchanged since): ftr-addendum.mjs 25/0, ftr-fixes.mjs 9/0
```

Screenshots looked at: the Stage 3 knowledge check at 390 px (`ftar-kc-390.png`), the prediction at 390 px (`ftar-predict-390.png`) and the session report with the written-explanation card (`ftar-report.png`).

## Not verified

- **Signed-in progress:** the live-Supabase suites weren't run. Badge-keeping is per device, as in the other Algebra 1 labs.
- **SQL:** `curriculum.sql` was regenerated and its 126 kinds checked by check-site, but it wasn't run against the database.
- **Real devices:** no real phone or screen reader was used.

## Changes made during review

None.

## Gate C (2026-12-05)

The owner signed off in chat: "I sign off." This covers Gate C and the `interval.js` kit change (D1). No fixes were requested, so N1–N4 stay open as optional nits.
