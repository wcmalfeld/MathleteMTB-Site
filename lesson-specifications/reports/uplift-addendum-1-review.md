---
slug: uplift-addendum-1
stage: review
verdict: pass (signed off at Gate C 2026-12-06; N1 and N2 fixed)
previous: lesson-specifications/reports/uplift-addendum-1-implementation.md
reviewed_on: 2026-12-06
---

# Review: Uplift, addendum 1

**Spec:** `lesson-specifications/approved/algebra-1/uplift-addendum-1.md` · **Lab:** `learning-lab/uplift/` · **Rubric:** `curriculum/review-rubric.md`

**Independence.** The same assistant wrote this addendum, built it and is now reviewing it. To make up for that, the review:
- recomputes every value with plain arithmetic (Cramer's rule), not the lab's `systems.js`
- compares every A2 objective and every A7 field (level, prompt, hints, solution, right option, wrong options, codes and feedback), plus each worked example's steps, with the spec by script
- adds browser probes the build's run didn't cover:
  - a knowledge-check question's hints and solution
  - a stage left half-finished under the old lists
  - the worked example by keyboard
  - the tutor's jump links and the report
  - real word counts behind the times
  - screenshots of all four worked examples

The owner may want a second pair of eyes on the student-facing wording.

## Summary

| # | Category | Rating | Key evidence |
|---|---|---|---|
| 1 | Mathematical accuracy | PASS | Every A10 value recomputed independently: WE1 (4, 40), WE2 (8, 6), WE3 (5, 8), WE4 (3, 9); the 12 knowledge-check answers (3, 8), same line, (9, 72), (5, 9), (1, 6), (4, 3) fits only the first, (5, 3), (2, 5), (4, 13), (24, 16), (8, 62), t = 7. Every intermediate step in the worked examples (10x = 80, 7x = 35, 0.20x = 0.6, 24x = 80 for the no-parentheses slip) checks out. The lab's stored answers match. |
| 2 | Answer keys and checking | PASS | Equivalent forms are accepted (3.0, " 3 ", 8.00, 62.00, 7.0, 7.00); every trap is rejected with its own code; random wrong pairs are rejected; a half-right pair (5, 11) marks x right and y wrong. Each choice question has exactly one right option, and every wrong option's code and feedback matches A7. One kit limitation, not new: "$62" typed with the dollar sign is "unreadable" (N4). |
| 3 | Instructional quality | PASS | Every stage now runs objectives → activities with the prediction → worked example (open, first in the reveal) → knowledge check (one question per objective) → independent challenge → badge. Each worked example has a title, numbered steps, a check and a closing line that interprets the answer. Stage 3's example models scaling just before an activity that needs none (N1). |
| 4 | Sport authenticity and honesty | PASS | No new real-world claims. Every new scenario is labelled "fictional" in its prompt or intro, and sits under the stage's existing price, soil or crew notes. The F6 rewording (no Davis or IMBA attribution) still holds. |
| 5 | Curriculum alignment | PASS | 114 kinds, all tracked (102 + 12). Each knowledge-check question maps to exactly its objective's skill (`kc-sh-1` → solve-by-graphing … `kc-mt-3` → mixture-and-rate), so every stage's check covers all three of its skills. `curriculum.sql` has 36 lines for the new kinds. The A2 objectives match the spec word for word. Topic pages still link to `#shuttle`, `#fleet`, `#workshop` and `#mountain`. |
| 6 | Functionality | PASS | test-uplift 123/123, check-site 598/598, 34 offline suites pass. Browser: build run 41/0, earlier review walkthrough 27/0, this review's probes 7/0, no page errors. Returning students keep their badges, and a stage whose old questions are done but whose practice sheet isn't is **not** kept. The certification still needs 8 of 10 right on the first try. |
| 7 | Accessibility | PASS | The objectives note is labelled. The worked example's summary takes keyboard focus, and Enter folds and unfolds it. Focus is visible in the knowledge check. `kc-sh-1`'s graph has a text label naming both lines. No new animation. At 390 px: no sideways scroll, and the new controls are at least 44 px. |
| 8 | Student experience | PASS | The examples are short and read cleanly on a phone (screenshots of all four). The cards read "Question 1 of 3", with hints, then a solution after two tries. The tone is encouraging. The times now match the work: measured word counts give 55, 50, 50 and 60 min by the course rule, within the shown ranges. The steps are full sentences set in a monospace font (N3). |

**Verdict: PASS.** Every category passes. The four findings are nits, and none blocks sign-off.

## Findings (most severe first)

| # | Severity | Category | Where | What's wrong | Concrete failing case | Suggested fix |
|---|---|---|---|---|---|---|
| N1 | nit | 3 | Stage 3, Activity 2 (`worked(ctx, 'workshop')`); spec A6 | The worked example models scaling, right after a prediction whose answer is "y, no multiplying needed", and just above the activity's own system (4x + 3y = 470, 2x + 3y = 310), whose y terms already match. Scaling itself is taught in Activity 4. | A student predicts "y", sees an example that multiplies first, then meets a system that doesn't need it, and may scale unnecessarily. | Add one bridging line before the steps, such as "Your invoices already line up. Here's what to do when they don't." Or move the example to the start of Activity 4. Either is a small spec change (A6). |
| N2 | nit | 3 | `WORKED.shuttle` steps 1, 2 and 4 | The wording is a little shorter than A6: "Write each plan:" (A6: "Write each plan as an equation:"), "0 rides: $20 and $8." (A6: "at 0 rides, $20 and $8."), and "Check in both:" (A6: "Check in both equations:"). The numbers are identical. | Only the spec comparison shows it; the meaning is the same. | Use the A6 wording (a three-phrase build edit). |
| N3 | nit | 8 | the shell's `explain()` (`ls-mono` on every step) | Each step is set in monospace, so prose like "Neither variable lines up yet. Multiply every term …" reads heavier than the surrounding text at 390 px. Pump Track Architect's steps are pure algebra, so it shows less there. | Stage 3's step 2 wraps to five monospace lines on a phone. | Leave as is (it's the kit's shared style), or have the kit set only the maths in monospace. That's a kit change that would touch Pump Track Architect too. |
| N4 | nit (pre-existing) | 2 | `lesson-kit/validate.js` `parseNumber` | A dollar sign typed into a money field is "unreadable". This affects every money field in the lab, for example `op-a-sol` with "$12", not just `kc-mt-2`. The field already shows "$" beside the box. | `kc-mt-2` with C = "$62" → "Enter a number like 9.2 …" | Leave, or accept a leading "$" in the kit's parser in a separate change. |

The spec's bold "**and**" in `kc-sh-2`'s feedback is plain text in the lab, because feedback is plain text; that isn't a finding.

## Spec vs build

| Spec section | Build | Match |
|---|---|---|
| A2 objectives (12) | `STAGE_OBJECTIVES`, shown first in each stage | word for word |
| A6 sequence | objectives → activities → worked example in the prediction's reveal → knowledge check → independent challenge → badge (check-site enforces the order) | ✓ |
| A6 worked examples (4) | `WORKED`, open, first in the reveal; Stage 4's crew prediction unchanged | numbers identical; WE1 wording shorter (N2) |
| A7 questions (12) | `kc-sh-1` … `kc-mt-3`: levels, prompts, hints, solutions, right options, wrong options, codes and feedback | all equal (script); `kc-sh-2` bold is plain text |
| A9 certification | unchanged, first-try rule | ✓ |
| A9a times | 50–55, 45–50, 50–55, 55–60 min; "about 4 hours, over several sessions" | ✓ (measured counts confirm) |
| B2 reuse | the objectives note, `ctx.explain`, `act(… 'Knowledge check', 'Check your understanding')`, the existing helpers, `SECTIONS`; no kit change | ✓ |
| B4 kinds and ideas | 114 kinds, ideas as in the table, `curriculum.sql` rebuilt; `rewards.sql` unchanged | ✓ |
| B5–B6 | text steps, labelled graph, 390 px, disclaimers unchanged | ✓ |
| B7 acceptance 1–8 | all met (tests, check-site, browser run) | ✓ |
| Owner decision (a) | `keepEarlierBadges`, `LEGACY_STAGES`, `kept`, `migrate`: tested in Node and the browser, including the partly finished case | ✓ |

## Evidence log

```
$ node <scratchpad>/upl/rev-add1.mjs "$PWD"          # independent arithmetic + spec comparison
64 passed, 6 failed
  failures: "$62" unreadable (N4, pre-existing); the 4 WE title checks and the WE4 step count are
  parser artifacts (the spec's titles end with "." and the WE4 parse ran into Part B's list;
  its six real steps match)
  differences: kc-sh-2 feedback bold markup; WE1 steps 1, 2 and 4 wording (N2). Nothing else:
  every prompt, hint, solution, level, right option, code and feedback equals A7.

$ node scripts/test-uplift.mjs                       → 123/123 checks passed.
$ node scripts/check-site.mjs                        → 598/598 checks passed.
offline suites (34, the live-Supabase seven skipped)  → 34 run, 0 failing
topic pages → learning-lab/uplift/?from=…#shuttle / #fleet / #workshop / #mountain (and the lab's opening)

ideas and skills: kc-sh-1 → solve-by-graphing, kc-sh-2 → number-of-solutions, kc-sh-3 → interpret-intersection,
  kc-fl-1 → solve-by-substitution, kc-fl-2 → choose-variable, kc-fl-3 → check-system-solution,
  kc-ws-1 → solve-by-elimination, kc-ws-2 → scale-equations, kc-ws-3 → choose-method,
  kc-mt-1 → model-with-systems, kc-mt-2 → break-even, kc-mt-3 → mixture-and-rate
  kinds 114, tracked 114, skills 12; curriculum.sql: 36 lines for uplift:kc-*

$ node e2e/upl-add1.mjs …                            → 41 ok, 0 failed   (the build's run, re-run)
$ node e2e/upl-review.mjs …                          → 27 ok, 0 failed   (the first review's walkthrough)
$ node e2e/upl-add1-review.mjs …                     → 7 ok, 0 failed
  measured (all predictions made, 390 px): shuttle 1,864 words / 25 questions incl. 2 practice;
  fleet 1,304 / 24; workshop 1,386 / 26; mountain 1,977 / 29
  → by the course rule: 55.9, 48.7, 52.2, 60.7 → 55, 50, 50, 60 min (shown: 50–55, 45–50, 50–55, 55–60)
  ok kc-ws-1: three hints come one at a time
  ok kc-ws-1: after two wrong tries the worked solution can be shown
  ok the worked example's summary takes keyboard focus; Enter folds and unfolds it
  ok the tutor panel offers a "Knowledge check" jump for each stage
  ok old Stage 2 questions done but its practice sheet not: the badge isn't kept
  ok the report shows the elimination topic with the knowledge-check answer counted
  ok no page errors
```

**Screenshots looked at (390 px):** all four worked examples, Stage 2's knowledge check, and the board for a returning student.

**The times.** The spec's word counts (A9a) were estimates and come in below the measured ones (1,435 vs 1,864 in Stage 1; 1,350 vs 1,977 in Stage 4). The rule still lands each stage inside its shown range, and the total stays at about 4 hours, so no change is needed.

## Not verified

- **A real screen reader, real phones, Safari and Firefox:** only headless Chrome.
- **Live Supabase saving:** the live suites weren't run, by rule.
- **The tutor panel's jump links:** checked only by their text on the board, not by following each one.
- **The photos' source and licence** (the first review's F5): still the owner's to record.

## Changes made during review

None.

## After the review (2026-12-06)

**Gate C: signed off by the owner.** "I sign off on Uplift addendum 1, fix N1 and N2". N3 and N4 are left as they are.

**Fixes applied:**
- **N1:** Stage 3's worked example now opens "Your invoices already line up. Here's what to do when they don't." before the two fictional invoices (`WORKED.workshop.intro`). This adds one line to A6's Stage 3 example, approved with the sign-off.
- **N2:** Stage 1's steps now use the A6 wording: "Write each plan as an equation:", "at 0 rides, $20 and $8. At 2 rides, …", and "Check in both equations:".

**Checks after the fixes:**
```
$ node scripts/test-uplift.mjs        → 124/124 checks passed (1 new: N1 and N2)
$ node scripts/check-site.mjs         → 598/598 checks passed
$ node <scratchpad>/upl/rev-add1.mjs  → no WE1 differences left (only the kc-sh-2 bold markup and the parser artifacts above)
$ node e2e/upl-add1.mjs …             → 41 ok, 0 failed
$ node e2e/upl-add1-review.mjs …      → 7 ok, 0 failed
```
