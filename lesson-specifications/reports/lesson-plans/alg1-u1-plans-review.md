---
course: alg1
unit: 1
stage: lesson-plans-review
verdict: fail            # as first reviewed; after the approved fixes every category passes (see the end)
fixes_approved_on: 2026-12-14
fixes_approval_note: "approve all fixes"
signed_off_by: owner
signed_off_on: 2026-12-14
sign_off_note: "Unit 1 plans signed off"
reviewed_on: 2026-12-14
reviews: lesson-specifications/reports/lesson-plans/alg1-u1-plans.md
plans: private-content/lesson-plans/alg1/u1-foundations-of-algebra.mjs   # git-ignored
---

# Algebra 1 Unit 1 lesson plans: review

> No answers in this file. The repository is public, and the answers live only in the private plans.

**How this was reviewed:**
- Categories 1–7 were reviewed by a fresh agent that hadn't seen the planner's reasoning or check script. It wrote its own math script and compared the plans with the lab's spec and code.
- Category 8 was checked directly.
- Every important finding below was then re-checked against `learning-lab/dream-line-project/logic/questions.js` before being accepted.

## Verdict: FAIL, fixable in one pass

By the rubric, any wrong math in a teacher-facing explanation is a FAIL. One line is wrong: the anticipated wrong answers in one check's guidance. **Every answer key in the four plans is correct** (the reviewer's script: 196 checks, with only that one failing).

The bigger issue is lab fit. In three of the four plans, the class teaches with **the lab's own examples and numbers**, which breaks rule 3 of the homework-lab contract. The planning report said otherwise, and it was wrong.

## Ratings

| # | Category | Rating | Key evidence |
|---|---|---|---|
| 1 | Mathematical accuracy | **FAIL** | Independent recompute: 196 passed, 1 failed. Every answer is correct. The one failure is B1: the wrong values a teacher is told to watch for aren't what that misreading produces. |
| 2 | Evidence alignment | NEEDS REVISION | Every check is all-student with an if-wrong move; warm-ups review only earlier topics; why-questions are present. But two checks re-ask what was just modelled (I9), 1.4 has no launch (I8), and 1.1's fade is muddled (I11). |
| 3 | Lab fit | NEEDS REVISION | All four homework links point to the right stage. But the class repeats the lab's items (I1–I3, I10), and lab skills aren't taught: exponent-as-doubling (I4), order inside a bracket (I5), positive × negative (I6), the words reciprocal and opposite (I7). |
| 4 | Timing and pacing | NEEDS REVISION | All plans total 50 minutes. But each warm-up holds 7 items in 5 minutes, the error-detective activity doesn't fit 9 minutes, and 1.4's teaching stages are overloaded (I12). |
| 5 | Curriculum and standards | PASS | Objectives cover every course-map skill. All `from` ids are real earlier topics. Seven standards codes were confirmed on the official site; three are from knowledge. Two fit weakly (N8). |
| 6 | Sport authenticity and honesty | PASS | No unsourced real-world claims, made-up numbers labelled in every plan, MTB practice about 20% (limit 60%), no brands. One implausible number (N9). |
| 7 | Access and differentiation | PASS | Support, extension and language help are concrete for each topic, and vocabulary is defined before use. The plans have no figures. |
| 8 | Technical and privacy | PASS | Build 45 lessons; check-site 837/837; no answer string in `lessons.json` or the public pages; `lesson_without_answers()` strips all 11 answer fields the plans use; renders without page errors or overflow at 1280 and 390 px; with answers stripped and `answerKeys: false`, no answer toggles and no "undefined". |

## Findings

### Blocker

- **B1. 1.3 `stages[3].check.ifWrong`.** The guidance names two wrong values to watch for on a fraction-bar check, but neither is what ignoring the bar actually gives. A teacher would be watching for the wrong thing. **Fix:** name the values the misreadings really give (top not grouped; neither grouped).

### Important

- **I1. 1.4 teaches with the lab's own items.** Activity cards 1–6 are the lab's rapid-fire round `ip-1`…`ip-6`, and card 10 mirrors `ip-wrong`. The foundation list, Teach 2 and Teach 3 use the lab's workshop examples (`pc-which`, `di-dist`, `di-x`, `lt-a`, `lt-b`). Most of Stage 4 would be a repeat. **Fix:** new numbers and statements throughout.
- **I2. 1.2 uses the lab's fraction item.** The fraction-of-a-loop example (foundation table, Teach 2, activity card 4) has the same numbers as the lab's `fr-two`. **Fix:** new numbers.
- **I3. 1.3 uses the lab's fraction-bar item and its crew mistake.** The fraction-bar example (foundation, Teach 2, poster 3) is the lab's `fb-two`. Guided example 4 has the same crew name and error as the lab's `cm2`. **Fix:** new numbers and a new name.
- **I4. 1.3 doesn't teach the lab's commonest exponent error.** The lab traps "squaring as doubling" (`exponent-multiply`: Riley, Ari, Bo). The plan only mentions it in a warm-up note. **Fix:** one poster, one misconception row, and a mention in Teach 2.
- **I5. 1.3 doesn't state the order inside a grouping.** The lab asks which calculation comes first inside a bracket that holds an exponent. The plan's table says only "innermost first". **Fix:** "inside a grouping, use the same order again", in the table and Teach 2, with a check.
- **I6. 1.2 never practises a positive coefficient times a negative value.** The lab's advanced items and crew sheets need it. The plan only has negative × negative. **Fix:** a guided try and a practice item.
- **I7. 1.4 omits the lab's words "reciprocal" and "opposite".** **Fix:** add both to the vocabulary and Teach 2.
- **I8. 1.4 has no launch.** It goes from the warm-up straight to teaching, with no hook or pre-question (P7, R13). **Fix:** a 2–3 minute pre-question, taken from Teach 2 and 3.
- **I9. Two checks re-ask what was just modelled (P5).** These are 1.3 Teach 1 and 1.1 Teach 1, so they test recall, not understanding. **Fix:** fresh items.
- **I10. 1.1's card sort is mostly pre-solved.** 4 of its 6 notes were already modelled in the launch, Teach 2 or guided practice. Guided example 3 also matches the lab's practice note 12. **Fix:** new notes and numbers.
- **I11. 1.1 `stages[4].teach` numbers the examples wrongly.** It puts the "together" example under Example 1, and the "model" is the same rental example for the third time. **Fix:** correct the numbering, and use a new model example.
- **I12. Timing.**
  - In 1.2, 1.3 and 1.4 the 5-minute warm-up holds 4 warm-up and 3 homework-review items, more than P1's 3–5. **Fix:** 2 + 2, or 7 minutes.
  - 1.3's error detective (4 posters) doesn't fit 9 minutes. **Fix:** 3 posters, or 11 minutes.
  - 1.4's Teach 2 and Teach 3 are overloaded; the plan's own note admits it.

### Nits

- **N1.** Some practice and activity items repeat class examples: 1.4's practice items 9–10, and 1.2's activity card 3.
- **N2.** 1.1 practice item 8: "a day at a bike park costs … for $d$ days" contradicts itself. Use "a trip".
- **N3.** 1.1 `homework.before` claims "left over" is taught, but only "coupon" is. The lab also uses "saves". Add both to the key-words table.
- **N4.** 1.3 says top and bottom, but the lab asks for "numerator" and "denominator". Use the words.
- **N5.** The homework wording doesn't match the lab's names: "practice sheet" should be "builder's notes"; "card set" should be "workshop cards"; "number families" should be "sets".
- **N6.** By question count, the homework minutes (20/25/25/25) are realistic, but the lab tells students 10–12 per stage. Report this to the lab workflow, and consider 30 for Stage 4.
- **N7.** 1.2 practice item 10 and challenge 1 need the next lesson's content (fraction-bar grouping, exponents). That's fine as a stretch, but say so.
- **N8.** HSA-SSE.A.1b fits 1.3 weakly (consider 5.OA.A.1), and HSA-SSE.A.1a fits 1.2 weakly.
- **N9.** 1.2 guided example 4: the drinking rate is implausibly low for riding. It's labelled made up, but a realistic made-up number is better.
- **N10.** 1.3 practice item 8 is ambiguous about who uses the lift tickets.
- **N11.** No check mentions wait time (R33). Add "wait, then all hold up" to the checks.

## What wasn't verified

- Three standards (7.NS.A.3, 8.NS.A.1, 7.EE.A.1) are from the reviewer's knowledge; the official pages weren't fetched for them.
- Homework minutes are judged from question counts, not from a timed run through the lab.
- `lesson_without_answers()` was checked by reading the SQL and simulating it in JavaScript, not by running it in Postgres. (The owner re-ran the file on 2026-12-14.)
- No teacher has taught these plans.

## Process note

The planning skill's lab-fit step didn't catch the reused items, because the planner compared the plans with the spec from memory rather than searching the lab's code for each class example. Suggested change to `plan-mathlete-unit`: before writing the report, search the lab's `questions.js` for every number and expression used in class, and list any matches in the report.

## After the review: fixes (approved 2026-12-14, "approve all fixes")

### What was changed

**In the private plans:**
- **B1:** the check's guidance now names the two values the misreadings really give.
- **I1–I3, I10:** every class example the lab also uses was replaced:
  - 1.1: a new card sort and a new guided example
  - 1.2: a new fraction example
  - 1.3: a new fraction-bar example, and a new crew name and numbers in Guided example 4
  - 1.4: a new property sort and new foundation examples. The re-check found four cards still close to lab items, so those were replaced too.
- **I4:** squaring-as-doubling is taught in Teach 2, a poster, the misconceptions and the homework prerequisites.
- **I5:** "inside a grouping, the same order again" is in the table and Teach 2, with a new check in the guided stage.
- **I6:** a positive times a negative is modelled in Teach 2 and practised.
- **I7:** "opposite" and "reciprocal" are in the vocabulary, Teach 2 and the prerequisites.
- **I8:** 1.4 has a 3-minute launch ("does order matter?").
- **I9:** both checks now use fresh items.
- **I11:** the example numbering is correct, and the model is a new example.
- **I12:** each warm-up has 3 questions plus 2 of the previous lesson's review questions; 1.3 has 3 posters; 1.4 Teach 2 is 9 minutes.
- **N1–N11:**
  - N2, N3, N4, N5, N7, N9 and N10 are fixed as suggested.
  - N1 and N8 were finished after the re-check: 1.2's activity card 4 now has new numbers, and 1.2 no longer cites HSA-SSE.A.1a.
  - N6: Stage 4's homework is now 30 minutes. The lab's own "10–12 min" labels are left to the lab workflow.
  - N11: every check opens with thinking time, then all whiteboards up together.
- **From the re-check:**
  - 1.3 poster 3 no longer copies a lab crew sheet's pattern.
  - 1.1's homework review question is no longer close to a final-certification item.
  - 1.1 card E now says at least 4 gels, so the amount can't go negative.
  - A 1.4 prerequisite now points to Teach 3's actual example, and the foundation list gains a division non-example.

**In the skills (the process fix):**
- New `scripts/lesson-plan-overlap.mjs`: it lists every calculation and decimal used in class that also appears in the lab's `logic/` code. On the plans as first written, it flags 12 of the lab's property statements in 1.4, plus lab items in 1.3; the first draft of the script caught almost none of them.
- `plan-mathlete-unit`: a new step 6 (run the overlap search; check against the lab's code, not memory; teach every error the lab traps; use the lab's words). The report lists any remaining matches.
- `review-mathlete-lesson-plans`: the lab-fit step starts with the same search.

### Checks after the fixes

```
node private-content/lesson-plans/alg1/checks/u1.mjs        → 209 passed, 0 failed
reviewer's independent script (math2.mjs, reads the plans)  → 185 passed, 0 failed on the fixed plans;
    after the re-check's last fixes: 184 passed, 1 failed. The one failure is the script
    still looking for the old poster 3, which the re-check asked to replace. The new
    poster is recomputed in checks/u1.mjs.
node scripts/build-teacher-curriculum.mjs → wrote 51 files … (45 lessons)
node scripts/check-site.mjs               → 837/837 checks passed.
node scripts/lesson-plan-overlap.mjs …    → 4 shared calculations, all incidental steps:
    2 × 2 = 4 and 6 + 4 = 10 inside worked lines; 3 × 36 = 108 inside a challenge's
    working; 3(4) + 2 = 14 in a substitution check, which matches the arithmetic of a
    lab distractor about a different skill. None is a lab item taught in class.
privacy: 0 answer strings in lessons.json or the public pages; all 11 answer fields stripped by the SQL
render: 4 plans × 1280/390 px, 12 sections each, 0 page errors, 0 overflow;
        rendered as an unverified teacher: 0 answer toggles, no "undefined"
```

### Independent re-check (the same reviewer, on the fixed plans)

- Of the 25 findings, 21 were fixed and 4 partly fixed (I1, I12, N1, N8). Those 4 were then finished (see above), except as noted in the ratings below.
- The reviewer also found 6 new problems: 1 important (property-sort cards still close to lab items) and 5 nits. All 6 were fixed.
- **The fixes made after the re-check were not re-reviewed independently.** They are covered by `checks/u1.mjs`, the overlap search, the build and the render.

### Ratings after the fixes

| # | Category | Rating |
|---|---|---|
| 1 | Mathematical accuracy | PASS |
| 2 | Evidence alignment | PASS |
| 3 | Lab fit | PASS (after the re-check's important finding was fixed) |
| 4 | Timing | PASS (1.4 Teach 3 and 1.3's guided stage are tight; the plan's notes say a class can take two days for 1.4) |
| 5 | Curriculum and standards | PASS |
| 6 | Sport honesty | PASS |
| 7 | Access | PASS |
| 8 | Technical and privacy | PASS |

**Overall after the fixes: PASS**, awaiting the owner's sign-off (Gate Q).

## Sign-off (Gate Q)

Signed off by the owner on 2026-12-14: “Unit 1 plans signed off”. All four plans are set to `status: 'published'`, and the Teacher Curriculum is rebuilt (45 lessons; check-site 837/837; math check 209/0). The owner uploads them with `node scripts/admin.mjs lessons-upload`.
