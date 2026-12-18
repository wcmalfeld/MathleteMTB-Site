---
slug: ski-physics-u7-rotation-torque-and-mechanical-advantage
stage: review
verdict: needs-revision
previous: lesson-specifications/reports/ski-physics-u7-rotation-torque-and-mechanical-advantage-implementation.md
reviewed_on: 2026-12-17
fixes_applied_on: 2026-12-17
gate_c: signed off
signed_off_by: owner
signed_off_on: 2026-12-17
sign_off_note: 'Signed off in chat (Gate C): "yes I sign off, commit and push", after the approved fixes, spec addendum 1 and the SQL run were reported.'
---

# Review: Spin Theory

**Spec:** `lesson-specifications/approved/physics/ski-physics-u7-rotation-torque-and-mechanical-advantage.md` · **Lab:** `learning-lab/spin-theory/` · **Rubric:** `curriculum/review-rubric.md`

**Independence note:** the same session that built the lab wrote this review. To offset that:
- Categories 3, 4 and 8, and the spec-vs-build comparison, were done by a separate reviewer with no build context. It opened the sources itself.
- Every finding below that reviewer made was then checked in the code before it was listed.
- Categories 1, 2, 5, 6 and 7 use new review scripts, not the lab's own tests or the spec's key script.

## Summary

| # | Category | Rating | Key evidence |
|---|---|---|---|
| 1 | Mathematical accuracy | PASS | Values typed by hand from the prompts' own inputs match the lab: 31 lesson items across all five lessons, the motor chain (1432 rpm, 2105 N·m, 316 kW), the A6 worked examples, 60 random practice sheets, all 125 Drive Sheet cells, and all 60 final answers against the spec's printed A10.2 values. |
| 2 | Answer keys and checking | NEEDS REVISION | On 144 items, equivalent forms are accepted: 3 and 4 s.f., no space, a thousands comma, and other units of the same kind. Every trap returns its own code, outside the window. Wrong values (double, sign-flipped) are rejected. Choice items have exactly one right option. No first or second hint states the answer. The B7.3 unit cases pass. **But** the Drive Sheet can be revealed before any try, and its cells have no hints or solution (F6). |
| 3 | Instructional quality | NEEDS REVISION | The framework order is followed in all five lessons. However: answers to predict-gated items show elsewhere on the page (F1, F3, F4, F5); the Lesson 5 "Weighing claims" card is never shown (F7); and some knowledge-check hints go backwards (F10, spec-verbatim). |
| 4 | Sport authenticity and honesty | NEEDS REVISION (minor) | Every quote the separate reviewer could open matches its source word for word. No brands are named, there's no technique, lift-operation or equipment advice, and all eight disclaimers are present. Two workbench lines claim more than F5 says (F8), one line over-generalizes F15 (N1), and two disclaimers are missing where B6 puts them (N3, N4). |
| 5 | Curriculum alignment | PASS | The course map's 19 Unit 7 skills are exactly the tracked skills (111 kinds). AP Physics 1 (Unit 5: Torque and Rotational Dynamics; Unit 6: Energy and Momentum of Rotating Systems) and NGSS HS-PS3-1 resolve (HTTP 200). The Common Core link couldn't be fetched by script (see Not verified). |
| 6 | Functionality | PASS | Unit tests 60/0; check-site 915/915; 66 offline suites pass. Browser: 38 of 39 checks passed; the one failure was in my test, not the lab. The lab itself: every topic page opens its own lesson, progress survives a reload, the final certifies at exactly 12 of 15, the Spin Sheet prints on one page, the report renders, and there are no errors and no null, NaN or undefined text. |
| 7 | Accessibility | NEEDS REVISION | Passing: predictions lock in by keyboard; Enter checks an answer, and feedback goes to a live region; focus rings are visible; every input, slider and drawing is labelled; reduced motion disables the animation; there's no sideways scroll at 390 px; controls are at least 44 px. **But** at 390 px the wider drawings' labels shrink to about 4–5 px (F9). |
| 8 | Student experience | NEEDS REVISION | The story holds together and the tone is encouraging. But spec codes like "(A3)" and "A9" appear in student text (F11), and Lessons 1, 3 and 5 look long for their stated minutes (F12). |

**Overall verdict: NEEDS REVISION.** No category fails, and five need revision. Nothing in the lab teaches anything false or misleads about skiing. The fixes are about answers showing too early, one gap in the Drive Sheet, phone readability and wording.

## Findings (most severe first)

There are no blockers. "Spec-level" means the cause is the approved spec's own wording, so changing it needs a spec addendum (Gate B) rather than a build fix.

| # | Severity | Category | Where | What's wrong | Concrete failing case | Suggested fix |
|---|---|---|---|---|---|---|
| F1 | important | 3 | `spin-theory.js:140` (spt-ld-3); `spin-theory.js:186` (`in-ke-why`) | Cards that come after a predict are always visible, and they quote answers to items inside the predict's reveal. | Lesson 3, before locking in the drive prediction: `ld-motor-ideal` and `ld-60` say "150 kN·m" (`ld-bw-torque`'s answer), and `ld-trade` says "1,432 rpm" (`ld-motor-rpm`'s answer). Lesson 5: `in-ke-why` says "76 J to 130 J" (the answers to `in-ke-wide` and `in-ke-in`). | Hide spt-ld-3 until `ld-bw-torque` is answered, and `in-ke-why` until `in-ke-in` is answered, the way Lesson 1's comparison note waits. |
| F2 | important (spec-level) | 3 | A7 chained prompts, e.g. `sc-bull-rpm`, `ld-power-check`, `in-l`, `in-ke-in`, `pp-force` | A follow-up prompt restates the previous item's answer, and both are on screen together. | "The bullwheel's 2.00 rad/s…" sits right under `sc-bull-omega`. | Either show each chained item only after the one before it is answered (a build change, no spec change), or reword as "the ω you found" (needs a spec addendum). |
| F3 | important | 3 | `spin-theory.js:60–71` (`write`), `questions.js` WRITTEN samples | A sample answer opens once any text is saved, and the samples contain answers to items that may still be locked. | In Lesson 4, saving "x" in `bl-write` (which sits outside the predict) shows 0.851, 0.458 and 0.237: the keys to `bl-po-flat`, `bl-po-20` and `bl-po-30`. The same happens with `sc-write`, `ld-write` and `in-write`. | Open each sample only once its lesson's graded items are answered. Or say "as you found" instead of printing the numbers. |
| F4 | important | 3 | `components/labs.js:342–348` (claim cards), placed before `in-claim` and `in-f10` | The cards' "physics" paragraphs answer the next two items. | Card 1 gives `in-claim`'s answer ("no outside torque, so L can't change"), and card 3 gives `in-f10`'s ("more angular momentum into the air"). | Move the cards after the two items, or open their physics lines once each item is answered. |
| F5 | important | 3 | `components/labs.js:285` (balance bench "Slowing" slider) | The slider prints its value, so it measures `bl-po-flat`'s answer. That breaks B3's rule that a bench never prints an asked-for number. | On the flat preset, "⚠ tips here" first appears at 0.90 g, and 0.85 is inside the key's window (0.851 ± 1%). | Label the slider in words ("gentle … hard"), or hide its number until `bl-po-flat` is answered. |
| F6 | important | 2, 3 | `components/drive.js:26, 70` | A Drive Sheet row counts once anything is attempted or revealed, and "Show the answers I haven't got" works before any try. The Drive Reader badge needs `driveDone`. The cells have no hints and no worked solution. | A student presses the reveal button straight away: the sheet is marked filled and the badge condition is met with no work. | Allow a cell's reveal only after two tries, and count a row only when it's right or revealed after tries. Add a hint per column (the column formulas are already in its header) and a one-line worked solution. |
| F7 | important | 3 | `spin-theory.js:176` (inertiaPage) | The "Weighing claims" workbench card exists (`workbench.js:101`) but is never shown, so A6 Lesson 5's fifth concept has no card. | `grep "wb(ctx, 'claims')" spin-theory.js` returns 0 matches. | Add `wb(ctx, 'claims')` before spt-in-3. |
| F8 | important | 4 | `workbench.js:91` (inertia), `:95` (momentum) | Two lines claim more than F5 says. | "Skis add mass far from a spinner's axis (F5)": F5 doesn't say this. "Equipment was 'the main limiting factor' in twisting (F5)": the source's limit is tilt in aerial twisting, not a 360's rate. | Quote EQUIP_FACT exactly, and say the 360 result comes from the lab's model (A4b), consistent with F5's direction. |
| F9 | important | 7 | `styles/spin-theory.css` (drawings at 390 px) | Wide drawings shrink to the phone's width, so their 11–13 px labels render at about 4–5 px. | At 390 px, the pry bar's "plate moves", "push on the plate" and "hand moves", and the spin bench's bar names, are unreadable (see `390-torque-1.png` and `390-inertia-0.png`). | Below 640 px, let the drawing wrapper scroll sideways at a minimum width (e.g. 520 px), or draw a narrow layout with larger text. |
| F10 | nit (spec-level) | 3 | `kc-sc-2`, `kc-sc-3`, `kc-pp-1`, `kc-ld-1`, `kc-ld-3`, `kc-in-2` | Hint 2 is the whole calculation and hint 3 is only the unit, so the hints get weaker rather than stronger. | `kc-sc-2`: "v = ωr." → "1.5 × 2.0." → "m/s." | Spec addendum: make hint 2 the substitution and hint 3 the calculation. |
| F11 | important | 8 | `questions.js` (`sc-rate`, `sc-alpha`, `ld-motor-rpm`, `ld-pull`, `in-pull`, the spin practice brief); workbench cards `rates`, `torque`, `tipping`, `momentum` | Spec codes are shown to students, with no key anywhere in the lab. | "(A3)", "(A9)", "(A5)", "(A6)", "(A2)", "(A7)", "(A8)" in prompts and on cards. | Replace each with words, e.g. "(a model assumption: the whole airtime is spent turning)". F-codes stay, because the sources list explains them. |
| F12 | nit (spec-level) | 8 | A1 times; `activities.mjs` minutes | Lessons 1, 3 and 5 look long for their stated times. | Lesson 3 ("45 min") has 15 guided items, 10 Drive Sheet cells, 3 checks, practice, 4 cards and a bench. | Raise the estimates (about 50 min for Lessons 1 and 5, 60–70 for Lesson 3), or mark some guided items optional. |
| F13 | nit | 3 | `questions.js:163` (`ch()`) | Every wrong option of a choice item gets the same feedback, which often doesn't name that option's mistake. | `bl-cond`'s option "Στ = 0, but ΣF isn't zero" gets a message about Στ. | Add a feedback line per wrong option, as `f-ld-choice` already has. |
| N1 | nit | 4 | `workbench.js:69` | One maker's range is stated as an industry fact. | "Gearless drives of 144–630 kN·m are made (F15)". | "One maker's gearless drives range from 144 to 630 kN·m (F15)." |
| N2 | nit | 3 | `spin-theory.js:113, 134` (predict reveal notes) | The reveal notes answer an item that comes later. | "the torque is half the most it can be" answers `pp-30`, and "the motor's torque bar grows too" answers `ld-trade`. | Word the notes without the result. |
| N3 | nit | 4 | `spin-theory.js:251` (final); `sheet.js:57` | Two disclaimers are missing where B6 puts them. | The final asks `f-in-par` (a ski's moment of inertia) without disclaimer 4. The Spin Sheet's Spin Lab block shows the F6 flip rate without disclaimer 5. | Add SKI_NOTE to the final and STUDY_NOTE to that block. |
| N4 | nit | 4 | flip card; Drive Sheet | Disclaimer 8 isn't beside these two, though B6 says "beside every bench". | Neither shows MODEL_NOTE. | Add `notes(MODEL_NOTE)`. |
| N5 | nit | 8 | `sheet.js:61` | The heading names a source range that isn't fully listed. | "Sources (F1–F17)", but there's no F12. | Change the heading to "Sources". |
| N6 | nit | 4 | `bl-po-30` | The one item that reads closest to a braking figure on real terrain. | It ties the tip-forward limit to "Tabletop 3's landing" (fictional and labelled). | Drop the landing reference (needs a spec addendum). |

## Spec vs build

- **A6, lessons:**
  - The order matches in all five lessons.
  - Deviations: the Lesson 5 claims card is missing (F7); spt-ld-3 and `bl-write` aren't behind their predicts (F1, F3).
  - Extra: two workbench examples with new numbers ("1.4 rad/s in 4.0 s", and "1.5 kg·m² at 3.0 rad/s", changed during the build because 2.0 rad/s was an answer). Neither equals an answer. Not approved; they're minor.
- **A7, question bank:**
  - All 84 prompts match the spec word for word, as do answers, levels and trap codes (lab test, plus an independent check of 31 values by hand).
  - The Drive Sheet adds one trap (bullwheel torque × ratio → `ratio-upside-down`). It is extra, but consistent with A8.
- **A8, misconceptions:** codes and feedback match. The kit's `wrong-unit` message is generic instead of A8's "That's a unit of {kind}…", and the kit adds a `sign` code.
- **A9, assessment:**
  - 15 items in four rounds, matching A10.2.
  - The pass mark of 12 on the first try was verified in the browser.
  - The Spin Sheet prints on one page from saved answers.
  - Deviation: N3.
- **B3, interactives:**
  - Present as specified, including reduced motion.
  - Deviation: the slowing slider prints a number (F5).
  - Extra: LIFT_NOTE on the pry bar.
- **B5, visuals:** axes are named and dashed, and cues use words and symbols. At phone width, labels are too small (F9).
- **B6, disclaimers:** all eight strings are present. The placement gaps are N3 and N4.
- **B8, non-goals:** no violations.

## Evidence log

- **Gate:** the implementation report exists with `status: complete`; there was no earlier review.
- **Math and answer checking:** `node st-review/math.mjs <repo>`, a new script in the scratchpad.
  - It printed 2 FAILs, both errors in my script, not the lab:
    - `in-wide` is a choice item, so it has no numeric answer.
    - Values 3% off small answers (e.g. 0.206 for 0.200 rad/s²) are accepted because of the ±0.01 floor. The spec sets that floor (A2 note, line 33), so it's by design.
  - Hint leaks found: `[]`.
- **Skills:** the course map lists 19 Unit 7 skills; tracking is missing `[]` and has nothing extra (`[]`). The Ski topic page shows "Evaluate claims about why a skier spins faster when they pull their arms in".
- **Standards:** `curl` returned 200 for AP Physics 1 and NGSS HS-PS3-1, and 511 for thecorestandards.org.
- **Tests:**
  - `node scripts/test-spin-theory.mjs` → `Spin Theory: 60 passed, 0 failed`
  - `node scripts/check-site.mjs` → `915/915 checks passed.`
  - 66 offline suites → `failing: none`
- **Browser, extra checks** (`st-review/extra.mjs`): 15 of 16.
  - Passed: the five Ski topic links and the five MTB "Also in Skiing" links; the keyboard predict and Enter-to-check; the focus ring; labels; no errors.
  - Not passed: the 12-of-15 final, because the final is locked in a fresh profile. That was re-run in the full walk-through.
- **Browser, full walk-through** (`st-review/e2e.mjs`, final set to exactly 12 of 15): 38 of 39.
  - The one fail was my regex. The board read "5 of 5 missions · certified", so the final certified at 12.
  - Every other check passed: all five lessons, the Drive Sheet, the reload, the Spin Sheet on one Letter page, the report, 390 px, reduced motion and toggles.
- **Screenshots looked at, all at 390 px:** the spin bench, pry bar, model skier and Drive Sheet.
- **Separate reviewer** (categories 3, 4, 8): opened F1, F5, F6/F7, F8–F11, F13–F17, and the Lutsen and O*NET 27-2022 career pages. Every quote matched its source.

## Not verified

- **Common Core link:** thecorestandards.org (HSA-CED) returned HTTP 511 to a scripted request, so it wasn't checked here. It needs a check in a normal browser.
- **Unopened sources:** O*NET 17-2141.00 and FIS "Aerials 101" (F2–F4 are context only and unused in the lab). The column labels of the Mikl table weren't visible in the PDF text.
- **Devices:** Safari, Firefox, real phones and screen readers weren't tested.
- **Progress sync:** syncing to a signed-in account (live Supabase) wasn't run.

## Changes made during review

None.

## Fixes applied (2026-12-17)

**Owner's approval, in chat:** "I approve all fixes. and yes i approve running the sql". This was the answer to the review's question about approving every finding, with F2 handled by showing questions one at a time and F10, F12 and N6 going into a spec addendum. The addendum is `lesson-specifications/approved/physics/ski-physics-u7-rotation-torque-and-mechanical-advantage-addendum-1.md`, and it records every change below.

| Finding | Fix | Where |
|---|---|---|
| F1 | "Losses, and choosing a drive" opens once `ld-power-check` is answered; "Claims, and a flip" opens once `in-ke-in` is answered. Each says why it's closed. | `spin-theory.js` (`gate`) |
| F2 | Guided items open one at a time, each after the one before it is answered, so a follow-up that restates an answer is never beside it. Prompts unchanged. | `spin-theory.js` (`seq`) |
| F3 | A written sample opens only once the student's own answer is saved **and** the items whose numbers it quotes are answered (a list per box). | `spin-theory.js` (`write`) |
| F4, F7 | The "Weighing claims" workbench card is now shown. It and the claim cards come after `in-claim` and `in-f10`. | `spin-theory.js` |
| F5 | The slowing slider reads in words (none, gentle, firm, hard) until `bl-po-flat` is answered, then in g. | `components/labs.js` |
| F6 | Drive Sheet cells get three hints and a worked solution. A solution shows only after two tries or all three hints, and the reveal-all button is gone. A row counts only when its cells are right or shown. | `logic/questions.js` (`driveCells`), `components/drive.js` |
| F8, N1 | The inertia card calls "skis slow a spin" the model's result, in line with F5. The momentum card quotes F5 exactly. The drive-choice card says "One maker's gearless drives…". | `logic/workbench.js` |
| F9 | On screens 640 px and narrower, wide drawings keep a minimum width and scroll sideways in their frame, with a "Swipe to see the whole drawing" cue. | `components/labs.js` (`box`), `styles/spin-theory.css` |
| F10 | Twelve hint sets reordered: substitution, then calculation, with no unit-only hint. | `logic/questions.js` |
| F11 | Spec codes in six prompts, the spin practice brief and four workbench cards replaced with words. | `logic/questions.js`, `logic/workbench.js` |
| F12 | Lesson times are now 50, 35, 65, 35 and 50 minutes, about 4½ hours in all. | `logic/questions.js`, `spin-theory.js`, `content/classes/activities.mjs` |
| F13 | Each wrong option of the 14 lesson choice items has its own feedback. | `logic/questions.js` (`ch`) |
| N2 | The Lesson 2 and 3 reveal notes no longer give a later result. | `spin-theory.js` |
| N3, N4 | Disclaimer 4 is on the final, disclaimer 5 in the Spin Sheet's Spin Lab block, and disclaimer 8 beside the flip card and the Drive Sheet. | `spin-theory.js`, `components/sheet.js`, `components/labs.js` |
| N5 | The Spin Sheet's heading reads "Sources". | `components/sheet.js` |
| N6 | `bl-po-30` now reads "On a 30° slope, facing downhill?" | `logic/questions.js` |

**Checks re-run after the fixes:**

- **Lab tests:** `node scripts/test-spin-theory.mjs` → `Spin Theory: 72 passed, 0 failed`. That's 12 new checks, one per fix, and the Drive Sheet cells are now checked with their real hints. The A7 prompt check reads the addendum's six replacement rows.
- **Site checks:** `node scripts/check-site.mjs` → `915/915 checks passed.`
- **Other offline suites:** all 66 → `failing: none`
- **Rebuilds:** `build-classes`, `build-catalog`, `build-mistakes` ("every code named") and `build-knowledge-base` all ran cleanly.
- **Browser walk-through** (headless Chrome; scratchpad script `st-fix/e2e.mjs`, adapted to answer items as they open): `57/57 passed`. The new checks:
  - F1: the Lesson 3 and Lesson 5 activities are closed before their predictions.
  - F2: after the Lesson 1 prediction, only `sc-revs` is open.
  - F3: a saved Lesson 4 answer keeps its sample closed until the items are done.
  - F5: the slider reads "none", then "0.50 g".
  - F6: there's no solution button before a try; three hints, then the worked line; the button appears after two tries, not one; a row with only tries fills no bars.
  - Every lesson item opens in turn, and every sample opens at the end.
  - Final at exactly 12 of 15 certifies; Spin Sheet on one page; no sideways page scroll at 390 px; no page errors.
- **Phone screenshots (390 px), looked at:** the pry bar, spin bench, bullwheel, model skier and Drive Sheet. Drawing labels are readable, the drawings scroll inside their frames, and the swipe cue shows.

**SQL run on the database** (the owner approved the named files): `curriculum.sql`, `catalog.sql`, `rewards.sql` and `mistakes.sql`, in that order, each with `-v ON_ERROR_STOP=1 --single-transaction`. All exited 0, with only the known notices and `mistakes.sql`'s two transaction warnings. Read-only checks matched the lab:

- `questions` for spin-theory: 111, all 111 linked to a skill
- `resources` spin-theory: 1
- `reward_activities`: 1
- `spin-theory.final`: 15 items
- `mistake_labels`: 59

**Still open:** the "Not verified" list above (the Common Core link, real browsers and phones, screen readers, live progress sync). Gate C is the owner's decision.
