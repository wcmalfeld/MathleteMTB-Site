---
slug: dream-line-project-addendum-1
stage: review
verdict: needs-revision
previous: lesson-specifications/reports/dream-line-project-addendum-1-implementation.md
reviewed_on: 2026-12-04
---

# Review: The Dream Line Project, addendum 1

**Spec:** `lesson-specifications/approved/algebra-1/dream-line-project-addendum-1.md` · **Build report:** `reports/dream-line-project-addendum-1-implementation.md` · **Lab:** `learning-lab/dream-line-project/` · **Rubric:** `curriculum/review-rubric.md`

**Scope:** only what the addendum added:
- stage objectives and knowledge checks
- Stage 2 crew sheets
- the longer practice sets
- badges kept for returning students, and the kit settings behind it

The rest of the lab was reviewed in `dream-line-project-review.md`.

**Independence:** the same agent wrote, built and reviewed this addendum. To offset that:
- every value was recomputed with plain arithmetic, not the lab's engine or the build's tests
- the checkers were probed with inputs the build's tests don't use (alternative forms, random wrong values)
- extra browser probes covered what the build's walkthrough didn't

The owner may want a second pair of eyes before Gate C.

## Summary

| # | Category | Rating | Key evidence |
|---|---|---|---|
| 1 | Mathematical accuracy | PASS | All 5 numeric knowledge checks and all 12 crew sheets match hand arithmetic: 6, 1805.5, 3, 8, 6; 44 … 2327.5. Inventory sheets 7–12 come to 32, 8, 8, 3, 3, 38, and sheets 1–6 are unchanged (27, 57, 24, 8, 55, 26). `add-review.mjs`: 152 passed, 0 failed. |
| 2 | Answer keys and checking | NEEDS REVISION | Every answer is accepted in its listed forms: 6w + 5d + 4, 5\*d+6\*w+4, 4 × 5 + 3 × 4 + 5, 6 + 7b, 1,805.5, 3.0. Every trap returns its own code, and random wrong values are rejected. A bare 37 or an unsimplified 3b + 6 + 4b is explained and not counted as an attempt (attempts stayed at 0 in the browser). **But on every crew sheet, the evaluate prompt shows the substitution the question above it asks for (F1). Sheet 8's third hint states the answer (F2).** |
| 3 | Instructional quality | PASS | Every stage now follows the framework order: hook → objectives (3, before Activity 1) → activities → knowledge check (3, before the practice) → independent practice → badge. Checked in the browser on all four stages. The knowledge checks are new questions, one per objective, as in A2 and A7. |
| 4 | Sport authenticity and honesty | PASS | No new real-world claims. The new scenarios (crew-hours, tape, elevations, shovel-loads, bolts) are classroom numbers, and no brands appear. The lab's fictional-numbers note is on the board and Stage 1. Stage 2's crew sheets carry no label of their own (nit, F3). |
| 5 | Curriculum alignment | PASS | Question kinds go from 104 to 118, and all 14 new ones map to skills through `activities.mjs`. Each stage's knowledge check covers that stage's three course-map skills. `supabase/curriculum.sql` gains the 14 rows. The objectives match A2 word for word (12/12). |
| 6 | Functionality | PASS | Lab tests 89/89; check-site 538/538; 29 offline suites, 0 failed. Browser: addendum run 28/28, full student run 53/53, no page errors. A returning student's board shows four "✓ Complete" stages and "Take the challenge". A new student's record is empty. The kit change leaves the Halfturn, Lift Line, Wayfinder and Panel Point browser runs passing. |
| 7 | Accessibility | PASS | Keyboard: typing plus Enter answers `kc-pl-1`, and Space plus Enter answers the `kc-tk-2` radio. Focus stays in the input after an explained answer. Inputs are labelled. At 390 px there's no sideways scroll on the four stages, and no button or input in the new cards is under 44 px high. The objectives use a list with an accessible name. |
| 8 | Student experience | PASS | The objectives read as plain promises. "Check your understanding" explains itself ("Three questions … Hints are there if you need them"). Returning students lose nothing. The crew-sheet brief repeats its values (nit, F4). |

**Overall verdict: NEEDS REVISION.** One important finding (F1) and three nits. All of them are small build fixes; the spec needs no changes.

## Findings (most severe first)

| # | Severity | Category | Where | What's wrong | Concrete failing case | Suggested fix |
|---|---|---|---|---|---|---|
| F1 | important | 2, 3 | `logic/questions.js` `crewPractice`: the `cx-val` prompt | `cx-val` reads "Now evaluate: ⟨letter⟩ = ⟨the substitution⟩ = ?". Both questions are on screen together, so the answer to `cx-sub` is printed just below it, and the substitute-first step (A6 and A7: "substitute first (`cx-sub`), then evaluate (`cx-val`)") can be copied. The build took this wording from the lesson's challenge items. There, the original spec shows the substituted form on purpose. | Crew sheet 8 at 390 px (screenshot `rv-crew-390.png`): `cx-sub` asks for the substitution, and the next card shows "Now evaluate: Ef = 3125 + (−240.75) = ?". | Word `cx-val` from the formula and the values, for example "Now evaluate Ef = Ei + ΔE for Ei = 3125, ΔE = −240.75." Or show `cx-val` only once `cx-sub` is done. The first keeps both questions visible. |
| F2 | nit | 2 | `crewPractice`: the `cx-val` hints | Hint 3 is "⟨first step⟩ is the first step". On one-step sheets that step is the whole answer. Hint 1, "Multiply each coefficient by its value first", doesn't fit sheets 8 and 9, which have no coefficients. | Sheet 8 in the browser: "Hint 3: 3125 + (−240.75) = 2884.25 is the first step." | For sheets with no multiplication: hint 1 "Positive changes are gains; negative changes are losses", hint 3 "Adding a negative means subtracting: 3125 − 240.75". Keep the existing hints for the others. |
| F3 | nit | 4 | `dream-line.js` `planPage`, the "Crew sheets" card | The spec's B6 says the crew sheets are covered by the fictional-numbers note "on the stage". Stage 2 has no such note: it's on the board and Stage 1 only. The sheets add new tape lengths and elevations. | `#plan`: no "fictional" text on the page. | Add one line to the card, for example "Crew numbers are fictional classroom planning numbers.", or reuse `PLANNING_NOTE`. |
| F4 | nit | 8 | `crewPractice` brief | The brief gives the values twice. | Sheet 8: "…starts at Ei = 3,125 ft, and the signed elevation change is ΔE = −240.75 ft. Ef = Ei + ΔE, with Ei = 3125, ΔE = −240.75." | Drop the trailing "with …" when the story already names the values, or always end with just the formula. |

**Known limitation (not a finding):** badges are kept per device, because the lab's progress is in local storage. This is documented in the build report.

## Spec vs build

- **A2, objectives:** all four stages, three each, word for word. They appear before the first activity. ✓
- **A6, sequence:** knowledge check after the activities and before the practice, on all four stages; Stage 2 practice added. ✓ One deviation: Stage 3's knowledge-check card shows Taylor's working with the lesson's crew-sheet component, and the options repeat the lines. The spec put the lines in the prompt text. Same content, and fine.
- **A7, knowledge checks:** every prompt, answer, accepted form, hint, solution and trap is as specified. ✓ The ideas assigned are reasonable (the spec left them open).
- **A7, crew sheets:** the 12 sheets, values, traps, levels and ideas are as specified. ✓ The `cx-val` wording shows the substitution (F1), and some hints don't fit (F2). The spec's "Now evaluate." left the wording open, and the build's choice undermines the step.
- **Part 4:** 6, 6 and 4 new sheets, the originals first and unchanged. ✓
- **A9 and B4, option (a):** a record is written once, when the lab loads, for stages complete under the earlier lists. Kept stages count for the badges and the final. New students need the new questions. ✓ The tests cover a returning student, a stage finished after the update, a new student, and Stage 2 needing its sheet.
- **B2, reuse:** practice uses the kit's `practiceBox`, and the knowledge check uses the `act` card. The objectives are a list in the kit's note style. The spec's suggestion of `ctx.note` would have put a list inside a paragraph, so the build was right to differ.
- **Kit:** optional `migrate` and `kept`, signed off by the owner. The kit names no lab (check-site), and labs that don't set them are unchanged.
- **B6:** see F3.
- **B7:** criteria 1–7 are met, apart from F1 and F2 within criterion 3's "substitute step before the evaluate step": the order is right, but the step can be skipped.

## Evidence log

```
node add-review.mjs (reviewer, independent)        → 152 passed, 0 failed
  hand values: kc-bp-3 6 · kc-pl-2 1805.5 · kc-pl-3 3 · kc-mt-1 8 · kc-mt-2 6 · crew 44, 16.25, 2.7, 2046.5, 25, 7.55, 8, 2884.25, 1606.5, 21.75, 7.5, 2327.5
  order sheets 7–12: 32, 8, 8, 3, 3, 38 (1–6 unchanged); objectives = spec A2 (12/12); 14 new kinds tracked; each knowledge check covers its stage's 3 skills
  notes: sheet 8 hint 3 states the answer (F2). Also flagged, but false positives on inspection:
         "3−4.5" without brackets rejected (correct: it isn't the substitution)
         kc-mt-2 hint "36 − 6" contains the digit 6 (not the answer)
node scripts/test-dream-line-project.mjs           → 89/89 checks passed.
node scripts/check-site.mjs                        → 538/538 checks passed.
offline suites (29, the live-Supabase suites excluded) → 29 run, 0 failed
git diff --stat supabase/                          → supabase/curriculum.sql | 48 +++ (1 file)
e2e/dlp-addendum.mjs                               → 28 ok, 0 failed
e2e/dlp-e2e.mjs (full student run)                 → 53 ok, 0 failed
e2e/dlp-add-review.mjs, dlp-add-review2.mjs (reviewer probes):
  returning student: board cards "✓ Complete" ×4, "Unlocked · 0 of 10 · Take the challenge"; meter "4 of 4 missions complete; final challenge unlocked";
                     Stage 2 badge "BUILD PLANNER badge earned."; report "Badges 4 of 4"
  kc-pl-1 "37" + Enter → "That has the right value, but show the substitution first…", attempts 0; then "4(5) + 3(4) + 5" + Enter → "Right, first try."
  kc-tk-2 by keyboard (Space on the radio, Enter on Check) → "Right, first try."
  crew sheet 8 hints → "Hint 3: 3125 + (−240.75) = 2884.25 is the first step."   (F2)
  new cards at 390 px: no control under 44 px high; no page errors
```

**Screenshots looked at:**
- `rv-crew-390.png`: crew sheet 8 at 390 px (F1, F4)
- `addendum-plan.png`: the Stage 2 objectives, desktop
- `addendum-objectives-390.png`
- `addendum-kc-390.png`
- `rv-kept-board.png`: a returning student's board

## Not verified

- **Signed-in students and other devices:** the badge-keeping record is per device, and the live-Supabase suites weren't run.
- **Real devices:** no real phone or screen reader (headless Chrome only).
- **Other labs in the browser:** the browser runs for mission-shell labs other than the four re-run (Halfturn, Lift Line, Wayfinder, Panel Point) weren't repeated. Their offline suites pass.

## Changes made during review

None.

## Fixes applied after review (2026-12-04)

The owner approved all four ("I approve all four").

| # | Change | File |
|---|---|---|
| F1 | `cx-val` now reads "Now evaluate ⟨letter⟩ = ⟨formula⟩ for ⟨values⟩." It no longer shows the substitution that `cx-sub` asks for. Example: "Now evaluate Ef = Ei + ΔE for Ei = 3125, ΔE = −240.75." | `logic/questions.js` (`crewPractice`) |
| F2 | Sheets 8 and 9, which have no multiplication, get their own hints. Sheet 8's third hint is now "Adding a negative means subtracting: work out 3125 − 240.75." Sheet 9's is "…1640 − 55.5 comes first, then add 22." No crew-sheet hint states its answer. | `logic/questions.js` (`CREW_SHEETS`, `crewPractice`) |
| F3 | The Crew sheets card adds "The crew numbers (hours, tape and elevations) are fictional classroom planning numbers, not real construction standards." | `dream-line.js` (`planPage`) |
| F4 | The brief ends with the formula only; the values appear once, in the questions. Example: "Crew sheet 8: A descent starts at Ei = 3,125 ft, and the signed elevation change is ΔE = −240.75 ft. Ef = Ei + ΔE." | `logic/questions.js` (`crewPractice`) |

New unit check: no evaluate prompt shows the substitution, no hint states the answer, and no brief repeats the values ("with …").

### Checks after the fixes

```
node scripts/test-dream-line-project.mjs   → 90/90 checks passed.   (one new check)
node scripts/check-site.mjs                → 538/538 checks passed.
offline suites                             → 29 run, 0 failed
node scripts/build-classes.mjs             → supabase/curriculum.sql unchanged by the fixes (still the +14 rows of the build)
node add-review.mjs (reviewer)             → 152 passed, 0 failed; the sheet 8 hint note is gone (the 3 remaining notes are the false positives above)
e2e/dlp-addendum.mjs                       → 28 ok, 0 failed
e2e/dlp-e2e.mjs (full student run)         → 53 ok, 0 failed
e2e/dlp-add-review.mjs                     → crew sheet 8 hints: "Positive changes are gains…" / "ΔE is negative…" / "Adding a negative means subtracting: work out 3125 − 240.75."
                                             no control under 44 px in the new cards; no page errors
```

Screenshot `rv-crew-390.png`, looked at again: the label, the one-line brief, and "Now evaluate Ef = Ei + ΔE for Ei = 3125, ΔE = −240.75."

**Status after the fixes:** every finding is resolved, and all eight categories would now rate PASS. Gate C stays with the owner.

## Gate C

**Signed off by the owner on 2026-12-05:** "I sign off the Dream Line addendum (Gate C)". This closes finding F2 of the original review (`dream-line-project-review.md`).
