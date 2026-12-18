---
slug: ski-physics-u5-momentum-and-collisions
sport: ski
stage: review
verdict: needs-revision (fixes applied 2026-12-17)
previous: lesson-specifications/reports/ski-physics-u5-momentum-and-collisions-addendum-1-implementation.md
re_review_of: lesson-specifications/reports/ski-physics-u5-momentum-and-collisions-review.md
reviewed_on: 2026-12-17
signed_off_by: owner
signed_off_on: 2026-12-17
sign_off_note: '"yes I sign off, commit and push" (Gate C, after addendum 1 and the review 2 fixes I1, I2, N1–N3)'
---

# Review 2: Soft Landings (after Spec addendum 1)

**Spec:** `lesson-specifications/approved/physics/ski-physics-u5-momentum-and-collisions.md` and its addendum 1 · **Lab:** `learning-lab/soft-landings/` · **Rubric:** `curriculum/review-rubric.md`

This is a full re-review, not just a check of the addendum. The shared kit has changed a lot since the first review (2026-12-11): levels, saved mistake codes, saving progress across devices, and the print and display fixes. So all eight categories were re-run from scratch, with new independent scripts.

## Summary

| # | Category | Rating | Key evidence |
|---|---|---|---|
| 1 | Mathematical accuracy | PASS | **B1 is fixed.** The written question now asks a true question, and its sample is true: the same impulse, but 3600 J against 2400 J, so 1.5 times the distance at the same push. I recomputed Tabletop 3 from first principles in plain JavaScript (no kit, no lab model), plus every one of the 63 lesson keys, 554 practice items and 48 final items, each from its own prompt. **7139 checks, 0 failed.** |
| 2 | Answer keys and checking | PASS | The kit's `checkQuantity` was run on 650 quantity fields: the three-figure answer, equivalent units (N·s for kg·m/s, kN, kJ, cm, km/h, ms), each spec trap with its own code, a random wrong value, a bare number (asks for the unit) and the opposite sign. All 12 choice items have exactly one right option, and every wrong option is coded. |
| 3 | Instructional quality | **NEEDS REVISION** | Every lesson keeps the framework's sequence. But two places still show answers before their questions are asked, both missed by the first review: the written samples can be opened before anything is answered (I1), and `mo-compare`'s solution gives `mo-ke-light`'s answer (I2). |
| 4 | Sport authenticity | PASS | The addendum adds no real-world claims. The new wording, "more room (a longer run-out or a deeper pad)", is about energy, not advice. **F11, F12 and F15 are now verified** word for word against the article's abstract (Europe PMC), which the first review couldn't open. All four B6 disclaimers are where B6 puts them. |
| 5 | Curriculum alignment | PASS | All 84 question kinds use the unit's 13 skills: every skill is practised, and none falls outside the unit. Each Ski topic page opens its own lesson route. |
| 6 | Functionality | PASS | Unit tests 186/186, check-site 900/900, 65 offline suites with none failing, test-sports 57/57, test-quantity 158/158. Browser walk: 33/33 after two fixes to my own script (see the evidence log), plus 3 of 4 leak and keyboard checks passing. The 4th failed only because of my selector. |
| 7 | Accessibility | PASS | The new hint button works by keyboard (Enter and Space), has a visible 3 px focus ring, is 44 px tall, and adds hints to a polite live list. At 390 px no page scrolls sideways. The earlier checks (labels, live feedback, drawing descriptions and tables) still hold. |
| 8 | Student experience | PASS | The story holds together, and every lesson earns its badge. The final fails at 9 of 12 and passes at 10 of 12. The Landing Report prints on one page with the certificate and all four written answers. |

**Overall verdict: NEEDS REVISION.** B1, the reason the lab failed, is fixed, and nothing a student reads is false any more. What's left is two places where an answer can be seen before its question (category 3). Both are small fixes.

## Findings (most severe first)

| ID | Severity | Category | Location | Finding | Failing case | Suggested fix |
|---|---|---|---|---|---|---|
| I1 | important (build: spec deviation) | 3 | `soft-landings.js` `write` wrapper; the shared `writtenResponse` card | Spec A7 says each written item's model answer is "shown after submitting". The card lets a student open it at any time, before writing anything. Two of the four samples contain graded answers from their own lesson: `im-write` gives `im-perp` (2.79 m/s), `im-efh-flat` and `im-flat-drop` (4.72 m) and `im-ratio` (11.9), and `mo-write` gives `mo-ke-light` (3600 J). Each written card sits at the end of its activity, but the whole lesson page is open at once. This is the same problem as Landing Zone's review finding F1. | A brand-new student opens #landing, opens "Compare with a sample response" under the written question before answering anything, and reads "only 2.79 m/s pointed into the snow … EFH 4.72 m … about 11.9 times as hard". Confirmed in the browser: 0 questions answered, the sample opened. | Use the same lab-level gate as Landing Zone (`landing-zone.js`, `write`): hide the sample, with a "Save your own answer first" note, until the student has saved a non-blank answer. No change to the shared card. |
| I2 | important (spec: A7) | 3 | `mo-compare` (A7 Lesson 1, `logic/questions.js:197`) | `mo-compare`'s solution, word for word from A7, is "½·50·12² = 3600 J > ½·75·8² = 2400 J". The kit shows a question's solution as soon as it's answered (`ask.js` `finish`). The very next question, `mo-ke-light`, asks for "the 50 kg skier at 12 m/s: kinetic energy?", and the answer is 3600 J. Hint 3 ("Compare 3600 J and 2400 J.") gives it too. A scan of all four lessons for any hint or solution that contains a later question's answer found five more matches. All five are deliberate: the same value reached a second way (`im-flat-drop`, `co-bumper-ke`, `co-2d-x`), or a number mid-hint. | Answer `mo-compare` (the 50 kg skier). "Why it works: ½·50·12² = 3600 J > …" appears, then `mo-ke-light` asks for 3600 J. | **Simplest:** swap the order to `mo-ke`, `mo-ke-light`, `mo-compare`. The student then computes 3600 J before the comparison, and `mo-compare`'s solution and hint only confirm it. **Or** take the numbers out of `mo-compare`'s solution and hint 3 ("Speed is squared, so 12² = 144 outweighs 8² = 64…"). Either is a one-line change to A7, so it needs your approval as a spec change. |
| N1 | nit | 8 | landing bench drawing, Run C | At Run C some labels collide: "knuckle" sits on the flight path, the touchdown marker runs through "run-out, 4 m below the lip", and "11 m/s" touches the path's end. They're still readable. | Landing bench → Run C (screenshot `landing-bench-1280.png`). | Nudge those three labels a few px clear, as was done for Landing Zone's drawings. |
| N2 | nit (carried over: first review's N3) | 3 | spin strobe | A trace is drawn only after its move has been viewed. B3 says the other traces stay drawn. You didn't take this up on 2026-12-11. | Open #spin: one trace. | As before: draw all three from the start, or record in B3 that they're drawn once viewed. |
| N3 | nit (carried over: first review's N8) | 4 | `REFS` | Only OpenStax chapter 8's introduction is linked, not sections 8.1–8.6. Also not taken up on 2026-12-11. | Sources on the report. | Add the section links, or leave it as a chapter citation. |

**Closed since the first review:**
- **B1:** fixed by addendum 1, and checked again here.
- **I1a–d, I2, N1, N2, N4, N6:** each re-checked on the page or in the tests, and all still in place.
- **N5:** the whiteboard no longer prints; the site-wide print rule is in `css/whiteboard.css`, and the report is one page.
- **N7:** `quantityText` no longer uses e-notation from 1000 up; it's tested in `test-quantity.mjs`.

## Spec vs build

| Spec section | Build | Match? |
|---|---|---|
| A5 model (Tabletop 3, runs A–C, zones, the cliff, bump, center of mass) | `logic/model.js` | Yes. Every value recomputed independently. |
| A6 lessons 1–4 | `soft-landings.js` | Yes, with the first review's I1 fixes. |
| A7 items (63 graded, 4 written) | `logic/questions.js` | Yes. `mo-write` follows addendum 1, and `cm-line` hint 2 follows addendum 1 §3. **Deviation:** written samples can be opened before submitting (I1). |
| A8 misconceptions | every trap has a coded message | Yes |
| A9 final: 12 items, pass mark 10, 4 rounds | the kit's final | Yes. Fails at 9/12 and passes at 10/12. |
| A10 keys | recomputed: 7139/0 | Yes |
| B3 benches | landing bench shows zone, touchdown, v⊥ and EFH only; strobe gives no peak | Yes (N2 open). |
| B6 disclaimers | 1 on every lesson and the report; 2 beside EFH and the report; 3 on the opening and the report; 4 beside the landing bench and the strobe | Yes |
| Addendum 1 §5 | prompt, hints and computed sample; tests; the report prints the new prompt | Yes. The hints are shown by a lab-level "Get a hint" button, because the shared card has none (recorded in the implementation report). |

## Evidence log

**Independent math and answer checking** (`scratchpad/sl-rev2/math.mjs`: plain physics, numbers re-read from each prompt, the kit's `checkQuantity`)

```
lesson items 63, quantity fields checked 650, practice items 554, final items 48

Checks: 7139 passed, 0 failed.
```

It covers:
- A5 runs A, B and C; the zone edges at 9.56 and 10.32 m/s; the cliff from 0.59 to 4.64 m; Run C's EFH equal to its peak plus the 4 m drop; the peak at 0.597 m and 0.349 s
- the bump, the 2-D bump and the center of mass
- every lesson key against my value and against the A7 value
- every practice sheet (all 554 instances) and all 4 final rounds; within each round, no two same-unit answers share a window
- addendum 1: the same p, and the 1.5 ratio

**Unit, site and offline suites**

```
node scripts/test-soft-landings.mjs   186/186 passed
node scripts/check-site.mjs           900/900 checks passed.
node scripts/test-sports.mjs          57 passed, 0 failed
node scripts/test-quantity.mjs        158/158 passed
offline suites: ran 65; failing: none
```

**Browser walk** (`scratchpad/sl-rev2/walk.mjs`: headless Chrome, a fresh profile, the repository served locally, the server stopped afterwards)

`walk: 33 passed, 1 failed`. The failure was my own check: it looked for "3600 J and 2400 J" anywhere on the Lesson 1 page and found `mo-compare`'s hint 3, which led to I2. The note itself reads correctly ("speed is squared in ½mv², so the lighter, faster skier has more energy"), so I1a still holds.

The first run had two more script errors: the final's wrong answers weren't finished, and the report was checked before the final was passed. Fixed in the script, not the lab.

The walk covered:
- all four lessons: one trap answer marked wrong with its own feedback, then every card right, the predictions, the written answers, the B6 notes and the badges
- the landing bench at Runs A, B and C
- the 360 strobe
- a reload (4 of 4, final unlocked)
- the final failed at 9/12 ("Start a new round"), then passed at 10/12 (Park Impact Analyst)
- the Landing Report: all three notes, four written answers, the certificate, one printed page
- 390 px with no sideways scroll on seven routes
- no page errors

**Leak and keyboard checks** (`scratchpad/sl-rev2/leaks.mjs`)

```
PASS  A fresh student can open the Lesson 2 sample before answering any question (FINDING if PASS)
PASS  …and it shows 2.79 m/s, 4.72 m and the ratio
FAIL  After mo-compare, its solution shows 3600 J right above mo-ke-light   (solution confirmed: "½·50·12² = 3600 J > ½·75·8² = 2400 J"; my next-card selector missed; the source puts mo-ke-light straight after mo-compare)
PASS  Keyboard: the hint button takes focus and Enter / Space reveal hints 1 and 2, in a polite live list, button ≥ 44 px
```

**Leak scan across every lesson:** six hint or solution matches with a later answer. Five are deliberate equalities or mid-hint numbers; one is I2.

**Sources:** Europe PMC search API, PMCID PMC7745909, abstract:
- "1446 ± 367 N (2.04 ± 0.46 times body mass) for the 180 jump" (F11)
- "pressure insoles", body mass 72.5 ± 8.6 kg (F12)
- "1409 ± 257 N (1.99 ± 0.28 times body mass) for the switch 180 … p=0.582" (F15)

**Screenshots reviewed:**
- the 360 strobe: upright, with the nose mark
- the landing bench at Run C: four readouts, the along arrow visible, the N1 label overlaps
- the hint card at 390 px
- the report

## Not verified

- **F13** (a 14 m kicker-to-knuckle distance) **and F14** (just under 2 s of air time): both come from the article's body, and Europe PMC's full-text endpoint returned an error (HTTP 500). The abstract confirms F11, F12 and F15.
- **Signed-in behaviour** (live progress, XP, the `soft-landings.final` assessment): the live suites weren't run, and the SQL hasn't been re-run.
- **A real screen reader:** only ARIA structure and live regions were checked.
- **Reduced motion:** not re-tested in this round. It passed in the first review, and the strobe and bench animation code hasn't changed since.

## Changes made during review

None.

## Fixes applied (2026-12-17)

The owner approved: "I approve" (in answer to I1, I2 and the nits). All five findings are fixed.

| Finding | What changed | Where |
|---|---|---|
| I1 | Each written sample is hidden behind a note, "Save your own answer first; then a sample response appears here to compare with.", until the student has saved a non-blank answer. Clicking can't open it early. Once saved, it stays available after a reload. This is the same lab-level gate as Landing Zone, and the shared card is unchanged. | `soft-landings.js` (`write`) |
| I2 | Lesson 1 now asks `mo-ke`, `mo-ke-light`, `mo-compare`, on the page and in the graded order. The student works out 3600 J before the comparison, whose solution then only confirms it. A7 lists the two rows in the new order, and addendum 1 §6 records why. No wording or numbers changed. | `logic/questions.js`, `soft-landings.js`; the spec's A7 and addendum 1 §6 |
| N1 | Small drawing labels have a halo. "knuckle" sits below the deck, clear of the flight paths. A run's speed label sits 30 px above its touchdown, clear of the incoming path and the along-the-snow label. (A first try, right of the touchdown, collided with "gear sled" and was reverted.) "run-out, 4 m below the lip" is drawn after the arrows, so Run C's into-the-snow arrow no longer runs through it. Runs A, B and C were checked in screenshots. | `components/labs.js` (`tabletopArt`), `styles/soft-landings.css` |
| N2 | The spin strobe draws all three traces (straight air, 360, grab) from the start, as B3 says, and its readout lists all three. | `components/labs.js` (`spinStrobe`) |
| N3 | `REFS` adds OpenStax *College Physics 2e* sections 8.1–8.6. Each link was opened on 2026-12-17 and returned its section's page (HTTP 200, the matching title). | `logic/model.js` |

**Side effect:** the new order changes the order of three `soft-landings:mo-*` rows in the generated `supabase/curriculum.sql` (`build-classes` re-run). The rows themselves are identical, so the database needs nothing for the fix to work. They'll go in whenever `curriculum.sql` is next re-run.

**Checks re-run after the fixes:**

```
node scripts/test-soft-landings.mjs     191/191 passed   (186 + 5 new review-2 checks; the sources check now expects 10 entries)
node scripts/check-site.mjs             900/900 checks passed.
scratchpad/sl-rev2/math.mjs             Checks: 7139 passed, 0 failed.
node scripts/build-mistakes.mjs --check exit 0
offline suites                          ran 65; failing: none
scratchpad/sl-rev2/walk.mjs             walk: 34 passed, 0 failed
scratchpad/sl-rev2/fixes.mjs            fixes: 24 passed, 0 failed
```

The new browser check (`fixes.mjs`) covers:
- all four written cards: hidden, with the note; can't be clicked open; a blank answer keeps it hidden; it appears after saving; still there after a reload
- the Lesson 1 order on the page
- a fresh strobe listing all three traces
- the report's seven OpenStax links
- no page errors

The walk's I1a check now looks only at the note, because `mo-compare`'s solution now rightly shows 3600 J after `mo-ke-light` has been answered.

**Verdict after the fixes:** every category is now PASS.

**Status:** Gate C signed off by the owner on 2026-12-17 ("yes I sign off").
