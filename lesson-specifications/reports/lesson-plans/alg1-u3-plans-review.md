---
course: alg1
unit: 3
stage: lesson-plans-review
verdict: needs-revision        # as first reviewed; all PASS after fixes (§6–§8)
reviewed_on: 2026-12-14
fixes_approved_on: 2026-12-14
fixes_approval_note: "approve all fixes"
signed_off_by: owner
signed_off_on: 2026-12-14
sign_off_note: "Unit 3 plans signed off"
plans: private-content/lesson-plans/alg1/u3-linear-relationships.mjs   # git-ignored
planning_report: lesson-specifications/reports/lesson-plans/alg1-u3-plans.md
---

# Algebra 1 Unit 3: Linear Relationships, lesson plans review

> No answers in this file. The repository is public, and the answers live only in the private plans.

**Verdict: NEEDS REVISION.** There is no blocker, and every answer was recomputed and is correct. Two important findings need fixing before sign-off:
- **I1 (lab fit):** a Stage 3 lab item tests an idea that class teaches only a day later.
- **I2 (timing):** 3.6's class activity is overloaded.

**How the review was done:**
- **Categories 1–7:** a fresh reviewer that had not seen the planner's reasoning did these. It wrote its own math check and did not read the planner's `checks/u3.mjs`.
- **Category 8:** checked separately.
- **Nothing taken on trust:** nothing in the planning report was accepted without rechecking.

## 1. Ratings

| # | Category | Rating | Key evidence |
|---|---|---|---|
| 1 | Math | **PASS** | 283 of 283 independent assertions match: every warm-up, check, guided step and answer, practice item, exit item, activity answer, challenge and homework review (the reviews were checked against the lab's own data), plus every foundation table, example and figure. Text claims hold too: the grade-to-angle remark, and the slips named in each check's guidance. |
| 2 | Evidence alignment | **PASS** (nit N1) | Warm-ups review only earlier topics. Two whole-class checks per plan, on new numbers that can't be copied from the board, each saying what to do if many miss it. Examples fade model → together → try → try. Every plan has why-questions, misconceptions, an exit ticket and a next-day review. |
| 3 | Lab fit | **NEEDS REVISION** (I1) | The overlap script finds no shared calculations. Stage-by-stage inventory in §3: every item is prepared except one Stage 3 knowledge-check item (and two distractors). |
| 4 | Timing | **NEEDS REVISION** (I2) | All six plans total 50 minutes. One stage is clearly overloaded; four are tight (N10). |
| 5 | Curriculum | **PASS** (nit N11) | Every course-map skill maps to an objective. Every warm-up `from` is a real earlier topic. Standards codes exist and fit, with two weak fits. |
| 6 | Sport honesty | **PASS** (nit N13) | Map the Line has no research brief (it predates the workflow), so claims were checked against its spec and the lab's data notes. The made-up-numbers note is in every plan. MTB practice is 20% in each. No real brands. |
| 7 | Access | **PASS** (nits N5, N6, N14) | Concrete support, extension and ELL notes. Every figure has a plain-words caption. |
| 8 | Technical and privacy | **PASS** | Build and render clean. 0 answers in public files. The SQL strips every answer field used. The one site-check failure is expected before publishing (see §4). |

## 2. Findings

### Important

**I1. 3.3 doesn't prepare a graded Stage 3 item on sign versus size and on negative elevation.**
- **What the lab asks:** Stage 3's knowledge check (`kc-gr-3`, needed for the Grade Analyst badge) compares a negative and a positive slope. Its traps are `slope-sign` (“the negative one is gentler because it is smaller”) and `negative-elevation` (“below sea level”). `gr-down-steep` uses the same two distractors.
- **What 3.3 has:** it never compares steepness by size and never mentions elevation versus slope sign. Both ideas are taught well in 3.4, a lesson too late.
- **The planning report overstates this.** It lists these two traps as taught in 3.3.
- **Fix:**
  - Add two sentences to 3.3 Teach 2, after the descent example: equal-sized slopes of opposite signs are equally steep, and the descent's elevations are still positive.
  - Add one practice item, a `homework.before` line and a misconceptions row.

**I2. 3.6's class activity, “Which bike hire?”, doesn't fit its time.**
- **The problem:** in about 6 minutes of pair work, pairs must write two equations, build two 9-row tables with a ratio column, draw axes, plot 18 points and two lines, and find the crossing. That realistically takes 12–15 minutes.
- **Fix:** split the work. One partner per shop, tables at five chosen hours only, and pre-drawn axes.

### Nits

| # | Plan | Finding | Suggested fix |
|---|---|---|---|
| N1 | 3.2, 3.4, 3.5 | No correct-vs-incorrect solved example in the guided set (P4). Misconceptions are still built into checks (P9). | Turn one “try” item in each into “here is a student’s answer: what went wrong?” |
| N2 | 3.3 | `homework.before` cites guided example 1 for slope from a table, but that example is in words; no class item uses an actual table. | Present the example as a two-row table, or fix the citation. |
| N3 | 3.3 | `homework.before` mentions rounding to two decimal places, but no class item has a slope that needs rounding. The lab's graph and practice items do. | Add one item with a repeating-decimal slope. |
| N4 | 3.4 | The lab's prediction about a line turning toward vertical (the slope keeps growing as the run shrinks) isn't prepared, and “undefined is not infinity” could seem to contradict it. | One sentence: the slope grows without limit as the run shrinks, but at run 0 there is no number. |
| N5 | 3.1 | The lab says “interval” for one grid step; the plan says “step”. | Use “interval (step)” in teaching and items. |
| N6 | 3.5 | The symbol Δ is used (and is in the lab) but never defined. | Define Δ (“change in”) in vocab. |
| N7 | 3.3, 3.4 | Near-echoes of lab and original-bank points: an exit item shares x-values, rise and answer with an optional transfer item; the foundation graph and a warm-up start at the same point as a lab practice variant and a bank item. | Change one coordinate in each. |
| N8 | 3.1, 3.4, 3.6 | Three checks and exit items reuse a lab knowledge-check *stem* with new numbers (a “water stop” on a two-scale map, “reading left to right”, “covers … m in … minutes”). | Change the story words. |
| N9 | 3.4, 3.5, 3.6 | Shared structure with lab items: “three times as steep”, an uneven-step table with the same pattern, values at the same two times. | Vary the ratio, the step pattern and the times. |
| N10 | 3.2, 3.3, 3.4, 3.5 | Tight stages: 3.2's two teach chunks, the 3.3 ramp and the 3.4 sort (6 minutes of work each), and 3.5's 4-minute exit and launch. | Trim content, or move a minute from the launch. |
| N11 | 3.1, 3.3 | Standards: 8.EE.B.5 (proportional relationships) fits 3.6 better than 3.3; 5.G.A.2 is first-quadrant only. | Drop 8.EE.B.5 from 3.3 (keep 8.F.B.4, HSF-IF.B.6, add 8.EE.B.6). For 3.1, keep 6.NS.C.8 and HSN-Q.A.1. |
| N12 | 3.5 | The plan uses $y = b + mx$, as the lab does. Unit 4 and the lab's optional bank use $y = mx + b$. | One sentence saying they are the same equation. |
| N13 | 3.1 | The MTB text says profile axes “almost never” share a scale; the lab says they “often” stretch the vertical scale. | Use “often”. |
| N14 | all | UK and US spellings mixed (“litres”, “organiser”, “analyse” beside “meters”). Unit 2 does the same. | Use US spelling, to match the lab. |
| N15 | lab | The lab labels each stage “7–9 min”, and the whole lab “40–55 min”. By graded-item count (22, 15, 19, 19, 18, 19), 20–25 minutes a stage is realistic. | Lab workflow. |

## 3. Lab fit inventory

**Assign text, minutes and badges:**
- Every stage's activity count (5, 5, 6, 6, 5, 6) and badge name match `map-the-line.js` and `MISSIONS`.
- One practice set completes each badge.
- Stage 4's written explanation is not graded.

| Stage → plan | Prepared in class | Gaps |
|---|---|---|
| 1 Scout → 3.1 | origin; quadrants, including a point on an axis; left/right and up/down; directions to a pair; two-scale maps (`scale-count`, `same-scale`); placing points and the plotting tool; knowledge check | the word “interval” (N5) |
| 2 Plot → 3.2 | plotting a route with a negative y; a profile on axes that don't start at 0; reading a value, the highest stretch, where it levels off and where it starts to fall; steady and unsteady patterns; a missing value; the knowledge check; the practice wording (same rise, same fall, same, varies) | none |
| 3 Grade → 3.3 | rise and run; slope from points, a table, a graph and words; grade and its meaning; grade is not an angle; “… downhill”; same rise over a shorter run; horizontal run against distance along the trail; three of the four knowledge-check items | **`kc-gr-3` and two distractors (I1)**; rounding (N3) |
| 4 Terrain → 3.4 | all four kinds; the vertical line and whether it can be ridden; sketches; negative slope against negative elevation; different descents; the written answer; the knowledge check; the “no left-to-right direction” option | the prediction about a line turning toward vertical (N4) |
| 5 Data → 3.5 | rate per 100 against per 1; start plus rate times x and its traps; linear or not, including an uneven table; every pairing of words, tables, graphs and equations; the knowledge check | Δ not defined (N6) |
| 6 Flow → 3.6 | $d = kt$; k and its units; never $0 \div 0$; graphs through the origin; a steady climb that is linear but not proportional; “all proportional are linear”; a table with no origin row; three riders; the knowledge check; the three-way classification | none |

**Overlap search** (`node scripts/lesson-plan-overlap.mjs … slope-lab`): `No calculations shared with the lab.`
- The shared decimals (0.25, 0.5, 0.10, 0.1, 2.5) were read in context; none is a lab item.
- Near-echoes the script can't see are N7–N9.

## 4. Category 8 evidence

**Build** (`node scripts/build-teacher-curriculum.mjs`):
```
wrote 56 files and private-content/build/teacher-lessons.json (50 lessons). Upload with: node scripts/admin.mjs lessons-upload
```

**Site checks** (`node scripts/check-site.mjs`):
```
FAIL  Every topic in the current quarter (2) has a published lesson plan  (6 missing: alg1.coordinate-plane, alg1.graphing-ordered-pairs, alg1.slope-and-rate-of-change, alg1.positive-and-negative-slope, alg1.linear-relationships, alg1.proportional-relationships)

836/837 checks passed.
```
Expected before publishing: these topics' old published plans were replaced by these drafts. The failure clears at Gate Q.

**Privacy:**
- 253 answer strings were searched for in `content/teacher-curriculum/lessons.json`, the six public lesson pages and the planning report: 0 found. They came from warm-ups, checks, guided answers and steps, practice, exit tickets, activity answers, challenges and homework reviews.
- `lesson_without_answers()` in `supabase/teacher-curriculum.sql` strips every answer field these plans use:
  - practice `a`
  - exit `a`/`why`
  - guided `steps`/`answer`
  - `activity.answers`
  - warm-up `a`
  - stage `check.a`
  - `homework.review` `a`
  - `resources.challenge` `a`
- Applying the same stripping to the Unit 3 bundle leaves 0 answer strings outside the foundation and teaching notes, which are teacher-only by design, as in Units 1–2.

**Render.** Each plan was rendered from disk with `renderLesson()` in headless Chrome, at 1280 and 390 px, through request interception with no web server.
- 12 of 12 renders clean: 12 sections and 1 figure each, 0 script errors, no overflow, nothing wider than a phone.
- The homework links open `#scout`, `#plot`, `#grade`, `#terrain`, `#data` and `#flow`.

Live Supabase suites were not run.

## 5. Not verified

- **Standards** were judged from knowledge of the Common Core text, not checked against the official site in this review.
- **The lab wasn't played through in a browser.** Item order and option rotation were read from the code.
- **The ramp activity's measurements** depend on each pair's ramp; only its worked numbers were checked.
- **No research brief** exists for Map the Line; sport claims were checked against its spec and the lab's data notes.

## 6. Fixes

The owner approved all fixes on 2026-12-14: “approve all fixes”. They were made in the private plans. The pre-fix copy was kept for diffing.

| Finding | What was done |
|---|---|
| I1 | 3.3 Teach 2 (now 9 minutes; the launch is 3) says a slope's size is its steepness, whatever its sign, and that a descent's elevations stay positive. 3.3 also gained one practice item, a `homework.before` line and a misconception row. |
| I2 | 3.6 activity: one partner per shop, tables at five chosen hours with a ratio column, and axes handed out already drawn. |
| N1 | Find-the-mistake examples added: 3.2 (Lee, missing value), 3.4 (Max, zero against undefined) and 3.5 (Jo, uneven steps). |
| N2 | 3.3's first guided example is now a two-row table; the citation is corrected. |
| N3 | 3.3 gained a slope item that needs rounding to two places. |
| N4 | 3.4's “undefined” note says the slope grows without limit as a line turns vertical, with no number at run 0. |
| N5 | 3.1 uses “interval” for a grid step throughout, as the lab does, and so do 3.2's warm-up and check. |
| N6 | 3.5's vocabulary defines Δ. |
| N7 | New points: the 3.3 foundation graph, the 3.3 exit item and the 3.4 warm-up. |
| N8 | New story words: 3.1 check 2, 3.4 exit 2 and 3.6 exit 3. |
| N9 | New numbers: the 3.4 descents (now a different ratio), 3.5's uneven table (different steps) and the 3.6 model (different times). |
| N10 | 3.2: launch 4, Teach 2 9. 3.3: the ramp's halving step became a teacher demonstration. 3.4: the sort has 10 cards. 3.5: launch 3, exit 5. Every plan still totals 50. |
| N11 | 3.1 now cites 6.NS.C.8 and HSN-Q.A.1. 3.3 now cites 8.EE.B.6, 8.F.B.4 and HSF-IF.B.6. |
| N12 | 3.5 says $y = b + mx$ and $y = mx + b$ are the same line. |
| N13 | “often use different scales”. |
| N14 | US spelling throughout. |
| N15 | Lab issue, for the lab workflow; not changed here. |

## 7. Re-check

The same reviewer diffed the plans against the pre-fix copy, updated and reran its own math check (318 assertions; the only mismatches were its own text-matching, not plan errors), and looked for anything the fixes broke.

**Status of each finding:**
- **Fixed:** I1, I2, N2–N7 and N9–N14.
- **Partly fixed, and acceptable:** N8. 3.6's exit still asks for the equation from one reading, which is fine as preparation.
- **N1:** fixed except for B1 below.

**New findings from the re-check:**
- **B1 (3.2, new find-the-mistake example).** The explanation of the student's slip didn't match the wrong answer it described. The answer key was right. This was introduced by the N1 fix. *Fixed:* the student's wrong answer now matches the slip described, and the math check tests it.
- **N-a (3.3).** Three lines still said pairs halve the run themselves after that became a demonstration. *Fixed:* reworded for the demonstration.
- **N-b (3.4).** An expectation line still mentioned a removed card. *Fixed:* it names the remaining horizontal card.
- **N-c (3.1, 3.2).** Two places mixed “step” and “interval”. *Fixed:* consistent.
- **N-d (3.3 exit).** The new points shared x-values with an item in the optional original bank. *Fixed:* new points.

The re-check found no stale references to removed cards or old numbers beyond these. Warm-ups still review only earlier topics. The changed stages fit their minutes.

## 8. Checks after fixes

**Math check** (`node private-content/lesson-plans/alg1/checks/u3.mjs`):
```
237 passed, 0 failed
```

**Build** (`node scripts/build-teacher-curriculum.mjs`):
```
wrote 56 files and private-content/build/teacher-lessons.json (50 lessons). Upload with: node scripts/admin.mjs lessons-upload
```

**Overlap search** (`node scripts/lesson-plan-overlap.mjs private-content/lesson-plans/alg1/u3-linear-relationships.mjs slope-lab`):
```
No calculations shared with the lab.
```

**Site checks** (`node scripts/check-site.mjs`):
```
836/837 checks passed.
```
The one failure is the expected “current quarter has a published plan” check, which clears when the plans are published at Gate Q.

**Privacy:**
- 255 answer strings: 0 in `lessons.json`, the six public pages, the planning report or this review.
- Simulated stripping leaves 0 answers outside the foundation and teaching notes.

**Render:** 12 of 12 clean at 1280 and 390 px, with nothing past a phone's edge. The changed 3.3 figure was looked at.

**Live Supabase suites** were not run.

**Ratings after fixes:**

| # | Category | Rating |
|---|---|---|
| 1 | Math | PASS |
| 2 | Evidence alignment | PASS |
| 3 | Lab fit | PASS |
| 4 | Timing | PASS |
| 5 | Curriculum | PASS |
| 6 | Sport honesty | PASS |
| 7 | Access | PASS |
| 8 | Technical and privacy | PASS |

**B1's fix** was checked by the math script, not sent to the reviewer a third time. It is a one-number change, and the script now tests it.

## 9. Gate Q

Signed off by the owner on 2026-12-14: “Unit 3 plans signed off”.

**Publishing:**
- All six plans were set to `status: 'published'`.
- The Teacher Curriculum was rebuilt:
```
wrote 56 files and private-content/build/teacher-lessons.json (50 lessons). Upload with: node scripts/admin.mjs lessons-upload
```
- Site checks:
```
837/837 checks passed.
```

**After publishing:**
- The math check still gives 237 passed, 0 failed.
- 0 of 255 answer strings appear in public output.

**Next:** the owner runs `node scripts/admin.mjs lessons-upload`.
