---
slug: statistics-u1-exploring-one-variable-data
stage: review
verdict: needs-revision (fixes applied, spec Addendum 1)
previous: lesson-specifications/reports/statistics-u1-exploring-one-variable-data-implementation.md
reviewed_on: 2026-12-16
status: signed-off
fixes_approved: 2026-12-16 ("yes, apply all the Geometry and Trailhead Count fixes")
fixes_applied: 2026-12-16
signed_off_by: owner
signed_off_on: 2026-12-16
sign_off_note: "Trailhead Count signed off, Unit 2 and Unit 3 plans signed off"
---

# Review: Trailhead Count

**Spec:** `lesson-specifications/approved/statistics/statistics-u1-exploring-one-variable-data.md` · **Lab:** `learning-lab/trailhead-count/` · **Rubric:** `curriculum/review-rubric.md`

**Independence:** this review was written by a separate reviewing agent. Nothing was taken on the implementation report's word or the lab's own tests:
- Every number was recomputed by new scripts using reference implementations written for the review, as well as the kit's functions.
- Every checker was probed directly.
- The lab was walked through in a real browser.
- Sources were read from the downloaded PDFs.

## Summary

| # | Category | Rating | Key evidence |
|---|---|---|---|
| 1 | Mathematical accuracy | PASS | A reviewer recompute gives 210/210. Every A5/A10 summary matches: the log, the weekdays with and without the web day, the weekends, and the season (n 100, mean 126.11, median 108, Q1 91.5, Q3 168.5, IQR 77, SD 57.89, fences −24 to 284, flagged 486). So do the bins, the cumulative values, the night shares, the worked examples, all 8 practice sheets of every kind and all 4 final rounds. The `stats.js` diff is additive only. |
| 2 | Answer keys and checking | PASS | 2,306 checker probes, 0 failures. They covered 71 lesson items, every practice sheet and every final round, each given the answer, a 1-decimal form, a "%" form, every trap (each rejected with its own code), random wrong values and garbage input. Each choice has exactly one right option, and every lesson and practice item has 3 hints and a solution. There are nits on trap coding (N2) and the multi-item shuffle (N6). |
| 3 | Instructional quality | NEEDS REVISION | The framework sequence is in all five lessons, and the concealment rules work. But the Lesson 4 drag-a-day bench shows a five-value IQR jumping from 10 to 209. That sits beside the note that the IQR resists an extreme value, so it teaches against the lesson (I1). |
| 4 | Sport authenticity and honesty | PASS | Every F-fact checked against its source is confirmed: Duluth F1–F5 and its 33 lost days, the median "average", and its weather sensitivity; Sammamish F11; NITC; UConn; BLM; Three Rivers. The three disclaimers are on the page. No claim says managers use 1.5 × IQR. One O*NET wording is paraphrased (N7). |
| 5 | Curriculum alignment | PASS | The activity tracks all 21 Unit 1 skills (none missing, none extra). There are 101 kinds, all lowercase and all in curriculum.sql. Each skill has 3 to 7 kinds. Each of the 5 topics maps to a stage (log, who, shape, typical, flag), and the rewards rows are present. |
| 6 | Functionality | PASS | Results: test-trailhead-count 281/281, test-stats-kit 31/31, check-site 855/855 and 61 offline suites with exit 0. The browser walk-through passed 67/67 with no page errors, and decisions survive a reload. |
| 7 | Accessibility | PASS | Keyboard probe 13/13: focus is kept and visible on the segs, sliders, drag-a-day and board. Every control is labelled, and each chart has a description and a table. At 390 px there is no sideways scroll on any of the 10 routes, touch targets are at least 44 px, and reduced motion gives 0 animations. Chart text is small at 390 px (N9). |
| 8 | Student experience | PASS | The story holds together, the brief prints on one Letter page, and the final's retry flow is clear. Wording nits: N3, N5 and N8. |

**Overall verdict: NEEDS REVISION.** No category fails. One category (instructional quality) needs revision because of one important finding (I1), which goes back to the spec's B3. There are no blockers.

## Findings (most severe first)

| # | Severity | Category | Where | What's wrong | Concrete failing case | Suggested fix |
|---|---|---|---|---|---|---|
| I1 | important | Instructional quality (also a spec issue, B3) | `components/labs.js:146` (`dragDay` tiles); `logic/workbench.js:68` | The bench's IQR tile is the IQR of Week 4's **five** weekdays. With n = 5, the median-of-halves Q3 averages the top two values, so the IQR follows the dragged Tuesday almost one for one. Directly below the tile, the note says "The median and IQR use positions…", and the resistance card says the median and IQR hardly move. | Drag Tuesday to 100: the IQR is 10. At 400: MEAN 160, MEDIAN 102, RANGE 309, **IQR 159** (Q1 95, Q3 254). At 500: IQR 209. A student watching the tiles sees the IQR move as much as the range. | Either (a) show the IQR of all 20 weekdays as Tuesday varies (it barely moves, 17 to 17.5), keeping the five-value dot plot; (b) drop the IQR tile; or (c) add a line saying "with only 5 values, the IQR isn't resistant". Option (a) matches the lesson best. Because B3 lists IQR on this bench, record the change as a spec addendum for owner approval. |
| N1 | nit | Instructional quality | `components/labs.js:179–183` (board) | The answers to o-flags and o-whisker are on the board before those questions are asked: the hollow flagged points with their labels, the "Flagged" column and the drawn whiskers. This is the implementation report's decision 3, which it flagged for the owner. | Lesson 5: the summary table already reads "Flagged: 486" (all days) when o-flags asks which days are flagged. | Conceal the Flagged column and point labels until o-flags is answered, as for the other `ctx.live` values. Or the owner accepts decision 3. |
| N2 | nit | Answer keys | `logic/questions.js` `fenceTraps`; implementation report decision 1; `docs/TRAILHEAD-COUNT.md` | Both documents say that on all eight practice fence sheets, the "no 1.5" and "from the median" traps are equal, so they merge. Only sheets 1 and 6 are equal. On those two, the merged trap is coded only `fence-no-1.5`, so a fence-from-median slip is reported as the wrong misconception. The other sheets work correctly: they keep two traps with ±0.1 windows. | The two traps per sheet (no 1.5 / from the median): 2: 126 / 127; 3: 85 / 84; 4: 168 / 169; 5: 119 / 119.5; 7: 103 / 103.5; 8: 205 / 204.5. Sheets 1 and 6 are equal. | Correct both documents. On sheets 1 and 6, either give the merged trap feedback that names both slips, or note it as accepted. |
| N3 | nit | Student experience | `logic/questions.js:151`, `trailhead-count.js:60/120` | The weekday stemplot's label and the worked example both say the strange Tuesday is "listed apart as HI". But the plot is built from WDC, which leaves 412 out, so no HI row appears. | The s-stem figure shows stems 4–12 with no HI row. | Build it from WD with `hi: 200`, so that 412 shows as "HI: 412". |
| N4 | nit | Answer keys (spec deviation) | final round (`missions.js` `firstTry`) | Spec A7 says each wrong answer's sentence shows "after the round is finished". The build shows it at once, with "Have another go" (decision 4, the shell's standard behaviour). Only first tries count, so scoring is unaffected. | The 3rd item answered wrong shows "A column is a variable…  Have another go." at once. | The owner confirms decision 4, or the spec gets an addendum. No code change is needed if it's accepted. |
| N5 | nit | Student experience | `lesson-kit/missions.js` labels | The shell's labels say "Mission 1 complete", "0/5 missions", "Mission board" and "Final mission", while the lab calls its parts Lessons. | The opening header reads "0/5 missions". | Let the shell take a stage word (for example `opts.stageWord: 'lesson'`). This is a kit change, so it needs owner approval. |
| N6 | nit | Answer keys | `logic/questions.js:41` `arrange` | The "fixed shuffle" is a rotation, so in 4 of the 8 multi-select items (l-stat, w-fix, t-which, s-describe), the right options are still at the top. | In l-stat, the right ticks are the first options. | Use a seeded Fisher–Yates shuffle that uses the same hash. |
| N7 | nit | Sport authenticity | `logic/workbench.js:64,68`; `logic/model.js:105` | Some numbers are typed in, not computed: "72.49 to 17.54 … 100 to 99" and "about 10 passes". They are correct today, but they won't follow changes to the data. The careers line paraphrases O*NET as "collect, analyze and interpret"; the definition reads "collect, organize, interpret, and summarize". | — | Build the text from `sd(WD)`, `sd(WDC)`, `K.median(...)` and `sd(W1)`. Use O*NET's wording. |
| N8 | nit | Student experience | `components/brief.js:26` | The brief's intro promises "your survey answers", but its survey section shows computed tables (decision 5). | — | Change it to "the survey tables". |
| N9 | nit | Accessibility (kit-wide) | `lesson-kit/statplots.js` | Each SVG scales down to fit at 390 px, so its axis and label text becomes very small. Each table alternative stays readable and scrolls inside its box. | Screenshot `82-390-board`. | Set a minimum font size, or switch to a taller layout on narrow screens. This is kit-wide, so it's an owner decision. |
| N10 | nit | Student experience (kit) | `lesson-kit/validate.js` `parseNumber` | An answer with a unit word such as "102 passes" or "3 days" is unreadable, and the message mentions π, which means nothing in this course. It isn't counted as an attempt, so no score is lost. | Typing "102 passes" for a median gives the unreadable-input message about π. | Strip trailing unit words in the lab's number builder, or make the π mention depend on the item. |
| — | known, not new | Accessibility (site-wide) | `css/whiteboard.css` | The Whiteboard and Scratch buttons print on the brief, as on every lab's printable page (the site-wide N10 recorded in earlier reviews). | `brief.pdf` | `@media print { .mwb-fab { display: none !important; } }` (an owner decision). |

## Spec vs build

- **A1–A3, metadata and objectives:** as specified. The id is `trailhead-count`, the course is `stats` Unit 1, and it has 21 skills across 5 topics.
- **A4–A5, context and model:** as specified. WEEKS, the 101-day season from seed 21 (day 74 = 412), the North 200 and Creek 80 surveys, and the four hourly logs all match the spec value for value. The flyer at 40 gives 1.5, and the counter presets match.
- **A6, lessons:** each of the five lessons has its hook (word for word from A6), objectives, workbench, predict-first, worked example, tool, guided questions, a written answer, a knowledge check, practice and completion. The hook shows twice per lesson (implementation report, not verified as a problem).
  - **Deviations:**
    - **I1 (from the spec itself):** the drag-a-day IQR tile.
    - **N3:** the stemplot has no HI row.
- **A7, assessment:** 15 items, a pass mark of 12 of 15 on first tries, and 4 rounds that cycle. No calculator on the final. **Deviation:** feedback shows at once (N4, decision 4), awaiting the owner.
- **A8, misconception codes:** every trap fires its code, except for the merged fence trap on practice sheets 1 and 6 (N2).
- **A9–A10, answer checks:** all reproduced. The spec's own A10 covered trap windows for the final rounds only. The review also covered every practice sheet.
- **A11, sources and disclaimers:** disclaimer 1 is on the opening, disclaimer 2 is on the counter bench, and disclaimer 3 is on the brief and in the report footer (decision 6, accepted: every string appears where a student meets the matching idea).
- **B1–B2, files and kit:** `statplots.js` is new in the kit. `stats.js` gained `sampleVariance`, `sampleSd`, `fences`, `flagged`, `whiskers`, `cumulative` and `stemplot`, all additive, with the existing functions unchanged. check-site confirms that the kit doesn't name the lab. Loading `lesson-kit.css?v=8` in this lab only (decision 7) is harmless.
- **B3, interactive tools:** all eight tools are built: counter, survey, flyer, bins, cumulative reader, drag-a-day, hourly chart and evidence board. Concealment (decision 2) was verified in the browser:
  - the survey percents
  - the log at bins of 50
  - the L5 quartiles and fences
  - the summaries after a removal, until o-clean
  - the night percent, until o-night

  **Not approved:**
  - decision 3, the flagged points before o-flags (N1)
  - the IQR tile (I1)
- **B5, the board:** flagged days are drawn as hollow points with their count, as asked. A one-word reason is refused.
- **B6–B8, brief, report and storage:** the brief is one Letter page. It shows computed survey tables (decision 5, accepted, but see N8), and "Check this decision against the hourly log" when the web day is kept. Decisions are stored per device and survive a reload.
- **Implementation report decisions:** 1 is partly false (N2). 2, 5, 6 and 7 are verified and fine. 3 and 4 still need the owner (N1, N4).

## Evidence log

```
$ node scripts/test-trailhead-count.mjs   -> 281/281 checks passed.
$ node scripts/test-stats-kit.mjs         -> 31/31 checks passed.
$ node scripts/check-site.mjs             -> 855/855 checks passed.
    (only note: "Frame the Line: 5 of 5 photo credits are still blank", pre-existing)
$ bash run-offline.sh                     -> 61 offline suites, all exit 0 (live suites skipped by name)
    incl. test-split-report 42/42, test-race-intelligence-lab 54/54
$ node recompute.mjs   -> Reviewer recompute: 210 passed, 0 failed.
$ node checkers.mjs    -> Reviewer checkers: 2306 passed, 0 failed.
$ node align.mjs       -> 21/21 Unit 1 skills tracked; 101 kinds, all lowercase, all in curriculum.sql
$ node walk.mjs        -> Walk-through: 67 passed, 0 failed.
$ node keys.mjs        -> Keyboard: 13 passed, 0 failed.
```

**Recomputed values:**
- **Season:** bins of 100 give 34 59 6 0 1, and the cumulative values are 2/34/71/93/99%. s-bins gives 9, 10, 4, 2. Weekday median 100, weekend median 185.5, weekend-to-weekday ratio of means 2.04.
- **Board** (after removing the web day):
  - weekdays: 19 days, median 99, IQR 17, mean 96.95, SD 17.54, fences 65.5 to 133.5, flagged 41
  - all days: 27 days, median 106, IQR 68, mean 134.89, SD 83.55, fences −8 to 264, flagged 486
- **Drag-a-day:** Tuesday at 100 gives an IQR of 10; at 400, an IQR of 159 (mean 160); at 500, an IQR of 209. These match the tiles seen in the browser.

**Screenshots looked at** (in the review's scratch folder): `01-opening` (the header reads "0/5 missions"), `30-drag-400` (the IQR 159 tile above the note on positions), `32-board-decided`, `51-final-done` (12/15, with the retry flow), `82-390-board` (small chart text) and `brief.pdf` (one page; the whiteboard and scratch buttons print).

**Sources** (text taken from the downloaded PDFs with pdf.js):
- **Duluth Traverse 2021:**
  - "100+ mile mountain biking system" (pp. 5, 9), eight locations, n = 278.
  - Figure 3 "Total Traffic" SADT values: 129, 189, **86** (Haines Road), 130, **265** (Hartley Park), 113, 238, 122.
  - "Average weekends are 1.8 times busier… At other Duluth Traverse locations", and 2.9 at Spirit Mountain (354 and 120 a day), p. 14.
  - "peaking in the late afternoon between 5pm and 6pm" (p. 15). 61% mountain biking and 24% hiking (p. 21).
  - 33 days of lost data (p. 40). "Average" means the median (p. 45). "highly sensitive to weather" (p. 41).
- **Sammamish 2025, p. 3:** "nearly 6,000 visitors on the 4th of July, fewer than the 12,000+ estimated"; "useful for showing trends, though they do not provide precise counts".
- **BLM:** "infrared trail counters will have some level of inaccuracy and that each counter should be calibrated" (p. 8).
- **NITC brief:** the 2018 MnDOT spider counts were "extraneous numbers"; flagged data is "reviewed by whoever is most familiar"; next steps use median and IQR running thresholds. It does not mention 1.5 × IQR, and the lab never says it does.
- **UConn census:** confirmed ("simultaneously or in rapid succession"; corrupted data "were eliminated").
- **Three Rivers:** confirmed. Observation counts and electronic counters feed the estimates.
- **O*NET 15-2041.00:** graphs, charts and tables are confirmed. The wording point is N7.

## Not verified

- The signed-in path (progress saving to Supabase, badges, the rewards trigger). The safe review server refuses `js/supabase-config.js`, and the live suites must not be run.
- A screen-reader pass with real assistive technology. Only the labels, live regions and keyboard were probed.
- The standards links (the Oregon CCSS PDF and the AP CED) were not fetched.
- The SQL files were checked only as text (the rewards and curriculum rows). They weren't run.
- Whether the hook showing twice per lesson is meant to happen (the implementation report flags it too).
- Print output from browsers other than headless Chromium.

## Changes made during review

None. Only this report was created. Suggested fixes are in the findings table, for the owner to approve.

## Approved fixes applied (2026-12-16)

The owner approved: "yes, apply all the Geometry and Trailhead Count fixes". That took I1 option (a), N1 to N8 and N10 as suggested, and N4 as accepted (recorded in the spec). N9 and the printing of the whiteboard buttons are site-wide, and were left for a separate decision. The spec has **Addendum 1** (`approved/statistics/statistics-u1-exploring-one-variable-data.md`).

| # | What changed | Where |
|---|---|---|
| I1 | The drag bench shows week 4's five-day mean, median, range and SD, and then all 20 weekdays (median, **IQR**, range) with the dragged Tuesday among them. Over the whole slider the IQR stays between 15.5 and 18, while the range goes from 80 to 459. A note under the tiles says why. | `components/labs.js` `dragDay`; spec A6 L4 item 6, B3 table |
| N1 | `o-five`, `o-fence`, `o-flags` and `o-whisker` now come before the evidence board. The board opens only once all four are answered, so its plot, case list and table can't give those answers away. `o-pooled` follows the board. | `components/labs.js` (`BOARD_AFTER`, the gate in `evidenceBoard`); `trailhead-count.js` `flagPage` |
| N2 | Both documents now say that only practice sheets 1 and 6 have equal traps. There, the one trap's feedback names both slips (the code stays `fence-no-1.5`). | `docs/TRAILHEAD-COUNT.md`; implementation report |
| N3 | The weekday stemplot and its worked example use all 20 weekdays, with `hi: 200`, so 412 shows on a HI row. The stems (4 to 12) and the `s-stem` and `s-gap` answers are unchanged. | `logic/questions.js` `weekdayStem`; `trailhead-count.js` |
| N4 | No code change. Immediate feedback with a retry (only first tries count) is now the spec's wording, in A7 and Addendum 1. | spec |
| N5 | **Kit:** `missions.js` takes an optional `stageWord`. It defaults to `'mission'`, so every other lab is unchanged. Trailhead Count sets `'lesson'`, so the screens say "Lesson board", "0/5 lessons", "Lesson 1: …", "Final challenge · round n". | `lesson-kit/missions.js`; `trailhead-count.js` LAB |
| N6 | A seeded Fisher–Yates shuffle replaces the rotation. If a shuffle leaves every right option on top, the next seed is tried. None of the 37 choice and tick-all items now starts with its right option(s). | `logic/questions.js` `arrange` |
| N7 | "72.49 to 17.54 … 100 to 99" and "about 10 passes" are now computed from the model, and print the same text. The careers line uses O*NET's own words ("collect, organize, interpret and summarize numerical data"). | `logic/workbench.js`; `logic/model.js` `CAREERS` |
| N8 | The brief's intro says "the survey tables". | `components/brief.js` |
| N10 | **Kit:** `checkNumber` reads a trailing word that is the question's own unit ("102 passes", "3 day"). The unreadable-input message mentions π only when the student typed π. check-site's π check still passes. | `lesson-kit/validate.js` |

### Checks after the fixes

```
node scripts/test-trailhead-count.mjs   289/289 checks passed   (281 before, plus 8 new checks, one per fix)
node scripts/test-stats-kit.mjs         31/31 checks passed
node scripts/check-site.mjs             855/855 checks passed
all 61 offline suites                   exit 0 (live-Supabase suites not run)
browser walk-through (headless Chrome)  52/52 passed (49 before, plus checks for the closed board, the drag bench, the HI row and the wording; the server was stopped afterwards)
```

The drag bench at 400 was looked at in a screenshot: the five-day row, then the 20-day row (IQR 17.5), then the note.

Still for the owner: Gate C sign-off. N9 (chart text size at 390 px) and the whiteboard buttons on printouts are site-wide and still open.
