---
course: alg1
unit: 4
stage: lesson-plans-review
verdict: needs-revision        # as first reviewed; fixes applied (§7)
reviewed_on: 2026-12-14
fixes_approved_on: 2026-12-14
fixes_approval_note: "approve all fixes"
signed_off_by: owner
signed_off_on: 2026-12-14
sign_off_note: "Unit 4 plans signed off"
plans: private-content/lesson-plans/alg1/u4-linear-equations-and-functions.mjs   # git-ignored
planning_report: lesson-specifications/reports/lesson-plans/alg1-u4-plans.md
---

# Algebra 1 Unit 4: Linear Equations and Functions, lesson plans review

> No answers in this file. The repository is public, and the answers live only in the private plans.

**Verdict: NEEDS REVISION.** There is no blocker, and every answer was recomputed and is correct. But eight important findings need fixing before sign-off. Most are lab-fit gaps: a lab item relies on something the class lesson only names or never teaches, or a class item uses the same line as a lab item. There is also one unsourced sport claim.

**How the review was done:**
- **Categories 1–7:** a fresh reviewer that had not seen the planner's reasoning did these. It wrote its own math check and did not read the planner's `checks/u4.mjs`.
- **Category 8:** checked separately.
- **Spot-checks:** the reviewer's findings I1, I2, I3(a), I7 and I8 were checked again against the plan file and the lab's code before this report was written.

## 1. Ratings

| # | Category | Rating | Key evidence |
|---|---|---|---|
| 1 | Math | **PASS** (nits N1, N2) | 353 of 353 independent assertions match, using the kit's `lineOf`, `solve`, `setText`, `value`, `slopeBetween` and `Frac`. They cover every warm-up, launch, check, foundation example, figure coordinate, guided step, activity answer, practice item, exit item, homework review and challenge. Every find-the-mistake wrong result reproduces. |
| 2 | Evidence alignment | **NEEDS REVISION** (I2, I4; nit N6) | Warm-ups review only earlier topics (4 items each). Two all-student whiteboard checks per plan, each with what to do if many miss it. Examples fade model → together → try. Why-questions, misconceptions and a 3-item exit throughout. But one plan works its own "try" example in advance (I2), and one objective part has no material (I4). |
| 3 | Lab fit | **NEEDS REVISION** (I1, I3, I4, I5, I6, I7) | The homework stages, activity counts and badges match the code. The homework minutes (30, 25, 25, 30, 30, 30) are realistic against 17–22 graded items per stage. But several lab items rely on things the class never teaches or only names, and three class lines are the same lines as lab items. The lab's own feedback partly covers each gap, which is why this is NEEDS REVISION and not FAIL. |
| 4 | Timing | **PASS** (nit N7) | All six plans total 50 minutes, and each stage fits its content. 4.5 is tight. |
| 5 | Curriculum | **PASS** | Every course-map skill maps to an objective. All standards codes fit, and every warm-up `from` is a real earlier topic. 4.6's table/graph reading is thin (see I4). |
| 6 | Sport honesty | **NEEDS REVISION** (I8) | MTB practice is about 20% in every plan, the made-up-numbers note is present, and there are no brands. But one sweeping claim has no source. |
| 7 | Access | **PASS** (nits N4, N5, N8) | Support, extension and ELL notes are concrete and topic-specific. Every figure has a plain-words caption. |
| 8 | Technical and privacy | **PASS** | Build and render are clean. 0 answers in public files. The SQL strips every answer field used. The one site-check failure is expected before publishing (see §4). |

## 2. Findings

### Blockers

None.

### Important

- **I1. 4.3: a homework-prep line cites teaching that doesn't exist.**
  - The plan's "before the homework" list says a point at x = 0 makes both forms show the intercept, and cites the activity and practice. No activity card or practice item uses such a point.
  - The lab's Stage 3 asks for point-slope form from a point at x = 0, and its checker accepts only the form that keeps the "− 0".
  - **Fix:** add one guided or practice item (or a Teach 2 line) writing point-slope form from a point at x = 0, and correct the citation.
- **I2. 4.5: Teach 2 works the guided "try" example in advance.**
  - Teach 2's third model is the same scenario and domain as guided example 4 (the "try" phase). Students are then asked to "try" a problem the teacher has just worked, which breaks the fade (P4).
  - **Fix:** give Teach 2 a different domain that doesn't start at 0, or write a new guided example 4.
- **I3. 4.5: two lab ideas aren't taught.**
  - (a) The word "prorated" is in the stage's first graded item, all six of its practice items and the certification. The plan never uses or glosses it.
  - (b) A lab item asks whether a repeated output stops a relation being a function. The 4.5 plan never defines "function".
  - **Fix:** gloss "prorated" (charged for the part used) in the activity or the homework launch. Add a one-line definition of a function with a repeated-output example to Teach 1, and list both in the "before the homework" list.
- **I4. 4.6: reading function values from a table or a graph is only named.**
  - Teach 2 says to read from a table and a graph, but there is no table, graph, check, guided, practice or exit item for it. The lab has one item for each, with traps for reading the wrong input and for a missing intercept.
  - **Fix:** add a small table and a graph to the foundation (or to Teach 2), with one read-off each, plus one practice item.
- **I5. 4.4: "increasing, decreasing or constant" appears only in practice.**
  - The plan cites practice for it, but practice isn't part of the 50-minute stages. The lab asks it, with a slope-direction trap.
  - **Fix:** say it in Teach 1, Teach 2 or a check, and cite that stage.
- **I6. 4.4 (and 4.1): axes that don't start at 0 are never practised.**
  - The lab's plotting items use axes that start well above 0 with large steps, and its plotter has a scale-counting trap.
  - In class, the scaled-axis idea is only spoken, and the activity's axis starts at 0. The plan's note understates the lab's scales.
  - **Fix:** show one axis that starts above 0 with a large step (in Teach 1 or the activity), and correct the note.
- **I7. 4.4: three class lines are the same lines as lab items.**
  - The foundation worked example, practice item 4, and the launch (with practice item 11) are each equivalent to a lab line: one in the graph practice set, one in a Stage 4 plotting item, one in the certification. This was confirmed with `lineOf`.
  - The planning report's overlap claim missed these, because the lines are written in different forms.
  - **Fix:** change those three lines.
  - **Nit with it:** 4.5's foundation example has the same range as a lab knowledge-check item, also about a battery. Consider other numbers.
- **I8. 4.1: an unsourced sweeping claim.**
  - The MTB note says most mountain bike costs are linear models. Frame the Line has no research brief, and the plan's own made-up-numbers note says real prices rarely stay exactly constant.
  - **Fix:** "Many costs can be modeled as a one-off amount plus a rate, for example …".

### Nits

- **N1.** Answer keys for "three points to plot" give one set only. Other points on the line are equally right: add "for example". This affects 4.4's check, exit and two practice items.
- **N2.** 4.1, a guided step: "one less step down" is unclear. Say how far the line drops between the two named points.
- **N3.** 4.2: the first guided example repeats Teach 1's example word for word. Use a new model.
- **N4.** 4.1 vocabulary: the lab says "initial" and "fixed" expense. Add both to the vocabulary or the ELL pre-teach list.
- **N5.** Standard form timing.
  - 4.4 names "standard form" only in its vocabulary, summary and objectives, never in Teach 2.
  - The lab's Stage 3 offers standard form as a distractor a day before 4.4 teaches it. That is a lab issue, recorded here.
- **N6.** The next-day homework review (P12) has no time of its own. Each plan says to fold the review questions into the next warm-up, but the next warm-up has only its own four items in 5 minutes. Fold in two (3 + 2), or give them time.
- **N7.** 4.5's activity has 7 minutes for 4 cards and 3 investigate questions, which is tight. 4.5 also has no guided find-the-mistake example.
- **N8.** Spelling is mixed: "litres" and "labour" sit beside US "meters", and Unit 3 used "liters". Use US spelling throughout.
- **N9.** 4.2: the activity's `expect` note is shaky. A pair who reads the slope with the wrong sign can still pick the right card. Reword.
- **N10.** 4.4: the activity's `expect` reasoning is weak. The x-intercept is computed, not read. Reword it around plotting at the axis scale.
- **N11.** 4.1's tank practice item uses the same model as the 4.4 activity. That's fine within the unit, if it's deliberate.

## 3. Lab fit, stage by stage

Everything not listed was found taught, in the lab's own notation and words.

| Stage | Lab lesson | Covered | Gaps |
|---|---|---|---|
| 1 (#plan) | Writing linear equations | Equation box and tiles, every letter pair the lab uses, divide-the-change, and all six of its traps | N4, I6 |
| 2 (#budget) | Slope-intercept form | Slope and intercept fields, the explorer sliders, rewrites, and all five traps | none |
| 3 (#checkpoint) | Point-slope form | Whole-equation entry, builder blanks, form choice, and all four traps | I1, N5 |
| 4 (#graph) | Graphing | Click or type plotting, horizontal and vertical lines, and the scale and vertical-line traps | I5, I6, I7 |
| 5 (#limits) | Domain and range | Interval box, set braces, open and closed ends, and the discrete, all-reals and constraint traps | I3 |
| 6 (#direct) | Function notation | Multiply traps, descriptions, the vertical line test, the dashboard, and inputs that aren't x | I4 |

The lab's per-stage time labels (7–9 minutes) are unrealistic, as the planning report says. 25–30 minutes of homework is plausible.

## 4. Category 8 evidence (run after the drafts' final edits)

| Check | Result |
|---|---|
| `node scripts/build-teacher-curriculum.mjs` | wrote 56 files (50 lessons) |
| `node scripts/check-site.mjs` | 836/837. The only failure is "Every topic in the current quarter (2) has a published lesson plan (6 missing: the six Unit 4 topics)". This is expected while the plans are in review, and it clears at publishing. |
| Planner's `checks/u4.mjs` | 247 passed, 0 failed |
| `scripts/lesson-plan-overlap.mjs` | "No calculations shared with the lab." This is a text-match search only: it doesn't catch the equivalent lines in I7. |
| SQL `lesson_without_answers()` | Strips every answer field the plans use. No `work` field is used, and `ifWrong` and `expect` were read for answers. |
| Answer leak search | 254 answer strings, 0 found in `lessons.json` or the generated pages |
| Stripped-lesson simulation | 0 answers left outside the foundation and teaching text |
| This report and the planning report | 0 answer strings |
| Render from disk (puppeteer request interception, never a local server) | 12/12 clean: desktop and 390 px, no overflow or clipping, no console errors. Lab anchors resolve. |
| Git | `private-content/` is ignored. Nothing staged. |

## 5. What wasn't verified

- Real-world claims against a research brief: Frame the Line has none (it predates the workflow). Claims were checked against its spec and the lab's data notes.
- The lab's live interface was not run. It was read in code, and its checkers were called headlessly (for example, the point-slope checker in I1).
- Standards meanings come from the Common Core text as known to the reviewer; corestandards.org wasn't fetched. Every code was judged a fit.
- The two math counts (247 and 353) aren't comparable: the reviewer split answers into finer assertions.

## 6. Proposed fixes (approved by the owner 2026-12-14: "approve all fixes")

All fixes go in the private plans only. Then rebuild, re-run `checks/u4.mjs`, the overlap search, an equivalent-line check against the lab's lines, the leak checks and the render, and append the results here.

1. **I1–I8:** as written in §2.
2. **Nits:** N1–N4, N6, N8–N10 as written. For N5, add the words "standard form" to 4.4's Teach 2, and record the Stage 3 distractor as a lab note. For N7, trim the 4.5 activity to 3 cards. N11 is kept as deliberate, unless the owner prefers a change.

## 7. Fixes applied (2026-12-14)

Every fix in §6 was made in the private plans. N11 was kept, as deliberate.

| Finding | What changed |
|---|---|
| I1 | 4.3 Teach 2 now writes point-slope form from a point at $x = 0$ (keeping the "− 0"). There is a new practice item, and the citation is corrected. |
| I2 | 4.5 Teach 2 uses a new model whose domain doesn't start at 0, so guided example 4 is no longer worked in advance. |
| I3 | 4.5 Teach 1 defines a function (a repeated output is allowed). The homework launch glosses "prorated". Both are in the "before the homework" list. |
| I4 | 4.6's foundation has a table and a scaled graph, each with a worked read-off (the rise-only trap is named), used in Teach 2. There is a new practice item. |
| I5 | 4.4 Teach 1 names increasing and decreasing; Teach 2 names constant. |
| I6 | 4.4 Teach 1 graphs on an axis starting far above 0 with big steps. 4.1 has a foundation note and a Teach 2 axis. The 4.4 note is corrected. |
| I7 | The three 4.4 lines (and the challenge line written as $\frac{x}{a} + \frac{y}{b} = 1$) are replaced, and the figure is redrawn. 4.5's bike-light numbers are changed. |
| I8 | 4.1's claim now reads "Many costs can be modeled as a one-off amount plus a rate". |
| N1–N10 | Applied as listed in §6. Every warm-up stage now gives 2 of its 5 minutes to the previous lab's review questions (N6). |

**Re-checks after the fixes** (run by the planner side):

| Check | Result |
|---|---|
| `checks/u4.mjs` (updated for every new or changed number) | 259 passed, 0 failed |
| New scan: class lines equivalent to any lab line (`lineOf` over the lab's source and generated questions) | 0 (5 before the fixes) |
| `scripts/lesson-plan-overlap.mjs` | "No calculations shared with the lab." |
| Answer leak search and stripped-lesson simulation | 0 and 0 (256 answer strings) |
| This report and the planning report | 0 answer strings |
| Render from disk, desktop and 390 px | 12/12 clean. The redrawn 4.4 figure and the new 4.6 graph were inspected. |

**Independent re-check:** the fixes were sent to the same reviewer. Its re-check reported after the owner's sign-off; the results are in §9.

## 8. Sign-off and publishing (Gate Q)

- The owner signed off on 2026-12-14: "Unit 4 plans signed off".
- All six plans are set to `status: 'published'`.
- `node scripts/build-teacher-curriculum.mjs` wrote 56 files (50 lessons). `node scripts/check-site.mjs` passed 837/837: the quarter-2 lesson-plan check now passes.
- **Owner action:** `node scripts/admin.mjs lessons-upload`. It writes to Supabase, so the owner runs it.

## 9. Independent re-check of the fixes (reported after sign-off)

The same reviewer re-checked every fix with its own scripts. It changed no files.

- **Math:** 47 of 47 new or changed answers recomputed with the kit (`lineOf`, `solve`, `value`, `slopeBetween`, `Frac`). Its earlier 353 checks still cover the unchanged items. Stages still total 50 minutes in every plan, MTB practice is still about 17–20%, and every warm-up `from` is still an earlier topic.
- **Equivalent lines:** its own scan built 196 lab lines from the questions, knowledge checks, every practice-generator variant, the four certification rounds and the source text. 0 class lines equal a lab line. As a control, the old lines still hit and every new line misses.
- **Findings:** I1–I8 and N1–N10 are all **fixed**. N11 is kept, as decided.
- **Updated ratings:** categories 1–7 are all **PASS**. Category 8 was PASS (§4, §7), so the unit now rates **PASS** overall.

**New nits from the re-check** (none blocks; NEW-1 to NEW-3 were approved and applied, see §10):

| # | Where | Nit | Suggested change |
|---|---|---|---|
| NEW-1 | 4.5 worked example | The bike light's domain is the same interval as one lab answer (a memory card, in a different context with a different range) | "at most 12 hours" |
| NEW-2 | 4.6 | The new practice item's $h(x)$ shares a letter with the activity's $h(x)$ | rename it $g(x)$ or $q(x)$ |
| NEW-3 | 4.5 exit and homework launch | The homework launch is tight now that it glosses "prorated" | move the gloss into Teach 2's "interval or set?" talk |
| NEW-4 | planning report | Some lines were out of date after the fixes | **done:** corrected 2026-12-14 |

**Timing, as judged by the reviewer:** 4.4 Teach 1 (9 min) and 4.6 Teach 2 (11 min) now fit tightly. If 4.4 Teach 1 runs over, the scaled-axis example can move to the start of the activity, which also uses a scaled axis.

## 10. Re-check nits applied (2026-12-14)

The owner approved them: "approve the three fixes".

- **NEW-1:** the 4.5 bike light is now used for at most 12 hours. Its domain no longer matches a lab answer.
- **NEW-2:** the 4.6 table practice item now uses $q(x)$, so no letter clashes with the activity.
- **NEW-3:** the "prorated" gloss moved from the 4.5 homework launch into Teach 2's "interval or set?" talk, and the citation is updated.

**Checks after these fixes:**

| Check | Result |
|---|---|
| `checks/u4.mjs` | 259 passed, 0 failed |
| Build | 50 lessons |
| `check-site` | 837/837 |
| Overlap search | none |
| Equivalent-line scan | 0 |
| Answer leak search and stripped-lesson simulation | 0 and 0 |
| Render | 12/12 clean |

The plans stay published.
