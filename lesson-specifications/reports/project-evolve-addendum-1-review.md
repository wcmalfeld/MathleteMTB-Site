---
slug: project-evolve-addendum-1
stage: review
verdict: pass
previous: lesson-specifications/reports/project-evolve-addendum-1-implementation.md
reviewed_on: 2026-12-06
---

# Review: Project Evolve, addendum 1

**Spec:** `lesson-specifications/approved/algebra-1/project-evolve-addendum-1.md` · **Implementation report:** `reports/project-evolve-addendum-1-implementation.md` (status complete) · **Lab:** `learning-lab/project-evolve/` · **Rubric:** `curriculum/review-rubric.md`

**Scope:** what the addendum changed:
- objectives
- worked examples
- the two new predictions
- the 12 knowledge-check questions
- times
- badges already earned

The rest of the lab was reviewed the same day (`reports/project-evolve-review.md`), and its build fixes were re-checked here only for regressions.

**Independence.** The reviewer is the same assistant that built the addendum, so the review isn't fully independent. To make up for that:
- **The spec's own text:** `ev/ev-add1-review.mjs` parses the spec (A2 objectives, A6 steps and closing lines, A7 prompts, hints, solutions and traps) and compares it word for word with what the lab builds.
- **The checkers:** the same script runs every knowledge-check answer, equivalent form, trap and a random wrong value through the kit's checkers, and recomputes the A10 numbers in plain floats.
- **A new set of browser probes:** `e2e/ev-add1-review.mjs` covers what the build's run-through didn't: a reload, the solution after two tries, keyboard-only prediction, focus rings, labels, reduced motion, the badge gate and the certification.
- **Re-run, not taken from the report:** the build's run-through (`e2e/ev-add1.mjs`) and every suite.

## Summary

| # | Category | Rating | Key evidence |
|---|---|---|---|
| 1 | Mathematical accuracy | PASS | Every A10 number was recomputed in plain floats and matches what the lab shows:<br>• 15a⁶<br>• 1.2 × 10⁵ ms = 120 s<br>• 350, 490, 686<br>• $3,150 … $1,080.45, year 4<br>• 4w⁵, 27p¹², 5/k³<br>• 7.2 × 10⁻⁴, 4.0 × 10⁶<br>• 798.6 vs 780<br>• $4,050 … $1,708.59, year 4<br>The worked examples' steps are computed from the engines, not typed in. |
| 2 | Answer keys and checking | PASS | 72 checker runs:<br>• every answer is accepted, with 20 equivalent forms (e.g. 7.2 × 10^-4, 900·1.15^t, .75^t·5400)<br>• every trap and wrong option is rejected with the spec's code<br>• a random wrong value is rejected<br>• hints 1 and 2 never contain the answer<br>Two form traps use the kit's message rather than the spec's (N3). `kc-pr-3` rightly refuses 5k⁻³, asking for positive exponents. |
| 3 | Instructional quality | PASS | Every stage now runs: objectives → activities with a prediction and a worked example before the graded work it models → knowledge check → independent challenge → badge.<br>The 12 objectives match A2 word for word, and every A7 prompt, hint, solution and feedback line matches the spec.<br>Two wording differences, both nits: `kc-tl-2`'s solution prints "4 × 10⁶" for "4.0 × 10⁶" (N1), and the worked-example intros add a linking sentence (N2). |
| 4 | Sport authenticity and honesty | PASS | No new real-world claims. Every new scenario says "fictional". The Stage 4 worked example closes with "It's an estimate, not a price", and sits under the existing MARKET_NOTE. The A11 source (SRAM "Proving Grounds") is in the lab's references, as context only. |
| 5 | Curriculum alignment | PASS | 133 kinds, all tracked to the unit's 12 skills (0 untracked). Each knowledge check has one question per skill. `curriculum.sql` was regenerated with the new kinds. |
| 6 | Functionality | PASS | test-project-evolve 72/72, check-site 599/599, all 34 offline suites pass. Build run-through 27/27 and review probes 11/11:<br>• a reload keeps a knowledge-check answer<br>• the badge waits for the last knowledge-check question<br>• returning students keep their badges; new students need the knowledge checks<br>• the certification opens once every stage is complete<br>• the report renders<br>• no page errors |
| 7 | Accessibility | PASS | A keyboard-only prediction (Space, Tab, Enter) reveals the worked example, and its summary folds with Enter. Knowledge-check inputs are labelled and show a focus ring. At 390 px with reduced motion everything renders, with no sideways scroll. |
| 8 | Student experience | PASS | The worked examples read clearly at 390 px and end with what the answer means. Each knowledge check is three questions in a clear card. The times now match the measured pages: by the course rule, the measured words (1,355, 1,418, 1,157, 1,415) give about 81, 62, 46 and 44 min, inside the stated 75–85, 55–65, 40–50 and 40–50. |

**Overall verdict: PASS.** All eight categories pass. The three findings are nits, and none affects correctness.

## Findings (most severe first)

| # | Severity | Category | Where | What's wrong | Concrete case | Suggested fix |
|---|---|---|---|---|---|---|
| N1 | nit | 3 | `logic/questions.js` `kc-tl-2` solution | The kit's `sciText` prints 4 × 10⁶; the spec's solution says "4.0 × 10⁶". | After two wrong tries, the student sees "… so 0.4 × 10⁷ = 4 × 10⁶ readings per hour." | Show the coefficient to one decimal place in this solution (the value stays computed). |
| N2 | nit | 3 | `WORKED.testlab.intro`, `WORKED.market.intro` | Each intro adds a linking sentence the spec doesn't have: "Here's the whole method on new numbers." and "Here's how a decay model and its table work, on new numbers." The spec's Stage 4 reveal line also has *then* in italics, which the build shows in plain text. | Readable and helpful (screenshot), but not the approved words. | Either accept the sentences (owner sign-off, as for Uplift's N1), or remove them. Optionally show "then" in italics. |
| N3 | nit | 2 | `kc-tl-1` trap 72 × 10⁻⁵, `kc-tl-2` trap 0.4 × 10⁷ | Same-value form traps get the kit's standard `not-normalized` message, because `checkSci` handles that case before a question's traps. The implementation report disclosed this. | The student sees "That's equal, but not normalized: the number in front must be at least 1 and less than 10. Move the decimal point and adjust the exponent to match." instead of "The coefficient must be between 1 and 10: 7.2." | Accept: the code is the spec's, the message is accurate and fuller, and changing it would mean a kit change across every lab. |

## Spec vs build

- **A2 objectives:** built word for word, all four stages, before Activity 1.
- **A6 predictions:** `powers` (Stage 2, Activity 4) and `zero-value` (Stage 4, Activity 1), with the spec's prompts and options and the right option as specified. They aren't marked. The reveal lines open the worked-example intros.
- **A6 worked examples:** titles, steps and closing lines word for word, placed as specified:
  - Stage 1: in the `product` reveal
  - Stage 2: in the `powers` reveal
  - Stage 3: open at the end of Activity 1
  - Stage 4: in the `zero-value` reveal

  Deviation: the added linking sentences (N2).
- **A6 knowledge-check cards:** the kicker, title, line and "Question n of 3" as specified, placed after the activities and before the independent challenge. They're in the tutor's jump links.
- **A7 questions:** 12 rows. Levels, types, prompts, answers, hints, solutions, wrong options, trap codes and feedback all match, except N1 (one solution's number format) and N3 (two form-trap messages).
- **A9:** certification unchanged (10 of 12 first try). Stage completion includes the knowledge checks.
- **A9a:** times and the opening line as specified.
- **A11:** the SRAM source is in the lab's references.
- **B4:** 133 kinds; `EVOLVE_IDEAS` unchanged; `curriculum.sql` regenerated. `catalog.sql` and `rewards.sql` are unchanged, as the spec says.
- **B7:** all nine criteria met (the structure check is in check-site; the tests in test-project-evolve).
- **Owner decisions:** (a) badges kept, built and tested in Node and the browser. Stage 1 kept whole.

## Evidence log

```
$ node <scratchpad>/ev/ev-add1-review.mjs "$PWD"
checker runs 72; 150 passed, 8 failed
  4 × "A6 …: title"            parser artifact (my regex kept the spec's trailing full stop); titles match
  A6 reveal lines              the spec's *then* (italics) vs plain "then" → N2
  kc-tl-2 solution             "4 × 10⁶" vs "4.0 × 10⁶" → N1
  kc-pr-3 5k^-3, 5*k^(-3)      rejected by design: the prompt asks for positive exponents
not-normalized shown: ["not-normalized","That’s equal, but not normalized: …","not-normalized"] → N3
KC choice right-option positions: kc-tl-3 2, kc-gr-1 2, kc-gr-3 0, kc-mk-1 0

$ node scripts/test-project-evolve.mjs            → 72/72 checks passed.
$ node scripts/check-site.mjs                     → 599/599 checks passed.
offline suites (34; the seven live-Supabase suites skipped) → suites 34 failing: 0
alignment: kinds 133, untracked 0, skills 12

$ node e2e/ev-add1.mjs http://localhost:8766 …        → 27 ok, 0 failed
  words per stage (390 px, after predicting): 1355, 1418, 1157, 1415
$ node e2e/ev-add1-review.mjs http://localhost:8766 … → 11 ok, 0 failed
```

While writing the probes, three failures turned out to be test problems, fixed in the probe script:
- the post-reload message "You've already got this one." wasn't in my pattern
- state left from earlier steps blocked the badge test
- seeding progress and then changing only the hash let the open page overwrite the seed

Each was confirmed against the lab separately.

**Screenshots looked at (390 px):** every stage's worked example and knowledge-check card, and the report.

## Not verified

- **A real screen reader, real phones, Safari and Firefox:** not tested; only headless Chrome.
- **Live Supabase saving:** the live suites weren't run, by rule.
- **The photos' source and licence** (review F6): still the owner's to record.

## Changes made during review

None.
